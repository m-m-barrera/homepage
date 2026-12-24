// Kraft scrapbook: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'scrapbook',
  name: 'Kraft scrapbook',
  pair: 'kraft',
  motif: ['#CBB08B', '#F7E27A'],
  fonts: 'https://fonts.googleapis.com/css2?family=Permanent+Marker&family=Caveat:wght@700&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#CBB08B',
    bg: '#CBB08B',
    ink: '#2E241B',
    soft: '#4A3B2C',
    body: `'DM Sans', sans-serif`,
    head: `'Permanent Marker', cursive`,
    headWeight: 400,
    headSize: '30px',
    line: '#6F5840',
    field: '#F4EAD8',
    btn: '#2E241B',
    btnInk: '#F4EAD8',
    on: '#2E241B',
    onInk: '#F4EAD8',
    off: '#F4EAD8',
    offInk: '#2E241B',
    err: '#7E1410',
    round: '4px'
  },
  hero: `<div style="position: relative; width: 390px; max-width: 100%; margin: 0 auto; height: 330px"><div style="position: absolute; left: 24px; top: 34px; width: 180px; padding: 10px 10px 36px; background: #FFFFFF; transform: rotate(-6deg); box-shadow: 0 6px 14px rgba(0,0,0,.2)"><div class="ph" data-photo style="background: #D9C9B0; height: 165px; ">{{photo}}</div><p style="position: absolute; bottom: 4px; left: 0; right: 0; text-align: center; font: 700 20px/1.3 Caveat, cursive">{{cap1}}</p></div><div style="position: absolute; right: 20px; top: 104px; width: 166px; padding: 10px 10px 36px; background: #FFFFFF; transform: rotate(5deg); box-shadow: 0 6px 14px rgba(0,0,0,.2)"><div aria-hidden="true" style="height: 150px; background: #C7D4C0; display: grid; place-content: center; text-align: center; font: 700 26px/1.1 Caveat, cursive">{{month}}<span style="font-size: 60px; line-height: .9">{{dayNum}}</span></div><p style="position: absolute; bottom: 4px; left: 0; right: 0; text-align: center; font: 700 20px/1.3 Caveat, cursive">{{cap2}}</p></div></div><div style="padding: 0 24px"><h1 style="display: inline-block; padding: 10px 14px; background: #F7E27A; transform: rotate(-2deg); font: 400 22px/1.25 'Permanent Marker', cursive">{{names}}<span style="display: block; font-size: 15px">{{date}} · {{place}}</span></h1></div>`,
  done: `<div style="padding: 44px 24px 0"><div class="pop" style="display: inline-block; padding: 10px 16px; background: #F7E27A; transform: rotate(-3deg); font: 400 26px/1.3 'Permanent Marker', cursive"><span data-show="yes">You’re in the book!</span><span data-show="no">With love, from afar</span></div></div>`,
  events: {
    cap1: { wedding: 'the two of us', other: 'our favorite day' },
    cap2: { wedding: 'she said yes', other: 'save the date' }
  },
  words: {
    label: 'Sign the scrapbook',
    go: 'Turn the page',
    q: 'Next page: you, {first}?',
    yes: 'Put me in the book',
    no: 'Sending love from afar',
    count: 'People in your photo',
    msg: 'Write on the page',
    msgHold: 'A memory or a wish…',
    send: 'Glue it in',
    yesDone: 'See you, {first}! ({n|just you|{n} of you})',
    noDone: 'Thank you for the love, {first}.'
  }
};
