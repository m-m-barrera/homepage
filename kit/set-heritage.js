// The Filipiniana collection. Piña cloth stitched by hand, a sampaguita garland, an abaniko, capiz windows,
// a banig woven with your table number, bayong baskets and a walk down an old street.
import { K, make } from './lib.js';
import { mix, words, dot, leaf, ease, clamp } from './art.js';
import { W, H, P, cover, show } from './video.js';
import { at, sheet, middle, shape, smooth, back, WORDS } from './thanks.js';
import { code, para } from './print.js';
import { wrap } from './ninong.js';
import { C, TAU, whom, spot, put, wash, slab, path, stack, inviting, welcoming, reply, scan, POINT, line, seated, lines3, FIELD, timing, turn, ending } from './set.js';

const GREEN = P.me, GOLD = P.mono, CLOTH = P.bg, DEEP = mix(P.me, '#0A140A', .5), WOOD = '#6B4326', DARK = '#3E2614', RUST = '#B4532F', INDIGO = '#2F4B6E', PEARL = '#F6F0DF', WHITE = '#FFFFFF';
await Promise.all([`700 40px ${P.display}`, `italic 500 40px ${P.display}`].map(f => document.fonts.load(f, 'ABCabc123&ñ').catch(() => {})));
const serif = { family: P.display, weight: 700 }, slant = { family: P.display, italic: true };

