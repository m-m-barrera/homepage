// The Unicorn cake collection. A cake that builds itself, a slice of it, a rainbow, cupcakes with your table on top,
// photos iced like biscuits, doughnuts and a ride over the rainbow.
import { K, make } from './lib.js';
import { mix, words, dot, star, ease, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, sheet, middle, shape, smooth, back } from './thanks.js';
import { code } from './print.js';
import { wrap } from './ninong.js';
import { C, TAU, whom, spot, put, wash, slab, path, stack, inviting, welcoming, reply, scan, POINT, line, seated, lines3, beside, columns, svg, round, pane, story, tablecard, finder, place, tabbed } from './set.js';

const PURPLE = P.me, PINK = '#F7A8D0', BUTTER = '#FFE08A', BLUE = '#8FA8F5', MINT = '#9FE0C8', WHITE = '#FFFFFF', INK = P.ink, SKY = '#FFF0F8', BOW = [PINK, '#FFC49A', BUTTER, MINT, BLUE, '#C3A2EE'], sweet = { family: P.display, weight: 700 };

// ---------- drawings ----------
const puff = (x, s, c = WHITE) => { x.fillStyle = c; x.beginPath(); for (const [a, b, r] of [[-.7, .1, .36], [-.25, -.2, .5], [.35, -.12, .44], [.8, .14, .32]]) { x.moveTo((a + r) * s, b * s); x.arc(a * s, b * s, r * s, 0, TAU); } x.fill(); x.beginPath(); x.roundRect(-s, .05 * s, 2.06 * s, .42 * s, .2 * s); x.fill(); };
const sprinkle = (x, w, h, n, u, seed = 1, alpha = 1) => { for (let i = 0; i < n; i++) at(x, spot(i + 1, 3.7 * seed) * w, spot(i + 1, 7.3 * seed) * h, spot(i + 1, 5.1) * 6, u, () => { x.globalAlpha *= alpha; slab(x, -15, -5, 30, 10, 5, BOW[i % 6]); }); };
function drip(x, w, tall, c, n = 7) { x.fillStyle = c; x.beginPath(); x.moveTo(-w / 2, 0); x.lineTo(w / 2, 0); const k = w / n; for (let i = n - 1; i >= 0; i--) { const a = -w / 2 + i * k, d = tall * (.45 + .55 * spot(i + n, 4.3)); x.lineTo(a + k, d); x.arc(a + k / 2, d, k / 2, 0, Math.PI); } x.closePath(); x.fill(); }
function tier(x, w, h, body, ice, u) { slab(x, -w / 2, -h, w, h, [34 * u, 34 * u, 14 * u, 14 * u], body); x.save(); x.beginPath(); x.roundRect(-w / 2, -h, w, h, [34 * u, 34 * u, 14 * u, 14 * u]); x.clip(); at(x, 0, -h, 0, 1, () => drip(x, w, Math.min(h * .42, 170 * u), ice)); x.restore(); for (let a = -w / 2 + 24 * u; a < w / 2; a += 48 * u) at(x, a, -4 * u, 0, 1, () => dot(x, 25 * u, ice)); }
function candle(x, h, c, lit, t = 0) { slab(x, -13, -h, 26, h, 10, WHITE); for (let k = 0; k < 5; k++) path(x, [[-13, -h + 20 + k * h / 5], [13, -h + 4 + k * h / 5], [13, -h + 22 + k * h / 5], [-13, -h + 38 + k * h / 5]], c); if (lit > 0) at(x, 0, -h - 26, Math.sin(t * 9) * .1, lit, () => { const g = x.createRadialGradient(0, 0, 4, 0, 0, 84); g.addColorStop(0, 'rgba(255,205,90,.6)'); g.addColorStop(1, 'rgba(255,205,90,0)'); x.fillStyle = g; x.fillRect(-84, -84, 168, 168); x.fillStyle = '#FFB531'; x.beginPath(); x.moveTo(0, -36); x.quadraticCurveTo(24, 4, 0, 22); x.quadraticCurveTo(-24, 4, 0, -36); x.fill(); }); }
function horn(x, s) { path(x, [[-24 * s, 0], [0, -190 * s], [24 * s, 0]], '#F6C95B'); x.strokeStyle = '#DDA22E'; x.lineWidth = 6 * s; for (const k of [.2, .45, .7]) { x.beginPath(); x.moveTo(-24 * s * (1 - k), -190 * s * k); x.lineTo(24 * s * (1 - k - .1), -190 * s * (k + .1)); x.stroke(); } for (const k of [-1, 1]) at(x, k * 62 * s, 0, k * .35, s, () => { path(x, [[-24, 6], [0, -84], [24, 6]], WHITE); path(x, [[-12, 2], [0, -56], [12, 2]], PINK); }); }
function arcs(x, r, wide, from = Math.PI, to = TAU) { BOW.forEach((c, i) => { x.beginPath(); x.arc(0, 0, r - i * wide, from, to); x.strokeStyle = c; x.lineWidth = wide + 1; x.stroke(); }); }
const party = (x, t, y) => { for (let i = 0; i < 90; i++) { const s = t - spot(i, 2.9) * .5; if (s < 0) continue; const a = -Math.PI / 2 + (spot(i, 6.1) - .5) * 2.4, v = 800 + spot(i, 9.7) * 900, k = 1 - Math.exp(-s * 1.5); at(x, C + Math.cos(a) * v * k * .8, y + Math.sin(a) * v * k + s * s * 170, s * 3 + i, 1, () => slab(x, -17, -6, 34, 12, 6, BOW[i % 6])); } };
const heaven = (x, w, h) => { wash(x, w, h, mix(SKY, BLUE, .22), SKY, '#FFF8E8'); };

