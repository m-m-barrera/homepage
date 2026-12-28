import { K, $, make, copy, collection } from './lib.js';
const own = (await collection())?.gifts;   // this design's own way to pick an account
const app = $('#app'), { message, items } = K.gifts;

if (!items.length) app.append(make('p', { className: 'lead', textContent: 'This page is still being set up. Please check back soon.' }));
else {
  app.append(make('p', { className: 'lead', textContent: message || K.words.gifts }));
  const box = make('div', { className: 'panel center', role: 'tabpanel' });
  const tabs = make('div', { className: 'tabs', role: 'tablist' }, ...items.map((g, i) => make('button', { type: 'button', role: 'tab', textContent: g.type, onclick: () => pick(i) })));
  const pick = i => {
    const g = items[i], src = `${K.base}/i/g/${g.qr}`, said = make('p', { className: 'say', role: 'status' });
    [...tabs.children].forEach((t, j) => t.setAttribute('aria-selected', i === j));
    box.replaceChildren();
    if (g.qr) box.append(make('img', { className: 'qr', src, alt: `${g.type} QR code for ${g.name}` }));
    if (g.name) box.append(make('p', { className: 'who', textContent: g.name }));
    if (g.number) box.append(make('p', { className: 'num', textContent: g.number }));
    const row = make('div', { className: 'row', style: 'justify-content:center' });
    if (g.number) row.append(make('button', { type: 'button', className: 'main', textContent: 'Copy number', onclick: async () => { said.textContent = await copy(g.number.replace(/[\s-]/g, '')) ? `Copied. Paste it in ${g.type}.` : 'Please press and hold the number to copy it.'; } }));
    if (g.qr) row.append(make('a', { className: 'button', href: src, download: g.type.toLowerCase().replace(/\W+/g, '-') + '-qr.jpg', textContent: 'Save QR code' }));
    box.append(row, said);
    if (g.qr) box.append(make('p', { className: 'note', textContent: `On this phone? Save the QR code, then upload it in your ${g.type} app.` }));
    if (K.sample) box.append(make('p', { className: 'note', textContent: 'These are made-up numbers. Please don’t send money to them.' }));
  };
  if (own) app.append(own(items, tabs, box)); else { if (items.length > 1) app.append(tabs); app.append(box); }
  pick(0);

  const note = make('textarea', { id: 'note', rows: 3, maxLength: 500, required: true }), from = make('input', { id: 'from', type: 'text', maxLength: 60, autocomplete: 'name', required: true });
  const send = make('button', { className: 'main wide', type: 'submit', textContent: 'Send note', style: 'margin-top:16px' }), said = make('p', { className: 'say', role: 'status' });
  const form = make('form', { className: 'panel' }, make('h2', { textContent: 'Leave them a note' }), make('label', { htmlFor: 'from', textContent: 'Your name' }), from, make('label', { htmlFor: 'note', textContent: 'Your message' }), note, send, said);
  form.onsubmit = async e => {
    e.preventDefault(); send.disabled = true; said.textContent = 'Sending…';
    try {
      if (K.engine && K.live) {
        const r = await fetch(K.engine, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ kind: 'note', site: K.slug, name: from.value, message: note.value }) });
        if (!(await r.json()).ok) throw new Error('save');
      }
      form.replaceChildren(make('p', { className: 'lead', style: 'margin:0 auto', textContent: K.live && !K.sample ? `Salamat po! ${K.couple} will see your note.` : 'Salamat po! Notes are saved once this page is live.' }));
    } catch (err) { said.textContent = 'That didn’t go through. Please try again.'; send.disabled = false; }
  };
  app.append(form);
}
