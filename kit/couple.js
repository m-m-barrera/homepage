// The couple's private page. Each part shows only if it's in their package.
import { K, $, make, api, key, guestKey, shrink, save, fileName, copy, zip, wait } from './lib.js';
import { PRINTS, draw, pdf } from './print.js';
import { saveTheDate, player, mp4, canSave } from './video.js';
import { stylesFor, thankYou, standIns, LEAST, MOST } from './thanks.js';
import { LOOKS, dress } from './looks.js';
import { place, crop, readAt, frameOf } from './place.js';
import { askSponsor, guess, FIELDS, ROLES, MOST as SPONSORS } from './ninong.js';

const app = $('#app'), has = (...any) => any.some(k => K.has.includes(k));
const say = () => make('p', { className: 'say', role: 'status' });
const button = (text, onclick, className = '') => make('button', { type: 'button', textContent: text, onclick, className });
const file = (text, onchange, props = {}) => { const i = make('input', { type: 'file', accept: 'image/*', ...props }); i.onchange = () => { const f = [...i.files]; i.value = ''; if (f.length) onchange(f); }; return make('label', { className: 'button file' }, i, text); };
const section = (title, text, ...kids) => { const s = make('section', {}, make('h2', { textContent: title }), text && make('p', { textContent: text }), ...kids); app.append(s); return s; };
const oops = e => ({ photo: 'We couldn’t open that picture. Please try a JPG or PNG.', 'not ready': 'Saving isn’t switched on yet. Please message us.' }[e.code] || 'That didn’t save. Please check your connection and try again.');
const picture = async src => { const i = new Image(); i.src = src; await i.decode(); return i; };

