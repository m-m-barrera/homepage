// The Royal ball collection. A clock that strikes twelve, a golden carriage, the palace doors, a glass slipper,
// photos on royal banners, a row of crowns and a waltz.
import { K, make } from './lib.js';
import { mix, words, dot, ring, star, ease, clamp } from './art.js';
import { W, H, P, cover } from './video.js';
import { at, sheet, middle, shape, smooth } from './thanks.js';
import { code } from './print.js';
import { wrap } from './ninong.js';
import { C, TAU, whom, spot, put, slab, path, stack, inviting, welcoming, reply, scan, POINT, line, seated, lines3, turn, beside, columns, svg, round, story, tablecard, finder, place, tabbed } from './set.js';

const NAVY = P.bg, GOLD = P.me, PEARL = '#F6EFDF', SKY = '#3C57A6', PINK = '#E7B7C4', royal = { family: P.display, weight: 500 };

// ---------- drawings ----------
const night = (x, w, h) => { const g = x.createRadialGradient(w / 2, h * .36, 0, w / 2, h * .36, h * .7); g.addColorStop(0, mix(NAVY, SKY, .75)); g.addColorStop(1, mix(NAVY, '#050A1E', .35)); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) at(x, spot(i, 3.1) * w, spot(i, 7.7) * h, 0, w / 1080, () => dot(x, 1.5 + spot(i, 5) * 3, 'rgba(246,239,223,.5)')); };
const gilt = (x, a, b) => { const g = x.createLinearGradient(a, 0, b, 0); g.addColorStop(0, mix(GOLD, '#5A3B08', .35)); g.addColorStop(.35, mix(GOLD, '#FFFFFF', .5)); g.addColorStop(.6, GOLD); g.addColorStop(1, mix(GOLD, '#5A3B08', .35)); return g; };
function twinkle(x, a, b, r, s = 1) { at(x, a, b, 0, s, () => star(x, r, '#FFF6DA', 4, .16)); }
function crown(x, w, fill = GOLD, gems = PINK) { x.fillStyle = fill; x.beginPath(); x.moveTo(-w / 2, 0); x.lineTo(-w * .56, -w * .42); x.lineTo(-w * .27, -w * .2); x.lineTo(0, -w * .58); x.lineTo(w * .27, -w * .2); x.lineTo(w * .56, -w * .42); x.lineTo(w / 2, 0); x.closePath(); x.fill(); x.fillRect(-w / 2, w * .03, w, w * .1); for (const [a, b, r] of [[-.56, -.44, .05], [0, -.61, .06], [.56, -.44, .05]]) at(x, a * w, b * w, 0, 1, () => dot(x, r * w, PEARL)); for (const a of [-.28, 0, .28]) at(x, a * w, -w * .07, 0, 1, () => dot(x, w * .04, gems)); }
function dial(x, r) { ring(x, r, gilt(x, -r, r), r * .07); ring(x, r * .9, 'rgba(230,200,120,.5)', r * .008); for (let i = 0; i < 60; i++) { x.save(); x.rotate(i * TAU / 60); x.fillStyle = GOLD; x.fillRect(-r * .005, -r * .9, r * (i % 5 ? .008 : .016), r * (i % 5 ? .025 : .05)); x.restore(); } 'XII I II III IV V VI VII VIII IX X XI'.split(' ').forEach((n, i) => { const a = i * TAU / 12 - Math.PI / 2; words(x, n, { cx: Math.cos(a) * r * .78, y: Math.sin(a) * r * .78 + r * .045, size: r * .125, ...royal, colour: GOLD, max: r }); }); }
const hand = (x, a, len, wide) => at(x, 0, 0, a, 1, () => { path(x, [[-wide, 0], [-wide * .6, -len * .7], [-wide * 1.8, -len * .74], [0, -len], [wide * 1.8, -len * .74], [wide * .6, -len * .7], [wide, 0], [0, len * .14]], PEARL); });
function chandelier(x, u, on = 1) { x.strokeStyle = GOLD; x.lineCap = 'round'; x.lineWidth = 7 * u; x.beginPath(); x.moveTo(0, -600 * u); x.lineTo(0, 0); for (const k of [-1, 1]) for (const [a, b] of [[270, -70], [150, -110]]) { x.moveTo(0, 60 * u); x.quadraticCurveTo(k * a * u, 90 * u, k * a * u, b * .3 * u); } x.stroke(); at(x, 0, 50 * u, 0, u, () => dot(x, 30, GOLD)); for (const a of [-270, -150, 0, 150, 270]) at(x, a * u, a ? -30 * u * (Math.abs(a) > 200 ? .7 : 1.1) : 0, 0, u, () => { x.fillStyle = PEARL; x.fillRect(-10, -62, 20, 60); const g = x.createRadialGradient(0, -84, 4, 0, -84, 100); g.addColorStop(0, `rgba(255,226,150,${.75 * on})`); g.addColorStop(1, 'rgba(255,226,150,0)'); x.fillStyle = g; x.fillRect(-100, -184, 200, 200); x.fillStyle = '#FFE9A8'; x.beginPath(); x.ellipse(0, -80, 9, 19, 0, 0, TAU); x.fill(); }); for (let i = -4; i < 5; i++) at(x, i * 58 * u, (92 - Math.abs(i) * 8) * u, 0, u, () => path(x, [[0, -14], [9, 6], [0, 26], [-9, 6]], 'rgba(214,228,255,.85)')); }

