// Gift box. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-first-birthday',
  name: 'Gift box',
  motif: ['#F26B8A', '#FFD166'],  // the two colours that change to match a client's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: #FFF4EC; color: #4A3B52; font-family: 'DM Sans', sans-serif`,
  css: `.lid{transition:transform .6s cubic-bezier(.3,1.6,.5,1)}.open .lid{transform:translateY(-160px) rotate(-30deg);opacity:0;transition:transform .6s cubic-bezier(.3,1.6,.5,1),opacity .4s ease .35s}.box{transition:opacity .4s ease .5s}.open .box{opacity:0}.bal{position:absolute;bottom:260px;width:54px;height:66px;border-radius:50% 50% 46% 46%;transform:translateY(260px) scale(.3);opacity:0;transition:transform 1.4s cubic-bezier(.2,.7,.2,1),opacity .4s}.open .bal{transform:translateY(-470px);opacity:1;transition-delay:var(--i)}@keyframes wig{25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}}.closed .box{animation:wig .6s ease-in-out infinite}`,
  scene: `
<div aria-hidden="true" style="position: absolute; left: 50%; top: 0; width: 390px; height: 780px; margin-left: -195px"><div class="bal" style="--i: 0.00s; left: 40px; background: #FF8FA3"><span style="position: absolute; left: 50%; top: 100%; width: 1px; height: 80px; background: #9A8F86"></span></div><div class="bal" style="--i: 0.15s; left: 110px; background: #FFD166"><span style="position: absolute; left: 50%; top: 100%; width: 1px; height: 80px; background: #9A8F86"></span></div><div class="bal" style="--i: 0.30s; left: 190px; background: #7BDFF2"><span style="position: absolute; left: 50%; top: 100%; width: 1px; height: 80px; background: #9A8F86"></span></div><div class="bal" style="--i: 0.45s; left: 260px; background: #B5E48C"><span style="position: absolute; left: 50%; top: 100%; width: 1px; height: 80px; background: #9A8F86"></span></div><div class="bal" style="--i: 0.60s; left: 320px; background: #CDB4DB"><span style="position: absolute; left: 50%; top: 100%; width: 1px; height: 80px; background: #9A8F86"></span></div></div>
<p class="cover" style="position: absolute; left: 0; right: 0; top: 120px; margin: 0; text-align: center; font-family: 'Fredoka', sans-serif; font-size: 30px; font-weight: 600">A little surprise<br>for you…</p>
<div class="box" style="position: absolute; left: 50%; top: 330px; width: 200px; height: 170px; margin-left: -100px">
<div style="position: absolute; left: 0; right: 0; bottom: 0; height: 130px; border-radius: 10px; background: #FF8FA3"><div style="position: absolute; left: 50%; top: 0; bottom: 0; width: 28px; margin-left: -14px; background: #FFD166"></div></div>
<div class="lid" style="position: absolute; left: -12px; right: -12px; top: 0; height: 44px; border-radius: 10px; background: #F26B8A"><div style="position: absolute; left: 50%; top: 0; bottom: 0; width: 28px; margin-left: -14px; background: #FFD166"></div><div style="position: absolute; left: 50%; top: -30px; width: 60px; height: 34px; margin-left: -30px; border: 8px solid #FFD166; border-radius: 50% 50% 0 0; box-sizing: border-box"></div></div></div>
<div style="position: absolute; left: 20px; right: 20px; top: 206px; text-align: center">
<div class="rv" data-photo style="--d: 1.2s; margin: 0 auto 16px; display: flex; align-items: center; justify-content: center; width: 160px; height: 160px; border-radius: 50%; border: 6px solid #FFFFFF; background: #FFE1E8; box-shadow: 0 8px 20px rgba(74,59,82,.15)">{{photo}}</div>
<p class="rv" style="--d: 1.40s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #B8385A">YOU’RE INVITED</p>
<h1 data-fit class="rv" style="--d: 1.55s; margin: 8px 0 0; font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: 46px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 1.70s; margin: 4px 0 0; font-family: 'Fredoka', sans-serif; font-size: 24px; line-height: 1.2; font-weight: 600">{{turns}}</p>
<p class="rv" style="--d: 1.85s; margin: 14px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 2.00s; margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p class="rv" style="--d: 2.15s; margin: 4px 0 0; font-size: 14px; color: #75657E">Kindly reply by {{deadline}}</p></div>
`,
  open: { label: 'Open the gift', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #4A3B52; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #B8385A; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #4A3B52; border-radius: 999px; background: #FFF4EC; color: #4A3B52` },
  invite: worlds['event-first-birthday'],
  // colours and type for the chat
  chat: {
    bg: '#FFF4EC',
    head: '#FFFFFF',
    them: '#FFFFFF',
    ink: '#4A3B52',
    me: '#4A3B52',
    meInk: '#FFFFFF',
    accent: '#4A3B52',
    line: '#F3DCD0',
    mute: '#75657E',
    mono: '#B8385A',
    body: "'DM Sans', sans-serif",
    display: "'Fredoka', sans-serif",
    radius: '18px'
  },
  chatCss: ``
};
