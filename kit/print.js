// Print-ready PDFs, drawn on this device at 300 dots per inch.
import qrcode from './vendor/qrcode.mjs';
import { K, make } from './lib.js';
import { corner, ground, words, lines, between, fontsReady, dark, mix } from './art.js';

const MM = 300 / 25.4, BLEED = 3;   // the 3 mm outside the cut line
export const PRINTS = {
  card: { name: 'Invite card', size: '5 × 7 in', w: 127, h: 177.8, bleed: BLEED },
  sign: { name: 'Welcome sign', size: 'A4', w: 210, h: 297, bleed: BLEED },
  tables: { name: 'Table cards', size: '4 on A4', w: 210, h: 297, bleed: 0 },
  seats: { name: 'Seat finder cards', size: '4 on A4', w: 210, h: 297, bleed: 0 },   // for a seat finder without the welcome sign
  cover: { name: 'Guestbook cover', size: 'A4', w: 210, h: 297, bleed: BLEED },
  pages: { name: 'Guestbook page', size: 'A4', w: 210, h: 297, bleed: 0 }   // guests write on it, so the paper stays white
};
const P = { ...K.colours };
// the design's colours for white paper: easy to write on, and light on ink
const onWhite = [P.accent, P.me, P.mono].find(c => dark(mix(c, '#000000', .2))) || mix(P.accent, '#000000', .55);
export const PAPER = { ...P, bg: '#FFFFFF', head: '#FFFFFF', them: '#FFFFFF', ink: '#2A2522', mute: '#6B635E', line: '#B9B1AB', accent: onWhite };
export const heading = K.words.type === 'company' ? 'Messages from our guests' : 'Wishes for ' + K.couple;

function code(x, url, cx, top, size) {
  const q = qrcode(0, 'M'); q.addData(url); q.make();
  const n = q.getModuleCount(), quiet = 4, m = size / (n + quiet * 2);
  x.fillStyle = '#FFFFFF'; x.beginPath(); x.roundRect(cx - size / 2, top, size, size, m * 2); x.fill();
  x.fillStyle = '#111111';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) x.fillRect(Math.floor(cx - size / 2 + (c + quiet) * m), Math.floor(top + (r + quiet) * m), Math.ceil(m) + 1, Math.ceil(m) + 1);
}
const accent = () => dark(P.bg) ? P.mono : P.accent;

function names(x, cx, y, size, max) {   // returns where the names end
  const o = { cx, family: P.display, colour: accent(), max };
  if (!K.second) { words(x, K.first, { ...o, y: y + size, size }); return y + size * 1.5; }
  const one = words(x, K.first, { ...o, y: y + size * .85, size });
  const s2 = Math.min(size, one * 1.15), at = between(x, K.first, K.second, { family: P.display, size: Math.max(one, s2), amp: size * .42, gap: size * 1.43, max }), base = y + size * .85;
  words(x, '&', { ...o, y: base + at.amp, size: size * .42, colour: P.mono });
  words(x, K.second, { ...o, y: base + at.next, size: s2 });
  return base + at.next + size * .32;
}
function para(x, text, cx, y, size, max, opt = {}) {
  for (const l of lines(x, text, size, opt.family || P.body, max, opt.weight)) { words(x, l, { cx, y, size, family: P.body, colour: P.ink, max, ...opt }); y += size * 1.4; }
  return y;
}
const part = k => (K.details || []).find(d => d.startsWith((K.words.details[k] || k) + ':'))?.replace(/^[^:]*: /, '') || '';   // k is the wedding name for it

