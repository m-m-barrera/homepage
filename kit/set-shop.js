// The Grand opening collection. A ribbon that's cut on your date, a price tag, the shop front itself, a paper bag with your table in it,
// photos in shop windows, gift cards and a stroll down a street full of shops.
import { mix, words, dot, ring, ease, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, shape, smooth } from './thanks.js';
import { code } from './print.js';
import { C, TAU, spot, wash, slab, path, svg, pane, story, tablecard, finder, tabbed, saving, invite, signed, travel, hung, found, box } from './set.js';

const REDDY = P.me, CREAM = P.bg, GREEN = '#2F5D50', GOLD = '#E3A83B', INK = P.ink, WHITE = '#FFFFFF', NAVY = '#28405E', trade = { family: P.display, weight: 700 }, AWN = [[REDDY, WHITE], [GREEN, '#FFF1D6'], [NAVY, '#FFE9C2'], [GOLD, WHITE]];

// ---------- drawings ----------
// a striped awning w wide and h deep
function awning(x, l, t, w, h, u = 1, [a, b] = AWN[0], n = 9) { const s = w / n; for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? b : a; path(x, [[l + i * s * .94 + w * .03, t], [l + (i + 1) * s * .94 + w * .03, t], [l + (i + 1) * s, t + h * .72], [l + i * s, t + h * .72]], x.fillStyle); x.beginPath(); x.arc(l + (i + .5) * s, t + h * .72, s / 2, 0, Math.PI); x.fill(); } x.fillStyle = 'rgba(31,26,23,.12)'; x.fillRect(l, t + h * .68, w, h * .04); }
const paving = (x, w, h, y) => { x.fillStyle = '#E6D3B8'; x.fillRect(0, y, w, h - y); x.fillStyle = 'rgba(31,26,23,.08)'; for (let i = 0; i < 8; i++) x.fillRect(w * i / 8, y, w * .004, h - y); x.fillRect(0, y + (h - y) * .5, w, w * .004); };
function shopfront(x, w, h, u, c = AWN[1], glass) { x.fillStyle = c[0]; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(0, 0, w, h * .02); slab(x, w * .07, h * .2, w * .86, h * .72, 8 * u, '#FFF3D9', '#FFFDF6', 14 * u); glass?.(); awning(x, -w * .02, h * .12, w * 1.04, h * .13, u, c[0] === GREEN ? AWN[0] : c); }
function bow(x, s, c = REDDY) { for (const k of [-1, 1]) { path(x, [[0, 0], [k * s * .3, s * .95], [k * s * .52, s * .78], [k * s * .7, s * .92], [k * s * .16, 0]], mix(c, INK, .15)); x.fillStyle = c; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(k * s * .3, -s * .75, k * s * 1.15, -s * .55, k * s * .95, 0); x.bezierCurveTo(k * s * 1.1, s * .4, k * s * .3, s * .4, 0, 0); x.fill(); x.fillStyle = mix(c, INK, .2); x.beginPath(); x.ellipse(k * s * .62, -s * .05, s * .17, s * .13, 0, 0, TAU); x.fill(); } dot(x, s * .19, mix(c, INK, .08)); }
function shears(x, s, open) { for (const k of [-1, 1]) at(x, 0, 0, k * open, 1, () => { path(x, [[-s * .05 * k, 0], [s * .06 * k, 0], [s * .015 * k, -s]], '#C9CED6'); x.strokeStyle = GOLD; x.lineWidth = s * .09; x.beginPath(); x.moveTo(0, 0); x.lineTo(k * -s * .1, s * .34); x.stroke(); at(x, k * -s * .16, s * .54, 0, 1, () => ring(x, s * .19, GOLD, s * .09)); }); dot(x, s * .05, INK); }
const tagShape = (x, l, t, w, h, u, c, edge) => { path(x, [[l + w * .16, t], [l + w * .84, t], [l + w, t + w * .16], [l + w, t + h], [l, t + h], [l, t + w * .16]], c, edge, 6 * u); at(x, l + w / 2, t + w * .075, 0, 1, () => { dot(x, w * .034, CREAM); ring(x, w * .034, GOLD, w * .012); }); };
const paper = (x, t, n = 70) => { for (let i = 0; i < n; i++) { const s = t - spot(i, 3) * .8; if (s < 0) continue; at(x, spot(i, 5.7) * W + Math.sin(s * 3 + i) * 40, -40 + s * (260 + spot(i, 9) * 260), s * 4 + i, 1, () => { x.fillStyle = [REDDY, GOLD, GREEN, '#F2B8A2'][i % 4]; x.fillRect(-13, -7, 26, 14); }); } };

