// The Neon Sign collection. Tubes that flicker on, a motel arrow, a sign with somebody's name on it, a number that lights up,
// photos framed in neon, three little signs and a drive down the brightest street in town.
import { mix, words, dot, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at } from './thanks.js';
import { code } from './print.js';
import { C, TAU, whom, spot, wash, slab, path, svg, round, story, tablecard, finder, tabbed, saving, invite, signed, begging, travel, hung, found, box } from './set.js';

const NIGHT = P.bg, PINK = P.me, BLUE = '#4FD8FF', YEL = '#FFD84F', GREEN = '#6BFF9E', WHITE = '#FFF4FE', TINTS = [PINK, BLUE, YEL, GREEN], script = { family: P.display, weight: 400 };

// ---------- drawings ----------
// draws a tube: f makes the path. on goes from 0 to 1
function tube(x, c, wide, f, on = 1) { x.save(); x.lineCap = 'round'; x.lineJoin = 'round'; if (on > .05) for (const [k, a] of [[7, .07], [4.2, .12], [2.4, .22]]) { x.globalAlpha = a * on; x.strokeStyle = c; x.lineWidth = wide * k; x.beginPath(); f(x); x.stroke(); } x.globalAlpha = 1; x.strokeStyle = mix('#3A3150', c, on); x.lineWidth = wide * 1.3; x.beginPath(); f(x); x.stroke(); x.strokeStyle = mix('#4A4162', mix(c, '#FFFFFF', .75), on); x.lineWidth = wide * .5; x.beginPath(); f(x); x.stroke(); x.restore(); }
const HEARTY = s => x => { x.moveTo(0, s * .9); x.bezierCurveTo(-s * 1.5, -s * .1, -s * .8, -s * 1.1, 0, -s * .35); x.bezierCurveTo(s * .8, -s * 1.1, s * 1.5, -s * .1, 0, s * .9); };
const RECT = (l, t, w, h, r) => x => x.roundRect(l, t, w, h, r);
const flick = (t, from) => t < from ? 0 : t < from + .55 ? (Math.floor((t - from) * 18) % 3 === 0 ? .15 : .9) : 1;
const bricks = (x, w, h, u = 1) => { const g = x.createRadialGradient(w / 2, h * .35, 0, w / 2, h * .35, h * .75); g.addColorStop(0, '#3A2450'); g.addColorStop(1, NIGHT); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(0,0,0,.24)'; for (let j = 0; j * 66 * u < h; j++) { x.fillRect(0, j * 66 * u, w, 5 * u); for (let i = 0; i < w / (150 * u) + 1; i++) x.fillRect((i + (j % 2) / 2) * 150 * u, j * 66 * u, 5 * u, 66 * u); } };
// words in light
const lit = (x, text, o, c, on = 1) => { if (on > .05) { x.save(); x.shadowColor = c; x.shadowBlur = o.size * .45; words(x, text, { ...o, ...script, colour: c, alpha: on }); x.restore(); } words(x, text, { ...o, ...script, colour: mix('#4A4162', mix(c, '#FFFFFF', .7), on) }); };
const arrow = (l, t, w, h) => x => { x.moveTo(l, t); x.lineTo(l + w * .82, t); x.lineTo(l + w, t + h * .5); x.lineTo(l + w * .82, t + h); x.lineTo(l, t + h); x.closePath(); };
const dots = (x, pts, r, t = 0) => pts.forEach(([a, b], i) => at(x, a, b, 0, 1, () => { const on = (i + Math.floor(t * 4)) % 3; if (on) dot(x, r * 2.4, 'rgba(255,216,79,.22)'); dot(x, r, on ? '#FFF1B0' : '#6B5A2E'); }));

// ---------- save the date: switch it on ----------
export const save = saving({
  behind: bricks, hot: YEL, ink: WHITE, first: BLUE, soft: P.mute, ...script, name: 150, date: 104, top: 880, room: 780, from: 3, step: .38, max: 760,
  scene(x, t, photo, say) { const a = flick(t, .7), b = flick(t, 1.4), c = flick(t, 2.1); if (!photo) lit(x, whom().length < 18 ? 'It’s a date' : 'A date', { cx: C, y: 300, size: 118, max: 700 }, BLUE, b); at(x, C, photo ? 470 : 560, 0, 1, () => { if (photo) { x.save(); x.globalAlpha = c; round(x, 262, photo); x.restore(); tube(x, PINK, 15, q => q.arc(0, 0, 290, 0, TAU), a); tube(x, BLUE, 11, q => q.arc(0, 0, 345, 0, TAU), b); } else { tube(x, PINK, 17, HEARTY(180), a); tube(x, BLUE, 11, HEARTY(118), c); } }); if (t > 2.6) tube(x, PINK, 13, RECT(90, 830, 900, 890, 60), flick(t, 2.6)); say(); }
});

// ---------- ninong and ninang: their name in lights ----------
export const ask = begging({
  behind: bricks, hello: 'Tonight’s headliner', hot: '#FFB8EF', ink: WHITE, soft: P.mute, colour: WHITE, ...script, size: 150, pad: 30, r: 26,
  panel(x, w, h) { slab(x, -w / 2, -h / 2, w, h, 60, '#1C1428'); tube(x, BLUE, 14, RECT(-w / 2 + 26, -h / 2 + 26, w - 52, h - 52, 44)); }, frame(x, w, h) { slab(x, -w / 2, -h / 2, w, h, 40, '#1C1428'); tube(x, PINK, 10, RECT(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 34)); },
  prop(x, t) { tube(x, PINK, 18, HEARTY(270), flick(t, 3.9)); tube(x, YEL, 12, HEARTY(180), flick(t, 4.5)); }
});

// ---------- thank-you: the brightest street in town ----------
export const thanks = story('strip', 'Down the strip', 'A night drive past sign after sign, with one of your photos in every one. Made for Neon Sign.', {
  look: { weight: 400, w: 760, name: 108 }, words: { colour: '#FFB8EF', ...script, size: 118, y: 860 }, last: { y: 900, hot: '#FFB8EF', soft: P.mute }, hello(x, o, t) { slab(x, 90, 610, 900, 470, 60, 'rgba(23,18,31,.92)'); tube(x, BLUE, 13, RECT(110, 630, 860, 430, 46), flick(t, .3)); }, close(x, s, t) { x.globalAlpha = clamp(s); slab(x, 80, 390, 920, 1040, 60, 'rgba(23,18,31,.95)'); tube(x, PINK, 14, RECT(104, 414, 872, 992, 46)); },
  scene: travel({ y: 800, gap: 1160, tilt: 0, shade: 0, box: [700, 860], pad: 44, r: 16, frame(x, w, h, i) { slab(x, 0, 0, w, h, 34, '#1C1428'); tube(x, TINTS[i % 4], 10, RECT(20, 20, w - 40, h - 40, 24)); },
    world(x, v, t) { const off = (v + 1) * 1160; wash(x, W, H, '#1A1130', '#3A1E52', '#5A2560'); for (let i = 0; i < 9; i++) { const a = ((i * 210 - off * .3) % 1890 + 1890) % 1890 - 210, h = 420 + spot(i, 7.3) * 620; x.fillStyle = '#140E20'; x.fillRect(a, 1500 - h, 190, h); for (let j = 0; j < 7; j++) for (let k = 0; k < 3; k++) if (spot(i * 31 + j * 7 + k, 3.3) > .55) { x.fillStyle = 'rgba(255,216,79,.4)'; x.fillRect(a + 26 + k * 52, 1540 - h + j * 84, 26, 40); } } x.fillStyle = '#0F0B17'; x.fillRect(0, 1500, W, 420); x.fillStyle = YEL; for (let i = 0; i < 6; i++) x.fillRect(((i * 280 - off * 1.4) % 1680 + 1680) % 1680 - 200, 1740, 140, 14); },
    hold(x, w, h, i) { const c = TINTS[i % 4]; x.fillStyle = '#2B2140'; for (const k of [-1, 1]) x.fillRect(k * w * .3 - 14, h / 2 - 10, 28, 700 - h / 2 + 10); x.save(); x.globalAlpha = .2; const g = x.createLinearGradient(0, 720, 0, 1050); g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(-w / 2, 720, w, 330); x.restore(); dots(x, Array.from({ length: 11 }, (_, k) => [-w / 2 + 40 + k * (w - 80) / 10, -h / 2 - 34]), 11, i); } })
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { const u = w / 1080; bricks(x, w, h, u); tube(x, PINK, 13 * u, RECT(w * .06, h * .043, w * .88, h * .914, 60 * u)); tube(x, BLUE, 7 * u, RECT(w * .09, h * .064, w * .82, h * .872, 46 * u)); at(x, w / 2, h * .135, 0, u, () => tube(x, PINK, 10, HEARTY(62))); invite(x, w, h, links, { hot: '#FFB8EF', ink: WHITE, ...script, size: .12, top: .195, room: .46, y: .7, q: .25 }); },
  sign(x, w, h, links) {   // a motel sign
    const u = w / 1080; bricks(x, w, h, u); x.fillStyle = '#2B2140'; for (const k of [.2, .74]) x.fillRect(w * k, h * .5, w * .05, h * .5); const a = [w * .05, h * .05, w * .9, h * .16]; x.beginPath(); arrow(...a)(x); x.fillStyle = '#1C1428'; x.fill(); tube(x, YEL, 12 * u, arrow(...a)); dots(x, Array.from({ length: 13 }, (_, i) => [w * (.09 + i * .057), h * .18]), 10 * u, .3); lit(x, 'This way!', { cx: w * .46, y: h * .145, size: w * .13, max: w * .62 }, YEL); slab(x, w * .07, h * .25, w * .86, h * .39, 50 * u, '#1C1428'); tube(x, PINK, 12 * u, RECT(w * .09, h * .264, w * .82, h * .362, 40 * u)); signed(x, w, h, links, { hot: '#FFB8EF', ink: WHITE, ...script, size: .13, top: .28, room: .33, max: .7, box: [.07, .68, .86], q: .26, pad: .05, head: .056, boxHot: '#B8F0FF', paint: (l, t, p, q) => { slab(x, l, t, p, q, 50 * u, '#1C1428'); tube(x, BLUE, 10 * u, RECT(l + 20 * u, t + 20 * u, p - 40 * u, q - 40 * u, 36 * u)); } }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; bricks(x, w, h, u); tube(x, BLUE, 12 * u, RECT(w * .07, h * .05, w * .86, h * .9, 50 * u)); at(x, w / 2, h * .14, 0, u, () => tube(x, PINK, 11, HEARTY(62))); tablecard(x, w, h, url, head, hint, { hot: '#FFB8EF', ink: WHITE, ...script, top: .27, code: .345, q: .44, foot: .8 }); }
};

// ---------- seat finder: the sign lights up ----------
const open = () => svg('pic opensign', '<svg viewBox="0 0 320 190"><path class="chain" d="M90 34L160 4L230 34"/><rect class="bg" x="24" y="34" width="272" height="142" rx="26"/><rect class="tb b" x="38" y="48" width="244" height="114" rx="18"/><g class="tb p"><path d="M74 84a21 26 0 1 0 .1 0Z"/><path d="M112 136V84h14a15 15 0 0 1 0 30h-14"/><path d="M190 84h-28v52h28M162 110h22"/><path d="M212 136V84l32 52V84"/></g></svg>');
export const seat = finder(open, found('lit', n => `You’re on, ${n}`, (table, rest) => [box('signbox', ...table), ...rest], 'Glowing with'));

// ---------- photo wall: framed in neon ----------
export const wall = hung('glow', () => '', .55);

// ---------- gift registry: little signs ----------
export const gifts = tabbed('signs', i => `<g class="tb">${['<path d="M60 92C14 60 28 18 60 40C92 18 106 60 60 92Z"/>', '<path d="M70 10L34 60h24L50 100L88 46H64Z"/>', '<path d="M30 20h60L60 56ZM60 56v40M42 98h36M40 34h40"/>'][i % 3]}</g>`);
