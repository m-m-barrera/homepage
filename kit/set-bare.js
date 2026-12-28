// The Minimalist collection. One line that draws two rings, one very large ampersand, one dot among many that turns out to be yours,
// photos with a block of black behind them, a circle, a square and a triangle, and black panels that slide from photo to photo.
import { K } from './lib.js';
import { words, dot, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, sheet, middle, shape, smooth } from './thanks.js';
import { code } from './print.js';
import { C, TAU, whom, path, svg, pane, story, tablecard, finder, tabbed, saving, invite, signed, begging, hung, found, box } from './set.js';

const INK = '#111111', WHITE = '#FFFFFF', GREY = '#EDEDED', MID = '#6A6A6A', strict = { family: P.display, weight: 700 }, MARK = () => K.second ? '&' : whom()[0];
const blank = (x, w, h) => { x.fillStyle = WHITE; x.fillRect(0, 0, w, h); };

// ---------- save the date: one line ----------
const LINE = (() => { const p = [], loop = (cx, from, to) => { for (let i = 0; i <= 60; i++) { const a = from + (to - from) * i / 60; p.push([cx + Math.cos(a) * 190, 520 + Math.sin(a) * 190]); } }; for (let i = 0; i <= 30; i++) p.push([i * (C - 110) / 30, 710]); loop(C - 110, Math.PI / 2, Math.PI / 2 - TAU); for (let i = 1; i <= 14; i++) p.push([C - 110 + i * 220 / 14, 710]); loop(C + 110, Math.PI / 2, Math.PI / 2 - TAU); for (let i = 1; i <= 30; i++) p.push([C + 110 + i * (W - C - 110) / 30, 710]); return p; })();
export const save = saving({
  behind: blank, hot: INK, ink: INK, soft: MID, ...strict, name: 138, date: 92, top: 860, room: 800, max: 900, from: 3.6, with: { top: 1080, room: 600, look: { name: 116, date: 78 } },
  scene(x, t, photo, say) { const p = smooth((t - .4) / 3), move = photo ? smooth((t - 3.6) / .8) : 0; x.save(); x.globalAlpha = 1 - move; x.strokeStyle = INK; x.lineWidth = 9; x.lineCap = x.lineJoin = 'round'; x.beginPath(); LINE.slice(0, Math.max(1, Math.round(p * LINE.length))).forEach(q => x.lineTo(...q)); x.stroke(); x.restore(); if (move) at(x, C, 600, 0, 1, () => { const [a, b] = shape(photo, 820, 800); x.save(); x.beginPath(); x.rect(-a / 2, b / 2 - b * move, a, b * move); x.clip(); pane(x, a, b, 0, photo); x.restore(); }); say(); }
});

// ---------- ninong and ninang: underlined ----------
export const ask = begging({
  behind: blank, hot: INK, ink: INK, soft: MID, ...strict, size: 170, pad: 0, hello: 'One question for', panel(x, w, h, last) { x.fillStyle = WHITE; x.fillRect(-w / 2, -h / 2, w, h); x.fillStyle = INK; if (last) { x.fillRect(-w / 2, -h / 2, w, 12); x.fillRect(-w / 2, h / 2 - 12, w, 12); } else x.fillRect(-w / 2, h / 2 - 12, w, 12); }, frame(x, w, h) { x.fillStyle = INK; x.fillRect(-w / 2 + 34, -h / 2 + 34, w, h); }, say: { size: 140 },
  prop(x, t) { dot(x, 250 + Math.sin(t * 1.6) * 14, INK); }
});

