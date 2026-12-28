// The Level 30 collection. Hit the block to win the date, a game cartridge, an arcade cabinet, a treasure chest with your table in it,
// photos in the inventory, power-ups and a run past every photo.
import { K } from './lib.js';
import { words, dot, ease, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, sheet } from './thanks.js';
import { code } from './print.js';
import { C, spot, put, slab, path, stack, svg, pane, story, tablecard, finder, tabbed, dated, invite, signed, travel, hung, found, box } from './set.js';

const NIGHT = P.bg, PINK = P.me, AQUA = P.accent, GOLD = P.mono, WHITE = '#FFFFFF', GRASS = '#3FB56B', DIRT = '#8A4B2F', SKIN = '#F6C79B', game = { family: P.display, weight: 400 }, level = () => /\d+/.exec(K.words.video)?.[0];

// ---------- drawings: every one is a little picture in squares ----------
const INKS = { p: PINK, a: AQUA, g: GOLD, w: WHITE, s: SKIN, k: '#0A0718', b: '#5B49C9', d: DIRT, o: '#C97A1B', r: '#E0344F', e: GRASS };
const px = (x, rows, u) => { const n = rows[0].length; rows.forEach((r, j) => [...r].forEach((c, i) => { if (INKS[c]) { x.fillStyle = INKS[c]; x.fillRect((i - n / 2) * u, (j - rows.length / 2) * u, u + .5, u + .5); } })); };
const HERO = [['..pppp..', '.pppppp.', '.ksssk..', '.sskss..', '..sss...', '.aaaaa..', 'saaaaas.', '..bbbb..', '..b..b..', '.kk..kk.'], ['..pppp..', '.pppppp.', '.ksssk..', '.sskss..', '..sss...', '.aaaaas.', '.saaaa..', '..bbbb..', '.b...b..', 'kk....kk']];
const LOVE = ['.pp.pp.', 'ppppppp', 'pwppppp', '.ppppp.', '..ppp..', '...p...'], COIN = ['..gggg..', '.gwwogg.', 'gwggoggg', 'gwggoggg', 'gwggoggg', 'gwggoggg', '.gggggg.', '..gggg..'], CUP = ['gggggggg', 'g.gwgg.g', 'g.gwgg.g', '.ggwggg.', '..gggg..', '...gg...', '...gg...', '..gggg..'];
const block = (x, s, hit) => { slab(x, -s / 2, -s / 2, s, s, 0, hit ? '#8A6A3A' : GOLD); x.fillStyle = hit ? '#5E4522' : '#C97A1B'; x.fillRect(-s / 2, s * .4, s, s * .1); x.fillRect(s * .4, -s / 2, s * .1, s); if (!hit) words(x, '?', { cx: -s * .03, y: s * .24, size: s * .56, ...game, colour: '#7A3E08', max: s }); for (const [a, b] of [[-.4, -.4], [.3, -.4], [-.4, .3], [.3, .3]]) { x.fillStyle = '#7A3E08'; x.fillRect(a * s, b * s, s * .08, s * .08); } };
const dusk = (x, w, h, u = 1) => { x.fillStyle = NIGHT; x.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { x.fillStyle = [WHITE, AQUA, PINK, GOLD][i % 4]; x.globalAlpha = .25 + spot(i, 3.3) * .6; const s = (i % 5 ? 6 : 10) * u; x.fillRect(Math.round(spot(i, 7.7) * w / s) * s, Math.round(spot(i, 5.1) * h / s) * s, s, s); } x.globalAlpha = 1; };
const land = (x, l, y, w, h, off = 0) => { x.fillStyle = DIRT; x.fillRect(l, y, w, h); x.fillStyle = GRASS; x.fillRect(l, y, w, 36); for (let i = -1; i * 72 < w + 72; i++) { const a = l + i * 72 - (off % 72); x.fillStyle = GRASS; x.fillRect(a, y + 36, 36, 18); x.fillStyle = '#6E3822'; x.fillRect(a + 12, y + 84 + (i & 1) * 48, 24, 14); } };
const panelOf = (x, l, t, w, h, u = 1, c = AQUA) => { x.fillStyle = '#0D0A22'; x.fillRect(l, t, w, h); x.fillStyle = c; const b = 10 * u; x.fillRect(l + b, t, w - b * 2, b); x.fillRect(l + b, t + h - b, w - b * 2, b); x.fillRect(l, t + b, b, h - b * 2); x.fillRect(l + w - b, t + b, b, h - b * 2); };

