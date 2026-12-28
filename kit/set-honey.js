// The Baby bloom collection. A bee and a sunflower that opens with the date, a honeycomb card, a beehive, a note carried by a bee,
// your cell in the honeycomb, photos on beekeeper's frames, honey jars and a climb up a tall sunflower.
import { K, make } from './lib.js';
import { mix, words, dot, ring, leaf, ease, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, sheet, middle, shape, smooth, back, shadow } from './thanks.js';
import { code } from './print.js';
import { wrap } from './ninong.js';
import { C, TAU, whom, spot, wash, slab, path, stack, inviting, welcoming, reply, scan, POINT, line, seated, lines3, beside, columns, svg, round, pane, story, asking, plea, tablecard, finder, place, tabbed } from './set.js';

const HONEY = '#FFCF4D', AMBER = '#F0A81E', BROWN = '#5B3F12', LEAF = '#86A95A', DEEP = '#5F8142', CREAM = P.bg, WHITE = '#FFFFFF', INK = P.ink, HOT = P.me, soft = { family: P.display, weight: 700 };

// ---------- drawings ----------
const hex = (x, r) => { x.beginPath(); for (let i = 0; i < 6; i++) x.lineTo(Math.cos(i * TAU / 6 + Math.PI / 6) * r, Math.sin(i * TAU / 6 + Math.PI / 6) * r); x.closePath(); };
function comb(x, w, h, r, keep) { const dx = r * Math.sqrt(3), dy = r * 1.5; for (let j = -1; j * dy < h + r; j++) for (let i = -1; i * dx < w + dx; i++) { const a = i * dx + (j % 2 ? dx / 2 : 0), b = j * dy, k = keep(a, b); if (k <= 0) continue; at(x, a, b, 0, 1, () => { hex(x, r * .9); x.globalAlpha *= k; x.fillStyle = spot(i * 7 + j * 13 + 50, 3.3) > .35 ? HONEY : AMBER; x.fill(); x.globalAlpha *= .5; hex(x, r * .6); x.fillStyle = '#FFE59A'; x.fill(); }); } }
function bee(x, s, t = 0) { for (const k of [0, 1]) at(x, -s * .05 + k * s * .22, -s * .42, -.5 + k * .55 + Math.sin(t * 42) * .16, 1, () => { x.fillStyle = 'rgba(214,236,246,.92)'; x.strokeStyle = 'rgba(91,63,18,.35)'; x.lineWidth = s * .03; x.beginPath(); x.ellipse(0, -s * .36, s * .22, s * .4, 0, 0, TAU); x.fill(); x.stroke(); }); path(x, [[-s * .68, -s * .06], [-s * .92, 0], [-s * .68, s * .08]], BROWN); x.save(); x.beginPath(); x.ellipse(0, 0, s * .72, s * .48, 0, 0, TAU); x.fillStyle = HONEY; x.fill(); x.clip(); x.fillStyle = BROWN; for (const a of [-.42, -.08]) x.fillRect(a * s, -s, s * .19, s * 2); x.restore(); at(x, s * .42, -s * .06, 0, 1, () => { dot(x, s * .06, BROWN); }); at(x, s * .34, s * .12, 0, 1, () => dot(x, s * .08, '#F5A08A')); x.strokeStyle = BROWN; x.lineWidth = s * .04; x.lineCap = 'round'; x.beginPath(); x.arc(s * .5, s * .06, s * .1, .3, 1.8); x.moveTo(s * .42, -s * .42); x.quadraticCurveTo(s * .5, -s * .7, s * .7, -s * .7); x.moveTo(s * .3, -s * .44); x.quadraticCurveTo(s * .34, -s * .74, s * .5, -s * .82); x.stroke(); }
function bloom(x, r, core, open = 1, n = 18) { for (const [k, c, m] of [[1, AMBER, 0], [.88, HONEY, .5]]) for (let i = 0; i < n; i++) at(x, 0, 0, (i + m) * TAU / n, 1, () => { const o = clamp(open * 1.6 - i / n * .6), l = core + (r - core) * o * k; if (o <= 0) return; x.fillStyle = c; x.beginPath(); x.moveTo(-r * .06, 0); x.bezierCurveTo(-r * .22 * o, -l * .75, -r * .09 * o, -l * .98, 0, -l); x.bezierCurveTo(r * .09 * o, -l * .98, r * .22 * o, -l * .75, r * .06, 0); x.fill(); }); dot(x, core, BROWN); ring(x, core * .93, mix(BROWN, AMBER, .4), core * .05); }
function stem(x, a, b, c, d, wide, leaves = 1) { x.strokeStyle = DEEP; x.lineWidth = wide; x.lineCap = 'round'; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + 30, (b + d) / 2, c, d); x.stroke(); if (leaves) for (const k of [-1, 1]) at(x, (a + c) / 2 + 12, (b + d) / 2 + k * wide * 2, k * 1.1, 1, () => { x.fillStyle = LEAF; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(-wide * 3, -wide * 3, -wide * 2, -wide * 8, 0, -wide * 10); x.bezierCurveTo(wide * 2, -wide * 8, wide * 3, -wide * 3, 0, 0); x.fill(); }); }
function jar(x, w, h, fill = 1) { slab(x, -w / 2, -h / 2, w, h, w * .16, 'rgba(255,255,255,.75)', mix(HONEY, BROWN, .4), w * .014); x.save(); x.beginPath(); x.roundRect(-w / 2 + w * .03, -h / 2 + w * .03, w * .94, h - w * .06, w * .14); x.clip(); x.fillStyle = AMBER; x.fillRect(-w / 2, h / 2 - h * .93 * fill, w, h); x.fillStyle = 'rgba(255,255,255,.28)'; x.fillRect(-w * .42, -h / 2, w * .07, h); x.restore(); slab(x, -w * .46, -h / 2 - w * .17, w * .92, w * .19, w * .05, HOT); }
const meadow = (x, w, h) => { wash(x, w, h, '#FFF3C4', CREAM, '#FFFDF4'); x.fillStyle = mix(LEAF, CREAM, .55); x.beginPath(); x.ellipse(w * .2, h * 1.02, w * .8, h * .13, 0, 0, TAU); x.fill(); x.fillStyle = mix(LEAF, CREAM, .35); x.beginPath(); x.ellipse(w * .85, h * 1.04, w * .75, h * .12, 0, 0, TAU); x.fill(); };
const trail = (x, pts) => { x.save(); x.strokeStyle = mix(HOT, CREAM, .35); x.lineWidth = 7; x.lineCap = 'round'; x.setLineDash([2, 22]); x.beginPath(); pts.forEach(p => x.lineTo(...p)); x.stroke(); x.restore(); };

