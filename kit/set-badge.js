// The Summit badge collection. An access card that opens the doors, a stage with a big screen, a lift that stops
// at your table, photos on lanyards and a wallet of cards.
import { K, make } from './lib.js';
import { mix, words, dot, ring, ease, clamp } from './art.js';
import { W, H, P, cover, show } from './video.js';
import { at, sheet, middle, shape, smooth, back, WORDS } from './thanks.js';
import { code, para, part } from './print.js';
import { C, TAU, whom, spot, put, wash, slab, path, stack, welcoming, reply, scan, POINT, line, seated, lines3, FIELD, timing, turn, ending } from './set.js';

const MINT = P.me, VIOLET = P.mono, NIGHT = P.bg, CARD = P.them, STRAP = mix(P.mono, '#4B1FE0', .55), WHITE = '#FFFFFF', SOFT = P.mute, EDGE = mix(P.line, WHITE, .18);
const bold = { family: P.display, weight: 700 };
const glowing = (x, c, r, f) => { x.save(); x.shadowColor = c; x.shadowBlur = r; f(); x.restore(); };

// ---------- drawings ----------
function prism(x, l, t, w, h, r) { const g = x.createLinearGradient(l, t, l + w, t + h); [[0, STRAP], [.45, VIOLET], [.75, MINT], [1, mix(MINT, WHITE, .4)]].forEach(s => g.addColorStop(...s)); slab(x, l, t, w, h, r, g); }
function facets(x, w, h, u) { x.save(); x.globalAlpha *= .22; for (let i = 0; i < 9; i++) path(x, [[w * spot(i, 4.1), h], [w * (spot(i, 4.1) + .32), h * (.1 + spot(i, 7.7) * .5)], [w * (spot(i, 4.1) + .6), h]], i % 2 ? WHITE : NIGHT); x.restore(); }
const strap = (x, cx, from, to, u) => { for (const d of [1, -1]) { path(x, [[cx + d * 190 * u, from], [cx + d * 120 * u, from], [cx - d * 6 * u, to], [cx + d * 44 * u, to]], d > 0 ? mix(STRAP, '#000000', .3) : STRAP); } slab(x, cx - 46 * u, to - 14 * u, 92 * u, 74 * u, 12 * u, '#C8CCD8'); slab(x, cx - 26 * u, to + 22 * u, 52 * u, 60 * u, 10 * u, null, '#8D93A6', 9 * u); };
function badge(x, w, h, photo) {   // an access card, drawn around its middle
  x.save(); x.translate(-w / 2, -h / 2); x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 50; slab(x, 0, 0, w, h, 44, CARD, EDGE, 3); x.shadowBlur = 0; x.save(); x.beginPath(); x.roundRect(0, 0, w, h, 44); x.clip(); prism(x, 0, 0, w, h * .5, 0); facets(x, w, h * .5, 1); x.restore();
  slab(x, w / 2 - 60, 34, 120, 24, 12, NIGHT); if (photo) { x.save(); x.beginPath(); x.arc(w / 2, h * .5, w * .24, 0, TAU); x.clip(); cover(x, photo, 1, 1, [w * .26, h * .5 - w * .24, w * .48, w * .48]); x.restore(); at(x, w / 2, h * .5, 0, 1, () => ring(x, w * .24, CARD, 14)); }
  stack(x, [{ text: whom(), name: 1, size: w * .15, colour: WHITE, ...bold }, { text: K.words.video, size: w * .06, colour: MINT }], { cx: w / 2, top: h * (photo ? .68 : .56), room: h * (photo ? .24 : .32), max: w * .82, centre: 1 }); x.restore();
}
function beams(x, w, h, t, u = 1, a = 1) { x.save(); x.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { const px = w * (.08 + i * .168), r = Math.sin(t * .7 + i * 1.7) * .32 + (2.5 - i) * .06; at(x, px, -20 * u, r, 1, () => { const g = x.createLinearGradient(0, 0, 0, h * .8); const c = i % 2 ? MINT : VIOLET; g.addColorStop(0, c + '66'); g.addColorStop(1, c + '00'); x.globalAlpha = .55 * a; path(x, [[-12 * u, 0], [12 * u, 0], [130 * u, h * .8], [-130 * u, h * .8]], g); }); } x.restore(); }
function crowd(x, w, base, u, t = 0) {   // people in front of the stage; a few hold up a phone
  for (let row = 0; row < 3; row++) { const n = 9 - row, c = mix(NIGHT, '#000000', .25 + row * .35); for (let i = 0; i <= n; i++) { const px = (i + (row % 2) * .5) * w / n + (spot(i + row * 20, 5.3) - .5) * 40 * u, s = (.8 + row * .28) * u, y = base + row * 70 * u + Math.sin(t * 5 + i * 2 + row) * 5 * u; at(x, px, y, 0, s, () => { x.fillStyle = c; dot(x, 44, c); x.beginPath(); x.roundRect(-84, 52, 168, 420, 70); x.fill(); if ((i * 3 + row) % 5 === 1) { x.strokeStyle = c; x.lineWidth = 34; x.lineCap = 'round'; x.beginPath(); x.moveTo(66, 100); x.lineTo(92, -70); x.stroke(); slab(x, 62, -150, 58, 96, 10, c); slab(x, 69, -142, 44, 78, 6, mix(MINT, WHITE, .5)); } }); } }
}
const grid = (x, w, h, u) => { x.strokeStyle = mix(P.line, NIGHT, .35); x.lineWidth = 2 * u; x.beginPath(); for (let i = 1; i < 12; i++) { x.moveTo(w * i / 12, 0); x.lineTo(w * i / 12, h); } for (let y = w / 12; y < h; y += w / 12) { x.moveTo(0, y); x.lineTo(w, y); } x.stroke(); };

