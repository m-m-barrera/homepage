// The Boho collection. A dreamcatcher that weaves itself, arches and pampas grass, a macramé hanging with a name on it,
// a tent that opens on your table, fringed photos, crystals and a deck of sun and moon cards.
import { words, dot, ring, star, ease, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, sheet, middle, shape, smooth, shadow } from './thanks.js';
import { code } from './print.js';
import { C, TAU, wash, slab, path, turn, svg, round, pane, story, tablecard, finder, tabbed, saving, invite, signed, begging, hung, found, box } from './set.js';

const CLAY = P.me, RUSTY = '#C97B4A', PEACH = '#E8B48A', SANDY = '#F7E9DA', INK = P.ink, SAGE = '#9BA27C', ROPE = '#EADBC4', GOLDY = '#D9A15A', airy = { family: P.display, weight: 600 };

// ---------- drawings ----------
const plain = (x, w, h) => { wash(x, w, h, '#F8ECDD', P.bg, '#EBD3B9'); };
function pampas(x, s, lean = 0) { at(x, 0, 0, lean, s, () => { x.strokeStyle = '#B89468'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(10, -200, 0, -330); x.stroke(); for (let i = 0; i < 34; i++) { const v = i / 34, y = -230 - v * 270, r = 74 * Math.sin(Math.PI * (.12 + v * .86)); for (const k of [-1, 1]) { x.strokeStyle = i % 2 ? '#CFA877' : '#DFC199'; x.lineWidth = 9; x.beginPath(); x.moveTo(0, y + 30); x.quadraticCurveTo(k * r * .7, y + 6, k * r, y - 26); x.stroke(); } } }); }
const feather = (x, s, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(s * .3, s * .3, s * .26, s * .9, 0, s * 1.3); x.bezierCurveTo(-s * .26, s * .9, -s * .3, s * .3, 0, 0); x.fill(); x.strokeStyle = SANDY; x.lineWidth = s * .035; x.beginPath(); x.moveTo(0, -s * .1); x.lineTo(0, s * 1.2); for (let i = 1; i < 6; i++) { x.moveTo(0, s * (.25 + i * .15)); x.lineTo(s * .15, s * (.15 + i * .15)); x.moveTo(0, s * (.25 + i * .15)); x.lineTo(-s * .15, s * (.15 + i * .15)); } x.stroke(); };
const arches = (x, r, colours) => colours.forEach((c, i) => { const q = r * (1 - i * .15); x.fillStyle = c; x.beginPath(); x.moveTo(-q, r * .9); x.lineTo(-q, 0); x.arc(0, 0, q, Math.PI, 0); x.lineTo(q, r * .9); x.fill(); });
const sun = (x, r, c = GOLDY, n = 24) => { for (let i = 0; i < n; i++) at(x, 0, 0, i * TAU / n, 1, () => path(x, [[-r * .05, -r * 1.12], [0, -r * (i % 2 ? 1.75 : 1.45)], [r * .05, -r * 1.12]], c)); dot(x, r, c); };
const moon = (x, r, c = SANDY) => { x.fillStyle = c; x.beginPath(); x.arc(0, 0, r, .5, TAU - .5); x.bezierCurveTo(r * .2, -r * .6, r * .2, r * .6, r * Math.cos(.5), r * Math.sin(.5)); x.fill(); };
// the web of a dreamcatcher, k from 0 to 1
function web(x, r, k = 1) { x.strokeStyle = '#FFF8EC'; x.lineWidth = r * .014; const n = 14; let left = k * 6; for (let j = 0; j < 6 && left > 0; j++, left--) { const a = r * (1 - j * .14), b = r * (1 - (j + 1) * .14), off = j * Math.PI / n, m = Math.ceil(n * clamp(left)); x.beginPath(); for (let i = 0; i < m; i++) { const u = off + i * TAU / n, v = u + TAU / n; x.moveTo(Math.cos(u) * a, Math.sin(u) * a); x.quadraticCurveTo(Math.cos(u + Math.PI / n) * b * .98, Math.sin(u + Math.PI / n) * b * .98, Math.cos(v) * a, Math.sin(v) * a); } x.stroke(); } }
// a macramé hanging: a rod, knots and a fringe under a cloth w by h
function hanging(x, w, h) { x.strokeStyle = '#C9B08A'; x.lineWidth = 8; x.beginPath(); x.moveTo(-w * .46, -h / 2); x.lineTo(0, -h / 2 - 220); x.lineTo(w * .46, -h / 2); x.stroke(); for (let i = 0; i < 40; i++) { x.fillStyle = i % 2 ? ROPE : '#DCC7A6'; const a = -w * .44 + i * w * .88 / 40, d = Math.abs(i - 19.5) / 19.5; x.fillRect(a, h / 2 - 10, w * .018, 230 - d * 130); } slab(x, -w * .44, -h / 2, w * .88, h, 6, '#FFF9F0'); x.strokeStyle = '#DCC7A6'; x.lineWidth = 7; for (const y of [-h / 2 + 34, h / 2 - 34]) { x.beginPath(); for (let i = 0; i <= 22; i++) x.lineTo(-w * .44 + i * w * .04, y + (i % 2 ? 20 : -20)); x.stroke(); } slab(x, -w / 2, -h / 2 - 18, w, 36, 18, '#8A5A36'); }