// ---------- drawings ----------
function sampaguita(x, r, turned = 0) { for (const [n, k, f, d] of [[8, 1, mix(WHITE, GREEN, .1), 0], [8, .72, WHITE, .4]]) for (let i = 0; i < n; i++) at(x, 0, 0, turned + d + i * TAU / n, 1, () => leaf(x, r * k, r * .27, f, k === 1 ? mix(WHITE, GREEN, .25) : null)); dot(x, r * .13, '#E9C860'); }
function bud(x, r) { x.fillStyle = mix(GREEN, WHITE, .3); x.beginPath(); x.ellipse(0, r * .7, r * .3, r * .4, 0, 0, TAU); x.fill(); x.fillStyle = WHITE; x.beginPath(); x.moveTo(0, -r); x.bezierCurveTo(r * .8, -r * .3, r * .6, r * .7, 0, r * .7); x.bezierCurveTo(-r * .6, r * .7, -r * .8, -r * .3, 0, -r); x.fill(); x.strokeStyle = mix(WHITE, GREEN, .3); x.lineWidth = r * .07; x.beginPath(); x.moveTo(0, -r); x.quadraticCurveTo(r * .24, 0, 0, r * .6); x.stroke(); }
function garland(x, f, n, p = 1, r = 30) { for (let i = 0; i < n; i++) { const s = back((p * (n + 5) - i) / 5); if (s <= 0) continue; const [a, b] = f(i / n), [c, d] = f((i + .3) / n); at(x, a, b, Math.atan2(d - b, c - a) + Math.PI / 2 + (i % 2 ? .5 : -.5), s, () => i % 6 === 3 ? sampaguita(x, r * 1.5, i) : bud(x, r)); } }
const wreath = (cx, cy, rx, ry) => t => [cx + Math.sin(t * TAU) * rx, cy - Math.cos(t * TAU) * ry];
function capiz(x, l, t, w, h, cols, rows, u, glow = 0) {   // a window of thin pearly shells
  const a = w / cols, b = h / rows; x.fillStyle = WOOD; x.fillRect(l, t, w, h);
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const k = spot(i * 7 + j * 13 + 3, 4.7), g = x.createLinearGradient(l + i * a, t + j * b, l + (i + 1) * a, t + (j + 1) * b), c = [mix(PEARL, '#CFE0E2', k * .7), mix(PEARL, '#EBCFCB', (1 - k) * .5)]; if (glow) c.forEach((q, n) => { c[n] = mix(q, '#FFC766', glow * (.5 + k * .4)); }); g.addColorStop(0, c[0]); g.addColorStop(1, c[1]); x.fillStyle = g; x.fillRect(l + i * a + 3 * u, t + j * b + 3 * u, a - 6 * u, b - 6 * u); }
}
function linen(x, w, h, u) { x.fillStyle = CLOTH; x.fillRect(0, 0, w, h); x.fillStyle = mix(CLOTH, GOLD, .16); for (let i = 0; i < w; i += 9 * u) x.fillRect(i, 0, 1.6 * u, h); for (let i = 0; i < h; i += 9 * u) x.fillRect(0, i, w, 1.6 * u); x.save(); x.globalAlpha = .1; for (let i = 0; i < 40; i++) { x.fillStyle = i % 2 ? GOLD : WHITE; x.fillRect(0, spot(i, 9.7) * h, w, 5 * u); } x.restore(); }
function lace(x, w, y, u, d) { for (let i = 0; i * 44 * u < w + 44 * u; i++) at(x, i * 44 * u, y, 0, u, () => { x.fillStyle = mix(CLOTH, WHITE, .7); x.beginPath(); x.arc(0, 0, 26, 0, TAU); x.fill(); x.strokeStyle = GOLD; x.lineWidth = 3; x.stroke(); for (let k = 0; k < 5; k++) at(x, Math.cos(k * TAU / 5) * 13, Math.sin(k * TAU / 5) * 13, 0, 1, () => dot(x, 4, GOLD)); }); x.fillStyle = GREEN; x.fillRect(0, d > 0 ? y - 60 * u : y, w, 60 * u); x.fillStyle = PEARL; for (let i = 0; i * 44 * u < w + 44 * u; i++) at(x, i * 44 * u + 22 * u, y - d * 30 * u, 0, u, () => dot(x, 7, PEARL)); }
function flower(x, r, c) { x.lineCap = 'round'; for (let i = 0; i < 6; i++) at(x, 0, 0, i * TAU / 6, 1, () => { for (let k = -4; k < 5; k++) { x.strokeStyle = mix(c, WHITE, .15 + Math.abs(k) * .1); x.lineWidth = r * .075; x.beginPath(); x.moveTo(r * .2, k * r * .025); x.quadraticCurveTo(r * .6, k * r * .085, r * (1 - Math.abs(k) * .05), k * r * .045); x.stroke(); } }); for (let i = 0; i < 8; i++) at(x, Math.cos(i * TAU / 8) * r * .13, Math.sin(i * TAU / 8) * r * .13, 0, 1, () => dot(x, r * .07, GOLD)); }
function sewn(x, len, c) { x.lineCap = 'round'; x.lineWidth = 5; for (let i = 0; i < 9; i++) { const t = (i + 1) / 10, w = Math.sin(t * Math.PI) * len * .27; x.strokeStyle = mix(c, WHITE, i % 2 ? .12 : .28); x.beginPath(); x.moveTo(len * t - 7, -w); x.lineTo(len * t + 7, 0); x.lineTo(len * t - 7, w); x.stroke(); } }

