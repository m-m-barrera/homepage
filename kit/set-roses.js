// The Eighteen roses collection. A night at the ball: eighteen roses, a dance card, a gilded mirror, a sealed envelope,
// a gallery of gold frames, a jewellery box and eighteen candles.
import { K, make } from './lib.js';
import { mix, words, dot, ring, leaf, ease, clamp } from './art.js';
import { W, H, P, cover, show } from './video.js';
import { at, sheet, middle, shadow, fit, type, shape, smooth, back, long, WORDS } from './thanks.js';
import { code, para, part } from './print.js';
import { big } from './ninong.js';

const C = W / 2, TAU = Math.PI * 2, RED = P.me, WINE = mix(P.me, '#1A0509', .62), NIGHT = mix(P.me, '#0C0306', .82), IVORY = '#FFF8F0', GOLD = '#C99A4B', PALE = '#F1D9A2', INK = P.ink, GREEN = P.mono;
await document.fonts.load(`italic 500 40px ${P.display}`, 'ABCabc123&ñ').catch(() => {});
const debut = K.words.type === 'debut';

// ---------- drawings ----------
function petalled(x, light, deep) {
  for (let i = 0; i < 5; i++) at(x, 0, 0, i * TAU / 5 + .3, 1, () => at(x, 40, 0, 0, 1, () => leaf(x, 34, 11, GREEN)));
  [[6, 31, 25], [6, 21, 21], [5, 12, 16], [3, 5, 11]].forEach(([n, far, r], k) => { for (let i = 0; i < n; i++) { const a = i * TAU / n + k * .55; x.beginPath(); x.arc(Math.cos(a) * far, Math.sin(a) * far, r, 0, TAU); x.fillStyle = mix(light, deep, k / 3.2 + (i % 2) * .08); x.fill(); x.strokeStyle = mix(light, '#FFFFFF', .28 - k * .06); x.lineWidth = 1.6; x.stroke(); } });
  x.beginPath(); for (let i = 0; i < 26; i++) { const a = i * .5, r = 1 + i * .42; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.strokeStyle = mix(deep, '#000000', .35); x.lineWidth = 2; x.stroke();
}
const cut = [[mix(RED, '#FFFFFF', .14), mix(RED, '#000000', .3)], [mix(RED, '#FFFFFF', .42), mix(RED, '#000000', .02)], [mix(RED, '#FFFFFF', .76), mix(RED, '#FFFFFF', .36)]].map(c => sheet(300, 300, x => { x.translate(150, 150); x.scale(2, 2); petalled(x, ...c); }));
const rose = (x, i, s = 1) => { x.save(); x.scale(s / 2, s / 2); middle(x, cut[i % 3]); x.restore(); };   // about 120 across
const sprig = (x, s = 1) => at(x, 0, 0, 0, s, () => { for (const [a, k] of [[-2.7, 1], [-2.1, .8], [-.4, 1], [.3, .85], [2.6, .8]]) at(x, 0, 0, a, k, () => leaf(x, 130, 34, GREEN, mix(GREEN, '#FFFFFF', .4))); [[-52, 24, 1, .95], [50, 32, 2, .85], [4, -34, 0, 1.25], [-6, 62, 0, .8]].forEach(([a, b, i, z]) => at(x, a, b, i, z, () => rose(x, i))); });
function gild(x, l, t, w, h) { const g = x.createLinearGradient(l, t, l + w, t + h); [[0, '#8F6426'], [.18, PALE], [.36, GOLD], [.55, '#FBEBC1'], [.74, GOLD], [1, '#8F6426']].forEach(s => g.addColorStop(...s)); return g; }
function notched(x, l, t, w, h, r) { x.beginPath(); x.moveTo(l + r, t); x.lineTo(l + w - r, t); x.arc(l + w, t, r, Math.PI, Math.PI / 2, true); x.lineTo(l + w, t + h - r); x.arc(l + w, t + h, r, -Math.PI / 2, Math.PI, true); x.lineTo(l + r, t + h); x.arc(l, t + h, r, 0, -Math.PI / 2, true); x.lineTo(l, t + r); x.arc(l, t, r, Math.PI / 2, 0, true); x.closePath(); }
function damask(x, w, h, u, base = WINE) {   // striped wallpaper with small roses
  x.fillStyle = base; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,220,200,.045)'; for (let i = 0; i * 180 * u < w; i++) x.fillRect(i * 180 * u, 0, 90 * u, h);
  x.fillStyle = 'rgba(255,214,190,.08)'; for (let i = 0; i * 90 * u < w; i++) for (let j = 0; j * 220 * u < h; j++) at(x, (i + .5) * 90 * u, (j + (i % 2 ? .5 : 0)) * 220 * u + 60 * u, 0, u, () => { for (let k = 0; k < 4; k++) at(x, 0, 0, k * TAU / 4, 1, () => { x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(9, -12, 9, -26, 0, -36); x.bezierCurveTo(-9, -26, -9, -12, 0, 0); x.fill(); }); });
}
const serif = { family: P.display };
const put = (x, text, y, size, o = {}) => words(x, text, { cx: C, y, size, family: P.body, colour: INK, max: W * .8, ...o });