// ---------- save the date: the card opens the doors ----------
export function save(photo) {
  const face = sheet(660, 940, x => { x.translate(330, 470); badge(x, 600, 880, photo); }), hall = sheet(W, H, x => { wash(x, W, H, mix(NIGHT, STRAP, .3), mix(NIGHT, STRAP, .12), NIGHT); const g = x.createRadialGradient(C, 700, 50, C, 700, 1000); g.addColorStop(0, VIOLET + '44'); g.addColorStop(1, VIOLET + '00'); x.fillStyle = g; x.fillRect(0, 0, W, H); });
  const door = d => sheet(C, H, x => { wash(x, C, H, '#1C212C', '#141821', '#0F1219'); x.strokeStyle = EDGE; x.lineWidth = 3; for (const y of [.18, .5, .82]) { x.beginPath(); x.moveTo(0, H * y); x.lineTo(C, H * y); x.stroke(); } x.strokeRect(60, 90, C - 120, H - 180); x.fillStyle = mix(EDGE, WHITE, .15); x.fillRect(d ? 0 : C - 8, 0, 8, H); }), doors = [door(0), door(1)];
  return {
    seconds: 15, music: 15, poster: 11, still: 11, draw(x, t) {
      const tap = 3.5, open = smooth((t - tap - .8) / 1.3), ok = t > tap, a = d => ease((t - d) / .6);
      x.drawImage(hall, 0, 0); beams(x, W, H, t, 1, clamp(open * 2));
      if (open > .2) {
        let top = 480; if (photo) { const s = back((t - 5) / .8); glowing(x, MINT, 40, () => slab(x, 160, 190 + (1 - s) * 200, 760, 480, 22, NIGHT, MINT, 5)); x.save(); x.beginPath(); x.roundRect(170, 200 + (1 - s) * 200, 740, 460, 16); x.clip(); cover(x, photo, 1.03, clamp(s), [170, 200 + (1 - s) * 200, 740, 460]); x.restore(); top = 730; }
        stack(x, [{ text: 'Save the date', size: 60, colour: MINT, weight: 700 }, { text: whom(), name: 1, size: 150, colour: WHITE, ...bold }, { text: K.words.video, size: 64, colour: VIOLET, wrap: 1 }], { top, room: photo ? 400 : 560, alpha: n => a(5 + n * .25) });
        const y = photo ? 1180 : 1130, s = back((t - 6) / .8); glowing(x, VIOLET, 50, () => slab(x, 110, y + (1 - s) * 500, 860, 290, 30, CARD, EDGE, 3)); if (s > .5) { words(x, K.dateLong, { cx: C, y: y + 178 + (1 - s) * 500, size: 170, ...bold, colour: WHITE, max: 780, alpha: a(6.3) }); words(x, K.day, { cx: C, y: y + 252 + (1 - s) * 500, size: 52, family: P.body, colour: MINT, max: 780, alpha: a(6.5) }); }
        put(x, K.place || 'Venue to follow', y + 390, 62, { weight: 700, colour: WHITE, alpha: a(7.2) }); put(x, 'Formal invitation to follow', y + 470, 44, { colour: SOFT, alpha: a(7.8) });
      }
      if (open < 1) {
        x.drawImage(doors[0], -open * C, 0); x.drawImage(doors[1], C + open * C, 0); const f = 1 - clamp((t - tap - .5) / .4), light = ok ? MINT : '#FF7A7A';
        if (f > 0) { x.save(); x.globalAlpha = f; glowing(x, light, ok ? 90 : 30, () => slab(x, C - 190, 1130, 380, 460, 50, '#0A0C10', light, 8)); for (let i = 1; i < 4; i++) { x.beginPath(); x.arc(C, 1390, i * 44, -2.35, -.8); x.strokeStyle = light; x.lineWidth = 13; x.lineCap = 'round'; x.globalAlpha = f * (ok ? 1 : .35 + .6 * Math.abs(Math.sin(t * 3 - i * .5))); x.stroke(); } x.globalAlpha = f; at(x, C, 1392, 0, 1, () => dot(x, 14, light)); x.restore();
          put(x, ok ? 'You’re in' : 'Tap to open', 1530, 50, { weight: 700, colour: light, alpha: f }); put(x, 'Save the date', 1760, 84, { ...bold, colour: WHITE, alpha: f * a(.5) }); }
        const drop = back(t / 1), near = smooth((t - 2.6) / .8); x.save(); x.globalAlpha = f; at(x, C, 560 - (1 - drop) * 1200 + near * 330 * (1 - clamp((t - tap - .1) / .5) * .35), Math.sin(t * 2) * .05 * (1 - near), 1 - near * .12, () => { strap(x, 0, -1500, -470, 1); middle(x, face); }); x.restore();
        if (ok) { const p = clamp((t - tap) / .9); at(x, C, 1390, 0, 1, () => { x.globalAlpha = 1 - p; ring(x, 200 + p * 900, MINT, 10); x.globalAlpha = 1; }); }
      }
    }
  };
}

