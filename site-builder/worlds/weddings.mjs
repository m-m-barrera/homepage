// A world for each wedding design: what guests follow down the program, the stops, how each part is dressed, and the scene behind the RSVP.
// Jeepney, Written in the Stars and Rustic Garden have files of their own. The pieces are in kit.mjs.
import { around, bloom, flake, ground, heart, hills, icon, palm, pine, put, row, skyline, star, waves, uri, world } from './kit.mjs';
import { dial, record, scene } from './programs.mjs';

const stem = (flower, c, tall = 150) => icon(`<path d="M32 40V${tall}" stroke="${c}" stroke-width="5" fill="none"/><path d="M32 ${tall - 22}Q4 ${tall - 24} 0 ${tall - 60}Q28 ${tall - 56} 32 ${tall - 22}ZM32 ${tall - 46}Q60 ${tall - 48} 64 ${tall - 82}Q36 ${tall - 78} 32 ${tall - 46}Z" fill="${c}"/>` + /aria-hidden="true">([\s\S]*)<\/svg>$/.exec(flower)[1], 64, tall);
const candle = (lit = '#FFC75A') => icon(`<path d="M22 30H42V64H22Z" fill="#F3E6CF"/><path d="M22 34Q28 42 30 34T42 36V30H22Z" fill="#FFFFFF"/><path d="M32 30V24" stroke="#5B3A24" stroke-width="2"/><path d="M32 2Q42 16 32 25Q22 16 32 2Z" fill="${lit}"/><path d="M32 12Q37 19 32 24Q27 19 32 12Z" fill="#FFF3C9"/>`);
const lantern = (c, glow = '#FFE3A8') => icon(`<path d="M14 10H50L46 54H18Z" fill="${c}"/><path d="M20 14H44L41 50H23Z" fill="${glow}" opacity=".75"/><path d="M18 54H46V60H18Z" fill="${c}"/>`);
const frame = (c, inside) => icon(`<path d="M6 4H58V60H6Z" fill="#FFFFFF" stroke="${c}" stroke-width="2.500"/><path d="M12 10H52V46H12Z" fill="${inside}"/>`);
const rays = (c, n = 12) => icon(`<g stroke="${c}" stroke-width="4" stroke-linecap="round">${around(n, (a, i) => `<path transform="rotate(${a} 32 32)" d="M32 ${i % 2 ? 20 : 22}V${i % 2 ? 10 : 2}"/>`)}</g><circle cx="32" cy="32" r="4" fill="${c}"/>`);

