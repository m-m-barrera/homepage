// Monito-monita. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-monito',
  name: 'Monito-monita',
  motif: ['#E63946', '#1E6B4A'],  // the two colours that change to match a client's motif
  events: {
    TAG: { other: 'Monito-monita!', company: 'Monito-monita!', wedding: 'You’re invited!', debut: 'You’re invited!', birthday: 'You’re invited!', binyag: 'You’re invited!', anniversary: 'You’re invited!' }
  },
  fonts: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;1,500&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #0F3D2E; color: #FFF4E0; font-family: 'DM Sans', sans-serif`,
  css: `.lid{transition:transform .6s cubic-bezier(.3,1.6,.5,1),opacity .4s ease .35s}.open .lid{transform:translateY(-160px) rotate(-30deg);opacity:0}.box{transition:opacity .4s ease .5s}.open .box{opacity:0}@keyframes wig{25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}}.closed .box{animation:wig .6s ease-in-out infinite}.tag{opacity:0;transform:scale(.6) rotate(-8deg);transition:all .6s cubic-bezier(.3,1.4,.5,1) .7s}.open .tag{opacity:1;transform:rotate(-4deg)}`,
  scene: `
<div class="box" style="position: absolute; left: 50%; top: 330px; width: 200px; height: 170px; margin-left: -100px">
<div style="position: absolute; left: 0; right: 0; bottom: 0; height: 130px; border-radius: 10px; background: #1E6B4A"><div style="position: absolute; left: 50%; top: 0; bottom: 0; width: 28px; margin-left: -14px; background: #E63946"></div></div>
<div class="lid" style="position: absolute; left: -12px; right: -12px; top: 0; height: 44px; border-radius: 10px; background: #2A7D57"><div style="position: absolute; left: 50%; top: 0; bottom: 0; width: 28px; margin-left: -14px; background: #E63946"></div><div style="position: absolute; left: 50%; top: -30px; width: 60px; height: 34px; margin-left: -30px; border: 8px solid #E63946; border-radius: 50% 50% 0 0; box-sizing: border-box"></div></div></div>
<div class="tag" style="position: absolute; left: 50%; width: 240px; margin-left: -136px; top: 60px; padding: 22px 16px; border-radius: 10px; background: #FFF4E0; text-align: center; color: #0F3D2E; font-family: 'Fraunces', serif; font-size: 26px; box-shadow: 0 10px 24px rgba(0,0,0,.15)">{{TAG}}</div>
<div style="position: absolute; left: 20px; right: 20px; top: 176px; text-align: center">
<div class="rv" data-photo style="--d: 1.1s; margin: 0 auto 16px; display: flex; align-items: center; justify-content: center; width: 210px; height: 190px; border-radius: 10px; border: 6px solid #FFF4E0; background: #1C5945; margin-bottom: 24px">{{photo}}</div>
<p class="rv" style="--d: 1.30s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #FFD9A0">{{INVITED}}</p>
<h1 data-fit class="rv" style="--d: 1.45s; margin: 8px 0 0; font-family: 'Fraunces', serif; font-weight: 700; font-size: 44px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 1.60s; margin: 14px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 1.75s; margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p class="rv" style="--d: 1.90s; margin: 4px 0 0; font-size: 14px; color: #C5DACF">Kindly reply by {{deadline}}</p></div><p class="cover" style="position: absolute; left: 20px; right: 20px; top: 170px; margin: 0; text-align: center; font-family: 'Fraunces', serif; font-size: 28px; font-style: italic; ">Guess what’s inside…</p>
`,
  open: { label: 'Open the gift', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #C92A38; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #C92A38; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #FFD9A0; border-radius: 999px; background: #0F3D2E; color: #FFD9A0` },
  invite: worlds['event-monito'],
  // colours and type for the chat
  chat: {
    bg: '#0F3D2E',
    head: '#154A39',
    them: '#1C5945',
    ink: '#FFF4E0',
    me: '#FFF4E0',
    meInk: '#0F3D2E',
    accent: '#FFD9A0',
    line: '#2F7058',
    mute: '#C5DACF',
    mono: '#FFD9A0',
    body: "'DM Sans', sans-serif",
    display: "'Fraunces', serif",
    radius: '18px'
  },
  chatCss: ``
};