// what to share and what not to, with the guests' link right there
async function keepPrivate() {
  if (K.only) return make('div', { className: 'panel keep' }, make('p', {}, make('b', { textContent: 'Keep this page’s link private.' }), ' Anything your guests need has its own link or QR code below.'), make('p', { className: 'note', textContent: 'Shared this page by mistake? Message us and we’ll replace its link. Nothing changes for your guests.' }));
  const said = say();
  return make('div', { className: 'panel keep' }, make('p', {}, make('b', { textContent: 'Keep this page’s link private.' }), ' ' + (K.live ? 'Send guests your invitation link instead:' : 'When your invitation is live, send guests this link instead:')),
    make('p', { className: 'theirs', textContent: K.site.replace(/^https?:\/\//, '') }),
    K.live && make('div', { className: 'row' }, button('Copy guest link', async () => { said.textContent = await copy(K.site) ? 'Copied. This one is safe to share.' : K.site; })), said,
    make('p', { className: 'note', textContent: 'Shared this page by mistake? Message us and we’ll replace its link. Nothing changes for your guests.' }));
}

const gk = await guestKey();
const links = { rsvp: K.site, welcome: K.site + '/welcome' + (has('photos') ? '?k=' + gk : ''), photos: K.site + '/photos?k=' + gk, seat: K.site + '/seat' };

app.append(make('div', { className: 'hello' }, make('h1', { textContent: K.couple }), make('p', { style: 'margin-top:12px', textContent: 'This is your private page. Anyone who has its link can change ' + (K.only ? 'what’s on it.' : has('invite') ? 'your invitation, gift details and photos.' : has('simple') ? 'your invitation' + (has('gifts') ? ', gift details' : '') + ' and photo.' : has('gifts') ? 'your gift details and photos.' : 'your photo.') }),
  K.sample && make('p', { textContent: 'This is a sample. ' + (K.pack ? 'It shows what comes with the package you picked below.' : 'It shows everything we offer.') + ' Your own page shows only what you ordered, including any add-ons.' }),
  K.sample && make('nav', { className: 'views', 'aria-label': 'View this sample as' }, make('p', { textContent: 'View this sample as' }), ...[['', 'Everything'], ['starter', 'Starter'], ['classic', 'Classic'], ['premium', 'Premium']].map(([id, name]) => {
    const u = new URL(location.href); if (id) u.searchParams.set('pack', id); else u.searchParams.delete('pack');
    return make('a', { href: u.pathname + u.search, textContent: name, ...(K.pack === id && { 'aria-current': 'page' }) });
  })),
  K.sample && has('cards', 'seat', 'photos', 'save', 'thanks', 'ninong') && make('p', { className: 'note', textContent: 'Every video and PDF here has “Sample” across it. Yours won’t once your order is fully paid.' }),
  await keepPrivate(),
  !K.live && has('cards', 'seat', 'photos', 'save', 'thanks', 'ninong') && make('p', { textContent: 'You can try everything now. Downloads show “Preview” until your order is paid.' })));

// ---------- their photo ----------
let at = readAt(K.at);   // where they moved it: { x, y, z }, or null
const placed = img => { if (img && at) img.at = [at.x / 100, at.y / 100]; return img; };
let coverImg = K.cover ? await picture(K.cover + '?t=' + Date.now()).catch(() => null) : null;
// the sample saves nothing, so the photo they try is put on the sample invitation here, on their device
async function tryOn(said) {
  const frame = make('iframe', { title: 'Your invitation' }), d = make('dialog', { className: 'tryon', ariaLabel: 'Your invitation' }, make('div', { className: 'panebar' }, make('b', { textContent: 'Your invitation' }), button('Close', () => d.close())), frame);
  try {
    const q = new URLSearchParams(location.search); q.set('mine', '1');
    const r = await fetch(K.base + '?' + q); if (!r.ok) throw Error();
    frame.srcdoc = (await r.text()).replaceAll(`"${K.base}/photo"`, JSON.stringify(coverImg.src)).replace('</head>', at ? `<style>:root{--at:${at.x}% ${at.y}%}</style></head>` : '</head>');
  } catch (e) { said.textContent = 'The invitation can’t load right now. Please try again.'; return; }
  d.onclose = () => d.remove(); document.body.append(d); d.showModal();
}
placed(coverImg);
const waiting = [];   // parts to redraw when the photo changes
if (!K.only || has('save', 'ninong')) {   // with no invitation, only these videos use it
  const shot = make('img', { className: 'shot', alt: 'Your photo', hidden: !coverImg, src: coverImg ? coverImg.src : '' }), said = say();
  // the photo as they sent it is kept, so they can try another look any time and always go back
  let plain = null, kept = K.kept, look = LOOKS[K.look] ? K.look : 'original', line = Promise.resolve();
  const queue = job => { const done = line.then(job); line = done.catch(() => {}); return done; };   // one save at a time, in the order they tapped
  const show = () => { shot.style.objectPosition = at ? `${at.x}% ${at.y}%` : ''; };
  const wear = async () => {
    const blob = await new Promise(r => crop(dress(plain, look), at).toBlob(r, 'image/jpeg', .88));
    if (!K.sample) await api('cover', { method: 'POST', body: blob, headers: { 'X-Look': look, ...(at && { 'X-At': [at.x, at.y, at.z].join() }) } });
    coverImg = placed(await picture(URL.createObjectURL(blob))); shot.src = coverImg.src; show(); move.hidden = false; shot.hidden = looks.hidden = false; see.hidden = !on.length; waiting.forEach(w => w());
  };
  // gets the photo as they sent it, and keeps a copy if we don't have one yet
  const unwrap = async () => {
    if (plain) return;
    const p = kept ? await saved() : coverImg;
    if (!kept && !K.sample) { await api('original', { method: 'POST', body: await new Promise(r => dress(p, '').toBlob(r, 'image/jpeg', .92)) }); kept = true; }
    plain = p;
  };
  const move = button('Move or zoom', async () => {
    move.disabled = true; said.textContent = 'Opening your photo…';
    try {
      const [, frame] = await Promise.all([queue(unwrap), frameOf(K, on.length > 0)]);
      said.textContent = '';
      const next = await place(dress(plain, look), at, frame, K.photoOn.chat);
      if (next !== undefined) {
        said.textContent = 'Saving…';
        await queue(async () => { const before = at; at = next; try { await wear(); } catch (e) { at = before; throw e; } });
        said.textContent = K.sample ? 'Moved, on this device only.' : 'Saved. ' + (K.live ? 'Guests see it this way now.' : 'Your invitation shows it this way now.');
      }
    } catch (e) { said.textContent = oops(e); }
    move.disabled = false;
  });
  move.hidden = !coverImg; show();
  const picks = Object.entries(LOOKS).map(([id, name]) => {
    const i = make('input', { type: 'radio', name: 'look', value: id, checked: id === look });
    i.onchange = () => {
      said.textContent = 'Saving…';
      queue(async () => {
        const before = look; look = id;
        try {
          await unwrap(); await wear();
        } catch (e) { look = before; tick(); throw e; }
      }).then(() => { said.textContent = `${K.sample ? 'Showing' : 'Saved with'} the ${LOOKS[look]} look.`; }, e => { said.textContent = oops(e); });
    };
    return make('label', {}, i, make('span', { textContent: name }));
  });
  const tick = () => picks.forEach(l => { const i = $('input', l); i.checked = i.value === look; });
  const saved = async () => { const r = await fetch(K.base + '/api/original', { headers: { 'X-Key': key } }); if (!r.ok) throw Error('original'); return picture(URL.createObjectURL(await r.blob())); };
  const looks = make('fieldset', { className: 'styles', hidden: !coverImg }, make('legend', { textContent: 'Colours not matching your design? Try a look.' }), ...picks);
  const link = 'in the preview when you send your link', video = [has('save') && 'in your save-the-date video', has('ninong') && 'in your ninong and ninang videos'];
  const on = [K.photoOn.opening && 'on the opening of your invitation', K.photoOn.chat && 'in the RSVP chat', K.photoOn.reply && 'on your RSVP page'].filter(Boolean), places = [...on, ...video, !K.only && link].filter(Boolean);
  const seeIt = 'See it on your invitation';
  const see = K.sample ? button(seeIt, () => tryOn(said)) : make('a', { className: 'button', href: K.base, target: '_blank', textContent: seeIt });
  see.hidden = !on.length || !coverImg;
  const guide = [K.words.type === 'company' ? 'Use one clear, tall photo, or your logo with plain space around it.' : 'Use one clear, tall photo.',
    `Keep ${K.words.type === 'company' ? 'faces or your logo' : 'faces'} near the middle, because the edges may be cut off.`, 'Avoid screenshots, collages and photos with text.', 'JPG or PNG. Large photos are made smaller for you.'];
  section('Your photo', (on.length || K.only ? '' : 'This design has no space for a photo on the invitation itself. ') + `Your photo shows ${places.length > 1 ? places.slice(0, -1).join(', ') + ' and ' + places.at(-1) : places[0]}. You can change it any time.`,
    make('ul', { className: 'guide' }, ...guide.map(t => make('li', { textContent: t }))), shot, looks, make('div', { className: 'row' }, file('Choose a photo', async ([f]) => {
    said.textContent = 'Saving…';
    try {
      const s = await shrink(f, 1920, .88);
      await queue(async () => {
        if (!K.sample) await api('original', { method: 'POST', body: s.blob });
        plain = s.canvas; kept = true; look = 'original'; at = null; tick(); await wear();
      });
      said.textContent = (K.sample ? 'Added, on this device only. ' : 'Saved. ') + (Math.max(s.w, s.h) < 900 ? 'This photo is small, so it may look blurry. Use a bigger one if you have it.' : s.w > s.h * 1.1 ? 'It’s a wide photo, so the sides may be cut off. Tap “Move or zoom” to choose what shows.' : 'Tap “Move or zoom” if faces are cut off.');
    } catch (e) { said.textContent = oops(e); }
  }), move, see), said);
}

// ---------- the invitation ----------
if (has('invite', 'simple')) section('Your invitation', !has('invite') ? 'Choose your wording, and add ' + (/wedding|debut|binyag/.test(K.words.type) ? 'your parents’ names' : 'who’s hosting') + ', notes for your venue and what to wear. You’ll see your invitation change as you type.' : 'Add your message, program, dress code, ' + (K.words.type === 'wedding' ? 'wedding party, ' : 'special people, ') + 'story, photos and answers to common questions. You’ll see your invitation change as you type.',
  make('div', { className: 'row' }, make('a', { className: 'button main', href: K.base + '/invitation' + location.search, textContent: 'Fill in your invitation' }), make('a', { className: 'button', href: K.base + (K.sample ? location.search : ''), target: '_blank', textContent: 'Open it as a guest' })));

// ---------- guest list ----------
if (!K.only) section('Your guest list', 'Add your guests one by one or paste a list you already have. Then copy one link to send to everyone, and see who’s coming.',
  make('div', { className: 'row' }, make('a', { className: 'button main', href: K.base + '/guests' + location.search, textContent: 'Open your guest list' })));

// ---------- gifts ----------
if (has('gifts')) {
  const list = make('div'), said = say(), msg = make('textarea', { id: 'gm', rows: 2, maxLength: 300, value: K.gifts.message, placeholder: K.words.gifts });
  const rows = [];
  const add = (g = {}) => {
    const n = rows.length + '-' + Date.now(), f = (id, label, v, ph, max) => { const i = make('input', { id: id + n, type: 'text', value: v || '', placeholder: ph, maxLength: max }); return [make('div', {}, make('label', { htmlFor: id + n, textContent: label }), i), i]; };
    const [a, type] = f('t', 'GCash, Maya or bank', g.type, 'GCash', 24), [b, name] = f('n', 'Account name', g.name, '', 60), [c, number] = f('u', 'Number', g.number, '', 40), note = say();
    const img = make('img', { className: 'thumb', alt: 'QR code', hidden: !g.qr, src: g.qr ? `${K.base}/i/g/${g.qr}` : '' }), row = { get: () => ({ type: type.value, name: name.value, number: number.value, qr: row.qr }), qr: g.qr || '' };
    const el = make('div', { className: 'gift' }, make('div', { className: 'two' }, a, b, c), img, make('div', { className: 'row' }, file('Add QR code', async ([q]) => {
      note.textContent = 'Adding…';
      try { const s = await shrink(q, 1400, .92); if (!K.sample) row.qr = (await api('qr', { method: 'POST', body: s.blob })).id; img.src = URL.createObjectURL(s.blob); img.hidden = false; note.textContent = 'Added. Press Save gift details to publish it.'; } catch (e) { note.textContent = oops(e); }
    }), button('Remove', () => { rows.splice(rows.indexOf(row), 1); el.remove(); }, 'quiet')), note);
    rows.push(row); list.append(el);
  };
  (K.gifts.items.length ? K.gifts.items : [{ type: 'GCash' }]).forEach(add);
  const store = button('Save gift details', async () => {
    if (rows.map(r => r.get()).some(g => (g.name.trim() && !g.number.trim() || !g.type.trim() && g.number.trim()) && !g.qr)) { said.textContent = 'Nothing saved yet. Each account needs its bank or app, and a number or QR code.'; return; }
    store.disabled = true; said.textContent = 'Saving…';
    try { if (!K.sample) await api('gifts', { method: 'PUT', body: JSON.stringify({ message: msg.value, items: rows.map(r => r.get()) }) }); said.textContent = 'Saved. Please open the page and check every number and QR code yourself.'; } catch (e) { said.textContent = oops(e); }
    store.disabled = false;
  }, 'main');
  section('Gift registry', 'Guests can scan, save or copy these. Use the “receive money” QR code from your own app.', make('label', { htmlFor: 'gm', textContent: 'Your message to guests' }), msg, list,
    make('div', { className: 'row' }, button('Add another account', () => rows.length < 6 && add()), store, make('a', { className: 'button', href: K.base + '/gifts', target: '_blank', textContent: 'Open the page' }), K.only && button('Copy guest link', async () => { const url = K.site + '/gifts'; said.textContent = await copy(url) ? 'Copied. Send it to your guests.' : url; })), said);
}

// ---------- prints ----------
// The seat finder and photo wall need a QR code for guests, so they come with one even without the invite card and welcome sign.
const cards = has('cards') && !K.only;   // their QR codes open the invitation
const prints = [...(cards ? ['card', 'sign'] : has('seat') ? ['seats'] : []), ...(has('photos') ? ['tables'] : [])];
if (prints.length) {
  const box = make('div', { className: 'prints' }), said = say();
  section(cards ? 'Cards and signs to print' : 'Cards to print', 'These are ready for a print shop, or for your own printer. ' + (cards ? 'The invite card and welcome sign have 3 mm extra on each side for cutting. ' : '') + 'Print one first and scan it with your phone.', box, said);
  for (const k of prints) {
    const spot = make('div'); box.append(spot);
    const get = button('Download PDF', async () => { get.disabled = true; said.textContent = 'Making your PDF…'; try { save(await pdf(k, links), fileName(PRINTS[k].name) + '.pdf'); said.textContent = 'Done. Check your downloads.'; } catch (e) { said.textContent = 'This device couldn’t make the PDF. Please try on a computer.'; } get.disabled = false; });
    draw(k, links, 420).then(c => { c.setAttribute('role', 'img'); c.setAttribute('aria-label', PRINTS[k].name); spot.append(c, make('p', { style: 'margin:0 0 8px', textContent: `${PRINTS[k].name}, ${PRINTS[k].size}` }), get); });
  }
}

// a small copy of a chosen photo
const small = c => { const s = make('canvas', { width: Math.round(84 * c.width / c.height), height: 84 }); s.getContext('2d').drawImage(c, 0, 0, s.width, 84); return s; };

// ---------- videos ----------
const savable = await canSave();
function film(name, title, seconds) {
  const canvas = make('canvas', { className: 'video', role: 'img', 'aria-label': title }), play = button('Play'), said = say(), bar = make('progress', { max: 1, value: 0, hidden: true });
  const p = player(canvas, play); let now;
  // job makes the files; buttons are off until it's done
  const making = async (job, buttons = [get, play]) => {
    if (!savable) { said.textContent = 'This browser can’t save videos. Please open this page in Chrome on a computer.'; return; }
    p.stop(); buttons.forEach(b => { b.disabled = true; }); bar.value = 0; bar.hidden = false; said.textContent = 'Making your video. Please keep this page open.';
    try { await job(v => { bar.value = v; }); said.textContent = 'Done. Check your downloads.'; } catch (e) { console.error(e); said.textContent = 'This device couldn’t make the video. Please open this page in Chrome on a computer.'; }
    bar.hidden = true; buttons.forEach(b => { b.disabled = false; });
  };
  const get = button('Save video', () => {
    if (now.trial) { said.textContent = now.trial; return; }
    const f = now; return making(async tell => save(await mp4(f, tell), fileName(f.file || name) + '.mp4'));
  }, 'main');
  const row = make('div', { className: 'row' }, play, get);
  return { canvas, row, bar, said, play, get, making, set: async f => { now = f; canvas.hidden = row.hidden = !f; if (f) await p.set(f); } };
}
if (has('save')) {
  const v = film('save the date', 'Save-the-date video');
  section('Save-the-date video', '15 seconds, tall, for Facebook, Instagram and TikTok. For an OPM song, mute this one and add the song in the app.', v.canvas, v.row, v.bar, v.said);
  const set = () => saveTheDate(coverImg).then(f => v.set(f)); waiting.push(set); await set();
}

// ---------- ninong and ninang ----------
if (has('ninong')) {
  const v = film('ninong and ninang', 'Ninong and ninang video'), strip = make('div', { className: 'picks' }), who = make('div'), sample = { name: 'Ninong Jun', role: 'Ninong' };
  // names and words stay in this browser, so the couple can come back for more sponsors
  const place = 'ninong:' + K.base, kept = (() => { try { return !K.sample && JSON.parse(localStorage.getItem(place)) || {}; } catch (e) { return {}; } })();
  const roles = kept.roles || {}, typed = { ...Object.fromEntries(FIELDS.map(f => [f.id, f.value])), ...kept.typed };
  let shots = [], chosen = 0, turn = 0;
  const names = make('textarea', { id: 'nn', rows: 4, maxLength: 2400, value: kept.names || '', placeholder: 'Ninong Jun\nNinang Cora\nTito Ben and Tita Malou' });
  names.setAttribute('aria-describedby', 'nn-help');
  const people = () => [...new Set(names.value.split('\n').map(n => n.trim().replace(/\s+/g, ' ').slice(0, 60)).filter(Boolean))].slice(0, SPONSORS).map(name => ({ name, role: Object.hasOwn(roles, name) ? roles[name] : guess(name) }));
  const words = () => Object.fromEntries(FIELDS.map(f => [f.id, typed[f.id].trim() || f.value]));   // an emptied line goes back to ours
  const video = async p => ({ ...await askSponsor(p, shots.length ? shots : coverImg ? [coverImg] : [], words()), file: 'for ' + p.name });
  const noRole = p => `Choose Ninong or Ninang for ${p.name} first.`;
  const set = async () => {
    const mine = ++turn, p = people()[chosen], f = await video(p || sample);
    if (mine !== turn) return;
    if (!p) f.trial = 'Type a name first.'; else if (!p.role) f.trial = noRole(p);
    await v.set(f);
  };
  const keep = () => { if (!K.sample) try { localStorage.setItem(place, JSON.stringify({ names: names.value, roles, typed })); } catch (e) { /* private browsing */ } };
  const list = () => {
    const all = people(); chosen = Math.min(chosen, Math.max(0, all.length - 1)); every.hidden = all.length < 2; every.textContent = `Save all ${all.length} videos`;
    if (!all.length) return who.replaceChildren();
    const p = all[chosen], role = make('select', { id: 'nr' }, !p.role && make('option', { value: '', textContent: 'Choose one' }), ...ROLES.map(r => make('option', { value: r, textContent: r })));
    role.value = p.role; role.onchange = () => { roles[p.name] = role.value; keep(); list(); set(); };
    who.replaceChildren(make('fieldset', { className: 'styles' }, make('legend', { textContent: 'Show the video for' }), ...all.map((q, i) => {
      const r = make('input', { type: 'radio', name: 'sponsor', checked: i === chosen }); r.onchange = () => { chosen = i; list(); who.querySelectorAll('input')[i].focus(); set(); }; return make('label', {}, r, make('span', { textContent: q.name }));
    })), make('label', { htmlFor: 'nr', textContent: `Ask ${p.name} to be your` }), role);
  };
  names.oninput = list; names.onchange = () => { keep(); list(); set(); };
  const every = button('Save all videos', () => {
    const all = people(), lost = all.findIndex(p => !p.role);
    if (lost >= 0) { chosen = lost; list(); set(); v.said.textContent = noRole(all[lost]); return; }
    const size = 10, parts = Math.ceil(all.length / size);   // zips of ten, so phones and older computers don't run out of memory
    return v.making(async tell => {
      for (let i = 0; i < parts; i++) {
        const files = [];
        for (const [j, p] of all.slice(i * size, (i + 1) * size).entries()) {
          const n = i * size + j; v.said.textContent = `Making video ${n + 1} of ${all.length}, for ${p.name}. Please keep this page open.`;
          files.push({ name: `${String(n + 1).padStart(2, '0')} ${fileName('for ' + p.name)}.mp4`, bytes: new Uint8Array(await (await mp4(await video(p), t => tell((n + t) / all.length))).arrayBuffer()) });
        }
        save(zip(files), fileName('ninong and ninang videos') + (parts > 1 ? `-${i + 1}-of-${parts}` : '') + '.zip'); await wait(800);
      }
    }, [...box.querySelectorAll('button, input, textarea, select')]);
  });
  v.row.append(every);
  const box = section('Ninong and ninang video', 'A 15-second video for each sponsor, with their name in it. Send it to them on Messenger or Viber, and they can answer you there.',
    make('label', { htmlFor: 'nn', textContent: 'Your ninongs and ninangs' }), names, make('p', { className: 'note', id: 'nn-help', textContent: `One on each line, the way you call them. You can add up to ${SPONSORS}.` }), who,
    ...FIELDS.flatMap(f => { const i = make('textarea', { id: 'nf-' + f.id, rows: f.max > 60 ? 2 : 1, maxLength: f.max, value: typed[f.id] }); i.onchange = () => { typed[f.id] = i.value; keep(); set(); }; return [make('label', { htmlFor: i.id, textContent: f.label }), i]; }),
    make('div', { className: 'row' }, file('Choose 1 or 2 photos', async fs => {
      v.said.textContent = 'Opening your photos…'; const next = []; let bad = 0;
      for (const f of fs.slice(0, 2)) try { next.push((await shrink(f, 1920, .9)).canvas); } catch (e) { bad++; }
      if (next.length) { shots = next; strip.replaceChildren(...next.map(small)); }
      v.said.textContent = bad ? oops({ code: 'photo' }) : fs.length > 2 ? 'We used the first 2 photos.' : '';
      await set();
    }, { multiple: true })), make('p', { className: 'note', textContent: 'Without these, we use “Your photo” from the top of this page, or a drawing. Photos you choose here stay on this device.' }), strip, v.canvas, v.row, v.bar, v.said);
  waiting.push(set); list(); await set();
}

// ---------- seat finder ----------
if (has('seat')) section('Seat finder', 'Give each guest a table in your guest list, and add a short direction for each table, like “Left side, near the buffet”. Changes show right away, so you can fix seats even on the day.',
  make('p', { textContent: 'Guests open it from the QR code on your ' + (cards ? 'welcome sign.' : 'seat finder cards.') }),
  make('div', { className: 'row' }, make('a', { className: 'button main', href: K.base + '/guests' + location.search + '#tables', textContent: 'Set your tables' }), make('a', { className: 'button', href: K.base + '/seat', target: '_blank', textContent: 'Open the seat finder' })));

// ---------- photo wall ----------
if (has('photos')) {
  const grid = make('div', { className: 'grid' }), said = say(), count = make('p', { className: 'note' }), get = button('Download all photos', all);
  let photos = [];
  const tick = (id, text, k) => { const i = make('input', { type: 'checkbox', id }); i.onchange = async () => { try { if (!K.sample) await api('state', { method: 'POST', body: JSON.stringify({ [k]: i.checked }) }); said.textContent = 'Saved.'; } catch (e) { i.checked = !i.checked; said.textContent = oops(e); } }; return [make('label', { className: 'check' }, i, text), i]; };
  const [a, approve] = tick('ap', 'Check each photo before guests can see it', 'approve'), [b, closed] = tick('cl', 'Stop new photos', 'closed');
  section('Photo wall', 'Guests add photos with the QR code on your table cards' + (cards ? ' or welcome sign' : '') + '. Nobody can open the wall without that code or its link.', a, b,
    make('div', { className: 'row' }, make('a', { className: 'button', href: links.photos, target: '_blank', textContent: 'Open the photo wall' }), button('Copy guest link', async () => { said.textContent = await copy(links.photos) ? 'Copied. Share it only with your guests.' : links.photos; }), get, button('Refresh', load)), said, count, grid);
  async function load() {
    if (K.sample) { count.textContent = 'Your guests’ photos will show here, with buttons to hide or delete them.'; get.hidden = true; return; }
    try { const d = await api('photos'); photos = d.photos; approve.checked = d.approve; closed.checked = d.closed; count.textContent = photos.length ? `${photos.length} of ${d.most} photos` : 'No photos yet.'; get.hidden = !photos.length; show(); } catch (e) { count.textContent = 'We can’t load the photos right now. Please try Refresh.'; }
  }
  const src = (p, s) => `${K.base}/i/${s}/${p.id}` + (p.hidden ? '?k=' + encodeURIComponent(key) : '');
  function show() {
    grid.replaceChildren(...photos.map(p => {
      const off = p.hidden || p.waiting, act = async (f, e) => { e.target.disabled = true; try { await f(); await load(); } catch (err) { said.textContent = oops(err); e.target.disabled = false; } };
      return make('figure', { className: off ? 'off' : '' }, make('a', { href: src(p, 'p'), target: '_blank' }, make('img', { src: src(p, 't'), alt: p.caption || 'Guest photo', loading: 'lazy' })),
        make('figcaption', {}, p.caption, make('span', { textContent: (p.name ? 'from ' + p.name : 'No name') + (p.waiting ? ' · waiting for you' : p.hidden ? ' · hidden' : '') })),
        make('div', { className: 'row' }, button(off ? 'Show' : 'Hide', e => act(() => api('state', { method: 'POST', body: JSON.stringify({ id: p.id, show: off }) }), e)),
          button('Delete', e => { if (e.target.dataset.sure) return act(() => api('photos/' + p.id, { method: 'DELETE' }), e); e.target.dataset.sure = 1; e.target.textContent = 'Sure?'; setTimeout(() => { delete e.target.dataset.sure; e.target.textContent = 'Delete'; }, 4000); })));
    }));
  }
  async function all() {
    get.disabled = true; const size = 150, parts = Math.ceil(photos.length / size); let missed = 0;
    for (let i = 0; i < parts; i++) {
      const files = [], group = photos.slice(i * size, (i + 1) * size);
      for (let j = 0; j < group.length; j += 5) {
        said.textContent = `Getting photo ${i * size + j + 1} of ${photos.length}. Please keep this page open.`;
        files.push(...(await Promise.all(group.slice(j, j + 5).map(async (p, n) => {
          for (let t = 0; t < 3; t++) { try { const r = await fetch(src(p, 'p')); if (r.ok) return { name: String(i * size + j + n + 1).padStart(4, '0') + (p.name ? ' ' + p.name.replace(/[^\w ]+/g, '') : '') + '.jpg', bytes: new Uint8Array(await r.arrayBuffer()) }; } catch (e) { /* try again */ } await wait(800); }
          missed++; return null;
        }))).filter(Boolean));
      }
      save(zip(files), fileName(K.words.photos) + (parts > 1 ? `-${i + 1}-of-${parts}` : '') + '.zip'); await wait(800);
    }
    said.textContent = missed ? `${missed} photos didn’t download. Please try again.` : 'Done. Check your downloads, and keep a copy somewhere safe.'; get.disabled = false;
  }
  await load();
}

// ---------- thank-you ----------
if (has('thanks')) {
  const v = film('thank you', 'Thank-you video'), strip = make('div', { className: 'picks' }), words = make('div'), about = make('p', { className: 'note', role: 'status' }), typed = {}, trial = standIns(), STYLES = await stylesFor();
  let shots = [], style = STYLES[0], turn = 0;
  const set = async () => {
    const mine = ++turn, now = typed[style.id] ||= Object.fromEntries(style.fields.map(f => [f.id, f.value]));
    // an emptied message goes back to ours; the other boxes may stay empty
    const f = await thankYou(style, shots.length >= LEAST ? shots : trial, Object.fromEntries(style.fields.map(g => [g.id, now[g.id].trim() || (['message', 'headline'].includes(g.id) ? g.value : '')])));
    if (mine !== turn) return;   // they picked another style meanwhile
    if (shots.length < LEAST) f.trial = `Choose at least ${LEAST} photos first.`;
    await v.set(f);
  };
  const pick = async s => {
    style = s; about.textContent = s.about; typed[s.id] ||= Object.fromEntries(s.fields.map(f => [f.id, f.value]));
    words.replaceChildren(...s.fields.flatMap(f => {
      const id = 'ty-' + f.id, i = make('textarea', { id, rows: f.rows, maxLength: f.max, value: typed[s.id][f.id] });
      i.onchange = () => { typed[s.id][f.id] = i.value; set(); }; if (f.help) i.setAttribute('aria-describedby', id + '-help');
      return [make('label', { htmlFor: id, textContent: f.label }), i, f.help && make('p', { className: 'note', id: id + '-help', textContent: f.help })].filter(Boolean);
    }));
    await set();
  };
  const styles = make('fieldset', { className: 'styles' }, make('legend', { textContent: 'Style' }), ...STYLES.map((s, i) => { const r = make('input', { type: 'radio', name: 'style', value: s.id, checked: !i }); r.onchange = () => pick(s); return make('label', {}, r, make('span', { textContent: s.name })); }));
  section('Thank-you video', `Pick a style and press Play to see it. ${K.words.after}, choose ${LEAST} to ${MOST} photos. You’ll get a 30 to 60 second video, and more photos make it longer. Your photos stay on this device.`,
    styles, about, words, make('div', { className: 'row' }, file('Choose photos', async fs => {
      v.said.textContent = 'Opening your photos…'; const next = []; let bad = 0;
      for (const f of fs.slice(0, MOST)) try { next.push((await shrink(f, 1920, .9)).canvas); } catch (e) { bad++; }
      shots = next; strip.replaceChildren(...next.map(small));
      v.said.textContent = next.length < LEAST ? `Please choose at least ${LEAST} photos.` : fs.length > MOST ? `We used the first ${MOST} photos.` : bad ? `${bad} of those couldn’t be opened.` : '';
      await set();
    }, { multiple: true })), strip, v.canvas, v.row, v.bar, v.said);
  await pick(style);
}
