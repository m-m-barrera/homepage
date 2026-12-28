// The Blush Peony collection. A bouquet put together flower by flower, a card with peonies in the corners, a flower cart, a corsage box,
// a vase with your table on its label, photos with a bloom in the corner, three things from the flower shop and a bouquet toss.
import { mix, words, dot, leaf, clamp } from './art.js';
import { W, P } from './video.js';
import { at, shape, smooth, back, shadow } from './thanks.js';
import { code } from './print.js';
import { C, TAU, spot, wash, slab, path, svg, pane, story, tablecard, finder, tabbed, saving, invite, signed, begging, oneByOne, hung, found, box } from './set.js';

const ROSE = P.me, INK = P.ink, LEAF = P.mono, BLUSH = '#F6CFD6', PINK = '#EBA3B3', DEEP = '#C76C87', CREAM = '#FFFDFB', KRAFT = '#E3C9A8', soft0 = { family: P.display, weight: 400 }, text0 = { family: P.body, weight: 700 };

// ---------- drawings ----------
function peony(x, r, c = PINK, k = 0) { const ruffle = (n, a, b, col, o) => { x.fillStyle = col; for (let i = 0; i < n; i++) at(x, 0, 0, i * TAU / n + o, 1, () => { x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(-b, -a * .35, -b, -a * .95, -b * .35, -a); x.quadraticCurveTo(0, -a * .86, b * .35, -a); x.bezierCurveTo(b, -a * .95, b, -a * .35, 0, 0); x.fill(); }); }; ruffle(8, r, r * .5, mix(c, '#FFFFFF', .35), k); ruffle(7, r * .8, r * .42, c, k + .4); ruffle(6, r * .58, r * .32, mix(c, DEEP, .35), k); ruffle(5, r * .36, r * .22, mix(c, DEEP, .7), k + .5); at(x, 0, 0, 0, 1, () => dot(x, r * .1, '#F4D37A')); }
const spray0 = (x, s, n = 5) => { for (let i = 0; i < n; i++) at(x, 0, 0, (i - (n - 1) / 2) * .42, 1, () => leaf(x, s * (1 - Math.abs(i - (n - 1) / 2) * .1), s * .26, i % 2 ? LEAF : '#7E9465')); };
const bow = (x, s, c = ROSE) => { for (const k of [-1, 1]) { path(x, [[0, 0], [k * s * .3, s * .9], [k * s * .5, s * .78], [k * s * .12, 0]], mix(c, INK, .2)); x.fillStyle = c; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(k * s * .3, -s * .55, k * s, -s * .4, k * s * .8, s * .05); x.bezierCurveTo(k * s * .7, s * .3, k * s * .3, s * .22, 0, 0); x.fill(); } dot(x, s * .14, mix(c, '#FFFFFF', .2)); };
// where the flowers of a bouquet sit, around 0,0
const POSY = [[0, -30, 150, 1], [-190, 20, 128, 0], [190, 10, 132, 2], [-105, -180, 122, 2], [110, -190, 126, 0], [-250, -140, 96, 1], [260, -150, 98, 1], [0, -320, 108, 0], [-140, 150, 96, 0], [140, 150, 100, 1]], TONES = [PINK, BLUSH, '#E58BA0'];
const bunch = (x, come = () => 1) => { for (let i = 0; i < 11; i++) at(x, 0, 80, (i - 5) * .27, come(-1), () => leaf(x, 430 - Math.abs(i - 5) * 14, 92, i % 2 ? LEAF : '#7E9465')); [...POSY].reverse().forEach(([a, b, r, c], j) => { const i = POSY.length - 1 - j, k = come(i); if (k > 0) at(x, a, b, (1 - k) * 1.5, k, () => peony(x, r, TONES[c], i)); }); };
const wrap2 = (x, s = 1) => { path(x, [[-310 * s, 60], [0, 620], [310 * s, 60], [190, 150], [0, 210], [-190, 150]], KRAFT); path(x, [[-310 * s, 60], [0, 620], [-40, 190], [-190, 150]], mix(KRAFT, '#FFFFFF', .28)); path(x, [[-150, 640], [0, 480], [150, 640], [60, 700], [-60, 700]], KRAFT); at(x, 0, 520, 0, 1, () => bow(x, 130)); };
const airy = (x, w, h) => { wash(x, w, h, '#FFFAF8', '#FBE7EA'); x.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(spot(i, 3) * w, spot(i, 7) * h, w * (.08 + spot(i, 5) * .1), 0, TAU); x.fill(); } };
const corner = (x, s) => { at(x, 0, 0, .8, s, () => spray0(x, 390, 7)); for (const [a, b, r, c] of [[-20, -10, 170, 0], [190, 10, 110, 1], [10, 190, 116, 2], [130, 150, 74, 1]]) at(x, a * s, b * s, 0, s, () => peony(x, r, TONES[c], a)); };

