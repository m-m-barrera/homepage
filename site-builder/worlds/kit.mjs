// The pieces a design's world is put together from (see weddings.mjs and events.mjs). Each piece dresses one part of the standard invitation;
// a world picks its pieces and adds what only it has: the rider and stops on the program's path, the art behind the RSVP, its colours and headings.
import { show } from './programs.mjs';
export const uri = (w, h, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}' width='${w}' height='${h}'>${body}</svg>`)}")`;
export const icon = (body, w = 64, h = w) => `<svg class="ic" viewBox="0 0 ${w} ${h}" aria-hidden="true">${body}</svg>`;
export const around = (n, f) => Array.from({ length: n }, (_, i) => f(i * 360 / n, i)).join('');
const inner = svg => /viewBox="0 0 (\S+) (\S+)"[^>]*>([\s\S]*)<\/svg>$/.exec(svg);

// ---------- the art behind the RSVP: 1440 wide, and a phone sees the middle 480 ----------
export const ground = (body, tall = 300) => `<svg class="deco ground" viewBox="0 0 1440 ${tall}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${body}</svg>`;
export const put = (svg, x, y, k = 1, turn = 0) => { const [, w, h, body] = inner(svg); return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${k}) translate(${-w / 2} ${-h})">${body}</g>`; };   // stands on (x, y)
export const row = (svgs, y, k = 1.4, step = 110) => Array.from({ length: Math.ceil(1500 / step) }, (_, i) => put([].concat(svgs)[i % [].concat(svgs).length], 20 + i * step, y + [0, 14, -10, 8][i % 4], k * [1, .8, 1.15, .9][i % 4], [-5, 4, 0, 7][i % 4])).join('');
export const hills = (back, front) => `<path d="M0 150Q180 50 380 134T760 114T1110 100T1440 140V300H0Z" fill="${back}"/><path d="M0 216Q240 136 520 204T1000 182T1440 208V300H0Z" fill="${front}"/>`;
export const waves = (a, b, c) => [[a, 150], [b, 192], [c, 236]].map(([f, y], i) => `<path d="M0 ${y}${Array.from({ length: 12 }, (_, k) => `Q${k * 120 + 30} ${y - 22 + i * 4} ${k * 120 + 60} ${y}T${k * 120 + 120} ${y}`).join('')}V300H0Z" fill="${f}"/>`).join('');
export const skyline = (wall, light) => { const tops = [190, 150, 210, 120, 176, 90, 200, 140, 184, 110, 206, 156, 130, 196, 100, 180, 146, 204, 126, 170]; return tops.map((y, i) => `<path d="M${i * 72} 300V${y}h${[66, 58, 72][i % 3]}V300Z" fill="${wall}"/>` + [0, 1, 2, 3].map(k => (i * 3 + k * 5) % 4 ? `<path d="M${i * 72 + 12 + (k % 2) * 24} ${y + 16 + (k >> 1) * 30}h12v14h-12z" fill="${light}"/>` : '').join('')).join(''); };
export const pine = (c, trunk = '#6B4A2E') => icon(`<path d="M28 92h8V80h-8z" fill="${trunk}"/><path d="M32 0L50 30H42L56 56H46L62 84H2L18 56H8L22 30H14Z" fill="${c}"/>`, 64, 92);

// ---------- small drawings more than one world uses ----------
export const heart = (c, x = 32, y = 34, k = 1) => `<path transform="translate(${x} ${y}) scale(${k}) translate(-32 -32)" d="M32 54C2 34 12 10 24 12C29 13 31 17 32 21C33 17 35 13 40 12C52 10 62 34 32 54Z" fill="${c}"/>`;
export const bloom = (n, c, mid, rx = 8, ry = 15, off = 15, r = 7) => icon(around(n, a => `<ellipse cx="32" cy="${32 - off}" rx="${rx}" ry="${ry}" transform="rotate(${a} 32 32)" fill="${c}"/>`) + `<circle cx="32" cy="32" r="${r}" fill="${mid}"/>`);
export const palm = c => icon(`<path d="M34 128Q26 74 40 34" stroke="#5B3A24" stroke-width="8" fill="none"/><path d="M40 34Q10 8 0 40Q18 26 40 34ZM40 34Q70 8 82 40Q62 26 40 34ZM40 34Q26 0 4 12Q26 14 40 34ZM40 34Q54 0 76 12Q54 14 40 34ZM40 34Q18 42 18 68Q30 48 40 34ZM40 34Q62 42 62 68Q50 48 40 34Z" fill="${c}"/>`, 82, 128);
export const flake = c => icon(`<g stroke="${c}" stroke-width="4" stroke-linecap="round">${around(6, a => `<path transform="rotate(${a} 32 32)" d="M32 32V4M32 14L24 7M32 14L40 7" fill="none"/>`)}</g>`);

// ---------- the program's path ----------
const line = (a, b, wa, wb, more = '') => `#invite .way .under{stroke:${a};stroke-width:${wa};${more}}#invite .way .drawn{stroke:${b};stroke-width:${wb};stroke-linecap:round}`;
const PATHS = {
  thread: (a, b) => line(a, b, 1.5, 2.5, 'stroke-dasharray:6 7'),
  dots: (a, b) => line(a, b, 3, 4, 'stroke-dasharray:.1 11;stroke-linecap:round'),
  ribbon: (a, b) => line(a, b, 12, 12, 'opacity:.35'),
  glow: (a, b) => line(a, b, 2, 3.5, 'opacity:.45') + `#invite .way .drawn{filter:drop-shadow(0 0 7px ${b})}`,
  track: (a, b, c) => line(a, a, 30, 30) + `#invite .way .over-line{display:block;stroke:${b};stroke-width:20;stroke-dasharray:${c || '4 12'}}`,
  road: (a, b) => line(a, b, 34, 4) + '#invite .way .over-line{display:block;stroke:#fff;stroke-width:2.500;stroke-dasharray:12 14;opacity:.7}',
  stripes: (a, b, c) => line(a, a, 34, 34) + `#invite .way .under{opacity:1}#invite .way .over-line{display:block;stroke:${b};stroke-width:20}#invite .way .drawn{stroke:${c};stroke-width:7}#invite .way svg{isolation:isolate}`,
  stones: (a, b) => line(a, b, 16, 16, 'stroke-dasharray:.1 27;stroke-linecap:round')
};

