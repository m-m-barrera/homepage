// Written in the Stars' invitation: one night sky from the first word to first light. The wording sits inside a turning star chart,
// the moon is the real one on the couple's date, and the program is a constellation that joins up as guests scroll. Loaded by designs/celestial.mjs.
import moves from './moves.mjs';
const at = (r, deg) => [500 + r * Math.cos(deg * Math.PI / 180), 500 + r * Math.sin(deg * Math.PI / 180)].map(n => n.toFixed(1)).join(' ');
const GROUPS = [[[420, 12], [402, 22], [418, 33], [396, 42], [372, 36]], [[404, 78], [380, 90], [404, 101], [376, 112]], [[414, 150], [390, 158], [400, 171], [372, 181], [384, 194], [412, 187]], [[396, 236], [418, 247], [386, 255], [402, 268]], [[418, 303], [392, 311], [406, 323], [378, 334], [398, 345]]];
const chart = `<svg class="chart" viewBox="0 0 1000 1000" fill="none" stroke="#E8D5A3" aria-hidden="true"><circle cx="500" cy="500" r="494"/><circle cx="500" cy="500" r="462"/><circle cx="500" cy="500" r="356" stroke-dasharray="2 8"/><path d="${Array.from({ length: 180 }, (_, i) => `M${at(i % 15 ? i % 5 ? 484 : 476 : 462, i * 2)}L${at(494, i * 2)}`).join('')}"/><ellipse cx="500" cy="446" rx="452" ry="404" opacity=".45"/>${GROUPS.map(g => `<path d="M${g.map(p => at(...p)).join('L')}" opacity=".8"/>${g.map((p, i) => { const [x, y] = at(...p).split(' '); return `<circle cx="${x}" cy="${y}" r="${[5, 3, 4][i % 3]}" fill="#FFF6D6" stroke="none"/>`; }).join('')}`).join('')}</svg>`;
const star = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 0Q25.500 22.500 48 24Q25.500 25.500 24 48Q22.500 25.500 0 24Q22.500 22.500 24 0Z"/></svg>';
const hills = '<svg class="deco hills" viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 120Q180 20 380 104T760 84T1110 70T1440 110V260H0Z" fill="#241D45"/><path d="M0 176Q240 96 520 164T1000 142T1440 168V260H0Z" fill="#0B1026"/></svg>';
const dots = (...all) => all.map(([x, y, r, a]) => `radial-gradient(circle at ${x}% ${y}%,rgba(255,255,255,${a}) ${r}px,transparent ${r + .7}px)`).join(',');

