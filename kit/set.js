// What the collections share: centred text that always fits its space, the words on the cards and signs, and the timing of a thank-you video.
import { K, make } from './lib.js';
import { words, lines, ease, clamp } from './art.js';
import { W, H, P, cover, show } from './video.js';
import { at, back, middle, sheet, fit, type, long, WORDS, smooth, shape, shadow } from './thanks.js';
import { part, code, para } from './print.js';
import { big, wrap } from './ninong.js';

// The heavier letters the collections use. A canvas doesn't wait for a font, so without this the first words can come out in another one.
await Promise.all([[400, P.display], [600, P.display], [700, P.display], [600, P.body]].map(([w, f]) => document.fonts.load(`${w} 40px ${f}`, `ABCabc123&ñ${K.couple || ''}`).catch(() => {})));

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

// ---------- the shortest way to write a set: only drawings, colours and movement ----------
// the words of a save the date, for stack(); plain is another font for all but the names, for fonts that are hard to read when small
export const dated = ({ hot = P.me, ink = P.ink, soft = P.mute, name = 160, date = 96, first = hot, plain, ...o } = {}) => [{ text: 'Save the date', size: 60, colour: first, ...o, ...plain }, { text: whom(), name: 1, size: name, colour: ink, ...o, lead: 1.06 }, { text: K.words.video, size: 54, colour: soft }, { text: K.dateLong, size: date, colour: hot, ...o, ...plain }, { text: K.day, size: 48, colour: soft }, { text: K.place || 'Venue to follow', size: 54, weight: 700, colour: ink, wrap: 1 }, { text: 'Formal invitation to follow', size: 40, colour: soft }];
// a save the date: scene(x, t, photo) paints everything but the words, which come in one by one from `from` seconds
export const saving = ({ behind, scene, from = 4, top = 900, room = 800, max = 820, cx = C, step = .3, with: photoed = {}, ...o }) => photo => {
  const back0 = sheet(W, H, x => behind(x, W, H)), b = { top, room, max, cx, ...(photo ? photoed : {}) }, items = dated({ ...o, ...(photo ? photoed.look : {}) });
  return { seconds: 15, music: 15, poster: 11, still: 11, draw(x, t) { x.drawImage(back0, 0, 0); scene(x, t, photo, () => stack(x, items, { ...b, centre: 1, alpha: i => ease((t - from - i * step) / .7) })); } };
};
// an invite card's words and code; y is the top of the code, q its width, both as parts of the card
export function invite(x, w, h, links, { top = .15, room = .5, max = .74, y = .7, q = .25, cx = .5, codeX = cx, says = true, hot = P.me, ink = P.ink, soft = P.mute, ...o } = {}) {
  stack(x, inviting(w, { hot, ink, soft, ...o }), { cx: w * cx, top: h * top, room: h * room, max: w * max, centre: 1 }); code(x, links.rsvp, w * codeX, h * y, w * q);
  if (says) words(x, reply(), { cx: w * codeX, y: h * y + w * (q + .058), size: w * .036, family: P.body, weight: 700, colour: ink, max: w * max });
}
// a welcome sign's words, and its code with words beside it. box is [left, top, width]; paint(l, t, w, h) draws what it stands on
export function signed(x, w, h, links, { top = .16, room = .4, max = .74, box = [.12, .68, .76], q = .24, pad = .035, paint, hot = P.me, ink = P.ink, soft = P.mute, boxHot = hot, boxInk = ink, head = .05, headed = {}, ...o } = {}) {
  const { url, says } = scan(links), [l, t, bw] = [box[0] * w, box[1] * h, box[2] * w], p = pad * w, bh = q * w + p * 2; stack(x, welcoming(w, { hot, ink, soft, ...o }), { cx: w / 2, top: h * top, room: h * room, max: w * max, centre: 1 });
  paint?.(l, t, bw, bh); beside(x, { url, head: says, hint: POINT, l: l + p, t: t + p, w: bw - p * 2, q: q * w, size: w * head, hot: boxHot, ink: boxInk, family: P.display, ...o, ...headed, size: w * head });
}
// the ninong and ninang video: panel(x, w, h) paints what the words stand on, from its middle; frame(x, w, h) what a photo stands on
export const begging = ({ panel, frame, pad = 26, r = 0, hello = 'A special request for', hot = P.me, ink = P.ink, soft = P.mute, colour = P.ink, tall = [620, 960], wide = 900, box, y, over, size = 170, say = {}, ...o }) => asking({
  behind: o.behind, prop: o.prop, box, y, colour, text: o.text, poster: o.poster,
  framed: (img, w, h) => { const [a, b] = shape(img, w, h); return sheet(a + pad * 2 + 60, b + pad * 2 + 60, (x, A, B) => at(x, A / 2, B / 2, 0, 1, () => { frame(x, a + pad * 2, b + pad * 2); pane(x, a, b, r, img); })); },
  greet(x, t, name, a) { const p = back(t / .9), q = smooth((t - 3.3) / .6); at(x, C, 900 + (1 - p) * 900 - q * 1500, (1 - p) * .1, 1, () => { panel(x, wide, tall[0], 0); stack(x, [{ text: hello, size: 54, colour: soft }, { text: name, name: 1, size: 150, colour: hot, family: P.display, ...say }], { cx: 0, top: -tall[0] / 2 + 80, room: tall[0] - 160, max: wide - 160, centre: 1, alpha: () => a }); }); over?.(x, t); },
  asked(x, s, role, question) { const p = back(s / .8); at(x, C, 900 + (1 - p) * 900, (1 - p) * -.08, 1, () => panel(x, wide, tall[1], 1)); plea(x, s, role, question, { top: 900 - tall[1] / 2 + 90, room: tall[1] - 180, max: wide - 160, hot, ink, soft, size, ...say }); over?.(x, s + 11); }
});
const framer = ({ box = [760, 1000], pad = 24, foot = 0, r = 0, frame }) => (img, i) => { const [a, b] = shape(img, ...box); return sheet(a + pad * 2, b + pad * 2 + foot, (x, w, h) => { frame(x, w, h, i); at(x, w / 2, pad + b / 2, 0, 1, () => pane(x, a, b, r, img)); }); };
// thank-you scenes. One photo at a time: move(p, out, i, s) says where a photo is while it comes (p, 0 to 1) and goes (out): [right, down, turn, size, strength]
export const oneByOne = ({ behind, y = 930, come = .7, go = .5, shade = .22, move, around, ...f }) => (photos, T) => {
  const cards = photos.map(framer(f)), still = sheet(W, H, x => behind(x, W, H));
  return (x, t) => { x.drawImage(still, 0, 0); around?.under?.(x, t, T);
    photos.forEach((_, i) => { const s = turn(t, T, i); if (s < 0 || s > T.each + go) return; const [a, b, r, k, o = 1] = move(clamp(s / come), clamp((s - T.each) / go), i, s); if (o <= 0) return; x.save(); x.globalAlpha = o; at(x, C + a, y + b, r, k, () => { if (shade) shadow(x, cards[i].width, cards[i].height, shade); middle(x, cards[i]); around?.on?.(x, cards[i].width, cards[i].height, i, s); }); x.restore(); }); around?.over?.(x, t, T); };
};
// or a trip past all of them: world(x, v, t) paints the place, v is how many photos have gone by. axis: x goes right, y goes up, -y goes down
export const travel = ({ world, y = 930, gap = 1150, axis = 'x', tilt = .02, shade = .22, glide = 1.1, hold, over, bob = 0, ...f }) => (photos, T) => {
  const cards = photos.map(framer(f));
  return (x, t) => { let v = -1; for (let i = 0; i <= photos.length; i++) v += smooth((t - T.start - i * T.each + .6) / glide); world(x, v, t);
    cards.forEach((c, i) => { const d = (i - v) * gap; if (Math.abs(d) > 1700) return; const [a, b] = axis === 'x' ? [d, 0] : [0, axis === 'y' ? -d : d]; at(x, C + a, y + b + Math.sin(t * 1.4 + i) * bob, (i % 2 ? tilt : -tilt), 1, () => { hold?.(x, c.width, c.height, i, t); if (shade) shadow(x, c.width, c.height, shade); middle(x, c); over?.(x, c.width, c.height, i, t); }); }); };
};
// the photo wall: every photo gets a class, and html(i) on its frame
export const hung = (cls, html = () => '', extra = .5) => (photos, card) => columns(photos, card, (m, i, p, f) => { f.classList.add(cls); m.insertAdjacentHTML('beforeend', html(i)); }, extra);
// the seat finder's answer: hail(name), then what build(place, lines, d, nth) makes of the table and the other lines
export const found = (cls, hail, build, group) => d => { const { nth, group: g } = seated(d, group); return make('div', { className: 'answer ' + cls }, line(hail(d.name), 'hail'), ...[build(place(d), lines3(d, g), d, nth)].flat()); };
export const box = (cls, ...kids) => make('div', { className: cls }, ...kids.flat().filter(Boolean));