const DRAW = {
  card(x, w, h, links) {
    ground(x, P, w, h);
    const s = w * .4;
    corner(x, K.design, P, 1, 0, 0, s, 0, 0); corner(x, K.design, P, 1, w, h, w * .31, 1, 1);
    const c = w / 2, max = w * .74;
    const [above, below] = K.words.card;
    if (above) words(x, above, { cx: c, y: h * .2, size: w * .036, family: P.body, colour: P.mute, max: w * .5 });
    let y = names(x, c, h * .215, w * .135, max) + h * .012;
    words(x, below, { cx: c, y: y + w * .02, size: w * .036, family: P.body, colour: P.mute, max }); y += w * .095;
    y = para(x, `${K.day}, ${K.dateLong}`, c, y, w * .046, max, { weight: 700 }) + w * .004;
    const where = part('Ceremony') || K.place || 'Venue to follow', then = part('Reception');
    y = para(x, where, c, y, w * .034, max); if (then) para(x, `${K.words.details.Reception || 'Reception'}: ${then}`, c, y, w * .034, max);
    const q = w * .27, top = h * .7;
    code(x, links.rsvp, c, top, q);
    words(x, K.rsvpBy ? `Scan to reply by ${K.rsvpBy}` : 'Scan to reply', { cx: c, y: top + q + w * .055, size: w * .036, family: P.body, weight: 700, colour: accent(), max: w * .42 });
  },
  sign(x, w, h, links) {
    ground(x, P, w, h);
    for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) corner(x, K.design, P, 1, a * w, b * h, w * (b ? .34 : .39), a, b);
    const c = w / 2;
    const [above, below] = K.words.sign;
    words(x, above, { cx: c, y: h * .215, size: w * .038, family: P.body, colour: P.mute, max: w * .6 });
    let y = names(x, c, h * .235, w * .135, w * .76);
    if (below) { words(x, below, { cx: c, y: y + w * .04, size: w * .052, family: P.body, weight: 700, colour: P.ink, max: w * .7 }); y += w * .06; }
    words(x, K.dateLong, { cx: c, y: y + w * .055, size: w * .042, family: P.body, colour: P.ink, max: w * .6 });
    const q = w * .3, top = h * .56, seat = K.has.includes('seat'), wall = K.has.includes('photos');
    code(x, seat || wall ? links.welcome : links.rsvp, c, top, q);
    words(x, seat && wall ? 'Find your seat and sign our guestbook' : seat ? 'Find your seat' : wall ? 'Sign our guestbook' : 'Scan to open our invitation', { cx: c, y: top + q + w * .075, size: w * .05, max: w * .56, family: P.display, colour: accent() });
    words(x, 'Point your phone camera at the code', { cx: c, y: h * .872, size: w * .024, family: P.body, colour: P.mute, max: w * .5 });
  },
  tables(x, w, h, links) { cards4(x, w, h, links.photos, 'Sign our guestbook', 'Scan to leave a wish or add your photos'); },
  seats(x, w, h, links) { cards4(x, w, h, links.seat, 'Find your seat', 'Scan and type your name'); },
  cover,
  pages(x, w, h) {   // space for 4 guests, with room on the left for binding
    x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, w, h);
    const left = w * .115, right = w * .93, c = (left + right) / 2, top = h * .155, tall = h * .203;
    corner(x, K.design, PAPER, 1, w, 0, w * .2, 1, 0);
    words(x, heading, { cx: c, y: h * .09, size: w * .052, family: P.display, colour: PAPER.accent, max: w * .5 });
    x.strokeStyle = PAPER.line; x.lineWidth = w * .0012;
    const rule = (a, y, b) => { x.beginPath(); x.moveTo(a, y); x.lineTo(b, y); x.stroke(); };
    for (let i = 0; i < 4; i++) {
      const y = top + i * tall, step = tall * .172;   // about 10 mm between lines
      for (let l = 1; l <= 4; l++) rule(left, y + l * step, right);
      const from = y + 5 * step; x.font = `500 ${w * .021}px ${P.body}`; x.textAlign = 'left'; x.fillStyle = PAPER.mute;
      x.fillText('From', left + (right - left) * .45, from); rule(left + (right - left) * .45 + x.measureText('From ').width + w * .008, from, right);
    }
  }
};
export function cover(x, w, h, links, line) {   // for the printed guestbook and the keepsake
  ground(x, P, w, h);
  for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) corner(x, K.design, P, 1, a * w, b * h, w * (b ? .34 : .39), a, b);
  const c = w / 2;
  words(x, 'Guestbook', { cx: c, y: h * .36, size: w * .042, family: P.body, colour: P.mute, max: w * .6 });
  const y = names(x, c, h * .38, w * .135, w * .76);
  words(x, K.dateLong, { cx: c, y: y + w * .055, size: w * .042, family: P.body, colour: P.ink, max: w * .6 });
  if (line) words(x, line, { cx: c, y: y + w * .13, size: w * .032, family: P.body, colour: P.mute, max: w * .6 });
}
function cards4(x, w, h, url, title, hint) {
  for (let i = 0; i < 4; i++) {
    const cw = w / 2, ch = h / 2;
    x.save(); x.translate(i % 2 * cw, Math.floor(i / 2) * ch); x.beginPath(); x.rect(0, 0, cw, ch); x.clip();
    ground(x, P, cw, ch); corner(x, K.design, P, 1, 0, 0, cw * .42, 0, 0); corner(x, K.design, P, 1, cw, ch, cw * .3, 1, 1);
    const c = cw / 2;
    let y = para(x, title, c, ch * .3, cw * .078, cw * .62, { family: P.display, colour: accent() });
    const q = cw * .42; code(x, url, c, y - cw * .02, q);
    y += q + cw * .05; words(x, hint, { cx: c, y, size: cw * .037, family: P.body, colour: P.ink, max: cw * .8 });
    words(x, K.couple, { cx: c, y: y + cw * .085, size: cw * .06, family: P.display, colour: accent(), max: cw * .5 });
    x.restore();
  }
  x.strokeStyle = mix(P.line, '#808080', .5); x.lineWidth = 2; x.setLineDash([14, 14]);
  x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke(); x.setLineDash([]);
}

