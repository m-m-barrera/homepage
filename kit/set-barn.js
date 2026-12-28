// The Barn Doors collection. Red doors that slide open, a horseshoe card, the barn itself as a sign, a name on a wooden board,
// a stable door with your table behind it, patchwork photos, milk cans and a drive past the fields.
import { words, dot, ring, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, sheet, shape, smooth } from './thanks.js';
import { code } from './print.js';
import { C, spot, wash, slab, path, svg, pane, story, tablecard, finder, tabbed, saving, invite, signed, begging, travel, hung, found, box } from './set.js';

const RED = '#9B3A2A', DEEP = '#7B2B1F', WOOD = '#A8703F', DARKW = '#7A4B27', CREAM = '#FBF5EC', INK = P.ink, HAY = '#E3B757', FIELD_G = '#8FA05C', NIGHTY = '#3A271A', slabby = { family: P.display, weight: 400 };

// ---------- drawings ----------
function planks(x, l, t, w, h, c, n, u = 1, up = true) { x.fillStyle = c; x.fillRect(l, t, w, h); x.fillStyle = 'rgba(0,0,0,.14)'; for (let i = 1; i < n; i++) up ? x.fillRect(l + w * i / n - 2 * u, t, 4 * u, h) : x.fillRect(l, t + h * i / n - 2 * u, w, 4 * u); x.strokeStyle = 'rgba(0,0,0,.07)'; x.lineWidth = 3 * u; for (let i = 0; i < n * 2; i++) { const a = spot(i, 4.3), b = spot(i, 7.9); x.beginPath(); if (up) { x.moveTo(l + a * w, t + b * h * .6); x.lineTo(l + a * w, t + b * h * .6 + h * .25); } else { x.moveTo(l + b * w * .6, t + a * h); x.lineTo(l + b * w * .6 + w * .25, t + a * h); } x.stroke(); } }
function door(x, w, h, u = 1) { planks(x, 0, 0, w, h, RED, 6, u); x.strokeStyle = CREAM; x.lineWidth = 34 * u; x.lineJoin = 'miter'; x.strokeRect(17 * u, 17 * u, w - 34 * u, h - 34 * u); x.beginPath(); x.moveTo(17 * u, h / 2); x.lineTo(w - 17 * u, h / 2); x.moveTo(20 * u, 20 * u); x.lineTo(w - 20 * u, h / 2); x.moveTo(20 * u, h - 20 * u); x.lineTo(w - 20 * u, h / 2); x.stroke(); }
function board(x, w, h, u = 1) { x.fillStyle = 'rgba(58,39,26,.25)'; x.fillRect(-w / 2 + 10 * u, -h / 2 + 14 * u, w, h); planks(x, -w / 2, -h / 2, w, h, WOOD, Math.max(3, Math.round(h / w * 6)), u, false); x.strokeStyle = DARKW; x.lineWidth = 12 * u; x.strokeRect(-w / 2, -h / 2, w, h); for (const a of [-1, 1]) for (const b of [-1, 1]) at(x, a * (w / 2 - 36 * u), b * (h / 2 - 36 * u), 0, 1, () => dot(x, 9 * u, '#3A271A')); }
function shoe(x, s, c = '#6D6A66') { x.strokeStyle = c; x.lineWidth = s * .26; x.lineCap = 'butt'; x.beginPath(); x.arc(0, -s * .1, s * .62, .72 * Math.PI + .5, .28 * Math.PI - .5, false); x.stroke(); for (let i = 0; i < 7; i++) { const a = Math.PI * (.95 + i * .183); at(x, Math.cos(a) * s * .62, -s * .1 + Math.sin(a) * s * .62, 0, 1, () => dot(x, s * .045, CREAM)); } }
const checks = (x, l, t, w, h, s, c = RED) => { x.save(); x.beginPath(); x.rect(l, t, w, h); x.clip(); x.fillStyle = CREAM; x.fillRect(l, t, w, h); x.globalAlpha *= .42; x.fillStyle = c; for (let a = l; a < l + w; a += s * 2) x.fillRect(a, t, s, h); for (let b = t; b < t + h; b += s * 2) x.fillRect(l, b, w, s); x.restore(); };
const bulbs = (x, y, w, sag, n, t, u = 1) => { x.strokeStyle = 'rgba(58,39,26,.6)'; x.lineWidth = 4 * u; x.beginPath(); x.moveTo(0, y); x.quadraticCurveTo(w / 2, y + sag * 2, w, y); x.stroke(); for (let i = 0; i <= n; i++) { const k = i / n, b = y + sag * 4 * k * (1 - k); at(x, k * w, b + 14 * u, 0, u, () => { x.globalAlpha *= .75 + Math.sin(t * 3 + i * 2) * .25; dot(x, 30, 'rgba(255,214,120,.3)'); dot(x, 12, '#FFE3A0'); }); } };
const inside = (x, w, h) => { const g = x.createRadialGradient(w / 2, h * .4, 0, w / 2, h * .4, h * .8); g.addColorStop(0, '#FFE9BE'); g.addColorStop(.5, '#F0CF98'); g.addColorStop(1, '#C79558'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(122,75,39,.13)'; for (let i = 0; i < 12; i++) x.fillRect(w * i / 12, 0, w * .006, h); };
const straw = (x, w, h, u = 1) => { x.lineWidth = 6 * u; for (let i = 0; i < 160; i++) { x.strokeStyle = [HAY, '#C99B3E', '#F0CE7E'][i % 3]; const a = spot(i, 3.1) * w, b = h * (.93 + spot(i, 7.3) * .08); x.beginPath(); x.moveTo(a, b); x.lineTo(a + (spot(i, 5.5) - .5) * 130 * u, b + (spot(i, 9.5) - .6) * 50 * u); x.stroke(); } };

// ---------- save the date: the doors slide open ----------
const leaf = sheet(560, H, (x, w, h) => door(x, w, h));
export const save = saving({
  behind(x, w, h) { inside(x, w, h); straw(x, w, h); }, hot: RED, ink: INK, soft: '#5E4630', ...slabby, name: 150, date: 106, top: 420, room: 1160, from: 3, max: 780, with: { top: 910, room: 760, look: { name: 136 } },
  scene(x, t, photo, say) { const open = smooth((t - 1) / 1.8); bulbs(x, 150, W, 90, 11, t); if (photo) at(x, C, 560, 0, 1, () => { const [a, b] = shape(photo, 560, 520); board(x, a + 70, b + 70); pane(x, a, b, 0, photo); }); say(); const d = open * 700; x.fillStyle = `rgba(58,39,26,${.4 * (1 - open)})`; x.fillRect(0, 0, W, H); x.drawImage(leaf, -20 - d, 0, 560, H); at(x, W + 20 + d, 0, 0, -1, () => x.drawImage(leaf, 0, 0, 560, H), 1); x.fillStyle = '#4A4541'; x.fillRect(0, 0, W, 34); if (t < 2) at(x, C, 960, 0, 1 - smooth((t - .8) / .5), () => { dot(x, 150, CREAM); shoe(x, 120); }); }
});

// ---------- ninong and ninang: a name on a wooden board ----------
export const ask = begging({
  behind(x, w, h) { inside(x, w, h); straw(x, w, h); bulbs(x, 110, w, 80, 11, 1); }, hot: CREAM, ink: '#FFFFFF', soft: '#FBE7CC', colour: INK, ...slabby, size: 150, pad: 34,
  panel(x, w, h) { x.strokeStyle = '#C9A877'; x.lineWidth = 14; for (const k of [-1, 1]) { x.beginPath(); x.moveTo(k * w * .36, -h / 2); x.lineTo(k * w * .2, -h / 2 - 1300); x.stroke(); } board(x, w, h); }, frame: (x, w, h) => board(x, w, h), prop(x, t) { at(x, 0, 0, Math.sin(t * 1.6) * .05, 1, () => { dot(x, 320, CREAM); ring(x, 320, RED, 14); shoe(x, 270); }); }
});

// ---------- thank-you: a drive past the fields ----------
export const thanks = story('fields', 'Past the fields', 'A slow drive down a country road, with your photos on boards by the fence. Made for Barn Doors.', {
  look: { weight: 400, w: 740, name: 104 }, words: { colour: RED, ...slabby, size: 116, y: 800 }, last: { y: 880, hot: CREAM, ink: CREAM, soft: '#FBE7CC' }, hello(x) { at(x, C, 780, 0, 1, () => { board(x, 940, 470); slab(x, -420, -190, 840, 380, 0, CREAM); }); }, close(x, s) { at(x, C, 880, 0, clamp(s), () => board(x, 960, 1040)); },
  scene: travel({ y: 780, gap: 1180, box: [720, 880], pad: 34, frame: (x, w, h) => at(x, w / 2, h / 2, 0, 1, () => board(x, w, h)), tilt: .012,
    world(x, v, t) { const off = (v + 1) * 1180; wash(x, W, H, '#F6D9A6', '#FBEBCF', '#FBEBCF'); at(x, 820 - v * 6, 330, 0, 1, () => { dot(x, 150, 'rgba(255,240,200,.6)'); dot(x, 110, '#FFF4D8'); }); for (const [k, y, c] of [[.12, 1180, '#C9BC7E'], [.25, 1300, '#B0AB67']]) { x.fillStyle = c; x.beginPath(); x.moveTo(0, H); for (let a = 0; a <= W; a += 30) x.lineTo(a, y + Math.sin((a + off * k) / 210) * 60 + Math.sin((a + off * k) / 97) * 14); x.lineTo(W, H); x.fill(); } const b = ((700 - off * .25) % 2300 + 2300) % 2300 - 300; at(x, b, 1230, 0, .8, () => { path(x, [[-130, 0], [-130, -120], [-80, -200], [0, -240], [80, -200], [130, -120], [130, 0]], RED); path(x, [[-44, 0], [-44, -90], [44, -90], [44, 0]], CREAM); }); x.fillStyle = FIELD_G; x.fillRect(0, 1420, W, 500); x.fillStyle = '#7E8F4E'; for (let i = 0; i < 40; i++) x.fillRect(((i * 97 - off) % 1200 + 1200) % 1200 - 60, 1450 + spot(i, 3) * 90, 6, 30); x.fillStyle = '#C9A67A'; x.fillRect(0, 1650, W, 270); x.fillStyle = 'rgba(122,75,39,.25)'; for (let i = 0; i < 6; i++) x.fillRect(((i * 260 - off * 1.2) % 1560 + 1560) % 1560 - 200, 1770, 130, 16); x.fillStyle = CREAM; for (const y of [1445, 1525]) x.fillRect(0, y, W, 26); for (let i = -1; i < 7; i++) x.fillRect(i * 200 - (off % 200), 1405, 34, 220); },
    hold(x, w, h) { x.fillStyle = DARKW; for (const k of [-1, 1]) x.fillRect(k * w * .32 - 18, h / 2 - 20, 36, 1620 - 780 - h / 2 + 20); } })
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { const u = w / 1080; checks(x, 0, 0, w, h, w * .03); slab(x, w * .07, h * .05, w * .86, h * .9, 6 * u, CREAM, RED, 5 * u); at(x, w / 2, h * .13, 0, u, () => shoe(x, 86, DARKW)); invite(x, w, h, links, { hot: RED, ink: INK, ...slabby, size: .115, top: .19, room: .47, y: .69, q: .255 }); },
  sign(x, w, h, links) {   // the front of the barn
    const u = w / 1080; wash(x, w, h, '#F6D9A6', '#FBEBCF', '#D9C68F'); const roof = [[w * .02, h * .3], [w * .16, h * .11], [w * .5, h * .02], [w * .84, h * .11], [w * .98, h * .3]]; x.save(); x.beginPath(); roof.concat([[w * .94, h], [w * .06, h]]).forEach(p => x.lineTo(...p)); x.clip(); planks(x, 0, 0, w, h, RED, 18, u); x.restore(); x.strokeStyle = CREAM; x.lineWidth = 26 * u; x.lineJoin = 'round'; x.beginPath(); roof.forEach(p => x.lineTo(...p)); x.stroke(); at(x, w / 2, h * .13, 0, u, () => { slab(x, -110, -88, 220, 176, 0, NIGHTY, CREAM, 14); shoe(x, 62, HAY); }); slab(x, w * .12, h * .24, w * .76, h * .4, 0, CREAM, DARKW, 12 * u); signed(x, w, h, links, { hot: RED, ink: INK, ...slabby, size: .125, top: .26, room: .36, max: .68, box: [.12, .69, .76], q: .25, head: .05, paint: (l, t, a, b) => { slab(x, l, t, a, b, 0, CREAM, DARKW, 12 * u); } }); straw(x, w, h, u); },
  four(x, w, h, url, head, hint) { const u = w / 1080; checks(x, 0, 0, w, h, w * .04); slab(x, w * .09, h * .065, w * .82, h * .87, 8 * u, CREAM, RED, 6 * u); at(x, w / 2, h * .14, 0, u, () => shoe(x, 74, DARKW)); tablecard(x, w, h, url, head, hint, { hot: RED, ink: INK, ...slabby, top: .265, code: .35, q: .43, foot: .79, max: .66 }); }
};

// ---------- seat finder: the stable door ----------
const stall = cls => svg('pic ' + cls, '<svg viewBox="0 0 240 230"><rect class="post" x="14" y="4" width="212" height="226"/><rect class="dark" x="30" y="18" width="180" height="208"/><g class="upper"><rect class="dr" x="30" y="18" width="180" height="100"/><path class="x" d="M36 24h168v88H36ZM36 24l168 88M204 24L36 112"/></g><g><rect class="dr" x="30" y="122" width="180" height="104"/><path class="x" d="M36 128h168v92H36ZM36 128l168 92M204 128L36 220"/></g></svg>');
export const seat = finder(() => stall('stall'), found('barned', n => `Come on in, ${n}!`, (table, rest) => box('stable', box('inner', ...table, ...rest), box('leafy'), box('lower')), 'Sitting with'));

// ---------- photo wall: patchwork ----------
export const wall = hung('patch', () => '', .5);

// ---------- gift registry: milk cans ----------
export const gifts = tabbed('cans', () => '<path class="handle" d="M34 40q-14 8-10 26M86 40q14 8 10 26"/><path class="can" d="M44 20h32v12c0 8 14 12 14 26v40a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6V58c0-14 14-18 14-26Z"/><rect class="lid" x="38" y="10" width="44" height="12" rx="5"/><path class="rib" d="M30 64h60M30 92h60"/><path class="bow" d="M60 78C46 66 42 90 60 78C78 66 74 90 60 78Z"/>');