// ---------- save the date: stitched by hand ----------
export function save(photo) {
  const cloth = sheet(W, H, x => { linen(x, W, H, 1); lace(x, W, 62, 1, 1); lace(x, W, H - 62, 1, -1); }), N = 150, way = d => i => { const a = Math.PI / 2 - d * i / N * Math.PI * .985, k = 1 + Math.sin(i * .42) * .035; return [C + Math.cos(a) * 425 * k, 950 + Math.sin(a) * 765 * k]; }, sides = [way(1), way(-1)];
  // everything that's already sewn is kept on one sheet, so a frame only adds the newest stitches
  const sew = (x, f, i) => { const [a, b] = f(i), [c, d] = f(i + .72), r = Math.atan2(d - b, c - a); x.strokeStyle = i % 2 ? GREEN : mix(GREEN, WHITE, .18); x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); if (i % 7 === 3) for (const s of [-1, 1]) at(x, a, b, r + s * .85, 1, () => sewn(x, 72, i % 2 ? GREEN : mix(GREEN, GOLD, .35))); if (i % 25 === 12) at(x, a, b, i, 1, () => { dot(x, 40, CLOTH); flower(x, 66, [RUST, INDIGO, GOLD][(i / 25 | 0) % 3]); }); };
  const full = sheet(W, H, x => sides.forEach(f => { for (let i = 0; i < N; i++) sew(x, f, i); }));
  const T = [[{ text: 'Save the date', size: 72, colour: RUST, ...slant }], [{ text: whom(), name: 1, size: photo ? 150 : 180, colour: GREEN, ...serif }]];
  return {
    seconds: 15, music: 15, poster: 11.5, still: 11.5, draw(x, t) {
      x.drawImage(cloth, 0, 0); const p = clamp((t - .3) / 6.4), n = Math.floor(p * N), a = d => ease((t - d) / .8); if (p >= 1) x.drawImage(full, 0, 0); else sides.forEach(f => { for (let i = 0; i < n; i++) sew(x, f, i); });
      const top = photo ? 700 : 520; if (photo && t > 2) { x.save(); x.beginPath(); x.ellipse(C, 450, 185, 200, 0, 0, TAU); x.clip(); cover(x, photo, 1.03, a(2), [C - 185, 250, 370, 400]); x.restore(); x.save(); x.globalAlpha = a(2); x.strokeStyle = GOLD; x.lineWidth = 9; x.setLineDash([18, 12]); x.beginPath(); x.ellipse(C, 450, 199, 214, 0, 0, TAU); x.stroke(); x.restore(); }
      const k = smooth((t - 1.4) / 3.2), edge = 170 + k * 760; stack(x, T[0], { top, room: 90, alpha: () => a(.6) }); x.save(); x.beginPath(); x.rect(0, 0, edge, H); x.clip(); const end = stack(x, T[1], { top: top + 100, room: photo ? 270 : 330, max: 700 }); x.restore();
      stack(x, [{ text: K.words.video, size: 52, colour: P.mute, wrap: 1, gap: 1 }, { text: K.dateLong, size: 104, colour: GREEN, ...serif }, { text: K.day, size: 52, ...slant, colour: GOLD, gap: .9 }, { text: K.place || 'Venue to follow', size: 56, weight: 700, wrap: 1 }, { text: 'Formal invitation to follow', size: 40, colour: P.mute }], { top: end + 36, room: (photo ? 1470 : 1420) - end, max: photo ? 560 : 600, alpha: i => a(4.6 + i * .55) });
      const needle = (a, b, r) => at(x, a, b, r, 1, () => { x.strokeStyle = GREEN; x.lineWidth = 4; x.beginPath(); x.moveTo(-10, 4); x.bezierCurveTo(-60, 60, -110, -30, -170, 30); x.stroke(); path(x, [[-14, -5], [120, -2], [150, 0], [120, 3], [-14, 7]], '#C9CDD2', '#8E949B', 2); x.strokeStyle = '#5B6168'; x.lineWidth = 3; x.beginPath(); x.ellipse(0, 1, 9, 2, 0, 0, TAU); x.stroke(); });
      if (p < 1) sides.forEach((f, i) => { const [a, b] = f(n), [c, d] = f(n + 1); needle(a, b - Math.abs(Math.sin(t * 14)) * 24, Math.atan2(d - b, c - a) - .5 + i); }); if (k > 0 && k < 1) needle(edge, top + 220 - Math.abs(Math.sin(t * 12)) * 30, -.5);
    }
  };
}

