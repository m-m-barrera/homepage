// How the rest of the invitation moves: the countdown, the dress colours, the wedding party, the story and the photos, each in a way that
// suits the design. The venue, the map and the RSVP stay still. A design's moves are the end of its world's css, so they take the client's own colours too.
// core.js puts "moving" on #invite (never with reduced motion), then:
//   "lit" once on each countdown box, colour, pair, group of names, numbered name, note on what to wear, story part and photo as the guest
//   reaches it, with --k (0, 1, 2…) for its turn, and again on a countdown box when its number changes,
//   --g (0 to 1) on a list as the guest reads down it, and --x (in radians) on the photos as they roll by or are swiped.
// Rules: a word can always be read before its turn; only pictures and colours wait. Nothing loops. Without "moving" everything is finished.
// Names of keyframes start with "m-", so they never meet the ones in programs.mjs.
import { uri, around, SHAPES } from './kit.mjs';

const M = '#invite.moving', wait = (step = .12, from = 0) => `calc(var(--k,0)*${step}s + ${from}s)`;
const SPRING = 'cubic-bezier(.3,1.6,.5,1)';

// one move, played once when its part is reached; "from" is how the part waits, which must be its first frame
const play = (part, inner, name, time, step, frames, from = '') => `${from && `${M} ${part}:not(.lit)${inner}{${from}}`}${M} ${part}.lit${inner}{animation:m-${name} ${time} ${wait(step)} backwards}@keyframes m-${name}{${frames}}`;
// one change from how it waits to how it ends
const turn = (part, inner, from, time, step, ease = SPRING, to = '') => `${M} ${part}${inner}{${from};transition:all ${time} ${ease} ${wait(step)}}${M} ${part}.lit.lit${inner}{${to || from.replace(/([\w-]+):[^;]*/g, (_, k) => k + ':' + ({ opacity: 1, scale: 1, rotate: '0deg', translate: '0', filter: 'none', 'clip-path': 'inset(0)' })[k] || '')}}`;

// ---------- the countdown ----------
const BOX = '.nums span', NUM = ' b';
const count = {
  // signs on posts, rocked by a breeze
  sway: () => `${M} ${BOX}{transform-origin:50% calc(100% + 50px)}` + play(BOX, '', 'sway', '1.8s ease-in-out', .18, '20%{rotate:7deg}45%{rotate:-5deg}70%{rotate:2.500deg}'),
  // numbers that catch like a flame
  flame: glow => play(BOX, NUM, 'catch', '1.5s linear', .35, `0%{opacity:.6}12%{opacity:1;text-shadow:0 0 26px ${glow}}22%{opacity:.65}36%{opacity:1;text-shadow:0 -4px 34px ${glow}}48%{opacity:.8;text-shadow:0 0 12px ${glow}}64%{opacity:1;text-shadow:0 -2px 28px ${glow}}`),
  // boards hung from the top that swing shut
  hang: () => `${M} ${BOX}{transform-origin:50% 0}${M} .nums{perspective:700px}` + play(BOX, '', 'hang', '1.2s ease-out', .16, '25%{transform:rotateX(-62deg)}50%{transform:rotateX(34deg)}72%{transform:rotateX(-16deg)}88%{transform:rotateX(7deg)}'),
  // an airport board
  flap: () => play(BOX, NUM, 'flap', '.8s linear', .18, FLAP),
  // prints dropped on the table
  drop: () => play(BOX, '', 'drop', '.7s cubic-bezier(.5,0,.6,1.4)', .16, 'from{scale:1.08;rotate:8deg;box-shadow:0 26px 34px rgba(0,0,0,.16)}', 'scale:1.08;rotate:8deg;box-shadow:0 26px 34px rgba(0,0,0,.16)'),
  // numbers that roll like a page number
  roll: () => play(BOX, NUM, 'roll', '.9s cubic-bezier(.6,0,.2,1)', .14, '0%,to{clip-path:inset(0)}45%{transform:translateY(-100%);clip-path:inset(100% 0 0)}45.100%{transform:translateY(100%);clip-path:inset(0 0 100%)}'),
  // a coin or a record that turns once
  spin: () => `${M} .nums{perspective:800px}` + play(BOX, '', 'coin', '1.3s cubic-bezier(.3,.1,.2,1)', .2, 'from{rotate:y 0deg}35%{rotate:y 90deg}35.100%{rotate:y -90deg}70%{rotate:y 0deg}84%{rotate:y 24deg}to{rotate:y 0deg}'),
  // something light on water or in the air
  bob: () => play(BOX, '', 'bob', '2.4s ease-in-out', .22, '20%{translate:0 -10px;rotate:-3deg}45%{translate:0 6px;rotate:2deg}70%{translate:0 -4px;rotate:-1deg}'),
  // a block or a ball that bounces
  bounce: () => play(BOX, '', 'bounce', '1s ease-in-out', .15, '18%{scale:1.08 .9}38%{translate:0 -20px;scale:.96 1.05}58%{translate:0;scale:1.06 .92}74%{translate:0 -7px;scale:1}88%{translate:0;scale:1.02 .98}'),
  // a typewriter's keys
  key: () => play(BOX, '', 'key', '.36s ease-out', .24, '40%{translate:0 7px;scale:.96;filter:brightness(.9)}'),
  // a neon sign that comes on
  neon: () => play(BOX, '', 'neon', '1.1s linear', .28, '0%{opacity:.7}8%{opacity:1}14%{opacity:.55}22%{opacity:1;filter:brightness(1.5)}34%{opacity:.6}42%{opacity:1;filter:brightness(1.3)}'),
  // a tag or an ornament on a string
  swing: () => `${M} ${BOX}{transform-origin:50% -14px}` + play(BOX, '', 'dangle', '2s ease-in-out', .14, '18%{rotate:11deg}40%{rotate:-8deg}62%{rotate:4deg}82%{rotate:-2deg}'),
  // light that passes over gold or glass
  shine: (light = 'rgba(255,255,255,.75)') => `#invite ${BOX}{position:relative}${M} ${BOX}::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(112deg,transparent 40%,${light} 50%,transparent 60%) 130% 0/300% 100% no-repeat}` + play(BOX, '::after', 'shine', '1.5s ease-in-out', .22, 'from{background-position:130% 0}to{background-position:-30% 0}'),
  // a character that jumps, in steps
  jump: () => play(BOX, NUM, 'jump', '.7s steps(1)', .2, '15%{translate:0 -6px}30%{translate:0 -12px}45%{translate:0 -14px}60%{translate:0 -12px}75%{translate:0 -6px}90%{translate:0}'),
  // a calendar's page torn off the top
  peel: paper => `#invite ${BOX}{position:relative}${M} ${BOX}::after{content:"";position:absolute;inset:0;background:${paper};transform-origin:50% 0;visibility:hidden}` + play(BOX, '::after', 'peel', '.8s ease-in', .2, '0%{visibility:visible;transform:perspective(500px) rotateX(0);opacity:1}99%{visibility:visible;transform:perspective(500px) rotateX(100deg);opacity:.6}'),
  // a clock's hand: it moves in ticks
  tick: () => play(BOX, NUM, 'tick', '1s steps(1)', .16, '0%{rotate:-18deg}20%{rotate:-12deg}40%{rotate:-6deg}60%{rotate:0deg}70%{rotate:4deg}80%{rotate:0deg}'),
  // a glass globe that's shaken
  shake: () => play(BOX, '', 'shake', '.8s ease-in-out', .2, '15%{translate:-6px;rotate:-5deg}35%{translate:6px;rotate:5deg}55%{translate:-4px;rotate:-3deg}75%{translate:3px;rotate:2deg}'),
  // a star or a firework
  twinkle: glow => play(BOX, NUM, 'twinkle', '1.1s ease-out', .26, `25%{scale:1.22;text-shadow:0 0 24px ${glow}}60%{scale:.97;text-shadow:0 0 10px ${glow}}`),
  // a door or a cover that opens
  open: () => `${M} ${BOX}{transform-origin:0 50%}${M} .nums{perspective:700px}` + play(BOX, '', 'open', '1.2s cubic-bezier(.3,.6,.3,1)', .18, '40%{transform:rotateY(-48deg)}'),
  // rings on water
  ripple: ink => play(BOX, '', 'ripple', '1.5s ease-out', .3, `0%{outline:2px solid ${ink};outline-offset:0}99%{outline:2px solid transparent;outline-offset:16px}`)
};
const FLAP = '0%,25%,50%,to{transform:none}12%,37%,62%{transform:scaleY(0)}';

