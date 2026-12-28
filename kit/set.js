// What the collections share: centred text that always fits its space, the words on the cards and signs, and the timing of a thank-you video.
import { K, make } from './lib.js';
import { words, lines, ease, clamp } from './art.js';
import { W, H, P, cover, show } from './video.js';
import { at, back, middle, sheet, fit, type, long, WORDS } from './thanks.js';
import { part, code, para } from './print.js';
import { big, wrap } from './ninong.js';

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

// ---------- smaller pieces the newer sets share ----------
// a QR code on the right with its words on the left, in a box that starts at l, t and is w wide
export function beside(x, { url, head, hint, l, t, w, q, hot = P.me, ink = P.ink, size, hintSize = size * .56, ...o }) {
  code(x, url, l + w - q / 2, t, q); const room = w - q - size * .8;
  stack(x, [{ text: head, size, wrap: 1, colour: hot, weight: 700, ...o }, { text: hint, size: hintSize, wrap: 1, weight: 500, colour: ink }], { cx: l + room / 2, top: t, room: q, max: room, centre: 1 });
}
// the photo wall in 2 columns, 3 on a computer, always adding to the shortest. dress(figure, i, photo) puts each photo in its frame
export function columns(photos, card, dress, extra = .5, step = .12) {
  const cols = Array.from({ length: innerWidth > 640 ? 3 : 2 }, (_, i) => ({ el: make('div', { className: 'col' }), h: i % 2 * step }));
  photos.forEach((p, i) => { const c = cols.reduce((a, b) => b.h < a.h - .01 ? b : a), f = card(p); c.h += p.h / p.w + extra; const b = f.querySelector('button'), m = make('div', { className: 'mount' }); f.classList.add('framed'); b.before(m); m.append(b); dress(m, i, p, f); c.el.append(f); });
  return cols.map(c => c.el);
}
export const svg = (cls, html) => { const el = make('div', { className: cls, 'aria-hidden': 'true' }); el.innerHTML = html; return el; };
export const round = (x, r, img) => { x.save(); x.beginPath(); x.arc(0, 0, r, 0, TAU); x.clip(); cover(x, img, 1.03, 1, [-r, -r, r * 2, r * 2]); x.restore(); };
export const pane = (x, w, h, r, img) => { x.save(); x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, r); x.clip(); cover(x, img, 1, 1, [-w / 2, -h / 2, w, h]); x.restore(); };

// ---------- whole services in a few lines: each set brings its own drawings, and this keeps the timing and the words the same ----------
// The thank-you video. scene(photos, T) makes the painter for the photos; hello(x, alpha, t) and close(x, size, t) paint what the first and last words stand on.
export const story = (id, name, about, { start = 3.2, end = 6.4, per = 2.3, poster = 2.2, look = {}, words: said, scene, hello, close, last = {} }) => ({
  id, name, about, fields: FIELD,
  make(photos, { message }) {
    const T = timing(photos.length, start, end, per), bye = ending(message, look), draw = scene(photos, T);
    return { seconds: T.seconds, poster, draw(x, t) {
      draw(x, t); const o = show(t, .2, T.start - .2, .5);
      if (o > 0) { x.save(); x.globalAlpha = o; hello?.(x, o, t); x.restore(); stack(x, [{ text: WORDS.thanks, size: 116, ...said }, { text: WORDS.celebrating, size: 54, colour: said.ink || P.ink }], { top: (said.y || 900) - 170, room: 340, max: said.max || 760, centre: 1, alpha: () => o }); }
      if (t > T.last) { const s = t - T.last; x.save(); close?.(x, back((s - .2) / .8), s); x.restore(); bye(x, s - .7, { y: 900, ...last }); }
    } };
  }
});
// The ninong and ninang video: greet(x, t, name) to 3.8 s, the client's two lines with or without photos, then asked(x, s, role, question) from 11 s.
export const asking = ({ behind, greet, framed, box = [720, 900], prop, asked, y = 760, colour = P.ink, poster = 2.4, text = {} }) => ({ name, role }, photos, typed) => {
  const back0 = sheet(W, H, x => behind(x, W, H)), scenes = [[typed.opening, 3.7, 7.3], [typed.wish, 7.3, 11]].map(([says, from, to], i) => { const img = photos[i] || photos[0]; return { says, from, to, img: img && framed(img, ...box) }; });
  return { seconds: 15, music: 15, poster, draw(x, t) {
    x.drawImage(back0, 0, 0); if (t < 4) greet(x, t, name, Math.min(ease((t - .7) / .6), 1 - clamp((t - 3.3) / .4)));
    for (const s of scenes) { const a = show(t, s.from, s.to, .5); if (a <= 0) continue; const rows = wrap(x, s.says, 66, W * .8); x.save(); x.globalAlpha = a; at(x, C, s.img ? y : 680, 0, s.img ? .97 + (t - s.from) * .008 : 1, () => s.img ? middle(x, s.img) : prop(x, t)); x.restore(); rows.forEach((r, i) => put(x, r, (s.img ? 1440 : 1170) + i * 92, 66, { weight: 700, colour, alpha: a, ...text })); }
    if (t > 10.9) asked(x, t - 11, role, typed.question, d => ease((t - 11 - d) / .6));
  } };
};
// the words that end that video, from top, in the middle of whatever they stand on
export const plea = (x, s, role, question, { top = 640, room = 500, max = 780, hot = P.me, ink = P.ink, soft = P.mute, size = 180, after = 1.2, ...o }) => stack(x, [{ text: question, size: 60, wrap: 1, colour: ink, gap: .5 }, { text: `${role}?`, name: 1, size, colour: hot, family: P.display, gap: .4, ...o }, { text: K.words.type === 'binyag' ? 'With love, from the family' : K.couple, size: 58, weight: 700, colour: ink, gap: .3 }, { text: K.dateLong, size: 46, colour: soft }], { top, room, max, centre: 1, alpha: i => ease((s - after - i * .3) / .6) });
// a table card: the words, the code, how to use it and the names
export function tablecard(x, w, h, url, head, hint, { hot = P.me, ink = P.ink, top = .2, code: ct = .32, q = .46, foot = .82, max = .74, ...o } = {}) {
  const c = w / 2; para(x, head, c, h * top, w * .068, w * max, { family: P.display, colour: hot, ...o }); code(x, url, c, h * ct, w * q); words(x, hint, { cx: c, y: h * foot, size: w * .042, family: P.body, weight: 700, colour: ink, max: w * max }); words(x, K.couple, { cx: c, y: h * (foot + .075), size: w * .06, family: P.display, colour: hot, max: w * max, ...o });
}
// the seat finder: a picture before, the same picture hurrying while it looks, then show(guest)
export const finder = (pic, show) => ({ before: pic, looking(out) { const el = pic(); el.classList.add('fast'); out.replaceChildren(el); }, show });
export const place = (d, word = 'Table') => { const { number } = seated(d); return [number && line(word, 'word'), line(d.table, number ? 'table' : 'table long')]; };
// the gift registry: a picture on every account's tab
export const tabbed = (cls, art, ...above) => (items, tabs, box) => { [...tabs.children].forEach((b, i) => b.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 120 110" aria-hidden="true">${art(i)}</svg>`)); return make('div', { className: 'tabset ' + cls }, ...above.map(a => a()), tabs, box); };
