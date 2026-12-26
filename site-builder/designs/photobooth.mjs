// Photobooth Strip. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'photobooth',
  name: 'Photobooth Strip',
  motif: ['#D64545', '#3A2A2E'],  // the two colours that change to match a couple's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #F7E8E8; color: #3A2A2E; font-family: 'DM Sans', sans-serif`,
  css: `.pol{transform:rotate(-3deg)}.open .pol{animation:shake .45s ease-in-out 2}@keyframes shake{25%{transform:rotate(-7deg) translateX(-6px)}75%{transform:rotate(2deg) translateX(6px)}}.dev{position:absolute;inset:0;background:#1F1D1B;transition:opacity 3s ease 1s}.open .dev{opacity:0}`,
  scene: `
<div class="pol" style="position: absolute; left: 50%; top: 40px; width: 160px; margin-left: -80px; padding: 10px 10px 40px; background: #FFFFFF; box-shadow: 0 14px 30px rgba(0,0,0,.2)"><div style="position: relative; height: 92px; margin-bottom: 8px; overflow: hidden"><div data-photo style="width: 100%; height: 100%; background: #E8CFC9; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 11px; color: #3A2A2E">{{photo}}</div><div class="dev" aria-hidden="true" style="transition-delay: 1.0s"></div></div><div style="position: relative; height: 92px; margin-bottom: 8px; overflow: hidden"><div data-photo style="filter: grayscale(1); width: 100%; height: 100%; background: #E8CFC9; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 11px; color: #3A2A2E">{{photo}}</div><div class="dev" aria-hidden="true" style="transition-delay: 1.4s"></div></div><div style="position: relative; height: 92px; margin-bottom: 8px; overflow: hidden"><div data-photo style="transform: scale(1.3); width: 100%; height: 100%; background: #E8CFC9; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 11px; color: #3A2A2E">{{photo}}</div><div class="dev" aria-hidden="true" style="transition-delay: 1.8s"></div></div><div style="position: relative; height: 92px; margin-bottom: 8px; overflow: hidden"><div data-photo style="filter: sepia(.55); width: 100%; height: 100%; background: #E8CFC9; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 11px; color: #3A2A2E">{{photo}}</div><div class="dev" aria-hidden="true" style="transition-delay: 2.2s"></div></div><p data-fit style="position: absolute; left: 0; right: 0; bottom: 10px; margin: 0; text-align: center; font-family: 'Caveat', cursive; font-size: 18px; color: #3A2A2E">{{monogram}} · {{dateShort}}</p></div>
<div style="position: absolute; left: 20px; right: 20px; top: 512px; text-align: center; color: #3A2A2E"><p class="rv" style="--d: 3.2s; margin: 0; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: .3em; color: #B32E2E">{{INVITED}}</p><h1 data-fit class="rv" style="--d: 3.4s; margin: 8px 0 0; font-family: 'Caveat', cursive; font-weight: 700; font-size: 50px; line-height: 1.02">{{names}}</h1><p class="rv" style="--d: 3.6s; margin: 10px 0 0; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700">{{date}} · {{place}}</p><p class="rv" style="--d: 3.7s; margin: 4px 0 0; font-family: 'DM Sans', sans-serif; font-size: 14px">Kindly reply by {{deadline}}</p></div><p class="cover" style="position: absolute; left: 20px; right: 20px; top: 600px; margin: 0; text-align: center; font-family: 'Caveat', cursive; font-size: 28px; font-style: italic; color: #3A2A2E">Say cheese!</p>
`,
  open: { label: 'Take the photos', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #C23434; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border-radius: 999px; background: #C23434; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #B32E2E; border-radius: 999px; background: #F7E8E8; color: #B32E2E` },
  invite: worlds['photobooth'],
  // colours and type for the chat
  chat: {
    bg: '#F7E8E8',
    head: '#FFFAFA',
    them: '#FFFAFA',
    ink: '#3A2A2E',
    me: '#C23434',
    meInk: '#FFFFFF',
    accent: '#B32E2E',
    line: '#EBCFCF',
    mute: '#75585D',
    mono: '#B32E2E',
    body: "'DM Sans', sans-serif",
    display: "'Caveat', cursive",
    radius: '999px'
  },
  chatCss: `.who b{font-weight:700;font-size:26px}`
};
