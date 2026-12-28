// The Opening Night collection. The curtain goes up on your date, a playbill, a marquee, a part written for one person,
// a velvet seat that folds down, photos on little stages, props and one scene after another.
import { words, dot, star, rose, ease, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, sheet, middle, shape, smooth, shadow } from './thanks.js';
import { code } from './print.js';
import { C, spot, put, slab, path, svg, pane, story, tablecard, finder, tabbed, saving, invite, signed, begging, hung, found, box } from './set.js';

const DARK = P.bg, GOLD = P.me, VELVET = '#8E1F2B', DEEPV = '#5E131C', CREAM = '#F7EBD3', INK = '#2A1614', FADE = '#75584A', RED = '#A32833', bill = { family: P.display, weight: 400 };

// ---------- drawings ----------
function folds(x, l, t, w, h, n) { for (let i = 0; i < n; i++) { const g = x.createLinearGradient(l + i * w / n, 0, l + (i + 1) * w / n, 0); g.addColorStop(0, DEEPV); g.addColorStop(.45, '#B02C3A'); g.addColorStop(1, DEEPV); x.fillStyle = g; x.fillRect(l + i * w / n - .5, t, w / n + 1, h); } }
const trim = (x, l, y, w, u = 1) => { x.fillStyle = GOLD; x.fillRect(l, y, w, 16 * u); for (let a = l; a < l + w; a += 18 * u) x.fillRect(a, y + 16 * u, 9 * u, 34 * u); };
function swag(x, w, h, u = 1, n = 5) { for (let i = 0; i < n; i++) { x.save(); x.beginPath(); x.moveTo(i * w / n, 0); x.lineTo((i + 1) * w / n, 0); x.quadraticCurveTo((i + .5) * w / n, h * 2, i * w / n, 0); x.clip(); folds(x, i * w / n, 0, w / n, h, 5); x.restore(); x.strokeStyle = GOLD; x.lineWidth = 9 * u; x.beginPath(); x.moveTo(i * w / n, 0); x.quadraticCurveTo((i + .5) * w / n, h * 2, (i + 1) * w / n, 0); x.stroke(); } }
const house = (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2B1414'); g.addColorStop(.72, DARK); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#5A3320'; x.fillRect(0, h * .84, w, h * .16); x.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 9; i++) x.fillRect(w * i / 9, h * .84, w * .004, h * .16); };
const beam = (x, a, tx, ty, r, al = .16) => { x.save(); x.globalAlpha *= al; path(x, [[a - 20, 0], [a + 20, 0], [tx + r, ty], [tx - r, ty]], '#FFE9B8'); x.restore(); };
const pool = (x, cx, cy, r) => { const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, 'rgba(255,233,184,.32)'); g.addColorStop(1, 'rgba(255,233,184,0)'); x.fillStyle = g; x.fillRect(cx - r, cy - r, r * 2, r * 2); };
const lamps = (x, pts, r, t = 0) => pts.forEach(([a, b], i) => at(x, a, b, 0, 1, () => { const on = (i + Math.floor(t * 3)) % 4; dot(x, r * 2.2, on ? 'rgba(255,214,120,.25)' : 'rgba(0,0,0,0)'); dot(x, r, on ? '#FFEDB8' : '#A8823C'); }));
const around = (l, t, w, h, n, m) => [...Array.from({ length: n }, (_, i) => [l + w * i / (n - 1), t]), ...Array.from({ length: m }, (_, i) => [l + w, t + h * (i + 1) / (m + 1)]), ...Array.from({ length: n }, (_, i) => [l + w - w * i / (n - 1), t + h]), ...Array.from({ length: m }, (_, i) => [l, t + h - h * (i + 1) / (m + 1)])];
// a playbill w by h around its middle
function playbill(x, w, h, u, head = 'Playbill') { slab(x, -w / 2, -h / 2, w, h, 6 * u, CREAM); x.fillStyle = '#F0C64A'; x.fillRect(-w / 2, -h / 2, w, w * .19); words(x, head, { cx: 0, y: -h / 2 + w * .142, size: w * .14, ...bill, colour: INK, max: w * .86 }); slab(x, -w / 2 + 22 * u, -h / 2 + w * .19 + 22 * u, w - 44 * u, h - w * .19 - 44 * u, 0, null, '#C9A04E', 4 * u); }
const valance = sheet(W, 440, x => swag(x, W, 210)), drape = sheet(620, H, (x, w, h) => { folds(x, 0, 0, w, h, 8); trim(x, 0, h - 60, w); });

