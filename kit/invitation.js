// Where a client fills in their invitation: fewer questions in Starter ("simple"), and otherwise the same questions for every design; the invitation beside them changes as they type.
import { K, $, make, api, key, shrink } from './lib.js';
import { groups, wordings, clean } from './invite-fields.js';

const app = $('#app'), type = K.words.type, two = !!K.second, answers = { ...K.answers }, PLACE = 'invite:' + K.base;
const button = (text, onclick, className = '') => make('button', { type: 'button', textContent: text, onclick, className });
const oops = e => ({ photo: 'We couldn’t open that picture. Please try a JPG or PNG.', 'not ready': 'Saving isn’t switched on yet. Please message us.' }[e.code] || 'That didn’t save. Please check your connection and try again.');
const store = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) { /* private browsing */ } };
let saved = JSON.stringify(clean(answers, type)), timer, turn = 0;
const pictures = { ...K.pictures };   // photos chosen just now, before they're on the website

// ---------- the invitation beside the form ----------
const frame = make('iframe', { title: 'Your invitation', className: 'peek' }), pane = make('div', { className: 'pane' }, make('div', { className: 'panebar' }, make('b', { textContent: 'Your invitation' }), make('span', { className: 'sizes', role: 'group', 'aria-label': 'Preview size' })), make('div', { className: 'screen' }, frame));
let wide = false, shown = false;
function fit() {   // a computer's screen, made small enough for the pane
  const box = frame.parentElement, w = wide ? 1200 : 390, k = Math.min(1, box.clientWidth / w);
  if (!box.clientWidth) return;
  frame.style.width = w + 'px'; frame.style.height = box.clientHeight / k + 'px'; frame.style.transform = `scale(${k})`; frame.style.marginLeft = Math.max(0, (box.clientWidth - w * k) / 2) + 'px';
}
const sizes = [['Phone', false], ['Computer', true]].map(([t, v]) => { const b = button(t, () => { wide = v; sizes.forEach(x => x.setAttribute('aria-pressed', x === b)); fit(); }); b.setAttribute('aria-pressed', v === wide); return b; });
pane.querySelector('.sizes').append(...sizes);
addEventListener('resize', fit);

async function peek(part) {
  if (!pane.clientWidth) return;   // hidden on phones until they tap Preview
  const mine = ++turn;
  try {
    const r = await fetch(K.base + '/api/peek' + location.search, { method: 'POST', body: JSON.stringify(clean(answers, type)), headers: { 'X-Key': key } });
    if (!r.ok) throw new Error();
    const html = await r.text(), old = frame.contentWindow, y = shown && old ? old.scrollY : 0;
    if (mine !== turn) return;
    frame.onload = () => { shown = true; frame.contentDocument.documentElement.style.scrollBehavior = 'auto'; frame.contentWindow.scrollTo(0, y); if (part) go(part); };
    frame.srcdoc = html; fit();
  } catch (e) { if (mine === turn) status.textContent = 'The preview can’t load right now. Your answers are still here.'; }
}
const go = part => { const el = frame.contentDocument?.getElementById(part); if (el) el.scrollIntoView(); };
const changed = part => {
  if (!K.sample) store(PLACE, JSON.stringify(answers));
  const same = JSON.stringify(clean(answers, type)) === saved;
  status.textContent = same ? '' : K.sample ? 'This is a sample, so nothing is saved.' : 'You have changes that aren’t saved.';
  clearTimeout(timer); timer = setTimeout(() => peek(part), 700);
};

