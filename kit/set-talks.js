// The Conference board collection. Sticky notes that spell out the date, a printed program, a whiteboard, a name tent on your table,
// photos in browser windows, and a big board where every photo is an idea.
import { K } from './lib.js';
import { mix, words, dot, ease, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, sheet, shape, back } from './thanks.js';
import { code } from './print.js';
import { wrap } from './ninong.js';
import { C, TAU, whom, slab, path, stack, reply, svg, pane, story, tablecard, finder, tabbed, invite, signed, travel, hung, found, box } from './set.js';

const NIGHT = P.bg, BLUE = P.me, WHITE = '#FFFFFF', BOARD = '#F4F7FB', INK = '#17243C', FADE = '#55657F', NOTES = ['#FFE27A', '#9FE0FF', '#FFB3C7', '#B8EBB0', '#D9C6FF'], RED = '#D93A52', GREENISH = '#1D8F5A', plain = { family: P.body, weight: 700 }, code2 = { family: P.display, weight: 700 };

// ---------- drawings ----------
function whiteboard(x, w, h, u) { slab(x, 0, 0, w, h, 26 * u, '#B9C3D3'); slab(x, 18 * u, 18 * u, w - 36 * u, h - 36 * u, 12 * u, BOARD); x.fillStyle = 'rgba(23,36,60,.05)'; for (let a = 60 * u; a < w - 40 * u; a += 54 * u) for (let b = 60 * u; b < h - 40 * u; b += 54 * u) x.fillRect(a, b, 4 * u, 4 * u); }
function note(x, s, c, turnBy = 0) { at(x, 0, 0, turnBy, 1, () => { x.fillStyle = 'rgba(23,36,60,.16)'; path(x, [[-s * .47, -s * .4], [s * .5, -s * .4], [s * .54, s * .56], [-s * .4, s * .53]], x.fillStyle); path(x, [[-s / 2, -s / 2], [s / 2, -s / 2], [s / 2, s * .34], [s * .34, s / 2], [-s / 2, s / 2]], c); path(x, [[s / 2, s * .34], [s * .34, s / 2], [s * .32, s * .32]], mix(c, INK, .18)); }); }
const marker = (x, pts, c, wide = 9, k = 1) => { const n = Math.max(2, Math.ceil(pts.length * clamp(k))); x.strokeStyle = c; x.lineWidth = wide; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); pts.slice(0, n).forEach(p => x.lineTo(...p)); x.stroke(); };
const loop = (a, b, r = 1.06) => Array.from({ length: 41 }, (_, i) => { const v = i / 40 * TAU * r - 2; return [Math.cos(v) * a * (1 + i * .0008), Math.sin(v) * b * (1 + i * .002)]; });
const arrow = (x1, y1, x2, y2, bend = 60) => Array.from({ length: 25 }, (_, i) => { const v = i / 24; return [x1 + (x2 - x1) * v, y1 + (y2 - y1) * v - Math.sin(v * Math.PI) * bend]; });
const tip = (x, a, b, turnBy, c) => at(x, a, b, turnBy, 1, () => marker(x, [[-26, -20], [0, 0], [-26, 20]], c));
const tray = (x, w, u) => { slab(x, 0, 0, w, 26 * u, 8 * u, '#9BA8BD'); [BLUE, RED, GREENISH].forEach((c, i) => { slab(x, w * (.12 + i * .13), -20 * u, 96 * u, 22 * u, 8 * u, WHITE); slab(x, w * (.12 + i * .13) + 70 * u, -20 * u, 30 * u, 22 * u, 8 * u, c); }); slab(x, w * .72, -38 * u, 130 * u, 40 * u, 8 * u, INK); };
const stagey = (x, w, h) => { const g = x.createRadialGradient(w / 2, h * .3, 0, w / 2, h * .3, h * .8); g.addColorStop(0, '#22355C'); g.addColorStop(1, NIGHT); x.fillStyle = g; x.fillRect(0, 0, w, h); };

