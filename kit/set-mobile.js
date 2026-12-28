// The Baby mobile collection. A wind-up mobile, a stork with a bundle, a hot-air balloon, toy blocks,
// photos on strings, piggy banks and a moon that says good night.
import { K, make } from './lib.js';
import { mix, words, dot, ring, star, heart, ease, clamp } from './art.js';
import { W, H, P, cover, show } from './video.js';
import { at, sheet, middle, shape, smooth, back, WORDS } from './thanks.js';
import { code, para } from './print.js';
import { wrap } from './ninong.js';
import { C, TAU, whom, spot, put, wash, slab, stack, inviting, welcoming, reply, scan, POINT, line, seated, lines3, FIELD, timing, turn, ending } from './set.js';

const NAVY = P.me, SKY = P.bg, DEEP = mix(P.bg, P.me, .28), WHITE = '#FFFFFF', SUN = '#F8D57E', PINK = '#F5B5B8', MINT = '#B9E0CB', WOOD = '#C99A70', PEACH = '#F9CFA9', NIGHT = mix(P.me, '#0B1230', .55);
const round = { family: P.display, weight: 600 };

// ---------- drawings ----------
function cloud(x, r, fill = WHITE) { x.fillStyle = fill; for (const [a, b, s] of [[-.72, .12, .42], [-.18, -.22, .6], [.42, -.06, .5], [.84, .2, .34]]) { x.beginPath(); x.arc(a * r, b * r, s * r, 0, TAU); x.fill(); } x.beginPath(); x.roundRect(-1.12 * r, .05 * r, 2.28 * r, .49 * r, .25 * r); x.fill(); }
function moon(x, r, fill = SUN) { x.beginPath(); x.arc(0, 0, r, .7, 5.1); x.quadraticCurveTo(-r * .42, -r * .1, Math.cos(.7) * r, Math.sin(.7) * r); x.fillStyle = fill; x.fill(); }
function plush(x, r, fill = SUN) { x.lineJoin = 'round'; star(x, r * .86, fill, 5, .56); x.strokeStyle = fill; x.lineWidth = r * .24; x.stroke(); }
function sleepy(x, r, c = NAVY) { x.strokeStyle = c; x.lineWidth = r * .07; x.lineCap = 'round'; for (const d of [-1, 1]) { x.beginPath(); x.arc(d * r * .3, 0, r * .13, .2, Math.PI - .2); x.stroke(); } x.beginPath(); x.arc(0, r * .16, r * .1, .3, Math.PI - .3); x.stroke(); x.save(); x.globalAlpha *= .55; for (const d of [-1, 1]) at(x, d * r * .5, r * .2, 0, 1, () => dot(x, r * .1, '#F08E94')); x.restore(); }
const HANG = [(x, r) => { plush(x, r); sleepy(x, r * .8); }, (x, r) => { cloud(x, r * .95); at(x, 0, r * .12, 0, 1, () => sleepy(x, r * .8)); }, (x, r) => { moon(x, r, PEACH); }, (x, r) => { heart(x, r * .95, PINK); at(x, 0, -r * .15, 0, 1, () => sleepy(x, r * .8)); }, (x, r) => { dot(x, r * .85, MINT); sleepy(x, r * .8); }];
const thread = (x, a, b, c, d) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.strokeStyle = mix(WOOD, NAVY, .35); x.lineWidth = 5; x.stroke(); };
function hoop(x, y, r, t, u = 1) {   // the turning mobile: a wooden ring seen from below, with five friends on strings
  const all = HANG.map((f, i) => { const a = t + i * TAU / 5; return { f, a: Math.cos(a) * r, d: Math.sin(a), drop: (270 + i * 37 % 90) * u }; }).sort((p, q) => p.d - q.d);
  x.strokeStyle = mix(WOOD, NAVY, .35); x.lineWidth = 5 * u; x.beginPath(); x.moveTo(C, -50); x.lineTo(C, y - 190 * u); for (const s of all) { x.moveTo(C, y - 190 * u); x.lineTo(C + s.a, y + s.d * r * .2); } x.stroke();
  at(x, C, y - 190 * u, 0, u, () => { ring(x, 26, WOOD, 12); });
  x.beginPath(); x.ellipse(C, y, r, r * .2, 0, 0, TAU); x.strokeStyle = WOOD; x.lineWidth = 24 * u; x.stroke(); x.strokeStyle = mix(WOOD, WHITE, .4); x.lineWidth = 6 * u; x.stroke();
  for (const s of all) { const b = y + s.d * r * .2; thread(x, C + s.a, b, C + s.a, b + s.drop); at(x, C + s.a, b + s.drop + 60 * u, Math.sin(t * 2 + s.a) * .08, (.82 + s.d * .2) * u, () => s.f(x, 100)); }
}
const sky = (x, w, h, u = 1) => { wash(x, w, h, mix(SKY, NAVY, .06), SKY, '#FFFFFF'); for (const [a, b, r] of [[.08, .3, 90], [.95, .42, 120], [.02, .74, 130], [.9, .83, 100]]) at(x, a * w, b * h, 0, 1, () => { x.save(); x.globalAlpha = .75; cloud(x, r * u); x.restore(); }); };

