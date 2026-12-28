// The Ring box collection. A box that opens with a flash of light, a card with cut corners like a gem, a stone at the door, a ring with your table
// inside, photos with cut corners, a diamond, an emerald and a pearl, and photos that turn in the light of a jeweller's window.
import { words, star, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, sheet, middle, shape, smooth } from './thanks.js';
import { code } from './print.js';
import { C, TAU, spot, slab, path, turn, svg, pane, story, tablecard, finder, tabbed, saving, invite, signed, hung, found, box } from './set.js';

const GOLD = P.me, CREAM = P.ink, NIGHT = P.bg, GREEN = '#24463A', VELVET = '#1F5A48', ICE = '#DDF1EC', PALE = '#F6E7BD', fine = { family: P.display, weight: 600 };

// ---------- drawings ----------
const velvet = (x, w, h) => { const g = x.createRadialGradient(w / 2, h * .42, 0, w / 2, h * .42, h * .7); g.addColorStop(0, '#24503F'); g.addColorStop(1, '#0C1612'); x.fillStyle = g; x.fillRect(0, 0, w, h); };
// corners cut off, like an emerald: c is how much
const cut = (w, h, c) => [[-w / 2 + c, -h / 2], [w / 2 - c, -h / 2], [w / 2, -h / 2 + c], [w / 2, h / 2 - c], [w / 2 - c, h / 2], [-w / 2 + c, h / 2], [-w / 2, h / 2 - c], [-w / 2, -h / 2 + c]];
const plate = (x, w, h, c, fill, edge = GOLD, u = 1) => { path(x, cut(w, h, c), fill, edge, 7 * u); path(x, cut(w - 36 * u, h - 36 * u, c - 10 * u), null, edge, 2 * u); };
function diamond(x, s, t = 0) { const top = -s * .42, y = -s * .12; path(x, [[-s * .55, top], [s * .55, top], [s, y], [0, s * .95], [-s, y]], ICE); const f = (p, c) => path(x, p, c); f([[-s * .55, top], [-s * .32, y], [-s, y]], '#B7DCD3'); f([[-s * .55, top], [0, top], [-s * .32, y]], '#F2FBF8'); f([[0, top], [s * .32, y], [-s * .32, y]], '#C9E8E1'); f([[0, top], [s * .55, top], [s * .32, y]], '#FFFFFF'); f([[s * .55, top], [s, y], [s * .32, y]], '#A5D0C6'); f([[-s, y], [-s * .32, y], [0, s * .95]], '#DDF1EC'); f([[-s * .32, y], [s * .32, y], [0, s * .95]], '#F6FFFC'); f([[s * .32, y], [s, y], [0, s * .95]], '#B4DAD0'); if (t) { x.save(); x.globalAlpha *= Math.max(0, Math.sin(t * 2.2)); at(x, -s * .42, -s * .3, t * .4, 1, () => star(x, s * .34, '#FFFFFF', 4, .12)); x.restore(); } }
const band = (x, r, s, t) => { x.strokeStyle = '#A8843A'; x.lineWidth = r * .2; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.stroke(); x.strokeStyle = GOLD; x.lineWidth = r * .15; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.stroke(); x.strokeStyle = PALE; x.lineWidth = r * .035; x.beginPath(); x.arc(0, 0, r * 1.01, 2.4, 4); x.stroke(); path(x, [[-s * .45, -r - s * .3], [s * .45, -r - s * .3], [r * .13, -r + r * .02], [-r * .13, -r + r * .02]], GOLD); at(x, 0, -r - s * .72, 0, 1, () => diamond(x, s, t)); };
const rays = (x, r, a, t) => { x.save(); x.globalAlpha *= a; for (let i = 0; i < 20; i++) at(x, 0, 0, i * TAU / 20 + t * .06, 1, () => path(x, [[0, 0], [-r * .05, -r], [r * .05, -r]], i % 2 ? 'rgba(246,231,189,.16)' : 'rgba(246,231,189,.07)')); x.restore(); };