// ---------- save the date: sticky notes ----------
export function save(photo) {
  const room = sheet(W, H, x => { stagey(x, W, H); at(x, 40, 170, 0, 1, () => whiteboard(x, 1000, 1500, 1)); at(x, 40, 1680, 0, 1, () => tray(x, 1000, 1)); }), [mon, dayNo, year] = K.dateLong.replace(',', '').split(' '), three = [[mon.slice(0, 3), 'Month', NOTES[0], -.05], [dayNo, 'Day', NOTES[2], .04], [year, 'Year', NOTES[1], -.03]], ny = photo ? 990 : 860;
  return { seconds: 15, music: 15, poster: 11, still: 11, draw(x, t) {
    const a = d => ease((t - d) / .6); x.drawImage(room, 0, 0); if (photo) at(x, C, 480, -.02, back((t - 3.4) / .6), () => { const [p, q] = shape(photo, 520, 460); slab(x, -p / 2 - 16, -q / 2 - 16, p + 32, q + 32, 6, WHITE, '#D3DBE7', 4); pane(x, p, q, 2, photo); at(x, 0, -q / 2 - 14, 0, 1, () => dot(x, 20, RED)); }); else { words(x, 'Save the date', { cx: C, y: 410, size: 118, family: P.body, weight: 700, colour: INK, max: 820, alpha: a(3.6) }); marker(x, arrow(250, 460, 830, 452, -14), RED, 10, (t - 4) / .6); }
    three.forEach(([big, small, c, r], i) => { const s = (t - .6 - i * .8) / .45; if (s <= 0) return; const p = back(s); at(x, C + (i - 1) * 300, ny - (photo ? 90 : 130) - (1 - p) * 300, r + (1 - p) * .5, 1.5 - p * .5, () => { note(x, 280, c); words(x, big, { cx: 0, y: 44, size: big.length > 3 ? 104 : 132, ...plain, colour: INK, max: 240 }); words(x, small, { cx: 0, y: -86, size: 34, family: P.body, colour: FADE, max: 200 }); }); });
    marker(x, loop(490, 190).map(([p, q]) => [p + C, q + ny - (photo ? 90 : 130)]), BLUE === '#7CC6FE' ? '#2476BD' : BLUE, 9, (t - 3) / .7);
    stack(x, [{ text: whom(), name: 1, size: 130, colour: '#1D5E9A', ...plain, lead: 1.06 }, { text: K.words.video, size: 58, colour: INK }, { text: K.day, size: 54, weight: 700, colour: INK }, { text: K.place || 'Venue to follow', size: 58, weight: 700, colour: INK, wrap: 1 }, { text: 'Formal invitation to follow', size: 42, colour: FADE }], { top: photo ? 1090 : 950, room: photo ? 520 : 620, max: 860, centre: 1, alpha: i => a(4.2 + i * .4) });
  } };
}