// ---------- ninong and ninang: a sampaguita garland ----------
export function ask({ name, role }, photos, typed) {
  const dusk = sheet(W, H, x => { wash(x, W, H, mix(GREEN, '#000000', .1), DEEP); for (let i = 0; i < 12; i++) at(x, i % 2 ? W + 60 : -60, 80 + i * 170, i % 2 ? Math.PI - .35 + spot(i, 3) * .7 : -.35 + spot(i, 3) * .7, 1, () => leaf(x, 460, 90, mix(GREEN, WHITE, .06), mix(GREEN, WHITE, .2))); }), ringed = wreath(C, 900, 455, 520), swag = t => [t * (W + 160) - 80, 130 + Math.sin(t * Math.PI) * 190];
  const scenes = [[typed.opening, 3.6, 7.3], [typed.wish, 7.3, 11]].map(([text, from, to], i) => ({ text, from, to, img: photos[i] || photos[0] }));
  return {
    seconds: 15, music: 15, poster: 2.6, draw(x, t) {
      x.drawImage(dusk, 0, 0);
      if (t < 3.8) { const o = 1 - clamp((t - 3.3) / .4), a = d => ease((t - d) / .6) * o; x.save(); x.globalAlpha = o; garland(x, ringed, 60, t / 2.4); x.restore(); put(x, 'A special request for', 790, 58, { ...slant, colour: PEARL, alpha: a(.4) }); stack(x, [{ text: name, name: 1, size: 170, colour: WHITE, ...serif }], { top: 830, room: 330, max: 720, alpha: () => a(.8) }); }
      for (const s of scenes) { const a = show(t, s.from, s.to, .5); if (a <= 0) continue; if (s.img) { const [w, h] = shape(s.img, 800, 1000); x.save(); x.globalAlpha = a; at(x, C, 820, 0, .97 + (t - s.from) * .01, () => { x.fillStyle = WOOD; x.fillRect(-w / 2 - 30, -h / 2 - 30, w + 60, h + 60); x.strokeStyle = '#D9B26C'; x.lineWidth = 5; x.strokeRect(-w / 2 - 12, -h / 2 - 12, w + 24, h + 24); cover(x, s.img, 1, a, [-w / 2, -h / 2, w, h]); }); x.restore(); } else { x.save(); x.globalAlpha = a; at(x, C, 700, (t - s.from) * .06, 1, () => sampaguita(x, 250)); x.restore(); }
        x.save(); x.globalAlpha = a; garland(x, swag, 34); x.restore(); const rows = wrap(x, s.text, 72, W * .8), top = s.img ? 1490 : 1130; rows.forEach((r, i) => put(x, r, top + i * 96, 72, { ...serif, weight: 500, colour: WHITE, alpha: a })); }
      if (t > 10.9) { const s = t - 11, a = d => ease((s - d) / .7); garland(x, ringed, 60, s / 1.5, 33); stack(x, [{ text: typed.question, size: 58, wrap: 1, colour: PEARL, gap: .5 }, { text: `${role}?`, name: 1, size: 200, colour: WHITE, ...serif }], { top: 610, room: 560, max: 690, centre: 1, alpha: i => a(.5 + i * .5) }); put(x, K.words.type === 'binyag' ? 'With love, from the family' : K.couple, 1570, 76, { ...serif, colour: WHITE, alpha: a(1.5) }); put(x, K.dateLong, 1660, 50, { colour: PEARL, alpha: a(1.7) }); }
    }
  };
}

