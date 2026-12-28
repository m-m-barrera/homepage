// The Polaroid collection. A camera that prints your date, a card shaped like an instant photo, the front of the camera,
// a photo that develops into your table, prints taped to the wall, boxes of film and a pile that grows with every photo.
import { mix, words, dot, ring, star, heart, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, sheet, middle, shape, smooth, shadow } from './thanks.js';
import { code } from './print.js';
import { C, spot, slab, path, turn, svg, pane, story, tablecard, finder, tabbed, saving, invite, signed, begging, hung, found, box } from './set.js';

const RUST = P.me, INK = P.ink, WHITE = '#FFFEFA', DARK = '#2F2B29', STRIPES = ['#D9483B', '#EE8434', '#F3C04B', '#6FA66A', '#4A8DB7'], hand = { family: P.display, weight: 700 };

// ---------- drawings ----------
const desk = (x, w, h) => { x.fillStyle = P.bg; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(122,90,60,.07)'; for (let i = 0; i < 9; i++) x.fillRect(0, h * i / 9, w, h / 18); };
const rainbow = (x, l, t, w, h) => STRIPES.forEach((c, i) => { x.fillStyle = c; x.fillRect(l + i * w / 5, t, w / 5 + .5, h); });
// an empty print: w by h with a picture a by b in it, around the middle
const print0 = (x, w, h, a, b, u = 1) => { slab(x, -w / 2, -h / 2, w, h, 8 * u, WHITE); if (a) { x.fillStyle = DARK; x.fillRect(-a / 2, -h / 2 + (w - a) / 2, a, b); } };
const tape = (x, w, c = 'rgba(243,192,75,.75)') => { x.fillStyle = c; x.fillRect(-w / 2, -w * .14, w, w * .28); x.fillStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 5; i++) x.fillRect(-w / 2 + i * w / 5, -w * .14, w * .05, w * .28); };
// the camera, s wide, around the middle; flash goes from 0 to 1
function camera(x, s, flash = 0) { slab(x, -s * .5, -s * .3, s, s * .62, s * .08, '#F4EEE1'); path(x, [[-s * .4, -s * .3], [-s * .32, -s * .46], [s * .32, -s * .46], [s * .4, -s * .3]], '#F4EEE1'); slab(x, -s * .5, s * .18, s, s * .14, s * .04, DARK); slab(x, -s * .38, s * .235, s * .76, s * .028, s * .014, '#0E0C0B'); rainbow(x, -s * .07, -s * .46, s * .14, s * .64); dot(x, s * .235, DARK); ring(x, s * .235, '#4B4541', s * .03); dot(x, s * .15, '#14110F'); dot(x, s * .1, '#2E4A5E'); at(x, -s * .05, -s * .05, 0, 1, () => dot(x, s * .03, 'rgba(255,255,255,.8)')); slab(x, s * .27, -s * .4, s * .16, s * .12, s * .02, mix('#D8D2C4', '#FFFFFF', flash)); slab(x, -s * .42, -s * .4, s * .13, s * .11, s * .02, DARK); at(x, -s * .37, s * .06, 0, 1, () => dot(x, s * .045, '#D9483B')); if (flash > 0) at(x, s * .35, -s * .34, 0, 1, () => { x.save(); x.globalAlpha = flash * .8; star(x, s * .5, '#FFFFFF', 12, .25); x.restore(); }); }
// how a picture looks while it develops: 0 is dark, 1 is clear
const develop = (x, l, t, w, h, a) => { if (a >= 1) return; x.fillStyle = `rgba(58,48,42,${(1 - a) * .96})`; x.fillRect(l, t, w, h); };

