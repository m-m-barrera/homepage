// The Moody Romance collection. Candles lit one by one until the date can be read, a velvet drape with a wax seal, a candelabra,
// a sealed letter, a candle held up to your table, cameo frames, wine, a mirror and a rose, and photos hung up in a darkroom.
import { mix, words, dot, ring, rose, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, sheet, middle, shape, smooth, back, shadow } from './thanks.js';
import { code } from './print.js';
import { C, TAU, slab, path, line, svg, pane, story, tablecard, finder, tabbed, saving, invite, signed, begging, hung, found, box } from './set.js';

const WINE = P.me, CREAM = P.ink, GOLD = P.accent, BLACK = P.bg, RED = '#B33B46', DEEP = '#3A141B', low = { family: P.display, weight: 400 }, text0 = { family: P.body, weight: 700 }, ink = { hot: GOLD, ink: CREAM, soft: '#C9B4A6' };

// ---------- drawings ----------
const night = (x, w, h) => { const g = x.createRadialGradient(w / 2, h * .45, 0, w / 2, h * .45, h * .7); g.addColorStop(0, '#34151B'); g.addColorStop(1, '#0E0709'); x.fillStyle = g; x.fillRect(0, 0, w, h); };
const halo = (x, r, a) => { const g = x.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, `rgba(255,190,105,${a})`); g.addColorStop(.4, `rgba(220,120,60,${a * .35})`); g.addColorStop(1, 'rgba(220,120,60,0)'); x.fillStyle = g; x.fillRect(-r, -r, r * 2, r * 2); };
const flame = (x, s, t, a = 1) => { if (a <= 0) return; x.save(); x.scale(a, a * (1 + Math.sin(t * 11) * .05)); x.rotate(Math.sin(t * 3.1) * .05); x.fillStyle = '#F29A3C'; x.beginPath(); x.moveTo(0, -s); x.bezierCurveTo(s * .42, -s * .42, s * .3, 0, 0, 0); x.bezierCurveTo(-s * .3, 0, -s * .42, -s * .42, 0, -s); x.fill(); x.fillStyle = '#FFE9A8'; x.beginPath(); x.ellipse(0, -s * .26, s * .12, s * .25, 0, 0, TAU); x.fill(); x.restore(); };
// a candle standing on 0,0 that is h tall; lit from 0 to 1
const candle = (x, w, h, t, lit = 1, c = '#E9DAC6') => { if (lit > 0) at(x, 0, -h - w * .6, 0, 1, () => halo(x, w * 6, .55 * lit)); slab(x, -w / 2, -h, w, h, w * .1, c); x.fillStyle = 'rgba(60,20,25,.16)'; x.fillRect(w * .16, -h, w * .34, h); for (const [a, l] of [[-.4, .3], [-.1, .18], [.28, .42]]) slab(x, w * a, -h - 2, w * .16, h * l, w * .08, '#F6EBDB'); x.fillStyle = '#1A0D10'; x.fillRect(-w * .03, -h - w * .24, w * .06, w * .26); at(x, 0, -h - w * .2, 0, 1, () => flame(x, w * 1.1, t, lit)); };
const seal = (x, r) => { x.fillStyle = WINE; x.beginPath(); for (let i = 0; i <= 44; i++) { const a = i * TAU / 44, k = r * (1 + .06 * Math.sin(i * 2.9)); x.lineTo(Math.cos(a) * k, Math.sin(a) * k); } x.fill(); ring(x, r * .76, '#B65560', r * .05); at(x, 0, r * .02, 0, r / 72, () => rose(x, '#A8434F', '#7A2029')); };
const drape = (x, w, h, n) => { for (let i = 0; i < n; i++) { const g = x.createLinearGradient(i * w / n, 0, (i + 1) * w / n, 0); g.addColorStop(0, '#3E1018'); g.addColorStop(.45, '#8E2B35'); g.addColorStop(1, '#3A0E16'); x.fillStyle = g; x.fillRect(i * w / n, 0, w / n + 1, h); } };
const oval = (x, a, b) => { x.beginPath(); x.ellipse(0, 0, a, b, 0, 0, TAU); };

