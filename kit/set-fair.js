// The Carnival collection. A strongman bell, an admit-one ticket, a big top, a Ferris wheel with your cabin,
// photos in rows of bulbs, popcorn boxes and a carousel.
import { K, make } from './lib.js';
import { mix, words, dot, ring, star, ease, clamp } from './art.js';
import { W, H, P, cover, show } from './video.js';
import { at, sheet, middle, shape, smooth, back, WORDS } from './thanks.js';
import { code, para, part } from './print.js';
import { C, TAU, whom, spot, put, wash, slab, path, stack, inviting, welcoming, reply, scan, POINT, line, seated, lines3, FIELD, timing, turn, ending } from './set.js';

const RED = P.me, CREAM = P.bg, INK = P.ink, SUN = '#FFC93C', BLUE = '#2459A9', TEAL = '#2BA8A0', WHITE = '#FFFFFF', DARK = mix(P.me, '#1A0508', .6), WOOD = '#8A4B2A', TOYS = [RED, SUN, BLUE, TEAL];
const loud = { family: P.display, weight: 400 };

// ---------- drawings ----------
function rays(x, a, b, r, n, c1, c2, r0 = 0) { x.fillStyle = c1; x.beginPath(); x.arc(a, b, r, 0, TAU); x.fill(); x.fillStyle = c2; for (let i = 0; i < n; i++) { x.beginPath(); x.moveTo(a, b); x.arc(a, b, r, r0 + i * TAU / n, r0 + (i + .5) * TAU / n); x.fill(); } }
function lamp(x, r, on) { if (on) { const g = x.createRadialGradient(0, 0, r * .5, 0, 0, r * 2.6); g.addColorStop(0, 'rgba(255,220,110,.75)'); g.addColorStop(1, 'rgba(255,220,110,0)'); x.fillStyle = g; x.fillRect(-r * 2.6, -r * 2.6, r * 5.2, r * 5.2); } dot(x, r, on ? '#FFF2B8' : '#E9B44A'); at(x, -r * .3, -r * .3, 0, 1, () => dot(x, r * .28, WHITE)); }
const chase = (x, points, r, t) => points.forEach(([a, b], i) => at(x, a, b, 0, 1, () => lamp(x, r, (i + Math.floor(t * 3)) % 3 !== 0)));
function around(l, t, w, h, gap) { const out = [], a = Math.round(w / gap), b = Math.round(h / gap); for (let i = 0; i < a; i++) out.push([l + w * i / a, t]); for (let i = 0; i < b; i++) out.push([l + w, t + h * i / b]); for (let i = 0; i < a; i++) out.push([l + w - w * i / a, t + h]); for (let i = 0; i < b; i++) out.push([l, t + h - h * i / b]); return out; }
function awning(x, w, y, tall, n, u, c1 = RED, c2 = WHITE) { const k = w / n; for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? c2 : c1; x.fillRect(i * k, y - 2, k + 1, tall); x.beginPath(); x.arc((i + .5) * k, y + tall - 3, k / 2, 0, Math.PI); x.fill(); } x.fillStyle = 'rgba(0,0,0,.12)'; x.fillRect(0, y + tall - 10 * u, w, 10 * u); }
function marquee(x, l, t, w, h, u, time, face = WHITE) { slab(x, l + 10 * u, t + 16 * u, w, h, 46 * u, 'rgba(43,45,66,.25)'); slab(x, l, t, w, h, 46 * u, RED); slab(x, l + 16 * u, t + 16 * u, w - 32 * u, h - 32 * u, 34 * u, null, SUN, 6 * u); slab(x, l + 58 * u, t + 58 * u, w - 116 * u, h - 116 * u, 20 * u, face); chase(x, around(l + 38 * u, t + 38 * u, w - 76 * u, h - 76 * u, 64 * u), 13 * u, time); }
const confetti = (x, t, n, from) => { for (let i = 0; i < n; i++) { const s = t - spot(i, 2.3) * .5; if (s < 0) continue; const a = -Math.PI / 2 + (spot(i, 6.1) - .5) * 2.6, v = 700 + spot(i, 9.7) * 900; at(x, C + Math.cos(a) * v * (1 - Math.exp(-s * 1.4)) * .9, from + Math.sin(a) * v * (1 - Math.exp(-s * 1.4)) + s * s * 190, s * 4 + i, 1, () => { x.fillStyle = TOYS[i % 4]; if (i % 3) x.fillRect(-15, -8, 30, 16); else dot(x, 11, TOYS[i % 4]); }); } };

