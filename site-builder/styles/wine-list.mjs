// Wine list: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'wine-list',
  name: 'Wine list',
  pair: 'moody',
  motif: ['#A8324A', '#C9A9A6'],
  fonts: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,500;1,600&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#2B0F17',
    bg: '#2B0F17',
    ink: '#F3E6D8',
    soft: '#C9A9A6',
    body: `'DM Sans', sans-serif`,
    head: `'Cormorant Garamond', serif`,
    headSize: '34px',
    line: '#8A4A58',
    field: '#3A1620',
    btn: '#A8324A',
    btnInk: '#FFFFFF',
    on: '#A8324A',
    onInk: '#FFFFFF',
    off: '#3A1620',
    offInk: '#F3E6D8',
    err: '#FFA79B',
    round: '6px',
    focus: '#F3E6D8'
  },
  hero: `<div style="padding: 40px 30px 0; text-align: center"><p style="font-size: 12px; letter-spacing: .35em; color: #C9A9A6">CELLAR SELECTION</p><p style="margin: 8px 0 0; font: 600 42px/1.1 'Cormorant Garamond', serif">Château {{monogram}}</p><h1 style="margin: 8px 0 0; font: italic 500 24px/1.2 'Cormorant Garamond', serif; color: #E2C8C4">{{names}} · Vintage {{year}}</h1><div style="display: flex; justify-content: space-between; margin-top: 12px; padding-bottom: 8px; border-bottom: 1px dotted #9A5866; font: 600 20px/1.3 'Cormorant Garamond', serif"><span>{{w1}}</span><i>{{time1}}</i></div>{{#time2}}<div style="display: flex; justify-content: space-between; margin-top: 12px; padding-bottom: 8px; border-bottom: 1px dotted #9A5866; font: 600 20px/1.3 'Cormorant Garamond', serif"><span>{{w2}}</span><i>{{time2}}</i></div>{{/time2}}<div style="display: flex; justify-content: space-between; margin-top: 12px; padding-bottom: 8px; border-bottom: 1px dotted #9A5866; font: 600 20px/1.3 'Cormorant Garamond', serif"><span>The Last Dance</span><i>late</i></div><p style="margin: 14px 0 0; font-size: 14px">{{date}} · {{place}}</p></div>`,
  done: `<p style="padding-top: 44px; font: italic 500 52px/1.1 'Cormorant Garamond', serif">Cheers!</p>`,
  events: {
    w1: { wedding: 'The Vows', other: 'The Welcome' },
    w2: { wedding: 'The Toast', other: 'The Toast' }
  },
  words: {
    label: 'Name for the reservation',
    go: 'Open the list',
    q: 'Shall we pour you a glass, {first}?',
    yes: 'Pour me one',
    no: 'Raising a glass from afar',
    count: 'Glasses',
    msg: 'Your toast to {{them}}',
    msgHold: 'Here’s to…',
    send: 'Make my toast',
    yesDone: '{n|1 glass|{n} glasses} reserved, {first}',
    noDone: 'A toast to you anyway, {first}.'
  }
};
