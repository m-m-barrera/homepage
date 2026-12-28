// The debut issue collection. A cover shoot, a page of contents, a front row seat, photos cut out of the magazine,
// shopping bags and pages that turn from photo to photo.
import { K } from './lib.js';
import { words, dot, leaf, ease } from './art.js';
import { W, H, P, cover } from './video.js';
import { at, sheet, middle, shape, smooth, shadow } from './thanks.js';
import { code } from './print.js';
import { wrap } from './ninong.js';
import { C, TAU, spot, put, wash, path, stack, reply, line, svg, pane, story, tablecard, finder, tabbed, dated, invite, signed, hung, found, box } from './set.js';

const PAPER = '#FFFFFF', INK = P.ink, WINE = P.me, BLUSH = '#F1DDD6', SOFT = P.mute, vogue = { family: P.display, weight: 700 }, issue = () => /\d+/.exec(K.words.video)?.[0] || '18', TITLE = () => K.words.type === 'debut' ? 'DEBUT' : 'ISSUE';

// ---------- drawings ----------
const studio = (x, w, h) => { wash(x, w, h, '#F7ECE6', P.bg, '#E9D6CD'); x.fillStyle = 'rgba(122,46,58,.05)'; x.beginPath(); x.ellipse(w / 2, h * .98, w * .8, h * .16, 0, 0, TAU); x.fill(); };
const bars = (x, l, t, w, h) => { x.fillStyle = PAPER; x.fillRect(l, t, w, h); x.fillStyle = INK; for (let a = w * .08, i = 0; a < w * .9; i++) { const b = w * (.012 + spot(i, 5.3) * .03); x.fillRect(l + a, t + h * .1, b, h * .8); a += b + w * (.012 + spot(i, 8.3) * .022); } };
// somebody posing, drawn in one colour, s tall
function model(x, s, c = WINE) { x.fillStyle = c; x.beginPath(); x.ellipse(0, -s * .43, s * .055, s * .07, 0, 0, TAU); x.fill(); x.beginPath(); x.ellipse(s * .02, -s * .49, s * .045, s * .04, 0, 0, TAU); x.fill(); x.beginPath(); x.moveTo(-s * .02, -s * .38); x.lineTo(s * .02, -s * .38); x.quadraticCurveTo(s * .03, -s * .33, s * .1, -s * .31); x.quadraticCurveTo(s * .06, -s * .2, s * .05, -s * .13); x.bezierCurveTo(s * .14, s * .1, s * .26, s * .36, s * .34, s * .5); x.quadraticCurveTo(0, s * .56, -s * .3, s * .5); x.bezierCurveTo(-s * .2, s * .3, -s * .1, s * .08, -s * .05, -s * .13); x.quadraticCurveTo(-s * .06, -s * .2, -s * .1, -s * .31); x.quadraticCurveTo(-s * .03, -s * .33, -s * .02, -s * .38); x.fill(); x.strokeStyle = c; x.lineWidth = s * .026; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(s * .09, -s * .3); x.lineTo(s * .17, -s * .2); x.lineTo(s * .06, -s * .13); x.moveTo(-s * .09, -s * .3); x.lineTo(-s * .16, -s * .42); x.lineTo(-s * .06, -s * .5); x.stroke(); }
// the front cover, w by h from its corner. body: 1 adds the words on it
function front(x, w, h, photo, body = 1) {
  x.fillStyle = BLUSH; x.fillRect(0, 0, w, h); if (photo) { cover(x, photo, 1, 1, [0, 0, w, h]); const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(42,27,30,.42)'); g.addColorStop(.28, 'rgba(42,27,30,0)'); g.addColorStop(.42, 'rgba(42,27,30,0)'); g.addColorStop(.62, 'rgba(42,27,30,.72)'); g.addColorStop(1, 'rgba(42,27,30,.9)'); x.fillStyle = g; x.fillRect(0, 0, w, h); } else { at(x, w * .5, h * .56, 0, 1, () => { dot(x, w * .4, '#E6C6BD'); model(x, h * .72, WINE); }); const g = x.createLinearGradient(0, h * .42, 0, h); g.addColorStop(0, 'rgba(94,30,42,0)'); g.addColorStop(.32, 'rgba(94,30,42,.82)'); g.addColorStop(1, 'rgba(94,30,42,.97)'); x.fillStyle = g; x.fillRect(0, h * .42, w, h * .58); }
  words(x, TITLE(), { cx: w / 2, y: h * .165, size: w * .3, ...vogue, colour: photo ? PAPER : WINE, max: w * .9 }); words(x, `The ${K.dateLong.split(' ')[0]} issue`, { cx: w * .24, y: h * .2, size: w * .036, family: P.body, weight: 700, colour: photo ? PAPER : INK, max: w * .4 }); words(x, `No. ${issue()}`, { cx: w * .85, y: h * .2, size: w * .036, family: P.body, weight: 700, colour: photo ? PAPER : INK, max: w * .2 });
  if (body) { words(x, 'Exclusive', { cx: w * .16, y: h * .3, size: w * .042, ...vogue, italic: true, colour: photo ? PAPER : WINE, max: w * .24 }); words(x, issue(), { cx: w * .15, y: h * .39, size: w * .15, ...vogue, colour: photo ? PAPER : WINE, max: w * .24 }); }
}
const page = (x, w, h) => { x.fillStyle = PAPER; x.fillRect(-w / 2, -h / 2, w, h); };

// ---------- save the date: the cover shoot ----------
export function save(photo) {
  const set = sheet(W, H, x => { studio(x, W, H); for (const k of [-1, 1]) at(x, C + k * 470, 1500, 0, 1, () => { x.strokeStyle = INK; x.lineWidth = 12; x.beginPath(); x.moveTo(0, 330); x.lineTo(0, -900); x.moveTo(-90, 340); x.lineTo(0, 180); x.lineTo(90, 340); x.stroke(); path(x, [[-90 * k, -1030], [110 * k, -970], [110 * k, -800], [-90 * k, -860]], INK); }); }), cw = 860, ch = 1250, plain = sheet(cw, ch, (x, w, h) => { x.fillStyle = BLUSH; x.fillRect(0, 0, w, h); if (photo) cover(x, photo, 1, 1, [0, 0, w, h]); else at(x, w / 2, h * .56, 0, 1, () => { dot(x, w * .4, '#E6C6BD'); model(x, h * .72); }); }), done = sheet(cw, ch, (x, w, h) => front(x, w, h, photo)), snaps = [1, 1.9, 2.6, 3.4];
  return { seconds: 15, music: 15, poster: 11, still: 11, draw(x, t) {
    const a = d => ease((t - d) / .7), n = snaps.filter(s => t > s).length, flash = Math.max(0, ...snaps.map(s => t > s ? 1 - (t - s) / .35 : 0)), print = t > 3.4, lift = smooth((t - 3.6) / .8); x.drawImage(set, 0, 0);
    at(x, C, 900 - lift * 140, print ? 0 : [-.03, .025, -.02, 0][n] || 0, print ? .92 + lift * .08 : 1 + n * .05, () => { if (print) { shadow(x, cw, ch, .3); middle(x, done); stack(x, dated({ hot: '#FFE3DA', ink: PAPER, soft: '#F6DDD4', ...vogue, first: '#FFE3DA', name: 128, date: 78 }).slice(0, 5), { cx: 0, top: 150, room: 440, max: 780, centre: 1, alpha: i => a(4.2 + i * .35) }); } else { x.fillStyle = PAPER; x.fillRect(-cw / 2 - 24, -ch / 2 - 24, cw + 48, ch + 48); middle(x, plain); x.strokeStyle = PAPER; x.lineWidth = 7; for (const [p, q] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { x.beginPath(); x.moveTo(p * 340, q * 440); x.lineTo(p * 340, q * 520); x.lineTo(p * 260, q * 520); x.stroke(); } } });
    if (!print) put(x, 'And… hold that pose', 1700, 74, { ...vogue, italic: true, colour: WINE, alpha: a(.2) }); stack(x, dated({}).slice(5), { top: 1440, room: 260, centre: 1, alpha: i => a(6 + i * .35) }); if (flash > 0) { x.fillStyle = `rgba(255,255,255,${flash})`; x.fillRect(0, 0, W, H); }
  } };
}

// ---------- thank-you: turn the pages ----------
export const thanks = story('issue', 'The spread', 'Your photos fill a magazine, and every page turns to the next. Made for The debut issue.', {
  look: { weight: 700, w: 720, name: 104 }, words: { colour: WINE, ...vogue, size: 116, y: 960 }, last: { y: 1000, hot: WINE, soft: SOFT },
  scene(photos, T) {
    const set = sheet(W, H, x => studio(x, W, H)), pw = 900, ph = 1420, leaf = photos.map((p, i) => sheet(pw, ph, (x, w, h) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); const full = p.height > p.width * 1.15, [a, b] = full ? [w, h * .84] : shape(p, w - 120, 1000); if (full) cover(x, p, 1, 1, [0, 0, a, b]); else at(x, w / 2, 160 + (h - 460) / 2, 0, 1, () => pane(x, a, b, 0, p)); const y = h * .925; words(x, ['The arrival', 'Best dressed', 'Caught laughing', 'On the floor', 'Behind the scenes', 'The after party'][i % 6], { cx: w * .42, y, size: 84, ...vogue, italic: i % 2, colour: WINE, max: w * .66 }); words(x, String(i * 2 + 4), { cx: w * .9, y, size: 46, family: P.body, weight: 700, colour: INK, max: 100 }); })), first = sheet(pw, ph, (x, w, h) => front(x, w, h, null, 0)), last = sheet(pw, ph, x => { x.fillStyle = PAPER; x.fillRect(0, 0, pw, ph); x.strokeStyle = BLUSH; x.lineWidth = 10; x.strokeRect(40, 40, pw - 80, ph - 80); }), all = [first, ...leaf, last], L = 90, top = 230;
    return (x, t) => { x.drawImage(set, 0, 0); let i = -1; while (i < photos.length && t > T.start + (i + 1) * T.each - .3) i++; const s = t - (T.start + i * T.each - .3), p = i < 0 ? 0 : smooth(s / .75); at(x, C, top + ph / 2, 0, 1, () => shadow(x, pw, ph, .3)); x.drawImage(all[i + 1], L, top); if (i >= 0 && p < 1) { x.fillStyle = `rgba(42,27,30,${.35 * (1 - p)})`; x.fillRect(L, top, pw, ph); const k = Math.cos(p * Math.PI / 2 * 1.9); if (k > 0) x.drawImage(all[i], L, top, pw * k, ph); else { x.fillStyle = '#EFE6E1'; x.fillRect(L + pw * k, top, -pw * k, ph); } x.fillStyle = `rgba(42,27,30,${.18 * p})`; x.fillRect(L + Math.min(0, pw * k), top, Math.abs(pw * k), ph); } const g = x.createLinearGradient(L, 0, L + 70, 0); g.addColorStop(0, 'rgba(42,27,30,.28)'); g.addColorStop(1, 'rgba(42,27,30,0)'); x.fillStyle = g; x.fillRect(L, top, 70, ph); };
  }, hello(x) { x.fillStyle = 'rgba(255,255,255,.95)'; x.fillRect(150, 740, 780, 420); }
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.fillStyle = BLUSH; x.fillRect(0, 0, w * .13, h); at(x, w * .078, h * .5, -Math.PI / 2, 1, () => words(x, TITLE(), { cx: 0, y: w * .03, size: w * .14, ...vogue, colour: WINE, max: h * .8 })); words(x, 'Contents', { cx: w * .41, y: h * .11, size: w * .115, ...vogue, italic: true, colour: INK, max: w * .5 }); x.fillStyle = INK; x.fillRect(w * .2, h * .133, w * .73, w * .004); invite(x, w, h, links, { hot: WINE, ...vogue, size: .105, cx: .565, max: .7, top: .155, room: .46, y: .69, q: .25, codeX: .345, says: false }); x.fillRect(w * .2, h * .655, w * .73, w * .004); stack(x, [{ text: issue(), size: w * .17, ...vogue, colour: WINE, lead: 1, gap: .1 }, { text: reply(), size: w * .036, weight: 700, wrap: 1 }], { cx: w * .72, top: h * .685, room: h * .2, max: w * .36, centre: 1 }); },
  sign(x, w, h, links) { front(x, w, h, null, 0); signed(x, w, h, links, { hot: '#FFFFFF', ink: '#FFE3DA', soft: '#FFE3DA', ...vogue, size: .13, top: .5, room: .24, max: .84, box: [.08, .775, .84], q: .22, boxHot: WINE, boxInk: INK, paint: (l, t, a, b) => { x.fillStyle = PAPER; x.fillRect(l, t, a, b); } }); },
  four(x, w, h, url, head, hint) { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.fillStyle = BLUSH; x.fillRect(0, 0, w, h * .15); words(x, TITLE(), { cx: w / 2, y: h * .118, size: w * .17, ...vogue, colour: WINE, max: w * .8 }); tablecard(x, w, h, url, head, hint, { hot: INK, ...vogue, top: .235, code: .33, q: .46 }); bars(x, w * .72, h * .925, w * .2, h * .045); }
};

