// The drawings behind the cards, signs and videos: one corner piece per design, in the couple's colours.
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
export const dark = h => { const [r, g, b] = rgb(h); return r * .3 + g * .59 + b * .11 < 110; };
const clamp = v => Math.min(1, Math.max(0, v));
const ease = v => 1 - (1 - clamp(v)) ** 3;
const TAU = Math.PI * 2;

function at(x, c, y, r, s, f) { x.save(); x.translate(c, y); x.rotate(r); x.scale(s, s); f(); x.restore(); }
function leaf(x, len, wide, fill, vein) {
  x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(len * .3, -wide, len * .75, -wide * .8, len, 0); x.bezierCurveTo(len * .75, wide * .8, len * .3, wide, 0, 0);
  x.fillStyle = fill; x.fill();
  if (vein) { x.beginPath(); x.moveTo(len * .08, 0); x.lineTo(len * .86, 0); x.strokeStyle = vein; x.lineWidth = 1.2; x.stroke(); }
}
function petals(x, n, len, wide, fill, edge) {
  for (let i = 0; i < n; i++) { x.save(); x.rotate(i * TAU / n); leaf(x, len, wide, fill); if (edge) { x.strokeStyle = edge; x.lineWidth = 1; x.stroke(); } x.restore(); }
}
const dot = (x, r, fill) => { x.beginPath(); x.arc(0, 0, r, 0, TAU); x.fillStyle = fill; x.fill(); };
function star(x, r, fill, n = 5, inner = .42) {
  x.beginPath();
  for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, k = i % 2 ? r * inner : r; x.lineTo(Math.cos(a) * k, Math.sin(a) * k); }
  x.closePath(); x.fillStyle = fill; x.fill();
}
// a stem along a curve with leaves on both sides; p is how much has grown
function branch(x, [ax, ay, bx, by, cx, cy], p, { n = 9, len = 46, wide = 13, stem, leaves, vein }) {
  const pt = t => [(1 - t) ** 2 * ax + 2 * t * (1 - t) * bx + t * t * cx, (1 - t) ** 2 * ay + 2 * t * (1 - t) * by + t * t * cy];
  const grown = ease(p);
  x.beginPath(); x.moveTo(ax, ay);
  for (let i = 1; i <= 30; i++) x.lineTo(...pt(grown * i / 30));
  x.strokeStyle = stem; x.lineWidth = 2.6; x.lineCap = 'round'; x.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 1) / (n + .2), k = ease((p - t * .7) / .3);
    if (k <= 0) continue;
    const [px, py] = pt(t), [qx, qy] = pt(Math.min(1, t + .02)), a = Math.atan2(qy - py, qx - px), s = k * (1.1 - t * .45);
    for (const side of [-1, 1]) at(x, px, py, a + side * (.75 + (i % 3) * .1), s, () => leaf(x, len, wide, leaves[(i + (side > 0)) % leaves.length], vein));
  }
}
const bloom = (x, spots, p, draw) => spots.forEach(([cx, cy, s, r = 0], i) => { const k = ease((p - .35 - i * .07) / .35); if (k > 0) at(x, cx, cy, r, s * k, () => draw(i)); });

