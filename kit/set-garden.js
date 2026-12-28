// The Rustic Garden collection. Each service is a different thing you'd find in a garden: a seed packet, a jar of flowers,
// an oak, a signpost, a clothesline, a potting shelf and a scrapbook of pressed flowers.
import { K, make } from './lib.js';
import { mix, words, lines, branch, leaf, petals, dot, heart, ease, clamp } from './art.js';
import { W, H, P, cover, show } from './video.js';
import { at, sheet, middle, shadow, fit, type, shape, smooth, back, long, WORDS } from './thanks.js';
import { code, para, part } from './print.js';
import { big, wrap } from './ninong.js';

const C = W / 2, WOOD = '#D6B083', GRAIN = '#A87C4C', BARK = '#7A5A3C', INK = '#3A2A1C', SOIL = '#6A4A33', PAPER = '#FBF6EA';
const LEAVES = [P.me, mix(P.me, '#C6D59A', .4), mix(P.me, '#C6D59A', .68)], CLAY = P.mono;
const both = K.second ? `${K.first} & ${K.second}` : K.first;

// ---------- drawings ----------
const BLOOMS = [
  x => { petals(x, 12, 50, 9, '#FFFFFF', '#E4DAC4'); dot(x, 13, '#E2A93B'); },
  x => { petals(x, 8, 50, 20, mix(CLAY, '#FFFFFF', .35), mix(CLAY, '#FFFFFF', .15)); at(x, 0, 0, .4, .62, () => petals(x, 8, 50, 20, mix(CLAY, '#FFFFFF', .12))); dot(x, 10, '#F3D79A'); },
  x => { for (let r = 0; r < 4; r++) petals(x, 10 - r, 44 - r * 9, 15 - r * 2, mix('#F0CE8A', CLAY, r * .16)); dot(x, 6, CLAY); },
  x => { for (let i = 0; i < 9; i++) for (const d of [-1, 1]) at(x, d * 8, 34 - i * 11, d * .5, 1 - i * .05, () => { dot(x, 9, mix('#8E7BA8', '#FFFFFF', i % 3 * .16)); }); },
  x => { petals(x, 6, 46, 22, '#F6E6D2', '#DFC7A8'); at(x, 0, 0, .5, .7, () => petals(x, 6, 46, 22, '#EDCDB0', '#DFB894')); dot(x, 9, '#B9793F'); }
];
const bloom = (x, i) => BLOOMS[i % BLOOMS.length](x);
// a flower on its stem, growing up from the ground; p is how much has grown
function plant(x, px, py, h, lean, i, p, s = 1, t = 0) {
  if (p <= 0) return;
  const g = ease(p / .75), sway = Math.sin(t * 1.3 + i) * 5 * g, tx = px + (lean + sway) * g, ty = py - h * g;
  x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px, py - h * g * .6, tx, ty); x.strokeStyle = LEAVES[i % 2]; x.lineWidth = 6 * s; x.lineCap = 'round'; x.stroke();
  for (const [q, d] of [[.25, 1], [.42, -1], [.6, 1]]) if (g > q) at(x, px + lean * q * q * g, py - h * q * (g > .99 ? 1 : g), d > 0 ? -.6 : Math.PI + .6, s * ease((g - q) * 3), () => leaf(x, 62, 17, LEAVES[(i + (d > 0)) % 3], mix(P.me, '#FFFFFF', .5)));
  const o = back((p - .6) / .4); if (p > .6) at(x, tx, ty, lean / 300 + Math.sin(t + i) * .04, s * o, () => bloom(x, i));
}
function plank(x, w, h, dir = 0, colour = WOOD) {   // a painted board; dir points it left (-1) or right (1)
  const a = w / 2, b = h / 2, tip = h * .42;
  x.beginPath();
  if (dir > 0) [[-a, -b], [a - tip, -b], [a, 0], [a - tip, b], [-a, b], [-a + 10, 0]].forEach(p => x.lineTo(...p));
  else if (dir < 0) [[a, -b], [-a + tip, -b], [-a, 0], [-a + tip, b], [a, b], [a - 10, 0]].forEach(p => x.lineTo(...p));
  else x.roundRect(-a, -b, w, h, 8);
  x.closePath(); x.save(); x.shadowColor = 'rgba(58,42,28,.35)'; x.shadowBlur = 18; x.shadowOffsetY = 8; x.fillStyle = colour; x.fill(); x.restore();
  x.save(); x.clip(); x.strokeStyle = GRAIN; x.lineWidth = Math.max(1.5, h / 90); x.globalAlpha *= .38;
  for (let i = 1; i < 6; i++) { const y = -b + h * i / 6; x.beginPath(); x.moveTo(-a, y); x.bezierCurveTo(-a * .3, y + (i % 2 ? 9 : -7), a * .3, y + (i % 2 ? -8 : 10), a, y + (i % 3 - 1) * 5); x.stroke(); }
  x.beginPath(); x.ellipse(a * .56, b * .3, h * .09, h * .05, .2, 0, 7); x.stroke(); x.beginPath(); x.ellipse(a * .56, b * .3, h * .15, h * .09, .2, 0, 7); x.stroke(); x.restore();
}
const nail = (x, a, b, s = 1) => at(x, a, b, 0, s, () => { dot(x, 8, '#6E6A60'); at(x, -2, -2, 0, 1, () => dot(x, 3, '#C9C5B8')); });
function hills(x, w, h, line) {
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#F6F1E4'); g.addColorStop(.6, '#F7E9C9'); g.addColorStop(1, '#EED6A6'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  [[.0, .16, .34], [.08, .1, .2]].forEach(([d, a, c], i) => { x.beginPath(); x.moveTo(0, line + h * d * .3); x.bezierCurveTo(w * .25, line - h * a * .5, w * .6, line + h * .06, w, line - h * a * .3); x.lineTo(w, h); x.lineTo(0, h); x.fillStyle = mix(P.me, '#F7E9C9', i ? .35 : .62); x.fill(); });
}
const grass = (x, y, w, colour, tall = 60) => { x.fillStyle = colour; for (let i = 0; i < w / 14; i++) { const a = i * 14, k = tall * (.5 + (i * 37 % 10) / 14); x.beginPath(); x.moveTo(a - 9, y + 4); x.quadraticCurveTo(a, y - k * .5, a + (i % 3 - 1) * 14, y - k); x.quadraticCurveTo(a + 4, y - k * .4, a + 11, y + 4); x.fill(); } };
function lights(x, w, y, sag, n, t = 0, on = 1) {
  x.beginPath(); x.moveTo(-10, y); x.quadraticCurveTo(w / 2, y + sag * 2, w + 10, y); x.strokeStyle = BARK; x.lineWidth = w * .0028; x.stroke();
  for (let i = 0; i < n; i++) { const q = (i + .5) / n, a = w * q, b = y + 4 * sag * q * (1 - q), k = .75 + .25 * Math.sin(t * 2 + i * 1.7); x.save(); x.globalAlpha *= on * k; const r = w * .035, g = x.createRadialGradient(a, b + 8, 0, a, b + 8, r); g.addColorStop(0, 'rgba(255,205,110,.85)'); g.addColorStop(1, 'rgba(255,205,110,0)'); x.fillStyle = g; x.fillRect(a - r, b - r, r * 2, r * 2 + 16); x.restore(); at(x, a, b + w * .008, 0, w / 1080, () => dot(x, 9, on > .5 ? '#FFE3A0' : '#8A8672')); }
}
const put = (x, text, y, size, o = {}) => words(x, text, { cx: 0, y, size, family: P.body, colour: INK, max: W * .7, ...o });
const script = { family: P.display };