// ---------- the dress colours ----------
const COL = '.swatches li', I = ' i';
const wear = {
  // a stalk grows, then the flower opens (for a world that draws the stalk)
  bloom: () => `${M} .swatches i::after{transform:scaleY(.12);transform-origin:50% 100%;transition:transform .8s ease-out ${wait(.16)}}${M} .swatches i::before{transform:translateY(58px) scale(.16) rotate(-110deg);transition:transform 1s cubic-bezier(.3,1.35,.5,1) ${wait(.16, .3)}}${M} .swatches .lit i::after,${M} .swatches .lit i::before{transform:none}`,
  // wax pressed by a seal, or a rubber stamp
  press: () => play(COL, I, 'press', '.7s cubic-bezier(.6,0,.9,.5)', .22, '0%{scale:1.45;opacity:0}20%{opacity:1}57%{scale:1}75%{scale:1.08 .92}', 'scale:1.45;opacity:0'),
  // hung from a string or a hook
  swing: deg => `${M} .swatches i{transform-origin:50% 0}` + play(COL, I, 'swing', '1.9s ease-in-out', .1, `18%{rotate:${deg}deg}40%{rotate:${-deg * .7}deg}62%{rotate:${deg * .4}deg}82%{rotate:${-deg * .18}deg}`),
  // an instant photo that develops
  develop: () => turn(COL, ' i::before', 'filter:brightness(.22) saturate(.15)', '2.4s', .2, 'ease') + play(COL, I, 'print', '.5s ease-in-out', .2, PRINT),
  // a bottle, a cup or a glass that fills; pass true when it needs its shape drawn while it's empty
  fill: track => `${track ? `${M} .swatches i{border-radius:0 0 12px 12px;background:linear-gradient(var(--line),var(--line)) 50% 82%/60% 56% no-repeat!important}` : ''}` + turn(COL, ' i::before', 'clip-path:inset(94% 0 0)', '1.5s', .2, 'cubic-bezier(.3,.1,.3,1)'),
  // a flower, a leaf or a snowflake that opens
  open: (deg = -120) => turn(COL, I, `scale:.14;rotate:${deg}deg`, '1.1s', .14),
  // a balloon or a lantern let go
  rise: () => play(COL, I, 'rise', '1.8s ease-out', .16, '0%{translate:0 46px;opacity:0}20%{opacity:1}55%{translate:0 -9px}78%{translate:0 4px}', 'opacity:0'),
  // a record or a ring
  spin: () => play(COL, I, 'spin', '1.8s cubic-bezier(.2,.6,.2,1)', .14, 'from{rotate:-540deg}to{rotate:0deg}'),
  // a card, a badge or a gem turned to face them
  turn: () => play(COL, I, 'turn', '1s cubic-bezier(.3,.7,.3,1.2)', .14, 'from{rotate:y 90deg}to{rotate:y 0deg}', 'rotate:y 90deg'),
  // dropped in from above
  fall: () => play(COL, I, 'fall', '1s ease-in', .14, '0%{translate:0 -44px;opacity:0}15%{opacity:1}45%{translate:0;scale:1.1 .88}62%{translate:0 -12px;scale:1}80%{translate:0;scale:1.04 .96}', 'opacity:0'),
  // a spark
  spark: () => play(COL, I, 'spark', '.9s ease-out', .18, '0%{scale:0;filter:brightness(2.4)}45%{scale:1.28;filter:brightness(1.6)}75%{scale:.94}', 'scale:0'),
  // a stroke of paint
  brush: () => turn(COL, I, 'clip-path:inset(-4% 104% -4% -4%)', '.9s', .16, 'cubic-bezier(.6,0,.2,1)', 'clip-path:inset(-4%)'),
  // cloth, a fan or a tent that opens out: from: '.2 1' for sideways, '1 .06' for up or down
  unfold: (from, origin = '50% 100%') => `${M} .swatches i{transform-origin:${origin}}` + turn(COL, I, `scale:${from}`, '1s', .14, 'cubic-bezier(.3,1.25,.5,1)'),
  // a flag in the wind
  wave: () => `${M} .swatches i{transform-origin:0 0}` + play(COL, I, 'wave', '1.8s ease-in-out', .1, '15%{transform:skewY(9deg) scaleX(.94)}35%{transform:skewY(-8deg)}55%{transform:skewY(5deg) scaleX(.97)}78%{transform:skewY(-2deg)}'),
  // a piece that slides over and clicks into place
  click: () => play(COL, I, 'click', '.8s cubic-bezier(.4,0,.3,1)', .15, '0%{translate:-34px -16px;rotate:-32deg;opacity:0}30%{opacity:1}68%{translate:0;rotate:0deg}82%{scale:1.1}', 'opacity:0'),
  // a square on a screen
  pixel: () => play(COL, I, 'pixel', '.6s steps(1)', .16, '0%{scale:0}20%{scale:.4}40%{scale:.8}60%{scale:1.2}80%{scale:1}', 'scale:0'),
  // through the mist
  clear: () => play(COL, I, 'clear', '1.8s ease', .2, 'from{filter:blur(9px) brightness(1.3);opacity:.35}', 'filter:blur(9px) brightness(1.3);opacity:.35')
};
const PRINT = '25%{translate:-5px;rotate:-3deg}50%{translate:5px;rotate:3deg}75%{translate:-3px;rotate:-1.500deg}';

