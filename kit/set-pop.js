// The Pop the balloon collection. Pink or blue? A balloon that pops on the date, a card with the question on it, a scoreboard for the teams,
// a popped balloon with your table, photos pegged with nappy pins, baby bottles and clouds of coloured smoke.
import { mix, words, dot, ease, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, smooth, back } from './thanks.js';
import { code } from './print.js';
import { C, TAU, spot, put, slab, path, svg, round, story, tablecard, finder, tabbed, saving, invite, signed, begging, oneByOne, hung, found, box } from './set.js';

const ROSE = '#F48FB6', SKY = '#74B9EE', PALER = '#FBD3E2', PALEB = '#CFE7FB', INK = P.ink, WHITE = '#FFFFFF', BERRY = P.mono, NAVY = '#2A6FB0', sweet = { family: P.display, weight: 600 };

// ---------- drawings ----------
const half = (x, w, h) => { const g = x.createLinearGradient(0, 0, w, h * .25); g.addColorStop(0, '#FDE3EC'); g.addColorStop(.5, P.bg); g.addColorStop(1, '#DCEEFD'); x.fillStyle = g; x.fillRect(0, 0, w, h); };
function balloon(x, r, c, t = 0, string = 1) { if (string) { x.strokeStyle = mix(c, INK, .35); x.lineWidth = r * .025; x.beginPath(); x.moveTo(0, r * 1.2); x.bezierCurveTo(Math.sin(t * 1.6) * r * .3, r * 1.7, -Math.sin(t * 1.6) * r * .3, r * 2.1, 0, r * 2.6 * string); x.stroke(); } path(x, [[-r * .1, r * 1.24], [0, r * 1.08], [r * .1, r * 1.24]], mix(c, INK, .12)); x.fillStyle = c; x.beginPath(); x.moveTo(0, r * 1.14); x.bezierCurveTo(-r * .7, r * .8, -r, r * .3, -r, -r * .1); x.bezierCurveTo(-r, -r * .75, -r * .55, -r * 1.1, 0, -r * 1.1); x.bezierCurveTo(r * .55, -r * 1.1, r, -r * .75, r, -r * .1); x.bezierCurveTo(r, r * .3, r * .7, r * .8, 0, r * 1.14); x.fill(); at(x, -r * .48, -r * .55, .6, 1, () => { x.fillStyle = 'rgba(255,255,255,.55)'; x.beginPath(); x.ellipse(0, 0, r * .12, r * .26, 0, 0, TAU); x.fill(); }); }
const bits = (x, t, n, cy, power = 1) => { for (let i = 0; i < n; i++) { const a = spot(i, 3.3) * TAU, v = (300 + spot(i, 7.7) * 900) * power, s = Math.min(t, 9), k = 1 - Math.exp(-s * 2.4); at(x, C + Math.cos(a) * v * k, cy + Math.sin(a) * v * k + s * s * 60, a + t * 3 * (i % 2 ? 1 : -1), 1, () => { x.globalAlpha = 1 - clamp((t - 3) / 2.5); x.fillStyle = [ROSE, SKY, PALER, WHITE, SKY, ROSE][i % 6]; i % 3 ? x.fillRect(-13, -7, 26, 14) : dot(x, 11, x.fillStyle); }); } };
const puffs = (x, cx, cy, r, c, a = 1, n = 9, seed = 1) => { x.save(); x.globalAlpha *= a; for (let i = 0; i < n; i++) at(x, cx + (spot(i + seed, 3.1) - .5) * r * 1.7, cy + (spot(i + seed, 6.7) - .5) * r * 1.1, 0, 1, () => dot(x, r * (.36 + spot(i, 2.9) * .26), i % 3 ? c : mix(c, WHITE, .3))); x.restore(); };
const tag = (x, w, h) => { slab(x, -w / 2, -h / 2, w, h, 70, WHITE); x.save(); x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, 70); x.clip(); x.fillStyle = ROSE; x.fillRect(-w / 2, -h / 2, w / 2, 26); x.fillRect(-w / 2, h / 2 - 26, w / 2, 26); x.fillStyle = SKY; x.fillRect(0, -h / 2, w / 2, 26); x.fillRect(0, h / 2 - 26, w / 2, 26); x.restore(); };

