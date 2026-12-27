// How the rest of the invitation moves: the countdown, the dress colours, the wedding party, the story and the photos, each in a way that
// suits the design. The venue, the map and the RSVP stay still. A design's moves are the end of its world's css, so they take the client's own colours too.
// core.js puts "moving" on #invite (never with reduced motion), then:
//   "lit" once on each countdown box, colour, pair, numbered name, story part and photo as the guest reaches it, with --k (0, 1, 2…) for its turn,
//   "flip" on a countdown box when its number changes,
//   --g (0 to 1) on a list as the guest reads down it, and --x (in radians) on the photos as they roll by or are swiped.
// Rules: a word can always be read before its turn; only pictures and colours wait. Nothing loops. Without "moving" everything is finished.
import { uri, around } from './kit.mjs';

const M = '#invite.moving', wait = (step = .12, from = 0) => `calc(var(--k,0)*${step}s + ${from}s)`;
const SPRING = 'cubic-bezier(.3,1.6,.5,1)';

// ---------- the countdown ----------
const count = {
  // signs on posts, rocked by a breeze
  sway: () => `${M} .nums span{transform-origin:50% calc(100% + 50px)}${M} .nums .lit,${M} .nums .flip.flip{animation:sway 1.8s ease-in-out ${wait(.18)} both}${M} .nums .flip.flip{animation-name:sway-again}
@keyframes sway{20%{rotate:7deg}45%{rotate:-5deg}70%{rotate:2.500deg}}@keyframes sway-again{20%{rotate:5deg}45%{rotate:-4deg}70%{rotate:2deg}}`,
  // numbers that catch like a flame
  flame: glow => `${M} .nums .lit b,${M} .nums .flip.flip b{animation:catch 1.5s linear ${wait(.35)} both}${M} .nums .flip.flip b{animation:catch-again 1.5s linear both}
@keyframes catch{0%{opacity:.6}12%{opacity:1;text-shadow:0 0 26px ${glow}}22%{opacity:.65}36%{opacity:1;text-shadow:0 -4px 34px ${glow}}48%{opacity:.8;text-shadow:0 0 12px ${glow}}64%{opacity:1;text-shadow:0 -2px 28px ${glow}}}@keyframes catch-again{0%{opacity:.6}20%{opacity:1;text-shadow:0 0 28px ${glow}}35%{opacity:.7}55%{opacity:1;text-shadow:0 -4px 34px ${glow}}}`,
  // boards hung from the top that swing shut
  hang: () => `${M} .nums{perspective:700px}${M} .nums span{transform-origin:50% 0}${M} .nums .lit{animation:hang 1.2s ease-out ${wait(.16)} both}${M} .nums .flip.flip{animation:hang-again 1.2s ease-out both}
@keyframes hang{25%{transform:rotateX(-62deg)}50%{transform:rotateX(34deg)}72%{transform:rotateX(-16deg)}88%{transform:rotateX(7deg)}}@keyframes hang-again{25%{transform:rotateX(-62deg)}50%{transform:rotateX(34deg)}72%{transform:rotateX(-16deg)}88%{transform:rotateX(7deg)}}`,
  // an airport board
  flap: () => `${M} .nums b{transform-origin:50% 50%}${M} .nums .lit b{animation:flap-over .22s linear ${wait(.18)} 4 both}${M} .nums .flip.flip b{animation:flap-again .22s linear 3 both}
@keyframes flap-over{49%{transform:scaleY(0)}51%{transform:scaleY(0)}}@keyframes flap-again{49%{transform:scaleY(0)}51%{transform:scaleY(0)}}`,
  // prints dropped on the table
  drop: () => `${M} .nums span{transition:scale .5s ease-in ${wait(.16)},rotate .6s ${SPRING} ${wait(.16)},box-shadow .5s ${wait(.16)};scale:1.08;rotate:8deg;box-shadow:0 26px 34px rgba(0,0,0,.16)}${M} .nums span:nth-child(even){rotate:-8deg}${M} .nums .lit.lit{scale:1;rotate:0deg;box-shadow:0 8px 18px rgba(0,0,0,.2)}${M} .nums .flip.flip{animation:shake-print .5s ease-in-out both}`,
  // numbers that roll like a page number
  roll: () => `${M} .nums .lit b{animation:roll .9s cubic-bezier(.6,0,.2,1) ${wait(.14)} both}${M} .nums .flip.flip b{animation:roll-again .9s cubic-bezier(.6,0,.2,1) both}
@keyframes roll{0%,to{clip-path:inset(0)}45%{transform:translateY(-100%);clip-path:inset(100% 0 0)}45.100%{transform:translateY(100%);clip-path:inset(0 0 100%)}}@keyframes roll-again{0%,to{clip-path:inset(0)}45%{transform:translateY(-100%);clip-path:inset(100% 0 0)}45.100%{transform:translateY(100%);clip-path:inset(0 0 100%)}}`
};

