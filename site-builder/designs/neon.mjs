// Neon Sign. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'neon',
  name: 'Neon Sign',
  motif: ['#FF4FD8', '#B9ABCF'],  // the two colours that change to match a couple's motif
  keep: ['#17121F', '#1F182B', '#2A2140', '#43345F', '#3A3050'],
  fonts: 'https://fonts.googleapis.com/css2?family=Pacifico&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #17121F; color: #F2EAFB; font-family: 'DM Sans', sans-serif`,
  css: `.nn{color:#3A3050;transition:color .1s}.open .nn{animation:on 1.4s steps(1) forwards;animation-delay:var(--i)}@keyframes on{0%{color:#3A3050}10%{color:#FF4FD8;text-shadow:0 0 12px #FF4FD8,0 0 28px #FF4FD8}15%{color:#3A3050;text-shadow:none}25%,100%{color:#FF4FD8;text-shadow:0 0 12px #FF4FD8,0 0 30px #FF4FD8,0 0 60px #FF4FD8}}@media (prefers-reduced-motion: reduce){.open .nn{color:#FF4FD8;text-shadow:0 0 12px #FF4FD8,0 0 30px #FF4FD8}}`,
  scene: `
<div aria-hidden="true" style="position: absolute; inset: 0; background: repeating-linear-gradient(0deg, transparent 0 34px, rgba(0,0,0,.25) 34px 36px), repeating-linear-gradient(90deg, transparent 0 70px, rgba(0,0,0,.18) 70px 72px)"></div>
<div style="position: absolute; left: 20px; right: 20px; top: 90px; text-align: center">
<p class="nn" style="--i: .1s; margin: 0; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; letter-spacing: .4em">{{INVITED}}</p>
<h1 class="nn" style="--i: .4s; margin: 18px 0 0; font-family: 'Pacifico', cursive; font-weight: 400; font-size: 58px; line-height: 1.3"><span data-fit style="display: block">{{first}}</span>{{#second}}<span data-fit style="display: block">&amp; {{second}}</span>{{/second}}</h1>
<p class="nn" style="--i: .8s; margin: 22px 0 0; font-family: 'DM Sans', sans-serif; font-size: 22px; font-weight: 700; letter-spacing: .12em">{{dateShort}}</p></div>
<div class="rv" data-photo style="--d: 1.6s; position: absolute; left: 50%; top: 430px; width: 150px; height: 150px; margin-left: -75px; border-radius: 50%; border: 3px solid #FF4FD8; background: #2A2140; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 12px; color: #F2EAFB">{{photo}}</div>
<p class="rv" style="--d: 1.8s; position: absolute; left: 20px; right: 20px; top: 600px; margin: 0; text-align: center; font-family: 'DM Sans', sans-serif; font-size: 14px; color: #F2EAFB">{{place}} · Kindly reply by {{deadline}}</p>
`,
  open: { label: 'Flip the switch', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #FF4FD8; color: #17121F; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border-radius: 999px; background: #FF4FD8; color: #17121F; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #FF7BE2; border-radius: 999px; background: #17121F; color: #FF7BE2` },
  invite: worlds['neon'],
  // colours and type for the chat
  chat: {
    bg: '#17121F',
    head: '#1F182B',
    them: '#2A2140',
    ink: '#F2EAFB',
    me: '#FF4FD8',
    meInk: '#17121F',
    accent: '#FF7BE2',
    line: '#43345F',
    mute: '#B9ABCF',
    mono: '#FF7BE2',
    body: "'DM Sans', sans-serif",
    display: "'Pacifico', cursive",
    radius: '999px'
  },
  chatCss: `.who b{line-height:1.6;font-size:20px}header{box-shadow:0 1px 14px #FF4FD8}`
};