// ---------- save the date: the sunflower opens ----------
export function save(photo) {
  const back0 = sheet(W, H, x => meadow(x, W, H)), cy = 760, core = photo ? 250 : 385, r = photo ? 440 : 600, y0 = photo ? 560 : cy, fly = v => [C - 640 + v * 700 + Math.sin(v * 8) * 130, 1420 - v * 900 + Math.cos(v * 9) * 150];
  return {
    seconds: 15, music: 15, poster: 11, still: 11, draw(x, t) {
      const grow = smooth(t / 1.8), open = clamp((t - 2.4) / 1.8), a = d => ease((t - d) / .7), top = H - (H - y0) * grow; x.drawImage(back0, 0, 0); stem(x, C, H + 20, C, top, 34, grow > .7);
      at(x, C, top, Math.sin(t * .8) * .015, .35 + .65 * Math.max(smooth(open), .0001), () => bloom(x, r, core, Math.max(.12, open)));
      const v = Math.min(1, t / 2.6), past = Array.from({ length: Math.ceil(v * 60) }, (_, i) => fly(i / 60)); if (t < 5) { x.save(); x.globalAlpha = 1 - clamp((t - 4) / 1); trail(x, past); x.restore(); }
      const o = t * .7, p = smooth((t - 2.6) / 1.2), [fa, fb] = fly(v), ba = C + Math.cos(o) * 440, bb = y0 - (photo ? 330 : 500) + Math.sin(o * 2) * 46; if (t > 4) { x.save(); x.globalAlpha = 1; x.restore(); }
      if (photo && open > .5) at(x, C, y0, 0, back((t - 3.7) / .7), () => { dot(x, core * .92, WHITE); round(x, core * .86, photo); });
      const T = [{ text: 'Save the date', size: 56, colour: photo ? HOT : HONEY, ...soft }, { text: whom(), name: 1, size: photo ? 140 : 128, colour: photo ? INK : WHITE, ...soft, lead: 1.05 }, { text: K.words.video, size: 50, colour: photo ? P.mute : '#F3E3BE' }, { text: K.dateLong, size: photo ? 92 : 78, colour: photo ? HOT : HONEY, ...soft }, { text: K.day, size: 46, colour: photo ? INK : WHITE }], under = [{ text: K.place || 'Venue to follow', size: 60, weight: 700, wrap: 1 }, { text: 'Formal invitation to follow', size: 42, colour: P.mute }];
      if (photo) { if (t > 4) { x.save(); x.globalAlpha = a(4); slab(x, 90, 1030, 900, 760, 60, 'rgba(255,253,244,.94)'); x.restore(); } stack(x, T.concat(under), { top: 1070, room: 690, max: 800, centre: 1, alpha: i => a(4.3 + i * .3) }); }
      else { stack(x, T, { top: cy - 270, room: 540, max: 610, centre: 1, alpha: i => a(4.1 + i * .35) }); if (t > 5.8) { x.save(); x.globalAlpha = a(5.8); slab(x, 170, 1450, 740, 220, 60, 'rgba(255,253,244,.94)'); x.restore(); } stack(x, under, { top: 1470, room: 180, max: 660, centre: 1, alpha: i => a(6 + i * .3) }); }
      at(x, fa + (ba - fa) * p, fb + (bb - fb) * p, Math.sin(t * 3) * .12, (p > .5 ? -Math.sign(Math.sin(o)) || 1 : 1) * .9, () => bee(x, 100, t), .9);
    }
  };
}

