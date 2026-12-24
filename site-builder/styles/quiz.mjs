// Couple trivia: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'quiz',
  name: 'Couple trivia',
  pair: 'puzzle',
  wide: true,
  motif: ['#5B5BD6', '#F7C6D9'],
  fonts: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#E9EEFF',
    bg: '#E9EEFF',
    ink: '#1F2A44',
    soft: '#56607A',
    body: `'DM Sans', sans-serif`,
    head: `'Fredoka', sans-serif`,
    headSize: '30px',
    line: '#1F2A44',
    field: '#FFFFFF',
    btn: '#5B5BD6',
    btnInk: '#FFFFFF',
    btnShadow: '0 5px 0 #1F2A44',
    on: '#5B5BD6',
    onInk: '#FFFFFF',
    off: '#FFFFFF',
    offInk: '#1F2A44',
    optLine: '2px solid #1F2A44',
    err: '#B3261E',
    round: '14px'
  },
  css: `.verdict.ok{color:#17704A}.verdict.no{color:#B52249}.form .eyebrow{color:#5050C4}.face{width:120px;height:120px;border-radius:50%;border:4px solid #FFFFFF;display:grid;place-items:center;font:700 44px/1 'Fredoka',sans-serif}.face+.face{margin-left:-18px}`,
  hero: `<div style="padding: 34px 24px 0; text-align: center"><div aria-hidden="true" style="display: flex; justify-content: center"><div class="face" style="background: #C9D3F5">{{initial1}}</div>{{#second}}<div class="face" style="background: #F7C6D9">{{initial2}}</div>{{/second}}</div><p style="margin: 22px 0 0; font-size: 12px; font-weight: 700; letter-spacing: .25em; color: #5050C4">QUIZ TIME · RSVP INSIDE</p><h1 style="margin: 8px 0 0; font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: 36px; line-height: 1.08">How well do you know {{names}}?</h1><p style="margin: 10px 0 0; color: #56607A">{{date}} · {{place}}</p></div>`,
  done: `<div class="pop" style="width: 140px; height: 140px; margin: 44px auto 0; border-radius: 50%; background: #5B5BD6; color: #FFFFFF; display: grid; place-items: center; font: 700 22px/1.3 'Fredoka', sans-serif; box-shadow: 0 6px 0 #1F2A44"><span data-show="yes">RSVP<br>DONE</span><span data-show="no">REPLY<br>IN</span></div>`,
  events: {
    advice: { wedding: 'Any words of wisdom for the newlyweds?', other: 'Any words for {{them}}?' },
    hold: { wedding: 'Your best marriage advice', other: 'Your message…' }
  },
  words: {
    label: 'Player name',
    go: 'Start',
    trivia: 'Question 1 of 1',
    q: 'Are you coming, {first}?',
    yes: 'Yes, I’m in!',
    no: 'Can’t make it',
    count: 'Team size',
    next: 'Next',
    msg: '{{advice}}',
    msgHold: '{{hold}}',
    send: 'Submit my answers',
    yesDone: 'Game on, {first}! Team of {n} confirmed.',
    noDone: 'Thanks for playing, {first}!'
  }
};
