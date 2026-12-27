// The guestbook: guests' wishes and photos on one wall.
import { K, $, make, api, shrink, wait } from './lib.js';
import { samples } from './book.js';
const app = $('#app'), store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private browsing */ } } };
const MINE = 'wall-' + K.slug, mine = JSON.parse(store.get(MINE) || '{}'), local = K.sample ? samples() : [];
let items = [], closed = false, sending = false, drawn = '', show = 'all', draft = '';

const src = (p, size) => p.url || `${K.base}/i/${size}/${p.id}`;
const lead = make('p', { className: 'lead', textContent: 'Leave a wish, add your photos, and see everyone else’s.' }), wall = make('div', { className: 'wall' });
const tabs = make('div', { className: 'tabs', role: 'group', 'aria-label': 'Show', hidden: true }, ...[['all', 'All'], ['wishes', 'Wishes'], ['photos', 'Photos']].map(([id, name]) => make('button', { type: 'button', value: id, textContent: name, onclick: () => { show = id; refresh(true); } })));
const sign = make('button', { type: 'button', className: 'main wide', textContent: 'Sign the guestbook', onclick: ask }), status = make('p', { className: 'say center', role: 'status', hidden: true });
const bar = make('div', { className: 'add' }, sign, status);
app.append(lead, tabs, wall);

async function refresh(same) {   // same: only the view changed, so don't ask the server again
  if (same !== true) try {
    if (K.sample) items = [...local];
    else { const d = await api('photos'); items = d.photos.filter(p => !p.hidden && !p.waiting); closed = d.closed; }
  } catch (e) { if (!items.length) lead.textContent = 'We can’t load the guestbook right now. Please refresh the page.'; return; }
  sign.hidden = closed || sending; if (closed) { status.hidden = false; status.textContent = 'The guestbook is closed. Salamat!'; }
  tabs.hidden = !(items.some(p => p.note) && items.some(p => !p.note));
  if (tabs.hidden) show = 'all';
  for (const b of tabs.children) b.setAttribute('aria-pressed', b.value === show);
  const now = show + items.map(p => p.id).join() + innerWidth; if (now === drawn) return; drawn = now;
  const list = items.filter(p => show === 'all' || (show === 'wishes' ? p.caption : !p.note));   // a photo with words is in both
  const n = (innerWidth > 640 ? 3 : 2) - (show === 'wishes'), cols = Array.from({ length: n }, () => ({ el: make('div'), h: 0 }));
  for (const p of list) {
    const c = cols.reduce((a, b) => b.h < a.h - .01 ? b : a), letters = p.caption.length * n / 2;   // about how tall it will be, to even out the columns
    c.h += p.note || show === 'wishes' ? .35 + letters * .0065 : p.h / p.w + .18 + letters * .005;
    c.el.append(p.note ? wish(p) : make('figure', { className: show === 'wishes' ? 'beside' : '' }, make('button', { type: 'button', onclick: () => view(p), 'aria-label': 'Open photo' + (p.name ? ' from ' + p.name : '') }, make('img', { src: src(p, 't'), alt: '', loading: 'lazy', width: p.w, height: p.h })),
      (p.caption || p.name) && make('figcaption', {}, p.caption || '', p.name && make('span', { textContent: 'from ' + p.name }))));
  }
  wall.replaceChildren(...cols.map(c => c.el));
  if (!list.length) wall.replaceChildren(make('p', { className: 'lead', textContent: 'No wishes yet. Yours could be the first.' }));
}
addEventListener('resize', () => K.ready && items.length && refresh(true));

const forget = async p => {
  if (K.sample) local.splice(local.indexOf(p), 1); else await api('photos/' + p.id, { method: 'DELETE', headers: { 'X-Undo': mine[p.id] } });
  delete mine[p.id]; store.set(MINE, JSON.stringify(mine)); refresh();
};
const wish = p => make('figure', { className: 'wish' }, make('blockquote', { textContent: p.caption }), make('figcaption', { textContent: p.name }),
  mine[p.id] && make('button', { type: 'button', className: 'quiet', textContent: 'Delete my wish', onclick: async e => {
    if (!e.target.dataset.sure) { e.target.dataset.sure = 1; e.target.textContent = 'Tap again to delete'; setTimeout(() => { delete e.target.dataset.sure; e.target.textContent = 'Delete my wish'; }, 4000); return; }
    e.target.disabled = true; try { await forget(p); } catch (err) { e.target.disabled = false; e.target.textContent = 'Please try again'; }
  } }));

function view(p) {
  const d = make('dialog', { className: 'view', 'aria-label': 'Photo' }), said = make('p', { className: 'say center', role: 'status' });
  const row = make('div', { className: 'row', style: 'justify-content:center' }, make('button', { type: 'button', textContent: 'Close', onclick: () => d.close() }));
  if (mine[p.id]) row.append(make('button', { type: 'button', className: 'quiet', textContent: 'Delete my photo', onclick: async e => {
    e.target.disabled = true;
    try { await forget(p); d.close(); }
    catch (err) { said.textContent = 'That didn’t work. Please try again.'; e.target.disabled = false; }
  } }));
  d.append(make('img', { src: src(p, 'p'), alt: '' }), (p.caption || p.name) && make('p', { className: 'words' }, p.caption, p.name && make('span', { textContent: 'from ' + p.name })) || '', said, row); d.onclose = () => d.remove(); d.onclick = e => { if (e.target === d) d.close(); };
  document.body.append(d); d.showModal();
}

