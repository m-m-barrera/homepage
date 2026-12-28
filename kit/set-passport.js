// The Passport collection. A passport that gets stamped, a visa page, a suitcase full of stickers, a letter by airmail,
// baggage claim, postage stamps, passport stamps and a plane that stops at every photo.
import { K, make } from './lib.js';
import { mix, words, dot, ring, heart, ease, clamp } from './art.js';
import { W, H, P, cover, show } from './video.js';
import { at, sheet, middle, shape, smooth, back, shadow, WORDS } from './thanks.js';
import { code } from './print.js';
import { wrap } from './ninong.js';
import { C, TAU, whom, spot, put, wash, slab, path, stack, inviting, welcoming, scan, POINT, line, seated, lines3, FIELD, timing, turn, ending, beside, columns, svg, pane, tablecard, finder, place, tabbed } from './set.js';

const NAVY = P.bg, GOLD = P.me, PAGE = '#F4ECD8', INK = '#2B2622', SOFT = '#75694F', RED = '#A8322D', TEAL = '#1E6E78', PLUM = '#6B3A75', LEATHER = '#8C5A34';
const mark = { family: "'Courier New', monospace", weight: 700 }, fine = { family: P.display, weight: 600 }, day = K.dateLong;

// ---------- drawings ----------
function security(x, w, h, u) { x.fillStyle = PAGE; x.fillRect(0, 0, w, h); x.lineWidth = 2 * u; for (let k = 0; k < 26; k++) { x.strokeStyle = k % 2 ? 'rgba(30,110,120,.13)' : 'rgba(168,50,45,.1)'; x.beginPath(); for (let a = 0; a <= w; a += 12 * u) x.lineTo(a, h * (k + .5) / 26 + Math.sin(a / (58 * u) + k * .7) * 26 * u); x.stroke(); } for (let k = 0; k < 18; k++) { x.strokeStyle = 'rgba(107,58,117,.08)'; x.beginPath(); x.ellipse(w / 2, h / 2, w * .4, w * .12, k * Math.PI / 18, 0, TAU); x.stroke(); } }
function globe(x, r, col, line = r * .05) { x.strokeStyle = col; x.lineWidth = line; x.beginPath(); x.arc(0, 0, r, 0, TAU); for (const k of [.35, .75]) { x.moveTo(r * k, 0); x.ellipse(0, 0, r * k, r, 0, 0, TAU); } x.moveTo(0, -r); x.lineTo(0, r); for (const k of [-.5, 0, .5]) { const a = Math.sqrt(1 - k * k) * r; x.moveTo(-a, k * r); x.lineTo(a, k * r); } x.stroke(); }
function jet(x, s, col) { x.fillStyle = col; x.beginPath(); x.moveTo(s, 0); x.quadraticCurveTo(s * .9, -s * .13, s * .6, -s * .13); x.lineTo(s * .25, -s * .13); x.lineTo(-s * .2, -s * .85); x.lineTo(-s * .42, -s * .85); x.lineTo(-s * .15, -s * .13); x.lineTo(-s * .62, -s * .11); x.lineTo(-s * .85, -s * .4); x.lineTo(-s, -s * .4); x.lineTo(-s * .88, 0); x.lineTo(-s, s * .4); x.lineTo(-s * .85, s * .4); x.lineTo(-s * .62, s * .11); x.lineTo(-s * .15, s * .13); x.lineTo(-s * .42, s * .85); x.lineTo(-s * .2, s * .85); x.lineTo(s * .25, s * .13); x.lineTo(s * .6, s * .13); x.quadraticCurveTo(s * .9, s * .13, s, 0); x.fill(); }
// an ink stamp: words over words in a double frame
function ink(x, rows, w, h, col, u = 1) { slab(x, -w / 2, -h / 2, w, h, 26 * u, null, col, 10 * u); slab(x, -w / 2 + 20 * u, -h / 2 + 20 * u, w - 40 * u, h - 40 * u, 14 * u, null, col, 4 * u); stack(x, rows.map(r => ({ colour: col, ...mark, ...r })), { cx: 0, top: -h / 2 + 34 * u, room: h - 68 * u, max: w - 90 * u, centre: 1 }); }
function postmark(x, r, col, text) { ring(x, r, col, r * .05); ring(x, r * .68, col, r * .03); words(x, text, { cx: 0, y: r * .1, size: r * .26, ...mark, colour: col, max: r * 1.2 }); x.strokeStyle = col; x.lineWidth = r * .05; for (let k = -2; k < 3; k++) { x.beginPath(); for (let a = 0; a < 30; a++) x.lineTo(r * 1.1 + a * r * .06, k * r * .28 + Math.sin(a / 3) * r * .06); x.stroke(); } }
function suitcase(x, w, h, col, u) { slab(x, -w * .17, -h / 2 - 78 * u, w * .34, 130 * u, 34 * u, null, mix(col, '#000000', .45), 26 * u); slab(x, -w / 2, -h / 2, w, h, 60 * u, col); for (const a of [-.34, .34]) { x.fillStyle = mix(col, '#000000', .28); x.fillRect(a * w - 28 * u, -h / 2, 56 * u, h); slab(x, a * w - 38 * u, -h / 2 + 40 * u, 76 * u, 54 * u, 10 * u, GOLD); } slab(x, -w / 2 + 16 * u, -h / 2 + 16 * u, w - 32 * u, h - 32 * u, 46 * u, null, 'rgba(255,255,255,.28)', 4 * u); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) at(x, a * w / 2, b * h / 2, 0, 1, () => { x.fillStyle = mix(col, '#000000', .4); x.beginPath(); x.moveTo(-a * 110 * u, 0); x.lineTo(-a * 50 * u, 0); x.quadraticCurveTo(0, 0, 0, -b * 50 * u); x.lineTo(0, -b * 110 * u); x.closePath(); x.fill(); }); }
function perforated(x, w, h, r) { x.beginPath(); x.rect(-w / 2, -h / 2, w, h); x.fillStyle = '#FFFDF6'; x.fill(); x.globalCompositeOperation = 'destination-out'; const a = Math.round(w / r / 3), b = Math.round(h / r / 3); for (let i = 0; i <= a; i++) for (const y of [-h / 2, h / 2]) dot2(x, -w / 2 + w * i / a, y, r); for (let i = 0; i <= b; i++) for (const c of [-w / 2, w / 2]) dot2(x, c, -h / 2 + h * i / b, r); x.globalCompositeOperation = 'source-over'; }
const dot2 = (x, a, b, r) => { x.beginPath(); x.arc(a, b, r, 0, TAU); x.fill(); };
const stampOf = (img, w, h) => { const [a, b] = shape(img, w, h); return sheet(a + 120, b + 120, (x, A, B) => at(x, A / 2, B / 2, 0, 1, () => { perforated(x, a + 100, b + 100, 15); pane(x, a, b, 0, img); })); };
const table = (x, w, h) => wash(x, w, h, mix(NAVY, '#FFFFFF', .1), NAVY, mix(NAVY, '#000000', .25));