// ---------- save the date: a seed packet, planted ----------
const BED = Array.from({ length: 17 }, (_, i) => { const side = i % 2 ? 1 : -1, k = Math.floor(i / 2); return [C + side * (505 - k * 58), 1700 + i * 53 % 70, (k < 3 ? 900 - k * 130 : 420 - k * 26) + i * 71 % 110, -side * (8 + i * 13 % 22), i, .85 + i * 29 % 40 / 100]; });
export function save(photo) {
  const packet = sheet(700, 960, (x, w, h) => {
    x.fillStyle = '#E6CFA8'; x.fillRect(0, 40, w, h - 40); x.fillStyle = '#D8BC90'; x.fillRect(0, 40, w, 64);
    x.strokeStyle = 'rgba(120,85,50,.5)'; x.lineWidth = 3; x.setLineDash([12, 9]); x.beginPath(); x.moveTo(20, 104); x.lineTo(w - 20, 104); x.moveTo(20, h - 24); x.lineTo(w - 20, h - 24); x.stroke(); x.setLineDash([]);
    for (let i = 0; i < 24; i++) { x.beginPath(); x.moveTo(i * w / 24, 42); x.lineTo((i + .5) * w / 24, 24); x.lineTo((i + 1) * w / 24, 42); x.fillStyle = '#D8BC90'; x.fill(); }
    x.fillStyle = PAPER; x.beginPath(); x.roundRect(48, 140, w - 96, h - 200, 300); x.fill(); x.save(); x.beginPath(); x.roundRect(66, 158, w - 132, h - 236, 284); x.clip();
    if (photo) { cover(x, photo, 1, 1, [66, 158, w - 132, 420]); }
    else { x.fillStyle = mix(P.me, '#FFFFFF', .78); x.fillRect(66, 158, w - 132, 420); for (const [a, b, l, i, s] of [[180, 400, -30, 0, 1.2], [530, 390, 30, 4, 1.2], [270, 330, -20, 3, 1.2], [440, 310, 20, 2, 1.15], [350, 290, 0, 1, 1.75]]) plant(x, 350 + (a - 350) * .4, 620, 620 - b, a - 350 - (a - 350) * .4 + l, i, 1, s); }
    x.fillStyle = PAPER; x.fillRect(0, 578, w, h); x.restore();
    x.fillStyle = P.me; x.fillRect(66, 566, w - 132, 14);
    words(x, 'Save the Date', { cx: w / 2, y: 690, size: 104, family: P.display, colour: P.me, max: 500 });
    words(x, both, { cx: w / 2, y: 768, size: 46, family: P.body, weight: 700, colour: INK, max: 470 });
    words(x, String(K.date).slice(0, 4), { cx: w / 2, y: 832, size: 36, family: P.body, colour: CLAY, weight: 700, max: 300 });
  });
  const back1 = sheet(W, H, x => hills(x, W, H, 1240));
  return {
    seconds: 15, music: 15, poster: 11, still: 11, draw(x, t) {
      x.drawImage(back1, 0, 0);
      const tip = smooth((t - 3) / .9), away = smooth((t - 5) / .8);
      // the date, on boards held up by one post
      const up = back((t - 6.2) / 1);
      if (t > 6.2) at(x, C, 1720 + (1 - up) * 900, 0, 1, () => {
        x.fillStyle = BARK; x.fillRect(-22, -900, 44, 900); x.fillStyle = 'rgba(0,0,0,.15)'; x.fillRect(8, -900, 14, 900);
        at(x, 0, -720, -.02, 1, () => { plank(x, 800, 250); nail(x, -340, 0); nail(x, 340, 0); put(x, K.day, -30, 50, { weight: 700, colour: mix(P.me, '#000000', .25), max: 620 }); put(x, K.dateLong, 62, 88, { weight: 700, max: 620 }); });
        const s = back((t - 7.4) / .6); if (t > 7.4) at(x, 0, -500, .025, s, () => { plank(x, 660, 130, 0, '#C99B6A'); nail(x, -290, 0); nail(x, 290, 0); put(x, K.place || 'Venue to follow', 18, 52, { weight: 700, max: 520 }); });
      });
      x.fillStyle = SOIL; x.beginPath(); x.moveTo(0, 1720); x.bezierCurveTo(300, 1670, 760, 1690, W, 1722); x.lineTo(W, H); x.lineTo(0, H); x.fill();
      x.fillStyle = mix(SOIL, '#000000', .22); for (let i = 0; i < 60; i++) { x.beginPath(); x.ellipse((Math.sin(i * 12.9) * .5 + .5) * W, 1770 + (Math.sin(i * 78.2) * .5 + .5) * 140, 8 + i % 4 * 3, 5, 0, 0, 7); x.fill(); }
      // seeds tumble out, then everything grows from where they landed
      for (let i = 0; i < 26; i++) { const s = t - 3.7 - i * .045; if (s < 0 || t > 6) continue; const f = Math.min(1, s / .75), a = C - 30 + (i * 397 % 940 - 470) * f, b = 900 + 830 * f * f; at(x, a, b, i + s * 5 * (f < 1), 1, () => { x.beginPath(); x.ellipse(0, 0, 15, 8, 0, 0, 7); x.fillStyle = i % 2 ? '#3B2A1C' : '#C79A5B'; x.fill(); }); }
      BED.forEach((b, i) => plant(x, ...b.slice(0, 5), clamp((t - 4.7 - i * .09) / 1.9), b[5], t));
      if (t > 4.8) grass(x, 1735, W, LEAVES[0], 74 * ease((t - 4.8) / 1.4));
      if (away < 1) {
        const drop = back(t / .8), wob = Math.sin(t * 5) * .03 * (1 - clamp(t / 3));
        x.save(); x.globalAlpha = 1 - away; at(x, C + tip * 40, 860 - (1 - drop) * 1200 - tip * 280 - away * 300, wob - .05 + tip * 2.5, 1.12 - tip * .42, () => { shadow(x, 700, 940); middle(x, packet); }); x.restore();
      }
      // names and words above the boards
      const a = ease((t - 7.9) / .8);
      if (a > 0) at(x, C, 0, 0, 1, () => {
        const f = big(x, both, 178, W * .86), rows = K.second && f.rows.length > 1 ? [K.first, `& ${K.second}`] : f.rows, size = big(x, rows.reduce((m, r) => r.length > m.length ? r : m), 190, W * .86).size;
        rows.forEach((r, i) => put(x, r, 330 + i * size * 1.05 + (1 - a) * 40, size, { ...script, colour: P.me, alpha: a, max: W * .88 }));
        put(x, K.words.video, 330 + (rows.length - 1) * size * 1.05 + 120, 56, { alpha: ease((t - 8.4) / .7) });
        put(x, 'Formal invitation to follow', 1845, 46, { colour: '#FFF4DF', alpha: ease((t - 9.4) / .7), weight: 700 });
      });
      for (let i = 0; i < 9 && t > 6; i++) at(x, (i * 233 + t * 46) % (W + 120) - 60, 500 + i * 97 % 900 + Math.sin(t * 1.6 + i) * 50, t + i, 1, () => leaf(x, 26, 9, i % 2 ? mix(CLAY, '#FFFFFF', .45) : LEAVES[2]));
    }
  };
}

