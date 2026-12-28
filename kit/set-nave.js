// The Cathedral Doors collection. A rose window that lights up pane by pane, tall doors on the invite, the doors wide open on the sign, a candle
// lit for a sponsor, the hymn board with your table number, photos in stained glass, and a climb up the bell tower.
import { mix, words, dot, ring, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, smooth, shadow } from './thanks.js';
import { code } from './print.js';
import { C, TAU, slab, path, svg, round, story, tablecard, finder, tabbed, saving, invite, signed, begging, travel, hung, found, box } from './set.js';

const GOLD = P.me, INK = P.ink, STONE = '#E3DAC9', STONE2 = '#CDC1AB', IVORY = '#FFFCF5', WOOD = '#6E4527', GLASS = ['#B5475A', '#3F6FA3', '#E0A63C', '#5E8F6A', '#7B5A9A', '#D9774B'], solemn = { family: P.display, weight: 700 };

// ---------- drawings ----------
const blocks = (x, w, h, u, dark = 0) => { x.fillStyle = STONE; x.fillRect(0, 0, w, h); for (let j = 0; j < h / (110 * u); j++) for (let i = -1; i < 6; i++) slab(x, (i * 230 + (j % 2) * 115 + 4) * u, (j * 110 + 4) * u, 222 * u, 102 * u, 6 * u, ['#E9E1D2', '#DDD3C0', '#E4DBCA'][(i * 2 + j + 9) % 3]); if (dark) { x.fillStyle = `rgba(40,28,18,${dark})`; x.fillRect(0, 0, w, h); } };
// a pointed arch from its middle, w by h, standing on +h/2
const gothic = (x, w, h) => { const r = w * .82; x.beginPath(); x.moveTo(-w / 2, h / 2); x.lineTo(-w / 2, -h / 2 + r); x.quadraticCurveTo(-w / 2, -h / 2 + r * .32, 0, -h / 2); x.quadraticCurveTo(w / 2, -h / 2 + r * .32, w / 2, -h / 2 + r); x.lineTo(w / 2, h / 2); x.closePath(); };
// the rose window, r wide from its middle; lit(i) from 0 to 1 for each of its 25 panes
function rosewin(x, r, lit = () => 1) { dot(x, r * 1.12, STONE2); dot(x, r * 1.05, '#8E8069'); dot(x, r, '#2C231B'); const glow = (c, a) => mix('#3B3027', c, a); for (let i = 0; i < 12; i++) at(x, 0, 0, i * TAU / 12, 1, () => { x.fillStyle = glow(GLASS[i % 6], lit(13 + i)); x.beginPath(); x.moveTo(-r * .13, -r * .6); x.lineTo(-r * .2, -r * .8); x.arc(0, -r * .8, r * .17, Math.PI, 0); x.lineTo(r * .13, -r * .6); x.quadraticCurveTo(0, -r * .5, -r * .13, -r * .6); x.fill(); x.fillStyle = glow(GLASS[(i + 2) % 6], lit(1 + i)); x.beginPath(); x.moveTo(0, -r * .22); x.quadraticCurveTo(-r * .17, -r * .42, 0, -r * .56); x.quadraticCurveTo(r * .17, -r * .42, 0, -r * .22); x.fill(); }); dot(x, r * .19, glow('#F2D27A', lit(0))); ring(x, r * .58, '#2C231B', r * .025); ring(x, r * 1.02, STONE, r * .05); }
const bell = (x, s) => { x.fillStyle = GOLD; x.beginPath(); x.moveTo(-s * .12, -s * .5); x.bezierCurveTo(-s * .42, -s * .4, -s * .3, s * .2, -s * .52, s * .34); x.lineTo(s * .52, s * .34); x.bezierCurveTo(s * .3, s * .2, s * .42, -s * .4, s * .12, -s * .5); x.fill(); slab(x, -s * .56, s * .3, s * 1.12, s * .1, s * .05, '#A5823C'); at(x, 0, s * .46, 0, 1, () => dot(x, s * .1, INK)); slab(x, -s * .07, -s * .66, s * .14, s * .2, s * .04, INK); };
const taper = (x, h, t) => { slab(x, -34, 0, 68, h, 6, IVORY, STONE2, 3); x.fillStyle = INK; x.fillRect(-2.5, -24, 5, 26); const f = 1 + Math.sin(t * 9) * .06; x.save(); x.translate(0, -20); const g = x.createRadialGradient(0, -40, 0, 0, -40, 230); g.addColorStop(0, 'rgba(255,214,120,.6)'); g.addColorStop(1, 'rgba(255,214,120,0)'); x.fillStyle = g; x.fillRect(-230, -270, 460, 460); x.scale(1, f); x.fillStyle = '#F2A83C'; x.beginPath(); x.moveTo(0, -110); x.bezierCurveTo(44, -46, 30, 0, 0, 0); x.bezierCurveTo(-30, 0, -44, -46, 0, -110); x.fill(); x.fillStyle = '#FFF0B8'; x.beginPath(); x.ellipse(0, -26, 11, 25, 0, 0, TAU); x.fill(); x.restore(); };
const doorleaf = (x, w, h, k) => { x.fillStyle = WOOD; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(30,15,5,.3)'; for (let i = 1; i < 5; i++) x.fillRect(i * w / 5, 0, w * .014, h); for (const y of [.34, .6, .86]) { slab(x, k < 0 ? 0 : w * .2, h * y, w * .8, h * .018, h * .008, '#2A1D13'); for (let i = 0; i < 4; i++) at(x, w * ((k < 0 ? .12 : .3) + i * .2), h * (y + .009), 0, 1, () => dot(x, w * .025, GOLD)); } at(x, k < 0 ? w * .86 : w * .14, h * .7, 0, 1, () => ring(x, w * .08, GOLD, w * .025)); };

// ---------- save the date: the rose window ----------
export const save = saving({
  behind(x, w, h) { blocks(x, w, h, 1, .55); }, hot: GOLD, ink: INK, ...solemn, plain: { weight: 700 }, name: 140, date: 98, top: 1030, room: 690, max: 780, from: 3.4, with: { top: 1050, room: 660 },
  scene(x, t, photo, say) { const a = smooth((t - 2.6) / 1); x.save(); x.globalAlpha = .5 * smooth((t - 1.4) / 1.6); for (let i = 0; i < 6; i++) path(x, [[C - 300 + i * 100, 560], [C - 200 + i * 100, 560], [-260 + (i + 1) * 270, H], [-260 + i * 270, H]], GLASS[i] + '55'); x.restore(); at(x, C, 500, 0, 1, () => { rosewin(x, 380, i => smooth((t - .3 - i * .085) / .5) * (.88 + .12 * Math.sin(t * 1.4 + i))); if (photo) at(x, 0, 0, 0, smooth((t - 3) / .7), () => { round(x, 220, photo); ring(x, 224, GOLD, 12); }); }); x.save(); x.globalAlpha = a; slab(x, 90, 990, 900, 780, 16, 'rgba(255,252,245,.96)', GOLD, 6); slab(x, 112, 1012, 856, 736, 8, null, GOLD, 2.5); x.restore(); say(); }
});

// ---------- ninong and ninang: a candle for them ----------
export const ask = begging({
  behind(x, w, h) { blocks(x, w, h, 1, .3); }, hot: GOLD, ink: INK, ...solemn, size: 200, pad: 28, hello: 'We lit a candle for', panel(x, w, h) { shadow(x, w, h, .26); slab(x, -w / 2, -h / 2, w, h, 12, IVORY, GOLD, 7); for (const k of [-1, 1]) at(x, k * (w / 2 - 96), -h / 2 - 210, 0, 1, () => taper(x, 215, k)); }, over(x, t) { x.save(); x.globalAlpha = .06 + .03 * Math.sin(t * 8); x.fillStyle = '#FFD878'; x.fillRect(0, 0, W, H); x.restore(); }, frame(x, w, h) { slab(x, -w / 2, -h / 2, w, h, 8, IVORY, GOLD, 8); }, colour: IVORY,
  prop(x, t) { for (const [a, h] of [[-190, 420], [0, 560], [190, 420]]) at(x, a, 130 - h + 100, 0, 1.1, () => taper(x, h, t + a)); }
});

// ---------- thank-you: up the bell tower ----------
export const thanks = story('tower', 'The bell tower', 'Climb the bell tower, past a window for every photo, until the bells ring. Made for Cathedral Doors.', {
  look: { weight: 700, w: 740, name: 128, wide: 770 }, words: { colour: GOLD, ...solemn, ink: INK, size: 140, y: 870 }, last: { y: 1000, hot: GOLD, ink: INK, soft: P.mute }, hello(x) { slab(x, 90, 630, 900, 450, 14, IVORY, GOLD, 7); }, close(x, s, t) { x.globalAlpha = clamp(s); slab(x, 80, 520, 920, 1010, 14, IVORY, GOLD, 7); for (const [a, k] of [[C - 260, 170], [C, 230], [C + 260, 170]]) at(x, a, 260, Math.sin(t * 3.4 + a) * .28, 1, () => at(x, 0, 130, 0, 1, () => bell(x, k))); },
  scene: travel({ axis: 'y', y: 960, gap: 1500, tilt: 0, shade: 0, box: [640, 860], pad: 16, frame: (x, w, h) => { x.fillStyle = GOLD; x.fillRect(0, 0, w, h); }, hold(x, w, h) { const a = w + 150, b = h + 520; at(x, 0, -130, 0, 1, () => { gothic(x, a + 60, b + 50); x.fillStyle = STONE2; x.fill(); gothic(x, a, b); x.fillStyle = '#2C231B'; x.fill(); x.save(); gothic(x, a - 26, b - 30); x.clip(); for (let j = 0; j < 10; j++) for (let i = 0; i < 8; i++) { const s = a / 7, y = -b / 2 + j * b / 9; path(x, [[-a / 2 + i * s, y], [-a / 2 + i * s + s - 9, y], [-a / 2 + i * s + s - 9, y + b / 9 - 9], [-a / 2 + i * s, y + b / 9 - 9]], GLASS[(i * 2 + j * 3) % 6]); } x.restore(); }); slab(x, -a / 2 - 60, b / 2 - 126, a + 120, 50, 8, IVORY, STONE2, 4); },
    world(x, v) { const off = (v + 1) * 1500, y = off % 220; x.save(); x.translate(0, y - 220); blocks(x, W, H + 440, 1); x.restore(); x.fillStyle = 'rgba(60,42,25,.18)'; x.fillRect(0, 0, 70, H); x.fillRect(W - 70, 0, 70, H); } })
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { const u = w / 1080; blocks(x, w, h, u); at(x, w / 2, h * .505, 0, 1, () => { gothic(x, w * .95, h * .97); x.fillStyle = STONE2; x.fill(); gothic(x, w * .88, h * .94); x.fillStyle = WOOD; x.fill(); gothic(x, w * .8, h * .9); x.fillStyle = IVORY; x.fill(); gothic(x, w * .775, h * .885); x.strokeStyle = GOLD; x.lineWidth = 4 * u; x.stroke(); }); at(x, w / 2, h * .185, 0, u, () => rosewin(x, 92)); invite(x, w, h, links, { hot: GOLD, ink: INK, ...solemn, size: .112, top: .26, room: .415, max: .68, y: .69, q: .235 }); },
  sign(x, w, h, links) {   // the doors, wide open
    const u = w / 1080; blocks(x, w, h, u); at(x, w / 2, h * .5, 0, 1, () => { gothic(x, w * .97, h * .97); x.fillStyle = STONE2; x.fill(); x.save(); gothic(x, w * .9, h * .94); x.fillStyle = IVORY; x.fill(); x.clip(); const g = x.createRadialGradient(0, -h * .2, 0, 0, -h * .2, h * .6); g.addColorStop(0, '#FFF3CF'); g.addColorStop(1, 'rgba(255,243,207,0)'); x.fillStyle = g; x.fillRect(-w, -h, w * 2, h * 2); for (const k of [-1, 1]) { x.save(); x.translate(k < 0 ? -w * .45 : w * .33, -h / 2); doorleaf(x, w * .12, h, k); x.restore(); } x.restore(); }); at(x, w / 2, h * .13, 0, u, () => rosewin(x, 110)); signed(x, w, h, links, { hot: GOLD, ink: INK, ...solemn, size: .125, top: .225, room: .37, max: .6, box: [.13, .69, .74], q: .24, head: .058, paint: (l, t, a, b) => slab(x, l, t, a, b, 12 * u, IVORY, GOLD, 7 * u) }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; blocks(x, w, h, u, .1); slab(x, w * .08, h * .06, w * .84, h * .88, 16 * u, IVORY, GOLD, 8 * u); at(x, w / 2, h * .165, 0, u, () => rosewin(x, 92)); tablecard(x, w, h, url, head, hint, { hot: GOLD, ink: INK, ...solemn, top: .3, code: .365, q: .44, foot: .795, max: .7 }); }
};

// ---------- seat finder: the hymn board ----------
const hymns = () => { const d = box('pic hymn', ...[[2, 1, 8], [4, 0, 3], [1, 5, 6]].map((r, j) => box('row9', ...r.map((n, i) => { const e = document.createElement('i'); e.style.setProperty('--i', j * 3 + i); e.textContent = n; return e; })))); d.setAttribute('aria-hidden', 'true'); return d; };
export const seat = finder(hymns, found('board9', n => `Peace be with you, ${n}`, (table, rest) => [box('hymnal', svg('peak9', '<svg viewBox="0 0 280 60"><path class="wd9" d="M0 60V44Q90 40 140 4Q190 40 280 44V60Z"/><path class="cr9" d="M137 20H143V30H152V36H143V54H137V36H128V30H137Z"/></svg>'), box('slot9', ...table), ...rest)], 'In the pew with'));

// ---------- photo wall: stained glass ----------
export const wall = hung('stained', () => '', .75);

// ---------- gift registry: bell, candle, dove ----------
export const gifts = tabbed('altar', i => ['<g class="sw9"><path class="gd9" d="M50 16C30 22 40 66 20 84H100C80 66 90 22 70 16Z"/><path class="gd9" d="M16 82H104V91H16Z"/><circle class="dk9" cx="60" cy="98" r="8"/><path class="dk9" d="M54 4H66V18H54Z"/></g>', '<path class="fl9" d="M60 6C76 26 72 40 60 40S44 26 60 6Z"/><path class="iv9" d="M48 44H72V94H48Z"/><path class="gd9" d="M30 92H90V102H30ZM40 86H80V94H40Z"/>', '<path class="iv9" d="M14 58C34 66 44 52 52 40C58 20 80 8 98 8C94 26 90 34 84 42C96 40 104 46 112 52C100 54 98 60 92 70C80 90 54 92 40 80C32 78 22 70 14 58Z"/><path class="ol9" d="M100 54Q112 66 108 84M106 66q10-4 12-10M110 74q-10-2-14-8"/><circle class="dk9" cx="96" cy="50" r="2.500"/>'][i % 3]);