// small shapes the pieces below share, each drawn around its own middle
const ring = (x, r, c, w) => { x.beginPath(); x.arc(0, 0, r, 0, TAU); x.strokeStyle = c; x.lineWidth = w; x.stroke(); };
function heartPath(x, r) { x.moveTo(0, r * .9); x.bezierCurveTo(-r * 1.5, -r * .1, -r * .9, -r * 1.1, 0, -r * .35); x.bezierCurveTo(r * .9, -r * 1.1, r * 1.5, -r * .1, 0, r * .9); }
// the corners are mirrored around a page; hearts, letters and people still stand the right way up
function up(x, f) { const m = x.getTransform(); x.save(); x.scale(m.a < 0 ? -1 : 1, m.d < 0 ? -1 : 1); f(); x.restore(); }
const heart = (x, r, fill) => up(x, () => { x.beginPath(); heartPath(x, r); x.fillStyle = fill; x.fill(); });
function box(x, a, b, w, h, r, fill, edge, line = 1.5) { x.beginPath(); x.roundRect(a, b, w, h, r); x.fillStyle = fill; x.fill(); if (edge) { x.strokeStyle = edge; x.lineWidth = line; x.stroke(); } }
function wave(x, a, b, w, c) { x.beginPath(); x.moveTo(a, b); for (let i = 0; i < 4; i++) x.quadraticCurveTo(a + (i + .5) * w / 4, b + (i % 2 ? 9 : -9), a + (i + 1) * w / 4, b); x.strokeStyle = c; x.lineWidth = 3.5; x.lineCap = 'round'; x.stroke(); }
function wheat(x, len, c, soft) {
  x.beginPath(); x.moveTo(0, 0); x.lineTo(len, 0); x.strokeStyle = c; x.lineWidth = 2.4; x.stroke();
  for (let i = 0; i < 7; i++) for (const d of [-1, 1]) at(x, len - 88 + i * 14, 0, d * .5, 1, () => leaf(x, 26, 7, i % 2 ? c : soft));
  at(x, len, 0, 0, 1, () => leaf(x, 28, 7, c));
}
function frond(x, len, c) {
  x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(len / 2, -20, len, 14); x.strokeStyle = c; x.lineWidth = 4; x.stroke();
  for (let k = 0; k < 13; k++) { const t = .2 + k * .062, a = len * t, b = -40 * t * (1 - t) + 14 * t * t; for (const d of [-1, 1]) at(x, a, b, d * (1 - t * .5) + .05, 1 - t * .45, () => leaf(x, 74, 7, c)); }
}
function route(x, [ax, ay, bx, by, cx, cy], p, c) {   // a dashed trail along a curve
  x.save(); x.setLineDash([3, 13]); x.lineCap = 'round'; x.strokeStyle = c; x.lineWidth = 5; x.beginPath(); x.moveTo(ax, ay);
  for (let i = 1; i <= 30; i++) { const t = p * i / 30; x.lineTo((1 - t) ** 2 * ax + 2 * t * (1 - t) * bx + t * t * cx, (1 - t) ** 2 * ay + 2 * t * (1 - t) * by + t * t * cy); }
  x.stroke(); x.restore();
}
function plane(x, c) { x.beginPath(); [[34, 0], [24, -6], [6, -6], [-10, -30], [-18, -30], [-8, -6], [-22, -5], [-29, -14], [-35, -14], [-30, 0], [-35, 14], [-29, 14], [-22, 5], [-8, 6], [-18, 30], [-10, 30], [6, 6], [24, 6]].forEach(q => x.lineTo(...q)); x.closePath(); x.fillStyle = c; x.fill(); }
function pin(x, c, hole) { up(x, () => { x.beginPath(); x.moveTo(0, 6); x.bezierCurveTo(-30, -36, -28, -66, 0, -68); x.bezierCurveTo(28, -66, 30, -36, 0, 6); x.fillStyle = c; x.fill(); at(x, 0, -40, 0, 1, () => dot(x, 10, hole)); }); }
function flake(x, r, c) { for (let i = 0; i < 6; i++) at(x, 0, 0, i * TAU / 6, 1, () => { x.beginPath(); x.moveTo(0, 0); x.lineTo(r, 0); for (const t of [.5, .75]) { x.moveTo(r * (t + .2), -r * .2); x.lineTo(r * t, 0); x.lineTo(r * (t + .2), r * .2); } x.strokeStyle = c; x.lineWidth = 3; x.lineCap = 'round'; x.stroke(); }); }
function faces(x, c) { up(x, () => { for (const d of [-1, 1]) { at(x, d * 15, -8, 0, 1, () => dot(x, 12, c)); x.beginPath(); x.arc(d * 17, 32, 21, Math.PI, 0); x.closePath(); x.fillStyle = c; x.fill(); } }); }   // two people, side by side
function ruffle(x, outer, inner, heartOf) {
  for (let r = 0; r < 5; r++) { const n = 9 - r, len = 64 - r * 11; for (let i = 0; i < n; i++) at(x, 0, 0, i * TAU / n + r * .4, 1, () => { x.beginPath(); x.ellipse(len * .55, 0, len * .5, len * .36, 0, 0, TAU); x.fillStyle = mix(outer, inner, r / 4); x.fill(); x.strokeStyle = mix(outer, inner, Math.min(1, r / 4 + .3)); x.lineWidth = 1.2; x.stroke(); }); }
  for (let i = 0; i < 9; i++) at(x, Math.cos(i * 2.4) * i * .9, Math.sin(i * 2.4) * i * .9, 0, 1, () => dot(x, 2.4, heartOf));
}
function rose(x, light, deep) {
  for (let r = 0; r < 5; r++) for (let k = 0; k < 5; k++) at(x, 0, 0, k * TAU / 5 + r * .62, 1, () => { const R = 48 - r * 9; x.beginPath(); x.ellipse(R * .5, 0, R * .55, R * .52, 0, 0, TAU); x.fillStyle = mix(light, deep, r / 4); x.fill(); x.strokeStyle = mix(light, '#FFFFFF', .35); x.lineWidth = 1; x.stroke(); });
  dot(x, 5, deep);
}
function piece(x, s) {   // a jigsaw piece: knobs right and down, holes left and up
  const h = s / 2, k = s * .13; x.beginPath(); x.moveTo(-h, -h);
  x.lineTo(-k, -h); x.arc(0, -h + k * .6, k * 1.15, Math.PI + .55, -.55, true); x.lineTo(h, -h);
  x.lineTo(h, -k); x.arc(h + k * .6, 0, k * 1.15, -Math.PI / 2 - 1.02, Math.PI / 2 + 1.02); x.lineTo(h, h);
  x.lineTo(k, h); x.arc(0, h + k * .6, k * 1.15, -.55, Math.PI + .55); x.lineTo(-h, h);
  x.lineTo(-h, k); x.arc(-h + k * .6, 0, k * 1.15, Math.PI / 2 + 1.02, -Math.PI / 2 - 1.02, true); x.closePath();
}

