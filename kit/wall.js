import { K, $, make, api, shrink, wait } from './lib.js';
const app = $('#app'), store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private browsing */ } } };
const MINE = 'wall-' + K.slug, mine = JSON.parse(store.get(MINE) || '{}'), local = [];
let photos = [], closed = false, sending = false, drawn = '';

const src = (p, size) => p.url || `${K.base}/i/${size}/${p.id}`;
const lead = make('p', { className: 'lead', textContent: 'Our day through your eyes. Add your photos and see everyone else’s.' }), wall = make('div', { className: 'wall' });
const input = make('input', { type: 'file', accept: 'image/*', multiple: true }), pick = make('label', { className: 'button main wide file' }, input, 'Add photos'), status = make('p', { className: 'say center', role: 'status', hidden: true });
const bar = make('div', { className: 'add' }, pick, status);
app.append(lead, wall);

if (!K.ready) lead.textContent = 'The photo wall opens soon.';
else { app.append(bar); refresh(); setInterval(() => { if (!document.hidden && !sending) refresh(); }, 45000); document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); }); }

async function refresh() {
  try {
    if (K.sample) photos = local;
    else { const d = await api('photos'); photos = d.photos.filter(p => !p.hidden && !p.waiting); closed = d.closed; }
  } catch (e) { if (!photos.length) lead.textContent = 'We can’t load the photos right now. Please refresh the page.'; return; }
  pick.hidden = closed; if (closed) { status.hidden = false; status.textContent = 'The album is closed to new photos. Salamat!'; }
  const now = photos.map(p => p.id).join() + innerWidth; if (now === drawn) return; drawn = now;
  const n = innerWidth > 640 ? 3 : 2, cols = Array.from({ length: n }, () => ({ el: make('div'), h: 0 }));
  for (const p of photos) {
    const c = cols.reduce((a, b) => b.h < a.h - .01 ? b : a); c.h += p.h / p.w + .18;
    c.el.append(make('figure', {}, make('button', { type: 'button', onclick: () => view(p), 'aria-label': 'Open photo' + (p.name ? ' from ' + p.name : '') }, make('img', { src: src(p, 't'), alt: p.caption || '', loading: 'lazy', width: p.w, height: p.h })),
      (p.caption || p.name) && make('figcaption', {}, p.caption || '', p.name && make('span', { textContent: 'from ' + p.name }))));
  }
  wall.replaceChildren(...cols.map(c => c.el));
  if (!photos.length) wall.replaceChildren(make('p', { className: 'lead', textContent: 'No photos yet. Yours could be the first.' }));
}
addEventListener('resize', () => K.ready && photos.length && refresh.call());

function view(p) {
  const d = make('dialog', { className: 'view', 'aria-label': 'Photo' }), said = make('p', { className: 'say center', role: 'status' });
  const row = make('div', { className: 'row', style: 'justify-content:center' }, make('button', { type: 'button', textContent: 'Close', onclick: () => d.close() }));
  if (mine[p.id]) row.append(make('button', { type: 'button', className: 'quiet', textContent: 'Delete my photo', onclick: async e => {
    e.target.disabled = true;
    try { if (K.sample) local.splice(local.indexOf(p), 1); else await api('photos/' + p.id, { method: 'DELETE', headers: { 'X-Undo': mine[p.id] } }); delete mine[p.id]; store.set(MINE, JSON.stringify(mine)); d.close(); refresh(); }
    catch (err) { said.textContent = 'That didn’t work. Please try again.'; e.target.disabled = false; }
  } }));
  d.append(make('img', { src: src(p, 'p'), alt: p.caption || '' }), said, row); d.onclose = () => d.remove(); d.onclick = e => { if (e.target === d) d.close(); };
  document.body.append(d); d.showModal();
}

input.onchange = () => {
  const files = [...input.files].slice(0, 20); input.value = ''; if (!files.length) return;
  const d = make('dialog', { 'aria-label': 'Add photos' }), urls = files.map(f => URL.createObjectURL(f));
  const name = make('input', { id: 'by', type: 'text', maxLength: 40, value: store.get('wall-name') || '', autocomplete: 'name' }), cap = make('input', { id: 'cap', type: 'text', maxLength: 80 });
  const form = make('form', {}, make('h2', { textContent: files.length === 1 ? 'Add this photo?' : `Add these ${files.length} photos?` }), make('div', { className: 'picks' }, ...urls.map(u => make('img', { src: u, alt: '' }))),
    make('label', { htmlFor: 'by', textContent: 'Your name (optional)' }), name, make('label', { htmlFor: 'cap', textContent: 'Caption (optional)' }), cap,
    make('p', { className: 'note', textContent: 'Anyone with this link can see the wall. ' + K.words.host[0].toUpperCase() + K.words.host.slice(1) + ' can keep, hide or delete photos.' }),
    make('div', { className: 'row' }, make('button', { className: 'main', type: 'submit', textContent: 'Add to the wall' }), make('button', { type: 'button', textContent: 'Cancel', onclick: () => d.close() })));
  form.onsubmit = e => { e.preventDefault(); store.set('wall-name', name.value.trim()); d.close(); send(files, name.value.trim(), cap.value.trim()); };
  d.append(form); d.onclose = () => { urls.forEach(URL.revokeObjectURL); d.remove(); };
  document.body.append(d); d.showModal();
};

async function send(files, name, caption) {
  sending = true; pick.hidden = true; status.hidden = false;
  const failed = []; let done = 0, held = false, why = '';
  for (const f of files) {
    status.textContent = `Adding photo ${done + failed.length + 1} of ${files.length}. Please keep this page open.`;
    try {
      const big = await shrink(f, 2048, .86), small = await shrink(big.blob, 640, .76);
      if (K.sample) { const p = { id: String(Math.random()), url: URL.createObjectURL(big.blob), name, caption, w: small.w, h: small.h }; local.unshift(p); mine[p.id] = 'x'; }
      else for (let i = 0; ; i++) {
        try {
          const r = await api('photos', { method: 'POST', body: new Blob([small.blob, big.blob]), headers: { 'X-Small': small.blob.size, 'X-W': small.w, 'X-H': small.h, 'X-Name': encodeURIComponent(name), 'X-Caption': encodeURIComponent(caption) } });
          mine[r.id] = r.undo; held ||= r.waiting; store.set(MINE, JSON.stringify(mine)); break;
        } catch (e) { if (i > 1 || ['closed', 'full', 'key', 'photo'].includes(e.code)) throw e; await wait(1500 * (i + 1)); }
      }
      done++;
    } catch (e) { failed.push(f); why = e.code; if (why === 'full' || why === 'closed') break; }
  }
  sending = false; pick.hidden = false;
  status.textContent = !failed.length ? held ? 'Salamat! Your photos will show once ' + K.words.host + ' approves them.' : 'Salamat! Your photos are on the wall.'
    : why === 'full' ? 'The album is full. Please send your photos to ' + K.words.host + ' directly.' : why === 'closed' ? 'The album is closed to new photos.'
      : why === 'photo' ? 'This phone couldn’t open some of those photos. Try a screenshot of them instead.' : `${failed.length} of ${files.length} didn’t go through. Check your signal and try those again.`;
  await refresh(); if (done) scrollTo({ top: 0, behavior: 'smooth' });
}
