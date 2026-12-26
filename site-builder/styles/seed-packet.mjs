// Seed packet: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'seed-packet',
  name: 'Seed packet',
  pair: 'sunflower',
  card: true,
  motif: ['#4F7031', '#FFF9EC'],
  fonts: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;1,500&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#EEF2E4',
    bg: '#EEF2E4',
    ink: '#2C3A22',
    soft: '#5A684D',
    body: `'DM Sans', sans-serif`,
    head: `'Fraunces', serif`,
    headSize: '32px',
    line: '#A5B58B',
    field: '#FFFFFF',
    btn: '#4F7031',
    btnInk: '#FFFFFF',
    on: '#4F7031',
    onInk: '#FFFFFF',
    off: '#FFFFFF',
    offInk: '#2C3A22',
    err: '#B3261E',
    round: '10px'
  },
  hero: `<div style="margin: 34px 44px 0; padding: 18px; border-radius: 6px; background: #FFF9EC; box-shadow: 0 10px 22px rgba(0,0,0,.1); text-align: center; border-top: 26px solid #4F7031"><p style="font-size: 11px; font-weight: 700; letter-spacing: .25em; color: #4F7031">HEIRLOOM VARIETY</p><p style="margin: 6px 0 0; font-family: 'Fraunces', serif; font-weight: 700; font-size: 29px; line-height: 1.08">{{grows}}</p><div class="ph" data-photo style="background: #DCE6C8; height: 150px; margin-top: 12px; border-radius: 6px">{{photo}}</div><h1 style="margin: 12px 0 0; font: italic 500 20px/1.25 'Fraunces', serif">{{names}}</h1><p style="margin: 4px 0 0; font-size: 13px">Plant the date: {{date}} · {{place}}</p></div>`,
  done: '<svg style="margin-top: 44px" width="90" height="90" viewBox="0 0 90 90" aria-hidden="true"><path d="M45 85 V40" stroke="#4F7031" stroke-width="5"/><path d="M45 50 C 20 50 15 30 20 20 C 35 20 45 30 45 50Z M45 42 C 70 42 75 22 70 12 C 55 12 45 22 45 42Z" fill="#7FA650"/></svg>',
  events: {
    grows: { wedding: 'Love Grows Here', other: 'Joy Grows Here' }
  },
  words: {
    label: 'Gardener’s name',
    go: 'Open the packet',
    q: 'Will you grow with us, {first}?',
    yes: 'Count me in',
    no: 'Watering from afar',
    count: 'Seeds (guests)',
    msg: 'Words to help us grow',
    msgHold: 'Your advice or wishes…',
    send: 'Plant my RSVP',
    yesDone: 'Planted! See you, {first}. {n|1 seat|{n} seats} saved.',
    noDone: 'Thank you for the love, {first}.'
  }
};