// ---------- save the date: stamped ----------
export function save(photo) {
  const bw = 920, bh = 1380, desk = sheet(W, H, x => { table(x, W, H); at(x, C, 960, 0, 1, () => globe(x, 820, 'rgba(255,255,255,.05)', 6)); });
  const inside = sheet(bw, bh, (x, w, h) => { security(x, w, h, 1); slab(x, 34, 34, w - 68, h - 68, 16, null, 'rgba(117,105,79,.5)', 4); words(x, 'V<SAVE<THE<DATE<<<<<<<<<<<<<<<', { cx: w / 2, y: h - 58, size: 38, ...mark, colour: SOFT, max: w - 120 }); });
  const cover1 = sheet(bw, bh, (x, w, h) => { slab(x, 0, 0, w, h, 34, mix(NAVY, '#7A1F2B', .85)); slab(x, 30, 30, w - 60, h - 60, 24, null, GOLD, 5); words(x, 'Passport', { cx: w / 2, y: 300, size: 130, ...fine, colour: GOLD, max: 700 }); at(x, w / 2, 700, 0, 1, () => globe(x, 210, GOLD, 9)); at(x, w / 2, 1050, 0, 1, () => heart(x, 44, GOLD)); words(x, whom(), { cx: w / 2, y: 1220, size: 80, ...fine, colour: GOLD, max: 760 }); });
  return {
    seconds: 15, music: 15, poster: 11, still: 11, draw(x, t) {
      const open = smooth((t - 1.6) / 1.4), hit = 4.4, a = d => ease((t - d) / .7), shake = t > hit ? Math.sin((t - hit) * 60) * 16 * Math.exp(-(t - hit) * 9) : 0; x.drawImage(desk, 0, 0); at(x, C + shake, 960 + (1 - ease(t / .8)) * 500, 0, 1, () => {
        slab(x, -bw / 2 + 14, -bh / 2 + 22, bw, bh, 34, 'rgba(0,0,0,.3)'); if (open > 0) middle(x, inside); let top = -bh / 2 + 80; if (open > .5) { if (photo) { x.save(); x.globalAlpha = a(2.6); slab(x, -156, top - 20, 312, 360, 6, '#FFFFFF'); at(x, 0, top + 160, 0, 1, () => { cover(x, photo, 1.03, a(2.6), [-142, -166, 284, 332]); }); x.restore(); top += 356; }
          const end = stack(x, [{ text: 'Save the date', size: 70, colour: TEAL, ...fine, italic: true }, { text: whom(), name: 1, size: photo ? 130 : 168, colour: INK, ...fine, lead: 1.02 }, { text: K.words.video, size: 54, colour: SOFT }], { cx: 0, top, room: photo ? 300 : 560, max: 780, alpha: i => a(2.7 + i * .35) }), mid = photo ? 200 : 130; if (t > hit - .25) { const s = 1 + clamp((hit - t) / .25) * 1.6; x.save(); x.globalAlpha = Math.min(1, (t - hit + .25) * 6) * .92; at(x, 0, Math.max(mid, end + 190), -.07, s, () => ink(x, [{ text: day, size: 92 }, { text: K.day, size: 52 }], 760, 270, RED)); x.restore(); }
          stack(x, [{ text: K.place || 'Venue to follow', size: 62, weight: 700, wrap: 1, colour: INK }, { text: 'Formal invitation to follow', size: 44, colour: SOFT }], { cx: 0, top: 415, room: 145, max: 780, alpha: i => a(5.4 + i * .4) });
        }
        if (open < 1) { x.save(); x.translate(-bw / 2, 0); x.scale(Math.cos(open * Math.PI / 2), 1); x.drawImage(cover1, 0, -bh / 2); x.restore(); }
      }); const fly = clamp((t - 6.4) / 3); if (fly > 0 && fly < 1) at(x, -150 + fly * 1400, 250 - Math.sin(fly * 3) * 60, -.12, 1, () => jet(x, 90, GOLD));
      if (t > 7) { x.save(); x.globalAlpha = a(7) * .55; at(x, 860, 200, .2, 1, () => postmark(x, 90, GOLD, K.dateLong.split(' ')[0])); x.restore(); }
    }
  };
}