// ---------- save the date: eighteen roses, one for every year ----------
const EIGHTEEN = [[222, 520], ...Array.from({ length: 6 }, (_, i) => [335, 440 + i * 150]), ...[1, 2, 3, 4].map(i => { const a = Math.PI / 2 + i * TAU / 5; return [700 + Math.cos(a) * 150, 590 + Math.sin(a) * 160]; }), ...Array.from({ length: 7 }, (_, i) => { const a = -Math.PI / 2 + i * TAU / 7; return [700 + Math.cos(a) * 190, 975 + Math.sin(a) * 218]; })];
const HEART = Array.from({ length: 18 }, (_, i) => { const a = i * TAU / 18; return [C + 26 * 16 * Math.sin(a) ** 3, 740 - 26 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))]; });
export function save(photo) {
  const spots = debut ? EIGHTEEN : HEART, cy = 690, r = 410, name = K.second ? `${K.first} & ${K.second}` : K.couple;
  const stage = sheet(W, H, x => {
    const g = x.createRadialGradient(C, 760, 60, C, 760, 1150); g.addColorStop(0, '#FFFDF9'); g.addColorStop(.55, P.bg); g.addColorStop(1, mix(P.bg, RED, .2)); x.fillStyle = g; x.fillRect(0, 0, W, H);
    for (const d of [0, 1]) { x.save(); if (d) { x.translate(W, 0); x.scale(-1, 1); } for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(i * 30, 0); x.lineTo(i * 30 + 32, 0); x.bezierCurveTo(i * 22 + 24, 700, i * 13 + 15, 1250, i * 24 + 26, H); x.lineTo(i * 24, H); x.bezierCurveTo(i * 13, 1250, i * 22, 700, i * 30, 0); x.fillStyle = mix(RED, i % 2 ? '#000000' : '#FFFFFF', i % 2 ? .32 : .02); x.fill(); } x.restore(); }   // the curtains
    x.fillStyle = mix(RED, '#000000', .32); x.fillRect(0, 0, W, 60); x.fillStyle = gild(x, 0, 60, W, 14); x.fillRect(0, 60, W, 14); for (let i = 0; i < 36; i++) { x.fillStyle = i % 2 ? GOLD : PALE; x.fillRect(i * 30 + 4, 74, 22, 26); }
  });
  return {
    seconds: 15, music: 15, poster: 11, still: debut ? 5.2 : 11, draw(x, t) {
      x.drawImage(stage, 0, 0); const m = smooth((t - 5.7) / 1.3), landed = clamp((t - .4) / .22, 0, 18) && Math.min(18, Math.floor((t - .55) / .23) + 1);
      if (m > .3) { x.save(); x.globalAlpha = (m - .3) / .7; at(x, C, cy, 0, 1, () => { ring(x, r, mix(GREEN, '#FFFFFF', .15), 7); for (let i = 0; i < 36; i++) at(x, 0, 0, i * TAU / 36 + .05, 1, () => at(x, r, 0, i % 2 ? .9 : 2.2, 1, () => leaf(x, 72, 19, i % 3 ? GREEN : mix(GREEN, '#FFFFFF', .3)))); }); x.restore(); }
      if (photo && m > .5) { x.save(); x.globalAlpha = clamp((m - .5) * 2); x.beginPath(); x.arc(C, cy, 338, 0, TAU); x.clip(); cover(x, photo, 1.04 + (t - 6) * .008, x.globalAlpha, [C - 338, cy - 338, 676, 676]); x.restore(); }
      spots.forEach(([a, b], i) => {
        const s = t - .4 - i * .23; if (s < 0) return; const f = back(s / .6), q = i * TAU / 18 - Math.PI / 2 + (1 - m) * 1.1, u = a + (C + Math.cos(q) * r - a) * m, v = b + (cy + Math.sin(q) * r - b) * m;
        at(x, u, v - (1 - ease(s / .45)) * 700, (1 - f) * 2.5 + i + Math.sin(t * .8 + i) * .05, (1.26 - m * .16) * (.5 + f * .5), () => rose(x, i % 5 === 3 ? 2 : i % 2));
      });
      if (t < 5.9 && debut) {
        const a = 1 - clamp((t - 5.4) / .4);
        if (landed > 0) put(x, String(landed), 1560, 150, { ...serif, colour: RED, alpha: a });
        put(x, landed === 1 ? 'rose' : 'roses', 1640, 56, { alpha: a * clamp(t - .4), colour: P.mute });
        put(x, 'One for every year', 1760, 56, { alpha: a * ease((t - 4.2) / .6), italic: true, ...serif });
      }
      if (t > 6.6) {
        const f = big(x, name, photo ? 150 : 170, photo ? 860 : 560), a = d => ease((t - d) / .8), n = f.rows.length; let y = photo ? 1330 : cy - (n - 1) * f.size * .55 + f.size * .3;
        f.rows.forEach((s, i) => put(x, s, y + i * f.size * 1.08, f.size, { ...serif, italic: true, colour: INK, alpha: a(6.8 + i * .15) }));
        if (!photo) put(x, 'Save the date', cy - n * f.size * .55 - 60, 52, { alpha: a(6.6), colour: RED, weight: 700, max: 440 });
        y = photo ? y + (n - 1) * f.size * 1.08 + 100 : 1330; put(x, K.words.video, y, 72, { ...serif, italic: true, colour: RED, alpha: a(7.7) });
        put(x, K.dateLong, y + 150, 118, { ...serif, alpha: a(8.1) }); put(x, K.day, y + 238, 54, { alpha: a(8.4), colour: P.mute }); put(x, K.place || 'Venue to follow', y + 330, 60, { weight: 700, alpha: a(8.7), max: 700 }); put(x, 'Formal invitation to follow', 1845, 44, { alpha: a(9.6), colour: P.mute, max: 640 });
      }
      for (let i = 0; i < 12 && t > 5.6; i++) at(x, (i * 251 + Math.sin(t + i) * 60) % W, (i * 317 + t * (90 + i * 9)) % (H + 100) - 50, t + i * 2, .9, () => { x.beginPath(); x.ellipse(0, 0, 20, 13, 0, 0, TAU); x.fillStyle = mix(RED, '#FFFFFF', .2 + i % 3 * .2); x.fill(); });
    }
  };
}