// ---------- thank-you: sliding panels ----------
export const thanks = story('panels', 'Sliding panels', 'A black panel slides across, and the next photo is there. Made for Minimalist.', {
  look: { weight: 700, w: 780, name: 112, wide: 860 }, words: { colour: INK, ...strict, size: 118, y: 900 }, last: { y: 930, hot: INK, ink: INK, soft: MID }, hello(x) { x.fillStyle = INK; x.fillRect(110, 640, 860, 12); x.fillRect(110, 1130, 860, 12); }, close(x, s) { x.globalAlpha = clamp(s); x.fillStyle = INK; x.fillRect(110, 400, 860, 12); x.fillRect(110, 1450, 860, 12); },
  scene(photos, T) { const cards = photos.map(p => { const [a, b] = shape(p, 900, 1240); return sheet(a, b, (x, w, h) => at(x, w / 2, h / 2, 0, 1, () => pane(x, a, b, 0, p))); }), n = photos.length;
    return (x, t) => { blank(x, W, H); const i = Math.floor((t - T.start) / T.each), f = t - T.start - i * T.each; if (i >= 0 && i < n) { const c = cards[i]; at(x, C, 900, 0, 1, () => middle(x, c)); words(x, `${i + 1} of ${n}`, { cx: C, y: 1690, size: 44, family: P.body, weight: 500, colour: MID, max: 400 }); }
      const d = f > T.each / 2 ? f - T.each : f, k = i + (f > T.each / 2 ? 1 : 0); if (Math.abs(d) < .45 && k >= 0 && k <= n) { const p = smooth((d + .45) / .9), side = k % 4, a = side % 2 ? H : W, at0 = -a + p * 2 * a; x.fillStyle = INK; side === 0 ? x.fillRect(at0, 0, W, H) : side === 1 ? x.fillRect(0, at0, W, H) : side === 2 ? x.fillRect(-at0, 0, W, H) : x.fillRect(0, -at0, W, H); } }; }
});

// ---------- the printed pieces ----------
const mark = (x, w, cx, y, size, colour) => words(x, MARK(), { cx, y, size, ...strict, colour, max: w * 1.4 });
export const print = {
  card(x, w, h, links) { const u = w / 1080; blank(x, w, h); mark(x, w, w * .5, h * .63, w * 1.25, GREY); x.fillStyle = INK; x.fillRect(w * .08, h * .06, w * .84, 9 * u); x.fillRect(w * .08, h * .94, w * .84, 9 * u); invite(x, w, h, links, { hot: INK, ink: INK, soft: MID, ...strict, size: .115, top: .1, room: .52, max: .84, y: .695, q: .24 }); },
  sign(x, w, h, links) { const u = w / 1080; blank(x, w, h); x.fillStyle = INK; x.fillRect(0, 0, w, h * .36); x.save(); x.beginPath(); x.rect(0, 0, w, h * .36); x.clip(); mark(x, w, w * .5, h * .33, w * .66, WHITE); x.restore(); signed(x, w, h, links, { hot: INK, ink: INK, soft: MID, ...strict, size: .125, top: .395, room: .275, max: .86, box: [.08, .715, .84], q: .27, pad: .04, head: .058, paint: (l, t, a, b) => { x.fillStyle = INK; x.fillRect(l, t, a, 9 * u); x.fillRect(l, t + b, a, 9 * u); } }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; blank(x, w, h); x.fillStyle = INK; x.fillRect(0, 0, w, h * .2); at(x, w / 2, h * .1, 0, u, () => dot(x, 74, WHITE)); tablecard(x, w, h, url, head, hint, { hot: INK, ink: INK, ...strict, top: .285, code: .345, q: .5, foot: .815, max: .84 }); }
};

// ---------- seat finder: one dot is yours ----------
const DOTS = (on = -1) => Array.from({ length: 49 }, (_, i) => `<circle class="dt${i === on ? ' me1' : ''}" style="--i:${(i * 11) % 49}" cx="${20 + i % 7 * 40}" cy="${20 + Math.floor(i / 7) * 40}" r="7"/>`).join('');
const many = () => svg('pic many', `<svg viewBox="0 0 280 280">${DOTS()}</svg>`);
export const seat = finder(many, found('one1', n => `There you are, ${n}`, (table, rest) => [box('field1', svg('', `<svg viewBox="0 0 280 280">${DOTS()}</svg>`), box('big1', ...table)), ...rest], 'With'));

// ---------- photo wall: a block behind ----------
export const wall = hung('block1', () => '', .4);

// ---------- gift registry: circle, square, triangle ----------
export const gifts = tabbed('forms', i => ['<circle cx="60" cy="56" r="42"/>', '<path d="M20 16H100V96H20Z"/>', '<path d="M60 12L108 98H12Z"/>'][i % 3]);
