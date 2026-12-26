// Mixtape: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'cassette',
  name: 'Mixtape',
  pair: 'retro',
  card: true,
  wide: true,
  motif: ['#E85D3A', '#F7D774'],
  fonts: 'https://fonts.googleapis.com/css2?family=Permanent+Marker&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#F2E6D0',
    bg: '#F2E6D0',
    ink: '#3D2B1F',
    soft: '#6B5A4C',
    body: `'DM Sans', sans-serif`,
    head: `'Permanent Marker', cursive`,
    headWeight: 400,
    headSize: '30px',
    line: '#3D2B1F',
    field: '#FFF8EC',
    btn: '#C2411F',
    btnInk: '#FFFFFF',
    on: '#3D2B1F',
    onInk: '#F7D774',
    off: '#FFF8EC',
    offInk: '#3D2B1F',
    err: '#B3261E',
    round: '12px'
  },
  css: '.reel{animation:spin 3s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}.form .st h2{text-align:center}.form .note{text-align:center}',
  hero: `<div style="padding: 34px 24px 0; text-align: center"><p style="margin: 0 0 16px; font-size: 12px; font-weight: 700; letter-spacing: .25em; color: #B43A19">{{mix}}</p><div style="position: relative; max-width: 300px; height: 190px; margin: 0 auto; border-radius: 14px; background: #2F2A2A; box-shadow: 0 12px 26px rgba(0,0,0,.25)">
<div style="position: absolute; left: 16px; right: 16px; top: 14px; height: 104px; border-radius: 8px; background: linear-gradient(#F7D774 0 38%, #E85D3A 38% 52%, #F7EEDB 52%); padding: 7px 12px"><p style="font-family: 'Permanent Marker', cursive; font-size: 17px; line-height: 1.35; color: #2F2A2A; height: 46px; display: grid; align-items: center; margin: -5px 0 0; text-align: center; text-wrap: balance">{{names}}</p></div>
<div style="position: absolute; left: 66px; right: 66px; top: 74px; height: 40px; border-radius: 20px; background: #1C1818; display: flex; justify-content: space-between; align-items: center; padding: 0 10px"><svg class="reel" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="12" fill="#F7EEDB"/><g fill="#1C1818"><rect x="12" y="3" width="2" height="7"/><rect x="12" y="16" width="2" height="7"/><rect x="3" y="12" width="7" height="2"/><rect x="16" y="12" width="7" height="2"/></g></svg><svg class="reel" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="12" fill="#F7EEDB"/><g fill="#1C1818"><rect x="12" y="3" width="2" height="7"/><rect x="12" y="16" width="2" height="7"/><rect x="3" y="12" width="7" height="2"/><rect x="16" y="12" width="7" height="2"/></g></svg></div>
<div style="position: absolute; left: 60px; right: 60px; bottom: 0; height: 44px; border-radius: 8px 8px 0 0; background: #3F3838"></div></div><h1 style="margin: 22px 0 0; font-family: 'Permanent Marker', cursive; font-weight: 400; font-size: 34px; line-height: 1.1">You’re on our guest list.</h1><p style="margin: 8px 0 0; color: #6B5A4C">{{date}} · {{place}}</p></div>`,
  ask: `<div style="padding: 34px 24px 0"><div style="position: relative; max-width: 300px; height: 190px; margin: 0 auto; border-radius: 14px; background: #2F2A2A; box-shadow: 0 12px 26px rgba(0,0,0,.25)">
<div style="position: absolute; left: 16px; right: 16px; top: 14px; height: 104px; border-radius: 8px; background: linear-gradient(#F7D774 0 38%, #E85D3A 38% 52%, #F7EEDB 52%); padding: 7px 12px"><p style="font-family: 'Permanent Marker', cursive; font-size: 17px; line-height: 1.35; color: #2F2A2A; height: 46px; display: grid; align-items: center; margin: -5px 0 0; text-align: center; text-wrap: balance" data-t="Side A: {first}"></p></div>
<div style="position: absolute; left: 66px; right: 66px; top: 74px; height: 40px; border-radius: 20px; background: #1C1818; display: flex; justify-content: space-between; align-items: center; padding: 0 10px"><svg class="reel" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="12" fill="#F7EEDB"/><g fill="#1C1818"><rect x="12" y="3" width="2" height="7"/><rect x="12" y="16" width="2" height="7"/><rect x="3" y="12" width="7" height="2"/><rect x="16" y="12" width="7" height="2"/></g></svg><svg class="reel" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="12" fill="#F7EEDB"/><g fill="#1C1818"><rect x="12" y="3" width="2" height="7"/><rect x="12" y="16" width="2" height="7"/><rect x="3" y="12" width="7" height="2"/><rect x="16" y="12" width="7" height="2"/></g></svg></div>
<div style="position: absolute; left: 60px; right: 60px; bottom: 0; height: 44px; border-radius: 8px 8px 0 0; background: #3F3838"></div></div></div>`,
  done: `<div style="padding: 40px 24px 0"><div style="position: relative; max-width: 300px; height: 190px; margin: 0 auto; border-radius: 14px; background: #2F2A2A; box-shadow: 0 12px 26px rgba(0,0,0,.25)">
<div style="position: absolute; left: 16px; right: 16px; top: 14px; height: 104px; border-radius: 8px; background: linear-gradient(#F7D774 0 38%, #E85D3A 38% 52%, #F7EEDB 52%); padding: 7px 12px"><p style="font-family: 'Permanent Marker', cursive; font-size: 17px; line-height: 1.35; color: #2F2A2A; height: 46px; display: grid; align-items: center; margin: -5px 0 0; text-align: center; text-wrap: balance" data-t="Side A: {first}"></p></div>
<div style="position: absolute; left: 66px; right: 66px; top: 74px; height: 40px; border-radius: 20px; background: #1C1818; display: flex; justify-content: space-between; align-items: center; padding: 0 10px"><svg class="reel" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="12" fill="#F7EEDB"/><g fill="#1C1818"><rect x="12" y="3" width="2" height="7"/><rect x="12" y="16" width="2" height="7"/><rect x="3" y="12" width="7" height="2"/><rect x="16" y="12" width="7" height="2"/></g></svg><svg class="reel" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="12" fill="#F7EEDB"/><g fill="#1C1818"><rect x="12" y="3" width="2" height="7"/><rect x="12" y="16" width="2" height="7"/><rect x="3" y="12" width="7" height="2"/><rect x="16" y="12" width="7" height="2"/></g></svg></div>
<div style="position: absolute; left: 60px; right: 60px; bottom: 0; height: 44px; border-radius: 8px 8px 0 0; background: #3F3838"></div></div></div>`,
  events: {
    mix: { wedding: 'A MIXTAPE FOR OUR WEDDING', other: 'A MIXTAPE FOR OUR BIG DAY' }
  },
  words: {
    go: 'Press play',
    q: 'Are you in, {first}?',
    yes: 'Play · I’m in',
    no: 'Stop · Can’t go',
    count: 'How many dancers?',
    next: 'Next track',
    msg: 'Liner notes',
    msgHold: 'A message for {{them}}',
    song: 'Pick a sound for the playlist',
    send: 'Record my RSVP',
    back: 'Rewind',
    yesDone: 'See you on the dance floor, {first}!',
    noDone: 'We’ll play one for you, {first}.'
  }
};
