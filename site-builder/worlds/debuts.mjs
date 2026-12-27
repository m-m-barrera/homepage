// A world for each design made for a debut, the same way as weddings.mjs and events.mjs. The pieces are in kit.mjs. The first two debut designs are in events.mjs.
import { around, bloom, ground, icon, put, row, star, uri, world } from './kit.mjs';
import { moving } from './moves.mjs';
import { hedge, ring } from './programs-more.mjs';

const rose = (a, b, c) => icon(around(6, t => `<ellipse cx="32" cy="17" rx="12" ry="15" transform="rotate(${t} 32 32)" fill="${a}"/>`) + around(5, t => `<ellipse cx="32" cy="23" rx="8" ry="10" transform="rotate(${t + 20} 32 32)" fill="${b}"/>`) + `<circle cx="32" cy="32" r="6" fill="${c}"/>`);
const stem = (a, b, c, green) => icon(`<path d="M32 58Q30 100 34 150" fill="none" stroke="${green}" stroke-width="4"/><path d="M32 96Q6 96 2 72Q28 70 32 96ZM33 120Q60 118 62 94Q38 94 33 120Z" fill="${green}"/>` + /<svg[^>]*>([\s\S]*)<\/svg>/.exec(rose(a, b, c))[1], 64, 150);
const butterfly = (a, b) => icon(`<path d="M32 32C38 8 60 2 62 18C63 30 46 36 32 33ZM32 33C46 34 56 44 50 54C42 62 33 46 32 35ZM32 32C26 8 4 2 2 18C1 30 18 36 32 33ZM32 33C18 34 8 44 14 54C22 62 31 46 32 35Z" fill="${a}"/><path d="M40 24C46 14 56 12 56 19C56 26 46 28 40 28ZM24 24C18 14 8 12 8 19C8 26 18 28 24 28Z" fill="${b}"/><path d="M32 22V50M32 24Q29 14 24 11M32 24Q35 14 40 11" fill="none" stroke="#4A3566" stroke-width="2.500" stroke-linecap="round"/>`);
const bow = (a, b) => icon(`<path d="M30 34L14 62L22 60L26 64L36 38ZM34 34L50 62L42 60L38 64L28 38Z" fill="${b}"/><path d="M32 30C22 8 2 6 2 24C2 42 20 42 32 30ZM32 30C42 8 62 6 62 24C62 42 44 42 32 30Z" fill="${a}"/><path d="M30 30C22 18 9 16 9 25C9 34 20 36 30 30ZM34 30C42 18 55 16 55 25C55 34 44 36 34 30Z" fill="${b}"/><rect x="26" y="24" width="12" height="13" rx="4" fill="${b}"/>`);
const mask = (a, b) => icon(`<path d="M32 28C24 16 10 14 2 18C2 36 10 46 20 46C27 46 30 41 32 38C34 41 37 46 44 46C54 46 62 36 62 18C54 14 40 16 32 28Z" fill="${a}"/><path d="M9 28Q17 21 26 30Q17 36 9 28ZM55 28Q47 21 38 30Q47 36 55 28Z" fill="${b}"/>`);
const candle = (wax, flame) => icon(`<path d="M24 26H40V60H24Z" fill="${wax}"/><path d="M32 2Q42 14 37 21Q32 26 27 21Q22 14 32 2Z" fill="${flame}"/>`);
const spark = c => icon(`<path d="${star(4, 30, 9, 32)}" fill="${c}"/>`);
const toadstool = c => icon(`<path d="M24 34H40V56Q32 62 24 56Z" fill="#E0CFA0"/><path d="M4 36Q6 6 32 6Q58 6 60 36Q32 44 4 36Z" fill="${c}"/><circle cx="22" cy="22" r="5" fill="#F3EBD2"/><circle cx="42" cy="26" r="4" fill="#F3EBD2"/><circle cx="34" cy="13" r="3" fill="#F3EBD2"/>`);
const glade = (c, n, tall, wide) => Array.from({ length: n }, (_, i) => { const x = i * 1440 / n + i % 3 * 14, w = wide + i % 3 * 8; return Math.abs(x - 720) < 190 ? '' : `<path d="M${x} 300V0H${x + w}V300Z" fill="${c}"/><circle cx="${x + w / 2}" cy="${tall - i % 4 * 16}" r="${60 + i % 3 * 14}" fill="${c}"/>`; }).join('');
const glow = (c, n) => Array.from({ length: n }, (_, i) => `<circle cx="${(i * 389 + 60) % 1440}" cy="${40 + i * 67 % 190}" r="${2.5 + i % 3}" fill="${c}"/><circle cx="${(i * 389 + 60) % 1440}" cy="${40 + i * 67 % 190}" r="${10 + i % 3 * 3}" fill="${c}" opacity=".2"/>`).join('');

