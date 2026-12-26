// Neon 21. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-neon-21st',
  name: 'Neon 21',
  motif: ['#39FF88', '#7FD9FF'],  // the two colours that change to match a client's motif
  keep: ['#0F1020', '#171930', '#1E2140', '#28304A', '#EAF6FF'],
  fonts: 'https://fonts.googleapis.com/css2?family=Monoton&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #0F1020; color: #EAF6FF; font-family: 'DM Sans', sans-serif`,
  css: `.nn{color:#28304A;transition:color .1s}.open .nn{animation:on 1.4s steps(1) forwards;animation-delay:var(--i)}@keyframes on{0%{color:#28304A}10%{color:#39FF88;text-shadow:0 0 12px #39FF88,0 0 28px #39FF88}15%{color:#28304A;text-shadow:none}25%,100%{color:#39FF88;text-shadow:0 0 12px #39FF88,0 0 30px #39FF88,0 0 60px #39FF88}}@media (prefers-reduced-motion: reduce){.open .nn{color:#39FF88;text-shadow:0 0 12px #39FF88}}`,
  scene: `
<div aria-hidden="true" style="position: absolute; inset: 0; background: repeating-linear-gradient(0deg, transparent 0 34px, rgba(0,0,0,.25) 34px 36px), repeating-linear-gradient(90deg, transparent 0 70px, rgba(0,0,0,.18) 70px 72px)"></div>
<div style="position: absolute; left: 20px; right: 20px; top: 84px; text-align: center">
<h1 data-fit class="nn" style="--i: .1s; margin: 0; font-family: 'DM Sans', sans-serif; font-size: 20px; font-weight: 700; letter-spacing: .22em">{{#turning}}{{NAMES}} {{#second}}ARE{{/second}}{{^second}}IS{{/second}}{{/turning}}{{^turning}}{{INVITED}}{{/turning}}</h1>
<p class="nn" style="--i: .4s; margin: 20px 0 0; font-family: 'Monoton', cursive; font-size: 62px; line-height: 1.15">{{#turning}}<span data-fit style="display: block">{{AGE1}}</span><span data-fit style="display: block">{{AGE2}}</span>{{/turning}}{{^turning}}<span data-fit style="display: block">{{FIRST}}</span>{{#second}}<span data-fit style="display: block">&amp; {{SECOND}}</span>{{/second}}{{/turning}}</p>
<p class="nn" style="--i: .8s; margin: 22px 0 0; font-size: 22px; font-weight: 700; letter-spacing: .12em">{{dateShort}}</p></div>
<div class="rv" data-photo style="--d: 1.6s; position: absolute; left: 50%; top: 390px; width: 170px; height: 170px; margin-left: -88px; border-radius: 50%; border: 3px solid #39FF88; background: #1E2140; display: flex; align-items: center; justify-content: center">{{photo}}</div>
<div style="position: absolute; left: 20px; right: 20px; top: 588px; text-align: center"><p class="rv" style="--d: 1.8s; margin: 0; font-size: 16px; font-weight: 700">{{weekday}} · {{place}}</p>
<p class="rv" style="--d: 1.9s; margin: 6px 0 0; font-size: 14px; color: #AAB4CF">Kindly reply by {{deadline}}</p></div>
`,
  open: { label: 'Turn it on', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #39FF88; color: #0F1020; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #39FF88; color: #0F1020; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #39FF88; border-radius: 999px; background: #0F1020; color: #39FF88` },
  invite: worlds['event-neon-21st'],
  // colours and type for the chat
  chat: {
    bg: '#0F1020',
    head: '#171930',
    them: '#1E2140',
    ink: '#EAF6FF',
    me: '#39FF88',
    meInk: '#0F1020',
    accent: '#39FF88',
    line: '#343A64',
    mute: '#AAB4CF',
    mono: '#7FD9FF',
    body: "'DM Sans', sans-serif",
    display: "'Monoton', cursive",
    radius: '18px'
  },
  chatCss: `header{box-shadow:0 1px 14px #39FF88}.who b{font-size:19px;font-weight:400}`
};
