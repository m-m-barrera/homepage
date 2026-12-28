// The silver edition collection. A needle that drops on your date, a record sleeve, a hi-fi, a jukebox that plays your table,
// album covers, 45s and a crate of records to flip through.
import { K } from './lib.js';
import { words, dot, ring, ease, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, sheet, shape, smooth, shadow } from './thanks.js';
import { code } from './print.js';
import { C, put, slab, path, turn, svg, round, pane, story, tablecard, finder, tabbed, saving, invite, signed, hung, found, box } from './set.js';

const DARK = P.bg, SILVER = P.me, CREAM = P.ink, WALNUT = '#6B4226', RUST = '#C4552D', GOLD = '#D9A441', TEAL = '#3E7C7B', INK = '#1C1712', serif = { family: P.display, weight: 400 }, side = () => /\d+/.exec(K.words.video)?.[0];

// ---------- drawings ----------
const room = (x, w, h) => { const g = x.createRadialGradient(w / 2, h * .35, 0, w / 2, h * .35, h * .75); g.addColorStop(0, '#3A2C20'); g.addColorStop(1, DARK); x.fillStyle = g; x.fillRect(0, 0, w, h); };
const grain = (x, l, t, w, h, u = 1, c = WALNUT) => { x.fillStyle = c; x.fillRect(l, t, w, h); x.save(); x.beginPath(); x.rect(l, t, w, h); x.clip(); x.strokeStyle = 'rgba(0,0,0,.13)'; x.lineWidth = 4 * u; for (let y = t; y < t + h + 60 * u; y += 26 * u) { x.beginPath(); x.moveTo(l, y); x.bezierCurveTo(l + w * .3, y - 24 * u, l + w * .6, y + 24 * u, l + w, y - 8 * u); x.stroke(); } x.restore(); };
// a record of radius r; label paints its middle
function record(x, r, a = 0, c = RUST, label) { dot(x, r, '#0C0A09'); for (let i = 0; i < 9; i++) ring(x, r * (.5 + i * .054), 'rgba(255,255,255,.07)', r * .006); at(x, 0, 0, -.6, 1, () => { for (const k of [0, Math.PI]) { x.fillStyle = 'rgba(255,255,255,.09)'; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, r * .97, k - .16, k + .16); x.fill(); } }); at(x, 0, 0, a, 1, () => { dot(x, r * .36, c); ring(x, r * .32, 'rgba(255,255,255,.45)', r * .008); label?.(r * .36); }); dot(x, r * .025, DARK); }
const arm = (x, s, a) => at(x, 0, 0, a, s, () => { dot(x, 62, '#8E949E'); dot(x, 40, SILVER); x.strokeStyle = SILVER; x.lineWidth = 17; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 470); x.lineTo(-60, 580); x.stroke(); at(x, -66, 596, .5, 1, () => slab(x, -22, -10, 44, 86, 8, '#5E646E')); });
const waves = (x, l, y, w, n, t, c, tall = 90) => { x.fillStyle = c; const s = w / n; for (let i = 0; i < n; i++) { const h = tall * (.2 + .8 * Math.abs(Math.sin(t * 3 + i * 1.7) * Math.sin(t * 1.9 + i * .6))); x.fillRect(l + i * s + s * .2, y - h, s * .6, h); } };
const cloth = (x, l, t, w, h, u) => { slab(x, l, t, w, h, 20 * u, '#2A211A'); for (let a = l + 16 * u; a < l + w - 8 * u; a += 17 * u) for (let b = t + 16 * u; b < t + h - 8 * u; b += 17 * u) { x.fillStyle = 'rgba(217,164,65,.17)'; x.fillRect(a, b, 5 * u, 5 * u); } };
const cone = (x, r) => { dot(x, r, '#14100D'); ring(x, r, SILVER, r * .05); dot(x, r * .8, '#241C16'); ring(x, r * .58, 'rgba(255,255,255,.08)', r * .03); dot(x, r * .32, '#3B3028'); };

