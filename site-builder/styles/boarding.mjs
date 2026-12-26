// Boarding pass: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'boarding',
  name: 'Boarding pass',
  pair: 'passport',
  card: true,
  lang: 'fil',
  steps: true,
  each: true,
  motif: ['#1E3A5F', '#B4432E'],
  fonts: 'https://fonts.googleapis.com/css2?family=Pinyon+Script&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#CFE3F0',
    bg: '#CFE3F0',
    card: '#FFFDF8',
    ink: '#2E4660',
    soft: '#56708C',
    body: `'DM Sans', sans-serif`,
    head: `'DM Sans', sans-serif`,
    headSize: '28px',
    line: '#C3CFDB',
    field: '#FFFFFF',
    btn: '#1E3A5F',
    btnInk: '#FFFFFF',
    on: '#1E3A5F',
    onInk: '#FFFFFF',
    off: '#FFFFFF',
    offInk: '#1E3A5F',
    tint: '#E9F1F8',
    err: '#A8483A',
    round: '27px'
  },
  top: '<div style="margin: -26px -20px 22px; padding: 14px 20px; border-radius: 26px 26px 0 0; background: #1E3A5F; color: #FFFFFF; display: flex; justify-content: space-between; font-size: 12px; font-weight: 700; letter-spacing: .18em"><span>RSVP CHECK-IN</span><span style="color: #F2C58E">{{air}}</span></div>',
  hero: `<h1 style="margin: 16px 0 0; font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 38px; line-height: 1.1; color: #1E3A5F">{{names}}</h1>
<p style="margin: 4px 0 0; font-size: 13px; font-weight: 700; letter-spacing: .22em; color: #B4432E">{{sub}}</p>
<p style="margin: 14px 0 0; font-family: 'DM Sans', sans-serif; font-size: 54px; font-weight: 700; line-height: 1; font-variant-numeric: lining-nums; color: #1E3A5F" data-days></p><p style="margin: 6px 0 0; font-size: 13px; letter-spacing: .16em">{{count}}</p><p style="margin: 14px 0 0; font-weight: 700">{{date}} · {{place}}</p>`,
  events: {
    count: { wedding: 'ARAW BAGO ANG AMING PAG-IISANG DIBDIB', other: 'ARAW NA LANG!' },
    sub: { wedding: 'FLIGHT {{code}} · RSVP', other: 'FLIGHT {{code}} · RSVP' },
    kita: { wedding: 'Maraming salamat! Kita-kits sa aming kasal, {first}!', other: 'Maraming salamat! Kita-kits, {first}!' },
    air: { wedding: 'FOREVER AIR', other: 'PARTY AIR' }
  },
  words: {
    go: 'Check in',
    q: 'Welcome aboard, {first}!',
    msg: 'Mensahe {{sa}}',
    send: 'Confirm boarding',
    yesDone: 'Boarding confirmed! Kita-kits, {first}!'
  }
};
