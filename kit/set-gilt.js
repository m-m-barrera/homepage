// The Gold cake collection. A champagne tower that fills to your date, a gold fan card, a pair of golden gates, a glass that fizzes
// with your table, photos in stepped gold frames, a gentleman's best and a counter that rolls through the years.
import { K } from './lib.js';
import { words, dot, ring, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, shape, smooth, back } from './thanks.js';
import { code } from './print.js';
import { C, TAU, spot, put, slab, path, line, turn, svg, pane, story, tablecard, finder, tabbed, saving, invite, signed, oneByOne, hung, found, box } from './set.js';

const BLACK = P.bg, GOLD = P.me, PALE = '#F6E3A6', DEEP = '#9A7A1E', CREAM = P.ink, COAL = '#1D1C1A', fancy = { family: P.display, weight: 700 }, years = () => /\d+/.exec(K.words.video)?.[0] || '';

// ---------- drawings ----------
const shine = (x, l, t, w, h) => { const g = x.createLinearGradient(l, t, l + w, t + h); g.addColorStop(0, DEEP); g.addColorStop(.3, PALE); g.addColorStop(.55, GOLD); g.addColorStop(.8, PALE); g.addColorStop(1, DEEP); return g; };
const night = (x, w, h) => { const g = x.createRadialGradient(w / 2, h * .34, 0, w / 2, h * .34, h * .72); g.addColorStop(0, '#2E2818'); g.addColorStop(1, BLACK); x.fillStyle = g; x.fillRect(0, 0, w, h); };
const rays = (x, r, n = 36, a = .2, from = 0, span = TAU) => { x.save(); x.globalAlpha *= a; for (let i = 0; i < n; i++) { const q = from + i * span / n; path(x, [[0, 0], [Math.cos(q) * r, Math.sin(q) * r], [Math.cos(q + span / n / 2) * r, Math.sin(q + span / n / 2) * r]], GOLD); } x.restore(); };
// a stepped frame, the kind on old cinemas, w by h around the middle
function steps(x, w, h, u = 1, fill, line = 5) { const s = 34 * u, f = (o) => { const a = w / 2 - o, b = h / 2 - o; return [[-a + s * 2, -b], [a - s * 2, -b], [a - s * 2, -b + s], [a - s, -b + s], [a - s, -b + s * 2], [a, -b + s * 2], [a, b - s * 2], [a - s, b - s * 2], [a - s, b - s], [a - s * 2, b - s], [a - s * 2, b], [-a + s * 2, b], [-a + s * 2, b - s], [-a + s, b - s], [-a + s, b - s * 2], [-a, b - s * 2], [-a, -b + s * 2], [-a + s, -b + s * 2], [-a + s, -b + s], [-a + s * 2, -b + s]]; }; path(x, f(0), fill, GOLD, line * u); path(x, f(18 * u), null, GOLD, line * .45 * u); }
const fan = (x, r, u = 1) => { for (let i = 0; i < 9; i++) { const a = Math.PI + i * Math.PI / 9, b = a + Math.PI / 9; path(x, [[0, 0], [Math.cos(a) * r, Math.sin(a) * r], [Math.cos((a + b) / 2) * r * 1.1, Math.sin((a + b) / 2) * r * 1.1], [Math.cos(b) * r, Math.sin(b) * r]], i % 2 ? GOLD : COAL, GOLD, 3 * u); } x.fillStyle = GOLD; x.beginPath(); x.arc(0, 0, r * .24, Math.PI, 0); x.fill(); };
// a coupe glass s wide, standing on 0,0. full goes from 0 to 1
function coupe(x, s, full, t = 0) { const y = -s * .92; if (full > 0) { x.save(); x.beginPath(); x.moveTo(-s * .47, y); x.bezierCurveTo(-s * .42, y + s * .36, s * .42, y + s * .36, s * .47, y); x.closePath(); x.clip(); x.fillStyle = shine(x, -s / 2, y, s, s * .3); x.fillRect(-s / 2, y + s * .29 - s * .26 * full, s, s); for (let i = 0; i < 5; i++) at(x, (spot(i, 3.3) - .5) * s * .6, y + s * .26 - ((t * .3 + spot(i, 7)) % 1) * s * .22, 0, 1, () => dot(x, s * .014, '#FFFFFF')); x.restore(); } x.strokeStyle = 'rgba(255,250,232,.85)'; x.lineWidth = s * .022; x.beginPath(); x.moveTo(-s * .48, y); x.bezierCurveTo(-s * .43, y + s * .37, s * .43, y + s * .37, s * .48, y); x.moveTo(0, y + s * .28); x.lineTo(0, -s * .04); x.moveTo(-s * .24, 0); x.quadraticCurveTo(0, -s * .1, s * .24, 0); x.closePath(); x.stroke(); }
const bubbles = (x, w, h, t, n = 40, u = 1) => { for (let i = 0; i < n; i++) { const y = h - ((t * (60 + spot(i, 5) * 120) * u + spot(i, 7.7) * h) % h); x.save(); x.globalAlpha = .2 + spot(i, 9) * .5; at(x, spot(i, 3.1) * w + Math.sin(t * 2 + i) * 10 * u, y, 0, u, () => ring(x, 4 + spot(i, 2.2) * 9, PALE, 2.5)); x.restore(); } };

