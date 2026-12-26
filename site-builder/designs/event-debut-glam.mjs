// Party popper. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-debut-glam',
  name: 'Party popper',
  motif: ['#FF5FA2', '#FFD1E3'],  // the two colours that change to match a client's motif
  keep: ['#160E14'],
  fonts: 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,700;1,500&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #160E14; color: #FBEAF1; font-family: 'DM Sans', sans-serif`,
  css: `.cn{transform:rotate(-30deg);transform-origin:20% 90%}.open .cn{animation:kick .3s ease}@keyframes kick{50%{transform:rotate(-38deg) translateY(6px)}}.cfp{position:absolute;left:0;top:0;width:9px;height:14px;border-radius:2px;opacity:0}.open .cfp{animation:shoot 1.6s cubic-bezier(.2,.8,.3,1) forwards;animation-delay:var(--i)}@keyframes shoot{0%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(var(--x),var(--y)) rotate(540deg)}}`,
  scene: `
<div style="position: absolute; left: 20px; right: 20px; top: 90px; text-align: center">
<div class="rv" data-photo style="--d: 0.9s; margin: 0 auto 16px; display: flex; align-items: center; justify-content: center; width: 200px; height: 240px; border-radius: 14px; background: #3A2232; margin-bottom: 22px">{{photo}}</div>
<p class="rv" style="--d: 1.10s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #FF7DB4">YOU’RE INVITED</p>
<h1 data-fit class="rv" style="--d: 1.25s; margin: 8px 0 0; font-family: 'Bodoni Moda', serif; font-weight: 700; font-size: 54px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 1.40s; margin: 4px 0 0; font-family: 'Bodoni Moda', serif; font-size: 24px; line-height: 1.2; font-style: italic">{{turns}}</p>
<p class="rv" style="--d: 1.55s; margin: 14px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 1.70s; margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p class="rv" style="--d: 1.85s; margin: 4px 0 0; font-size: 14px; color: #D3B3C3">Kindly reply by {{deadline}}</p></div>
<div aria-hidden="true" style="position: absolute; left: 50%; top: 0; width: 390px; height: 780px; margin-left: -195px"><div style="position: absolute; left: 66px; top: 630px"><span class="cfp" style="--x: -30px; --y: -120px; --i: 0.00s; background: #FF5FA2"></span><span class="cfp" style="--x: 8px; --y: -167px; --i: 0.02s; background: #FFD1E3"></span><span class="cfp" style="--x: 46px; --y: -214px; --i: 0.04s; background: #FFFFFF"></span><span class="cfp" style="--x: 24px; --y: -261px; --i: 0.06s; background: #3A2232"></span><span class="cfp" style="--x: 62px; --y: -308px; --i: 0.08s; background: #FF5FA2"></span><span class="cfp" style="--x: 100px; --y: -355px; --i: 0.10s; background: #FFD1E3"></span><span class="cfp" style="--x: 78px; --y: -142px; --i: 0.12s; background: #FFFFFF"></span><span class="cfp" style="--x: 116px; --y: -189px; --i: 0.14s; background: #3A2232"></span><span class="cfp" style="--x: 154px; --y: -236px; --i: 0.16s; background: #FF5FA2"></span><span class="cfp" style="--x: 132px; --y: -283px; --i: 0.18s; background: #FFD1E3"></span><span class="cfp" style="--x: 170px; --y: -330px; --i: 0.20s; background: #FFFFFF"></span><span class="cfp" style="--x: 208px; --y: -377px; --i: 0.22s; background: #3A2232"></span><span class="cfp" style="--x: 186px; --y: -164px; --i: 0.24s; background: #FF5FA2"></span><span class="cfp" style="--x: 224px; --y: -211px; --i: 0.26s; background: #FFD1E3"></span><span class="cfp" style="--x: 262px; --y: -258px; --i: 0.28s; background: #FFFFFF"></span><span class="cfp" style="--x: 240px; --y: -305px; --i: 0.30s; background: #3A2232"></span><span class="cfp" style="--x: 278px; --y: -352px; --i: 0.32s; background: #FF5FA2"></span><span class="cfp" style="--x: 316px; --y: -139px; --i: 0.34s; background: #FFD1E3"></span></div>
<svg class="cn" aria-hidden="true" style="position: absolute; left: 16px; top: 600px" width="90" height="90" viewBox="0 0 90 90"><path d="M10 80 L60 20 L80 40Z" fill="#FF5FA2"/><path d="M60 20 L80 40" stroke="#FFF" stroke-width="4"/><path d="M25 62 L45 50 M35 72 L55 58" stroke="#FFD1E3" stroke-width="5"/></svg></div>
<p class="cover" style="position: absolute; left: 20px; right: 20px; top: 300px; margin: 0; text-align: center; font-family: 'Bodoni Moda', serif; font-size: 28px; font-style: italic; ">Let’s celebrate!</p>
`,
  open: { label: 'Pop it', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #FF5FA2; color: #160E14; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #FF5FA2; color: #160E14; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #FF7DB4; border-radius: 999px; background: #160E14; color: #FF7DB4` },
  invite: worlds['event-debut-glam'],
  // colours and type for the chat
  chat: {
    bg: '#160E14',
    head: '#22151E',
    them: '#331F2D',
    ink: '#FBEAF1',
    me: '#FF5FA2',
    meInk: '#160E14',
    accent: '#FF7DB4',
    line: '#54344A',
    mute: '#D3B3C3',
    mono: '#FF7DB4',
    body: "'DM Sans', sans-serif",
    display: "'Bodoni Moda', serif",
    radius: '18px'
  },
  chatCss: ``
};