// ---------- thank-you: a walk down an old street ----------
export const thanks = {
  id: 'street', name: 'Calle', about: 'A walk down a street of old houses. The capiz windows slide open, and there are your photos. Made for Filipiniana.', fields: FIELD,
  make(photos, { message }) {
    const T = timing(photos.length, 3.4, 6.6, 2.4), bye = ending(message, { weight: 700, w: 660, wide: 650, name: 120 }), BAY = 1000, WALLS = ['#D9B98A', '#A9764A', '#C9C3A6', '#8E5B3C', '#CBA27A'];
    const bay = (i, w, h) => sheet(BAY, H, x => {
      const wall = WALLS[i % 5]; x.fillStyle = '#8C4A33'; path(x, [[-10, 330], [70, 170], [930, 170], [1010, 330]], '#8C4A33'); for (let r = 0; r < 4; r++) for (let k = 0; k < 24; k++) { x.beginPath(); x.arc(k * 44 + (r % 2) * 22, 206 + r * 36, 22, 0, Math.PI); x.fillStyle = r % 2 ? '#9C5640' : '#7F402B'; x.fill(); }
      x.fillStyle = wall; x.fillRect(20, 330, 960, 1100); x.fillStyle = 'rgba(0,0,0,.07)'; for (let k = 0; k < 14; k++) x.fillRect(20, 360 + k * 78, 960, 4); x.fillStyle = DARK; x.fillRect(0, 322, BAY, 26); for (const a of [20, 934]) x.fillRect(a, 330, 46, 1100); x.fillRect(0, 1414, BAY, 40);
      x.fillStyle = '#C7B79B'; x.fillRect(20, 1454, 960, 300); x.strokeStyle = 'rgba(90,70,45,.35)'; x.lineWidth = 4; for (let r = 0; r < 4; r++) for (let k = 0; k < 9; k++) x.strokeRect(20 + k * 120 - (r % 2) * 60, 1454 + r * 75, 120, 75); if (i % 2) { x.fillStyle = DARK; x.beginPath(); x.moveTo(380, 1754); x.lineTo(380, 1600); x.arc(500, 1600, 120, Math.PI, 0); x.lineTo(620, 1754); x.fill(); } else for (const a of [170, 700]) { x.fillStyle = DARK; x.fillRect(a, 1530, 130, 150); x.strokeStyle = '#8F7A55'; x.lineWidth = 7; for (let k = 1; k < 5; k++) { x.beginPath(); x.moveTo(a + k * 26, 1530); x.lineTo(a + k * 26, 1680); x.stroke(); } }
      const l = (BAY - w) / 2, t = 860 - h / 2; slab(x, l - 44, t - 44, w + 88, h + 88, 6, DARK); slab(x, l - 26, t - 26, w + 52, h + 52, 4, WOOD); if (t + h + 60 < 1330) { x.fillStyle = WOOD; for (let k = 0; k < Math.floor((w + 60) / 46); k++) { x.beginPath(); x.ellipse(l - 8 + k * 46, 1372, 13, 38, 0, 0, TAU); x.fill(); } }
    });
    const sizes = photos.map(p => shape(p, 720, 940)), houses = sizes.map(([w, h], i) => bay(i, w, h)), ends = [bay(4, 780, 860), bay(2, 780, 900)], shut = sizes.map(([w, h]) => sheet(w / 2, h, (x, a, b) => capiz(x, 0, 0, a, b, 4, Math.round(b / 90), 1, .55)));
    const street = sheet(W, H, x => { wash(x, W, H, '#2C3E63', '#B5677A', '#F2B272', '#F2B272'); x.fillStyle = '#6E6257'; x.fillRect(0, 1754, W, 200); }), n = photos.length, plate = sheet(780, 900, (x, a, b) => capiz(x, 0, 0, a, b, 7, 8, 1, .5)), panel = sheet(780, 860, (x, a, b) => capiz(x, 0, 0, a, b, 7, 8, 1, .5));
    const lamp = (x, a) => { slab(x, a - 9, 1290, 18, 480, 4, '#22252A'); slab(x, a - 40, 1756, 80, 22, 6, '#22252A'); const g = x.createRadialGradient(a, 1220, 10, a, 1220, 230); g.addColorStop(0, 'rgba(255,214,130,.65)'); g.addColorStop(1, 'rgba(255,214,130,0)'); x.fillStyle = g; x.fillRect(a - 230, 990, 460, 460); path(x, [[a - 34, 1160], [a + 34, 1160], [a + 24, 1290], [a - 24, 1290]], '#FFE1A0', '#22252A', 8); path(x, [[a - 46, 1162], [a, 1110], [a + 46, 1162]], '#22252A'); };
    return {
      seconds: T.seconds, poster: 2.4, draw(x, t) {
        let cam = 0; for (let i = 0; i <= n; i++) cam += smooth((t - T.start - i * T.each + .45) / .9); x.drawImage(street, 0, 0); const X = i => C + (i - cam) * BAY;
        for (let k = 0; k < 40; k++) { const a = (k * 90 - cam * BAY) % 3600, px = a < -200 ? a + 3600 : a; if (px < W + 100) { x.fillStyle = k % 2 ? '#7B6E62' : '#645950'; x.beginPath(); x.ellipse(px, 1800 + k % 3 * 44, 40, 15, 0, 0, TAU); x.fill(); } }
        for (let i = Math.max(0, Math.floor(cam) - 1); i <= Math.min(n + 1, Math.ceil(cam) + 1); i++) {
          const px = X(i); if (Math.abs(px - C) > BAY + 60) continue; x.drawImage(i === 0 ? ends[0] : i > n ? ends[1] : houses[i - 1], px - BAY / 2, 0);
          if (i === 0) { at(x, px, 860, 0, 1, () => { middle(x, panel); slab(x, -340, -190, 680, 360, 10, 'rgba(255,250,236,.94)', GOLD, 6); }); stack(x, [{ text: WORDS.thanks, size: 110, colour: GREEN, ...serif }, { text: WORDS.celebrating, size: 54, colour: DARK, ...slant }], { cx: px, top: 700, room: 300, max: 610, centre: 1, alpha: () => ease((t - .4) / .7) }); }
          else if (i > n) { at(x, px, 860, 0, 1, () => { middle(x, plate); slab(x, -374, -434, 748, 868, 10, 'rgba(255,250,236,.95)', GOLD, 6); }); if (t > T.last) bye(x, t - T.last - .5, { cx: px, y: 850, ink: DARK, hot: GREEN, soft: DARK }); }
          else { const [w, h] = sizes[i - 1], o = smooth((turn(t, T, i - 1) - .25) / .7), s = shut[i - 1]; x.save(); x.beginPath(); x.rect(px - w / 2, 860 - h / 2, w, h); x.clip(); cover(x, photos[i - 1], 1.02, 1, [px - w / 2, 860 - h / 2, w, h]); if (o < 1) { x.drawImage(s, px - w / 2 - o * w / 2, 860 - h / 2); x.drawImage(s, px + o * w / 2, 860 - h / 2); } x.restore(); }
          lamp(x, px + BAY / 2);
        }
        for (let r = 0; r < 2; r++) for (let k = 0; k < 16; k++) { const a = ((k * 90 - cam * 300 * (r + 1)) % 1440 + 1440) % 1440 - 120, y = 40 + r * 60 + Math.sin(a / W * Math.PI) * 60; path(x, [[a - 30, y], [a + 30, y], [a + Math.sin(t * 3 + k) * 8, y + 74]], [RUST, '#E9C46A', INDIGO, PEARL, GREEN][(k + r) % 5]); }
      }
    };
  }
};

