// The story book collection. A book that opens into a pop-up page, a cover stamped in gold, a shelf of books,
// a library card, an album with photo corners and a story told in chapters.
import { K, make } from './lib.js';
import { mix, words, dot, ring, leaf, heart, ease, clamp } from './art.js';
import { W, H, P, cover, show } from './video.js';
import { at, sheet, middle, shadow, shape, smooth, back, WORDS } from './thanks.js';
import { code, para } from './print.js';
import { C, TAU, whom, spot, put, wash, slab, path, stack, inviting, welcoming, reply, scan, POINT, line, seated, lines3, FIELD, timing, turn, ending } from './set.js';

const GOLD = P.me, INK = P.ink, PAGE = P.head, LEATHER = mix(P.me, '#3A1210', .72), DARK = mix(LEATHER, '#120504', .5), FOIL = '#E3C06A', PALE = '#F8E6B0', LEAF = '#7B8F62', ROSE = '#C4705F', DESK = mix(P.me, '#2A1A0E', .7);
await Promise.all([`italic 500 40px ${P.display}`, `700 40px ${P.display}`].map(f => document.fonts.load(f, 'ABCabc123&').catch(() => {})));
const serif = { family: P.display, weight: 700 }, slant = { family: P.display, italic: true };

// ---------- drawings ----------
function foil(x, l, t, w, h) { const g = x.createLinearGradient(l, t, l + w, t + h); [[0, '#B58A32'], [.25, PALE], [.5, FOIL], [.72, '#FFF3CB'], [1, '#B58A32']].forEach(s => g.addColorStop(...s)); return g; }
function flourish(x, s, c) { for (const d of [-1, 1]) at(x, 0, 0, 0, 1, () => { x.scale(d * s, s); x.strokeStyle = c; x.lineWidth = 5; x.lineCap = 'round'; x.beginPath(); x.moveTo(12, 0); x.bezierCurveTo(60, -50, 120, -30, 110, 6); x.bezierCurveTo(100, 34, 66, 20, 82, 0); x.moveTo(60, -24); x.bezierCurveTo(120, -70, 190, -40, 230, 0); x.stroke(); for (const [a, b, r] of [[150, -44, -.9], [190, -26, -.4], [130, 14, .6]]) at(x, a, b, r, 1, () => leaf(x, 40, 11, c)); }); at(x, 0, 0, Math.PI / 4, s, () => { x.fillStyle = c; x.fillRect(-9, -9, 18, 18); }); }
function binding(x, w, h, u) {   // a leather cover tooled in gold
  wash(x, w, h, mix(LEATHER, '#FFFFFF', .08), LEATHER, DARK); x.save(); x.globalAlpha = .06; for (let i = 0; i < 900; i++) { x.fillStyle = i % 2 ? '#000' : '#FFF'; x.fillRect(spot(i, 12.9) * w, spot(i, 78.2) * h, (2 + i % 5) * u, 2 * u); } x.restore();
  const g = x.createLinearGradient(0, 0, w * .09, 0); g.addColorStop(0, 'rgba(0,0,0,.45)'); g.addColorStop(.7, 'rgba(0,0,0,.15)'); g.addColorStop(.8, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w * .09, h);
  const f = foil(x, 0, 0, w, h), l = w * .13, t = w * .075, bw = w * .8, bh = h - t * 2; x.strokeStyle = f; x.lineWidth = 7 * u; x.strokeRect(l, t, bw, bh); x.lineWidth = 2.5 * u; x.strokeRect(l + 16 * u, t + 16 * u, bw - 32 * u, bh - 32 * u);
  for (const [a, b, r] of [[l, t, 0], [l + bw, t, 1], [l + bw, t + bh, 2], [l, t + bh, 3]]) at(x, a, b, r * Math.PI / 2, u, () => { x.fillStyle = LEATHER; x.fillRect(-8, -8, 74, 74); for (const k of [.15, .5, .78, 1.07, 1.42]) at(x, 26, 26, k, 1, () => leaf(x, k === .78 ? 150 : 96, 15, f)); at(x, 30, 30, 0, 1, () => { dot(x, 20, f); dot(x, 9, LEATHER); }); });
}
function paper(x, w, h, u = 1) { const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, mix(PAGE, GOLD, .32)); g.addColorStop(.09, mix(PAGE, GOLD, .06)); g.addColorStop(1, PAGE); x.fillStyle = g; x.fillRect(0, 0, w, h); x.strokeStyle = mix(P.line, GOLD, .25); x.lineWidth = 2 * u; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(w - (4 + i * 5) * u, 0); x.lineTo(w - (4 + i * 5) * u, h); x.stroke(); } }
function tree(x, s, c, i) { x.save(); x.scale(s, s); x.fillStyle = '#8A6240'; x.fillRect(-10, -120, 20, 120); for (const [a, b, r] of [[0, -230, 78], [-52, -170, 58], [54, -168, 60]]) { x.fillStyle = c; x.beginPath(); x.arc(a, b, r, 0, TAU); x.fill(); } x.fillStyle = 'rgba(255,255,255,.35)'; for (let k = 0; k < 7; k++) { x.beginPath(); x.arc(-50 + spot(k + i, 3.1) * 100, -250 + spot(k + i, 5.7) * 110, 8, 0, TAU); x.fill(); } x.restore(); }
function church(x) { slab(x, -130, -190, 260, 190, 0, '#FBF1DC'); path(x, [[-150, -190], [0, -300], [150, -190]], ROSE); slab(x, -36, -390, 72, 130, 0, '#FBF1DC'); path(x, [[-48, -390], [0, -470], [48, -390]], ROSE); x.strokeStyle = FOIL; x.lineWidth = 8; x.beginPath(); x.moveTo(0, -520); x.lineTo(0, -468); x.moveTo(-16, -502); x.lineTo(16, -502); x.stroke(); x.fillStyle = '#7A4A34'; x.beginPath(); x.moveTo(-34, 0); x.lineTo(-34, -74); x.arc(0, -74, 34, Math.PI, 0); x.lineTo(34, 0); x.fill(); for (const d of [-1, 1]) { x.fillStyle = '#D9B26C'; x.beginPath(); x.moveTo(d * 84 - 17, -60); x.lineTo(d * 84 - 17, -110); x.arc(d * 84, -110, 17, Math.PI, 0); x.lineTo(d * 84 + 17, -60); x.fill(); } }
function house(x) { slab(x, -140, -170, 280, 170, 0, '#F3E0BD'); path(x, [[-166, -166], [-100, -280], [100, -280], [166, -166]], '#8A4F3B'); for (const a of [-84, 84]) { slab(x, a - 34, -136, 68, 66, 4, '#FFF8E4', '#8A6240', 6); } slab(x, -28, -106, 56, 106, 4, LEAF); slab(x, 70, -330, 36, 70, 0, '#8A4F3B'); }
const hill = (x, y, c, d) => { x.fillStyle = c; x.beginPath(); x.moveTo(60, 0); x.lineTo(60, -y * .5); x.quadraticCurveTo(300 + d, -y * 1.4, 560, -y * .7); x.quadraticCurveTo(800 + d, -y * .2, 1020, -y); x.lineTo(1020, 0); x.fill(); x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 5; x.stroke(); };

