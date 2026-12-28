// The Space mission collection. A countdown and launch, a crew pass, a hatch, a radar that finds your planet,
// a row of portholes, a control panel and photos sent home by satellite.
import { K, make } from './lib.js';
import { mix, words, dot, ring, ease, clamp } from './art.js';
import { W, H, P, cover, show } from './video.js';
import { at, sheet, middle, fit, type, shape, smooth, back, long, WORDS } from './thanks.js';
import { code, para, part } from './print.js';
import { big } from './ninong.js';

const C = W / 2, TAU = Math.PI * 2, SUN = P.me, DEEP = '#0B0D2E', NIGHT = '#120F3A', VIOLET = '#3A2A86', HULL = '#D9D8EA', STEEL = '#9A98BC', FIRE = '#F26B3A', SKY = '#8FD3FF', WHITE = '#FFFFFF', INK = '#1A1550';
const orbit = { family: P.display, weight: 700 };
const put = (x, text, y, size, o = {}) => words(x, text, { cx: C, y, size, family: P.body, colour: WHITE, max: W * .84, ...o });
const spot = (i, k) => (Math.sin(i * k) * 43758.5453 % 1 + 1) % 1;   // the same scatter every time

// ---------- drawings ----------
function stars(x, w, h, n, u = 1, t = 0) { for (let i = 0; i < n; i++) { x.globalAlpha = .35 + .6 * Math.abs(Math.sin(t * 1.3 + i)); x.fillStyle = i % 9 ? WHITE : SUN; const r = (1.4 + i % 4) * u; x.beginPath(); x.arc(spot(i, 12.9898) * w, spot(i, 78.233) * h, r, 0, TAU); x.fill(); } x.globalAlpha = 1; }
const WORLDS = [['#F2A65A', '#D9713B', 1], ['#4FA8D8', '#2B6FB0', 0], ['#EF6F8E', '#B83B66', 0], ['#8FD18B', '#3F8F74', 1], ['#B9A5F0', '#6B4FD0', 0], ['#FFD166', '#E08E2B', 1], ['#C9C6E0', '#8D88B8', 0]];
function planet(x, r, i) {
  const [a, b, belt] = WORLDS[i % WORLDS.length], loop = front => { x.beginPath(); x.ellipse(0, 0, r * 1.75, r * .42, -.3, front ? 0 : Math.PI, front ? Math.PI : TAU); x.strokeStyle = mix(a, WHITE, .55); x.lineWidth = r * .15; x.stroke(); };
  if (belt) loop(false);
  x.save(); x.beginPath(); x.arc(0, 0, r, 0, TAU); const g = x.createRadialGradient(-r * .4, -r * .45, r * .1, 0, 0, r * 1.15); g.addColorStop(0, mix(a, WHITE, .35)); g.addColorStop(.45, a); g.addColorStop(1, mix(b, '#000022', .35)); x.fillStyle = g; x.fill(); x.clip();
  x.globalAlpha *= .3; x.fillStyle = b;
  if (i % 7 === 1) { for (const [p, q, s] of [[-.4, -.3, .42], [.35, .1, .5], [-.2, .55, .3], [.55, -.6, .25]]) { x.beginPath(); x.ellipse(p * r, q * r, s * r, s * r * .6, p, 0, TAU); x.fillStyle = '#7FE08A'; x.globalAlpha = .75; x.fill(); } }
  else if (i % 2) for (const [p, q, s] of [[-.4, -.2, .2], [.3, .3, .26], [.1, -.55, .13], [-.3, .5, .14], [.6, -.2, .11]]) { x.beginPath(); x.arc(p * r, q * r, s * r, 0, TAU); x.fill(); }
  else for (const q of [-.55, -.1, .38]) { x.beginPath(); x.moveTo(-r, q * r); x.quadraticCurveTo(0, (q + .2) * r, r, q * r); x.lineTo(r, (q + .17) * r); x.quadraticCurveTo(0, (q + .37) * r, -r, (q + .17) * r); x.fill(); }
  x.restore(); if (belt) loop(true);
}
function rocket(x, t, on = 1, face) {   // about 200 wide and 520 tall, its nose up
  if (on) { const f = 1 + Math.sin(t * 40) * .14; at(x, 0, 236, 0, 1, () => { for (const [c, w, h] of [[FIRE, 62, 300], ['#FFB347', 42, 220], ['#FFF3C4', 22, 130]]) { x.beginPath(); x.moveTo(-w, 0); x.quadraticCurveTo(-w * .9, h * .45 * f, 0, h * f * on); x.quadraticCurveTo(w * .9, h * .45 * f, w, 0); x.fillStyle = c; x.fill(); } }); }
  x.fillStyle = '#EF476F'; for (const d of [-1, 1]) { x.beginPath(); x.moveTo(d * 84, 60); x.quadraticCurveTo(d * 168, 130, d * 150, 262); x.lineTo(d * 70, 206); x.fill(); }
  x.fillStyle = STEEL; x.fillRect(-58, 200, 116, 40);
  x.beginPath(); x.moveTo(0, -290); x.bezierCurveTo(112, -170, 118, 60, 76, 214); x.lineTo(-76, 214); x.bezierCurveTo(-118, 60, -112, -170, 0, -290); const g = x.createLinearGradient(-100, 0, 100, 0); g.addColorStop(0, WHITE); g.addColorStop(.6, '#EDEBFA'); g.addColorStop(1, '#B9B5DA'); x.fillStyle = g; x.fill();
  x.save(); x.clip(); x.fillStyle = '#EF476F'; x.fillRect(-130, -300, 260, 124); x.fillStyle = SUN; x.fillRect(-130, 118, 260, 22); x.restore();
  dot(x, 62, STEEL); x.save(); x.translate(0, -30); dot(x, 60, SUN); dot(x, 47, '#2A2470'); if (face) face(x, 47); else { x.beginPath(); x.arc(0, 0, 36, -2.6, -1.5); x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 8; x.lineCap = 'round'; x.stroke(); } x.restore();
}
const night = (x, w, h, dusk = 0) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, DEEP); g.addColorStop(.62, dusk ? '#2A1B5C' : NIGHT); g.addColorStop(1, dusk ? FIRE : VIOLET); x.fillStyle = g; x.fillRect(0, 0, w, h); };
const bolt = (x, a, b, r) => at(x, a, b, .7, 1, () => { dot(x, r, '#7F7CA6'); x.fillStyle = '#5B5886'; x.fillRect(-r * .7, -r * .13, r * 1.4, r * .26); });
function metal(x, w, h, u) { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#E9E8F5'); g.addColorStop(.5, HULL); g.addColorStop(1, '#B7B4D3'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(70,66,120,.28)'; x.lineWidth = 3 * u; for (const y of [.16, .52, .86]) { x.beginPath(); x.moveTo(0, h * y); x.lineTo(w, h * y); x.stroke(); } }

// ---------- save the date: countdown and lift-off ----------
export function save(photo) {
  const name = K.second ? `${K.first} & ${K.second}` : K.couple, face = photo && ((x, r) => { x.save(); x.beginPath(); x.arc(0, 0, r, 0, TAU); x.clip(); cover(x, photo, 1, 1, [-r, -r, r * 2, r * 2]); x.restore(); });
  const pad = sheet(W, H, x => { night(x, W, H, 1); x.fillStyle = '#1A1238'; x.beginPath(); x.moveTo(0, 1600); x.quadraticCurveTo(C, 1540, W, 1600); x.lineTo(W, H); x.lineTo(0, H); x.fill(); x.fillStyle = '#4A3F80'; x.fillRect(250, 1556, 580, 34); x.fillStyle = SUN; for (let i = 0; i < 10; i++) x.fillRect(256 + i * 58, 1562, 28, 10); x.strokeStyle = '#5C5098'; x.lineWidth = 12; x.beginPath(); x.moveTo(815, 1556); x.lineTo(815, 880); x.moveTo(895, 1556); x.lineTo(895, 880); for (let y = 880; y < 1540; y += 96) { x.moveTo(815, y); x.lineTo(895, y + 96); x.moveTo(895, y); x.lineTo(815, y + 96); } x.stroke(); });
  return {
    seconds: 15, music: 15, poster: 11.5, still: 2, draw(x, t) {
      const go = 5.2, fly = Math.max(0, t - go), rise = fly * fly * 330, space = smooth((t - 6.6) / 1);
      night(x, W, H); stars(x, W, H, 130, 1, t);
      if (space < 1) { x.save(); x.translate(Math.sin(t * 70) * 5 * clamp(fly * 3) * (1 - space), Math.min(rise * .5, 2400)); x.drawImage(pad, 0, 0); x.globalAlpha = .8; stars(x, W, 1100, 60, 1, t); x.restore(); }
      if (t < go + .5) {
        const a = 1 - clamp((t - go + .1) / .4), n = 5 - Math.floor(clamp(t - .2, 0, 4.99)); put(x, 'Save the date', 300, 84, { ...orbit, colour: SUN, alpha: a * ease(t / .5) });
        const f = big(x, name, 60, 880); f.rows.forEach((r, i) => put(x, r, 400 + i * 74, f.size, { weight: 700, alpha: a * ease((t - .2) / .5) }));
        const k = (t - .2) % 1; put(x, t < go ? String(n) : '', 800, 330 * (1.25 - .25 * back(k / .35)), { ...orbit, alpha: a * clamp(k * 6) * (1 - clamp((k - .85) / .15) * .6) });
      }
      if (t > go - .8 && t < 8.4) for (let i = 0; i < 26; i++) { const s = t - go + .8 - i * .06; if (s < 0) continue; const d = (spot(i, 3.7) - .5) * 2; x.globalAlpha = .75 * (1 - clamp(s / 2.6)); x.beginPath(); x.arc(C + d * (160 + s * 420), 1570 + Math.min(rise * .5, 1400) - s * 40, 60 + s * 90, 0, TAU); x.fillStyle = i % 3 ? '#E9E3FA' : '#FFCFA0'; x.fill(); } x.globalAlpha = 1;
      if (t < 7.6) at(x, C + (t > go ? Math.sin(t * 50) * 3 : 0), 1290 - Math.min(rise, 460) - Math.max(0, t - 6.9) ** 2 * 3200, 0, 1.05, () => rocket(x, t, t > go - .7 ? clamp((t - go + .7) / .5) : 0, face));
      if (space > 0) {   // out in space, the date is written over a new world
        const a = d => ease((t - d) / .7), up = back((t - 7.1) / 1.2);
        for (const [p, q, r, i, d] of [[150, 330, 84, 0, 0], [930, 1130, 54, 2, 1], [900, 190, 34, 6, 2]]) at(x, p + (1 - space) * 300, q - (1 - space) * 700 + Math.sin(t + d) * 14, 0, 1, () => planet(x, r, i));
        at(x, C, 2210 + (1 - up) * 900, 0, 1, () => { ring(x, 800, 'rgba(143,211,255,.18)', 50); planet(x, 770, 1); });
        const ang = t * .5 - 4.5; if (t > 7.4) at(x, C + Math.cos(ang) * 470, 1455 + Math.sin(ang * 2) * 26, Math.PI / 2 * Math.sign(-Math.sin(ang)) + .1, .42, () => rocket(x, t, .8, face));
        const f = big(x, name, 150, 940); let y = photo ? 800 : 560; if (photo) at(x, C, 400, 0, back((t - 7.3) / .8), () => { ring(x, 236, SUN, 14); x.save(); x.beginPath(); x.arc(0, 0, 226, 0, TAU); x.clip(); cover(x, photo, 1.03, 1, [-226, -226, 452, 452]); x.restore(); });
        f.rows.forEach((r, i) => put(x, r, y + i * f.size * 1.12, f.size, { ...orbit, alpha: a(7.5 + i * .15) })); y += (f.rows.length - 1) * f.size * 1.12 + 110;
        put(x, K.words.video, y, 62, { colour: SUN, weight: 700, alpha: a(7.9) }); put(x, K.dateLong, y + 175, 104, { ...orbit, colour: SUN, alpha: a(8.3) }); put(x, K.day, y + 265, 56, { alpha: a(8.6), colour: '#D8D2F5' }); put(x, K.place || 'Venue to follow', y + 365, 64, { weight: 700, alpha: a(8.9) });
        put(x, 'Formal invitation to follow', 1800, 48, { weight: 700, alpha: a(9.8) });
      }
    }
  };
}

// ---------- thank-you: photos sent home by satellite ----------
export const thanks = {
  id: 'satellites', name: 'Mission complete', about: 'A rocket flies past your photos, each one carried by its own satellite, and lands with your message. Made for Space mission.',
  fields: [{ id: 'message', label: 'Your message', help: '', value: WORDS.message, max: 180, rows: 4 }],
  make(photos, { message }) {
    const start = 3.4, end = 6.6, seconds = long(start + end + photos.length * 2.3), each = (seconds - start - end) / photos.length, last = seconds - end, GAP = 1500;
    const sats = photos.map((img, n) => { const [a, b] = shape(img, 660, 900); return sheet(1060, b + 320, (x, w, h) => {
      const l = (w - a) / 2, t = 190; x.fillStyle = STEEL; x.fillRect(0, t + b * .5 - 14, w, 28);
      for (const s of [0, 1]) { const pw = l - 62, px = s ? w - pw : 0; for (const d of [-1, 1]) { const py = t + b * .5 + (d < 0 ? -190 : 24); x.fillStyle = '#2B4FA8'; x.fillRect(px, py, pw, 166); x.strokeStyle = SKY; x.lineWidth = 4; x.strokeRect(px + 2, py + 2, pw - 4, 162); for (let i = 1; i < 3; i++) { x.beginPath(); x.moveTo(px + pw * i / 3, py); x.lineTo(px + pw * i / 3, py + 166); x.stroke(); } x.beginPath(); x.moveTo(px, py + 83); x.lineTo(px + pw, py + 83); x.stroke(); } }
      x.fillStyle = STEEL; x.fillRect(w / 2 - 8, 70, 16, 100); x.beginPath(); x.ellipse(w / 2, 76, 92, 44, -.25, 0, Math.PI); x.fillStyle = HULL; x.fill(); at(x, w / 2 + 16, 40, 0, 1, () => dot(x, 15, '#EF476F'));
      const g = x.createLinearGradient(l, t, l + a, t + b); g.addColorStop(0, '#F4F3FC'); g.addColorStop(1, '#A9A6CB'); x.fillStyle = g; x.beginPath(); x.roundRect(l - 40, t - 40, a + 80, b + 100, 46); x.fill(); for (const [p, q] of [[l - 18, t - 18], [l + a + 18, t - 18], [l - 18, t + b + 38], [l + a + 18, t + b + 38]]) bolt(x, p, q, 9);
      x.save(); x.beginPath(); x.roundRect(l, t, a, b, 26); x.clip(); cover(x, img, 1, 1, [l, t, a, b]); x.restore(); for (let i = 0; i < 4; i++) at(x, w / 2 - 54 + i * 36, t + b + 31, 0, 1, () => dot(x, 9, [SUN, '#EF476F', SKY, '#8FD18B'][(i + n) % 4]));
    }); });
    const probe = sheet(4, 4, () => {}).getContext('2d'), said = fit(probe, message, { w: 820, h: 560, size: 64, family: P.body }), who = big(probe, K.couple, 116, 900);
    const px = i => C + (i % 2 ? 26 : -26), far = photos.length;
    return {
      seconds, poster: 2.6, draw(x, t) {
        // the camera stops at each satellite, then moves on to the next
        let cam = -1; for (let i = 0; i <= far; i++) cam += smooth((t - start - i * each + .5) / .9);
        night(x, W, H); x.save(); x.translate(0, (cam * 160) % H); stars(x, W, H, 110, 1, t); x.translate(0, -H * Math.sign(cam || 1)); stars(x, W, H, 110, 1, t); x.restore();
        const Y = i => 900 - (i - cam) * GAP;
        for (let i = -1; i < far - 1; i++) { const y = Y(i) - GAP / 2; if (y > -400 && y < H + 400) at(x, i % 2 ? 130 : 950, y, 0, 1, () => planet(x, 78 + (i * 37 + 60) % 60, (i + 7) % 7)); }
        photos.forEach((_, i) => { const y = Y(i); if (y < -1000 || y > H + 1000) return; at(x, px(i), y + Math.sin(t * 1.3 + i) * 12, Math.sin(t * .7 + i) * .025, 1, () => middle(x, sats[i])); });
        const a = show(t, .4, start - .2, .5); if (a > 0) { put(x, WORDS.thanks, 760, 120, { ...orbit, colour: SUN, alpha: a }); put(x, WORDS.celebrating, 860, 58, { alpha: a }); }
        const speed = Math.abs(Math.sin(clamp((t - start + .5) % each / .9) * Math.PI)), land = smooth((t - last) / 1.6);
        if (t < start) at(x, C, 1330 - smooth((t - start + 1) / 1) * 1900 + Math.sin(t * 2) * 12, 0, .85, () => rocket(x, t, 1));
        else if (t < last) { const s = clamp(((t - start) % each) / each), side = Math.floor((t - start) / each) % 2 ? 1 : -1; at(x, C + side * (470 - Math.sin(s * Math.PI) * 60), H + 260 - s * (H + 620), side * -.06, .4, () => rocket(x, t, .7 + speed * .3)); }
        else {   // home again: a soft landing on the moon
          at(x, C, 2420 + (1 - land) * 700, 0, 1, () => { ring(x, 860, 'rgba(255,255,255,.07)', 70); planet(x, 830, 6); });
          const y = 1390 - (1 - land) * 1700; at(x, C, y, 0, .74, () => { rocket(x, t, 1 - smooth((t - last - 1.2) / .5)); }); const flag = back((t - last - 1.9) / .6); if (t > last + 1.9) at(x, 800, 1628, .04, flag, () => { x.fillStyle = WHITE; x.fillRect(-5, -230, 10, 230); x.fillStyle = '#EF476F'; x.beginPath(); x.moveTo(5, -230); x.quadraticCurveTo(80, -262, 160, -226); x.lineTo(160, -126); x.quadraticCurveTo(80, -162, 5, -130); x.fill(); dot(x, 0, WHITE); words(x, K.first[0], { cx: 82, y: -160, size: 64, family: P.display, weight: 700, colour: WHITE, max: 90 }); });
          const top = 520 - said.tall / 2; type(x, said, C, top, WHITE, i => ease((t - last - .9 - i * .12) / .7), true); let v = top + said.tall + 40; who.rows.forEach(r => { v += who.size * 1.06; put(x, r, v, who.size, { ...orbit, colour: SUN, alpha: ease((t - last - 1.6) / .7) }); }); put(x, K.dateLong, v + 80, 48, { alpha: ease((t - last - 1.9) / .7), colour: '#D8D2F5' });
        }
      }
    };
  }
};

// ---------- the printed pieces ----------
function helmet(x, r) {   // the astronaut on the pass
  x.fillStyle = WHITE; x.beginPath(); x.roundRect(-r * .95, r * .55, r * 1.9, r * 1.1, r * .5); x.fill(); x.fillStyle = '#EF476F'; x.fillRect(-r * .3, r * 1.05, r * .6, r * .22); dot(x, r, WHITE); x.fillStyle = HULL; for (const d of [-1, 1]) { x.beginPath(); x.roundRect(d * r * 1.02 - r * .13, -r * .3, r * .26, r * .6, r * .1); x.fill(); }
  x.beginPath(); x.roundRect(-r * .72, -r * .55, r * 1.44, r * 1.08, r * .5); const g = x.createLinearGradient(-r, -r, r, r); g.addColorStop(0, '#5A3FC0'); g.addColorStop(1, '#17123F'); x.fillStyle = g; x.fill(); x.lineWidth = r * .09; x.strokeStyle = SUN; x.stroke();
  words(x, K.first[0], { cx: 0, y: r * .27, size: r * .72, family: P.display, weight: 700, colour: WHITE, max: r }); x.beginPath(); x.moveTo(-r * .5, -r * .1); x.quadraticCurveTo(-r * .5, -r * .38, -r * .2, -r * .4); x.lineWidth = r * .07; x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineCap = 'round'; x.stroke();
}
const whom = () => K.second ? `${K.first} & ${K.second}` : K.couple;
export const print = {
  card(x, w, h, links) {   // a crew pass on its strap
    const u = w / 1080, c = w / 2; night(x, w, h); stars(x, w, h, 120, u); at(x, w * .06, h * .6, 0, 1, () => planet(x, w * .1, 0)); at(x, w * .97, h * .16, 0, 1, () => planet(x, w * .08, 2));
    x.fillStyle = '#EF476F'; x.beginPath(); x.moveTo(c - 150 * u, 0); x.lineTo(c - 70 * u, 0); x.lineTo(c + 34 * u, h * .085); x.lineTo(c - 34 * u, h * .085); x.fill(); x.fillStyle = '#C92F57'; x.beginPath(); x.moveTo(c + 150 * u, 0); x.lineTo(c + 70 * u, 0); x.lineTo(c - 34 * u, h * .085); x.lineTo(c + 34 * u, h * .085); x.fill();
    const l = w * .115, t = h * .1, bw = w * .77, bh = h * .845; x.fillStyle = '#F7F6FF'; x.beginPath(); x.roundRect(l, t, bw, bh, 56 * u); x.fill(); x.save(); x.clip(); const hd = h * .285, g = x.createLinearGradient(l, t, l + bw, t + hd); g.addColorStop(0, '#4A35A8'); g.addColorStop(1, '#1A1550'); x.fillStyle = g; x.fillRect(l, t, bw, hd); x.save(); x.translate(l, t); stars(x, bw, hd, 40, u * .8); x.restore(); at(x, l + bw * .86, t + hd * .72, 0, 1, () => planet(x, w * .055, 5)); at(x, l + bw * .13, t + hd * .4, .5, u * .33, () => rocket(x, 0, .7)); at(x, c, t + hd * .52, 0, 1, () => helmet(x, w * .105)); x.fillStyle = SUN; x.fillRect(l, t + hd, bw, h * .012); x.restore();
    x.fillStyle = NIGHT; x.beginPath(); x.roundRect(c - 70 * u, t + 20 * u, 140 * u, 26 * u, 13 * u); x.fill(); x.fillStyle = STEEL; x.beginPath(); x.roundRect(c - 40 * u, t - 30 * u, 80 * u, 66 * u, 12 * u); x.fill();
    const max = bw * .84, [above, below] = K.words.card; let y = t + hd + h * .055; words(x, above || below, { cx: c, y, size: w * .034, family: P.body, colour: '#5B5490', max }); const f = big(x, whom(), w * .092, max); y += w * .02; f.rows.forEach(r => { y += f.size * 1.12; words(x, r, { cx: c, y, size: f.size, family: P.display, weight: 700, colour: INK, max }); });
    const cell = (k, v, a, b, wide) => { x.textAlign = 'left'; x.fillStyle = '#5B5490'; x.font = `500 ${w * .026}px ${P.body}`; x.fillText(k, a, b); let s = w * .036; x.font = `700 ${s}px ${P.body}`; const m = x.measureText(v).width; if (m > wide) x.font = `700 ${s * wide / m}px ${P.body}`; x.fillStyle = INK; x.fillText(v, a, b + w * .044); };
    y += w * .068; const a = l + bw * .08, q = w * .28, dress = part('Dress code'); cell('Launch day', `${K.day}, ${K.dateLong}`, a, y, max); y += w * .092; cell('Base', part('Ceremony') || K.place || 'Venue to follow', a, y, max); y += w * .1;
    const top = Math.max(y - w * .015, h * .695); code(x, links.rsvp, l + bw - q / 2 - bw * .07, top, q); x.strokeStyle = '#C9C2F0'; x.lineWidth = 3 * u; x.beginPath(); x.roundRect(l + bw - q - bw * .07, top, q, q, 14 * u); x.stroke();
    const room = bw - q - bw * .22; if (dress) cell('Crew uniform', dress, a, top + w * .03, room); para(x, 'Scan to join the crew', a + room * .46, top + w * (dress ? .145 : .08), w * .048, room, { family: P.display, weight: 700, colour: '#4A35A8' }); words(x, K.rsvpBy ? `Reply by ${K.rsvpBy}` : 'Scan to reply', { cx: a + room * .46, y: top + q - w * .012, size: w * .032, family: P.body, weight: 700, colour: INK, max: room });
  },
  sign(x, w, h, links) {   // the ship's hatch, with the party planet outside
    const u = w / 1080, c = w / 2, cy = h * .335, r = w * .405; metal(x, w, h, u); for (const a of [.045, .955]) for (let i = 0; i < 9; i++) bolt(x, w * a, h * (.05 + i * .1125), 11 * u);
    at(x, c, cy, 0, 1, () => { x.save(); x.shadowColor = 'rgba(30,24,80,.5)'; x.shadowBlur = 40 * u; x.shadowOffsetY = 14 * u; dot(x, r, '#8B88B2'); x.restore(); const g = x.createLinearGradient(-r, -r, r, r); g.addColorStop(0, '#F4F3FC'); g.addColorStop(.5, '#A9A6CB'); g.addColorStop(1, '#DAD8EC'); dot(x, r * .985, g); for (let i = 0; i < 16; i++) bolt(x, Math.cos(i * TAU / 16) * r * .925, Math.sin(i * TAU / 16) * r * .925, 12 * u); ring(x, r * .855, SUN, 12 * u); x.save(); x.beginPath(); x.arc(0, 0, r * .84, 0, TAU); x.clip(); x.translate(-r, -r); night(x, r * 2, r * 2); stars(x, r * 2, r * 2, 90, u); x.translate(r, r); at(x, 0, r * 1.62, 0, 1, () => { ring(x, r * 1.18, 'rgba(143,211,255,.25)', 40 * u); planet(x, r * 1.12, 1); }); at(x, r * .4, -r * .64, 0, 1, () => planet(x, r * .1, 0)); at(x, r * .56, r * .36, .6, u * .3, () => rocket(x, 0, .8)); x.restore(); });
    const [above, below] = K.words.sign, max = r * 1.36; words(x, above, { cx: c, y: cy - r * .42, size: w * .035, family: P.body, colour: '#D8D2F5', max: r * 1.0 }); const f = big(x, whom(), w * .098, max); let y = cy - r * .4 + (f.rows.length < 2 ? r * .1 : 0); f.rows.forEach(s => { y += f.size * 1.15; words(x, s, { cx: c, y, size: f.size, family: P.display, weight: 700, colour: WHITE, max }); }); if (below) { y += w * .05; words(x, below, { cx: c, y, size: w * .04, family: P.body, weight: 700, colour: WHITE, max }); } words(x, K.dateLong, { cx: c, y: y + w * .062, size: w * .04, family: P.body, weight: 700, colour: SUN, max: r * 1.2 });
    const q = w * .26, pw = w * .82, pt = h * .665, ph = h * .27, l = c - pw / 2, seat = K.has.includes('seat'), wall = K.has.includes('photos'); x.fillStyle = '#1A1550'; x.beginPath(); x.roundRect(l, pt, pw, ph, 40 * u); x.fill(); x.strokeStyle = STEEL; x.lineWidth = 10 * u; x.stroke(); code(x, seat || wall ? links.welcome : links.rsvp, l + pw - q / 2 - w * .045, pt + (ph - q) / 2, q);
    const room = pw - q - w * .13, mid = l + w * .04 + room / 2; let v = para(x, seat && wall ? 'Find your seat and share your photos' : seat ? 'Find your seat' : wall ? 'Share your photos' : 'Scan to open our invitation', mid, pt + ph * .3, w * .044, room, { family: P.display, weight: 700, colour: SUN }); words(x, 'Point your phone camera at the code', { cx: mid, y: v + w * .008, size: w * .026, family: P.body, colour: WHITE, max: room }); ['#EF476F', SUN, '#8FD18B', SKY].forEach((k, i) => at(x, l + w * .075 + i * w * .055, pt + ph * .86, 0, 1, () => { dot(x, w * .017, '#0B0D2E'); dot(x, w * .013, k); }));
  },
  four(x, w, h, url, head, hint) { const u = w / 1080, c = w / 2; night(x, w, h); stars(x, w, h, 60, u * 1.6); at(x, w * .08, h * .1, 0, 1, () => planet(x, w * .12, 0)); at(x, w * .97, h * .9, 0, 1, () => planet(x, w * .2, 1)); para(x, head, c, h * .2, w * .074, w * .74, { family: P.display, weight: 700, colour: SUN }); const q = w * .46; at(x, c, h * .52, 0, 1, () => { dot(x, q * .82, '#A9A6CB'); for (let i = 0; i < 12; i++) bolt(x, Math.cos((i + .5) * TAU / 12) * q * .765, Math.sin((i + .5) * TAU / 12) * q * .765, 12 * u); dot(x, q * .71, NIGHT); }); code(x, url, c, h * .52 - q * .46, q * .92); words(x, hint, { cx: c, y: h * .85, size: w * .038, family: P.body, weight: 700, colour: WHITE, max: w * .7 }); words(x, K.couple, { cx: c, y: h * .91, size: w * .046, family: P.display, weight: 700, colour: SUN, max: w * .62 }); }
};

// ---------- seat finder: a radar that finds your planet ----------
const globe = i => { const [a, b, belt] = WORLDS[i % WORLDS.length]; return `<svg viewBox="-150 -110 300 220" aria-hidden="true"><defs><radialGradient id="g" cx=".32" cy=".28" r=".85"><stop stop-color="${mix(a, WHITE, .4)}"/><stop offset=".45" stop-color="${a}"/><stop offset="1" stop-color="${mix(b, '#000022', .4)}"/></radialGradient><clipPath id="c"><circle r="98"/></clipPath></defs>${belt ? `<path d="M-143 22A146 34 -14 0 1 141 -36" fill="none" stroke="${mix(a, WHITE, .55)}" stroke-width="12"/>` : ''}<circle r="98" fill="url(#g)"/><g clip-path="url(#c)" fill="${i % 7 === 1 ? '#7FE08A' : b}" opacity="${i % 7 === 1 ? .55 : .28}">${i % 2 ? '<circle cx="-50" cy="-42" r="22"/><circle cx="56" cy="46" r="26"/><circle cx="34" cy="-68" r="13"/><circle cx="-44" cy="62" r="15"/><circle cx="78" cy="-20" r="10"/>' : '<path d="M-100-62Q0-36 100-62V-40Q0-14-100-40ZM-100 44Q0 70 100 44V68Q0 94-100 68Z"/>'}</g>${belt ? `<path d="M-143 22A146 34 -14 0 0 141 -36" fill="none" stroke="${mix(a, WHITE, .55)}" stroke-width="12"/>` : ''}</svg>`; };
const scope = () => { const el = make('div', { className: 'radar', 'aria-hidden': 'true' }); el.innerHTML = '<i class="sweep"></i>' + [[24, 30], [70, 22], [80, 62], [34, 74], [58, 44]].map(([a, b], i) => `<i class="blip" style="left:${a}%;top:${b}%;--i:${i}"></i>`).join(''); return el; };
export const seat = {
  before: scope,
  looking(out) { const r = scope(); r.classList.add('scanning'); out.replaceChildren(r); },
  show(d) {
    const line = (text, cls) => text && make('p', { className: cls, textContent: text }), number = /^\d+$/.test(d.table), group = d.group && d.group !== d.name ? 'Flying with ' + (/\bfamily$/i.test(d.group) && !/^(the|our)\b/i.test(d.group) ? 'the ' : '') + d.group : '';
    const i = number ? +d.table : [...d.table].reduce((n, c) => n + c.charCodeAt(0), 0), world = make('div', { className: 'world' });   // every table has its own planet
    world.innerHTML = globe(i); world.append(make('p', { className: number ? 'table' : 'table long' }, number && make('small', { textContent: 'Table' }), d.table));
    world.insertAdjacentHTML('beforeend', '<span class="moonlet"></span>');
    return make('div', { className: 'found' }, line(`Welcome aboard, ${d.name}!`, 'hail'), world, make('div', { className: 'report' }, ...[line(d.tableName, 'named'), line(d.directions, 'where'), line(group, 'note')].filter(Boolean)));
  }
};

// ---------- photo wall: portholes along the ship ----------
export function wall(photos, card) {
  return photos.map(p => { const f = card(p), b = f.querySelector('button'), g = make('div', { className: 'port' }); b.before(g); g.append(b); g.insertAdjacentHTML('beforeend', '<i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>'); return f; });
}

// ---------- gift registry: the control panel ----------
export function gifts(items, tabs, box) {
  const dials = make('div', { className: 'dials', 'aria-hidden': 'true' }); dials.innerHTML = '<svg viewBox="0 0 300 54"><circle class="face" cx="30" cy="27" r="22"/><path class="tick" d="M14 27A16 16 0 0 1 46 27"/><path class="hand" d="M30 27L40 16"/><circle class="face" cx="270" cy="27" r="22"/><path class="tick" d="M254 27A16 16 0 0 1 286 27"/><path class="hand" d="M270 27L262 14"/><path class="wave" d="M72 27H100L108 12L120 42L130 20L138 27H166L174 14L186 40L194 27H228"/></svg>';
  return make('div', { className: 'console' }, dials, box, tabs);
}