// ---------- save the date: the box opens ----------
export const save = saving({
  behind: velvet, hot: GOLD, ink: CREAM, soft: P.mute, ...fine, name: 158, date: 110, top: 170, room: 720, max: 900, from: 3.2, with: { top: 590, room: 420, look: { name: 112, date: 82 } },
  scene(x, t, photo, say) { const o = smooth((t - 1) / 1.1), bigger = photo ? .82 : 1; at(x, C, 1190, 0, 1, () => rays(x, 1500, o, t)); if (photo) { x.save(); x.globalAlpha = smooth((t - 2.8) / .8); at(x, C, 340, 0, 1, () => { const [a, b] = shape(photo, 560, 430); path(x, cut(a + 26, b + 26, 50), GOLD); x.save(); x.beginPath(); cut(a, b, 42).forEach(p => x.lineTo(...p)); x.closePath(); x.clip(); pane(x, a, b, 0, photo); x.restore(); }); x.restore(); } say(); at(x, C, 1440, 0, bigger, () => { const lid = 1 - 2 * o; if (o > .5) { const k = -lid; path(x, [[-330, -40], [330, -40], [300, -40 - 330 * k], [-300, -40 - 330 * k]], '#163A2E', GOLD, 5); path(x, [[-290, -56], [290, -56], [264, -40 - 300 * k], [-264, -40 - 300 * k]], '#F3EADB'); } if (o > .3) { x.save(); x.beginPath(); x.rect(-400, -900, 800, 886); x.clip(); at(x, 0, 20 - o * 130, 0, 1, () => band(x, 130, 88, t)); x.restore(); } slab(x, -330, -40, 660, 330, 26, VELVET, GOLD, 5); slab(x, -330, -40, 660, 70, 20, '#2F7A62'); if (o < .5) { path(x, [[-330, -40], [330, -40], [330, -40 - 210 * lid], [-330, -40 - 210 * lid]], '#246350', GOLD, 5); } slab(x, -46, -10, 92, 56, 14, GOLD); }); if (t > 2.1 && t < 3.6) { x.save(); x.globalAlpha = Math.sin(clamp((t - 2.1) / 1.4) * Math.PI); at(x, C, 1440 - 310 * bigger, t, 1, () => star(x, 420, '#FFFFFF', 4, .06)); x.restore(); } }
});