// ---------- save the date: the book opens and a page pops up ----------
export function save(photo) {
  const front = sheet(960, 1500, (x, w, h) => { binding(x, w, h, w / 1080); stack(x, [{ text: 'The story of', size: 58, colour: PALE, ...slant }, { text: whom(), name: 1, size: 160, colour: FOIL, ...serif }], { cx: w * .53, top: 380, room: 460, max: w * .64, centre: 1 }); at(x, w * .53, 1010, 0, 1, () => flourish(x, 1, FOIL)); });
  const desk = sheet(W, H, x => { wash(x, W, H, mix(DESK, '#000000', .1), DESK, mix(DESK, '#000000', .3)); for (let i = 0; i < 7; i++) { x.fillStyle = `rgba(0,0,0,${i % 2 ? .1 : .04})`; x.fillRect(0, i * 280, W, 276); } });
  const leafed = sheet(960, 1500, (x, w, h) => { paper(x, w, h); at(x, w / 2, 1440, 0, .6, () => flourish(x, 1, GOLD)); });
  const pop = (x, s, d, y, f) => { const k = back((s - d) / .8); if (k > 0) at(x, 0, y, 0, 1, () => { x.save(); x.scale(1, k); f(); x.restore(); }); };
  return {
    seconds: 15, music: 15, poster: 11.5, still: 11.5, draw(x, t) {
      const o = smooth((t - 3) / 1.5), a = d => ease((t - d) / .7), l = 60, top = 210; x.drawImage(desk, 0, 0); x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(l + 14, top + 24, 960, 1500); x.drawImage(leafed, l, top);
      if (o > .4) {
        stack(x, [{ text: 'Save the date', size: 58, colour: GOLD, ...slant }, { text: whom(), name: 1, size: 140, colour: INK, ...serif }, { text: K.words.video, size: 56, colour: P.mute, wrap: 1 }], { top: top + 70, room: 400, max: 800, alpha: n => a(4.6 + n * .25) });
        const s = t - 5.1, base = 1240; x.save(); x.beginPath(); x.rect(l, top + 440, 960, 640); x.clip();
        pop(x, s, 0, base, () => hill(x, 250, mix(LEAF, PAGE, .55), 0)); if (photo) pop(x, s, .3, base - 90, () => { const g = 210; x.save(); x.translate(C, -g - 30); dot(x, g + 22, FOIL); x.beginPath(); x.arc(0, 0, g, 0, TAU); x.clip(); cover(x, photo, 1.03, 1, [-g, -g, g * 2, g * 2]); x.restore(); }); else { pop(x, s, .3, base - 130, () => at(x, 340, 0, 0, .95, () => church(x))); pop(x, s, .55, base - 110, () => at(x, 770, 0, 0, .95, () => house(x))); }
        pop(x, s, .45, base - 70, () => { for (const [p, z, i] of [[150, .8, 0], [560, .9, 1], [955, .85, 2]]) if (!photo || i !== 1) at(x, p, 0, 0, 1, () => tree(x, z, i % 2 ? mix(LEAF, '#000000', .1) : mix(LEAF, FOIL, .3), i)); }); pop(x, s, .7, base, () => hill(x, 110, LEAF, 60)); pop(x, s, .95, base - 26, () => { for (const [p, i] of [[200, 0], [440, 1], [650, 0], [890, 1]]) at(x, p, -40, 0, 1, () => { x.fillStyle = '#5E7048'; x.fillRect(-3, 0, 6, 46); heart(x, 26, i ? ROSE : FOIL); }); }); x.restore();
        const r = back((t - 6.5) / .7); if (r > 0) at(x, C, 1320, 0, r, () => { path(x, [[-470, -50], [470, -50], [430, 10], [470, 70], [-470, 70], [-430, 10]], LEATHER); words(x, K.dateLong, { cx: 0, y: 38, size: 84, ...serif, colour: PALE, max: 780 }); });
        put(x, K.day, 1465, 52, { colour: INK, alpha: a(7.2) }); put(x, K.place || 'Venue to follow', 1540, 58, { weight: 700, alpha: a(7.5) }); if (t > 8) put(x, 'Formal invitation to follow', 1800, 44, { colour: PALE, alpha: a(8) });
      }
      const k = Math.cos(o * Math.PI); if (o < 1) { x.save(); x.translate(l, top); x.transform(k, (1 - Math.abs(k)) * -.12, 0, 1, 0, 0); if (k > 0) x.drawImage(front, 0, 0); else { x.fillStyle = mix(PAGE, GOLD, .2); x.fillRect(0, 0, 960, 1500); } x.restore(); } if (t < 3) put(x, 'Save the date', 1830, 64, { ...slant, colour: PALE, alpha: a(.6) });
    }
  };
}