// ---------- save the date: hit the block ----------
export function save(photo) {
  const sky = sheet(W, H, x => { dusk(x, W, H); land(x, 0, 1640, W, 280); });
  return { seconds: 15, music: 15, poster: 11, still: 11, draw(x, t) {
    const a = d => ease((t - d) / .4), hits = [2, 3, 4], n = hits.filter(h => t > h + .28).length, big = clamp((t - 5) / .5), run = Math.min(C, -100 + t * 420), jump = Math.max(0, ...hits.map(h => Math.sin(clamp((t - h) / .56) * Math.PI))); x.drawImage(sky, 0, 0); words(x, '1UP', { cx: 130, y: 110, size: 36, ...game, colour: AQUA, max: 200 }); words(x, String((n * 1000 + (t > 5 ? 2000 : 0))).padStart(6, '0'), { cx: 850, y: 110, size: 36, ...game, colour: GOLD, max: 300 });
    if (big < 1) { at(x, C, 1130 - Math.max(0, ...hits.map(h => Math.sin(clamp((t - h - .24) / .2) * Math.PI))) * 40, 0, 1, () => block(x, 170, n > 2)); hits.forEach(h => { const s = t - h - .28; if (s > 0 && s < .7) at(x, C, 1000 - Math.sin(s / .7 * Math.PI * .7) * 330, 0, Math.abs(Math.cos(s * 12)) + .1, () => px(x, COIN, 16), 1); }); if (t < 1.8) put(x, 'Press start', 700, 64, { ...game, colour: WHITE, alpha: Math.floor(t * 3) % 2 ? .2 : 1 }); }
    if (big > 0) { const top = 230, h = 1130, k = Math.round(big * 6) / 6; at(x, C, top + h / 2, 0, 1, () => panelOf(x, -480, -h / 2, 960, h), k); if (big >= 1) { let y = top + 60; if (photo) { at(x, C, y + 190, 0, 1, () => { x.fillStyle = PINK; x.fillRect(-200, -200, 400, 400); pane(x, 376, 376, 0, photo); }); y += 400; } else { at(x, C, y + 70, 0, 1 + Math.sin(t * 6) * .05, () => px(x, LOVE, 18)); y += 140; }
      stack(x, dated({ hot: GOLD, ink: PINK, soft: P.mute, first: AQUA, ...game, name: 92, date: 54 }), { top: y + 10, room: top + h - 60 - y, max: 820, centre: 1, alpha: i => t > 5.7 + i * .35 ? 1 : 0 }); } }
    at(x, run, 1580 - jump * 230, 0, 1, () => px(x, HERO[run < C || jump > .05 ? Math.floor(t * 9) % 2 : 0], 15)); if (t > 6) for (let i = 0; i < 26; i++) { const s = t - 6 - spot(i, 3) * .5; if (s < 0 || s > 5) continue; x.fillStyle = [PINK, AQUA, GOLD, WHITE][i % 4]; x.fillRect(Math.round((60 + spot(i, 9.1) * 960) / 14) * 14, Math.round((s * 420) / 14) * 14, 14, 14); }
  } };
}