// ---------- thank-you: turning in the light ----------
export const thanks = story('window', 'In the jeweler’s window', 'Your photos turn slowly in the light, like stones in a jeweler’s window. Made for Ring box.', {
  look: { weight: 600, w: 740, name: 132, wide: 770 }, words: { colour: GOLD, ...fine, ink: CREAM, size: 150, y: 860 }, last: { y: 940, hot: GOLD, ink: CREAM, soft: P.mute }, hello(x) { at(x, C, 850, 0, 1, () => plate(x, 920, 480, 80, 'rgba(18,32,26,.94)')); }, close(x, s, t) { x.globalAlpha = clamp(s); at(x, C, 950, 0, 1, () => plate(x, 940, 1080, 110, 'rgba(18,32,26,.96)')); at(x, C, 370, 0, 1, () => diamond(x, 90, t)); },
  scene(photos, T) { const cards = photos.map(p => { const [a, b] = shape(p, 760, 1040), c = 86; return sheet(a + 44, b + 44, (x, w, h) => at(x, w / 2, h / 2, 0, 1, () => { path(x, cut(w, h, c + 16), GOLD); path(x, cut(w - 14, h - 14, c + 10), NIGHT); x.beginPath(); cut(a, b, c).forEach(q => x.lineTo(...q)); x.closePath(); x.clip(); pane(x, a, b, 0, p); })); }), still = sheet(W, H, x => velvet(x, W, H)), n = photos.length;
    return (x, t) => { x.drawImage(still, 0, 0); at(x, C, 860, 0, 1, () => rays(x, 1500, 1, t)); x.fillStyle = 'rgba(0,0,0,.35)'; x.beginPath(); x.ellipse(C, 1660, 470, 74, 0, 0, TAU); x.fill(); x.fillStyle = GOLD; x.beginPath(); x.ellipse(C, 1640, 430, 60, 0, 0, TAU); x.fill(); x.fillStyle = VELVET; x.beginPath(); x.ellipse(C, 1632, 408, 50, 0, 0, TAU); x.fill(); let v = -1; for (let i = 0; i <= n; i++) v += smooth((t - T.start - i * T.each + .45) / .9); const k = Math.round(v), a = (v - k) * Math.PI, c = cards[k], s = Math.max(.02, Math.cos(a)); if (c) at(x, C, 900, 0, 1, () => { x.scale(s, 1); middle(x, c); x.fillStyle = `rgba(255,255,255,${(1 - s) * .35})`; path(x, cut(c.width, c.height, 90), x.fillStyle); }); for (let i = 0; i < 14; i++) { x.save(); x.globalAlpha = Math.max(0, Math.sin(t * 1.7 + i * 2.1)) * .8; at(x, spot(i, 3) * W, spot(i, 7) * H, t * .3, 1, () => star(x, 26 + spot(i, 5) * 40, PALE, 4, .12)); x.restore(); } }; }
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { const u = w / 1080; velvet(x, w, h); at(x, w / 2, h / 2, 0, 1, () => plate(x, w * .92, h * .945, 150 * u, '#12201A', GOLD, u)); at(x, w / 2, h * .125, 0, u, () => diamond(x, 82)); invite(x, w, h, links, { hot: GOLD, ink: CREAM, soft: P.mute, ...fine, size: .135, top: .185, room: .48, max: .74, y: .685, q: .235 }); },
  sign(x, w, h, links) {   // one very large stone
    const u = w / 1080; velvet(x, w, h); at(x, w / 2, h * .36, 0, u, () => rays(x, 1100, 1, 0)); const a = w * .47, t = h * .04, y = h * .185, b = h * .66; const f = (p, c) => path(x, p.map(([m, n]) => [w / 2 + m, n]), c, GOLD, 4 * u); f([[-a * .62, t], [a * .62, t], [a, y], [a * .74, b], [-a * .74, b], [-a, y]], '#1B4437'); f([[-a * .62, t], [-a * .4, y], [-a, y]], '#235646'); f([[-a * .62, t], [0, t], [-a * .4, y]], '#2F7460'); f([[0, t], [a * .4, y], [-a * .4, y]], '#27604F'); f([[0, t], [a * .62, t], [a * .4, y]], '#37836C'); f([[a * .62, t], [a, y], [a * .4, y]], '#205041'); f([[-a, y], [-a * .4, y], [-a * .5, b], [-a * .74, b]], '#1F4E3F'); f([[a, y], [a * .4, y], [a * .5, b], [a * .74, b]], '#1D493B'); signed(x, w, h, links, { hot: GOLD, ink: CREAM, soft: P.mute, ...fine, size: .145, top: .21, room: .4, max: .7, box: [.09, .715, .82], q: .24, boxInk: CREAM, head: .064, paint: (l, tt, aa, bb) => at(x, l + aa / 2, tt + bb / 2, 0, 1, () => plate(x, aa, bb, 60 * u, '#12201A', GOLD, u)) }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; velvet(x, w, h); at(x, w / 2, h / 2, 0, 1, () => plate(x, w * .88, h * .91, 120 * u, '#12201A', GOLD, u)); at(x, w / 2, h * .15, 0, u, () => diamond(x, 72)); tablecard(x, w, h, url, head, hint, { hot: GOLD, ink: CREAM, ...fine, top: .27, code: .335, q: .45, foot: .775, max: .68 }); }
};

// ---------- seat finder: the ring ----------
const STONE = '<path class="i51" d="M-24-18H24L44-5L0 42L-44-5Z"/><path class="i52" d="M-24-18H0L-14-5ZM14-5H-14L0 42Z"/><path class="i53" d="M24-18L44-5H14ZM-24-18L-44-5H-14Z"/>';
const ringy = () => svg('pic ringy', `<svg viewBox="0 0 220 230"><g class="spin7"><circle class="bn1" cx="110" cy="148" r="66"/><path class="bn2" d="M88 88L98 64H122L132 88Z"/><g transform="translate(110 42)">${STONE}</g></g><path class="tw7a" d="M150 6L155 24L173 29L155 34L150 52L145 34L127 29L145 24Z"/></svg>`);
export const seat = finder(ringy, found('jewel', n => `A perfect fit, ${n}`, (table, rest) => [svg('stone7', `<svg viewBox="-50 -24 100 70">${STONE}</svg>`), box('band7', ...table, ...rest)], 'Shining beside'));

// ---------- photo wall: cut corners ----------
export const wall = hung('facet', () => '', .5);

// ---------- gift registry: diamond, emerald, pearl ----------
export const gifts = tabbed('jewels', i => [`<g transform="translate(60 44) scale(1.250)">${STONE}</g>`, '<path class="e71" d="M36 12H84L104 32V80L84 100H36L16 80V32Z"/><path class="e72" d="M42 26H78L90 38V74L78 86H42L30 74V38Z"/><path class="e73" d="M42 26H78L90 38H30ZM36 12L42 26L30 38L16 32Z"/>', '<path class="s71" d="M14 62Q10 98 60 104T106 62Q60 46 14 62Z"/><path class="s72" d="M14 62Q6 14 60 10T106 62Q60 78 14 62Z"/><path class="s73" d="M60 12V68M38 16L34 66M82 16L86 66M22 32L20 62M98 32L100 62"/><circle class="s74" cx="60" cy="72" r="17"/><circle class="s75" cx="54" cy="66" r="5"/>'][i % 3]);
