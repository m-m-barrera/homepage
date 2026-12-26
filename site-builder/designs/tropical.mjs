// Tropical Beach. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'tropical',
  name: 'Tropical Beach',
  motif: ['#BF4826', '#1E8C86'],  // the two colours that change to match a couple's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: #BFE6E0; color: #12403F; font-family: 'DM Sans', sans-serif`,
  css: `@keyframes wave{to{transform:translateX(-390px)}}.w1{animation:wave 8s linear infinite}.w2{animation:wave 5s linear infinite reverse}@keyframes bob{0%,100%{transform:translateY(0) rotate(-14deg)}50%{transform:translateY(-12px) rotate(-6deg)}}.bottle{animation:bob 2.4s ease-in-out infinite;transition:opacity .5s}.open .bottle{opacity:0}.scroll{transform:scaleY(0);transform-origin:top;transition:transform 1.2s cubic-bezier(.3,.8,.3,1) .5s}.open .scroll{transform:none}`,
  scene: `
<div aria-hidden="true" style="position: absolute; right: 30px; top: 40px; width: 90px; height: 90px; border-radius: 50%; background: #FFC86B"></div>
<svg aria-hidden="true" style="position: absolute; left: 0; bottom: 0; width: 200%; height: 360px" preserveAspectRatio="none" viewBox="0 0 780 360"><path class="w1" d="M0 60 Q 49 35 98 60 T 195 60 T 293 60 T 390 60 T 488 60 T 585 60 T 683 60 T 780 60 V360 H0Z" fill="#5BBFB3"/><path class="w2" d="M0 110 Q 49 90 98 110 T 195 110 T 293 110 T 390 110 T 488 110 T 585 110 T 683 110 T 780 110 V360 H0Z" fill="#1E8C86"/></svg>
<svg class="bottle" aria-hidden="true" style="position: absolute; left: 50%; margin-left: -65px; top: 400px" width="130" height="70" viewBox="0 0 130 70"><rect x="10" y="15" width="80" height="40" rx="18" fill="#BFEDE0" stroke="#12403F" stroke-width="2.5" opacity=".9"/><rect x="88" y="26" width="26" height="18" rx="4" fill="#BFEDE0" stroke="#12403F" stroke-width="2.5"/><rect x="112" y="27" width="12" height="16" rx="3" fill="#A5673F"/><rect x="26" y="26" width="48" height="18" rx="9" fill="#FFF4DC"/></svg>
<p class="cover" style="position: absolute; left: 0; right: 0; top: 180px; margin: 0; text-align: center; font-family: 'Fredoka', sans-serif; font-size: 28px; font-weight: 600">Something washed<br>up on the shore…</p>
<div class="scroll" style="position: absolute; left: 26px; right: 26px; top: 40px; bottom: 100px; padding: 22px 20px; border-radius: 14px; background: #FFF8E8; box-shadow: 0 16px 34px rgba(18,64,63,.2); display: flex; flex-direction: column; align-items: center; gap: 10px; text-align: center">
<div data-photo style="width: 100%; height: 380px; border-radius: 12px; background: #9FD3CB; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 13px; color: #12403F">{{photo}}</div>
<p style="margin: 6px 0 0; font-size: 12px; font-weight: 700; letter-spacing: .32em; color: #1E8C86">{{INVITED}}</p>
<h1 data-fit style="margin: 0; font-family: 'Fredoka', sans-serif; font-weight: 600; font-size: 40px; line-height: 1.05">{{names}}</h1>
<p style="margin: 0; font-size: 16px; font-weight: 700; color: #C9502F">{{date}}</p>
<p style="margin: 0; font-size: 14px; color: #3F6766">{{place}} · Kindly reply by {{deadline}}</p>
</div>
`,
  open: { label: 'Open the bottle', style: `padding: 15px 30px; border: none; border-radius: 18px; background: #E0603F; color: #FFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700` },
  rsvp: { style: `border-radius: 18px; background: #E0603F; color: #FFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: none; border-radius: 18px; background: #FFF8E8; color: #12403F` },
  invite: worlds['tropical'],
  // colours and type for the chat
  chat: {
    bg: '#D9F0EC',
    head: '#FFF8E8',
    them: '#FFF8E8',
    ink: '#12403F',
    me: '#BF4826',
    meInk: '#FFFFFF',
    accent: '#B24020',
    line: '#A9D9D1',
    mute: '#3F6766',
    mono: '#B24020',
    body: "'DM Sans', sans-serif",
    display: "'Fredoka', sans-serif",
    radius: '18px'
  },
  chatCss: ``
};
