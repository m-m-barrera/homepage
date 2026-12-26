// Love Rail ticket: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'train',
  name: 'Love Rail ticket',
  pair: 'jeepney',
  card: true,
  motif: ['#7B2CBF', '#EEF2F6'],
  fonts: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#EEF2F6',
    bg: '#EEF2F6',
    ink: '#14213D',
    soft: '#5B6670',
    body: `'DM Sans', sans-serif`,
    head: `'Space Grotesk', sans-serif`,
    headSize: '32px',
    line: '#A3AFC0',
    field: '#FFFFFF',
    btn: '#7B2CBF',
    btnInk: '#FFFFFF',
    on: '#7B2CBF',
    onInk: '#FFFFFF',
    off: '#FFFFFF',
    offInk: '#14213D',
    err: '#B3261E',
    round: '10px'
  },
  hero: `<div style="margin: 34px 20px 0; border-radius: 18px; overflow: hidden; background: #FFFFFF; box-shadow: 0 10px 24px rgba(20,33,61,.12)"><div style="padding: 14px 18px; background: #7B2CBF; color: #FFFFFF; display: flex; justify-content: space-between; font-weight: 700"><span>{{rail}}</span><span>Line 1</span></div><div style="padding: 18px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; font-family: 'Space Grotesk', sans-serif;"><div><p style="font-size: 12px; color: #5B6670">FROM</p><p style="font-size: 24px; line-height: 1.2; font-weight: 700">{{from}}</p></div><span style="font-size: 22px" aria-hidden="true">→</span><div style="text-align: right"><p style="font-size: 12px; color: #5B6670">TO</p><p style="font-size: 24px; line-height: 1.2; font-weight: 700">{{to}}</p></div></div><div style="padding: 0 18px 18px"><h1 style="font-family: 'Space Grotesk', sans-serif; font-size: 20px; line-height: 1.25">{{names}}</h1><p style="margin: 2px 0 0; font-size: 13px">{{dateShort}} · {{place}} Stn.</p></div></div>`,
  done: '<div class="pop" style="margin: 44px auto 0; width: 170px; padding: 14px; border-radius: 12px; background: #7B2CBF; color: #FFFFFF; font-weight: 700"><span data-show="yes">TAP IN · BEEP!</span><span data-show="no">NEXT TRAIN</span></div>',
  events: {
    rail: { wedding: 'LOVE RAIL TRANSIT', other: 'PARTY RAIL TRANSIT' },
    from: { wedding: 'Single', debut: '17', other: 'Home' },
    to: { wedding: 'Forever', debut: '18', other: 'Party' },
    ride: { wedding: 'Boarding the love train, {first}?', other: 'Boarding the party train, {first}?' }
  },
  words: {
    label: 'Passenger name',
    go: 'Tap in',
    q: '{{ride}}',
    yes: 'All aboard!',
    no: 'Next train na lang',
    count: 'Passengers',
    msg: 'Message for the conductors',
    msgHold: 'A note for {{them}}…',
    send: 'Confirm my ride',
    yesDone: 'Seat reserved, {first}! {n|1 passenger|{n} passengers}',
    noDone: 'We’ll save you a seat next time, {first}.'
  }
};