// ---------- ninong and ninang: a note carried by a bee ----------
const buzz = (x, t, y) => at(x, C - 330 + Math.cos(t * 1.2) * 60, y + Math.sin(t * 2.4) * 40, 0, 1, () => bee(x, 92, t));
export const ask = asking({
  behind: meadow, colour: INK,
  greet(x, t, name, a) { const p = back(t / 1.4), q = smooth((t - 3.2) / .7), y = 700 + Math.sin(t * 2.2) * 22 - q * 900; at(x, C - (1 - p) * 900 + q * 300, y, Math.sin(t * 1.4) * .03, 1, () => { x.strokeStyle = BROWN; x.lineWidth = 6; x.beginPath(); x.moveTo(-10, 60); x.lineTo(-300, 330); x.moveTo(10, 60); x.lineTo(300, 330); x.stroke(); bee(x, 210, t); slab(x, -420, 320, 840, 480, 50, WHITE, HONEY, 14); stack(x, [{ text: 'A sweet note for', size: 56, colour: P.mute }, { text: name, name: 1, size: 160, colour: HOT, ...soft }], { cx: 0, top: 350, room: 420, max: 740, centre: 1, alpha: () => a }); }); },
  framed: (img, w, h) => { const [a, b] = shape(img, w, h); return sheet(a + 240, b + 240, (x, A, B) => { for (const [q, r, s] of [[120, 130, .9], [A - 110, B - 130, 1], [A - 100, 120, .6]]) at(x, q, r, 0, s, () => bloom(x, 118, 40, 1, 14)); at(x, A / 2, B / 2, 0, 1, () => { slab(x, -a / 2 - 24, -b / 2 - 24, a + 48, b + 48, 64, WHITE); pane(x, a, b, 44, img); }); }); },
  prop(x, t) { at(x, 0, 60, Math.sin(t) * .03, 1, () => bloom(x, 330, 130)); at(x, -90, -300, 0, 1, () => { at(x, Math.cos(t * 1.4) * 260, Math.sin(t * 2.8) * 60, 0, 1, () => bee(x, 96, t)); }); },
  asked(x, s, role, question) { at(x, C, 940, 0, back(s / .8), () => jar(x, 860, 1060, clamp((s - .3) / 1))); if (s > .9) { x.save(); x.globalAlpha = ease((s - .9) / .4); slab(x, C - 370, 620, 740, 720, 60, '#FFFDF4', HOT, 6); x.restore(); } plea(x, s, role, question, { top: 650, room: 660, max: 650, hot: HOT, weight: 700, size: 160 }); buzz(x, s + 5, 330); }
});

