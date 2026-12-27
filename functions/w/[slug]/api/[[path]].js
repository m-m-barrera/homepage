import { open, role, json, page, readJson } from '../../../../site-builder/extras.mjs';
import { invitationPage, answersKey, kindOf } from '../../../../site-builder/page.mjs';
import { clean } from '../../../../kit/invite-fields.js';

// Saves guests' photos and what the couple sets up on their page. Storage: the PHOTOS bucket.
//   wall/<slug>/p/<id>  photo      wall/<slug>/t/<id>  small copy, with the guest's name and words      wall/<slug>/state.json  what's hidden and approved
//   A wish without a photo is an empty file in t/ with note: 1, so hiding, approving and deleting work the same for both.
//   couple/<slug>/invite.json and v/<id>  what they filled in for the invitation, and its photos
//   couple/<slug>/gifts.json and g/<id>  gift registry      couple/<slug>/cover  the couple's photo
const MOST = 2000;              // photos and wishes per wedding
const LONG = 400;               // letters in a wish; it must fit in the file's metadata even when all are emoji
const BIG = 8 * 1024 * 1024;    // largest upload, after the phone has made the photo smaller
const STATE = { approve: false, closed: false, hidden: [], ok: [] };
const ID = /^\d{13}-[0-9a-f]{24}$/;

const isPhoto = b => (b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF) || (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47);
const kind = b => b[0] === 0xFF ? 'image/jpeg' : 'image/png';
const random = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => b.toString(16).padStart(2, '0')).join('');
const newId = () => String(9999999999999 - Date.now()) + '-' + random(12);   // newest first
const words = (s, n) => { try { s = decodeURIComponent(s || ''); } catch (e) { s = ''; } return s.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, n).toWellFormed(); };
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
  if (!bucket) return json({ error: 'not ready' }, 503);
  const who = await role(request, c), boss = who === 'couple', slug = c.slug;
  if (!who) return json({ error: 'key' }, 403);
  const stateKey = `wall/${slug}/state.json`;

  if (what === 'photos' && m === 'GET') {
    const [list, s] = await Promise.all([all(bucket, slug), readJson(bucket, stateKey, STATE)]);
    const hidden = new Set(s.hidden), ok = new Set(s.ok);
    const photos = list.map(p => ({ id: p.id, name: words(p.name, 40), caption: words(p.caption, LONG), note: !!p.note, w: +p.w || 1, h: +p.h || 1, hidden: hidden.has(p.id), waiting: !!p.wait && !ok.has(p.id) }));
    return json({ photos: boss ? photos : photos.filter(p => !p.hidden && !p.waiting), approve: s.approve, closed: s.closed, most: MOST });
  }

  if (what === 'photos' && m === 'POST') {
    if (c.status !== 'live' && !boss) return json({ error: 'closed' }, 403);
    const s = await readJson(bucket, stateKey, STATE);
    if (s.closed && !boss) return json({ error: 'closed' }, 403);
    // one upload holds the small copy, then the photo
    const b = await body(request, BIG), cut = Number(request.headers.get('X-Small'));
    if (!b || !(cut > 0 && cut < b.length) || !isPhoto(b) || !isPhoto(b.subarray(cut))) return json({ error: 'photo' }, 400);
    if ((await all(bucket, slug)).length >= MOST) return json({ error: 'full' }, 403);
    const pid = newId(), undo = random(12), wait = s.approve && !boss;
    const size = n => String(Math.min(9999, Math.max(1, Math.floor(Number(request.headers.get(n))) || 1)));
    await bucket.put(`wall/${slug}/p/${pid}`, b.subarray(cut), { httpMetadata: { contentType: kind(b.subarray(cut)) } });
    await bucket.put(`wall/${slug}/t/${pid}`, b.subarray(0, cut), {
      httpMetadata: { contentType: kind(b) },
      customMetadata: { name: encodeURIComponent(words(request.headers.get('X-Name'), 40)), caption: encodeURIComponent(words(request.headers.get('X-Caption'), LONG)), w: size('X-W'), h: size('X-H'), undo: await fingerprint(undo), ...(wait ? { wait: '1' } : {}) }
    });
    return json({ id: pid, undo, waiting: wait });
  }

  // a wish without a photo
  if (what === 'wishes' && m === 'POST') {
    if (c.status !== 'live' && !boss) return json({ error: 'closed' }, 403);
    const s = await readJson(bucket, stateKey, STATE);
    if (s.closed && !boss) return json({ error: 'closed' }, 403);
    const b = await body(request, 8 * 1024);
    let d; try { d = JSON.parse(new TextDecoder().decode(b)); } catch (e) { d = null; }
    const tidy = (v, n) => String(v ?? '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, n).toWellFormed();   // a cut can split an emoji
    const text = tidy(d?.words, LONG), name = tidy(d?.name, 40);
    if (!text || !name) return json({ error: 'words' }, 400);
    if ((await all(bucket, slug)).length >= MOST) return json({ error: 'full' }, 403);
    const pid = newId(), undo = random(12), wait = s.approve && !boss;
    await bucket.put(`wall/${slug}/t/${pid}`, '', { customMetadata: { note: '1', name: encodeURIComponent(name), caption: encodeURIComponent(text), undo: await fingerprint(undo), ...(wait ? { wait: '1' } : {}) } });
    return json({ id: pid, undo, waiting: wait });
  }

  // the couple can delete any photo or wish; guests only their own, from the phone that sent it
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

  if ((what === 'qr' || what === 'cover' || what === 'picture') && m === 'POST') {
    const b = await body(request, 4 * 1024 * 1024);
    if (!b || !isPhoto(b)) return json({ error: 'photo' }, 400);
    const name = what === 'cover' ? 'cover' : (what === 'qr' ? 'g/' : 'v/') + random(12);
    await bucket.put(`couple/${slug}/${name}`, b, { httpMetadata: { contentType: kind(b) } });
    return json({ id: name.replace(/^[gv]\//, '') });
  }
  return json({ error: 'unknown' }, 404);
}