// ---------- save the date: the mobile winds down and the date hangs from it ----------
export function save(photo) {
  const back1 = sheet(W, H, x => sky(x, W, H)), [md, year] = K.dateLong.split(', '), [month, day] = md.split(' ');
  const tags = [[215, 1010, month, (x) => cloud(x, 175, WHITE), 78], [C, 1130, day, x => plush(x, 215), 150], [865, 1010, year, x => dot(x, 135, PINK), 84]];
  return {
    seconds: 15, music: 15, poster: 10.5, still: 10.5, draw(x, t) {
      x.drawImage(back1, 0, 0); const m = smooth((t - 4.6) / 1.4), a = d => ease((t - d) / .7), spin = t < 5 ? t * .9 : 4.5 + (1 - Math.exp(-(t - 5) * .5)) * 1.8;
      at(x, 0, -m * 1150, 0, 1, () => hoop(x, 420 - (1 - back(t / 1.2)) * 900, 380, spin));
      if (t < 5.2) { const f = 1 - clamp((t - 4.5) / .5); put(x, 'Save the date', 1240, 92, { ...round, colour: NAVY, alpha: f * a(.9) }); stack(x, [{ text: whom(), name: 1, size: 150, colour: NAVY, ...round }], { top: 1290, room: 330, alpha: () => f * a(1.2) }); }
      if (m > 0) {
        const s = back((t - 5) / .9); if (photo) at(x, C, 330, 0, s, () => { ring(x, 262, WHITE, 26); x.save(); x.beginPath(); x.arc(0, 0, 250, 0, TAU); x.clip(); cover(x, photo, 1.03, 1, [-250, -250, 500, 500]); x.restore(); });
        else at(x, C, 300, 0, s, () => { cloud(x, 330, WHITE); at(x, 0, 60, 0, 1, () => sleepy(x, 190)); });
        slab(x, 110, 690 - (1 - s) * 900, 860, 26, 13, WOOD); tags.forEach(([p, q, text, f, size], i) => { const drop = back((t - 5.8 - i * .45) / .9), y = q - (1 - drop) * 1300; if (y > 700) thread(x, p, 700, p, y); at(x, p, y, Math.sin(t * 1.4 + i * 2) * .035, 1, () => { f(x); words(x, text, { cx: 0, y: size * .36 + (i ? 0 : 14), size, ...round, colour: NAVY, max: i === 1 ? 250 : 240 }); }); });
        stack(x, [{ text: whom(), name: 1, size: 130, colour: NAVY, ...round, gap: .1 }, { text: K.words.video, size: 58, colour: P.mute, gap: .9 }, { text: K.day, size: 56, weight: 700 }, { text: K.place || 'Venue to follow', size: 56, wrap: 1 }, { text: 'Formal invitation to follow', size: 42, colour: P.mute }], { top: 1385, room: 460, alpha: n => a(7.2 + n * .3) });
      }
    }
  };
}

