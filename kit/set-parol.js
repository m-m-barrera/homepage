// The Parol Night collection. A parol that lights up, a street of lanterns, an ornament with your table on it,
// photos wrapped as presents, aguinaldo envelopes and a calendar with a photo behind every door.
import { K, make } from './lib.js';
import { mix, words, dot, ring, star, ease, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, sheet, shape, smooth } from './thanks.js';
import { code } from './print.js';
import { wrap } from './ninong.js';
import { C, TAU, whom, spot, put, slab, path, stack, inviting, welcoming, reply, scan, POINT, line, seated, lines3, turn, beside, columns, svg, round, pane, story, tablecard, finder, place, tabbed } from './set.js';

const GREEN = P.bg, GOLD = P.me, RED = '#D9343F', CREAM = '#FFF4E0', PINE = '#1F5A45', AQUA = '#7BDFF2', LILAC = '#D9A7F0', LIGHTS = ['#FFF4B0', AQUA, '#FF9BA3', '#A8E6A1'], merry = { family: P.display, weight: 700 };

// ---------- drawings ----------
const eve = (x, w, h) => { const g = x.createRadialGradient(w / 2, h * .32, 0, w / 2, h * .32, h * .75); g.addColorStop(0, mix(GREEN, PINE, .9)); g.addColorStop(1, mix(GREEN, '#000000', .3)); x.fillStyle = g; x.fillRect(0, 0, w, h); };
const glow = (x, r, c, a) => { const [q, s, t] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), g = x.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, `rgba(${q},${s},${t},${a})`); g.addColorStop(1, `rgba(${q},${s},${t},0)`); x.fillStyle = g; x.fillRect(-r, -r, r * 2, r * 2); };
const lampOn = (i, t) => (i + Math.floor(t * 2.4)) % 3 !== 0;
function bulb(x, r, c, on) { if (on) glow(x, r * 3.2, c, .5); dot(x, r, on ? c : mix(GREEN, '#FFFFFF', .22)); }
// a parol r wide: lit goes from 0 to 1, from the middle out
function parol(x, r, lit = 1, t = 0, tails = true, core) {
  if (lit > .1) glow(x, r * 1.9, GOLD, .38 * lit); const pts = Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .46 : r; return [Math.cos(a) * q, Math.sin(a) * q]; }), off = mix(GREEN, '#FFFFFF', .12);
  if (tails) for (const i of [4, 6]) { const [a, b] = pts[i]; for (let k = -2; k < 3; k++) { x.strokeStyle = lit > .6 ? [RED, GOLD, CREAM][(k + 2) % 3] : off; x.lineWidth = r * .035; x.lineCap = 'round'; x.beginPath(); x.moveTo(a + k * r * .02, b); x.quadraticCurveTo(a + k * r * .07 + Math.sin(t * 1.6 + k) * r * .03, b + r * .3, a + k * r * .08 + Math.sin(t * 1.6 + k + 1) * r * .06, b + r * .62); x.stroke(); } }
  pts.forEach((p, i) => { const q = pts[(i + 1) % 10], on = lit > .45; path(x, [[0, 0], p, q], on ? (i % 2 ? RED : mix(RED, '#FFFFFF', .16)) : i % 2 ? off : mix(off, '#FFFFFF', .06), on ? GOLD : mix(off, '#FFFFFF', .2), r * .018); });
  for (let i = 0; i < 5; i++) at(x, 0, 0, i * TAU / 5, 1, () => path(x, [[0, -r * .8], [r * .1, -r * .42], [0, -r * .3], [-r * .1, -r * .42]], lit > .6 ? GOLD : off)); if (core) { dot(x, r * .43, lit > .3 ? GOLD : off); core(r * .38); } else { dot(x, r * .3, lit > .2 ? GOLD : off); for (let i = 0; i < 8; i++) at(x, 0, 0, i * TAU / 8, 1, () => { x.fillStyle = lit > .2 ? CREAM : mix(off, '#FFFFFF', .1); x.beginPath(); x.ellipse(0, -r * .16, r * .045, r * .11, 0, 0, TAU); x.fill(); }); }
  if (lit > .8) for (let i = 0; i < 10; i++) { const [a, b] = pts[i], k = i % 2 ? 1.14 : 1.09; at(x, a * k, b * k, 0, 1, () => bulb(x, r * .038, LIGHTS[i % 4], lampOn(i, t))); }
}
function strand(x, x1, y1, x2, y2, sag, n, r, t, u = 1) { x.strokeStyle = mix(GREEN, '#000000', .45); x.lineWidth = 5 * u; x.beginPath(); x.moveTo(x1, y1); x.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + sag * 2, x2, y2); x.stroke(); for (let i = 0; i <= n; i++) { const k = i / n, a = (1 - k) ** 2 * x1 + 2 * k * (1 - k) * (x1 + x2) / 2 + k * k * x2, b = (1 - k) ** 2 * y1 + 2 * k * (1 - k) * ((y1 + y2) / 2 + sag * 2) + k * k * y2; at(x, a, b + r, 0, 1, () => bulb(x, r, LIGHTS[i % 4], lampOn(i, t))); } }
const sprig = (x, s) => { for (const [a, l] of [[-.9, 1], [-.3, 1.15], [.3, 1.15], [.9, 1]]) at(x, 0, 0, a, s, () => { x.strokeStyle = '#2F7A5C'; x.lineWidth = 9; x.lineCap = 'round'; for (let k = 0; k < 7; k++) { const y = -20 - k * 22 * l, q = 34 - k * 3.4; x.beginPath(); x.moveTo(-q, y + 14); x.lineTo(0, y); x.lineTo(q, y + 14); x.stroke(); } }); for (const [a, b] of [[-16, 0], [16, 2], [0, 20]]) at(x, a * s, b * s, 0, s, () => { dot(x, 17, RED); at(x, -5, -6, 0, 1, () => dot(x, 5, '#FFB3B8')); }); };
const star5 = (x, r, c) => star(x, r, c, 5, .45);

