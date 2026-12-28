// The Puzzle collection. A picture that puts itself together, a card edged with pieces, two pieces that fit, a missing piece with a question,
// your piece of the table plan, photos shaped like pieces and a video solved photo by photo.
import { mix, words, star, heart, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, sheet, middle, shape, smooth, shadow } from './thanks.js';
import { code } from './print.js';
import { C, TAU, spot, path, line, turn, svg, pane, story, tablecard, finder, place, tabbed, saving, invite, signed, begging, hung, found, box } from './set.js';

const BLUE = P.me, INK = P.ink, ROSE = '#F0668A', SUN = '#FFC64D', MINT = '#4CC3A5', SKY = '#6FB6F2', WHITE = '#FFFFFF', TINT = [BLUE, ROSE, SUN, MINT, SKY], play = { family: P.display, weight: 600 };

// ---------- drawings ----------
// the outline of a piece w by h around the middle. t, r, b and l are 1 for a knob, -1 for a hole and 0 for a straight side
function outline(x, w, h, [t, r, b, l], k = Math.min(w, h)) { const q = k * .15, side = (len, d, go) => { if (d) { const m = len / 2; go(m - q * .62, 0); go(m - q * 1.15, d * q * .75, m - q * .9, d * q * 1.75, m, d * q * 1.75, 1); go(m + q * .9, d * q * 1.75, m + q * 1.15, d * q * .75, m + q * .62, 0, 1); } go(len, 0); }; x.beginPath(); x.moveTo(-w / 2, -h / 2); const put2 = f => (...a) => { if (a.length > 2) { const p = f(a[0], a[1]), z = f(a[2], a[3]), e = f(a[4], a[5]); x.bezierCurveTo(...p, ...z, ...e); } else x.lineTo(...f(a[0], a[1])); }; side(w, t, put2((a, d) => [-w / 2 + a, -h / 2 - d])); side(h, r, put2((a, d) => [w / 2 + d, -h / 2 + a])); side(w, b, put2((a, d) => [w / 2 - a, h / 2 + d])); side(h, l, put2((a, d) => [-w / 2 - d, h / 2 - a])); x.closePath(); }
const piece = (x, w, h, sides, fill, edge = 'rgba(255,255,255,.55)', wide = 5) => { outline(x, w, h, sides); x.fillStyle = fill; x.fill(); if (edge) { x.strokeStyle = edge; x.lineWidth = wide; x.stroke(); } };
// which sides of piece i, j in an n by m puzzle have knobs
const sides = (i, j, n, m) => { const v = (a, b) => ((a * 3 + b * 5) % 2 ? 1 : -1), u = (a, b) => ((a * 7 + b * 2 + (b >> 1)) % 2 ? 1 : -1); return [j ? -v(i, j - 1) : 0, i < n - 1 ? u(i, j) : 0, j < m - 1 ? v(i, j) : 0, i ? -u(i - 1, j) : 0]; };
// a w by h picture in n by m pieces; go(i, j, k) says how far each piece still is: [right, down, turn]
const cut = (x, w, h, n, m, paint, go, line = 'rgba(255,255,255,.7)') => { const a = w / n, b = h / m; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const g = go(i, j, j * n + i); if (!g) continue; const cx = -w / 2 + (i + .5) * a, cy = -h / 2 + (j + .5) * b; at(x, cx + g[0], cy + g[1], g[2], 1, () => { x.save(); outline(x, a, b, sides(i, j, n, m)); x.clip(); x.translate(-cx, -cy); paint(i, j); x.restore(); outline(x, a, b, sides(i, j, n, m)); x.strokeStyle = line; x.lineWidth = 4; x.stroke(); }); } };
const table = (x, w, h) => { x.fillStyle = P.bg; x.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) at(x, spot(i, 3.7) * w, spot(i, 8.3) * h, spot(i, 5) * 6, w / 1080, () => piece(x, 100, 100, [1, -1, 1, -1].map((s, k) => (i >> k) % 2 ? s : -s), mix(TINT[i % 5], P.bg, .82), null)); };

