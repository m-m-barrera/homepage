// The thank-you video, in eight styles. Like the other video, it's drawn on this device and photos are never uploaded.
import { K, make, collection } from './lib.js';
import { corner, ground, words, lines, fontsReady, dark, mix, ease, clamp } from './art.js';
import { W, H, P, accent, frame, line, cover } from './video.js';

const C = W / 2, city = String(K.place || '').split(',')[0].trim(), town = city.replace(/ City$/i, '');

// Every phrase in these videos that the client doesn't type themselves. Weddings get their own; other events get words that fit any of them.
const E = K.words, wedding = E.type === 'wedding', pair = !!K.second;
export const WORDS = {
  thanks: 'Maraming salamat', short: 'Salamat!', celebrating: 'for celebrating with us', love: E.type === 'company' ? 'With thanks,' : 'With all our love,',
  message: E.thanks,
  letterFrom: 'A letter from', letter: wedding
    ? 'Dear family and friends,\nThank you for coming, for your prayers, and for dancing with us until the lights came on.\nYour gifts will help us start our new home, but your love already filled it.\nHanggang sa susunod.'
    : 'Dear all,\nThank you for coming, and for making the day as happy as it was.\nWe’ll remember your smiles, your stories and your kind words for a long time.\nHanggang sa susunod.',
  film: wedding ? (town ? `A ${town} love story` : 'A love story') : E.title, starring: 'STARRING', first: wedding && pair ? 'as the one who said “I do”' : 'in the leading role', second: wedding ? 'as the one who said it back' : 'also in the leading role',
  gratitude: 'WITH THANKS TO', scenes: 'SCENES FROM THE DAY', featuring: 'AND FEATURING', everyone: 'Every single one of you', everyoneFor: 'who travelled, laughed, danced and stayed', theEnd: 'Thank you', theEndFor: 'for being in our story',
  credits: wedding ? 'Our parents - for everything\nOur ninongs and ninangs - for your guidance\nOur entourage - for standing beside us\nOur suppliers - for making it beautiful' : (E.type === 'company' ? 'Our team - for the hard work\nOur partners - for your support' : 'Our families - for everything\nOur friends - for always showing up') + '\nOur hosts - for keeping it fun\nOur suppliers - for making it beautiful',
  wrapped: wedding ? 'Our wedding,' : `${E.title},`, wrappedBig: 'wrapped.', top: 'Top guests of the year', topWho: 'All of you.',
  numbers: wedding ? '1 - day we’ll never forget\n2 - very happy hearts\n100% - would do it all again' : '1 - day we’ll never forget\n0 - regrets\n100% - would do it all again',
  greetings: 'GREETINGS FROM', noPlace: 'Our big day', dear: 'To everyone who celebrated with us,',
  postcard: E.type === 'company' ? 'We’re still smiling, and still going through the photos. Thank you for coming and for making the day so much fun.' : 'We’re home, still smiling, and still finding confetti in our pockets. Thank you for making our day so full of love.',
  paper: `The ${town || 'Guestlist'} Times`, edition: 'SPECIAL EDITION', free: 'LIBRE', headline: wedding && pair ? `${K.couple} say “I do”` : `${E.title} is one for the books`.slice(0, 60), sub: '…and a big thank you to everyone who came', page: 'PAGE', album: 'THE PHOTO ALBUM', badge: wedding ? ['JUST', 'MARRIED!'] : ['BEST', 'DAY!'], paperEnd: 'Thank you, everyone!',
  story: wedding ? 'Family and friends came from near and far to celebrate with the couple.\nThere were hugs, a few happy tears, and plenty of dancing.\n“We are grateful for every single guest,” the newlyweds said.' : 'Guests came from near and far to celebrate.\nThere were hugs, plenty of laughter, and more than a few photos.\n“We are grateful for every single guest,” said the hosts.',
  note: 'A note from', scratch: 'SCRATCH ME', hiding: 'a thank-you is hiding here',
  scratchNote: 'You made it a day we’ll always remember. Every hug, every laugh and every dance step is now part of our story.'
};

export const LEAST = 6, MOST = 20;

// What the couple can type for each style. "a - b" lines become a big part and a small part.
export const text = (value, max, label = 'Your message', help = '') => ({ id: 'message', label, help, value, max, rows: Math.min(7, Math.ceil(max / 60) + 1) });
export const STYLES = [
  { id: 'story', name: 'Story', about: 'Your photos, one after another, then your message.', fields: [text(WORDS.message, 160)], make: story },
  { id: 'letter', name: 'Letter', about: 'An envelope opens, your letter comes out, and your photos follow.', fields: [text(WORDS.letter, 320, 'Your letter', 'Press Enter to start a new paragraph.')], make: letter },
  { id: 'polaroids', name: 'Polaroids', about: 'Your photos drop onto a pile, with handwritten captions.', fields: [{ id: 'captions', label: 'Captions, if you want them', help: 'One on each line, in the same order as your photos.', value: '', max: 600, rows: 4 }, text(WORDS.message, 160)], make: polaroids },
  { id: 'credits', name: 'Movie credits', about: 'Names and photos roll up the screen, like the end of a film.', fields: [{ id: 'credits', label: 'People to thank', help: 'One on each line. Put a dash before what they did, like “Tita Cora - for the lechon”.', value: WORDS.credits, max: 900, rows: 6 }], make: credits },
  { id: 'wrapped', name: 'Wrapped', about: 'Big numbers from your day, between your photos.', fields: [{ id: 'numbers', label: 'Your numbers', help: 'Up to 6, one on each line. Change these to your own, like “247 - guests who came” or “3 - lechons, 0 leftovers”.', value: WORDS.numbers, max: 420, rows: 5 }, text(WORDS.message, 160)], make: wrapped },
  { id: 'postcard', name: 'Postcard', about: 'A postcard flips to show your message, then each photo.', fields: [text(WORDS.postcard, 220)], make: postcard },
  { id: 'news', name: 'Newspaper', about: 'Your day makes the front page.', fields: [{ id: 'headline', label: 'Headline', value: WORDS.headline, max: 60, rows: 1 }, text(WORDS.story, 420, 'The story', 'Press Enter to start a new paragraph.')], make: news },
  { id: 'scratch', name: 'Scratch card', about: 'The cards scratch themselves to show your note and photos.', fields: [text(WORDS.scratchNote, 200)], make: scratch }
];