// ---------- save the date: by candlelight ----------
const ROW = [[130, 330, 92], [300, 210, 78], [C, 390, 104], [790, 240, 78], [950, 300, 92]];
export const save = saving({
  behind(x, w, h) { x.fillStyle = '#0B0507'; x.fillRect(0, 0, w, h); }, ...ink, ...low, plain: text0, first: CREAM, name: 182, date: 82, top: 250, room: 830, max: 860, from: 3.2, with: { top: 712, room: 440, look: { name: 137, date: 64 } },
  scene(x, t, photo, say) { const lit = i => back(clamp((t - .5 - [2, 0, 4, 1, 3][i] * .5) / .35)), all = [0, 1, 2, 3, 4].reduce((s, i) => s + clamp(lit(i)), 0) / 5; x.save(); x.globalAlpha = all; night(x, W, H); x.restore(); at(x, C, 1330, 0, 1, () => halo(x, 1000, .4 * all * (1 + Math.sin(t * 9) * .04))); if (photo) { x.save(); x.globalAlpha = smooth((t - 3) / 1.2); at(x, C, 420, 0, 1, () => { const [a, b] = shape(photo, 660, 500); slab(x, -a / 2 - 10, -b / 2 - 10, a + 20, b + 20, 4, GOLD); pane(x, a, b, 0, photo); }); x.restore(); } say(); x.fillStyle = mix('#0B0507', '#4A2A20', all); x.fillRect(0, 1760, W, 200); ROW.forEach(([a, h, w], i) => at(x, a, 1772, 0, 1, () => candle(x, w, h, t + i, clamp(lit(i)), mix('#2A1B1A', '#E9DAC6', .15 + all * .85)))); const n = Math.min(4, Math.floor((t - .3) / .5)); if (t > .1 && t < 3) { const k = [1, 3, 0, 4, 2], a = ROW[k[Math.max(0, n)]], b = ROW[k[Math.max(0, n - 1)]], p = smooth(clamp(((t - .3) / .5 - n) * 1.6)), g = i => b[i] + (a[i] - b[i]) * p; at(x, g(0) + 20, 1772 - g(1) - g(2) * .9 + (t > 2.8 ? (t - 2.8) * 3000 : 0), .7, 1, () => { slab(x, -5, 0, 10, 190, 5, '#C9A27A'); flame(x, 56, t); }); } }
});

// ---------- ninong and ninang: a sealed letter ----------
export const ask = begging({
  behind(x, w, h) { night(x, w, h); drape(x, 120, h, 2); x.save(); x.translate(w - 120, 0); drape(x, 120, h, 2); x.restore(); }, ...ink, ...low, size: 200, pad: 14, hello: 'For your eyes only,', panel(x, w, h) { slab(x, -w / 2, -h / 2, w, h, 10, '#25100F', GOLD, 5); path(x, [[-w / 2 + 4, -h / 2 + 4], [w / 2 - 4, -h / 2 + 4], [0, -h / 2 + 118]], DEEP, GOLD, 4); at(x, 0, -h / 2 + 96, 0, 1, () => seal(x, 72)); }, frame(x, w, h) { x.fillStyle = GOLD; x.fillRect(-w / 2, -h / 2, w, h); }, say: { size: 160 },
  prop(x, t) { at(x, -210, 250, 0, 1, () => candle(x, 90, 360, t)); at(x, 0, 250, 0, 1, () => candle(x, 104, 520, t + 1)); at(x, 210, 250, 0, 1, () => candle(x, 90, 300, t + 2)); }
});