// ---------- save the date: make a wish ----------
export function save(photo) {
  const sky = sheet(W, H, x => { heaven(x, W, H); sprinkle(x, W, H, 60, 1, 1, .5); }), T = [[820, 250, '#FFF7FB', PINK], [620, 230, '#FFFDF2', BUTTER], [430, 210, '#F4F6FF', BLUE]], years = Math.min(7, +(/\d+/.exec(K.words.video) || [3])[0] || 3);
  return {
    seconds: 15, music: 15, poster: 11, still: 11, draw(x, t) {
      const blow = 4.4, down = smooth((t - 4.9) / .9), a = d => ease((t - d) / .7), base = 1500 + down * 250, k = 1 - down * .22; x.drawImage(sky, 0, 0);
      at(x, C, base, 0, k, () => { x.fillStyle = 'rgba(138,77,184,.13)'; x.beginPath(); x.ellipse(0, 24, 520, 50, 0, 0, TAU); x.fill(); slab(x, -500, -4, 1000, 36, 18, WHITE, PINK, 4); let y = 0; T.forEach(([w, h, b, c], i) => { const s = (t - .3 - i * .6) / .6; if (s > 0) { const l = Math.min(1, s), sq = s < 1.6 ? Math.sin(clamp((s - .85) / .7) * Math.PI) * .06 : 0; at(x, 0, y - (1 - l * l) * 900, 0, 1 + sq, () => { tier(x, w, h, b, c, 1); at(x, -w / 2 + 40, -h * .42, 0, 1, () => sprinkle(x, w - 80, h * .3, 12, .9, i + 2)); }, 1 - sq); } y -= h; });
        const s = ease((t - 2.2) / .6); if (s > 0) for (let i = 0; i < years; i++) at(x, (i - (years - 1) / 2) * Math.min(90, 330 / years), y - (1 - s) * 300 + 6, 0, s, () => candle(x, 120, BOW[(i * 2) % 6], t > 2.9 + i * .12 && t < blow ? 1 : 0, t + i)); });
      if (t < 4.9) put(x, t < blow ? 'Make a wish!' : 'Hooray!', 380, 120, { ...sweet, colour: PURPLE, alpha: Math.min(a(2.4), 1 - clamp((t - 4.6) / .3)) }); if (t > blow) party(x, t - blow, 760);
      if (down > 0) { let top = 200; if (photo) { at(x, C, 400, 0, back((t - 5) / .7), () => { for (let i = 0; i < 16; i++) at(x, Math.cos(i * TAU / 16) * 212, Math.sin(i * TAU / 16) * 212, 0, 1, () => dot(x, 48, PINK)); dot(x, 222, WHITE); round(x, 204, photo); }); top = 670; }
        stack(x, [!photo && { text: 'Save the date', size: 66, colour: PURPLE, ...sweet }, { text: whom(), name: 1, size: photo ? 130 : 170, colour: INK, ...sweet, lead: 1.05 }, { text: K.words.video, size: 66, colour: PURPLE, ...sweet, weight: 600, gap: .7 }, { text: K.dateLong, size: photo ? 90 : 104, colour: INK, ...sweet }, { text: K.day, size: 50 }, { text: K.place || 'Venue to follow', size: 54, weight: 700, wrap: 1 }], { top, room: 1030 - top, max: 900, centre: 1, alpha: i => a(5.3 + i * .35) }); put(x, 'Formal invitation to follow', 1850, 42, { colour: P.mute, alpha: a(7.6) }); }
    }
  };
}

