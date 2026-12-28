// The Press release collection. A front page fresh off the press, a paper to hand out, the newsstand at the door, a crossword with your table in it,
// photos cut out of the paper, things from the newsroom and a press that rolls out your photos.
import { words, dot, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, sheet, middle, shape, smooth, shadow } from './thanks.js';
import { code } from './print.js';
import { C, TAU, spot, wash, slab, path, line, pane, story, tablecard, finder, tabbed, saving, invite, signed, hung, found, box } from './set.js';

const BLUE = P.me, INK = P.ink, NEWS = '#F6F2E8', GREY = '#D8D3C6', MID = '#6C675E', MONO = { family: 'Courier Prime', weight: 700 }, head0 = { family: P.display, weight: 700 };

// ---------- drawings ----------
const lines0 = (x, l, t, w, n, g, s) => { x.fillStyle = 'rgba(31,31,31,.3)'; for (let i = 0; i < n; i++) x.fillRect(l, t + i * g, w * (i === n - 1 ? .6 : .92 + spot(i + l, 3) * .08), s); };
const rule = (x, l, y, w, s = 4) => { x.fillStyle = INK; x.fillRect(l, y, w, s); };
// a newspaper w by h from its middle, with its name on top; the inside is left open from `y` down
const paper = (x, w, h, u) => { x.fillStyle = NEWS; x.fillRect(-w / 2, -h / 2, w, h); x.save(); x.translate(-w / 2, -h / 2); const m = 46 * u; rule(x, m, 38 * u, w - m * 2, 5 * u); words(x, 'The Daily Invitation', { cx: w / 2, y: 132 * u, size: 88 * u, ...head0, colour: INK, max: w - m * 2 }); rule(x, m, 160 * u, w - m * 2, 3 * u); words(x, 'Special edition', { cx: m + 130 * u, y: 194 * u, size: 26 * u, family: P.body, weight: 700, colour: MID, max: 260 * u }); words(x, 'Free copy', { cx: w - m - 80 * u, y: 194 * u, size: 26 * u, family: P.body, weight: 700, colour: MID, max: 200 * u }); rule(x, m, 208 * u, w - m * 2, 5 * u); x.restore(); };
const desk = (x, w, h) => { x.fillStyle = P.bg; x.fillRect(0, 0, w, h); x.save(); x.globalAlpha = .4; const u = w / 1080; for (let j = 0; j < 9; j++) for (let i = 0; i < 3; i++) lines0(x, (40 + i * 350) * u, (30 + j * 230) * u, 300 * u, 7, 26 * u, 7 * u); x.restore(); x.fillStyle = 'rgba(231,228,222,.6)'; x.fillRect(0, 0, w, h); };

// ---------- save the date: stop the press ----------
export const save = saving({
  behind: desk, hot: BLUE, ink: INK, soft: MID, ...head0, name: 126, date: 92, top: 480, room: 800, max: 780, from: 2.7, with: { top: 870, room: 490, look: { name: 100, date: 74 } },
  scene(x, t, photo, say) { const p = smooth((t - .3) / 1.7), land = clamp((t - 2) / .25), k = .12 + p * .88 + Math.sin(land * Math.PI) * .05; if (t > .3) at(x, C, 960, (1 - p) * -12.4 - .015, k, () => { if (p >= 1) shadow(x, 940, 1460, .25); paper(x, 940, 1460, 1); const y = 730; lines0(x, -424, 560, 262, 6, 26, 7); lines0(x, -131, 560, 262, 6, 26, 7); lines0(x, 162, 560, 262, 6, 26, 7); rule(x, -424, 536, 848, 3); }); if (photo && t > 2.4) { x.save(); x.globalAlpha = clamp((t - 2.4) * 2); at(x, C, 670, -.015, 1, () => { const [a, b] = shape(photo, 800, 370); pane(x, a, b, 0, photo); }); x.restore(); } say(); }
});

