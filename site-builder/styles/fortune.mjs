// Fortune cookie: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'fortune',
  name: 'Fortune cookie',
  pair: 'lanterns',
  card: true,
  motif: ['#C2410C', '#E9A44C'],
  fonts: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;1,500&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#FFF1E0',
    bg: '#FFF1E0',
    ink: '#3A2618',
    soft: '#7A5E4A',
    body: `'DM Sans', sans-serif`,
    head: `'Fraunces', serif`,
    headSize: '30px',
    line: '#D9B48C',
    field: '#FFFFFF',
    btn: '#C2410C',
    btnInk: '#FFFFFF',
    on: '#C2410C',
    onInk: '#FFFFFF',
    off: '#FFFFFF',
    offInk: '#3A2618',
    err: '#B3261E',
    round: '27px'
  },
  hero: `<div style="padding: 40px 24px 0; text-align: center"><svg width="200" height="120" viewBox="0 0 200 120" aria-hidden="true"><path d="M20 90 C 20 30 100 10 100 60 C 100 10 180 30 180 90 C 140 70 120 90 100 110 C 80 90 60 70 20 90Z" fill="#E9A44C"/><path d="M100 60 L100 110" stroke="#C57F2A" stroke-width="3"/></svg><p style="margin: 10px 12px 0; padding: 14px 16px; background: #FFFFFF; box-shadow: 0 4px 12px rgba(0,0,0,.08); font-family: 'Fraunces', serif; font-style: italic; font-size: 20px; line-height: 1.4">“{{future}} is in your future: {{date}}, {{place}}.”</p><h1 style="margin: 14px 0 0; font-family: 'Fraunces', serif; font-weight: 700; font-size: 24px; line-height: 1.2">{{names}}</h1><p style="margin: 4px 0 0; font-size: 13px; color: #7A5E4A">Lucky numbers: {{lucky}}</p></div>`,
  done: `<p style="padding-top: 44px; font-family: 'Fraunces', serif; font-weight: 700; font-size: 42px; line-height: 1.2; color: #C2410C">Good fortune!</p>`,
  events: {
    future: { wedding: 'A wedding', debut: 'A debut', birthday: 'A birthday', binyag: 'A binyag', anniversary: 'An anniversary', other: 'A celebration' },
    wish: { wedding: 'May your marriage…', other: 'May your year…' }
  },
  words: {
    go: 'Crack it open',
    q: 'Your fortune says you’ll be there, {first}. True?',
    yes: 'Fortune accepted',
    no: 'Not this time',
    count: 'Lucky guests in your group',
    msg: 'Your fortune for {{them}}',
    msgHold: '{{wish}}',
    send: 'Seal my fortune',
    yesDone: 'See you there, {first}! {n|1 seat|{n} seats} saved.',
    noDone: 'Good fortune to you too, {first}.'
  }
};
