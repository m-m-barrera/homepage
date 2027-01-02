import { K, $, make, api, shrink, wait, collection } from './lib.js';
const own = (await collection())?.wall;   // this design's own wall
const app = $('#app'), store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private browsing */ } } };
const MINE = 'wall-' + K.slug, mine = JSON.parse(store.get(MINE) || '{}'), local = [];
if (K.sample) local.push(...samples());
let photos = [], closed = false, sending = false, drawn = '';

const src = (p, size) => p.url || `${K.base}/i/${size}/${p.id}`;
const lead = make('p', { className: 'lead', textContent: 'Our day through your eyes. Add your photos and see everyone else’s.' }), wall = make('div', { className: 'wall' });
const input = make('input', { type: 'file', accept: 'image/*', multiple: true }), pick = make('label', { className: 'button main wide file' }, input, 'Add photos'), status = make('p', { className: 'say center', role: 'status', hidden: true });
const bar = make('div', { className: 'add' }, pick, status);
app.append(lead, ...(K.ready && !K.sample && !K.live ? [make('p', { className: 'note center', style: 'margin:0 0 20px', textContent: 'Try it now: you can add up to 10 test photos. They’re cleared when your page goes live, so guests start with an empty wall.' })] : []), wall);

if (!K.ready) lead.textContent = 'The photo wall opens soon.';
else { app.append(bar); refresh(); setInterval(() => { if (!document.hidden && !sending) refresh(); }, 45000); document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); }); }

// drawn pictures in the design's colours, so the sample wall isn't empty
function samples() {
  const { me, accent, line, bg } = K.colours, round = (x, y, r, fill, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity="${o}"/>`;
  const person = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#2A211C"><circle cy="-92" r="17"/><path d="M-24 0V-46q0-24 24-24t24 24V0z"/></g>`;
  const lights = Array.from({ length: 9 }, (_, i) => round(20 + i * 45, 70 + Math.sin(i / 8 * Math.PI) * 46, 9, '#FFE7A8')).join('');
  return [
    ['Golden hour', 'Kevin', 500, round(200, 300, 74, '#fff', .75) + `<path d="M0 340q200-60 400 0v160H0z" fill="${me}" opacity=".7"/>` + person(172, 440, 1.1) + person(230, 440, 1)],
    ['Everyone on the dance floor!', 'Bea', 400, lights + person(90, 380, 1.3) + person(200, 390, 1.5) + person(310, 380, 1.3)],
    ['Cheers!', 'Paolo', 400, [130, 270].map((x, i) => `<g transform="rotate(${i ? -12 : 12} ${x} 200)" fill="#fff"><path d="M${x - 34} 90h68l-10 100q-24 26-48 0z" opacity=".9"/><path d="M${x - 4} 200h8v90h-8zM${x - 30} 290h60v9h-60z"/></g>`).join('')],
    ['Five layers of ube', 'Tita Lorna', 500, [[90, 340, 220], [122, 250, 156], [152, 170, 96]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="88" rx="10" fill="#fff"/><rect x="${x}" y="${y + 60}" width="${w}" height="12" fill="${accent}" opacity=".6"/>`).join('') + round(200, 150, 20, me) + `<rect x="60" y="428" width="280" height="14" rx="7" fill="${me}"/>`],
    ['Flowers from the table', 'Jessa', 480, `<path d="M150 300h100l-22 130h-56z" fill="#fff" opacity=".9"/>` + [[140, 230], [200, 190], [262, 230], [170, 280], [232, 284], [200, 240]].map(([x, y], i) => round(x, y, 42, [me, '#fff', accent][i % 3], .92) + round(x, y, 13, '#000', .12)).join('')],
    ['Barkada photo, finally', 'Nico', 380, person(80, 360, 1.3) + person(160, 370, 1.4) + person(240, 370, 1.4) + person(320, 360, 1.3)]
  ].map(([caption, name, h, art], i) => ({ id: 'sample-' + i, caption, name, w: 400, h, url: 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="${h}" viewBox="0 0 400 ${h}"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="${i % 2 ? bg : line}"/><stop offset="1" stop-color="${i % 2 ? me : accent}"/></linearGradient></defs><rect width="400" height="${h}" fill="#fff"/><rect width="400" height="${h}" fill="url(#g)" opacity=".8"/>${art}</svg>`) }));
}

async function refresh() {
  try {
    if (K.sample) photos = local;
    else { const d = await api('photos'); photos = d.photos.filter(p => !p.hidden && !p.waiting); closed = d.closed; }
  } catch (e) { if (!photos.length) lead.textContent = 'We can’t load the photos right now. Please refresh the page.'; return; }
  pick.hidden = closed; if (closed) { status.hidden = false; status.textContent = 'The album is closed to new photos. Salamat!'; }
  const now = photos.map(p => p.id).join() + innerWidth; if (now === drawn) return; drawn = now;
  const n = innerWidth > 640 ? 3 : 2, cols = Array.from({ length: n }, () => ({ el: make('div'), h: 0 }));
  const card = p => make('figure', {}, make('button', { type: 'button', onclick: () => view(p), 'aria-label': 'Open photo' + (p.name ? ' from ' + p.name : '') }, make('img', { src: src(p, 't'), alt: p.caption || '', loading: 'lazy', width: p.w, height: p.h })),
      (p.caption || p.name) && make('figcaption', {}, p.caption || '', p.name && make('span', { textContent: 'from ' + p.name })));
  if (own) wall.replaceChildren(...own(photos, card));
  else {
    for (const p of photos) { const c = cols.reduce((a, b) => b.h < a.h - .01 ? b : a); c.h += p.h / p.w + .18; c.el.append(card(p)); }
    wall.replaceChildren(...cols.map(c => c.el));
  }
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
        } catch (e) { if (i > 1 || ['closed', 'full', 'tried', 'key', 'photo'].includes(e.code)) throw e; await wait(1500 * (i + 1)); }
      }
      done++;
    } catch (e) { failed.push(f); why = e.code; if (['full', 'closed', 'tried'].includes(why)) break; }
  }
  sending = false; pick.hidden = false;
  status.textContent = !failed.length ? held ? 'Salamat! Your photos will show once ' + K.words.host + ' approves them.' : 'Salamat! Your photos are on the wall.'
    : why === 'tried' ? 'That’s all 10 test photos. To try another, open one you added and delete it. There’s room for all your guests’ photos once your page is live.' : why === 'full' ? 'The album is full. Please send your photos to ' + K.words.host + ' directly.' : why === 'closed' ? 'The album is closed to new photos.'
      : why === 'photo' ? 'This phone couldn’t open some of those photos. Try a screenshot of them instead.' : `${failed.length} of ${files.length} didn’t go through. Check your signal and try those again.`;
  await refresh(); if (done) scrollTo({ top: 0, behavior: 'smooth' });
}