// ---------- save the date: at the stroke of twelve ----------
export function save(photo) {
  const sky = sheet(W, H, x => night(x, W, H)), cy = photo ? 1130 : 900, R = photo ? 470 : 500, face = sheet(1100, 1100, x => at(x, 550, 550, 0, 1, () => { dot(x, R, 'rgba(12,20,56,.55)'); dial(x, R); }));
  return {
    seconds: 15, music: 15, poster: 11, still: 11, draw(x, t) {
      const strike = 3.6, p = ease(t / strike), gone = smooth((t - strike - .5) / .7), a = d => ease((t - d) / .8), beat = t > strike ? Math.exp(-(t - strike) * 5) : 0; x.drawImage(sky, 0, 0);
      at(x, C, cy, 0, 1 + beat * .05, () => middle(x, face)); if (gone < 1) { x.save(); x.globalAlpha = 1 - gone; put(x, t < strike ? 'It’s almost midnight' : 'Save the date', photo ? 330 : 260, 76, { ...royal, colour: GOLD, alpha: ease(t / .6) * (1 - gone) }); x.globalAlpha = 1 - gone; at(x, C, cy, 0, 1, () => { hand(x, -(1 - p) * TAU * .25, R * .46, 15); hand(x, -(1 - p) * TAU * 3, R * .66, 10); dot(x, 26, GOLD); }); x.restore(); }
      if (t > strike) for (let i = 0; i < 46; i++) { const s = t - strike - spot(i, 1.7) * .3; if (s < 0) continue; const an = i * 2.4, d = (R + 60) * (1 - Math.exp(-s * 2.4)) + s * 26 * spot(i, 9), al = clamp(2.6 - s * .5); if (al > 0) { x.save(); x.globalAlpha = al * (.55 + .45 * Math.sin(t * 5 + i)); twinkle(x, C + Math.cos(an) * d, cy + Math.sin(an) * d * 1.25, 16 + i % 4 * 9); x.restore(); } }
      if (gone > 0) {
        if (photo) { x.save(); x.globalAlpha = a(4.4); at(x, C, 420, 0, 1, () => { dot(x, 205, GOLD); }); x.restore(); if (t > 4.8) at(x, C, 420, 0, 1, () => { round(x, 190, photo); at(x, 0, -196, 0, 1, () => crown(x, 170)); }); }
        stack(x, [{ text: 'Save the date', size: 50, colour: GOLD, ...royal }, { text: whom(), name: 1, size: 118, colour: PEARL, ...royal, lead: 1.1 }, { text: K.words.video, size: 46, colour: P.mute }, { text: K.dateLong, size: 76, colour: GOLD, ...royal }, { text: K.day, size: 42, colour: PEARL }], { top: cy - R * .56, room: R * 1.12, max: R * 1.22, centre: 1, alpha: i => a(4.6 + i * .35) });
        stack(x, [{ text: K.place || 'Venue to follow', size: 58, weight: 700, wrap: 1, colour: PEARL }, { text: 'Formal invitation to follow', size: 42, colour: P.mute }], { top: photo ? 1650 : 1470, room: 170, alpha: i => a(6.6 + i * .3) });
      }
    }
  };
}

