// Boho. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'boho',
  name: 'Boho',
  motif: ['#B85F3C', '#D9BE96'],  // the two colours that change to match a couple's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;1,500&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: #CDB8A6; color: #5B3A29; font-family: 'DM Sans', sans-serif; transition: background 1.6s ease`,
  css: `.open{background:#F2E3D3!important}.sun{transform:translateY(260px);transition:transform 1.8s cubic-bezier(.2,.7,.2,1)}.open .sun{transform:none}.arch{transform:scaleY(0);transform-origin:bottom;transition:transform 1s cubic-bezier(.2,.7,.2,1)}.open .arch{transform:none;transition-delay:var(--d)}@keyframes sway{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}.grass{transform-origin:50% 100%;animation:sway 4.5s ease-in-out infinite}`,
  scene: `
<div style="position: absolute; left: 0; right: 0; top: 0; height: 450px; overflow: hidden">
<div class="sun" aria-hidden="true" style="position: absolute; left: 50%; top: 50px; width: 280px; height: 280px; margin-left: -140px; border-radius: 50%; background: #E9A97A"></div>
<div class="arch" aria-hidden="true" style="--d: .8s; position: absolute; left: 50%; bottom: 0; width: 330px; height: 320px; margin-left: -165px; box-sizing: border-box; border-radius: 165px 165px 0 0; border: 20px solid #B85F3C; border-bottom: none"></div>
<div class="arch" aria-hidden="true" style="--d: 1s; position: absolute; left: 50%; bottom: 0; width: 290px; height: 300px; margin-left: -145px; box-sizing: border-box; border-radius: 145px 145px 0 0; border: 16px solid #D9906E; border-bottom: none"></div>
<div class="arch" style="--d: 1.2s; position: absolute; left: 50%; bottom: 0; width: 258px; height: 284px; margin-left: -129px"><div data-photo style="width: 100%; height: 100%; border-radius: 129px 129px 0 0; background: #E2C7A9; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 13px; color: #7A5A47">{{photo}}</div></div>
<svg class="grass" aria-hidden="true" style="position: absolute; left: -16px; bottom: 0" width="110" height="210" viewBox="0 0 110 210"><path d="M20 200 Q 28 120 34 40" stroke="#D9BE96" stroke-width="4.0" stroke-linecap="round" fill="none"/><ellipse cx="34" cy="40" rx="7" ry="22" fill="#E8D3B0" transform="rotate(20 34 40)"/><path d="M20 200 Q 34 110 43 32" stroke="#D9BE96" stroke-width="3.4" stroke-linecap="round" fill="none"/><ellipse cx="43" cy="32" rx="7" ry="22" fill="#E8D3B0" transform="rotate(26 43 32)"/><path d="M20 200 Q 40 100 52 24" stroke="#D9BE96" stroke-width="2.8" stroke-linecap="round" fill="none"/><ellipse cx="52" cy="24" rx="7" ry="22" fill="#E8D3B0" transform="rotate(32 52 24)"/><path d="M20 200 Q 46 90 61 16" stroke="#D9BE96" stroke-width="2.2" stroke-linecap="round" fill="none"/><ellipse cx="61" cy="16" rx="7" ry="22" fill="#E8D3B0" transform="rotate(38 61 16)"/></svg>
<svg class="grass" aria-hidden="true" style="position: absolute; right: -16px; bottom: 0; animation-delay: -2s" width="110" height="210" viewBox="0 0 110 210"><path d="M90 200 Q 82 120 76 40" stroke="#D9BE96" stroke-width="4.0" stroke-linecap="round" fill="none"/><ellipse cx="76" cy="40" rx="7" ry="22" fill="#E8D3B0" transform="rotate(-20 76 40)"/><path d="M90 200 Q 76 110 67 32" stroke="#D9BE96" stroke-width="3.4" stroke-linecap="round" fill="none"/><ellipse cx="67" cy="32" rx="7" ry="22" fill="#E8D3B0" transform="rotate(-26 67 32)"/><path d="M90 200 Q 70 100 58 24" stroke="#D9BE96" stroke-width="2.8" stroke-linecap="round" fill="none"/><ellipse cx="58" cy="24" rx="7" ry="22" fill="#E8D3B0" transform="rotate(-32 58 24)"/><path d="M90 200 Q 64 90 49 16" stroke="#D9BE96" stroke-width="2.2" stroke-linecap="round" fill="none"/><ellipse cx="49" cy="16" rx="7" ry="22" fill="#E8D3B0" transform="rotate(-38 49 16)"/></svg>
</div>
<div style="position: absolute; left: 0; right: 0; top: 450px; height: 4px; background: #B85F3C"></div>
<div style="position: absolute; left: 0; right: 0; top: 480px; text-align: center">
<p class="rv" style="--d: 1.5s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .32em; color: #9C4826">{{INVITED}}</p>
<h1 data-fit class="rv" style="--d: 1.7s; margin: 8px 0 0; font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 500; font-size: 52px; line-height: 1">{{names}}</h1>
<p class="rv" style="--d: 1.9s; margin: 12px 0 0; font-size: 15px; font-weight: 500; letter-spacing: .12em">{{dateShort}} · {{PLACE}}</p>
<p class="rv" style="--d: 2s; margin: 8px 0 0; font-size: 14px; color: #7A5A47">Kindly reply by {{deadline}}</p>
</div>
`,
  open: { label: 'Wait for golden hour', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #A54E2C; color: #FFF6EC; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700` },
  rsvp: { style: `border-radius: 999px; background: #A54E2C; color: #FFF6EC; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #9C4826; border-radius: 999px; background: transparent; color: #9C4826` },
  invite: worlds['boho'],
  // colours and type for the chat
  chat: {
    bg: '#F2E3D3',
    head: '#FBF2E7',
    them: '#FBF2E7',
    ink: '#5B3A29',
    me: '#A54E2C',
    meInk: '#FFF9F2',
    accent: '#9C4826',
    line: '#E2C7A9',
    mute: '#765643',
    mono: '#9C4826',
    body: "'DM Sans', sans-serif",
    display: "'Cormorant Garamond', serif",
    radius: '999px'
  },
  chatCss: ``
};