// ---------- ninong and ninang: a stork brings the question ----------
function stork(x, t) {   // flying to the right, about 700 wide; the bundle hangs from its beak at 330, 60
  const flap = Math.sin(t * 5); x.lineCap = 'round'; x.strokeStyle = '#F08A4B'; x.lineWidth = 12; x.beginPath(); x.moveTo(-190, 40); x.lineTo(-400, 78); x.moveTo(-190, 60); x.lineTo(-390, 104); x.stroke();
  const wing = (s, c) => { x.beginPath(); x.moveTo(60, -30); x.bezierCurveTo(20, -190 * s, -110, -330 * s, -250, -330 * s); x.bezierCurveTo(-190, -210 * s, -180, -80 * s, -110, 0); x.fillStyle = c; x.fill(); x.beginPath(); x.moveTo(-104, -270 * s); x.bezierCurveTo(-160, -312 * s, -210, -330 * s, -250, -330 * s); x.bezierCurveTo(-215, -262 * s, -206, -200 * s, -176, -116 * s); x.fillStyle = NAVY; x.fill(); };
  wing(.75 * flap + .1, mix(WHITE, NAVY, .18)); x.beginPath(); x.ellipse(-50, 10, 190, 82, -.12, 0, TAU); x.fillStyle = WHITE; x.fill(); x.beginPath(); x.moveTo(-190, 10); x.lineTo(-300, 50); x.lineTo(-180, 66); x.fillStyle = NAVY; x.fill();
  x.strokeStyle = WHITE; x.lineWidth = 52; x.beginPath(); x.moveTo(90, -10); x.bezierCurveTo(170, -30, 130, -110, 200, -120); x.stroke(); at(x, 212, -122, 0, 1, () => dot(x, 48, WHITE)); x.fillStyle = '#F08A4B'; x.beginPath(); x.moveTo(236, -156); x.lineTo(410, -96); x.lineTo(238, -92); x.fill(); at(x, 226, -132, 0, 1, () => dot(x, 8, NAVY)); wing(flap, WHITE);
}
function bundle(x, tie = 1) { x.fillStyle = PINK; x.beginPath(); x.moveTo(0, -170 * tie); x.bezierCurveTo(-60, -60, -190, -20, -170, 90); x.bezierCurveTo(-150, 200, 150, 200, 170, 90); x.bezierCurveTo(190, -20, 60, -60, 0, -170 * tie); x.fill(); x.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 9; i++) at(x, -110 + i % 5 * 55 + (i > 4 ? 28 : 0), i > 4 ? 100 : 40, 0, 1, () => dot(x, 11, 'rgba(255,255,255,.6)')); }
export function ask({ name, role }, photos, typed) {
  const behind = sheet(W, H, x => sky(x, W, H)), scenes = [[typed.opening, 3.6, 7.3], [typed.wish, 7.3, 11]].map(([text, from, to], i) => ({ text, from, to, img: photos[i] || photos[0] }));
  return {
    seconds: 15, music: 15, poster: 2.2, draw(x, t) {
      x.drawImage(behind, 0, 0); for (let i = 0; i < 5; i++) at(x, (i * 330 + 1500 - t * (40 + i * 14)) % 1500 - 200, 260 + i * 330, 0, 1, () => cloud(x, 90 + i * 14, 'rgba(255,255,255,.9)'));
      if (t < 4) { const p = smooth(t / 1.6), q = smooth((t - 3) / 1), a = Math.min(ease((t - .8) / .6), 1 - clamp((t - 3.1) / .4)), y = 640 + Math.sin(t * 2.4) * 18; at(x, -500 + p * 960 + q * 1300, y - q * 300, -.04, 1, () => { stork(x, t); at(x, 366, 120, Math.sin(t * 2.4) * .06, 1, () => bundle(x)); });
        put(x, 'A special delivery for', 1220, 60, { alpha: a, colour: P.mute }); stack(x, [{ text: name, name: 1, size: 170, colour: NAVY, ...round }], { top: 1250, room: 420, alpha: () => a }); }
      for (const s of scenes) { const a = show(t, s.from, s.to, .5); if (a <= 0) continue; x.save(); x.globalAlpha = a; const y = s.img ? 720 : 860; at(x, C, y, 0, .96 + (t - s.from) * .01, () => { if (s.img) { const [w, h] = shape(s.img, 800, 960); slab(x, -w / 2 - 26, -h / 2 - 26, w + 52, h + 52, 74, WHITE); x.save(); x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, 50); x.clip(); cover(x, s.img, 1, a, [-w / 2, -h / 2, w, h]); x.restore(); } else { x.globalAlpha = a; cloud(x, 440); } }); x.restore();
        const rows = wrap(x, s.text, 66, s.img ? W * .82 : 640), top = s.img ? 1400 : 850 - (rows.length - 1) * 42; rows.forEach((r, i) => put(x, r, top + i * 90, 66, { weight: 700, colour: NAVY, alpha: a })); }
      if (t > 10.9) {
        const s = t - 11, open = smooth((s - 1) / .8), y = 830 - (1 - back(s / .8)) * 1200; if (open < 1) { x.save(); x.globalAlpha = 1 - open; at(x, C, y, 0, 1.9 + open * .8, () => bundle(x)); x.restore(); }
        if (open > 0) { at(x, C, 830, 0, open, () => { cloud(x, 470); for (let i = 0; i < 14; i++) at(x, Math.cos(i * TAU / 14) * 540 * open, Math.sin(i * TAU / 14) * 430 * open - 40, i, .3, () => HANG[i % 5](x, 90)); }); stack(x, [{ text: typed.question, size: 58, wrap: 1, gap: .5 }, { text: `${role}?`, name: 1, size: 190, colour: NAVY, ...round }], { top: 640, room: 430, max: 780, centre: 1, alpha: () => ease((s - 1.4) / .6) }); put(x, K.words.type === 'binyag' ? 'With love, from the family' : K.couple, 1480, 60, { alpha: ease((s - 2) / .6), weight: 700 }); put(x, K.dateLong, 1570, 50, { alpha: ease((s - 2.2) / .6), colour: P.mute }); }
      }
    }
  };
}