// ---------- the wedding party ----------
const TWO = '.pairs li:not(.one)', ROW = '.pairs li', NAME = ' span';
const from = (a, b, time, step) => `${M} ${TWO} span{translate:${a}px;transition:translate ${time} ${SPRING} ${wait(step)}}${M} ${TWO} span+span{translate:${b}px}${M} ${TWO}.lit span:nth-child(n){translate:0}`;
const party = {
  // the stem between the names grows as they read down
  vine: stem => `#invite .pairs{background:none!important}#invite .pairs:has(li:not(.one))::before{content:"";position:absolute;z-index:-1;inset:0;background:${stem} 50% 0/60px 90px repeat-y}${M} .pairs::before{clip-path:inset(0 0 calc(100% - var(--g,0)*100%))}`,
  // the ornament that joins two names; how it waits: turned on its side, or small
  join: (waits = 'transform:scaleX(.1) rotate(-90deg)') => `${M} ${TWO}::before{${waits};opacity:.2;transition:transform .8s ${SPRING} ${wait(.14)},opacity .3s ${wait(.14)}}${M} ${TWO}.lit::before{transform:none;opacity:1}` + from(-7, 7, '.8s', .14),
  // from the aisle into their seats
  sit: () => from(11, -11, '.7s', .13),
  // from both sides, to meet in the middle
  meet: () => from(-13, 13, '.9s', .13),
  // rows of an airport board
  flap: () => play(ROW, NAME, 'flap', '.6s linear', .12, FLAP),
  // underlined with a marker, one after the other
  marker: (ink, thick = 5, steps = 'ease-out') => `#invite ${TWO} span{justify-self:start}#invite ${TWO} span:first-child{justify-self:end}#invite .pairs span{padding-bottom:3px;background:linear-gradient(${ink},${ink}) 0 100%/100% ${thick}px no-repeat}${M} .pairs span{background-size:0 ${thick}px;transition:background-size .7s ${steps} ${wait(.18)}}${M} .pairs span+span{transition-delay:${wait(.18, .3)}}${M} .pairs .lit span{background-size:100% ${thick}px}`,
  // a line in the design's colour drawn under each row
  draw: (paint, thick = 2) => `#invite .pairs li{background:${/gradient/.test(paint) ? paint : `linear-gradient(${paint},${paint})`} 50% 100%/100% ${thick}px no-repeat}${M} .pairs li{background-size:0 ${thick}px;transition:background-size .9s cubic-bezier(.5,0,.2,1) ${wait(.14)}}${M} .pairs li.lit{background-size:100% ${thick}px}`,
  // cards dealt, tickets, tiles
  deal: () => play(ROW, NAME, 'deal', '.8s ease-out', .13, 'from{rotate:-5deg;scale:.94}45%{rotate:2deg;scale:1.03}', 'rotate:-5deg;scale:.94'),
  // signs that come on, one row after the other
  glow: ink => play(ROW, NAME, 'glow', '1.1s linear', .2, `0%{box-shadow:0 0 0 ${ink}}15%{box-shadow:0 0 20px ${ink}}25%{box-shadow:0 0 2px ${ink}}45%{box-shadow:0 0 26px ${ink}}`),
  // light that passes along the rows
  spot: light => `${M} .pairs li{background:radial-gradient(closest-side,${light},transparent) 140% 0/42% 100% no-repeat}` + play(ROW, '', 'spot', '1.6s ease-in-out', .3, 'from{background-position:140% 0}to{background-position:-40% 0}'),
  // rows that lift like a small wave
  wave: () => play(ROW, '', 'lift', '1.2s ease-in-out', .11, '30%{translate:0 -8px}62%{translate:0 4px}'),
  // 18 roses that open and 18 candles that are lit; other lists only keep their numbers
  eighteen: (rose, wax, flame) => `#invite .roses li::after,#invite .candles li::after{content:"";order:-1;flex:0 0 22px;height:26px}#invite .roses li::after{background:${rose} 50%/22px 22px no-repeat}#invite .candles li::after{background:${flame} 50% 0/8px 11px no-repeat,${wax} 50% 100%/8px 15px no-repeat}#invite .roses li,#invite .candles li{gap:6px}
${M} .roses li::after{scale:.3;rotate:-140deg;transition:scale .7s ${SPRING} ${wait(.09)},rotate .7s ease-out ${wait(.09)}}${M} .roses .lit::after{scale:1;rotate:0deg}${M} .candles li::after{background-size:0 0,8px 15px;transition:background-size .5s ${SPRING} ${wait(.09)}}${M} .candles .lit::after{background-size:8px 11px,8px 15px}`,
  // under each role and each note on what to wear: a small line that runs out from the middle
  roles: (paint, w = 44, h = 3) => `#invite .roles dt::after,#invite .wear dt::after{content:"";display:block;width:${w}px;height:${h}px;margin:5px auto 6px;background:${paint}}${M} :is(.roles,.wear dl)>div dt::after{transform:scaleX(0);transition:transform .8s cubic-bezier(.3,1.2,.4,1) ${wait(.14)}}${M} :is(.roles,.wear dl)>.lit dt::after{transform:none}`
};