// ---------- thank-you: the darkroom ----------
export const thanks = story('darkroom', 'The darkroom', 'Photos hang on a line in red light and come out of the dark one by one. Made for Moody Romance.', {
  look: { weight: 400, w: 740, name: 150, wide: 770 }, words: { colour: GOLD, ...low, ink: CREAM, size: 150, y: 860 }, last: { y: 930, ...ink }, hello(x) { slab(x, 90, 620, 900, 460, 8, 'rgba(23,10,13,.93)', GOLD, 5); }, close(x, s) { x.globalAlpha = clamp(s); slab(x, 80, 400, 920, 1080, 8, 'rgba(23,10,13,.95)', GOLD, 5); at(x, C, 400, 0, 1, () => seal(x, 80)); },
  scene(photos, T) { const cards = photos.map(p => { const [a, b] = shape(p, 760, 1000); return sheet(a + 44, b + 44, (x, w, h) => { x.fillStyle = '#F3E8DA'; x.fillRect(0, 0, w, h); at(x, w / 2, h / 2, 0, 1, () => pane(x, a, b, 0, p)); }); });
    return (x, t) => { let v = -1; for (let i = 0; i <= photos.length; i++) v += smooth((t - T.start - i * T.each + .6) / 1.1); const g = x.createRadialGradient(C, 260, 0, C, 260, 1500); g.addColorStop(0, '#8A1E22'); g.addColorStop(.5, '#43100F'); g.addColorStop(1, '#170607'); x.fillStyle = g; x.fillRect(0, 0, W, H); x.fillStyle = 'rgba(0,0,0,.3)'; x.fillRect(0, 1730, W, 200); const off = (v + 1) * 1020; for (let i = 0; i < 4; i++) { const a = ((i * 420 - off) % 1680 + 1680) % 1680 - 200; path(x, [[a - 150, 1740], [a + 150, 1740], [a + 126, 1810], [a - 126, 1810]], '#5E1A1C'); } x.strokeStyle = '#1A0708'; x.lineWidth = 7; x.beginPath(); x.moveTo(0, 330); x.quadraticCurveTo(C, 366, W, 330); x.stroke(); at(x, C, 0, 0, 1, () => { slab(x, -6, 0, 12, 90, 0, '#1A0708'); slab(x, -60, 86, 120, 70, 16, '#1A0708'); dot(x, 0, RED); at(x, 0, 170, 0, 1, () => { halo(x, 330, .5); dot(x, 40, '#FF5A4E'); }); });
      cards.forEach((c, i) => { const d = i - v; if (Math.abs(d) > 1.6) return; const dev = 1 - clamp((t - T.start - i * T.each + .1) / 1); at(x, C + d * 1020, 350, Math.sin(t * 1.3 + i * 2) * .018, 1, () => { at(x, 0, c.height / 2 + 24, 0, 1, () => { shadow(x, c.width, c.height, .4); middle(x, c); if (dev > 0) { x.fillStyle = `rgba(58,12,14,${dev * .9})`; x.fillRect(-c.width / 2 + 22, -c.height / 2 + 22, c.width - 44, c.height - 44); } x.fillStyle = 'rgba(190,40,40,.13)'; x.fillRect(-c.width / 2, -c.height / 2, c.width, c.height); }); for (const k of [-1, 1]) slab(x, k * c.width * .32 - 13, -30, 26, 92, 6, '#C9A27A'); }); }); }; }
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { const u = w / 1080; drape(x, w, h, 9); slab(x, w * .09, h * .065, w * .82, h * .87, 8 * u, '#190C0F', GOLD, 6 * u); slab(x, w * .108, h * .078, w * .784, h * .844, 4 * u, null, GOLD, 2 * u); at(x, w / 2, h * .068, 0, u, () => seal(x, 92)); invite(x, w, h, links, { ...ink, ...low, size: .135, top: .15, room: .5, max: .7, y: .685, q: .235 }); },
  sign(x, w, h, links) {   // the candelabra
    const u = w / 1080; night(x, w, h); at(x, w / 2, h * .235, 0, u, () => { x.strokeStyle = GOLD; x.lineWidth = 15; x.lineCap = 'round'; for (const [a, b] of [[190, 90], [370, 120]]) { x.beginPath(); x.moveTo(-a, 0); x.bezierCurveTo(-a, b, a, b, a, 0); x.stroke(); } x.beginPath(); x.moveTo(0, -30); x.lineTo(0, 150); x.stroke(); for (const [a, y, hh] of [[-370, 0, 120], [-190, 0, 160], [0, -30, 200], [190, 0, 160], [370, 0, 120]]) at(x, a, y, 0, 1, () => { slab(x, -36, -8, 72, 18, 9, GOLD); candle(x, 46, hh, a); }); at(x, 0, 150, 0, 1, () => dot(x, 24, GOLD)); }); signed(x, w, h, links, { ...ink, ...low, size: .165, top: .355, room: .315, max: .84, box: [.09, .72, .82], q: .245, boxInk: CREAM, head: .046, headed: text0, paint: (l, t, a, b) => slab(x, l, t, a, b, 10 * u, DEEP, GOLD, 5 * u) }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; drape(x, w, h, 7); slab(x, w * .08, h * .07, w * .84, h * .87, 8 * u, '#190C0F', GOLD, 7 * u); at(x, w / 2, h * .09, 0, u, () => seal(x, 80)); tablecard(x, w, h, url, head, hint, { hot: GOLD, ink: CREAM, ...low, top: .235, code: .315, q: .47, foot: .79, max: .7 }); }
};

// ---------- seat finder: hold up a candle ----------
const FL = '<g class="wick3"><path class="f31" d="M0-34C15-15 10 0 0 0S-15-15 0-34Z"/><path class="f32" d="M0-18C5-8 4 0 0 0S-5-8 0-18Z"/></g>';
const candles = () => svg('pic lights3', `<svg viewBox="0 0 280 170">${[[50, 62], [95, 88], [140, 116], [185, 88], [230, 62]].map(([a, h], i) => `<g transform="translate(${a} ${166 - h})"><circle class="hal3" style="--i:${i}" cy="-20" r="38"/><path class="wx3" d="M-13 0H13V${h}H-13Z"/><path class="wx4" d="M-13 0H-7V20Q-10 25-13 20ZM4 0H10V32Q7 37 4 32Z"/>${FL}</g>`).join('')}</svg>`);
export const seat = finder(candles, found('glow3', n => `Come into the light, ${n}`, (table, rest) => [box('dark3', ...table, ...rest, svg('cd3', `<svg viewBox="0 0 80 112"><g transform="translate(40 46)"><path class="wx3" d="M-18 0H18V66H-18Z"/><path class="wx4" d="M-18 0H-10V30Q-14 36-18 30ZM6 0H14V44Q10 50 6 44Z"/>${FL}</g></svg>`))], 'By candlelight with'));

// ---------- photo wall: cameos ----------
export const wall = hung('cameo', () => '', .6);

// ---------- gift registry: wine, a mirror and a rose ----------
export const gifts = tabbed('vanity3', i => ['<path class="gs3" d="M34 8H86C90 44 80 62 63 66V94H84V102H36V94H57V66C40 62 30 44 34 8Z"/><path class="wn3" d="M35 32H85C84 50 76 60 60 60S36 50 35 32Z"/>', '<ellipse class="gd3" cx="60" cy="42" rx="34" ry="38"/><ellipse class="mr3" cx="60" cy="42" rx="25" ry="29"/><path class="gd3" d="M53 78H67L64 106H56Z"/><path class="sh3" d="M46 52L70 24M56 58L74 38"/>', '<path class="gn3" d="M57 50H63V106H57ZM60 84Q36 82 32 62Q54 62 60 84ZM60 74Q80 70 86 54Q64 54 60 74Z"/><path class="wn3" d="M34 28C38 8 82 8 86 28C88 48 74 56 60 56S32 48 34 28Z"/><path class="ln3" d="M42 26C50 14 70 14 78 26M46 36C54 24 68 26 72 36M52 44Q60 36 66 44"/>'][i % 3]);