// ---------- save the date: it's printing ----------
export const save = saving({
  behind: desk, hot: RUST, ...hand, name: 180, date: 138, from: 3.6, top: 830, room: 700, max: 660, with: { top: 1170, room: 520, look: { name: 138, date: 112 } },
  scene(x, t, photo, say) { const f = Math.max(0, 1 - Math.abs(t - 1.1) / .25), out = smooth((t - 1.4) / 1.6), dev = smooth((t - 3) / 1.8); x.save(); x.beginPath(); x.rect(0, 590, W, H); x.clip(); at(x, C, 1240 - (1 - out) * 1180, Math.sin(t * 13) * .012 * clamp((t - 3) / .2) * clamp((4.6 - t) / .4), 1, () => { shadow(x, 840, 1240, .2); print0(x, 840, 1240); if (photo) { const [a, b] = shape(photo, 740, 500); at(x, 0, -330, 0, 1, () => { pane(x, a, b, 0, photo); develop(x, -a / 2, -b / 2, a, b, dev); }); } else { const g = x.createLinearGradient(0, -570, 0, 380); g.addColorStop(0, '#FBE7C8'); g.addColorStop(1, '#F6CDB2'); x.fillStyle = g; x.fillRect(-370, -570, 740, 950); at(x, 0, -460, 0, 1, () => heart(x, 40, RUST)); develop(x, -370, -570, 740, 950, dev); } }); say(); x.restore(); at(x, C, 400, f * .02, 1, () => camera(x, 760, f)); if (f > .6) { x.fillStyle = `rgba(255,255,255,${(f - .6) * 1.6})`; x.fillRect(0, 0, W, H); } if (photo) return; at(x, C, 1770, 0, 1, () => { x.save(); x.globalAlpha = dev; words(x, 'Don’t shake it!', { cx: 0, y: 0, size: 76, ...hand, colour: INK, max: 640 }); x.restore(); }); }
});

// ---------- ninong and ninang: a print with a note on it ----------
export const ask = begging({
  behind: desk, hot: RUST, ...hand, size: 220, pad: 34, panel(x, w, h) { shadow(x, w, h, .2); print0(x, w, h); slab(x, -w / 2 + 50, -h / 2 + 50, w - 100, h - 170, 0, '#FBE7C8'); at(x, 0, -h / 2, -.04, 1, () => tape(x, 300)); rainbow(x, -90, h / 2 - 84, 180, 34); },
  frame(x, w, h) { slab(x, -w / 2, -h / 2, w, h, 8, WHITE); at(x, 0, -h / 2, .03, 1, () => tape(x, 230)); }, prop(x, t) { at(x, 0, 40, Math.sin(t * 1.4) * .03, 1, () => camera(x, 720, Math.max(0, Math.sin(t * 2.4) * 4 - 3))); }
});

