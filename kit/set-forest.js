// The Enchanted forest collection. A jar of fireflies, an archway of old trees, a door in a trunk, a ring of
// toadstools, photos kept in glass jars, potion bottles and a walk through the woods.
import { K, make } from './lib.js';
import { mix, words, dot, leaf, ease, clamp } from './art.js';
import { W, H, P, cover, show } from './video.js';
import { at, sheet, middle, shape, smooth, back, WORDS } from './thanks.js';
import { code, para } from './print.js';
import { C, TAU, whom, spot, put, wash, slab, path, stack, inviting, welcoming, reply, scan, POINT, line, seated, lines3, FIELD, timing, turn, ending } from './set.js';

const GLOW = P.me, NIGHT = P.bg, INK = P.ink, DEEP = mix(P.bg, '#020A08', .55), MIST = mix(P.bg, '#CFE8D0', .3), MOSS = mix(P.bg, '#9CCB7A', .5), BARK = mix('#4A3526', P.bg, .25), CAP = '#C9503F', WHITE = '#FFFFFF';
await document.fonts.load(`italic 400 40px ${P.display}`, 'ABCabc123&').catch(() => {});
const tale = { family: P.display, weight: 400 };

// ---------- drawings ----------
const spark = sheet(128, 128, x => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, '#FFFBE0'); g.addColorStop(.16, GLOW); g.addColorStop(.3, GLOW + '66'); g.addColorStop(1, GLOW + '00'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
const fly = (x, a, b, r, k = 1) => { x.globalAlpha = clamp(k); x.drawImage(spark, a - r, b - r, r * 2, r * 2); x.globalAlpha = 1; };
function halo(x, a, b, r, k = .5) { const g = x.createRadialGradient(a, b, 0, a, b, r); g.addColorStop(0, GLOW + Math.round(k * 255).toString(16).padStart(2, '0')); g.addColorStop(1, GLOW + '00'); x.fillStyle = g; x.fillRect(a - r, b - r, r * 2, r * 2); }
function toadstool(x, s, cap = CAP, lit = 0) { x.save(); x.scale(s, s); if (lit) halo(x, 0, -80, 220, lit); x.fillStyle = '#F2E6CC'; x.beginPath(); x.moveTo(-22, 0); x.quadraticCurveTo(-12, -50, -20, -92); x.lineTo(20, -92); x.quadraticCurveTo(12, -50, 24, 0); x.fill(); x.fillStyle = '#D9C6A0'; x.beginPath(); x.ellipse(0, -90, 58, 14, 0, 0, TAU); x.fill(); x.fillStyle = cap; x.beginPath(); x.moveTo(-86, -88); x.bezierCurveTo(-80, -190, 80, -190, 86, -88); x.quadraticCurveTo(0, -64, -86, -88); x.fill(); for (const [a, b, r] of [[-44, -108, 11], [-14, -140, 13], [30, -118, 12], [58, -96, 7], [6, -98, 7]]) at(x, a, b, 0, 1, () => dot(x, r, '#FFF6E0')); x.restore(); }
function fern(x, len, c) { x.strokeStyle = c; x.lineWidth = 5; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(len * .5, -len * .12, len, len * .1); x.stroke(); for (let i = 1; i < 14; i++) { const t = i / 14, a = len * t, b = -len * .24 * t * (1 - t) + len * .1 * t * t; for (const d of [-1, 1]) at(x, a, b, d * (1.1 - t * .4), 1 - t * .7, () => leaf(x, len * .24, len * .035, c)); } }
function trunk(x, a, w, h, c, i = 0, lean = 0) {   // an old tree; its branches reach over the top
  const dir = lean || 1; x.fillStyle = c; x.beginPath(); x.moveTo(a - w * 1.1, h); x.quadraticCurveTo(a - w * .5, h * .9, a - w * .5, h * .55); x.bezierCurveTo(a - w * .55, h * .3, a - w * .35 + dir * w * .2, h * .15, a + dir * w * .3, -10); x.lineTo(a + dir * w * 1.5, -10); x.bezierCurveTo(a + w * .55 + dir * w * .1, h * .15, a + w * .4, h * .3, a + w * .5, h * .55); x.quadraticCurveTo(a + w * .55, h * .9, a + w * 1.2, h); x.fill();
  x.strokeStyle = c; x.lineCap = 'round'; for (const [y, l, k] of [[.2, 3.2, .3], [.3, 2.3, .2], [.12, 2.6, .24]]) { x.lineWidth = w * k; x.beginPath(); x.moveTo(a + dir * w * .2, h * y); x.quadraticCurveTo(a + dir * w * l * .5, h * (y - .1), a + dir * w * l, h * (y - .07 + spot(i, y * 9) * .05)); x.stroke(); }
}
const leaves = (x, spots, c, r) => spots.forEach(([a, b], i) => at(x, a, b, spot(i, 7.1) * TAU, .7 + spot(i, 3.3) * .6, () => leaf(x, r, r * .32, i % 3 ? c : mix(c, WHITE, .12))));
function wood(x, w, h, u, light = .42) {   // the forest at night, with a clearing in the middle
  wash(x, w, h, mix(NIGHT, MIST, .3), mix(NIGHT, MIST, .55), NIGHT, DEEP); halo(x, w / 2, h * light, w * .85, .34); [[.24, .05, .32], [.74, .045, .32], [.4, .025, .18], [.62, .03, .2]].forEach(([a, k, m], i) => trunk(x, w * a, w * k, h * .9, mix(NIGHT, MIST, m), i, i % 2 ? -1 : 1)); wash2(x, w, h);
}
function wash2(x, w, h) { const g = x.createLinearGradient(0, h * .6, 0, h); g.addColorStop(0, DEEP + '00'); g.addColorStop(1, DEEP); x.fillStyle = g; x.fillRect(0, h * .6, w, h * .4); }
function archway(x, w, h, u) {   // two old trees lean together over the clearing
  trunk(x, w * .02, w * .11, h, DEEP, 1, 1); trunk(x, w * .98, w * .11, h, DEEP, 2, -1);
  leaves(x, Array.from({ length: 110 }, (_, i) => { const t = i / 109, d = Math.abs(t - .5) * 2; return [w * t, h * (.012 + .075 * d * d) + spot(i, 5.9) * h * (.04 + d * .04)]; }), mix(DEEP, MOSS, .28), 74 * u); leaves(x, Array.from({ length: 60 }, (_, i) => [w * (i % 2 ? 1 - spot(i, 2.7) * .12 : spot(i, 2.7) * .12), h * (.1 + spot(i, 8.9) * .22)]), mix(DEEP, MOSS, .42), 58 * u);
  for (const [a, l] of [[.14, .2], [.24, .13], [.8, .15], [.88, .23]]) { x.strokeStyle = mix(DEEP, MOSS, .45); x.lineWidth = 4 * u; x.beginPath(); x.moveTo(a * w, h * .04); x.quadraticCurveTo((a + .015) * w, h * l * .6, a * w, h * l); x.stroke(); for (let i = 1; i < 8; i++) at(x, a * w + Math.sin(i) * 5 * u, h * (.04 + (l - .04) * i / 8), i % 2 ? .5 : 2.6, u, () => leaf(x, 34, 11, mix(DEEP, MOSS, .5))); }
}
function floor(x, w, h, u) { x.fillStyle = mix(DEEP, MOSS, .16); x.beginPath(); x.moveTo(0, h * .955); x.quadraticCurveTo(w * .3, h * .925, w * .55, h * .95); x.quadraticCurveTo(w * .8, h * .975, w, h * .94); x.lineTo(w, h); x.lineTo(0, h); x.fill(); for (const [a, r, l] of [[.0, -.7, 250], [.0, -.25, 220], [1, -2.44, 250], [1, -2.9, 220], [.17, -1.1, 150], [.84, -2, 150]]) at(x, a * w, h * .975, r, u, () => fern(x, l, mix(DEEP, MOSS, .55))); for (const [a, s, c] of [[.11, .95, CAP], [.2, .6, CAP], [.89, 1, '#D98B3E'], [.79, .62, CAP]]) at(x, a * w, h * .975, 0, u, () => toadstool(x, s, c, .3)); }

// ---------- save the date: fireflies let out of a jar ----------
function jar(x, lid = 0) {   // around its middle, about 420 wide and 560 tall
  x.save(); const body = () => { x.beginPath(); x.moveTo(-130, -210); x.lineTo(130, -210); x.bezierCurveTo(140, -160, 205, -150, 205, -70); x.lineTo(205, 220); x.quadraticCurveTo(205, 275, 150, 275); x.lineTo(-150, 275); x.quadraticCurveTo(-205, 275, -205, 220); x.lineTo(-205, -70); x.bezierCurveTo(-205, -150, -140, -160, -130, -210); x.closePath(); }; body(); x.fillStyle = 'rgba(220,245,230,.13)'; x.fill(); x.strokeStyle = 'rgba(230,250,238,.75)'; x.lineWidth = 7; x.stroke(); x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 14; x.lineCap = 'round'; x.beginPath(); x.moveTo(-165, -50); x.lineTo(-165, 170); x.stroke(); slab(x, -140, -236, 280, 34, 12, 'rgba(230,250,238,.35)');
  at(x, lid * 330, -262 - Math.sin(clamp(lid) * Math.PI) * 300 + lid * lid * 900, lid * 4, 1, () => { slab(x, -150, -30, 300, 62, 12, '#B98F3E'); slab(x, -150, -30, 300, 18, 9, '#E3C06A'); }); x.restore();
}
export function save(photo) {
  const behind = sheet(W, H, x => { wood(x, W, H, 1); archway(x, W, H, 1); floor(x, W, H, 1); }), N = 54, ring1 = i => { const a = i * TAU / N - Math.PI / 2; return [C + Math.cos(a) * 385, 940 + Math.sin(a) * 640]; };
  return {
    seconds: 15, music: 15, poster: 11.5, still: 11.5, draw(x, t) {
      x.drawImage(behind, 0, 0); const pop = 2.7, lid = clamp((t - pop) / 1.1), gone = smooth((t - 4.4) / .8), a = d => ease((t - d) / .8), intro = 1 - clamp((t - 4.2) / .5);
      if (gone < 1) { x.save(); x.globalAlpha = 1 - gone; put(x, 'Save the date', 720, 104, { ...tale, colour: GLOW, alpha: a(.5) * intro }); x.globalAlpha = 1 - gone; halo(x, C, 1330, 460, .3 * (1 - gone)); at(x, C, 1330 + gone * 200, t < pop ? Math.sin(t * 16) * .02 * clamp(t - 1.6) : 0, 1, () => jar(x, lid)); x.restore(); }
      for (let i = 0; i < N; i++) {   // from the jar to the ring around the words
        const s = smooth((t - pop - .25 - (i * 7 % N) * .035) / 1.8), [ea, eb] = ring1(i), ja = C + (spot(i, 3.1) - .5) * 300 + Math.sin(t * 2 + i) * 22, jb = 1200 + spot(i, 6.7) * 330 + Math.cos(t * 1.7 + i * 2) * 22, curl = Math.sin(s * Math.PI) * (i % 2 ? 260 : -260), fa = ja + (ea - ja) * s + curl + Math.sin(t * 1.3 + i) * 13 * s, fb = jb + (eb - jb) * s - Math.sin(s * Math.PI) * 220 + Math.cos(t * 1.1 + i * 2) * 13 * s; fly(x, fa, fb, 30 + i % 4 * 9, .55 + .45 * Math.sin(t * 3 + i * 1.9));
      }
      let top = 470; if (photo && t > 4.6) { const arch = new Path2D(); arch.moveTo(C - 160, 730); arch.lineTo(C - 160, 550); arch.arc(C, 550, 160, Math.PI, 0); arch.lineTo(C + 160, 730); arch.closePath(); x.save(); x.save(); x.clip(arch); cover(x, photo, 1.03, a(4.8), [C - 160, 390, 320, 340]); x.restore(); x.globalAlpha = a(4.8); x.strokeStyle = GLOW; x.lineWidth = 7; x.stroke(arch); x.restore(); top = 760; }
      stack(x, [!photo && { text: 'Save the date', size: 58, colour: INK, ...tale, italic: true }, { text: whom(), name: 1, size: 150, colour: GLOW, ...tale }, { text: K.words.video, size: 60, colour: INK, ...tale, italic: true, gap: .9 }, { text: K.dateLong, size: 104, colour: GLOW, ...tale }, { text: K.day, size: 50, colour: INK, gap: .9 }, { text: K.place || 'Venue to follow', size: 56, weight: 700, colour: INK, wrap: 1 }, { text: 'Formal invitation to follow', size: 40, colour: P.mute }], { top, room: (photo ? 1410 : 1420) - top, max: 640, centre: 1, alpha: i => a(5 + i * .45) });
    }
  };
}

// ---------- thank-you: a walk through the woods ----------
export const thanks = {
  id: 'woods', name: 'A walk in the woods', about: 'You walk down a firefly path at night, and your photos hang between the trees. Made for Enchanted forest.', fields: FIELD,
  make(photos, { message }) {
    const T = timing(photos.length, 3.4, 6.4, 2.4), bye = ending(message, { weight: 400, w: 760 }), n = photos.length, HY = 860;
    const far = sheet(W, H, x => { wash(x, W, H, DEEP, mix(NIGHT, MIST, .5), mix(NIGHT, MIST, .3), DEEP); halo(x, C, HY - 60, 760, .5); at(x, C, 420, 0, 1, () => { halo(x, 0, 0, 300, .5); dot(x, 92, '#FFF6D2'); }); path(x, [[C - 30, HY + 90], [C + 30, HY + 90], [W * .95, H], [W * .05, H]], mix(NIGHT, GLOW, .2)); });
    const frames = photos.map((p, i) => { const [a, b] = shape(p, 700, 920); return sheet(a + 200, b + 260, (x, w, h) => { const l = 100, t = 150; x.strokeStyle = '#A98A5C'; x.lineWidth = 6; x.beginPath(); for (const d of [0, 1]) { x.moveTo(l + 40 + d * (a - 80), 0); x.lineTo(l + 40 + d * (a - 80), t); } x.stroke(); cover(x, p, 1, 1, [l, t, a, b]); x.strokeStyle = '#6B4B2E'; x.lineWidth = 26; x.lineCap = 'round'; for (const [q, r, s, v] of [[l - 34, t, l + a + 34, t - 6], [l - 34, t + b + 6, l + a + 34, t + b], [l, t - 34, l - 4, t + b + 34], [l + a, t - 34, l + a + 6, t + b + 34]]) { x.beginPath(); x.moveTo(q, r); x.lineTo(s, v); x.stroke(); } x.strokeStyle = 'rgba(255,230,180,.25)'; x.lineWidth = 5; x.strokeRect(l - 4, t - 5, a + 8, b + 8); for (const [q, r] of [[l, t], [l + a, t + b]]) for (let k = 0; k < 9; k++) at(x, q, r, k * .7 + i, 1, () => leaf(x, 60 + k % 3 * 16, 19, k % 2 ? MOSS : mix(MOSS, NIGHT, .4))); for (const [q, r] of [[l + 14, t + 12], [l + a - 12, t + b - 10]]) at(x, q, r, i, 1, () => { for (let k = 0; k < 6; k++) at(x, 0, 0, k * TAU / 6, 1, () => leaf(x, 34, 11, WHITE)); dot(x, 9, GLOW); }); }); });
    const trees = [0, 1, 2].map(i => sheet(760, 2300, x => { const c = mix(DEEP, NIGHT, .35 + i * .2); x.translate(120, 800); x.save(); x.translate(0, -800); trunk(x, 250, 150, 2300, c, i, i % 2 ? 1 : -1); leaves(x, Array.from({ length: 130 }, (_, k) => [250 + (spot(k, 3.7) - .5) * 700, 230 + (spot(k, 8.3) - .5) * 460]), mix(DEEP, MOSS, .3), 74); x.globalCompositeOperation = 'destination-out'; const g = x.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(-120, 0, 760, 420); x.restore(); x.strokeStyle = mix(c, '#000000', .3); x.lineWidth = 7; for (let k = 0; k < 6; k++) { x.beginPath(); x.moveTo(190 + k * 24, 500 + spot(k, i + 2) * 500); x.quadraticCurveTo(180 + k * 28, 800, 180 + k * 26, 1250); x.stroke(); } at(x, 110, 1490, 0, 1, () => toadstool(x, .8, i % 2 ? CAP : '#D98B3E')); at(x, 380, 1490, -.6, 1, () => fern(x, 170, mix(DEEP, MOSS, .5))); }));
    return {
      seconds: T.seconds, poster: 2.4, draw(x, t) {
        let cam = -1; for (let i = 0; i < n + 1; i++) cam += smooth((t - T.start - i * T.each + .6) / 1.2) * (i ? 1 : 2); cam += t * .012; x.drawImage(far, 0, 0);
        const things = []; for (let i = 0; i < n; i++) things.push([i + 1, i, 0]); for (let k = 0; k < (n + 5) * 2; k++) things.push([k * .5 + .3, k, 1]); things.sort((a, b) => b[0] - a[0]);
        for (const [z, i, tree] of things) {
          const d = z - cam; if (d > 4.2 || d < -.62) continue; const s = 1 / (1 + d * 1.35), a = clamp((4.2 - d) / 1.2) * (tree ? clamp((d + .62) * 5) : clamp((d + .3) * 4.5) * clamp((1.75 - d) * 2.5)); if (a <= 0) continue; x.save(); x.globalAlpha = a;
          if (tree) { const side = i % 2 ? 1 : -1, px = C + side * (640 + spot(i, 4.4) * 160) * s, im = trees[i % 3]; at(x, px, HY + 1010 * s, 0, s * 1.15, () => { x.scale(side, 1); x.drawImage(im, -380, -2290); }); }
          else { const im = frames[i], q = Math.min(1, s), side = d > .2 ? (i % 2 ? 1 : -1) * Math.min(1, (d - .2) * 1.4) * 90 : 0; at(x, C + side, HY - 20 + (d > 0 ? 0 : d * 200), Math.sin(t * 1.2 + i) * .014, d < 0 ? s : q, () => middle(x, im)); }
          x.restore();
        }
        for (let i = 0; i < 46; i++) { const z = (spot(i, 2.9) * 3 - cam * 1.2) % 3, d = z < 0 ? z + 3 : z, s = 1 / (.4 + d); fly(x, C + (spot(i, 5.1) - .5) * 1500 * s + Math.sin(t + i) * 26, HY + (spot(i, 8.7) - .42) * 1250 * s + Math.cos(t * .8 + i) * 26, 20 * s + 12, (.5 + .5 * Math.sin(t * 2.4 + i * 1.7)) * clamp((3 - d) * 1.5)); }
        const o = show(t, .5, T.start - .1, .5); if (o > 0) { put(x, WORDS.thanks, 840, 132, { ...tale, colour: GLOW, alpha: o }); put(x, WORDS.celebrating, 940, 58, { colour: INK, alpha: o }); }
        if (t > T.last) { x.save(); x.globalAlpha = .62 * ease((t - T.last - .2) / .8); x.fillStyle = DEEP; x.fillRect(0, 0, W, H); x.restore(); bye(x, t - T.last - .5, { y: 920, ink: INK, hot: GLOW, soft: P.mute }); for (let i = 0; i < 30; i++) { const k = i * TAU / 30; fly(x, C + Math.cos(k) * 470 + Math.sin(t + i) * 14, 920 + Math.sin(k) * 620 + Math.cos(t + i * 2) * 14, 32 + i % 3 * 9, ease((t - T.last - 1) / 1) * (.55 + .45 * Math.sin(t * 3 + i * 2))); } }
      }
    };
  }
};

// ---------- the printed pieces ----------
const lights = (x, w, h, n, u) => { for (let i = 0; i < n; i++) fly(x, w * (.08 + spot(i, 12.3) * .84), h * (.08 + spot(i, 77.1) * .84), (22 + i % 4 * 12) * u, .5 + spot(i, 3) * .5); };
export const print = {
  card(x, w, h, links) {   // an archway into the woods
    const u = w / 1080, c = w / 2, q = w * .25; wood(x, w, h, u, .4); archway(x, w, h, u); lights(x, w, h, 26, u); floor(x, w, h, u); stack(x, inviting(w, { hot: GLOW, ink: INK, soft: P.mute, weight: 400, size: .125 }), { cx: c, top: h * .175, room: h * .47, max: w * .7, centre: 1 });
    halo(x, c, h * .78, w * .32, .5); slab(x, c - q / 2 - 16 * u, h * .675 - 16 * u, q + 32 * u, q + 32 * u, 30 * u, WHITE, GLOW, 7 * u); code(x, links.rsvp, c, h * .675, q); words(x, reply(), { cx: c, y: h * .675 + q + w * .07, size: w * .036, family: P.body, weight: 700, colour: INK, max: w * .54 });
  },
  sign(x, w, h, links) {   // a door in the oldest tree
    const u = w / 1080, c = w / 2, { url, says } = scan(links); wood(x, w, h, u, .3); lights(x, w, h, 30, u); const g = x.createLinearGradient(w * .06, 0, w * .94, 0); g.addColorStop(0, mix(BARK, '#000000', .45)); g.addColorStop(.35, mix(BARK, '#A07A50', .35)); g.addColorStop(1, mix(BARK, '#000000', .5)); x.fillStyle = g; x.beginPath(); x.moveTo(-w * .05, h); x.quadraticCurveTo(w * .1, h * .9, w * .09, h * .6); x.bezierCurveTo(w * .08, h * .35, w * .03, h * .2, -w * .05, h * .04); x.lineTo(w * .16, 0); x.lineTo(w * .84, 0); x.lineTo(w * 1.05, h * .04); x.bezierCurveTo(w * .97, h * .2, w * .92, h * .35, w * .91, h * .6); x.quadraticCurveTo(w * .9, h * .9, w * 1.05, h); x.fill();
    x.strokeStyle = 'rgba(0,0,0,.22)'; x.lineWidth = 6 * u; for (let i = 0; i < 16; i++) { const a = w * (.12 + i * .05); x.beginPath(); x.moveTo(a, 0); x.bezierCurveTo(a + (spot(i, 2) - .5) * w * .08, h * .3, a + (spot(i, 5) - .5) * w * .08, h * .7, a + (a - c) * .12, h); x.stroke(); }
    const hy = h * .31, rx = w * .37, ry = h * .24; x.beginPath(); x.ellipse(c, hy, rx * 1.09, ry * 1.08, 0, 0, TAU); x.fillStyle = mix(BARK, '#D9B27C', .5); x.fill(); x.save(); x.beginPath(); x.ellipse(c, hy, rx, ry, 0, 0, TAU); x.fillStyle = DEEP; x.fill(); x.clip(); halo(x, c, hy, rx * 1.25, .42); x.restore(); stack(x, welcoming(w, { hot: GLOW, ink: INK, soft: INK, weight: 400, size: .135 }), { cx: c, top: hy - ry * .66, room: ry * 1.32, max: rx * 1.6, centre: 1 });
    const q = w * .245, dw = q + w * .2, dt = h * .6; x.beginPath(); x.moveTo(c - dw / 2, h * .97); x.lineTo(c - dw / 2, dt + dw * .32); x.ellipse(c, dt + dw * .32, dw / 2, dw * .32, 0, Math.PI, 0); x.lineTo(c + dw / 2, h * .97); x.closePath(); x.fillStyle = '#8A5A34'; x.fill(); x.strokeStyle = '#3B2616'; x.lineWidth = 14 * u; x.stroke(); x.save(); x.clip(); x.strokeStyle = 'rgba(0,0,0,.25)'; x.lineWidth = 4 * u; for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(c - dw / 2 + dw * i / 6, dt); x.lineTo(c - dw / 2 + dw * i / 6, h); x.stroke(); } x.restore(); code(x, url, c, dt + w * .1, q); at(x, c + dw * .4, h * .8, 0, 1, () => dot(x, 12 * u, '#E3C06A')); stack(x, [{ text: says, size: w * .044, wrap: 1, colour: '#FFF3D6', ...tale }, { text: POINT, size: w * .023, wrap: 1, colour: '#FFF3D6' }], { cx: c, top: dt + w * .105 + q, room: h * .935 - dt - w * .105 - q, max: dw * .84, centre: 1 });
    for (const d of [-1, 1]) at(x, c + d * w * .33, h * .72, 0, u, () => { x.strokeStyle = '#2A1C10'; x.lineWidth = 9; x.beginPath(); x.moveTo(0, -120); x.lineTo(0, -60); x.stroke(); halo(x, 0, 0, 190, .6); slab(x, -36, -60, 72, 100, 12, GLOW, '#2A1C10', 9); }); leaves(x, Array.from({ length: 90 }, (_, i) => [w * i / 89, spot(i, 5.9) * h * .045]), mix(DEEP, MOSS, .5), 80 * u); floor(x, w, h, u);
  },
  four(x, w, h, url, head, hint) { const u = w / 1080, c = w / 2, q = w * .42; wood(x, w, h, u); archway(x, w, h, u); lights(x, w, h, 16, u * 1.4); floor(x, w, h, u); para(x, head, c, h * .25, w * .088, w * .64, { ...tale, colour: GLOW }); slab(x, c - q / 2 - 16 * u, h * .37 - 16 * u, q + 32 * u, q + 32 * u, 30 * u, WHITE, GLOW, 7 * u); code(x, url, c, h * .37, q); words(x, hint, { cx: c, y: h * .75, size: w * .04, family: P.body, weight: 700, colour: INK, max: w * .72 }); words(x, K.couple, { cx: c, y: h * .83, size: w * .065, ...tale, colour: GLOW, max: w * .56 }); }
};