// ---------- thank-you: eighteen candles ----------
function flame(x, t, i, s = 1) {
  const f = 1 + Math.sin(t * 9 + i * 2) * .08; x.save(); const g = x.createRadialGradient(0, -34 * s, 0, 0, -34 * s, 150 * s); g.addColorStop(0, 'rgba(255,200,110,.5)'); g.addColorStop(1, 'rgba(255,180,90,0)'); x.fillStyle = g; x.fillRect(-150 * s, -184 * s, 300 * s, 300 * s);
  x.scale(s, s * f); x.rotate(Math.sin(t * 5 + i) * .06); x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(-22, -16, -14, -44, 0, -72); x.bezierCurveTo(14, -44, 22, -16, 0, 0); x.fillStyle = '#FFB84D'; x.fill(); x.beginPath(); x.moveTo(0, -4); x.bezierCurveTo(-10, -14, -7, -28, 0, -44); x.bezierCurveTo(7, -28, 10, -14, 0, -4); x.fillStyle = '#FFF6D8'; x.fill(); x.restore();
}
const STAND = Array.from({ length: 18 }, (_, i) => { const row = i < 9 ? 0 : 1, k = row ? i - 9 : i; return [92 + k * 112 + (row ? 0 : 0), row ? 1800 : 1690, row ? 150 + (k * 53 % 60) : 200 + (k * 71 % 90), row]; });
export const thanks = {
  id: 'candles', name: debut ? 'Eighteen candles' : 'Candlelight', about: 'Candles light one by one, and each one shows a photo from the night. Made for Eighteen roses.',
  fields: [{ id: 'message', label: 'Your message', help: '', value: WORDS.message, max: 180, rows: 4 }],
  make(photos, { message }) {
    const start = 3.6, end = 7, seconds = long(start + end + photos.length * 2.3), each = (seconds - start - end) / photos.length, last = seconds - end, blow = seconds - 1.9;
    const room = sheet(W, H, x => { damask(x, W, H, 1, NIGHT); const g = x.createRadialGradient(C, 1500, 100, C, 1500, 1500); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.7)'); x.fillStyle = g; x.fillRect(0, 0, W, H); });
    const glow = sheet(W, H, x => { const g = x.createRadialGradient(C, 1650, 0, C, 1650, 1500); g.addColorStop(0, 'rgba(255,176,96,.55)'); g.addColorStop(.5, 'rgba(230,110,70,.2)'); g.addColorStop(1, 'rgba(230,110,70,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); });
    const table = sheet(W, H, x => { x.fillStyle = mix(IVORY, '#5A2A20', .35); x.beginPath(); x.ellipse(C, 1960, 900, 190, 0, 0, TAU); x.fill(); for (const [a, b, s, i] of [[40, 1850, 1.4, 0], [150, 1890, 1.1, 1], [1040, 1850, 1.4, 0], [930, 1892, 1.1, 1], [C, 1905, 1.2, 0], [C - 120, 1912, .9, 1], [C + 120, 1912, .9, 1]]) at(x, a, b, i, s, () => rose(x, i)); });
    const sticks = sheet(W, H, x => STAND.forEach(([a, b, h, row]) => { x.fillStyle = row ? '#F5E3CE' : '#D9BFA8'; x.beginPath(); x.roundRect(a - 17, b - h, 34, h + 20, 6); x.fill(); x.fillStyle = 'rgba(120,60,40,.22)'; x.fillRect(a + 5, b - h, 12, h + 20); x.fillStyle = gild(x, a - 34, b, 68, 24); x.beginPath(); x.ellipse(a, b + 16, 36, 13, 0, 0, TAU); x.fill(); x.strokeStyle = '#3A2018'; x.lineWidth = 3; x.beginPath(); x.moveTo(a, b - h); x.lineTo(a, b - h - 12); x.stroke(); }));
    const frames = photos.map(img => { const [a, b] = shape(img, 760, 1080); return sheet(a + 90, b + 90, (x, w, h) => { x.fillStyle = gild(x, 0, 0, w, h); x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(90,55,15,.6)'; x.lineWidth = 3; x.strokeRect(12, 12, w - 24, h - 24); x.strokeRect(36, 36, w - 72, h - 72); cover(x, img, 1, 1, [45, 45, a, b]); }); });
    const said = fit(room.getContext('2d'), message, { w: 780, h: 520, size: 64, family: P.body }), who = big(room.getContext('2d'), K.couple, 140, 860);
    return {
      seconds, poster: 3, draw(x, t) {
        x.drawImage(room, 0, 0); const lit = t < start ? 1 + (t > 2.4) : t < last ? 2 + 16 * clamp((t - start) / (last - start - .6)) : 18, out = clamp((t - blow) / .5);
        x.save(); x.globalAlpha = (.25 + .75 * lit / 18) * (1 - out); x.drawImage(glow, 0, 0); x.restore();
        photos.forEach((_, i) => {
          const from = start + i * each, a = Math.min(ease((t - from) / .7), 1 - clamp((t - from - each + .25) / .4)); if (a <= 0) return; const f = frames[i];
          x.save(); x.globalAlpha = a; at(x, C, 740, (i % 2 ? .012 : -.012), .97 + (t - from) * .012, () => { shadow(x, f.width, f.height, .7); middle(x, f); }); x.restore();
        });
        const a = show(t, .5, start); if (a > 0) { put(x, WORDS.thanks, 760, 150, { ...serif, italic: true, colour: PALE, alpha: a }); put(x, WORDS.celebrating, 860, 56, { colour: '#F3DCCB', alpha: a }); }
        if (t > last) { const top = 660 - said.tall / 2 - 60; x.save(); x.globalAlpha = 1 - out; type(x, said, C, top, '#FFF1E2', i => ease((t - last - .3 - i * .12) / .7), true); x.restore(); let y = top + said.tall + 60; who.rows.forEach(r => { y += who.size; put(x, r, y, who.size, { ...serif, italic: true, colour: PALE, alpha: ease((t - last - 1) / .8) }); }); put(x, K.dateLong, y + 90, 48, { colour: '#F3DCCB', alpha: ease((t - last - 1.3) / .8) }); }
        x.drawImage(sticks, 0, 0);
        STAND.forEach(([p, q, h], i) => { const n = (i * 7) % 18, k = clamp(lit - n); if (k > 0 && out < 1) at(x, p, q - h - 6, 0, 1, () => flame(x, t, i, k * (1 - out))); if (out > 0) { x.save(); x.globalAlpha = .4 * (1 - clamp((t - blow - .4) / 1.4)); x.strokeStyle = '#EADCD6'; x.lineWidth = 5; x.beginPath(); x.moveTo(p, q - h - 12); x.bezierCurveTo(p + 24, q - h - 70 - out * 40, p - 26, q - h - 120 - out * 60, p + 10, q - h - 170 - out * 120); x.stroke(); x.restore(); } });
        x.drawImage(table, 0, 0);
      }
    };
  }
};

// ---------- the printed pieces ----------
function tassel(x, px, py, u, len) {   // the cord and tassel a dance card was worn by
  x.strokeStyle = RED; x.lineWidth = 7 * u; x.beginPath(); x.moveTo(px - 60 * u, py); x.bezierCurveTo(px - 30 * u, py + len * .4, px + 26 * u, py + len * .3, px, py + len); x.moveTo(px + 24 * u, py - 8 * u); x.bezierCurveTo(px + 54 * u, py + len * .3, px - 20 * u, py + len * .5, px, py + len); x.stroke();
  at(x, px, py + len, .04, u, () => { x.fillStyle = gild(x, -20, -20, 40, 40); x.beginPath(); x.arc(0, 0, 19, 0, TAU); x.fill(); for (let i = -5; i < 6; i++) { x.beginPath(); x.moveTo(i * 2.4, 14); x.quadraticCurveTo(i * 5.5, 70, i * 6 + (i % 2) * 2, 142 - Math.abs(i) * 2); x.strokeStyle = mix(RED, '#000000', i % 2 ? .25 : 0); x.lineWidth = 6; x.stroke(); } x.fillStyle = GOLD; x.fillRect(-17, 24, 34, 9); });
}
export const print = {
  card(x, w, h, links) {   // a dance card: the evening, number by number
    const u = w / 1080, c = w / 2, max = w * .72; damask(x, w, h, u); const m = w * .068; x.save(); x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 30 * u; notched(x, m, m, w - m * 2, h - m * 2, 62 * u); x.fillStyle = IVORY; x.fill(); x.restore();
    x.strokeStyle = GOLD; x.lineWidth = 4 * u; notched(x, m + 18 * u, m + 18 * u, w - m * 2 - 36 * u, h - m * 2 - 36 * u, 62 * u); x.stroke(); x.lineWidth = 1.6 * u; notched(x, m + 28 * u, m + 28 * u, w - m * 2 - 56 * u, h - m * 2 - 56 * u, 62 * u); x.stroke();
    const [above, below] = K.words.card; let y = h * .135; if (above) words(x, above, { cx: c, y, size: w * .036, family: P.body, colour: P.mute, max: w * .56 });
    const f = big(x, K.second ? `${K.first} & ${K.second}` : K.couple, w * .125, max); y += w * .025; f.rows.forEach(r => { y += f.size * 1.02; words(x, r, { cx: c, y, size: f.size, family: P.display, italic: true, colour: RED, max }); }); if (above === '' || !debut) { y += w * .06; words(x, below, { cx: c, y, size: w * .034, family: P.body, colour: P.mute, max }); }
    const rows = [['When', `${K.day}, ${K.dateLong}`], ['Where', part('Ceremony') || K.place || 'Venue to follow'], ...(part('Reception') ? [[K.words.details.Reception || 'Reception', part('Reception')]] : []), ...(part('Dress code') ? [['Dress code', part('Dress code')]] : [])].slice(0, 4), top = y + w * .055, step = Math.min(w * .13, (h * .64 - top) / rows.length);
    rows.forEach(([k, v], i) => { const b = top + step * (i + .72), l = w * .16; at(x, l + 26 * u, b - 14 * u, 0, u * .68, () => rose(x, i % 2)); x.textAlign = 'left'; x.fillStyle = P.mute; x.font = `500 ${w * .026}px ${P.body}`; x.fillText(k, l + 78 * u, b - 32 * u); let s = w * .037; x.font = `700 ${s}px ${P.body}`; const wide = x.measureText(v).width, room = w * .61; if (wide > room) x.font = `700 ${s *= room / wide}px ${P.body}`; x.fillStyle = INK; x.fillText(v, l + 78 * u, b + 10 * u); x.strokeStyle = GOLD; x.lineWidth = 3 * u; x.lineCap = 'round'; x.setLineDash([.1, 11 * u]); x.beginPath(); x.moveTo(l + 78 * u, b + 28 * u); x.lineTo(w - l, b + 28 * u); x.stroke(); x.setLineDash([]); });
    const q = w * .255, t = h * .665; code(x, links.rsvp, c, t, q); for (const d of [-1, 1]) at(x, c + d * w * .245, t + q * .62, d * .3, u * 1.05, () => sprig(x));
    words(x, debut ? 'Save me a dance' : 'Scan to reply', { cx: c, y: t + q + w * .055, size: w * .05, family: P.display, italic: true, colour: RED, max: w * .5 }); words(x, K.rsvpBy ? `Scan to reply by ${K.rsvpBy}` : debut ? 'Scan to reply' : 'We hope you can come', { cx: c, y: t + q + w * .098, size: w * .03, family: P.body, weight: 700, colour: INK, max: w * .5 });
    tassel(x, w * .885, m + 60 * u, u, h * .1);
  },
  sign(x, w, h, links) {   // a gilded mirror on the ballroom wall
    const u = w / 1080, c = w / 2; damask(x, w, h, u); const l = w * .1, t = h * .055, bw = w * .8, bh = h * .87;
    const arch = d => { const r = bw / 2 - d; x.beginPath(); x.moveTo(l + d, t + bh - d); x.lineTo(l + d, t + bw * .46); x.ellipse(c, t + bw * .46, r, bw * .46 - d, 0, Math.PI, TAU); x.lineTo(l + bw - d, t + bh - d); x.closePath(); };
    x.save(); x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 50 * u; x.shadowOffsetY = 16 * u; arch(0); x.fillStyle = gild(x, l, t, bw, bh); x.fill(); x.restore(); x.strokeStyle = 'rgba(100,60,15,.55)'; x.lineWidth = 4 * u; arch(16 * u); x.stroke(); arch(44 * u); x.stroke();
    arch(54 * u); const g = x.createLinearGradient(l, t, l + bw, t + bh); g.addColorStop(0, '#FFFDFA'); g.addColorStop(.5, '#FBEFE8'); g.addColorStop(1, '#F3DDD5'); x.fillStyle = g; x.fill(); x.save(); x.clip(); x.fillStyle = 'rgba(255,255,255,.6)'; x.beginPath(); x.moveTo(l, h * .5); x.lineTo(l + bw * .7, t); x.lineTo(l + bw * .86, t); x.lineTo(l, h * .62); x.fill(); x.restore();
    const [above, below] = K.words.sign, max = bw * .72; words(x, above, { cx: c, y: h * .215, size: w * .036, family: P.body, colour: P.mute, max: bw * .6 }); const f = big(x, K.second ? `${K.first} & ${K.second}` : K.couple, w * .13, max); let y = h * .225; f.rows.forEach(r => { y += f.size * 1.05; words(x, r, { cx: c, y, size: f.size, family: P.display, italic: true, colour: RED, max }); });
    if (below) { y += w * .065; words(x, below, { cx: c, y, size: w * .042, family: P.body, weight: 700, colour: INK, max }); } words(x, K.dateLong, { cx: c, y: y + w * .07, size: w * .042, family: P.body, colour: INK, max });
    const q = w * .27, s = h * .515, seat = K.has.includes('seat'), wall = K.has.includes('photos'); code(x, seat || wall ? links.welcome : links.rsvp, c, s, q);
    words(x, seat && wall ? 'Find your seat and share your photos' : seat ? 'Find your seat' : wall ? 'Share your photos' : 'Scan to open our invitation', { cx: c, y: s + q + w * .065, size: w * .042, family: P.display, italic: true, colour: RED, max: bw * .74 }); words(x, 'Point your phone camera at the code', { cx: c, y: s + q + w * .105, size: w * .024, family: P.body, colour: P.mute, max });
    [[.11, .925, 1.8, 0], [.26, .945, 1.35, .5], [.06, .84, 1.1, 1], [.37, .955, .9, 0], [.87, .125, 1.7, 2], [.74, .085, 1.2, 0], [.9, .22, 1.15, 1]].forEach(([a, b, z, r]) => at(x, w * a, h * b, r, u * z, () => sprig(x)));
  },
  four(x, w, h, url, head, hint) {
    const u = w / 1080, c = w / 2; damask(x, w, h, u * 1.4); notched(x, w * .08, w * .08, w * .84, h - w * .16, w * .08); x.fillStyle = IVORY; x.fill(); x.strokeStyle = GOLD; x.lineWidth = 6 * u; notched(x, w * .105, w * .105, w * .79, h - w * .21, w * .08); x.stroke();
    para(x, head, c, h * .24, w * .082, w * .66, { family: P.display, italic: true, colour: RED }); code(x, url, c, h * .33, w * .42); words(x, hint, { cx: c, y: h * .7, size: w * .038, family: P.body, weight: 700, colour: INK, max: w * .7 }); words(x, K.couple, { cx: c, y: h * .765, size: w * .055, family: P.display, colour: RED, max: w * .6 }); at(x, c, h * .875, 0, u * .95, () => sprig(x));
  }
};

// ---------- seat finder: your sealed envelope ----------
const SEAL = `<svg class="seal" viewBox="-40 -40 80 80" aria-hidden="true"><path class="wax" d="M0-36Q9-31 16-32Q22-24 30-20Q30-10 36-1Q30 8 31 17Q22 22 17 31Q8 29 0 36Q-9 30-17 31Q-21 22-31 18Q-30 8-36 0Q-31-9-31-18Q-22-22-17-31Q-8-30 0-36Z"/><g class="mark">${[0, 72, 144, 216, 288].map(r => `<circle cx="11" r="9.5" transform="rotate(${r})"/>`).join('')}${[36, 156, 276].map(r => `<circle cx="5" r="6" transform="rotate(${r})"/>`).join('')}</g></svg>`;
export const seat = {
  before() { const el = make('div', { className: 'tray', 'aria-hidden': 'true' }); el.innerHTML = Array.from({ length: 9 }, (_, i) => `<i class="shut" style="--i:${i}">${SEAL}</i>`).join(''); return el; },
  looking: out => out.firstElementChild?.classList.add('sorting'),
  show(d) {
    const line = (text, cls) => text && make('p', { className: cls, textContent: text }), group = d.group && d.group !== d.name ? 'Seated with ' + (/\bfamily$/i.test(d.group) && !/^(the|our)\b/i.test(d.group) ? 'the ' : '') + d.group : '';
    const el = make('div', { className: 'letter' }, make('div', { className: 'slip' }, ...[line(d.name, 'to'), line(/^\d+$/.test(d.table) ? 'Table ' + d.table : d.table, 'table'), line(d.tableName, 'named'), line(d.directions, 'where'), line(group, 'note')].filter(Boolean)), make('i', { className: 'pocket' }));
    el.insertAdjacentHTML('afterbegin', '<i class="flap"></i><i class="back"></i>'); el.insertAdjacentHTML('beforeend', SEAL); return el;
  }
};

// ---------- photo wall: a gallery of gold frames ----------
export function wall(photos, card) {
  const n = innerWidth > 640 ? 3 : 2, cols = Array.from({ length: n }, (_, i) => ({ el: make('div'), h: i % 2 * .16 }));
  for (const p of photos) { const c = cols.reduce((a, b) => b.h < a.h - .01 ? b : a), f = card(p); c.h += p.h / p.w + .42; const b = f.querySelector('button'); const g = make('div', { className: 'gilt' }); b.before(g); g.append(b); c.el.append(f); }
  return cols.map(c => c.el);
}

// ---------- gift registry: a jewellery box with a drawer for each account ----------
export function gifts(items, tabs, box) {
  const lid = make('div', { className: 'lid', 'aria-hidden': 'true' }); lid.innerHTML = '<svg viewBox="0 0 340 150"><path class="gold" d="M14 150V60Q14 10 64 10H276Q326 10 326 60V150Z"/><path class="velvet" d="M26 150V64Q26 22 68 22H272Q314 22 314 64V150Z"/><ellipse class="gold" cx="170" cy="88" rx="66" ry="50"/><ellipse class="glass" cx="170" cy="88" rx="58" ry="42"/><path class="shine" d="M136 104L176 52H192L146 116Z"/><g class="pearls">' + Array.from({ length: 11 }, (_, i) => `<circle cx="${40 + i * 6.4}" cy="${70 + Math.sin(i / 10 * Math.PI) * 44}" r="4.6"/><circle cx="${300 - i * 6.4}" cy="${70 + Math.sin(i / 10 * Math.PI) * 44}" r="4.6"/>`).join('') + '</g></svg>';
  const chest = make('div', { className: 'chest' }, lid, tabs), pulls = [...tabs.children];
  pulls.forEach(b => b.addEventListener('click', () => b.after(box))); tabs.insertBefore(box, pulls[1] || null);   // the drawer opens right under its own front
  return chest;
}
