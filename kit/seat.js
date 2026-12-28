import { K, $, make, wait, collection } from './lib.js';
const DEMO = {
  guests: [['Juan Dela Cruz', 'Dela Cruz Family', '3'], ['Lorna Reyes', 'Reyes Family', '2'], ['Paolo Santos', '', '5']],
  tables: [['2', 'Ilang-Ilang', 'Left side, near the buffet'], ['3', 'Rosal', 'Beside the dance floor'], ['5', 'Kamuning', 'Near the stage']]
};
const seat = (await collection())?.seat;   // this design's own way to show the table
const app = $('#app'), demo = !K.engine || !K.live;
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').trim().split(/\s+/);
const q = make('input', { id: 'name', type: 'text', autocomplete: 'name', maxLength: 80, required: true });
const go = make('button', { className: 'main wide', type: 'submit', textContent: 'Find my seat', style: 'margin-top:14px' }), said = make('p', { className: 'say center', role: 'status' }), out = make('div', { 'aria-live': 'polite' });
const form = make('form', {}, make('label', { htmlFor: 'name', textContent: 'Your first and last name' }), q, go);
app.append(form, said, out); if (seat) out.append(seat.before());
if (demo) said.textContent = 'Try the name Juan Dela Cruz, Lorna Reyes or Paolo Santos.';

// the sample can open with a guest already found: /w/sample/seat#Lorna Reyes
if (demo && location.hash.length > 1) { q.value = decodeURIComponent(location.hash.slice(1)); setTimeout(() => form.requestSubmit()); }

async function find(name) {
  if (demo) {
    await wait(400);
    const hits = DEMO.guests.filter(g => norm(name).every(w => norm(g[0]).includes(w)));
    if (hits.length !== 1) return { found: false, ambiguous: hits.length > 1 };
    const [n, group, table] = hits[0], t = DEMO.tables.find(x => x[0] === table);
    return { found: true, name: n, group, table, tableName: t[1], directions: t[2] };
  }
  for (let i = 0; ; i++) {
    try {
      const r = await fetch(`${K.engine}?action=seat&site=${encodeURIComponent(K.slug)}&name=${encodeURIComponent(name)}`, { signal: AbortSignal.timeout(20000) });
      const d = await r.json(); if (!('found' in d) && !d.ambiguous) throw new Error('busy'); return d;
    } catch (e) { if (i > 1) throw e; await wait(1200 * (i + 1)); }
  }
}

form.onsubmit = async e => {
  e.preventDefault(); go.disabled = true; seat ? seat.looking(out) : out.replaceChildren(); said.textContent = 'Looking…'; q.blur();
  try {
    const d = await find(q.value);
    if (d.ambiguous) said.textContent = 'A few guests share that name. Please type your full name.';
    else if (!d.found) said.textContent = 'We can’t find that name. Try it as written on your invitation, or ask the coordinator.';
    else if (!d.table) said.textContent = `Hi ${d.name}! Your table isn’t set yet. Please ask the coordinator.`;
    else {
      said.textContent = '';
      if (seat) out.replaceChildren(seat.show(d)); else {
      const number = /^\d+$/.test(d.table);
      out.append(make('div', { className: 'panel center', style: 'margin-top:20px' },
        make('p', { textContent: `Hi ${d.name}! You’re at`, style: 'margin:0' }), make('p', { className: 'table', textContent: number ? 'Table ' + d.table : d.table }),
        d.tableName && make('p', { className: 'who', textContent: d.tableName }), d.directions && make('p', { className: 'where', textContent: d.directions }),
        d.group && d.group !== d.name && make('p', { className: 'note', textContent: 'Seated with ' + (/\bfamily$/i.test(d.group) && !/^(the|our)\b/i.test(d.group) ? 'the ' : '') + d.group })));
      }
      out.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    if (seat && !d.table) out.replaceChildren(seat.before());
  } catch (err) { if (seat) out.replaceChildren(seat.before()); said.textContent = 'The connection is slow right now. Please try again, or ask the coordinator.'; }
  go.disabled = false;
};
