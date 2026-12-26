// Gold cake. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-golden-50th',
  name: 'Gold cake',
  motif: ['#D4AF37', '#E6D3A8'],  // the two colours that change to match a client's motif
  keep: ['#141414', '#1F1F1F', '#2A2A2A'],
  fonts: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,500&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #141414; color: #F5EBD6; font-family: 'DM Sans', sans-serif`,
  css: `.fl2{position:absolute;left:50%;top:-22px;width:12px;height:20px;margin-left:-6px;border-radius:50% 50% 45% 45%;background:#FFC765;box-shadow:0 0 16px 6px rgba(255,190,90,.5);transform:scale(0);transform-origin:50% 100%;transition:transform .4s cubic-bezier(.3,1.6,.5,1)}.open .fl2{transform:scale(1);transition-delay:var(--i);animation:fk 1.3s ease-in-out infinite;animation-delay:calc(var(--i) + .5s)}@keyframes fk{50%{transform:scale(.9,1.1) rotate(3deg)}}`,
  scene: `
<div style="position: absolute; left: 50%; top: 130px; width: 200px; margin-left: -100px">
<div style="position: relative; width: 200px; height: 80px; margin: 0 auto; border-radius: 12px 12px 4px 4px; background: #1F1F1F; box-shadow: inset 0 14px 0 #D4AF37"><div style="position: absolute; left: 48px; top: -40px; width: 12px; height: 40px; border-radius: 3px; background: #F5EBD6"><div class="fl2" style="--i: 0.0s"></div></div><div style="position: absolute; left: 94px; top: -40px; width: 12px; height: 40px; border-radius: 3px; background: #F5EBD6"><div class="fl2" style="--i: 0.2s"></div></div><div style="position: absolute; left: 140px; top: -40px; width: 12px; height: 40px; border-radius: 3px; background: #F5EBD6"><div class="fl2" style="--i: 0.4s"></div></div><div style="position: absolute; left: 0; right: 0; bottom: 10px; text-align: center; font-family: 'Playfair Display', serif; font-size: 30px; color: #D4AF37">{{age}}{{^age}}♥{{/age}}</div></div>
<div style="width: 250px; height: 100px; margin-left: -25px; border-radius: 12px 12px 4px 4px; background: #1F1F1F; box-shadow: inset 0 16px 0 #D4AF37"></div>
<div style="width: 300px; height: 14px; margin-left: -50px; border-radius: 50%; background: #2A2A2A"></div></div>
<div style="position: absolute; left: 20px; right: 20px; top: 400px; text-align: center">
<p class="rv" style="--d: 1.10s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #D4AF37">YOU’RE INVITED</p>
<h1 data-fit class="rv" style="--d: 1.25s; margin: 8px 0 0; font-family: 'Playfair Display', serif; font-weight: 700; font-size: 46px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 1.40s; margin: 4px 0 0; font-family: 'Playfair Display', serif; font-size: 24px; line-height: 1.2; font-style: italic">{{turns}}</p>
<p class="rv" style="--d: 1.55s; margin: 14px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 1.70s; margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p class="rv" style="--d: 1.85s; margin: 4px 0 0; font-size: 14px; color: #C2B79F">Kindly reply by {{deadline}}</p></div><p class="cover" style="position: absolute; left: 20px; right: 20px; top: 430px; margin: 0; text-align: center; font-family: 'Playfair Display', serif; font-size: 28px; font-style: italic; ">Make a wish…</p>
`,
  open: { label: 'Light the candles', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #D4AF37; color: #141414; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #D4AF37; color: #141414; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #D4AF37; border-radius: 999px; background: #141414; color: #D4AF37` },
  invite: worlds['event-golden-50th'],
  // colours and type for the chat
  chat: {
    bg: '#141414',
    head: '#1D1C1A',
    them: '#292723',
    ink: '#F5EBD6',
    me: '#D4AF37',
    meInk: '#141414',
    accent: '#D4AF37',
    line: '#46402F',
    mute: '#C2B79F',
    mono: '#D4AF37',
    body: "'DM Sans', sans-serif",
    display: "'Playfair Display', serif",
    radius: '18px'
  },
  chatCss: ``
};