// ---------- seat finder: front row ----------
const runway = () => svg('pic runway', `<svg viewBox="0 0 340 200"><path class="walk" d="M140 20h60l60 176H80Z"/>${[0, 1, 2].map(i => [-1, 1].map(k => `<g class="chair" style="--i:${i}" transform="translate(${170 + k * (62 + i * 34)} ${44 + i * 48}) scale(${.7 + i * .25})"><rect x="-14" y="-22" width="28" height="30" rx="4"/><path d="M-14 8h28v8h-28ZM-12 16v16M12 16v16"/></g>`).join('')).join('')}</svg>`);
export const seat = finder(runway, found('front', n => `Front row for ${n}`, (table, rest) => [box('chair', box('card', line('Reserved', 'kept'), ...table, ...rest)), box('legs')], 'Seen with'));

// ---------- photo wall: cut out of the magazine ----------
export const wall = hung('cutout', i => `<i class="tape"></i><b class="folio">${i * 2 + 4}</b>`, .5);

// ---------- gift registry: shopping bags ----------
export const gifts = tabbed('bags', i => `<path class="cord" d="M44 36C44 8 76 8 76 36"/><path class="bag" d="M26 34h68l6 66H20Z"/><path class="side" d="M94 34l-10 66h16Z"/>${['<path class="pr" d="M57 52l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1Z"/>', '<path class="pr" d="M34 58h42v8H34ZM34 72h42v8H34Z"/>', '<circle class="pr" cx="42" cy="58" r="5"/><circle class="pr" cx="66" cy="58" r="5"/><circle class="pr" cx="54" cy="70" r="5"/><circle class="pr" cx="42" cy="82" r="5"/><circle class="pr" cx="66" cy="82" r="5"/>'][i % 3]}`);
