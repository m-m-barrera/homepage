// The Typewriter collection. Your date typed letter by letter, a telegram, the machine itself, a typed letter with a clip,
// a key with your table on it, photos clipped to pages, a ribbon tin and pages pulled out one after another.
import { words, dot, ring, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, sheet, shape, smooth, shadow } from './thanks.js';
import { code } from './print.js';
import { C, wash, slab, path, line, svg, pane, story, tablecard, finder, tabbed, dated, invite, signed, begging, oneByOne, hung, found, box } from './set.js';

const RED = P.me, INK = P.ink, PAPER = '#FFFDF6', BODY = '#33403E', DARKER = '#232D2B', BRASS = '#B99655', type = { family: P.display, weight: 700 };

// ---------- drawings ----------
const desk = (x, w, h) => { wash(x, w, h, '#EFE9DD', P.bg, '#D9CDB8'); x.strokeStyle = 'rgba(98,90,80,.09)'; x.lineWidth = w * .002; for (let i = 0; i < 26; i++) { x.beginPath(); x.moveTo(0, h * i / 26); x.bezierCurveTo(w * .3, h * (i / 26 + .01), w * .7, h * (i / 26 - .01), w, h * i / 26); x.stroke(); } };
const page = (x, w, h, u = 1) => { shadow(x, w, h, .16); slab(x, -w / 2, -h / 2, w, h, 4 * u, PAPER); };
const clip = (x, s, c = '#8C9296') => { x.strokeStyle = c; x.lineWidth = s * .07; x.lineCap = 'round'; x.beginPath(); x.moveTo(s * .16, s * .1); x.lineTo(s * .16, s * .72); x.arc(0, s * .72, s * .16, 0, Math.PI); x.lineTo(-s * .16, -s * .06); x.arc(-s * .02, -s * .06, s * .14, Math.PI, 0); x.lineTo(s * .12, s * .56); x.arc(s * .03, s * .56, s * .09, 0, Math.PI); x.lineTo(-s * .06, s * .06); x.stroke(); };
const key = (x, r, s, down = 0) => { at(x, 0, r * .16, 0, 1, () => dot(x, r, 'rgba(0,0,0,.35)')); at(x, 0, down * r * .16, 0, 1, () => { dot(x, r, BRASS); dot(x, r * .84, PAPER); if (s) words(x, s, { cx: 0, y: r * .34, size: r * 1.05, ...type, colour: INK, max: r * 1.4 }); }); };
// the machine, 1000 wide, with the roller at 0,0 and the keys below it. hit is the letter going down, slide moves the carriage
function machine(x, hit = -1, slide = 0) { at(x, slide, 0, 0, 1, () => { slab(x, -470, -46, 940, 92, 46, DARKER); slab(x, -420, -46, 840, 26, 13, '#4A5654'); for (const k of [-1, 1]) slab(x, k * 500 - 34, -36, 68, 72, 14, BRASS); x.strokeStyle = '#A8ADAE'; x.lineWidth = 16; x.lineCap = 'round'; x.beginPath(); x.moveTo(-500, -30); x.lineTo(-545, -130); x.stroke(); }); path(x, [[-400, 30], [400, 30], [470, 180], [500, 590], [-500, 590], [-470, 180]], BODY); slab(x, -230, 66, 460, 66, 33, DARKER); for (const k of [-1, 1]) at(x, k * 330, 96, 0, 1, () => { dot(x, 52, DARKER); dot(x, 36, RED); dot(x, 12, BRASS); }); ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].forEach((row, j) => [...row].forEach((c, i) => at(x, (i - (row.length - 1) / 2) * 86, 230 + j * 98, 0, 1, () => key(x, 37, c, (j * 10 + i) === hit ? 1 : 0)))); slab(x, -240, 512, 480, 50, 25, PAPER, BRASS, 6); }

