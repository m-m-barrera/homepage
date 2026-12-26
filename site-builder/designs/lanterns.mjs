// Sky Lanterns. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'lanterns',
  name: 'Sky Lanterns',
  motif: ['#2B2650', '#F29E4C'],  // the two colours that change to match a couple's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;1,500&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #1A1630; color: #FBEFD9; font-family: 'DM Sans', sans-serif`,
  css: `.ln{position:absolute;top:560px;width:44px;height:58px;transform:scale(var(--s));opacity:0}.open .ln{animation:rise 6s ease-in infinite;animation-delay:var(--i)}@keyframes rise{0%{opacity:0;transform:translateY(0) scale(var(--s))}10%{opacity:1}100%{opacity:0;transform:translateY(-640px) translateX(20px) scale(var(--s))}}@media (prefers-reduced-motion: reduce){.open .ln{opacity:.8;transform:translateY(-500px) scale(var(--s))}}`,
  scene: `
<div aria-hidden="true" style="position: absolute; left: 50%; top: 0; bottom: 0; width: 390px; margin-left: -195px"><div class="ln" style="left: 50px; --i: 0.00s; --s: 1"><div style="width: 100%; height: 100%; border-radius: 40% 40% 20% 20%; background: linear-gradient(#FFD58A, #F29E4C); box-shadow: 0 0 24px #F29E4C"></div></div><div class="ln" style="left: 150px; --i: 0.25s; --s: 0.8"><div style="width: 100%; height: 100%; border-radius: 40% 40% 20% 20%; background: linear-gradient(#FFD58A, #F29E4C); box-shadow: 0 0 24px #F29E4C"></div></div><div class="ln" style="left: 240px; --i: 0.50s; --s: 1.1"><div style="width: 100%; height: 100%; border-radius: 40% 40% 20% 20%; background: linear-gradient(#FFD58A, #F29E4C); box-shadow: 0 0 24px #F29E4C"></div></div><div class="ln" style="left: 310px; --i: 0.75s; --s: 0.7"><div style="width: 100%; height: 100%; border-radius: 40% 40% 20% 20%; background: linear-gradient(#FFD58A, #F29E4C); box-shadow: 0 0 24px #F29E4C"></div></div><div class="ln" style="left: 100px; --i: 1.00s; --s: 0.6"><div style="width: 100%; height: 100%; border-radius: 40% 40% 20% 20%; background: linear-gradient(#FFD58A, #F29E4C); box-shadow: 0 0 24px #F29E4C"></div></div><div class="ln" style="left: 200px; --i: 1.25s; --s: 0.9"><div style="width: 100%; height: 100%; border-radius: 40% 40% 20% 20%; background: linear-gradient(#FFD58A, #F29E4C); box-shadow: 0 0 24px #F29E4C"></div></div></div>
<svg aria-hidden="true" style="position: absolute; left: 0; bottom: 0; width: 100%; height: 110px" viewBox="0 0 390 110" preserveAspectRatio="none"><path d="M0 110 V70 C 80 40 140 80 200 60 C 270 40 320 70 390 50 V110Z" fill="#0E0B20"/></svg>
<div style="position: absolute; left: 20px; right: 20px; top: 180px; text-align: center; color: #FBEFD9; text-shadow: 0 0 3px #1A1630, 0 0 12px #1A1630"><div class="rv" data-photo style="--d: 1.4s; margin: 0 auto 14px; width: 150px; height: 150px; border-radius: 50%; border: 2px solid #F29E4C; background: #2B2650; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 12px; color: #FBEFD9">{{photo}}</div><p class="rv" style="--d: 1.6s; margin: 0; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: .3em; color: #F29E4C">{{INVITED}}</p><h1 data-fit class="rv" style="--d: 1.8s; margin: 8px 0 0; font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 46px; line-height: 1.02">{{names}}</h1><p class="rv" style="--d: 2.0s; margin: 10px 0 0; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700">{{date}} · {{place}}</p><p class="rv" style="--d: 2.1s; margin: 4px 0 0; font-family: 'DM Sans', sans-serif; font-size: 14px">Kindly reply by {{deadline}}</p></div><p class="cover" style="position: absolute; left: 20px; right: 20px; top: 300px; margin: 0; text-align: center; font-family: 'Cormorant Garamond', serif; font-size: 28px; font-style: italic; color: #FBEFD9">Make a wish…</p>
`,
  open: { label: 'Release the lanterns', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #F29E4C; color: #1A1630; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border-radius: 999px; background: #F29E4C; color: #1A1630; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #F5AE66; border-radius: 999px; background: #1A1630; color: #F5AE66` },
  invite: worlds['lanterns'],
  // colours and type for the chat
  chat: {
    bg: '#1A1630',
    head: '#231E40',
    them: '#2B2650',
    ink: '#FBEFD9',
    me: '#F29E4C',
    meInk: '#1A1630',
    accent: '#F5AE66',
    line: '#443C74',
    mute: '#C3BAD6',
    mono: '#F5B26B',
    body: "'DM Sans', sans-serif",
    display: "'Cormorant Garamond', serif",
    radius: '999px'
  },
  chatCss: ``
};
