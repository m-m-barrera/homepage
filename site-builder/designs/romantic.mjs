// Classic Romantic. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'romantic',
  name: 'Classic Romantic',
  motif: ['#A8665E', '#C2A15F'],  // the two colours that change to match a couple's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cormorant+Garamond:ital,wght@0,500;1,500&family=Inter:wght@400;500;600;700&display=swap',
  stage: `background: #FBF3F1; color: #5A3A3E; font-family: 'Cormorant Garamond', serif`,
  css: `.env{transition:transform .9s cubic-bezier(.6,0,.3,1) .7s}.open .env{transform:translateY(720px)}.flap{transform-origin:top;transition:transform .6s ease}.open .flap{transform:rotateX(180deg)}.seal{transition:transform .4s ease,opacity .4s ease}.open .seal{transform:scale(1.4);opacity:0}.letter{opacity:0;transform:translateY(420px);transition:transform 1.1s cubic-bezier(.2,.7,.2,1) .6s,opacity .4s ease .6s}.open .letter{opacity:1;transform:none}.petal{position:absolute;top:-30px;width:12px;height:15px;border-radius:60% 0 60% 0;background:#EFC3BC;opacity:0}.open .petal{animation:fall linear infinite}@keyframes fall{0%{opacity:.9;transform:translate(0,0) rotate(0)}100%{opacity:.9;transform:translate(60px,900px) rotate(400deg)}}@keyframes breathe{50%{transform:scale(1.06)}}.closed .seal{animation:breathe 2s ease-in-out infinite}`,
  scene: `
<div aria-hidden="true" style="position: absolute; inset: 0; pointer-events: none"><div class="petal" style="left: 8%; animation-duration: 9s; animation-delay: 1.2s"></div><div class="petal" style="left: 26%; animation-duration: 11s; animation-delay: 2s"></div><div class="petal" style="left: 48%; animation-duration: 10s; animation-delay: 1.5s"></div><div class="petal" style="left: 68%; animation-duration: 12s; animation-delay: 2.6s"></div><div class="petal" style="left: 86%; animation-duration: 9.5s; animation-delay: 1.8s"></div><div class="petal" style="left: 38%; animation-duration: 13s; animation-delay: 3.2s"></div></div>
<div class="letter" style="position: absolute; left: 22px; right: 22px; top: 40px; bottom: 96px; padding: 26px 20px; background: #FFFAF8; border: 1px solid #E9CFC9; box-shadow: 0 12px 30px rgba(90,58,62,.12); display: flex; flex-direction: column; align-items: center; gap: 12px; text-align: center">
<div style="position: absolute; inset: 8px; border: 1px solid #C2A15F; pointer-events: none"></div>
<p style="margin: 0; font-family: 'Inter', sans-serif; font-size: 12px; font-weight: 600; letter-spacing: .3em; color: #80611F">{{INVITED}}</p>
<div style="position: relative; width: 200px; height: 250px"><div style="position: absolute; inset: 0; border-radius: 50%; border: 2px solid #C2A15F"></div><div data-photo style="position: absolute; inset: 8px; border-radius: 50%; background: #EBCFC9; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 13px; color: #8A6A6C">{{photo}}</div></div>
<h1 data-fit style="margin: 4px 0 0; font-family: 'Pinyon Script', cursive; font-weight: 400; font-size: 54px; line-height: 1.05">{{names}}</h1>
<p style="margin: 0; font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 600; letter-spacing: .3em; color: #9A554D">{{dateShort}}</p>
<p style="margin: 0; font-size: 20px">{{place}}</p>
<p style="margin: 0; font-size: 17px; font-style: italic; color: #8A6A6C">Kindly reply by {{deadline}}</p>
</div>
<div class="env" style="position: absolute; left: 20px; right: 20px; top: 300px; height: 240px; perspective: 800px">
<div style="position: absolute; inset: 0; background: #E9BDB5; border-radius: 6px; box-shadow: 0 16px 34px rgba(90,58,62,.2)"></div>
<svg aria-hidden="true" style="position: absolute; inset: 0" width="100%" height="240" viewBox="0 0 350 240" preserveAspectRatio="none"><path d="M0 240 L175 120 L350 240Z" fill="#E2AEA5"/><path d="M0 0 L175 140 L0 240Z" fill="#EDC6BF"/><path d="M350 0 L175 140 L350 240Z" fill="#EDC6BF"/></svg>
<svg class="flap" aria-hidden="true" style="position: absolute; left: 0; top: 0" width="100%" height="140" viewBox="0 0 350 140" preserveAspectRatio="none"><path d="M0 0 H350 L175 140Z" fill="#DFA39A"/></svg>
<div class="seal" style="position: absolute; left: 50%; top: 108px; width: 70px; height: 70px; margin-left: -35px; border-radius: 50%; background: #A8665E; box-shadow: 0 0 0 5px rgba(168,102,94,.35); display: flex; align-items: center; justify-content: center; font-family: 'Pinyon Script', cursive; font-size: 30px; color: #FBE7E2">{{monogram}}</div>
</div>
<p class="cover" style="position: absolute; left: 0; right: 0; top: 200px; margin: 0; text-align: center; font-size: 26px; font-style: italic">A letter, with love</p>
`,
  open: { label: 'Break the seal', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #A05A52; color: #FFFFFF; font-family: 'Inter', sans-serif; font-size: 16px; font-weight: 700` },
  rsvp: { style: `border-radius: 999px; background: #A05A52; color: #FFF; font-family: 'Inter', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #9A554D; border-radius: 999px; background: transparent; color: #9A554D` },
  invite: worlds['romantic'],
  // colours and type for the chat
  chat: {
    bg: '#FBF3F1',
    head: '#FFFAF8',
    them: '#FFFAF8',
    ink: '#5A3A3E',
    me: '#A05A52',
    meInk: '#FFFFFF',
    accent: '#9A554D',
    line: '#E9CFC9',
    mute: '#7E5E60',
    mono: '#80611F',
    body: "'Inter', sans-serif",
    display: "'Pinyon Script', cursive",
    radius: '999px'
  },
  chatCss: ``
};
