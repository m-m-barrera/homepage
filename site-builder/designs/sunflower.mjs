// Sunflower. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'sunflower',
  name: 'Sunflower',
  motif: ['#7A4E1D', '#F6B71C'],  // the two colours that change to match a couple's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;1,500&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #FFF8E1; color: #3E2F12; font-family: 'DM Sans', sans-serif`,
  css: `.fl{position:absolute;left:50%;top:210px;width:0;height:0}.pt{position:absolute;left:-34px;top:-120px;width:68px;height:120px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#F6B71C;transform-origin:34px 120px;transform:rotate(var(--r)) scale(0);transition:transform .8s cubic-bezier(.3,1.4,.5,1);transition-delay:var(--i)}.p2{background:#FFD447;width:50px;left:-25px;height:96px;top:-96px;transform-origin:25px 96px}.open .pt{transform:rotate(var(--r)) scale(1)}.ctr{transform:scale(.6);transition:transform .6s ease .2s}.open .ctr{transform:scale(1)}@keyframes sp{to{transform:rotate(360deg)}}.open .fl{animation:sp 60s linear infinite 1.5s}`,
  scene: `
<div class="fl" aria-hidden="true"><div class="pt" style="--r: 0deg; --i: 0.00s"></div><div class="pt" style="--r: 30deg; --i: 0.05s"></div><div class="pt" style="--r: 60deg; --i: 0.10s"></div><div class="pt" style="--r: 90deg; --i: 0.15s"></div><div class="pt" style="--r: 120deg; --i: 0.20s"></div><div class="pt" style="--r: 150deg; --i: 0.25s"></div><div class="pt" style="--r: 180deg; --i: 0.30s"></div><div class="pt" style="--r: 210deg; --i: 0.35s"></div><div class="pt" style="--r: 240deg; --i: 0.40s"></div><div class="pt" style="--r: 270deg; --i: 0.45s"></div><div class="pt" style="--r: 300deg; --i: 0.50s"></div><div class="pt" style="--r: 330deg; --i: 0.55s"></div><div class="pt p2" style="--r: 15deg; --i: 0.30s"></div><div class="pt p2" style="--r: 45deg; --i: 0.35s"></div><div class="pt p2" style="--r: 75deg; --i: 0.40s"></div><div class="pt p2" style="--r: 105deg; --i: 0.45s"></div><div class="pt p2" style="--r: 135deg; --i: 0.50s"></div><div class="pt p2" style="--r: 165deg; --i: 0.55s"></div><div class="pt p2" style="--r: 195deg; --i: 0.60s"></div><div class="pt p2" style="--r: 225deg; --i: 0.65s"></div><div class="pt p2" style="--r: 255deg; --i: 0.70s"></div><div class="pt p2" style="--r: 285deg; --i: 0.75s"></div><div class="pt p2" style="--r: 315deg; --i: 0.80s"></div><div class="pt p2" style="--r: 345deg; --i: 0.85s"></div></div>
<div class="ctr" style="position: absolute; left: 50%; top: 135px; width: 150px; height: 150px; margin-left: -75px; border-radius: 50%; padding: 6px; background: #7A4E1D"><div data-photo style="width: 100%; height: 100%; border-radius: 50%; background: #F6E2B3; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 12px; color: #3E2F12">{{photo}}</div></div>
<div style="position: absolute; left: 20px; right: 20px; top: 390px; text-align: center; color: #3E2F12"><p class="rv" style="--d: 1.3s; margin: 0; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: .3em; color: #7A4E1D">{{INVITED}}</p><h1 data-fit class="rv" style="--d: 1.5s; margin: 8px 0 0; font-family: 'Fraunces', serif; font-weight: 700; font-size: 46px; line-height: 1.02">{{names}}</h1><p class="rv" style="--d: 1.7s; margin: 10px 0 0; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700">{{date}} · {{place}}</p><p class="rv" style="--d: 1.8s; margin: 4px 0 0; font-family: 'DM Sans', sans-serif; font-size: 14px">Kindly reply by {{deadline}}</p></div><p class="cover" style="position: absolute; left: 20px; right: 20px; top: 420px; margin: 0; text-align: center; font-family: 'Fraunces', serif; font-size: 28px; font-style: italic; color: #3E2F12">Something is growing…</p>
`,
  open: { label: 'Let it bloom', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #7A4E1D; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border-radius: 999px; background: #7A4E1D; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #7A4E1D; border-radius: 999px; background: #FFF8E1; color: #7A4E1D` },
  invite: worlds['sunflower'],
  // colours and type for the chat
  chat: {
    bg: '#FFF8E1',
    head: '#FFFDF5',
    them: '#FFFFFF',
    ink: '#3E2F12',
    me: '#7A4E1D',
    meInk: '#FFFFFF',
    accent: '#7A4E1D',
    line: '#F0DDA0',
    mute: '#6E5A33',
    mono: '#7A4E1D',
    body: "'DM Sans', sans-serif",
    display: "'Fraunces', serif",
    radius: '999px'
  },
  chatCss: ``
};
