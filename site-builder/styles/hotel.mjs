// Hotel key card: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'hotel',
  name: 'Hotel key card',
  pair: 'destination',
  card: true,
  motif: ['#2F4148', '#C8A96A'],
  fonts: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,500&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#1E2A2F',
    bg: '#1E2A2F',
    ink: '#F2EDE4',
    soft: '#AFB8B6',
    body: `'DM Sans', sans-serif`,
    head: `'Cormorant Garamond', serif`,
    headSize: '34px',
    line: '#64767D',
    field: '#27363C',
    btn: '#C8A96A',
    btnInk: '#1E2A2F',
    on: '#C8A96A',
    onInk: '#1E2A2F',
    off: '#27363C',
    offInk: '#F2EDE4',
    err: '#FFA79B',
    round: '8px'
  },
  hero: `<div style="margin: 40px 24px 0; min-height: 210px; border-radius: 16px; background: linear-gradient(135deg, #2F4148, #16201F); box-shadow: 0 16px 30px rgba(0,0,0,.4); padding: 22px; display: flex; flex-direction: column; justify-content: space-between; gap: 20px"><div><p style="font-family: 'Cormorant Garamond', serif; font-size: 26px; line-height: 1.2; color: #C8A96A">{{hotel}}</p><h1 style="margin: 4px 0 0; font: 500 14px/1.4 'DM Sans', sans-serif; letter-spacing: .2em; color: #D5DBD9">{{NAMES}}</h1></div><div style="display: flex; justify-content: space-between; align-items: flex-end"><span style="width: 46px; height: 34px; border-radius: 6px; background: #C8A96A"></span><span style="font-family: 'Cormorant Garamond', serif; font-size: 44px; line-height: 1">{{room}}</span></div></div><p style="margin: 16px 24px 0; text-align: center; font-size: 14px; color: #AFB8B6">Check-in: {{date}} · {{place}}</p>`,
  done: `<p style="padding-top: 44px; font-family: 'Cormorant Garamond', serif; font-size: 60px; line-height: 1.1; color: #C8A96A">{{room}}</p>`,
  events: {
    hotel: { wedding: 'Hotel Forever', other: 'Hotel Celebration' }
  },
  words: {
    label: 'Guest name for the reservation',
    go: 'Check in',
    q: 'Welcome, {first}. Shall we confirm your stay?',
    yes: 'Confirm my reservation',
    no: 'Cancel, with regrets',
    count: 'Guests in your party',
    msg: 'A note for the front desk',
    msgHold: 'Any message for {{them}}…',
    send: 'Complete check-in',
    yesDone: 'You’re checked in, {first}. Party of {n}.',
    noDone: 'We hope to host you soon, {first}.'
  }
};
