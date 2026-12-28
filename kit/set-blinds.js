// The Window Blinds collection. Blinds that tilt and lift on the morning of your date, a card with a cord to pull, a window with its flower box,
// a building where one window is lit for you, photos on the window sill, lamps to switch on and photos that change slat by slat.
import { words, dot, leaf, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, sheet, shape, smooth, shadow } from './thanks.js';
import { code } from './print.js';
import { C, spot, wash, slab, path, turn, svg, pane, story, tablecard, finder, tabbed, saving, invite, signed, begging, hung, found, box } from './set.js';

const RUST = P.me, INK = P.ink, WALL = P.bg, SLAT = '#FBFAF7', EDGE = '#CFCAC0', WHITE = '#FFFFFF', SKY = '#BFE0EA', SUN = '#F6C667', GREEN = '#6E8F5B', calm = { family: P.display, weight: 700 };

// ---------- drawings ----------
const morning = (x, w, h) => { wash(x, w, h, SKY, '#FBE9CF', '#FFF7E8'); const u = w / 1080; at(x, w * .8, h * .14, 0, u, () => { dot(x, 190, 'rgba(255,255,255,.45)'); dot(x, 110, SUN); }); x.fillStyle = '#A9BD8E'; x.beginPath(); x.moveTo(0, h * .9); x.quadraticCurveTo(w * .3, h * .82, w * .62, h * .9); x.quadraticCurveTo(w * .85, h * .85, w, h * .89); x.lineTo(w, h); x.lineTo(0, h); x.fill(); };
const slat = (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#DAD5CB'); g.addColorStop(.18, SLAT); g.addColorStop(.8, SLAT); g.addColorStop(1, '#C4BEB2'); x.fillStyle = g; x.fillRect(0, 0, w, h); };
// blinds w wide: n slats of h each; tilt 0 is shut and 1 is flat; lift 0 is down and 1 is all the way up
function blinds(x, w, n, h, tilt, lift, u = 1) { for (let i = n - 1; i >= 0; i--) { const y = Math.max(0, i * h * (1 - lift)) + i * 9 * u * lift, k = Math.max(.1, 1 - tilt * .9); x.save(); x.translate(0, 44 * u + y + h * (1 - k) / 2 * (1 - lift)); x.scale(1, k); slat(x, w, h); x.restore(); } x.fillStyle = 'rgba(90,80,65,.35)'; for (const k of [.16, .84]) x.fillRect(w * k, 44 * u, 4 * u, n * h * (1 - lift) + n * 9 * u * lift); slab(x, -12 * u, 0, w + 24 * u, 50 * u, 6 * u, SLAT, EDGE, 3 * u); }
const cord = (x, l) => { x.fillStyle = EDGE; x.fillRect(-3, 0, 6, l); slab(x, -13, l, 26, 54, 13, RUST); };
const plant = (x, s) => { for (let i = 0; i < 9; i++) at(x, 0, 0, (i - 4) * .3, 1, () => leaf(x, s * (1 - Math.abs(i - 4) * .1), s * .22, i % 2 ? GREEN : '#87A671')); path(x, [[-s * .34, 0], [s * .34, 0], [s * .25, s * .5], [-s * .25, s * .5]], RUST); slab(x, -s * .38, -s * .04, s * .76, s * .13, 6, '#C9662A'); };
const glass = (x, w, h, u) => { slab(x, -w / 2, -h / 2, w, h, 8 * u, WHITE, EDGE, 4 * u); x.save(); x.beginPath(); x.rect(-w / 2 + 34 * u, -h / 2 + 34 * u, w - 68 * u, h - 68 * u); x.clip(); x.translate(-w / 2, -h / 2); morning(x, w, h); x.restore(); };

// ---------- save the date: good morning ----------
export const save = saving({
  behind(x, w, h) { morning(x, w, h); slab(x, 110, 480, 860, 990, 20, 'rgba(255,255,255,.8)'); }, hot: RUST, ink: INK, ...calm, name: 138, date: 92, top: 540, room: 870, max: 760, from: 3.4, with: { top: 960, room: 470, look: { name: 104, date: 74 } },
  scene(x, t, photo, say) { if (photo) at(x, C, 700, 0, 1, () => { const [a, b] = shape(photo, 720, 400); pane(x, a, b, 10, photo); }); say(); at(x, 210, 1720, Math.sin(t) * .01, 1, () => plant(x, 250)); const tilt = smooth((t - .8) / 1.1), lift = smooth((t - 2) / 1.6); if (tilt > 0 && lift < 1) { x.save(); x.globalAlpha = .16 * (1 - lift); x.fillStyle = SUN; x.fillRect(0, 0, W, H); x.restore(); } blinds(x, W, 24, 80, tilt, lift); at(x, 1000, 40, Math.sin(t * 2) * .02 * (t > 2 ? 1 : 0), 1, () => cord(x, 460 + lift * 420)); }
});

// ---------- ninong and ninang: light on the wall ----------
export const ask = begging({
  behind(x, w, h) { x.fillStyle = '#E9E2D4'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,240,205,.75)'; for (let i = 0; i < 17; i++) path(x, [[120, 260 + i * 84], [980, 160 + i * 84], [980, 212 + i * 84], [120, 312 + i * 84]], 'rgba(255,241,208,.85)'); at(x, 170, 1700, 0, 1, () => plant(x, 210)); }, hot: RUST, ink: INK, ...calm, size: 160, pad: 28, hello: 'Good morning,', panel(x, w, h) { shadow(x, w, h, .16); slab(x, -w / 2, -h / 2, w, h, 6, WHITE); at(x, -w / 2, -h / 2 - 10, 0, 1, () => blinds(x, w, 5, 60, 1, .84)); at(x, w / 2 - 50, -h / 2 + 30, 0, 1, () => cord(x, h * .42)); }, frame(x, w, h) { slab(x, -w / 2, -h / 2, w, h, 4, WHITE, EDGE); slab(x, -w / 2 - 28, h / 2 - 8, w + 56, 34, 5, WHITE, EDGE); }, say: { size: 128 },
  prop(x, t) { glass(x, 620, 720, 1); at(x, -340, -380, 0, 1, () => blinds(x, 680, 12, 60, 1, .5 + Math.sin(t) * .06)); }
});

// ---------- thank-you: slat by slat ----------
export const thanks = story('slats', 'Slat by slat', 'The slats turn over together, and there is the next photo. Made for Window Blinds.', {
  look: { weight: 700, w: 740, name: 108, wide: 770 }, words: { colour: RUST, ...calm, size: 116, y: 870 }, last: { y: 930, hot: RUST, ink: INK, soft: P.mute }, hello(x) { slab(x, 80, 630, 920, 450, 8, WHITE, EDGE, 4); }, close(x, s) { x.globalAlpha = clamp(s); slab(x, 80, 360, 920, 1110, 8, WHITE, EDGE, 4); at(x, 80, 350, 0, 1, () => blinds(x, 920, 6, 60, 1, .84)); },
  scene(photos, T) { const wall = x => { x.fillStyle = WALL; x.fillRect(0, 0, W, H); }, blank = sheet(W, H, x => { wall(x); for (let i = 0; i < 24; i++) at(x, 0, i * 80, 0, 1, () => slat(x, W, 80)); }), views = [blank, ...photos.map(p => sheet(W, H, x => { wall(x); const [a, b] = shape(p, 860, 1180); at(x, C, 930, 0, 1, () => { shadow(x, a + 56, b + 56, .2); slab(x, -a / 2 - 28, -b / 2 - 28, a + 56, b + 56, 4, WHITE); pane(x, a, b, 0, p); }); })), blank]; const n = 24, h = H / n;
    return (x, t) => { let v = 0; for (let i = 0; i <= photos.length; i++) v = Math.max(v, t > T.start - .55 + i * T.each ? i + clamp((t - T.start + .55 - i * T.each) / .9) : 0); const k = Math.min(Math.floor(v), photos.length), f = v - k; if (f <= 0 || f >= 1) return x.drawImage(views[f >= 1 ? k + 1 : k], 0, 0); x.fillStyle = '#B9B2A5'; x.fillRect(0, 0, W, H); for (let j = 0; j < n; j++) { const p = clamp(f * 1.7 - j / n * .7), s = Math.abs(1 - 2 * smooth(p)), a = views[p < .5 ? k : k + 1]; if (s > .01) x.drawImage(a, 0, j * h, W, h, 0, j * h + h * (1 - s) / 2, W, h * s); } }; }
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { const u = w / 1080; x.fillStyle = WALL; x.fillRect(0, 0, w, h); for (let i = 0; i < 15; i++) path(x, [[0, (140 + i * 110) * u], [w, (20 + i * 110) * u], [w, (86 + i * 110) * u], [0, (206 + i * 110) * u]], 'rgba(255,236,196,.6)'); slab(x, w * .07, h * .05, w * .86, h * .89, 6 * u, WHITE, EDGE, 4 * u); at(x, w * .055, h * .035, 0, 1, () => blinds(x, w * .89, 8, 62 * u, 1, .8, u)); at(x, w * .875, h * .06, 0, u, () => cord(x, 330)); invite(x, w, h, links, { hot: RUST, ink: INK, ...calm, size: .1, top: .185, room: .46, max: .7, y: .68, q: .235 }); },
  sign(x, w, h, links) {   // a window from the street
    const u = w / 1080; x.fillStyle = '#C98A62'; x.fillRect(0, 0, w, h); for (let j = 0; j < 42; j++) for (let i = 0; i < 9; i++) slab(x, (i * 140 - (j % 2) * 70) * u, j * 44 * u, 130 * u, 37 * u, 3 * u, (i * 3 + j) % 4 ? 'rgba(120,60,30,.14)' : 'rgba(255,240,220,.14)'); at(x, w / 2, h * .335, 0, 1, () => { slab(x, -w * .44, -h * .31, w * .88, h * .62, 8 * u, WHITE, EDGE, 5 * u); x.save(); x.translate(-w * .4, -h * .285); x.beginPath(); x.rect(0, 0, w * .8, h * .57); x.clip(); x.fillStyle = '#FFF7E6'; x.fillRect(0, 0, w, h); x.restore(); }); at(x, w * .1, h * .045, 0, 1, () => blinds(x, w * .8, 9, 62 * u, 1, .8, u)); signed(x, w, h, links, { hot: RUST, ink: INK, ...calm, size: .112, top: .18, room: .325, max: .72, box: [.06, .7, .88], q: .245, head: .056, paint: (l, t, a, b) => { for (let i = 0; i < 26; i++) at(x, l + a * (i + .5) / 26, t + 14 * u, (spot(i, 3) - .5) * .8, u, () => { leaf(x, 120 + spot(i, 5) * 70, 40, i % 2 ? GREEN : '#87A671'); if (i % 3 === 1) at(x, 0, -130 - spot(i, 7) * 40, 0, 1, () => { dot(x, 34, i % 2 ? '#E8705A' : SUN); dot(x, 12, WHITE); }); }); slab(x, l, t, a, b, 10 * u, WHITE, RUST, 9 * u); } }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; x.fillStyle = '#E9E2D4'; x.fillRect(0, 0, w, h); for (let i = 0; i < 12; i++) path(x, [[0, (120 + i * 120) * u], [w, (i * 120) * u], [w, (70 + i * 120) * u], [0, (190 + i * 120) * u]], 'rgba(255,241,208,.9)'); slab(x, w * .08, h * .07, w * .84, h * .87, 6 * u, WHITE, EDGE, 5 * u); at(x, w * .06, h * .05, 0, 1, () => blinds(x, w * .88, 7, 60 * u, 1, .8, u)); tablecard(x, w, h, url, head, hint, { hot: RUST, ink: INK, ...calm, top: .245, code: .315, q: .47, foot: .785, max: .7 }); }
};

// ---------- seat finder: the lit window ----------
const flats = () => svg('pic flats', `<svg viewBox="0 0 260 230"><path class="wl5" d="M20 20H240V230H20Z"/><path class="rf5" d="M10 10H250V24H10Z"/>${Array.from({ length: 16 }, (_, i) => `<g transform="translate(${36 + i % 4 * 50} ${38 + (i >> 2) * 48})"><path class="gl5" d="M0 0H38V34H0Z"/><path class="on5" style="--i:${i * 7 % 16}" d="M0 0H38V34H0Z"/><path class="sl5" d="M0 5H38M0 11H38${i % 3 ? 'M0 17H38' : ''}${i % 4 === 1 ? 'M0 23H38M0 29H38' : ''}"/></g>`).join('')}</svg>`);
export const seat = finder(flats, found('lit', n => `The light’s on for you, ${n}`, (table, rest) => { const b = box('shade5', ...Array.from({ length: 13 }, (_, i) => { const e = document.createElement('i'); e.style.setProperty('--i', i); return e; })); return [box('casement', box('room5', ...table, ...rest), b), box('sill5')]; }, 'At the window with'));

// ---------- photo wall: on the sill ----------
export const wall = hung('sill', i => `<i class="hd5"></i><i class="sl6"></i>${i % 3 === 1 ? '<svg class="pot5" viewBox="-30 -46 60 72" aria-hidden="true"><path class="lf5" d="M0 0C-26-8-28-28-20-38C-6-34 0-20 0 0ZM0 0C26-8 28-28 20-38C6-34 0-20 0 0ZM0 0C-10-18-8-38 0-45C8-38 10-18 0 0Z"/><path class="pt5" d="M-15 0H15L11 24H-11Z"/></svg>' : ''}`, .7);

// ---------- gift registry: lamps ----------
export const gifts = tabbed('lamps', i => ['<path class="gw" d="M22 52L6 104H114L98 52Z"/><path class="st5" d="M60 0V20"/><path class="sh5" d="M42 20H78L98 52H22Z"/>', '<path class="gw" d="M64 46L30 104H116L92 34Z"/><path class="st5" d="M34 102L22 58L62 28"/><path class="sh5" d="M52 34L78 12L100 34L66 52Z"/><path class="sh5" d="M14 98H54V106H14Z"/>', '<path class="gw" d="M36 46L20 104H100L84 46Z"/><path class="st5" d="M60 46V98"/><path class="sh5" d="M44 10H76L88 46H32Z"/><path class="sh5" d="M40 97H80V106H40Z"/>'][i % 3]);
