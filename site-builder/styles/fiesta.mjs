// Fiesta: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'fiesta',
  name: 'Fiesta',
  pair: 'jeepney',
  lang: 'fil',
  motif: ['#17766B', '#E63946'],
  fonts: 'https://fonts.googleapis.com/css2?family=Bungee&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#FFF7E6',
    bg: '#FFF7E6',
    ink: '#2E2018',
    soft: '#7A6655',
    body: `'DM Sans', sans-serif`,
    head: `'Bungee', sans-serif`,
    headWeight: 400,
    headSize: '26px',
    line: '#2E2018',
    field: '#FFFFFF',
    btn: '#17766B',
    btnInk: '#FFFFFF',
    on: '#17766B',
    onInk: '#FFFFFF',
    off: '#FFFFFF',
    offInk: '#2E2018',
    err: '#C1121F',
    round: '14px'
  },
  back: '<svg aria-hidden="true" viewBox="0 0 390 60" style="display: block; width: 100%"><path d="M0 8 Q195 50 390 8" stroke="#5B4A3A" fill="none"/><path d="M4 9 l13 22 l13 -22Z" fill="#E63946"/><path d="M30 15 l13 22 l13 -22Z" fill="#FFD166"/><path d="M56 20 l13 22 l13 -22Z" fill="#2A9D8F"/><path d="M82 25 l13 22 l13 -22Z" fill="#F4A261"/><path d="M108 29 l13 22 l13 -22Z" fill="#3A86FF"/><path d="M134 33 l13 22 l13 -22Z" fill="#E63946"/><path d="M160 35 l13 22 l13 -22Z" fill="#FFD166"/><path d="M186 36 l13 22 l13 -22Z" fill="#2A9D8F"/><path d="M212 36 l13 22 l13 -22Z" fill="#F4A261"/><path d="M238 34 l13 22 l13 -22Z" fill="#3A86FF"/><path d="M264 32 l13 22 l13 -22Z" fill="#E63946"/><path d="M290 28 l13 22 l13 -22Z" fill="#FFD166"/><path d="M316 24 l13 22 l13 -22Z" fill="#2A9D8F"/><path d="M342 19 l13 22 l13 -22Z" fill="#F4A261"/><path d="M368 13 l13 22 l13 -22Z" fill="#3A86FF"/></svg>',
  hero: `<div style="padding: 6px 24px 0; text-align: center"><p style="font-size: 12px; font-weight: 700; letter-spacing: .3em; color: #C4232F">MAY HANDAAN!</p><h1 style="margin: 8px 0 0; font-family: 'Bungee', sans-serif; font-weight: 400; font-size: 32px; line-height: 1.08">{{kasalan}}</h1><div class="ph" data-photo style="background: #FFE3A6; height: 170px; margin-top: 14px; border-radius: 14px">{{photo}}</div><p style="margin: 10px 0 0; font-weight: 700">{{date}} · {{place}}</p></div>`,
  done: `<p style="padding-top: 30px; font-family: 'Bungee', sans-serif; font-size: 40px; line-height: 1.2; color: #C4232F">SALAMAT!</p>`,
  events: {
    kasalan: { wedding: 'Kasalang {{names}}', other: '{{names}}' },
    bati: { wedding: 'Mensahe para sa bagong kasal', other: 'Mensahe para sa may handa' }
  },
  words: {
    label: 'Sino ka? (Pangalan)',
    go: 'Pasok sa pista!',
    q: 'Kain tayo, {first}! Dadalo ka ba?',
    yes: 'Oo naman!',
    no: 'Hindi makakarating',
    count: 'Ilang plato ang ihahanda?',
    msg: '{{bati}}',
    msgHold: 'Pagbati at payo…',
    yesDone: 'Kita-kits sa handaan, {first}! ({n} plato)'
  }
};
