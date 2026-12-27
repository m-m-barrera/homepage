// Jeepney's invitation: the whole page is the ride. A signboard, stop signs, a road the jeepney drives as guests scroll,
// passengers on facing benches, and photos in the jeepney's windows. Loaded by designs/jeepney.mjs.
import moves from './moves.mjs';

const svg = (box, body) => { const [, , w, h] = box.split(' '); return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='${box}' width='${w}' height='${h}'>${body}</svg>`)}")`; };
const jeep = `<svg class="ride" viewBox="0 0 120 104" aria-hidden="true"><rect x="16" y="2" width="88" height="22" rx="3" fill="#1E1A16"/><text x="60" y="19" text-anchor="middle" textLength="70" lengthAdjust="spacingAndGlyphs" font-family="Anton,sans-serif" font-size="15" fill="#F4C430">{{sign}}</text>
<rect x="8" y="26" width="104" height="58" rx="8" fill="#C9CED6"/><rect x="15" y="31" width="42" height="24" rx="3" fill="#3B4F63"/><rect x="63" y="31" width="42" height="24" rx="3" fill="#3B4F63"/><path d="M44 60h32M44 64h32M44 68h32" stroke="#6B7178" stroke-width="2"/><rect x="8" y="73" width="104" height="4" fill="#D7263D"/><rect x="8" y="77" width="104" height="3" fill="#F4C430"/><rect x="8" y="80" width="104" height="4" fill="#1B5FAA"/><circle class="light" cx="25" cy="64" r="7"/><circle class="light" cx="95" cy="64" r="7"/><rect x="4" y="84" width="112" height="8" rx="3" fill="#8C939B"/><rect x="14" y="92" width="16" height="10" rx="2" fill="#1E1A16"/><rect x="90" y="92" width="16" height="10" rx="2" fill="#1E1A16"/></svg>`;
const FLAGS = ['#D7263D', '#1B5FAA', '#F4C430', '#FFFFFF'];
const flags = `<svg class="flags" viewBox="0 0 960 64" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${[0, 320, 640].map(x => `<path d="M${x} 2Q${x + 160} 50 ${x + 320} 2" fill="none" stroke="#1E1A16" stroke-width="2"/>` + Array.from({ length: 8 }, (_, i) => { const t = (i + .5) / 8, y = 2 + 96 * t * (1 - t) / 2 * 2; return `<path d="M${x + 320 * t - 14} ${y.toFixed(1)}h28l-14 30z" fill="${FLAGS[i % 4]}" stroke="#1E1A16" stroke-width="2" stroke-linejoin="round"/>`; }).join('')).join('')}</svg>`;
// what the road passes on a wide screen: coconut trees, a bahay kubo and a sari-sari store
const palm = (x, y, k) => `<g transform='translate(${x} ${y}) scale(${k})'><path d='M0 0Q-9 -50 6 -104' fill='none' stroke='#7A5A3A' stroke-width='9' stroke-linecap='round'/><path d='M6 -104Q-34 -134 -58 -92Q-26 -112 6 -104ZM6 -104Q46 -134 70 -92Q38 -112 6 -104ZM6 -104Q-18 -156 -56 -138Q-22 -130 6 -104ZM6 -104Q30 -156 68 -138Q34 -130 6 -104ZM6 -104Q-30 -96 -34 -58Q-12 -84 6 -104ZM6 -104Q42 -96 46 -58Q24 -84 6 -104Z' fill='#3E7A45'/></g>`;
const kubo = `<g transform='translate(92 300)'><path d='M-38 0V-22H38V0M-26 0V24M26 0V24' stroke='#7A5A3A' stroke-width='6' fill='#C99A5B'/><path d='M-42 -20V-58H42V-20Z' fill='#D9B071' stroke='#7A5A3A' stroke-width='3'/><path d='M-13 -20V-48H13V-20Z' fill='#5A4128'/><path d='M-60 -52L-20 -98H20L60 -52Z' fill='#A87B3C' stroke='#7A5A3A' stroke-width='3' stroke-linejoin='round'/></g>`;
const store = `<g transform='translate(98 300)'><path d='M-54 24V-52H54V24Z' fill='#FFF1C9' stroke='#1E1A16' stroke-width='3'/><path d='M-42 -6V-34H42V-6Z' fill='#3B4F63' stroke='#1E1A16' stroke-width='3'/><path d='M-62 -52L-54 -76H54L62 -52Z' fill='#D7263D' stroke='#1E1A16' stroke-width='3'/><path d='M-30 -76L-34 -52H-14L-12 -76ZM6 -76V-52H26L22 -76Z' fill='#FFFFFF'/><path d='M-54 6H54' stroke='#1E1A16' stroke-width='3'/></g>`;
const SCENERY = [svg('0 0 190 720', palm(60, 190, 1) + kubo + palm(98, 610, 1.2)), svg('0 0 190 720', palm(108, 170, 1.1) + store + palm(66, 590, 1))].join(',');
const STRIPES = 'linear-gradient(#D7263D 0 6px,#F4C430 6px 12px,#1B5FAA 12px 18px)';

