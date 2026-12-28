// The Departures Board collection. A split-flap board that clacks to the date, boarding passes, a gate screen,
// a first class ticket, plane windows, airport signs, and photos that arrive one flap at a time.
import { K } from './lib.js';
import { mix, words, dot, ease, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, sheet, shape } from './thanks.js';
import { code } from './print.js';
import { wrap } from './ninong.js';
import { C, spot, wash, slab, path, stack, reply, line, turn, svg, pane, story, tablecard, finder, tabbed, invite, signed, begging, hung, found, box } from './set.js';

const DARK = P.bg, YEL = P.me, TILE = '#24242C', PAPER = '#FBF8F0', INK = '#17171D', FADE = '#6A6A76', RED = '#D8452E', flap = { family: P.display, weight: 700 }, ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&';

// ---------- drawings ----------
function tile(x, w, h, ch, turnBy = 1, colour = '#F2F2F2') { x.save(); x.scale(1, Math.max(.06, Math.abs(Math.cos((1 - turnBy) * Math.PI)))); slab(x, -w / 2, -h / 2, w, h, w * .1, TILE); if (ch !== ' ') words(x, ch, { cx: 0, y: h * .22, size: h * .66, ...flap, colour, max: w * .9 }); x.fillStyle = DARK; x.fillRect(-w / 2, -h * .012, w, h * .024); x.restore(); }
// rows of letters in the middle of cx; every letter spins until its own moment
function board(x, rows, { cx = C, top, wide, t = 99, gap = .28, least = 13 }) {
  const cols = Math.max(least, ...rows.map(r => r[0].length)), w = wide / cols, h = w * 1.36;
  rows.forEach(([text, colour, from = 0], j) => { const s = text.toUpperCase(), off = Math.floor((cols - s.length) / 2); for (let i = 0; i < cols; i++) { const stop = from + i * .06, left = stop - t, ch = left > 0 && t > from - .9 ? ABC[Math.floor(spot(i + j * 17 + Math.floor(t * 14), 3.7) * 37)] : left > 0 ? ' ' : s[i - off] || ' '; at(x, cx - wide / 2 + (i + .5) * w, top + (j + .5) * h * (1 + gap), 0, 1, () => tile(x, w * .9, h, ch, left > 0 && t > from - .9 ? (t * 14) % 1 : 1, colour)); } });
  return top + rows.length * h * (1 + gap);
}
const jet = (x, s, c) => { path(x, [[0, -s], [s * .13, -s * .7], [s * .15, -s * .2], [s, s * .32], [s, s * .48], [s * .15, s * .2], [s * .1, s * .68], [s * .36, s * .88], [s * .36, s], [0, s * .9], [-s * .36, s], [-s * .36, s * .88], [-s * .1, s * .68], [-s * .15, s * .2], [-s, s * .48], [-s, s * .32], [-s * .15, -s * .2], [-s * .13, -s * .7]], c); };
const bars = (x, l, t, w, h, c = INK) => { x.fillStyle = c; for (let i = 0, a = 0; a < w; i++) { const b = 3 + spot(i, 5.1) * w * .03; if (i % 2 === 0) x.fillRect(l + a, t, Math.min(b, w - a), h); a += b; } };
// a boarding pass w by h around its middle; the tear line sits at cutAt from the top
function ticket(x, w, h, cutAt, strip = YEL) { x.save(); x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, w * .04); x.clip(); x.fillStyle = PAPER; x.fillRect(-w / 2, -h / 2, w, h); x.fillStyle = strip; x.fillRect(-w / 2, -h / 2, w, w * .15); at(x, w * .39, -h / 2 + w * .075, Math.PI / 4, 1, () => jet(x, w * .045, INK)); x.restore(); const y = -h / 2 + h * cutAt; x.save(); x.strokeStyle = '#B9B5A8'; x.lineWidth = w * .006; x.setLineDash([w * .016, w * .016]); x.beginPath(); x.moveTo(-w * .45, y); x.lineTo(w * .45, y); x.stroke(); x.restore(); for (const k of [-1, 1]) at(x, k * w / 2, y, 0, 1, () => dot(x, w * .03, DARK)); }
const hall = (x, w, h) => { wash(x, w, h, mix(DARK, '#3A4468', .5), DARK, DARK); x.fillStyle = 'rgba(255,255,255,.035)'; for (let i = 0; i < 5; i++) x.fillRect(w * (.04 + i * .2), h * .72, w * .12, h * .28); };