// ---------- save the date: curtain up ----------
export const save = saving({
  behind: house, hot: '#F2CC74', ink: CREAM, soft: P.mute, ...bill, name: 170, date: 116, top: 440, room: 1080, from: 3.2, max: 740, with: { top: 930, room: 680, look: { name: 130, date: 94 } },
  scene(x, t, photo, say) { const up = smooth((t - 1) / 1.9); beam(x, 120, C, 1660, 420, .14 * up); beam(x, 960, C, 1660, 420, .14 * up); pool(x, C, 900, 640); if (photo && t > 2) at(x, C, 610, 0, ease((t - 2.3) / .8), () => { const [a, b] = shape(photo, 520, 520); slab(x, -a / 2 - 20, -b / 2 - 20, a + 40, b + 40, 4, GOLD); pane(x, a, b, 0, photo); }); say(); const d = up * 480; for (const k of [0, 1]) at(x, k ? W : 0, 0, 0, k ? -1 : 1, () => x.drawImage(drape, -60 - d, 0, 620, H), 1); x.drawImage(valance, 0, 0); if (t < 2) { put(x, 'Places, everyone', 980, 96, { ...bill, colour: '#FFF1CF', alpha: Math.min(ease((t - .1) / .4), 1 - clamp((t - 1.1) / .4)) }); } lamps(x, Array.from({ length: 10 }, (_, i) => [64 + i * 106, 1880]), 15, t); }
});

// ---------- ninong and ninang: a part written for them ----------
export const ask = begging({
  behind(x, w, h) { house(x, w, h); beam(x, 540, 540, h * .9, 460, .16); swag(x, w, 210); }, hello: 'Starring', hot: RED, ink: INK, soft: FADE, colour: CREAM, ...bill, size: 180, pad: 24, tall: [700, 1060], say: { },
  panel(x, w, h) { playbill(x, w, h, 1); }, frame: (x, w, h) => slab(x, -w / 2, -h / 2, w, h, 4, GOLD), prop(x, t) { pool(x, 0, 0, 420); at(x, 0, 0, t * .15, 1, () => star(x, 260, GOLD)); at(x, 0, 0, t * .15, 1, () => star(x, 190, '#F2CC74')); }
});

