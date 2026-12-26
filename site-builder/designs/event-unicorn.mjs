// Unicorn cake. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-unicorn',
  name: 'Unicorn cake',
  motif: ['#B57EDC', '#FFC6E0'],  // the two colours that change to match a client's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #FFF0F8; color: #4B3A6B; font-family: 'DM Sans', sans-serif`,
  css: `.fl2{position:absolute;left:50%;top:-22px;width:12px;height:20px;margin-left:-6px;border-radius:50% 50% 45% 45%;background:#FFC765;box-shadow:0 0 16px 6px rgba(255,190,90,.5);transform:scale(0);transform-origin:50% 100%;transition:transform .4s cubic-bezier(.3,1.6,.5,1)}.open .fl2{transform:scale(1);transition-delay:var(--i);animation:fk 1.3s ease-in-out infinite;animation-delay:calc(var(--i) + .5s)}@keyframes fk{50%{transform:scale(.9,1.1) rotate(3deg)}}`,
  scene: `
<div style="position: absolute; left: 50%; top: 130px; width: 200px; margin-left: -100px">
<div style="position: relative; width: 200px; height: 80px; margin: 0 auto; border-radius: 12px 12px 4px 4px; background: #FFFFFF; box-shadow: inset 0 14px 0 #FFC6E0"><div style="position: absolute; left: 60px; top: -40px; width: 12px; height: 40px; border-radius: 3px; background: #FFD6E8"><div class="fl2" style="--i: 0.0s"></div></div><div style="position: absolute; left: 94px; top: -40px; width: 12px; height: 40px; border-radius: 3px; background: #FFD6E8"><div class="fl2" style="--i: 0.2s"></div></div><div style="position: absolute; left: 128px; top: -40px; width: 12px; height: 40px; border-radius: 3px; background: #FFD6E8"><div class="fl2" style="--i: 0.4s"></div></div><div style="position: absolute; left: 0; right: 0; bottom: 10px; text-align: center; font-family: 'Fredoka', sans-serif; font-size: 30px; color: #8A4DB8">{{age}}{{^age}}♥{{/age}}</div></div>
<div style="width: 250px; height: 100px; margin-left: -25px; border-radius: 12px 12px 4px 4px; background: #FFFFFF; box-shadow: inset 0 16px 0 #FFC6E0"></div>
<div style="width: 300px; height: 14px; margin-left: -50px; border-radius: 50%; background: #E9DDFB"></div></div>
<div style="position: absolute; left: 20px; right: 20px; top: 400px; text-align: center">
<p class="rv" style="--d: 1.10s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #8A4DB8">A MAGICAL PARTY</p>
<h1 data-fit class="rv" style="--d: 1.25s; margin: 8px 0 0; font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: 46px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 1.40s; margin: 4px 0 0; font-family: 'Fredoka', sans-serif; font-size: 24px; line-height: 1.2; font-weight: 600">{{turns}}</p>
<p class="rv" style="--d: 1.55s; margin: 14px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 1.70s; margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p class="rv" style="--d: 1.85s; margin: 4px 0 0; font-size: 14px; color: #705F8E">Kindly reply by {{deadline}}</p></div><p class="cover" style="position: absolute; left: 20px; right: 20px; top: 430px; margin: 0; text-align: center; font-family: 'Fredoka', sans-serif; font-size: 28px; font-style: italic; ">Make a wish…</p>
`,
  open: { label: 'Light the candles', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #8A4DB8; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #8A4DB8; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #8A4DB8; border-radius: 999px; background: #FFF0F8; color: #8A4DB8` },
  invite: worlds['event-unicorn'],
  // colours and type for the chat
  chat: {
    bg: '#FFF0F8',
    head: '#FFFFFF',
    them: '#FFFFFF',
    ink: '#4B3A6B',
    me: '#8A4DB8',
    meInk: '#FFFFFF',
    accent: '#8A4DB8',
    line: '#F2D6EA',
    mute: '#705F8E',
    mono: '#8A4DB8',
    body: "'DM Sans', sans-serif",
    display: "'Fredoka', sans-serif",
    radius: '18px'
  },
  chatCss: ``
};
