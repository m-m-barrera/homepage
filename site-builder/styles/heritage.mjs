// Heritage: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'heritage',
  name: 'Heritage',
  pair: 'filipiniana',
  card: true,
  lang: 'fil',
  steps: true,
  each: true,
  motif: ['#6B4630', '#D9A441'],
  fonts: 'https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Lora:wght@400;500;600;700&display=swap',
  look: {
    page: '#3E2618',
    bg: '#3E2618',
    card: '#FBF5EA',
    ink: '#4A3626',
    soft: '#7A654F',
    body: `'Lora', serif`,
    head: `'Cormorant Garamond', serif`,
    headSize: '30px',
    line: '#D8C4A2',
    field: '#FFFFFF',
    btn: '#6B4630',
    btnInk: '#FFFFFF',
    on: '#6B4630',
    onInk: '#FFFFFF',
    off: '#FFFFFF',
    offInk: '#6B4630',
    tint: '#F4EADB',
    err: '#A8483A',
    round: '27px'
  },
  back: '<div aria-hidden="true" style="height: 12px; margin: 0 0 12px; border-radius: 6px; background-color: #B4532A; background-image: repeating-linear-gradient(45deg,#D9A441 0 6px,transparent 6px 12px),repeating-linear-gradient(-45deg,rgba(31,78,90,.85) 0 6px,transparent 6px 12px)"></div>',
  top: '<div aria-hidden="true" style="width: 120px; height: 64px; margin: 0 auto 16px; border-radius: 60px 60px 4px 4px; border: 4px solid #6B4630; background-color: #F4EADB; background-image: repeating-linear-gradient(0deg,#6B4630 0 2px,transparent 2px 14px),repeating-linear-gradient(90deg,#6B4630 0 2px,transparent 2px 14px)"></div>',
  hero: `<h1 style="margin: 16px 0 0; font-family: 'Pinyon Script', cursive; font-weight: 400; font-size: 44px; line-height: 1.1; color: #6B4630">{{names}}</h1>
<p style="font-family: 'Pinyon Script', cursive; font-size: 28px; line-height: 1.3; color: #9A6B23">{{sub}}</p>
<p style="margin: 14px 0 0; font-family: 'Cormorant Garamond', serif; font-size: 54px; font-weight: 700; line-height: 1; font-variant-numeric: lining-nums; color: #6B4630" data-days></p><p style="margin: 6px 0 0; font-size: 13px; letter-spacing: .16em">{{count}}</p><p style="margin: 14px 0 0; font-weight: 700">{{date}} · {{place}}</p>`,
  events: {
    count: { wedding: 'ARAW BAGO ANG AMING PAG-IISANG DIBDIB', other: 'ARAW NA LANG!' },
    sub: { wedding: 'Tugon sa Paanyaya', other: 'Tugon sa Paanyaya' },
    kita: { wedding: 'Maraming salamat! Kita-kits sa aming kasal, {first}!', other: 'Maraming salamat! Kita-kits, {first}!' }
  },
  words: {
    go: 'Tingnan ang aking imbitasyon',
    q: 'Mabuhay, {first}!',
    msg: 'Mensahe {{sa}}',
    send: 'Kumpirmahin ang RSVP',
    yesDone: '{{kita}}'
  }
};