// ---------- save the date: the bouquet ----------
export const save = saving({
  behind: airy, hot: ROSE, ink: INK, ...soft0, plain: text0, name: 186, date: 82, top: 180, room: 700, max: 900, from: 3.4, with: { top: 590, room: 440, look: { name: 132, date: 62 } },
  scene(x, t, photo, say) { if (photo) { x.save(); x.globalAlpha = smooth((t - 3) / .8); at(x, C, 340, 0, 1, () => { const [a, b] = shape(photo, 560, 450); slab(x, -a / 2 - 16, -b / 2 - 16, a + 32, b + 32, 18, CREAM); pane(x, a, b, 10, photo); }); x.restore(); } const up = smooth((t - .1) / .7); at(x, C, (photo ? 1460 : 1400) + (1 - up) * 900, Math.sin(t * .9) * .015, photo ? .82 : .95, () => { bunch(x, i => i < 0 ? smooth((t - .6) / .6) : back(clamp((t - .9 - i * .2) / .5))); wrap2(x); }); say(); }
});

// ---------- ninong and ninang: a corsage ----------
export const ask = begging({
  behind(x, w, h) { airy(x, w, h); at(x, 40, h - 40, 0, 1, () => corner(x, .95)); at(x, w - 40, 60, Math.PI, 1, () => corner(x, .8)); }, hot: ROSE, ink: INK, ...soft0, size: 210, pad: 22, r: 10, hello: 'A corsage for', panel(x, w, h) { shadow(x, w, h, .13); slab(x, -w / 2, -h / 2, w, h, 26, CREAM, PINK, 6); slab(x, -w / 2 + 20, -h / 2 + 20, w - 40, h - 40, 14, null, BLUSH, 4); at(x, 0, -h / 2 + 10, 0, 1, () => { spray0(x, 170, 7); peony(x, 92, PINK); at(x, 0, 78, 0, 1, () => bow(x, 66)); }); }, frame(x, w, h) { slab(x, -w / 2, -h / 2, w, h, 22, CREAM); }, say: { size: 170 },
  prop(x, t) { at(x, 0, -110, Math.sin(t) * .04, .68, () => { bunch(x); wrap2(x); }); }
});

// ---------- thank-you: the toss ----------
export const thanks = story('toss', 'The bouquet toss', 'The bouquet flies across, and a photo opens where it lands. Made for Blush Peony.', {
  look: { weight: 400, w: 740, name: 148, wide: 770 }, words: { colour: ROSE, ...soft0, size: 144, y: 870 }, last: { y: 930, hot: ROSE, soft: P.mute }, hello(x) { slab(x, 90, 630, 900, 450, 40, CREAM, PINK, 6); at(x, 110, 1060, -.4, 1, () => corner(x, .42)); at(x, 970, 650, 2.7, 1, () => corner(x, .42)); }, close(x, s) { x.globalAlpha = clamp(s); slab(x, 80, 410, 920, 1060, 40, CREAM, PINK, 6); at(x, 110, 1440, -.4, 1, () => corner(x, .5)); at(x, 970, 440, 2.7, 1, () => corner(x, .5)); },
  scene: oneByOne({ behind: airy, y: 940, box: [800, 1080], pad: 24, r: 22, come: .75, go: .35, shade: .16, frame: (x, w, h, i) => slab(x, 0, 0, w, h, 40, i % 2 ? CREAM : BLUSH), move: (p, q, i) => [0, 0, (i % 2 ? .015 : -.015) + (1 - p) * .3, back(clamp((p - .25) / .75)) * (1 - q * .4), clamp(p * 4 - 1) * (1 - q)],
    around: { over(x, t, T) { const n = Math.round((T.last - T.start) / T.each); for (let i = 0; i <= n; i++) { const s = t - T.start - i * T.each + .75, p = s / 1.05; if (p <= 0 || p >= 1.15) continue; const d = i % 2 ? -1 : 1; at(x, C - d * 850 + d * 1700 * p, 1500 - Math.sin(clamp(p) * Math.PI) * 850, d * p * 5, .42, () => { bunch(x); wrap2(x); }); } for (let i = 0; i < 16; i++) { const y = (spot(i, 7) * 2100 + t * (90 + spot(i, 5) * 80)) % 2100 - 90; at(x, spot(i, 3) * W + Math.sin(t + i) * 40, y, t + i, 1, () => { x.fillStyle = i % 2 ? PINK : BLUSH; x.beginPath(); x.ellipse(0, 0, 22, 14, 0, 0, TAU); x.fill(); }); } } } })
});