// ---------- save the date: ring the bell ----------
export function save(photo) {
  const sky = sheet(W, H, x => { rays(x, C, 760, 1500, 16, CREAM, mix(CREAM, SUN, .32), .1); awning(x, W, 0, 110, 10, 1); }), TOP = 420, BASE = 1560;
  const tower = sheet(W, H, x => { slab(x, C - 98, TOP - 40, 196, BASE - TOP + 60, 30, BLUE); slab(x, C - 72, TOP, 144, BASE - TOP, 14, WHITE); slab(x, C - 7, TOP, 14, BASE - TOP, 7, INK); ['Warm-up', 'Not bad', 'So close', 'Wow!'].forEach((s, i) => { const y = BASE - 130 - i * 250; slab(x, C - 72, y - 60, 144, 120, 0, [TEAL, SUN, '#F28C38', RED][i]); words(x, s, { cx: C, y: y + 12, size: 34, ...loud, colour: i === 1 ? INK : WHITE, max: 128 }); }); slab(x, C - 230, BASE, 460, 90, 22, RED); slab(x, C - 150, BASE - 34, 300, 44, 18, SUN); x.fillStyle = mix(CREAM, WOOD, .45); x.fillRect(0, BASE + 88, W, H); });
  const bell = (x, s) => at(x, C, 330, s, 1, () => { star(x, 170, SUN, 14, .72); x.fillStyle = '#E3A72E'; x.beginPath(); x.moveTo(-86, 60); x.quadraticCurveTo(-60, 40, -58, -10); x.arc(0, -10, 58, Math.PI, 0); x.quadraticCurveTo(60, 40, 86, 60); x.closePath(); x.fill(); at(x, 0, 74, 0, 1, () => dot(x, 20, INK)); x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.arc(0, -10, 38, 3.4, 4.4); x.stroke(); });
  return {
    seconds: 15, music: 15, poster: 11, still: 11, draw(x, t) {
      const hit = 2.3, ding = 3.5, gone = smooth((t - 4.7) / .8), a = d => ease((t - d) / .6); x.drawImage(sky, 0, 0);
      if (gone < 1) {
        x.save(); x.translate(0, gone * 1900); x.drawImage(tower, 0, 0); const p = clamp((t - hit) / (ding - hit)), y = BASE - 60 - (1 - (1 - p) ** 2) * (BASE - TOP - 40) + (t > ding ? (t - ding) ** 2 * 500 : 0); slab(x, C - 50, Math.min(y, BASE - 60) - 28, 100, 56, 16, DARK, SUN, 7);
        bell(x, t > ding ? Math.sin(t * 34) * .16 * Math.exp(-(t - ding) * 1.4) : 0); if (t > ding && t < ding + .5) { x.globalAlpha = 1 - (t - ding) * 2; at(x, C, 330, 0, 1, () => ring(x, 180 + (t - ding) * 900, SUN, 22)); x.globalAlpha = 1; }
        const w = t < hit - .55 ? 1.15 + Math.sin(clamp(t / 1.6) * Math.PI) * .12 : t < hit ? 1.15 + Math.sin(clamp((t - hit + .55) / .3) * Math.PI / 2) * .4 - smooth((t - hit + .25) / .25) * 1.55 : Math.min(1, (t - hit) * 2) * .7; at(x, 1000, 1434, w, 1, () => { slab(x, -470, -15, 480, 30, 12, WOOD); slab(x, -540, -92, 150, 184, 26, RED); slab(x, -546, -70, 162, 24, 0, SUN); slab(x, -546, 46, 162, 24, 0, SUN); });
        put(x, 'Step right up!', 1800, 74, { ...loud, colour: RED, alpha: a(.4) * (1 - clamp((t - ding + .2) / .3)) }); if (t > ding) put(x, 'Save the date!', 1800, 84 * back((t - ding) / .4), { ...loud, colour: RED }); x.restore();
      }
      if (gone > 0) {
        const s = back((t - 4.9) / .9), y0 = -(1 - s) * 1500; x.save(); x.translate(0, y0); let top = 330; if (photo) { at(x, C, 480, 0, 1, () => { dot(x, 262, RED); ring(x, 250, SUN, 6); x.save(); x.beginPath(); x.arc(0, 0, 210, 0, TAU); x.clip(); cover(x, photo, 1.03, 1, [-210, -210, 420, 420]); x.restore(); chase(x, Array.from({ length: 24 }, (_, i) => [Math.cos(i * TAU / 24) * 231, Math.sin(i * TAU / 24) * 231]), 13, t); }); top = 780; }
        marquee(x, 70, top, 940, photo ? 900 : 1190, 1, t); stack(x, [{ text: 'Save the date', size: 60, colour: BLUE, ...loud }, { text: whom(), name: 1, size: 150, colour: RED, ...loud, lead: 1.1 }, { text: K.words.video, size: 66, colour: INK, ...loud, gap: .8 }, { text: K.dateLong, size: 104, colour: BLUE, ...loud }, { text: K.day, size: 54, weight: 700, gap: .8 }, { text: K.place || 'Venue to follow', size: 58, weight: 700, wrap: 1 }], { top: top + 90, room: (photo ? 900 : 1190) - 180, max: 760, centre: 1 }); x.restore(); put(x, 'Formal invitation to follow', 1790, 46, { alpha: a(7), weight: 700 });
      }
      if (t > ding) confetti(x, t - ding, 90, 420);
    }
  };
}