const shade = x => { const g = x.createRadialGradient(C, 1000, 100, C, 1000, 760); g.addColorStop(0, 'rgba(10,18,50,.8)'); g.addColorStop(1, 'rgba(10,18,50,0)'); x.fillStyle = g; x.fillRect(0, 200, W, 1600); };

// ---------- thank-you: the last waltz ----------
export const thanks = story('waltz', 'Waltz', 'Your photos twirl across the ballroom floor, one dance each. Made for Royal ball.', {
  look: { weight: 500, w: 760, name: 96, wide: 820 }, words: { colour: GOLD, size: 92, ...royal, ink: PEARL, y: 960, max: 860 }, last: { y: 1010, ink: PEARL, hot: GOLD, soft: P.mute },
  hello(x) { shade(x); }, close(x) { shade(x); },
  scene(photos, T) {
    const hall = sheet(W, H, x => { night(x, W, H); for (const a of [40, 300, 560, 820]) { x.fillStyle = 'rgba(92,118,190,.28)'; x.beginPath(); x.moveTo(a, 1240); x.lineTo(a, 560); x.arc(a + 110, 560, 110, Math.PI, 0); x.lineTo(a + 220, 1240); x.fill(); x.strokeStyle = 'rgba(217,180,91,.45)'; x.lineWidth = 5; x.stroke(); x.beginPath(); x.moveTo(a + 110, 450); x.lineTo(a + 110, 1240); x.moveTo(a, 760); x.lineTo(a + 220, 760); x.moveTo(a, 1000); x.lineTo(a + 220, 1000); x.stroke(); } for (let r = 0; r < 9; r++) { const y1 = 1240 + 680 * (r / 9) ** 1.7, y2 = 1240 + 680 * ((r + 1) / 9) ** 1.7, s1 = .5 + (y1 - 1240) / 680, s2 = .5 + (y2 - 1240) / 680; for (let k = -7; k < 7; k++) path(x, [[C + k * 170 * s1, y1], [C + (k + 1) * 170 * s1, y1], [C + (k + 1) * 170 * s2, y2], [C + k * 170 * s2, y2]], (k + r) % 2 ? '#24366F' : '#31478A'); } });
    const cards = photos.map(p => { const [a, b] = shape(p, 720, 920); return sheet(a + 70, b + 70, (x, w, h) => { x.fillStyle = gilt(x, 0, w); x.fillRect(0, 0, w, h); x.fillStyle = NAVY; x.fillRect(20, 20, w - 40, h - 40); cover(x, p, 1, 1, [35, 35, a, b]); }); }), rear = sheet(720, 960, (x, w, h) => { x.fillStyle = gilt(x, 0, w); x.fillRect(0, 0, w, h); x.fillStyle = NAVY; x.fillRect(20, 20, w - 40, h - 40); at(x, w / 2, h / 2 + 60, 0, 1, () => crown(x, 260)); });
    return (x, t) => {
      x.drawImage(hall, 0, 0); at(x, C, 190, Math.sin(t * .8) * .015, 1, () => chandelier(x, 1.15, .85 + .15 * Math.sin(t * 4)));
      photos.forEach((_, i) => { const s = turn(t, T, i), to = T.each; if (s < -.5 || s > to + .1) return; const come = smooth((s + .5) / 1), go = smooth((s - to + .5) / .6), spin = (1 - come) * TAU + go * Math.PI, dir = i % 2 ? 1 : -1, px = C + dir * (1 - come) * 620 - dir * go * 700, py = 950 - Math.sin(come * Math.PI) * 70, k = Math.cos(spin), size = .5 + come * .5 - go * .4; x.save(); x.globalAlpha = clamp((s + .5) * 5) * (1 - clamp((go - .6) * 2.5)); x.fillStyle = 'rgba(5,10,30,.4)'; x.beginPath(); x.ellipse(px, 1540, 330 * size, 40 * size, 0, 0, TAU); x.fill(); at(x, px, py + Math.sin(t * 2.2) * 10, Math.sin(t * 1.1) * .015, k * size, () => middle(x, k < 0 ? rear : cards[i]), size); x.restore(); });
      for (let i = 0; i < 26; i++) { const y = (spot(i, 3.3) * 1900 + t * (24 + i % 5 * 9)) % 1900; x.save(); x.globalAlpha = .35 + .35 * Math.sin(t * 3 + i * 2); twinkle(x, spot(i, 8.9) * W, y, 9 + i % 3 * 6); x.restore(); }
    };
  }
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) {   // a golden carriage
    const u = w / 1080, c = w / 2, r = w * .42, cy = h * .37, q = w * .235, o = { links }; night(x, w, h); x.strokeStyle = gilt(x, w * .06, w * .94); x.lineCap = 'round'; const [a, b] = [r * 1.02, h * .3];
    x.lineWidth = 6 * u; for (const k of [.45, .8]) { x.globalAlpha = .28; x.beginPath(); x.ellipse(c, cy, a * k, b, 0, 0, TAU); x.stroke(); } x.globalAlpha = 1; x.fillStyle = 'rgba(12,20,56,.62)'; x.beginPath(); x.ellipse(c, cy, a, b, 0, 0, TAU); x.fill(); x.lineWidth = 14 * u; x.stroke(); at(x, c, cy - b - 6 * u, 0, u, () => crown(x, 170));
    for (const k of [-1, 1]) { x.lineWidth = 9 * u; x.beginPath(); x.moveTo(c + k * a * .72, cy + b * .7); x.bezierCurveTo(c + k * a * 1.25, cy + b * .8, c + k * a * 1.2, cy + b * .35, c + k * a * 1.02, cy + b * .45); x.stroke(); at(x, c + k * w * .325, h * .805, 0, u, () => { ring(x, 132, GOLD, 13); ring(x, 100, GOLD, 4); for (let i = 0; i < 10; i++) { x.save(); x.rotate(i * TAU / 10); x.fillStyle = GOLD; x.fillRect(-4, 0, 8, 130); x.restore(); } dot(x, 26, PEARL); }); }
    stack(x, inviting(w, { hot: GOLD, ink: PEARL, soft: P.mute, ...royal, size: .098, lead: 1.12 }), { cx: c, top: cy - b * .74, room: b * 1.46, max: w * .62, centre: 1 }); code(x, o.links.rsvp, c, h * .715, q); words(x, reply(), { cx: c, y: h * .715 + q + w * .06, size: w * .036, family: P.body, weight: 700, colour: GOLD, max: w * .8 });
  },
  sign(x, w, h, links) {   // the palace doors
    const u = w / 1080, c = w / 2, { url, says } = scan(links), stone = '#E9E0CB', roof = SKY; night(x, w, h); for (const k of [-1, 1]) for (const [a, wd, top] of [[.42, .15, .2], [.27, .11, .11]]) { const l = c + k * w * a - w * wd / 2; x.fillStyle = mix(stone, NAVY, a > .3 ? .12 : .3); x.fillRect(l, h * top, w * wd, h); path(x, [[l - 14 * u, h * top], [l + w * wd / 2, h * (top - .1)], [l + w * wd + 14 * u, h * top]], roof); at(x, l + w * wd / 2, h * (top - .1), 0, u, () => { x.fillStyle = GOLD; x.fillRect(-3, -60, 6, 62); path(x, [[3, -60], [70, -44], [3, -26]], PINK); }); for (const y of [.07, .2, .33]) { x.fillStyle = '#FFE3A0'; x.beginPath(); x.arc(l + w * wd / 2, h * (top + y), w * .02, Math.PI, 0); x.rect(l + w * wd / 2 - w * .02, h * (top + y), w * .04, h * .035); x.fill(); } }
    x.fillStyle = stone; x.beginPath(); x.moveTo(w * .1, h); x.lineTo(w * .1, h * .3); x.arc(c, h * .3, w * .4, Math.PI, 0); x.lineTo(w * .9, h); x.fill(); x.fillStyle = '#16234C'; x.beginPath(); x.moveTo(w * .15, h * .685); x.lineTo(w * .15, h * .305); x.arc(c, h * .305, w * .35, Math.PI, 0); x.lineTo(w * .85, h * .685); x.closePath(); x.fill(); x.strokeStyle = GOLD; x.lineWidth = 9 * u; x.stroke(); at(x, c, h * .17, 0, u, () => crown(x, 190)); stack(x, welcoming(w, { hot: GOLD, ink: PEARL, soft: P.mute, ...royal, size: .115, lead: 1.12 }), { cx: c, top: h * .21, room: h * .43, max: w * .6, centre: 1 });
    for (let i = 0; i < 4; i++) { x.fillStyle = mix(stone, NAVY, .1 + i * .07); x.fillRect(w * (.1 - i * .035), h * (.93 + i * .018), w * (.8 + i * .07), h * .02); } const q = w * .24; slab(x, w * .14, h * .71, w * .72, q + w * .06, 20 * u, '#FFFFFF', GOLD, 7 * u); beside(x, { url, head: says, hint: POINT, l: w * .17, t: h * .71 + w * .03, w: w * .66, q, size: w * .046, hot: '#24407E', ink: '#2B2A33', family: P.display });
  },
  four(x, w, h, url, head, hint) { const u = w / 1080; night(x, w, h); slab(x, w * .07, h * .05, w * .86, h * .9, 24 * u, null, GOLD, 8 * u); at(x, w / 2, h * .16, 0, u, () => crown(x, 190)); tablecard(x, w, h, url, head, hint, { hot: GOLD, ink: PEARL, top: .235, code: .335, q: .44, foot: .82, weight: 500 }); }
};