// ---------- save the date: typed out ----------
export const save = photo => {
  const back0 = sheet(W, H, x => desk(x, W, H)), rows = dated({ hot: RED, ink: INK, ...type, name: 112, date: 88 }).map((r, i) => ({ ...r, size: [58, 112, 48, 88, 48, 48, 40][i] || 44, s: String(r.text) })), total = rows.reduce((n, r) => n + r.s.length, 0); let y = 0; for (const r of rows) { y += r.size * 1.5 + (r.name ? 20 : 0); r.y = y; } let n = 0; for (const r of rows) { r.from = n; n += r.s.length; }
  return { seconds: 15, music: 15, poster: 11, still: 11, draw(x, t) { x.drawImage(back0, 0, 0); const k = clamp((t - .9) / 6.2) * total, done = k >= total, now = rows.findLastIndex(r => k >= r.from), r = rows[Math.max(0, now)], before = rows[now - 1]?.y || 0, line = before + (r.y - before) * clamp((k - r.from) / 2.5), roller = 1360, up = done ? smooth((t - 7.1) / .8) * 50 : 0, top = roller - 60 - line - up, tall = photo ? 540 : 150; at(x, C, 0, 0, 1, () => { x.save(); x.beginPath(); x.rect(-W, -200, W * 2, roller + 200); x.clip(); x.fillStyle = 'rgba(43,38,34,.1)'; x.fillRect(-392, top - tall + 14, 800, 3000); x.fillStyle = PAPER; x.fillRect(-400, top - tall, 800, 3000); if (photo) { const [a, b] = shape(photo, 620, 430); at(x, 0, top - tall + 275, -.015, 1, () => { slab(x, -a / 2 - 14, -b / 2 - 14, a + 28, b + 28, 2, '#FFFFFF', '#D2C7B3', 3); pane(x, a, b, 0, photo); at(x, -a * .3, -b / 2 - 10, 0, 1, () => clip(x, 110)); }); } for (const q of rows) { const m = Math.floor(Math.max(0, Math.min(k - q.from, q.s.length))); if (k < q.from) break; words(x, q.s.slice(0, m) + '\u00a0'.repeat(q.s.length - m), { cx: 0, y: top + q.y - 20, size: q.size, ...type, colour: q.colour, max: 720 }); } x.restore(); at(x, 0, roller + 10, 0, 1, () => machine(x, k > 0 && !done && (k % 1) < .6 ? Math.floor(k * 7) % 26 : -1, done ? 0 : 34 - ((k - r.from) / r.s.length) * 68)); }); } };
};

// ---------- ninong and ninang: a typed letter ----------
export const ask = begging({
  behind: desk, hot: RED, ...type, size: 150, pad: 24, panel(x, w, h) { page(x, w, h); x.fillStyle = RED; x.fillRect(-w / 2 + 60, -h / 2 + 46, w - 120, 6); x.fillRect(-w / 2 + 60, h / 2 - 52, w - 120, 6); at(x, -w * .32, -h / 2 - 26, 0, 1, () => clip(x, 170)); },
  frame(x, w, h) { slab(x, -w / 2, -h / 2, w, h, 2, PAPER); at(x, -w * .3, -h / 2 - 4, 0, 1, () => clip(x, 140)); }, prop(x, t) { at(x, 0, -160, 0, .9, () => { x.fillStyle = PAPER; x.fillRect(-330, -330, 660, 300); machine(x, Math.floor(t * 6) * 7 % 26, Math.sin(t * 2) * 24); }); }
});