// ---------- thank-you: round and round ----------
export const thanks = {
  id: 'carousel', name: 'Carousel', about: 'Your photos ride a carousel, going up and down as it turns. Made for Carnival.', fields: FIELD,
  make(photos, { message }) {
    const T = timing(photos.length, 3.2, 6.4, 2.3), bye = ending(message, { weight: 400, w: 720, h: 460, name: 96, wide: 740 }), n = photos.length, back1 = sheet(W, H, x => { rays(x, C, 900, 1500, 16, CREAM, mix(CREAM, SUN, .35), .1); });
    const roof = off => x => { const L = -40, R = W + 40, k = 12; for (let i = -1; i < k + 1; i++) { const f = u => { const v = clamp((i + off + u) / k); return L + (R - L) * (.5 - Math.cos(v * Math.PI) / 2); }, a = f(0), b = f(1); path(x, [[C, 40], [a, 330], [b, 330]], i % 2 ? WHITE : RED); x.fillStyle = i % 2 ? SUN : BLUE; x.fillRect(a, 326, b - a + 1, 74); x.beginPath(); x.ellipse((a + b) / 2, 398, (b - a) / 2, 40, 0, 0, Math.PI); x.fill(); } at(x, C, 40, 0, 1, () => dot(x, 22, SUN)); };
    const cards = photos.map((p, i) => { const [a, b] = shape(p, 680, 900); return sheet(a + 90, b + 90, (x, w, h) => { slab(x, 0, 0, w, h, 50, TOYS[i % 4]); slab(x, 14, 14, w - 28, h - 28, 40, null, i % 4 === 1 ? RED : SUN, 6); x.save(); x.beginPath(); x.roundRect(45, 45, a, b, 22); x.clip(); cover(x, p, 1, 1, [45, 45, a, b]); x.restore(); }); });
    return {
      seconds: T.seconds, poster: 2.2, draw(x, t) {
        let cam = -1.6; for (let i = 0; i <= n; i++) cam += smooth((t - T.start - i * T.each + .55) / 1.1) * (i === 0 || i === n ? 1.6 : 1); cam += Math.sin(t * .6) * .02; x.drawImage(back1, 0, 0);
        x.fillStyle = DARK; x.beginPath(); x.ellipse(C, 1690, 640, 130, 0, 0, TAU); x.fill(); x.fillStyle = RED; x.beginPath(); x.ellipse(C, 1650, 640, 130, 0, 0, TAU); x.fill(); x.fillStyle = mix(SUN, WHITE, .3); x.beginPath(); x.ellipse(C, 1638, 585, 108, 0, 0, TAU); x.fill(); const g = x.createLinearGradient(C - 130, 0, C + 130, 0); g.addColorStop(0, '#B9791F'); g.addColorStop(.4, '#FFE9A6'); g.addColorStop(1, '#B9791F'); x.fillStyle = g; x.fillRect(C - 110, 330, 220, 1310); for (let k = 0; k < 7; k++) { x.fillStyle = k % 2 ? RED : BLUE; x.fillRect(C - 110, 430 + k * 180, 220, 26); }
        const seen = cards.map((c, i) => { const a = (i - cam) * .95; return { c, i, a, z: Math.cos(a) }; }).filter(q => Math.abs(q.a) < 2).sort((p, q) => p.z - q.z);
        for (const { c, i, a, z } of seen) { const s = .52 + .48 * z, px = C + Math.sin(a) * 620, y = 980 + Math.sin(t * 2 + i * 1.6) * 26 - (1 - z) * 60; if (s < .2) continue; x.save(); x.globalAlpha = clamp((2 - Math.abs(a)) * 2.5); const pg = x.createLinearGradient(px - 14 * s, 0, px + 14 * s, 0); pg.addColorStop(0, '#B9791F'); pg.addColorStop(.4, '#FFF0BE'); pg.addColorStop(1, '#B9791F'); x.fillStyle = pg; x.fillRect(px - 13 * s, 380, 26 * s, 1250 + z * 70 - 0); at(x, px, y, 0, s * Math.max(.25, Math.cos(a * .8)), () => middle(x, c), s); x.restore(); }
        roof((t * .5 + cam) % 2)(x); chase(x, Array.from({ length: 15 }, (_, i) => [i * W / 14, 362]), 15, t); chase(x, Array.from({ length: 17 }, (_, i) => { const a = Math.PI * (i + .5) / 17; return [C - Math.cos(a) * 618, 1668 + Math.sin(a) * 118]; }), 14, t);
        const o = show(t, .3, T.start, .4); if (o > 0) { x.save(); x.globalAlpha = o; marquee(x, 90, 700, 900, 420, 1, t); x.restore(); stack(x, [{ text: WORDS.thanks, size: 90, colour: RED, ...loud }, { text: WORDS.celebrating, size: 50, weight: 700 }], { top: 780, room: 260, max: 720, centre: 1, alpha: () => o }); }
        if (t > T.last) { const s = back((t - T.last - .2) / .8), y = 460 - (1 - s) * 1400; marquee(x, 70, y, 940, 1080, 1, t); if (s > .9) bye(x, t - T.last - .7, { y: y + 530, ink: INK, hot: RED, soft: BLUE }); if (t > T.last + .8) confetti(x, t - T.last - .8, 70, 700); }
      }
    };
  }
};

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) {   // an admit-one ticket
    const u = w / 1080, c = w / 2, l = w * .08, t = h * .06, bw = w * .84, bh = h * .88, cut = t + bh * .68, q = w * .27; rays(x, c, h * .4, h, 20, RED, mix(RED, '#000000', .14), .1);
    const edge = () => { const r = 34 * u, n = 13, k = (bw - 40 * u) / n; x.beginPath(); x.moveTo(l, t); for (let i = 0; i < n; i++) { const a = l + 20 * u + (i + .5) * k; x.lineTo(a - k * .28, t); x.arc(a, t, k * .28, Math.PI, 0, true); } x.lineTo(l + bw, t); x.lineTo(l + bw, cut - r); x.arc(l + bw, cut, r, -Math.PI / 2, Math.PI / 2, true); x.lineTo(l + bw, t + bh); for (let i = n - 1; i >= 0; i--) { const a = l + 20 * u + (i + .5) * k; x.lineTo(a + k * .28, t + bh); x.arc(a, t + bh, k * .28, 0, Math.PI, true); } x.lineTo(l, t + bh); x.lineTo(l, cut + r); x.arc(l, cut, r, Math.PI / 2, -Math.PI / 2, true); x.closePath(); };
    x.save(); x.shadowColor = 'rgba(0,0,0,.4)'; x.shadowBlur = 34 * u; edge(); x.fillStyle = '#FFF3CC'; x.fill(); x.restore(); x.strokeStyle = RED; x.lineWidth = 5 * u; x.strokeRect(l + 44 * u, t + 58 * u, bw - 88 * u, cut - t - 100 * u); x.lineWidth = 2 * u; x.strokeRect(l + 56 * u, t + 70 * u, bw - 112 * u, cut - t - 124 * u);
    x.fillStyle = BLUE; x.fillRect(l + 56 * u, t + 70 * u, bw - 112 * u, w * .105); words(x, 'Admit one', { cx: c, y: t + 70 * u + w * .077, size: w * .062, ...loud, colour: WHITE, max: bw * .6 }); for (const d of [-1, 1]) at(x, c + d * bw * .37, t + 70 * u + w * .053, 0, u, () => star(x, 34, SUN)); stack(x, inviting(w, { hot: RED, weight: 400, size: .11, lead: 1.12 }), { cx: c, top: t + 86 * u + w * .115, room: cut - t - 156 * u - w * .115, max: bw * .8, centre: 1 });
    x.save(); x.setLineDash([16 * u, 14 * u]); x.strokeStyle = RED; x.lineWidth = 5 * u; x.beginPath(); x.moveTo(l + 50 * u, cut); x.lineTo(l + bw - 50 * u, cut); x.stroke(); x.restore(); const qt = cut + (t + bh - cut - q) / 2; code(x, links.rsvp, l + bw - q / 2 - w * .06, qt, q); const room = bw - q - w * .16; stack(x, [{ text: 'Claim your ticket', size: w * .058, wrap: 1, colour: RED, ...loud }, { text: reply(), size: w * .034, weight: 700, wrap: 1 }], { cx: l + w * .06 + room / 2, top: qt, room: q, max: room, centre: 1 });
  },
  sign(x, w, h, links) {   // the big top
    const u = w / 1080, c = w / 2, { url, says } = scan(links); rays(x, c, h * .3, h, 20, '#BFE3F2', '#D6EEF7', .1); const eave = h * .3, n = 10, L = w * .03, R = w * .97; x.fillStyle = mix('#7DB860', CREAM, .2); x.fillRect(0, h * .93, w, h * .07); x.strokeStyle = INK; x.lineWidth = 8 * u; x.beginPath(); x.moveTo(c, h * .02); x.lineTo(c, h * .1); x.stroke(); path(x, [[c, h * .02], [c + 110 * u, h * .036], [c, h * .055]], SUN);
    for (let i = 0; i < n; i++) { const a = L + (R - L) * i / n, b = L + (R - L) * (i + 1) / n, ta = c + (a - c) * .06, tb = c + (b - c) * .06; x.fillStyle = i % 2 ? WHITE : RED; x.beginPath(); x.moveTo(ta, h * .09); x.quadraticCurveTo(c + (a - c) * .34, h * .23, a, eave); x.lineTo(b, eave); x.quadraticCurveTo(c + (b - c) * .34, h * .23, tb, h * .09); x.fill(); const a2 = c + (a - c) * .93, b2 = c + (b - c) * .93; x.fillStyle = i % 2 ? '#FFF6E6' : mix(RED, '#000000', .1); x.fillRect(a2, eave, b2 - a2 + 1, h * .645); }
    for (let i = 0; i < n; i++) { const k = (R - L) / n; x.fillStyle = i % 2 ? RED : SUN; x.beginPath(); x.arc(L + (i + .5) * k, eave, k / 2, 0, Math.PI); x.fill(); } chase(x, Array.from({ length: 19 }, (_, i) => [L + (R - L) * i / 18, eave - 4 * u]), 13 * u, 0);
    marquee(x, w * .1, h * .355, w * .8, h * .3, u, 0); stack(x, welcoming(w, { hot: RED, weight: 400, size: .105, lead: 1.12 }), { cx: c, top: h * .355 + 76 * u, room: h * .3 - 152 * u, max: w * .64, centre: 1 }); const q = w * .27, pt = h * .685; slab(x, w * .1, pt, w * .8, q + w * .085, 36 * u, WHITE, BLUE, 12 * u); code(x, url, w * .86 - q / 2, pt + w * .042, q); const room = w * .8 - q - w * .12; stack(x, [{ text: says, size: w * .05, wrap: 1, colour: BLUE, ...loud }, { text: POINT, size: w * .026, wrap: 1 }], { cx: w * .135 + room / 2, top: pt + w * .042, room: q, max: room, centre: 1 });
    TOYS.forEach((k, i) => { const a = w * [.05, .12, .9, .96][i], b = h * [.13, .08, .1, .16][i]; x.strokeStyle = INK; x.lineWidth = 3 * u; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + 20 * u, b + 90 * u, a, b + 170 * u); x.stroke(); x.fillStyle = k; x.beginPath(); x.ellipse(a, b, 44 * u, 54 * u, 0, 0, TAU); x.fill(); at(x, a - 14 * u, b - 18 * u, 0, 1, () => dot(x, 9 * u, 'rgba(255,255,255,.7)')); });
  },
  four(x, w, h, url, head, hint) { const u = w / 1080, c = w / 2, q = w * .43; rays(x, c, h * .5, h, 18, CREAM, mix(CREAM, SUN, .35), .1); awning(x, w, 0, h * .08, 9, u); marquee(x, w * .1, h * .17, w * .8, h * .62, u * 1.1, 0); para(x, head, c, h * .28, w * .06, w * .6, { ...loud, colour: RED }); code(x, url, c, h * .4, q); words(x, hint, { cx: c, y: h * .85, size: w * .042, family: P.body, weight: 700, colour: INK, max: w * .8 }); words(x, K.couple, { cx: c, y: h * .92, size: w * .058, ...loud, colour: RED, max: w * .8 }); }
};

