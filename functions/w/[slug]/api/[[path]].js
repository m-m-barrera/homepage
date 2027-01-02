import { open, role, json, page, readJson } from '../../../../site-builder/extras.mjs';
import { invitationPage, answersKey, kindOf } from '../../../../site-builder/page.mjs';
import { guestList } from '../../../../site-builder/guests.mjs';
import { clean } from '../../../../kit/invite-fields.js';

// Saves guests' photos and what the couple sets up on their page. Storage: the PHOTOS bucket.
//   wall/<slug>/p/<id>  photo      wall/<slug>/t/<id>  small copy, with the guest's name and caption      wall/<slug>/state.json  hidden and approved photos
//   couple/<slug>/invite.json and v/<id>  what they filled in for the invitation, and its photos
//   couple/<slug>/gifts.json and g/<id>  gift registry      couple/<slug>/cover  the couple's photo, with the look they picked and where they moved it (kit/place.js); cover-original  the same photo as they sent it
const MOST = 2000;              // photos per wedding
const TRY = 10;                 // test photos before the order is live; cleared once it is
const BIG = 8 * 1024 * 1024;    // largest upload, after the phone has made the photo smaller
const STATE = { approve: false, closed: false, hidden: [], ok: [] };
const ID = /^\d{13}-[0-9a-f]{24}$/;

const isPhoto = b => (b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF) || (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47);
const kind = b => b[0] === 0xFF ? 'image/jpeg' : 'image/png';
const random = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => b.toString(16).padStart(2, '0')).join('');
const newId = () => String(9999999999999 - Date.now()) + '-' + random(12);   // newest first
const words = (s, n) => { try { s = decodeURIComponent(s || ''); } catch (e) { s = ''; } return s.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, n); };
const fingerprint = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].slice(0, 12).map(b => b.toString(16).padStart(2, '0')).join('');

async function all(bucket, slug) {
  const out = [];
  let cursor;
  do {
    const r = await bucket.list({ prefix: `wall/${slug}/t/`, cursor, include: ['customMetadata'] });
    out.push(...r.objects); cursor = r.truncated ? r.cursor : null;
  } while (cursor);
  return out.map(o => ({ id: o.key.split('/').pop(), ...o.customMetadata }));
}

// the wall's photos. Once the order is live, the photos they tried during the preview are deleted
async function photosOf(bucket, c) {
  const list = await all(bucket, c.slug), old = c.status === 'live' ? list.filter(p => p.test) : [];
  for (let i = 0; i < old.length; i += 500) await bucket.delete(old.slice(i, i + 500).flatMap(p => [`wall/${c.slug}/p/${p.id}`, `wall/${c.slug}/t/${p.id}`]));
  return old.length ? list.filter(p => !p.test) : list;
}

async function body(request, most) {
  if (Number(request.headers.get('Content-Length')) > most) return null;
  const b = new Uint8Array(await request.arrayBuffer());
  return b.length && b.length <= most ? b : null;
}