// ---------- the printed pieces ----------
function abaniko(x, r, u) {   // an open fan around its pivot
  const n = 13, a0 = -Math.PI * .98, step = Math.PI * .96 / n; for (let i = 0; i < n; i++) at(x, 0, 0, a0 + (i + .5) * step, 1, () => { const w = step * .54; x.beginPath(); x.moveTo(r * .1, 0); x.arc(0, 0, r * .93, -w, w); x.closePath(); x.fillStyle = i % 2 ? mix(CLOTH, GOLD, .28) : '#FFFDF5'; x.fill(); x.beginPath(); x.arc(r * .93, 0, r * .105, -Math.PI / 2, Math.PI / 2); x.fill(); x.strokeStyle = GOLD; x.lineWidth = 3 * u; x.stroke(); for (const k of [.5, .64, .78, .92]) at(x, r * k, 0, 0, 1, () => { for (let q = 0; q < 4; q++) at(x, 0, 0, q * TAU / 4, 1, () => leaf(x, r * .045, r * .014, i % 2 ? GREEN : GOLD)); }); x.strokeStyle = WOOD; x.lineWidth = 9 * u; x.beginPath(); x.moveTo(-r * .06, 0); x.lineTo(r * .42, 0); x.stroke(); });
  x.strokeStyle = GREEN; x.lineWidth = 12 * u; x.beginPath(); x.arc(0, 0, r * .43, a0, a0 + Math.PI * .96); x.stroke(); dot(x, r * .055, GOLD); dot(x, r * .025, DARK);
}
export const print = {
  card(x, w, h, links) {   // an abaniko over piña cloth
    const u = w / 1080, c = w / 2, q = w * .24; linen(x, w, h, u); lace(x, w, 62 * u, u, 1); lace(x, w, h - 62 * u, u, -1); at(x, c, h * .345, 0, 1, () => abaniko(x, w * .4, u)); for (const d of [-1, 1]) at(x, c + d * w * .1, h * .352, d, 1, () => sampaguita(x, w * .055)); at(x, c, h * .36, 0, 1, () => sampaguita(x, w * .075));
    stack(x, inviting(w, { hot: GREEN, weight: 700, size: .125 }), { cx: c, top: h * .408, room: h * .315, max: w * .78, centre: 1 }); code(x, links.rsvp, c, h * .735, q); words(x, reply(), { cx: c, y: h * .735 + q + w * .035, size: w * .034, family: P.body, weight: 700, colour: GREEN, max: w * .7 });
  },
  sign(x, w, h, links) {   // the window of an old house
    const u = w / 1080, c = w / 2, { url, says } = scan(links); x.fillStyle = DARK; x.fillRect(0, 0, w, h); const l = w * .06, t = h * .045, bw = w * .88, bh = h * .62; slab(x, l - 14 * u, t - 14 * u, bw + 28 * u, bh + 28 * u, 0, mix(WOOD, WHITE, .1)); capiz(x, l, t, bw, bh, 9, 10, u); const a = w * .18, aw = w * .64; slab(x, a, t + bh * .09, aw, bh * .82, 0, '#FFFBF0', GOLD, 7 * u); x.strokeStyle = GOLD; x.lineWidth = 2 * u; x.strokeRect(a + 20 * u, t + bh * .09 + 20 * u, aw - 40 * u, bh * .82 - 40 * u);
    stack(x, welcoming(w, { hot: GREEN, weight: 700, size: .135 }), { cx: c, top: t + bh * .2, room: bh * .56, max: aw * .84, centre: 1 }); const swag = k => [a + aw * k, t + bh * .09 + Math.sin(k * Math.PI) * h * .05]; for (let i = 0; i < 52; i++) { const [p, q] = swag(i / 51); at(x, p, q, i * 2.1, u, () => leaf(x, 52, 15, i % 2 ? GREEN : mix(GREEN, WHITE, .3))); } garland(x, swag, 26, 1, 17 * u);
    const top = h * .7, q = w * .29; x.fillStyle = WOOD; x.fillRect(0, h * .685, w, 26 * u); for (let i = 0; i < 24; i++) { const px = (i + .5) * w / 24; x.fillStyle = mix(WOOD, WHITE, .12); x.beginPath(); x.ellipse(px, h * .83, 13 * u, h * .075, 0, 0, TAU); x.fill(); at(x, px, h * .72, 0, 1, () => dot(x, 13 * u, mix(WOOD, WHITE, .12))); at(x, px, h * .945, 0, 1, () => dot(x, 13 * u, mix(WOOD, WHITE, .12))); } x.fillStyle = WOOD; x.fillRect(0, h * .965, w, h * .04);
    slab(x, w * .1, top + 40 * u, w * .8, q + w * .08, 8 * u, '#FFFBF0', GOLD, 6 * u); code(x, url, w * .86 - q / 2, top + 40 * u + w * .04, q); const room = w * .8 - q - w * .13; stack(x, [{ text: says, size: w * .056, wrap: 1, colour: GREEN, ...serif }, { text: POINT, size: w * .027, wrap: 1, colour: P.mute }], { cx: w * .14 + room / 2, top: top + 40 * u + w * .04, room: q, max: room, centre: 1 });
  },
  four(x, w, h, url, head, hint) { const u = w / 1080, c = w / 2, q = w * .42; linen(x, w, h, u * 1.6); lace(x, w, 70 * u, u * 1.4, 1); at(x, c, h * .29, 0, 1, () => abaniko(x, w * .26, u * 1.3)); para(x, head, c, h * .37, w * .088, w * .8, { ...serif, colour: GREEN }); code(x, url, c, h * .46, q); words(x, hint, { cx: c, y: h * .82, size: w * .042, family: P.body, weight: 700, colour: P.ink, max: w * .8 }); words(x, K.couple, { cx: c, y: h * .9, size: w * .075, ...slant, colour: GREEN, max: w * .74 }); }
};