// ---------- thank-you: chapter by chapter ----------
const COUNT = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty'];
export const thanks = {
  id: 'chapters', name: 'Chapter by chapter', about: 'Your photos are the pages of a story book, and each one is a new chapter. Made for Our story book.', fields: FIELD,
  make(photos, { message }) {
    const T = timing(photos.length, 3.4, 6.2, 2.4), bye = ending(message, { weight: 700, w: 760, wide: 780 }), sheetOf = f => sheet(W, H, x => { paper(x, W, H); f(x); });
    const first = sheetOf(x => { at(x, C, 620, 0, 1.4, () => flourish(x, 1, GOLD)); put(x, WORDS.thanks, 900, 124, { ...serif, colour: INK }); put(x, WORDS.celebrating, 1000, 58, { ...slant, colour: P.mute }); at(x, C, 1190, Math.PI, 1.4, () => flourish(x, 1, GOLD)); });
    const pages = photos.map((img, i) => sheetOf(x => { const [a, b] = shape(img, 830, 1130), y = 960; put(x, 'Chapter ' + (COUNT[i] || i + 1), 250, 84, { ...serif, colour: GOLD }); at(x, C, 320, 0, .55, () => flourish(x, 1, GOLD)); at(x, C, y, 0, 1, () => { shadow(x, a + 36, b + 36); x.fillStyle = '#FFFFFF'; x.fillRect(-a / 2 - 18, -b / 2 - 18, a + 36, b + 36); cover(x, img, 1, 1, [-a / 2, -b / 2, a, b]); for (const [p, q, r] of [[-1, -1, 0], [1, -1, 1], [1, 1, 2], [-1, 1, 3]]) at(x, p * (a / 2 + 28), q * (b / 2 + 28), r * Math.PI / 2, 1, () => path(x, [[0, 0], [104, 0], [0, 104]], LEATHER)); }); put(x, String(i + 1), 1800, 48, { ...slant, colour: P.mute }); }));
    const last = sheetOf(x => { at(x, C, 420, 0, 1.2, () => flourish(x, 1, GOLD)); at(x, C, 1530, Math.PI, 1.2, () => flourish(x, 1, GOLD)); }), all = [first, ...pages, last];
    return {
      seconds: T.seconds, poster: 2, draw(x, t) {
        const s = t < T.start ? 0 : Math.min(all.length - 1, Math.floor((t - T.start) / T.each) + 1), since = s ? t - T.start - (s - 1) * T.each : 9, p = smooth(since / .8); x.drawImage(all[s], 0, 0); if (s === all.length - 1) { bye(x, t - T.last - .6, { y: 960, ink: INK, hot: GOLD }); }
        if (p < 1 && s) {   // the page before folds over to the left
          const k = 1 - p, wide = W * k; const g = x.createLinearGradient(wide, 0, wide + 260, 0); g.addColorStop(0, 'rgba(40,24,8,.38)'); g.addColorStop(1, 'rgba(40,24,8,0)'); x.fillStyle = g; x.fillRect(wide, 0, 260, H); x.drawImage(all[s - 1], 0, 0, W, H, 0, 0, wide, H); const curl = 150 * Math.sin(p * Math.PI), e = x.createLinearGradient(wide - curl, 0, wide, 0); e.addColorStop(0, 'rgba(90,60,20,.0)'); e.addColorStop(.5, 'rgba(90,60,20,.3)'); e.addColorStop(1, 'rgba(255,250,235,.95)'); x.fillStyle = e; x.fillRect(wide - curl, 0, curl, H);
        }
      }
    };
  }
};