// ---------- thank-you: the big screen ----------
export const thanks = {
  id: 'stage', name: 'On the big screen', about: 'The lights go down and your photos play on the stage screen, in front of a cheering crowd. Made for Summit badge.', fields: FIELD,
  make(photos, { message }) {
    const T = timing(photos.length, 3.2, 6.4, 2.2), bye = ending(message, { w: 800, weight: 700, name: 100 }), stage = sheet(W, H, x => { wash(x, W, H, '#07090D', mix(NIGHT, STRAP, .22), NIGHT); x.fillStyle = '#05070A'; x.fillRect(0, 0, W, 110); for (let i = 0; i < 14; i++) { x.strokeStyle = '#2A3140'; x.lineWidth = 6; x.beginPath(); x.moveTo(i * 80, 20); x.lineTo(i * 80 + 80, 100); x.moveTo(i * 80 + 80, 20); x.lineTo(i * 80, 100); x.stroke(); } x.fillStyle = '#2A3140'; x.fillRect(0, 12, W, 10); x.fillRect(0, 98, W, 10); path(x, [[60, 1480], [1020, 1480], [W + 90, 1680], [-90, 1680]], mix(NIGHT, VIOLET, .24)); x.fillStyle = MINT; x.fillRect(-20, 1676, W + 40, 8); });
    const box = [90, 210, 900, 1210];
    return {
      seconds: T.seconds, poster: 2.4, draw(x, t) {
        x.drawImage(stage, 0, 0); beams(x, W, 1700, t); const [l, y, w, h] = box, i = Math.floor((t - T.start) / T.each), beat = t > T.start && t < T.last ? 1 - clamp(((t - T.start) % T.each) / .5) : 0;
        glowing(x, i % 2 ? VIOLET : MINT, 60 + beat * 70, () => slab(x, l - 12, y - 12, w + 24, h + 24, 20, '#05070A', i % 2 ? VIOLET : MINT, 6)); x.save(); x.beginPath(); x.roundRect(l, y, w, h, 10); x.clip(); x.translate(l, y); prism(x, 0, 0, w, h, 0); x.fillStyle = 'rgba(8,10,18,.72)'; x.fillRect(0, 0, w, h); facets(x, w, h, 1); x.translate(-l, -y);
        photos.forEach((p, n) => { const s = turn(t, T, n); if (s < 0 || s > T.each + .45) return; const k = smooth(s / .45), [a, b] = shape(p, w - 70, h - 70), dir = n % 2 ? 1 : -1, off = (1 - k) * w * dir + smooth((s - T.each) / .45) * w * dir; x.save(); x.translate(C + off, y + h / 2); x.beginPath(); x.rect(-a / 2, -b / 2, a, b); x.clip(); cover(x, p, 1.02 + s * .02, 1, [-a / 2, -b / 2, a, b]); x.restore(); });
        const o = show(t, .5, T.start, .4); if (o > 0) { put(x, WORDS.thanks, y + h * .48, 116, { ...bold, colour: WHITE, max: w * .9, alpha: o }); put(x, WORDS.celebrating, y + h * .48 + 96, 54, { colour: MINT, alpha: o }); }
        if (t > T.last) bye(x, t - T.last - .5, { y: y + h / 2, ink: WHITE, hot: MINT, soft: VIOLET });
        x.restore(); crowd(x, W, 1600, 1, t);
        if (t > T.last + .6) for (let n = 0; n < 60; n++) { const s = t - T.last - .6 - spot(n, 2.2) * 1.4; if (s > 0) at(x, spot(n, 9.1) * W + Math.sin(s * 2 + n) * 40, -40 + s * (260 + spot(n, 3.3) * 220), s * 3 + n, 1, () => { x.fillStyle = [MINT, VIOLET, WHITE, STRAP][n % 4]; x.fillRect(-11, -5, 22, 10); }); }
      }
    };
  }
};

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) {   // a delegate's badge on its lanyard
    const u = w / 1080, c = w / 2, l = w * .1, t = h * .105, bw = w * .8, bh = h * .83, [above, below] = K.words.card; wash(x, w, h, mix(NIGHT, STRAP, .3), NIGHT); grid(x, w, h, u); strap(x, c, -20 * u, t - 30 * u, u); slab(x, l, t, bw, bh, 46 * u, CARD, EDGE, 3 * u); const hd = bh * .4; x.save(); x.beginPath(); x.roundRect(l, t, bw, bh, 46 * u); x.clip(); x.translate(l, t); prism(x, 0, 0, bw, hd, 0); facets(x, bw, hd, u); x.fillStyle = 'rgba(12,14,24,.5)'; x.fillRect(0, 0, bw, hd); x.restore(); slab(x, c - 70 * u, t + 26 * u, 140 * u, 28 * u, 14 * u, NIGHT);
    stack(x, [{ text: above, size: w * .034, colour: WHITE }, { text: whom(), name: 1, size: w * .125, colour: WHITE, ...bold }, { text: below, size: w * .036, colour: WHITE, wrap: 1 }], { cx: c, top: t + 70 * u, room: hd - 100 * u, max: bw * .84, centre: 1 });
    const q = w * .27, a = l + bw * .08, rows = [['When', `${K.day}, ${K.dateLong}`], ['Where', part('Ceremony') || K.place || 'Venue to follow'], ...(part('Reception') ? [[K.words.details.Reception || 'Reception', part('Reception')]] : []), ...(part('Dress code') ? [['Dress code', part('Dress code')]] : [])], step = Math.min(w * .105, bh * .3 / rows.length); let y = t + hd + w * .06;
    rows.forEach(([k, v], i) => { const room = i < 2 ? bw * .84 : bw * .84 - q - 20 * u; x.textAlign = 'left'; x.fillStyle = VIOLET; x.font = `500 ${w * .025}px ${P.body}`; x.fillText(k, a, y); let s = w * .036; x.font = `700 ${s}px ${P.body}`; s *= Math.min(1, room / x.measureText(v).width); x.font = `700 ${s}px ${P.body}`; x.fillStyle = WHITE; x.fillText(v, a, y + w * .043); y += step; });
    const top = t + bh - q - bw * .07; code(x, links.rsvp, l + bw * .93 - q / 2, top, q); const room = bw * .84 - q - 30 * u; stack(x, [{ text: 'Are you in?', size: w * .046, wrap: 1, colour: MINT, ...bold }, { text: reply(), size: w * .03, wrap: 1, colour: WHITE }], { cx: a + room / 2, top: top + q * .42, room: q * .58, max: room });
  },
  sign(x, w, h, links) {   // the stage, with the welcome on its screen
    const u = w / 1080, c = w / 2, { url, says } = scan(links); wash(x, w, h, '#07090D', mix(NIGHT, STRAP, .35), NIGHT); beams(x, w, h, 1.2, u * 1.2); const l = w * .09, t = h * .1, bw = w * .82, bh = h * .44; glowing(x, VIOLET, 60 * u, () => slab(x, l, t, bw, bh, 26 * u, '#0A0C14', VIOLET, 6 * u)); x.save(); x.beginPath(); x.roundRect(l + 10 * u, t + 10 * u, bw - 20 * u, bh - 20 * u, 18 * u); x.clip(); x.translate(l, t); prism(x, 0, 0, bw, bh, 0); x.fillStyle = 'rgba(8,10,20,.62)'; x.fillRect(0, 0, bw, bh); facets(x, bw, bh, u); x.restore();
    stack(x, welcoming(w, { hot: WHITE, ink: MINT, soft: WHITE, weight: 700 }), { cx: c, top: t + bh * .08, room: bh * .84, max: bw * .84, centre: 1 }); path(x, [[w * .06, h * .575], [w * .94, h * .575], [w * 1.1, h * .64], [-w * .1, h * .64]], mix(NIGHT, VIOLET, .28)); x.fillStyle = MINT; x.fillRect(0, h * .638, w, 7 * u); crowd(x, w, h * .66, u); x.fillStyle = '#05070A'; x.fillRect(0, h * .8, w, h * .2);
    const q = w * .26, pt = h * .7; slab(x, w * .09, pt, w * .82, q + w * .1, 34 * u, CARD, EDGE, 4 * u); code(x, url, w * .91 - w * .05 - q / 2, pt + w * .05, q); const room = w * .82 - q - w * .15; stack(x, [{ text: says, size: w * .054, wrap: 1, colour: MINT, ...bold, gap: .6 }, { text: POINT, size: w * .028, wrap: 1, colour: WHITE }], { cx: w * .14 + room / 2, top: pt + w * .05, room: q, max: room, centre: 1 });
  },
  four(x, w, h, url, head, hint) { const u = w / 1080, c = w / 2, q = w * .46; wash(x, w, h, mix(NIGHT, STRAP, .3), NIGHT); grid(x, w, h, u); strap(x, c, -20 * u, h * .07, u); slab(x, w * .1, h * .115, w * .8, h * .82, 46 * u, CARD, EDGE, 4 * u); x.save(); x.beginPath(); x.roundRect(w * .1, h * .115, w * .8, h * .82, 46 * u); x.clip(); prism(x, w * .1, h * .115, w * .8, 30 * u, 0); x.restore(); para(x, head, c, h * .235, w * .07, w * .66, { ...bold, colour: MINT }); code(x, url, c, h * .37, q); words(x, hint, { cx: c, y: h * .77, size: w * .038, family: P.body, weight: 700, colour: WHITE, max: w * .68 }); words(x, K.couple, { cx: c, y: h * .855, size: w * .055, ...bold, colour: VIOLET, max: w * .64 }); }
};

