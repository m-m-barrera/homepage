// The New Year collection. A clock that strikes twelve on your date, a clock card, the city at midnight, twelve round fruits around your table,
// photos in lucky polka dots, horns and hats, and a countdown to the last photo.
import { mix, words, dot, ring, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, smooth, back } from './thanks.js';
import { code } from './print.js';
import { C, TAU, spot, put, wash, slab, path, turn, svg, round, story, tablecard, finder, tabbed, saving, invite, signed, oneByOne, hung, found, box } from './set.js';

const GOLD = P.me, NIGHT = P.bg, CREAM = P.ink, ROSE = '#FF6B8B', MINT = '#6FE0C2', VIOLET = '#8E7BFF', TINT = [GOLD, ROSE, MINT, VIOLET], eve = { family: P.display, weight: 700 };

// ---------- drawings ----------
const sky = (x, w, h) => { wash(x, w, h, '#06061A', NIGHT, '#241F52'); };
const confetti = (x, w, h, t, n = 60, u = 1) => { for (let i = 0; i < n; i++) at(x, spot(i, 3.1) * w + Math.sin(t * 2 + i) * 20 * u, (spot(i, 7.7) * h + t * (60 + spot(i, 5) * 110) * u) % h, t * 2 + i, u, () => { x.fillStyle = TINT[i % 4]; if (i % 3) x.fillRect(-9, -5, 18, 10); else dot(x, 7, TINT[i % 4]); }); };
// a clock r wide; m is how many minutes it is before midnight
function clock(x, r, m = 0, face = '#FFF9E6') { dot(x, r, GOLD); dot(x, r * .92, mix(GOLD, NIGHT, .3)); dot(x, r * .88, face); for (let i = 0; i < 60; i++) at(x, 0, 0, i * TAU / 60, 1, () => { x.fillStyle = NIGHT; const b = i % 5 === 0; x.fillRect(-r * (b ? .014 : .005), -r * .84, r * (b ? .028 : .01), r * (b ? .08 : .045)); }); for (let i = 1; i <= 12; i++) { const a = i * TAU / 12; words(x, String(i), { cx: Math.sin(a) * r * .64, y: -Math.cos(a) * r * .64 + r * .06, size: r * .17, ...eve, colour: i === 12 ? '#C2385A' : NIGHT, max: r * .3 }); } at(x, 0, 0, -m / 60 * TAU / 12, 1, () => slab(x, -r * .03, -r * .44, r * .06, r * .52, r * .03, NIGHT)); at(x, 0, 0, -m / 60 * TAU, 1, () => slab(x, -r * .019, -r * .7, r * .038, r * .8, r * .019, '#C2385A')); dot(x, r * .06, GOLD); }
const city = (x, w, h, y, u = 1) => { let q = -10, i = 0; while (q < w) { const s = (70 + spot(i, 3) * 90) * u, t = (90 + spot(i, 7) * 260) * u; x.fillStyle = i % 2 ? '#1B1842' : '#151335'; x.fillRect(q, y - t, s, h - y + t); for (let a = 0; a < 3; a++) for (let b = 0; b < 9; b++) if (spot(i * 31 + a * 7 + b, 4.3) > .5) { x.fillStyle = 'rgba(255,209,102,.7)'; x.fillRect(q + s * (.18 + a * .26), y - t + (18 + b * 32) * u, s * .13, 14 * u); } q += s; i++; } };
const pops = (x, t, n = 5, k = 1) => { for (let i = 0; i < n; i++) { const p = (t * .5 + i / n) % 1, m = Math.floor(t * .5 + i / n) * n + i, r = (120 + spot(m, 5) * 160) * k * (1 - (1 - p) ** 3); x.save(); x.globalAlpha *= (1 - p) * .8; at(x, 100 + spot(m, 3) * 880, 120 + spot(m, 7) * 900, 0, 1, () => { for (let j = 0; j < 18; j++) at(x, Math.cos(j * TAU / 18) * r, Math.sin(j * TAU / 18) * r, 0, 1, () => dot(x, 8, TINT[(m + j % 2) % 4])); }); x.restore(); } };

