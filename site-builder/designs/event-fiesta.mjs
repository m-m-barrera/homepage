// Barrio fiesta. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-fiesta',
  name: 'Barrio fiesta',
  motif: ['#E63946', '#FFB703'],  // the two colours that change to match a client's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Bungee&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #FFF3D6; color: #3B2416; font-family: 'DM Sans', sans-serif`,
  css: `.sun{transform:translateY(240px);transition:transform 1.8s cubic-bezier(.2,.7,.2,1)}.open .sun{transform:none}.sky{transition:opacity 1.6s ease}.open .sky{opacity:0}@keyframes sw{50%{transform:rotate(3deg)}}.sway{transform-origin:50% 100%;animation:sw 4s ease-in-out infinite}`,
  scene: `
<div class="sky" aria-hidden="true" style="position: absolute; inset: 0; background: #7EC8E3"></div>
<div class="sun" aria-hidden="true" style="position: absolute; left: 50%; top: 150px; width: 240px; height: 240px; margin-left: -120px; border-radius: 50%; background: #FFB703"></div>
<div aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 360px; height: 484px; background: #F4D9A8"></div>
<div aria-hidden="true" style="position: absolute; left: 50%; top: 0; width: 390px; height: 780px; margin-left: -195px"><svg aria-hidden="true" style="position: absolute; left: 0; top: 30px" width="390" height="70" viewBox="0 0 390 70"><path d="M0 10 Q195 60 390 10" stroke="#5B4A3A" fill="none"/><path d="M6 12 l12 22 l12 -22Z" fill="#E63946"/><path d="M34 20 l12 22 l12 -22Z" fill="#FFD166"/><path d="M62 27 l12 22 l12 -22Z" fill="#2A9D8F"/><path d="M90 34 l12 22 l12 -22Z" fill="#F4A261"/><path d="M118 39 l12 22 l12 -22Z" fill="#3A86FF"/><path d="M146 43 l12 22 l12 -22Z" fill="#E63946"/><path d="M174 45 l12 22 l12 -22Z" fill="#FFD166"/><path d="M202 46 l12 22 l12 -22Z" fill="#2A9D8F"/><path d="M230 45 l12 22 l12 -22Z" fill="#F4A261"/><path d="M258 41 l12 22 l12 -22Z" fill="#3A86FF"/><path d="M286 37 l12 22 l12 -22Z" fill="#E63946"/><path d="M314 31 l12 22 l12 -22Z" fill="#FFD166"/><path d="M342 24 l12 22 l12 -22Z" fill="#2A9D8F"/><path d="M370 16 l12 22 l12 -22Z" fill="#F4A261"/></svg></div>
<div aria-hidden="true" style="position: absolute; left: 50%; top: 44px; width: 390px; height: 780px; margin-left: -195px; transform: scaleX(-1); opacity: .85"><svg aria-hidden="true" style="position: absolute; left: 0; top: 30px" width="390" height="70" viewBox="0 0 390 70"><path d="M0 10 Q195 60 390 10" stroke="#5B4A3A" fill="none"/><path d="M6 12 l12 22 l12 -22Z" fill="#E63946"/><path d="M34 20 l12 22 l12 -22Z" fill="#FFD166"/><path d="M62 27 l12 22 l12 -22Z" fill="#2A9D8F"/><path d="M90 34 l12 22 l12 -22Z" fill="#F4A261"/><path d="M118 39 l12 22 l12 -22Z" fill="#3A86FF"/><path d="M146 43 l12 22 l12 -22Z" fill="#E63946"/><path d="M174 45 l12 22 l12 -22Z" fill="#FFD166"/><path d="M202 46 l12 22 l12 -22Z" fill="#2A9D8F"/><path d="M230 45 l12 22 l12 -22Z" fill="#F4A261"/><path d="M258 41 l12 22 l12 -22Z" fill="#3A86FF"/><path d="M286 37 l12 22 l12 -22Z" fill="#E63946"/><path d="M314 31 l12 22 l12 -22Z" fill="#FFD166"/><path d="M342 24 l12 22 l12 -22Z" fill="#2A9D8F"/><path d="M370 16 l12 22 l12 -22Z" fill="#F4A261"/></svg></div>
<div aria-hidden="true" style="position: absolute; left: 50%; top: 0; width: 390px; height: 780px; margin-left: -195px"><svg class="sway" aria-hidden="true" style="position: absolute; left: 20px; top: 250px; animation-delay: -0s" width="70" height="120" viewBox="0 0 70 120"><path d="M35 120 C 33 80 38 50 34 20" stroke="#3B2416" stroke-width="4" fill="none"/><path d="M34 20 C 10 10 0 26 2 34 M34 20 C 58 8 70 24 68 32 M34 20 C 20 0 40 -4 44 6" stroke="#3B2416" stroke-width="5" fill="none" stroke-linecap="round"/></svg><svg class="sway" aria-hidden="true" style="position: absolute; left: 290px; top: 250px; animation-delay: -1s" width="70" height="120" viewBox="0 0 70 120"><path d="M35 120 C 33 80 38 50 34 20" stroke="#3B2416" stroke-width="4" fill="none"/><path d="M34 20 C 10 10 0 26 2 34 M34 20 C 58 8 70 24 68 32 M34 20 C 20 0 40 -4 44 6" stroke="#3B2416" stroke-width="5" fill="none" stroke-linecap="round"/></svg></div>
<div style="position: absolute; left: 20px; right: 20px; top: 420px; text-align: center">
<p class="rv" style="--d: 1.40s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #A31B28">TARA, PISTA TAYO!</p>
<h1 data-fit class="rv" style="--d: 1.55s; margin: 8px 0 0; font-family: 'Bungee', sans-serif; font-weight: 400; font-size: 40px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 1.70s; margin: 4px 0 0; font-family: 'Bungee', sans-serif; font-size: 24px; line-height: 1.2; font-size: 17px">{{TURNS}}</p>
<p class="rv" style="--d: 1.85s; margin: 14px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 2.00s; margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p class="rv" style="--d: 2.15s; margin: 4px 0 0; font-size: 14px; color: #5E4230">Kindly reply by {{deadline}}</p></div>
`,
  open: { label: 'Start the fiesta', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #FFB703; color: #3B2416; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #B3202E; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #B3202E; border-radius: 999px; background: transparent; color: #B3202E` },
  invite: worlds['event-fiesta'],
  // colours and type for the chat
  chat: {
    bg: '#FFF3D6',
    head: '#FFFFFF',
    them: '#FFFFFF',
    ink: '#3B2416',
    me: '#B3202E',
    meInk: '#FFFFFF',
    accent: '#B3202E',
    line: '#EFD9A8',
    mute: '#6B4D38',
    mono: '#A31B28',
    body: "'DM Sans', sans-serif",
    display: "'Bungee', sans-serif",
    radius: '18px'
  },
  chatCss: `.who b{font-size:17px;font-weight:400}`
};