// ---------- seat finder: your cabin on the Ferris wheel ----------
const CAB = (i, cls = '') => `<g class="cab ${cls}" style="--a:${-i * 45}deg"><path class="hang" d="M0 0V14"/><path class="tub" d="M-17 24H17L13 42Q0 48-13 42Z" style="fill:${['var(--me)', SUN, BLUE, TEAL][i % 4]}"/><path class="hood" d="M-20 16Q0 2 20 16Z" style="fill:${['var(--me)', SUN, BLUE, TEAL][i % 4]}"/></g>`;
const wheel = () => { const el = make('div', { className: 'ferris', 'aria-hidden': 'true' }); el.innerHTML = `<svg viewBox="-160 -160 320 340"><path class="legs" d="M0 0L-74 172M0 0L74 172M-104 174H104"/><g class="turn"><circle class="rim" r="118"/><circle class="rim" r="104"/>${Array.from({ length: 8 }, (_, i) => `<path class="spoke" d="M0 0V-118" transform="rotate(${i * 45})"/><circle class="bulb" cy="-111" r="5" transform="rotate(${i * 45 + 22.5})"/>`).join('')}${Array.from({ length: 8 }, (_, i) => `<g transform="rotate(${i * 45}) translate(0 -118)">${CAB(i)}</g>`).join('')}</g><circle class="hub" r="20"/><circle r="8" fill="#FFC93C"/></svg>`; return el; };
export const seat = {
  before: wheel, looking(out) { const w = wheel(); w.classList.add('fast'); out.replaceChildren(w); },
  show(d) { const { number, nth, group } = seated(d, 'Riding with'); return make('div', { className: 'ride', style: `--cab:${['var(--me)', '#D98A00', BLUE, '#1C857E'][nth % 4]}` }, line(`All aboard, ${d.name}!`, 'hail'), make('div', { className: 'cabin' }, make('i', { className: 'rope' }), make('i', { className: 'top' }), make('div', { className: 'window' }, number && line('Table', 'word'), line(d.table, number ? 'table' : 'table long')), make('div', { className: 'tubby' }, ...lines3(d, group)))); }
};

