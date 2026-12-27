// The keepsake: every wish and photo in the guestbook as one PDF, made on this device. Also the made-up entries for the sample.
import { K, make } from './lib.js';
import { PRINTS, PAPER, cover, stamp, jpeg, bind, heading } from './print.js';
import { words, corner, fontsReady } from './art.js';

const DOT = 200 / 25.4, W = Math.round(210 * DOT), H = Math.round(297 * DOT), mm = n => n * DOT;   // A4 at 200 dots per inch; the small copies of photos are sharp enough at this size
const SIDE = 18, GAP = 8, TOP = 34, END = 275, COL = (210 - SIDE * 2 - GAP) / 2, TALL = 88, AIR = 9;
const PART = 80;   // pages in one PDF, so phones don't run out of memory

function wrap(x, text, max) {   // like lines() in art.js, and also cuts "hahahaha…" that is wider than the column
  const out = []; let line = '';
  for (let w of text.split(/\s+/)) {
    const next = line ? line + ' ' + w : w;
    if (x.measureText(next).width <= max) { line = next; continue; }
    if (line) out.push(line);
    while (x.measureText(w).width > max) { const all = [...w]; let n = all.length; while (n > 1 && x.measureText(all.slice(0, n).join('')).width > max) n--; out.push(all.slice(0, n).join('')); w = all.slice(n).join(''); }
    line = w;
  }
  return line ? [...out, line] : out;
}

// how much space an entry takes, in millimetres
function measure(x, p) {
  const short = p.note && p.caption.length <= 90, size = short ? 5.6 : 3.9, font = `500 ${mm(size)}px ${PAPER.body}`;
  x.font = font;
  const rows = p.caption ? wrap(x, p.caption, mm(COL)) : [], ratio = p.note || p.lost ? 0 : p.h / p.w;
  const high = Math.min(TALL, COL * ratio), wide = ratio ? high / ratio : 0;
  return { p, font, rows, size, high, wide, h: high + (high && (rows.length || p.name) ? 2.5 : 0) + rows.length * size * 1.42 + (p.name ? 8 : 0) };
}

// items: oldest first. load(p) gives the picture, or null if it can't be opened. Returns the PDFs and how many photos are missing.
export async function keepsake(items, load, tell = () => {}) {
  await fontsReady(PAPER);
  const c = make('canvas', { width: W, height: H }), x = c.getContext('2d'), rough = make('canvas').getContext('2d');
  const wishes = items.filter(p => p.caption).length, photos = items.filter(p => !p.note).length, many = (n, one, more) => n && `${n} ${n === 1 ? one : more}`;
  const files = []; let pages = [], missing = 0;
  const finish = async () => { stamp(x, W, H); pages.push(await jpeg(c, .88)); if (pages.length === PART) close(); };
  const close = () => { if (pages.length) files.push(bind(pages, PRINTS.pages)); pages = []; };
  cover(x, W, H, null, [many(wishes, 'wish', 'wishes'), many(photos, 'photo', 'photos')].filter(Boolean).join(' and ')); await finish();

  // each entry goes in the shorter column; when it doesn't fit, a new page starts
  const sheets = []; let at = null;
  for (const p of items) {
    const e = measure(rough, p);
    if (!at || Math.min(...at.y) + e.h > END) sheets.push(at = { y: [TOP, TOP], list: [] });
    const col = at.y[1] < at.y[0] ? 1 : 0; at.list.push({ ...e, col, y: at.y[col] }); at.y[col] += e.h + AIR;
  }
  let seen = 0;
  for (const [n, s] of sheets.entries()) {
    const pics = await Promise.all(s.list.map(e => e.p.note ? null : load(e.p)));
    x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, W, H);
    corner(x, K.design, PAPER, 1, W, 0, mm(30), 1, 0);
    words(x, heading, { cx: W / 2, y: mm(22), size: mm(6.5), family: PAPER.display, colour: PAPER.accent, max: mm(120) });
    s.list.forEach((e, i) => {
      const left = mm(SIDE + e.col * (COL + GAP)); let y = e.y;
      if (e.high) {
        if (pics[i]) x.drawImage(pics[i], left, mm(y), mm(e.wide), mm(e.high));
        else { missing++; x.fillStyle = '#EFEBE8'; x.fillRect(left, mm(y), mm(e.wide), mm(e.high)); }
        y += e.high + 2.5;
      }
      x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.fillStyle = PAPER.ink; x.font = e.font;
      for (const r of e.rows) { y += e.size * 1.42; x.fillText(r, left, mm(y - e.size * .4)); }
      if (e.p.name) { x.fillStyle = PAPER.accent; x.font = `700 ${mm(3.7)}px ${PAPER.body}`; x.fillText(e.p.name, left, mm(y + 4.6), mm(COL)); }
    });
    words(x, String(n + 1), { cx: W / 2, y: mm(287), size: mm(3.4), family: PAPER.body, colour: PAPER.mute, max: mm(40) });
    await finish(); tell(seen += s.list.length);
  }
  close(); c.width = 0;
  return { files, missing };
}

