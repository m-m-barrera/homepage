// Beach Sunset. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'beach-sunset',
  name: 'Beach Sunset',
  motif: ['#F57C51', '#5B7DB1'],  // the two colours that change to match a couple's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;1,500&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #FFE9D6; color: #3A2318; font-family: 'DM Sans', sans-serif`,
  css: `.sun{transform:translateY(240px);transition:transform 1.8s cubic-bezier(.2,.7,.2,1)}.open .sun{transform:none}.sky{transition:opacity 1.6s ease}.open .sky{opacity:0}@keyframes sw{50%{transform:rotate(3deg)}}.sway{transform-origin:50% 100%;animation:sw 4s ease-in-out infinite}`,
  scene: `
<div class="sky" aria-hidden="true" style="position: absolute; inset: 0; background: #5B7DB1"></div>
<div class="sun" aria-hidden="true" style="position: absolute; left: 50%; top: 150px; width: 240px; height: 240px; margin-left: -120px; border-radius: 50%; background: #F57C51"></div>
<div aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 360px; bottom: 0; background: #F2C99A"></div>

<svg class="sway" aria-hidden="true" style="position: absolute; left: 10px; top: 250px; animation-delay: 0s" width="70" height="120" viewBox="0 0 70 120"><path d="M35 120 C 33 80 38 50 34 20" stroke="#3A2318" stroke-width="4" fill="none"/><path d="M34 20 C 10 10 0 26 2 34 M34 20 C 58 8 70 24 68 32 M34 20 C 20 0 40 -4 44 6" stroke="#3A2318" stroke-width="5" fill="none" stroke-linecap="round"/></svg><svg class="sway" aria-hidden="true" style="position: absolute; right: 20px; top: 250px; animation-delay: -1s" width="70" height="120" viewBox="0 0 70 120"><path d="M35 120 C 33 80 38 50 34 20" stroke="#3A2318" stroke-width="4" fill="none"/><path d="M34 20 C 10 10 0 26 2 34 M34 20 C 58 8 70 24 68 32 M34 20 C 20 0 40 -4 44 6" stroke="#3A2318" stroke-width="5" fill="none" stroke-linecap="round"/></svg>
<div style="position: absolute; left: 20px; right: 20px; top: 450px; text-align: center; color: #3A2318"><p class="rv" style="--d: 1.4s; margin: 0; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: .3em; color: #3F5F92">{{INVITED}}</p><h1 data-fit class="rv" style="--d: 1.6s; margin: 8px 0 0; font-family: 'Fraunces', serif; font-weight: 700; font-size: 46px; line-height: 1.02">{{names}}</h1><p class="rv" style="--d: 1.8s; margin: 10px 0 0; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700">{{date}} · {{place}}</p><p class="rv" style="--d: 1.9s; margin: 4px 0 0; font-family: 'DM Sans', sans-serif; font-size: 14px">Kindly reply by {{deadline}}</p></div>
`,
  open: { label: 'Watch the sunset', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #BF4519; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border-radius: 999px; background: #BF4519; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #B03F15; border-radius: 999px; background: #FFE9D6; color: #B03F15` },
  invite: worlds['beach-sunset'],
  // colours and type for the chat
  chat: {
    bg: '#FFE9D6',
    head: '#FFF6EC',
    them: '#FFF6EC',
    ink: '#3A2318',
    me: '#BF4519',
    meInk: '#FFFFFF',
    accent: '#B03F15',
    line: '#F2C99A',
    mute: '#7A5644',
    mono: '#3F5F92',
    body: "'DM Sans', sans-serif",
    display: "'Fraunces', serif",
    radius: '999px'
  },
  chatCss: ``
};