// ---------- save the date: the clock strikes twelve ----------
export const save = saving({
  behind(x, w, h) { sky(x, w, h); city(x, w, h, 1800); }, hot: GOLD, ink: CREAM, first: ROSE, ...eve, name: 140, date: 106, top: 950, room: 570, from: 4.4,
  scene(x, t, photo, say) { const n = t < 1 ? 0 : Math.floor(t - 1), left = 3 - n, m = Math.max(0, 5 * (1 - smooth((t - .3) / 3.6))), on = clamp((t - 4) / .4); if (on) { x.save(); x.globalAlpha = on * .7; pops(x, t); x.restore(); confetti(x, W, H, t, 60 * on | 0); } const beat = t < 4 ? Math.max(0, 1 - (t % 1) * 5) * .025 : 0; at(x, C, 500, 0, 1 + beat, () => { clock(x, 370, m); if (photo) { x.save(); x.globalAlpha = smooth((t - 4.2) / .8); round(x, 326, photo); x.restore(); } }); if (left > 0 && t > 1 && t < 4) { const s = (t - 1) % 1; put(x, String(left), 1420, 460, { ...eve, colour: GOLD, alpha: Math.min(1, s * 6) * (1 - clamp((s - .72) / .28)) }); } if (t < 1) put(x, 'Almost midnight…', 1220, 96, { ...eve, colour: CREAM, alpha: 1 - clamp((t - .8) / .2) }); say(); }
});

