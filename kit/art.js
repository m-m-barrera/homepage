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

// small things that drift down through the videos: petals, or stars for the night designs
export function drift(x, kind, P, w, h, t, alpha = 1) {
  const night = kind === 'celestial', party = kind === 'jeepney';
  for (let i = 0; i < 22; i++) {
    const s = 10 + i * 53 % 17, speed = night ? 8 : 60 + i * 37 % 60, px = (i * 211 + Math.sin(t * .8 + i) * 40) % w, py = (i * 173 + t * speed) % (h + 80) - 40;
    x.globalAlpha = alpha * (night ? .35 + .45 * Math.abs(Math.sin(t + i)) : .55);
    at(x, px, py, night ? 0 : t * .6 + i, 1, () => night ? star(x, s, P.mono, 4, .22) : party ? star(x, s, [P.me, P.mono, '#F4C430'][i % 3]) : leaf(x, s * 2, s * .7, i % 2 ? mix(P.me, P.bg, .5) : mix(P.mono, P.bg, .45)));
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