// ---------- ninong and ninang: by airmail ----------
export function ask({ name, role }, photos, typed) {
  const desk = sheet(W, H, x => table(x, W, H)), scenes = [[typed.opening, 3.6, 7.3], [typed.wish, 7.3, 11]].map(([text, from, to], i) => { const img = photos[i] || photos[0]; return { text, from, to, img: img && stampOf(img, 720, 900) }; });
  const letter = sheet(960, 640, (x, w, h) => { x.fillStyle = '#FFFDF6'; x.fillRect(0, 0, w, h); for (let k = -1; k < 40; k++) { x.fillStyle = [RED, '#FFFDF6', '#24507E', '#FFFDF6'][(k + 4) % 4]; for (const [y, d] of [[0, 1], [h - 34, -1]]) path(x, [[k * 40, y], [k * 40 + 40, y], [k * 40 + 40 - 30 * d, y + 34], [k * 40 - 30 * d, y + 34]], x.fillStyle); } x.clearRect(-1, -1, 0, 0); at(x, w - 130, 150, 0, 1, () => { perforated2(x); }); at(x, w - 290, 160, -.1, 1, () => { x.globalAlpha = .7; ring(x, 78, INK, 6); ring(x, 54, INK, 4); x.globalAlpha = 1; }); words(x, 'By air mail', { cx: 170, y: 110, size: 46, ...fine, italic: true, colour: '#24507E', max: 260 }); words(x, 'A special letter for', { cx: w / 2, y: 340, size: 46, family: P.body, colour: SOFT, max: 700 }); stack(x, [{ text: name, name: 1, size: 120, colour: INK, ...fine }], { cx: w / 2, top: 370, room: 210, max: 800 }); });
  function perforated2(x) { slab(x, -80, -96, 160, 192, 4, TEAL); slab(x, -68, -84, 136, 168, 2, null, '#FFFDF6', 4); heart(x, 44, '#FFFDF6'); }
  return {
    seconds: 15, music: 15, poster: 2.4, draw(x, t) {
      x.drawImage(desk, 0, 0); for (let i = 0; i < 4; i++) { x.fillStyle = 'rgba(255,255,255,.05)'; x.beginPath(); x.ellipse((i * 420 + t * 34) % 1700 - 250, 280 + i * 460, 260, 60, 0, 0, TAU); x.fill(); }
      if (t < 4) { const p = back(t / 1.1), q = smooth((t - 3.1) / .7); at(x, C - (1 - p) * 1200, 860 - q * 1500, -.05 + (1 - p) * .5, .98, () => { shadow(x, 960, 640); middle(x, letter); }); const f = clamp(t / 2.4); if (f < 1) at(x, -150 + f * 1500, 380 - f * 120, -.14, 1, () => jet(x, 130, GOLD)); }
      for (const s of scenes) { const a = show(t, s.from, s.to, .5); if (a <= 0) continue; const rows = wrap(x, s.text, 66, W * .8); x.save(); x.globalAlpha = a; if (s.img) at(x, C, 760, Math.sin(s.from) * .04, .97 + (t - s.from) * .008, () => { middle(x, s.img); at(x, s.img.width / 2 - 60, s.img.height / 2 - 90, -.2, 1, () => postmark(x, 110, 'rgba(255,253,246,.85)', K.dateLong.split(' ')[0])); }); else at(x, C, 600, 0, 1, () => { globe(x, 230, GOLD, 9); at(x, Math.cos(t * 1.3 - 2) * 300, Math.sin(t * 1.3 - 2) * 150, t * 1.3 - .7, 1, () => jet(x, 70, P.ink)); }); x.restore(); rows.forEach((r, i) => put(x, r, (s.img ? 1450 : 1090) + i * 92, 66, { weight: 700, alpha: a })); }
      if (t > 10.9) { const s = t - 11, hit = 1.2, a = d => ease((s - d) / .6), k = s > hit ? Math.sin((s - hit) * 60) * 14 * Math.exp(-(s - hit) * 9) : 0; x.save(); x.globalAlpha = ease(s / .5); at(x, C + k, 860, 0, 1, () => { security2(x); stack(x, [{ text: typed.question, size: 62, wrap: 1, colour: INK }], { cx: 0, top: -400, room: 200, max: 740, centre: 1 }); }); x.restore(); if (s > hit - .25) at(x, C + k, 860, -.08, 1 + clamp((hit - s) / .25) * 1.5, () => ink(x, [{ text: `${role}?`, name: 1, size: 160, family: P.display }], 800, 340, RED)); put(x, K.couple, 1160, 76, { ...fine, colour: INK, alpha: a(1.8), max: 740 }); put(x, day, 1236, 48, { colour: SOFT, alpha: a(2) }); }
    }
  };
}
const paper = sheet(900, 1000, (x, w, h) => { security(x, w, h, 1); slab(x, 26, 26, w - 52, h - 52, 14, null, 'rgba(117,105,79,.5)', 4); }), security2 = x => middle(x, paper);

