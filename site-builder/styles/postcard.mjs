// Reply postcard: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'postcard',
  name: 'Reply postcard',
  pair: 'kraft',
  card: true,
  motif: ['#1D4E89', '#C8102E'],
  fonts: 'https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=Abril+Fatface&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#DCE6E8',
    bg: '#DCE6E8',
    ink: '#1E2A36',
    soft: '#4C6172',
    body: `'DM Sans', sans-serif`,
    head: `'Caveat', cursive`,
    headSize: '34px',
    line: '#1D4E89',
    field: '#FFFDF7',
    fieldInk: '#1D4E89',
    btn: '#1D4E89',
    btnInk: '#FFFFFF',
    on: '#1D4E89',
    onInk: '#FFFFFF',
    off: '#FFFDF7',
    offInk: '#1D4E89',
    optFont: `'Caveat', cursive`,
    err: '#B3122E',
    round: '8px'
  },
  css: `.form .fi{font:500 24px/1.3 'Caveat',cursive}.form .opt{font-size:21px}.form .yn .opt{font-size:25px}.form h2{color:#1D4E89}`,
  hero: `<div style="margin: 28px 20px 0; background: repeating-linear-gradient(135deg, #C8102E 0 12px, #FFFFFF 12px 24px, #1D4E89 24px 36px, #FFFFFF 36px 48px); padding: 8px; border-radius: 6px"><div style="position: relative; padding: 20px; border-radius: 2px; background: #FFFDF7"><div class="ph" data-photo style="background: #B9CBD6; height: 220px; border-radius: 2px">{{photo}}</div><p style="margin: 14px 0 0; font-family: 'Abril Fatface', serif; font-size: 32px; line-height: 1.05; color: #C8102E">Greetings from<br>{{place}}!</p><h1 style="margin: 8px 0 0; font-family: Caveat, cursive; color: #1D4E89; font-weight: 500; font-size: 26px; line-height: 1.15">{{news}} · {{date}}</h1></div></div>`,
  ask: '<div style="margin: 28px 20px 0; background: repeating-linear-gradient(135deg, #C8102E 0 12px, #FFFFFF 12px 24px, #1D4E89 24px 36px, #FFFFFF 36px 48px); padding: 8px; border-radius: 6px"><div style="position: relative; padding: 20px; border-radius: 2px; background: #FFFDF7"><div aria-hidden="true" style="float: right; width: 62px; height: 74px; margin: -6px -6px 6px 10px; padding: 4px; background: #FFFFFF; outline: 2px dashed #C8102E; outline-offset: -2px"><div style="height: 100%; background: #F3B23A; display: grid; place-items: center; font-family: Caveat, cursive; color: #1D4E89; font-weight: 700; font-size: 18px">{{monogram}}</div></div><p style="font-family: Caveat, cursive; color: #1D4E89; font-size: 30px; line-height: 1.15">Dear {{names}},</p><p style="margin: 12px 0 0; font-family: Caveat, cursive; color: #1D4E89; font-size: 24px" data-t="{name}"></p></div></div>',
  done: '<div style="margin: 28px 20px 0; background: repeating-linear-gradient(135deg, #C8102E 0 12px, #FFFFFF 12px 24px, #1D4E89 24px 36px, #FFFFFF 36px 48px); padding: 8px; border-radius: 6px"><div style="position: relative; padding: 20px; border-radius: 2px; background: #FFFDF7"><div class="pop" style="width: 150px; height: 150px; margin: 6px auto; border: 4px solid #C8102E; border-radius: 50%; transform: rotate(-12deg); display: grid; place-content: center; text-align: center; color: #C8102E; font-weight: 700; font-size: 13px; letter-spacing: .1em">RECEIVED<br><span style="font-size: 22px">{{dayMon}}</span>{{year}}</div></div></div>',
  events: {
    news: { wedding: '{{names}} are getting married', other: '{{names}} · {{event}}' }
  },
  words: {
    label: 'Who’s writing back?',
    go: 'Turn the card over',
    q: '',
    yes: 'joyfully accepts',
    no: 'regretfully declines',
    count: 'Number attending',
    next: 'Next',
    msg: 'P.S. A note for {{them}}:',
    msgHold: 'Write something sweet…',
    send: 'Drop it in the mailbox',
    pick: 'Tick one box, please.',
    yesDone: 'See you in {{place}}, {first}! ({n} attending)',
    noDone: 'Thank you for writing back, {first}.'
  }
};