// ---------- shared ----------
const HAND = "'Caveat', cursive", NEWS = "'Playfair Display', serif", BOLD = "'Inter', sans-serif";
let loading;
async function ready() {
  loading ||= new Promise(done => { const l = make('link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Caveat:wght@600&family=Inter:wght@500;700;800&family=Playfair+Display:ital,wght@0,500;0,700;1,500&display=swap' }); l.onload = l.onerror = done; document.head.append(l); });
  await loading; await fontsReady(P);
  await Promise.all([`600 40px ${HAND}`, `500 40px ${BOLD}`, `700 40px ${BOLD}`, `800 40px ${BOLD}`, `500 40px ${NEWS}`, `italic 500 40px ${NEWS}`, `700 40px ${NEWS}`].map(f => document.fonts.load(f, 'ABCabc123&ñ₱“’').catch(() => {})));
}
// a collection's own style comes first
export const stylesFor = async () => { const own = (await collection())?.thanks; return own ? [own, ...STYLES] : STYLES; };
export async function thankYou(style, photos, typed) {
  await ready();
  const film = style.make(photos, typed), draw = film.draw;
  return { ...film, music: film.seconds, draw(x, t) { x.save(); draw(x, t); x.restore(); if (t > film.seconds - .6) veil(x, clamp((t - film.seconds + .6) / .6) * .9); } };
}
// stand-in pictures, so a style can be played before there are photos
export function standIns() {
  return Array.from({ length: 8 }, (_, i) => {
    const wide = i % 3 === 2, c = make('canvas', { width: wide ? 1200 : 900, height: wide ? 900 : 1200 }), x = c.getContext('2d'), a = mix(RED, '#FFFFFF', .2 + i % 4 * .1);
    const g = x.createLinearGradient(0, 0, c.width, c.height); g.addColorStop(0, a); g.addColorStop(1, mix(a, P.mono, .3)); x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = 'rgba(255,255,255,.22)'; x.beginPath(); x.arc(c.width / 2, c.height * .45, 210, 0, 7); x.fill();
    words(x, `Photo ${i + 1}`, { cx: c.width / 2, y: c.height * .45 + 26, size: 84, family: P.body, weight: 700, colour: '#FFFFFF', max: 400 });
    return c;
  });
}

export const long = need => [30, 45, 60].find(s => s >= need) || 60;
export const smooth = v => { v = clamp(v); return v * v * (3 - 2 * v); };
export const back = v => { v = clamp(v) - 1; return 1 + 2.4 * v ** 3 + 1.4 * v * v; };   // lands a little too far, then settles
const inkOn = c => dark(c) ? '#FFFFFF' : '#1D1713';
const PAPER = '#FFFDF7', PEN = [P.ink, P.bg].find(dark) || '#2B2320', RED = [P.accent, P.me, P.mono].find(dark) || PEN;
const veil = (x, a, colour = P.bg) => { x.globalAlpha = a; x.fillStyle = colour; x.fillRect(0, 0, W, H); x.globalAlpha = 1; };
export const box = (x, l, t, w, h, r, fill) => { x.beginPath(); x.roundRect ? x.roundRect(l, t, w, h, r) : x.rect(l, t, w, h); x.fillStyle = fill; x.fill(); };
export function at(x, cx, cy, turn, sx, f, sy = sx) { if (Math.abs(sx) < .004 || Math.abs(sy) < .004) return; x.save(); x.translate(cx, cy); x.rotate(turn); x.scale(sx, sy); f(); x.restore(); }
export function sheet(w, h, paint) { const c = make('canvas', { width: Math.round(w), height: Math.round(h) }); paint(c.getContext('2d'), c.width, c.height); return c; }
export const middle = (x, c) => x.drawImage(c, -c.width / 2, -c.height / 2);
export function shadow(x, w, h, a = .22) { x.fillStyle = `rgba(0,0,0,${a / 4})`; for (let i = 0; i < 4; i++) x.fillRect(-w / 2 - 6 + i * 3, -h / 2 + 8 + i * 3, w + 12 - i * 6, h + 12 - i * 3); }
const label = (x, s, o) => words(x, s, { family: BOLD, weight: 700, size: 30, spacing: .22, max: W * .84, cx: C, ...o });

// words that wrap, keep their paragraphs and shrink until they fit
export function fit(x, s, { w, h, size, least = 26, family, weight = 500, italic, lead = 1.42, gap = .55 }) {
  for (; ; size -= 2) {
    const rows = []; let y = 0;
    for (const p of String(s).split(/\n+/).map(p => p.trim()).filter(Boolean)) { if (rows.length) y += size * gap; for (const l of lines(x, p, size, family, w, weight, italic)) { y += size * lead; rows.push({ l, y: y - size * (lead - 1) * .7 }); } }
    if (y <= h || size <= least) return { rows, size, tall: y, w, font: `${italic ? 'italic ' : ''}${weight} ${size}px ${family}` };
  }
}
export function type(x, f, left, top, colour, alpha = () => 1, centre) {
  x.font = f.font; x.fillStyle = colour; x.textBaseline = 'alphabetic'; x.textAlign = centre ? 'center' : 'left';
  const a0 = x.globalAlpha;
  f.rows.forEach((r, i) => { const a = alpha(i); if (a > 0) { x.globalAlpha = a0 * a; x.fillText(r.l, left, top + r.y, f.w); } });
  x.globalAlpha = a0;
}
const pairs = (s, most) => String(s || '').split('\n').map(l => l.trim()).filter(Boolean).slice(0, most).map(l => { const m = l.match(/^(.+?)\s*(?:\s[-–—]\s|[–—])\s*(.+)$/); return m ? [m[1], m[2]] : [l, '']; });

