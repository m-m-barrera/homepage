// Raffle ticket: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'raffle',
  name: 'Raffle ticket',
  pair: 'fireworks',
  card: true,
  motif: ['#D62828', '#F7B32B'],
  fonts: 'https://fonts.googleapis.com/css2?family=Rubik+Mono+One&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#FFF2D9',
    bg: '#FFF2D9',
    ink: '#2B1D14',
    soft: '#7A6655',
    body: `'DM Sans', sans-serif`,
    head: `'Rubik Mono One', sans-serif`,
    headWeight: 400,
    headSize: '22px',
    line: '#2B1D14',
    field: '#FFFFFF',
    btn: '#C72020',
    btnInk: '#FFFFFF',
    on: '#C72020',
    onInk: '#FFFFFF',
    off: '#FFFFFF',
    offInk: '#2B1D14',
    err: '#B3261E',
    round: '8px'
  },
  hero: `<div style="margin: 34px 24px 0; display: flex; border: 3px solid #2B1D14; border-radius: 10px; background: #F7B32B"><div style="flex: 1; min-width: 0; padding: 18px; border-right: 3px dashed #2B1D14"><p style="font-size: 11px; font-weight: 700; letter-spacing: .2em">GRAND PRIZE</p><p style="margin: 6px 0 0; font-family: 'Rubik Mono One', sans-serif; font-size: 21px; line-height: 1.15">{{prize}}</p><h1 style="margin: 10px 0 0; font: 700 15px/1.35 'DM Sans', sans-serif">{{names}}</h1><p style="font-size: 13px; font-weight: 700">{{date}} · {{place}}</p></div><div style="width: 62px; display: grid; place-items: center; writing-mode: vertical-rl; font-family: 'Rubik Mono One', sans-serif; font-size: 15px">No. {{code}}</div></div>`,
  done: `<div class="pop" style="margin: 44px auto 0; width: 160px; padding: 16px; border: 3px solid #2B1D14; border-radius: 10px; background: #F7B32B; font-family: 'Rubik Mono One', sans-serif; font-size: 18px"><span data-show="yes">WINNER!</span><span data-show="no">NEXT DRAW</span></div>`,
  events: {
    prize: { wedding: 'A SEAT AT OUR WEDDING', other: 'A SEAT AT OUR PARTY' }
  },
  words: {
    label: 'Write your name on the stub',
    go: 'Enter the draw',
    q: '{first}, you’re a winner! Claiming your prize?',
    yes: 'Claim my seat',
    no: 'Pass it on',
    count: 'How many winners?',
    msg: 'Winner’s speech for {{them}}',
    msgHold: 'Say a few words…',
    send: 'Submit my ticket',
    yesDone: 'Prize claimed: {n|1 seat|{n} seats}, {first}!',
    noDone: 'Thanks for joining the draw, {first}.'
  }
};