// ---------- save the date: turn on the parol ----------
export function save(photo) {
  const sky = sheet(W, H, x => eve(x, W, H));
  return {
    seconds: 15, music: 15, poster: 11, still: 11, draw(x, t) {
      const on = clamp((t - 2) / 1.3), a = d => ease((t - d) / .7), sway = Math.sin(t * 1.3) * .03, r = photo ? 370 : 330; x.drawImage(sky, 0, 0); for (let i = 0; i < 40; i++) { x.save(); x.globalAlpha = .25 + .25 * Math.sin(t * 2 + i * 1.7); at(x, spot(i, 3.3) * W, spot(i, 7.9) * H, 0, 1, () => dot(x, 2 + i % 3, CREAM)); x.restore(); }
      strand(x, -20, 60, W + 20, 60, 60, 13, 13, t > 2 ? t : 0); at(x, C, 0, sway, 1, () => { x.strokeStyle = '#C9B48A'; x.lineWidth = 6; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 230); x.stroke(); at(x, 0, photo ? 560 : 540, 0, 1, () => parol(x, r, on, t, true, photo && (q => { if (on > .3) round(x, q, photo); else dot(x, q, mix(GREEN, '#FFFFFF', .2)); }))); });
      if (t < 2.4) put(x, 'Three, two, one…', 1360, 84, { ...merry, colour: CREAM, alpha: Math.min(ease(t / .5), 1 - clamp((t - 1.9) / .4)) }); if (t > 2.2) { const s = t - 2.2; if (s < 1) { x.save(); x.globalAlpha = 1 - s; at(x, C, 540, 0, 1, () => ring(x, r + s * 800, GOLD, 16)); x.restore(); } }
      stack(x, [{ text: 'Save the date', size: 62, colour: GOLD, ...merry, italic: true, weight: 500 }, { text: whom(), name: 1, size: 160, colour: CREAM, ...merry, lead: 1.05 }, { text: K.words.video, size: 58, colour: P.mute }, { text: K.dateLong, size: 104, colour: GOLD, ...merry }, { text: K.day, size: 50, colour: CREAM }, { text: K.place || 'Venue to follow', size: 56, weight: 700, colour: CREAM, wrap: 1 }, { text: 'Formal invitation to follow', size: 42, colour: P.mute }], { top: 1090, room: 720, max: 900, centre: 1, alpha: i => a(3.2 + i * .4) });
    }
  };
}