// a photo cut to its own shape: tall ones stay tall, wide ones stay wide
export function shape(img, w, h) { const r = clamp((img.height / img.width - .5) / 1) + .5; let a = w, b = w * r; if (b > h) { b = h; a = Math.max(h / r, w * .7); } return [Math.round(a), Math.round(b)]; }
export const cut = (img, w, h) => sheet(w, h, x => cover(x, img, 1, 1, [0, 0, w, h]));
function print(img, w, h, edge = 22, foot = edge, caption = '') {
  const [a, b] = shape(img, w - edge * 2, h - edge - foot);
  return sheet(a + edge * 2, b + edge + foot, (x, cw, ch) => {
    x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, cw, ch); cover(x, img, 1, 1, [edge, edge, a, b]);
    if (caption) words(x, caption, { cx: cw / 2, y: ch - foot * .33, size: 68, family: HAND, weight: 600, colour: '#33302C', max: cw - edge * 3 });
  });
}
// who and when, on the couple's own background
function goodbye(x, t, message) {
  frame(x, t + 1);
  const f = message && fit(x, message, { w: W * .74, h: 640, size: 60, family: P.body }), tall = f ? f.tall : 0, top = 880 - (tall + 220) / 2;
  if (f) type(x, f, C, top, P.ink, i => ease((t - .4 - i * .12) / .7), true);
  else line(x, WORDS.thanks, t, .3, 99, { y: 800, size: 130, family: P.display, colour: accent });
  line(x, K.couple, t, .8, 99, { y: f ? top + tall + 170 : 980, size: f ? 130 : 84, family: f ? P.display : P.body, colour: f ? accent : P.ink });
  line(x, K.dateLong, t, 1.1, 99, { y: f ? top + tall + 260 : 1070, size: 48, colour: P.mute });
}

// ---------- 1. story ----------
function story(photos, { message }) {
  const seconds = photos.length < 10 ? 30 : photos.length < 15 ? 45 : 60, start = 4.4, end = 6.4, each = (seconds - start - end) / photos.length;
  return {
    seconds, poster: 2.6, draw(x, t) {
      const last = seconds - end;
      if (t < start + 1 || t > last - .8) frame(x, t < start + 1 ? t : t - last + 2); else ground(x, P, W, H);
      line(x, WORDS.thanks, t, .5, start, { y: 800, size: 140, family: P.display, colour: accent });
      line(x, WORDS.celebrating, t, .9, start, { y: 910, size: 58, colour: P.mute });
      photos.forEach((img, i) => {
        const from = start + i * each, to = from + each, a = Math.min(ease((t - from + .35) / .7), 1 - clamp((t - to - (i < photos.length - 1 ? .35 : 0)) / .5));
        if (a <= 0 || t < from - .35) return;
        const z = 1.03 + (t - from) * .015;
        if (img.height >= img.width * 1.15) return cover(x, img, z, a);
        // wide photos sit in a frame, so nobody is cut off
        const w = 960, h = Math.min(1300, w * img.height / img.width), y = (H - h) / 2;
        x.globalAlpha = a; ground(x, P, W, H); x.globalAlpha = a;
        corner(x, K.design, P, 1, 0, 0, 420, 0, 0); x.globalAlpha = a; corner(x, K.design, P, 1, W, H, 420, 1, 1);
        x.globalAlpha = a; x.fillStyle = '#FFFFFF'; x.fillRect(C - w / 2 - 20, y - 20, w + 40, h + 40); x.globalAlpha = 1;
        cover(x, img, z, a, [C - w / 2, y, w, h]);
      });
      const size = 62, rows = lines(x, message, size, P.body, W * .74);
      const top = 960 - (rows.length * size * 1.4 + 300) / 2;
      rows.forEach((l, i) => line(x, l, t, last + .5 + i * .15, seconds + 1, { y: top + size + i * size * 1.4, size }));
      line(x, K.couple, t, last + 1.2, seconds + 1, { y: top + rows.length * size * 1.4 + 190, size: 130, family: P.display, colour: accent });
      line(x, K.dateLong, t, last + 1.5, seconds + 1, { y: top + rows.length * size * 1.4 + 280, size: 48, colour: P.mute });
    }
  };
}