// ---------- ninong and ninang: a young tree, and the oak it leans on ----------
function oak(x, p, t, bare = 0) {   // stands at 0,0 and is about 1500 tall
  const g = ease(p);
  x.fillStyle = BARK; x.beginPath(); x.arc(0, -880 * g, 66 * g, 0, 7); x.fill(); x.beginPath(); x.moveTo(-120 * g, 0); x.bezierCurveTo(-60 * g, -200 * g, -66 * g, -600 * g, -50 * g, -900 * g); x.lineTo(50 * g, -900 * g); x.bezierCurveTo(66 * g, -600 * g, 70 * g, -200 * g, 130 * g, 0); x.fill();
  x.strokeStyle = mix(BARK, '#000000', .25); x.lineWidth = 5; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo((-60 + i * 30) * g, -40 * g); x.bezierCurveTo((-34 + i * 18) * g, -300 * g, (-40 + i * 20) * g, -500 * g, (-26 + i * 13) * g, -840 * g); x.stroke(); }
  x.lineCap = 'round'; x.strokeStyle = BARK;
  for (const [a, b, w] of [[-430, -1010, 44], [430, -1030, 44], [-230, -1230, 36], [240, -1240, 36], [0, -1290, 40]]) { x.lineWidth = w * g; x.beginPath(); x.moveTo(0, -760 * g); x.quadraticCurveTo(a * .4 * g, -900 * g, a * g, b * g); x.stroke(); }
  for (let i = 0; i < 26; i++) {
    const k = back((p - .35 - i * .018) / .3); if (p < .35 + i * .018) continue;
    const a = Math.sin(i * 2.4) * (130 + i % 5 * 105), b = -1190 + Math.cos(i * 2.4) * (90 + i % 4 * 62);
    at(x, a, b, i + Math.sin(t + i) * .02, k * (1 - bare), () => { x.fillStyle = mix(LEAVES[i % 3], i % 2 ? '#2A3320' : '#FFFFFF', .08); x.beginPath(); x.arc(0, 0, 80, 0, 7); for (let n = 0; n < 7; n++) { const q = n * Math.PI * 2 / 7; x.moveTo(0, 0); x.arc(Math.cos(q) * 72, Math.sin(q) * 72, 62, 0, 7); } x.fill(); });
  }
}
const canopy = (x, t, p) => { for (let i = 0; i < 40; i++) { const k = back((p - i * .02) / .3); if (p > i * .02) at(x, Math.sin(i * 2.4) * (90 + i * 13), -1200 + Math.cos(i * 2.4) * (60 + i * 7.5), i, .75 * k, () => bloom(x, [0, 1, 4][i % 3])); } };
export function ask({ name, role }, photos, typed) {
  const sky = sheet(W, H, x => { hills(x, W, H, 1420); x.fillStyle = LEAVES[0]; x.beginPath(); x.moveTo(0, 1700); x.bezierCurveTo(300, 1640, 800, 1650, W, 1706); x.lineTo(W, H); x.lineTo(0, H); x.fill(); });
  const probe = sky.getContext('2d'), who = big(probe, name, 150, 640), what = big(probe, `${role}?`, 190, 660), prints = photos.map(img => { const [a, b] = shape(img, 760, 940); return sheet(a + 50, b + 50, (x, w, h) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); cover(x, img, 1, 1, [25, 25, a, b]); }); });
  // a board on two ropes, hung from the top of the picture
  const board = (x, t, from, to, tall, cy, inside) => {
    const a = back((t - from) / .9), b = smooth((t - to) / .6); if (t < from || b >= 1) return;
    at(x, C, -60, Math.sin((t - from) * 2.4) * .035 * Math.exp(-(t - from) * .35), 1, () => { const y = cy + 60 - (1 - a) * 1500 - b * 1700; x.strokeStyle = '#B79A6D'; x.lineWidth = 10; for (const d of [-300, 300]) { x.beginPath(); x.moveTo(d, -200); x.lineTo(d, y - tall / 2 + 30); x.stroke(); } at(x, 0, y, 0, 1, () => { plank(x, 860, tall); nail(x, -300, -tall / 2 + 34, 1.3); nail(x, 300, -tall / 2 + 34, 1.3); inside(x); }); });
  };
  return {
    seconds: 15, music: 15, poster: 2.4, draw(x, t) {
      x.drawImage(sky, 0, 0);
      const last = 11, mid = clamp((t - 3.4) / 1.4) - clamp((t - last + .4) / 1.2), zoom = 1 + smooth(mid) * .75;
      at(x, C, 1740, 0, zoom, () => { oak(x, .25 + t / 3.2 * .75, t); if (t > last) canopy(x, t, (t - last) / 1.6); });
      grass(x, 1750, W, mix(P.me, '#000000', .1), 90);
      const h1 = 250 + who.rows.length * who.size * 1.05;
      board(x, t, .3, 3.2, h1, 900, x => { put(x, 'A special request for', -h1 / 2 + 130, 52, { max: 700 }); who.rows.forEach((r, i) => put(x, r, -h1 / 2 + 160 + (i + .85) * who.size * 1.05, who.size, { ...script, colour: mix(P.me, '#000000', .2), max: 700 })); });
      [[typed.opening, 3.7, 7.1], [typed.wish, 7.3, 10.8]].forEach(([text, from, to], i) => {
        const img = prints[i] || prints[0], a = show(t, from, to), rows = wrap(x, text, 62, 760);
        if (a <= 0) return;
        if (img) at(x, C, 760, (i ? .03 : -.03) + Math.sin(t * 1.5) * .01, .96 + a * .04, () => { x.save(); x.globalAlpha = a; shadow(x, img.width, img.height); middle(x, img); x.restore(); });
        else at(x, C, 760, 0, 1, () => {   // no photos yet: a heart carved in the bark
          x.save(); x.globalAlpha = a; const s = i ? 1.12 : 1; x.beginPath(); x.ellipse(0, 20, 300 * s, 330 * s, 0, 0, 7); x.fillStyle = '#E2C08F'; x.fill(); x.strokeStyle = mix(BARK, '#000000', .3); x.lineWidth = 26; x.stroke();
          x.strokeStyle = '#B98A58'; x.lineWidth = 4; for (let r = 1; r < 6; r++) { x.beginPath(); x.ellipse(6, 26, r * 52, r * 57, .1, 0, 7); x.stroke(); }
          x.beginPath(); x.moveTo(0, 170); x.bezierCurveTo(-270, -20, -170, -200, 0, -70); x.bezierCurveTo(170, -200, 270, -20, 0, 170); x.strokeStyle = '#5E3C22'; x.lineWidth = 18; x.stroke(); x.globalAlpha = 1;
          put(x, K.second ? `${K.first[0]} + ${K.second[0]}` : K.first[0], 46, 84, { weight: 700, colour: '#5E3C22', alpha: a, max: 220 }); x.restore();
        });
        const tall = rows.length * 86 + 80; at(x, C, 1500, 0, 1, () => { x.save(); x.globalAlpha = a; plank(x, 900, tall); x.restore(); rows.forEach((r, j) => put(x, r, -tall / 2 + 104 + j * 86, 62, { weight: 700, alpha: a, max: 800 })); });
      });
      const qs = wrap(x, typed.question, 60, 640), h2 = 210 + qs.length * 80 + what.rows.length * what.size * 1.1 + 170;
      board(x, t, last + .2, 99, h2, 930, x => { let y = -h2 / 2 + 130; qs.forEach(r => { put(x, r, y, 60, { max: 720 }); y += 80; }); what.rows.forEach(r => { y += what.size * .95; put(x, r, y, what.size, { ...script, colour: mix(P.me, '#000000', .2), max: 740 }); y += what.size * .15; }); put(x, K.words.type === 'binyag' ? 'With love, from the family' : K.couple, y + 96, 54, { weight: 700 }); put(x, K.dateLong, y + 160, 42); });
    }
  };
}