export default moving({
  'event-debut-roses': world({
    intro: 'side',
    titles: { program: 'Rose by rose' },
    show: ['wreath', { ring: ring('#6F8463', '#A8293F', '#D98A98', '#C2566A'), key: '#A8293F' }],
    page: `${uri(180, 180, "<g fill='#A8293F' opacity='.07'><path d='M40 30Q54 14 62 34Q58 52 42 48Q30 42 40 30ZM130 120Q144 104 152 124Q148 142 132 138Q120 132 130 120Z'/></g>")},#FBF4EE`, band: ['#F3DCD5', '#4A1722'], card: ['arch', '#C2566A'], count: ['arch', '#C2566A'], spots: ['arch', '#C2566A'], photos: ['oval', '#C2566A'], colour: ['rose', 80], pairs: ['lines', '#E8CFC8'],
    css: '#invite .card .full,#invite h2{font-style:italic}',
    marks: [rose('#C2566A', '#A8293F', '#6E1426')],
    reply: ground(row([stem('#A8293F', '#8C1C31', '#5E1020', '#6F8463'), stem('#D98A98', '#C2566A', '#8C1C31', '#7F9372'), stem('#C2566A', '#A8293F', '#6E1426', '#5F7355')], 312, 1.25, 76))
  }),
  'event-debut-ball': world({
    intro: 'top',
    titles: { program: 'The night at the palace' },
    show: ['rooms', { c1: '#FFF3D6', c2: '#F7E1AE', dark: '#24356D', edge: '#D9B45B', shade: '#D9B45B', ink: '#1B2856', key: '#7A5A14', prop: '<svg viewBox="0 0 330 104"><path d="M165 0V18" stroke="#D9B45B" stroke-width="3"/><path d="M165 2L196 9L165 16Z" fill="#E6C878"/><path d="M120 68V60Q120 18 165 18Q210 18 210 60V68Z" fill="#E6C878"/><path d="M2 104V66H328V104Z" fill="#D9B45B"/><path d="M14 66V46H44V66ZM286 66V46H316V66Z" fill="#D9B45B"/><path d="M14 46L29 26L44 46ZM286 46L301 26L316 46Z" fill="#E6C878"/><path d="M20 78H310" stroke="#8C6F2E" stroke-width="3" stroke-dasharray="14 10"/></svg>', foot: true }],
    page: `${uri(120, 120, "<path d='M60 8Q84 34 60 60Q36 34 60 8ZM60 60Q84 86 60 112Q36 86 60 60ZM8 60Q34 36 60 60Q34 84 8 60ZM60 60Q86 36 112 60Q86 84 60 60Z' fill='none' stroke='#D9B45B' opacity='.12'/>")},#16234C`, band: ['#101A3A', '#F6EFDF'], card: ['gilt', '#D9B45B'], count: ['arch', '#D9B45B', '#1D2C5C'], spots: ['gilt', '#D9B45B'], photos: ['gilt', '#D9B45B'], colour: ['gem', 76], pairs: ['lines', '#40528F'], faqs: ['boxes', '#40528F'],
    marks: [candle('#F6EFDF', '#FFD98A')],
    reply: ground(Array.from({ length: 13 }, (_, i) => Math.abs(i - 6) < 2 ? '' : `<path d="M${i * 112 + 18} 262V96A38 38 0 0 1 ${i * 112 + 94} 96V262Z" fill="#FFE2A0" opacity=".85"/><path d="M${i * 112 + 56} 60V262M${i * 112 + 18} 130H${i * 112 + 94}M${i * 112 + 18} 196H${i * 112 + 94}" stroke="#101A3A" stroke-width="5"/>`).join('') + '<path d="M600 262Q610 128 720 116Q830 128 840 262Z" fill="#24356D"/>' + Array.from({ length: 6 }, (_, i) => `<path d="M${630 - i * 26} ${152 + i * 25}H${810 + i * 26}V${177 + i * 25}H${630 - i * 26}Z" fill="${i % 2 ? '#C9A24C' : '#E6C878'}"/>`).join('') + '<path d="M690 152H750L786 302H654Z" fill="#8E2A3C"/><path d="M0 262H474V300H0ZM966 262H1440V300H966Z" fill="#D9B45B"/>')
  }),
  'event-debut-butterfly': world({
    intro: 'flip',
    titles: { program: 'Through the garden' },
    show: ['leaves', { hedge: hedge('#B99AD8', '#D9B7DE', '#8E9F7B'), key: '#7A57AC' }],
    page: 'linear-gradient(#F6F0FC,#FDF5F8 40%,#F3F7EC 75%,#F6F0FC)', band: ['#FBF7FF', '#3D2B57'], card: ['cloud'], count: ['round', '#B99AD8', '#FFFFFF'], spots: ['card', '#D9C7F0'], photos: ['cloud'], colour: ['petals', 80], pairs: ['chips', '#D9C7F0'],
    marks: [butterfly('#8E6BBF', '#D9C7F0'), butterfly('#D98FB5', '#F7DCE8'), butterfly('#6F8FD0', '#D3DEF6')],
    reply: ground('<path d="M0 220Q180 170 360 214T720 206T1080 214T1440 200V300H0Z" fill="#C3D0AE"/>' + row([bloom(8, '#B99AD8', '#F6D77A', 8, 15, 15, 7), bloom(6, '#D98FB5', '#FBEFD0', 11, 15, 15, 8), bloom(10, '#FFFFFF', '#F6D77A', 6, 15, 15, 7)], 296, 1.3, 84) + put(butterfly('#8E6BBF', '#D9C7F0'), 560, 130, 1.5, -18) + put(butterfly('#D98FB5', '#F7DCE8'), 860, 110, 1.2, 16) + put(butterfly('#6F8FD0', '#D3DEF6'), 300, 120, 1.6, 12) + put(butterfly('#D98FB5', '#F7DCE8'), 1150, 140, 1.7, -14))
  }),
  'event-debut-mask': world({
    intro: 'flip',
    titles: { program: 'Until the masks come off' },
    show: ['phases', { moon: '#FBE8B8', dust: '#E6C87E', shade: '#1B0F2B', halo: 'rgba(224,182,90,.55)', edge: 'rgba(224,182,90,.35)', key: '#E9C878' }],
    page: `${uri(120, 120, "<g fill='#8E4FC4' opacity='.16'><path d='M60 0L90 60L60 120L30 60ZM0 0L30 60L0 120ZM120 0L90 60L120 120Z'/></g>")},#1B0F2B`, band: ['#2A1545', '#F7ECFA'], card: ['screen', '#6B2FA0'], count: ['tags', '#E0B65A', '#3A2358'], spots: ['screen', '#6B2FA0'], photos: ['screen', '#6B2FA0'], colour: ['drop', 76], pairs: ['lines', '#55377A'],
    marks: [spark('#E0B65A')],
    reply: ground('<path d="M0 0H1440V40Q1380 92 1320 40Q1260 92 1200 40Q1140 92 1080 40Q1020 92 960 40Q900 92 840 40Q780 92 720 40Q660 92 600 40Q540 92 480 40Q420 92 360 40Q300 92 240 40Q180 92 120 40Q60 92 0 40Z" fill="#6B2FA0" opacity=".7"/>' + put(mask('#E0B65A', '#2A1545'), 720, 300, 4.6) + put(mask('#8E4FC4', '#2A1545'), 390, 284, 3.2, -12) + put(mask('#8E4FC4', '#2A1545'), 1050, 284, 3.2, 12) + put(mask('#E0B65A', '#2A1545'), 130, 292, 2.6, 8) + put(mask('#E0B65A', '#2A1545'), 1310, 292, 2.6, -8))
  }),
  'event-debut-bow': world({
    intro: 'top',
    titles: { program: 'All tied together' },
    show: ['ribbon', { c1: '#E58FAA', key: '#A94767' }],
    page: `${uri(34, 34, "<circle cx='17' cy='17' r='2.500' fill='#E58FAA' opacity='.22'/>")},#FFF5F4`, band: ['#FFFAF9', '#4A2534'], card: ['stitch', '#E9A9BC'], count: ['blocks', '#A94767', '#B25272', '#8F3A57'], spots: ['card', '#E9A9BC'], photos: ['scallop'], colour: ['heart', 78], pairs: ['lines', '#F0CBD5'],
    marks: [bow('#CC6C8B', '#A94767')],
    reply: ground('<path d="M0 84Q180 150 360 84T720 84T1080 84T1440 84" fill="none" stroke="#E58FAA" stroke-width="13"/>' + [0, 360, 720, 1080, 1440].map(x => put(bow('#E58FAA', '#B25272'), x, 176, 2.4)).join('') + '<path d="M0 262H1440V300H0Z" fill="#F3B9C9"/>' + Array.from({ length: 36 }, (_, i) => `<circle cx="${i * 41 + 4}" cy="262" r="21" fill="#F3B9C9"/>`).join(''))
  }),
  'event-debut-forest': world({
    intro: 'side',
    titles: { program: 'The storybook evening' },
    show: ['book', { paper: '#F6EFD9', ink: '#24362C', edge: '#D8CBA2', cover: '#6B4A2E', key: '#7A5A14' }],
    page: `${uri(240, 240, "<g fill='#F2D27A' opacity='.35'><circle cx='40' cy='50' r='2.500'/><circle cx='170' cy='30' r='2'/><circle cx='110' cy='140' r='3'/><circle cx='210' cy='190' r='2'/><circle cx='30' cy='210' r='2'/></g>")},#12302A`, band: ['#0B211B', '#F3F0DC'], card: ['page', '#3A6B5B'], count: ['round', '#F2D27A', '#183C33'], spots: ['arch', '#F2D27A'], photos: ['arch', '#F2D27A'], colour: ['leaf', 78], pairs: ['lines', '#3A6B5B'],
    marks: [toadstool('#A8432F'), bloom(5, '#8FA8C9', '#F2D27A', 11, 15, 14, 7), icon('<path d="M58 6Q10 6 8 40Q8 54 18 56Q52 54 58 6Z" fill="#5E8A55"/><path d="M8 62Q22 34 46 18" fill="none" stroke="#2F4F35" stroke-width="3"/>')],
    reply: ground(glade('#17403A', 15, 60, 26) + glade('#1F4D40', 9, 90, 40) + glow('#F2D27A', 22) + '<path d="M0 256Q200 214 420 250T900 246T1440 240V300H0Z" fill="#2C6049"/>' + put(toadstool('#A8432F'), 540, 276, 1) + put(toadstool('#C9653F'), 590, 284, .7) + put(toadstool('#A8432F'), 900, 278, .9) + put(toadstool('#C9653F'), 250, 270, 1.1) + put(toadstool('#A8432F'), 1200, 270, 1.1))
  })
});