// ---------- 2. letter ----------
function letter(photos, { message }) {
  const read = 4.2 + Math.min(13, Math.max(5, message.length / 21)), end = 5, seconds = long(read + end + photos.length * 1.7), each = (seconds - read - end) / photos.length;
  const cards = photos.map(p => print(p, 860, 1180)), env = P.me === P.bg ? P.mono : P.me, inside = mix(env, '#000000', .28), LW = 860, LH = 1200, EW = 940, EH = 620;
  let f, paper;
  return {
    seconds, poster: read - 1, draw(x, t) {
      const last = seconds - end;
      if (t > last + .5) return goodbye(x, t - last - .5);
      f ||= fit(x, message, { w: LW - 150, h: LH - 400, size: 54, family: P.body, lead: 1.45 });
      paper ||= sheet(LW, LH, (y, w, h) => { y.fillStyle = PAPER; y.fillRect(0, 0, w, h); y.strokeStyle = mix(PAPER, RED, .25); y.lineWidth = 3; y.strokeRect(28, 28, w - 56, h - 56); });
      ground(x, P, W, H); corner(x, K.design, P, clamp(t / 1.6), 0, 0, 430, 0, 0); corner(x, K.design, P, clamp(t / 1.6), W, 0, 430, 1, 0);
      line(x, WORDS.letterFrom, t, .2, 2.4, { y: 560, size: 54, colour: P.mute });
      line(x, K.couple, t, .4, 2.4, { y: 710, size: 130, family: P.display, colour: accent });
      const rise = smooth((t - 2) / 1.4), top = 960 + 560 * rise + 700 * smooth((t - last) / .6), open = smooth((t - 1.2) / .8), swing = Math.cos(open * Math.PI);
      const flap = colour => { x.save(); x.translate(C, top + 4); x.scale(1, swing); x.beginPath(); x.moveTo(-EW / 2, 0); x.lineTo(EW / 2, 0); x.lineTo(24, 370); x.quadraticCurveTo(0, 392, -24, 370); x.closePath(); x.fillStyle = colour; x.fill(); x.restore(); };
      box(x, C - EW / 2, top, EW, EH, 14, inside);
      if (swing < 0) flap(inside);
      x.save(); x.beginPath(); x.rect(0, 0, W, top + EH - 12); x.clip();   // nothing shows under the envelope
      if (t < read + .8) {   // the letter
        const away = smooth((t - read) / .8), y = top + 40 + LH / 2 + (850 - (top + 40 + LH / 2)) * rise - away * 1700;
        at(x, C, y, 0, 1, () => {
          shadow(x, LW, LH); middle(x, paper);
          type(x, f, -LW / 2 + 75, -LH / 2 + 90, PEN, i => ease((t - 3 - i * .22) / .6));
          const s = Math.min(LH / 2 - 210, -LH / 2 + 130 + f.tall), k = ease((t - 3.2 - f.rows.length * .22) / .7);
          x.globalAlpha = k; words(x, WORDS.love, { cx: 0, y: s + 60, size: 44, family: P.body, colour: PEN, italic: true, max: LW - 150, alpha: k });
          words(x, K.couple, { cx: 0, y: s + 180, size: 104, family: P.display, colour: RED, max: LW - 150, alpha: k });
        });
      }
      cards.forEach((c, i) => {   // each photo comes out of the envelope, then makes room for the next
        const from = read + i * each, a = smooth((t - from) / .75), b = i < cards.length - 1 ? smooth((t - from - each + .1) / .7) : smooth((t - last) / .6);
        if (a <= 0 || b >= 1) return;
        at(x, C, (top + 60 + c.height / 2) * (1 - a) + 790 * a - b * 1600, (i % 2 ? .022 : -.022) * a, 1, () => { shadow(x, c.width, c.height); middle(x, c); });
      });
      x.restore();
      // the front of the envelope, over whatever is inside
      x.beginPath(); x.moveTo(C - EW / 2, top + 10); x.lineTo(C, top + 330); x.lineTo(C + EW / 2, top + 10); x.lineTo(C + EW / 2, top + EH); x.lineTo(C - EW / 2, top + EH); x.closePath(); x.fillStyle = env; x.fill();
      x.beginPath(); x.moveTo(C - EW / 2, top + EH); x.lineTo(C, top + 290); x.lineTo(C + EW / 2, top + EH); x.closePath(); x.fillStyle = mix(env, '#000000', .1); x.fill();
      if (swing >= 0) flap(mix(env, '#000000', .06));
      const seal = 1 - ease((t - .9) / .4);
      if (seal > 0) { x.globalAlpha = seal; at(x, C, top + 350, 0, .6 + seal * .4, () => { x.beginPath(); x.arc(0, 0, 74, 0, 7); const wax = mix(P.mono, env, P.mono === env ? 0 : .1); x.fillStyle = P.mono === env ? mix(env, '#FFFFFF', .3) : wax; x.fill(); words(x, K.first[0] + (K.second ? K.second[0] : ''), { cx: 0, y: 22, size: 62, family: BOLD, weight: 700, colour: inkOn(wax), max: 110, alpha: seal }); }); x.globalAlpha = 1; }
    }
  };
}

// ---------- 3. polaroids ----------
function polaroids(photos, { captions, message }) {
  const names = String(captions || '').split('\n').map(s => s.trim()), start = 1.6, end = 7, seconds = long(start + end + photos.length * 1.9), each = (seconds - start - end) / photos.length;
  const cards = photos.map((p, i) => print(p, 800, 1080, 36, 150, names[i]));
  const spot = i => [[-70, -90, -.12], [80, -50, .1], [-60, 70, .07], [70, 90, -.09], [0, -10, .03], [-90, 20, -.05], [90, 0, .06]][i % 7];
  return {
    seconds, poster: start + each * Math.min(5, photos.length) - .1, draw(x, t) {
      const last = seconds - end, k = smooth((t - last) / 1.1);
      frame(x, t);
      line(x, K.couple, t, .2, last + .2, { y: 190, size: 92, family: P.display, colour: accent });
      line(x, K.dateLong, t, .5, last + .2, { y: 262, size: 42, colour: P.mute });
      const n = Math.min(cards.length, Math.floor((t - start) / each) + 1);
      x.save(); x.translate(C, 960 - 300 * k); x.scale(1 - .3 * k, 1 - .3 * k);
      cards.slice(0, Math.max(0, n)).forEach((c, i) => {
        if (i < n - 9) return;   // hidden under the pile
        const v = (t - start - i * each) / .65, [a, b, r] = spot(i), s = back(v);
        at(x, a * s, b * s - (1 - ease(v)) * 1500, r * s + (1 - clamp(v)) * .5, 1.02 + (1 - clamp(v)) * .25, () => { shadow(x, c.width, c.height, .3); middle(x, c); });
      });
      x.restore();
      if (t > last + .4) {
        const f = fit(x, message, { w: W * .8, h: 250, size: 52, least: 34, family: P.body });
        line(x, WORDS.short, t, last + .7, seconds + 1, { y: 1300, size: 170, family: P.display, colour: accent });
        type(x, f, C, 1350, P.ink, i => ease((t - last - 1.1 - i * .15) / .7), true);
      }
    }
  };
}

