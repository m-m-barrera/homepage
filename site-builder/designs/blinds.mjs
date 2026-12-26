// Window Blinds. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'blinds',
  name: 'Window Blinds',
  motif: ['#D2691E', '#8C8474'],  // the two colours that change to match a couple's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #F1EFEA; color: #1C1C1C; font-family: 'DM Sans', sans-serif`,
  css: `.sl{position:absolute;left:0;right:0;height:32px;background:#FAF8F3;box-shadow:0 2px 0 rgba(0,0,0,.15);transform-origin:center;transition:transform .7s ease;transition-delay:var(--i)}.open .sl{transform:rotateX(85deg)}`,
  scene: `
<div style="position: absolute; left: 30px; right: 30px; top: 50px; height: 430px; border: 10px solid #2B2B2B; border-radius: 6px; overflow: hidden; background: #FFFFFF; perspective: 600px">
<div data-photo style="position: absolute; inset: 20px; border-radius: 4px; background: #D9D4CA; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 13px; color: #1C1C1C">{{photo}}</div><div class="sl" style="--i: 0.00s; top: 0px"></div><div class="sl" style="--i: 0.05s; top: 34px"></div><div class="sl" style="--i: 0.10s; top: 68px"></div><div class="sl" style="--i: 0.15s; top: 102px"></div><div class="sl" style="--i: 0.20s; top: 136px"></div><div class="sl" style="--i: 0.25s; top: 170px"></div><div class="sl" style="--i: 0.30s; top: 204px"></div><div class="sl" style="--i: 0.35s; top: 238px"></div><div class="sl" style="--i: 0.40s; top: 272px"></div><div class="sl" style="--i: 0.45s; top: 306px"></div><div class="sl" style="--i: 0.50s; top: 340px"></div><div class="sl" style="--i: 0.55s; top: 374px"></div><div class="sl" style="--i: 0.60s; top: 408px"></div><div class="sl" style="--i: 0.65s; top: 442px"></div></div>
<div aria-hidden="true" style="position: absolute; left: 20px; right: 20px; top: 500px; height: 14px; border-radius: 4px; background: #2B2B2B"></div>
<div style="position: absolute; left: 20px; right: 20px; top: 536px; text-align: center; color: #1C1C1C"><p class="rv" style="--d: 1.5s; margin: 0; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: .3em; color: #A84C0E">{{INVITED}}</p><h1 data-fit class="rv" style="--d: 1.7s; margin: 8px 0 0; font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 40px; line-height: 1.02">{{names}}</h1><p class="rv" style="--d: 1.9s; margin: 10px 0 0; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700">{{date}} · {{place}}</p><p class="rv" style="--d: 2.0s; margin: 4px 0 0; font-family: 'DM Sans', sans-serif; font-size: 14px">Kindly reply by {{deadline}}</p></div>
`,
  open: { label: 'Open the blinds', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #B0500F; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border-radius: 999px; background: #B0500F; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #A84C0E; border-radius: 999px; background: #F1EFEA; color: #A84C0E` },
  invite: worlds['blinds'],
  // colours and type for the chat
  chat: {
    bg: '#F1EFEA',
    head: '#FFFFFF',
    them: '#FFFFFF',
    ink: '#1C1C1C',
    me: '#B0500F',
    meInk: '#FFFFFF',
    accent: '#A84C0E',
    line: '#D9D4CA',
    mute: '#5F5B54',
    mono: '#A84C0E',
    body: "'DM Sans', sans-serif",
    display: "'Space Grotesk', sans-serif",
    radius: '8px'
  },
  chatCss: `main{background-image:repeating-linear-gradient(#FFFFFF00 0 32px,#E4E0D7 32px 34px);background-attachment:local}`
};
