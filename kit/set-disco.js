// The Neon 21 collection. A disco ball that comes down, a pass for the door, the dance floor, a tile that lights up with your table,
// photos on the light board, what you need for the night and a night on the floor.
import { K } from './lib.js';
import { mix, words, dot, ring, ease, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, smooth, back } from './thanks.js';
import { code } from './print.js';
import { C, TAU, spot, put, slab, path, svg, round, story, tablecard, finder, tabbed, saving, invite, signed, oneByOne, hung, found, box } from './set.js';

const NIGHT = P.bg, LIME = P.me, SKY = '#7FD9FF', PINK = '#FF5FA8', GOLD = '#FFD45C', VIOLET = '#8A6BFF', WHITE = '#EAF6FF', DECK = '#1B1E3A', club = { family: P.display, weight: 400 }, TINT = [LIME, PINK, SKY, GOLD, VIOLET], age = () => /\d+/.exec(K.words.video)?.[0] || '';

// ---------- drawings ----------
const dark = (x, w, h) => { const g = x.createRadialGradient(w / 2, h * .2, 0, w / 2, h * .2, h * .9); g.addColorStop(0, '#2A2C5E'); g.addColorStop(1, NIGHT); x.fillStyle = g; x.fillRect(0, 0, w, h); };
const beams = (x, cx, cy, r, t, a = .2) => { x.save(); x.globalCompositeOperation = 'lighter'; for (let i = 0; i < 7; i++) { const q = .35 + i * .4 + Math.sin(t * .9 + i * 2) * .16; x.globalAlpha = a; path(x, [[cx, cy], [cx + Math.cos(q - .06) * r, cy + Math.sin(q - .06) * r], [cx + Math.cos(q + .06) * r, cy + Math.sin(q + .06) * r]], TINT[i % 5]); } x.restore(); };
const specks = (x, w, h, t, n = 60, u = 1, a = .5) => { x.save(); for (let i = 0; i < n; i++) { x.globalAlpha = a * (.4 + .6 * Math.abs(Math.sin(t * 1.4 + i))); x.fillStyle = TINT[i % 5]; const p = ((spot(i, 3.1) + t * .03 * (1 + i % 3)) % 1) * w * 1.1 - w * .05, s = (10 + spot(i, 5) * 16) * u; at(x, p, spot(i, 7.7) * h, .3, 1, () => x.fillRect(-s / 2, -s * .35, s, s * .7)); } x.restore(); };
function ball(x, r, t) { x.fillStyle = '#A9B8D8'; dot(x, r, '#5C6A99'); x.save(); x.beginPath(); x.arc(0, 0, r, 0, TAU); x.clip(); const n = 12; for (let j = -n / 2; j < n / 2; j++) { const a = (j + .5) / n * Math.PI, y = Math.sin(a) * r, rr = Math.cos(a) * r, m = 20; for (let i = 0; i < m; i++) { const b = ((i + t * 2.2) % m) / m * Math.PI * 2; if (Math.cos(b) < 0) continue; const cx = Math.sin(b) * rr, ww = Math.cos(b) * rr * TAU / m * .86, hh = Math.cos(a) * r * Math.PI / n * .84, k = spot(i * 7 + j * 13 + Math.floor(t * 3), 3.3); x.fillStyle = k > .82 ? '#FFFFFF' : k > .7 ? TINT[(i + j + 60) % 5] : mix('#7C8BB8', '#DCE6FA', k); x.fillRect(cx - ww / 2, y - hh / 2, ww, hh); } } x.restore(); }
// the dance floor from y down, tiles lit by lit(i, j) with a colour or nothing
const floor = (x, w, h, y, lit, u = 1) => { const n = 7, q = (i, j) => { const d = (j / 7) ** 1.7, yy = y + (h - y) * d * 1.02, ww = w * (.62 + d * 1.15); return [w / 2 + (i / n - .5) * ww, yy]; }; for (let j = 0; j < 7; j++) for (let i = 0; i < n; i++) path(x, [q(i, j), q(i + 1, j), q(i + 1, j + 1), q(i, j + 1)], lit(i, j) || DECK, NIGHT, 5 * u); };
const tint = (i, j, t) => { const k = spot(i * 11 + j * 5 + Math.floor(t * 2.2) * 3, 2.9); return k > .5 ? mix(NIGHT, TINT[Math.floor(k * 50) % 5], .38 + (k - .5)) : null; };
const glow = (x, l, t, w, h, r, c, u = 1, fill = 'rgba(15,16,32,.86)') => { for (const [q, a] of [[26, .1], [16, .18], [9, .3]]) { x.save(); x.globalAlpha *= a; slab(x, l, t, w, h, r, null, c, q * u); x.restore(); } slab(x, l, t, w, h, r, fill, c, 5 * u); };

