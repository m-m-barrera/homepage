// Garden steps: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'steps',
  name: 'Garden steps',
  pair: 'secret-garden',
  card: true,
  lang: 'fil',
  steps: true,
  each: true,
  motif: ['#65754D', '#86693A'],
  fonts: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Poppins:wght@400;500;600;700&display=swap',
  look: {
    page: '#F1E6D4',
    bg: '#F1E6D4',
    card: '#FFFDF8',
    ink: '#5C5346',
    soft: '#766B58',
    body: `'Poppins', sans-serif`,
    head: `'Playfair Display', serif`,
    headSize: '28px',
    line: '#DCCFB8',
    field: '#FFFFFF',
    btn: '#65754D',
    btnInk: '#FFFFFF',
    on: '#65754D',
    onInk: '#FFFFFF',
    off: '#FFFFFF',
    offInk: '#5C5346',
    tint: '#F3F5EC',
    err: '#A8483A',
    round: '27px'
  },
  hero: `<h1 style="margin: 16px 0 0; font-family: 'Playfair Display', serif; font-weight: 700; font-size: 40px; line-height: 1.1; color: #65754D">{{names}}</h1>
<p style="font-family: 'Cormorant Garamond', serif; font-size: 28px; line-height: 1.3; letter-spacing: .06em; color: #86693A">{{sub}}</p>
<p style="margin: 14px 0 0; font-family: 'Playfair Display', serif; font-size: 54px; font-weight: 700; line-height: 1; font-variant-numeric: lining-nums; color: #65754D" data-days></p><p style="margin: 6px 0 0; font-size: 13px; letter-spacing: .16em">{{count}}</p><p style="margin: 14px 0 0; font-weight: 700">{{date}} · {{place}}</p>`,
  events: {
    count: { wedding: 'ARAW BAGO ANG AMING PAG-IISANG DIBDIB', other: 'ARAW NA LANG!' },
    sub: { wedding: 'Wedding RSVP', other: 'RSVP' },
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