// ---------- save the date: 3, 2, 1, pop ----------
export const save = saving({
  behind: half, hot: BERRY, ...sweet, weight: 700, name: 150, date: 104, top: 520, room: 900, from: 4.9, with: { top: 960, room: 740 },
  scene(x, t, photo, say) { const POP = 4.4, grow = .3 + ease(t / 3.8) * .7 + (t > 1 ? Math.max(0, Math.sin((t - 1) * Math.PI * 2 / 1.1)) * .05 : 0); [[130, 420, 90, ROSE], [950, 330, 100, SKY], [110, 1500, 80, SKY], [970, 1560, 90, ROSE]].forEach(([a, b, r, c], i) => at(x, a, b + Math.sin(t * 1.3 + i * 2) * 24, Math.sin(t + i) * .06, 1, () => balloon(x, r, c, t + i)));
    if (t < POP) { at(x, C, 840, Math.sin(t * 5) * .02, grow, () => { balloon(x, 400, mix(ROSE, SKY, .5 + Math.sin(t * 2.2) * .5), t); words(x, '?', { cx: 0, y: 130, size: 420, ...sweet, colour: WHITE, max: 500 }); }); const q = clamp(t / .5); put(x, t < 2.2 ? 'Pink?' : t < 3.5 ? 'Or blue?' : 'Ready…', 1740, 110, { ...sweet, weight: 700, colour: t < 2.2 ? BERRY : t < 3.5 ? NAVY : INK, alpha: q }); }
    else { const s = t - POP; if (s < .3) { x.fillStyle = `rgba(255,255,255,${1 - s / .3})`; x.fillRect(0, 0, W, H); } bits(x, s, 130, 840); if (photo) at(x, C, 560, 0, back((s - .2) / .7), () => { dot(x, 322, ROSE); x.beginPath(); x.arc(0, 0, 322, -Math.PI / 2, Math.PI / 2); x.fillStyle = SKY; x.fill(); dot(x, 302, WHITE); round(x, 286, photo); }); say(); } }
});

// ---------- ninong and ninang: a balloon with a note tied to it ----------
export const ask = begging({
  behind: half, panel(x, w, h, last) { for (const k of [-1, 1]) at(x, k * w * .26, -h / 2 - 260, k * .1, 1, () => balloon(x, 120, k < 0 ? ROSE : SKY, 0, .9)); tag(x, w, h); }, hot: BERRY, ...sweet, weight: 700, r: 40, pad: 30, size: 170,
  frame(x, w, h) { slab(x, -w / 2, -h / 2, w, h, 66, ROSE); x.save(); x.beginPath(); x.rect(0, -h / 2, w / 2, h); x.clip(); slab(x, -w / 2, -h / 2, w, h, 66, SKY); x.restore(); slab(x, -w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 54, WHITE); }, prop(x, t) { for (const k of [-1, 1]) at(x, k * 170, -60 + Math.sin(t * 1.6 + k) * 24, k * .1, 1, () => balloon(x, 190, k < 0 ? ROSE : SKY, t, .72)); }
});

// ---------- thank-you: pink and blue smoke ----------
export const thanks = story('smoke', 'Pink and blue smoke', 'Your photos come out of clouds of pink and blue smoke. Made for Pop the balloon.', {
  look: { weight: 700, w: 760, name: 112 }, words: { colour: BERRY, ...sweet, weight: 700, size: 112 }, last: { y: 960, hot: BERRY, soft: P.mute }, hello(x) { slab(x, 120, 660, 840, 440, 80, 'rgba(255,255,255,.93)'); }, close(x, s) { x.globalAlpha = clamp(s); slab(x, 90, 460, 900, 1000, 90, 'rgba(255,255,255,.93)'); },
  scene: oneByOne({ behind: half, r: 44, pad: 26, box: [780, 1040], shade: 0, come: .8, go: .6, frame: (x, w, h, i) => slab(x, 0, 0, w, h, 64, WHITE, i % 2 ? SKY : ROSE, 8), move: (p, q, i) => [0, 0, (i % 2 ? .02 : -.02), .82 + back(p) * .18 + q * .06, clamp(p * 2.2) * (1 - q)],
    around: { under(x, t) { for (const [k, c] of [[0, ROSE], [1, SKY]]) for (let i = 0; i < 3; i++) puffs(x, k ? W - 60 : 60, 300 + i * 620 + Math.sin(t * .7 + i + k) * 40, 260, c, .4, 7, i * 5 + k); }, over(x, t, T) { const i = Math.floor((t - T.start + .35) / T.each), s = t - T.start + .35 - i * T.each; if (i < 0 || i > (T.last - T.start) / T.each + .01 || s > 1.3) return; const c = i % 2 ? SKY : ROSE, a = Math.min(s / .3, 1) * (1 - smooth((s - .32) / .65)), k = 1 + s * .55; for (const [q, r] of [[-300, -330], [300, -300], [-20, 0], [-310, 330], [300, 350]]) puffs(x, C + q * k, 930 + r * k, 430 * k, c, a, 9, q + i); } } })
});