export default {
  barn: world({
    titles: { program: 'Down the country road', party: 'The folks who raised us', story: 'How we got here' },
    show: ['signs', { c1: '#F0DDBF', c2: '#E6C68F', c3: '#FBF0DC', ink: '#3B2A1E', post: '#4A2E1B' }],
    page: 'linear-gradient(90deg,rgba(139,82,48,.07) 2px,transparent 2px) 0 0/64px 100%,#F3E9DC', card: ['stitch', '#C47A3A'], count: ['box', '#8B5A3C', '#E9D2B4'], spots: ['plank', '#8B5A3C', '#FFF6E8'],
    photos: ['wood', '#8B5A3C'], colour: 'quilt', pairs: ['lines', '#C9A47C'], faqs: ['boxes', '#C9A47C'],
    marks: [icon('<rect x="4" y="16" width="56" height="34" rx="6" fill="#E2B04F"/><path d="M20 16V50M44 16V50" stroke="#8B5A3C" stroke-width="4"/><path d="M8 26H16M26 24H38M26 36H36M48 30H56M9 40H16M48 42H55" stroke="#B9842F" stroke-width="2.500"/>'), icon('<path d="M14 6C2 30 8 58 32 58S62 30 50 6L40 10C48 30 44 46 32 46S16 30 24 10Z" fill="#8D8F92"/><g fill="#2F241C"><circle cx="15" cy="22" r="2"/><circle cx="16" cy="36" r="2"/><circle cx="24" cy="48" r="2"/><circle cx="49" cy="22" r="2"/><circle cx="48" cy="36" r="2"/><circle cx="40" cy="48" r="2"/></g>')],
    reply: ground(hills('#7A4829', '#4A2B1A') + '<path d="M590 232V120L650 66H790L850 120V232Z" fill="#B5432E"/><path d="M580 124L646 58H794L860 124L848 130L790 74H650L592 130Z" fill="#3B2A1E"/><path d="M670 232V150H770V232Z" fill="#FFE2A0"/><path d="M670 150H720L670 232ZM770 150H720L770 232ZM670 150H770M720 150V232" fill="none" stroke="#FFF6E8" stroke-width="6"/><path d="M700 92H740V120H700Z" fill="#FFE2A0"/>')
  }),
  'beach-sunset': world({
    titles: { program: 'From tide to tide', party: 'Our safe harbors', story: 'How we drifted together' },
    show: ['side', { key: '#FFD9A0', prop: scene(190, '<path d="M0 0H100V190H0Z" fill="#F9B48A"/><path d="M0 0H100V60H0Z" fill="#F28A5B" opacity=".6"/>', '<circle cx="50" cy="42" r="21" fill="#FFF0B8"/><circle cx="50" cy="42" r="30" fill="#FFF0B8" opacity=".3"/>', '<path d="M0 118Q12 110 25 118T50 118T75 118T100 118V190H0Z" fill="#3F6FA8"/><path d="M0 142Q12 134 25 142T50 142T75 142T100 142V190H0Z" fill="#2C4677"/><path d="M62 118l-3-22 14 22zM52 120h26l-4 8H57z" fill="#FFFFFF"/>'), css: '#invite .show .mover{transform:translateY(calc(var(--p,0)*96px))}' }],
    page: 'linear-gradient(#FFF0E0,#FFE6D0 45%,#FFDCC0)', card: ['sheet'], count: ['round', '#F57C51'], spots: ['card', '#F2B48C'],
    photos: ['round', '#F57C51'], colour: 'shell', pairs: ['link', uri(64, 24, "<path d='M0 14Q8 2 16 14T32 14T48 14T64 14' fill='none' stroke='#3F5F92' stroke-width='3'/>")],
    css: '#invite .program{background:linear-gradient(#5B7DB1,#3F5F92);color:#FFFFFF}#invite .party{background:rgba(255,246,236,.6)}',
    marks: [icon(`<path d="${star(5, 30, 14, 32)}" fill="#FFB37A" stroke="#FFB37A" stroke-width="6" stroke-linejoin="round"/><g fill="#C9632F"><circle cx="32" cy="32" r="2.500"/><circle cx="32" cy="18" r="2"/><circle cx="45" cy="28" r="2"/><circle cx="40" cy="43" r="2"/><circle cx="24" cy="43" r="2"/><circle cx="19" cy="28" r="2"/></g>`), icon('<path d="M32 60L22 56C-6 40 6 6 32 4C58 6 70 40 42 56Z" fill="#FFE9D6"/><path d="M32 58V8M30 58L16 14M34 58L48 14M28 57L7 28M36 57L57 28" stroke="#E08C62" stroke-width="2.500"/>')],
    reply: ground('<circle cx="720" cy="170" r="120" fill="#FFC46B"/>' + waves('#F28A5B', '#4F6FA5', '#2C4677') + put(palm('#1F2F4E'), 560, 262, 1.5) + put(palm('#1F2F4E'), 880, 268, 1.8, 6))
  }),
  blinds: world({
    intro: 'flip',
    titles: { program: 'As the light moves', party: 'The people in our window', story: 'Our view so far' },
    show: ['doors', { paper: '#FFFFFF', edge: '#2B2A28', leaf: 'repeating-linear-gradient(#D8D2C4 0 13px,#A9A294 13px 15px)', css: '#invite .show li::before{width:100%;transform-origin:50% 0}#invite .show li::after{display:none}#invite .show li.lit::before{transform:scaleY(.07);visibility:visible}' }],
    page: 'repeating-linear-gradient(#F1EFEA 0 46px,#E6E2DA 46px 48px)', card: ['sheet'], count: ['flaps', '#C9C3B6', '#FFFFFF'], spots: ['screen', '#2B2A28'],
    photos: ['windows', '#2B2A28'], colour: ['slab', 70], pairs: ['lines', '#CFC9BD'],
    css: '#invite .swatches i,#invite .swatches li:nth-child(n) i{width:84px;height:62px}#invite .swatches i::before{-webkit-mask:none;mask:none}#invite .swatches i::after{background:repeating-linear-gradient(transparent 0 11px,rgba(0,0,0,.28) 11px 14px)}',
    marks: [icon('<path d="M6 4H58V60H6Z" fill="#2B2A28"/><path d="M12 10H29V29H12ZM35 10H52V29H35ZM12 35H29V54H12ZM35 35H52V54H35Z" fill="#FFD9A0"/>')],
    reply: ground(skyline('#6E3208', '#FFD9A0'))
  }),
  boho: world({
    intro: 'top',
    titles: { program: 'Toward golden hour', party: 'Our kindred spirits', story: 'How our paths met' },
    show: ['hang', { line: '#F3D7B0', css: '#invite .show .cell{border-radius:90px 90px 4px 4px;padding-top:26px}#invite .show .cell::after{content:"";position:absolute;left:0;right:0;top:100%;height:20px;background:repeating-linear-gradient(90deg,#F3D7B0 0 2px,transparent 2px 6px)}' }],
    page: '#F2E3D3', card: ['arch', '#D9BE96'], count: ['arch', '#B85F3C'], spots: ['arch', '#D9BE96'], photos: ['arch', '#B85F3C'], colour: ['arch', 70], pairs: ['lines', '#D9BE96'],
    marks: [icon('<path d="M4 58V36A28 28 0 0 1 60 36V58H50V36A18 18 0 0 0 14 36V58Z" fill="#E9A97C"/><path d="M16 58V36A16 16 0 0 1 48 36V58H40V36A8 8 0 0 0 24 36V58Z" fill="#F6DFC0"/>'), icon('<path d="M32 62V24" stroke="#F6DFC0" stroke-width="2.500"/><path d="M32 2Q44 22 32 44Q20 22 32 2ZM16 14Q32 26 31 48Q14 36 16 14ZM48 14Q32 26 33 48Q50 36 48 14Z" fill="#E9C89A"/>')],
    reply: ground('<circle cx="720" cy="150" r="96" fill="#F3B66B"/>' + '<path d="M0 190Q260 90 560 180T1100 150T1440 180V300H0Z" fill="#D98A5C"/><path d="M0 236Q340 160 740 226T1440 210V300H0Z" fill="#7A3518"/>')
  }),
  calendar: world({
    intro: 'top',
    titles: { program: 'The day, circled', party: 'Saved these dates with us', story: 'Dates we remember' },
    show: ['stack', { paper: '#FFFFFF', css: '#invite .show li{border-top:34px solid #C81F35}#invite .show li::before{content:"";position:absolute;left:50%;top:-24px;width:90px;height:14px;margin-left:-45px;background:radial-gradient(circle 7px at 7px 7px,#FFFFFF 96%,transparent),radial-gradient(circle 7px at 83px 7px,#FFFFFF 96%,transparent)}' }],
    page: 'linear-gradient(rgba(30,42,54,.06) 1px,transparent 1px) 0 0/100% 40px,linear-gradient(90deg,rgba(30,42,54,.06) 1px,transparent 1px) 0 0/40px 100%,#E9EEF2',
    card: ['sheet'], count: ['notes', '#D7263D', '#FFFFFF'], spots: ['sign', '#C81F35', '#FFFFFF'], photos: ['tape', '#FFE16B'], colour: ['note', 68], pairs: ['lines', '#CFD8DF'], faqs: ['boxes', '#CFD8DF'],
    css: '#invite .program{background:#FFFFFF;color:#1E2A36}#invite h2,#invite .card .full{text-transform:uppercase}#invite .card{border-top:22px solid #C81F35}',
    marks: [icon('<path d="M8 10H56V58H8Z" fill="#FFFFFF" stroke="#1E2A36" stroke-width="2.500"/><path d="M8 10H56V22H8Z" fill="#1E2A36"/><g fill="#CFD8DF"><path d="M14 28h7v6h-7zM28 28h7v6h-7zM42 28h7v6h-7zM14 40h7v6h-7zM42 40h7v6h-7z"/></g><path d="M20 38C24 28 46 30 45 42C44 54 18 52 20 38" fill="none" stroke="#D7263D" stroke-width="3.500" stroke-linecap="round"/>')],
    reply: ground(Array.from({ length: 30 }, (_, i) => `<g transform="translate(${30 + i % 15 * 98} ${150 + (i / 15 | 0) * 84})"><path d="M0 0H82V70H0Z" fill="#A5162A"/><path d="M12 14H30" stroke="#F3A9B3" stroke-width="6"/>${i === 7 ? '<path d="M41 62C10 40 20 14 34 18C38 19 40 24 41 28C42 24 44 19 48 18C62 14 72 40 41 62Z" fill="#FFFFFF"/>' : ''}</g>`).join(''))
  }),
  cathedral: world({
    intro: 'top', 
    titles: { program: 'Down the aisle and after', party: 'Those who stand with us', story: 'How grace found us' },
    show: ['doors', { edge: '#B08A3E', round: '50% 50% 4px 4px/30% 30% 4px 4px', roundL: '100% 0 0 4px/30% 0 0 4px', roundR: '0 100% 4px 0/0 30% 4px 0', leaf: 'repeating-conic-gradient(#3F6FA0 0 40deg,#A8465A 40deg 80deg,#D9A441 80deg 120deg,#4F7F62 120deg 160deg,#6A4F8E 160deg 200deg) 0 0/70px 90px', css: '#invite .show li{padding-top:52px!important}#invite .show li::before,#invite .show li::after{box-shadow:inset 0 0 0 3px #3A2E22}' }],
    page: 'linear-gradient(#F7F2EA,#EFE7F0 50%,#F7EBD2)', card: ['lancet', '#B08A3E'], count: ['arch', '#B08A3E'], spots: ['lancet', '#B08A3E'], photos: ['lancet', '#B08A3E'], colour: ['lancet', 74], pairs: ['lines', '#D9C79C'],
    css: '#invite .program{background:#FFFCF6;color:#3A2E22}',
    marks: [icon(`<circle cx="32" cy="32" r="30" fill="#7C6A8E"/>${around(8, (a, i) => `<ellipse cx="32" cy="16" rx="6" ry="10" transform="rotate(${a} 32 32)" fill="${['#F0C45C', '#E58E8E', '#8FB6DC', '#A5CBA0'][i % 4]}"/>`)}<circle cx="32" cy="32" r="6" fill="#FFF1C9"/>`)],
    reply: ground(Array.from({ length: 9 }, (_, i) => `<path d="M${i * 164 + 14} 300V130Q${i * 164 + 20} 60 ${i * 164 + 82} 20Q${i * 164 + 144} 60 ${i * 164 + 150} 130V300Z" fill="#6A521D"/><path d="M${i * 164 + 32} 300V136Q${i * 164 + 38} 82 ${i * 164 + 82} 50Q${i * 164 + 126} 82 ${i * 164 + 132} 136V300Z" fill="${['#8FB6DC', '#F0C45C', '#E58E8E'][i % 3]}" opacity=".55"/><path d="M${i * 164 + 82} 50V300M${i * 164 + 32} 160H${i * 164 + 132}" stroke="#6A521D" stroke-width="6"/>`).join(''))
  }),
  departures: world({
    intro: 'flip', 
    titles: { program: 'Today’s departures', party: 'Our crew', story: 'Where we’ve been' },
    show: ['board', { paper: '#121218', cell: '#2A2A34', edge: '#3A3A44' }],
    page: '#121218', card: ['bold', '#3A3A44'], count: ['flaps', '#000000', '#2A2A30'], spots: ['ticket', '#FFC940'], photos: ['bold', '#3A3A44'], colour: 'tag', pairs: ['chips', '#3A3A44'], faqs: ['boxes', '#3A3A44'],
    css: '#invite .program{background:#1B1B22}#invite figure img{border-radius:46%/36%}',
    marks: [icon('<path d="M6 6H58V58H6Z" fill="#FFC940"/><path d="M32 52V16M18 30L32 14L46 30" fill="none" stroke="#121218" stroke-width="7"/>')],
    reply: ground('<path d="M0 210H1440V300H0Z" fill="#000"/><path d="M720 210L560 300H880Z" fill="#2A2A30"/>' + Array.from({ length: 24 }, (_, i) => `<circle cx="${i * 62 + 10}" cy="212" r="5" fill="${i % 2 ? '#7FD9FF' : '#FFC940'}"/>`).join('') + '<path d="M716 222h8l3 16h-14zM712 250h16l5 24h-26z" fill="#F2F2F2"/>' + '<g transform="translate(720 96) scale(1.900)"><path d="M0 -14C6 -14 8 -6 8 0L62 16V22L8 16L4 26H-4L-8 16L-62 22V16L-8 0C-8 -6 -6 -14 0 -14Z" fill="#F2F2F2"/><path d="M0 -14V-34L4 -14Z" fill="#FFC940"/></g>')
  }),
  destination: world({
    titles: { program: 'Postcards from the day', party: 'Our travel companions', story: 'How we found the way' },
    show: ['stamps', { c1: '#A83A1E', c2: '#1E5F52', c3: '#2A4E7A', c4: '#8A4A00', css: '#invite .show li:nth-child(n){background:linear-gradient(#FFFDF6,#FFFDF6) padding-box,repeating-linear-gradient(-45deg,#D9502E 0 9px,#FFFDF6 9px 18px,#1E6B5C 18px 27px,#FFFDF6 27px 36px) border-box;border:8px solid transparent;border-radius:4px;outline:0;box-shadow:0 10px 22px rgba(30,58,52,.2)}' }],
    page: 'radial-gradient(circle at 80% 8%,#CFE8DF 0 180px,transparent 181px),radial-gradient(circle at 0 46%,#CFE8DF 0 240px,transparent 241px),radial-gradient(circle at 100% 78%,#CFE8DF 0 260px,transparent 261px),#EAF3EF', card: ['sheet'], count: ['box', '#1E6B5C'], spots: ['sign', '#1E6B5C', '#FFFFFF'],
    photos: ['tape', '#F4C095'], colour: ['drop', 68], pairs: ['lines', '#B5D6CA'], faqs: ['boxes', '#B5D6CA'],
    css: '#invite .program{background:#CFE8DF;color:#1E3A34}#invite .swatches i{transform:rotate(180deg)}',
    marks: [icon(`<path d="M32 62C12 40 8 32 8 24A24 24 0 0 1 56 24C56 32 52 40 32 62Z" fill="#E76F51"/><circle cx="32" cy="24" r="10" fill="#FFFFFF"/>`)],
    reply: ground('<path d="M0 130L180 60L330 150L520 40L700 160L880 50L1060 150L1250 60L1440 140V300H0Z" fill="#8E3018"/><path d="M0 210Q360 140 720 206T1440 196V300H0Z" fill="#1E6B5C"/><path d="M700 300Q640 262 730 240T716 206" fill="none" stroke="#EAF3EF" stroke-width="7" stroke-dasharray="14 10"/><path d="M716 200C690 170 686 160 686 148A30 30 0 0 1 746 148C746 160 742 170 716 200Z" fill="#FFF6E8"/><circle cx="716" cy="148" r="12" fill="#E76F51"/>')
  }),
  filipiniana: world({
    intro: 'top',
    titles: { program: 'Ang takbo ng araw', wear: 'Ang kasuotan', party: 'Ang aming mga kasama', story: 'Ang aming kuwento' },
    show: ['wheel', { prop: `<svg viewBox="0 0 200 200">${around(24, (a, i) => `<path transform="rotate(${a} 100 100)" d="M100 100L86.500 3Q100 -4 113.500 3Z" fill="${i % 2 ? '#E9D9A8' : '#FCF8EE'}" stroke="#8A6727" stroke-width="1"/>`)}<circle cx="100" cy="100" r="62" fill="none" stroke="#8A6727" stroke-width="1.500" stroke-dasharray="3 4"/><circle cx="100" cy="100" r="78" fill="none" stroke="#8A6727" stroke-width="1"/><circle cx="100" cy="100" r="26" fill="#2E4A2C"/>${around(8, a => `<ellipse cx="100" cy="87" rx="5" ry="10" transform="rotate(${a} 100 100)" fill="#FCF8EE"/>`)}<circle cx="100" cy="100" r="4" fill="#E9B949"/></svg>`, key: '#E9D9A8' }],
    page: `${uri(40, 40, "<path d='M20 4L24 16L36 20L24 24L20 36L16 24L4 20L16 16Z' fill='#9A7530' opacity='.1'/>")},#F7F1E3`, card: ['gilt', '#9A7530'], count: ['box', '#9A7530', '#FCF8EE'], spots: ['gilt', '#9A7530'], photos: ['windows', '#5B3A20'], colour: ['fan', 74],
    pairs: ['link', uri(30, 30, `<g fill='#9A7530'>${around(6, a => `<ellipse cx='15' cy='8' rx='3.500' ry='7' transform='rotate(${a} 15 15)'/>`)}</g><circle cx='15' cy='15' r='3' fill='#F7F1E3'/>`)],
    marks: [bloom(6, '#FFFDF5', '#F0D98A', 7, 15, 15, 6), icon('<path d="M4 4H60V60H4Z" fill="#8A6727"/><path d="M9 9H30V30H9ZM34 9H55V30H34ZM9 34H30V55H9ZM34 34H55V55H34Z" fill="#F7F1E3" opacity=".92"/>')],
    css: `#invite .card::after{content:"";position:absolute;left:0;right:0;bottom:16px;height:12px;background:${uri(24, 12, "<path d='M0 12L12 0L24 12' fill='none' stroke='#9A7530' stroke-width='2'/>")}}`,
    reply: ground('<path d="M0 220Q360 170 720 214T1440 200V300H0Z" fill="#1E331C"/><g transform="translate(720 226)"><path d="M-92 0V-54H92V0Z" fill="#6B4A2A"/><path d="M-100 -54V-112H100V-54Z" fill="#E9D9A8"/>' + [-84, -28, 28].map(x => `<path d="M${x} -104h56v42h-56z" fill="#5B3A20"/><path d="M${x + 5} -99h20v14h-20zM${x + 30} -99h20v14h-20zM${x + 5} -80h20v14h-20zM${x + 30} -80h20v14h-20z" fill="#FFE9B0"/>`).join('') + '<path d="M-126 -110L-76 -166H76L126 -110Z" fill="#7A2E20"/><path d="M-16 0V-42H16V0Z" fill="#2F1D10"/></g>' + put(palm('#4E7347'), 540, 236, 1.5) + put(palm('#4E7347'), 900, 240, 1.7, 5))
  }),
  fireworks: world({
    titles: { program: 'Building to the finale', party: 'The sparks in our lives', story: 'How it caught fire' },
    show: ['float', { paper: 'radial-gradient(closest-side,#141D42 70%,transparent)', key: '#FFC94A', css: '#invite .show .cell::before{content:"";position:absolute;z-index:-1;inset:-14px;border-radius:50%;background:repeating-conic-gradient(#FFC94A 0 1.200deg,transparent 1.200deg 9deg,#FF7A9A 9deg 10deg,transparent 10deg 18deg);-webkit-mask:radial-gradient(closest-side,transparent 62%,#000 64%,transparent);mask:radial-gradient(closest-side,transparent 62%,#000 64%,transparent);transform:scale(.55);opacity:.3;transition:transform 1s cubic-bezier(.1,.8,.3,1),opacity 1s}#invite .show .lit .cell::before{transform:scale(1.08);opacity:1}' }],
    page: `radial-gradient(1.500px 1.500px at 20% 30%,#fff9,transparent) 0 0/210px 260px,radial-gradient(1px 1px at 70% 60%,#fff9,transparent) 0 0/170px 210px,linear-gradient(#0D1430,#1B1A4A 60%,#0D1430)`, card: ['glow', '#FFC94A'], count: ['big'], spots: ['round', '#FFC94A'], photos: ['round', '#FFC94A'], colour: ['burst', 70], pairs: ['link', uri(30, 30, `<path d='${star(8, 15, 5, 15)}' fill='#FFC94A'/>`)],
    css: '#invite .program,#invite .party{background:none}',
    marks: [rays('#FFC94A'), rays('#FF7DA8', 14), rays('#8FE3FF')],
    reply: ground(put(rays('#FFC94A'), 600, 130, 2) + put(rays('#FF7DA8', 14), 850, 120, 1.7) + put(rays('#8FE3FF'), 730, 90, 1.1) + skyline('#070B1E', '#FFC94A'))
  }),
  kraft: world({
    intro: 'flip',
    titles: { program: 'Delivered in this order', party: 'Sent with their love', story: 'Our correspondence' },
    show: ['hang', { line: '#83592F', css: '#invite .show .cell{padding-top:40px;clip-path:polygon(28% 0,72% 0,100% 34px,100% 100%,0 100%,0 34px,28% 0,calc(50% - 1px) 0,calc(50% - 1px) -90px,calc(50% + 1px) -90px,calc(50% + 1px) 0);background:radial-gradient(circle 6px at 50% 18px,#83592F 96%,transparent),#FFFCF5}' }],
    page: `${uri(120, 120, "<g stroke='#B48F5F' stroke-width='1.500' opacity='.35'><path d='M10 20l9 4M60 12l4 8M100 44l-8 5M30 70l3 9M84 90l10 1M46 106l-8 2M108 100l-3 7M20 44l7-3'/></g>")},#E3CFB0`,
    card: ['stitch', '#7A8B5C'], count: ['tags', '#83592F', '#FFFCF5'], spots: ['envelope', '#C9A27A', '#5F7042'], photos: ['stamp'], colour: ['tag', 72], pairs: ['lines', '#C9A27A'], faqs: ['boxes', '#C9A27A'],
    css: '#invite .program{background:#EFE3CE;color:#3B2A1E}#invite .party{background:rgba(255,252,245,.72)}',
    marks: [icon('<path d="M4 4H60V60H4Z" fill="#FFFCF5" stroke="#83592F" stroke-width="3" stroke-dasharray="4 3.500"/><path d="M32 52V26M32 40Q18 40 16 26Q30 26 32 40ZM32 32Q46 32 48 18Q34 18 32 32Z" stroke="#7A8B5C" stroke-width="2.500" fill="#7A8B5C"/>'), icon('<circle cx="32" cy="32" r="26" fill="none" stroke="#83592F" stroke-width="3"/><circle cx="32" cy="32" r="18" fill="none" stroke="#83592F" stroke-width="2"/>' + heart('#83592F', 32, 33, .45) + '<path d="M50 14H64M52 22H64M54 42H64" stroke="#83592F" stroke-width="3"/>')],
    reply: ground('<path d="M0 90H1440V300H0Z" fill="#C9A27A"/><path d="M0 90L720 240L1440 90Z" fill="#DCC9AA"/><path d="M0 172H1440" stroke="#FFFCF5" stroke-width="5" stroke-dasharray="16 4"/><path d="M720 172Q640 110 624 158T720 172Q800 110 816 158T720 172M720 172L672 236M720 172L768 236" fill="none" stroke="#FFFCF5" stroke-width="6"/>')
  }),
  lanterns: world({
    intro: 'top',
    titles: { program: 'Until the lanterns rise', party: 'The lights who guide us', story: 'Wishes that came true' },
    show: ['float', { paper: 'linear-gradient(#FFE3A8,#F7B568 62%,#EC9A4A)', ink: '#3A1E08', key: '#5E2806', shape: '38% 38% 30% 30%/20% 20% 12% 12%', css: '#invite .show .cell::before,#invite .show .cell::after{content:"";position:absolute;left:24%;right:24%;height:9px;background:#8A4A1E;border-radius:4px}#invite .show .cell::before{top:-5px}#invite .show .cell::after{bottom:-5px}#invite .show .lit .cell{box-shadow:0 0 60px rgba(245,174,102,.55)}' }],
    page: `radial-gradient(1.500px 1.500px at 24% 18%,#fff8,transparent) 0 0/240px 280px,linear-gradient(#1A1630,#2B2650 50%,#4A2F5A)`, card: ['open'], count: ['box', '#F29E4C', '#3A2F5C'], spots: ['arch', '#F29E4C'], photos: ['arch', '#F29E4C'], colour: ['lantern', 70], pairs: ['link', uri(24, 30, "<path d='M4 4H20L18 24H6Z' fill='#F29E4C'/><path d='M8 7H16L15 21H9Z' fill='#FFE3A8'/>")],
    css: '#invite .program,#invite .party{background:none}#invite .nums span{border-radius:12px 12px 26px 26px!important;box-shadow:0 0 26px rgba(242,158,76,.5)!important}',
    reply: ground('<path d="M0 130L220 60L420 140L660 40L900 140L1140 70L1440 130V300H0Z" fill="#231E40"/><path d="M0 200H1440V300H0Z" fill="#141027"/>' + [[560, 120, 1], [650, 70, .7], [760, 96, 1.2], [860, 60, .8], [300, 80, .9], [1100, 90, 1]].map(([x, y, k]) => put(lantern('#F29E4C'), x, y, k)).join('') + [560, 650, 760, 860].map(x => `<ellipse cx="${x}" cy="240" rx="16" ry="5" fill="#F29E4C" opacity=".45"/>`).join(''))
  }),
  latte: world({
    titles: { program: 'Today’s menu', wear: 'What to wear', party: 'Our regulars', story: 'How it brewed' },
    show: ['side', { key: '#F0C79A', prop: scene(118, '<path d="M0 0H100V118H0Z" fill="#FBF5EC"/>', '<path d="M0 12Q12 6 25 12T50 12T75 12T100 12V140H0Z" fill="#8A5528"/><path d="M0 12Q12 6 25 12T50 12T75 12T100 12V22Q88 16 75 22T50 22T25 22T0 22Z" fill="#F6E7D0"/>', '', '<path d="M8 6H92L84 106Q83 114 74 114H26Q17 114 16 106Z"/>'), css: '#invite .show .mover{transform:translateY(calc((1 - var(--p,0))*96px))}' }],
    page: `${uri(150, 150, "<g fill='#6F4A30' opacity='.08'><ellipse cx='30' cy='34' rx='9' ry='14' transform='rotate(30 30 34)'/><ellipse cx='110' cy='90' rx='9' ry='14' transform='rotate(-40 110 90)'/></g>")},#F1E7DA`, card: ['bold', '#6F4A30'], count: ['round', '#6F4A30'], spots: ['sign', '#2F2A26', '#F6E7D0'], photos: ['round', '#6F4A30'], colour: ['cup', 74], pairs: ['lines', '#CDB594'], faqs: ['boxes', '#CDB594'],
    css: '#invite .program{background:#2F2A26;color:#F6E7D0;border:10px solid #8A5528}',
    marks: [icon('<ellipse cx="32" cy="32" rx="19" ry="28" transform="rotate(28 32 32)" fill="#B98350"/><path d="M42 8Q24 26 34 34T22 56" fill="none" stroke="#5B3A24" stroke-width="4"/>'), icon('<circle cx="32" cy="32" r="27" fill="#D9A45C"/><g fill="#4A2D1A"><circle cx="22" cy="22" r="5"/><circle cx="42" cy="26" r="4"/><circle cx="30" cy="42" r="5"/><circle cx="46" cy="42" r="3"/><circle cx="16" cy="36" r="3"/></g>')],
    reply: ground('<path d="M0 214H1440V300H0Z" fill="#3A2417"/><path d="M0 206H1440V222H0Z" fill="#8A5528"/><g transform="translate(720 206)"><path d="M-70 -106H60Q64 0 -5 0T-70 -106Z" fill="#FBF5EC"/><path d="M58 -84Q104 -92 92 -48Q82 -24 44 -30" fill="none" stroke="#FBF5EC" stroke-width="14"/><path d="M-5 -34C-44 -58 -26 -86 -5 -70C16 -86 34 -58 -5 -34Z" fill="#B8543A"/><path d="M-32 -120Q-44 -140 -30 -158M-4 -122Q-16 -144 -2 -164M24 -120Q12 -140 26 -158" fill="none" stroke="#FBF5EC" stroke-width="5" stroke-linecap="round" opacity=".7"/></g>')
  }),
  minimalist: world({
    titles: { program: 'Order of the day', party: 'With', story: 'So far' },
    show: ['side', { prop: dial('#FFFFFF', '#111111', '#C2272D', false), key: '#111111' }],
    page: '#FFFFFF', card: ['open'], count: ['big'], spots: ['rows', '#111111'], photos: ['plain'], colour: ['slab', 84], pairs: ['lines', '#111111'],
    css: `#invite .art{display:none}@media (max-width:739px){#invite .program{padding-top:84px}}#invite{text-align:left}#invite h2{font-weight:700;font-size:58px;letter-spacing:-.03em}#invite .card{justify-items:start;padding-left:0;padding-right:0}#invite .card .full{font-weight:700;font-size:62px;line-height:1;letter-spacing:-.04em}#invite .card .full span{font-size:1em;color:#726B64}#invite .program{background:#FFFFFF;color:#111111}#invite .pairs span:nth-child(n){text-align:left}#invite .count,#invite figcaption{text-align:left}#invite .nums{justify-content:flex-start;gap:26px}#invite .nums span,#invite .nums span+span{width:auto;border:0}#invite .nums b{font-weight:700;letter-spacing:-.05em}#invite .reply{justify-items:start;padding-top:110px;padding-bottom:150px}#invite .swatches{justify-content:flex-start}#invite .swatches li{text-align:left}#invite .swatches i,#invite .swatches li:nth-child(n) i{width:92px;height:120px;margin:0 0 8px}`,
    wide: '#invite h2{font-size:112px}#invite .card .full{font-size:104px}#invite .nums b{font-size:min(112px,7.6vw)}#invite .spots{grid-template-columns:1fr 1fr}#invite .roles{justify-content:flex-start}'
  }),
  moody: world({
    intro: 'top',
    titles: { program: 'By candlelight', party: 'Those we hold close', story: 'How the flame was lit' },
    show: ['spot', { glow: 'rgba(232,163,80,.34)', key: '#E8D3A8' }],
    marks: [candle()],
    page: 'radial-gradient(circle at 50% 12%,#3A1A20,transparent 700px),radial-gradient(circle at 20% 55%,#321419,transparent 640px),#170D10', card: ['gilt', '#C9A96E'], count: ['bare'], spots: ['gilt', '#C9A96E'], photos: ['oval', '#C9A96E'], colour: ['seal', 72], pairs: ['link', uri(40, 16, "<path d='M0 8H12M28 8H40' stroke='#C9A96E' stroke-width='1.500'/><path d='M20 1L27 8L20 15L13 8Z' fill='#C9A96E'/>")],
    css: '#invite .program,#invite .party{background:none}#invite .nums b{color:#E8D3A8}',
    reply: ground('<path d="M0 262H1440V300H0Z" fill="#0B0507"/>' + [380, 450, 540, 610, 690, 760, 830, 910, 990].map((x, i) => `<path d="M${x - 17} 264V${[150, 190, 130, 180, 110, 165, 140, 190, 155][i]}h34V264Z" fill="#E9DCC2"/><circle cx="${x}" cy="${[150, 190, 130, 180, 110, 165, 140, 190, 155][i] - 20}" r="34" fill="#FFB04A" opacity=".2"/><path d="M${x} ${[150, 190, 130, 180, 110, 165, 140, 190, 155][i] - 40}q14 22 0 36q-14 -14 0 -36z" fill="#FFC46B"/>`).join(''))
  }),
  neon: world({
    intro: 'top',
    titles: { program: 'Tonight’s lineup', party: 'The headliners', story: 'How it lit up' },
    show: ['tracks', { prop: record('#0D0A14', '#FF4FD8', '#7FF0FF'), key: '#7FF0FF', edge: '#43345F' }],
    page: `${uri(120, 60, "<path d='M0 0H120M0 30H120M0 60H120M30 0V30M90 0V30M0 30V60M60 30V60' stroke='#2A2138' stroke-width='3'/>")},#17121F`, card: ['glow', '#FF4FD8'], count: ['glow', '#FF7BE2'], spots: ['glow', '#7FD9FF'], photos: ['glow', '#FF4FD8'], colour: ['ring', 66], pairs: ['chips', '#54407A'], faqs: ['boxes', '#54407A'],
    css: '#invite .program,#invite .party{background:none}#invite h2,#invite .card .full{text-shadow:0 0 6px #FF4FD8,0 0 26px #FF4FD8}#invite .swatches i{filter:drop-shadow(0 0 7px var(--c))}',
    marks: [icon(`<path d="${star(5, 28, 13, 32)}" fill="none" stroke="#FF7BE2" stroke-width="4" stroke-linejoin="round"/>`), icon('<path d="M32 56C4 36 12 12 24 14C29 15 31 19 32 23C33 19 35 15 40 14C52 12 60 36 32 56Z" fill="none" stroke="#7FF0FF" stroke-width="4"/>'), icon('<path d="M38 4L14 36H30L24 60L50 26H34Z" fill="none" stroke="#FFE66B" stroke-width="4" stroke-linejoin="round"/>')],
    reply: ground('<g fill="none" stroke-linecap="round" stroke-width="9"><path d="M720 270C540 160 600 50 670 64C700 70 714 96 720 112C726 96 740 70 770 64C840 50 900 160 720 270Z" stroke="#FF4FD8"/><path d="M430 270C330 200 364 130 406 138C422 142 428 154 430 164C432 154 438 142 454 138C496 130 530 200 430 270ZM1010 270C910 200 944 130 986 138C1002 142 1008 154 1010 164C1012 154 1018 142 1034 138C1076 130 1110 200 1010 270Z" stroke="#7FF0FF"/></g>').replace('class="deco ground"', 'class="deco ground buzz"')
  }),
  passport: world({
    intro: 'flip',
    titles: { program: 'The itinerary', party: 'Our fellow travelers', story: 'Stamps we’ve collected' },
    show: ['stamps', { c1: '#9C2F2F', c2: '#1E4E79', c3: '#3A6335', c4: '#5B3A7A' }],
    page: `${uri(160, 80, "<g fill='none' stroke='#D9B76E' opacity='.1'><path d='M0 20Q40 0 80 20T160 20M0 40Q40 20 80 40T160 40M0 60Q40 40 80 60T160 60M0 80Q40 60 80 80T160 80'/></g>")},#0E2A47`, card: ['page', '#D9B76E'], count: ['box', '#D9B76E', '#0A2038'], spots: ['ticket', '#D9B76E'], photos: ['stamp'], colour: ['tag', 70], pairs: ['lines', '#2C5078'],
    css: '#invite .card{background:#F6EFDF;color:#1D3146}#invite .card .small,#invite .card .when b{color:inherit}#invite .program{background:#F1E8D2;color:#1D3146}#invite .card .full{color:#1D3146}',
    marks: [icon('<rect x="4" y="12" width="72" height="56" rx="8" fill="#F1E8D2" stroke="#A33B34" stroke-width="4"/><rect x="10" y="18" width="60" height="44" rx="4" fill="none" stroke="#A33B34" stroke-width="1.500"/><path d="M20 50L58 38L64 28L54 32L44 26L38 28L46 36L34 40L26 36L22 38Z" fill="#A33B34"/>', 80), icon('<circle cx="40" cy="40" r="34" fill="#F1E8D2" stroke="#1E6B5C" stroke-width="4"/><circle cx="40" cy="40" r="25" fill="none" stroke="#1E6B5C" stroke-width="1.500"/><path d="M40 58C20 44 28 28 36 31Q39 32 40 36Q41 32 44 31C52 28 60 44 40 58Z" fill="#1E6B5C"/>', 80), icon('<path d="M40 6L74 64H6Z" fill="#F1E8D2" stroke="#6B4AA0" stroke-width="4" stroke-linejoin="round"/><path d="M40 26L58 58H22Z" fill="none" stroke="#6B4AA0" stroke-width="1.500"/><circle cx="40" cy="48" r="6" fill="#6B4AA0"/>', 80)],
    reply: ground('<circle cx="720" cy="330" r="280" fill="#143A60"/><g fill="none" stroke="#D9B76E" stroke-width="2" opacity=".6"><ellipse cx="720" cy="330" rx="100" ry="280"/><ellipse cx="720" cy="330" rx="200" ry="280"/><path d="M720 50V330M470 200H970M446 270H994"/></g><path d="M600 130Q650 110 660 150T620 200T580 180ZM760 100Q830 90 850 140T800 180T770 150ZM700 230Q760 210 770 260T710 280Z" fill="#D9B76E" opacity=".75"/><path d="M380 210Q700 20 1060 200" fill="none" stroke="#F6EFDF" stroke-width="4" stroke-dasharray="12 10"/>')
  }),
  peony: world({
    intro: 'top',
    titles: { program: 'As the day blooms', party: 'Our dearest bouquet', story: 'From bud to bloom' },
    show: ['grow', { stem: '#6E8463', key: '#A0475F' }],
    page: 'radial-gradient(circle at 100% 20%,#F9DDE4 0,transparent 480px),radial-gradient(circle at 0 60%,#F9DDE4 0,transparent 520px),#FCF1F1', card: ['cloud'], count: ['round', '#E8AFC0'], spots: ['card', '#F2C9D4'], photos: ['scallop'], colour: ['rose', 74], pairs: ['link', uri(40, 24, "<path d='M2 12H38' stroke='#6E8463' stroke-width='2'/><path d='M20 12Q12 0 6 6Q8 14 20 12ZM20 12Q28 24 34 18Q32 10 20 12Z' fill='#6E8463'/>")],
    css: '#invite .program{background:#FFFAFA;color:#5A3A45}',
    marks: ['#E58FA8', '#F4C3CF', '#C2738A'].map(c => icon(`<path d="M32 40Q4 44 2 62Q26 64 32 40Q60 44 62 62Q38 64 32 40Z" fill="#8BA07E"/>${around(9, a => `<ellipse cx="32" cy="15" rx="12" ry="14" transform="rotate(${a} 32 32)" fill="${c}"/>`)}${around(7, a => `<ellipse cx="32" cy="21" rx="9" ry="11" transform="rotate(${a + 20} 32 32)" fill="#FFFFFF" opacity=".28"/>`)}<circle cx="32" cy="32" r="8" fill="#F6D77A"/>`)),
    reply: ground(row(['#F0A9BC', '#F9D3DC', '#D9839C'].map(c => stem(bloom(9, c, '#F6D77A', 11, 14, 16, 8), '#6E8463', 130)), 306, 1.35, 100))
  }),
  photobooth: world({
    titles: { program: 'One frame at a time', party: 'Squeeze in!', story: 'Our best takes' },
    show: ['reel', { film: '#3A2A2E', hole: '#F2B8B0' }],
    page: 'radial-gradient(circle 7px at 50% 50%,#F3D6D6 96%,transparent) 0 0/48px 48px,#F7E8E8', card: ['bold', '#3A2A2E'], count: ['frames'], spots: ['sign', '#C23434', '#FFFFFF'], photos: ['film', '#3A2A2E'], colour: ['frame', 70], pairs: ['chips', '#E3B9B9'], faqs: ['boxes', '#E3B9B9'],
    css: '#invite .program{background:#F2B8B0;color:#3A2A2E}',
    marks: [icon(`<path d="${star(10, 31, 19, 32)}" fill="#FFF3B0" stroke="#D64545" stroke-width="2.500"/><circle cx="32" cy="32" r="8" fill="#FFFFFF"/>`), frame('#3A2A2E', '#C9DDE6'), frame('#3A2A2E', '#FFD98A')],
    reply: ground('<path d="M470 300V40Q470 20 490 20H950Q970 20 970 40V300Z" fill="#7E1D1D"/><path d="M500 50H700V300H500Z" fill="#F7E8E8"/>' + [0, 1, 2, 3, 4].map(i => `<path d="M${502 + i * 40} 50Q${524 + i * 40} 170 ${502 + i * 40} 250H${540 + i * 40}Q${522 + i * 40} 170 ${542 + i * 40} 50Z" fill="#D64545"/>`).join('') + '<path d="M740 60H930V110H740Z" fill="#FFE08A"/>' + [0, 1, 2, 3].map(i => `<path d="M790 ${126 + i * 44}h92v38h-92z" fill="#FFFFFF"/><path d="M795 ${131 + i * 44}h82v28h-82z" fill="${['#C9DDE6', '#FFD98A', '#F2B8B0', '#BFD8B8'][i]}"/>`).join('') + '<g transform="translate(835 86)"><path d="M0 16C-26 0 -16 -18 -5 -14Q-1 -12 0 -7Q1 -12 5 -14C16 -18 26 0 0 16Z" fill="#C23434"/></g>')
  }),
  polaroid: world({
    intro: 'flip',
    titles: { program: 'As the day develops', party: 'Everyone in the picture', story: 'From our camera roll' },
    show: ['stack', { paper: '#FFFFFF', css: '#invite .show li{padding:16px 16px 26px!important;justify-content:flex-start!important}#invite .show .mark{box-sizing:border-box;width:100%!important;height:150px!important;padding:26px;background:linear-gradient(#E9D9BD,#CDB48A)}@media (min-width:740px){#invite .show .mark{height:220px!important;padding:44px}}' }],
    page: `${uri(90, 90, "<g fill='#B48F5F' opacity='.18'><circle cx='14' cy='20' r='2'/><circle cx='60' cy='12' r='1.500'/><circle cx='38' cy='52' r='2'/><circle cx='78' cy='70' r='1.500'/></g>")},#DCC7A4`, card: ['sheet'], count: ['frames'], spots: ['frame'], photos: ['tape', '#F3E2A9'], colour: ['frame', 72], pairs: ['lines', '#C9AE82'], faqs: ['boxes', '#C9AE82'],
    css: '#invite .program{background:#CDB48A;color:#2B2622}#invite .party{background:rgba(255,254,250,.7)}',
    marks: ['#F2B28A', '#9DBFCB', '#C3CF9B'].map(c => icon(`<path d="M6 2H58V62H6Z" fill="#FFFFFF"/><path d="M11 7H53V48H11Z" fill="#5A5048"/><path d="M11 7H53V48H11Z" fill="${c}"/>`)),
    reply: ground('<path d="M0 70Q360 130 720 76T1440 70" fill="none" stroke="#F3E2A9" stroke-width="3"/>' + [80, 250, 420, 575, 720, 865, 1020, 1190, 1360].map((x, i) => `<g transform="translate(${x} ${[92, 104, 104, 96, 82, 74, 72, 76, 80][i]}) rotate(${[-4, 3, -2, 4, -3, 2, -4, 3, -2][i]})"><path d="M-54 0H54V128H-54Z" fill="#FFFEFA"/><path d="M-45 9H45V94H-45Z" fill="${['#F2B28A', '#9DBFCB', '#C3CF9B', '#E7C6CE'][i % 4]}"/><path d="M-5 -12H5V14H-5Z" fill="#8A5A2E"/></g>`).join(''))
  }),
  puzzle: world({
    titles: { program: 'How the day fits together', party: 'The pieces we couldn’t miss', story: 'How we clicked' },
    show: ['tiles', { c1: '#B93456', c2: '#26244A', c3: '#1E7052', c4: '#8A4A00', gap: 'var(--band)' }],
    page: `${uri(120, 120, "<path d='M0 60H45C36 40 72 40 66 60H120M60 0V42M60 76V120' fill='none' stroke='#6C63FF' stroke-width='2' opacity='.13'/>")},#F2F4FF`, card: ['bold', '#26244A'], count: ['blocks', '#5B52EA', '#C2405C', '#1B7F67'], spots: ['card', '#C3C8F0'], photos: ['bold', '#6C63FF'], colour: ['puzzle', 74], pairs: ['chips', '#C3C8F0'], faqs: ['boxes', '#C3C8F0'],
    reply: ground(Array.from({ length: 30 }, (_, i) => { const x = i % 15 * 100, y = 100 + (i / 15 | 0) * 100, c = ['#FF8FA3', '#8FE0C8', '#FFD166', '#A8A2FF'][(i * 3 + (i / 15 | 0)) % 4]; return `<path transform="translate(${x} ${y})" d="M0 0H36C28 -26 72 -26 64 0H100V36C74 28 74 72 100 64V100H0V64C-26 72 -26 28 0 36Z" fill="${c}" stroke="#4038B8" stroke-width="3"/>`; }).reverse().join(''))
  }),
  retro: world({
    intro: 'flip',
    titles: { program: 'The groovy lineup', party: 'Our far-out friends', story: 'Our rerun' },
    show: ['wheel', { prop: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="99" fill="#2A1408"/><g fill="none" stroke="#FFF1C9" stroke-opacity=".16">${[90, 82, 74, 66, 58, 50].map(r => `<circle cx="100" cy="100" r="${r}"/>`).join('')}</g><circle cx="100" cy="100" r="42" fill="#D2541A"/><circle cx="100" cy="100" r="32" fill="#E9A92E"/><circle cx="100" cy="100" r="20" fill="#FFF1C9"/>${around(6, a => `<circle cx="100" cy="74" r="4" transform="rotate(${a} 100 100)" fill="#5B2B12"/>`)}<circle cx="100" cy="100" r="4" fill="#2A1408"/></svg>`, key: '#F2BC4A' }],
    page: 'linear-gradient(transparent 900px,#FFF1C9 1500px) 0 0/100% 1500px no-repeat,repeating-conic-gradient(from 0deg at 50% 620px,#FFF1C9 0 9deg,#FFE4A3 9deg 18deg) 0 0/100% 1500px no-repeat,#FFF1C9', card: ['screen', '#8A4A20'], count: ['blocks', '#D2541A', '#A87600', '#7A3B14'], spots: ['screen', '#8A4A20'], photos: ['screen', '#8A4A20'], colour: ['record', 72], pairs: ['chips', '#E9A92E'], faqs: ['boxes', '#E9A92E'],
    css: '#invite .program{background:#5B2B12;color:#FFF1C9}#invite .party{background:rgba(255,250,232,.8)}',
    marks: [bloom(8, '#FFF6E0', '#E9A92E', 9, 13, 17, 10), bloom(5, '#E9A92E', '#FFF6E0', 13, 14, 16, 9), bloom(6, '#E2703A', '#FFE4A3', 11, 14, 16, 9)],
    reply: ground(['#D2541A', '#E9A92E', '#FFE4A3', '#5B2B12'].map((c, i) => `<circle cx="720" cy="320" r="${250 - i * 46}" fill="${c}"/>`).join('') + ['#E9A92E', '#D2541A', '#FFF1C9'].map((c, i) => `<path d="M0 ${230 + i * 22}Q240 ${190 + i * 22} 480 ${230 + i * 22}T960 ${230 + i * 22}T1440 ${230 + i * 22}V300H0Z" fill="${c}"/>`).join(''))
  }),
  romantic: world({
    titles: { program: 'Our day, written with love', party: 'Dearest to our hearts', story: 'Our love letters' },
    show: ['typed', { paper: '#FFFEFD', rule: '#F1DFDB', prop: '<svg viewBox="0 0 680 190"><path d="M0 20L340 150L680 20V178Q680 190 668 190H12Q0 190 0 178Z" fill="#E3BDB6"/><path d="M0 188L300 128Q340 110 380 128L680 188" fill="none" stroke="#A8665E" stroke-width="3"/><circle cx="340" cy="136" r="30" fill="#A05A52"/><path d="M340 152C322 140 328 126 340 134C352 126 358 140 340 152Z" fill="#F3D9D4"/></svg>' }],
    page: `${uri(90, 90, "<path d='M45 56C30 46 34 34 41 36Q44 37 45 40Q46 37 49 36C56 34 60 46 45 56Z' fill='#A8665E' opacity='.09'/>")},#FBF3F1`, card: ['gilt', '#C2A15F'], count: ['round', '#D9B98A'], spots: ['envelope', '#E3BDB6', '#A8665E'], photos: ['oval', '#C2A15F'], colour: ['heart', 68], pairs: ['link', uri(32, 28, "<path d='M16 26C-4 12 4 0 12 3Q15 4 16 8Q17 4 20 3C28 0 36 12 16 26Z' fill='#C98F86'/>")],
    css: '#invite .program{background:#FFFAF8;color:#5A3A3E}',
    marks: [icon('<path d="M32 3Q42 2 46 9Q57 10 58 21Q64 29 59 37Q60 49 49 52Q43 61 32 59Q20 62 14 53Q4 49 6 37Q0 28 7 20Q8 9 19 8Q24 2 32 3Z" fill="#A8665E"/><circle cx="32" cy="31" r="18" fill="none" stroke="#C98F86" stroke-width="2.500"/>' + heart('#F0CFC9', 32, 33, .44))],
    reply: ground(row([stem(bloom(8, '#E3BDB6', '#C98F86', 12, 12, 13, 10), '#6E4038', 140), stem(bloom(8, '#F6DAD5', '#E3BDB6', 12, 12, 13, 10), '#6E4038', 140)], 308, 1.35, 96))
  }),
  'secret-garden': world({
    intro: 'top',
    titles: { program: 'Through the garden gate', party: 'Those who tend our garden', story: 'What grew in secret' },
    show: ['grow', { stem: '#C9D3B5', key: '#F1E3B8' }],
    page: `${uri(140, 140, "<g fill='#3E5A36' opacity='.08'><path d='M30 20Q50 40 30 60Q10 40 30 20ZM100 80Q120 100 100 120Q80 100 100 80Z'/></g>")},#EDF0E2`, card: ['arch', '#8A6D3B'], count: ['arch', '#8A6D3B'], spots: ['arch', '#3E5A36'], photos: ['arch', '#3E5A36'], colour: ['leaf', 74], pairs: ['link', uri(44, 26, "<path d='M0 13H44' stroke='#3E5A36' stroke-width='2'/><path d='M22 13Q14 0 4 4Q8 14 22 13ZM22 13Q30 26 40 22Q36 12 22 13Z' fill='#7C9A6E'/>")],
    marks: [icon('<path d="M32 60V30" stroke="#C9D3B5" stroke-width="3"/><path d="M32 40Q6 40 4 14Q30 14 32 40ZM32 34Q58 34 60 8Q34 8 32 34Z" fill="#A9BF97"/>'), bloom(5, '#F3E3EA', '#E9C46A', 11, 14, 16, 7), bloom(7, '#E3C7EE', '#FFF1C9', 8, 14, 16, 7)],
    reply: ground('<path d="M470 300V150A250 180 0 0 1 970 150V300H920V160A200 146 0 0 0 520 160V300Z" fill="#6E6248"/><path d="M520 300V160A200 146 0 0 1 920 160V300Z" fill="#1E2F1A"/><g stroke="#C9A866" stroke-width="5" fill="none"><path d="M560 300V96M600 300V60M640 300V38M680 300V24M720 300V16M760 300V24M800 300V38M840 300V60M880 300V96M520 200H920"/><circle cx="680" cy="230" r="16"/><circle cx="760" cy="230" r="16"/></g><g fill="#7C9A6E">' + Array.from({ length: 42 }, (_, i) => { const a = Math.PI * (1 + i / 41), x = 720 + Math.cos(a) * 236, y = 156 + Math.sin(a) * 166; return `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="22" ry="11" transform="rotate(${i * 47} ${x.toFixed(0)} ${y.toFixed(0)})"/>`; }).join('') + '</g>' + [90, 220, 340, 440, 1000, 1110, 1230, 1370].map((x, i) => `<ellipse cx="${x}" cy="290" rx="110" ry="${100 + i % 3 * 26}" fill="${i % 2 ? '#2C4426' : '#54724A'}"/>`).join(''))
  }),
  'snow-globe': world({
    intro: 'flip',
    titles: { program: 'Through the snow', party: 'The ones who keep us warm', story: 'Little winters of ours' },
    show: ['side', { key: '#FFFFFF', prop: scene(128, '<circle cx="50" cy="50" r="50" fill="#BFD6E6"/><path d="M24 100L50 34L76 100Z" fill="#2F5B4A"/><path d="M44 50L50 34L56 50L50 46Z" fill="#FFFFFF"/><g fill="#FFFFFF"><circle cx="20" cy="30" r="2.500"/><circle cx="74" cy="22" r="3"/><circle cx="38" cy="18" r="2"/><circle cx="84" cy="50" r="2.500"/><circle cx="14" cy="58" r="2"/><circle cx="62" cy="40" r="2"/></g>', '<path d="M0 100Q22 88 50 96T100 92V170H0Z" fill="#FFFFFF"/>', '', '<circle cx="50" cy="50" r="48"/>').replace('</svg>', '<circle cx="50" cy="50" r="48" fill="none" stroke="#FFFFFF" stroke-width="3"/><path d="M20 92H80L90 122H10Z" fill="#B23A48"/><path d="M14 110H86" stroke="#FFFFFF" stroke-width="2"/></svg>'), css: '#invite .show .mover{transform:translateY(calc(12px - var(--p,0)*46px))}' }],
    page: `${uri(200, 200, "<g fill='#FFFFFF'><circle cx='24' cy='30' r='4'/><circle cx='120' cy='16' r='3'/><circle cx='80' cy='90' r='5'/><circle cx='170' cy='110' r='3.500'/><circle cx='36' cy='160' r='3'/><circle cx='132' cy='176' r='4.500'/></g>")},linear-gradient(#DCE6EF,#E8EEF3)`, card: ['cloud'], count: ['round', '#B9CEDF', '#FFFFFF'], spots: ['round', '#B23A48'], photos: ['round', '#2F4858'], colour: ['bauble', 74], pairs: ['link', uri(30, 30, `<g stroke='#B23A48' stroke-width='2.500' stroke-linecap='round'>${around(3, a => `<path d='M15 2V28' transform='rotate(${a / 2} 15 15)'/>`)}</g>`)],
    css: '#invite .program{background:linear-gradient(#2F4858,#4A6A80);color:#FFFFFF}',
    marks: [flake('#FFFFFF')],
    reply: ground('<path d="M0 170Q240 90 520 160T1040 140T1440 160V300H0Z" fill="#D7E3EC"/>' + [420, 500, 590, 860, 940, 1030, 180, 1250].map((x, i) => put(pine('#2F4858'), x, [180, 170, 178, 172, 166, 170, 160, 170][i], [1.3, 1.7, 1.1, 1.2, 1.8, 1.3, 1.5, 1.6][i])).join('') + '<path d="M0 230Q360 160 720 220T1440 200V300H0Z" fill="#FFFFFF"/><g transform="translate(720 232)"><path d="M-40 0V-50H40V0Z" fill="#8A4A3A"/><path d="M-54 -46L0 -96L54 -46Z" fill="#FFFFFF"/><path d="M-10 0V-30H10V0Z" fill="#FFD98A"/><path d="M-32 -38H-16V-22H-32ZM16 -38H32V-22H16Z" fill="#FFD98A"/></g>')
  }),
  sunflower: world({
    intro: 'top',
    titles: { program: 'Following the sun', party: 'Our rays of sunshine', story: 'How it grew' },
    show: ['grow', { stem: '#5E7E3A', key: '#7A4E1D' }],
    page: 'radial-gradient(circle at 50% -160px,#FFE08A,transparent 700px),#FFF8E1', card: ['stitch', '#F6B71C'], count: ['round', '#F6B71C'], spots: ['card', '#F6D77A'], photos: ['round', '#F6B71C'], colour: ['sun', 76], pairs: ['link', uri(30, 30, `<g fill='#F6B71C'>${around(10, a => `<ellipse cx='15' cy='5' rx='3' ry='5' transform='rotate(${a} 15 15)'/>`)}</g><circle cx='15' cy='15' r='6' fill='#5B3714'/>`)], faqs: ['boxes', '#F0DDA0'],
    css: '#invite .program{background:#FFEBAE;color:#3E2F12}',
    marks: [icon(around(14, a => `<ellipse cx="32" cy="11" rx="5.500" ry="12" transform="rotate(${a} 32 32)" fill="#F6B71C"/>`) + around(14, a => `<ellipse cx="32" cy="14" rx="4" ry="9" transform="rotate(${a + 13} 32 32)" fill="#E59A12"/>`) + '<circle cx="32" cy="32" r="13" fill="#5B3714"/><circle cx="32" cy="32" r="7" fill="#7A4E1D"/>')],
    reply: ground('<path d="M0 220Q360 180 720 214T1440 200V300H0Z" fill="#4A2D0E"/>' + row(stem(bloom(14, '#F6B71C', '#3A220A', 5.5, 12, 20, 13), '#5E7E3A', 150), 312, 1.4, 104))
  }),
  theatre: world({
    intro: 'top', 
    titles: { program: 'Tonight’s program', wear: 'Wardrobe', party: 'The cast', story: 'The story so far' },
    show: ['spot', { glow: 'rgba(255,232,180,.26)', key: '#E9C87E' }],
    page: 'repeating-linear-gradient(90deg,#1A0E0E 0 40px,#1E1111 40px 80px)', card: ['ticket', '#C9A04E'], count: ['flaps', '#DCC79C', '#F3E3C3'], spots: ['ticket', '#C9A04E'], photos: ['gilt', '#C9A04E'], colour: ['drape', 74], pairs: ['lines', '#5A2E2E'],
    css: '#invite .nums span{color:#1A0E0E}#invite .nums i{color:#5A2E2E}#invite .card{background:#F3E3C3;color:#2A1616}#invite .card .small{color:#5A2E2E}#invite .program{border-top:14px dotted #FFD98A}',
    marks: [icon(`<path d="${star(5, 30, 13, 32)}" fill="#C9A04E" stroke="#C9A04E" stroke-width="3" stroke-linejoin="round"/>`)],
    reply: ground('<path d="M0 230H1440V300H0Z" fill="#5B3A20"/><path d="M610 230L690 0H750L830 230Z" fill="#FFF1C9" opacity=".2"/><ellipse cx="720" cy="246" rx="120" ry="16" fill="#FFF1C9" opacity=".5"/>' + Array.from({ length: 6 }, (_, i) => `<path d="M${i * 92} 0H${i * 92 + 92}Q${i * 92 + 70} 130 ${i * 88} 236H${i * 84 - 40}Z" fill="${i % 2 ? '#8E1B22' : '#74141B'}"/><path d="M${1440 - i * 92} 0H${1348 - i * 92}Q${1370 - i * 92} 130 ${1440 - i * 88} 236H${1480 - i * 84}Z" fill="${i % 2 ? '#8E1B22' : '#74141B'}"/>`).join('') + Array.from({ length: 22 }, (_, i) => `<circle cx="${i * 70}" cy="300" r="${26 + i % 3 * 4}" fill="#0E0606"/>`).join(''))
  }),
  tropical: world({
    intro: 'flip',
    titles: { program: 'Where the day drifts', party: 'Our island family', story: 'Washed ashore together' },
    show: ['signs', { c1: '#F2C98A', c2: '#FFE3B3', c3: '#E7AE6A', ink: '#3B2412', post: '#8A5A34' }],
    page: 'linear-gradient(#D9F0EC,#BFE6DF 60%,#FFF1D0)', card: ['cloud'], count: ['box', '#A8713A', '#E3B77C'], spots: ['plank', '#A8713A', '#FFFFFF'], photos: ['tape', '#8FD6CB'], colour: ['board', 80], pairs: ['link', uri(64, 24, "<path d='M0 14Q8 2 16 14T32 14T48 14T64 14' fill='none' stroke='#1E8C86' stroke-width='3'/>")], faqs: ['boxes', '#A9D9D1'],
    css: '#invite .program{background:linear-gradient(#1A827D,#136F6B);color:#FFFFFF}#invite .nums i{color:inherit}',
    marks: [icon(around(5, a => `<ellipse cx="32" cy="16" rx="12" ry="16" transform="rotate(${a} 32 32)" fill="#FF8A66"/>`) + '<path d="M32 32L46 16" stroke="#FFE08A" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="32" r="5" fill="#C23B3B"/>'), icon(around(5, a => `<ellipse cx="32" cy="16" rx="11" ry="16" transform="rotate(${a} 32 32)" fill="#FFFFFF"/>`) + '<circle cx="32" cy="32" r="10" fill="#FFD75E"/>')],
    reply: ground(waves('#D9704F', '#2AA79F', '#8FD6CB') + '<path d="M0 268Q360 236 720 262T1440 252V300H0Z" fill="#F3DDB0"/>' + put(palm('#1D6B4A'), 570, 280, 1.9) + put(palm('#1D6B4A'), 900, 284, 1.6, 8) + '<g transform="translate(730 266) rotate(-14)"><path d="M-34 -10H14Q26 -8 30 -4H48V6H30Q26 10 14 12H-34Q-42 1 -34 -10Z" fill="#E9FAF7" opacity=".9"/><path d="M-26 -5H8V7H-26Z" fill="#FFF8E8"/><path d="M48 -5H58V7H48Z" fill="#A8713A"/></g>')
  }),
  typewriter: world({
    intro: 'top', 
    titles: { program: 'First, then, and finally', party: 'With thanks to', story: 'Our first drafts' },
    show: ['typed', { paper: '#FFFFFF', rule: '#ECE5D8', prop: `<svg viewBox="0 0 680 200"><path d="M30 26H650V58H30Z" fill="#3A3632"/><circle cx="22" cy="42" r="20" fill="#6B655E"/><circle cx="658" cy="42" r="20" fill="#6B655E"/><path d="M70 58H610L660 200H20Z" fill="#2F5D55"/>${[0, 1, 2].map(r => Array.from({ length: 10 - r }, (_, i) => `<circle cx="${115 + r * 24 + i * 50}" cy="${92 + r * 38}" r="14" fill="#FFFDF6"/>`).join('')).join('')}</svg>` }],
    page: 'repeating-linear-gradient(#E9E2D5 0 38px,#DCD3C1 38px 39px)', card: ['sheet'], count: ['round', '#2B2622', '#FFFDF6'], spots: ['sheet'], photos: ['album', '#2B2622'], colour: ['drop', 64], pairs: ['lines', '#CFC4AE'],
    css: '#invite .program{background:#FFFDF6;color:#2B2622}',
    marks: [...'LOVE'].map(l => icon(`<circle cx="32" cy="32" r="29" fill="#2B2622"/><circle cx="32" cy="32" r="22" fill="#FFFDF6"/><text x="32" y="41" text-anchor="middle" font-family="Courier Prime,monospace" font-weight="700" font-size="27" fill="#2B2622">${l}</text>`)),
    reply: ground('<path d="M560 0H880V130H560Z" fill="#FFFDF6"/><path d="M596 34H800M596 62H844M596 90H744" stroke="#C9BFA9" stroke-width="7"/><path d="M500 120H940V150H500Z" fill="#1A1715"/><path d="M480 146H960Q990 230 1010 300H430Q450 230 480 146Z" fill="#2B2622"/>' + Array.from({ length: 27 }, (_, i) => `<circle cx="${526 + i % 9 * 48.5}" cy="${188 + (i / 9 | 0) * 42}" r="16" fill="#E9E2D5"/><circle cx="${526 + i % 9 * 48.5}" cy="${188 + (i / 9 | 0) * 42}" r="11" fill="#2B2622"/>`).join(''))
  })
};