// ---------- the dress colours ----------
const wear = {
  // a stalk grows, then the flower opens
  bloom: () => `${M} .swatches i::after{transform:scaleY(.12);transform-origin:50% 100%;transition:transform .8s ease-out ${wait(.16)}}${M} .swatches i::before{transform:translateY(58px) scale(.16) rotate(-110deg);transition:transform 1s cubic-bezier(.3,1.35,.5,1) ${wait(.16, .3)}}${M} .swatches .lit i::after,${M} .swatches .lit i::before{transform:none}`,
  // wax pressed by a seal
  press: () => `${M} .swatches i{scale:1.45;opacity:0;transition:scale .4s cubic-bezier(.6,0,.9,.5) ${wait(.22)},opacity .15s ${wait(.22)}}${M} .swatches .lit i{scale:1;opacity:1;animation:press .3s ease-out ${wait(.22, .4)}}@keyframes press{40%{scale:1.08 .92}}`,
  // hung from a string or a hook
  swing: turn => `${M} .swatches i{transform-origin:50% 0}${M} .swatches .lit i{animation:swing 1.9s ease-in-out ${wait(.1)} both}@keyframes swing{18%{rotate:${turn}deg}40%{rotate:${-turn * .7}deg}62%{rotate:${turn * .4}deg}82%{rotate:${-turn * .18}deg}}`,
  // an instant photo that develops
  develop: () => `${M} .swatches i::before{filter:brightness(.22) saturate(.15);transition:filter 2.4s ease ${wait(.2)}}${M} .swatches .lit i::before{filter:none}${M} .swatches .lit i{animation:shake-print .5s ease-in-out ${wait(.2)}}`,
  // a bottle that fills
  fill: () => `${M} .swatches i{border-radius:0 0 12px 12px;background:linear-gradient(var(--line),var(--line)) 50% 82%/60% 56% no-repeat!important}${M} .swatches i::before{clip-path:inset(94% 0 0);transition:clip-path 1.5s cubic-bezier(.3,.1,.3,1) ${wait(.2)}}${M} .swatches .lit i::before{clip-path:inset(0)}`
};