export async function onRequest(ctx) {
  const { request, env, params } = ctx, bucket = env.PHOTOS;
  const [what, id] = params.path || [], m = request.method;
  let c;
  try { c = await open(ctx); } catch (e) { return json({ error: 'busy' }, 503); }
  // the invitation with answers that aren't saved yet, shown beside the form; the sample can do this too
  if (what === 'peek' && m === 'POST' && c.config) {
    if (await role(request, c) !== 'couple') return json({ error: 'key' }, 403);
    const b = await body(request, 64 * 1024);
    let typed; try { typed = JSON.parse(new TextDecoder().decode(b)); } catch (e) { return json({ error: 'answers' }, 400); }
    return page(await invitationPage(ctx, c, typed || {}));
  }
  if (!c.config || c.sample) return json({ error: 'closed' }, 404);
  if (what === 'guests') return guestList(ctx, c);   // kept in their Sheet, not in the bucket
  if (!bucket) return json({ error: 'not ready' }, 503);
  const who = await role(request, c), boss = who === 'couple', slug = c.slug;
  if (!who) return json({ error: 'key' }, 403);
  const live = c.status === 'live', stateKey = `wall/${slug}/state.json`;

  if (what === 'photos' && m === 'GET') {
    const [list, s] = await Promise.all([photosOf(bucket, c), readJson(bucket, stateKey, STATE)]);
    const hidden = new Set(s.hidden), ok = new Set(s.ok);
    const photos = list.map(p => ({ id: p.id, name: words(p.name, 40), caption: words(p.caption, 80), w: +p.w || 1, h: +p.h || 1, hidden: hidden.has(p.id), waiting: !!p.wait && !ok.has(p.id) }));
    return json({ photos: boss ? photos : photos.filter(p => !p.hidden && !p.waiting), approve: s.approve, closed: s.closed, most: live ? MOST : TRY });
  }

  if (what === 'photos' && m === 'POST') {
    if (!live && c.status !== 'preview') return json({ error: 'closed' }, 403);
    const s = await readJson(bucket, stateKey, STATE);
    if (s.closed && !boss) return json({ error: 'closed' }, 403);
    // one upload holds the small copy, then the photo
    const b = await body(request, BIG), cut = Number(request.headers.get('X-Small'));
    if (!b || !(cut > 0 && cut < b.length) || !isPhoto(b) || !isPhoto(b.subarray(cut))) return json({ error: 'photo' }, 400);
    if ((await photosOf(bucket, c)).length >= (live ? MOST : TRY)) return json({ error: live ? 'full' : 'tried' }, 403);
    const pid = newId(), undo = random(12), wait = s.approve && !boss;
    const size = n => String(Math.min(9999, Math.max(1, Math.floor(Number(request.headers.get(n))) || 1)));
    await bucket.put(`wall/${slug}/p/${pid}`, b.subarray(cut), { httpMetadata: { contentType: kind(b.subarray(cut)) } });
    await bucket.put(`wall/${slug}/t/${pid}`, b.subarray(0, cut), {
      httpMetadata: { contentType: kind(b) },
      customMetadata: { name: encodeURIComponent(words(request.headers.get('X-Name'), 40)), caption: encodeURIComponent(words(request.headers.get('X-Caption'), 80)), w: size('X-W'), h: size('X-H'), undo: await fingerprint(undo), ...(wait ? { wait: '1' } : {}), ...(live ? {} : { test: '1' }) }
    });
    return json({ id: pid, undo, waiting: wait });
  }

  // the couple can delete any photo; guests only their own, from the phone that sent it
  if (what === 'photos' && m === 'DELETE' && ID.test(id || '')) {
    if (!boss) {
      const o = await bucket.head(`wall/${slug}/t/${id}`);
      if (!o) return json({ ok: true });
      if (o.customMetadata.undo !== await fingerprint(request.headers.get('X-Undo') || '')) return json({ error: 'key' }, 403);
    }
    await bucket.delete([`wall/${slug}/p/${id}`, `wall/${slug}/t/${id}`]);
    return json({ ok: true });
  }

  if (!boss) return json({ error: 'key' }, 403);

  if (what === 'state' && m === 'POST') {
    const d = await request.json().catch(() => ({})), s = { ...STATE, ...(await readJson(bucket, stateKey, STATE)) };
    for (const k of ['approve', 'closed']) if (typeof d[k] === 'boolean') s[k] = d[k];
    if (ID.test(d.id || '')) {
      s.hidden = s.hidden.filter(x => x !== d.id);
      if (d.show) s.ok = [...new Set([...s.ok, d.id])]; else s.hidden.push(d.id);
    }
    await bucket.put(stateKey, JSON.stringify(s));
    return json({ ok: true });
  }

  if (what === 'gifts' && m === 'PUT') {
    const d = await request.json().catch(() => null), text = (v, n) => String(v ?? '').trim().slice(0, n);
    if (!d || !Array.isArray(d.items)) return json({ error: 'gifts' }, 400);
    const items = d.items.slice(0, 6).map(x => ({ type: text(x.type, 24), name: text(x.name, 60), number: text(x.number, 40), qr: /^[0-9a-f]{24}$/.test(x.qr || '') ? x.qr : '' })).filter(x => x.type && (x.number || x.qr));
    const old = await readJson(bucket, `couple/${slug}/gifts.json`, { items: [] }), kept = new Set(items.map(x => x.qr));
    await bucket.put(`couple/${slug}/gifts.json`, JSON.stringify({ message: text(d.message, 300), items }));
    const gone = old.items.map(x => x.qr).filter(q => q && !kept.has(q));
    if (gone.length) await bucket.delete(gone.map(q => `couple/${slug}/g/${q}`));
    return json({ ok: true });
  }

  if (what === 'invite' && m === 'PUT') {
    const b = await body(request, 64 * 1024);
    let d; try { d = JSON.parse(new TextDecoder().decode(b)); } catch (e) { d = null; }
    if (!d || typeof d !== 'object' || Array.isArray(d)) return json({ error: 'answers' }, 400);
    const next = clean(d, kindOf(c)), old = await readJson(bucket, answersKey(slug), {}), kept = new Set((next.photos || []).map(p => p.id));
    await bucket.put(answersKey(slug), JSON.stringify(next));
    const gone = (old.photos || []).map(p => p.id).filter(p => !kept.has(p));
    if (gone.length) await bucket.delete(gone.map(p => `couple/${slug}/v/${p}`));
    return json({ ok: true });
  }

  if (what === 'original' && m === 'GET') {
    const o = await bucket.get(`couple/${slug}/cover-original`);
    return o ? new Response(o.body, { headers: { 'Content-Type': o.httpMetadata.contentType || 'image/jpeg', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } }) : json({ error: 'photo' }, 404);
  }

  if ((what === 'qr' || what === 'cover' || what === 'original' || what === 'picture') && m === 'POST') {
    const b = await body(request, 4 * 1024 * 1024);
    if (!b || !isPhoto(b)) return json({ error: 'photo' }, 400);
    const look = request.headers.get('X-Look') || '', at = request.headers.get('X-At') || '';
    const name = what === 'cover' ? 'cover' : what === 'original' ? 'cover-original' : (what === 'qr' ? 'g/' : 'v/') + random(12);
    await bucket.put(`couple/${slug}/${name}`, b, { httpMetadata: { contentType: kind(b) }, ...(what === 'cover' && { customMetadata: { ...(/^[a-z]{1,12}$/.test(look) && { look }), ...(/^(\d\d?|100),(\d\d?|100),[12](\.\d\d?)?$/.test(at) && { at }) } }) });
    return json({ id: name.replace(/^[gv]\//, '') });
  }
  return json({ error: 'unknown' }, 404);
}