// ---------- the printed pieces ----------
const team = (x, cx, cy, r, c, label) => at(x, cx, cy, 0, 1, () => { balloon(x, r, c, 0, 0); words(x, label, { cx: 0, y: r * .12, size: r * .42, ...sweet, weight: 700, colour: WHITE, max: r * 1.6 }); });
export const print = {
  card(x, w, h, links) { const u = w / 1080; x.fillStyle = PALER; x.fillRect(0, 0, w / 2, h); x.fillStyle = PALEB; x.fillRect(w / 2, 0, w / 2, h); x.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 80; i++) at(x, (i % 8 + .5) * w / 8, (Math.floor(i / 8) + .5) * h / 10, 0, 1, () => dot(x, w * .012, 'rgba(255,255,255,.6)')); slab(x, w * .09, h * .07, w * .82, h * .87, 60 * u, WHITE); at(x, w / 2, h * .075, 0, u, () => { for (const [k, c] of [[-1, ROSE], [1, SKY]]) at(x, k * 82, 0, k * .22, 1, () => balloon(x, 78, c, 0, 0)); }); invite(x, w, h, links, { hot: BERRY, ...sweet, weight: 700, size: .125, top: .165, room: .47, max: .7, y: .67, q: .27 }); },
  sign(x, w, h, links) { const u = w / 1080; half(x, w, h); signed(x, w, h, links, { hot: BERRY, ...sweet, weight: 700, size: .135, top: .05, room: .27, max: .84, box: [.09, .735, .82], q: .24, paint: (l, t, a, b) => slab(x, l, t, a, b, 50 * u, WHITE) }); slab(x, w * .09, h * .345, w * .82, h * .35, 60 * u, WHITE); words(x, 'What’s your guess?', { cx: w / 2, y: h * .392, size: w * .06, ...sweet, weight: 700, colour: INK, max: w * .7 }); x.fillStyle = P.line; x.fillRect(w * .498, h * .41, w * .004, h * .26); team(x, w * .29, h * .475, w * .1, ROSE, 'Girl'); team(x, w * .71, h * .475, w * .1, SKY, 'Boy'); for (const k of [0, 1]) for (let i = 0; i < 6; i++) { x.strokeStyle = k ? SKY : ROSE; x.lineWidth = 5 * u; const a = w * (k ? .59 : .17) + (i % 3) * w * .085, b = h * (.562 + Math.floor(i / 3) * .048); x.strokeRect(a, b, w * .06, w * .06); } words(x, 'Sign a box for your team', { cx: w / 2, y: h * .68, size: w * .03, family: P.body, weight: 700, colour: P.mute, max: w * .6 }); },
  four(x, w, h, url, head, hint) { x.fillStyle = PALER; x.fillRect(0, 0, w / 2, h); x.fillStyle = PALEB; x.fillRect(w / 2, 0, w / 2, h); slab(x, w * .08, h * .06, w * .84, h * .88, w * .06, WHITE); at(x, w / 2, h * .125, 0, w / 1080, () => { for (const [k, c] of [[-1, ROSE], [1, SKY]]) at(x, k * 60, 0, k * .22, 1, () => balloon(x, 58, c, 0, 0)); }); tablecard(x, w, h, url, head, hint, { hot: BERRY, ...sweet, weight: 700, top: .245, code: .34, q: .45, foot: .8, max: .68 }); }
};

// ---------- seat finder: pop ----------
const pair = () => svg('pic pair', `<svg viewBox="0 0 340 220">${[[110, 'pk'], [230, 'bl']].map(([a, c], i) => `<g class="ball ${c}" style="--i:${i}"><path class="str" d="M${a} 158q-10 26 0 54"/><path d="M${a - 8} 160l8-12 8 12Z"/><path d="M${a} 152C${a - 44} 128 ${a - 58} 96 ${a - 58} 72C${a - 58} 34 ${a - 32} 12 ${a} 12S${a + 58} 34 ${a + 58} 72C${a + 58} 96 ${a + 44} 128 ${a} 152Z"/><text x="${a}" y="98">?</text></g>`).join('')}</svg>`);
export const seat = finder(pair, found('popped', n => `Pop! Hi, ${n}`, (table, rest, d, nth) => { const e = box('burst ' + (nth % 2 ? 'pk' : 'bl'), box('core', ...table)); for (let i = 0; i < 22; i++) { const c = document.createElement('i'); c.style.cssText = `--a:${i * 16.4}deg;--r:${120 + spot(i, 3.7) * 70}px;--c:${[ROSE, SKY, '#FFD98A'][i % 3]}`; e.append(c); } return [e, ...rest]; }, 'Guessing with'));

// ---------- photo wall: pinned to a cloth ----------
export const wall = hung('pinned', () => '<svg class="pin" viewBox="0 0 60 24" aria-hidden="true"><path d="M12 18H50a5 5 0 0 0 0-10H14"/><rect x="2" y="4" width="16" height="17" rx="7"/></svg>', .5);

// ---------- gift registry: baby bottles ----------
export const gifts = tabbed('bottles', () => '<path class="teat" d="M52 22c0-6 3-6 3-12a5 5 0 0 1 10 0c0 6 3 6 3 12Z"/><rect class="cap" x="38" y="21" width="44" height="13" rx="5"/><rect class="glass" x="34" y="36" width="52" height="68" rx="15"/><path class="milk" d="M37 58h46v31a12 12 0 0 1-12 12H49a12 12 0 0 1-12-12Z"/><path class="marks" d="M70 66h10M70 76h10M70 86h10"/>');