// ---------- save the date: a dreamcatcher weaves itself ----------
export const save = saving({
  behind(x, w, h) { plain(x, w, h); for (const [a, l, s] of [[40, .12, 1.1], [150, .3, .8], [1040, -.12, 1.1], [930, -.3, .8]]) at(x, a, h + 40, 0, 1, () => pampas(x, s, l)); }, hot: CLAY, ...airy, name: 190, date: 128, top: 1050, room: 650, from: 4, max: 760,
  scene(x, t, photo, say) { at(x, C, 0, Math.sin(t * 1.2) * .025, 1, () => { x.strokeStyle = '#C9B08A'; x.lineWidth = 8; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 210); x.stroke(); for (const [a, l, c] of [[-190, 200, RUSTY], [0, 250, CLAY], [190, 200, SAGE]]) { const p = clamp((t - 3) / .8); if (p > 0) { x.save(); x.globalAlpha = p; const y = 520 + Math.sqrt(330 * 330 - a * a); x.strokeStyle = '#C9B08A'; x.lineWidth = 6; x.beginPath(); x.moveTo(a, y); x.lineTo(a, y + l * .3); x.stroke(); at(x, a, y + l * .22, 0, 1, () => dot(x, 13, GOLDY)); at(x, a, y + l * .3, Math.sin(t * 1.5 + a) * .06, .8, () => feather(x, 100, c)); x.restore(); } } at(x, 0, 520, 0, 1, () => { dot(x, 318, 'rgba(165,78,44,.2)'); ring(x, 330, '#8A5A36', 26); ring(x, 330, RUSTY, 10); web(x, 316, clamp((t - .5) / 2.8)); if (photo) { x.globalAlpha = ease((t - 3) / .7); dot(x, 250, SANDY); round(x, 238, photo); } else at(x, 0, 0, t * .1, clamp((t - 3) / .5), () => sun(x, 34, GOLDY, 16)); }); }); say(); }
});

// ---------- ninong and ninang: a macramé hanging ----------
export const ask = begging({
  behind(x, w, h) { plain(x, w, h); for (const [a, l] of [[30, .16], [1050, -.16]]) at(x, a, h + 30, 0, 1, () => pampas(x, .72, l)); }, panel: hanging, hot: CLAY, ...airy, size: 220, pad: 30, wide: 960, tall: [600, 900], frame(x, w, h) { slab(x, -w / 2, -h / 2, w, h, 4, ROPE, '#C9B08A', 5); }, prop(x, t) { at(x, 0, 60, 0, 1, () => arches(x, 330, [CLAY, RUSTY, PEACH, SANDY, CLAY])); }
});