// ---------- seat finder: a lift that stops at your table ----------
const lift = (floor, inside, cls = '') => { const el = make('div', { className: 'lift ' + cls }, make('p', { className: 'floor', 'aria-hidden': 'true', textContent: floor }), make('div', { className: 'car' }, inside || make('span'), make('i', { className: 'door' }), make('i', { className: 'door' }))); return el; };
export const seat = {
  before: () => lift('G', null, 'shut'),
  looking(out) { const el = lift('1', null, 'shut going'), f = el.querySelector('.floor'); let n = 1; out.replaceChildren(el); const id = setInterval(() => { if (!el.isConnected) return clearInterval(id); f.textContent = '▲ ' + (n = n % 30 + 1); }, 110); },
  show(d) { const { number, group } = seated(d); return lift(number ? '▲ ' + d.table : '▲', make('div', { className: 'stop' }, line(`Welcome, ${d.name}`, 'hail'), number && line('Table', 'word'), line(d.table, number ? 'table' : 'table long'), ...lines3(d, group)), 'open'); }
};

// ---------- photo wall: everyone's badge ----------
export function wall(photos, card) {
  const n = innerWidth > 640 ? 3 : 2, cols = Array.from({ length: n }, (_, i) => ({ el: make('div'), h: i % 2 * .2 }));
  for (const p of photos) { const c = cols.reduce((a, b) => b.h < a.h - .01 ? b : a), f = card(p); c.h += p.h / p.w + .6; f.prepend(make('i', { className: 'cord' }), make('i', { className: 'clip' })); c.el.append(f); }
  return cols.map(c => c.el);
}

// ---------- gift registry: cards in a wallet ----------
export function gifts(items, tabs, box) { return make('div', { className: 'wallet' }, tabs, box); }
