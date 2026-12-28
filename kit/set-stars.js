// The Written in the Stars collection. A heart that joins up among the stars, a star map, the phases of the moon, a wish on a shooting star,
// a telescope that finds your moon, photos strung like a constellation, and a walk from star to star.
import { mix, words, dot, ring, star, ease, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, sheet, middle, shape, smooth, shadow } from './thanks.js';
import { code } from './print.js';
import { C, TAU, spot, put, slab, path, line, svg, round, pane, story, tablecard, finder, tabbed, saving, invite, signed, begging, hung, found, box } from './set.js';

const NIGHT = P.bg, GOLD = P.me, PALE = '#FFF9E8', MID = '#1F2958', fine = { family: P.display, weight: 600 };

// ---------- drawings ----------
const spark = (x, r, c = PALE) => star(x, r, c, 4, .22);
const sky = (x, w, h, n = 170) => { const g = x.createRadialGradient(w * .5, h * .35, 0, w * .5, h * .35, h * .8); g.addColorStop(0, '#24306B'); g.addColorStop(1, NIGHT); x.fillStyle = g; x.fillRect(0, 0, w, h); const u = w / 1080; for (let i = 0; i < n; i++) { x.save(); x.globalAlpha = .25 + spot(i, 9.7) * .65; at(x, spot(i, 3.17) * w, spot(i, 7.31) * h, 0, u, () => i % 14 ? dot(x, 1.5 + spot(i, 5.3) * 3, PALE) : spark(x, 17)); x.restore(); } };
const HEART = [[0, .34], [-.2, -.06], [-.5, -.3], [-.86, -.24], [-1, .1], [-.78, .5], [-.4, .86], [0, 1.2], [.4, .86], [.78, .5], [1, .1], [.86, -.24], [.5, -.3], [.2, -.06]].map(([a, b]) => [a, b - .42]);
function joined(x, pts, r, k = 1, t = 0, u = 1) { const n = pts.length * clamp(k); x.strokeStyle = 'rgba(232,213,163,.6)'; x.lineWidth = 4 * u; x.beginPath(); pts.concat([pts[0]]).forEach(([a, b], i) => { if (i === 0) return x.moveTo(a * r, b * r); if (i <= n) x.lineTo(a * r, b * r); else if (i - 1 < n) { const [c, d] = pts[i - 1], v = n - i + 1; x.lineTo((c + (a - c) * v) * r, (d + (b - d) * v) * r); } }); x.stroke(); pts.forEach(([a, b], i) => at(x, a * r, b * r, 0, u * (i <= n ? 1 : .5), () => { if (i <= n) dot(x, 22, 'rgba(255,249,232,.16)'); spark(x, (i % 3 ? 20 : 30) * (1 + Math.sin(t * 3 + i) * .15)); })); }
function moon(x, r, phase = 1) { dot(x, r, mix(NIGHT, '#5B6AA8', .45)); x.save(); x.beginPath(); x.arc(0, 0, r, 0, TAU); x.clip(); x.fillStyle = '#F1E4BF'; if (phase >= 1) { dot(x, r, '#F1E4BF'); } else { const e = Math.cos(phase * Math.PI); x.beginPath(); x.arc(0, 0, r, -Math.PI / 2, Math.PI / 2); x.ellipse(0, 0, Math.abs(e) * r, r, 0, Math.PI / 2, -Math.PI / 2, e > 0); x.fill(); } x.globalAlpha *= .16; for (const [a, b, c] of [[.3, -.3, .2], [.1, .35, .28], [.55, .2, .13], [-.4, .05, .22], [-.2, -.5, .14]]) at(x, a * r, b * r, 0, 1, () => dot(x, c * r, '#7A6A3A')); x.restore(); }
const chart = (x, r, turnBy, u = 1) => at(x, 0, 0, turnBy, 1, () => { ring(x, r, 'rgba(232,213,163,.75)', 4 * u); ring(x, r * .94, 'rgba(232,213,163,.35)', 2 * u); for (let i = 0; i < 72; i++) at(x, 0, 0, i * TAU / 72, 1, () => { x.fillStyle = 'rgba(232,213,163,.6)'; x.fillRect(-u, -r, 2.4 * u, r * (i % 6 ? .03 : .06)); }); for (const k of [.32, .62]) ring(x, r * k, 'rgba(232,213,163,.14)', 2 * u); for (let i = 0; i < 6; i++) at(x, 0, 0, i * Math.PI / 6, 1, () => { x.fillStyle = 'rgba(232,213,163,.1)'; x.fillRect(-u, -r, 2 * u, r * 2); }); });
const plate = (x, w, h, u = 1) => { slab(x, -w / 2, -h / 2, w, h, 40 * u, 'rgba(18,26,60,.94)', GOLD, 5 * u); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) at(x, a * w * .43, b * h / 2 * .86, 0, u, () => spark(x, 34, GOLD)); };