function ask() {
  let files = [], urls = [];
  const d = make('dialog', { 'aria-label': 'Sign the guestbook' }), host = K.words.host[0].toUpperCase() + K.words.host.slice(1);
  const text = make('textarea', { id: 'wish', rows: 4, maxLength: 400, value: draft, placeholder: 'Write your message here' }), name = make('input', { id: 'by', type: 'text', maxLength: 40, value: store.get('wall-name') || '', autocomplete: 'name' });
  const input = make('input', { type: 'file', accept: 'image/*', multiple: true }), picks = make('div', { className: 'picks', hidden: true }), label = document.createTextNode('Add photos'), said = make('p', { className: 'say', role: 'status' });
  input.onchange = () => {
    if (!input.files.length) return;
    said.textContent = input.files.length > 20 ? 'You can add 20 photos at a time. We kept the first 20.' : '';
    files = [...input.files].slice(0, 20); input.value = ''; urls.forEach(URL.revokeObjectURL); urls = files.map(f => URL.createObjectURL(f));
    picks.replaceChildren(...urls.map(u => make('img', { src: u, alt: '' }))); picks.hidden = false; label.data = 'Choose other photos';
  };
  const form = make('form', { noValidate: true }, make('h2', { textContent: 'Sign the guestbook' }), make('label', { htmlFor: 'wish', textContent: 'Your wish' }), text,
    picks, make('div', { className: 'row' }, make('label', { className: 'button wide file' }, input, label)), make('label', { htmlFor: 'by', textContent: 'Your name' }), name,
    make('p', { className: 'note', textContent: 'You can send a wish, photos or both. Anyone with this link can see them. ' + host + ' can hide or delete them.' }), said,
    make('div', { className: 'row' }, make('button', { className: 'main', type: 'submit', textContent: 'Send' }), make('button', { type: 'button', textContent: 'Cancel', onclick: () => d.close() })));
  form.onsubmit = e => {
    e.preventDefault(); const w = text.value.trim(), by = name.value.trim();
    if (!w && !files.length) { said.textContent = 'Write a wish or add a photo first.'; text.focus(); return; }
    if (w && !by) { said.textContent = 'Please add your name, so they know who the wish is from.'; name.focus(); return; }
    store.set('wall-name', by); d.close(); send(files, by, w);
  };
  d.append(form); d.onclose = () => { draft = text.value; urls.forEach(URL.revokeObjectURL); d.remove(); };
  document.body.append(d); d.showModal();
}

const FINAL = ['closed', 'full', 'key', 'photo', 'words'];
async function put(path, options) {   // tries again when the signal drops
  for (let i = 0; ; i++) try { const r = await api(path, { method: 'POST', ...options }); mine[r.id] = r.undo; store.set(MINE, JSON.stringify(mine)); return r; }
  catch (e) { if (i > 1 || FINAL.includes(e.code)) throw e; await wait(1500 * (i + 1)); }
}

async function send(files, name, words) {
  sending = true; sign.hidden = true; status.hidden = false;
  let done = 0, failed = 0, held = false, why = '', left = words;   // the words go with the first photo that gets through, or on their own
  for (const f of files) {
    status.textContent = `Adding photo ${done + failed + 1} of ${files.length}. Please keep this page open.`;
    try {
      const big = await shrink(f, 2048, .86), small = await shrink(big.blob, 640, .76);
      if (K.sample) { const p = { id: String(Math.random()), url: URL.createObjectURL(big.blob), name, caption: left, w: small.w, h: small.h }; local.unshift(p); mine[p.id] = 'x'; }
      else held ||= (await put('photos', { body: new Blob([small.blob, big.blob]), headers: { 'X-Small': small.blob.size, 'X-W': small.w, 'X-H': small.h, 'X-Name': encodeURIComponent(name), 'X-Caption': encodeURIComponent(left) } })).waiting;
      left = ''; done++;
    } catch (e) { failed++; why = e.code; if (why === 'full' || why === 'closed') break; }
  }
  if (left && why !== 'full' && why !== 'closed') {
    status.textContent = 'Sending your wish…';
    try {
      if (K.sample) { const p = { id: String(Math.random()), note: true, name, caption: left }; local.unshift(p); mine[p.id] = 'x'; }
      else held ||= (await put('wishes', { body: JSON.stringify({ name, words: left }) })).waiting;
      left = '';
    } catch (e) { why = e.code; }
  }
  draft = left; sending = false; sign.hidden = false;   // a wish that didn't get through is still there when they try again
  const lost = failed && files.length - done;
  status.textContent = why === 'full' ? 'The guestbook is full. Please send yours to ' + K.words.host + ' directly.' : why === 'closed' ? 'The guestbook is closed.'
    : left ? 'Your wish didn’t go through. Check your signal, then tap Sign the guestbook to send it again.'
      : lost ? (words ? 'Your wish is in, but ' : '') + (why === 'photo' ? 'this phone couldn’t open some of those photos. Try a screenshot of them instead.' : `${lost} of ${files.length} photos didn’t go through. Check your signal and try those again.`)
        : held ? 'Salamat! It will show once ' + K.words.host + ' approves it.' : 'Salamat! You’re in the guestbook.';
  status.textContent = status.textContent[0].toUpperCase() + status.textContent.slice(1);
  if (done || words && !left) { if (show !== 'all') show = 'all'; await refresh(); scrollTo({ top: 0, behavior: 'smooth' }); }
}

if (!K.ready) lead.textContent = 'The guestbook opens soon.';
else { app.append(bar); refresh(); setInterval(() => { if (!document.hidden && !sending) refresh(); }, 45000); document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); }); }
