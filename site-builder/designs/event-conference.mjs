// Conference board. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-conference',
  name: 'Conference board',
  motif: ['#7CC6FE', '#A3A3E0'],  // the two colours that change to match a client's motif
  keep: ['#0E1726', '#1B1B1F', '#2A2A30'],
  fonts: 'https://fonts.googleapis.com/css2?family=Space+Mono:wght@700&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #0E1726; color: #EAF0FA; font-family: 'DM Sans', sans-serif`,
  css: `.fp{position:relative;display:inline-grid;place-items:center;width:var(--w,24px);height:36px;border-radius:4px;background:#1B1B1F;color:#7CC6FE;font-family:"Space Mono",monospace;font-size:calc(var(--w,24px)*.83);font-weight:700;overflow:hidden}.fp b{display:block;opacity:0;transform:rotateX(90deg);transition:all .25s ease;transition-delay:var(--i)}.open .fp b{opacity:1;transform:none}.fp::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(0,0,0,.6)}`,
  scene: `
<div style="position: absolute; left: 14px; right: 14px; top: 50px"><div style="padding: 20px 8px 14px; border-radius: 10px; background: #2A2A30; box-shadow: 0 14px 30px rgba(0,0,0,.3)">
<p style="margin: 0 0 12px; text-align: center; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #AEBBD1">TODAY’S SCHEDULE</p>{{board}}</div>
<div style="margin-top: 40px; text-align: center">
<p class="rv" style="--d: 2.4s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #7CC6FE">SAVE YOUR SEAT</p>
<h1 class="rv" style="--d: 2.55s; margin: 8px 0 0; font-size: 28px; font-weight: 700; line-height: 1.15">{{title}}</h1>
<p class="rv" style="--d: 2.7s; margin: 12px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 2.85s; margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p class="rv" style="--d: 3s; margin: 4px 0 0; font-size: 14px; color: #AEBBD1">Kindly reply by {{deadline}}</p></div></div><p class="cover" style="position: absolute; left: 20px; right: 20px; top: 560px; margin: 0; text-align: center; font-family: 'DM Sans', sans-serif; font-size: 28px; font-style: italic; ">Please take your seats…</p>
`,
  open: { label: 'Load the schedule', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #7CC6FE; color: #0E1726; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #7CC6FE; color: #0E1726; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #7CC6FE; border-radius: 999px; background: #0E1726; color: #7CC6FE` },
  invite: worlds['event-conference'],
  // colours and type for the chat
  chat: {
    bg: '#0E1726',
    head: '#15213A',
    them: '#1D2C4A',
    ink: '#EAF0FA',
    me: '#7CC6FE',
    meInk: '#0E1726',
    accent: '#7CC6FE',
    line: '#33476B',
    mute: '#AEBBD1',
    mono: '#7CC6FE',
    body: "'DM Sans', sans-serif",
    display: "'Space Mono', monospace",
    radius: '18px'
  },
  chatCss: `.who b{font-size:16px}`
};