// ---------- thank-you: a scrapbook of pressed flowers ----------
const SW = 960, SH = 1640;
function pressed(x, w, h, seed) {   // flowers and leaves taped into two corners of a page
  for (const [cx, cy, turn] of [[w * .1, h * .09, .7], [w * .9, h * .92, 3.8]]) at(x, cx, cy, turn, 1, () => { x.globalAlpha = .82; const o = { stem: LEAVES[1], leaves: [LEAVES[1], LEAVES[2]], len: 44, wide: 12, vein: mix(P.me, '#FFFFFF', .6) }; branch(x, [-20, 10, 90, -30 + seed % 3 * 20, 250, 10], 1, { ...o, n: 7 }); at(x, 30, 10, seed, 1.1, () => bloom(x, seed + 1)); at(x, 104, -18, seed, .8, () => bloom(x, seed + 4)); at(x, 170, 14, 0, .55, () => bloom(x, seed)); x.globalAlpha = 1; });
}
const leafOf = (seed, inside) => sheet(SW, SH, (x, w, h) => {
  x.fillStyle = seed % 2 ? '#F6EDD8' : '#F9F2E2'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(150,115,70,.13)'; for (let i = 0; i < 240; i++) x.fillRect(i * 197 % w, i * 463 % h, 3 + i % 9, 1.6);
  const g = x.createLinearGradient(0, 0, 90, 0); g.addColorStop(0, 'rgba(90,60,30,.35)'); g.addColorStop(1, 'rgba(90,60,30,0)'); x.fillStyle = g; x.fillRect(0, 0, 90, h); inside(x, w, h);
});
function taped(x, img, cx, cy, w, h, turn) {
  const [a, b] = shape(img, w, h);
  at(x, cx, cy, turn, 1, () => { shadow(x, a + 36, b + 36, .2); x.fillStyle = '#FFFFFF'; x.fillRect(-a / 2 - 18, -b / 2 - 18, a + 36, b + 36); cover(x, img, 1, 1, [-a / 2, -b / 2, a, b]); for (const d of [-1, 1]) at(x, d * a / 2, -b / 2 - 6, d * .7, 1, () => { x.fillStyle = mix(CLAY, '#FFFFFF', .55) + 'CC'; x.fillRect(-62, -21, 124, 42); }); });
}
export const thanks = {
  id: 'garden', name: 'Pressed flowers', about: 'Your photos in a garden scrapbook that turns its own pages. Made for Rustic Garden.',
  fields: [{ id: 'message', label: 'Your message', help: '', value: WORDS.message, max: 180, rows: 4 }],
  make(photos, { message }) {
    const two = photos.length > 9, groups = []; for (let i = 0; i < photos.length;) { const n = two && i + 1 < photos.length ? 2 : 1; groups.push(photos.slice(i, i + n)); i += n; }
    const start = 3.2, end = 6.4, seconds = long(start + end + groups.length * (two ? 2.9 : 2.5)), each = (seconds - start - end) / groups.length;
    const jacket = sheet(SW, SH, (x, w, h) => {
      x.fillStyle = mix(P.me, '#000000', .12); x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,255,255,.05)'; x.lineWidth = 2; for (let i = 0; i < h; i += 7) { x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); } for (let i = 0; i < w; i += 7) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); }
      x.fillStyle = 'rgba(0,0,0,.2)'; x.fillRect(0, 0, 84, h);
      at(x, w / 2 + 30, h * .46, 0, 1, () => { for (let i = 0; i < 28; i++) { const a = i * Math.PI / 14; at(x, Math.cos(a) * 325, Math.sin(a) * 325, a + 1.9, 1.35, () => leaf(x, 66, 17, mix(P.me, '#FFFFFF', .35 + i % 3 * .14))); } for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + .2; at(x, Math.cos(a) * 322, Math.sin(a) * 322, i, i % 2 ? .95 : 1.3, () => bloom(x, i % 5 === 3 ? 0 : i)); } dot(x, 238, PAPER); put(x, WORDS.thanks.split(' ')[0], -14, 112, { ...script, colour: P.me, max: 400 }); put(x, WORDS.thanks.split(' ').slice(1).join(' ') || '', 100, 112, { ...script, colour: P.me, max: 400 }); });
      words(x, K.couple, { cx: w / 2 + 30, y: h * .82, size: 60, family: P.body, weight: 700, colour: PAPER, max: w * .7 });
    });
    const pages = groups.map((g, i) => leafOf(i, (x, w, h) => { pressed(x, w, h, i); if (g.length > 1) { taped(x, g[0], w * .47, h * .29, 700, 640, -.035); taped(x, g[1], w * .55, h * .71, 700, 640, .03); } else taped(x, g[0], w * .52, h * .5, 760, 1120, i % 2 ? .025 : -.03); }));
    const finish = leafOf(1, (x, w, h) => { pressed(x, w, h, 2); const f = fit(x, message, { w: 700, h: 620, size: 62, family: P.body }), top = h * .44 - f.tall / 2; type(x, f, w / 2 + 14, top, INK, () => 1, true); const n = big(x, K.couple, 124, 740); let y = top + f.tall + 80; n.rows.forEach(r => { y += n.size; words(x, r, { cx: w / 2 + 14, y, size: n.size, family: P.display, colour: P.me, max: 760 }); }); words(x, K.dateLong, { cx: w / 2 + 14, y: y + 92, size: 46, family: P.body, colour: '#6B5A45', max: 700 }); });
    const table = sheet(W, H, x => { for (let i = 0; i < 6; i++) { x.fillStyle = mix('#A87E54', i % 2 ? '#8E6741' : '#B98E62', .5); x.fillRect(i * 180, 0, 178, H); x.strokeStyle = 'rgba(60,35,15,.25)'; x.lineWidth = 3; for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(i * 180 + 25 + k * 40, 0); x.bezierCurveTo(i * 180 + k * 52, 600, i * 180 + 50 + k * 30, 1200, i * 180 + 20 + k * 42, H); x.stroke(); } } for (const [a, b, r, s, i] of [[60, 80, .6, 1.8, 1], [1030, 1850, 2, 2, 0], [1000, 70, 1, 1.4, 4], [70, 1860, 1, 1.5, 2]]) at(x, a, b, r, s, () => { for (const d of [-.5, .5, 2.6]) at(x, 0, 0, d, 1, () => leaf(x, 100, 24, LEAVES[1])); bloom(x, i); }); });
    const book = [jacket, ...pages, finish], when = i => i ? start + (i - 1) * each : 0;
    return {
      seconds, poster: 1.6, draw(x, t) {
        x.drawImage(table, 0, 0);
        let i = 0; while (i + 1 < book.length && t >= when(i + 1)) i++;
        const turn = i ? smooth((t - when(i)) / .95) : 1, l = (W - SW) / 2, top = (H - SH) / 2, s = 1 + Math.sin(t * .5) * .004;
        x.save(); x.translate(C, H / 2); x.scale(s, s); x.translate(-C, -H / 2);
        x.fillStyle = 'rgba(40,24,10,.35)'; x.fillRect(l + 14, top + 22, SW + 12, SH + 8); x.fillStyle = '#E8DBBE'; x.fillRect(l, top + 8, SW + 10, SH + 4);
        x.drawImage(book[i], l, top);
        if (turn < 1) {   // the last page lifts and folds over to the left
          const k = Math.cos(turn * Math.PI / 2); x.fillStyle = `rgba(40,24,10,${.35 * k})`; x.fillRect(l + SW * k, top, 70 * (1 - turn), SH);
          x.save(); x.translate(l, top); x.transform(k, -.1 * Math.sin(turn * Math.PI), 0, 1, 0, 0); x.drawImage(book[i - 1], 0, 0); x.fillStyle = `rgba(40,24,10,${.28 * turn})`; x.fillRect(0, 0, SW, SH); x.restore();
        }
        x.restore();
      }
    };
  }
};