// ---------- thank-you: up the tall sunflower ----------
export const thanks = story('stalk', 'Up the sunflower', 'A bee climbs a very tall sunflower, past one photo on every leaf, to the bloom at the top. Made for Baby bloom.', {
  look: { weight: 700, w: 620, h: 430, size: 56, name: 90, wide: 640 }, words: { colour: HOT, ...soft, size: 104, y: 820 }, last: { y: 900, ink: WHITE, hot: HONEY, soft: '#F3E3BE' }, hello(x) { slab(x, 110, 610, 860, 420, 60, 'rgba(255,253,244,.95)', HONEY, 10); },
  close(x, s) { at(x, C, 900, 0, clamp(s * 1), () => bloom(x, 660, 430)); },
  scene(photos, T) {
    const sky = sheet(W, H, x => wash(x, W, H, '#D9EEF2', '#FDF7DC', CREAM)), GAP = 1250, cards = photos.map(p => { const [a, b] = shape(p, 680, 860); return sheet(a + 60, b + 60, (x, w, h) => { slab(x, 0, 0, w, h, 56, WHITE); at(x, w / 2, h / 2, 0, 1, () => pane(x, a, b, 40, p)); }); }), foot = sheet(W, H, x => { x.clearRect(0, 0, W, H); x.fillStyle = mix(LEAF, CREAM, .3); x.beginPath(); x.ellipse(C, H + 40, 900, 330, 0, 0, TAU); x.fill(); for (const [a, s] of [[130, .8], [930, 1], [300, .5]]) { at(x, a, 1640, 0, s, () => { stem(x, 0, 260, 0, 0, 14); bloom(x, 120, 42, 1, 14); }); } });
    const big = sheet(360, 330, x => { x.fillStyle = LEAF; x.beginPath(); x.moveTo(10, 300); x.bezierCurveTo(20, 60, 210, 10, 350, 30); x.bezierCurveTo(330, 200, 200, 320, 10, 300); x.fill(); x.strokeStyle = DEEP; x.lineWidth = 7; x.beginPath(); x.moveTo(10, 300); x.quadraticCurveTo(150, 190, 330, 45); x.stroke(); });
    return (x, t) => {
      let v = -1; for (let i = 0; i <= photos.length; i++) v += smooth((t - T.start - i * T.each + .6) / 1.15); const up = (v + 1) * GAP, X = y => C + Math.sin(y / 700) * 90; x.drawImage(sky, 0, 0); for (let i = 0; i < 5; i++) { x.fillStyle = 'rgba(255,255,255,.7)'; const y = ((i * 470 + up * .35) % 2350) - 200; for (const [a, r] of [[0, 70], [80, 95], [170, 72]]) { x.beginPath(); x.arc(spot(i, 4.4) * 800 + a, y, r, 0, TAU); x.fill(); } } if (up < H) x.drawImage(foot, 0, up);
      x.strokeStyle = DEEP; x.lineWidth = 46; x.lineCap = 'butt'; x.beginPath(); for (let y = -60; y <= H + 60; y += 40) { const g = up + 960 - y; if (g < -900) break; x.lineTo(X(g), y); } x.stroke(); for (let k = Math.floor((up - 1100) / 420); k * 420 < up + 1100; k++) { if (k < -1) continue; const y = 960 + up - k * 420; at(x, X(k * 420), y, 0, k % 2 ? 1 : -1, () => x.drawImage(big, 0, -300), 1); }
      photos.forEach((_, i) => { const y = 930 + (v - i) * GAP; if (y < -600 || y > H + 600) return; at(x, C + (i % 2 ? 40 : -40), y, (i % 2 ? .025 : -.025) + Math.sin(t * 1.3 + i) * .008, 1, () => { shadow(x, cards[i].width - 60, cards[i].height - 20, .18); middle(x, cards[i]); }); }); at(x, C + Math.sin(t * 1.5) * 380, 300 + Math.cos(t * 2.3) * 70, Math.sin(t * 2) * .1, Math.cos(t * 1.5) > 0 ? 1 : -1, () => bee(x, 84, t), 1);
    };
  }
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { const u = w / 1080, c = w / 2, q = w * .26; x.fillStyle = CREAM; x.fillRect(0, 0, w, h); comb(x, w, h, w * .075, (a, b) => { const d = Math.hypot((a - c) / (w * .54), (b - h * .47) / (h * .5)); return clamp((d - .9) * 5); }); at(x, w * .8, h * .1, -.1, 1, () => bee(x, w * .085)); trail2(x, [[w * .2, h * .12], [w * .34, h * .075], [w * .48, h * .115], [w * .6, h * .08], [w * .69, h * .1]], u);
    stack(x, inviting(w, { hot: HOT, ...soft, size: .12 }), { cx: c, top: h * .15, room: h * .5, max: w * .72, centre: 1 }); at(x, c, h * .81, 0, 1, () => { hex(x, w * .245); x.fillStyle = '#FFFDF4'; x.fill(); x.strokeStyle = AMBER; x.lineWidth = 12 * u; x.stroke(); }); code(x, links.rsvp, c, h * .81 - q / 2 - h * .012, q); words(x, reply(), { cx: c, y: h * .81 + q / 2 + w * .022, size: w * .026, family: P.body, weight: 700, colour: INK, max: w * .28 }); },
  sign(x, w, h, links) {   // a beehive
    const u = w / 1080, c = w / 2, { url, says } = scan(links), rows = 9, y0 = h * .07, y1 = h * .9; meadow(x, w, h); for (let i = 0; i < rows; i++) { const v = (i + .5) / rows, wd = w * .9 * Math.min(1, Math.sin(Math.min(v * 1.7 + .22, Math.PI / 2))), hh = (y1 - y0) / rows; slab(x, c - wd / 2, y0 + i * hh, wd, hh * 1.06, hh * .5, i % 2 ? HONEY : mix(HONEY, AMBER, .5), mix(AMBER, BROWN, .25), 5 * u); }
    slab(x, w * .13, h * .2, w * .74, h * .38, 60 * u, '#FFFDF4', HOT, 8 * u); stack(x, welcoming(w, { hot: HOT, ...soft, size: .125 }), { cx: c, top: h * .215, room: h * .35, max: w * .64, centre: 1 }); const q = w * .25; slab(x, w * .13, h * .62, w * .74, q + w * .07, 50 * u, '#FFFDF4', HOT, 8 * u); beside(x, { url, head: says, hint: POINT, l: w * .17, t: h * .62 + w * .035, w: w * .665, q, size: w * .052, hot: HOT, family: P.display }); x.fillStyle = BROWN; x.beginPath(); x.moveTo(c - w * .07, y1); x.lineTo(c - w * .07, y1 - h * .02); x.arc(c, y1 - h * .02, w * .07, Math.PI, 0); x.lineTo(c + w * .07, y1); x.fill(); slab(x, w * .02, y1, w * .96, h * .022, 8 * u, mix(BROWN, AMBER, .3));
    for (const [a, b, s] of [[.1, .13, 1], [.9, .16, -1], [.7, .93, -1]]) at(x, w * a, h * b, 0, s, () => bee(x, w * .062), 1); for (const a of [.1, .24, .9]) at(x, w * a, h * .955, 0, u, () => bloom(x, 90, 32, 1, 14)); },
  four(x, w, h, url, head, hint) { x.fillStyle = CREAM; x.fillRect(0, 0, w, h); comb(x, w, h, w * .07, (a, b) => clamp((Math.hypot((a - w / 2) / (w * .56), (b - h / 2) / (h * .52)) - .92) * 5)); tablecard(x, w, h, url, head, hint, { hot: HOT, weight: 700, top: .215, max: .66, q: .44 }); at(x, w / 2, h * .1, 0, 1, () => bee(x, w * .075)); }
};
const trail2 = (x, pts, u) => { x.save(); x.scale(u, u); trail(x, pts.map(([a, b]) => [a / u, b / u])); x.restore(); };

// ---------- seat finder: your cell in the honeycomb ----------
const HEX = (a, b, r, cls, i) => `<path class="${cls}" style="--i:${i}" d="M${Array.from({ length: 6 }, (_, k) => `${(a + Math.cos(k * TAU / 6 + Math.PI / 6) * r).toFixed(1)} ${(b + Math.sin(k * TAU / 6 + Math.PI / 6) * r).toFixed(1)}`).join('L')}Z"/>`;
const BEE = '<g class="bee"><ellipse class="wing" cx="-3" cy="-13" rx="6" ry="11" transform="rotate(-24 -3 -4)"/><ellipse class="wing" cx="6" cy="-13" rx="6" ry="11" transform="rotate(14 6 -4)"/><ellipse class="tum" rx="17" ry="11.500"/><path class="bar" d="M-9-9V9M-1-11.500V11.500"/><circle cx="10" cy="-2" r="1.800"/></g>';
const hive = () => svg('pic hive', `<svg viewBox="0 0 340 190">${Array.from({ length: 13 }, (_, i) => { const r = i < 4 ? 0 : i < 9 ? 1 : 2, k = i - [0, 4, 9][r]; return HEX(170 + (k - [1.5, 2, 1.5][r]) * 62, 42 + r * 54, 33, 'cell', i); }).join('')}${BEE}</svg>`);
export const seat = finder(hive, d => { const { group } = seated(d, 'Buzzing with'); return make('div', { className: 'answer sweet' }, line(`Welcome to the hive, ${d.name}!`, 'hail'), make('div', { className: 'cellwrap' }, svg('ringed', `<svg viewBox="0 0 340 330">${[0, 1, 2, 3, 4, 5].map(i => HEX(170 + Math.cos(i * TAU / 6) * 170, 165 + Math.sin(i * TAU / 6) * 170, 92, 'cell', i)).join('')}${HEX(170, 165, 128, 'mine', 0)}</svg>`), make('div', { className: 'inside' }, ...place(d))), make('div', { className: 'label' }, ...lines3(d, group))); });

// ---------- photo wall: the beekeeper's frames ----------
export const wall = (photos, card) => columns(photos, card, (m, i, p, f) => { f.classList.add('lug'); }, .5);

// ---------- gift registry: honey jars ----------
export const gifts = tabbed('honeypots', i => `<rect class="lid" x="26" y="8" width="68" height="15" rx="5"/><path class="pot" d="M30 24H90Q104 32 104 48V88Q104 104 88 104H32Q16 104 16 88V48Q16 32 30 24Z"/><g clip-path="url(#pot${i})"><path class="fill" d="M0 40Q30 30 60 40T120 40V170H0Z"/></g><clipPath id="pot${i}"><path d="M32 28H88Q100 34 100 48V88Q100 100 88 100H32Q20 100 20 88V48Q20 34 32 28Z"/></clipPath><path class="tagged" d="M60 50l17 10v19l-17 10-17-10V60Z"/><path class="glint" d="M28 48V84"/>`);