// ---------- 4. movie credits ----------
function credits(photos, typed) {
  const gold = [P.mono, P.accent, P.me].find(c => !dark(c)) || mix(P.mono, '#FFFFFF', .45), soft = '#B3AA9E', white = '#F6EFE4';
  const people = pairs(typed.credits, 16), stills = photos.map(p => cut(p, ...shape(p, 760, 900)));
  const roll = []; let y = 0;
  const put = (space, tall, draw) => { y += space; roll.push({ y, tall, draw }); y += tall; };
  const say = (space, s, size, o = {}) => put(space, size * 1.15, (x, top) => words(x, s, { cx: C, y: top + size * .9, size, family: P.body, colour: white, max: W * .84, ...o }));
  const head = s => say(130, s, 32, { family: BOLD, weight: 700, spacing: .3, colour: gold });
  const still = i => stills[i] && put(90, stills[i].height, (x, top) => x.drawImage(stills[i], C - stills[i].width / 2, top));
  put(0, 130, (x, top) => {   // a clapperboard
    x.save(); x.translate(C - 80, top); box(x, 0, 40, 160, 90, 8, white); x.save(); x.translate(0, 38); x.rotate(-.2); box(x, 0, -26, 160, 26, 4, gold); x.fillStyle = '#0C0A09'; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(14 + i * 40, 0); x.lineTo(28 + i * 40, -26); x.lineTo(44 + i * 40, -26); x.lineTo(30 + i * 40, 0); x.fill(); } x.restore(); x.restore();
  });
  say(60, WORDS.film, 40, { colour: soft }); say(26, K.couple, 150, { family: P.display, colour: gold }); say(24, K.dateLong, 42, { colour: soft });
  // photos are shared out between the names, and the rest come together
  let shot = 0; const between = Math.max(1, Math.floor(photos.length / (Math.ceil(people.length / 2) + 2)));
  const some = () => { for (let i = 0; i < between && shot < stills.length; i++) still(shot++); };
  some(); head(WORDS.starring); say(20, K.first, 80); say(4, WORDS.first, 46, { colour: soft }); if (K.second) { say(34, K.second, 80); say(4, WORDS.second, 46, { colour: soft }); }
  some(); if (people.length) head(WORDS.gratitude);
  people.forEach(([a, b], i) => { say(i % 2 || !i ? 30 : 90, a, 72); if (b) say(4, b, 46, { colour: soft }); if (i % 2 && i < people.length - 1) some(); });
  if (shot < stills.length) { head(WORDS.scenes); while (shot < stills.length) still(shot++); }
  head(WORDS.featuring); say(20, WORDS.everyone, 72); say(6, WORDS.everyoneFor, 46, { colour: soft });
  const finish = y + 560; y = finish - 130;
  say(130, WORDS.theEnd, 160, { family: P.display, colour: gold }); say(20, WORDS.theEndFor, 46, { colour: soft });
  const hold = 3.4, seconds = long(hold + (finish + H - 860) / 330), run = seconds - hold;
  return {
    seconds, poster: run * Math.min(.5, 900 / (finish + 1000)), draw(x, t) {
      x.fillStyle = '#0C0A09'; x.fillRect(0, 0, W, H);
      const up = clamp(t / run), scroll = (finish - 860 + 1500) * up - 1500;   // starts with the title just below the screen
      for (const r of roll) { const top = r.y - scroll; if (top < H && top + r.tall > -40) r.draw(x, top); }
      x.fillStyle = '#000000'; x.fillRect(0, 0, W, 130); x.fillRect(0, H - 130, W, 130);
    }
  };
}

// ---------- 5. wrapped ----------
function wrapped(photos, { numbers, message }) {
  const stats = pairs(numbers, 6), start = 3, end = 5, stat = 2.6, seconds = long(start + end + stats.length * stat + photos.length * 1.6), each = (seconds - start - end - stats.length * stat) / photos.length;
  const tones = [P.me, P.mono === P.me ? mix(P.me, '#FFFFFF', .55) : P.mono, PAPER, mix(P.me, '#FFFFFF', .72), mix(P.mono, '#000000', .45)];
  const scenes = []; let t0 = start, s = 0;
  photos.forEach((p, i) => {   // numbers are spread evenly between the photos
    while (s < stats.length && s * photos.length / stats.length <= i) { scenes.push({ from: t0, long: stat, stat: stats[s++] }); t0 += stat; }
    scenes.push({ from: t0, long: each, photo: cut(p, ...shape(p, 880, 1240)), i }); t0 += each;
  });
  const backdrop = (x, i, t) => {
    const bg = tones[i % tones.length], blob = tones[(i + 1) % tones.length];
    x.fillStyle = bg; x.fillRect(0, 0, W, H); x.fillStyle = blob; x.globalAlpha = .9;
    const [a, b, r] = [[960, 230, 420], [90, 1700, 400], [1010, 1640, 460], [60, 260, 380]][i % 4];
    x.beginPath(); x.arc(a + Math.sin(t * .9) * 26, b + Math.cos(t * .8) * 26, r * (.9 + .1 * ease(t / .8)), 0, 7); x.fill(); x.globalAlpha = 1; return bg;
  };
  const bold = (x, s, o) => { const f = fit(x, s, { w: o.w || 880, h: 700, size: o.size, least: 40, family: BOLD, weight: o.weight || 700, lead: o.lead || 1.18 }); type(x, f, 100, o.up ? o.y - f.tall : o.y, o.colour, () => o.alpha); };
  function scene(x, sc, n, t) {
    const bg = backdrop(x, n + 1, t), ink = inkOn(bg), k = ease(t / .5);
    if (sc.photo) return at(x, C, H / 2 + (1 - k) * 160, (n % 2 ? .02 : -.02) * k, .94 + .04 * k + t * .008, () => { const c = sc.photo; x.save(); x.beginPath(); x.roundRect ? x.roundRect(-c.width / 2, -c.height / 2, c.width, c.height, 44) : x.rect(-c.width / 2, -c.height / 2, c.width, c.height); x.clip(); middle(x, c); x.restore(); });
    let [a, b] = sc.stat; const num = a.replace(/,/g, '').match(/^\d{1,7}$/);
    if (num && +num[0] > 9) a = Math.round(+num[0] * ease(t / .9)).toLocaleString('en');
    const size = a.length < 6 ? 300 : a.length < 14 ? 170 : 120, f = fit(x, a, { w: 880, h: 620, size, least: 60, family: BOLD, weight: 800, lead: 1.02 }), g = b ? fit(x, b, { w: 840, h: 420, size: 72, family: BOLD, weight: 700, lead: 1.2 }) : { tall: 0 }, top = 960 - (f.tall + g.tall + 40) / 2 + (1 - k) * 70;
    type(x, f, 100, top, ink, () => k); if (b) type(x, g, 104, top + f.tall + 40, ink, () => ease((t - .25) / .5));
  }
  return {
    seconds, poster: 2, draw(x, t) {
      const last = seconds - end;
      if (t < start) { const ink = inkOn(backdrop(x, 0, t)); bold(x, K.couple, { y: 170, w: 440, size: 46, colour: ink, alpha: 1 }); bold(x, WORDS.wrapped, { y: 886, up: true, size: 72, colour: ink, alpha: ease((t - .2) / .6) }); bold(x, WORDS.wrappedBig, { y: 890, size: 215, weight: 800, colour: ink, alpha: ease((t - .5) / .6) }); return; }
      const slide = (from, draw) => { const k = smooth((t - from) / .4); x.save(); x.translate(0, H * (1 - k)); x.beginPath(); x.rect(0, 0, W, H); x.clip(); draw(); x.restore(); };
      if (t < last + .4) scenes.forEach((sc, i) => {
        if (t < sc.from || t > sc.from + sc.long + .4) return;
        if (!i && t < sc.from + .4) backdrop(x, 0, t); slide(sc.from, () => scene(x, sc, i, t - sc.from));
      });
      if (t >= last) slide(last, () => {
        const u = t - last, bg = backdrop(x, 0, u), ink = inkOn(bg), f = fit(x, message, { w: 800, h: 420, size: 54, family: BOLD, lead: 1.35 });
        words(x, WORDS.top, { cx: C, y: 740, size: 46, family: BOLD, weight: 700, colour: ink, max: 880, alpha: ease((u - .3) / .5) });
        words(x, WORDS.topWho, { cx: C, y: 950, size: 190, family: P.display, colour: ink, max: 900, alpha: ease((u - .6) / .6) });
        type(x, f, C, 1030, ink, i => ease((u - 1 - i * .1) / .6), true);
        words(x, K.couple, { cx: C, y: 1160 + f.tall, size: 60, family: BOLD, weight: 700, colour: ink, max: 880, alpha: ease((u - 1.4) / .6) });
      });
    }
  };
}