// ---------- seat finder: if the shoe fits ----------
const SHOE = '<path class="cushion" d="M20 150Q34 122 170 122T320 150Q336 184 306 188Q170 176 34 188Q4 184 20 150Z"/><path class="tassel" d="M20 160v24M320 160v24"/><path class="glass" d="M66 118C74 70 92 44 108 40C120 38 124 50 134 62C160 92 204 98 256 104Q278 107 276 118Q274 124 250 124H190C150 122 128 104 108 84C100 92 92 108 88 124H72Q65 124 66 118Z"/><path class="shine" d="M112 56C134 88 176 102 236 108M80 110Q86 82 98 68"/><path class="bow" d="M206 92q-22-18-24 0 2 14 24 4 20 12 24-4 0-18-24 0Z"/>';
const shoe = () => svg('pic slipper', `<svg viewBox="0 0 340 200">${SHOE}${[[60, 40], [150, 24], [240, 60], [300, 100], [40, 96]].map(([a, b], i) => `<path class="tw" style="--i:${i};transform-origin:${a}px ${b}px" d="M${a} ${b - 14}l3 11 11 3-11 3-3 11-3-11-11-3 11-3Z"/>`).join('')}</svg>`);
export const seat = finder(shoe, d => { const { group } = seated(d, 'Dancing with'); return make('div', { className: 'answer fits' }, line(`It fits, ${d.name}!`, 'hail'), shoe(), make('div', { className: 'velvet' }, ...place(d), ...lines3(d, group))); });

