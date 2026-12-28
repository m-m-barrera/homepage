// The Lanterns collection. Lanterns let go over a lake, a lantern card, a lake full of lights, a name on paper that glows,
// a lantern that rises with your table, photos lit from below and every photo floating up into the night.
import { words, dot, ring, clamp } from './art.js';
import { W, H, P } from './video.js';
import { at, smooth } from './thanks.js';
import { code } from './print.js';
import { C, TAU, spot, wash, slab, path, svg, round, story, tablecard, finder, tabbed, saving, invite, signed, begging, travel, hung, found, box } from './set.js';

const GLOW = P.me, NIGHT = P.bg, CREAM = P.ink, FLAME = '#FFD98A', DEEP = '#C9622B', PLUM = '#3A2F63', BROWN = '#4A2412', quiet = { family: P.display, weight: 600 };

// ---------- drawings ----------
const dusk = (x, w, h) => { wash(x, w, h, '#120F26', NIGHT, '#3B2A55'); for (let i = 0; i < 70; i++) at(x, spot(i, 3.7) * w, spot(i, 8.1) * h * .7, 0, w / 1080, () => dot(x, 1.5 + spot(i, 5) * 3, 'rgba(251,239,217,.6)')); };
// a paper lantern s wide with its flame at 0,0
function lamp(x, s, a = 1, plain) { const h = s * 1.3; if (!plain) { const g = x.createRadialGradient(0, -h * .4, 0, 0, -h * .4, s * 1.5); g.addColorStop(0, `rgba(242,158,76,${.42 * a})`); g.addColorStop(1, 'rgba(242,158,76,0)'); x.fillStyle = g; x.fillRect(-s * 1.5, -h * .4 - s * 1.5, s * 3, s * 3); } const f = x.createLinearGradient(0, 0, 0, -h); f.addColorStop(0, FLAME); f.addColorStop(.35, GLOW); f.addColorStop(1, DEEP); x.fillStyle = f; x.beginPath(); x.moveTo(-s * .34, 0); x.bezierCurveTo(-s * .44, -h * .4, -s * .58, -h * .6, -s * .47, -h * .88); x.quadraticCurveTo(0, -h * 1.1, s * .47, -h * .88); x.bezierCurveTo(s * .58, -h * .6, s * .44, -h * .4, s * .34, 0); x.closePath(); x.fill(); x.strokeStyle = 'rgba(74,36,18,.22)'; x.lineWidth = Math.max(1, s * .012); for (const k of [-.5, 0, .5]) { x.beginPath(); x.moveTo(k * s * .5, 0); x.quadraticCurveTo(k * s * 1.05, -h * .55, k * s * .6, -h * .96); x.stroke(); } x.fillStyle = '#FFF3CF'; x.beginPath(); x.ellipse(0, 0, s * .34, s * .05, 0, 0, TAU); x.fill(); }
const drift = (x, w, h, t, n, u = 1, small = 34, big = 90) => { for (let i = 0; i < n; i++) { const s = (small + spot(i, 5.3) * (big - small)), y = h * 1.1 - ((t * (26 + s * .7) * u + spot(i, 7.7) * h * 1.25) % (h * 1.25)); at(x, spot(i, 3.3) * w + Math.sin(t * .6 + i) * 26 * u, y, Math.sin(t * .8 + i) * .07, u, () => lamp(x, s, .8)); } };
const lake = (x, w, h, y, t = 0, u = 1) => { const g = x.createLinearGradient(0, y, 0, h); g.addColorStop(0, '#4A3560'); g.addColorStop(1, '#15112A'); x.fillStyle = g; x.fillRect(0, y, w, h - y); x.fillStyle = '#1B1533'; x.beginPath(); x.moveTo(0, y + 2); for (let i = 0; i <= 12; i++) x.lineTo(w * i / 12, y - (20 + spot(i, 4.4) * 70) * u); x.lineTo(w, y + 2); x.fill(); for (let i = 0; i < 34; i++) { x.globalAlpha = .2 + spot(i, 6) * .4; slab(x, spot(i, 3.9) * w + Math.sin(t + i) * 16 * u, y + 14 * u + spot(i, 7.1) * (h - y), (30 + spot(i, 2) * 90) * u, 6 * u, 3 * u, GLOW); } x.globalAlpha = 1; };
// the paper of a lantern, w by h around the middle, lit from below
const paper = (x, w, h, u = 1) => { const g = x.createLinearGradient(0, h / 2, 0, -h / 2); g.addColorStop(0, '#FFF1C9'); g.addColorStop(.6, '#FBD79A'); g.addColorStop(1, '#F2B269'); x.save(); x.shadowColor = 'rgba(242,158,76,.8)'; x.shadowBlur = 60 * u; x.fillStyle = g; x.beginPath(); x.moveTo(-w * .38, h / 2); x.bezierCurveTo(-w * .44, h * .2, -w * .53, -h * .1, -w * .48, -h * .38); x.quadraticCurveTo(-w * .46, -h * .5, 0, -h * .5); x.quadraticCurveTo(w * .46, -h * .5, w * .48, -h * .38); x.bezierCurveTo(w * .53, -h * .1, w * .44, h * .2, w * .38, h / 2); x.closePath(); x.fill(); x.restore(); slab(x, -w * .385, h / 2 - 8 * u, w * .77, 16 * u, 8 * u, '#A8703F'); };