// The public sample: SAMPLE all over, so it can't be cropped off or lost on a photo, and each table card has one too.
function sampleMark(x, w, h) {
  const size = w * .1, across = size * 5.6, down = size * 3.4, reach = Math.hypot(w, h) / 2;
  x.save(); x.translate(w / 2, h / 2); x.rotate(-.5); x.globalAlpha = .3; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `700 ${size}px sans-serif`;
  x.lineWidth = size * .07; x.lineJoin = 'round'; x.strokeStyle = '#000000'; x.fillStyle = '#FFFFFF';
  const rows = Math.ceil(reach / down), columns = Math.ceil(reach / across) + 1;
  for (let r = -rows; r <= rows; r++) for (let c = -columns; c <= columns; c++) { const at = (c + (r % 2 ? .5 : 0)) * across; x.strokeText('SAMPLE', at, r * down); x.fillText('SAMPLE', at, r * down); }
  x.restore();
}
export function stamp(x, w, h) {   // on the public sample always, and on orders until they're paid
  if (K.sample) return sampleMark(x, w, h);
  if (K.live) return;
  x.save(); x.translate(w / 2, h / 2); x.rotate(-.5); x.globalAlpha = .28; x.fillStyle = P.ink; x.textAlign = 'center'; x.font = `700 ${w * .17}px sans-serif`; x.fillText('PREVIEW', 0, 0); x.restore();
}

export async function draw(kind, links, wide) {
  await fontsReady(P);
  const p = PRINTS[kind], full = Math.round((p.w + p.bleed * 2) * MM), tall = Math.round((p.h + p.bleed * 2) * MM), k = wide ? wide / full : 1;
  const c = make('canvas', { width: Math.round(full * k), height: Math.round(tall * k) }), x = c.getContext('2d');
  x.scale(k, k);
  DRAW[kind](x, full, tall, links);   // words and codes sit well inside the cut line
  x.setTransform(1, 0, 0, 1, 0, 0); stamp(x, c.width, c.height);
  return c;
}
export const jpeg = async (c, quality = .94) => ({ w: c.width, h: c.height, jpg: new Uint8Array(await (await new Promise(r => c.toBlob(r, 'image/jpeg', quality))).arrayBuffer()) });
export const pdf = async (kind, links) => bind([await jpeg(await draw(kind, links))], PRINTS[kind]);

// One PDF from finished pages. Sizes are in millimetres; every page is the same size.
export function bind(pages, { w, h, bleed = 0 }) {
  const pt = 72 / 25.4, W = (w + 2 * bleed) * pt, H = (h + 2 * bleed) * pt, t = bleed * pt, f = n => n.toFixed(2);
  const enc = new TextEncoder(), out = [], at = []; let n = 0;
  const add = b => { const u = typeof b === 'string' ? enc.encode(b) : b; out.push(u); n += u.length; };
  const obj = (i, b) => { at[i] = n; add(`${i} 0 obj\n`); b.forEach(add); add('\nendobj\n'); };
  const draws = `q ${f(W)} 0 0 ${f(H)} 0 0 cm /Im Do Q`;
  add('%PDF-1.4\n'); add(new Uint8Array([37, 226, 227, 207, 211, 10]));
  obj(1, ['<< /Type /Catalog /Pages 2 0 R >>']);
  obj(2, [`<< /Type /Pages /Kids [${pages.map((_, i) => 4 + i * 2 + ' 0 R').join(' ')}] /Count ${pages.length} >>`]);
  obj(3, [`<< /Length ${draws.length} >>\nstream\n${draws}\nendstream`]);
  pages.forEach((p, i) => {
    const a = 4 + i * 2;
    obj(a, [`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${f(W)} ${f(H)}] /BleedBox [0 0 ${f(W)} ${f(H)}] /TrimBox [${f(t)} ${f(t)} ${f(W - t)} ${f(H - t)}] /Resources << /XObject << /Im ${a + 1} 0 R >> >> /Contents 3 0 R >>`]);
    obj(a + 1, [`<< /Type /XObject /Subtype /Image /Width ${p.w} /Height ${p.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpg.length} >>\nstream\n`, p.jpg, '\nendstream']);
  });
  const x = n; add(`xref\n0 ${at.length}\n0000000000 65535 f \n${at.slice(1).map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size ${at.length} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF\n`);
  return new Blob(out, { type: 'application/pdf' });
}