// ---------- save the date: join the stars ----------
export const save = saving({
  behind: sky, hot: GOLD, ...fine, name: 180, date: 122, top: 1090, room: 700, from: 5,
  scene(x, t, photo, say) { const up = smooth((t - 4.2) / 1), y = 960 - up * 400; at(x, C, y, 0, 1, () => { x.save(); x.globalAlpha = up; chart(x, 470, t * .03); x.restore(); if (photo) { x.save(); x.globalAlpha = up; x.beginPath(); x.arc(0, 0, 330, 0, TAU); x.clip(); round(x, 330, photo); x.restore(); if (up > .5) ring(x, 330, GOLD, 6); } if (!photo || up < 1) { x.globalAlpha = photo ? 1 - up : 1; joined(x, HEART, 330, (t - .8) / 3, t); } }); if (t < 4.6) put(x, 'It was written in the stars', 1500, 76, { ...fine, italic: true, colour: P.ink, alpha: Math.min(ease((t - .4) / .7), 1 - clamp((t - 4) / .5)) }); say(); }
});

// ---------- ninong and ninang: a shooting star ----------
export const ask = begging({
  behind: sky, hello: 'We made a wish, and it was', hot: GOLD, ...fine, panel: plate, size: 230, pad: 14, r: 0, frame: (x, w, h) => slab(x, -w / 2, -h / 2, w, h, 6, GOLD), prop: (x, t) => joined(x, HEART, 330, (t - 4) / 2, t),
  over(x, t) { const s = (t % 5.5) / 1.1; if (s < 1) { const a = -100 + s * 1300, b = 120 + s * 420, g = x.createLinearGradient(a - 380, b - 122, a, b); g.addColorStop(0, 'rgba(255,249,232,0)'); g.addColorStop(1, PALE); x.strokeStyle = g; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(a - 380, b - 122); x.lineTo(a, b); x.stroke(); at(x, a, b, t * 4, 1, () => spark(x, 44)); } }
});

