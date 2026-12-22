import { K, $, make, wait } from './lib.js';
const DEMO = {
  guests: [['Juan Dela Cruz', 'Dela Cruz Family', '3', ''], ['Lorna Reyes', 'Reyes Family', '2', ''], ['Paolo Santos', '', '5', '']],
  tables: [['1', 'Sampaguita', 1, 1], ['2', 'Ilang-Ilang', 1, 2], ['3', 'Rosal', 2, 1], ['4', 'Camia', 2, 2], ['5', 'Kamuning', 2, 3], ['6', 'Waling-Waling', 3, 1], ['7', 'Dama de Noche', 3, 2]]
};
const app = $('#app'), demo = !K.engine || !K.live;
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').trim().split(/\s+/);
const q = make('input', { id: 'name', type: 'text', autocomplete: 'name', maxLength: 80, required: true });
const go = make('button', { className: 'main wide', type: 'submit', textContent: 'Find my seat', style: 'margin-top:14px' }), said = make('p', { className: 'say center', role: 'status' }), out = make('div', { 'aria-live': 'polite' });
const form = make('form', {}, make('label', { htmlFor: 'name', textContent: 'Your first and last name' }), q, go);
app.append(form, said, out);
if (demo) said.textContent = 'Try the name Juan Dela Cruz, Lorna Reyes or Paolo Santos.';

async function find(name) {
  if (demo) {
    await wait(400);
    const hits = DEMO.guests.filter(g => norm(name).every(w => norm(g[0]).includes(w)));
    if (hits.length !== 1) return { found: false, ambiguous: hits.length > 1 };
    const [n, group, table, directions] = hits[0], t = DEMO.tables.find(x => x[0] === table);
    return { found: true, name: n, group, table, tableName: t[1], directions: directions || 'Beside the dance floor', tables: DEMO.tables.map(x => ({ table: x[0], row: x[2], place: x[3] })) };
  }
  for (let i = 0; ; i++) {
    try {
      const r = await fetch(`${K.engine}?action=seat&site=${encodeURIComponent(K.slug)}&name=${encodeURIComponent(name)}`, { signal: AbortSignal.timeout(20000) });
      const d = await r.json(); if (!('found' in d) && !d.ambiguous) throw new Error('busy'); return d;
    } catch (e) { if (i > 1) throw e; await wait(1200 * (i + 1)); }
  }
}

function map(tables, mine) {
  const NS = 'http://www.w3.org/2000/svg', el = (t, a, ...k) => { const e = document.createElementNS(NS, t); for (const [n, v] of Object.entries(a)) e.setAttribute(n, v); e.append(...k); return e; };
  const rows = [...new Set(tables.map(t => t.row))].sort((a, b) => a - b), svg = el('svg', { class: 'map', viewBox: `0 0 340 ${54 + rows.length * 62}`, role: 'img', 'aria-label': `Floor plan. Your table is in row ${rows.indexOf(tables.find(t => t.table === mine).row) + 1} from the front.` });
  svg.append(el('rect', { x: 95, y: 4, width: 150, height: 28, rx: 6, fill: 'none', stroke: 'var(--mono)' }), el('text', { x: 170, y: 18 }, 'Front'));
  rows.forEach((r, i) => {
    const line = tables.filter(t => t.row === r).sort((a, b) => a.place - b.place), gap = 340 / line.length, R = Math.min(24, gap * .42);
    line.forEach((t, j) => svg.append(el('g', { class: t.table === mine ? 'me' : '' }, el('circle', { cx: gap * (j + .5), cy: 72 + i * 62, r: R }), el('text', { x: gap * (j + .5), y: 72 + i * 62 }, t.table.slice(0, 4)))));
  });
  return svg;
}

form.onsubmit = async e => {
  e.preventDefault(); go.disabled = true; out.replaceChildren(); said.textContent = 'Looking…'; q.blur();
  try {
    const d = await find(q.value);
    if (d.ambiguous) said.textContent = 'A few guests share that name. Please type your full name.';
    else if (!d.found) said.textContent = 'We can’t find that name. Try it as written on your invitation, or ask the coordinator.';
    else if (!d.table) said.textContent = `Hi ${d.name}! Your table isn’t set yet. Please ask the coordinator.`;
    else {
      said.textContent = '';
      const number = /^\d+$/.test(d.table);
      out.append(make('div', { className: 'panel center', style: 'margin-top:20px' },
        make('p', { textContent: `Hi ${d.name}! You’re at`, style: 'margin:0' }), make('p', { className: 'table', textContent: number ? 'Table ' + d.table : d.table }),
        d.tableName && make('p', { className: 'who', textContent: d.tableName }), d.directions && make('p', { textContent: d.directions, style: 'margin:6px 0 0' }),
        d.group && d.group !== d.name && make('p', { className: 'note', textContent: 'Seated with ' + (/\bfamily$/i.test(d.group) && !/^(the|our)\b/i.test(d.group) ? 'the ' : '') + d.group }), d.tables?.length ? map(d.tables, d.table) : null));
      out.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  } catch (err) { said.textContent = 'The connection is slow right now. Please try again, or ask the coordinator.'; }
  go.disabled = false;
};
