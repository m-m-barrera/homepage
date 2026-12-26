// Retro 70s. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'retro',
  name: 'Retro 70s',
  motif: ['#D2541A', '#E9A92E'],  // the two colours that change to match a couple's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: #FFF1C9; color: #4A2A12; font-family: 'Fredoka', sans-serif`,
  css: `@keyframes spin{to{transform:rotate(360deg)}}.rays{opacity:0;transition:opacity 1s ease 1s;animation:spin 30s linear infinite}.open .rays{opacity:1}.scr{transform:scale(1,.01);opacity:0;transition:transform .5s cubic-bezier(.2,.8,.2,1) .25s,opacity .1s .2s}.open .scr{transform:none;opacity:1}.dot{transition:opacity .2s}.open .dot{opacity:0}@keyframes stat{50%{opacity:.6}}.closed .dot{animation:stat 1.2s steps(2) infinite}@keyframes slide{to{transform:translateX(-200px)}}.stripes{animation:slide 5s linear infinite}`,
  scene: `
<svg class="rays" aria-hidden="true" style="position: absolute; left: 50%; top: -130px; margin-left: -300px" width="600" height="600" viewBox="0 0 400 400"><path d="M200 200 L190 0 L210 0Z" fill="#F6C96B" transform="rotate(0 200 200)"/><path d="M200 200 L190 0 L210 0Z" fill="#F6C96B" transform="rotate(20 200 200)"/><path d="M200 200 L190 0 L210 0Z" fill="#F6C96B" transform="rotate(40 200 200)"/><path d="M200 200 L190 0 L210 0Z" fill="#F6C96B" transform="rotate(60 200 200)"/><path d="M200 200 L190 0 L210 0Z" fill="#F6C96B" transform="rotate(80 200 200)"/><path d="M200 200 L190 0 L210 0Z" fill="#F6C96B" transform="rotate(100 200 200)"/><path d="M200 200 L190 0 L210 0Z" fill="#F6C96B" transform="rotate(120 200 200)"/><path d="M200 200 L190 0 L210 0Z" fill="#F6C96B" transform="rotate(140 200 200)"/><path d="M200 200 L190 0 L210 0Z" fill="#F6C96B" transform="rotate(160 200 200)"/><path d="M200 200 L190 0 L210 0Z" fill="#F6C96B" transform="rotate(180 200 200)"/><path d="M200 200 L190 0 L210 0Z" fill="#F6C96B" transform="rotate(200 200 200)"/><path d="M200 200 L190 0 L210 0Z" fill="#F6C96B" transform="rotate(220 200 200)"/><path d="M200 200 L190 0 L210 0Z" fill="#F6C96B" transform="rotate(240 200 200)"/><path d="M200 200 L190 0 L210 0Z" fill="#F6C96B" transform="rotate(260 200 200)"/><path d="M200 200 L190 0 L210 0Z" fill="#F6C96B" transform="rotate(280 200 200)"/><path d="M200 200 L190 0 L210 0Z" fill="#F6C96B" transform="rotate(300 200 200)"/><path d="M200 200 L190 0 L210 0Z" fill="#F6C96B" transform="rotate(320 200 200)"/><path d="M200 200 L190 0 L210 0Z" fill="#F6C96B" transform="rotate(340 200 200)"/></svg>
<div style="position: absolute; left: 50%; top: 60px; width: 320px; height: 280px; margin-left: -160px; box-sizing: border-box; padding: 18px; border-radius: 34px; background: #8A4B22; box-shadow: 0 12px 0 #4A2A12">
<div style="position: relative; width: 220px; height: 200px; border-radius: 40px; background: #1E1410; overflow: hidden">
<div class="dot" aria-hidden="true" style="position: absolute; left: 50%; top: 50%; width: 6px; height: 6px; margin: -3px 0 0 -3px; border-radius: 50%; background: #FFF1C9"></div>
<div class="scr" style="position: absolute; inset: 0"><div data-photo style="width: 100%; height: 100%; background: #F3D9A0; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 13px; color: #7A5232">{{photo}}</div></div>
</div>
<div aria-hidden="true" style="position: absolute; right: 22px; top: 34px; width: 34px; height: 34px; border-radius: 50%; background: #E9A92E; box-shadow: inset 0 0 0 5px #4A2A12"></div>
<div aria-hidden="true" style="position: absolute; right: 22px; top: 86px; width: 34px; height: 34px; border-radius: 50%; background: #D2541A; box-shadow: inset 0 0 0 5px #4A2A12"></div>
<div aria-hidden="true" style="position: absolute; right: 18px; top: 150px; width: 42px; display: grid; gap: 5px"><span style="height: 4px; background: #4A2A12"></span><span style="height: 4px; background: #4A2A12"></span><span style="height: 4px; background: #4A2A12"></span></div>
</div>
<div style="position: absolute; left: 0; right: 0; top: 380px; text-align: center">
<p class="rv" style="--d: 1.1s; margin: 0; font-size: 14px; font-weight: 600; letter-spacing: .16em; color: #B8440F">NOW SHOWING · {{INVITED}}</p>
<h1 class="rv" style="--d: 1.3s; margin: 6px 0 0; font-weight: 700; font-size: 52px; line-height: .98"><span data-fit style="display: block">{{first}}{{#second}} &amp;{{/second}}</span>{{#second}}<span data-fit style="display: block">{{second}}</span>{{/second}}</h1>
<p class="rv" style="--d: 1.6s; margin: 14px 0 0; display: inline-block; padding: 6px 18px; border-radius: 999px; background: #4A2A12; color: #FFF1C9; font-size: 22px; font-weight: 700">{{dateShort}}</p>
<p class="rv" style="--d: 1.8s; margin: 10px 0 0; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 700">{{place}} · Kindly reply by {{deadline}}</p>
</div>
<svg aria-hidden="true" style="position: absolute; left: 0; bottom: 0" width="2800" height="120" viewBox="0 0 2800 120"><g class="stripes"><path d="M0 30 Q 50 5 100 30 T 200 30 T 300 30 T 400 30 T 500 30 T 600 30 T 700 30 T 800 30 T 900 30 T 1000 30 T 1100 30 T 1200 30 T 1300 30 T 1400 30 T 1500 30 T 1600 30 T 1700 30 T 1800 30 T 1900 30 T 2000 30 T 2100 30 T 2200 30 T 2300 30 T 2400 30 T 2500 30 T 2600 30 T 2700 30 T 2800 30 V120 H0Z" fill="#E9A92E"/><path d="M0 60 Q 50 35 100 60 T 200 60 T 300 60 T 400 60 T 500 60 T 600 60 T 700 60 T 800 60 T 900 60 T 1000 60 T 1100 60 T 1200 60 T 1300 60 T 1400 60 T 1500 60 T 1600 60 T 1700 60 T 1800 60 T 1900 60 T 2000 60 T 2100 60 T 2200 60 T 2300 60 T 2400 60 T 2500 60 T 2600 60 T 2700 60 T 2800 60 V120 H0Z" fill="#D2541A"/><path d="M0 90 Q 50 65 100 90 T 200 90 T 300 90 T 400 90 T 500 90 T 600 90 T 700 90 T 800 90 T 900 90 T 1000 90 T 1100 90 T 1200 90 T 1300 90 T 1400 90 T 1500 90 T 1600 90 T 1700 90 T 1800 90 T 1900 90 T 2000 90 T 2100 90 T 2200 90 T 2300 90 T 2400 90 T 2500 90 T 2600 90 T 2700 90 T 2800 90 V120 H0Z" fill="#6B3A1A"/></g></svg>
`,
  open: { label: 'Turn on the TV', style: `padding: 15px 30px; border: 3px solid #4A2A12; border-radius: 999px; background: #E9A92E; color: #4A2A12; font-family: 'Fredoka', sans-serif; font-size: 18px; font-weight: 700` },
  rsvp: { style: `border: 3px solid #4A2A12; border-radius: 999px; background: #FFF1C9; color: #4A2A12; font-family: 'Fredoka', sans-serif; font-size: 16px; font-weight: 700` },
  again: { style: `border: 3px solid #4A2A12; border-radius: 999px; background: #FFF1C9; color: #4A2A12` },
  invite: worlds['retro'],
  // colours and type for the chat
  chat: {
    bg: '#FFF1C9',
    head: '#FFFAE8',
    them: '#FFFAE8',
    ink: '#4A2A12',
    me: '#B8440F',
    meInk: '#FFFFFF',
    accent: '#A93E0D',
    line: '#EBCB83',
    mute: '#78532F',
    mono: '#855600',
    body: "'DM Sans', sans-serif",
    display: "'Fredoka', sans-serif",
    radius: '999px'
  },
  chatCss: `header::after{content:'';display:block;height:12px;background:linear-gradient(#E9A92E 0 4px,#D2541A 4px 8px,#6B3A1A 8px)}`
};