// ---------- thank-you: the bonus level ----------
export const thanks = story('bonus', 'Bonus level', 'A little hero runs and jumps past every one of your photos. Made for Level 30.', {
  look: { weight: 400, w: 800, size: 46, name: 74 }, words: { colour: GOLD, ...game, size: 74, y: 800, ink: WHITE }, last: { y: 860, hot: PINK, ink: WHITE, soft: AQUA }, hello(x) { panelOf(x, 90, 560, 900, 420); }, close(x, s, t) { x.globalAlpha = clamp(s); panelOf(x, 70, 380, 940, 960, 1, GOLD); at(x, C, 330, 0, 1, () => px(x, CUP, 22)); },
  scene(photos, T) { const sky = sheet(W, H, x => dusk(x, W, H)), go = travel({ y: 800, gap: 1180, tilt: 0, shade: 0, box: [700, 880], pad: 20, glide: 1.2, frame: (x, w, h, i) => { x.fillStyle = [AQUA, PINK, GOLD][i % 3]; x.fillRect(10, 0, w - 20, h); x.fillRect(0, 10, w, h - 20); },
    world(x, v) { x.drawImage(sky, 0, 0); const off = (v + 1) * 1180; for (let i = 0; i < 6; i++) { x.fillStyle = '#241C52'; const a = ((i * 330 - off * .4) % 1980 + 1980) % 1980 - 330, h = 260 + spot(i, 6.1) * 300; for (let k = 0; k < 5; k++) x.fillRect(a + k * 36, 1500 - h * (k + 1) / 5, 330 - k * 72, h / 5 + 1); } land(x, 0, 1500, W, 420, off); for (let i = -1; i < 4; i++) { const g = Math.floor(off / 590) + i, a = g * 590 - off + 885; at(x, a, 1420, 0, 1, () => g % 2 ? px(x, ['..eeee..', '.ewewee.', 'eeeeeeee', 'eeeeeeee', '..dddd..'], 18) : px(x, COIN, 11)); } } })(photos, T);
    return (x, t) => { go(x, t); let v = 0; for (let i = 0; i <= photos.length; i++) { const p = clamp((t - T.start - i * T.each + .6) / 1.2); if (p > 0 && p < 1) v = p; } if (t < T.last + .5) at(x, C, 1425 - Math.sin(v * Math.PI) * 190, 0, 1, () => px(x, HERO[v ? Math.floor(t * 9) % 2 : 0], 15)); }; }
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) {   // a game cartridge
    const u = w / 1080; dusk(x, w, h, u); slab(x, w * .05, h * .035, w * .9, h * .93, 40 * u, '#4A3E8C'); x.fillStyle = '#38306E'; for (let i = 0; i < 6; i++) x.fillRect(w * .2, h * (.052 + i * .011), w * .6, h * .005); panelOf(x, w * .1, h * .135, w * .8, h * .765, u, PINK); at(x, w / 2, h * .185, 0, 1, () => { for (const k of [-1, 0, 1]) at(x, k * w * .1, 0, 0, 1, () => px(x, LOVE, w * .0105)); }); invite(x, w, h, links, { hot: PINK, soft: AQUA, ...game, size: .068, top: .215, room: .4, max: .7, y: .64, q: .27 }); path(x, [[w * .44, h * .925], [w * .56, h * .925], [w * .5, h * .95]], '#38306E'); },
  sign(x, w, h, links) {   // an arcade cabinet
    const u = w / 1080; dusk(x, w, h, u); path(x, [[w * .06, h * .03], [w * .94, h * .03], [w * .94, h * .985], [w * .06, h * .985]], '#4A3E8C'); panelOf(x, w * .1, h * .05, w * .8, h * .105, u, GOLD); words(x, level() ? `Level ${level()}` : 'Player one', { cx: w / 2, y: h * .117, size: w * .075, ...game, colour: PINK, max: w * .7 }); panelOf(x, w * .1, h * .18, w * .8, h * .39, u, AQUA); signed(x, w, h, links, { hot: PINK, soft: AQUA, ...game, size: .075, top: .2, room: .35, max: .7, box: [.1, .715, .8], q: .26, head: .042, boxHot: GOLD, paint: (l, t, a, b) => panelOf(x, l, t, a, b, u, PINK) }); path(x, [[w * .06, h * .6], [w * .94, h * .6], [w * .98, h * .69], [w * .02, h * .69]], '#2E2660'); at(x, w * .27, h * .64, 0, u, () => { slab(x, -9, -40, 18, 60, 4, WHITE); at(x, 0, -48, 0, 1, () => dot(x, 30, PINK)); }); for (const [i, c] of [AQUA, GOLD, PINK, GRASS].entries()) at(x, w * (.55 + i * .1), h * (.65 - (i % 2) * .015), 0, u, () => { dot(x, 34, '#0A0718'); at(x, 0, -6, 0, 1, () => dot(x, 28, c)); }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; dusk(x, w, h, u); panelOf(x, w * .06, h * .045, w * .88, h * .91, u * 1.4, AQUA); at(x, w / 2, h * .13, 0, 1, () => px(x, HERO[0], w * .014)); tablecard(x, w, h, url, head, hint, { hot: PINK, ...game, top: .25, code: .33, q: .46, max: .72 }); }
};

// ---------- seat finder: open the chest ----------
const squares = (rows, u) => rows.map((r, j) => [...r].map((c, i) => INKS[c] ? `<rect x="${i * u}" y="${j * u}" width="${u + .3}" height="${u + .3}" fill="${INKS[c]}"/>` : '').join('')).join('');
const LID = ['.dddddddddddd.', 'dooooooooooood', 'dooooooooooood', 'dooooooooooood', 'gggggggggggggg'], BASE = ['gggggwkkwggggg', 'dooooowwoooood', 'dooooooooooood', 'dooooooooooood', 'dddddddddddddd'];
const chest = cls => svg('pic ' + cls, `<svg viewBox="0 0 224 170"><g class="lid">${squares(LID, 16)}</g><g transform="translate(0 80)">${squares(BASE, 16)}</g></svg>`);
export const seat = finder(() => chest('chest'), found('loot', n => `Item found, ${n}!`, (table, rest) => [box('item', ...table, ...rest), chest('chest open')], 'Party:'));

// ---------- photo wall: the inventory ----------
export const wall = hung('slot', i => `<b class="count">x${i + 1}</b>`, .6);

// ---------- gift registry: power-ups ----------
const ITEMS = [LOVE, COIN, ['...ww...', '...ww...', '..aaaa..', '.a.aaaa.', 'a.aaaaaa', 'aaaaaaaa', 'aaaaaaaa', '.aaaaaa.']];
export const gifts = tabbed('power', i => { const r = ITEMS[i % 3], u = 9; return `<path class="cell" d="M14 4h92v6h6v88h-6v6H14v-6H8V10h6Z"/><g transform="translate(${60 - r[0].length * u / 2} ${54 - r.length * u / 2})">${squares(r, u)}</g>`; });