// ---------- thank-you: good night, moon ----------
export const thanks = {
  id: 'goodnight', name: 'Sweet dreams', about: 'The moon comes up and your photos swing down from the stars, one by one. Made for Baby mobile.', fields: FIELD,
  make(photos, { message }) {
    const T = timing(photos.length, 3.4, 6.4), bye = ending(message, { weight: 600 }), night = sheet(W, H, x => { wash(x, W, H, mix(NIGHT, '#000000', .3), NIGHT, mix(NIGHT, '#8E7CC3', .45)); });
    const cards = photos.map(img => { const [a, b] = shape(img, 760, 1000); return sheet(a + 60, b + 60, (x, w, h) => { slab(x, 0, 0, w, h, 70, WHITE); x.beginPath(); x.roundRect(30, 30, a, b, 46); x.clip(); cover(x, img, 1, 1, [30, 30, a, b]); }); });
    const luna = (x, r) => { const g = x.createRadialGradient(0, 0, r * .8, 0, 0, r * 2.1); g.addColorStop(0, 'rgba(255,233,170,.4)'); g.addColorStop(1, 'rgba(255,233,170,0)'); x.fillStyle = g; x.fillRect(-r * 2.1, -r * 2.1, r * 4.2, r * 4.2); dot(x, r, '#FBE6A8'); for (const [a, b, s] of [[-.55, -.45, .13], [.5, -.55, .1], [.62, .35, .15], [-.5, .55, .1]]) at(x, a * r, b * r, 0, 1, () => dot(x, s * r, 'rgba(214,170,90,.3)')); sleepy(x, r * 1.1, '#8A6A3A'); };
    return {
      seconds: T.seconds, poster: 2.4, draw(x, t) {
        x.drawImage(night, 0, 0); for (let i = 0; i < 90; i++) { x.globalAlpha = .35 + .6 * Math.abs(Math.sin(t + i)); at(x, spot(i, 12.98) * W, spot(i, 78.2) * H * .85, 0, 1, () => dot(x, 1.6 + i % 4, i % 7 ? WHITE : SUN)); } x.globalAlpha = 1;
        const up = smooth(t / 1.6), off = smooth((t - T.start + .5) / 1), home = smooth((t - T.last) / 1.2); if (t < T.start + .6 || t > T.last) at(x, C, t > T.last ? -420 + home * 840 : 1500 - up * 820 - off * 1300, 0, 1, () => luna(x, t > T.last ? 230 : 300));
        const a = show(t, .8, T.start - .1, .5); put(x, WORDS.thanks, 1230, 120, { ...round, colour: SUN, alpha: a }); put(x, WORDS.celebrating, 1330, 58, { colour: WHITE, alpha: a });
        photos.forEach((_, i) => { const s = turn(t, T, i); if (s < -.2 || s > T.each + .6) return; const y = 850 - (1 - back((s + .2) / .9)) * 1900 - smooth((s - T.each + .1) / .6) * 1900, r = Math.sin(t * 1.5 + i) * .03, c = cards[i]; at(x, C, -300, r, 1, () => { for (const d of [-1, 1]) { x.strokeStyle = 'rgba(255,255,255,.6)'; x.lineWidth = 5; x.beginPath(); x.moveTo(0, -200); x.lineTo(d * c.width * .4, y + 300 - c.height / 2 + 10); x.stroke(); } at(x, 0, y + 300, 0, 1, () => { middle(x, c); at(x, (i % 2 ? 1 : -1) * c.width * .44, c.height * .46, .2, 1.05, () => HANG[i % 5](x, 90)); }); }); });
        if (t > T.last) bye(x, t - T.last - .6, { y: 1130, ink: WHITE, hot: SUN, soft: '#D5DCF2' });
        for (let i = 0; i < 6; i++) at(x, (i * 240 + t * (12 + i % 3 * 8)) % 1500 - 200, 1850 + i % 2 * 50, 0, 1, () => cloud(x, 210, mix(NIGHT, WHITE, i % 2 ? .75 : .6)));
      }
    };
  }
};