// ---------- thank-you: the sun and moon cards ----------
export const thanks = story('deck', 'Sun and moon cards', 'A deck of cards, and one of your photos on the other side of each one. Made for Boho.', {
  look: { weight: 600, w: 740, h: 470, name: 122 }, words: { colour: CLAY, ...airy, size: 142, y: 960 }, last: { y: 1010, hot: CLAY, soft: P.mute }, hello(x) { slab(x, 170, 740, 740, 470, 40, 'rgba(255,249,240,.96)'); }, close(x, s, t) { x.globalAlpha = clamp(s); slab(x, 100, 440, 880, 1080, 60, '#FFF9F0', GOLDY, 8); at(x, C, 440, t * .1, 1, () => { sun(x, 80, GOLDY); }); },
  scene(photos, T) {
    const table = sheet(W, H, x => { plain(x, W, H); at(x, C, 960, 0, 1, () => arches(x, 520, ['rgba(201,123,74,.16)', 'rgba(248,236,221,.9)', 'rgba(201,123,74,.14)', 'rgba(248,236,221,.9)'])); }), cw = 820, ch = 1180, backs = [0, 1, 2].map(k => sheet(cw, ch, (x, w, h) => { const c = [CLAY, '#5B3A29', '#8A6E4E'][k]; slab(x, 0, 0, w, h, 50, c); slab(x, 34, 34, w - 68, h - 68, 30, null, GOLDY, 6); at(x, w / 2, h / 2, 0, 1, () => { arches(x, 0, []); k === 1 ? moon(x, 150) : k ? (() => { x.fillStyle = SANDY; x.beginPath(); x.ellipse(0, 0, 210, 110, 0, 0, TAU); x.fill(); dot(x, 84, CLAY); dot(x, 36, '#3B2417'); sun(x, 0, GOLDY); })() : sun(x, 150, GOLDY); for (let i = 0; i < 12; i++) at(x, Math.cos(i * TAU / 12) * 330, Math.sin(i * TAU / 12) * 330 * 1.3, 0, 1, () => star(x, i % 2 ? 12 : 24, GOLDY, 4, .3)); }); })), faces = photos.map(p => sheet(cw, ch, (x, w, h) => { slab(x, 0, 0, w, h, 50, '#FFF9F0'); slab(x, 26, 26, w - 52, h - 52, 34, null, GOLDY, 5); const [a, b] = shape(p, w - 110, h - 130); at(x, w / 2, h / 2, 0, 1, () => pane(x, a, b, 18, p)); }));
    return (x, t) => { x.drawImage(table, 0, 0); const n = photos.length, i = Math.max(0, Math.min(n - 1, Math.floor((t - T.start) / T.each))), s = turn(t, T, i); for (let d = 2; d > 0; d--) if (i + d < n) at(x, C + d * 14, 960 + d * 16, .02 * d, 1, () => middle(x, backs[(i + d) % 3])); const before = t < T.start, flip = before ? 0 : smooth((s - .05) / .6), off = before ? 0 : smooth((s - T.each + .45) / .45); if (i > 0 || !before) { if (off > 0 && i + 1 < n) at(x, C, 960, 0, 1, () => middle(x, backs[(i + 1) % 3])); }
      const k = Math.cos(flip * Math.PI); at(x, C + off * (i % 2 ? 1300 : -1300), 960 - off * 160, off * (i % 2 ? .5 : -.5), Math.max(.01, Math.abs(k)) * (1 + Math.sin(flip * Math.PI) * .08), () => { shadow(x, cw, ch, .25); middle(x, k > 0 ? backs[i % 3] : faces[i]); }, 1 + Math.sin(flip * Math.PI) * .08); };
  }
});