// ---------- thank-you: a door for every photo ----------
export const thanks = story('doors', 'Countdown calendar', 'A calendar with little doors. Each one opens, and there’s your photo. Made for Parol Night.', {
  look: { weight: 700, w: 760, h: 460, name: 108 }, words: { colour: GOLD, ...merry, ink: CREAM, size: 108, y: 900 }, last: { y: 1080, ink: CREAM, hot: GOLD, soft: P.mute },
  hello(x) { slab(x, 80, 660, 920, 470, 44, 'rgba(12,34,28,.94)', GOLD, 8); }, close(x, s, t) { x.globalAlpha = clamp(s); x.fillStyle = mix(GREEN, '#000000', .2); x.fillRect(0, 0, W, H); at(x, C, 340, Math.sin(t) * .04, clamp(s), () => parol(x, 210, 1, t)); },
  scene(photos, T) {
    const n = photos.length, cols = 4, rows = Math.max(5, Math.ceil(n / 4)), dw = 220, dh = Math.min(290, 1500 / rows - 24), gx = 250, gy = dh + 24, L = C - gx * 1.5, top = 960 - gy * (rows - 1) / 2, order = Array.from({ length: cols * rows }, (_, i) => i).sort((a, b) => spot(a + 3, 7.7) - spot(b + 3, 7.7)), pos = i => [L + order[i] % cols * gx, top + Math.floor(order[i] / cols) * gy];
    const door = (x, i, w = dw, h = dh) => { const c = [RED, PINE, GOLD, '#8E2F4C'][i % 4], k = Math.min(w / 220, h / 290); slab(x, -w / 2, -h / 2, w, h, 14 * k, c, 'rgba(255,244,224,.55)', 5 * k); at(x, 0, -h * .2, 0, k, () => [() => star5(x, 36, CREAM), () => { path(x, [[0, -46], [38, 32], [-38, 32]], '#7CC49A'); dot(x, 1, RED); }, () => { dot(x, 34, RED); }, () => { slab(x, -32, -22, 64, 54, 6, CREAM); x.fillStyle = RED; x.fillRect(-7, -22, 14, 54); x.fillRect(-32, -4, 64, 12); }][(i * 3) % 4]()); words(x, String(i + 1), { cx: 0, y: h * .3, size: 100 * k, ...merry, colour: c === GOLD ? GREEN : CREAM, max: w * .8 }); };
    const wallOf = sheet(W, H, x => { eve(x, W, H); strand(x, -20, 40, W + 20, 40, 40, 14, 12, 1); for (let i = 0; i < cols * rows; i++) { const [a, b] = pos(i); at(x, a, b, 0, 1, () => door(x, i)); } }), size = photos.map(p => shape(p, 800, 1120));
    return (x, t) => {
      let i = Math.floor((t - T.start) / T.each); i = Math.max(0, Math.min(n - 1, i)); const s = turn(t, T, i), zoom = smooth((s + .05) / .75) * (1 - smooth((s - T.each + .42) / .42)), [a, b] = pos(i), [w, h] = size[i], k = 1 + zoom * 2.6; x.save(); x.translate(C, 960); x.scale(k, k); x.translate(-(C + (a - C) * Math.min(1, zoom * 1.15)), -(960 + (b - 960) * Math.min(1, zoom * 1.15))); x.drawImage(wallOf, 0, 0); for (let j = 0; j < i; j++) { const [q, r] = pos(j); if (k > 1.6 && Math.hypot(q - a, r - b) > 420) continue; at(x, q, r, 0, 1, () => pane(x, dw, dh, 14, photos[j])); } x.restore();
      if (t > T.start - .1 && zoom > 0) { const open = smooth((s - .45) / .55) * (zoom > .02 ? 1 : 0), W0 = dw * k + (w - dw * k) * zoom, H0 = dh * k + (h - dh * k) * zoom, cx = C + (a - C) * (1 - zoom), cy = 960 + (b - 960) * (1 - zoom); x.save(); x.globalAlpha = Math.min(1, zoom * 5); slab(x, cx - W0 / 2 - 14, cy - H0 / 2 - 14, W0 + 28, H0 + 28, 26, CREAM); at(x, cx, cy, 0, 1, () => pane(x, W0, H0, 18, photos[i])); if (open < 1) { x.translate(cx - W0 / 2, cy); x.scale(Math.max(.001, Math.cos(open * Math.PI / 2)), 1); x.translate(W0 / 2, 0); door(x, i, W0, H0); } x.restore(); }
    };
  }
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { const u = w / 1080, c = w / 2, q = w * .25; eve(x, w, h); slab(x, w * .05, h * .036, w * .9, h * .928, 40 * u, null, GOLD, 5 * u); for (const k of [-1, 1]) at(x, c + k * w * .39, h * .895, k * -.7, u, () => sprig(x, .85)); x.strokeStyle = '#C9B48A'; x.lineWidth = 5 * u; x.beginPath(); x.moveTo(c, 0); x.lineTo(c, h * .1); x.stroke(); at(x, c, h * .165, 0, u, () => parol(x, 178, 1, 0)); stack(x, inviting(w, { hot: GOLD, ink: CREAM, soft: P.mute, ...merry, size: .12 }), { cx: c, top: h * .315, room: h * .375, max: w * .78, centre: 1 }); code(x, links.rsvp, c, h * .715, q); words(x, reply(), { cx: c, y: h * .715 + q + w * .06, size: w * .037, family: P.body, weight: 700, colour: GOLD, max: w * .6 }); },
  sign(x, w, h, links) {   // a street of lanterns
    const u = w / 1080, c = w / 2, { url, says } = scan(links); eve(x, w, h); for (const [y, s, n] of [[.02, 50, 12], [.075, 70, 10]]) strand(x, -10 * u, h * y, w + 10 * u, h * y, s * u, n, 13 * u, 1, u); for (const [a, b, r] of [[.14, .17, 96], [.5, .195, 130], [.86, .17, 96]]) { x.strokeStyle = '#C9B48A'; x.lineWidth = 4 * u; x.beginPath(); x.moveTo(w * a, h * .05); x.lineTo(w * a, h * b - r * .9 * u); x.stroke(); at(x, w * a, h * b, 0, u, () => parol(x, r, 1, a * 9)); }
    slab(x, w * .08, h * .33, w * .84, h * .34, 34 * u, CREAM, RED, 14 * u); slab(x, w * .105, h * .347, w * .79, h * .306, 22 * u, null, GOLD, 5 * u); stack(x, welcoming(w, { hot: RED, ink: '#24352E', soft: '#5B6A62', ...merry, size: .13 }), { cx: c, top: h * .36, room: h * .28, max: w * .7, centre: 1 }); for (const k of [-1, 1]) at(x, c + k * w * .415, h * .335, k * .6, u, () => sprig(x, .62));
    const q = w * .26; slab(x, w * .08, h * .71, w * .84, q + w * .08, 34 * u, CREAM, RED, 14 * u); beside(x, { url, head: says, hint: POINT, l: w * .125, t: h * .71 + w * .04, w: w * .755, q, size: w * .058, hot: RED, ink: '#24352E', family: P.display }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; eve(x, w, h); strand(x, 0, h * .015, w, h * .015, 40 * u, 9, 15 * u, 1, u); at(x, w / 2, h * .135, 0, u, () => parol(x, 118, 1, 0, false)); tablecard(x, w, h, url, head, hint, { hot: GOLD, ink: CREAM, top: .27, code: .355, q: .43, foot: .83, weight: 700 }); }
};

// ---------- seat finder: your ornament on the tree ----------
const BALLS = ['#D9343F', '#C48A1C', '#2C8FA3', '#8E4FA8'], SPOTS = [[170, 72, 0], [140, 112, 1], [198, 118, 2], [112, 160, 3], [168, 160, 0], [226, 166, 1], [92, 210, 2], [146, 212, 3], [204, 214, 0], [252, 212, 1]];
const tree = () => svg('pic tree', `<svg viewBox="0 0 340 280"><path class="trunk" d="M154 230h32v34h-32Z"/><path class="fir" d="M170 30L232 112H204L258 172H226L286 240H54L114 172H82L136 112H108Z"/><path class="top" d="M170 6l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2Z"/>${SPOTS.map(([a, b, c], i) => `<circle class="orb" style="--i:${i}" cx="${a}" cy="${b}" r="9" fill="${['#FF7C85', '#FFD166', '#7BDFF2', '#D9A7F0'][c]}"/>`).join('')}</svg>`);
export const seat = finder(tree, d => { const { nth, group } = seated(d, 'Celebrating with'); return make('div', { className: 'answer merry' }, line(`Merry Christmas, ${d.name}!`.replace('Merry Christmas', /christmas|pasko/i.test(K.words.video + K.words.sign.join('')) ? 'Merry Christmas' : 'Welcome'), 'hail'), make('div', { className: 'ball', style: `--b:${BALLS[nth % 4]}` }, make('i', { className: 'cap' }), make('div', { className: 'core' }, ...place(d))), make('div', { className: 'giftcard' }, ...lines3(d, group))); });

// ---------- photo wall: presents ----------
export const wall = (photos, card) => columns(photos, card, (m, i, p, f) => { f.classList.add('present'); m.insertAdjacentHTML('beforeend', '<svg class="tie" viewBox="0 0 120 60" aria-hidden="true"><path d="M60 34Q24-6 10 16T60 34Q96-6 110 16T60 34Z"/><path d="M58 32L34 58M62 32L86 58"/><circle cx="60" cy="32" r="8"/></svg>'); }, .5);

// ---------- gift registry: aguinaldo ----------
export const gifts = tabbed('ampao', () => '<g class="bill"><rect x="34" y="14" width="52" height="60" rx="4"/><circle cx="60" cy="34" r="9"/></g><path class="sleeve" d="M22 40H98V98Q98 104 92 104H28Q22 104 22 98Z"/><path class="fold" d="M22 40H98L60 66Z"/><path class="seal" d="M60 50l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1Z"/>');
