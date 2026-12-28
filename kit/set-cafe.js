// The Café Latte collection. A heart poured in milk, a menu with your names on it, a paper cup with a name scribbled on the side,
// an order that's ready, photos on napkins, warm mugs and a very long receipt.
import { mix, words, dot, ring, heart, ease, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, smooth, back } from './thanks.js';
import { code } from './print.js';
import { C, TAU, spot, put, slab, path, svg, round, story, tablecard, finder, tabbed, saving, invite, signed, begging, travel, hung, found, box } from './set.js';

const BROWN = P.me, INK = P.ink, CREAM = P.bg, COFFEE = '#8A5528', DEEP = '#4A2E1B', FOAM = '#FFF6E8', LATTE = '#C98F5B', SAGE = '#7C8C5F', chalky = { family: P.display, weight: 700 };

// ---------- drawings ----------
const counter = (x, w, h) => { x.fillStyle = CREAM; x.fillRect(0, 0, w, h); x.fillStyle = mix(CREAM, BROWN, .07); const s = w / 9; for (let j = 0; j * s < h; j++) for (let i = 0; i < 9; i++) if ((i + j) % 2) x.fillRect(i * s, j * s, s, s); };
function beans(x, w, h, n, u, seed = 1) { for (let i = 0; i < n; i++) at(x, (i % 2 ? .93 : 0) * w + spot(i + seed, 3.9) * w * .07, spot(i + seed, 8.1) * h, spot(i, 2.3) * 6, u, () => { x.fillStyle = DEEP; x.beginPath(); x.ellipse(0, 0, 24, 34, 0, 0, TAU); x.fill(); x.strokeStyle = COFFEE; x.lineWidth = 5; x.beginPath(); x.moveTo(0, -30); x.quadraticCurveTo(14, 0, 0, 30); x.stroke(); }); }
const stain = (x, r, a = .3) => { x.save(); x.globalAlpha *= a; ring(x, r, COFFEE, r * .07); ring(x, r * .94, COFFEE, r * .02); x.restore(); };
// a cup seen from above; art goes from 0 to 1
function cup(x, r, art, t = 0, saucer = true) { if (saucer) { dot(x, r * 1.42, 'rgba(74,46,27,.12)'); dot(x, r * 1.36, '#FFFFFF'); ring(x, r * 1.16, mix('#FFFFFF', BROWN, .12), r * .02); } at(x, r * 1.02, 0, 0, 1, () => { x.strokeStyle = '#FFFFFF'; x.lineWidth = r * .16; x.beginPath(); x.ellipse(r * .1, 0, r * .26, r * .22, 0, 0, TAU); x.stroke(); x.strokeStyle = mix('#FFFFFF', BROWN, .15); x.lineWidth = r * .02; x.stroke(); }); dot(x, r, '#FFFFFF'); ring(x, r, mix('#FFFFFF', BROWN, .18), r * .02); dot(x, r * .87, COFFEE); dot(x, r * .8, LATTE);
  if (art > 0) for (const [k, c] of [[1, FOAM], [.72, LATTE], [.5, FOAM]]) { const v = clamp(art * 1.5 - (1 - k)); if (v > 0) at(x, 0, r * (.1 - .02 * k), 0, 1, () => heart(x, r * .62 * k * v, c)); } }
const steam = (x, s, t) => { x.strokeStyle = mix(CREAM, BROWN, .28); x.lineWidth = s * .09; x.lineCap = 'round'; for (const k of [-1, 0, 1]) { x.beginPath(); for (let i = 0; i <= 12; i++) x.lineTo(k * s * .5 + Math.sin(i * .55 + t * 2 + k) * s * .13, -i * s * .13); x.stroke(); } };
// a paper cup w wide with a brown sleeve
function paper(x, w) { path(x, [[-w * .5, -w * .62], [w * .5, -w * .62], [w * .38, w * .82], [-w * .38, w * .82]], '#FFFFFF', mix(CREAM, BROWN, .35), w * .008); path(x, [[-w * .475, -w * .32], [w * .475, -w * .32], [w * .41, w * .52], [-w * .41, w * .52]], '#C79A6B'); slab(x, -w * .54, -w * .74, w * 1.08, w * .14, w * .04, DEEP); slab(x, -w * .44, -w * .84, w * .88, w * .12, w * .04, DEEP); }
const sheetOf = (x, l, t, w, h, u) => { slab(x, l, t, w, h, 18 * u, '#FFFDF8', mix(CREAM, BROWN, .3), 3 * u); slab(x, l + 20 * u, t + 20 * u, w - 40 * u, h - 40 * u, 8 * u, null, mix(CREAM, BROWN, .45), 3 * u); };