// ---------- seat finder: the toadstool that lights up ----------
const SHROOM = (c = '') => `<svg class="shroom ${c}" viewBox="0 0 120 110" aria-hidden="true"><path class="stalk" d="M46 108Q53 82 47 58H73Q67 82 76 108Z"/><path class="gill" d="M20 60Q60 78 100 60L92 52H28Z"/><path class="cap" d="M8 60C12-8 108-8 112 60Q60 42 8 60Z"/><g class="spots"><circle cx="34" cy="34" r="7"/><circle cx="58" cy="17" r="8"/><circle cx="84" cy="32" r="8"/><circle cx="58" cy="38" r="4"/><circle cx="101" cy="50" r="4"/><circle cx="20" cy="49" r="4"/></g></svg>`;
const grove = (n = 7) => { const el = make('div', { className: 'grove', 'aria-hidden': 'true' }); el.innerHTML = Array.from({ length: n }, (_, i) => { const a = i * TAU / n - Math.PI / 2; return `<span style="left:${50 + Math.cos(a) * 38}%;top:${50 + Math.sin(a) * 34}%;--i:${i};z-index:${Math.round(50 + Math.sin(a) * 34)}">${SHROOM()}</span>`; }).join('') + '<b></b><b></b><b></b><b></b><b></b>'; return el; };
export const seat = {
  before: () => grove(), looking(out) { const g = grove(); g.classList.add('hunt'); out.replaceChildren(g); },
  show(d) { const { number, group } = seated(d), big = make('div', { className: 'mine' }); big.innerHTML = SHROOM('lit'); big.append(make('p', { className: number ? 'table' : 'table long' }, number && make('small', { textContent: 'Table' }), d.table)); big.insertAdjacentHTML('beforeend', '<b></b><b></b><b></b><b></b><b></b><b></b>'); return make('div', { className: 'glade' }, line(`This way, ${d.name}`, 'hail'), big, make('div', { className: 'path' }, ...lines3(d, group))); }
};