// ---------- the wedding party ----------
const party = {
  // the stem between the names grows as they read down
  vine: stem => `#invite .pairs{background:none!important}#invite .pairs:has(li:not(.one))::before{content:"";position:absolute;z-index:-1;inset:0;background:${stem} 50% 0/60px 90px repeat-y}${M} .pairs::before{clip-path:inset(0 0 calc(100% - var(--g,0)*100%))}`,
  // the ornament that joins two names
  join: () => `${M} .pairs li:not(.one)::before{transform:scaleX(.1) rotate(-90deg);opacity:.2;transition:transform .8s ${SPRING} ${wait(.14)},opacity .3s ${wait(.14)}}${M} .pairs li.lit::before{transform:none!important;opacity:1!important}${M} .pairs li:not(.one) span{translate:-7px;transition:translate .8s ease-out ${wait(.14)}}${M} .pairs li:not(.one) span+span{translate:7px}${M} .pairs li.lit span.lit,${M} .pairs li.lit:not(.one) span:nth-child(n){translate:0}`,
  // from the aisle into their seats
  sit: () => `${M} .pairs li:not(.one) span{translate:11px;transition:translate .7s ${SPRING} ${wait(.13)}}${M} .pairs li:not(.one) span+span{translate:-11px}${M} .pairs li.lit:not(.one) span:nth-child(n){translate:0}`,
  // rows of an airport board
  flap: () => `${M} .pairs li.lit span{animation:flap-over .24s linear ${wait(.12)} 2 both}`,
  // underlined with a marker, one after the other
  marker: ink => `#invite .pairs li:not(.one) span{justify-self:start}#invite .pairs li:not(.one) span:first-child{justify-self:end}#invite .pairs span{padding-bottom:3px;background:linear-gradient(${ink},${ink}) 0 100%/100% 5px no-repeat}${M} .pairs span{background-size:0 5px;transition:background-size .7s ease-out ${wait(.18)}}${M} .pairs span+span{transition-delay:${wait(.18, .3)}}${M} .pairs .lit span{background-size:100% 5px}`,
  // 18 roses that open and 18 candles that are lit; other lists only keep their numbers
  eighteen: (rose, wax, flame) => `#invite .roses li::after,#invite .candles li::after{content:"";order:-1;flex:0 0 22px;height:26px}#invite .roses li::after{background:${rose} 50%/22px 22px no-repeat}#invite .candles li::after{background:${flame} 50% 0/8px 11px no-repeat,${wax} 50% 100%/8px 15px no-repeat}#invite .roses li,#invite .candles li{gap:6px}
${M} .roses li::after{scale:.3;rotate:-140deg;transition:scale .7s ${SPRING} ${wait(.09)},rotate .7s ease-out ${wait(.09)}}${M} .roses .lit::after{scale:1;rotate:0deg}${M} .candles li::after{background-size:0 0,8px 15px;transition:background-size .5s ${SPRING} ${wait(.09)}}${M} .candles .lit::after{background-size:8px 11px,8px 15px}`
};

// ---------- the story ----------
const story = {
  // a small picture above each part: it grows, or it's lit
  sprout: (art, w, h) => `#invite .bit::before{content:"";display:block;width:${w}px;height:${h}px;margin:0 auto 6px;background:${art} 50%/contain no-repeat}${M} .bit::before{transform:scale(.2) rotate(-40deg);transform-origin:50% 100%;transition:transform 1s ${SPRING} ${wait(.2)}}${M} .bit.lit::before{transform:none}`,
  light: (candle, flame, glow) => `#invite .bit::before{content:"";display:block;width:120px;height:92px;margin:0 auto 4px;background:${flame} 50% 14px/18px 30px no-repeat,${candle} 50% 100%/22px 46px no-repeat,radial-gradient(circle at 50% 32px,${glow},transparent 46px) 50% 0/100% 100% no-repeat}${M} .bit::before{background-size:0 0,22px 46px,0 0;transition:background-size .8s ${SPRING} ${wait(.35)}}${M} .bit.lit::before{background-size:18px 30px,22px 46px,100% 100%}`,
  // the jeepney's stripes run out from under the heading
  stripes: paint => `#invite .story h3::after{content:"";display:block;width:132px;height:9px;margin:8px auto 10px;background:${paint}}${M} .story h3::after{transform:scaleX(.06);transition:transform .7s cubic-bezier(.2,.8,.2,1) ${wait(.16)}}${M} .story .lit h3::after{transform:none}`,
  // an entry stamp around the year
  stamp: (...inks) => `#invite .story h3{display:inline-block;padding:7px 16px;margin-bottom:12px;border:2.500px solid;border-radius:8px;outline:1px solid;outline-offset:-6px;transform:rotate(-4deg)}#invite .story .bit:nth-child(even) h3{transform:rotate(3deg)}${inks.map((c, i) => `#invite .story .bit:nth-child(${inks.length}n + ${i + 1}) h3{color:${c}}`).join('')}${M} .story .lit h3{animation:thump .5s cubic-bezier(.6,0,.9,.6) ${wait(.3)} both}@keyframes thump{0%{scale:1}35%{scale:1.45}70%{scale:.95}}`,
  // notes taped on the table, straightened as they're reached
  tape: t => `#invite .bit{position:relative;padding:30px 20px 22px;background:#FFFEFA;color:#2B2622;box-shadow:0 8px 18px rgba(0,0,0,.14);transform:rotate(-1.200deg);transform-origin:50% 0}#invite .bit:nth-child(even){transform:rotate(1.200deg)}#invite .bit h3{color:inherit}#invite .bits{gap:34px}#invite .bit::before{content:"";position:absolute;left:50%;top:-11px;width:82px;height:23px;margin-left:-41px;background:${t};transform:rotate(-2deg)}${M} .bit{rotate:4deg;transition:rotate 1s ${SPRING} ${wait(.15)}}${M} .bit:nth-child(even){rotate:-4deg}${M} .bit.lit.lit{rotate:0deg}`,
  // a highlighter over the heading
  sweep: ink => `#invite .story h3{display:inline;padding:2px 8px;background:linear-gradient(${ink},${ink}) 0 60%/100% 78% no-repeat}#invite .story .bit p{margin-top:8px}${M} .story h3{background-size:0 78%;transition:background-size .8s cubic-bezier(.5,0,.2,1) ${wait(.2)}}${M} .story .lit h3{background-size:100% 78%}`
};