// ---------- save the date: drop the needle ----------
export const save = saving({
  behind(x, w, h) { room(x, w, h); grain(x, 0, 0, w, 1010); slab(x, 40, 40, w - 80, 930, 30, '#2A211A'); dot(x, 0, INK); at(x, 460, 505, 0, 1, () => dot(x, 432, '#3B3028')); for (const [a, c] of [[860, RUST], [940, SILVER]]) at(x, a, 890, 0, 1, () => { dot(x, 28, '#14100D'); dot(x, 20, c); }); },
  hot: SILVER, ...serif, name: 168, date: 118, top: 1090, room: 700, from: 3.4, first: GOLD,
  scene(x, t, photo, say) { const down = smooth((t - 1) / 1.2), a = Math.max(0, t - 2.2) * 1.9; at(x, 460, 505, 0, 1, () => record(x, 410, a, RUST, r => { if (photo) round(x, r * .86, photo); else { words(x, side() || 'Side', { cx: 0, y: r * .02, size: r * .72, ...serif, colour: CREAM, max: r * 1.4 }); words(x, side() ? 'years' : 'A', { cx: 0, y: r * .5, size: r * .3, ...serif, italic: true, colour: CREAM, max: r }); } })); at(x, 920, 190, 0, 1, () => arm(x, 1, .02 + down * .34)); if (t > 2.2) waves(x, 90, 1080, 900, 36, t, 'rgba(201,206,214,.25)', 70 * clamp(t - 2.2)); if (t < 3.4) put(x, 'Now playing…', 1400, 110, { ...serif, italic: true, colour: CREAM, alpha: Math.min(ease((t - .2) / .5), 1 - clamp((t - 2.9) / .4)) }); say(); }
});