// ---------- photo wall: photos kept in glass jars ----------
export function wall(photos, card) {
  const n = innerWidth > 640 ? 3 : 2, cols = Array.from({ length: n }, (_, i) => ({ el: make('div'), h: i % 2 * .15 }));
  for (const p of photos) { const c = cols.reduce((a, b) => b.h < a.h - .01 ? b : a), f = card(p), b = f.querySelector('button'), m = make('div', { className: 'jar' }); c.h += p.h / p.w + .65; b.before(m); m.append(make('i', { className: 'lid' }), b, make('i', { className: 'glint' }), make('i', { className: 'fly' }), make('i', { className: 'fly' })); c.el.append(f); }
  return cols.map(c => c.el);
}

// ---------- gift registry: a potion for each account ----------
const FLASKS = ['M40 8H60V34C60 40 84 54 84 78A34 30 0 0 1 16 78C16 54 40 40 40 34Z', 'M40 8H60V36L86 96Q88 106 78 106H22Q12 106 14 96L40 36Z', 'M40 8H60V32Q78 36 78 50V94Q78 106 66 106H34Q22 106 22 94V50Q22 36 40 32Z'];
export function gifts(items, tabs, box) { [...tabs.children].forEach((b, i) => { const d = FLASKS[i % 3], id = 'f' + i; b.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 100 112" aria-hidden="true"><defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><path class="glass" d="${d}"/><g clip-path="url(#${id})"><path class="brew" d="M0 62Q25 54 50 62T100 62V112H0Z"/><circle class="fizz" cx="42" cy="84" r="4"/><circle class="fizz" cx="58" cy="94" r="3"/><circle class="fizz" cx="52" cy="76" r="2.5"/></g><path class="rim" d="${d}"/><path class="cork" d="M41 0H59V12H41Z"/></svg>`); }); return make('div', { className: 'apothecary' }, tabs, box); }