// ---------- photo wall: names in lights ----------
export function wall(photos, card) {
  const n = innerWidth > 640 ? 3 : 2, cols = Array.from({ length: n }, (_, i) => ({ el: make('div'), h: i % 2 * .12 }));
  for (const p of photos) { const c = cols.reduce((a, b) => b.h < a.h - .01 ? b : a), f = card(p), b = f.querySelector('button'), m = make('div', { className: 'bulbs' }); c.h += p.h / p.w + .5; b.before(m); m.append(b); c.el.append(f); }
  return cols.map(c => c.el);
}

// ---------- gift registry: a box of popcorn for each account ----------
const POP = [[30, 28, 11], [46, 18, 13], [64, 20, 12], [76, 30, 10], [54, 30, 12], [38, 34, 9], [68, 36, 9]].map(([a, b, r], i) => `<g class="pop" style="--i:${i}"><circle cx="${a}" cy="${b}" r="${r}"/><circle cx="${a + r * .7}" cy="${b + r * .4}" r="${r * .7}"/><circle class="butter" cx="${a}" cy="${b + 2}" r="${r * .4}"/></g>`).join('');
const BOX = `<svg viewBox="0 0 106 112" aria-hidden="true">${POP}<path class="pack" d="M16 42H90L80 108H26Z"/><path class="stripe" d="M29 42H42L45 108H35ZM55 42H68L64 108H55ZM80 42H90L80 108H73Z"/><path class="lip" d="M16 42q6-9 12.300 0q6-9 12.300 0q6-9 12.300 0q6-9 12.300 0q6-9 12.300 0q6-9 12.300 0V48H16Z"/></svg>`;
export function gifts(items, tabs, box) { [...tabs.children].forEach(b => b.insertAdjacentHTML('afterbegin', BOX)); return make('div', { className: 'stand' }, make('div', { className: 'awning', 'aria-hidden': 'true' }), tabs, box); }