// ---------- the sample ----------
// drawn pictures in the design's colours, and wishes that suit any event
export function samples() {
  const wedding = K.words.type === 'wedding', note = (name, caption, i) => ({ id: 'wish-' + i, note: true, name, caption });
  const wishes = [
    note('Tita Baby', wedding ? 'Always choose each other, even on the days you forget to buy rice. We love you both!' : 'So happy to be here with you today. We love you!', 0),
    note('Ninong Rey', wedding ? 'Be patient, laugh often, and never go to bed without saying good night. Your Ninang and I are always one call away. God bless your new home.' : 'Thank you for having us. May the year ahead bring you good health, good friends and many more days like this one.', 1),
    note('Marco', 'Best party of the year. Salamat!', 2), note('Liza and Jun', 'We drove four hours and would do it again. Congratulations!', 3)
  ], p = pictures();
  return [p[0], wishes[0], p[1], wishes[1], p[2], p[3], wishes[2], p[4], wishes[3], p[5]];
}
function pictures() {
  const { me, accent, line, bg } = K.colours, round = (x, y, r, fill, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity="${o}"/>`;
  const person = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#2A211C"><circle cy="-92" r="17"/><path d="M-24 0V-46q0-24 24-24t24 24V0z"/></g>`;
  const lights = Array.from({ length: 9 }, (_, i) => round(20 + i * 45, 70 + Math.sin(i / 8 * Math.PI) * 46, 9, '#FFE7A8')).join('');
  return [
    ['Golden hour', 'Kevin', 500, round(200, 300, 74, '#fff', .75) + `<path d="M0 340q200-60 400 0v160H0z" fill="${me}" opacity=".7"/>` + person(172, 440, 1.1) + person(230, 440, 1)],
    ['Everyone on the dance floor!', 'Bea', 400, lights + person(90, 380, 1.3) + person(200, 390, 1.5) + person(310, 380, 1.3)],
    ['Cheers!', 'Paolo', 400, [130, 270].map((x, i) => `<g transform="rotate(${i ? -12 : 12} ${x} 200)" fill="#fff"><path d="M${x - 34} 90h68l-10 100q-24 26-48 0z" opacity=".9"/><path d="M${x - 4} 200h8v90h-8zM${x - 30} 290h60v9h-60z"/></g>`).join('')],
    ['Five layers of ube', 'Tita Lorna', 500, [[90, 340, 220], [122, 250, 156], [152, 170, 96]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="88" rx="10" fill="#fff"/><rect x="${x}" y="${y + 60}" width="${w}" height="12" fill="${accent}" opacity=".6"/>`).join('') + round(200, 150, 20, me) + `<rect x="60" y="428" width="280" height="14" rx="7" fill="${me}"/>`],
    ['Flowers from the table', 'Jessa', 480, `<path d="M150 300h100l-22 130h-56z" fill="#fff" opacity=".9"/>` + [[140, 230], [200, 190], [262, 230], [170, 280], [232, 284], [200, 240]].map(([x, y], i) => round(x, y, 42, [me, '#fff', accent][i % 3], .92) + round(x, y, 13, '#000', .12)).join('')],
    ['Barkada photo, finally', 'Nico', 380, person(80, 360, 1.3) + person(160, 370, 1.4) + person(240, 370, 1.4) + person(320, 360, 1.3)]
  ].map(([caption, name, h, art], i) => ({ id: 'sample-' + i, caption, name, w: 400, h, url: 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="${h}" viewBox="0 0 400 ${h}"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="${i % 2 ? bg : line}"/><stop offset="1" stop-color="${i % 2 ? me : accent}"/></linearGradient></defs><rect width="400" height="${h}" fill="#fff"/><rect width="400" height="${h}" fill="url(#g)" opacity=".8"/>${art}</svg>`) }));
}