// ---------- the printed pieces ----------
const corners = (x, w, h, u, s = 1) => { for (const k of [-1, 1]) for (const [d, l, q] of [[.02, .14, 1], [.11, .34, .72]]) at(x, w / 2 + k * w * (.5 - d), h * 1.02, 0, u * s, () => pampas(x, q, -k * l)); };
export const print = {
  card(x, w, h, links) { const u = w / 1080; plain(x, w, h); at(x, w / 2, h * .36, 0, 1, () => { for (const [k, c] of [[.47, CLAY], [.44, RUSTY], [.41, PEACH]]) { x.fillStyle = c; x.beginPath(); x.moveTo(-w * k, h); x.lineTo(-w * k, 0); x.arc(0, 0, w * k, Math.PI, 0); x.lineTo(w * k, h); x.fill(); } x.fillStyle = '#FFF9F0'; x.beginPath(); x.moveTo(-w * .38, h); x.lineTo(-w * .38, 0); x.arc(0, 0, w * .38, Math.PI, 0); x.lineTo(w * .38, h); x.fill(); }); at(x, w / 2, h * .16, 0, u, () => sun(x, 44, GOLDY, 20)); invite(x, w, h, links, { hot: CLAY, ...airy, size: .13, top: .225, room: .46, max: .64, y: .71, q: .24 }); corners(x, w, h, u, .72); },
  sign(x, w, h, links) { const u = w / 1080; plain(x, w, h); at(x, w / 2, h * .32, 0, u, () => { sun(x, 250, 'rgba(217,161,90,.35)', 32); }); at(x, w / 2, 0, 0, u, () => { slab(x, -470, 44, 940, 34, 17, '#8A5A36'); for (let i = 0; i < 52; i++) { x.fillStyle = i % 2 ? ROPE : '#DCC7A6'; const d = Math.abs(i - 25.5) / 25.5; x.fillRect(-440 + i * 17, 76, 12, 60 + d * d * 420); } }); slab(x, w * .13, h * .16, w * .74, h * .46, w * .37, '#FFF9F0', RUSTY, 8 * u); signed(x, w, h, links, { hot: CLAY, ...airy, size: .145, top: .2, room: .38, max: .6, box: [.13, .67, .74], q: .25, head: .058, paint: (l, t, a, b) => slab(x, l, t, a, b, 40 * u, '#FFF9F0', RUSTY, 8 * u) }); corners(x, w, h, u, .8); },
  four(x, w, h, url, head, hint) { const u = w / 1080; plain(x, w, h); at(x, w / 2, h * .19, 0, u, () => arches(x, 150, [CLAY, RUSTY, PEACH, SANDY, CLAY])); tablecard(x, w, h, url, head, hint, { hot: CLAY, ...airy, top: .32, code: .385, q: .42, foot: .82 }); corners(x, w, h, u, .6); }
};

// ---------- seat finder: the tent ----------
const tent = () => svg('pic tent', '<svg viewBox="0 0 320 240"><path class="poles" d="M150 6L176 40M170 6L144 40"/><path class="cloth" d="M160 22L292 230H28Z"/><path class="zig" d="M56 186l13-14 13 14 13-14 13 14 13-14 13 14 13-14 13 14 13-14 13 14 13-14 13 14 13-14 13 14 13-14 13 14 13-14"/><path class="in" d="M160 84L212 230H108Z"/><path class="flap l" d="M160 84V230H108Z"/><path class="flap r" d="M160 84V230H212Z"/></svg>');
export const seat = finder(tent, found('camped', n => `Come in, ${n}`, (table, rest) => box('teepee', box('sky', ...table, ...rest)), 'Resting with'));

// ---------- photo wall: fringed ----------
export const wall = hung('knotted', () => '<i class="rod"></i><i class="fringe"></i>', .6);

// ---------- gift registry: crystals ----------
export const gifts = tabbed('crystals', () => '<path class="c1" d="M44 34L58 10L74 32V100H44Z"/><path class="c2" d="M58 10L74 32V100H60Z"/><path class="c1" d="M22 62L34 44L46 60V100H26Z"/><path class="c1" d="M72 56L86 38L98 58L94 100H72Z"/><path class="c2" d="M86 38L98 58L94 100H86Z"/><path class="base" d="M14 100h92l-8 6H22Z"/>');