// ---------- the story ----------
const BIT = '.bit', FIG = 'figure';
const PIC = {   // small pictures in one colour, 100 by 100; the rest come from the colour shapes in kit.mjs
  plane: "<path d='M4 52L96 8L70 92L48 62L78 28L36 56Z'/>", envelope: "<path d='M6 20H94L50 56ZM6 30L50 66L94 30V82H6Z'/>",
  key: "<path fill-rule='evenodd' d='M30 26A24 24 0 1 0 30 74A24 24 0 0 0 52 58H64V70H76V58H94V42H52A24 24 0 0 0 30 26ZM30 40A10 10 0 1 1 30 60A10 10 0 1 1 30 40Z'/>",
  note: "<path d='M36 14L88 4V68A14 12 0 1 1 78 57V26L46 32V80A14 12 0 1 1 36 69Z'/>", bell: "<path d='M50 6Q78 10 78 48L90 74H10L22 48Q22 10 50 6ZM38 80H62Q60 94 50 94Q40 94 38 80Z'/>",
  arrow: "<path d='M46 4H54V16H80L96 32L80 48H54V96H46V48H12V16H46Z'/>", sunrise: "<path d='M20 70A30 30 0 0 1 80 70ZM4 78H96V86H4ZM46 6H54V28H46ZM10 26L16 20L32 36L26 42ZM90 26L84 20L68 36L74 42Z'/>",
  rings: "<path fill-rule='evenodd' d='M36 24A30 30 0 1 0 36 84A30 30 0 1 0 36 24ZM36 34A20 20 0 1 1 36 74A20 20 0 1 1 36 34ZM68 24A30 30 0 0 0 56 27A38 38 0 0 1 63 35A20 20 0 1 1 63 73A38 38 0 0 1 56 81A30 30 0 1 0 68 24Z'/>",
  camera: "<path fill-rule='evenodd' d='M6 26H30L38 12H62L70 26H94V86H6ZM50 34A21 21 0 1 0 50 76A21 21 0 1 0 50 34ZM50 44A11 11 0 1 1 50 66A11 11 0 1 1 50 44Z'/>",
  quill: "<path d='M94 4Q40 10 26 60L12 94L20 96L32 68Q80 62 94 4Z'/>", crown: "<path d='M8 24L30 48L50 14L70 48L92 24L82 84H18Z'/>", wave: "<path d='M2 34Q14 16 26 34T50 34T74 34T98 34M2 56Q14 38 26 56T50 56T74 56T98 56M2 78Q14 60 26 78T50 78T74 78T98 78' fill='none' stroke='#000' stroke-width='8' stroke-linecap='round'/>",
  gift: "<path d='M6 34H45V50H6ZM55 34H94V50H55ZM12 56H45V96H12ZM55 56H88V96H55Z'/><path d='M50 32C18 30 24 4 38 8C48 11 50 32 50 32C50 32 52 11 62 8C76 4 82 30 50 32Z' fill='none' stroke='#000' stroke-width='6'/>",
  book: "<path d='M46 24Q28 10 4 16V84Q28 78 46 90ZM54 24Q72 10 96 16V84Q72 78 54 90Z'/>",
  record: "<path fill-rule='evenodd' d='M50 3A47 47 0 1 0 50 97A47 47 0 1 0 50 3ZM50 34A16 16 0 1 1 50 66A16 16 0 1 1 50 34Z'/><circle cx='50' cy='50' r='6'/>",
  cup: "<path fill-rule='evenodd' d='M10 30H76V36H82A16 16 0 0 1 82 68H72Q66 80 54 82H32Q10 78 10 30ZM76 44V60H82A8 8 0 0 0 82 44ZM8 88H80V95H8Z'/><path d='M32 22Q26 14 32 6M50 22Q44 14 50 6' fill='none' stroke='#000' stroke-width='5' stroke-linecap='round'/>",
  flake: "<g stroke='#000' stroke-width='7' stroke-linecap='round' fill='none'>" + around(6, a => `<path transform='rotate(${a} 50 50)' d='M50 50V6M50 24L37 12M50 24L63 12'/>`) + "</g>",
  bauble: "<path fill-rule='evenodd' d='M42 4H58V16H56A40 40 0 1 1 44 16H42ZM14 52H86V60H14Z'/>",
  steps: "<path d='M4 92V72H28V52H52V32H76V12H96V92Z'/>", moon: "<path d='M64 6A46 46 0 1 0 94 70A38 38 0 0 1 64 6Z'/>", rocket: "<path d='M50 2Q74 22 72 62H28Q26 22 50 2ZM24 50L8 78L26 74ZM76 50L92 78L74 74ZM40 68H60L50 98Z'/>",
  mic: "<path d='M34 8H66V52A16 16 0 0 1 34 52ZM20 44H28V52A22 22 0 0 0 72 52V44H80V52A30 30 0 0 1 54 82V90H70V98H30V90H46V82A30 30 0 0 1 20 52Z'/>"
};
const story = {
  // a small picture in the design's colour above each part, and how it waits
  pic: (name, waits = 'scale:.12', ink = 'var(--accent)', size = 42) => { const m = uri(100, 100, PIC[name] || SHAPES[name][0]); return `#invite .bit::before{content:"";display:block;width:${size}px;height:${size}px;margin:0 auto 8px;background:${ink};-webkit-mask:${m} 50%/contain no-repeat;mask:${m} 50%/contain no-repeat}` + turn(BIT, '::before', waits + (/translate/.test(waits) ? ';opacity:0' : ''), '1.1s', .22); },
  // a line drawn under the year, as if by hand
  line: (paint, w = 74, h = 3) => `#invite .story h3::after{content:"";display:block;width:${w}px;height:${h}px;margin:7px auto 10px;background:${paint}}` + turn(BIT, ' h3::after', 'clip-path:inset(0 100% 0 0)', '1s', .2, 'cubic-bezier(.5,0,.2,1)'),
  // a small picture above each part: it grows, or it's lit
  sprout: (art, w, h) => `#invite .bit::before{content:"";display:block;width:${w}px;height:${h}px;margin:0 auto 6px;background:${art} 50%/contain no-repeat}${M} .bit::before{transform:scale(.2) rotate(-40deg);transform-origin:50% 100%;transition:transform 1s ${SPRING} ${wait(.2)}}${M} .bit.lit::before{transform:none}`,
  light: (candle, flame, glow) => `#invite .bit::before{content:"";display:block;width:120px;height:92px;margin:0 auto 4px;background:${flame} 50% 14px/18px 30px no-repeat,${candle} 50% 100%/22px 46px no-repeat,radial-gradient(circle at 50% 32px,${glow},transparent 46px) 50% 0/100% 100% no-repeat}${M} .bit::before{background-size:0 0,22px 46px,0 0;transition:background-size .8s ${SPRING} ${wait(.35)}}${M} .bit.lit::before{background-size:18px 30px,22px 46px,100% 100%}`,
  // the jeepney's stripes run out from under the heading
  stripes: paint => `#invite .story h3::after{content:"";display:block;width:132px;height:9px;margin:8px auto 10px;background:${paint}}${M} .story h3::after{transform:scaleX(.06);transition:transform .7s cubic-bezier(.2,.8,.2,1) ${wait(.16)}}${M} .story .lit h3::after{transform:none}`,
  // an entry stamp around the year
  stamp: (...inks) => `#invite .story h3{display:inline-block;padding:7px 16px;margin-bottom:12px;border:2.500px solid;border-radius:8px;outline:1px solid;outline-offset:-6px;transform:rotate(-4deg)}#invite .story .bit:nth-child(even) h3{transform:rotate(3deg)}${inks.map((c, i) => `#invite .story .bit:nth-child(${inks.length}n + ${i + 1}) h3{color:${c}}`).join('')}${M} .story .lit h3{animation:m-thump .5s cubic-bezier(.6,0,.9,.6) ${wait(.3)} both}@keyframes m-thump{0%{scale:1}35%{scale:1.45}70%{scale:.95}}`,
  // notes taped on the table, straightened as they're reached
  tape: t => `#invite .bit{position:relative;padding:30px 20px 22px;background:#FFFEFA;color:#2B2622;box-shadow:0 8px 18px rgba(0,0,0,.14);transform:rotate(-1.200deg);transform-origin:50% 0}#invite .bit:nth-child(even){transform:rotate(1.200deg)}#invite .bit h3{color:inherit}#invite .bits{gap:34px}#invite .bit::before{content:"";position:absolute;left:50%;top:-11px;width:82px;height:23px;margin-left:-41px;background:${t};transform:rotate(-2deg)}${M} .bit{rotate:4deg;transition:rotate 1s ${SPRING} ${wait(.15)}}${M} .bit:nth-child(even){rotate:-4deg}${M} .bit.lit.lit{rotate:0deg}`,
  // a highlighter over the heading
  sweep: ink => `#invite .story h3{display:inline;padding:2px 8px;background:linear-gradient(${ink},${ink}) 0 60%/100% 78% no-repeat}#invite .story .bit p{margin-top:8px}${M} .story h3{background-size:0 78%;transition:background-size .8s cubic-bezier(.5,0,.2,1) ${wait(.2)}}${M} .story .lit h3{background-size:100% 78%}`
};

