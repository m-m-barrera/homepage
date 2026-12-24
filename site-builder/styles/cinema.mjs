// Movie premiere: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'cinema',
  name: 'Movie premiere',
  pair: 'theatre',
  motif: ['#3A3550', '#F2C14E'],
  fonts: 'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#120F1A',
    bg: '#120F1A',
    ink: '#F4EEE2',
    soft: '#CFC8E0',
    body: `'DM Sans', sans-serif`,
    head: `'Bebas Neue', sans-serif`,
    headWeight: 400,
    headSize: '44px',
    line: '#5A5478',
    field: '#1D1A2A',
    btn: '#F2C14E',
    btnInk: '#120F1A',
    on: '#F2C14E',
    onInk: '#120F1A',
    off: '#1D1A2A',
    offInk: '#F4EEE2',
    err: '#FF9C8F',
    round: '10px'
  },
  css: `.bulbs{display:flex;justify-content:center;gap:10px}.bulb{width:8px;height:8px;border-radius:50%;background:#F2C14E;animation:bl 1.4s steps(2) infinite}@keyframes bl{50%{opacity:.3}}
.stub{position:relative;margin:50px 24px 0;padding:26px 22px;border-radius:12px;background:#F4E9D2;color:#120F1A}.stub::before,.stub::after{content:'';position:absolute;top:50%;width:24px;height:24px;margin-top:-12px;border-radius:50%;background:#120F1A}.stub::before{left:-12px}.stub::after{right:-12px}`,
  hero: `<div style="padding: 30px 24px 0; text-align: center"><div class="bulbs" aria-hidden="true"><i class="bulb" style="animation-delay: -0.0s"></i><i class="bulb" style="animation-delay: -0.2s"></i><i class="bulb" style="animation-delay: -0.4s"></i><i class="bulb" style="animation-delay: -0.6s"></i><i class="bulb" style="animation-delay: -0.8s"></i><i class="bulb" style="animation-delay: -1.0s"></i><i class="bulb" style="animation-delay: -1.2s"></i><i class="bulb" style="animation-delay: -1.4s"></i><i class="bulb" style="animation-delay: -1.6s"></i><i class="bulb" style="animation-delay: -1.8s"></i><i class="bulb" style="animation-delay: -2.0s"></i><i class="bulb" style="animation-delay: -2.2s"></i></div><p style="margin: 16px 0 0; font-family: 'Bebas Neue', sans-serif; font-size: 22px; letter-spacing: .3em; color: #F2C14E">NOW SHOWING</p>
<div style="margin: 14px auto 0; width: 250px; padding: 10px 10px 14px; background: #F4E9D2; border-radius: 4px"><div class="ph" data-photo style="background: #3A3550; height: 250px; color: #CFC8E0">{{photo}}</div><h1 style="margin: 12px 0 0; font-family: 'Bebas Neue', sans-serif; font-weight: 400; font-size: 30px; line-height: 1; color: #120F1A">{{NAMES}}</h1><p style="margin: 4px 0 0; font-size: 11px; font-weight: 700; letter-spacing: .14em; color: #6B6158">{{EVENT}} · {{dateShort}} · {{PLACE}}</p></div></div>`,
  done: `<div class="stub"><p style="font-size: 11px; font-weight: 700; letter-spacing: .2em; color: #6B6158">{{NAMES}}</p><div data-show="yes"><p style="margin: 6px 0 0; font-family: 'Bebas Neue', sans-serif; font-size: 58px; line-height: 1" data-t="ADMIT {n}"></p><p data-t="Reserved for {name}"></p></div><div data-show="no"><p style="margin: 6px 0 0; font-family: 'Bebas Neue', sans-serif; font-size: 40px; line-height: 1" data-t="WE’LL MISS YOU, {FIRST}"></p></div></div>`,
  words: {
    label: 'Name on your booking',
    go: 'Find my ticket',
    q: 'Hi {first}! Will you make the premiere?',
    yes: 'I’ll be there',
    no: 'Can’t make it',
    count: 'How many seats?',
    msg: 'Leave a review for {{them}}',
    msgHold: '★★★★★ Can’t wait for this one!',
    send: 'Confirm booking',
    yesDone: 'See you at the premiere!',
    noDone: 'Thank you for telling us.'
  }
};