export default {
  moon: true,
  titles: { program: 'How the day aligns', party: 'Our guiding stars', story: 'How our paths crossed' },
  world: '<i class="far"></i><i class="near"></i>',
  top: chart,
  marks: [star],
  add: { reply: hills },
  trail: { bend: 0, rider: '<span class="comet"></span>' },
  css: `#invite{background:linear-gradient(#0B1026,#141B45 22%,#0E1433 46%,#1B1B4B 72%,#2A2257);font-family:'Cormorant Garamond',serif;font-size:21px;line-height:1.4;font-weight:500}
#invite .far,#invite .near{position:absolute;left:0;right:0;top:0;bottom:-600px}
#invite .far{background:${dots([12, 18, .7, .7], [48, 62, .9, .55], [83, 30, .6, .7], [28, 88, .7, .5], [70, 92, .8, .6])};background-size:230px 310px,390px 270px,310px 430px,470px 390px,270px 530px}
#invite .near{background:${dots([22, 34, 1.5, .85], [76, 12, 1.2, .8], [58, 78, 1.7, .7])};background-size:470px 530px,590px 430px,390px 670px;transform:translateY(calc(var(--s,0)*-600px))}
#invite h2{font-style:italic;font-size:46px;line-height:1.08}
#invite h3,#invite dt{font:italic 500 23px/1.3 var(--display)}
#invite .intro{overflow:hidden}
#invite .wording{padding:130px 20px 70px}
#invite .card{background:none;box-shadow:none;border-radius:0;padding:0 14px}
#invite .chart{position:absolute;left:50%;top:50%;width:auto;height:max(900px,calc(100% + 240px));aspect-ratio:1;opacity:.5;transform:translate(-50%,-50%) rotate(calc(var(--s,0)*300deg))}
#invite .card .full{font-style:italic;font-size:58px;line-height:1.02;color:#FFF6D6;text-shadow:0 0 34px rgba(255,246,214,.45)}
#invite .when strong{font-style:italic;font-size:1.7em}
#invite .count{padding:60px 20px 40px}
#invite .count:not([hidden]){display:flex;flex-direction:column;align-items:center}
#invite .moon{order:-1;margin-bottom:34px}
#invite .moon svg{display:block;width:176px;margin:0 auto 18px;border-radius:50%;box-shadow:0 0 60px rgba(243,227,176,.35)}
#invite .moon circle{fill:#1F2958}#invite .moon path{fill:#F3E3B0}#invite .moon g circle{fill:#7D6A45;opacity:.2}
#invite .moon figcaption{font:italic 500 21px/1.35 var(--display);color:var(--ink)}
#invite .spots{gap:76px;padding-top:80px}
#invite .spot{position:relative}
#invite .spot .pic{box-sizing:border-box;width:196px;height:196px;padding:36px;margin:0 auto 30px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#3B4688,#1A2250 62%,#0B1026);box-shadow:0 0 0 1px #E8D5A3}
#invite .spot::after{content:"";position:absolute;left:50%;top:98px;width:232px;height:232px;box-sizing:border-box;margin:-116px;border:1px dashed rgba(232,213,163,.55);border-radius:50%}
#invite .spot::before{content:"";position:absolute;z-index:2;left:50%;top:98px;width:14px;height:14px;margin:-7px;border-radius:50%;background:#FFF6D6;box-shadow:0 0 14px 3px rgba(255,246,214,.6);transform:rotate(calc(var(--s,0)*1500deg - 40deg)) translateX(116px)}
#invite .spot:nth-child(2)::before{transform:rotate(calc(var(--s,0)*-1500deg + 200deg)) translateX(116px)}
#invite .program,#invite .party{background:none}
#invite .way .under{stroke:#E8D5A3;stroke-width:1;stroke-dasharray:1 9;stroke-linecap:round;opacity:.6}
#invite .way .drawn{stroke:#E8D5A3;stroke-width:1.6;filter:drop-shadow(0 0 5px #E8D5A3)}
#invite .trail .mark{width:48px;height:48px}
#invite .trail .mark svg{display:block;width:100%;height:100%;fill:#5B679F;transform:scale(.45);transition:transform .6s cubic-bezier(.3,1.7,.5,1),fill .4s}
#invite .trail .lit .mark svg{fill:#FFF6D6;transform:none;filter:drop-shadow(0 0 9px #E8D5A3)}
#invite .trail li time{font:italic 500 27px/1.15 var(--display);color:#E8D5A3}
#invite .comet{width:9px;height:9px;border-radius:50%;background:#FFFFFF;box-shadow:0 0 16px 5px rgba(255,246,214,.8)}
#invite .comet::before{content:"";position:absolute;left:1px;bottom:4px;width:7px;height:78px;border-radius:7px;background:linear-gradient(transparent,rgba(255,246,214,.75));transform-origin:50% 100%;transform:rotate(var(--turn,0deg))}
#invite .way:not(.going) b{opacity:0}
#invite .swatches{gap:26px 0;margin:34px 0 38px}
#invite .swatches li{position:relative;width:98px}
#invite .swatches li::before{content:"";position:absolute;left:0;right:0;top:36px;border-top:1px solid rgba(232,213,163,.45)}
#invite .swatches i{position:relative;width:52px;height:52px;margin:10px auto 18px;box-shadow:inset -11px -9px 18px rgba(3,6,24,.55),inset 5px 5px 10px rgba(255,255,255,.35)}
#invite .swatches li:nth-child(3n+2) i{width:72px;height:72px;margin:0 auto 8px}
#invite .swatches li:nth-child(4n+3) i{width:38px;height:38px;margin:17px auto 25px}
#invite .swatches li:nth-child(3n+2) i::after{content:"";position:absolute;left:-15px;right:-15px;top:26px;height:20px;border:2px solid #E8D5A3;border-radius:50%;transform:rotate(-16deg);clip-path:polygon(0 0,17% 0,17% 46%,83% 46%,83% 0,100% 0,100% 100%,0 100%)}
#invite .pairs{gap:20px}
#invite .pairs li{grid-template-columns:1fr 50px 1fr;gap:12px;align-items:center;font-size:.95em}
#invite .pairs .one{display:block}
#invite .pairs span:first-child{grid-column:1}#invite .pairs span:nth-child(2){grid-column:3}
#invite .pairs li:not(.one)::before{content:"";grid-column:2;grid-row:1;height:9px;background:radial-gradient(circle 4px at 4px 50%,#FFF6D6 96%,transparent),radial-gradient(circle 4px at calc(100% - 4px) 50%,#FFF6D6 96%,transparent),linear-gradient(#E8D5A3,#E8D5A3) 50% 50%/80% 1px no-repeat}
#invite .bits{gap:44px}
#invite .bit::before{content:"";display:block;width:48px;height:48px;margin:0 auto 14px;border-radius:50%;background:#1F2958;box-shadow:inset -9px 0 0 #F3E3B0}
#invite .bit:nth-child(2)::before{box-shadow:inset -24px 0 0 #F3E3B0}
#invite .bit:nth-child(n+3)::before{background:#F3E3B0;box-shadow:0 0 24px rgba(243,227,176,.45)}
#invite figure img{aspect-ratio:1;border-radius:50%;box-sizing:border-box;padding:9px;border:1px solid #E8D5A3}
#invite .photos figure{margin-top:0}
#invite figcaption{margin-top:14px;font:italic 500 19px/1.3 var(--display)}
#invite .reply{background:linear-gradient(transparent,#4A3570 58%,#7A4B74 82%);padding-top:96px;padding-bottom:calc(150px + env(safe-area-inset-bottom))}
#invite .reply .hills{left:0;right:0;bottom:0;width:100%;height:270px}
#invite .reply .small{color:#F3EBD6}
@media (min-width:740px){
#invite{font-size:23px}
#invite h2{font-size:72px}
#invite .intro{display:block;padding:0}
#invite .intro .wording{padding:230px 40px 200px}
#invite .chart{height:max(1080px,calc(100% + 420px));opacity:.6}
#invite .card{max-width:600px;margin:0 auto;padding:0}
#invite .card .full{font-size:92px}
#invite .intro .count{padding:40px 40px 80px}
#invite .count:not([hidden]){display:grid;grid-template-columns:auto minmax(0,460px);justify-content:center;gap:0 90px}
#invite .moon{grid-row:1/3;margin:0}#invite .moon svg{width:270px;margin-bottom:22px}
#invite .nums{align-self:end}#invite .after-nums{align-self:start}
#invite .moon figcaption{font-size:23px}
#invite .spot .pic{width:256px;height:256px;padding:46px;margin-bottom:40px}
#invite .spot::after{top:128px;width:292px;height:292px;margin:-146px}#invite .spot::before{top:128px;transform:rotate(calc(var(--s,0)*1500deg - 40deg)) translateX(146px)}
#invite .spot:nth-child(2)::before{transform:rotate(calc(var(--s,0)*-1500deg + 200deg)) translateX(146px)}
#invite .trail li time{font-size:36px;margin:0}#invite .trail li p{padding:0}
#invite .swatches li:nth-child(n){width:104px}#invite .swatches li::before{top:46px}
#invite .swatches i{width:64px;height:64px;margin:14px auto 24px}#invite .swatches li:nth-child(3n+2) i{width:92px;height:92px;margin:0 auto 10px}#invite .swatches li:nth-child(4n+3) i{width:46px;height:46px;margin:23px auto 33px}
#invite .swatches li:nth-child(3n+2) i::after{top:34px;left:-19px;right:-19px;height:25px}
#invite .pairs{max-width:900px;margin-inline:auto}#invite .pairs li{grid-template-columns:1fr 120px 1fr;gap:24px}
#invite .photos{justify-content:center}#invite figure{flex:0 1 300px}
#invite .reply{padding-bottom:190px}#invite .reply .hills{height:330px}
}${moves.celestial}`
};