// ---------- thank-you: the board full of ideas ----------
export const thanks = story('ideas', 'The big board', 'Your photos go up on one long whiteboard, joined by arrows and sticky notes. Made for Conference board.', {
  look: { weight: 700, w: 760, name: 84 }, words: { colour: '#1D5E9A', ...plain, ink: INK, size: 122, y: 900 }, last: { y: 960, ink: INK, hot: '#1D5E9A', soft: FADE }, hello(x, o, t) { marker(x, loop(450, 230).map(([a, b]) => [a + C, b + 880]), RED, 10, (t - .5) / .8); }, close(x, s) { x.globalAlpha = clamp(s); slab(x, 110, 480, 860, 960, 20, WHITE, '#B9C3D3', 6); },
  scene: travel({ gap: 1200, box: [740, 940], pad: 22, frame: (x, w, h) => slab(x, 0, 0, w, h, 8, WHITE, '#CBD5E3', 4), tilt: .022, y: 900,
    world(x, v) { const off = (v + 1) * 1200; x.fillStyle = BOARD; x.fillRect(0, 0, W, H); x.fillStyle = 'rgba(23,36,60,.07)'; for (let a = -(off % 54); a < W; a += 54) for (let b = 30; b < 1700; b += 54) x.fillRect(a, b, 4, 4); x.fillStyle = '#B9C3D3'; x.fillRect(0, 0, W, 60); x.fillRect(0, 1730, W, 60); x.fillStyle = NIGHT; x.fillRect(0, 1790, W, 130); },
    hold(x, w, h, i) { const c = ['#2476BD', RED, GREENISH][i % 3]; marker(x, arrow(w / 2 + 40, -60, 1200 - 440, 40, 110), c, 10); tip(x, 1200 - 440, 40, .55, c); },
    over(x, w, h, i) { at(x, 0, -h / 2, 0, 1, () => { dot(x, 24, [RED, '#2476BD', GREENISH][i % 3]); }); at(x, i % 2 ? w / 2 - 20 : -w / 2 + 20, h / 2 + 60, i % 2 ? .08 : -.08, 1, () => { note(x, 230, NOTES[i % 5]); words(x, ['Loved this', 'More of this', 'Great team', 'Well done', 'Next year?'][i % 5], { cx: 0, y: 14, size: 40, ...plain, colour: INK, max: 200 }); }); } })
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) {   // the program
    const u = w / 1080; x.fillStyle = WHITE; x.fillRect(0, 0, w, h); x.fillStyle = NIGHT; x.fillRect(0, 0, w, h * .17); words(x, 'Program', { cx: w * .33, y: h * .115, size: w * .1, ...code2, colour: WHITE, max: w * .52 }); at(x, w * .82, h * .088, 0, u, () => NOTES.slice(0, 4).forEach((c, i) => slab(x, (i % 2) * 74 - 74, Math.floor(i / 2) * 74 - 74, 66, 66, 8, c))); invite(x, w, h, links, { hot: '#1D5E9A', ink: INK, soft: FADE, ...plain, size: .11, top: .2, room: .41, max: .8, y: .685, q: .26, codeX: .25, says: false });
    ['Doors open', 'Welcome', 'Talks', 'Food'].forEach((s, i) => { const y = h * (.688 + i * .049); slab(x, w * .45, y, w * .46, h * .04, 10 * u, mix(WHITE, NOTES[i], .55)); x.fillStyle = mix(NOTES[i], INK, .2); x.fillRect(w * .45, y, 10 * u, h * .04); words(x, s, { cx: w * .68, y: y + h * .0275, size: w * .036, ...plain, colour: INK, max: w * .4 }); }); words(x, reply(), { cx: w / 2, y: h * .935, size: w * .038, ...plain, colour: INK, max: w * .8 }); },
  sign(x, w, h, links) { const u = w / 1080; stagey(x, w, h); at(x, w * .05, h * .035, 0, 1, () => whiteboard(x, w * .9, h * .87, u)); at(x, w * .05, h * .905, 0, 1, () => tray(x, w * .9, u)); signed(x, w, h, links, { hot: '#1D5E9A', ink: INK, soft: FADE, ...plain, size: .125, top: .13, room: .37, max: .72, box: [.13, .62, .74], q: .26, head: .052, paint: (l, t, a, b) => { x.fillStyle = 'rgba(23,36,60,.14)'; x.fillRect(l + 12 * u, t + 14 * u, a, b); x.fillStyle = NOTES[0]; x.fillRect(l, t, a, b); } }); at(x, w / 2, h * .315, 0, 1, () => marker(x, loop(w * .39, h * .205).map(p => p), RED, 9 * u)); at(x, w * .2, h * .1, 0, u, () => note(x, 130, NOTES[2], -.1)); at(x, w * .8, h * .56, 0, u, () => note(x, 120, NOTES[1], .1)); at(x, w * .2, h * .555, 0, u, () => note(x, 110, NOTES[3], -.06)); },
  four(x, w, h, url, head, hint) { const u = w / 1080; x.fillStyle = BOARD; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(23,36,60,.08)'; for (let a = 27 * u; a < w; a += 54 * u) for (let b = 27 * u; b < h; b += 54 * u) x.fillRect(a, b, 4 * u, 4 * u); at(x, w / 2, h * .14, 0, 1, () => { x.scale(1, .62); note(x, w * .56, NOTES[0], -.03); }); tablecard(x, w, h, url, head, hint, { hot: '#1D5E9A', ink: INK, ...plain, family: P.body, top: .16, code: .3, q: .5 }); }
};

// ---------- seat finder: your name on the table ----------
const agenda = () => svg('pic agenda', `<svg viewBox="0 0 340 190">${Array.from({ length: 12 }, (_, i) => `<rect class="n n${i % 5}" style="--i:${i}" x="${20 + (i % 4) * 78}" y="${6 + Math.floor(i / 4) * 62}" width="62" height="52" rx="4"/>`).join('')}</svg>`);
export const seat = finder(agenda, found('tented', n => `Welcome, ${n}`, (table, rest) => [box('tent', box('face', ...table, ...rest)), box('desk')], 'At the table with'));

// ---------- photo wall: browser windows ----------
export const wall = hung('tabbed-window', i => `<span class="dots"><i></i><i></i><i></i></span>`, .55);

// ---------- gift registry: sticky notes ----------
export const gifts = tabbed('stickies', i => `<path class="nt" d="M16 8h88v72L82 102H16Z"/><path class="fd" d="M104 80L82 102V80Z"/>${['<path class="dr" d="M32 52l14 15 34-36"/>', '<path class="dr" d="M60 28v44M38 50h44"/>', '<path class="dr" d="M32 36h52M32 52h52M32 68h30"/>'][i % 3]}`);