// ---------- thank-you: over the rainbow ----------
export const thanks = story('rainbow', 'Over the rainbow', 'Your photos ride over a rainbow on their own clouds. Made for Unicorn cake.', {
  look: { weight: 700, w: 780, h: 450, name: 112 }, words: { colour: PURPLE, ...sweet, size: 104, y: 1000 }, last: { y: 1130, ink: INK, hot: PURPLE, soft: P.mute },
  hello(x) { at(x, C, 1000, 0, 1, () => { puff(x, 460); }); at(x, C, 760, 0, 1, () => horn(x, 1.1)); }, close(x, s) { x.globalAlpha = clamp(s); slab(x, 80, 740, 920, 830, 90, 'rgba(255,255,255,.93)'); at(x, C, 740, 0, clamp(s), () => horn(x, 1.1)); },
  scene(photos, T) {
    const sky = sheet(W, H, x => { wash(x, W, H, mix(SKY, BLUE, .5), mix(SKY, PINK, .25), '#FFF8E8'); }), bow = sheet(2600, 1300, x => at(x, 1300, 1290, 0, 1, () => arcs(x, 1230, 56))), cards = photos.map((p, i) => { const [a, b] = shape(p, 720, 900); return sheet(a + 260, b + 260, (x, w, h) => at(x, w / 2, h / 2 - 20, 0, 1, () => { slab(x, -a / 2 - 26, -b / 2 - 26, a + 52, b + 52, 76, WHITE); pane(x, a, b, 54, p); at(x, -a / 2 + 90, b / 2 + 34, 0, 1, () => puff(x, 150)); at(x, a / 2 - 120, b / 2 + 40, 0, 1, () => puff(x, 190)); at(x, 0, b / 2 + 62, 0, 1, () => puff(x, 130)); at(x, a / 2 - 20, -b / 2 + 6, .3, 1, () => star(x, 58, BOW[i % 6], 5, .5)); })); });
    return (x, t) => {
      let v = -1; for (let i = 0; i <= photos.length; i++) v += smooth((t - T.start - i * T.each + .55) / 1.1); x.drawImage(sky, 0, 0); const off = ((v * 520) % 2600 + 2600) % 2600; for (const k of [-1, 0, 1]) x.drawImage(bow, k * 2600 - off - 200, 760);
      for (let i = 0; i < 7; i++) at(x, ((i * 330 - v * 260 - t * 14) % 2100 + 2100) % 2100 - 400, 160 + spot(i, 4.1) * 620, 0, 1, () => puff(x, 90 + i % 3 * 40, 'rgba(255,255,255,.75)'));
      photos.forEach((_, i) => { const d = i - v; if (Math.abs(d) > 1.3) return; at(x, C + d * 1080, 960 + d * d * 360 + Math.sin(t * 1.8 + i) * 14, d * .22, 1, () => middle(x, cards[i])); }); for (let i = 0; i < 6; i++) at(x, ((i * 420 - v * 900) % 2520 + 2520) % 2520 - 500, 1800 + i % 2 * 50, 0, 1, () => puff(x, 300, 'rgba(255,255,255,.95)'));
    };
  }
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) {   // the cake
    const u = w / 1080, c = w / 2, q = w * .24; heaven(x, w, h); sprinkle(x, w, h, 46, u, 1, .55); at(x, c, h * .975, 0, 1, () => { slab(x, -w * .47, -4 * u, w * .94, 26 * u, 13 * u, WHITE, PINK, 4 * u); tier(x, w * .88, h * .27, '#FFF7FB', PINK, u); at(x, 0, -h * .27, 0, 1, () => tier(x, w * .74, h * .56, '#FFFEF9', BUTTER, u)); }); at(x, c, h * .147, 0, u * .72, () => horn(x, .92));
    stack(x, inviting(w, { hot: PURPLE, ...sweet, size: .108 }), { cx: c, top: h * .325, room: h * .355, max: w * .64, centre: 1 }); slab(x, w * .15, h * .79, w * .7, q * .96, 26 * u, 'rgba(255,255,255,.94)'); beside(x, { url: links.rsvp, head: 'Come and have a slice!', hint: reply(), l: w * .16, t: h * .79, w: w * .68, q: q * .96, size: w * .046, hot: PURPLE, hintSize: w * .032, family: P.display });
  },
  sign(x, w, h, links) {   // under the rainbow
    const u = w / 1080, c = w / 2, { url, says } = scan(links); heaven(x, w, h); at(x, c, h * .42, 0, 1, () => arcs(x, w * .455, w * .03)); for (const k of [-1, 1]) { x.save(); BOW.forEach((b, i) => { x.fillStyle = b; x.fillRect(c + k * (w * .455 - i * w * .03) - w * .0155, h * .419, w * .031, h * .5); }); x.restore(); } x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); x.moveTo(c - w * .285, h * .74); x.lineTo(c - w * .285, h * .42); x.arc(c, h * .42, w * .285, Math.PI, 0); x.lineTo(c + w * .285, h * .74); x.fill(); at(x, c, h * .3, 0, u, () => horn(x, .8));
    stack(x, welcoming(w, { hot: PURPLE, ...sweet, size: .108 }), { cx: c, top: h * .315, room: h * .32, max: w * .52, centre: 1 }); for (const [a, b, s] of [[.12, .68, .14], [.88, .69, .15], [.3, .7, .11], [.7, .7, .11], [.06, .95, .16], [.95, .96, .16], [.5, .97, .2]]) at(x, w * a, h * b, 0, 1, () => puff(x, w * s)); const q = w * .24; slab(x, w * .12, h * .72, w * .76, q + w * .07, 40 * u, WHITE, PINK, 7 * u); beside(x, { url, head: says, hint: POINT, l: w * .16, t: h * .72 + w * .035, w: w * .685, q, size: w * .052, hot: PURPLE, family: P.display });
  },
  four(x, w, h, url, head, hint) { const u = w / 1080; heaven(x, w, h); at(x, w / 2, 0, 0, 1, () => drip(x, w * 1.02, h * .12, PINK, 9)); sprinkle(x, w, h * .06, 22, u, 2); tablecard(x, w, h, url, head, hint, { hot: PURPLE, top: .235, code: .335, weight: 700 }); }
};