export default {
  titles: { program: 'Ang biyahe', wear: 'Ang porma', party: 'Mga pasahero' },
  world: '<div class="sun"></div>',
  top: `<b class="route">{{sign}}</b>`,
  add: { wear: `<div class="deco garland">${flags}</div>`, reply: `<div class="big">${jeep}</div>` },
  trail: { bend: 1, rider: jeep },
  css: `.open .bar .down{color:#FFFFFF}.scrolled .bar .down{color:inherit}
#invite{background:#FFDD7A}
#invite .sun{position:absolute;left:50%;top:0;width:2400px;height:2400px;margin:-760px 0 0 -1200px;background:repeating-conic-gradient(#FFC93C 0 7.5deg,#FFDD7A 7.5deg 15deg);-webkit-mask:radial-gradient(closest-side,#000 40%,transparent 80%);mask:radial-gradient(closest-side,#000 40%,transparent 80%);transform:rotate(calc(var(--s,0)*120deg))}
#invite h2{font-size:52px;line-height:1.05;text-transform:uppercase;letter-spacing:.01em}
#invite .wording{padding:44px 16px 20px}
#invite .card{padding:86px 20px 58px;border:4px solid #1E1A16;border-radius:14px;box-shadow:8px 8px 0 #1E1A16;background:${STRIPES} 0 100%/100% 18px no-repeat,#FFFFFF}
#invite .card>b.route.route{position:absolute;left:-4px;right:-4px;top:-4px;padding:9px 12px 11px;border-radius:14px 14px 0 0;background:#1E1A16;color:#F4C430;font:400 30px/1.2 var(--display);letter-spacing:.08em}
#invite .card .full{font-size:50px;line-height:1.08;text-transform:uppercase;color:var(--accent)}
#invite .card .full span{color:var(--mono)}
#invite .when strong{font:400 1.7em/1.1 var(--display);text-transform:uppercase}
#invite .when b{border-color:#1E1A16}
#invite .count{padding:44px 20px 52px}
#invite .nums{gap:10px}
#invite .nums span{width:auto;flex:0 1 112px;padding:14px 4px 8px;border:4px solid #1E1A16;border-radius:10px;background:radial-gradient(circle 3px at 12px 9px,#1E1A16 98%,transparent),radial-gradient(circle 3px at calc(100% - 12px) 9px,#1E1A16 98%,transparent),#FFFFFF}
#invite .nums span+span{border-left:4px solid #1E1A16}
#invite .nums b{font:400 44px/1.1 var(--display);color:var(--mono)}
#invite .after-nums{font-weight:700}
#invite .spots{gap:0 24px;padding-bottom:0}
#invite .spot{position:relative;display:grid;justify-items:center;padding:0 0 44px}
#invite .spot::before{content:"";position:absolute;z-index:-1;left:50%;top:20px;bottom:0;width:14px;margin-left:-7px;background:linear-gradient(90deg,#6B7178,#C9CED6 45%,#6B7178)}
#invite .spot>*{position:relative}
#invite .spot h3{order:-2;width:100%;max-width:330px;padding:12px 16px;border-radius:12px 12px 0 0;background:var(--mono);color:var(--bg);font:400 30px/1.2 var(--display);text-transform:uppercase}
#invite .spot .pic{order:-1;width:100%;max-width:330px;height:112px;margin:0;padding:14px 0 0;background:#FFFFFF;color:var(--mono)}
#invite .spot p{width:100%;max-width:330px;padding:4px 20px;background:#FFFFFF}
#invite .spot .name{font-weight:700;padding-top:10px}
#invite .spot a{width:100%;max-width:330px;margin:0;justify-content:center;border:none;border-radius:0 0 12px 12px;background:#1E1A16;color:#F4C430;min-height:50px}
#invite .program{background:#9CC46B;color:#1E1A16;padding:64px 20px 0;border-top:6px solid #1E1A16}
#invite .way .under{stroke:#55595F;stroke-width:38}
#invite .way .drawn{stroke:#F4C430;stroke-width:4}
#invite .way .over-line{display:block;stroke:#FFFFFF;stroke-width:2.500;stroke-dasharray:12 14;opacity:.75}
#invite .way b>svg{width:66px;height:auto}
#invite .trail li:nth-child(n){grid-template-columns:1fr 70px;min-height:158px;padding:26px 0;box-sizing:border-box}#invite .trail li:nth-child(even){grid-template-columns:70px 1fr}
.ride{display:block}.ride .light{fill:#7A7F86}.going .ride .light,.lit .big .ride .light{fill:#FFF6C8;filter:drop-shadow(0 0 5px #FFF1A8)}
#invite .trail li time{font:400 27px/1.1 var(--display);text-transform:uppercase}
#invite .trail li p{font-weight:700;line-height:1.3}
#invite .trail li time,#invite .trail li p{text-shadow:0 0 3px #9CC46B,0 0 3px #9CC46B,0 0 5px #9CC46B,0 0 5px #9CC46B}
#invite .trail small{font-weight:500;opacity:1}
#invite .trail .mark{width:20px;height:20px;border:4px solid #1E1A16;border-radius:50%;background:#FFFFFF;transition:background .3s}
#invite .trail .lit .mark{background:#D7263D}
#invite .mark:empty::after{display:none}
#invite .wear{background:#FFF1C9;padding-top:128px}
#invite .garland{left:0;right:0;top:0;height:64px}
#invite .flags{display:block;width:100%;height:64px}
#invite .wear .name{font-weight:700}
#invite .swatches{gap:14px 6px}
#invite .swatches i{position:relative;width:58px;height:78px;border-radius:0;box-shadow:none;background:#1E1A16!important;clip-path:polygon(0 0,100% 0,50% 100%)}
#invite .swatches i::after{content:"";position:absolute;inset:3px 5px 8px;background:var(--c);clip-path:polygon(0 0,100% 0,50% 100%)}
#invite .swatches li{position:relative;width:88px;font-weight:700}
#invite .swatches li::before{content:"";position:absolute;left:-6px;right:-6px;top:0;border-top:3px solid #1E1A16}
#invite .party{background:linear-gradient(90deg,rgba(0,0,0,.22) 0 1px,transparent 1px) 0 0/44px 100%,var(--me);color:var(--meInk);border-top:16px solid #C9CED6;border-bottom:16px solid #C9CED6}
#invite .party h3,#invite .party dt,#invite .party .small,#invite .numbered li::before{color:inherit}
#invite .party h3,#invite .party dt{font:400 21px/1.3 var(--display);text-transform:uppercase;letter-spacing:.02em}
#invite .pairs{gap:0;margin-top:18px;background:linear-gradient(90deg,transparent calc(50% - 9px),rgba(0,0,0,.28) 0 calc(50% + 9px),transparent 0)}
#invite .pairs li{gap:42px;padding:11px 0;font-size:1em;font-weight:700;border-bottom:1px solid rgba(0,0,0,.18)}
#invite .pairs .one span{justify-self:center;padding:0 12px;background:var(--me)}
#invite .story{background:#FFF1C9}
#invite .story h3{font:400 22px/1.25 var(--display);color:var(--accent);text-transform:uppercase}
#invite .photos{margin:44px -28px 0;padding:26px 24px 74px;gap:12px;scroll-padding:0 24px;background:radial-gradient(circle 17px at 50% 50%,#C9CED6 98%,transparent) 0 100%/50% 74px repeat-x,radial-gradient(circle 34px at 50% 50%,#1E1A16 98%,transparent) 0 100%/50% 74px repeat-x,linear-gradient(#D7263D 0 8px,#F4C430 8px 14px,#1B5FAA 14px 22px,transparent 22px) 0 calc(100% - 46px)/100% 22px no-repeat,linear-gradient(#DDE1E7,#B9C0C9) 0 0/100% calc(100% - 38px) no-repeat}
#invite figure img{border:5px solid #1E1A16;border-radius:16px;aspect-ratio:1}
#invite figcaption{color:#1E1A16;font-weight:700}
#invite .gifts,#invite .faqs{padding-top:48px}
#invite details,#invite details:last-child{margin-top:12px;border:3px solid #1E1A16;border-radius:10px;background:#FFFFFF;padding:0 14px}
#invite details:nth-child(2n){background:#FFF1C9}
#invite .reply{background:linear-gradient(#1D2C4E,#3C5180 236px,#F4F1E8 236px 241px,#4A4E55 241px);color:#FFFFFF;border-top:6px solid #1E1A16;padding-top:64px}
#invite .reply .big{width:250px;margin-bottom:12px}
#invite .reply .big .ride{width:100%;overflow:visible}
body.is-day #invite #rsvp{background:#F4C430!important;color:#1E1A16!important;font:400 24px/1 var(--display)!important;text-transform:uppercase;letter-spacing:.04em;border:4px solid #1E1A16;min-height:64px}
#invite .reply .full{text-transform:uppercase}
@media (min-width:740px){
#invite h2{font-size:84px}
#invite .intro{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);padding-top:92px;padding-bottom:80px}
#invite .card{padding:112px 40px 76px}#invite .card>b.route.route{font-size:40px}
#invite .card .full{font-size:78px}
#invite .nums span{flex:0 1 150px;max-width:none}#invite .nums b{font-size:min(76px,6vw)}
#invite .spots{padding-top:40px;padding-bottom:0}
#invite .spot{padding-bottom:72px}
#invite .spot h3,#invite .spot .pic,#invite .spot p,#invite .spot a{max-width:440px}#invite .spot h3{font-size:40px}#invite .spot .pic{height:140px;margin:0}
#invite .program{padding-top:104px;padding-bottom:0}
#invite .program{background:${SCENERY},#9CC46B;background-size:190px 720px;background-position:0 40px,100% 300px;background-repeat:repeat-y}#invite .way .under{stroke-width:80}#invite .way .drawn{stroke-width:5}#invite .trail .mark{width:26px;height:26px}#invite .way b>svg{width:128px}
#invite .trail li time{font-size:38px;margin:0}#invite .trail li p{font-size:20px;padding:0}#invite .trail li:nth-child(n){grid-template-columns:1fr 110px 100px 110px 1fr;min-height:168px;padding:0}
#invite .wear{padding-top:150px}
#invite .garland,#invite .flags{height:92px}
#invite .swatches i{width:80px;height:108px}#invite .swatches li{width:98px}
#invite .pairs{max-width:860px;margin-inline:auto}#invite .pairs li{gap:64px;padding:14px 0;font-size:20px}
#invite .photos{margin:64px 0 0;padding:34px 40px 106px;gap:20px;border-radius:26px 26px 0 0;background:radial-gradient(circle 24px at 50% 50%,#C9CED6 98%,transparent) 0 100%/50% 104px repeat-x,radial-gradient(circle 50px at 50% 50%,#1E1A16 98%,transparent) 0 100%/50% 104px repeat-x,linear-gradient(#D7263D 0 10px,#F4C430 10px 18px,#1B5FAA 18px 28px,transparent 28px) 0 calc(100% - 64px)/100% 28px no-repeat,linear-gradient(#DDE1E7,#B9C0C9) 0 0/100% calc(100% - 54px) no-repeat}
#invite .last{padding-top:80px}#invite .last h2{font-size:64px}#invite .last section{padding:0}
#invite .reply{padding-top:88px;background:linear-gradient(#1D2C4E,#3C5180 356px,#F4F1E8 356px 364px,#4A4E55 364px)}#invite .reply .big{width:380px}
}
@media (min-width:740px) and (max-width:1099px){#invite .program{background:#9CC46B}}${moves.jeepney}`
};