// ---------- 6. postcard ----------
function postcard(photos, { message }) {
  const greet = 3.4, read = Math.min(9, Math.max(5, message.length / 21 + 1.4)), end = 5, seconds = long(greet + read + end + (photos.length - 1) * 1.8), each = (seconds - greet - read - end) / (photos.length - 1);
  const prints = photos.map(p => print(p, 900, 1320, 30)), [fw, fh] = [prints[0].width, prints[0].height];
  let front, note;
  const paint = () => {
    front = sheet(fw, fh, (x, w, h) => {
      x.drawImage(prints[0], 0, 0); const g = x.createLinearGradient(0, 30, 0, h * .5); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(30, 30, w - 60, h * .5 - 30);
      label(x, WORDS.greetings, { cx: w / 2, y: 130, size: 36, colour: '#FFFFFF', max: w - 160 }); words(x, town || WORDS.noPlace, { cx: w / 2, y: 290, size: 160, family: P.display, colour: '#FFFFFF', max: w - 140 });
    });
    note = sheet(900, 1240, (x, w) => {
      x.fillStyle = PAPER; x.fillRect(0, 0, w, 1240);
      x.strokeStyle = RED; x.lineWidth = 5; x.setLineDash([12, 10]); x.strokeRect(w - 230, 56, 170, 204); x.setLineDash([]);
      x.save(); x.translate(w - 145, 165); x.scale(3.1, 3.1); x.beginPath(); x.moveTo(0, 16); x.bezierCurveTo(-34, -8, -14, -30, 0, -13); x.bezierCurveTo(14, -30, 34, -8, 0, 16); x.fillStyle = RED; x.fill(); x.restore();
      x.save(); x.translate(w - 330, 210); x.rotate(-.24); x.globalAlpha = .55; x.strokeStyle = RED; x.lineWidth = 5; for (const r of [112, 96]) { x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke(); }
      words(x, (town || WORDS.noPlace).toUpperCase(), { cx: 0, y: -6, size: 26, family: BOLD, weight: 700, colour: RED, max: 165, alpha: .6 }); words(x, K.date.replace(/^(\d+)-(\d+)-(\d+)$/, '$2 · $3 · $1'), { cx: 0, y: 34, size: 24, family: BOLD, weight: 700, colour: RED, max: 165, alpha: .6 }); x.restore();
      x.fillStyle = mix(PAPER, PEN, .18); for (const y of [390]) x.fillRect(64, y, w - 128, 3);
      const d = fit(x, WORDS.dear, { w: w - 128, h: 160, size: 50, family: P.body, italic: true }), f = fit(x, message, { w: w - 128, h: 460, size: 56, family: P.body, lead: 1.45 });
      type(x, d, 64, 420, PEN); type(x, f, 64, 440 + d.tall, PEN); words(x, K.couple, { cx: w / 2, y: Math.min(1170, 640 + d.tall + f.tall), size: 120, family: P.display, colour: RED, max: w - 150 });
    });
  };
  return {
    seconds, poster: greet + 2.4, draw(x, t) {
      if (!front) paint();
      const last = seconds - end;
      if (t > last + .5) return goodbye(x, t - last - .5);
      frame(x, t, .7);
      // the card's faces in order, and when each one is turned to
      const faces = [front, note, ...prints.slice(1)], turn = i => i === 1 ? greet : greet + read + (i - 2) * each;
      let now = 0; while (now + 1 < faces.length && t >= turn(now + 1)) now++;
      const v = now ? smooth((t - turn(now)) / .8) : 1, c = v < .5 ? faces[now - 1] : faces[now], squash = Math.abs(Math.cos(v * Math.PI)), out = smooth((t - last) / .5), come = back((t - .1) / .9);
      at(x, C, H / 2 + Math.sin(t * 1.3) * 8 + (1 - come) * 1500 + out * 1700, Math.sin(t * .7) * .012 + (1 - come) * .2, Math.max(.005, squash), () => { shadow(x, c.width, c.height, .3); middle(x, c); if (squash < 1) { x.fillStyle = `rgba(0,0,0,${(1 - squash) * .25})`; x.fillRect(-c.width / 2, -c.height / 2, c.width, c.height); } }, 1 - (1 - squash) * .04);
    }
  };
}

