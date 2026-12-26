// Blush: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'blush',
  name: 'Blush',
  pair: 'peony',
  card: true,
  lang: 'fil',
  steps: true,
  each: true,
  motif: ['#EBCFC6', '#5A3E2B'],
  fonts: 'https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#F6E7E1',
    bg: '#F6E7E1',
    card: '#FFFBF8',
    ink: '#5A3E2B',
    soft: '#87614F',
    body: `'DM Sans', sans-serif`,
    head: `'Cormorant Garamond', serif`,
    headWeight: 700,
    headSize: '30px',
    line: '#E6CFC4',
    field: '#FFFFFF',
    btn: '#5A3E2B',
    btnInk: '#FFFFFF',
    on: '#5A3E2B',
    onInk: '#FFFFFF',
    off: '#FFFFFF',
    offInk: '#5A3E2B',
    tint: '#FBEFEA',
    err: '#A8483A',
    round: '27px'
  },
  top: '<div class="ph" data-photo style="width: 120px; height: 120px; margin: 0 auto 16px; border-radius: 50%; border: 5px solid #FFFFFF; box-shadow: 0 8px 18px rgba(90,62,43,.18); background: #EBCFC6; color: #7A5546">{{photo}}</div>',
  hero: `<h1 style="margin: 16px 0 0; font-family: 'Pinyon Script', cursive; font-weight: 400; font-size: 50px; line-height: 1.1; color: #5A3E2B">{{names}}</h1>
<p style="font-family: 'Cormorant Garamond', serif; font-size: 28px; line-height: 1.3; letter-spacing: .06em; color: #8A6234">{{sub}}</p>
<p style="margin: 14px 0 0; font-family: 'Cormorant Garamond', serif; font-size: 54px; font-weight: 700; line-height: 1; font-variant-numeric: lining-nums; color: #5A3E2B" data-days></p><p style="margin: 6px 0 0; font-size: 13px; letter-spacing: .16em">{{count}}</p><p style="margin: 14px 0 0; font-weight: 700">{{date}} · {{place}}</p>`,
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