// ---------- the printed pieces ----------
function rail(x, w, y, u, spots) { slab(x, w * .14, y, w * .72, 20 * u, 10 * u, WOOD); at(x, w / 2, y - 60 * u, 0, u, () => ring(x, 24, WOOD, 11)); x.fillStyle = WOOD; x.fillRect(w / 2 - 4 * u, 0, 8 * u, y - 84 * u); spots.forEach(([a, len, i]) => { x.strokeStyle = mix(WOOD, NAVY, .35); x.lineWidth = 4 * u; x.beginPath(); x.moveTo(a * w, y + 16 * u); x.lineTo(a * w, y + len * u); x.stroke(); at(x, a * w, y + len * u + 40 * u, 0, u * .62, () => HANG[i](x, 100)); }); }
const plate = (x, cx, t, s, u) => { x.save(); x.shadowColor = 'rgba(59,74,99,.2)'; x.shadowBlur = 20 * u; slab(x, cx - s / 2, t, s, s, 40 * u, WHITE); x.restore(); };
export const print = {
  card(x, w, h, links) {   // the mobile, with the invitation under it
    const u = w / 1080, c = w / 2; sky(x, w, h, u); rail(x, w, h * .1, u, [[.2, 110, 0], [.4, 200, 1], [.6, 130, 2], [.8, 190, 3]]);
    const q = w * .27; at(x, c, h * .84, 0, 1, () => cloud(x, w * .3)); stack(x, inviting(w, { hot: NAVY, weight: 600, size: .12 }), { cx: c, top: h * .31, room: h * .34, max: w * .8, centre: 1 });
    plate(x, c, h * .7, q + 30 * u, u); code(x, links.rsvp, c, h * .7 + 15 * u, q); words(x, reply(), { cx: c, y: h * .7 + q + w * .078, size: w * .036, family: P.body, weight: 700, colour: NAVY, max: w * .56 });
  },
  sign(x, w, h, links) {   // a hot-air balloon, carrying the name
    const u = w / 1080, c = w / 2, r = w * .41, cy = h * .305, { url, says } = scan(links); sky(x, w, h, u * 1.3);
    const skin = () => { x.beginPath(); x.moveTo(c - r * .3, cy + r * 1.22); x.bezierCurveTo(c - r * .55, cy + r * .85, c - r, cy + r * .5, c - r, cy); x.arc(c, cy, r, Math.PI, 0); x.bezierCurveTo(c + r, cy + r * .5, c + r * .55, cy + r * .85, c + r * .3, cy + r * 1.22); x.closePath(); };
    const q = w * .29, bt = h * .67, bw = q + w * .1, bh = q + w * .07; x.strokeStyle = WOOD; x.lineWidth = 6 * u; x.beginPath(); for (const d of [-1, 1]) { x.moveTo(c + d * r * .28, cy + r * 1.2); x.lineTo(c + d * bw * .46, bt); x.moveTo(c + d * r * .1, cy + r * 1.2); x.lineTo(c + d * bw * .16, bt); } x.stroke();
    x.save(); skin(); x.clip(); x.fillStyle = WHITE; x.fillRect(0, 0, w, h); [[1, PINK], [.72, WHITE], [.44, mix(SKY, WHITE, .25)]].forEach(([k, f]) => { x.beginPath(); x.ellipse(c, cy + r * .1, r * k, r * 1.3, 0, 0, TAU); x.fillStyle = f; x.fill(); }); slab(x, c - r, cy - r * .5, r * 2, r * .92, 0, WHITE); for (const e of [-1, 1]) { x.fillStyle = SUN; x.fillRect(c - r, cy + (e < 0 ? -r * .53 : r * .42), r * 2, r * .05); } x.restore();
    stack(x, welcoming(w, { hot: NAVY, weight: 600 }), { cx: c, top: cy - r * .45, room: r * .84, max: r * 1.66, centre: 1 });
    slab(x, c - bw / 2, bt, bw, bh, 34 * u, WOOD); x.strokeStyle = mix(WOOD, '#5A3A20', .35); x.lineWidth = 4 * u; for (let i = 1; i < 7; i++) { x.beginPath(); x.moveTo(c - bw / 2 + 12 * u, bt + bh * i / 7); x.lineTo(c + bw / 2 - 12 * u, bt + bh * i / 7); x.stroke(); } slab(x, c - bw / 2 - 14 * u, bt - 8 * u, bw + 28 * u, 26 * u, 13 * u, mix(WOOD, '#5A3A20', .25)); code(x, url, c, bt + (bh - q) / 2 + 6 * u, q);
    words(x, says, { cx: c, y: h * .955, size: w * .042, family: P.display, weight: 600, colour: NAVY, max: w * .86 }); words(x, POINT, { cx: c, y: h * .977, size: w * .024, family: P.body, colour: P.mute, max: w * .7 }); [[.12, .72, 0], [.88, .69, 3], [.1, .1, 2]].forEach(([a, b, i]) => at(x, a * w, b * h, .15, u * .6, () => HANG[i](x, 100)));
  },
  four(x, w, h, url, head, hint) { const u = w / 1080, c = w / 2, q = w * .44; sky(x, w, h, u); rail(x, w, h * .09, u, [[.2, 90, 0], [.8, 90, 3]]); para(x, head, c, h * .29, w * .076, w * .66, { family: P.display, weight: 600, colour: NAVY }); at(x, c, h * .66, 0, 1, () => cloud(x, w * .4)); plate(x, c, h * .43, q + 30 * u, u); code(x, url, c, h * .43 + 15 * u, q); words(x, hint, { cx: c, y: h * .84, size: w * .04, family: P.body, weight: 700, colour: NAVY, max: w * .8 }); words(x, K.couple, { cx: c, y: h * .91, size: w * .06, family: P.display, weight: 600, colour: NAVY, max: w * .7 }); }
};