// ---------- 7. newspaper ----------
function news(photos, { headline, message }) {
  const read = Math.min(12, Math.max(7, message.length / 24)), end = 5, seconds = long(read + end + (photos.length - 1) * 1.8), each = (seconds - read - end) / (photos.length - 1);
  const NW = 1000, NH = 1720, INK = '#1D1B18', STOCK = '#F7F3EA';
  const blank = (x, draw) => { x.fillStyle = STOCK; x.fillRect(0, 0, NW, NH); draw(); };
  const rule = (x, y, h = 3) => { x.fillStyle = INK; x.fillRect(50, y, NW - 100, h); };
  const picture = (x, img, w, h, y) => { const [a, b] = shape(img, w, h); cover(x, img, 1, 1, [(NW - a) / 2, y, a, b]); x.strokeStyle = INK; x.lineWidth = 2; x.strokeRect((NW - a) / 2, y, a, b); return b; };
  const top = (x, small) => {
    const s = small ? 54 : 104; words(x, WORDS.paper, { cx: NW / 2, y: small ? 100 : 150, size: s, family: NEWS, weight: 700, colour: INK, max: NW - 110 }); const y = small ? 125 : 185; rule(x, y, 6); rule(x, y + 11, 2); return y;
  };
  const round = x => { x.save(); x.rotate(.2); x.beginPath(); x.arc(0, 0, 118, 0, 7); x.fillStyle = RED; x.fill(); WORDS.badge.forEach((w, i) => words(x, w, { cx: 0, y: -4 + i * 42, size: 36, family: BOLD, weight: 800, colour: '#FFFFFF', max: 200 })); x.restore(); };
  let pages;
  const layout = () => {
    pages = [sheet(NW, NH, x => blank(x, () => {
      top(x); x.font = `700 25px ${BOLD}`; x.fillStyle = INK; x.textBaseline = 'alphabetic'; [[WORDS.edition, 'left', 50], [K.dateLong.toUpperCase(), 'center', NW / 2], [WORDS.free, 'right', NW - 50]].forEach(([s, a, l]) => { x.textAlign = a; x.fillText(s, l, 235); }); rule(x, 252, 2);
      const h = fit(x, headline.toUpperCase(), { w: NW - 110, h: 260, size: 116, least: 50, family: NEWS, weight: 700, lead: 1.08, gap: 0 }); type(x, h, NW / 2, 272, INK, undefined, true);
      let y = 272 + h.tall + 62; words(x, WORDS.sub, { cx: NW / 2, y, size: 42, family: NEWS, italic: true, colour: INK, max: NW - 110 }); y += 34;
      // the story goes in two even columns, and the picture gets the room that's left
      const w = 430; let size = 38, rows; for (; ; size -= 2) { rows = fit(x, message, { w, h: 9e3, size, least: size, family: NEWS, lead: 1.36, gap: .4 }).rows; if (Math.ceil(rows.length / 2) * size * 1.5 < 470 || size <= 28) break; }
      const half = Math.ceil(rows.length / 2), tall = Math.max(...[rows.slice(0, half), rows.slice(half)].map(r => r.length ? r.at(-1).y - r[0].y : 0)) + size * 1.4, high = NH - 60 - tall - 40 - y;
      cover(x, photos[0], 1, 1, [50, y, NW - 100, high]); x.strokeStyle = INK; x.lineWidth = 2; x.strokeRect(50, y, NW - 100, high);
      x.save(); x.translate(NW - 175, y + high - 135); round(x); x.restore();
      x.font = `500 ${size}px ${NEWS}`; x.textAlign = 'left'; x.fillStyle = INK; [rows.slice(0, half), rows.slice(half)].forEach((r, c) => r.forEach(q => x.fillText(q.l, 50 + c * 470, y + high + 40 + size + q.y - r[0].y, w)));
      x.fillStyle = '#B9B2A4'; x.fillRect(NW / 2 - 1, y + high + 40, 2, tall - 10);
    })), ...photos.slice(1).map((p, i) => sheet(NW, NH, x => blank(x, () => {
      top(x, true); x.font = `700 25px ${BOLD}`; x.fillStyle = INK; x.textAlign = 'left'; x.fillText(WORDS.album, 50, 178); x.textAlign = 'right'; x.fillText(`${WORDS.page} ${i + 2}`, NW - 50, 178); rule(x, 196, 2);
      const [, b] = shape(p, NW - 100, 1330), room = NH - 196 - 130, y = 196 + (room - b) / 2 + 10; picture(x, p, NW - 100, 1330, y); rule(x, NH - 112, 2); words(x, `${K.couple}  ·  ${K.dateLong}`, { cx: NW / 2, y: NH - 62, size: 32, family: NEWS, italic: true, colour: INK, max: NW - 110 });
    }))), sheet(NW, NH, x => blank(x, () => {
      top(x); const h = fit(x, WORDS.paperEnd.toUpperCase(), { w: NW - 130, h: 620, size: 176, family: NEWS, weight: 700, lead: 1.05 }), y = 380; type(x, h, NW / 2, y, INK, undefined, true);
      rule(x, y + h.tall + 70, 3); words(x, WORDS.love, { cx: NW / 2, y: y + h.tall + 180, size: 52, family: NEWS, italic: true, colour: INK, max: NW - 110 }); words(x, K.couple, { cx: NW / 2, y: y + h.tall + 330, size: 140, family: P.display, colour: RED, max: NW - 110 }); words(x, K.dateLong, { cx: NW / 2, y: y + h.tall + 420, size: 44, family: NEWS, colour: INK, max: NW - 110 });
      x.save(); x.translate(NW / 2, Math.min(NH - 140, y + h.tall + 620)); round(x); x.restore();
    }))];
  };
  return {
    seconds, poster: 3.4, draw(x, t) {
      if (!pages) layout();
      const last = seconds - end, when = i => !i ? 0 : i === pages.length - 1 ? last : read + (i - 1) * each;
      ground(x, P, W, H); if (dark(P.bg) === false) veil(x, .12, '#000000');
      let now = 0; while (now + 1 < pages.length && t >= when(now + 1)) now++;
      for (let i = Math.max(0, now - 1); i <= now; i++) {
        const u = t - when(i), big = !i || i === pages.length - 1, tilt = [-.016, .012, -.008, .018][i % 4];
        if (big) { const k = ease(u / 1.2); at(x, C, H / 2, tilt - (1 - k) * Math.PI * 4, .04 + .96 * k + (i ? 0 : Math.min(u, read) * .003), () => { shadow(x, NW, NH, .4); middle(x, pages[i]); }); }
        else { const k = smooth(u / .55); at(x, C + (1 - k) * 1250 * (i % 2 ? 1 : -1), H / 2, tilt + (1 - k) * .25 * (i % 2 ? 1 : -1), 1, () => { shadow(x, NW, NH, .4); middle(x, pages[i]); }); }
      }
    }
  };
}