// each piece is drawn from the top left corner of a 400 x 400 box
const CORNERS = {
  rustic(x, P, p) {
    const o = { stem: P.me, leaves: [mix(P.me, P.bg, .25), mix(P.me, P.bg, .45), P.me], vein: mix(P.me, P.bg, .65) };
    branch(x, [-10, 60, 150, 20, 370, 50], p, { ...o, n: 11 }); branch(x, [60, -10, 20, 150, 45, 350], p, { ...o, n: 10 }); branch(x, [0, 0, 90, 70, 170, 190], p, { ...o, n: 6 });
    bloom(x, [[96, 78, 1], [60, 124, .8], [138, 56, .75], [196, 52, .5], [48, 200, .5]], p, () => { petals(x, 8, 34, 11, mix(P.mono, P.bg, .55)); petals(x, 8, 22, 8, mix(P.mono, P.bg, .3)); dot(x, 8, P.mono); });
  },
  filipiniana(x, P, p) {
    x.save(); x.globalAlpha = .5 * ease(p); x.strokeStyle = P.line; x.lineWidth = 2;   // capiz window panes
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6 - i; j++) x.strokeRect(i * 46, j * 46, 46, 46);
    x.restore();
    const o = { stem: P.me, leaves: [P.me, mix(P.me, P.bg, .22)], vein: mix(P.me, P.bg, .5), len: 54, wide: 19 };
    branch(x, [-10, 40, 160, 30, 330, 90], p, { ...o, n: 7 }); branch(x, [40, -10, 30, 160, 90, 320], p, { ...o, n: 7 });
    bloom(x, [[92, 92, 1.25], [168, 62, .95], [62, 172, .95], [238, 74, .7], [76, 246, .7], [150, 132, .7]], p, () => { petals(x, 7, 40, 14, '#FFFFFF', P.line); at(x, 0, 0, .4, .6, () => petals(x, 7, 40, 14, '#FFFFFF', P.line)); dot(x, 5, P.mono); });
  },
  tropical(x, P, p) {
    const green = P.ink, soft = [mix(green, P.bg, .3), mix(green, P.bg, .5), mix(green, P.bg, .15)];
    [[.12, 1.15], [.5, 1.3], [.88, 1.3], [1.32, 1.1]].forEach(([a, s], i) => at(x, -20, -20, a, s * ease(p * 1.4 - i * .1), () => {
      x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(140, -24, 290, 20); x.strokeStyle = soft[i % 3]; x.lineWidth = 4; x.stroke();
      for (let k = 0; k < 15; k++) { const t = .12 + k * .06, px = 290 * t, py = -48 * t * (1 - t) + 20 * t * t; for (const d of [-1, 1]) at(x, px, py, d * (1.05 - t * .5) + .05, 1 - t * .45, () => leaf(x, 84, 8, soft[i % 3])); }
    }));
    bloom(x, [[84, 92, 1.3], [170, 60, .85, .5], [58, 178, .85, 1]], p, () => { petals(x, 5, 50, 25, P.me); petals(x, 5, 30, 10, mix(P.me, '#FFFFFF', .35)); dot(x, 7, '#FFC86B'); });
  },
  moody(x, P, p) {
    const o = { stem: P.mono, leaves: [mix(P.mono, P.bg, .55), mix(P.mono, P.bg, .7)], vein: mix(P.mono, P.bg, .3), len: 56, wide: 16 };
    branch(x, [-10, 50, 170, 10, 370, 70], p, { ...o, n: 9 }); branch(x, [50, -10, 10, 170, 70, 360], p, { ...o, n: 9 });
    bloom(x, [[96, 96, 1.35], [190, 66, .9], [66, 190, .95], [262, 62, .55], [64, 268, .55]], p, () => {
      for (let r = 0; r < 5; r++) { const c = mix(P.me, r % 2 ? '#000000' : '#FFFFFF', r % 2 ? .22 : .06 + r * .03), R = 48 - r * 9; for (let k = 0; k < 5; k++) at(x, 0, 0, k * TAU / 5 + r * .62, 1, () => { x.beginPath(); x.ellipse(R * .5, 0, R * .55, R * .52, 0, 0, TAU); x.fillStyle = c; x.fill(); }); }
      dot(x, 6, mix(P.me, '#000000', .4));
    });
  },
  jeepney(x, P, p) {
    const k = ease(p), c = [P.me, '#F4C430', P.mono, '#FFFFFF'];
    for (let i = 0; i < 12; i++) { x.beginPath(); x.moveTo(-20, -20); const a = i * Math.PI / 24, b = (i + 1) * Math.PI / 24, r = 350 * k; x.lineTo(-20 + Math.cos(a) * r, -20 + Math.sin(a) * r); x.lineTo(-20 + Math.cos(b) * r, -20 + Math.sin(b) * r); x.fillStyle = c[i % 4]; x.fill(); }
    at(x, -20, -20, 0, k, () => { dot(x, 150, P.ink); dot(x, 138, '#F4C430'); dot(x, 112, P.me); });
    bloom(x, [[62, 62, 1], [290, 180, .55, .3], [180, 290, .55, -.3], [345, 60, .5], [60, 345, .5]], p, i => star(x, 34, i ? P.me : '#FFFFFF'));
  },
  celestial(x, P, p) {
    const s = [[40, 60], [120, 34], [186, 92], [270, 56], [350, 100], [92, 150], [44, 230], [110, 300], [60, 370], [170, 190]], lines = [[0, 1], [1, 2], [2, 3], [3, 4], [2, 9], [9, 5], [5, 6], [6, 7], [7, 8]];
    x.strokeStyle = P.mono; x.lineWidth = 1.4;
    lines.forEach(([a, b], i) => { const k = ease((p - i * .07) / .3); if (k <= 0) return; x.globalAlpha = .6; x.beginPath(); x.moveTo(...s[a]); x.lineTo(s[a][0] + (s[b][0] - s[a][0]) * k, s[a][1] + (s[b][1] - s[a][1]) * k); x.stroke(); });
    x.globalAlpha = 1;
    s.forEach(([a, b], i) => { const k = ease((p - i * .06) / .25); if (k > 0) at(x, a, b, 0, k * (i % 3 ? .7 : 1.15), () => star(x, 20, P.mono, 4, .22)); });
    for (let i = 0; i < 26; i++) { const a = (i * 97) % 390, b = (i * 61) % 390; if (a + b < 480) { x.globalAlpha = .7 * ease(p * 2 - i * .03); at(x, a, b, 0, 1, () => dot(x, 1 + i % 3 * .7, P.ink)); } }
    x.globalAlpha = 1;
  },
  sunflower(x, P, p) {
    const o = { stem: '#6B8E3A', leaves: ['#6B8E3A', '#88A653'], vein: '#A9C07C', len: 60, wide: 22 };
    branch(x, [-10, 60, 150, 20, 360, 60], p, { ...o, n: 7 }); branch(x, [60, -10, 20, 150, 60, 350], p, { ...o, n: 7 });
    bloom(x, [[100, 100, 1.35], [214, 66, .8, .2], [66, 218, .8, .1]], p, () => { petals(x, 18, 78, 13, mix(P.mono2 || '#F6B71C', '#000000', .1)); at(x, 0, 0, .17, .88, () => petals(x, 18, 78, 13, P.mono2 || '#F6B71C')); dot(x, 30, P.me); for (let i = 0; i < 46; i++) { const r = 3.9 * Math.sqrt(i), a = i * 2.4; at(x, Math.cos(a) * r, Math.sin(a) * r, 0, 1, () => dot(x, 1.7, mix(P.me, i % 2 ? '#000000' : '#F6B71C', .4))); } });
  },
  'secret-garden'(x, P, p) {
    const o = { stem: P.me, leaves: [P.me, mix(P.me, P.bg, .3), mix(P.me, P.bg, .5)], vein: mix(P.me, P.bg, .6), len: 34, wide: 15 };
    branch(x, [-10, 30, 200, 60, 395, 24], p, { ...o, n: 15 }); branch(x, [30, -10, 60, 200, 24, 390], p, { ...o, n: 15 }); branch(x, [0, 0, 120, 60, 210, 180], p, { ...o, n: 8 });
    bloom(x, [[74, 74, 1.1], [130, 44, .7], [44, 132, .7], [150, 104, .8], [212, 50, .55], [50, 216, .55], [300, 38, .5], [38, 296, .5]], p, i => { const c = i % 2 ? '#FFFFFF' : mix(P.mono, P.bg, .5); petals(x, 5, 36, 19, c, mix(P.mono, P.bg, .3)); dot(x, 7, P.mono); });
  },
  barn(x, P, p) {
    const k = ease(p), wood = mix(P.me, P.bg, .55);
    [0, 1, 2].forEach(i => { x.fillStyle = mix(wood, P.bg, i * .22); x.fillRect(0, i * 24, (330 - i * 70) * k, 20); x.fillRect(i * 24, 0, 20, (330 - i * 70) * k); });   // boards of a barn door
    [[.28, 1], [.62, 1.12], [.95, 1.12], [1.3, 1]].forEach(([a, s], i) => at(x, 10, 10, a, s * ease(p * 1.4 - i * .12), () => wheat(x, 250, P.mono, mix(P.mono, P.bg, .35))));
    bloom(x, [[74, 74, 1.1], [150, 52, .7], [52, 150, .7]], p, () => { petals(x, 6, 36, 16, '#FFFFFF', P.line); petals(x, 6, 18, 8, mix(P.mono, P.bg, .6)); dot(x, 7, P.me); });
  },
  cathedral(x, P, p) {
    const k = ease(p); x.lineCap = 'round';
    at(x, 0, 0, 0, k, () => {   // a quarter of a rose window
      [300, 288, 196, 96].forEach((r, i) => ring(x, r, P.mono, i ? 2 : 4));
      for (let i = 0; i < 24; i++) at(x, 0, 0, i * TAU / 24, 1, () => { x.beginPath(); x.moveTo(100, 0); x.lineTo(196, 0); x.strokeStyle = P.mono; x.lineWidth = 1.5; x.stroke(); });
      for (let i = 0; i < 24; i++) at(x, 0, 0, (i + .5) * TAU / 24, 1, () => { at(x, 241, 0, 0, 1, () => { dot(x, 27, mix(P.mono, P.bg, i % 2 ? .8 : .62)); ring(x, 27, P.mono, 2); at(x, 0, 0, 0, .5, () => petals(x, 4, 42, 15, mix(P.mono, P.bg, .3))); }); at(x, 108, 0, 0, 1, () => leaf(x, 80, 11, mix(P.mono, P.bg, i % 2 ? .45 : .7))); });
      dot(x, 84, mix(P.mono, P.bg, .75)); petals(x, 12, 78, 11, P.mono);
    });
  },
  'beach-sunset'(x, P, p) {
    const k = ease(p), sun = mix(P.me, P.bg, .3);
    for (let i = 0; i < 9; i++) at(x, 0, 0, (i + .5) * Math.PI / 18, k, () => { x.beginPath(); x.moveTo(176, -9); x.lineTo(i % 2 ? 250 : 292, 0); x.lineTo(176, 9); x.closePath(); x.fillStyle = mix(sun, P.bg, .45); x.fill(); });
    at(x, 0, 0, 0, k, () => { dot(x, 160, mix(sun, P.bg, .5)); dot(x, 128, sun); });
    [[330, 30], [30, 330]].forEach(([a, b], n) => bloom(x, [[a, b, .9, n ? 1.57 : 0]], p, () => [0, 1, 2].forEach(i => wave(x, -70 + i * 12, i * 16 - 10, 130 - i * 24, P.mono))));
    [[.35, .95], [.78, 1.1], [1.2, .95]].forEach(([a, s], i) => at(x, -14, -14, a, s * ease(p * 1.3 - i * .12), () => frond(x, 230, mix(P.ink, P.bg, .12 + i * .12))));
  },
  blinds(x, P, p) {
    for (let i = 0; i < 9; i++) { const k = ease(p * 1.5 - i * .08), w = (380 - i * 38) * k; if (w <= 0) continue; x.fillStyle = P.head; x.fillRect(0, i * 34 + 8, w, 25); x.fillStyle = mix(i % 3 ? P.line : P.mono, P.bg, i % 3 ? 0 : .25); x.fillRect(0, i * 34 + 31, w, 4); }
    const k = ease(p); x.fillStyle = P.ink; x.fillRect(0, 0, 400 * k, 10); x.fillRect(0, 0, 10, 340 * k);
    x.fillStyle = P.mono; x.fillRect(58, 0, 3, 330 * k); at(x, 59.5, 330 * k, 0, 1, () => dot(x, 9, P.mono));
  },
  boho(x, P, p) {
    const k = ease(p), tones = [P.mono, mix(P.mono, P.bg, .3), mix(P.mono, P.bg, .55), mix(P.mono, P.bg, .75)];
    at(x, 0, 0, 0, k, () => tones.forEach((c, i) => ring(x, 196 - i * 30, c, 20)));   // terracotta arches
    [[.2, 1.1], [.5, 1.3], [.785, 1.4], [1.07, 1.3], [1.37, 1.1]].forEach(([a, s], i) => at(x, 0, 0, a, s * ease(p * 1.3 - i * .08), () => {   // pampas grass
      x.beginPath(); x.moveTo(40, 0); x.lineTo(180, 0); x.strokeStyle = mix(P.ink, P.bg, .5); x.lineWidth = 2; x.stroke();
      for (let n = 0; n < 16; n++) for (const d of [-1, 1]) at(x, 160 + n * 6, 0, d * (.5 - n * .02), 1, () => leaf(x, 40 - n, 5, mix('#D9BE96', P.bg, n % 2 ? .1 : .4)));
    }));
  },
  calendar(x, P, p) {
    x.lineWidth = 1.5;
    for (let j = 0; j < 6; j++) for (let i = 0; i < 6 - j; i++) { const k = ease(p * 1.6 - (i + j) * .1); if (k <= 0) continue; at(x, 34 + i * 60, 44 + j * 60, 0, k, () => { box(x, -26, -26, 52, 52, 8, P.head, P.line); x.fillStyle = mix(P.mute, P.bg, .55); x.fillRect(-16, -14, 14, 4); }); }
    x.fillStyle = P.me; x.fillRect(0, 0, 400 * ease(p), 12); x.fillRect(0, 0, 12, 400 * ease(p));
    bloom(x, [[94, 104, 1]], p, () => { heart(x, 19, P.me); x.beginPath(); x.ellipse(0, 0, 38, 34, -.2, 0, TAU); x.strokeStyle = P.me; x.lineWidth = 4; x.stroke(); });
    bloom(x, [[214, 44, .62], [34, 224, .62]], p, () => heart(x, 19, mix(P.me, P.bg, .35)));
  },
  departures(x, P, p) {
    ['♥', '1', '8', 'A', '♥', '4', '7', 'B', '♥', '2'].forEach((c, n) => {
      const [i, j] = [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [0, 3]][n], k = ease(p * 1.6 - n * .08); if (k <= 0) return;
      x.save(); x.translate(44 + i * 66, 52 + j * 88); x.scale(1, k); box(x, -29, -40, 58, 80, 8, P.them, P.line);
      if (c === '♥') heart(x, 17, P.mono); else { x.font = `700 46px ${P.display}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = P.mono; up(x, () => x.fillText(c, 0, 3)); }
      x.fillStyle = P.bg; x.fillRect(-29, -1.5, 58, 3); x.restore();
    });
    route(x, [120, 330, 240, 300, 330, 130], ease(p), mix(P.mono, P.bg, .3)); bloom(x, [[334, 118, 1, -1.2]], p, () => plane(x, P.ink));
  },
  destination(x, P, p) {
    const k = ease(p);
    [[250, .86], [205, .72], [160, .55]].forEach(([r, m]) => at(x, 0, 0, 0, k, () => { x.beginPath(); for (let i = 0; i <= 40; i++) { const a = i * TAU / 40, q = r + Math.sin(a * 5 + r) * 13; x.lineTo(Math.cos(a) * q, Math.sin(a) * q); } x.fillStyle = mix(P.mono, P.bg, m); x.fill(); }));   // an island on a map
    route(x, [56, 280, 230, 260, 290, 112], k, P.me);
    bloom(x, [[56, 280, .7], [290, 106, 1.1]], p, i => i ? pin(x, P.me, P.head) : dot(x, 13, P.ink));
    bloom(x, [[74, 86, 1], [120, 60, .8], [58, 138, .8]], p, () => { for (let a = 0; a < 7; a++) at(x, 0, 0, a * TAU / 7, 1, () => leaf(x, 42, 9, a % 2 ? P.mono : mix(P.mono, P.bg, .25))); dot(x, 6, P.me); });
  },
  fireworks(x, P, p) {
    [[110, 110, 1.25, P.me], [268, 74, .8, P.ink], [76, 270, .8, '#FF6B9A'], [206, 206, .55, P.me], [352, 150, .4, '#FF6B9A'], [150, 350, .4, P.ink]].forEach(([a, b, s, c], i) => { const k = ease(p * 1.5 - i * .14); if (k > 0) at(x, a, b, i * .3, s * k, () => {
      for (let n = 0; n < 16; n++) at(x, 0, 0, n * TAU / 16, 1, () => { const l = n % 2 ? 66 : 92; x.beginPath(); x.moveTo(20, 0); x.lineTo(l, 0); x.strokeStyle = c; x.lineWidth = 3.4; x.lineCap = 'round'; x.stroke(); at(x, l + 12, 0, 0, 1, () => dot(x, 3.6, c)); });
    }); });
  },
  kraft(x, P, p) {
    const k = ease(p); x.fillStyle = mix('#C9A27A', P.bg, .15); x.beginPath(); x.moveTo(0, 0); x.lineTo(270 * k, 0); x.lineTo(0, 270 * k); x.closePath(); x.fill();   // folded kraft paper
    x.save(); x.lineCap = 'round'; [[P.head, 7, []], [P.mono, 3, [9, 7]]].forEach(([c, w, d]) => { x.setLineDash(d); x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(330 * k, 0); x.lineTo(0, 330 * k); x.stroke(); }); x.restore();
    const o = { stem: P.me, leaves: [P.me, mix(P.me, P.bg, .3)], vein: mix(P.me, P.bg, .6), len: 42, wide: 13 };
    branch(x, [70, 70, 170, 70, 330, 150], p, { ...o, n: 8 }); branch(x, [70, 70, 70, 170, 150, 330], p, { ...o, n: 8 });
    bloom(x, [[92, 92, 1]], p, () => { dot(x, 46, P.me); ring(x, 36, mix(P.me, '#FFFFFF', .5), 2); heart(x, 19, P.head); });
  },
  lanterns(x, P, p) {
    [[90, 104, 1.15, -.06], [214, 74, .8, .08], [70, 262, .8, .05], [184, 208, .6, -.08], [316, 128, .5, .06], [150, 344, .46, -.05]].forEach(([a, b, s, r], i) => { const k = ease(p * 1.4 - i * .1); if (k <= 0) return; x.save(); x.globalAlpha *= k; at(x, a, b + (1 - k) * 90, r, s, () => up(x, () => {
      const g = x.createRadialGradient(0, 0, 10, 0, 0, 110); g.addColorStop(0, P.me + '66'); g.addColorStop(1, P.me + '00'); x.fillStyle = g; x.fillRect(-110, -110, 220, 220);
      x.beginPath(); x.moveTo(-30, 52); x.bezierCurveTo(-44, 10, -52, -52, 0, -56); x.bezierCurveTo(52, -52, 44, 10, 30, 52); x.closePath(); const f = x.createLinearGradient(0, -56, 0, 52); f.addColorStop(0, P.me); f.addColorStop(1, mix(P.me, '#FFFFFF', .65)); x.fillStyle = f; x.fill();
      x.fillStyle = mix(P.me, '#000000', .35); x.fillRect(-30, 50, 60, 6); })); x.restore(); });
  },
  latte(x, P, p) {
    const k = ease(p); x.save(); x.globalAlpha *= .35; at(x, 196, 176, 0, k, () => { x.beginPath(); x.arc(0, 0, 66, .3, 5.6); x.strokeStyle = P.me; x.lineWidth = 9; x.stroke(); }); x.restore();   // the ring a cup leaves
    at(x, 104, 104, 0, k, () => { dot(x, 104, '#FFFFFF'); ring(x, 104, P.line, 3); dot(x, 80, '#7A4E32'); dot(x, 66, '#D9BC98'); at(x, 0, 4, -.2, 1, () => heart(x, 36, '#FBF3E6')); });
    bloom(x, [[270, 50, 1, .5], [318, 96, .8, -.4], [50, 270, 1, 1], [100, 316, .8, -.3], [356, 40, .6, 1.2], [40, 356, .6, .2]], p, () => { x.beginPath(); x.ellipse(0, 0, 26, 18, 0, 0, TAU); x.fillStyle = P.me; x.fill(); x.beginPath(); x.moveTo(-24, 0); x.bezierCurveTo(-8, -10, 8, 10, 24, 0); x.strokeStyle = P.bg; x.lineWidth = 3; x.stroke(); });
  },
  minimalist(x, P, p) {
    const k = ease(p); x.fillStyle = P.me; x.fillRect(40, 40, 330 * k, 4); x.fillRect(40, 40, 4, 330 * k);
    x.fillStyle = P.mono; x.fillRect(64, 64, 84 * k, 84 * k); x.strokeStyle = P.me; x.lineWidth = 2; x.strokeRect(92, 92, 84 * k, 84 * k);
  },
  neon(x, P, p) {
    const on = p >= 1 ? 1 : clamp(p * 1.6) * (Math.sin(p * 60) > -.2 ? 1 : .25), tube = (draw, c) => { x.save(); x.globalAlpha *= on; x.lineCap = x.lineJoin = 'round'; x.shadowColor = c; [[26, 9, c], [10, 4, mix(c, '#FFFFFF', .75)]].forEach(([b, w, s]) => { x.shadowBlur = b; x.lineWidth = w; x.strokeStyle = s; x.beginPath(); draw(); x.stroke(); }); x.restore(); };
    tube(() => { x.moveTo(370, 34); x.lineTo(74, 34); x.quadraticCurveTo(34, 34, 34, 74); x.lineTo(34, 370); }, P.me);
    tube(() => { x.moveTo(300, 62); x.lineTo(92, 62); x.quadraticCurveTo(62, 62, 62, 92); x.lineTo(62, 300); }, mix(P.me, P.line, .45));
    at(x, 146, 146, -.4, 1, () => tube(() => heartPath(x, 44), P.me));
  },
  passport(x, P, p) {
    const k = ease(p); x.save(); x.globalAlpha *= .5;
    for (let i = 0; i < 12; i++) at(x, 0, 0, i * Math.PI / 12, k, () => { x.beginPath(); x.ellipse(0, 0, 330, 120, 0, 0, TAU); x.strokeStyle = P.mono; x.lineWidth = 1.2; x.stroke(); });   // the fine lines on a passport page
    x.restore();
    at(x, 96, 96, 0, k, () => { dot(x, 82, P.bg); ring(x, 82, P.mono, 4); ring(x, 68, P.mono, 1.5); heart(x, 32, P.mono); });
    bloom(x, [[276, 78, .9, .25], [78, 276, .9, -.25]], p, i => { box(x, -62, -30, 124, 60, 10, P.bg, P.mono, 3); if (i) at(x, 0, 0, 0, .8, () => star(x, 20, P.mono)); else at(x, 0, 0, 0, .8, () => plane(x, P.mono)); });
  },
  peony(x, P, p) {
    const o = { stem: P.mono, leaves: [P.mono, mix(P.mono, P.bg, .3), mix(P.mono, P.bg, .5)], vein: mix(P.mono, P.bg, .6), len: 58, wide: 19 };
    branch(x, [-10, 60, 170, 30, 370, 80], p, { ...o, n: 7 }); branch(x, [60, -10, 30, 170, 80, 370], p, { ...o, n: 7 });
    bloom(x, [[104, 104, 1.35], [226, 74, .85, .5], [74, 226, .85, .2], [312, 84, .45], [84, 312, .45]], p, () => ruffle(x, mix(P.me, P.bg, .62), mix(P.me, P.bg, .12), '#E3B75A'));
  },
  photobooth(x, P, p) {
    [[86, 0, -.16], [214, -96, .1]].forEach(([a, b, r], n) => at(x, a, b - (1 - ease(p * 1.3 - n * .15)) * 420, r, 1, () => {   // strips of four poses
      box(x, -48, -20, 96, 356, 4, '#FFFFFF', P.line);
      for (let i = 0; i < 4; i++) { x.fillStyle = mix(P.me, P.bg, [.75, .3, .55, .1][(i + n) % 4]); x.fillRect(-38, -8 + i * 82, 76, 72); at(x, 0, 30 + i * 82, 0, .9, () => (i + n) % 2 ? heart(x, 20, '#FFFFFF') : faces(x, '#FFFFFF')); }
    }));
    bloom(x, [[316, 60, .9, .3], [60, 366, .7, -.3], [300, 130, .5, -.2]], p, () => heart(x, 24, P.me));
  },
  polaroid(x, P, p) {
    [[212, 96, .22, .82], [92, 222, -.26, .82], [104, 104, -.08, 1]].forEach(([a, b, r, s], i) => { const k = ease(p * 1.4 - i * .16); if (k <= 0) return; at(x, a, b, r, s * k, () => up(x, () => {
      x.save(); x.shadowColor = 'rgba(43,38,34,.28)'; x.shadowBlur = 16; x.shadowOffsetY = 6; x.fillStyle = '#FFFEFA'; x.fillRect(-72, -80, 144, 172); x.restore();
      x.fillStyle = [mix(P.me, P.bg, .5), mix(P.ink, P.bg, .55), mix(P.me, P.bg, .2)][i]; x.fillRect(-60, -68, 120, 118); at(x, 0, -8, 0, 1, () => i === 2 ? heart(x, 32, '#FFFEFA') : faces(x, '#FFFEFA'));
      x.beginPath(); x.moveTo(-34, 72); x.bezierCurveTo(-16, 60, 0, 82, 34, 68); x.strokeStyle = P.mute; x.lineWidth = 2.5; x.stroke(); })); });
  },
  puzzle(x, P, p) {
    const c = [P.me, mix(P.mono, P.bg, .35), mix(P.me, P.bg, .5), mix(P.mono, P.bg, .65)];
    [[0, 0], [1, 0], [0, 1], [2, 0], [1, 1], [0, 2]].forEach(([i, j], n) => { const k = ease(p * 1.5 - n * .12); if (k <= 0) return; x.save(); x.globalAlpha *= k; at(x, 56 + i * 100 + (1 - k) * 120, 56 + j * 100 + (1 - k) * 120, (1 - k) * 1.2, 1, () => { piece(x, 100); x.fillStyle = c[(i + j * 2) % 4]; x.fill(); x.strokeStyle = P.bg; x.lineWidth = 4; x.stroke(); }); x.restore(); });
    bloom(x, [[56, 56, 1]], p, () => heart(x, 22, '#FFFFFF')); bloom(x, [[330, 170, .9, .5], [170, 330, .9, -.4]], p, i => { at(x, 0, 0, 0, .5, () => { piece(x, 100); x.fillStyle = c[i]; x.fill(); }); });
  },
  retro(x, P, p) {
    const c = ['#6B3A1A', P.me, '#E9A92E', mix('#E9A92E', P.bg, .5)];
    c.forEach((f, i) => at(x, 0, 0, 0, ease(p * 1.4 - i * .1), () => ring(x, 236 - i * 36, f, 34)));
    bloom(x, [[84, 84, 1.15], [286, 60, .6, .3], [60, 286, .6], [238, 214, .5, .5]], p, i => { const f = i % 2 ? P.me : i ? '#E9A92E' : '#FFFFFF'; for (let n = 0; n < 6; n++) at(x, 0, 0, n * TAU / 6, 1, () => at(x, 34, 0, 0, 1, () => dot(x, 21, f))); dot(x, 26, f); dot(x, 17, i === 1 || i === 3 ? '#E9A92E' : P.me); });
  },
  romantic(x, P, p) {
    const k = ease(p); x.strokeStyle = P.mono; x.lineWidth = 2; x.beginPath(); x.moveTo(26, 26 + 380 * k); x.lineTo(26, 26); x.lineTo(26 + 380 * k, 26); x.stroke();
    const o = { stem: mix(P.mono, P.bg, .3), leaves: [mix(P.mono, P.bg, .35), mix(P.mono, P.bg, .55)], vein: mix(P.mono, P.bg, .1), len: 44, wide: 13 };
    branch(x, [20, 60, 170, 50, 350, 30], p, { ...o, n: 9 }); branch(x, [60, 20, 50, 170, 30, 350], p, { ...o, n: 9 });
    bloom(x, [[92, 92, 1.15], [182, 60, .75, .6], [60, 182, .75, 1.1], [250, 48, .45], [48, 250, .45]], p, i => rose(x, mix(P.me, P.bg, i ? .5 : .3), mix(P.me, P.bg, i ? .2 : 0)));
  },
  'snow-globe'(x, P, p) {
    const o = { stem: P.mono, leaves: [P.mono, mix(P.mono, P.bg, .2), mix(P.mono, P.bg, .35)], len: 44, wide: 4.5 };
    branch(x, [-10, 40, 170, 20, 360, 70], p, { ...o, n: 20 }); branch(x, [40, -10, 20, 170, 70, 360], p, { ...o, n: 20 }); branch(x, [0, 0, 90, 70, 200, 190], p, { ...o, n: 13 });
    bloom(x, [[84, 70, 1], [62, 104, .9], [108, 106, .8]], p, () => { dot(x, 19, P.me); at(x, -6, -6, 0, 1, () => dot(x, 4, mix(P.me, '#FFFFFF', .6))); });
    bloom(x, [[258, 128, 1], [128, 258, .9, .3], [352, 40, .6], [40, 356, .6], [246, 246, .6, .2]], p, () => flake(x, 38, mix(P.mono, P.bg, .45)));
  },
  theatre(x, P, p) {
    const k = ease(p), red = ['#8E1B22', '#6E1218'];
    for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(i * 46 * k, 0); x.lineTo((i + 1) * 46 * k, 0); x.quadraticCurveTo((i + 1) * 26 * k, 190, 0, (400 - (i + 1) * 0) * k * (1 - (7 - i) * .11)); x.lineTo(0, 400 * k * (1 - (8 - i) * .11)); x.quadraticCurveTo(i * 26 * k, 170, i * 46 * k, 0); x.fillStyle = red[i % 2]; x.fill(); }   // the drape of the curtain
    x.beginPath(); x.moveTo(376 * k, 0); x.quadraticCurveTo(216 * k, 196, 0, 404 * k); x.strokeStyle = P.mono; x.lineWidth = 7; x.stroke();
    bloom(x, [[0, 0, 1]], p, () => { for (let i = 0; i < 12; i++) { const t = (i + .5) / 12, a = (1 - t) ** 2 * 394 + 2 * t * (1 - t) * 238, b = 2 * t * (1 - t) * 216 + t * t * 422; at(x, a, b, 0, 1, () => { dot(x, 13, P.mono + '33'); dot(x, 6.5, '#FFD98A'); }); } });
    bloom(x, [[74, 74, 1.5]], p, () => star(x, 28, P.mono));
  },
  typewriter(x, P, p) {
    const text = ['Q', 'W', 'E', 'R', 'A', 'S', 'D', 'Z', 'X', '♥'], spots = [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [0, 3]];
    spots.forEach(([i, j], n) => { const k = ease(p * 1.7 - n * .1); if (k > 0) at(x, 52 + i * 82 + j * 20, 52 + j * 80, 0, k, () => { const h = text[n] === '♥'; dot(x, 35, mix(P.ink, P.bg, .55)); dot(x, 30, h ? P.me : '#3D3B38'); ring(x, 24, h ? mix(P.me, '#FFFFFF', .4) : '#7A766F', 1.5);
      if (h) heart(x, 13, '#FFFDF6'); else { x.font = `700 26px ${P.display}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#FFFDF6'; up(x, () => x.fillText(text[n], 0, 3)); } }); });
  }
};

export function corner(x, kind, P, p, cx, cy, size, flipX, flipY, sway = 0) {
  x.save(); x.translate(cx, cy); x.scale((flipX ? -1 : 1) * size / 400, (flipY ? -1 : 1) * size / 400); x.rotate(sway);
  (CORNERS[kind] || CORNERS.rustic)(x, P, p); x.restore();
}

export function ground(x, P, w, h) {
  const g = x.createRadialGradient(w / 2, h * .42, 0, w / 2, h * .42, h * .75);
  g.addColorStop(0, dark(P.bg) ? P.them : P.head); g.addColorStop(1, P.bg);
  x.fillStyle = g; x.fillRect(0, 0, w, h);
}

// small things that drift down through the videos: petals, or whatever suits the design
const DRIFT = { celestial: 'star', fireworks: 'star', neon: 'star', theatre: 'star', lanterns: 'star', departures: 'star', passport: 'star', jeepney: 'party', retro: 'party', puzzle: 'party', photobooth: 'heart', polaroid: 'heart', calendar: 'heart', typewriter: 'heart', latte: 'heart', 'snow-globe': 'snow', minimalist: 'none', blinds: 'none' };
export function drift(x, kind, P, w, h, t, alpha = 1) {
  const what = DRIFT[kind] || 'leaf', night = what === 'star', slow = night ? 8 : 0;
  if (what === 'none') return;
  for (let i = 0; i < 22; i++) {
    const s = 10 + i * 53 % 17, speed = slow || 60 + i * 37 % 60, px = (i * 211 + Math.sin(t * .8 + i) * 40) % w, py = (i * 173 + t * speed) % (h + 80) - 40;
    x.globalAlpha = alpha * (night ? .35 + .45 * Math.abs(Math.sin(t + i)) : .55);
    at(x, px, py, night || what === 'snow' ? 0 : what === 'heart' ? Math.sin(t + i) * .5 : t * .6 + i, 1, () => night ? star(x, s, P.mono, 4, .22) : what === 'snow' ? dot(x, s * .45, '#FFFFFF')
      : what === 'heart' ? heart(x, s * .8, i % 2 ? mix(P.me, P.bg, .5) : mix(P.mono, P.bg, .6)) : what === 'party' ? star(x, s, [P.me, P.mono, '#F4C430'][i % 3]) : leaf(x, s * 2, s * .7, i % 2 ? mix(P.me, P.bg, .5) : mix(P.mono, P.bg, .45)));
  }
  x.globalAlpha = 1;
}

// ---------- words ----------
// family is the design's display or body type; long lines shrink to fit
export function words(x, text, { cx, y, size, family, weight = 500, colour, max, italic, alpha = 1, spacing = 0 }) {
  const font = s => `${italic ? 'italic ' : ''}${weight} ${s}px ${family}`;
  x.font = font(size); if ('letterSpacing' in x) x.letterSpacing = spacing * size + 'px';
  const wide = x.measureText(text).width;
  if (wide > max) { size *= max / wide; x.font = font(size); if ('letterSpacing' in x) x.letterSpacing = spacing * size + 'px'; }
  x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.globalAlpha = alpha; x.fillStyle = colour;
  x.fillText(text, cx, y); x.globalAlpha = 1; if ('letterSpacing' in x) x.letterSpacing = '0px';
  return size;
}
export function lines(x, text, size, family, max, weight = 500, italic) {
  x.font = `${italic ? 'italic ' : ''}${weight} ${size}px ${family}`;
  const out = []; let line = '';
  for (const w of String(text).split(/\s+/)) { const next = line ? line + ' ' + w : w; if (line && x.measureText(next).width > max) { out.push(line); line = w; } else line = next; }
  return line ? [...out, line] : out;
}
export async function fontsReady(P) {
  const text = 'ABCabc123&ñ₱';
  await Promise.all([[500, P.display], [500, P.body], [700, P.body]].map(([w, f]) => document.fonts.load(`${w} 40px ${f}`, text).catch(() => {})));
}
export { ease, clamp };
