// The Ribbons and bows collection. Two ribbons that tie themselves, a card laced up at the sides, a ribbon arch, a charm bracelet
// with your table on it, laced frames, hat boxes and one long ribbon that runs past every photo.
import { mix, words, dot, star, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, shape, smooth, back } from './thanks.js';
import { code } from './print.js';
import { C, spot, wash, slab, path, svg, pane, story, tablecard, finder, tabbed, saving, invite, signed, travel, hung, found, box } from './set.js';

const ROSE = P.me, INK = P.ink, BLUSH = '#F4B6C6', PALE = '#FFF6F6', WINE = '#8F3A56', GOLD = '#D9A95B', tie = { family: P.display, weight: 400 };

// ---------- drawings ----------
const satin = (x, w, h) => { wash(x, w, h, '#FFF7F7', P.bg, '#F6D3DC'); x.fillStyle = 'rgba(255,255,255,.35)'; for (let i = -6; i < 14; i++) path(x, [[i * w * .12, 0], [i * w * .12 + w * .05, 0], [i * w * .12 + w * .05 - h * .3, h], [i * w * .12 - h * .3, h]], x.fillStyle); };
// a satin bow, s wide on each side. p is how far it's tied
function bow(x, s, c = ROSE, p = 1) { const d = mix(c, INK, .28), l = mix(c, '#FFFFFF', .3); for (const k of [-1, 1]) { x.fillStyle = mix(c, INK, .12); x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(k * s * .1, s * .5, k * s * .34, s * .7, k * s * .3, s * 1.25 * p); x.lineTo(k * s * .5, s * 1.1 * p); x.lineTo(k * s * .66, s * 1.2 * p); x.bezierCurveTo(k * s * .62, s * .6, k * s * .3, s * .3, 0, 0); x.fill(); x.fillStyle = d; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(k * s * .4 * p, -s * .34, k * s * .9 * p, -s * .4, k * s * .93 * p, -s * .02); x.bezierCurveTo(k * s * .9 * p, s * .3, k * s * .4 * p, s * .2, 0, 0); x.fill(); x.fillStyle = c; x.beginPath(); x.moveTo(0, -s * .02); x.bezierCurveTo(k * s * .3 * p, -s * .62, k * s * 1.12 * p, -s * .62, k * s * p, -s * .06); x.bezierCurveTo(k * s * .86 * p, -s * .3, k * s * .4 * p, -s * .16, 0, s * .03); x.fill(); x.fillStyle = l; x.beginPath(); x.moveTo(k * s * .28 * p, -s * .27); x.bezierCurveTo(k * s * .5 * p, -s * .47, k * s * .8 * p, -s * .44, k * s * .86 * p, -s * .26); x.bezierCurveTo(k * s * .7 * p, -s * .36, k * s * .5 * p, -s * .32, k * s * .28 * p, -s * .27); x.fill(); } slab(x, -s * .13, -s * .15, s * .26, s * .28, s * .09, mix(c, INK, .08)); slab(x, -s * .08, -s * .11, s * .05, s * .18, s * .025, l); }
// a ribbon through points, its underside darker where it turns back
const run = (x, pts, wide, c = ROSE) => { for (const [d, col, k] of [[wide * .1, mix(c, INK, .3), 1], [0, c, 1], [-wide * .2, mix(c, '#FFFFFF', .28), .14]]) { x.strokeStyle = col; x.lineWidth = wide * k; x.lineJoin = 'round'; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b + d) : x.moveTo(a, b + d)); x.stroke(); } };
// a corset lacing down from t to b at x = cx
const lacing = (x, cx, t, b, w, n, u, c = ROSE) => { const s = (b - t) / n; x.lineCap = 'round'; for (let i = 0; i < n; i++) for (const k of [-1, 1]) { x.strokeStyle = k < 0 ? c : mix(c, INK, .15); x.lineWidth = 13 * u; x.beginPath(); x.moveTo(cx - k * w / 2, t + i * s); x.lineTo(cx + k * w / 2, t + (i + 1) * s); x.stroke(); } for (let i = 0; i <= n; i++) for (const k of [-1, 1]) at(x, cx + k * w / 2, t + i * s, 0, u, () => { dot(x, 15, GOLD); dot(x, 7, WINE); }); };