// ---------- the photos ----------
const patches = (cols, rows) => { const at = Array.from({ length: cols * rows }, (_, i) => i), step = (n, k) => n > 1 ? k * 100 / (n - 1) : 50, size = done => at.map(i => i < done ? `${100 / cols + 1}% ${100 / rows + 1}%` : cols > 1 ? '0 0' : '100% 0').join(',');
  return [`mask-image:${at.map(() => 'linear-gradient(#000,#000)').join(',')};mask-repeat:no-repeat;mask-position:${at.map(i => { const j = i * 5 % at.length; return `${step(cols, j % cols)}% ${step(rows, Math.floor(j / cols))}%`; }).join(',')}`, size]; };
const photos = {
  // a lens or a spotlight that opens
  iris: () => play(FIG, ' img', 'iris', '1.4s cubic-bezier(.4,0,.2,1)', .3, 'from{clip-path:circle(10%)}to{clip-path:circle(75%)}', 'clip-path:circle(10%)'),
  // curtains or doors that part
  part: () => play(FIG, ' img', 'part', '1.4s cubic-bezier(.5,0,.2,1)', .3, 'from{clip-path:inset(0 42%)}to{clip-path:inset(0)}', 'clip-path:inset(0 42%)'),
  // an old screen that's switched on
  screen: () => play(FIG, ' img', 'screen', '.9s cubic-bezier(.5,0,.2,1)', .3, '0%{clip-path:inset(48% 0);filter:brightness(2.4)}35%{clip-path:inset(48% 0);filter:brightness(2.4)}70%{clip-path:inset(0);filter:brightness(1.6)}to{clip-path:inset(0)}', 'clip-path:inset(48% 0);filter:brightness(2.4)'),
  // window blinds
  slats: () => { const [mask, size] = patches(1, 8); return play(FIG, ' img', 'slats', '1.6s ease-in-out', .3, `from{${mask};mask-size:${size(0).replaceAll('100% 0', '100% 3.500%')}}to{${mask};mask-size:${size(8)}}`, `${mask};mask-size:${size(0).replaceAll('100% 0', '100% 3.500%')}`); },
  // pieces or tiles that fill the picture one by one
  tiles: () => { const [mask, size] = patches(3, 3); return play(FIG, ' img', 'tiles', '1.8s ease-in-out', .35, `0%{${mask};mask-size:${size(1)}}${[3, 5, 7, 9].map((n, i) => `${(i + 1) * 25}%{${mask};mask-size:${size(n)}}`).join('')}`, `${mask};mask-size:${size(1)}`); },
  // let go, or washed ashore
  rise: () => play(FIG, '', 'float', '1.8s ease-out', .2, '0%{translate:0 38px}50%{translate:0 -9px}78%{translate:0 3px}', 'translate:0 38px'),
  // a card turned over
  flip: () => `${M} .photos{perspective:1400px}` + turn(FIG, '', 'rotate:y 68deg', '1.1s', .22, 'cubic-bezier(.3,.8,.3,1.15)', 'rotate:y 0deg'),
  // from black and white to colour
  tint: () => turn(FIG, ' img', 'filter:grayscale(1) contrast(.9)', '2.4s', .4, 'ease'),
  // through frost, steam or mist
  clear: () => turn(FIG, ' img', 'filter:blur(8px) brightness(1.35)', '2s', .3, 'ease'),
  // dealt on the table
  deal: () => play(FIG, '', 'dealt', '.9s cubic-bezier(.2,.8,.3,1.1)', .2, 'from{translate:-54px 26px;rotate:-13deg}', 'translate:-54px 26px;rotate:-13deg'),
  // a camera's flash
  flash: () => play(FIG, ' img', 'flash', '1.1s ease-out', .45, '0%{filter:brightness(.45)}28%{filter:brightness(.45)}34%{filter:brightness(2.6)}', 'filter:brightness(.45)'),
  // bounced in
  bounce: () => play(FIG, '', 'boing', '1s ease-in-out', .18, '0%{translate:0 -26px;scale:.95}32%{translate:0;scale:1.04 .95}56%{translate:0 -10px;scale:1}78%{translate:0;scale:1.02 .98}', 'translate:0 -26px;scale:.95'),
  // a strip of film pulled through
  film: () => `${M} .photos{translate:calc((1 - var(--g,1))*70px)}`,
  // hung on the line by a peg
  swing: () => `${M} figure{transform-origin:50% -10px}${M} figure.lit{animation:m-hung 2.2s ease-in-out ${wait(.16)} both}@keyframes m-hung{16%{rotate:6deg}38%{rotate:-4.500deg}60%{rotate:2.500deg}80%{rotate:-1deg}}`,
  // out of the dark, by candlelight
  glow: () => `${M} figure img{filter:brightness(.3) sepia(.5);transition:filter 2.2s ease ${wait(.35)}}${M} figure.lit img{filter:none}`,
  // a postmark, once
  postmark: art => `#invite figure{position:relative}#invite figure::after{content:"";position:absolute;right:-6px;top:-8px;width:112px;height:76px;background:${art} 50%/contain no-repeat;transform:rotate(9deg)}${M} figure::after{opacity:0;scale:1.7;transition:scale .3s cubic-bezier(.6,0,.9,.5) ${wait(.3, .3)},opacity .12s ${wait(.3, .3)}}${M} figure.lit::after{opacity:1;scale:1}`,
  develop: () => `${M} figure img{filter:brightness(.16) sepia(.6);transition:filter 3s ease ${wait(.4, .3)}}${M} figure.lit img{filter:none}` + play(FIG, '', 'photo-print', '.55s ease-in-out', .4, PRINT),
  // pages of a magazine, turned one by one
  page: () => `${M} .photos{perspective:1400px}${M} figure{transform:rotateY(38deg);transform-origin:0 50%;transition:transform 1.1s cubic-bezier(.3,.7,.2,1) ${wait(.22)}}${M} figure.lit{transform:none}`
};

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