// ---------- the printed pieces ----------
function jar(x, cx, base, w, h, url, q) {   // a jar of flowers whose label is the code
  const u = w / 100, top = base - h;
  for (const [a, tall, l, i, s] of [[-34, 1.02, -30, 0, 1], [34, .98, 30, 4, 1], [-22, 1.22, -16, 3, 1.1], [22, 1.24, 18, 1, 1.05], [-8, 1.05, -8, 2, 1], [10, 1.36, 4, 0, 1.15], [-42, .86, -36, 1, .9], [42, .84, 38, 2, .9], [0, .92, 0, 4, 1.15], [-14, .84, -12, 1, .95], [22, .82, 20, 0, .85]]) plant(x, cx + a * u * .55, base - h * .1, h * tall, l * u, i, 1, s * u * .21);
  x.save(); x.beginPath(); x.moveTo(cx - 40 * u, top); x.bezierCurveTo(cx - 40 * u, top + h * .08, cx - 50 * u, top + h * .08, cx - 50 * u, top + h * .2); x.lineTo(cx - 50 * u, base - 8 * u); x.quadraticCurveTo(cx - 50 * u, base, cx - 42 * u, base); x.lineTo(cx + 42 * u, base); x.quadraticCurveTo(cx + 50 * u, base, cx + 50 * u, base - 8 * u); x.lineTo(cx + 50 * u, top + h * .2); x.bezierCurveTo(cx + 50 * u, top + h * .08, cx + 40 * u, top + h * .08, cx + 40 * u, top); x.closePath();
  x.fillStyle = 'rgba(214,230,222,.55)'; x.fill(); x.strokeStyle = 'rgba(110,140,130,.75)'; x.lineWidth = u * 1.1; x.stroke(); x.fillStyle = 'rgba(255,255,255,.5)'; x.fillRect(cx - 45 * u, top + h * .24, 3.4 * u, h * .6); x.restore();
  x.strokeStyle = '#A9824F'; x.lineWidth = u * 1.5; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(cx - 41 * u, top + h * .03 + i * u * 1.7); x.quadraticCurveTo(cx, top + h * .03 + i * u * 1.7 + 3 * u, cx + 41 * u, top + h * .03 + i * u * 1.7); x.stroke(); }
  const t = base - h * .08 - q; x.fillStyle = '#E9D5B0'; x.beginPath(); x.roundRect(cx - q / 2 - 3 * u, t - 3 * u, q + 6 * u, q + 6 * u, 3 * u); x.fill(); code(x, url, cx, t, q);
}
const paper = (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#FCF9F0'); g.addColorStop(1, '#F4E8CE'); x.fillStyle = g; x.fillRect(0, 0, w, h); };
function title(x, c, y, size, max, colour = P.me) {
  const f = big(x, both, size, max), rows = K.second && f.rows.length > 1 ? [K.first, `& ${K.second}`] : f.rows, s = Math.min(size, ...rows.map(r => big(x, r, size, max).size));
  rows.forEach((r, i) => words(x, r, { cx: c, y: y + s * (.8 + i), size: s, family: P.display, colour, max })); return y + s * (rows.length + .05);
}
export const print = {
  card(x, w, h, links) {
    paper(x, w, h); const c = w / 2, max = w * .78, [above, below] = K.words.card; lights(x, w, h * .035, h * .02, 11);
    if (above) words(x, above, { cx: c, y: h * .125, size: w * .036, family: P.body, colour: P.mute, max });
    let y = title(x, c, h * .14, w * .15, max); words(x, below, { cx: c, y: y + w * .035, size: w * .036, family: P.body, colour: P.mute, max }); y += w * .115;
    y = para(x, `${K.day}, ${K.dateLong}`, c, y, w * .045, max, { weight: 700 }); const where = part('Ceremony') || K.place || 'Venue to follow', then = part('Reception');
    y = para(x, where, c, y, w * .032, max); if (then) para(x, `${K.words.details.Reception || 'Reception'}: ${then}`, c, y, w * .032, max);
    x.fillStyle = '#DCC096'; x.fillRect(0, h * .945, w, h); jar(x, c, h * .955, w * .46, w * .42, links.rsvp, w * .285);
    words(x, K.rsvpBy ? `Scan to reply by ${K.rsvpBy}` : 'Scan to reply', { cx: c, y: h * .977, size: w * .031, family: P.body, weight: 700, colour: INK, max });
  },
  // a garden gate with a board hanging from it
  sign(x, w, h, links) {
    x.save(); x.scale(w / W, w / W); hills(x, W, h * W / w, 1180); x.restore(); const c = w / 2, post = w * .055, u = w / 1080;
    x.fillStyle = LEAVES[1]; x.fillRect(0, h * .885, w, h); x.fillStyle = BARK; x.fillRect(w * .1, h * .13, post, h * .78); x.fillRect(w * .9 - post, h * .13, post, h * .78); at(x, c, h * .15, 0, 1, () => plank(x, w * .92, h * .036, 0, '#8E6B48')); at(x, c, h * .105, 0, 1, () => plank(x, w * .8, h * .024, 0, '#8E6B48'));
    x.save(); x.scale(u, u); x.translate(0, h * .17 / u); lights(x, W, 0, 38, 12); x.restore();
    for (const [a, turn] of [[.05, .1], [.95, Math.PI - .1]]) at(x, w * a, h * .115, turn, u * 1.35, () => { const o = { stem: LEAVES[0], leaves: LEAVES, len: 60, wide: 19 }, m = turn > 1 ? -1 : 1; branch(x, [0, 0, 140, -60 * m, 330, -20 * m], 1, { ...o, n: 9 }); branch(x, [0, 0, 40, 160 * m, 10, 420 * m], 1, { ...o, n: 10 }); [[10, 10, 1.5, 1], [90, -20, 1.1, 4], [30, 110, 1.2, 0], [180, -30, .9, 2], [20, 220, .95, 1], [262, -22, .7, 0], [8, 320, .7, 4]].forEach(([p, q, s, i]) => at(x, p, q * m, i, s, () => bloom(x, i))); });
    const bw = w * .7, bh = h * .3, by = h * .375, [above, below] = K.words.sign; x.strokeStyle = '#7B7468'; x.lineWidth = u * 7; for (const d of [-1, 1]) { x.setLineDash([u * 15, u * 6]); x.beginPath(); x.moveTo(c + d * bw * .38, h * .165); x.lineTo(c + d * bw * .38, by - bh * .46); x.stroke(); } x.setLineDash([]);
    at(x, c, by, 0, 1, () => plank(x, bw, bh)); words(x, above, { cx: c, y: by - bh * .29, size: w * .034, family: P.body, weight: 700, colour: INK, max: bw * .84 }); let y = title(x, c, by - bh * .27, w * .125, bw * .84, mix(P.me, '#000000', .25)); if (below) { words(x, below, { cx: c, y: y + w * .04, size: w * .042, family: P.body, weight: 700, colour: INK, max: bw * .8 }); } words(x, K.dateLong, { cx: c, y: by + bh * .42, size: w * .036, family: P.body, colour: INK, max: bw * .8 });
    const seat = K.has.includes('seat'), wall = K.has.includes('photos'), q = w * .24, t = h * .565; at(x, c, t + q * .62, 0, 1, () => plank(x, q * 1.9, q * 1.62, 0, '#E6CDA2')); x.fillStyle = BARK; x.fillRect(c - post * .4, t + q * 1.43, post * .8, h * .1); code(x, seat || wall ? links.welcome : links.rsvp, c, t, q);
    words(x, seat && wall ? 'Find your seat and share your photos' : seat ? 'Find your seat' : wall ? 'Share your photos' : 'Scan to open our invitation', { cx: c, y: t + q * 1.2, size: w * .03, family: P.body, weight: 700, colour: INK, max: q * 1.7 }); words(x, 'Point your phone camera at the code', { cx: c, y: t + q * 1.34, size: w * .02, family: P.body, colour: INK, max: q * 1.7 });
    for (let i = 0; i < 16; i++) { const e = i < 8 ? i : 23 - i; plant(x, w * (i < 8 ? .03 + i * .034 : .97 - (15 - i) * .034), h * .93, h * (.08 + i * 37 % 60 / 1000), (e % 3 - 1) * 14, i, 1, u * .8); } x.save(); x.scale(u, u); grass(x, h * .935 / u, W, LEAVES[0], 60); x.restore(); x.fillStyle = LEAVES[0]; x.fillRect(0, h * .934, w, h);
  },
  four(x, w, h, url, head, hint) {
    paper(x, w, h); const c = w / 2; para(x, head, c, h * .13, w * .095, w * .8, { family: P.display, colour: P.me }); jar(x, c, h * .84, w * .62, w * .6, url, w * .38);
    words(x, hint, { cx: c, y: h * .9, size: w * .037, family: P.body, weight: 700, colour: INK, max: w * .84 }); words(x, K.couple, { cx: c, y: h * .955, size: w * .055, family: P.display, colour: P.me, max: w * .7 });
  }
};

// ---------- seat finder: a signpost ----------
const TUFT = '<svg class="tufts" viewBox="0 0 400 90" aria-hidden="true"><g class="stems"><path d="M60 80Q58 50 66 28M96 82Q98 60 90 44M318 82Q320 50 312 30M350 82Q350 62 358 48"/></g>' + [[66, 26, 'a'], [90, 42, 'b'], [312, 28, 'b'], [358, 46, 'a']].map(([a, b, k]) => `<g class="${k}" transform="translate(${a} ${b})">` + [0, 60, 120, 180, 240, 300].map(r => `<ellipse cy="-9" rx="5" ry="9" transform="rotate(${r})"/>`).join('') + '<circle r="4.5"/></g>').join('') + '<path class="turf" d="M0 90V76Q8 60 12 76Q18 52 26 76Q32 62 40 76Q46 48 56 76Q62 60 70 76Q80 56 86 76Q94 62 100 76Q108 50 118 76Q126 62 132 76Q140 54 148 76Q156 60 164 76Q172 50 180 76Q190 60 196 76Q204 52 214 76Q222 62 228 76Q236 50 246 76Q252 62 260 76Q268 52 278 76Q286 60 292 76Q300 50 310 76Q316 62 324 76Q332 52 342 76Q350 60 356 76Q364 52 372 76Q380 62 386 76Q392 56 400 76V90Z"/></svg>';
const post = (...boards) => { const el = make('div', { className: 'post' }, ...boards.filter(Boolean)); el.insertAdjacentHTML('beforeend', TUFT); return el; };
const sign = (text, cls = '', dir = '') => text && make('p', { className: `board ${cls} ${dir}`, textContent: text });
export const seat = {
  before: () => post(sign('This way to your table', 'big', 'right')),
  looking: out => out.firstElementChild?.classList.add('turning'),
  show(d) {
    const say = d.directions || '', dir = /\bleft\b/i.test(say) ? 'left' : /\bright\b/i.test(say) ? 'right' : '';   // the board only points where the couple's words do
    const group = d.group && d.group !== d.name ? 'With ' + (/\bfamily$/i.test(d.group) && !/^(the|our)\b/i.test(d.group) ? 'the ' : '') + d.group : '';
    return post(sign(`Hi ${d.name}!`, 'small'), sign(/^\d+$/.test(d.table) ? 'Table ' + d.table : d.table, 'huge'), sign(d.tableName, 'big'), sign(say, 'say', dir), sign(group, 'small tail'));
  }
};

// ---------- photo wall: prints pegged to a line between two trees ----------
export function wall(photos, card) {
  const n = innerWidth > 640 ? 3 : 2, rows = [];
  for (let i = 0; i < photos.length; i += n) rows.push(make('div', { className: 'string' }, ...photos.slice(i, i + n).map(p => { const f = card(p); f.style.setProperty('--r', p.w / p.h); return f; })));
  return rows;
}

// ---------- gift registry: a shelf of pots; the one you pick comes into bloom ----------
const POT = [
  '<path class="st" d="M50 74V30M50 60Q30 58 26 42Q46 42 50 60M50 50Q70 48 74 32Q54 32 50 50"/><g class="fl" transform="translate(50 24)">' + [0, 45, 90, 135, 180, 225, 270, 315].map(r => `<ellipse cy="-13" rx="6" ry="12" transform="rotate(${r})"/>`).join('') + '<circle r="7"/></g>',
  '<path class="st" d="M50 74V44M50 74Q44 52 30 40M50 74Q56 52 70 40"/><g class="fl two">' + [[50, 28], [28, 34], [72, 34]].map(([a, b]) => `<g transform="translate(${a} ${b})">` + [0, 72, 144, 216, 288].map(r => `<ellipse cy="-9" rx="7" ry="10" transform="rotate(${r})"/>`).join('') + '<circle r="5"/></g>').join('') + '</g>',
  '<path class="st" d="M50 74Q48 40 50 16M50 74Q38 46 34 26M50 74Q62 46 66 26"/><g class="fl three">' + [[50, 14], [34, 24], [66, 24]].flatMap(([a, b]) => [0, 1, 2, 3].map(i => `<circle cx="${a + (i % 2 ? 4 : -4)}" cy="${b + i * 8}" r="5"/>`)).join('') + '</g>'
];
export function gifts(items, tabs, box) {
  [...tabs.children].forEach((b, i) => { const label = b.textContent; b.innerHTML = `<svg viewBox="0 0 100 130" aria-hidden="true">${POT[i % 3]}<path class="soil" d="M20 72H80V80H20Z"/><path class="pot" d="M14 72H86V88H80L74 128H26L20 88H14Z"/><path class="rim" d="M14 72H86V88H14Z"/></svg>`; b.append(make('span', { textContent: label })); });
  return make('div', { className: 'shelf' }, tabs, box);
}