// ---------- photo wall: royal banners ----------
export const wall = (photos, card) => columns(photos, card, (m, i, p, f) => { f.classList.add('banner'); }, .55);

// ---------- gift registry: the crown jewels ----------
const CROWNS = ['<path class="gold" d="M20 74L14 30L40 52L60 18L80 52L106 30L100 74Z"/><path class="band" d="M20 78H100V90H20Z"/><circle class="gem" cx="60" cy="60" r="6"/><circle class="gem" cx="38" cy="64" r="4"/><circle class="gem" cx="82" cy="64" r="4"/>', '<path class="gold" d="M14 84Q18 44 60 20Q102 44 106 84Q60 66 14 84Z"/><path class="hole" d="M34 68Q40 50 60 38Q80 50 86 68Q60 58 34 68Z"/><circle class="gem" cx="60" cy="30" r="6"/><circle class="gem" cx="30" cy="62" r="4"/><circle class="gem" cx="90" cy="62" r="4"/>', '<path class="gold" d="M22 74Q10 34 34 34Q52 34 58 62Q58 34 60 26Q62 34 62 62Q68 34 86 34Q110 34 98 74Z"/><path class="band" d="M20 76H100V90H20Z"/><circle class="gem" cx="60" cy="22" r="6"/><circle class="gem" cx="40" cy="83" r="3.500"/><circle class="gem" cx="60" cy="83" r="3.500"/><circle class="gem" cx="80" cy="83" r="3.500"/>'];
export const gifts = tabbed('jewels', i => CROWNS[i % 3] + '<path class="puff" d="M8 100Q60 84 112 100Q60 116 8 100Z"/>');