// ---------- thank-you: from star to star ----------
export const thanks = story('constellation', 'Constellation', 'Each photo is a star, and a line of light joins them all. Made for Written in the Stars.', {
  look: { weight: 600, w: 760, name: 140 }, words: { colour: GOLD, ...fine, size: 140, y: 900 }, last: { y: 1000, hot: GOLD, soft: P.mute }, hello(x, o, t) { at(x, C, 900, t * .04, 1, () => chart(x, 480, 0)); }, close(x, s, t) { at(x, C, 990, 0, 1, () => { x.globalAlpha = clamp(s); plate(x, 940, 1080); }); at(x, C, 300, 0, .55 * clamp(s), () => joined(x, HEART, 260, 1, t, 1.6)); },
  scene(photos, T) {
    const far = sheet(W, H, x => sky(x, W, H, 230)), pos = i => [i * 900, Math.sin(i * 2.4) * 520], cards = photos.map(p => { const [a, b] = shape(p, 700, 900); return sheet(a + 24, b + 24, (x, w, h) => { x.fillStyle = GOLD; x.fillRect(0, 0, w, h); at(x, w / 2, h / 2, 0, 1, () => pane(x, a, b, 0, p)); }); });
    return (x, t) => { let v = -1; for (let i = 0; i <= photos.length; i++) v += smooth((t - T.start - i * T.each + .6) / 1.1); const i0 = Math.floor(v), f = v - i0, [a, b] = pos(i0), [c, d] = pos(i0 + 1), X = a + (c - a) * f, Y = b + (d - b) * f; for (const k of [0, 1]) x.drawImage(far, -(((X * .25) % W + W) % W) + k * W, 0);
      x.save(); x.translate(C - X, 930 - Y); x.strokeStyle = 'rgba(232,213,163,.75)'; x.lineWidth = 5; x.beginPath(); for (let i = -1; i <= Math.min(photos.length, i0); i++) x.lineTo(...pos(i)); x.lineTo(X, Y); x.stroke(); cards.forEach((q, i) => { if (Math.abs(i - v) > 1.7) return; const [a, b] = pos(i); at(x, a, b, i % 2 ? .035 : -.035, .82 + .18 * clamp(1 - Math.abs(i - v)), () => { shadow(x, q.width, q.height, .4); middle(x, q); for (const [r, s] of [[-1, -1], [1, 1]]) at(x, r * q.width / 2, s * q.height / 2, t * .5, 1 + Math.sin(t * 3 + i) * .12, () => { dot(x, 46, 'rgba(255,249,232,.2)'); spark(x, 58); }); }); }); x.restore(); };
  }
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { const u = w / 1080; sky(x, w, h); at(x, w / 2, h * .4, 0, 1, () => { chart(x, w * .465, .2, u); }); slab(x, 0, 0, 0, 0, 0); invite(x, w, h, links, { hot: GOLD, ...fine, size: .135, top: .19, room: .42, max: .66, y: .745, q: .22 }); for (const k of [-1, 1]) at(x, w / 2 + k * w * .31, h * .81, 0, 1, () => joined(x, HEART, w * .085, 1, 0, u * .7)); },
  sign(x, w, h, links) { const u = w / 1080; sky(x, w, h, 230); for (let i = 0; i < 7; i++) { const a = Math.PI + (i + .5) * Math.PI / 7; at(x, w / 2 + Math.cos(a) * w * .38, h * .33 + Math.sin(a) * h * .25, 0, i > 3 ? -1 : 1, () => moon(x, w * (i === 3 ? .075 : .05), 1 - Math.abs(i - 3) * .27), 1); } signed(x, w, h, links, { hot: GOLD, ...fine, size: .16, top: .22, room: .38, max: .8, box: [.1, .68, .8], q: .26, head: .062, paint: (l, t, a, b) => slab(x, l, t, a, b, 30 * u, 'rgba(18,26,60,.9)', GOLD, 5 * u) }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; sky(x, w, h, 90); slab(x, w * .06, h * .045, w * .88, h * .91, 34 * u, null, GOLD, 4 * u); at(x, w / 2, h * .13, 0, 1, () => joined(x, HEART, w * .075, 1, 0, u * .65)); tablecard(x, w, h, url, head, hint, { hot: GOLD, ...fine, top: .25, code: .335, q: .46 }); }
};

// ---------- seat finder: look through the telescope ----------
const scope = () => svg('pic scope', `<svg viewBox="0 0 340 230"><g class="twinkle">${Array.from({ length: 16 }, (_, i) => `<circle style="--i:${i}" cx="${20 + (i * 83) % 300}" cy="${10 + (i * 47) % 110}" r="${1.5 + i % 3}"/>`).join('')}</g><path class="legs" d="M170 150L120 226M170 150L220 226M170 150V226"/><g class="tube"><path class="long" d="M92 118h112v36H92Z"/><path class="wide" d="M204 110h52v52h-52Z"/><path class="eye" d="M70 126h22v20H70Z"/><path class="band" d="M112 118v36M190 118v36"/></g></svg>`);
export const seat = finder(scope, found('seen', n => `There you are, ${n}`, (table, rest) => [box('moon', ...table), ...rest], 'Under the same sky as'));

// ---------- photo wall: joined like a constellation ----------
export const wall = hung('starred', () => '<svg class="link" viewBox="0 0 40 60" aria-hidden="true"><path d="M20 0V60"/><path class="s" d="M20 18l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z"/></svg>', .5);

// ---------- gift registry: phases of the moon ----------
export const gifts = tabbed('phases', i => `<circle class="night" cx="60" cy="54" r="42"/><path class="light" d="${['M60 12a42 42 0 0 1 0 84a42 42 0 0 1 0-84Z', 'M60 12a42 42 0 0 1 0 84a22 42 0 0 0 0-84Z', 'M60 12a42 42 0 0 1 0 84Z'][i % 3]}"/><circle class="halo" cx="60" cy="54" r="49"/>`);