// ---------- save the date: cut the ribbon ----------
export const save = saving({
  behind(x, w, h) { wash(x, w, h, '#FFE9C9', CREAM); paving(x, w, h, 1700); at(x, 40, 90, 0, 1, () => shopfront(x, 1000, 1620, 1)); }, hot: REDDY, ...trade, name: 120, date: 92, top: 480, room: 1050, max: 740, from: 3.8, with: { top: 990, room: 540, look: { name: 96, date: 74 } },
  scene(x, t, photo, say) { const cut = clamp((t - 2.1) / .9), a = ease((t - 2.6) / .7); if (photo) { x.save(); x.globalAlpha = a; at(x, C, 700, 0, 1, () => { const [p, q] = shape(photo, 640, 480); slab(x, -p / 2 - 14, -q / 2 - 14, p + 28, q + 28, 6, GOLD); pane(x, p, q, 0, photo); }); x.restore(); } say(); if (cut < 1) for (const k of [-1, 1]) at(x, C + k * 540, 900, k * -cut * cut * 1.2, 1, () => { x.save(); x.globalAlpha = 1 - clamp((cut - .7) / .3); x.fillStyle = REDDY; x.fillRect(k > 0 ? -540 : 0, -62, 540, 124); x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(k > 0 ? -540 : 0, -46, 540, 10); x.fillRect(k > 0 ? -540 : 0, 36, 540, 10); x.restore(); }); if (t < 3) { const p = smooth((t - .5) / 1); at(x, C, 1340 - p * 330 + clamp((t - 2.4) / .5) * 700, 0, 1, () => shears(x, 260, t < 2 ? .42 : .42 * (1 - clamp((t - 2) / .16)))); if (t < 2.1) at(x, C, 900, 0, 1, () => bow(x, 190)); } if (t > 2.2) paper(x, t - 2.2); }
});