// ---------- save the date: it ties itself ----------
export const save = saving({
  behind: satin, hot: ROSE, ...tie, name: 178, date: 124, top: 860, room: 720, from: 3.6, max: 800, with: { top: 1090, room: 560, look: { name: 144, date: 104 } },
  scene(x, t, photo, say) { const come = smooth((t - .3) / 1.4), tied = back(clamp((t - 1.5) / 1.1)), y = photo ? 300 : 400; const line2 = k => { const pts = []; for (let i = 0; i <= 40; i++) { const q = i / 40; pts.push([C + k * (1 - q) * 640 + k * (1 - come) * 900, y + Math.sin(q * 7 + t * 1.2) * 60 * (1 - q) * (1 - tied * .75)]); } return pts; }; if (come > 0) { run(x, line2(-1), 78); run(x, line2(1), 78); } if (photo) at(x, C, 690, 0, smooth((t - 2.4) / .8), () => { const [a, b] = shape(photo, 640, 640); slab(x, -a / 2 - 26, -b / 2 - 26, a + 52, b + 52, 24, '#FFFFFF', BLUSH, 8); pane(x, a, b, 10, photo); }); if (tied > 0) at(x, C, y, Math.sin(t * 1.3) * .015, 1, () => bow(x, (photo ? 150 : 350), ROSE, tied)); for (let i = 0; i < 16; i++) { x.save(); x.globalAlpha = clamp((t - 3) / 1) * Math.abs(Math.sin(t * 1.4 + i)); at(x, 80 + spot(i, 3) * 920, 120 + spot(i, 7) * 1700, 0, 1, () => star(x, 18, GOLD, 4, .25)); x.restore(); } say(); }
});