// ---------- shapes the couple's colours come in ----------
const petal = (n, rx, ry, off) => around(n, a => `<ellipse cx='50' cy='${50 - off}' rx='${rx}' ry='${ry}' transform='rotate(${a} 50 50)'/>`);
export const star = (n, R, r, c = 50) => 'M' + Array.from({ length: n * 2 }, (_, i) => { const a = i * Math.PI / n - Math.PI / 2, q = i % 2 ? r : R; return `${(c + q * Math.cos(a)).toFixed(1)} ${(c + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
export const SHAPES = {   // [the part that takes the colour, lines drawn over it]
  circle: [`<circle cx='50' cy='50' r='46'/>`], square: [`<path d='M4 4H96V96H4Z'/>`], slab: [`<path d='M0 0H100V100H0Z'/>`],
  flower: [petal(6, 14, 23, 25), `<circle cx='50' cy='50' r='10' fill='#F0D08A'/>`], daisy: [petal(10, 9, 22, 27), `<circle cx='50' cy='50' r='14' fill='#F6C64A'/>`],
  sun: [petal(14, 7, 20, 29), `<circle cx='50' cy='50' r='20' fill='#5B3714'/>`], rose: [petal(8, 18, 20, 26) + `<circle cx='50' cy='50' r='28'/>`, `<path d='M50 50m-20 0a20 20 0 0 1 36-12M50 50m-11 4a12 12 0 0 1 22-7M48 72a24 24 0 0 0 24-18' fill='none' stroke='#0005' stroke-width='3' stroke-linecap='round'/>`],
  heart: [`<path d='M50 92C-14 52 10 6 36 10C44 11 48 17 50 23C52 17 56 11 64 10C90 6 114 52 50 92Z'/>`],
  star: [`<path d='${star(5, 48, 21)}'/>`], burst: [`<path d='${star(12, 48, 26)}'/>`], snow: [`<path d='${star(6, 48, 20)}'/>`],
  balloon: [`<path d='M50 4C78 4 86 26 82 44C78 62 62 72 54 76L60 84H40L46 76C38 72 22 62 18 44C14 26 22 4 50 4Z'/>`, `<path d='M50 84Q42 91 50 99M32 24Q36 15 44 14' fill='none' stroke='#0006' stroke-width='3' stroke-linecap='round'/>`],
  lantern: [`<path d='M22 18H78Q94 50 74 86H26Q6 50 22 18Z'/>`, `<path d='M30 18V8H70V18M32 86V94H68V86M50 18V86M34 18Q22 50 36 86M66 18Q78 50 64 86' fill='none' stroke='#0006' stroke-width='3'/>`],
  leaf: [`<path d='M50 2Q98 44 50 98Q2 44 50 2Z'/>`, `<path d='M50 16V94M50 40L68 28M50 40L32 28M50 60L70 46M50 60L30 46' fill='none' stroke='#0004' stroke-width='3'/>`],
  drop: [`<path d='M50 2C64 30 84 44 84 64A34 34 0 0 1 16 64C16 44 36 30 50 2Z'/>`, `<path d='M30 66A20 20 0 0 0 44 84' fill='none' stroke='#fff9' stroke-width='5' stroke-linecap='round'/>`],
  shell: [`<path d='M50 92L36 88C-6 62 6 14 50 8C94 14 106 62 64 88Z'/>`, `<path d='M50 90V12M48 90L26 20M52 90L74 20M46 90L10 42M54 90L90 42' fill='none' stroke='#0004' stroke-width='3'/>`],
  arch: [`<path d='M8 98V48A42 42 0 0 1 92 48V98Z'/>`, `<path d='M24 98V50A26 26 0 0 1 76 50V98M38 98V52A12 12 0 0 1 62 52V98' fill='none' stroke='#fff8' stroke-width='5'/>`],
  lancet: [`<path d='M12 98V52Q14 22 50 2Q86 22 88 52V98Z'/>`, `<path d='M50 4V98M12 56H88M14 98L50 56L86 98' fill='none' stroke='#0007' stroke-width='4'/>`],
  tag: [`<path fill-rule='evenodd' d='M50 2L82 24V98H18V24ZM50 18A6 6 0 1 0 50 30A6 6 0 1 0 50 18Z'/>`, `<path d='M50 24Q62 6 78 2' fill='none' stroke='#8A7A62' stroke-width='3'/>`],
  record: [`<circle cx='50' cy='50' r='47'/>`, `<g fill='none' stroke='#0005' stroke-width='2'><circle cx='50' cy='50' r='40'/><circle cx='50' cy='50' r='33'/><circle cx='50' cy='50' r='26'/></g><circle cx='50' cy='50' r='15' fill='#F7EBD8'/><circle cx='50' cy='50' r='3' fill='#222'/>`],
  puzzle: [`<path d='M10 24H38C32 4 64 4 58 24H86V50C104 44 104 78 86 72V98H10V72C28 78 28 44 10 50Z'/>`],
  gem: [`<path d='M26 10H74L98 38L50 96L2 38Z'/>`, `<path d='M2 38H98M26 10L36 38L50 96L64 38L74 10M36 38L50 10L64 38' fill='none' stroke='#fff9' stroke-width='3' stroke-linejoin='round'/>`],
  fan: [`<path d='M50 96L2 46Q22 8 50 8Q78 8 98 46Z'/>`, `<path d='M50 96L16 30M50 96L34 14M50 96V8M50 96L66 14M50 96L84 30M12 54Q50 26 88 54' fill='none' stroke='#0005' stroke-width='3'/>`],
  note: [`<path d='M6 8H94V74L74 96H6Z'/>`, `<path d='M94 74H74V96Z' fill='#0003'/>`],
  frame: [`<path d='M6 4H94V78H6Z'/>`, `<path d='M6 78H94V98H6Z' fill='#fff'/><path d='M6 4H94V98H6Z' fill='none' stroke='#fff' stroke-width='9'/>`],
  cup: [`<circle cx='50' cy='50' r='32'/>`, `<circle cx='50' cy='50' r='43' fill='none' stroke='#fff' stroke-width='9'/><path d='M50 66C28 52 38 38 50 46C62 38 72 52 50 66Z' fill='#fff9'/>`],
  seal: [`<path d='M50 4Q64 2 72 12Q88 14 90 30Q100 42 93 56Q94 74 78 80Q68 96 50 93Q32 98 22 82Q6 76 8 58Q0 44 11 32Q12 14 29 12Q38 2 50 4Z'/>`, `<circle cx='50' cy='49' r='27' fill='none' stroke='#0004' stroke-width='3'/><path d='M50 64C30 50 38 36 50 44C62 36 70 50 50 64Z' fill='#0003'/>`],
  ring: [`<path fill-rule='evenodd' d='M50 4A46 46 0 1 0 50 96A46 46 0 1 0 50 4ZM50 18A32 32 0 1 1 50 82A32 32 0 1 1 50 18Z'/>`],
  board: [`<path d='M50 0Q84 34 74 70Q66 98 50 98Q34 98 26 70Q16 34 50 0Z'/>`, `<path d='M50 6V94M30 62Q50 72 70 62' fill='none' stroke='#fff9' stroke-width='4'/>`],
  drape: [`<path d='M4 4H96V20H90Q80 60 96 96H4Q20 60 10 20H4Z'/>`, `<path d='M26 20Q36 60 26 96M44 20Q48 60 44 96M62 20Q58 60 64 96M78 20Q68 60 80 96' fill='none' stroke='#0004' stroke-width='4'/>`],
  pixel: [`<path d='M20 10H40V20H60V10H80V20H90V50H80V60H70V70H60V80H40V70H30V60H20V50H10V20H20Z'/>`, `<path d='M20 20H34V34H20Z' fill='#fff9'/>`],
  book: [`<path d='M22 4H78V96H22Z'/>`, `<path d='M22 18H78M22 26H78M22 80H78' stroke='#fff9' stroke-width='4'/>`],
  macaron: [`<path d='M8 42Q8 12 50 12Q92 12 92 42ZM8 62H92Q90 88 50 88Q10 88 8 62Z'/>`, `<path d='M12 44H88V60H12Z' fill='#FFF6EA'/>`],
  ticket: [`<path d='M2 20H98V40A10 10 0 0 0 98 60V80H2V60A10 10 0 0 0 2 40Z'/>`, `<path d='M70 22V78' stroke='#fffb' stroke-width='4' stroke-dasharray='6 6'/><path d='${star(5, 15, 7, 38).replace(/L|Z/g, m => m)}' fill='#fffb' transform='translate(0 12)'/>`],
  cloud: [`<path d='M24 80A20 20 0 0 1 18 41A24 24 0 0 1 58 28A21 21 0 0 1 86 46A18 18 0 0 1 80 80Z'/>`],
  badge: [`<path d='M12 30H88V98H12Z'/>`, `<path d='M38 30L28 0M62 30L72 0' stroke='#8A93A6' stroke-width='7'/><path d='M38 40H62' stroke='#fffb' stroke-width='6' stroke-linecap='round'/>`],
  polish: [`<path d='M18 50Q18 40 34 38H66Q82 40 82 50V90Q82 97 74 97H26Q18 97 18 90Z'/>`, `<path d='M36 36V4H64V36Z' fill='#2A1B1E'/><path d='M30 52V86' stroke='#fff8' stroke-width='6' stroke-linecap='round'/>`],
  picado: [`<path d='M2 6H98V74L84 96L68 74L50 96L32 74L16 96L2 74Z'/>`, `<path d='M50 24L62 42L50 60L38 42ZM20 34L27 43L20 52L13 43ZM80 34L87 43L80 52L73 43Z' fill='#fffb'/>`],
  tassel: [`<path d='M36 34H64L74 98H26Z'/><circle cx='50' cy='24' r='14'/>`, `<path d='M50 0V12M36 38H64M40 46L36 96M50 46V96M60 46L64 96' fill='none' stroke='#0005' stroke-width='3'/>`],
  awning: [`<path d='M10 10H90L98 60A11 11 0 0 1 76 60A11 11 0 0 1 55 60A11 11 0 0 1 45 60A11 11 0 0 1 24 60A11 11 0 0 1 2 60Z'/>`, `<path d='M28 12L24 60H45L46 12ZM64 12L76 60H55L54 12Z' fill='#fff9'/>`],
  house: [`<path d='M50 6L96 44H84V94H16V44H4Z'/>`, `<path d='M40 94V64H60V94Z' fill='#0005'/><path d='M26 52H36V62H26ZM64 52H74V62H64Z' fill='#fffb'/>`],
  gift: [`<path d='M8 34H92V96H8Z'/>`, `<path d='M50 34V96M8 56H92' stroke='#fffc' stroke-width='9'/><path d='M50 34C24 34 24 6 40 10C48 12 50 34 50 34C50 34 52 12 60 10C76 6 76 34 50 34Z' fill='none' stroke='#8A7A62' stroke-width='6'/>`],
  tie: [`<path d='M38 4H62L56 24L72 78L50 98L28 78L44 24Z'/>`, `<path d='M36 50L60 36M32 68L68 46M40 84L70 64' stroke='#fff7' stroke-width='5'/>`],
  pennant: [`<path d='M6 12L98 50L6 88Z'/>`, `<path d='M6 4V98' stroke='#5A4128' stroke-width='6'/>`],
  tent: [`<path d='M50 10L98 90H2Z'/>`, `<path d='M50 34L68 90H32Z' fill='#0004'/>`],
  hat: [`<path d='M50 12L88 96H12Z'/>`, `<circle cx='50' cy='11' r='9' fill='#fff' stroke='#0003' stroke-width='2'/><path d='M34 52L66 60M24 74L76 86' stroke='#fffa' stroke-width='6'/>`],
  bauble: [`<circle cx='50' cy='57' r='40'/>`, `<path d='M42 20V8H58V20Z' fill='#C9A54B'/><path d='M26 46A28 28 0 0 1 40 30' fill='none' stroke='#fffb' stroke-width='6' stroke-linecap='round'/>`],
  petals: [petal(5, 19, 25, 23), `<circle cx='50' cy='50' r='6' fill='#F6D77A'/><path d='M50 50L62 30' stroke='#F6D77A' stroke-width='4' stroke-linecap='round'/>`],
  quilt: [`<path d='M50 2L98 50L50 98L2 50Z'/>`, `<path d='M50 14L86 50L50 86L14 50Z' fill='none' stroke='#fffb' stroke-width='3' stroke-dasharray='6 5'/><path d='M50 30L70 50L50 70L30 50Z' fill='#fff5'/>`],
  key: [`<circle cx='50' cy='50' r='46'/>`, `<circle cx='50' cy='50' r='36' fill='none' stroke='#fff9' stroke-width='4'/><path d='M36 36Q50 28 64 36' fill='none' stroke='#fff7' stroke-width='5' stroke-linecap='round'/>`]
};
const swatch = (name, size = 66) => {
  const [mask, over] = SHAPES[name], m = uri(100, 100, mask), big = Math.min(92, Math.round(size * 1.3));
  return `#invite .swatches{gap:20px 4px}#invite .swatches li{width:98px}#invite .swatches i{position:relative;width:${size}px;height:${size}px;border-radius:0;box-shadow:none;background:none!important;filter:drop-shadow(0 0 1px var(--mute))}#invite .swatches i::before,#invite .swatches i::after{content:"";position:absolute;inset:0}#invite .swatches i::before{background:var(--c);-webkit-mask:${m} 50%/contain no-repeat;mask:${m} 50%/contain no-repeat}${over ? `#invite .swatches i::after{background:${uri(100, 100, over)} 50%/contain no-repeat}` : ''}
@media (min-width:740px){#invite .swatches{gap:22px 2px}#invite .swatches li{width:98px}#invite .swatches i{width:${big}px;height:${big}px}}`;
};

// ---------- the wording ----------
const CARDS = {
  own: () => '',
  open: () => `#invite .card{background:none;box-shadow:none;border-radius:0}`,
  sheet: () => `#invite .card{border-radius:2px;box-shadow:0 14px 34px rgba(0,0,0,.16)}`,
  arch: e => `#invite .card{border-radius:240px 240px 8px 8px;box-shadow:0 12px 30px rgba(0,0,0,.12)}#invite .card::before{content:"";position:absolute;inset:10px;border:1px solid ${e};border-radius:232px 232px 3px 3px;pointer-events:none}@media (min-width:740px){#invite .card{border-radius:320px 320px 10px 10px;padding-top:150px}#invite .card::before{border-radius:310px 310px 4px 4px}}`,
  lancet: e => `#invite .card{border-radius:50% 50% 4px 4px/190px 190px 4px 4px;padding-top:140px;box-shadow:0 12px 30px rgba(0,0,0,.12),inset 0 0 0 7px var(--head),inset 0 0 0 9px ${e}}@media (min-width:740px){#invite .card{border-radius:50% 50% 4px 4px/280px 280px 4px 4px;padding-top:180px}}`,
  gilt: e => `#invite .card{border-radius:3px;box-shadow:0 0 0 2px ${e},0 0 0 10px var(--head),0 0 0 12px ${e},0 20px 44px rgba(0,0,0,.3)}`,
  stitch: e => `#invite .card{border-radius:12px}#invite .card::before{content:"";position:absolute;inset:9px;border:2px dashed ${e};border-radius:7px;pointer-events:none}`,
  bold: e => `#invite .card{border:4px solid ${e};border-radius:16px;box-shadow:8px 8px 0 ${e}}`,
  ticket: e => `#invite .card{border-radius:0;box-shadow:none;filter:drop-shadow(0 10px 18px rgba(0,0,0,.2));-webkit-mask:radial-gradient(circle 9px at 0 50%,transparent 98%,#000) 0 0/100% 26px;mask:radial-gradient(circle 9px at 0 50%,transparent 98%,#000) 0 0/51% 26px repeat-y,radial-gradient(circle 9px at 100% 50%,transparent 98%,#000) 100% 0/51% 26px repeat-y;-webkit-mask:radial-gradient(circle 9px at 0 50%,transparent 98%,#000) 0 0/51% 26px repeat-y,radial-gradient(circle 9px at 100% 50%,transparent 98%,#000) 100% 0/51% 26px repeat-y}#invite .card::before{content:"";position:absolute;inset:14px 22px;border:1.500px solid ${e};pointer-events:none}`,
  glow: e => `#invite .card{border:2.500px solid ${e};border-radius:22px;box-shadow:0 0 22px ${e},inset 0 0 22px ${e}55}`,
  screen: e => `#invite .card{border:14px solid ${e};border-radius:34px;box-shadow:0 14px 34px rgba(0,0,0,.25)}`,
  cloud: () => `#invite .card{border-radius:70px;box-shadow:0 18px 40px rgba(40,60,90,.12)}`,
  page: e => `#invite .card{border-radius:2px 12px 12px 2px;box-shadow:inset 26px 0 26px -22px rgba(0,0,0,.28),3px 3px 0 var(--head),4px 4px 0 ${e},7px 7px 0 var(--head),8px 8px 0 ${e},0 18px 34px rgba(0,0,0,.16)}`
};

// ---------- the countdown ----------
const box = css => `#invite .nums{gap:10px}#invite .nums span,#invite .nums span+span{width:98px;padding:14px 4px 10px;border:0;${css}}@media (min-width:740px){#invite .nums{gap:16px}#invite .nums span,#invite .nums span+span{width:33%;max-width:150px;padding:22px 4px 16px}#invite .nums b{font-size:min(3.2em,5.6vw)}}`;
const COUNTS = {
  bare: () => '',
  big: () => `#invite .nums b{white-space:nowrap;font:400 calc(60px*var(--hs))/1 var(--display);color:var(--accent)}@media (min-width:740px){#invite .nums b{font-size:calc(min(104px,7.4vw)*var(--hs))}}`,
  box: (e, f = 'var(--head)') => box(`background:${f};border-radius:10px;box-shadow:0 0 0 2px ${e}`),
  flaps: (e, f) => box(`position:relative;background:linear-gradient(${f} calc(50% - 1px),${e} 0 calc(50% + 1px),${f} 0);border-radius:8px;box-shadow:0 6px 14px rgba(0,0,0,.25)`) + '#invite .nums i{position:relative}',
  round: (e, f = 'var(--head)') => box(`display:grid;place-content:center;box-sizing:border-box;aspect-ratio:1;background:${f};border-radius:50%;box-shadow:inset 0 0 0 5px ${f},inset 0 0 0 7px ${e}`),
  tags: (e, f = 'var(--head)') => box(`position:relative;padding-top:34px!important;background:radial-gradient(circle 5px at 50% 18px,${e} 97%,transparent),${f};clip-path:polygon(28% 0,72% 0,100% 22%,100% 100%,0 100%,0 22%)`),
  arch: (e, f = 'var(--head)') => box(`padding-top:28px!important;background:${f};border-radius:80px 80px 4px 4px;box-shadow:0 0 0 1.500px ${e}`),
  notes: (e, f) => box(`background:${f};box-shadow:0 8px 14px rgba(0,0,0,.16);border-top:9px solid ${e}!important`) + '#invite .nums span:nth-child(odd){transform:rotate(-2.500deg)}#invite .nums span:nth-child(2){transform:rotate(1.500deg)}',
  frames: () => box('background:#fff;color:#2B2622;box-shadow:0 8px 18px rgba(0,0,0,.2)') + '#invite .nums i{color:#5A5048}#invite .nums span:nth-child(odd){transform:rotate(-3deg)}#invite .nums span:nth-child(2){transform:rotate(2deg)}',
  glow: e => box(`border:2px solid ${e}!important;border-radius:14px;box-shadow:0 0 14px ${e},inset 0 0 14px ${e}55`) + `#invite .nums b{color:${e};text-shadow:0 0 12px ${e}}`,
  blocks: (a, b, c) => box(`border-radius:12px;color:#fff;box-shadow:inset 0 0 0 5px rgba(255,255,255,.35),0 6px 0 rgba(0,0,0,.12)`) + `#invite .nums i{color:inherit}#invite .nums span:nth-child(1){background:${a};transform:rotate(-3deg)}#invite .nums span:nth-child(2){background:${b};transform:translateY(-5px)}#invite .nums span:nth-child(3){background:${c};transform:rotate(3deg)}`,
  tickets: (e, f = 'var(--head)') => box(`background:radial-gradient(circle 8px at 0 50%,transparent 97%,${f}) 0 0/51% 100% no-repeat,radial-gradient(circle 8px at 100% 50%,transparent 97%,${f}) 100% 0/51% 100% no-repeat;border-top:3px solid ${e}!important;border-bottom:3px solid ${e}!important`)
};

// ---------- the venues ----------
const panel = css => `#invite .spots{gap:36px}#invite .spot{position:relative;box-sizing:border-box;width:100%;max-width:330px;margin:0 auto;padding:30px 24px 32px;background:var(--head);${css}}@media (min-width:740px){#invite .spots{grid-template-columns:repeat(auto-fit,minmax(300px,420px));justify-content:center;gap:56px}#invite .spot{max-width:420px;padding:44px 34px 46px}#invite .spot .pic{width:160px}}`;
const SPOTS = {
  open: () => '',
  card: e => panel(`border-radius:16px;box-shadow:0 0 0 1.500px ${e},0 12px 26px rgba(0,0,0,.1)`),
  sheet: () => panel('border-radius:2px;box-shadow:0 12px 26px rgba(0,0,0,.14);transform:rotate(-1.200deg)') + '#invite .spot:nth-child(2){transform:rotate(1.200deg)}',
  arch: e => panel(`border-radius:200px 200px 8px 8px;box-shadow:0 0 0 1.500px ${e},0 12px 26px rgba(0,0,0,.1)`) + '#invite .spot{padding-top:66px!important}',
  lancet: e => panel(`border-radius:50% 50% 4px 4px/150px 150px 4px 4px;box-shadow:inset 0 0 0 6px var(--head),inset 0 0 0 8px ${e},0 12px 26px rgba(0,0,0,.1)`) + '#invite .spot{padding-top:84px!important}',
  gilt: e => panel(`border-radius:2px;box-shadow:0 0 0 1.500px ${e},0 0 0 8px var(--head),0 0 0 9.500px ${e}`),
  // a coloured top with the name of the event on it: a stop sign, an awning, a tent, a ticket
  sign: (e, on, extra = '') => panel(`padding-top:0!important;overflow:hidden;border-radius:14px;box-shadow:0 12px 26px rgba(0,0,0,.14);display:flex;flex-direction:column;align-items:center`) + `#invite .spot h3{order:-1;align-self:stretch;margin:0 -34px 26px!important;padding:16px 34px;background:${e};color:${on};font:400 calc(30px*var(--hs))/1.2 var(--display);${extra}}@media (min-width:740px){#invite .spot h3{font-size:calc(40px*var(--hs));padding:22px 34px}}`,
  ticket: e => panel(`border-radius:0;background:radial-gradient(circle 13px at 0 0,transparent 97%,var(--head)) 0 100%/51% 74px no-repeat,radial-gradient(circle 13px at 100% 0,transparent 97%,var(--head)) 100% 100%/51% 74px no-repeat,linear-gradient(var(--head),var(--head)) 0 0/100% calc(100% - 73px) no-repeat;filter:drop-shadow(0 8px 14px rgba(0,0,0,.16));padding-bottom:16px!important;border-top:8px solid ${e}`) + `#invite .spot a{margin-top:34px}#invite .spot a::before{content:"";position:absolute;left:22px;right:22px;bottom:73px;border-top:2px dashed ${e}}`,
  envelope: (e, flap) => panel(`border-radius:6px;padding-top:112px!important;box-shadow:0 12px 26px rgba(0,0,0,.14)`) + `#invite .spot::before{content:"";position:absolute;left:0;right:0;top:0;height:92px;background:${e};clip-path:polygon(0 0,100% 0,50% 100%)}#invite .spot::after{content:"";position:absolute;left:50%;top:70px;width:34px;height:34px;margin-left:-17px;border-radius:50%;background:${flap};box-shadow:inset 0 0 0 4px rgba(0,0,0,.14)}`,
  frame: () => panel('background:#fff;color:#2B2622;box-shadow:0 12px 26px rgba(0,0,0,.2);transform:rotate(-1.500deg);border-radius:2px') + '#invite .spot:nth-child(2){transform:rotate(1.500deg)}#invite .spot .small{color:#5A5048}#invite .spot .pic{box-sizing:border-box;width:100%!important;height:150px;padding:22px;background:var(--bg)}',
  glow: e => panel(`border:2px solid ${e};border-radius:20px;box-shadow:0 0 18px ${e}99,inset 0 0 18px ${e}33`),
  round: e => panel('background:none;padding:0!important') + `#invite .spot .pic{box-sizing:border-box;width:190px!important;height:190px;padding:36px;border-radius:50%;background:var(--head);box-shadow:0 0 0 2px ${e},0 0 0 9px var(--bg),0 0 0 11px ${e}}#invite .spot .pic{margin:12px auto 32px}`,
  rows: e => `#invite .spots{gap:0}#invite .spot{padding:36px 0;border-top:3px solid ${e}}#invite .pic{display:none!important}@media (min-width:740px){#invite .spots{gap:48px}}`,
  screen: e => panel(`border:9px solid ${e};border-radius:22px;box-shadow:0 12px 26px rgba(0,0,0,.22)`),
  plank: (e, on) => panel(`background:linear-gradient(rgba(0,0,0,.1) 2px,transparent 2px) 0 0/100% 52px,${e};color:${on};border-radius:6px;box-shadow:0 10px 20px rgba(0,0,0,.22)`) + `#invite .spot>*{color:inherit!important}#invite .spot a{border-color:currentColor!important}#invite .spot::before{content:"";position:absolute;left:18%;right:18%;top:-44px;height:44px;border:solid var(--mute);border-width:0 3px}#invite .spots{padding-top:80px}`
};

// ---------- the photos ----------
const pic = css => `#invite figure img{border-radius:0;aspect-ratio:1;${css}}`, PHOTOS = {
  plain: () => pic(''), arch: e => pic(`aspect-ratio:3/4;box-sizing:border-box;padding:7px;border:1.500px solid ${e};border-radius:200px 200px 6px 6px`),
  round: e => pic(`box-sizing:border-box;padding:8px;border:2px solid ${e};border-radius:50%`), oval: e => pic(`aspect-ratio:4/5;box-sizing:border-box;padding:7px;border:2px solid ${e};border-radius:50%`),
  lancet: e => pic(`aspect-ratio:3/4;border-radius:50% 50% 3px 3px/38% 38% 3px 3px;box-shadow:0 0 0 5px var(--head),0 0 0 7px ${e};transform:scale(.94)`),
  bold: e => pic(`box-sizing:border-box;border:5px solid ${e};border-radius:16px`), screen: e => pic(`box-sizing:border-box;border:14px solid ${e};border-radius:34px`),
  glow: e => pic(`box-sizing:border-box;border:2.500px solid ${e};border-radius:16px;box-shadow:0 0 14px ${e}`) + '#invite .photos{padding-top:18px}',
  gilt: e => pic(`aspect-ratio:4/5;box-sizing:border-box;padding:12px;background:var(--head);border:3px double ${e}`),
  wood: e => pic(`box-sizing:border-box;border:16px solid ${e};border-radius:4px;box-shadow:inset 0 0 0 2px rgba(0,0,0,.3),0 10px 20px rgba(0,0,0,.2)`),
  polaroid: () => pic('') + '#invite .photos{padding-top:12px;padding-bottom:26px}#invite figure{box-sizing:border-box;padding:12px 12px 16px;background:#fff;color:#2B2622;box-shadow:0 10px 20px rgba(0,0,0,.2);transform:rotate(-1.800deg)}#invite figure:nth-child(even){transform:rotate(1.800deg)}#invite figcaption{color:inherit}',
  tape: t => PHOTOS.polaroid() + `#invite figure{position:relative}#invite figure::before{content:"";position:absolute;z-index:1;left:50%;top:-11px;width:78px;height:24px;margin-left:-39px;background:${t};opacity:.85;transform:rotate(-3deg)}#invite .photos{padding-top:22px}`,
  stamp: () => pic('') + '#invite figure{box-sizing:border-box;padding:16px 16px 18px;background:radial-gradient(circle 5px at 50% 50%,transparent 96%,#fff) -9px -9px/18px 18px;color:#2B2622;filter:drop-shadow(0 6px 10px rgba(0,0,0,.2))}#invite figure img{box-shadow:0 0 0 7px #fff}#invite figcaption{margin-top:14px;background:#fff;color:inherit}',
  film: e => pic('') + `#invite .photos{gap:0;padding:0 20px;scroll-padding:0 20px;background:${e}}#invite figure{box-sizing:border-box;padding:30px 7px 34px;background:linear-gradient(90deg,transparent 25%,#fff 25% 75%,transparent 75%) 0 9px/24px 12px repeat-x,linear-gradient(90deg,transparent 25%,#fff 25% 75%,transparent 75%) 0 calc(100% - 9px)/24px 12px repeat-x,${e}}#invite figcaption{margin:8px 0 0;color:#fff}`,
  scallop: () => pic('') + '#invite figure img{-webkit-mask:' + uri(100, 100, around(16, a => `<circle cx='50' cy='9' r='9' transform='rotate(${a} 50 50)'/>`) + "<circle cx='50' cy='50' r='42'/>") + ' 50%/contain no-repeat;mask:' + uri(100, 100, around(16, a => `<circle cx='50' cy='9' r='9' transform='rotate(${a} 50 50)'/>`) + "<circle cx='50' cy='50' r='42'/>") + ' 50%/contain no-repeat}',
  windows: e => pic(`box-sizing:border-box;border:11px solid ${e}`) + `#invite figure{position:relative}#invite figure::before{content:"";position:absolute;z-index:1;left:0;right:0;top:0;aspect-ratio:1;background:linear-gradient(${e},${e}) 50% 0/6px 100% no-repeat,linear-gradient(${e},${e}) 0 50%/100% 6px no-repeat;pointer-events:none;opacity:.9}`,
  album: e => pic(`aspect-ratio:4/5;padding:12px;box-sizing:border-box;background:var(--head)`) + `#invite figure img{background:linear-gradient(135deg,${e} 13px,transparent 0) 0 0/50% 50% no-repeat,linear-gradient(-135deg,${e} 13px,transparent 0) 100% 0/50% 50% no-repeat,linear-gradient(45deg,${e} 13px,transparent 0) 0 100%/50% 50% no-repeat,linear-gradient(-45deg,${e} 13px,transparent 0) 100% 100%/50% 50% no-repeat,var(--head)}`,
  hex: () => pic('clip-path:polygon(25% 4%,75% 4%,100% 50%,75% 96%,25% 96%,0 50%)'),
  cloud: () => pic('border-radius:46% 54% 42% 58%/56% 44% 56% 44%')
};

// ---------- the pairs of sponsors ----------
const PAIRS = {
  plain: () => '',
  link: art => `#invite .pairs{gap:18px}#invite .pairs li:not(.one){grid-template-columns:1fr 34px 1fr;gap:12px;align-items:center}#invite .pairs li:not(.one)::before{content:"";grid-column:2;grid-row:1;height:26px;background:${art} 50%/contain no-repeat}#invite .pairs li:not(.one) span:first-child{grid-column:1}#invite .pairs li:not(.one) span:nth-child(2){grid-column:3}@media (min-width:740px){#invite .pairs li:not(.one){grid-template-columns:1fr 60px 1fr;gap:24px}#invite .pairs li:not(.one)::before{height:32px}}`,
  lines: e => `#invite .pairs{gap:0}#invite .pairs li{padding:12px 0;align-items:center;border-top:1px solid ${e}}#invite .pairs li:last-child{border-bottom:1px solid ${e}}@media (min-width:740px){#invite .pairs{max-width:860px;margin-inline:auto}}`,
  chips: e => `#invite .pairs span{padding:10px 12px;border:1.500px solid ${e};border-radius:var(--radius);text-align:center!important}#invite .pairs li{gap:10px;align-items:stretch}#invite .pairs span{display:grid;place-content:center;border-radius:min(var(--radius),16px)}@media (min-width:740px){#invite .pairs{max-width:860px;margin-inline:auto}#invite .pairs li{gap:16px}}`
};
const FAQS = {
  lines: () => '',
  boxes: e => `#invite details,#invite details:last-child{margin-top:12px;padding:0 16px;border:1.500px solid ${e};border-radius:min(var(--radius),14px);background:var(--head)}`
};

// ---------- how the page is laid out ----------
const INTRO = {   // on a wide screen: the wording beside the countdown, after it, or above it
  side: '', flip: '#invite .intro .wording{order:2}',
  top: '#invite .intro{display:block;padding-bottom:24px}#invite .intro .card{max-width:640px;margin:0 auto;box-sizing:border-box}#invite .intro .count{max-width:620px;margin:72px auto 40px}'
};
const RAIL = [`#invite .trail li:nth-child(n){grid-template-columns:70px 1fr;min-height:90px}#invite .trail li:nth-child(n) .mark{grid-column:1}#invite .trail li:nth-child(n) time,#invite .trail li:nth-child(n) p{grid-column:2;text-align:left}`,
  `#invite .trail li:nth-child(n){grid-template-columns:1fr 130px 1fr;min-height:140px}#invite .trail li:nth-child(n) .mark{grid-column:2}#invite .trail li:nth-child(odd) time,#invite .trail li:nth-child(odd) p{grid-column:1;text-align:right}#invite .trail li:nth-child(even) time,#invite .trail li:nth-child(even) p{grid-column:3}`];

// On a phone: the heading starts below the corner art, a wide path is narrower and its rows taller, and a zigzag runs straight down, so the path never crosses the words.
const THIN = { track: [24, 15], road: [26, 0], stripes: [26, 15] };
const phone = (w, way, bend) => `@media (max-width:739px){#invite .program{padding-top:128px}#invite .trail li:nth-child(n){padding:16px 0}${THIN[way] ? `#invite .way .under{stroke-width:${THIN[way][0]}}${THIN[way][1] ? `#invite .way .over-line{stroke-width:${THIN[way][1]}}` : ''}#invite .trail li:nth-child(n){min-height:128px;padding:28px 0;column-gap:20px}` : ''}${w.rail || !bend ? RAIL[0] : ''}}`;

const css = (table, pick) => { const [name, ...rest] = [].concat(pick); return table[name](...rest); };
// w.show: [how the program is told, its colours and what sits with it], from programs.mjs. Without it, the program is a path with a rider: way, rider, size and bend.
// w.intro: 'side', 'flip' or 'top'. w.rail: a straight path down the middle (at the left on phones).
// w.band: [background, words] of the program and the RSVP, when the design's own don't suit.
// w: { page, card, count, spots, way, rider, size, marks, stop, colour, photos, pairs, faqs, reply, tall, titles, css }. Pieces that take colours are written ['arch', '#B08A3E'].
export function world(w) {
  const [bend, big] = [w.bend ?? 1, w.size || 54], stop = w.stop || 48;
  const told = w.show && show(w.show[0], { ...(w.rider && { prop: w.rider }), ...w.show[1] });
  return {
    titles: w.titles, marks: w.marks, ...(w.moon && { moon: true }), ...(w.world && { world: w.world }), ...(w.top && { top: w.top }),
    add: { ...w.add, ...(w.reply && { reply: w.reply }) }, ...(told ? { show: told } : { trail: { bend, rider: w.rider } }),
    css: `${w.page ? `#invite{background:${w.page}}` : ''}${w.band ? `#invite .program,#invite .reply{--band:${w.band[0]};--bandInk:${w.band[1]}}body #invite #rsvp{background:${w.band[1]}!important;color:${w.band[0]}!important;border-color:transparent!important}` : ''}
${css(CARDS, w.card || 'own')}${css(COUNTS, w.count || 'bare')}${css(SPOTS, w.spots || 'open')}${told ? told.css : css(PATHS, w.way)}${swatch(...[].concat(w.colour))}${css(PHOTOS, w.photos)}${css(PAIRS, w.pairs || 'plain')}${css(FAQS, w.faqs || 'lines')}
${told ? '' : `#invite .way b>.ic{width:${big}px;height:auto}
#invite .way.way b>.turns{transform:translate(-50%,-50%) rotate(var(--turn,0deg))}
#invite .trail .mark{width:${stop}px;height:${stop}px}
#invite .trail .mark svg{display:block;width:100%;height:100%;overflow:visible;transform:scale(.55);opacity:.75;transition:transform .6s cubic-bezier(.3,1.6,.5,1),opacity .4s}
#invite .trail .lit .mark svg{transform:none;opacity:1}
#invite .trail li time{font:400 calc(26px*var(--hs))/1.15 var(--display)}`}
#invite .ground{left:0;right:0;bottom:0;width:100%;height:${w.tall || 230}px}
${told ? '@media (max-width:739px){#invite .program{padding-top:128px}}' : phone(w, [].concat(w.way)[0], bend)}
${w.reply ? `#invite .reply{overflow:hidden;padding-bottom:calc(${(w.tall || 230) + 10}px + env(safe-area-inset-bottom))}` : ''}
${w.css || ''}
@media (min-width:740px){#invite .way b>.ic{width:${Math.round(big * 1.35)}px}#invite .trail .mark{width:${Math.round(stop * 1.25)}px;height:${Math.round(stop * 1.25)}px}#invite .trail li time{font-size:calc(34px*var(--hs))}
#invite .ground{height:${Math.round((w.tall || 230) * 1.3)}px}${w.reply ? `#invite .reply{padding-bottom:${Math.round((w.tall || 230) * 1.3)}px}` : ''}${INTRO[w.intro || 'side']}${w.rail ? RAIL[1] : ''}${w.wide || ''}}`
  };
}