// ---------- thank-you: the long way round ----------
export const thanks = {
  id: 'journey', name: 'Journey', about: 'A plane crosses the map, and every stop is one of your photos. Made for Passport.', fields: FIELD,
  make(photos, { message }) {
    const T = timing(photos.length, 3.2, 6.4), n = photos.length, bye = ending(message, { weight: 600, w: 760, name: 124, wide: 780 }), GAP = 1080, py = i => 900 + (i % 2 ? 90 : -90), marks = photos.map(p => stampOf(p, 700, 900));
    const sea = sheet(W, H, x => { x.fillStyle = '#BBD6DA'; x.fillRect(0, 0, W, H); x.strokeStyle = 'rgba(30,110,120,.18)'; x.lineWidth = 3; for (let k = 0; k < 10; k++) { x.beginPath(); x.moveTo(0, k * 200 + 60); x.lineTo(W, k * 200 + 60); x.stroke(); } });
    const lands = Array.from({ length: 5 }, (_, i) => sheet(900, 760, x => { x.fillStyle = '#EFE0B9'; x.strokeStyle = '#CDB37A'; x.lineWidth = 6; x.beginPath(); const m = 22; for (let k = 0; k <= m; k++) { const a = k * TAU / m, r = .62 + spot(k % m + i * 31, 5.3) * .38; x.lineTo(450 + Math.cos(a) * 420 * r, 380 + Math.sin(a) * 340 * r); } x.closePath(); x.fill(); x.stroke(); for (let k = 0; k < 7; k++) { const a = 280 + spot(k + i, 3.9) * 340, b = 240 + spot(k + i, 8.1) * 260; path(x, [[a - 34, b + 30], [a, b - 30], [a + 34, b + 30]], k % 2 ? '#B9C48F' : '#D8BE86'); } }));
    const way = v => { const i = Math.floor(v), f = v - i, e = f * f * (3 - 2 * f); return [v * GAP, py(i) + (py(i + 1) - py(i)) * e - Math.sin(f * Math.PI) * 330]; };
    return {
      seconds: T.seconds, poster: 2.2, draw(x, t) {
        let v = -1; for (let i = 0; i <= n; i++) v += smooth((t - T.start - i * T.each + .6) / 1.15); const cam = v * GAP, X = a => C + a - cam; x.drawImage(sea, 0, 0);
        for (let i = 0; i < 3 * (n + 3); i++) { const a = X(-1400 + i * 460), b = 90 + spot(i, 4.7) * 1500; if (a > -900 && a < W + 100) x.drawImage(lands[i % 5], a, b); }
        x.strokeStyle = RED; x.lineWidth = 10; x.lineCap = 'round'; x.setLineDash([2, 30]); x.beginPath(); for (let k = Math.max(-1, v - 1); k <= Math.min(n, v + 1); k += .03) { const [a, b] = way(k); x.lineTo(X(a), b); } x.stroke(); x.setLineDash([]);
        for (let i = Math.max(0, Math.floor(v) - 1); i <= Math.min(n - 1, Math.ceil(v) + 1); i++) { const s = back((turn(t, T, i) + .1) / .6), px = X(i * GAP); if (px < -700 || px > W + 700) continue; at(x, px, py(i), (i % 2 ? .03 : -.03), s, () => { const m = marks[i]; x.fillStyle = 'rgba(20,40,60,.22)'; x.fillRect(-m.width / 2 + 24, -m.height / 2 + 34, m.width - 30, m.height - 30); middle(x, m); at(x, m.width / 2 - 70, m.height / 2 - 80, -.25, 1, () => postmark(x, 96, 'rgba(168,50,45,.75)', `Stop ${i + 1}`)); }); if (s <= 0) at(x, px, py(i), 0, 1, () => { dot(x, 26, RED); dot(x, 10, '#FFFFFF'); }); }
        const f = v - Math.floor(v); if (f > .02 && f < .98) { const [a, b] = way(v), [c, d] = way(v + .01); at(x, X(a), b, Math.atan2(d - b, c - a), 1, () => { x.save(); x.translate(20, 40); jet(x, 120, 'rgba(20,40,60,.2)'); x.restore(); jet(x, 120, '#FFFFFF'); }); }
        const o = show(t, .2, T.start - .3, .5); if (o > 0) { x.save(); x.globalAlpha = o; at(x, C, 900, -.03, 1, () => { slab(x, -450, -230, 900, 460, 20, PAGE); slab(x, -426, -206, 852, 412, 12, null, GOLD, 5); }); x.restore(); stack(x, [{ text: WORDS.thanks, size: 116, colour: NAVY, ...fine }, { text: WORDS.celebrating, size: 54, colour: INK }], { top: 720, room: 360, max: 760, centre: 1, alpha: () => o }); }
        if (t > T.last) { const s = back((t - T.last - .2) / .8); at(x, C, 920, 0, s, () => { x.save(); x.scale(1.02, 1.12); middle(x, paper); x.restore(); }); if (s > .8) bye(x, t - T.last - .6, { y: 920, ink: INK, hot: NAVY, soft: SOFT }); }
      }
    };
  }
};

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) {   // a visa page
    const u = w / 1080, c = w / 2, q = w * .27, cut = h * .7; security(x, w, h, u); slab(x, w * .07, h * .05, w * .86, h * .9, 22 * u, null, SOFT, 4 * u); x.save(); x.globalAlpha = .5; at(x, w * .83, h * .125, .25, u, () => postmark(x, 80, TEAL, 'Arrival')); at(x, w * .17, h * .14, -.2, u, () => { ring(x, 78, PLUM, 6); jet(x, 48, PLUM); }); x.restore();
    stack(x, [{ text: 'Visa', size: w * .06, colour: RED, ...fine, italic: true, gap: .3 }, ...inviting(w, { hot: NAVY, ink: INK, soft: SOFT, weight: 600, size: .13, lead: 1 })], { cx: c, top: h * .08, room: cut - h * .11, max: w * .74, centre: 1 });
    x.strokeStyle = SOFT; x.lineWidth = 3 * u; x.setLineDash([14 * u, 12 * u]); x.beginPath(); x.moveTo(w * .07, cut); x.lineTo(w * .93, cut); x.stroke(); x.setLineDash([]); code(x, links.rsvp, w * .87 - q / 2, cut + h * .018, q); at(x, w * .34, cut + h * .018 + q / 2, -.09, u, () => ink(x, [{ text: 'Reply needed', size: 56 }, K.rsvpBy && { text: `by ${K.rsvpBy}`, size: 50 }].filter(Boolean), 420, 200, RED)); words(x, 'Scan to reply', { cx: w * .87 - q / 2, y: h * .933, size: w * .032, family: P.body, weight: 700, colour: INK, max: q });
  },
  sign(x, w, h, links) {   // a well-travelled suitcase
    const u = w / 1080, c = w / 2, { url, says } = scan(links); table(x, w, h); at(x, c, h / 2, 0, 1, () => globe(x, w * .7, 'rgba(255,255,255,.06)', 6 * u)); at(x, c, h * .54, 0, 1, () => suitcase(x, w * .9, h * .82, LEATHER, u * 1.2)); slab(x, w * .13, h * .21, w * .74, h * .38, 18 * u, PAGE, GOLD, 8 * u); slab(x, w * .15, h * .224, w * .7, h * .352, 10 * u, null, SOFT, 3 * u); stack(x, welcoming(w, { hot: NAVY, ink: INK, soft: SOFT, weight: 600, size: .13, lead: 1 }), { cx: c, top: h * .235, room: h * .33, max: w * .64, centre: 1 });
    const q = w * .25, t = h * .655; slab(x, w * .13, t, w * .74, q + w * .07, 18 * u, '#FFFDF6'); beside(x, { url, head: says, hint: POINT, l: w * .17, t: t + w * .035, w: w * .665, q, size: w * .054, hot: RED, ink: INK, family: P.display });
    for (const [a, b, r, col, f] of [[.13, .165, -.2, TEAL, 0], [.85, .17, .18, RED, 1], [.14, .885, .15, PLUM, 1], [.86, .885, -.12, '#24507E', 0]]) at(x, w * a, h * b, r, u, () => { dot(x, 92, '#FFFDF6'); dot(x, 82, col); if (f) at(x, 0, 0, -.6, 1, () => jet(x, 52, '#FFFDF6')); else globe(x, 50, '#FFFDF6', 5); });
  },
  four(x, w, h, url, head, hint) {   // a luggage tag
    const u = w / 1080, c = w / 2; table(x, w, h); path(x, [[w * .1, h * .17], [w * .28, h * .05], [w * .72, h * .05], [w * .9, h * .17], [w * .9, h * .95], [w * .1, h * .95]], PAGE, GOLD, 10 * u); at(x, c, h * .1, 0, u, () => { dot(x, 44, GOLD); dot(x, 24, NAVY); }); tablecard(x, w, h, url, head, hint, { hot: NAVY, ink: INK, top: .21, code: .32, weight: 600, max: .66 });
  }
};