// ---------- seat finder: a cupcake with your name on it ----------
const CUP = (i, extra = '') => `<path class="ice" d="M20 74Q4 60 22 50Q16 30 40 32Q50 8 66 30Q92 24 88 50Q106 58 92 74Z"/><path class="wrap" d="M20 74H92L82 116H30Z"/><path class="pleat" d="M36 76l4 38M50 76l2 38M64 76l-2 38M78 76l-5 38"/><path class="dots" d="M34 58h8M58 46h8M74 60h8M48 66h7M44 40h6"/>${extra}`;
const cups = () => svg('pic cups', `<svg viewBox="0 0 340 130">${[0, 1, 2].map(i => `<g transform="translate(${i * 113} 4)"><g class="cup c${i}" style="--i:${i}">${CUP(i, '<path class="stick" d="M56 24V4"/><path class="flame" d="M56-10q7 10 0 14q-7-4 0-14Z"/>')}</g></g>`).join('')}</svg>`);
export const seat = finder(cups, d => { const { nth, group } = seated(d, 'Sharing cake with'); return make('div', { className: 'answer treat' }, line(`This one’s yours, ${d.name}!`, 'hail'), make('div', { className: 'flag' }, ...place(d)), svg('big c' + nth % 3, `<svg viewBox="0 0 112 120">${CUP(0)}</svg>`), make('div', { className: 'plate' }, ...lines3(d, group))); });

// ---------- photo wall: iced biscuits ----------
export const wall = (photos, card) => columns(photos, card, (m, i, p, f) => f.classList.add('biscuit'), .5);

// ---------- gift registry: pick a doughnut ----------
export const gifts = tabbed('donuts', i => `<g class="nut"><circle class="dough" cx="60" cy="54" r="46"/><path class="ice" d="M60 12c26-2 44 18 41 42 3 12-8 14-10 24-10 4-12 16-26 14-12 6-20-6-32-6-4-12-16-14-14-28C14 36 32 12 60 12Z"/><circle class="gap" cx="60" cy="54" r="15"/><path class="dots" d="M36 34l7 5M60 24l8-2M84 40l-3 8M88 64l-7 3M66 82l-8 1M38 74l5-6M30 54l8 1M48 30l3 6M74 32l5 5"/></g>`);