// ---------- save the date: the champagne tower ----------
export const save = saving({
  behind(x, w, h) { night(x, w, h); at(x, C, 700, 0, 1, () => rays(x, 1500, 40, .07)); }, hot: GOLD, ink: CREAM, first: PALE, ...fancy, name: 158, date: 108, top: 200, room: 830, from: 4.4, with: { top: 610, room: 560, look: { name: 112, date: 78 } },
  scene(x, t, photo, say) { bubbles(x, W, H, t, 34); const rows = 4, s = photo ? 158 : 205, base = 1800; let k = 0; for (let r = rows; r > 0; r--) for (let i = 0; i < r; i++) { const down = rows - (rows - r); at(x, C + (i - (r - 1) / 2) * s * 1.02, base - (rows - r) * s * .93, 0, 1, () => coupe(x, s, clamp((t - 1 - (rows - down === 3 ? 0 : 0) - (r - 1) * .75) / .8), t + k)); k++; } const top = base - (rows - 1) * s * .93 - s * .92; slab(x, 120, base, 840, 22, 11, shine(x, 120, base, 840, 22)); if (t > .4 && t < 4.4) { x.strokeStyle = shine(x, C - 20, 0, 40, top); x.lineWidth = 16 * (1 - clamp((t - 3.9) / .5)); x.beginPath(); x.moveTo(C, -10); x.lineTo(C + Math.sin(t * 9) * 4, -10 + (top + 20) * clamp((t - .4) / .5)); x.stroke(); } if (photo) at(x, C, 340, 0, back((t - 3.8) / .7), () => { const [a, b] = shape(photo, 500, 420); steps(x, a + 90, b + 90, .7, COAL); pane(x, a, b, 0, photo); }); if (t < 4.3 && years()) put(x, String(Math.min(+years(), Math.floor(clamp((t - .8) / 3) * +years()))), 640, 380, { ...fancy, colour: GOLD, alpha: 1 - clamp((t - 3.9) / .4) }); say(); }
});