// ---------- seat finder: baggage claim ----------
const BAGS = ['#B3473D', '#2F7F86', '#C08A2E', '#6B4A7E', '#4C7A4F'];
const bag = i => `<g class="bag" style="--i:${i};--b:${BAGS[i % 5]}"><path class="grip" d="M-12-52V-64H12V-52"/><rect class="shell" x="-32" y="-52" width="64" height="50" rx="8"/><path class="rib" d="M-18-52V-2M18-52V-2"/><circle class="spot" cy="-27" r="9"/></g>`;
const belt = () => svg('pic claim', `<svg viewBox="0 0 340 150"><rect class="hood" x="0" y="0" width="340" height="34" rx="10"/><text x="170" y="23">Baggage claim</text>${[0, 1, 2, 3, 4].map(bag).join('')}<rect class="belt" x="-10" y="116" width="360" height="24" rx="12"/><path class="slats" d="M-10 128H350"/></svg>`);
export const seat = finder(belt, d => { const { nth, group } = seated(d, 'Travelling with'); return make('div', { className: 'answer arrived' }, line(`Welcome aboard, ${d.name}`, 'hail'), make('div', { className: 'case', style: `--b:${BAGS[nth % 5]}` }, make('i', { className: 'handle' }), make('div', { className: 'tag' }, ...place(d), ...lines3(d, group))), make('i', { className: 'track' })); });