// ---------- the photos ----------
const photos = {
  // hung on the line by a peg
  swing: () => `${M} figure{transform-origin:50% -10px}${M} figure.lit{animation:hung 2.2s ease-in-out ${wait(.16)} both}@keyframes hung{16%{rotate:6deg}38%{rotate:-4.500deg}60%{rotate:2.500deg}80%{rotate:-1deg}}`,
  // out of the dark, by candlelight
  glow: () => `${M} figure img{filter:brightness(.3) sepia(.5);transition:filter 2.2s ease ${wait(.35)}}${M} figure.lit img{filter:none}`,
  // a postmark, once
  postmark: art => `#invite figure{position:relative}#invite figure::after{content:"";position:absolute;right:-6px;top:-8px;width:112px;height:76px;background:${art} 50%/contain no-repeat;transform:rotate(9deg)}${M} figure::after{opacity:0;scale:1.7;transition:scale .3s cubic-bezier(.6,0,.9,.5) ${wait(.3, .3)},opacity .12s ${wait(.3, .3)}}${M} figure.lit::after{opacity:1;scale:1}`,
  develop: () => `${M} figure img{filter:brightness(.16) sepia(.6);transition:filter 3s ease ${wait(.4, .3)}}${M} figure.lit img{filter:none}${M} figure.lit{animation:shake-print .55s ease-in-out ${wait(.4)} 2}`,
  // pages of a magazine, turned one by one
  page: () => `${M} .photos{perspective:1400px}${M} figure{transform:rotateY(38deg);transform-origin:0 50%;transition:transform 1.1s cubic-bezier(.3,.7,.2,1) ${wait(.22)}}${M} figure.lit{transform:none}`
};
const SHAKE = '@keyframes shake-print{25%{translate:-5px;rotate:-3deg}50%{translate:5px;rotate:3deg}75%{translate:-3px;rotate:-1.500deg}}';

const LEAF = uri(64, 50, "<path d='M32 50Q31 30 32 14' fill='none' stroke='#5E6B4E' stroke-width='2.500' stroke-linecap='round'/><path d='M32 40Q10 42 4 22Q26 20 32 40Z' fill='#8A9A7B'/><path d='M32 34Q54 36 60 14Q36 14 32 34Z' fill='#7C8C6E'/><path d='M32 18Q24 10 32 0Q40 10 32 18Z' fill='#C98A67'/>");
const STEM = uri(60, 90, "<path d='M30 0Q22 24 30 45T30 90' fill='none' stroke='#7C8C6E' stroke-width='2.500'/><path d='M29 28Q10 28 4 12Q24 10 29 28ZM31 72Q50 72 56 56Q36 54 31 72Z' fill='#8A9A7B'/>");
const CANDLE = uri(22, 46, "<path d='M1 6Q11 0 21 6V46H1Z' fill='#E9DCC2'/><path d='M1 6Q4 16 5 24Q7 16 10 9' fill='#CDBB95'/><path d='M11 8V0' stroke='#3A1A20' stroke-width='2'/>");
const FLAME = uri(18, 30, "<path d='M9 0Q19 16 15 24Q9 34 3 24Q-1 16 9 0Z' fill='#FFB04A'/><path d='M9 12Q14 21 12 25Q9 30 6 25Q4 21 9 12Z' fill='#FFF1C9'/>");
const POSTMARK = uri(112, 76, "<g fill='none' stroke='#1D3146' stroke-width='2.500' opacity='.82'><circle cx='38' cy='38' r='30'/><circle cx='38' cy='38' r='20'/><path d='M66 22Q76 16 86 22T108 22M69 32Q79 26 88 32T108 32M69 42Q79 36 88 42T108 42M66 52Q76 46 86 52T108 52' stroke-linecap='round'/></g><path d='M26 44L48 36L51 29L45 32L38 28L34 29L40 34L31 37L27 35L24 37Z' fill='#1D3146' opacity='.82'/>");
const ROSE = uri(64, 64, around(6, a => `<ellipse cx='32' cy='17' rx='12' ry='15' transform='rotate(${a} 32 32)' fill='#B5566A'/>`) + around(5, a => `<ellipse cx='32' cy='23' rx='8' ry='10' transform='rotate(${a + 20} 32 32)' fill='#D98A98'/>`) + "<circle cx='32' cy='32' r='6' fill='#7A2E3A'/>");
const WAX = uri(8, 15, "<path d='M1.500 3H6.500V15H1.500Z' fill='#D98A98'/><path d='M4 3V0' stroke='#7A2E3A' stroke-width='1'/>"), WICK = uri(10, 13, "<path d='M5 0Q11 7 8 11Q5 14 2 11Q-1 7 5 0Z' fill='#C98A3F'/>");