// ---------- save the date: it all fits ----------
export const save = saving({
  behind: table, hot: BLUE, first: ROSE.replace('F0668A', 'B93456'), ...play, name: 160, date: 116, top: 1010, room: 700, from: 3.8,
  scene(x, t, photo, say) { const [w, h] = photo ? shape(photo, 800, 780) : [780, 780], n = 3, m = 3; const heartIn = () => { for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { x.fillStyle = TINT[(i * 2 + j) % 5]; x.fillRect(-w / 2 + (i - .3) * w / 3, -h / 2 + (j - .3) * h / 3, w / 3 * 1.6, h / 3 * 1.6); } }; at(x, C, 540, 0, 1, () => { cut(x, w, h, n, m, (i, j) => { if (photo) pane(x, w, h, 0, photo); else { x.fillStyle = TINT[(i * 2 + j) % 5]; x.fillRect(-w, -h, w * 2, h * 2); heart(x, 250, WHITE); } }, (i, j, k) => { const o = [4, 0, 8, 2, 6, 1, 7, 3, 5].indexOf(k), p = clamp((t - .4 - o * .32) / .7), q = 1 - smooth(p); if (!p) return; return [(spot(k, 3) - .5) * 1700 * q, (k % 2 ? 1 : -1) * 1300 * q, (spot(k, 7) - .5) * 5 * q]; }); }); const pop = clamp((t - 3.6) / .7); if (pop > 0 && pop < 1) for (let i = 0; i < 14; i++) { const a = i * TAU / 14; x.save(); x.globalAlpha = 1 - pop; at(x, C + Math.cos(a) * (420 + pop * 160), 540 + Math.sin(a) * (420 + pop * 160), a, 1, () => star(x, 26, TINT[i % 5], 5, .45)); x.restore(); } say(); }
});

// ---------- ninong and ninang: the missing piece ----------
export const ask = begging({
  behind: table, hot: BLUE, ...play, size: 170, pad: 26, hello: 'We’re missing one piece:', panel(x, w, h) { shadow(x, w, h, .14); piece(x, w, h, [1, 0, 1, 0], WHITE, BLUE, 12); },
  frame(x, w, h) { piece(x, w, h, [1, -1, 1, -1].map(v => v * .5), WHITE, SUN, 10); }, prop(x, t) { const p = (Math.sin(t * 1.6) + 1) / 2; at(x, 0, 0, 0, 1.15, () => { for (const [i, j, c] of [[-1, 0, BLUE], [0, 1, MINT], [-1, 1, SUN]]) at(x, i * 260 + 130, j * 260 - 130, 0, 1, () => piece(x, 260, 260, [j ? -1 : 0, i ? 1 : 0, j ? 0 : 1, i ? 0 : -1], c)); at(x, 130 + p * 70, -130 - p * 70, p * .22, 1, () => { piece(x, 260, 260, [0, 0, 1, -1], ROSE); heart(x, 60, WHITE); }); }); }
});