// ---------- 8. scratch card ----------
function scratch(photos, { message }) {
  const read = 7.5, end = 5, seconds = long(read + end + photos.length * 2), each = (seconds - read - end) / photos.length;
  const cards = photos.map(p => print(p, 920, 1360, 26)), foil = make('canvas', { width: 940, height: 1380 });
  const hot = P.me, cool = P.mono === P.me ? mix(P.me, '#FFFFFF', .4) : P.mono;
  const silver = (w, h, k, hint) => {   // the silver, with k of it scratched away
    const x = foil.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, foil.width, foil.height);
    const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, hot); g.addColorStop(.5, mix(mix(hot, cool, .5), '#FFFFFF', .25)); g.addColorStop(1, cool); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { x.fillStyle = `rgba(255,255,255,${.06 + i * 7 % 20 / 100})`; x.beginPath(); x.arc(i * 197 % w, i * 313 % h, 2 + i % 9, 0, 7); x.fill(); }
    if (hint) { const ink = PEN; box(x, 70, h / 2 - 150, w - 140, 290, 40, 'rgba(255,255,255,.86)'); words(x, WORDS.scratch, { cx: w / 2, y: h / 2, size: 96, family: BOLD, weight: 800, colour: ink, max: w - 220 }); words(x, WORDS.hiding, { cx: w / 2, y: h / 2 + 76, size: 46, family: BOLD, colour: ink, max: w - 220 }); }
    x.globalCompositeOperation = 'destination-out'; x.lineCap = x.lineJoin = 'round'; x.lineWidth = h / 7; x.strokeStyle = '#000';
    const n = 11, far = k * n; x.beginPath(); x.moveTo(-60, 0);
    for (let i = 0; i < far; i++) { const part = Math.min(1, far - i), a = [i % 2 ? w + 60 : -60, h * i / (n - 1)], b = [i % 2 ? -60 : w + 60, h * (i + 1) / (n - 1) - h * .03]; x.lineTo(a[0] + (b[0] - a[0]) * part, a[1] + (b[1] - a[1]) * part); }
    if (k > 0) x.stroke();
    return foil;
  };
  let note;
  return {
    seconds, poster: 2.3, draw(x, t) {
      const last = seconds - end;
      if (t > last + .5) return goodbye(x, t - last - .5);
      note ||= sheet(880, 1240, (y, w, h) => {
        y.fillStyle = PAPER; y.fillRect(0, 0, w, h); y.save(); y.translate(w / 2, 220); y.scale(4.4, 4.4); y.beginPath(); y.moveTo(0, 16); y.bezierCurveTo(-34, -8, -14, -30, 0, -13); y.bezierCurveTo(14, -30, 34, -8, 0, 16); y.fillStyle = RED; y.fill(); y.restore();
        words(y, WORDS.thanks, { cx: w / 2, y: 450, size: 140, family: P.display, colour: RED, max: w - 120 }); const f = fit(y, message, { w: w - 150, h: 420, size: 56, family: P.body, lead: 1.45 }); type(y, f, w / 2, 510, PEN, undefined, true);
        words(y, K.couple, { cx: w / 2, y: 640 + f.tall, size: 56, family: P.body, weight: 700, colour: PEN, max: w - 150 });
      });
      frame(x, t, .7);
      line(x, WORDS.note, t, .2, read, { y: 170, size: 44, colour: P.mute }); line(x, K.couple, t, .3, read, { y: 270, size: 92, family: P.display, colour: accent });
      const now = t < read ? -1 : Math.min(cards.length - 1, Math.floor((t - read) / each)), from = now < 0 ? 0 : read + now * each, u = t - from;
      const draw = (c, k, hint) => { shadow(x, c.width, c.height, .3); middle(x, c); if (k < 1) x.drawImage(silver(c.width, c.height, k, hint), 0, 0, c.width, c.height, -c.width / 2, -c.height / 2, c.width, c.height); };
      const place = i => i < 0 ? [C, 1000, 0] : [C, H / 2, i % 2 ? .02 : -.02], prev = now < 0 ? null : now ? cards[now - 1] : note;
      if (prev && u < .45) { const [a, b, r] = place(now - 1); at(x, a - smooth(u / .45) * 1300, b, r - u * .3, 1, () => draw(prev, 1)); }
      const [a, b, r] = place(now), k = now < 0 ? back(t / .8) : smooth(u / .45), out = smooth((t - last) / .5);
      at(x, a + (now < 0 ? 0 : (1 - k) * 1300), b + (now < 0 ? (1 - k) * 1500 : 0) + out * 1800, r, 1, () => draw(now < 0 ? note : cards[now], now < 0 ? smooth((t - 1.7) / 1.8) : smooth((u - .4) / .75), now < 0));
    }
  };
}
