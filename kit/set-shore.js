// The Beach Sunset collection. A wave that writes your date in the sand, a paper boat card, surfboards, a kite with a name on its tail,
// a parasol that opens over your table, beach towels, shells and a tide that brings every photo ashore.
import { mix, words, dot, star, ease, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, shape, smooth, back, shadow } from './thanks.js';
import { code } from './print.js';
import { C, TAU, spot, wash, slab, path, line, svg, pane, story, tablecard, finder, tabbed, saving, invite, signed, begging, oneByOne, hung, found, box } from './set.js';

const SUN = '#F47B4F', CORAL = P.me, SAND = '#F3CDA0', WET = '#D9A873', FOAM = '#FFFDF6', SEA = '#3F6F9F', AQUA = '#7FB7C4', INK = P.ink, DUSKY = '#8C4A5C', calm = { family: P.display, weight: 700 };

// ---------- drawings ----------
const dusk = (x, w, h, line = .42) => { const g = x.createLinearGradient(0, 0, 0, h * line); g.addColorStop(0, '#F9B28A'); g.addColorStop(.6, '#FFD3A5'); g.addColorStop(1, '#FFE6C4'); x.fillStyle = g; x.fillRect(0, 0, w, h * line + 2); };
const beach = (x, w, h) => { wash(x, w, h, '#F7D9B0', SAND); x.fillStyle = 'rgba(166,112,60,.22)'; for (let i = 0; i < 260; i++) x.fillRect(spot(i, 3.7) * w, spot(i, 8.3) * h, w * .004, w * .004); };
// a sheet of water that ends in foam at y
function water(x, y, t, w = W, u = 1, top = 0) { const edge = (o, k = 1) => { x.beginPath(); x.moveTo(0, top); x.lineTo(w, top); for (let a = w; a >= 0; a -= 24 * u) x.lineTo(a, y + o + Math.sin(a / (130 * u) + t * 1.1) * 26 * u * k + Math.sin(a / (57 * u) - t * .8) * 10 * u); x.closePath(); }; edge(34 * u); x.fillStyle = 'rgba(166,112,60,.25)'; x.fill(); edge(16 * u); x.fillStyle = FOAM; x.fill(); edge(-20 * u); const g = x.createLinearGradient(0, top, 0, y); g.addColorStop(0, SEA); g.addColorStop(1, AQUA); x.fillStyle = g; x.fill(); }
function shell(x, r, c = '#F7A58B') { x.fillStyle = c; x.beginPath(); x.moveTo(0, r * .8); for (let i = 0; i <= 6; i++) { const a = Math.PI + i * Math.PI / 6; x.quadraticCurveTo(Math.cos(a - .26) * r * 1.16, Math.sin(a - .26) * r * 1.12, Math.cos(a) * r, Math.sin(a) * r * .95); } x.closePath(); x.fill(); slab(x, -r * .3, r * .62, r * .6, r * .26, r * .08, mix(c, DUSKY, .25)); x.strokeStyle = 'rgba(255,255,255,.65)'; x.lineWidth = r * .06; for (let i = 1; i < 6; i++) { const a = Math.PI + i * Math.PI / 6; x.beginPath(); x.moveTo(0, r * .6); x.lineTo(Math.cos(a) * r * .85, Math.sin(a) * r * .8); x.stroke(); } }
const starfish = (x, r, c = SUN) => { x.lineJoin = 'round'; x.strokeStyle = c; x.lineWidth = r * .35; star(x, r * .8, c, 5, .42); x.stroke(); for (let i = 0; i < 5; i++) for (let k = 1; k < 4; k++) at(x, Math.cos(i * TAU / 5 - Math.PI / 2) * r * .22 * k, Math.sin(i * TAU / 5 - Math.PI / 2) * r * .22 * k, 0, 1, () => dot(x, r * .035, 'rgba(255,255,255,.75)')); };
const boat = (x, s) => { path(x, [[-s, 0], [s, 0], [s * .62, s * .42], [-s * .62, s * .42]], FOAM, mix(WET, INK, .2), s * .02); path(x, [[0, -s * .75], [s * .55, 0], [-s * .55, 0]], '#FFF3E0', mix(WET, INK, .2), s * .02); path(x, [[0, -s * .75], [0, 0], [-s * .55, 0]], '#FFE1C2'); };
function surf(x, w, h, c, stripe) { x.save(); x.beginPath(); x.moveTo(0, -h / 2); x.bezierCurveTo(w * .62, -h * .3, w * .58, h * .28, w * .22, h / 2); x.quadraticCurveTo(0, h * .47, -w * .22, h / 2); x.bezierCurveTo(-w * .58, h * .28, -w * .62, -h * .3, 0, -h / 2); x.fillStyle = c; x.fill(); x.clip(); x.fillStyle = stripe; x.fillRect(-w * .07, -h, w * .14, h * 2); x.fillRect(-w, h * .1, w * 2, h * .04); x.fillRect(-w, h * .16, w * 2, h * .02); x.restore(); }
const kite = (x, s, c1 = CORAL, c2 = SUN) => { path(x, [[0, -s], [s * .72, -s * .2], [0, s]], c1); path(x, [[0, -s], [-s * .72, -s * .2], [0, s]], c2); x.strokeStyle = FOAM; x.lineWidth = s * .03; x.beginPath(); x.moveTo(0, -s); x.lineTo(0, s); x.moveTo(-s * .72, -s * .2); x.lineTo(s * .72, -s * .2); x.stroke(); };