// ---------- save the date: the ball comes down ----------
export const save = saving({
  behind: dark, hot: LIME, ink: WHITE, first: PINK, ...club, plain: { family: P.body, weight: 700 }, name: 124, date: 88, top: 820, room: 720, max: 860, from: 3.6,
  scene(x, t, photo, say) { floor(x, W, H, 1560, (i, j) => t > 2.4 ? tint(i, j, t) : null); const y = -330 + back(clamp((t - .4) / 2)) * 730, on = clamp((t - 2.4) / .4); if (on) { x.save(); x.globalAlpha = on; beams(x, C, y, 1900, t, .17); specks(x, W, H, t, 70); x.restore(); } x.strokeStyle = '#C3CCE4'; x.lineWidth = 7; x.beginPath(); x.moveTo(C, 0); x.lineTo(C, y - 270); x.stroke(); at(x, C, y, 0, 1, () => { slab(x, -34, -306, 68, 48, 8, '#C3CCE4'); ball(x, 280, t); if (photo) { x.save(); x.globalAlpha = smooth((t - 3) / .8); round(x, 262, photo); ring(x, 268, '#DCE6FA', 14); x.restore(); } }); if (t < 3.2) put(x, 'Lights down…', 1100, 74, { family: P.body, weight: 700, colour: SKY, alpha: Math.min(ease((t - .4) / .5), 1 - clamp((t - 2.6) / .4)) }); say(); }
});