// ---------- seat finder: woven into a banig ----------
const DIGITS = ['01110100011000110001100011000101110', '00100011000010000100001000010001110', '01110100010000100010001000100011111', '01110100010000100110000011000101110', '00010001100101010010111110001000010', '11111100001111000001000011000101110', '01110100001000011110100011000101110', '11111000010001000100010000100001000', '01110100011000101110100011000101110', '01110100011000101111000010000101110'];
function banig(text = '') {   // 19 strips wide; a number is woven in darker strips
  const wide = Math.max(19, text.length * 6 + 5), left = Math.floor((wide - text.length * 6 + 1) / 2), el = make('div', { className: 'banig', 'aria-hidden': 'true', style: `--n:${wide}` });
  let s = ''; for (let r = 0; r < 13; r++) for (let c = 0; c < wide; c++) { const k = c - left, on = text && r > 2 && r < 10 && k >= 0 && k % 6 < 5 && DIGITS[text[k / 6 | 0]]?.[(r - 3) * 5 + k % 6] === '1', side = c < 2 || c >= wide - 2 || r < 1 || r > 11; s += `<i class="${on ? 'on' : side ? 'rim' : (r + c) % 4 === 0 && !text ? 'dye' : ''}${(r + c) % 2 ? ' under' : ''}" style="--d:${r}"></i>`; } el.innerHTML = s; return el;
}
export const seat = {
  before: () => banig(), looking(out) { const b = banig(); b.classList.add('weave'); out.replaceChildren(b); },
  show(d) { const { number, group } = seated(d); return make('div', { className: 'mat' }, line(`Mabuhay, ${d.name}!`, 'hail'), line(number ? 'Your table is ' + d.table : 'You’re at', 'yours'), number && d.table.length < 4 ? banig(d.table) : line(d.table, 'table long'), ...lines3(d, group)); }
};