// ---------- save the date: a wave writes it ----------
export const save = saving({
  behind(x, w, h) { beach(x, w, h); dusk(x, w, h, .26); }, hot: CORAL, ink: '#6B3A22', soft: '#7A5236', ...calm, name: 170, date: 118, top: 880, room: 860, from: 4.4, with: { top: 1080, room: 700, look: { name: 140, date: 100 } },
  scene(x, t, photo, say) { at(x, C, 250 + ease(t / 9) * 190, 0, 1, () => { dot(x, 260, 'rgba(244,123,79,.18)'); dot(x, 190, SUN); }); x.fillStyle = SEA; x.fillRect(0, 498, W, 200); for (let i = 0; i < 9; i++) { x.fillStyle = 'rgba(255,211,165,.6)'; const s = 330 - i * 26; x.fillRect(C - s / 2 + Math.sin(t * 2 + i) * 22, 512 + i * 17, s, 7); } const go = t < 2.6 ? smooth((t - .6) / 2) : 1 - smooth((t - 2.6) / 1.9), y = 720 + go * 1150 + Math.sin(t * .9) * 18; if (t > 2.6) { x.save(); x.beginPath(); x.rect(0, Math.max(0, y - 10), W, H); x.clip(); at(x, 130, 1760, -.3, 1, () => shell(x, 62)); at(x, 950, 1770, .4, 1, () => starfish(x, 74)); x.restore(); say(); } if (photo && t > 3.6) at(x, C, 830, -.02, back((t - 3.6) / .7), () => { const [a, b] = shape(photo, 480, 400); shadow(x, a + 36, b + 36, .2); slab(x, -a / 2 - 18, -b / 2 - 18, a + 36, b + 36, 4, FOAM); pane(x, a, b, 0, photo); }); if (y > 560) { x.save(); if (photo && t > 4.5) x.globalAlpha = 0; water(x, y, t, W, 1, 640); x.restore(); } if (photo && t > 4.5) water(x, 600 + Math.sin(t) * 10, t, W, 1, 560); }
});

// ---------- ninong and ninang: a kite ----------
export const ask = begging({
  behind(x, w, h) { dusk(x, w, h, .86); x.fillStyle = SEA; x.fillRect(0, h * .86, w, h * .06); x.save(); x.beginPath(); x.rect(0, h * .92, w, h * .08); x.clip(); beach(x, w, h); x.restore(); }, hot: CORAL, ...calm, size: 170, pad: 24, r: 0,
  panel(x, w, h, last) { at(x, 0, -h / 2 - 230, 0, 1, () => kite(x, 250)); x.strokeStyle = FOAM; x.lineWidth = 6; x.beginPath(); x.moveTo(0, h / 2); x.bezierCurveTo(-200, h / 2 + 200, 200, h / 2 + 300, -100, h / 2 + 600); x.stroke(); slab(x, -w / 2, -h / 2, w, h, 40, FOAM); for (const k of [-1, 1]) for (let i = 0; i < 3; i++) at(x, k * (w / 2 - 60), -h / 2 + 60 + i * (h - 120) / 2, 0, 1, () => dot(x, 13, k < 0 ? SUN : AQUA)); },
  frame: (x, w, h) => slab(x, -w / 2, -h / 2, w, h, 6, FOAM), prop: (x, t) => at(x, Math.sin(t) * 40, 0, Math.sin(t * 1.4) * .12, 1, () => kite(x, 330))
});

// ---------- thank-you: washed ashore ----------
export const thanks = story('tide', 'Washed ashore', 'Every wave brings in one of your photos and takes the last one back. Made for Beach Sunset.', {
  look: { weight: 700, w: 740, name: 118 }, words: { colour: CORAL, ...calm, size: 128, y: 1000 }, last: { y: 1060, hot: CORAL, ink: '#6B3A22', soft: '#7A5236' }, close(x, s) { for (const [a, b, k] of [[150, 1640, 0], [930, 1660, 1], [540, 1740, 2]]) at(x, a, b, k - .8, clamp(s), () => k === 1 ? starfish(x, 80) : shell(x, 70, k ? '#F2C29B' : undefined)); },
  scene: oneByOne({ behind: beach, y: 1010, shade: .2, box: [740, 960], pad: 24, come: 1, go: .55, frame: (x, w, h) => slab(x, 0, 0, w, h, 6, FOAM), move: (p, q, i) => [(i % 2 ? 24 : -24), -1500 * (1 - smooth(p)) - q * q * 1500, (i % 2 ? .035 : -.035) + (1 - p) * .14, 1],
    around: { over(x, t, T) { const n = Math.round((T.last - T.start) / T.each), v = t < T.start - .4 || t > T.last + .6 ? 0 : (() => { const s = ((t - T.start + .45) % T.each + T.each) % T.each; return s < .55 ? smooth(s / .55) : 1 - smooth((s - .55) / 1); })(); water(x, 270 + v * 1500 + Math.sin(t) * 22, t, W, 1, 150); dusk(x, W, H, .08); x.fillStyle = SEA; x.fillRect(0, 150, W, 40); } } })
});