// ---------- save the date: milk, poured ----------
export const save = saving({
  behind(x, w, h) { counter(x, w, h); beans(x, w, h, 14, 1); }, hot: BROWN, ...chalky, name: 190, date: 118, top: 1060, room: 720, from: 5,
  scene(x, t, photo, say) { const up = smooth((t - 4.4) / .9), y = 900 - up * 360; at(x, C - 20, y, Math.sin(t * .7) * .02, 1 + (1 - up) * .15, () => { cup(x, 330, clamp((t - 1.4) / 2.4), t); if (photo && t > 4.4) { x.globalAlpha = ease((t - 4.6) / .6); round(x, 262, photo); ring(x, 262, FOAM, 14); } }); if (t > .5 && t < 4.4) { const p = back((t - .5) / .7) * (1 - smooth((t - 3.8) / .5)); at(x, C + 330, y - 640 + (1 - p) * -500, -.7, 1, () => { slab(x, -150, -210, 300, 330, 60, '#D8DCDF', '#A9B0B5', 5); path(x, [[-150, -190], [-230, -230], [-150, -90]], '#D8DCDF', '#A9B0B5', 5); }); if (t > 1.2 && t < 3.9) { x.strokeStyle = FOAM; x.lineWidth = 22; x.lineCap = 'round'; x.beginPath(); x.moveTo(C + 75, y - 590); x.quadraticCurveTo(C + 10, y - 400, C + Math.sin(t * 7) * 40, y + 20); x.stroke(); } } if (t < 5) put(x, 'Pouring something special…', 1560, 92, { ...chalky, colour: BROWN, alpha: Math.min(ease(t / .6), 1 - clamp((t - 4.3) / .4)) }); say(); }
});

// ---------- ninong and ninang: your name on the cup ----------
export const ask = begging({
  behind(x, w, h) { counter(x, w, h); beans(x, w, h, 8, 1, 4); }, hello: 'One special order for', hot: BROWN, wide: 860, tall: [560, 900], ...chalky, size: 230, pad: 40, r: 4,
  panel(x, w, h, last) { if (last) { slab(x, -w / 2, -h / 2, w, h, 26, '#FFFDF8', mix(CREAM, BROWN, .35), 5); at(x, w * .33, h * .4, 0, 1, () => stain(x, 90, .25)); at(x, 0, -h / 2 - 120, 0, 1, () => steam(x, 90, 1)); } else at(x, 0, -40, 0, 1, () => { paper(x, 1000); slab(x, -375, -280, 750, 540, 20, '#FFFDF8'); }); },
  frame(x, w, h) { slab(x, -w / 2, -h / 2, w, h, 6, '#FFFDF8', mix(CREAM, BROWN, .3), 4); }, prop: (x, t) => cup(x, 320, 1, t)
});

