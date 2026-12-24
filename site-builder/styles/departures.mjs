// Departures board: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'departures',
  name: 'Departures board',
  pair: 'departures',
  motif: ['#1B1B22', '#FFC940'],
  fonts: 'https://fonts.googleapis.com/css2?family=Space+Mono:wght@700&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#1B1B22',
    bg: '#1B1B22',
    ink: '#F2F2F2',
    soft: '#A8A8B2',
    body: `'DM Sans', sans-serif`,
    head: `'Space Mono', monospace`,
    headSize: '24px',
    line: '#5A5A66',
    field: '#26262E',
    btn: '#FFC940',
    btnInk: '#1B1B22',
    on: '#FFC940',
    onInk: '#1B1B22',
    off: '#26262E',
    offInk: '#F2F2F2',
    err: '#FF9C8F',
    round: '8px'
  },
  css: `.flaps{display:inline-grid;gap:6px 3px}.flaps b{display:grid;place-items:center;height:32px;border-radius:3px;background:linear-gradient(#111114 49%,#000 49% 52%,#17171B 52%);color:#FFC940;font:700 17px/1 'Space Mono',monospace;animation:flap .4s ease-out calc(var(--i)*.03s) both}@keyframes flap{from{transform:rotateX(-90deg)}}`,
  hero: `<div style="margin: 34px 16px 0; padding: 16px 8px; border-radius: 10px; background: #2A2A32; text-align: center"><h1 style="margin: 0 0 10px; font: 700 12px/1.4 'DM Sans', sans-serif; letter-spacing: .3em; color: #B4B4BE">DEPARTURES</h1>{{flaps}}</div><p style="margin: 14px 24px 0; text-align: center; font-weight: 700">{{names}} · {{date}}</p>`,
  done: '<div style="padding-top: 44px" aria-hidden="true"><div data-show="yes">{{boarded}}</div><div data-show="no">{{missed}}</div></div>',
  flaps: { flaps: ['FLT {{code}}', 'DEST {{dest}}', '{{dateShort}}', 'GATE {{PLACE}}', 'BOARDING'], boarded: ['BOARDED'], missed: ['NEXT FLIGHT'] },
  events: {
    dest: { wedding: 'FOREVER', other: 'PARTY' },
    crew: { wedding: 'Message for the captains', other: 'Message for the crew' }
  },
  words: {
    label: 'Passenger name',
    go: 'Find my flight',
    q: '{first}, are you on this flight?',
    yes: 'Boarding',
    no: 'Not flying',
    count: 'Seats',
    msg: '{{crew}}',
    msgHold: 'Your message…',
    send: 'Confirm boarding',
    yesDone: 'Boarded, {first}! {n|1 seat|{n} seats}',
    noDone: 'Safe travels, {first}.'
  }
};