// The jeepney's wheels, with bolts that turn as it rolls: the same picture as its photos' own background, plus the bolts.
const bolts = (r, at) => Array.from({ length: 4 }, (_, i) => `radial-gradient(circle ${r / 5}px at calc(50% + ${r}px*cos(var(--x,0) + ${(i * 1.5708).toFixed(4)})) calc(50% + ${r}px*sin(var(--x,0) + ${(i * 1.5708).toFixed(4)})),#1E1A16 96%,transparent) 0 100%/50% ${at}px repeat-x`).join(',');
const bus = (r, R, h, y, a, b, c) => `${bolts(r * .6, h)},radial-gradient(circle ${r}px at 50% 50%,#C9CED6 98%,transparent) 0 100%/50% ${h}px repeat-x,radial-gradient(circle ${R}px at 50% 50%,#1E1A16 98%,transparent) 0 100%/50% ${h}px repeat-x,linear-gradient(#D7263D 0 ${a}px,#F4C430 ${a}px ${b}px,#1B5FAA ${b}px ${c}px,transparent ${c}px) 0 calc(100% - ${y}px)/100% ${c}px no-repeat,linear-gradient(#DDE1E7,#B9C0C9) 0 0/100% calc(100% - ${Math.round(h / 2) + 1}px) no-repeat`;

const moves = {
  rustic: count.sway() + wear.bloom() + party.vine(STEM) + story.sprout(LEAF, 64, 50) + photos.swing(),
  moody: count.flame('#FFB04A') + wear.press() + party.join() + story.light(CANDLE, FLAME, 'rgba(255,176,74,.3)') + photos.glow(),
  jeepney: count.hang() + wear.swing(16) + party.sit() + story.stripes('linear-gradient(#D7263D 0 3px,#F4C430 3px 6px,#1B5FAA 6px 9px)')
    + `#invite .photos{background:${bus(17, 34, 74, 46, 8, 14, 22)}}@media (min-width:740px){#invite .photos{background:${bus(24, 50, 104, 64, 10, 18, 28)}}}${M} .photos{translate:calc((var(--g,1) - 1)*46px)}`,
  passport: count.flap() + wear.swing(13) + party.flap() + story.stamp('#F0A79C', '#9CC8E8', '#B5D3A2', '#D0B4EC') + photos.postmark(POSTMARK),
  polaroid: count.drop() + wear.develop() + party.marker('#E8B04A') + story.tape('#F3E2A9') + photos.develop() + SHAKE,
  'event-debut': count.roll() + wear.fill() + party.eighteen(ROSE, WAX, WICK) + story.sweep('#F3D3C4') + photos.page()
};
export default moves;
// for the files that hold many worlds: each gets its moves, if it has some
export const moving = worlds => Object.fromEntries(Object.entries(worlds).map(([id, w]) => [id, moves[id] ? { ...w, css: w.css + moves[id] } : w]));