// ---------- photo wall: capiz windows ----------
export function wall(photos, card) {
  const n = innerWidth > 640 ? 3 : 2, cols = Array.from({ length: n }, (_, i) => ({ el: make('div'), h: i % 2 * .1 }));
  for (const p of photos) { const c = cols.reduce((a, b) => b.h < a.h - .01 ? b : a), f = card(p), b = f.querySelector('button'), m = make('div', { className: 'casement' }); c.h += p.h / p.w + .5; b.before(m); m.append(make('i', { className: 'shells' }), b, make('i', { className: 'rails' })); b.append(make('i', { className: 'leafed' }), make('i', { className: 'leafed' })); c.el.append(f); }
  return cols.map(c => c.el);
}

// ---------- gift registry: a bayong for each account ----------
const BAYONG = '<svg viewBox="0 0 100 96" aria-hidden="true"><path class="grip" d="M30 42C28 4 72 4 70 42"/><path class="bag" d="M12 38H88L80 90Q50 96 20 90Z"/><g class="weft"><path d="M15 50H85M16 62H84M18 74H82M20 85H80M28 38L32 91M42 38L44 93M58 38L56 93M72 38L68 91"/></g><path class="hem" d="M11 34H89V44H11Z"/><g class="bloom"><circle cx="50" cy="63" r="6"/><circle cx="50" cy="51" r="7"/><circle cx="61" cy="59" r="7"/><circle cx="57" cy="72" r="7"/><circle cx="43" cy="72" r="7"/><circle cx="39" cy="59" r="7"/></g></svg>';
export function gifts(items, tabs, box) { [...tabs.children].forEach(b => b.insertAdjacentHTML('afterbegin', BAYONG)); return make('div', { className: 'market' }, tabs, box); }