// ---------- save the date: the board clacks into place ----------
export function save(photo) {
  const sky = sheet(W, H, x => hall(x, W, H)), rows = [['Save the date', YEL, 1.2], ...(K.second ? [[K.first, '#F2F2F2', 2.4], ['& ' + K.second, '#F2F2F2', 3.1]] : K.couple.split(' ').slice(0, 3).map((s, i) => [s, '#F2F2F2', 2.4 + i * .5])), [K.dateLong, YEL, 4.2], [K.day, '#F2F2F2', 5.2], ['On time', '#7CE0A0', 6]];
  return { seconds: 15, music: 15, poster: 11, still: 11, draw(x, t) {
    x.drawImage(sky, 0, 0); const top = photo ? 830 : 420, a = d => ease((t - d) / .7); if (photo) { x.save(); x.globalAlpha = a(.3); at(x, C, 440, 0, 1, () => { slab(x, -330, -350, 660, 700, 26, '#000000', '#3A3A44', 10); pane(x, 620, 660, 14, photo); }); x.restore(); }
    slab(x, 30, top - 130, 1020, rows.length * 136 + 190, 30, '#0A0A0E', '#3A3A44', 6); words(x, 'Departures', { cx: 300, y: top - 52, size: 58, ...flap, colour: YEL, max: 460 }); at(x, 940, top - 72, Math.PI / 4, 1, () => jet(x, 40, YEL)); const end = board(x, rows, { top, wide: 960, t }) + 70;
    stack(x, [{ text: K.words.video, size: 52, colour: P.mute }, { text: K.place || 'Venue to follow', size: 62, weight: 700, wrap: 1 }, { text: 'Formal invitation to follow', size: 42, colour: P.mute }], { top: end, room: Math.min(330, 1850 - end), alpha: i => a(6.4 + i * .35) }); const f = (t - 7) / 4; if (f > 0 && f < 1 && !photo) at(x, -100 + f * 1300, 230 - f * 130, 1.35, 1, () => jet(x, 70, 'rgba(255,255,255,.5)'));
  } };
}

// ---------- ninong and ninang: a first class ticket ----------
export const ask = begging({
  behind: hall, hello: 'First class passenger', hot: RED, ink: INK, soft: FADE, colour: P.ink, wide: 920, size: 150, weight: 700, tall: [640, 1000], say: { weight: 700 },
  panel(x, w, h, last) { ticket(x, w, h, last ? .84 : .8); words(x, 'Boarding pass', { cx: -w * .2, y: -h / 2 + w * .1, size: 48, ...flap, colour: INK, max: w * .5 }); bars(x, -w * .4, h / 2 - h * (last ? .12 : .16), w * .8, h * (last ? .08 : .11)); },
  frame(x, w, h) { slab(x, -w / 2, -h / 2, w, h, 110, '#D5D8DE', '#9BA0AB', 6); }, r: 90, pad: 40, prop(x, t) { at(x, 0, 0, 0, 1, () => board(x, [['Now', YEL], ['calling', '#F2F2F2'], ['you', YEL]], { cx: 0, top: -230, wide: 840, t: t - 3.6, least: 7 })); }
});