// ---------- the questions ----------
const count = v => String(v || '').split('\n').filter(x => x.trim()).length;
function field(f, part) {
  const id = 'f-' + f.id, box = make('div', { className: 'field' + (f.half ? ' half' : '') });
  if (f.type === 'wording') {
    const ready = wordings(type, { event: K.words.label, two }), radio = (v, text) => {
      const r = make('input', { type: 'radio', name: 'wording', value: v, checked: (answers.wording || ready[0].id) === v });
      r.onchange = () => { answers.wording = v; own(); changed(part); };
      return make('label', { className: 'pick' }, r, make('span', { textContent: text }));
    };
    box.append(make('fieldset', {}, make('legend', { textContent: f.label }), ...ready.map(w => radio(w.id, w.text)), radio('own', 'Write my own')));
    return box;
  }
  if (f.type === 'photos') return photos(f, part, box);
  const long = !!f.rows, i = make(long ? 'textarea' : 'input', { id, maxLength: f.max, value: answers[f.id] || '', placeholder: f.ph || '' }), label = make('label', { htmlFor: id, textContent: f.label });
  if (long) { i.rows = f.rows; grow(i, f.rows); } else i.type = 'text';
  const help = f.help && make('p', { className: 'note', id: id + '-help', textContent: f.help }), n = f.half && make('span', { className: 'count' });
  if (help) i.setAttribute('aria-describedby', id + '-help');
  const tell = () => { if (n) { const c = count(i.value); n.textContent = c ? ' ' + c : ''; } };
  i.oninput = () => { answers[f.id] = i.value; if (long) grow(i, f.rows); tell(); changed(part); if (ready) ready.hidden = !!i.value.trim(); };
  i.onfocus = () => go(part);
  const ready = f.ready && button('Use our answer', () => { i.value = f.ready; i.oninput(); i.focus(); }, 'quiet');
  if (ready) ready.hidden = !!i.value.trim();
  if (n) label.append(n);
  tell(); box.append(label, ...[help, i, ready].filter(Boolean));
  return box;
}
function grow(i, rows) { i.rows = Math.min(20, Math.max(rows, i.value.split('\n').length)); }
function own() { const el = $('#f-own'); if (el) el.closest('.field').hidden = answers.wording !== 'own'; }

function photos(f, part, box) {
  const list = make('div', { className: 'shots' }), said = make('p', { className: 'say', role: 'status' });
  const input = make('input', { type: 'file', accept: 'image/*', multiple: true }), add = make('label', { className: 'button file' }, input, 'Add photos');
  const now = () => answers.photos ||= [];
  const show = () => {
    list.replaceChildren(...now().map((p, n) => {
      const c = make('input', { type: 'text', value: p.caption || '', maxLength: 80, placeholder: 'Caption, if you like', 'aria-label': 'Caption for photo ' + (n + 1) });
      c.oninput = () => { p.caption = c.value; changed(part); };
      const move = (d, name) => make('button', { type: 'button', className: 'quiet', textContent: name, disabled: !now()[n + d], onclick: () => { const a = now(); [a[n], a[n + d]] = [a[n + d], a[n]]; show(); changed(part); } });
      return make('div', { className: 'shotrow' }, make('img', { src: pictures[p.id] || `${K.base}/i/v/${p.id}`, alt: 'Photo ' + (n + 1) }), make('div', {}, c, make('div', { className: 'row' }, move(-1, 'Move up'), move(1, 'Move down'), button('Remove', () => { now().splice(n, 1); show(); changed(part); }, 'quiet'))));
    }));
    add.hidden = now().length >= 6;
  };
  input.onchange = async () => {
    const files = [...input.files]; input.value = '';
    if (K.sample) { said.textContent = 'You can add photos on your own page. This is only a sample.'; return; }
    const room = 6 - now().length; let bad = 0; said.textContent = 'Adding…';
    for (const file of files.slice(0, room)) try {
      const s = await shrink(file, 1600, .85), { id } = await api('picture', { method: 'POST', body: s.blob });
      pictures[id] = URL.createObjectURL(s.blob); now().push({ id, caption: '' }); show(); changed(part);
    } catch (e) { bad++; said.textContent = oops(e); }
    if (!bad) said.textContent = files.length > room ? 'You can have 6 photos, so we added the first ' + room + '.' : 'Added. Press Save to keep them.';
  };
  box.append(make('p', { className: 'label', textContent: f.label }), make('p', { className: 'note', textContent: 'Tall photos look best. JPG or PNG.' }), list, make('div', { className: 'row' }, add), said);
  show();
  return box;
}