// ---------- photo wall: postage stamps ----------
const MARK = '<svg class="mark" viewBox="0 0 150 80" aria-hidden="true"><circle cx="40" cy="40" r="34"/><circle cx="40" cy="40" r="23"/><path d="M78 18q8-8 16 0t16 0 16 0 16 0M78 34q8-8 16 0t16 0 16 0 16 0M78 50q8-8 16 0t16 0 16 0 16 0"/></svg>';
export const wall = (photos, card) => columns(photos, card, (m, i) => { if (i % 3 === 0) m.insertAdjacentHTML('beforeend', MARK); }, .45);

// ---------- gift registry: a stamp in the passport for each account ----------
const FRAMES = ['<circle cx="60" cy="50" r="44"/><circle cx="60" cy="50" r="35"/>', '<rect x="8" y="14" width="104" height="72" rx="10"/><rect x="16" y="22" width="88" height="56" rx="5"/>', '<path d="M32 8H88L114 50L88 92H32L6 50Z"/><path d="M37 17H83L103 50L83 83H37L17 50Z"/>'];
const SIGNS = ['<path class="full" d="M60 22q5 0 5 10v12l24 14v7l-24-7v14l8 6v6l-13-4-13 4v-6l8-6V58l-24 7v-7l24-14V32q0-10 5-10Z"/>', '<path class="full" d="M60 70C36 54 42 34 53 36Q59 37 60 43Q61 37 67 36C78 34 84 54 60 70Z"/>', '<path class="full" d="M60 28l6 15 16 1-12 10 4 16-14-9-14 9 4-16-12-10 16-1Z"/>'];
export const gifts = tabbed('visas', i => FRAMES[i % 3] + SIGNS[i % 3]);