// ---------- thank-you: a night on the floor ----------
export const thanks = story('floor', 'On the dance floor', 'Your photos drop on the beat, over a floor that never stops changing colour. Made for Neon 21.', {
  look: { weight: 400, w: 760, name: 92, wide: 800 }, words: { colour: LIME, ...club, ink: WHITE, size: 88, y: 880 }, last: { y: 900, hot: LIME, ink: WHITE, soft: P.mute }, hello(x) { glow(x, 80, 640, 920, 460, 40, PINK); }, close(x, s) { x.globalAlpha = clamp(s); glow(x, 80, 400, 920, 1060, 40, PINK); },
  scene(photos, T) { const drop = oneByOne({ behind: dark, y: 860, box: [740, 940], pad: 16, r: 18, come: .45, go: .3, shade: 0, frame: (x, w, h, i) => slab(x, 0, 0, w, h, 30, TINT[i % 5]), move: (p, q, i, s) => [0, -(1 - smooth(p)) * 1500 + q * q * 1700, (i % 2 ? .03 : -.03) * Math.sin(s * 5.4), 1 + Math.abs(Math.sin(s * 5.4)) * .018], around: { under(x, t) { floor(x, W, H, 1430, (i, j) => tint(i, j, t)); at(x, C, 130, 0, 1, () => ball(x, 110, t)); beams(x, C, 130, 2100, t, .16); }, over(x, t) { specks(x, W, H, t, 40, 1, .45); } } })(photos, T); return drop; }
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) {   // a pass for the door
    const u = w / 1080; dark(x, w, h); x.fillStyle = PINK; path(x, [[w * .3, 0], [w * .4, 0], [w * .535, h * .07], [w * .465, h * .07]], PINK); path(x, [[w * .7, 0], [w * .6, 0], [w * .465, h * .07], [w * .535, h * .07]], mix(PINK, NIGHT, .3)); glow(x, w * .08, h * .07, w * .84, h * .89, 46 * u, LIME, u); slab(x, w * .42, h * .088, w * .16, h * .014, 14 * u, '#050610', '#C3CCE4', 4 * u); if (age()) words(x, age(), { cx: w / 2, y: h * .2, size: w * .15, ...club, colour: PINK, max: w * .5 }); invite(x, w, h, links, { hot: LIME, ink: WHITE, ...club, size: .083, top: .225, room: .445, max: .76, y: .71, q: .24 }); },
  sign(x, w, h, links) { const u = w / 1080; dark(x, w, h); beams(x, w / 2, h * .09, h, 1, .2); floor(x, w, h, h * .72, (i, j) => tint(i, j, 1), u); specks(x, w, h * .7, 2, 40, u); x.fillStyle = '#C3CCE4'; x.fillRect(w / 2 - 4 * u, 0, 8 * u, h * .05); at(x, w / 2, h * .115, 0, u, () => ball(x, 124, 1)); glow(x, w * .07, h * .215, w * .86, h * .4, 50 * u, PINK, u); signed(x, w, h, links, { hot: LIME, ink: WHITE, ...club, size: .092, top: .245, room: .34, max: .76, box: [.1, .665, .8], q: .25, head: .047, headed: { family: P.body, weight: 700 }, boxInk: WHITE, paint: (l, t, a, b) => glow(x, l, t, a, b, 40 * u, SKY, u) }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; dark(x, w, h); specks(x, w, h, 1, 26, u); glow(x, w * .08, h * .06, w * .84, h * .88, 60 * u, PINK, u); at(x, w / 2, h * .15, 0, u, () => ball(x, 74, 1)); tablecard(x, w, h, url, head, hint, { hot: LIME, ink: WHITE, family: P.body, weight: 700, top: .265, code: .345, q: .44, foot: .8, max: .7 }); }
};

// ---------- seat finder: your tile lights up ----------
const tiles = () => svg('pic tiles', `<svg viewBox="0 0 340 200">${Array.from({ length: 28 }, (_, i) => `<rect class="t${i * 7 % 5}" style="--i:${(i * 11) % 28}" x="${12 + (i % 7) * 46}" y="${10 + Math.floor(i / 7) * 46}" width="41" height="41" rx="6"/>`).join('')}</svg>`);
export const seat = finder(tiles, found('dance', n => `Your spot, ${n}`, (table, rest) => { const g = box('grid', ...Array.from({ length: 16 }, (_, i) => { const e = document.createElement('i'); e.className = 't' + i * 7 % 5; e.style.setProperty('--i', (i * 11) % 28); return e; })); g.append(box('lit', ...table)); return [g, ...rest]; }, 'Dancing with'));

// ---------- photo wall: on the light board ----------
export const wall = hung('leds', i => `<span class="eq c${i % 5}">${Array.from({ length: 9 }, (_, k) => `<i style="--k:${(k * 5 + i * 3) % 9}"></i>`).join('')}</span>`, .75);

// ---------- gift registry: what you need for the night ----------
export const gifts = tabbed('nightout', i => ['<path class="o1" d="M22 70V58a38 38 0 0 1 76 0v12"/><rect class="f1" x="12" y="62" width="22" height="36" rx="10"/><rect class="f1" x="86" y="62" width="22" height="36" rx="10"/>', '<rect class="f2" x="28" y="8" width="64" height="94" rx="9"/><circle class="k" cx="60" cy="34" r="13"/><circle class="k" cx="60" cy="72" r="22"/><circle class="f2" cx="60" cy="72" r="9"/><circle class="f2" cx="60" cy="34" r="5"/>', '<g transform="rotate(24 60 56)"><rect class="f3" x="34" y="10" width="13" height="92" rx="6.500"/><rect class="f1" x="54" y="10" width="13" height="92" rx="6.500"/><rect class="f2" x="74" y="10" width="13" height="92" rx="6.500"/></g>'][i % 3]);