// ---------- thank-you: down the shopping street ----------
export const thanks = story('street', 'Down the street', 'A stroll down a street of little shops, with your photos in the windows. Made for Grand opening.', {
  look: { weight: 700, wide: 770, w: 740, name: 100 }, words: { colour: REDDY, ...trade, size: 112, y: 840 }, last: { y: 935, hot: REDDY, soft: P.mute }, hello(x) { slab(x, 90, 600, 900, 460, 20, WHITE, REDDY, 8); }, close(x, s, t) { x.globalAlpha = clamp(s); slab(x, 90, 400, 900, 1020, 20, WHITE, REDDY, 8); at(x, C, 400, 0, 1, () => bow(x, 130)); },
  scene: travel({ y: 1010, gap: 1080, tilt: 0, shade: .12, box: [700, 860], pad: 14, frame: (x, w, h) => { x.fillStyle = '#FFFDF6'; x.fillRect(0, 0, w, h); },
    world(x, v) { const off = (v + 1) * 1080; wash(x, W, H, '#BFDDE8', '#FFF3DF', '#FFF3DF'); paving(x, W, H, 1640); for (let k = Math.floor(v) - 1; k < v + 2.5; k++) { const a = (k - v) * 1080, c = AWN[((k % 4) + 4) % 4], wall = ['#F3CDB4', '#D8E2CF', '#CBD8E6', '#F4DFAE'][((k % 4) + 4) % 4]; x.fillStyle = wall; x.fillRect(a + 10, 170, 1060, 1470); x.fillStyle = c[0]; x.fillRect(a + 10, 170, 1060, 26); x.fillStyle = '#FFFDF6'; x.fillRect(a + 70, 470, 940, 1090); x.fillStyle = '#FFE9B8'; x.fillRect(a + 92, 492, 896, 1046); slab(x, a + 240, 215, 600, 110, 12, c[0]); words(x, ['Bakery', 'Flowers', 'Books', 'Café'][((k % 4) + 4) % 4], { cx: a + 540, y: 294, size: 80, ...trade, colour: c[1], max: 560 }); awning(x, a + 40, 350, 1000, 200, 1, c); for (const q of [120, 960]) at(x, a + q, 1650, 0, 1, () => { slab(x, -46, -90, 92, 90, 10, '#B5653C'); dot(x, 0, INK); for (const [p, r] of [[-30, -110], [30, -112], [0, -148]]) at(x, p, r, 0, 1, () => dot(x, 44, '#6F9466')); }); } } })
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { const u = w / 1080; x.fillStyle = REDDY; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.1)'; for (let i = 0; i < 12; i += 2) x.fillRect(i * w / 12, 0, w / 12, h); x.strokeStyle = GOLD; x.lineWidth = 7 * u; x.beginPath(); x.moveTo(w / 2, h * .09); x.bezierCurveTo(w * .4, h * .03, w * .55, -h * .02, w * .5, -h * .02); x.stroke(); tagShape(x, w * .08, h * .04, w * .84, h * .92, u, '#FFFDF6'); invite(x, w, h, links, { hot: REDDY, ...trade, size: .1, top: .125, room: .5, max: .72, y: .68, q: .26 }); },
  sign(x, w, h, links) { const u = w / 1080; wash(x, w, h, '#FFE9C9', CREAM); x.fillStyle = GREEN; x.fillRect(w * .03, h * .02, w * .94, h * .98); slab(x, w * .16, h * .035, w * .68, h * .075, 10 * u, '#FFF1D6'); words(x, 'Now open', { cx: w / 2, y: h * .088, size: w * .078, ...trade, colour: GREEN, max: w * .6 }); slab(x, w * .09, h * .2, w * .82, h * .43, 6 * u, '#FFFDF6', GOLD, 9 * u); awning(x, w * .01, h * .125, w * .98, h * .125, u, AWN[0], 11); signed(x, w, h, links, { hot: REDDY, ...trade, size: .11, top: .265, room: .35, max: .72, box: [.09, .675, .82], q: .26, paint: (l, t, a, b) => slab(x, l, t, a, b, 6 * u, '#FFFDF6', GOLD, 9 * u) }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; x.fillStyle = REDDY; x.fillRect(0, 0, w, h); tagShape(x, w * .08, h * .05, w * .84, h * .9, u, '#FFFDF6'); tablecard(x, w, h, url, head, hint, { hot: REDDY, ...trade, top: .2, code: .3, q: .48, foot: .79, max: .66 }); }
};

// ---------- seat finder: it's in the bag ----------
const till = () => svg('pic counter', '<svg viewBox="0 0 340 200"><path class="aw1" d="M20 20H320L334 66H6Z"/><path class="aw2" d="M64 20h50l-6 46H52ZM164 20h50l6 46h-56ZM264 20h40l16 46h-46Z"/><rect class="desk2" x="20" y="150" width="300" height="50" rx="5"/><g class="bell"><path class="dome" d="M126 142a44 38 0 0 1 88 0Z"/><rect class="dome" x="164" y="92" width="12" height="14" rx="5"/><rect class="base2" x="116" y="142" width="108" height="9" rx="4"/></g><path class="ding" d="M96 104l-16-10M108 88l-10-16M244 104l16-10M232 88l10-16"/></svg>');
export const seat = finder(till, found('packed', n => `All ready for you, ${n}`, (table, rest) => [box('tissue'), box('bag', box('labelled', ...table, ...rest))], 'Shopping with'));

// ---------- photo wall: shop windows ----------
export const wall = hung('window2', () => '<i class="blinds2"></i>', .6);

// ---------- gift registry: gift cards ----------
export const gifts = tabbed('cards2', () => '<g class="cd"><rect class="bs" x="10" y="26" width="100" height="66" rx="9"/><path class="rb" d="M34 26h12v66H34ZM10 50h100v11H10Z"/><path class="bw" d="M40 55C28 38 14 44 20 52Q24 58 40 55ZM40 55C52 38 66 44 60 52Q56 58 40 55Z"/><path class="chip" d="M76 74h24v7H76Z"/></g>');