// ---------- thank-you: along the ribbon ----------
export const thanks = story('along', 'Along the ribbon', 'One long ribbon loops past all your photos and ties them together. Made for Ribbons and bows.', {
  look: { weight: 400, w: 740, name: 150, wide: 790 }, words: { colour: ROSE, ...tie, size: 158, y: 930 }, last: { y: 1000, hot: ROSE, soft: P.mute }, hello(x) { slab(x, 90, 620, 900, 520, 50, PALE, BLUSH, 8); at(x, C, 610, 0, 1, () => bow(x, 150)); }, close(x, s) { x.globalAlpha = clamp(s); slab(x, 90, 430, 900, 1100, 50, PALE, BLUSH, 8); at(x, C, 400, 0, 1, () => bow(x, 170)); },
  scene: travel({ y: 900, gap: 1120, tilt: .03, shade: .13, box: [720, 920], pad: 28, r: 6, frame: (x, w, h) => slab(x, 0, 0, w, h, 26, PALE, BLUSH, 7), over(x, w, h, i) { at(x, (i % 2 ? 1 : -1) * w * .36, -h / 2 + 8, (i % 2 ? .3 : -.3), 1, () => bow(x, 130, i % 3 ? ROSE : WINE)); },
    world(x, v, t) { satin(x, W, H); const off = (v + 1) * 1120, loop = (y, amp, s, wide, c) => { const pts = []; for (let q = -100; q <= W + 100; q += 24) pts.push([q, y + Math.sin((q + off * s) / 260) * amp + Math.sin((q + off * s) / 97 + t) * amp * .16]); run(x, pts, wide, c); }; loop(1540, 190, 1, 96, BLUSH); loop(330, 150, .7, 60, '#F8CDD8'); loop(1000, 520, 1, 74, ROSE); } })
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { const u = w / 1080; satin(x, w, h); x.fillStyle = BLUSH; x.fillRect(0, 0, w * .13, h); x.fillRect(w * .87, 0, w * .13, h); slab(x, w * .115, h * .03, w * .77, h * .94, 12 * u, PALE); for (const k of [.09, .91]) lacing(x, w * k, h * .05, h * .95, w * .075, 13, u); at(x, w / 2, h * .125, 0, u, () => bow(x, 150)); invite(x, w, h, links, { hot: ROSE, ...tie, size: .158, top: .235, room: .43, max: .68, y: .7, q: .235 }); },
  sign(x, w, h, links) { const u = w / 1080; satin(x, w, h); const arch = d => { const r = w * (.44 - d), pts = [[w / 2 - r, h]]; for (let i = 0; i <= 30; i++) { const a = Math.PI + i * Math.PI / 30; pts.push([w / 2 + Math.cos(a) * r, h * .37 + Math.sin(a) * r * 1.05]); } pts.push([w / 2 + r, h]); return pts; }; for (const [d, c, k] of [[0, BLUSH, 74], [.035, ROSE, 46]]) run(x, arch(d), k * u, c); for (const k of [-1, 1]) for (let i = 0; i < 4; i++) at(x, w / 2 + k * w * .425, h * (.5 + i * .135), k * .1, u, () => bow(x, 74, i % 2 ? BLUSH : ROSE)); at(x, w / 2, h * .105, 0, u, () => bow(x, 230)); signed(x, w, h, links, { hot: ROSE, ...tie, size: .175, top: .25, room: .37, max: .68, box: [.15, .69, .7], q: .24, head: .046, headed: { family: P.body, weight: 700 }, paint: (l, t, a, b) => slab(x, l, t, a, b, 40 * u, PALE, BLUSH, 8 * u) }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; satin(x, w, h); slab(x, w * .08, h * .1, w * .84, h * .84, 40 * u, PALE, BLUSH, 9 * u); at(x, w / 2, h * .11, 0, u, () => bow(x, 170)); tablecard(x, w, h, url, head, hint, { hot: ROSE, family: P.body, weight: 700, top: .285, code: .355, q: .44, foot: .795, max: .68 }); }
};

// ---------- seat finder: a charm bracelet ----------
const CH = ['<path class="chm" d="M0 40C-26 20-18 4-7 6Q0 8 0 14Q0 8 7 6C18 4 26 20 0 40Z"/>', '<circle class="chm" cy="22" r="17"/><circle class="chi" cy="22" r="10"/>', '<path class="chm" d="M0 4l6 12 13 2-10 9 3 13-12-6-12 6 3-13-10-9 13-2Z"/>', '<path class="chm" d="M-16 12L-8 4H8L16 12L0 38Z"/><path class="chi" d="M-9 12H9L0 30Z"/>'];
const LINKS = n => Array.from({ length: n }, (_, i) => { const q = i / (n - 1), a = 14 + q * 312, b = 30 + Math.sin(q * Math.PI) * 74; return `<ellipse class="lk" cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" rx="9" ry="6" transform="rotate(${((.5 - q) * 74).toFixed(1)} ${a.toFixed(1)} ${b.toFixed(1)})"/>`; }).join('');
const bracelet = () => svg('pic bracelet', `<svg viewBox="0 0 340 190">${LINKS(23)}${[.16, .38, .62, .84].map((q, i) => `<g transform="translate(${14 + q * 312} ${36 + Math.sin(q * Math.PI) * 74})"><g class="swing" style="--i:${i}">${CH[i]}</g></g>`).join('')}</svg>`);
export const seat = finder(bracelet, found('charmed', n => `Charmed, ${n}`, (table, rest) => [svg('chain2', `<svg viewBox="0 0 340 112">${LINKS(23)}${[.14, .86].map((q, i) => `<g transform="translate(${14 + q * 312} ${36 + Math.sin(q * Math.PI) * 74})"><g class="swing" style="--i:${i}">${CH[i * 2]}</g></g>`).join('')}</svg>`), box('charm', box('loop'), box('disc', ...table)), ...rest], 'Linked with'));

// ---------- photo wall: laced frames ----------
const BOW = '<path class="b2" d="M50 34C46 54 34 66 30 80L42 74L50 82C52 62 54 48 50 34ZM50 34C54 54 66 66 70 80L58 74L50 82C48 62 46 48 50 34Z"/><path class="b1" d="M50 32C34 2 2 4 6 32C8 56 36 50 50 32ZM50 32C66 2 98 4 94 32C92 56 64 50 50 32Z"/><rect class="b2" x="42" y="22" width="16" height="20" rx="6"/>';
export const wall = hung('laced', () => `<svg class="topbow" viewBox="0 0 100 86" aria-hidden="true">${BOW}</svg>`, .6);

// ---------- gift registry: hat boxes ----------
export const gifts = tabbed('hatboxes', () => '<path class="hb" d="M18 50V86A42 13 0 0 0 102 86V50Z"/><path class="rb2" d="M50 50V99H70V50Z"/><path class="hl" d="M12 40V54A48 14 0 0 0 108 54V40Z"/><ellipse class="ht" cx="60" cy="40" rx="48" ry="14"/><path class="rb2" d="M50 27H70V53H50Z"/><g transform="translate(35 2) scale(.5)">' + BOW + '</g>');