// ---------- thank-you: photos arrive flap by flap ----------
export const thanks = story('flaps', 'Arrivals', 'Every photo turns up on the board, one little flap at a time. Made for Departures Board.', {
  look: { weight: 700, w: 780, name: 88 }, words: { colour: YEL, ...flap, size: 92, y: 900 }, last: { y: 960, hot: YEL, ink: P.ink, soft: P.mute },
  hello(x) { slab(x, 70, 660, 940, 460, 26, '#0A0A0E', '#3A3A44', 6); }, close(x, s, t) { at(x, C, 360, Math.PI / 4, clamp(s), () => jet(x, 110, YEL)); },
  scene(photos, T) {
    const cw = 960, ch = 1280, N = 8, M = 10, a = cw / N, b = ch / M, sky = sheet(W, H, x => { hall(x, W, H); slab(x, 34, 290, 1012, 1332, 26, '#0A0A0E', '#3A3A44', 6); }), blank = sheet(cw, ch, x => { x.fillStyle = TILE; x.fillRect(0, 0, cw, ch); }), pics = [blank, ...photos.map(p => sheet(cw, ch, x => { x.drawImage(blank, 0, 0); const [q, r] = shape(p, cw, ch); at(x, cw / 2, ch / 2, 0, 1, () => pane(x, q, r, 0, p)); }))];
    return (x, t) => { x.drawImage(sky, 0, 0); const n = photos.length, i = Math.max(0, Math.min(n - 1, Math.floor((t - T.start) / T.each))), s = turn(t, T, i);
      words(x, 'Arrivals', { cx: 230, y: 230, size: 62, ...flap, colour: YEL, max: 400 }); words(x, `${String(t < T.start ? 0 : i + 1).padStart(2, '0')}/${n}`, { cx: 890, y: 230, size: 62, ...flap, colour: '#F2F2F2', max: 300 });
      for (let j = 0; j < M; j++) for (let k = 0; k < N; k++) { const v = t > T.last ? 1 - clamp((t - T.last - (j + k) * .02) / .3) : t < T.start ? 0 : clamp((s - (j * .045 + spot(j * 9 + k, 3.3) * .22)) / .28), img = t > T.last ? (v > .5 ? pics[n] : blank) : v > .5 ? pics[i + 1] : pics[i] || blank, f = v > 0 && v < 1 ? Math.abs(Math.cos(v * Math.PI)) : 1; x.drawImage(img, k * a, j * b, a, b, 60 + k * a + 1.5, 316 + j * b + b / 2 * (1 - f) + 1.5, a - 3, b * f - 3); }
    };
  }
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { x.fillStyle = DARK; x.fillRect(0, 0, w, h); at(x, w / 2, h / 2, 0, 1, () => ticket(x, w * .9, h * .93, .66)); words(x, 'Boarding pass', { cx: w * .31, y: h * .093, size: w * .046, ...flap, colour: INK, max: w * .5 }); invite(x, w, h, links, { hot: INK, ink: INK, soft: FADE, ...flap, size: .1, top: .15, room: .47, y: .69, q: .27, codeX: .27, says: false }); stack(x, [{ text: 'Gate', size: w * .034, colour: FADE }, { text: 'Forever', size: w * .064, ...flap, colour: RED }, { text: reply(), size: w * .034, weight: 700, colour: INK, wrap: 1 }], { cx: w * .67, top: h * .69, room: h * .13, max: w * .4 }); bars(x, w * .46, h * .845, w * .42, h * .055); },
  sign(x, w, h, links) { hall(x, w, h); slab(x, w * .05, h * .04, w * .9, h * .57, w * .02, '#0A0A0E', '#3A3A44', w * .008); at(x, w * .84, h * .085, Math.PI / 4, 1, () => jet(x, w * .035, YEL)); words(x, 'Now boarding', { cx: w * .3, y: h * .095, size: w * .052, ...flap, colour: YEL, max: w * .44 }); signed(x, w, h, links, { top: .12, room: .29, max: .8, size: .105, hot: YEL, soft: P.mute, ...flap, box: [.08, .67, .84], q: .27, boxHot: INK, boxInk: INK, paint: (l, t, a, b) => { slab(x, l, t, a, b, w * .02, YEL); } }); at(x, w / 2, 0, 0, 1, () => board(x, [['Gate open', '#F2F2F2'], ['On time', '#7CE0A0']], { cx: 0, top: h * .44, wide: w * .8, least: 11 })); },
  four(x, w, h, url, head, hint) { x.fillStyle = DARK; x.fillRect(0, 0, w, h); slab(x, w * .07, h * .05, w * .86, h * .9, w * .03, YEL); at(x, w / 2, h * .13, Math.PI / 4, 1, () => jet(x, w * .06, INK)); tablecard(x, w, h, url, head, hint, { hot: INK, ink: INK, ...flap, top: .235, code: .33, q: .46, max: .72 }); }
};

// ---------- seat finder: your boarding pass prints ----------
const gate = () => svg('pic gate', '<svg viewBox="0 0 340 200"><rect class="screen" x="20" y="6" width="300" height="118" rx="10"/><g class="rows"><rect x="38" y="24" width="120" height="16"/><rect x="38" y="52" width="180" height="16"/><rect x="38" y="80" width="150" height="16"/><rect class="on" x="242" y="24" width="56" height="16"/><rect class="on" x="242" y="52" width="56" height="16"/><rect class="on" x="242" y="80" width="56" height="16"/></g><path class="belt" d="M60 124h220l24 66H36Z"/><rect class="slot" x="80" y="150" width="180" height="9" rx="4"/></svg>');
export const seat = finder(gate, found('pass', n => `Now boarding, ${n}`, (table, rest) => [box('slot'), box('feed', box('stub', box('top', line('Boarding pass')), box('mid', ...table), box('cut'), ...rest, box('bars')))], 'Flying with'));

// ---------- photo wall: plane windows ----------
export const wall = hung('window', () => '<i class="blind"></i>', .55);

// ---------- gift registry: airport signs ----------
export const gifts = tabbed('wayfind', i => `<rect class="plate" x="10" y="8" width="100" height="92" rx="12"/>${['<path class="ic" d="M60 22l6 12 1 14 25 14v7l-25-6-2 14 9 6v6l-14-4-14 4v-6l9-6-2-14-25 6v-7l25-14 1-14Z"/>', '<path class="ic" d="M34 42h52v40H34ZM48 42v-9h24v9h-6v-4H54v4Z"/><path class="gap" d="M34 58h52"/>', '<path class="ic" d="M36 34h42v28a14 14 0 0 1-14 14H50A14 14 0 0 1 36 62ZM78 40h6a9 9 0 0 1 0 18h-6v-6h5a3 3 0 0 0 0-6h-5ZM34 81h46v5H34Z"/>'][i % 3]}`);