// What the photos' wheels are to the jeepney
const JEEP = `#invite .photos{background:${bus(17, 34, 74, 46, 8, 14, 22)}}@media (min-width:740px){#invite .photos{background:${bus(24, 50, 104, 64, 10, 18, 28)}}}${M} .photos{translate:calc((var(--g,1) - 1)*46px)}`;
const A = 'var(--accent)', B = 'var(--mono)', dots = (c, gap = 11) => `radial-gradient(circle 2.500px,${c} 92%,transparent) 0 50%/${gap}px 100%`, dash = (c, on = 7) => `repeating-linear-gradient(90deg,${c} 0 ${on}px,transparent ${on}px ${on + 5}px)`;
const bands = (...cs) => `linear-gradient(90deg,${cs.map((c, i) => `${c} ${(i * 100 / cs.length).toFixed(1)}% ${((i + 1) * 100 / cs.length).toFixed(1)}%`).join(',')})`;

// one line per design: countdown, dress colours, sponsors, roles, story, photos
const moves = {
  rustic: [count.sway(), wear.bloom(), party.vine(STEM), party.roles(B, 30, 2), story.sprout(LEAF, 64, 50), photos.swing()],
  moody: [count.flame('#FFB04A'), wear.press(), party.join(), party.roles('#C9A96E', 60, 1), story.light(CANDLE, FLAME, 'rgba(255,176,74,.3)'), photos.glow()],
  jeepney: [count.hang(), wear.swing(16), party.sit(), party.roles(bands('#D7263D', '#F4C430', '#1B5FAA'), 48, 4), story.stripes('linear-gradient(#D7263D 0 3px,#F4C430 3px 6px,#1B5FAA 6px 9px)'), JEEP],
  passport: [count.flap(), wear.swing(13), party.flap(), party.roles(dash('#D9B76E')), story.stamp('#F0A79C', '#9CC8E8', '#B5D3A2', '#D0B4EC'), photos.postmark(POSTMARK)],
  polaroid: [count.drop(), wear.develop(), party.marker('#E8B04A'), party.roles('#E8B04A', 52, 4), story.tape('#F3E2A9'), photos.develop()],
  celestial: [count.twinkle('#FFF6D6'), wear.spark(), party.join('transform:scaleX(0)'), party.roles(dots('#E8D5A3', 14), 42, 6), story.pic('star', 'rotate:-216deg;scale:.1', '#E8D5A3', 34), photos.iris()],

  barn: [count.sway(), wear.brush(), party.draw(A), party.roles(dash(A, 9), 47, 3), story.pic('house', 'scale:1 .05;translate:0 20px'), photos.deal()],
  'beach-sunset': [count.bob(), wear.rise(), party.join('transform:translateY(12px)'), party.roles(A, 50, 2), story.pic('sunrise', 'translate:0 26px;clip-path:inset(0 0 60%)', A, 46), photos.iris()],
  blinds: [count.flap(), wear.brush(), party.draw('linear-gradient(90deg,transparent,' + A + ',transparent)', 3), party.roles(A, 56, 2), story.line('linear-gradient(' + A + ' 0 2px,transparent 2px 4px,' + A + ' 4px 6px)', 64, 6), photos.slats()],
  boho: [count.swing(), wear.unfold('1 .06'), party.meet(), party.roles(dots(A), 44, 6), story.pic('sunrise', 'scale:.2;translate:0 16px'), photos.swing()],
  calendar: [count.peel('#FFFFFF'), wear.click(), party.marker('#FFE16B', 8), party.roles('#D7263D', 40, 3), story.sweep('#FFE16B'), photos.deal()],
  cathedral: [count.open(), wear.clear(), party.spot('rgba(217,164,65,.42)'), party.roles('#B08A3E', 64, 1), story.pic('bell', 'rotate:38deg', '#B08A3E'), photos.part()],
  departures: [count.flap(), wear.turn(), party.flap(), party.roles(dash(A, 10), 55, 3), story.pic('plane', 'translate:-90px 40px;scale:.4', A, 38), photos.screen()],
  destination: [count.shine(), wear.fall(), party.draw(dash(A), 2), party.roles(dash(A), 48, 3), story.pic('plane', 'translate:-110px 24px;rotate:-20deg', A, 40), photos.postmark(POSTMARK)],
  filipiniana: [count.shine('rgba(255,240,196,.9)'), wear.unfold('.12 1'), party.join('transform:scale(.2)'), party.roles(dots('#9A7530'), 44, 6), story.pic('fan', 'scale:.1 1', '#9A7530', 46), photos.slats()],
  fireworks: [count.twinkle('#FFC94A'), wear.spark(), party.join('transform:scale(0) rotate(180deg)'), party.roles(bands('#FFC94A', '#FF7A9A', '#8FE3FF'), 54, 3), story.pic('burst', 'scale:0;rotate:-90deg', '#FFC94A'), photos.flash()],
  kraft: [count.swing(), wear.swing(14), party.draw(dash(A, 4), 2), party.roles(dash(A, 4), 45, 2), story.pic('envelope', 'translate:-70px 0;rotate:-14deg'), photos.postmark(POSTMARK)],
  lanterns: [count.bob(), wear.rise(), party.join('transform:translateY(16px)'), party.roles('#F29E4C', 40, 2), story.pic('lantern', 'translate:0 44px;scale:.7', '#F29E4C', 40), photos.rise()],
  latte: [count.spin(), wear.fill(), party.marker('#CDB594', 4), party.roles(A, 36, 3), story.pic('drop', 'translate:0 -26px;scale:.5', A, 34), photos.clear()],
  minimalist: [count.roll(), wear.brush(), party.draw('#111111', 1), party.roles('#111111', 26, 1), story.line('#111111', 120, 1), photos.part()],
  neon: [count.neon(), wear.spin(), party.glow('#FF4FD8'), party.roles('#7FF0FF', 44, 2), story.line('linear-gradient(90deg,#FF4FD8,#7FF0FF)', 110, 3), photos.screen()],
  peony: [count.ripple('#E8AFC0'), wear.open(), party.join('transform:scale(.1) rotate(-160deg)'), party.roles('#E8AFC0', 36, 3), story.pic('rose', 'scale:.12;rotate:-140deg', A, 44), photos.bounce()],
  photobooth: [count.shake(), wear.develop(), party.deal(), party.roles('#C23434', 40, 3), story.pic('camera', 'scale:.4;rotate:-14deg', A, 44), photos.film() + photos.flash()],
  puzzle: [count.bounce(), wear.click(), party.meet(), party.roles(bands('#6C63FF', '#E85D75', '#3BB58F'), 48, 4), story.pic('puzzle', 'translate:-46px -18px;rotate:-60deg', A, 40), photos.tiles()],
  retro: [count.bounce(), wear.spin(), party.wave(), party.roles(bands('#D2541A', '#E9A92E', '#7A3B14'), 54, 5), story.pic('flower', 'rotate:-300deg;scale:.2', A, 42), photos.screen()],
  romantic: [count.ripple('#D9B98A'), wear.press(), party.join('transform:scale(.2)'), party.roles('#C2A15F', 50, 1), story.pic('envelope', 'scale:1 .1', A, 38), photos.clear()],
  'secret-garden': [count.open(), wear.open(-70), party.join('transform:scaleX(0)'), party.roles(B, 40, 2), story.pic('key', 'rotate:-95deg', A, 40), photos.part()],
  'snow-globe': [count.shake(), wear.swing(12), party.join('transform:rotate(-180deg) scale(.3)'), party.roles(dots(A, 12), 36, 6), story.pic('flake', 'translate:0 -34px;rotate:-120deg', '#2F4858', 38), photos.clear()],
  sunflower: [count.spin(), wear.open(-180), party.join('transform:scale(.15) rotate(-120deg)'), party.roles('#F6B71C', 44, 4), story.pic('sun', 'scale:.12;rotate:-120deg', A, 44), photos.bounce()],
  theatre: [count.flap(), wear.unfold('.18 1', '0 50%'), party.spot('rgba(233,200,126,.32)'), party.roles('#C9A04E', 48, 1), story.pic('star', 'scale:0;rotate:-144deg', '#C9A04E', 32), photos.part()],
  tropical: [count.bob(), wear.rise(), party.join('transform:rotate(-50deg) scale(.5)'), party.roles(A, 46, 3), story.pic('wave', 'translate:-60px 0;clip-path:inset(0 50% 0 0)', A, 50), photos.rise()],
  typewriter: [count.key(), wear.press(), party.marker(A, 2, 'steps(12)'), party.roles(dash(A, 6), 39, 2), story.line(dash(A, 6), 105, 2), photos.tint()],

  'event-anniversary': [count.spin(), wear.spin(), party.draw('#C9CED6'), party.roles('#C9CED6', 44, 2), story.pic('record', 'rotate:-540deg', '#C9CED6', 44), photos.tint()],
  'event-baby-shower': [count.bounce(), wear.open(), party.wave(), party.roles(dots(A, 12), 36, 6), story.pic('daisy', 'scale:.1;rotate:-90deg'), photos.bounce()],
  'event-binyag': [count.ripple('#7FA9CC'), wear.clear(), party.join('transform:translateY(-14px)'), party.roles(A, 50, 2), story.pic('drop', 'translate:0 -34px;scale:.4', A, 34), photos.clear()],
  'event-birthday': [count.jump(), wear.pixel(), party.deal(), party.roles(dash(A, 6), 50, 6), story.pic('pixel', 'translate:0 -28px', A, 40), photos.tiles()],
  'event-book-launch': [count.open(), wear.turn(), party.marker('#2A6689', 2), party.roles(A, 32, 2), story.pic('quill', 'translate:34px -24px;rotate:24deg', A, 38), photos.page()],
  'event-bridal-shower': [count.shine(), wear.fall(), party.join('transform:scale(.2)'), party.roles(dots('#D9A5B3', 12), 36, 6), story.pic('cup', 'translate:0 -24px;rotate:-20deg', A, 42), photos.bounce()],
  'event-carnival': [count.swing(), wear.wave(), party.deal(), party.roles(bands('#CE1530', '#FFD166', '#123F85'), 60, 5), story.pic('ticket', 'rotate:-24deg;scale:.4', A, 46), photos.flip()],
  'event-christmas-party': [count.twinkle('#FFD166'), wear.spark(), party.spot('rgba(255,209,102,.3)'), party.roles(dots('#FFD166', 14), 56, 6), story.pic('star', 'scale:.1;rotate:-72deg', '#FFD166', 36), photos.part()],
  'event-conference': [count.flap(), wear.swing(12), party.glow('#7CC6FE'), party.roles('linear-gradient(90deg,transparent,#7CC6FE,transparent)', 90, 2), story.pic('mic', 'translate:0 24px;scale:.6', A, 38), photos.screen()],
  'event-corporate': [count.roll(), wear.turn(), party.deal(), party.roles('linear-gradient(90deg,#7C6CF0,#6CF0C2)', 60, 3), story.pic('steps', 'clip-path:inset(0 100% 0 0)', A, 40), photos.rise()],
  'event-debut-ball': [count.shine('rgba(255,236,190,.55)'), wear.turn(), party.eighteen(ROSE, WAX, WICK), party.roles('#D9B45B', 56, 1), story.pic('crown', 'translate:0 -24px;rotate:14deg', '#E6C878', 42), photos.part()],
  'event-debut-bow': [count.bounce(), wear.swing(12), party.eighteen(ROSE, WAX, WICK), party.roles('#E58FAA', 60, 4), story.pic('heart', 'scale:.12;rotate:-20deg', '#CC6C8B', 36), photos.swing()],
  'event-debut-butterfly': [count.bob(), wear.open(-90), party.eighteen(ROSE, WAX, WICK), party.roles(dots('#B99AD8', 14), 42, 6), story.pic('petals', 'scale:.12;rotate:-120deg', '#8E6BBF', 38), photos.rise()],
  'event-debut-forest': [count.twinkle('#F2D27A'), wear.fall(), party.eighteen(ROSE, WAX, WICK), party.roles(dots('#F2D27A', 14), 42, 6), story.pic('leaf', 'scale:.2;rotate:-70deg', '#F2D27A', 36), photos.glow()],
  'event-debut-glam': [count.twinkle('#FF7DB4'), wear.spark(), party.eighteen(ROSE, WAX, WICK), party.roles('linear-gradient(90deg,transparent,#FF7DB4,transparent)', 90, 2), story.pic('crown', 'translate:0 -22px;rotate:-18deg', '#FF7DB4', 40), photos.flash()],
  'event-debut-mask': [count.swing(), wear.fill(), party.eighteen(ROSE, WAX, WICK), party.roles('linear-gradient(90deg,transparent,#E0B65A,transparent)', 90, 2), story.pic('moon', 'rotate:-90deg;scale:.3', '#E0B65A', 38), photos.iris()],
  'event-debut-roses': [count.open(), wear.open(-150), party.eighteen(ROSE, WAX, WICK), party.roles('#C2566A', 40, 2), story.pic('rose', 'scale:.12;rotate:-140deg', '#A8293F', 40), photos.clear()],
  'event-debut': [count.roll(), wear.fill(true), party.eighteen(ROSE, WAX, WICK), party.roles('#B5566A', 34, 2), story.sweep('#F3D3C4'), photos.page()],
  'event-engagement': [count.shine('rgba(255,236,190,.55)'), wear.turn(), party.join('transform:scale(.2)'), party.roles('#E2C072', 50, 1), story.pic('rings', 'scale:.2;rotate:-60deg', '#E2C072', 48), photos.iris()],
  'event-fiesta': [count.bounce(), wear.wave(), party.wave(), party.roles(bands('#C2242F', '#FFB703', '#1F62B0', '#A02D70'), 64, 5), story.pic('picado', 'rotate:-16deg;translate:0 -16px', A, 46), photos.swing()],
  'event-first-birthday': [count.bounce(), wear.rise(), party.wave(), party.roles(bands('#F26B8A', '#FFB703', '#45B5C0'), 48, 4), story.pic('balloon', 'translate:0 46px;scale:.5', A, 44), photos.bounce()],
  'event-gender-reveal': [count.bob(), wear.rise(), party.meet(), party.roles(bands('#F6A6C8', '#9CC8F4'), 48, 4), story.pic('balloon', 'translate:0 40px;rotate:12deg', A, 42), photos.clear()],
  'event-golden-50th': [count.roll(), wear.spin(), party.draw('#D4AF37', 1), party.roles('#D4AF37', 56, 1), story.pic('ring', 'rotate:y 180deg;scale:.4', '#D4AF37', 36), photos.iris()],
  'event-golden-anniv': [count.tick(), wear.turn(), party.marker('#D9B458', 3), party.roles('#B8902F', 54, 1), story.pic('rings', 'rotate:-180deg;scale:.4', '#B8902F', 46), photos.page()],
  'event-graduation': [count.shine('rgba(255,226,150,.6)'), wear.swing(15), party.draw('#E9B949', 1), party.roles('#E9B949', 46, 2), story.pic('book', 'rotate:y 80deg', '#E9B949', 38), photos.deal()],
  'event-grand-opening': [count.swing(), wear.unfold('1 .08', '50% 0'), party.meet(), party.roles(bands('#E4572E', '#FFFFFF', '#E4572E', '#FFFFFF', '#E4572E'), 60, 5), story.pic('awning', 'scale:1 .08', A, 46), photos.part()],
  'event-housewarming': [count.hang(), wear.unfold('1 .06'), party.deal(), party.roles(A, 40, 4), story.pic('house', 'translate:0 -24px;scale:.6', A, 42), photos.slats()],
  'event-mid-autumn': [count.ripple('#F4A300'), wear.swing(13), party.spot('rgba(255,192,77,.3)'), party.roles('#F4A300', 44, 2), story.pic('moon', 'rotate:-90deg;scale:.3', '#FFC04D', 38), photos.iris()],
  'event-monito': [count.swing(), wear.fall(), party.deal(), party.roles(bands('#A31B28', '#FFF9EC', '#157347'), 54, 4), story.pic('gift', 'translate:0 -30px;rotate:-12deg', A, 40), photos.develop()],
  'event-neon-21st': [count.neon(), wear.spin(), party.glow('#39FF88'), party.roles(bands('#39FF88', '#FF6FD8', '#7FD9FF'), 60, 2), story.pic('note', 'scale:.3;rotate:-30deg', '#39FF88', 38), photos.screen()],
  'event-new-year': [count.tick(), wear.spark(), party.draw('linear-gradient(90deg,transparent,#FFD166,transparent)'), party.roles('#FFD166', 50, 2), story.pic('burst', 'scale:0;rotate:60deg', '#FFD166', 40), photos.flash()],
  'event-outing': [count.sway(), wear.unfold('.5 .06'), party.wave(), party.roles(dash(A, 10), 55, 4), story.pic('arrow', 'rotate:y 90deg', A, 42), photos.swing()],
  'event-retirement': [count.bob(), wear.swing(12), party.wave(), party.roles(A, 44, 3), story.pic('sunrise', 'translate:0 24px;scale:.5', A, 46), photos.rise()],
  'event-reunion': [count.drop(), wear.wave(), party.marker('#F2D58A', 7), party.roles(dash(B, 5), 45, 3), story.line(dash(B, 5), 85, 3), photos.tint()],
  'event-space-birthday': [count.bob(), wear.spin(), party.spot('rgba(143,211,255,.3)'), party.roles(dots('#FFD166', 14), 42, 6), story.pic('rocket', 'translate:0 50px;scale:.6', '#FFD166', 42), photos.rise()],
  'event-team-building': [count.bounce(), wear.click(), party.deal(), party.roles(bands('#2BB673', '#F2B705', '#E05A55'), 48, 5), story.pic('puzzle', 'translate:44px 14px;rotate:70deg', A, 40), photos.tiles()],
  'event-unicorn': [count.twinkle('#F7A8D0'), wear.spark(), party.wave(), party.roles(bands('#F7A8D0', '#FFE08A', '#8FA8F5'), 54, 4), story.pic('star', 'scale:0;rotate:-144deg', A, 38), photos.rise()],
  'event-xmas-reunion': [count.swing(), wear.swing(14), party.join('transform:scale(.2)'), party.roles(dots('#B03024', 14), 42, 6), story.pic('bauble', 'translate:0 -26px;rotate:20deg', A, 40), photos.swing()]
};
for (const id in moves) moves[id] = moves[id].join('');
export default moves;
// for the files that hold many worlds: each gets its moves, if it has some
export const moving = worlds => Object.fromEntries(Object.entries(worlds).map(([id, w]) => [id, moves[id] ? { ...w, css: w.css + moves[id] } : w]));