// ---------- thank-you: rolling through the years ----------
export const thanks = story('years', 'Through the years', 'A golden counter rolls along with every one of your photos. Made for Gold cake.', {
  look: { weight: 700, w: 740, name: 112 }, words: { colour: GOLD, ...fancy, ink: CREAM, size: 118, y: 900 }, last: { y: 950, hot: GOLD, ink: CREAM, soft: P.mute }, hello(x) { at(x, C, 890, 0, 1, () => steps(x, 920, 560, 1, COAL)); }, close(x, s, t) { bubbles(x, W, H, t, 50); at(x, C, 950, 0, clamp(s), () => steps(x, 960, 1100, 1, COAL)); },
  scene(photos, T) { const show1 = oneByOne({ behind(x, w, h) { night(x, w, h); at(x, C, 860, 0, 1, () => rays(x, 1500, 40, .1)); }, y: 860, box: [700, 900], pad: 64, shade: 0, come: .6, go: .45, frame: (x, w, h) => at(x, w / 2, h / 2, 0, 1, () => steps(x, w - 6, h - 6, 1, COAL)), move: (p, q, i) => [0, (1 - smooth(p)) * 260 - q * 260, 0, .94 + p * .06, p * (1 - q)] })(photos, T), n = +years(), N = photos.length;
    return (x, t) => { show1(x, t); if (t < T.start - .3 || t > T.last + .3) return; const i = Math.max(0, Math.min(N - 1, Math.floor((t - T.start) / T.each))), s = turn(t, T, i), val = k => n ? Math.max(1, Math.round(n * (k + 1) / N)) : k + 1, a = i ? val(i - 1) : 0, v = a + (val(i) - a) * smooth(s / .6), str = String(n || N).length, cell = 128; x.save(); x.globalAlpha = Math.min(1, (t - T.start + .3) * 3, (T.last + .3 - t) * 3); for (let d = 0; d < str; d++) { const p = 10 ** (str - 1 - d), q = v / p, cx = C + (d - (str - 1) / 2) * (cell + 14); slab(x, cx - cell / 2, 1560, cell, 190, 14, shine(x, cx, 1560, cell, 190)); slab(x, cx - cell / 2 + 8, 1568, cell - 16, 174, 8, COAL); x.save(); x.beginPath(); x.rect(cx - cell / 2, 1570, cell, 170); x.clip(); const f = p === 1 ? q % 1 : Math.max(0, (v % p) - (p - 1)); for (const e of [0, 1]) words(x, String((Math.floor(q) + e) % 10), { cx, y: 1712 + (e - f) * 176, size: 160, ...fancy, colour: GOLD, max: cell }); x.restore(); } x.restore(); }; }
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { const u = w / 1080; night(x, w, h); at(x, w / 2, h / 2, 0, 1, () => steps(x, w * .92, h * .945, u * 1.3)); at(x, w / 2, h * .215, 0, 1, () => fan(x, w * .2, u)); if (years()) at(x, w / 2, h * .215, 0, 1, () => { x.fillStyle = BLACK; x.beginPath(); x.arc(0, 0, w * .095, Math.PI, 0); x.fill(); words(x, years(), { cx: 0, y: -w * .018, size: w * .082, ...fancy, colour: GOLD, max: w * .14 }); }); invite(x, w, h, links, { hot: GOLD, ink: CREAM, ...fancy, size: .115, top: .25, room: .42, max: .74, y: .705, q: .23 }); },
  sign(x, w, h, links) {   // golden gates
    const u = w / 1080; night(x, w, h); at(x, w / 2, h * .33, 0, 1, () => rays(x, w * .75, 28, .22, Math.PI, Math.PI)); x.strokeStyle = GOLD; for (let i = 0; i < 4; i++) { x.lineWidth = (10 - i * 2) * u; const q = w * (.47 - i * .022); x.beginPath(); x.moveTo(w / 2 - q, h); x.lineTo(w / 2 - q, h * .33); x.arc(w / 2, h * .33, q, Math.PI, 0); x.lineTo(w / 2 + q, h); x.stroke(); } if (years()) words(x, years(), { cx: w / 2, y: h * .235, size: w * .24, ...fancy, colour: GOLD, max: w * .5 }); at(x, w / 2, h * .455, 0, 1, () => steps(x, w * .78, h * .37, u, COAL)); signed(x, w, h, links, { hot: GOLD, ink: CREAM, ...fancy, size: .12, top: .295, room: .32, max: .64, box: [.12, .69, .76], q: .25, boxInk: CREAM, paint: (l, t, a, b) => at(x, l + a / 2, t + b / 2, 0, 1, () => steps(x, a + 20 * u, b + 30 * u, u * .8, COAL)) }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; night(x, w, h); at(x, w / 2, h / 2, 0, 1, () => steps(x, w * .9, h * .92, u * 1.2)); at(x, w / 2, h * .185, 0, u, () => fan(x, 110)); tablecard(x, w, h, url, head, hint, { hot: GOLD, ink: CREAM, ...fancy, top: .265, code: .345, q: .43, foot: .79, max: .66 }); }
};

// ---------- seat finder: a glass that fizzes ----------
const GLASS = '<path class="gls" d="M24 14H176C172 92 130 116 106 118V196H140V206H60V196H94V118C70 116 28 92 24 14Z"/>';
const toast = () => svg('pic toast', `<svg viewBox="0 0 340 214"><g class="lg" transform="translate(-6 0)">${GLASS}</g><g class="rg" transform="translate(146 0)">${GLASS}</g></svg>`);
export const seat = finder(toast, found('fizz', n => `Cheers, ${n}!`, (table, rest) => { const g = box('bowl', ...Array.from({ length: 14 }, (_, i) => { const b = document.createElement('i'); b.style.cssText = `left:${8 + spot(i, 3.3) * 84}%;--d:${(spot(i, 7.1) * -3).toFixed(2)}s;--s:${6 + spot(i, 2.7) * 10}px`; return b; }), ...table); return [g, box('stem'), box('foot'), ...rest]; }, 'Raising a glass with'));

// ---------- photo wall: stepped gold frames ----------
export const wall = hung('deco', () => '', .55);

// ---------- gift registry: dressed for the night ----------
export const gifts = tabbed('dapper', i => ['<path class="gd" d="M32 74L36 16H84L88 74Z"/><ellipse class="gd" cx="60" cy="78" rx="52" ry="13"/><path class="bk" d="M33 56h54l1 15q-28 8-56 0Z"/>', '<circle class="gd" cx="60" cy="60" r="38"/><circle class="bk" cx="60" cy="60" r="29"/><path class="ln" d="M60 40v20l13 9M60 22V8M52 8h16"/>', '<path class="gd" d="M48 8h24v22c0 10 12 14 12 30v36a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8V60c0-16 12-20 12-30Z"/><path class="bk" d="M36 62h48v26H36Z"/><path class="ln" d="M46 75h28"/>'][i % 3]);