// ---------- thank-you: solved, photo by photo ----------
export const thanks = story('solved', 'Piece by piece', 'Every photo falls into place, one piece at a time. Made for Perfect Match.', {
  look: { weight: 600, w: 740, name: 122, wide: 770 }, words: { colour: BLUE, ...play, size: 134, y: 860 }, last: { y: 940, hot: BLUE, soft: P.mute }, hello(x) { at(x, C, 880, 0, 1, () => piece(x, 880, 480, [1, 0, 1, 0], WHITE, BLUE, 12)); }, close(x, s) { x.globalAlpha = clamp(s); at(x, C, 960, 0, 1, () => piece(x, 900, 1080, [1, 0, 1, 0], WHITE, BLUE, 12)); },
  scene(photos, T) { const cards = photos.map((p, i) => { const [a, b] = shape(p, 860, 1100); return sheet(a, b, (x, w, h) => at(x, w / 2, h / 2, 0, 1, () => pane(x, a, b, 0, p))); }), still = sheet(W, H, x => table(x, W, H)); return (x, t) => { x.drawImage(still, 0, 0); cards.forEach((c, i) => { const s = turn(t, T, i); if (s < -.1 || s > T.each + .5) return; const out = clamp((s - T.each + .1) / .55); at(x, C, 930, 0, 1, () => cut(x, c.width, c.height, 3, 3, () => middle(x, c), (a, b, k) => { const o = (k * 5 + i) % 9, p = clamp((s - o * .055) / .5), q = 1 - (1 - (1 - p) ** 3), e = Math.max(0, out * 1.5 - o * .05); if (!p) return; return [(a - 1) * 900 * q + (a - 1 || .3) * 900 * e * e, (b - 1 || .4) * 1100 * q + 1500 * e * e, (spot(k + i, 3) - .5) * 3 * (q + e)]; }, WHITE)); }); }; }
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { const n = 6, m = Math.round(n * h / w), a = w / n, b = h / m; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) at(x, (i + .5) * a, (j + .5) * b, 0, 1, () => piece(x, a, b, sides(i, j, n, m), TINT[(i * 2 + j * 3) % 5], WHITE, w * .005)); const u = w / 1080; at(x, w / 2, h / 2, 0, 1, () => piece(x, w * .82, h * .8, [.55, 0, 0, 0], WHITE, null)); invite(x, w, h, links, { hot: BLUE, ...play, size: .118, top: .125, room: .475, max: .7, y: .62, q: .235 }); },
  sign(x, w, h, links) { const u = w / 1080; x.fillStyle = BLUE; x.fillRect(0, 0, w, h); for (let i = 0; i < 24; i++) at(x, spot(i, 3.7) * w, spot(i, 8.3) * h, i, u, () => piece(x, 130, 130, [1, -1, 1, -1], mix(BLUE, WHITE, .1), null)); at(x, w / 2, h * .34, 0, 1, () => { outline(x, w * .82, h * .54, [0, 0, 1, 0], w * .4); x.fillStyle = WHITE; x.fill(); }); signed(x, w, h, links, { hot: BLUE, ...play, size: .135, top: .12, room: .42, max: .7, box: [.09, .745, .82], q: .225, boxHot: '#B93456', paint: (l, t, a, b) => at(x, l + a / 2, t + b / 2 - h * .0, 0, 1, () => { outline(x, a, b + h * .02, [0, 1, 0, -1], w * .28); x.fillStyle = SUN; x.fill(); }) }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; x.fillStyle = TINT[0]; x.fillRect(0, 0, w, h); at(x, w / 2, h / 2, 0, 1, () => piece(x, w * .8, h * .8, [1, 0, -.8, 0].map(v => v * .55), WHITE, null)); tablecard(x, w, h, url, head, hint, { hot: BLUE, ...play, top: .2, code: .285, q: .46, foot: .725, max: .66 }); }
};

// ---------- seat finder: your piece fits ----------
const PIECE = 'M10 10H36C30-6 64-6 58 10H84V36C100 30 100 64 84 58V84H58C64 100 30 100 36 84H10V58C-6 64-6 30 10 36Z';
const bits = () => svg('pic bits', `<svg viewBox="-20 -10 340 200">${[0, 1, 2, 3, 4, 5].map(i => `<g transform="translate(${20 + (i % 3) * 92} ${(i / 3 | 0) * 92})"><path class="p${i % 5}" style="--i:${i}" d="${PIECE}"/></g>`).join('')}</svg>`);
export const seat = finder(bits, found('fits', n => `A perfect fit, ${n}`, (table, rest) => { const b = box('board', svg('holed', `<svg viewBox="0 0 100 100"><path d="${PIECE}"/></svg>`), box('mine', svg('', `<svg viewBox="0 0 100 100"><path d="${PIECE}"/></svg>`), box('onit', ...table))); return [b, ...rest]; }, 'Fitting in with'));

// ---------- photo wall: every photo a piece ----------
export const wall = hung('knobs', () => '<i class="kn ri"></i><i class="kn b"></i>', .55);

// ---------- gift registry: a corner, an edge and a middle ----------
export const gifts = tabbed('three', i => `<path class="p${[1, 2, 3][i % 3]}" transform="translate(11 6) scale(.98)" d="${['M10 10H84V36C100 30 100 64 84 58V84H58C64 100 30 100 36 84H10Z', 'M10 10H84V36C100 30 100 64 84 58V84H58C64 100 30 100 36 84H10V58C26 64 26 30 10 36Z', PIECE][i % 3]}"/>`);