// ---------- thank-you: scene after scene ----------
export const thanks = story('scenes', 'Scene by scene', 'The curtain closes and opens again on every one of your photos. Made for Opening Night.', {
  look: { weight: 400, w: 760, name: 120 }, words: { colour: '#F2CC74', ...bill, size: 132, y: 900 }, last: { y: 940, hot: '#F2CC74', ink: CREAM, soft: P.mute }, close(x, s, t) { pool(x, C, 900, 760); for (let i = 0; i < 7; i++) { const s2 = t - .6 - i * .25; if (s2 > 0) at(x, 120 + i * 140, Math.min(1640 + spot(i, 3) * 90, 200 + s2 * s2 * 1500), i, 1, () => { rose(x, '#D9505C', DEEPV); }); } },
  scene(photos, T) {
    const back0 = sheet(W, H, x => { house(x, W, H); beam(x, 200, C, 1640, 440, .12); beam(x, 880, C, 1640, 440, .12); }), cards = photos.map(p => { const [a, b] = shape(p, 760, 980); return sheet(a + 40, b + 40, (x, w, h) => { x.fillStyle = GOLD; x.fillRect(0, 0, w, h); at(x, w / 2, h / 2, 0, 1, () => pane(x, a, b, 0, p)); }); }), rail = sheet(W, 260, x => swag(x, W, 190));
    return (x, t) => { x.drawImage(back0, 0, 0); pool(x, C, 900, 700); const n = photos.length, i = Math.floor((t - T.start + .32) / T.each), s = t - T.start + .32 - i * T.each, shut = i >= 0 && i <= n ? (s < .32 ? smooth(s / .32) : 1 - smooth((s - .32) / .5)) : 0, k = s < .32 ? i - 1 : i; if (k >= 0 && k < n) at(x, C, 910, 0, 1, () => { shadow(x, cards[k].width, cards[k].height, .4); middle(x, cards[k]); }); const d = 480 * (1 - shut); for (const q of [0, 1]) at(x, q ? W : 0, 0, 0, q ? -1 : 1, () => x.drawImage(drape, -60 - d, 0, 620, H), 1); x.drawImage(rail, 0, 0); lamps(x, Array.from({ length: 10 }, (_, j) => [64 + j * 106, 1880]), 15, t); if (k >= 0 && k < n) put(x, `Scene ${k + 1}`, 1740, 84, { ...bill, colour: '#F2CC74', alpha: 1 - shut }); };
  }
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { const u = w / 1080; x.fillStyle = VELVET; x.fillRect(0, 0, w, h); folds(x, 0, 0, w, h, 14); at(x, w / 2, h / 2, 0, 1, () => playbill(x, w * .86, h * .9, u)); invite(x, w, h, links, { hot: RED, ink: INK, soft: FADE, ...bill, size: .125, top: .19, room: .48, max: .7, y: .7, q: .25 }); },
  sign(x, w, h, links) {   // the marquee over the door
    const u = w / 1080; house(x, w, h); slab(x, w * .3, h * .02, w * .4, h * .1, 14 * u, VELVET, GOLD, 10 * u); words(x, 'Tonight', { cx: w / 2, y: h * .09, size: w * .1, ...bill, colour: '#F2CC74', max: w * .34 }); slab(x, w * .05, h * .13, w * .9, h * .47, 16 * u, VELVET, GOLD, 10 * u); slab(x, w * .1, h * .165, w * .8, h * .4, 6 * u, CREAM); lamps(x, around(w * .075, h * .148, w * .85, h * .434, 12, 7), 11 * u, .3); signed(x, w, h, links, { hot: RED, ink: INK, soft: FADE, ...bill, size: .135, top: .18, room: .37, max: .72, box: [.12, .68, .76], q: .25, paint: (l, t, a, b) => slab(x, l, t, a, b, 8 * u, CREAM, GOLD, 10 * u) }); for (const k of [0, 1]) at(x, k ? w : 0, h * .6, 0, k ? -1 : 1, () => { folds(x, 0, 0, w * .09, h * .4, 3); }, 1); },
  four(x, w, h, url, head, hint) { const u = w / 1080; folds(x, 0, 0, w, h, 12); slab(x, w * .08, h * .06, w * .84, h * .88, 8 * u, CREAM, GOLD, 9 * u); at(x, w / 2, h * .135, 0, u, () => star(x, 62, GOLD)); tablecard(x, w, h, url, head, hint, { hot: RED, ink: INK, ...bill, top: .245, code: .335, q: .45, foot: .795, max: .68 }); }
};

// ---------- seat finder: your velvet seat ----------
const row = () => svg('pic seats', `<svg viewBox="0 0 340 170">${[0, 1].map(j => Array.from({ length: 5 - j }, (_, i) => `<g class="st" style="--i:${i + j * 5}" transform="translate(${(j ? 34 : 6) + i * 68} ${j ? 72 : 0})"><path class="bk" d="M4 60V20a14 14 0 0 1 14-14h20a14 14 0 0 1 14 14v40Z"/><rect class="sq" x="2" y="54" width="52" height="20" rx="8"/><path class="ar" d="M0 40v44M56 40v44"/></g>`).join('')).join('')}</svg>`);
export const seat = finder(row, found('velvet', n => `Your seat, ${n}`, (table, rest) => [box('backrest', box('plaque', ...table)), box('cushion', ...rest), box('feet')], 'Seated with'));

// ---------- photo wall: little stages ----------
export const wall = hung('onstage', () => '<i class="val"></i><i class="dl"></i><i class="dr"></i>', .5);

// ---------- gift registry: props ----------
export const gifts = tabbed('props', i => [
  '<path class="m1" d="M14 22Q38 32 62 22V58a24 28 0 0 1-48 0Z"/><path class="f1" d="M24 44q5-6 10 0M42 44q5-6 10 0M26 62q12 13 24 0"/><path class="m2" d="M56 40Q80 50 104 40V76a24 28 0 0 1-48 0Z"/><path class="f2" d="M66 62q5 6 10 0M84 62q5 6 10 0M68 88q12-13 24 0"/>',
  '<path class="m1" d="M26 36h26l6 40a18 18 0 0 1-38 0ZM68 36h26l6 40a18 18 0 0 1-38 0Z"/><path class="m2" d="M24 22h30v14H24ZM66 22h30v14H66ZM52 46h16v14H52Z"/>',
  '<path class="stem2" d="M60 46V104M60 78q18-2 22-18M60 88q-18-2-22-18"/><circle class="m1" cx="60" cy="34" r="24"/><path class="f1" d="M60 34q-8-8 0-14t14 8-6 18-22-4 0-26"/>'][i % 3]);
