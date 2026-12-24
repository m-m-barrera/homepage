// Coffee order: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'kape',
  name: 'Coffee order',
  pair: 'latte',
  motif: ['#00704A', '#EADBC8'],
  fonts: 'https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#F4ECE4',
    bg: '#F4ECE4',
    ink: '#2E1F16',
    soft: '#74604F',
    body: `'DM Sans', sans-serif`,
    head: `'DM Sans', sans-serif`,
    headSize: '28px',
    line: '#CDB9A5',
    field: '#FFFFFF',
    btn: '#00704A',
    btnInk: '#FFFFFF',
    on: '#00704A',
    onInk: '#FFFFFF',
    off: '#FFFFFF',
    offInk: '#2E1F16',
    err: '#B3261E',
    round: '27px'
  },
  css: `.cup{position:relative;width:170px;margin:0 auto}.cup p{position:absolute;left:40px;right:40px;top:88px;height:58px;display:flex;align-items:center;justify-content:center;font:700 21px/.95 'Caveat',cursive;color:#00704A;overflow:hidden}`,
  hero: `<div style="padding: 36px 24px 0; text-align: center"><div class="cup"><svg width="170" height="215" viewBox="0 0 150 190" aria-hidden="true"><rect x="20" y="10" width="110" height="18" rx="6" fill="#3A2A20"/><path d="M28 28 H122 L110 180 H40Z" fill="#FFFFFF" stroke="#D7C6B5" stroke-width="2"/><rect x="34" y="78" width="82" height="52" rx="4" fill="#EADBC8"/></svg><p aria-hidden="true">{{brief}}</p></div><h1 style="margin: 8px 0 0; font: 700 22px/1.25 'DM Sans', sans-serif">{{names}}</h1><p style="margin: 6px 0 0; font-weight: 700">{{order}}</p><p style="margin: 2px 0 0; font-size: 14px; color: #74604F">Pick up: {{date}} · {{place}}</p></div>`,
  done: `<p style="padding-top: 44px; font-family: 'Caveat', cursive; font-weight: 700; font-size: 50px; line-height: 1.1; color: #00704A"><span data-show="yes">Order up!</span><span data-show="no">See you soon</span></p>`,
  events: {
    order: { wedding: 'One wedding, extra sweet', other: 'One celebration, extra sweet' }
  },
  words: {
    label: 'Name for your cup',
    go: 'Start my order',
    q: '{first}, shall we save you a seat?',
    yes: 'Yes, for here',
    no: 'Not today',
    count: 'How many cups?',
    msg: 'Add a note on the cup',
    msgHold: 'Your message for {{them}}…',
    send: 'Place order',
    yesDone: '{first} ×{n}, see you there!',
    noDone: 'Maybe next time, {first}!'
  }
};