// what the order already says, so nobody types it twice
const known = {
  places: K.details.filter(d => !/^Dress code:/.test(d)), dress: K.details.filter(d => /^Dress code:/.test(d)),
};
const about = g => g.about === 'places' ? (known.places.length ? ['From your order:', known.places, 'To change a venue or time, please message us.'] : ['Your venue is still to follow. Message us when you have it, and we’ll add it for free.'])
  : g.about === 'dress' ? (known.dress.length ? ['From your order:', known.dress, 'To change it, please message us.'] : [''])
    : g.about === 'gifts' ? [K.has.includes('gifts') ? 'Your GCash and bank details stay on your gift registry, which guests open from here.' : ''] : [g.about];

const status = make('p', { className: 'say', role: 'status' });
const save = button('Save', async () => {
  if (K.sample) { status.textContent = 'This is a sample, so nothing is saved. Your own page will save everything.'; return; }
  save.disabled = true; status.textContent = 'Saving…';
  try {
    const next = clean(answers, type);
    await api('invite', { method: 'PUT', body: JSON.stringify(next) });
    saved = JSON.stringify(next); store(PLACE, '');
    status.textContent = K.live ? 'Saved. Guests see it now.' : 'Saved. It’s on your invitation.';
  } catch (e) { status.textContent = oops(e); }
  save.disabled = false;
}, 'main');
const look = button('Preview', () => { const on = document.body.classList.toggle('looking'); look.textContent = on ? 'Back to the form' : 'Preview'; if (on) { fit(); peek(); } }, 'look');

const back = K.base + (type === 'wedding' ? '/couple' : '/host') + location.search;
const form = make('form', { className: 'ask' }, make('p', {}, make('a', { href: back, textContent: 'Back to your page' })), make('h1', { textContent: 'Your invitation' }),
  make('p', { textContent: 'Fill in what you want guests to see. Skip anything you don’t need, and it won’t show. You can come back and change it.' }));
form.onsubmit = e => e.preventDefault();
if (K.sample) form.append(make('p', { textContent: 'This is a sample with made-up answers. Try changing them.' }));

// what they typed last time but didn't save
const draft = (() => { try { return !K.sample && JSON.parse(localStorage.getItem(PLACE)); } catch (e) { return null; } })();
if (draft && JSON.stringify(clean(draft, type)) !== saved) { for (const k of Object.keys(answers)) delete answers[k]; Object.assign(answers, draft); status.textContent = 'We kept what you typed last time. Press Save when you’re happy with it.'; }

groups(type, K.simple).forEach((g, n) => {
  const d = make('details', { open: n === 0, id: 'g-' + g.part }, make('summary', { textContent: g.title }));
  d.addEventListener('toggle', () => { if (d.open) go(g.part); });
  for (const a of about(g)) if (Array.isArray(a)) d.append(make('ul', { className: 'known' }, ...a.map(t => make('li', { textContent: t })))); else if (a) d.append(make('p', { textContent: a }));
  d.append(make('div', { className: 'fields' }, ...g.fields.map(f => field(f, g.part))));
  form.append(d);
});
if (K.simple) form.append(make('p', { className: 'note', textContent: 'Want a program, ' + (type === 'wedding' ? 'your wedding party' : 'special people') + ', your story, photos and answers to common questions too? They come with Classic. Message us if you’d like to switch. What you’ve filled in here stays.' }));
app.append(form, pane, make('div', { className: 'savebar' }, status, look, save));
own(); fit(); peek();
addEventListener('beforeunload', e => { if (!K.sample && JSON.stringify(clean(answers, type)) !== saved) e.preventDefault(); });