// ---------- thank-you: flip through the crate ----------
export const thanks = story('crate', 'The record crate', 'A crate of records, with one of your photos on every sleeve. Flip through them all. Made for The silver edition.', {
  look: { weight: 400, w: 760, name: 116 }, words: { colour: GOLD, ...serif, ink: CREAM, size: 126, y: 820 }, last: { y: 940, hot: SILVER, ink: CREAM, soft: P.mute }, hello(x) { slab(x, 100, 580, 880, 440, 10, '#2A211A', GOLD, 5); }, close(x, s, t) { x.globalAlpha = clamp(s); x.fillStyle = DARK; x.fillRect(0, 0, W, H); at(x, C, 960, t * .8, 1, () => { x.globalAlpha *= .5; record(x, 760, 0, '#2A211A'); }); },
  scene(photos, T) {
    const wallpaper = sheet(W, H, x => room(x, W, H)), box0 = sheet(W, 560, (x, w, h) => { grain(x, 40, 0, 1000, h); x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(40, 0, 1000, 16); slab(x, 390, 130, 300, 90, 45, '#2B1A0F'); words(x, 'Our greatest hits', { cx: C, y: 350, size: 78, ...serif, colour: CREAM, max: 800 }); }), S = 900, tint = [RUST, TEAL, GOLD, '#7C5C86', '#8E949E'], sleeve = photos.map((p, i) => sheet(S, 1040, (x, w, h) => { x.fillStyle = tint[i % 5]; x.fillRect(0, 0, w, h); const [a, b] = shape(p, w - 90, 850); at(x, w / 2, 140 + 425, 0, 1, () => pane(x, a, b, 0, p)); words(x, ['Side A', 'Side B'][i % 2], { cx: 150, y: 92, size: 58, ...serif, colour: i % 5 === 2 || i % 5 === 4 ? INK : CREAM, max: 220 }); words(x, `Track ${i + 1}`, { cx: w - 160, y: 92, size: 58, ...serif, italic: true, colour: i % 5 === 2 || i % 5 === 4 ? INK : CREAM, max: 240 }); }));
    return (x, t) => { x.drawImage(wallpaper, 0, 0); const n = photos.length, i = Math.min(n - 1, Math.floor((t - T.start) / T.each)), rise = v => 380 + v; for (let j = Math.min(n - 1, Math.max(0, i) + 4); j > Math.max(0, i); j--) { const d = j - Math.max(0, i) - (i >= 0 ? smooth((turn(t, T, i) - T.each + .5) / .5) : 0); at(x, C, 1000 - d * 46, 0, 1 - d * .035, () => { x.drawImage(sleeve[j], -S / 2, -520); x.fillStyle = `rgba(28,23,18,${Math.min(.75, d * .3)})`; x.fillRect(-S / 2, -520, S, 1040); }); }
      const top = Math.max(0, i), s = i >= 0 ? turn(t, T, i) : 0, up = i >= 0 ? smooth((s - .1) / .55) : 0, fall = i >= 0 && i < n - 1 ? smooth((s - T.each + .5) / .5) : 0; x.save(); x.globalAlpha = 1 - clamp((fall - .7) / .3); at(x, C, 1000 - up * 60 + fall * 760, 0, 1 + fall * .14, () => { shadow(x, S, 1040, .3); x.drawImage(sleeve[top], -S / 2, -520); }, Math.max(.05, 1 - fall * .75)); x.restore(); x.drawImage(box0, 0, 1440); };
  }
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { const u = w / 1080; room(x, w, h); at(x, w * .5, h * .19, 0, 1, () => record(x, w * .36, .2, RUST, r => { words(x, side() || 'Side', { cx: 0, y: r * .02, size: r * .66, ...serif, colour: CREAM, max: r * 1.4 }); words(x, side() ? 'years' : 'A', { cx: 0, y: r * .46, size: r * .28, ...serif, italic: true, colour: CREAM, max: r }); })); x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(w * .055, h * .273, w * .9, h * .695); x.fillStyle = '#EFE6D8'; x.fillRect(w * .06, h * .28, w * .88, h * .68); for (const [i, c] of [RUST, GOLD, TEAL].entries()) { x.fillStyle = c; x.fillRect(w * .06, h * (.28 + i * .008), w * .88, h * .008); } invite(x, w, h, links, { hot: '#8E3418', ink: INK, soft: '#6B5D4F', ...serif, size: .115, top: .325, room: .38, max: .76, y: .735, q: .24 }); },
  sign(x, w, h, links) {   // a hi-fi
    const u = w / 1080; room(x, w, h); grain(x, w * .04, h * .03, w * .92, h * .94, u); cloth(x, w * .08, h * .055, w * .84, h * .22, u); for (const k of [-1, 1]) at(x, w / 2 + k * w * .25, h * .165, 0, 1, () => cone(x, w * .13)); at(x, w / 2, h * .165, 0, 1, () => cone(x, w * .055)); slab(x, w * .08, h * .3, w * .84, h * .36, 16 * u, '#EFE6D8', GOLD, 7 * u); signed(x, w, h, links, { hot: '#8E3418', ink: INK, soft: '#6B5D4F', ...serif, size: .125, top: .315, room: .33, max: .74, box: [.08, .69, .84], q: .24, head: .054, boxHot: SILVER, boxInk: CREAM, paint: (l, t, a, b) => cloth(x, l, t, a, b, u) }); for (let i = 0; i < 4; i++) at(x, w * (.2 + i * .2), h * .935, 0, u, () => { dot(x, 34, SILVER); x.fillStyle = INK; x.fillRect(-3, -30, 6, 26); }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; x.fillStyle = '#EFE6D8'; x.fillRect(0, 0, w, h); for (const [i, c] of [RUST, GOLD, TEAL].entries()) { x.fillStyle = c; x.fillRect(0, h * i * .014, w, h * .014); } at(x, w / 2, h * .135, 0, 1, () => record(x, w * .105, .3)); tablecard(x, w, h, url, head, hint, { hot: '#8E3418', ink: INK, ...serif, top: .285, code: .355, q: .44 }); }
};

// ---------- seat finder: the jukebox ----------
const juke = () => svg('pic juke', `<svg viewBox="0 0 340 250"><path class="shell" d="M80 250V90a90 90 0 0 1 180 0v160Z"/><path class="tube1" d="M94 250V92a76 76 0 0 1 152 0v158"/><path class="tube2" d="M108 250V94a62 62 0 0 1 124 0v156"/><circle class="disc" cx="170" cy="92" r="42"/><path class="groove" d="M170 60a32 32 0 0 1 32 32M170 124a32 32 0 0 1-32-32"/><circle class="lab" cx="170" cy="92" r="14"/><g class="keys">${Array.from({ length: 12 }, (_, i) => `<rect style="--i:${i}" x="${120 + (i % 6) * 17}" y="${158 + Math.floor(i / 6) * 18}" width="13" height="12" rx="3"/>`).join('')}</g><path class="grill" d="M122 206h96M122 216h96M122 226h96M122 236h96"/></svg>`);
export const seat = finder(juke, found('single', n => `This one’s for ${n}`, (table, rest) => [box('disc45', box('lbl', ...table)), box('title', ...rest)], 'Dancing with'));

// ---------- photo wall: album covers ----------
export const wall = hung('album', () => '<i class="lp"></i>', .55);

// ---------- gift registry: 45s ----------
export const gifts = tabbed('fortyfive', () => '<g class="spin"><circle class="wax" cx="60" cy="54" r="47"/><path class="shine" d="M60 14a40 40 0 0 1 34 19M60 94a40 40 0 0 1-34-19"/><circle class="lb" cx="60" cy="54" r="22"/><path class="hole" d="M60 45a9 9 0 1 1-.1 0M60 39v7M60 62v7M45 54h7M68 54h7"/></g>');
