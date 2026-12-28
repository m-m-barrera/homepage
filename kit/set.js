// What the collections share: centred text that always fits its space, the words on the cards and signs, and the timing of a thank-you video.
import { K, make } from './lib.js';
import { words, lines, ease } from './art.js';
import { W, P } from './video.js';
import { sheet, fit, type, long, WORDS } from './thanks.js';
import { part } from './print.js';
import { big } from './ninong.js';

export const C = W / 2, TAU = Math.PI * 2;
export const whom = () => K.second ? `${K.first} & ${K.second}` : K.couple;
export const spot = (i, k) => (Math.sin(i * k) * 43758.5453 % 1 + 1) % 1;   // the same scatter every time
export const put = (x, text, y, size, o = {}) => words(x, text, { cx: C, y, size, family: P.body, colour: P.ink, max: W * .84, ...o });
export function wash(x, w, h, ...stops) { const g = x.createLinearGradient(0, 0, 0, h); stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c)); x.fillStyle = g; x.fillRect(0, 0, w, h); }
export function slab(x, l, t, w, h, r, fill, edge, line = 3) { x.beginPath(); x.roundRect(l, t, w, h, r); if (fill) { x.fillStyle = fill; x.fill(); } if (edge) { x.strokeStyle = edge; x.lineWidth = line; x.stroke(); } }
export function path(x, points, fill, edge, line = 3) { x.beginPath(); points.forEach(p => x.lineTo(...p)); x.closePath(); if (fill) { x.fillStyle = fill; x.fill(); } if (edge) { x.strokeStyle = edge; x.lineWidth = line; x.stroke(); } }

// Lines of text under each other. They all get smaller together when they don't fit the room. Returns where they end.
// name: a long name takes two rows; wrap: a long sentence takes as many rows as it needs
export function stack(x, items, { cx = C, top, room = 1e5, max = W * .84, centre, alpha = () => 1 }) {
  const rows = [];
  items.filter(i => i && i.text).forEach((it, n) => {
    const o = { family: P.body, weight: 500, colour: P.ink, lead: 1.2, gap: .4, ...it }; let texts = [o.text], size = o.size;
    if (o.name) ({ rows: texts, size } = big(x, o.text, o.size, max)); else if (o.wrap) texts = lines(x, o.text, size, o.family, max, o.weight, o.italic);
    texts.forEach((text, j) => rows.push({ ...o, text, size, n, gap: j < texts.length - 1 ? 0 : o.gap }));
  });
  const tall = rows.reduce((h, r) => h + r.size * (r.lead + r.gap), 0) - (rows.length ? rows.at(-1).size * rows.at(-1).gap : 0), k = Math.min(1, room / tall);
  let y = top + (centre ? (room - tall * k) / 2 : 0);
  for (const r of rows) { const s = r.size * k, a = alpha(r.n); y += s * r.lead; if (a > 0) words(x, r.text, { ...r, cx, max, size: s, y: y - s * (r.lead - .7) / 2, alpha: a }); y += s * r.gap; }
  return y;
}
const title = o => ({ text: whom(), name: 1, family: P.display, lead: 1.08, gap: .3, ...o });
// the words on an invite card, for a card w wide
export function inviting(w, { hot, ink = P.ink, soft = P.mute, size = .105, dress = true, ...o }) {
  const [above, below] = K.words.card, then = part('Reception'), wear = dress && part('Dress code');
  return [{ text: above, size: w * .034, colour: soft }, title({ size: w * size, colour: hot, ...o }), { text: below, size: w * .034, colour: soft, gap: 1.1 },
    { text: `${K.day}, ${K.dateLong}`, size: w * .042, weight: 700, colour: ink }, { text: part('Ceremony') || K.place || 'Venue to follow', size: w * .034, colour: ink, wrap: 1, gap: .25 },
    then && { text: `${K.words.details.Reception || 'Reception'}: ${then}`, size: w * .034, colour: ink, wrap: 1, gap: .25 }, wear && { text: `Dress code: ${wear}`, size: w * .032, colour: soft, wrap: 1 }];
}
export function welcoming(w, { hot, ink = P.ink, soft = P.mute, size = .12, ...o }) {
  const [above, below] = K.words.sign;
  return [{ text: above, size: w * .038, colour: soft }, title({ size: w * size, colour: hot, ...o }), { text: below, size: w * .046, weight: 700, colour: ink }, { text: K.dateLong, size: w * .04, colour: ink }];
}
export const reply = () => K.rsvpBy ? `Scan to reply by ${K.rsvpBy}` : 'Scan to reply';
// the sign's code opens the welcome page when there's a seat finder or a photo wall
export function scan(links) { const seat = K.has.includes('seat'), wall = K.has.includes('photos'); return { url: seat || wall ? links.welcome : links.rsvp, says: seat && wall ? 'Find your seat and share your photos' : seat ? 'Find your seat' : wall ? 'Share your photos' : 'Scan to open our invitation' }; }
export const POINT = 'Point your phone camera at the code';

// ---------- the seat finder's answer ----------
export const line = (text, cls) => text && make('p', { className: cls, textContent: text });
export function seated(d, first = 'Seated with') {   // number: "12", not "Garden table"; nth: always the same number for the same table
  const number = /^\d+$/.test(d.table), g = d.group && d.group !== d.name ? d.group : '';
  return { number, nth: number ? +d.table : [...d.table].reduce((n, c) => n + c.charCodeAt(0), 0), group: g && `${first} ${/\bfamily$/i.test(g) && !/^(the|our)\b/i.test(g) ? 'the ' : ''}${g}` };
}
export const lines3 = (d, group) => [line(d.tableName, 'named'), line(d.directions, 'where'), line(group, 'note')].filter(Boolean);

// ---------- thank-you videos ----------
export const FIELD = [{ id: 'message', label: 'Your message', help: '', value: WORDS.message, max: 180, rows: 4 }];
export function timing(n, start, end, per = 2.3) { const seconds = long(start + end + n * per), each = (seconds - start - end) / n; return { start, seconds, each, last: seconds - end }; }
export const turn = (t, { start, each }, i) => t - start - i * each;   // seconds since photo i came on
export function ending(message, { w = 820, h = 560, size = 64, name = 112, wide = 880, ...o } = {}) {   // their message, then their names and the date
  const x = sheet(4, 4, () => {}).getContext('2d'), said = fit(x, message, { w, h, size, family: P.body }), who = big(x, K.couple, name, wide), tall = said.tall + who.rows.length * who.size * 1.08 + 170;
  return (x, t, { cx = C, y, ink = P.ink, hot = P.me, soft = ink }) => {   // y is the middle; t counts from when it starts
    let v = y - tall / 2; type(x, said, cx, v, ink, i => ease((t - .2 - i * .12) / .7), true); v += said.tall + 50;
    for (const r of who.rows) { v += who.size * 1.08; words(x, r, { cx, y: v, size: who.size, family: P.display, colour: hot, max: wide, alpha: ease((t - .9) / .7), ...o }); }
    words(x, K.dateLong, { cx, y: v + 86, size: 48, family: P.body, colour: soft, max: wide, alpha: ease((t - 1.2) / .7) });
  };
}