// ---------- the printed pieces ----------
const tones = [LEATHER, mix(LEAF, '#16241A', .55), '#7B4A2E', mix(GOLD, '#2B1B06', .25), '#33465A', ROSE, '#8D7A55'];
function shelf(x, l, base, wide, tall, u, seed) { let px = l, i = seed; while (px < l + wide - 34 * u) { const w = Math.min((52 + spot(i, 4.7) * 46) * u, l + wide - px), h = tall * (.72 + spot(i, 8.3) * .26), c = tones[i % 7]; slab(x, px, base - h, w - 3 * u, h, 5 * u, c); x.fillStyle = 'rgba(255,255,255,.1)'; x.fillRect(px + 5 * u, base - h, 7 * u, h); x.fillStyle = FOIL; for (const y of [.1, .14, .82, .86]) x.fillRect(px + 3 * u, base - h + h * y, w - 9 * u, 4 * u); if (w > 70 * u) at(x, px + w / 2, base - h * .55, 0, u * .5, () => { x.rotate(Math.PI / 4); x.fillStyle = FOIL; x.fillRect(-16, -16, 32, 32); }); px += w; i++; } }
export const print = {
  card(x, w, h, links) {   // the cover, with a bookplate
    const u = w / 1080, c = w * .53; binding(x, w, h, u); stack(x, inviting(w, { hot: FOIL, ink: '#FFF6DF', soft: PALE, weight: 700, size: .12 }), { cx: c, top: h * .12, room: h * .47, max: w * .62, centre: 1 }); at(x, c, h * .625, 0, u * .7, () => flourish(x, 1, FOIL));
    const q = w * .25, bw = w * .44, t = h * .665; slab(x, c - bw / 2, t, bw, q + w * .11, 8 * u, PAGE); x.strokeStyle = GOLD; x.lineWidth = 3 * u; x.strokeRect(c - bw / 2 + 12 * u, t + 12 * u, bw - 24 * u, q + w * .11 - 24 * u); code(x, links.rsvp, c, t + w * .025, q); words(x, reply(), { cx: c, y: t + q + w * .068, size: w * .031, family: P.body, weight: 700, colour: INK, max: bw * .86 });
  },
  sign(x, w, h, links) {   // a library shelf around the title page
    const u = w / 1080, c = w / 2, { url, says } = scan(links), wood = mix(DESK, '#000000', .1); x.fillStyle = mix(DESK, '#000000', .5); x.fillRect(0, 0, w, h); const rows = 5, step = h / rows; for (let i = 0; i < rows; i++) { shelf(x, w * .03, (i + 1) * step - 26 * u, w * .94, step - 60 * u, u, i * 9 + 2); slab(x, 0, (i + 1) * step - 28 * u, w, 30 * u, 0, wood); x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(0, (i + 1) * step - 28 * u, w, 4 * u); } x.fillStyle = wood; x.fillRect(0, 0, w * .03, h); x.fillRect(w * .97, 0, w * .03, h);
    const l = w * .15, t = h * .1, bw = w * .7, bh = h * .8; x.save(); x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 60 * u; x.fillStyle = PAGE; x.fillRect(l, t, bw, bh); x.restore(); x.save(); x.translate(l, t); paper(x, bw, bh, u); x.restore(); x.strokeStyle = GOLD; x.lineWidth = 5 * u; x.strokeRect(l + 34 * u, t + 34 * u, bw - 68 * u, bh - 68 * u); x.lineWidth = 2 * u; x.strokeRect(l + 46 * u, t + 46 * u, bw - 92 * u, bh - 92 * u);
    at(x, c, t + bh * .115, 0, u * .75, () => flourish(x, 1, GOLD)); stack(x, welcoming(w, { hot: GOLD, weight: 700, size: .11 }), { cx: c, top: t + bh * .14, room: bh * .34, max: bw * .78, centre: 1 }); at(x, c, t + bh * .505, Math.PI, u * .6, () => flourish(x, 1, GOLD)); const q = w * .27; code(x, url, c, t + bh * .55, q); stack(x, [{ text: says, size: w * .044, wrap: 1, colour: GOLD, ...slant }, { text: POINT, size: w * .024, colour: P.mute }], { cx: c, top: t + bh * .55 + q + w * .012, room: bh * .16, max: bw * .74 });
  },
  four(x, w, h, url, head, hint) { const u = w / 1080, c = w * .53; binding(x, w, h, u); para(x, head, c, h * .22, w * .078, w * .6, { ...serif, colour: FOIL }); const q = w * .42; slab(x, c - q / 2 - 20 * u, h * .36, q + 40 * u, q + 40 * u, 8 * u, PAGE); code(x, url, c, h * .36 + 20 * u, q); words(x, hint, { cx: c, y: h * .76, size: w * .036, family: P.body, weight: 700, colour: '#FFF6DF', max: w * .62 }); words(x, K.couple, { cx: c, y: h * .84, size: w * .055, ...slant, colour: FOIL, max: w * .58 }); }
};