// ---------- thank-you: the printing press ----------
export const thanks = story('press', 'Hot off the press', 'The big press rolls, and your photos come out as front pages. Made for Press release.', {
  look: { weight: 700, w: 740, name: 104, wide: 770 }, words: { colour: BLUE, ...head0, size: 118, y: 860 }, last: { y: 950, hot: BLUE, ink: INK, soft: MID }, hello(x) { at(x, C, 850, -.012, 1, () => { shadow(x, 920, 470, .2); slab(x, -460, -235, 920, 470, 0, NEWS); rule(x, -420, -205, 840, 6); rule(x, -420, 200, 840, 6); }); }, close(x, s) { at(x, C, 940, 0, s, () => { shadow(x, 940, 1120, .25); slab(x, -470, -560, 940, 1120, 0, NEWS); rule(x, -420, -520, 840, 8); rule(x, -420, -500, 840, 3); rule(x, -420, 512, 840, 8); }); },
  scene(photos, T) { const PW = 900, PH = 1240, G = 1300, cards = photos.map((p, i) => sheet(PW, PH, (x, w, h) => { x.fillStyle = NEWS; x.fillRect(0, 0, w, h); rule(x, 40, 24, w - 80, 5); words(x, ['Extra! Extra!', 'Everyone was there', 'What a day!', 'As it happened', 'Seen last night'][i % 5], { cx: w / 2, y: 122, size: 86, ...head0, colour: INK, max: w - 90 }); rule(x, 40, 148, w - 80, 3); const [a, b] = shape(p, w - 80, 880); at(x, w / 2, 170 + 440, 0, 1, () => pane(x, a, b, 0, p)); for (let k = 0; k < 3; k++) lines0(x, 40 + k * 280, 1076, 260, 5, 28, 8); })), still = sheet(W, H, x => { x.fillStyle = '#5E6B73'; x.fillRect(0, 0, W, H); x.fillStyle = 'rgba(255,255,255,.06)'; for (let i = 0; i < 12; i += 2) x.fillRect(i * 90, 0, 90, H); }), roller = (x, y, t, s) => { x.save(); const g = x.createLinearGradient(0, y - 85, 0, y + 85); g.addColorStop(0, '#26313A'); g.addColorStop(.35, '#8FA0AB'); g.addColorStop(1, '#1D262D'); slab(x, -30, y - 85, W + 60, 170, 20, g); x.fillStyle = 'rgba(20,26,31,.5)'; for (let i = 0; i < 9; i++) { const q = ((i / 9 + t * s) % 1 + 1) % 1; x.fillRect(0, y - 85 * Math.cos(q * Math.PI), W, 5); } x.restore(); };
    return (x, t) => { let v = -1; for (let i = 0; i <= photos.length; i++) v += smooth((t - T.start - i * T.each + .6) / 1); x.drawImage(still, 0, 0); x.fillStyle = '#EDE8DB'; x.fillRect(C - PW / 2, 0, PW, H); cards.forEach((c, i) => { const y = 940 - (i - v) * G; if (Math.abs(y - 940) < 1700) at(x, C, y, 0, 1, () => middle(x, c)); }); for (const y of [120, 1790]) roller(x, y, v, 6); for (const k of [30, W - 30]) for (const y of [120, 1790]) at(x, k, y, v * 9, 1, () => { dot(x, 66, BLUE); for (let i = 0; i < 6; i++) at(x, 0, 0, i * TAU / 6, 1, () => slab(x, -11, -84, 22, 40, 5, BLUE)); dot(x, 24, NEWS); }); }; }
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { const u = w / 1080; x.save(); x.translate(w / 2, h / 2); paper(x, w, h, u); x.restore(); lines0(x, 60 * u, h * .72, w * .24, 9, 30 * u, 7 * u); lines0(x, w - 60 * u - w * .24, h * .72, w * .24, 9, 30 * u, 7 * u); rule(x, 46 * u, h * .685, w - 92 * u, 3 * u); invite(x, w, h, links, { hot: INK, ink: INK, soft: MID, ...head0, size: .112, top: .165, room: .5, max: .86, y: .71, q: .235 }); },
  sign(x, w, h, links) {   // the newsstand
    const u = w / 1080; wash(x, w, h, '#DCE6EA', P.bg); slab(x, w * .05, h * .1, w * .9, h * .86, 8 * u, '#1F4E66'); for (let i = 0; i < 9; i++) { x.fillStyle = i % 2 ? NEWS : BLUE; x.beginPath(); x.moveTo(w * (.02 + i * .1067), h * .03); x.lineTo(w * (.02 + (i + 1) * .1067), h * .03); x.lineTo(w * (.02 + (i + 1) * .1067), h * .1); x.arc(w * (.02 + (i + .5) * .1067), h * .1, w * .0533, 0, Math.PI); x.fill(); } at(x, w / 2, h * .385, 0, 1, () => { shadow(x, w * .78, h * .46, .3); x.save(); x.beginPath(); x.rect(-w * .39, -h * .23, w * .78, h * .46); x.clip(); paper(x, w * .78, h * .46, u * .78); x.restore(); }); signed(x, w, h, links, { hot: INK, ink: INK, soft: MID, boxHot: BLUE, ...head0, size: .108, top: .28, room: .315, max: .7, box: [.09, .7, .82], q: .235, head: .054, paint: (l, t, a, b) => slab(x, l, t, a, b, 6 * u, NEWS) }); slab(x, w * .05, h * .635, w * .9, h * .03, 0, '#16394B'); },
  four(x, w, h, url, head, hint) { const u = w / 1080; desk(x, w, h); slab(x, w * .08, h * .06, w * .84, h * .88, 0, NEWS); rule(x, w * .12, h * .085, w * .76, 7 * u); rule(x, w * .12, h * .1, w * .76, 3 * u); words(x, 'Latest news', { cx: w / 2, y: h * .15, size: w * .05, family: P.body, weight: 700, colour: MID, max: w * .6 }); rule(x, w * .12, h * .91, w * .76, 7 * u); tablecard(x, w, h, url, head, hint, { hot: INK, ink: INK, ...head0, top: .235, code: .3, q: .48, foot: .775, max: .7 }); }
};

// ---------- seat finder: the crossword ----------
const cross = () => { const d = box('pic cross'); d.setAttribute('aria-hidden', 'true'); let k = 0; d.innerHTML = ['F##P###', 'RSVP#C#', 'I##R#A#', 'EDITION', 'N##Y#D#', 'DATE#S#'].join('').split('').map(c => c === '#' ? '<b></b>' : `<i style="--i:${k++}"><u>${c}</u></i>`).join(''); return d; };
export const seat = finder(cross, found('solved', n => `Solved it, ${n}`, (table, rest, d) => { const num = /^\d+$/.test(d.table), row = num ? 'TABLE' : ''; const cells = [...row].map((c, i) => { const e = document.createElement('i'); e.textContent = c; e.style.setProperty('--i', i); return e; }); return [box('clue9', num && box('across9', ...cells), num ? line(d.table, 'table') : line(d.table, 'table long'), ...rest)]; }, 'In the same column as'));

// ---------- photo wall: cut from the paper ----------
export const wall = hung('cutout', i => `<i class="hl9">${['Extra!', 'Seen here', 'Exclusive', 'Front page'][i % 4]}</i><i class="cl9"></i>`, .8);

// ---------- gift registry: press pass, pen and coffee ----------
export const gifts = tabbed('newsroom', i => ['<path class="ln9" d="M40 4L56 30M80 4L64 30"/><path class="bp9" d="M50 26H70V36H50Z"/><path class="nw9" d="M20 34H100V104H20Z"/><path class="bp9" d="M20 34H100V54H20Z"/><circle class="gy9" cx="42" cy="74" r="11"/><path class="gy9" d="M28 98Q28 86 42 86T56 98Z"/><path class="ln8a" d="M66 68H90M66 80H90M66 92H82"/>', '<g transform="rotate(45 60 56)"><path class="ik9" d="M50-6H70V48H50Z"/><path class="bp9" d="M50 48H70V60H50Z"/><path class="nw9" d="M50 60H70L62 100H58Z"/><path class="ln8a" d="M60 74V98"/><path class="gy9" d="M70-2H75V30H70Z"/></g>', '<path class="nw9" d="M34 30H86L79 104H41Z"/><path class="bp9" d="M36 50H84L81 82H39Z"/><path class="ik9" d="M30 20H90V31H30ZM36 12H84V21H36Z"/>'][i % 3]);