// ---------- thank-you: one long receipt ----------
export const thanks = story('receipt', 'The receipt', 'Your photos print out one after another on a very long café receipt. Made for Café Latte.', {
  look: { weight: 700, w: 720, name: 150 }, words: { colour: BROWN, ...chalky, size: 170, y: 900 }, last: { y: 960, hot: BROWN, soft: P.mute }, hello(x) { slab(x, 110, 640, 860, 480, 30, '#FFFDF8', mix(CREAM, BROWN, .35), 6); }, close(x, s, t) { at(x, C, 960, 0, clamp(s), () => slab(x, -450, -480, 900, 960, 30, '#FFFDF8', mix(CREAM, BROWN, .35), 6)); at(x, C, 330, 0, clamp(s), () => cup(x, 130, 1, t)); },
  scene: travel({ axis: '-y', gap: 1230, tilt: 0, shade: 0, box: [720, 900], pad: 6, glide: 1.3, frame: (x, w, h) => { x.fillStyle = mix(CREAM, BROWN, .3); x.fillRect(0, 0, w, h); },
    world(x, v) { counter(x, W, H); const off = -(v + 1) * 1230; for (let i = 0; i < 8; i++) at(x, i % 2 ? 40 : W - 40, ((i * 290 + off * .4) % 2320 + 2320) % 2320 - 200, i, 1, () => { x.fillStyle = DEEP; x.beginPath(); x.ellipse(0, 0, 24, 34, 0, 0, TAU); x.fill(); }); x.fillStyle = 'rgba(74,46,27,.14)'; x.fillRect(112, 0, 872, H); x.fillStyle = '#FFFDF8'; x.fillRect(100, 0, 880, H); const top = 930 + off; if (top > -100) { path(x, Array.from({ length: 45 }, (_, i) => [100 + i * 20, top + (i % 2 ? 0 : 22)]).concat([[980, -9], [100, -9]]), CREAM); } },
    over(x, w, h, i) { const y = h / 2 + 78; words(x, `No. ${i + 1}`, { cx: -w / 2 + 120, y, size: 72, ...chalky, colour: INK, max: 260 }); words(x, ['with extra love', 'good company', 'happy tears', 'no sugar needed'][i % 4], { cx: 130, y, size: 72, ...chalky, colour: BROWN, max: 420 }); x.save(); x.strokeStyle = mix(CREAM, BROWN, .5); x.lineWidth = 5; x.setLineDash([16, 14]); x.beginPath(); x.moveTo(-400, y + 40); x.lineTo(400, y + 40); x.stroke(); x.restore(); } })
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { const u = w / 1080; counter(x, w, h); sheetOf(x, w * .06, h * .043, w * .88, h * .914, u); at(x, w * .8, h * .86, 0, u, () => stain(x, 110)); at(x, w * .5, h * .135, 0, u, () => cup(x, 78, 1)); words(x, 'Today’s special', { cx: w / 2, y: h * .245, size: w * .064, ...chalky, colour: SAGE, max: w * .6 }); invite(x, w, h, links, { hot: BROWN, ...chalky, size: .15, top: .26, room: .4, y: .69, q: .26 }); },
  sign(x, w, h, links) { const u = w / 1080; counter(x, w, h); for (const k of [-1, 1]) path(x, [[w / 2 + k * w * .4, h * .9], [w / 2 + k * w * .47, h * .985], [w / 2 + k * w * .4, h * .985], [w / 2 + k * w * .34, h * .9]], DEEP); slab(x, w * .07, h * .04, w * .86, h * .89, 26 * u, BROWN); slab(x, w * .105, h * .063, w * .79, h * .844, 14 * u, DEEP); at(x, w * .5, h * .155, 0, u, () => { cup(x, 96, 1); }); signed(x, w, h, links, { hot: '#FFE9C9', ink: '#FFFFFF', soft: '#E8CDAE', ...chalky, size: .17, top: .24, room: .36, max: .7, box: [.145, .665, .71], q: .25, boxHot: BROWN, boxInk: INK, head: .058, paint: (l, t, a, b) => slab(x, l, t, a, b, 16 * u, '#FFFDF8') }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; counter(x, w, h); at(x, w / 2, h / 2, 0, 1, () => { dot(x, w * .47, '#C79A6B'); ring(x, w * .44, FOAM, 6 * u); }); slab(x, w * .16, h * .16, w * .68, h * .72, 24 * u, '#FFFDF8'); at(x, w / 2, h * .1, 0, u, () => cup(x, 64, 1)); tablecard(x, w, h, url, head, hint, { hot: BROWN, ...chalky, top: .245, code: .33, q: .44, foot: .76, max: .6 }); }
};

// ---------- seat finder: order up! ----------
const till = () => svg('pic till', `<svg viewBox="0 0 340 210"><path class="steam" d="M150 50q-10-14 0-26t0-22M170 50q-10-14 0-26t0-22M190 50q-10-14 0-26t0-22"/><path class="mug" d="M110 64h120v64a40 40 0 0 1-40 40h-40a40 40 0 0 1-40-40Z"/><path class="ear" d="M230 80h16a22 22 0 0 1 0 44h-18"/><path class="love" d="M170 142C142 122 148 98 162 100Q170 102 170 110Q170 102 178 100C192 98 198 122 170 142Z"/><rect class="dish" x="86" y="174" width="168" height="12" rx="6"/></svg>`);
export const seat = finder(till, found('order', n => `Order up for ${n}!`, (table, rest) => [box('cup', box('lid'), box('sleeve', ...table)), box('slip', ...rest)], 'Sharing a table with'));

// ---------- photo wall: napkins ----------
export const wall = hung('napkin', i => i % 3 === 1 ? '<i class="ringmark"></i>' : '', .55);

// ---------- gift registry: warm mugs ----------
export const gifts = tabbed('mugs', () => '<path class="steam" d="M46 34q-7-9 0-17t0-14M60 34q-7-9 0-17t0-14M74 34q-7-9 0-17t0-14"/><path class="ear" d="M86 54h9a13 13 0 0 1 0 27h-10"/><path class="mug" d="M28 42h60v34a22 22 0 0 1-22 22H50a22 22 0 0 1-22-22Z"/><path class="love" d="M58 82C44 72 47 60 54 61Q58 62 58 66Q58 62 62 61C69 60 72 72 58 82Z"/>');