// ---------- save the date: let them go ----------
export const save = saving({
  behind(x, w, h) { dusk(x, w, h); lake(x, w, h, 1500); }, hot: '#8A3512', ink: BROWN, soft: '#6B4022', ...quiet, name: 144, date: 110, top: 560, room: 700, max: 660, from: 4, with: { top: 960, room: 480, max: 640, look: { name: 110, date: 88 } },
  scene(x, t, photo, say) { drift(x, W, H * .82, t, 20 * clamp(t / 4) | 0, 1); const up = smooth((t - .5) / 3.2), s = .32 + up * .68; at(x, C, 1560 - up * 640, Math.sin(t * .9) * .02 * (1 - clamp((t - 3.5) / 1)), s, () => { const tall = photo ? 1240 : 1060; paper(x, 900, tall); at(x, 0, tall / 2 + 34, 0, 1, () => { const f = 1 + Math.sin(t * 11) * .1; path(x, [[-22, 0], [0, -76 * f], [22, 0]], '#FFF7DC'); dot(x, 22, '#FFF7DC'); slab(x, -60, 18, 120, 14, 7, '#A8703F'); }); if (photo) { x.save(); x.globalAlpha = smooth((t - 3.2) / .8); at(x, 0, -290, 0, 1, () => { round(x, 230, photo); ring(x, 236, '#A8703F', 12); }); x.restore(); } }); say(); }
});

// ---------- ninong and ninang: a name on a lantern ----------
export const ask = begging({
  behind(x, w, h) { dusk(x, w, h); drift(x, w, h, 4, 12); }, hot: '#8A3512', ink: BROWN, soft: '#6B4022', colour: CREAM, ...quiet, size: 200, pad: 24, r: 10, panel(x, w, h) { paper(x, w * 1.04, h * 1.12); }, frame(x, w, h) { x.save(); x.shadowColor = 'rgba(242,158,76,.9)'; x.shadowBlur = 50; slab(x, -w / 2, -h / 2, w, h, 26, FLAME); x.restore(); }, prop(x, t) { at(x, 0, 260, Math.sin(t) * .04, 1, () => lamp(x, 480)); }
});

// ---------- thank-you: up into the night ----------
export const thanks = story('aloft', 'Into the night', 'Your photos glow and float up past the camera, one lantern after another. Made for Sky Lanterns.', {
  look: { weight: 600, w: 740, name: 138, wide: 780 }, words: { colour: GLOW, ...quiet, ink: CREAM, size: 150, y: 860 }, last: { y: 900, hot: GLOW, ink: CREAM, soft: P.mute }, hello(x) { slab(x, 90, 620, 900, 460, 60, 'rgba(26,22,48,.8)'); }, close(x, s) { x.globalAlpha = clamp(s); slab(x, 80, 380, 920, 1080, 60, 'rgba(26,22,48,.88)', GLOW, 4); at(x, C, 420, 0, 1, () => lamp(x, 130)); },
  scene: travel({ axis: 'y', y: 900, gap: 1500, tilt: .025, shade: 0, bob: 12, box: [680, 860], pad: 52, foot: 30, r: 10, frame: (x, w, h) => { const g = x.createLinearGradient(0, h, 0, 0); g.addColorStop(0, '#FFF1C9'); g.addColorStop(.5, '#F6BE74'); g.addColorStop(1, DEEP); x.fillStyle = g; x.beginPath(); x.moveTo(w * .07, h); x.quadraticCurveTo(-w * .015, h * .5, w * .025, h * .08); x.quadraticCurveTo(w / 2, -h * .03, w * .975, h * .08); x.quadraticCurveTo(w * 1.015, h * .5, w * .93, h); x.closePath(); x.fill(); }, hold(x, w, h) { const g = x.createRadialGradient(0, 0, w * .3, 0, 0, w * .95); g.addColorStop(0, 'rgba(242,158,76,.55)'); g.addColorStop(1, 'rgba(242,158,76,0)'); x.fillStyle = g; x.fillRect(-w, -h, w * 2, h * 2); at(x, 0, h / 2 + 22, 0, 1, () => dot(x, 24, '#FFF7DC')); },
    world(x, v, t) { const off = (v + 1) * 1500; dusk(x, W, H); if (off < 3000) { x.save(); x.translate(0, off * .55); lake(x, W, H, 1480, t); x.restore(); } x.save(); drift(x, W, H, t + off / 260, 22, 1, 26, 84); x.restore(); } })
});

