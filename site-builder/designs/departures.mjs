// Departures Board. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'departures',
  name: 'Departures Board',
  motif: ['#FFC940', '#2A2A30'],  // the two colours that change to match a couple's motif
  events: { terminal: { wedding: 'TERMINAL LOVE', anniversary: 'TERMINAL LOVE', other: 'TERMINAL 1' }, sign: { wedding: 'DEST FOREVER', anniversary: 'STILL FOREVER', debut: 'DEST 18', company: 'NOW BOARDING', other: 'DEST PARTY' } },  // words that change with the kind of event
  fonts: 'https://fonts.googleapis.com/css2?family=Space+Mono:wght@700&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #121218; color: #F2F2F2; font-family: 'DM Sans', sans-serif`,
  css: `.fp{position:relative;display:inline-grid;place-items:center;width:var(--w,24px);height:36px;border-radius:4px;background:#1B1B1F;color:#FFC940;font-family:"Space Mono",monospace;font-size:calc(var(--w,24px)*.83);font-weight:700;overflow:hidden}.fp b{display:block;opacity:0;transform:rotateX(90deg);transition:all .25s ease;transition-delay:var(--i)}.open .fp b{opacity:1;transform:none}.fp::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(0,0,0,.6)}`,
  scene: `
<div style="position: absolute; left: 14px; right: 14px; top: 44px">
<div style="padding: 20px 8px 14px; border-radius: 10px; background: #2A2A30; box-shadow: 0 14px 30px rgba(0,0,0,.3)">
<p style="margin: 0 0 12px; text-align: center; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: .3em; color: #9A9AA6">DEPARTURES · {{terminal}}</p>{{board}}</div>
<div style="margin-top: 26px; text-align: center; color: #F2F2F2"><p class="rv" style="--d: 2.9s; margin: 0; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: .3em; color: #FFC940">{{INVITED}}</p><h1 data-fit class="rv" style="--d: 3.1s; margin: 8px 0 0; font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 42px; line-height: 1.02">{{names}}</h1><p class="rv" style="--d: 3.3s; margin: 10px 0 0; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700">{{date}} · {{place}}</p><p class="rv" style="--d: 3.4s; margin: 4px 0 0; font-family: 'DM Sans', sans-serif; font-size: 14px">Kindly reply by {{deadline}}</p></div>
</div>
`,
  open: { label: 'Check the board', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #FFC940; color: #121218; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border-radius: 999px; background: #FFC940; color: #121218; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #FFC940; border-radius: 999px; background: #121218; color: #FFC940` },
  invite: worlds['departures'],
  // colours and type for the chat
  chat: {
    bg: '#121218',
    head: '#1B1B22',
    them: '#2A2A30',
    ink: '#F2F2F2',
    me: '#FFC940',
    meInk: '#121218',
    accent: '#FFC940',
    line: '#3A3A44',
    mute: '#A9A9B6',
    mono: '#FFC940',
    body: "'DM Sans', sans-serif",
    display: "'Space Mono', monospace",
    radius: '999px'
  },
  chatCss: `.who b{font-size:19px}`
};