// ---------- the printed pieces ----------
const pail = (x, s, c) => { [[-.3, -.42, .3, 0], [.28, -.4, .3, 1], [0, -.62, .32, 2], [-.02, -.24, .26, 1]].forEach(([a, b, r, k], i) => { at(x, a * s, b * s, 0, 1, () => spray0(x, s * .42, 3)); at(x, a * s, b * s, i, 1, () => peony(x, r * s, TONES[(k + c) % 3], i)); }); path(x, [[-s * .42, -s * .06], [s * .42, -s * .06], [s * .32, s * .62], [-s * .32, s * .62]], ['#DDE3E1', CREAM, '#C9D3C4'][c % 3]); slab(x, -s * .45, -s * .12, s * .9, s * .13, s * .05, '#B9C4C0'); };
export const print = {
  card(x, w, h, links) { const u = w / 1080; x.fillStyle = CREAM; x.fillRect(0, 0, w, h); slab(x, w * .05, h * .036, w * .9, h * .928, 40 * u, null, PINK, 4 * u); at(x, w * .1, h * .08, 1.57, u, () => corner(x, 1)); at(x, w * .9, h * .92, -1.57, u, () => corner(x, 1)); invite(x, w, h, links, { hot: ROSE, ...soft0, size: .14, top: .2, room: .46, max: .74, y: .69, q: .235 }); },
  sign(x, w, h, links) {   // the flower cart
    const u = w / 1080; wash(x, w, h, '#FFF6F4', '#F9DDE2'); for (let i = 0; i < 9; i++) { x.fillStyle = i % 2 ? CREAM : ROSE; x.beginPath(); x.moveTo(w * (.02 + i * .1067), 0); x.lineTo(w * (.02 + (i + 1) * .1067), 0); x.lineTo(w * (.02 + (i + 1) * .1067), h * .085); x.arc(w * (.02 + (i + .5) * .1067), h * .085, w * .0533, 0, Math.PI); x.fill(); } for (const k of [.05, .93]) x.fillRect(0, 0, 0, 0), slab(x, w * k, h * .1, w * .02, h * .75, 0, '#B08A62'); slab(x, w * .11, h * .155, w * .78, h * .385, 26 * u, CREAM, PINK, 7 * u); for (const [a, c] of [[.2, 0], [.5, 1], [.8, 2]]) at(x, w * a, h * .625, 0, u, () => pail(x, 225, c)); slab(x, w * .03, h * .69, w * .94, h * .25, 14 * u, '#C9A178'); for (let i = 1; i < 6; i++) { x.fillStyle = 'rgba(90,58,69,.13)'; x.fillRect(w * .03, h * (.69 + i * .042), w * .94, 4 * u); } signed(x, w, h, links, { hot: ROSE, ...soft0, size: .15, top: .175, room: .345, max: .7, box: [.09, .715, .82], q: .22, head: .046, headed: text0, paint: (l, t, a, b) => slab(x, l, t, a, b, 18 * u, CREAM, PINK, 5 * u) }); for (const k of [.17, .83]) at(x, w * k, h * .955, 0, u, () => { dot(x, 78, '#8A6844'); dot(x, 58, '#F9DDE2'); for (let i = 0; i < 4; i++) at(x, 0, 0, i * TAU / 8, 1, () => slab(x, -58, -5, 116, 10, 0, '#8A6844')); dot(x, 16, '#8A6844'); }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; x.fillStyle = BLUSH; x.fillRect(0, 0, w, h); slab(x, w * .07, h * .055, w * .86, h * .89, 40 * u, CREAM, PINK, 6 * u); at(x, w * .1, h * .085, 1.57, u, () => corner(x, .6)); at(x, w * .9, h * .915, -1.57, u, () => corner(x, .6)); tablecard(x, w, h, url, head, hint, { hot: ROSE, ...soft0, top: .235, code: .305, q: .46, foot: .765, max: .66 }); }
};

// ---------- seat finder: the vase with your label ----------
const PN = (r, a, b, i = 0) => `<g transform="translate(${a} ${b}) scale(${r / 30})"><g class="sway4" style="--i:${i}">${[[30, 'p41', 8, 0], [23, 'p42', 7, 20], [15, 'p43', 6, 8]].map(([l, c, n, o]) => Array.from({ length: n }, (_, k) => `<path class="${c}" transform="rotate(${k * 360 / n + o})" d="M0 0C${-l * .55} ${-l * .35} ${-l * .5} ${-l} 0 ${-l * .94}C${l * .5} ${-l} ${l * .55} ${-l * .35} 0 0Z"/>`).join('')).join('')}<circle class="p44" r="3.500"/></g></g>`;
const LV = [-64, -40, -16, 12, 38, 62].map((a, i) => `<path class="l4${i % 2}" transform="translate(140 128) rotate(${a})" d="M0 0C-16-34-13-84 0-108C13-84 16-34 0 0Z"/>`).join('');
const posy = LV + PN(34, 84, 78, 1) + PN(34, 196, 76, 2) + PN(30, 112, 40, 3) + PN(31, 170, 38, 4) + PN(40, 140, 84, 5);
const vase = () => svg('pic vase4', `<svg viewBox="0 0 280 226">${posy}<path class="gv4" d="M104 116H176C172 140 196 152 196 184Q196 224 140 224T84 184C84 152 108 140 104 116Z"/></svg>`);
export const seat = finder(vase, found('potted', n => `Picked for you, ${n}`, (table, rest) => [svg('pic posy4', `<svg viewBox="0 0 280 130">${posy}</svg>`), box('urn4', box('lab4', ...table, ...rest))], 'In bloom beside'));

// ---------- photo wall: a bloom in the corner ----------
export const wall = hung('petal4', i => `<svg class="cn4" viewBox="-40 -40 80 80" aria-hidden="true"><path class="l40" transform="rotate(-70)" d="M0 0C-11-14-9-30 0-39C9-30 11-14 0 0Z"/><path class="l41" transform="rotate(60)" d="M0 0C-11-14-9-30 0-39C9-30 11-14 0 0Z"/>${PN(25, 0, 0)}</svg>`, .55);

// ---------- gift registry: from the flower shop ----------
export const gifts = tabbed('florist', i => [`${PN(20, 40, 34)}${PN(20, 80, 34)}${PN(23, 60, 22)}<path class="kr4" d="M20 44Q60 66 100 44L68 106H52Z"/><path class="rb4" d="M50 80H70V88H50Z"/>`, `${PN(30, 60, 32)}<path class="l40" transform="translate(60 74) rotate(-50)" d="M0 0C-11-14-9-30 0-39C9-30 11-14 0 0Z"/><path class="pt4" d="M34 70H86L78 106H42Z"/><path class="pt5" d="M30 62H90V74H30Z"/>`, `<circle class="wr4" cx="60" cy="56" r="36"/>${[0, 1, 2, 3, 4, 5].map(k => PN(k % 2 ? 12 : 16, 60 + Math.cos(k * 1.047) * 36, 56 + Math.sin(k * 1.047) * 36)).join('')}`][i % 3]);