// ---------- seat finder: toy blocks ----------
const blocks = (text, cls = '') => { const row = make('div', { className: 'blocks ' + cls }); [...text].forEach((c, i) => row.append(make('i', { textContent: c, style: `--i:${i}` }))); row.setAttribute('aria-hidden', 'true'); return row; };
export const seat = {
  before: () => blocks('ABC123', 'toys'),
  looking(out) { const b = blocks('ABC123', 'toys busy'); out.replaceChildren(b); },
  show(d) { const { number, group } = seated(d), said = make('p', { className: 'sr', textContent: number ? 'Table ' + d.table : d.table }); return make('div', { className: 'found' }, line(`Hi ${d.name}!`, 'hail'), said, ...(number ? [blocks('TABLE', 'small'), blocks(d.table, 'large')] : [make('p', { className: 'crate', textContent: d.table, 'aria-hidden': 'true' })]), make('div', { className: 'rug' }, ...lines3(d, group))); }
};

// ---------- photo wall: photos swinging from the mobile ----------
const TOYS = ['<path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#F8D57E" stroke="#F8D57E" stroke-width="4" stroke-linejoin="round"/>', '<path d="M11 31a8 8 0 0 1-1-16 11 11 0 0 1 21-2 9 9 0 0 1 0 18z" fill="#fff"/>', '<path d="M26 4a16 16 0 1 0 10 24A15 15 0 0 1 26 4z" fill="#F9CFA9"/>', '<path d="M20 36C-6 18 8 0 20 11 32 0 46 18 20 36z" fill="#F5B5B8"/>'];
export function wall(photos, card) {
  const n = innerWidth > 640 ? 3 : 2, cols = Array.from({ length: n }, (_, i) => ({ el: make('div'), h: i % 2 * .2 }));
  photos.forEach((p, i) => { const c = cols.reduce((a, b) => b.h < a.h - .01 ? b : a), f = card(p); c.h += p.h / p.w + .4; f.insertAdjacentHTML('afterbegin', `<svg class="toy" viewBox="0 0 40 40" aria-hidden="true">${TOYS[i % 4]}</svg>`); c.el.append(f); });
  return cols.map(c => c.el);
}

// ---------- gift registry: a piggy bank for each account ----------
const PIG = '<svg viewBox="0 0 120 96" aria-hidden="true"><circle class="coin" cx="58" cy="12" r="10"/><path class="pig" d="M22 50c0-20 18-32 40-32 8 0 14 1 20 4l12-8 1 15c5 4 8 9 9 14h8v18h-9c-3 6-8 10-13 13v14H76v-9c-9 2-19 2-28 0v9H34V74c-8-6-12-14-12-24z"/><path class="tail" d="M22 48c-10 2-14-8-8-12s10 4 3 6"/><path class="slot" d="M48 26h20"/><circle class="eye" cx="88" cy="42" r="3.4"/><circle class="cheek" cx="80" cy="53" r="5"/></svg>';
export function gifts(items, tabs, box) { [...tabs.children].forEach(b => b.insertAdjacentHTML('afterbegin', PIG)); return make('div', { className: 'bank' }, tabs, box); }