// ---------- seat finder: your library card ----------
const drawer = () => { const el = make('div', { className: 'drawer', 'aria-hidden': 'true' }); el.innerHTML = ['A–F', 'G–L', 'M–R', 'S–Z'].map((s, i) => `<i style="--i:${i}"><b>${s}</b></i>`).join('') + '<span><em></em></span>'; return el; };
export const seat = {
  before: drawer,
  looking(out) { const d = drawer(); d.classList.add('flip'); out.replaceChildren(d); },
  show(d) { const { number, group } = seated(d); return make('div', { className: 'libcard' }, line('Reserved for', 'for'), line(d.name, 'reader'), make('div', { className: 'stamp' }, number && make('small', { textContent: 'Table' }), make('strong', { className: number ? '' : 'long', textContent: d.table })), make('div', { className: 'ruled' }, ...lines3(d, group))); }
};

// ---------- photo wall: the album ----------
export function wall(photos, card) {
  const n = innerWidth > 640 ? 3 : 2, cols = Array.from({ length: n }, (_, i) => ({ el: make('div'), h: i % 2 * .15 }));
  for (const p of photos) { const c = cols.reduce((a, b) => b.h < a.h - .01 ? b : a), f = card(p), b = f.querySelector('button'), m = make('div', { className: 'mount' }); c.h += p.h / p.w + .35; b.before(m); m.append(b); m.insertAdjacentHTML('beforeend', '<i></i><i></i><i></i><i></i>'); c.el.append(f); }
  return cols.map(c => c.el);
}

// ---------- gift registry: pick a book from the shelf ----------
export function gifts(items, tabs, box) { const row = make('div', { className: 'shelf' }, tabs); tabs.insertAdjacentHTML('beforebegin', '<span class="ends" aria-hidden="true"><i></i><i></i><i></i></span>'); tabs.insertAdjacentHTML('afterend', '<span class="ends" aria-hidden="true"><i></i><i></i></span>'); return make('div', { className: 'library' }, row, box); }
