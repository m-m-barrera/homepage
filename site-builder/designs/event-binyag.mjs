// Baby mobile. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-binyag',
  name: 'Baby mobile',
  motif: ['#6B8FBF', '#E0B45A'],  // the two colours that change to match a client's motif
  events: {
    EYE: { binyag: 'ANG BINYAG NI', other: '{{INVITED}}' },
    SOFT: { binyag: 'Our little blessing is here…', other: 'Something sweet is up in the air…' }
  },
  fonts: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600&family=Nunito:wght@400;600;700&display=swap',
  stage: `background: #DCEAF4; color: #34425A; font-family: 'Nunito', sans-serif`,
  css: `@keyframes sway{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}@keyframes drift{from{transform:translateX(-170px)}to{transform:translateX(560px)}}.sway{transform-origin:50% 0;position:absolute;top:66px;width:70px;display:flex;flex-direction:column;align-items:center}.open .sway{animation:sway ease-in-out infinite;animation-duration:var(--t);animation-delay:1.4s}.cord{width:2px;height:20px;background:#8C7A68;transition:height 1.3s cubic-bezier(.3,1.3,.5,1)}.open .cord{height:var(--l)}.wheel{transition:transform 2s ease-out}.open .wheel{transform:rotate(360deg)}.cloud{position:absolute;border-radius:999px;background:#FFFFFF;opacity:.7;animation:drift linear infinite}`,
  scene: `
<div aria-hidden="true" style="position: absolute; inset: 0"><div class="cloud" style="top: 400px; width: 120px; height: 38px; animation-duration: 50s; animation-delay: -20s"></div><div class="cloud" style="top: 590px; width: 160px; height: 46px; animation-duration: 60s; animation-delay: -5s"></div><div class="cloud" style="top: 700px; width: 90px; height: 30px; animation-duration: 44s; animation-delay: -33s"></div></div>
<div aria-hidden="true" style="position: absolute; left: 50%; top: 26px; width: 320px; height: 300px; margin-left: -160px">
<div class="wheel" style="position: absolute; left: 140px; top: 0; width: 34px; height: 34px; border-radius: 50%; border: 3px dashed #C9A27A"></div>
<div style="position: absolute; left: 158px; top: 38px; width: 4px; height: 22px; background: #C9A27A"></div><div style="position: absolute; left: 10px; top: 58px; width: 300px; height: 10px; border-radius: 5px; background: #C9A27A"></div>
<div class="sway" style="left: 6px; --l: 70px; --t: 3.4s"><div class="cord"></div><div style="width: 66px; height: 66px; border-radius: 50%; background: rgba(255,255,255,.55); display: flex; align-items: center; justify-content: center"><svg width="46" height="46" viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z" fill="#F6D98B" stroke="#C9A24A"/></svg></div></div>
<div class="sway" style="left: 84px; --l: 130px; --t: 4.1s"><div class="cord"></div><div style="width: 66px; height: 66px; border-radius: 50%; background: rgba(255,255,255,.55); display: flex; align-items: center; justify-content: center"><svg width="50" height="36" viewBox="0 0 32 22"><path d="M8 20a6 6 0 0 1-.6-12A8 8 0 0 1 23 7a6.5 6.5 0 0 1 1 13z" fill="#FFFFFF" stroke="#9FB6CC"/></svg></div></div>
<div class="sway" style="left: 164px; --l: 96px; --t: 3.7s"><div class="cord"></div><div style="width: 66px; height: 66px; border-radius: 50%; background: rgba(255,255,255,.55); display: flex; align-items: center; justify-content: center"><svg width="44" height="44" viewBox="0 0 24 24"><path d="M15 3a9 9 0 1 0 6 15A8 8 0 0 1 15 3z" fill="#F6D98B" stroke="#C9A24A"/></svg></div></div>
<div class="sway" style="left: 244px; --l: 150px; --t: 4.5s"><div class="cord"></div><div style="width: 66px; height: 66px; border-radius: 50%; background: rgba(255,255,255,.55); display: flex; align-items: center; justify-content: center"><svg width="44" height="40" viewBox="0 0 24 22"><path d="M12 21C5 15.5 1 12 1 7.2A5.6 5.6 0 0 1 12 4.6 5.6 5.6 0 0 1 23 7.2C23 12 19 15.5 12 21z" fill="#F2C4C4" stroke="#C98C8C"/></svg></div></div></div>
<p class="cover" style="position: absolute; left: 20px; right: 20px; top: 400px; margin: 0; text-align: center; font-family: 'Fredoka', sans-serif; font-size: 28px; font-weight: 500">{{SOFT}}</p>
<div style="position: absolute; left: 20px; right: 20px; top: 350px; text-align: center">
<p class="rv" style="--d: 1.2s; margin: 0; font-size: 13px; font-weight: 700; letter-spacing: .25em; color: #48618A">{{EYE}}</p>
<h1 data-fit class="rv" style="--d: 1.35s; margin: 6px 0 0; font-family: 'Fredoka', sans-serif; font-weight: 600; font-size: 52px; line-height: 1.15">{{names}}</h1>
<div class="rv" style="--d: 1.55s; display: flex; align-items: center; gap: 16px; margin-top: 18px; padding: 16px; border-radius: 24px; background: #FFFFFF; box-shadow: 0 8px 20px rgba(59,74,99,.1); text-align: left"><div data-photo style="width: 110px; height: 110px; flex-shrink: 0; border-radius: 50%; background: #EAF2F8; display: flex; align-items: center; justify-content: center">{{photo}}</div>
<div><p style="margin: 0; font-family: 'Fredoka', sans-serif; font-size: 20px; font-weight: 500; line-height: 1.25">{{weekday}},<br>{{date}}</p><p style="margin: 6px 0 0; font-size: 15px; font-weight: 600">{{place}}</p><p style="margin: 6px 0 0; font-size: 14px; color: #4F6078">Kindly reply by {{deadline}}</p></div></div></div>
`,
  open: { label: 'Wind the mobile', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #3B4A63; color: #FFFFFF; font-family: 'Fredoka', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #3B4A63; color: #FFFFFF; font-family: 'Fredoka', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #3B4A63; border-radius: 999px; background: #DCEAF4; color: #3B4A63` },
  invite: worlds['event-binyag'],
  // colours and type for the chat
  chat: {
    bg: '#DCEAF4',
    head: '#FFFFFF',
    them: '#FFFFFF',
    ink: '#34425A',
    me: '#3B4A63',
    meInk: '#FFFFFF',
    accent: '#3B4A63',
    line: '#BDD0E0',
    mute: '#4F6078',
    mono: '#48618A',
    body: "'Nunito', sans-serif",
    display: "'Fredoka', sans-serif",
    radius: '18px'
  },
  chatCss: ``
};
