// Report card: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'report-card',
  name: 'Report card',
  pair: 'calendar',
  card: true,
  motif: ['#2F6B45', '#E8F0E3'],
  keep: ['#C1121F'],
  fonts: 'https://fonts.googleapis.com/css2?family=Patrick+Hand&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#E8F0E3',
    bg: '#E8F0E3',
    ink: '#1F3A2B',
    soft: '#54685A',
    body: `'DM Sans', sans-serif`,
    head: `'Patrick Hand', cursive`,
    headWeight: 400,
    headSize: '34px',
    line: '#8FAD99',
    field: '#FFFFFF',
    btn: '#2F6B45',
    btnInk: '#FFFFFF',
    on: '#2F6B45',
    onInk: '#FFFFFF',
    off: '#FFFFFF',
    offInk: '#1F3A2B',
    err: '#C1121F',
    round: '8px'
  },
  hero: `<div style="margin: 34px 20px 0; padding: 18px; border: 2px solid #2F6B45; border-radius: 8px; background: #FFFFFF"><p style="text-align: center; font-size: 12px; font-weight: 700; letter-spacing: .15em">{{school}}</p><h1 style="margin: 4px 0 12px; text-align: center; font: 400 27px/1.2 'Patrick Hand', cursive">{{names}}</h1><div style="display: flex; justify-content: space-between; align-items: center; padding: 5px 0; border-top: 1px solid #DDE7DF; font-size: 14px"><span>{{s1}}</span><b style="font: 400 20px/1.3 'Patrick Hand', cursive; color: #C1121F">98</b></div><div style="display: flex; justify-content: space-between; align-items: center; padding: 5px 0; border-top: 1px solid #DDE7DF; font-size: 14px"><span>Kilig</span><b style="font: 400 20px/1.3 'Patrick Hand', cursive; color: #C1121F">100</b></div><div style="display: flex; justify-content: space-between; align-items: center; padding: 5px 0; border-top: 1px solid #DDE7DF; font-size: 14px"><span>Cooking</span><b style="font: 400 20px/1.3 'Patrick Hand', cursive; color: #C1121F">85</b></div><div style="display: flex; justify-content: space-between; align-items: center; padding: 5px 0; border-top: 1px solid #DDE7DF; font-size: 14px"><span>{{s4}}</span><b style="font: 400 20px/1.3 'Patrick Hand', cursive; color: #C1121F">Passed</b></div><p style="margin: 10px 0 0; font-size: 13px">{{grad}}: {{date}} · {{place}}</p></div>`,
  done: `<div class="pop" style="margin: 44px auto 0; width: 110px; height: 110px; border-radius: 50%; border: 4px solid #C1121F; display: grid; place-items: center; font: 400 54px/1 'Patrick Hand', cursive; color: #C1121F"><span data-show="yes">A+</span><span data-show="no">OK</span></div>`,
  events: {
    school: { wedding: 'PAARALANG PAG-IBIG · CARD', other: 'PAARALANG MASAYA · CARD' },
    s1: { wedding: 'Patience', other: 'Attendance' },
    s4: { wedding: 'Forever', other: 'Party planning' },
    grad: { wedding: 'Graduation (wedding)', other: 'Program' }
  },
  words: {
    label: 'Classmate’s name',
    go: 'Get my card',
    q: '{first}, present on {{monthDay}}?',
    yes: 'Present!',
    no: 'Absent, with excuse letter',
    count: 'Classmates in your group',
    msg: 'Write in the slam book',
    msgHold: 'Favorite memory, advice, anything…',
    send: 'Pass to teacher',
    yesDone: 'Marked present, {first}! Group of {n}.',
    noDone: 'Excused, {first}. We’ll miss you!'
  }
};
