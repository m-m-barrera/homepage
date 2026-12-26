// Ring box. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-engagement',
  name: 'Ring box',
  motif: ['#8E2436', '#E2C072'],  // the two colours that change to match a client's motif
  events: {
    YES: { other: 'We said yes!', wedding: 'We said yes!', anniversary: 'Still saying yes', debut: 'You’re invited!', birthday: 'You’re invited!', binyag: 'You’re invited!', company: 'You’re invited!' },
    ASK: { other: 'There was a question…', wedding: 'There was a question…', anniversary: 'It started with a question…', debut: 'A little something shines…', birthday: 'A little something shines…', binyag: 'A little something shines…', company: 'A little something shines…' }
  },
  fonts: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;1,500&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: radial-gradient(circle at 50% 35%, #2B3D35 0%, #142019 75%); color: #F3EADB; font-family: 'DM Sans', sans-serif`,
  css: `.lidb{transform-origin:bottom center;transition:transform .8s cubic-bezier(.3,1.3,.5,1) .1s}.open .lidb{transform:rotateX(-110deg)}.ring{opacity:0;transform:translateY(20px) scale(.8);transition:all .7s cubic-bezier(.3,1.4,.5,1) .6s}.open .ring{opacity:1;transform:none}@keyframes sp{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:1;transform:scale(1)}}.sp{opacity:0}.open .sp{animation:sp 1.6s ease-in-out infinite;animation-delay:var(--i)}`,
  scene: `
<div style="position: absolute; left: 50%; top: 90px; width: 200px; height: 200px; margin-left: -100px; perspective: 700px">
<div style="position: absolute; left: 0; right: 0; bottom: 0; height: 100px; border-radius: 12px; background: #7A1E2E; box-shadow: 0 16px 30px rgba(0,0,0,.4)"><div style="position: absolute; inset: 10px; border-radius: 8px; background: #3A0E16"></div></div>
<svg class="ring" aria-hidden="true" style="position: absolute; left: 50%; top: 30px; margin-left: -45px" width="90" height="110" viewBox="0 0 90 110"><path d="M45 6 L62 26 L45 44 L28 26Z" fill="#E6F4FF" stroke="#BFD9EE" stroke-width="2"/><circle cx="45" cy="76" r="28" fill="none" stroke="#E2C072" stroke-width="7"/></svg>
<svg class="sp" style="--i: 0.0s; position: absolute; left: 40px; top: 20px" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 0 L11 7 L18 9 L11 11 L9 18 L7 11 L0 9 L7 7Z" fill="#FFF6D6"/></svg><svg class="sp" style="--i: 0.4s; position: absolute; left: 140px; top: 10px" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 0 L11 7 L18 9 L11 11 L9 18 L7 11 L0 9 L7 7Z" fill="#FFF6D6"/></svg><svg class="sp" style="--i: 0.8s; position: absolute; left: 160px; top: 70px" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 0 L11 7 L18 9 L11 11 L9 18 L7 11 L0 9 L7 7Z" fill="#FFF6D6"/></svg><svg class="sp" style="--i: 1.2s; position: absolute; left: 20px; top: 80px" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 0 L11 7 L18 9 L11 11 L9 18 L7 11 L0 9 L7 7Z" fill="#FFF6D6"/></svg>
<div class="lidb" style="position: absolute; left: 0; right: 0; top: 0; height: 100px; border-radius: 12px 12px 4px 4px; background: #8E2436; box-shadow: inset 0 -6px 0 rgba(0,0,0,.2)"></div></div>
<p class="cover" style="position: absolute; left: 0; right: 0; top: 380px; margin: 0; text-align: center; font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 30px">{{ASK}}</p>
<div style="position: absolute; left: 20px; right: 20px; top: 318px; text-align: center">
<p class="rv" style="--d: 1.2s; margin: 0; font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 46px; line-height: 1">{{YES}}</p>
<div class="rv" data-photo style="--d: 1.4s; width: 230px; height: 140px; margin: 16px auto 0; border: 1px solid #E2C072; background: #24352D; display: flex; align-items: center; justify-content: center">{{photo}}</div>
<p class="rv" style="--d: 1.6s; margin: 16px 0 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #E2C072">{{INVITED}}</p>
<h1 data-fit class="rv" style="--d: 1.7s; margin: 4px 0 0; font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 34px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 1.8s; margin: 8px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 1.9s; margin: 4px 0 0; font-size: 14px">{{place}} · Reply by {{deadline}}</p></div>
`,
  open: { label: 'Open the box', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #E2C072; color: #142019; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #E2C072; color: #142019; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #E2C072; border-radius: 999px; background: transparent; color: #E2C072` },
  invite: worlds['event-engagement'],
  // colours and type for the chat
  chat: {
    bg: '#142019',
    head: '#1C2C23',
    them: '#24352D',
    ink: '#F3EADB',
    me: '#E2C072',
    meInk: '#142019',
    accent: '#E2C072',
    line: '#3B5145',
    mute: '#C9D3CC',
    mono: '#E2C072',
    body: "'DM Sans', sans-serif",
    display: "'Cormorant Garamond', serif",
    radius: '18px'
  },
  chatCss: `.who b{font-size:22px}`
};