// ---------- the printed pieces ----------
const shells = (x, w, y, u) => { for (let i = 0; i < 7; i++) at(x, w * (.1 + i * .133), y + (i % 2) * 12 * u, (spot(i, 3) - .5) * .8, u, () => i % 3 === 1 ? starfish(x, 40) : shell(x, 38, i % 2 ? '#F2C29B' : '#F7A58B')); };
export const print = {
  card(x, w, h, links) { const u = w / 1080; beach(x, w, h); dusk(x, w, h, .2); at(x, w / 2, h * .17, 0, 1, () => dot(x, w * .13, SUN)); water(x, h * .275, 1, w, u, h * .17); at(x, w / 2, h * .2, 0, u, () => boat(x, 110)); invite(x, w, h, links, { hot: CORAL, ink: '#5A2F1B', soft: '#7A5236', ...calm, size: .125, top: .3, room: .39, y: .715, q: .22 }); for (const k of [-1, 1]) at(x, w / 2 + k * w * .33, h * .8, k * .3, u, () => k < 0 ? shell(x, 62) : starfish(x, 66)); },
  sign(x, w, h, links) { const u = w / 1080; dusk(x, w, h, .62); at(x, w / 2, h * .56, 0, 1, () => dot(x, w * .3, SUN)); x.fillStyle = SEA; x.fillRect(0, h * .56, w, h * .1); water(x, h * .7, 2, w, u, h * .57); x.save(); x.beginPath(); x.rect(0, h * .72, w, h); x.clip(); x.globalAlpha = 1; beach(x, w, h); x.restore(); water(x, h * .72, 2, w, u, h * .66); for (const [k, c, s] of [[-1, FOAM, CORAL], [1, CORAL, FOAM]]) at(x, w / 2 + k * w * .4, h * .5, k * .05, 1, () => surf(x, w * .24, h * .86, c, s)); slab(x, w * .15, h * .08, w * .7, h * .5, 40 * u, FOAM); signed(x, w, h, links, { hot: CORAL, ink: '#5A2F1B', soft: '#7A5236', ...calm, size: .13, top: .1, room: .46, max: .62, box: [.13, .74, .74], q: .24, head: .05, paint: (l, t, a, b) => slab(x, l, t, a, b, 30 * u, FOAM) }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; beach(x, w, h); water(x, h * .12, 1, w, u); tablecard(x, w, h, url, head, hint, { hot: CORAL, ink: '#5A2F1B', ...calm, top: .235, code: .32, q: .45, foot: .81 }); for (const k of [-1, 1]) at(x, w / 2 + k * w * .4, h * .9, k * .4, u, () => k < 0 ? shell(x, 58) : starfish(x, 58)); }
};

// ---------- seat finder: a parasol ----------
const wedge = i => { const a = i * Math.PI / 4, b = a + Math.PI / 4, p = v => `${(110 + Math.cos(v) * 104).toFixed(1)} ${(110 + Math.sin(v) * 104).toFixed(1)}`; return `<path class="w${i % 2}" d="M110 110L${p(a)}Q${(110 + Math.cos(a + .39) * 100).toFixed(1)} ${(110 + Math.sin(a + .39) * 100).toFixed(1)} ${p(b)}Z"/>`; };
const parasol = () => svg('pic parasol', `<svg viewBox="0 0 220 220"><circle class="shade" cx="122" cy="124" r="100"/><g class="brolly">${Array.from({ length: 8 }, (_, i) => wedge(i)).join('')}<circle class="knob" cx="110" cy="110" r="8"/></g></svg>`);
export const seat = finder(parasol, found('towelled', n => `Here’s your spot, ${n}`, (table, rest) => [parasol(), box('towel', ...table, ...rest)], 'In the sun with'));

// ---------- photo wall: beach towels ----------
export const wall = hung('spread', () => '', .55);

// ---------- gift registry: shells ----------
export const gifts = tabbed('shells', i => ['<path class="sh" d="M60 100L18 58Q10 44 24 40Q24 24 40 28Q48 12 60 22Q72 12 80 28Q96 24 96 40Q110 44 102 58Z"/><path class="rb" d="M60 96L30 50M60 96L45 36M60 96V30M60 96L75 36M60 96L90 50"/>', '<path class="sh" d="M60 8L74 42L110 44L82 66L92 102L60 82L28 102L38 66L10 44L46 42Z"/><path class="rb dots" d="M60 24V60L92 50M60 60L82 90M60 60L38 90M60 60L28 50"/>', '<path class="sh" d="M60 102C26 96 14 66 26 42C36 20 66 8 96 12C84 24 104 34 98 58C93 82 82 98 60 102Z"/><path class="rb" d="M92 22C64 24 44 38 42 58C41 74 58 80 66 68C72 58 62 50 56 57"/>'][i % 3]);