// ---------- thank-you: the pile grows ----------
export const thanks = story('pile', 'A pile of prints', 'Every photo lands on the table and stays there, until the whole day is in one pile. Made for Instant Film.', {
  look: { weight: 700, w: 700, name: 150, wide: 760 }, words: { colour: RUST, ...hand, size: 170, y: 860 }, last: { y: 900, hot: RUST, soft: P.mute }, hello(x) { at(x, C, 900, -.03, 1, () => { shadow(x, 900, 560, .2); print0(x, 900, 560); at(x, 0, -280, 0, 1, () => tape(x, 280)); }); }, close(x, s) { at(x, C, 960, .02, s, () => { shadow(x, 900, 1140, .25); print0(x, 900, 1140); at(x, 0, -570, 0, 1, () => tape(x, 280)); rainbow(x, -90, 490, 180, 30); }); },
  scene(photos, T) { const cards = photos.map(p => { const [a, b] = shape(p, 700, 860); return sheet(a + 70, b + 175, (x, w, h) => { x.fillStyle = WHITE; x.fillRect(0, 0, w, h); at(x, w / 2, 35 + b / 2, 0, 1, () => pane(x, a, b, 0, p)); }); }), still = sheet(W, H, x => desk(x, W, H)); return (x, t) => { x.drawImage(still, 0, 0); cards.forEach((c, i) => { const s = turn(t, T, i); if (s < 0 || turn(t, T, i + 7) > 0) return; const p = clamp(s / .55), q = 1 - (1 - p) ** 3, side = i % 2 ? 1 : -1; x.save(); x.globalAlpha = clamp(p * 4); at(x, C + (spot(i, 3.1) - .5) * 130 + side * (1 - q) * 700, 920 + (spot(i, 7.3) - .5) * 200 + (1 - q) * 900, (spot(i, 5.9) - .5) * .3 + side * (1 - q) * 1.2, 1 + (1 - q) * .3, () => { shadow(x, c.width, c.height, .22); middle(x, c); develop(x, -c.width / 2 + 35, -c.height / 2 + 35, c.width - 70, c.height - 175, clamp(s / .8 + .3)); }); x.restore(); }); }; }
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { const u = w / 1080; x.fillStyle = WHITE; x.fillRect(0, 0, w, h); const g = x.createLinearGradient(0, 0, 0, h * .7); g.addColorStop(0, '#FBE7C8'); g.addColorStop(1, '#F6CDB2'); x.fillStyle = g; x.fillRect(w * .07, w * .07, w * .86, h * .625); rainbow(x, w * .4, w * .07, w * .2, h * .055); invite(x, w, h, links, { hot: RUST, ...hand, size: .17, top: .125, room: .53, max: .74, y: .722, q: .25 }); },
  sign(x, w, h, links) {   // the front of the camera
    const u = w / 1080; x.fillStyle = '#F4EEE1'; x.fillRect(0, 0, w, h); rainbow(x, w * .42, 0, w * .16, h * .7); slab(x, w * .07, h * .035, w * .2, h * .075, 14 * u, DARK); slab(x, w * .73, h * .035, w * .2, h * .075, 14 * u, '#FFFFFF', '#CFC7B6', 6 * u); at(x, w * .17, h * .0725, 0, u, () => dot(x, 26, '#4A8DB7')); at(x, w / 2, h * .365, 0, u, () => { dot(x, 470, DARK); ring(x, 446, '#5A534E', 8); dot(x, 410, '#FFFDF6'); ring(x, 410, '#8D8378', 10); }); x.fillStyle = DARK; x.fillRect(0, h * .655, w, h * .345); slab(x, w * .07, h * .672, w * .86, h * .014, 10 * u, '#0E0C0B'); signed(x, w, h, links, { hot: RUST, ...hand, size: .17, top: .185, room: .36, max: .56, box: [.09, .7, .82], q: .27, head: .078, paint: (l, t, a, b) => slab(x, l, t, a, b, 8 * u, WHITE) }); at(x, w * .13, h * .6, 0, u, () => { dot(x, 40, '#D9483B'); ring(x, 40, '#A3312A', 6); }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; desk(x, w, h); slab(x, w * .07, h * .05, w * .86, h * .9, 10 * u, WHITE); slab(x, w * .13, h * .09, w * .74, h * .61, 0, '#FBE7C8'); at(x, w / 2, h * .05, 0, u, () => tape(x, 260)); tablecard(x, w, h, url, head, hint, { hot: RUST, ...hand, top: .185, code: .25, q: .46, foot: .77, max: .68 }); }
};

// ---------- seat finder: it develops ----------
const cam = () => svg('pic cam', '<svg viewBox="0 0 280 210"><path class="cb" d="M40 60L64 24H216L240 60Q262 60 262 82V178Q262 192 248 192H32Q18 192 18 178V82Q18 60 40 60Z"/><path class="r1" d="M118 24h9v140h-9Z"/><path class="r2" d="M127 24h9v140h-9Z"/><path class="r3" d="M136 24h9v140h-9Z"/><path class="r4" d="M145 24h9v140h-9Z"/><path class="r5" d="M154 24h9v140h-9Z"/><path class="cd2" d="M18 162H262V178Q262 192 248 192H32Q18 192 18 178Z"/><circle class="cd2" cx="140" cy="102" r="50"/><circle class="gl" cx="140" cy="102" r="26"/><rect class="fsh" x="198" y="38" width="36" height="24" rx="4"/><circle class="r1" cx="46" cy="132" r="10"/></svg>');
export const seat = finder(cam, found('instant', n => `Smile, ${n}!`, (table, rest) => [box('slot'), box('print', box('pictured', ...table), ...rest)], 'In the frame with'));

// ---------- photo wall: taped up ----------
export const wall = hung('taped', i => `<i class="washi t${i % 5}"></i>`, .75);

// ---------- gift registry: boxes of film ----------
export const gifts = tabbed('film', () => '<g class="bx"><path class="fa" d="M24 34L60 20L96 34V90L60 104L24 90Z"/><path class="fb" d="M60 48L96 34V90L60 104Z"/><path class="fc" d="M24 34L60 20L96 34L60 48Z"/><path class="r1" d="M24 58L60 72V78L24 64Z"/><path class="r2" d="M24 64L60 78V84L24 70Z"/><path class="r3" d="M24 70L60 84V90L24 76Z"/><path class="fb2" d="M36 47l12 5v10l-12-5Z"/></g>');
