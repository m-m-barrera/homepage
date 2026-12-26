// Moody Romance. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'moody',
  name: 'Moody Romance',
  motif: ['#8E2B35', '#C9A96E'],  // the two colours that change to match a couple's motif
  keep: ['#FFC765'],
  fonts: 'https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cormorant+Garamond:ital,wght@0,500;1,500&family=Inter:wght@400;500;600;700&display=swap',
  stage: `background: #0E0809; color: #F1E4D6; font-family: 'Cormorant Garamond', serif`,
  css: `.glow{opacity:0;transition:opacity 1.6s ease .6s;background:radial-gradient(circle at 50% 78%,rgba(142,43,53,.55) 0%,rgba(23,13,16,0) 65%)}.open .glow{opacity:1}.flame{position:absolute;left:50%;top:-34px;width:14px;height:26px;margin-left:-7px;border-radius:50% 50% 45% 45%;background:#FFC765;box-shadow:0 0 22px 8px rgba(255,180,80,.45);transform:scale(0);transform-origin:50% 100%;transition:transform .5s cubic-bezier(.3,1.6,.5,1)}.open .flame{transform:scale(1);transition-delay:var(--i);animation:fl 1.5s ease-in-out infinite;animation-delay:calc(var(--i) + .6s)}@keyframes fl{0%,100%{transform:scale(1) rotate(-2deg)}30%{transform:scale(.9,1.08) rotate(2deg)}60%{transform:scale(1.05,.94)}}`,
  scene: `
<div class="glow" aria-hidden="true" style="position: absolute; inset: 0"></div>
<div style="position: absolute; left: 0; right: 0; top: 46px; display: flex; flex-direction: column; align-items: center; gap: 12px; text-align: center">
<p class="rv" style="--d: 1.2s; margin: 0; font-family: 'Inter', sans-serif; font-size: 12px; font-weight: 600; letter-spacing: .38em; color: #C9A96E">{{INVITED}}</p>
<div class="rv" style="--d: 1.4s; padding: 8px; border: 1px solid #C9A96E"><div data-photo style="width: 220px; height: 280px; background: #3A2329; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 13px; color: #B6A396">{{photo}}</div></div>
<h1 data-fit class="rv" style="--d: 1.7s; margin: 6px 0 0; font-family: 'Pinyon Script', cursive; font-weight: 400; font-size: 46px; line-height: 1.05; color: #C9A96E">{{names}}</h1>
<p class="rv" style="--d: 1.9s; margin: 0; font-size: 22px; font-style: italic">{{dateWords}}</p>
<p class="rv" style="--d: 2s; margin: 0; font-family: 'Inter', sans-serif; font-size: 12px; font-weight: 600; letter-spacing: .2em; color: #B6A396">{{PLACE}} · REPLY BY {{DEADLINE}}</p>
</div>
<div aria-hidden="true" style="position: absolute; left: 50%; top: 610px; width: 200px; height: 110px; margin-left: -100px"><div style="position: absolute; left: 30px; bottom: 0; width: 26px; height: 70px; border-radius: 4px 4px 2px 2px; background: #EFE3D2"><div style="position: absolute; left: 12px; top: -8px; width: 2px; height: 8px; background: #3A2A20"></div><div class="flame" style="--i: 0.15s"></div></div><div style="position: absolute; left: 87px; bottom: 0; width: 26px; height: 104px; border-radius: 4px 4px 2px 2px; background: #EFE3D2"><div style="position: absolute; left: 12px; top: -8px; width: 2px; height: 8px; background: #3A2A20"></div><div class="flame" style="--i: 0.35s"></div></div><div style="position: absolute; left: 144px; bottom: 0; width: 26px; height: 56px; border-radius: 4px 4px 2px 2px; background: #EFE3D2"><div style="position: absolute; left: 12px; top: -8px; width: 2px; height: 8px; background: #3A2A20"></div><div class="flame" style="--i: 0.55s"></div></div></div>
<p class="cover" style="position: absolute; left: 0; right: 0; top: 330px; margin: 0; text-align: center; font-size: 28px; font-style: italic; color: #B6A396">It’s dark in here…</p>
`,
  open: { label: 'Light the candles', style: `padding: 15px 30px; border: 1px solid #C9A96E; border-radius: 4px; background: #0E0809; color: #E8D3A8; font-family: 'Inter', sans-serif; font-size: 15px; font-weight: 700; letter-spacing: .08em` },
  rsvp: { style: `border-radius: 4px; background: #8E2B35; color: #F7EDE2; font-family: 'Inter', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1px solid #C9A96E; border-radius: 4px; background: transparent; color: #C9A96E` },
  invite: worlds['moody'],
  // colours and type for the chat
  chat: {
    bg: '#170D10',
    head: '#1E1216',
    them: '#2C1B20',
    ink: '#F1E4D6',
    me: '#8E2B35',
    meInk: '#F7EDE2',
    accent: '#E8D3A8',
    line: '#46303A',
    mute: '#B6A396',
    mono: '#C9A96E',
    body: "'Inter', sans-serif",
    display: "'Pinyon Script', cursive",
    radius: '4px'
  },
  chatCss: ``
};