// ---------- thank-you: page after page ----------
export const thanks = story('pages', 'Page after page', 'Every photo comes out of the typewriter on a page of its own. Made for Love Letter.', {
  look: { weight: 700, w: 720, name: 92, wide: 760 }, words: { colour: RED, ...type, size: 104, y: 860 }, last: { y: 930, hot: RED, soft: P.mute }, hello(x) { at(x, C, 890, -.02, 1, () => page(x, 900, 460)); }, close(x, s) { at(x, C, 960, 0, s, () => { page(x, 900, 1080); at(x, -290, -566, 0, 1, () => clip(x, 170)); }); },
  scene: oneByOne({ behind: desk, y: 740, box: [700, 860], pad: 44, foot: 50, come: 1, go: .55, shade: .16, frame: (x, w, h, i) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); words(x, `${i + 1}`, { cx: w / 2, y: h - 34, size: 44, ...type, colour: RED, max: 200 }); }, move: (p, q, i) => [0, (1 - Math.min(1, Math.ceil(p * 9) / 9 - (1 - smooth(p * 9 % 1)) / 9 * (p < 1))) * 1250 - q * q * 1500, q * (i % 2 ? .3 : -.3), 1], around: { over(x, t) { at(x, C, 1420, 0, 1, () => { machine(x, Math.floor(t * 7) * 11 % 26, Math.sin(t * 3) * 20); }); } } })
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) {   // a telegram
    const u = w / 1080; x.fillStyle = '#F6E7B8'; x.fillRect(0, 0, w, h); x.strokeStyle = INK; x.lineWidth = 5 * u; x.strokeRect(w * .05, w * .05, w * .9, h - w * .1); x.fillStyle = RED; x.fillRect(w * .05, w * .05, w * .9, h * .085); words(x, 'Telegram', { cx: w / 2, y: h * .104, size: w * .1, ...type, colour: '#FFFDF6', max: w * .7 }); x.fillStyle = INK; for (const y of [.155, .69]) x.fillRect(w * .05, h * y, w * .9, 4 * u); invite(x, w, h, links, { hot: RED, ...type, size: .105, top: .17, room: .5, max: .78, y: .712, q: .245 }); for (const k of [-1, 1]) at(x, w / 2 + k * w * .3, h * .79, k * .2, u, () => { ring(x, 82, 'rgba(156,47,47,.55)', 6); ring(x, 60, 'rgba(156,47,47,.55)', 4); words(x, k < 0 ? 'Urgent' : 'Happy', { cx: 0, y: 10, size: 32, ...type, colour: RED, max: 104 }); }); },
  sign(x, w, h, links) { const u = w / 1080; desk(x, w, h); slab(x, w * .12, h * .04, w * .76, h * .6, 4 * u, PAPER); signed(x, w, h, links, { hot: RED, ...type, size: .115, top: .09, room: .37, max: .64, box: [.17, .735, .66], q: .235, head: .046, paint: (l, t, a, b) => { at(x, w / 2, h * .53, 0, u, () => { slab(x, -470, -46, 940, 92, 46, DARKER); slab(x, -420, -46, 840, 26, 13, '#4A5654'); for (const k of [-1, 1]) slab(x, k * 500 - 34, -36, 68, 72, 14, BRASS); path(x, [[-420, 30], [420, 30], [490, 180], [540, 900], [-540, 900], [-490, 180]], BODY); [...'WELCOME'].forEach((c, i) => at(x, (i - 3) * 104, 152, 0, 1, () => key(x, 44, c))); }); slab(x, l, t, a, b, 10 * u, PAPER, BRASS, 6 * u); } }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; x.fillStyle = BODY; x.fillRect(0, 0, w, h); slab(x, w * .06, h * .045, w * .88, h * .91, 200 * u, BRASS); slab(x, w * .085, h * .062, w * .83, h * .876, 180 * u, PAPER); tablecard(x, w, h, url, head, hint, { hot: RED, ...type, size: undefined, top: .19, code: .29, q: .46, foot: .78, max: .66 }); }
};

// ---------- seat finder: your key ----------
const KEYS = [...'FINDSEAT'].map((c, i) => `<g class="ky" style="--i:${i}"><circle class="ko" cx="${50 + (i % 4) * 80}" cy="${54 + (i >> 2) * 84}" r="34"/><circle class="ki" cx="${50 + (i % 4) * 80}" cy="${54 + (i >> 2) * 84}" r="28"/><text x="${50 + (i % 4) * 80}" y="${65 + (i >> 2) * 84}">${c}</text></g>`).join('');
const keys = () => svg('pic keys', `<svg viewBox="0 0 340 190">${KEYS}</svg>`);
export const seat = finder(keys, found('pressed', n => `Dear ${n},`, (table, rest) => [box('sheet1', ...['your seat is right here.'].map(s => line(s, 'typedline')), box('cap', box('capin', ...table)), ...rest)], 'Yours truly, with'));

// ---------- photo wall: clipped to a page ----------
export const wall = hung('clipped', () => '<svg class="pclip" viewBox="0 0 24 60" aria-hidden="true"><path d="M20 14V44a8 8 0 0 1-16 0V10a6 6 0 0 1 12 0V40a4 4 0 0 1-8 0V16"/></svg>', .7);

// ---------- gift registry: from the desk drawer ----------
export const gifts = tabbed('drawer', i => ['<ellipse class="tn2" cx="60" cy="82" rx="46" ry="16"/><path class="tn2" d="M14 60h92v22H14Z"/><ellipse class="tn" cx="60" cy="60" rx="46" ry="18"/><ellipse class="tn3" cx="60" cy="60" rx="30" ry="11"/>', '<path class="en" d="M14 34h92v60H14Z"/><path class="ef" d="M14 34l46 36 46-36"/><circle class="tn" cx="60" cy="70" r="11"/>', '<path class="tn3" d="M46 38h28v10H46Z"/><path class="ik" d="M34 52q0-6 6-6h40q6 0 6 6v42q0 6-6 6H40q-6 0-6-6Z"/><path class="lb" d="M42 64h36v22H42Z"/><path class="tn" d="M44 26h32v14H44Z"/>'][i % 3]);