// ---------- the printed pieces ----------
export const print = {
  card(x, w, h, links) { const u = w / 1080; dusk(x, w, h); for (const [a, b, s] of [[.1, .15, 90], [.92, .12, 110], [.06, .55, 60], [.95, .6, 70], [.09, .97, 100], [.92, .97, 80]]) at(x, w * a, h * b, 0, u, () => lamp(x, s)); at(x, w / 2, h * .495, 0, 1, () => paper(x, w * .86, h * .9, u)); invite(x, w, h, links, { hot: '#8A3512', ink: BROWN, soft: '#6B4022', ...quiet, size: .14, top: .1, room: .54, max: .68, y: .69, q: .235 }); },
  sign(x, w, h, links) { const u = w / 1080; dusk(x, w, h); lake(x, w, h, h * .66, 1, u); for (const [a, b, s] of [[.13, .1, 130], [.86, .08, 160], [.5, .07, 90], [.05, .3, 80], [.95, .36, 100], [.1, .56, 120], [.9, .6, 70], [.31, .05, 56], [.7, .045, 60]]) at(x, w * a, h * (b + .03), spot(a * 10, 3) * .2 - .1, u, () => lamp(x, s)); signed(x, w, h, links, { hot: GLOW, ink: CREAM, soft: P.mute, ...quiet, size: .165, top: .15, room: .44, max: .78, box: [.12, .72, .76], q: .25, boxHot: '#8A3512', boxInk: BROWN, head: .056, paint: (l, t, a, b) => { x.save(); x.shadowColor = 'rgba(242,158,76,.8)'; x.shadowBlur = 50 * u; slab(x, l, t, a, b, 30 * u, '#FBE0AE'); x.restore(); } }); },
  four(x, w, h, url, head, hint) { const u = w / 1080; dusk(x, w, h); at(x, w / 2, h * .49, 0, 1, () => paper(x, w * .86, h * .88, u)); tablecard(x, w, h, url, head, hint, { hot: '#8A3512', ink: BROWN, ...quiet, top: .19, code: .275, q: .46, foot: .74, max: .64 }); }
};

// ---------- seat finder: it rises with your table ----------
const LAMP = '<path class="lp" d="M-20 0C-26-24-34-36-28-54Q0-66 28-54C34-36 26-24 20 0Z"/><ellipse class="fl2" rx="20" ry="3.500"/>';
const lights = () => svg('pic lights', `<svg viewBox="0 0 340 200">${[[60, 150, 1], [128, 110, .7], [178, 172, 1.2], [238, 104, .8], [292, 156, 1]].map(([a, b, s], i) => `<g transform="translate(${a} ${b}) scale(${s})"><g class="lift" style="--i:${i}">${LAMP}</g></g>`).join('')}</svg>`);
export const seat = finder(lights, found('risen', n => `This one’s yours, ${n}`, (table, rest) => [box('paperlamp', ...table, ...rest), box('wick')], 'Glowing with'));

// ---------- photo wall: lit from below ----------
export const wall = hung('lit2', () => '', .55);

// ---------- gift registry: three paper lanterns ----------
export const gifts = tabbed('lampions', i => ['<path class="str" d="M60 0V14M60 88V106"/><ellipse class="lp" cx="60" cy="52" rx="42" ry="35"/><path class="ribs" d="M44 20q-22 32 0 64M60 17V87M76 20q22 32 0 64"/><rect class="cap2" x="44" y="12" width="32" height="8" rx="3"/><rect class="cap2" x="44" y="84" width="32" height="8" rx="3"/>', '<path class="str" d="M60 0V16"/><path class="cap2" d="M28 24L60 10L92 24Z"/><path class="lp" d="M32 24H88V88H32Z"/><path class="ribs" d="M60 24V88M32 56H88"/><path class="cap2" d="M26 88H94V97H26Z"/>', '<path class="str" d="M60 0V10M60 98V108"/><rect class="lp" x="36" y="16" width="48" height="76" rx="9"/><path class="ribs" d="M36 31H84M36 46H84M36 61H84M36 76H84"/><rect class="cap2" x="44" y="8" width="32" height="9" rx="3"/><rect class="cap2" x="44" y="91" width="32" height="9" rx="3"/>'][i % 3]);