// ---------- thank-you: the countdown ----------
export const thanks = story('countdown', 'The countdown', 'Your photos count down the seconds to midnight, and the last one sets off the party. Made for New Year’s Eve.', {
  look: { weight: 700, w: 740, name: 112, wide: 790 }, words: { colour: GOLD, ...eve, ink: CREAM, size: 122, y: 860 }, last: { y: 900, hot: GOLD, ink: CREAM, soft: P.mute }, hello(x, a, t) { slab(x, 80, 610, 920, 470, 36, 'rgba(20,20,46,.92)', GOLD, 5); }, close(x, s, t) { pops(x, t, 7, 1.4); confetti(x, W, H, t, 90); x.globalAlpha = clamp(s); slab(x, 80, 390, 920, 1070, 36, 'rgba(20,20,46,.94)', GOLD, 5); },
  scene: oneByOne({ behind(x, w, h) { sky(x, w, h); city(x, w, h, 1840); }, y: 850, box: [780, 960], pad: 14, r: 8, come: .4, go: .3, shade: .3, frame: (x, w, h, i) => slab(x, 0, 0, w, h, 20, TINT[i % 4]), move: (p, q, i) => [0, 0, 0, (.7 + back(p) * .3) * (1 + q * .25), p * (1 - q)],
    around: { over(x, t, T) { const N = Math.round((T.last - T.start) / T.each), i = Math.floor((t - T.start) / T.each); if (i < 0 || i >= N) return; const s = turn(t, T, i), k = back(clamp(s / .4)); at(x, C, 1600, 0, 1, () => { dot(x, 178, NIGHT); ring(x, 164, mix(GOLD, NIGHT, .7), 20); x.strokeStyle = GOLD; x.lineWidth = 20; x.lineCap = 'round'; x.beginPath(); x.arc(0, 0, 164, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - clamp(s / T.each))); x.stroke(); at(x, 0, 0, 0, k, () => words(x, String(N - i), { cx: 0, y: 66, size: 190, ...eve, colour: GOLD, max: 230 })); }); } } })
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { const u = w / 1080; sky(x, w, h); at(x, w / 2, h * .03, 0, u, () => clock(x, 330, 4)); confetti(x, w, h, 1, 46, u); slab(x, w * .08, h * .275, w * .84, h * .69, 40 * u, 'rgba(20,20,46,.95)', GOLD, 5 * u); invite(x, w, h, links, { hot: GOLD, ink: CREAM, soft: P.mute, ...eve, size: .115, top: .3, room: .4, max: .74, y: .725, q: .24 }); },
  sign(x, w, h, links) { const u = w / 1080; sky(x, w, h); at(x, w / 2, h * .155, 0, u, () => { path(x, [[-190, 0], [190, 0], [240, 1500], [-240, 1500]], '#241F52'); clock(x, 176, 0); }); city(x, w, h, h * .72, u * 1.3); confetti(x, w, h * .7, 2, 60, u); slab(x, w * .07, h * .3, w * .86, h * .335, 40 * u, 'rgba(20,20,46,.95)', GOLD, 5 * u); signed(x, w, h, links, { hot: GOLD, ink: CREAM, soft: P.mute, ...eve, size: .125, top: .32, room: .295, max: .76, box: [.1, .69, .8], q: .25, boxInk: CREAM, paint: (l, t, a, b) => slab(x, l, t, a, b, 36 * u, '#14142E', ROSE, 5 * u) }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; sky(x, w, h); confetti(x, w, h, 1, 40, u); slab(x, w * .08, h * .1, w * .84, h * .84, 40 * u, '#14142E', GOLD, 6 * u); at(x, w / 2, h * .12, 0, u, () => clock(x, 116, 5)); tablecard(x, w, h, url, head, hint, { hot: GOLD, ink: CREAM, ...eve, top: .275, code: .345, q: .45, foot: .795, max: .7 }); }
};

// ---------- seat finder: twelve round fruits ----------
const FRUIT = ['#FF8A3D', '#C2385A', '#8FCB5B', '#8E7BFF', '#FFD166', '#FF6B8B'];
const ONE = i => `<circle r="19" fill="${FRUIT[i % 6]}"/><circle cx="-6" cy="-7" r="5" fill="#fff" opacity=".45"/><path d="M0-18q1-8 8-10" fill="none" stroke="#7A5A34" stroke-width="3" stroke-linecap="round"/><path d="M2-20q10-9 16-2q-8 6-16 2Z" fill="#5FB878"/>`;
const bowl = () => svg('pic bowl2', `<svg viewBox="0 0 340 200">${[[120, 78], [160, 62], [200, 66], [238, 84], [98, 104], [140, 100], [182, 98], [222, 106]].map(([a, b], i) => `<g transform="translate(${a} ${b})"><g class="bob" style="--i:${i}">${ONE(i)}</g></g>`).join('')}<path class="dish" d="M66 112H274C268 168 226 184 170 184S72 168 66 112Z"/><path class="dish" d="M134 180h72v14h-72Z"/></svg>`);
export const seat = finder(bowl, found('lucky', n => `Lucky you, ${n}!`, (table, rest) => [box('twelve', svg('', `<svg viewBox="-160 -160 320 320">${Array.from({ length: 12 }, (_, i) => `<g class="fr" style="--i:${i}" transform="rotate(${i * 30}) translate(0 -130) rotate(${-i * 30})"><g class="fri" style="--i:${i}">${ONE(i)}</g></g>`).join('')}</svg>`), box('plate2', ...table)), ...rest], 'Counting down with'));

// ---------- photo wall: lucky dots ----------
export const wall = hung('dots', () => '', .5);

// ---------- gift registry: horns and hats ----------
export const gifts = tabbed('party', i => ['<path class="h1" d="M8 58L96 22V94Z"/><path class="h2" d="M34 47l18-7v36l-18-7ZM68 34l14-6v60l-14-6Z"/><ellipse class="h3" cx="96" cy="58" rx="10" ry="36"/><rect class="h3" x="2" y="52" width="14" height="12" rx="4"/>', '<path class="h2" d="M60 16L94 94H26Z"/><path class="h1" d="M52 34h16l6 14H46ZM40 62h40l6 14H34Z"/><circle class="h3" cx="60" cy="14" r="10"/><ellipse class="h3" cx="60" cy="96" rx="40" ry="8"/>', '<circle class="h1" cx="42" cy="72" r="27"/><circle class="h3" cx="80" cy="66" r="27"/><circle class="h1" cx="60" cy="34" r="27"/><path class="ps" d="M53 48V22h9a8 8 0 0 1 0 16h-9M48 27h26M48 33h26"/>'][i % 3]);
