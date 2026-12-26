// Lantern dinner. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-mid-autumn',
  name: 'Lantern dinner',
  motif: ['#7A1020', '#F4A300'],  // the two colours that change to match a client's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@700&family=Cormorant+Garamond:ital,wght@0,600;1,500&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #5E0B15; color: #FFF1DA; font-family: 'DM Sans', sans-serif`,
  css: `.ln{position:absolute;top:560px;width:44px;height:58px;transform:scale(var(--s));opacity:0}.open .ln{animation:rise 6s ease-in infinite;animation-delay:var(--i)}@keyframes rise{0%{opacity:0;transform:translateY(0) scale(var(--s))}10%{opacity:.6}100%{opacity:0;transform:translateY(-640px) translateX(20px) scale(var(--s))}}`,
  scene: `
<div aria-hidden="true" style="position: absolute; left: 50%; top: 0; width: 390px; height: 780px; margin-left: -195px"><div aria-hidden="true" style="position: absolute; inset: 0"><div class="ln" style="left: 50px; --i: 0.00s; --s: 1"><div style="width: 100%; height: 100%; border-radius: 40% 40% 20% 20%; background: linear-gradient(#FF5A36, #F4A300); box-shadow: 0 0 24px #F4A300"></div></div><div class="ln" style="left: 150px; --i: 0.25s; --s: 0.8"><div style="width: 100%; height: 100%; border-radius: 40% 40% 20% 20%; background: linear-gradient(#FF5A36, #F4A300); box-shadow: 0 0 24px #F4A300"></div></div><div class="ln" style="left: 240px; --i: 0.50s; --s: 1.1"><div style="width: 100%; height: 100%; border-radius: 40% 40% 20% 20%; background: linear-gradient(#FF5A36, #F4A300); box-shadow: 0 0 24px #F4A300"></div></div><div class="ln" style="left: 310px; --i: 0.75s; --s: 0.7"><div style="width: 100%; height: 100%; border-radius: 40% 40% 20% 20%; background: linear-gradient(#FF5A36, #F4A300); box-shadow: 0 0 24px #F4A300"></div></div><div class="ln" style="left: 100px; --i: 1.00s; --s: 0.6"><div style="width: 100%; height: 100%; border-radius: 40% 40% 20% 20%; background: linear-gradient(#FF5A36, #F4A300); box-shadow: 0 0 24px #F4A300"></div></div><div class="ln" style="left: 200px; --i: 1.25s; --s: 0.9"><div style="width: 100%; height: 100%; border-radius: 40% 40% 20% 20%; background: linear-gradient(#FF5A36, #F4A300); box-shadow: 0 0 24px #F4A300"></div></div></div></div>
<svg aria-hidden="true" style="position: absolute; left: 0; bottom: 0" width="100%" height="110" viewBox="0 0 390 110" preserveAspectRatio="none"><path d="M0 110 V70 C 80 40 140 80 200 60 C 270 40 320 70 390 50 V110Z" fill="#3A050C"/></svg>
<div style="position: absolute; left: 20px; right: 20px; top: 120px; text-align: center">
<div class="rv" data-photo style="--d: 1.4s; margin: 0 auto 16px; display: flex; align-items: center; justify-content: center; width: 190px; height: 190px; border-radius: 50%; border: 2px solid #F4A300; background: #7A1020; margin-bottom: 24px">{{photo}}</div>
<p class="rv" style="--d: 1.60s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #FFC04D">{{INVITED}}</p>
<h1 data-fit class="rv" style="--d: 1.75s; margin: 8px 0 0; font-family: 'Cormorant Garamond', serif; font-weight: 700; font-size: 52px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 1.90s; margin: 4px 0 0; font-family: 'Cormorant Garamond', serif; font-size: 24px; line-height: 1.2; font-style: italic">Dinner under the lanterns</p>
<p class="rv" style="--d: 2.05s; margin: 14px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 2.20s; margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p class="rv" style="--d: 2.35s; margin: 4px 0 0; font-size: 14px; color: #F0CDBE">Kindly reply by {{deadline}}</p></div><p class="cover" style="position: absolute; left: 20px; right: 20px; top: 300px; margin: 0; text-align: center; font-family: 'Cormorant Garamond', serif; font-size: 28px; font-style: italic; ">Light a lantern…</p>
`,
  open: { label: 'Release the lanterns', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #F4A300; color: #3A050C; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #F4A300; color: #3A050C; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #FFC04D; border-radius: 999px; background: #5E0B15; color: #FFC04D` },
  invite: worlds['event-mid-autumn'],
  // colours and type for the chat
  chat: {
    bg: '#5E0B15',
    head: '#6E111D',
    them: '#7E1A28',
    ink: '#FFF1DA',
    me: '#F4A300',
    meInk: '#3A050C',
    accent: '#FFC04D',
    line: '#9A3443',
    mute: '#F0CDBE',
    mono: '#FFC04D',
    body: "'DM Sans', sans-serif",
    display: "'Cormorant Garamond', serif",
    radius: '18px'
  },
  chatCss: `.who b{font-size:22px}`
};
