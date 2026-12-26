// Christmas reunion. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-xmas-reunion',
  name: 'Christmas reunion',
  motif: ['#C0392B', '#1E5631'],  // the two colours that change to match a client's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;1,500&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #F6EFE6; color: #2E2A24; font-family: 'DM Sans', sans-serif`,
  css: `.gl{transform-origin:50% 90%}.open .gl{animation:shk .5s ease-in-out 2}@keyframes shk{25%{transform:rotate(-8deg)}75%{transform:rotate(8deg)}}.sf{position:absolute;top:-10px;width:6px;height:6px;border-radius:50%;background:#FFFFFF;opacity:0}.open .sf{animation:fall var(--d) linear infinite;animation-delay:calc(1s + var(--i))}@keyframes fall{0%{opacity:0;transform:translateY(0)}10%{opacity:1}100%{opacity:1;transform:translateY(240px) translateX(10px)}}`,
  scene: `
<div class="gl" style="position: absolute; left: 50%; top: 60px; width: 260px; height: 330px; margin-left: -130px">
<div style="position: absolute; left: 0; top: 0; width: 260px; height: 260px; border-radius: 50%; overflow: hidden; background: radial-gradient(circle at 35% 30%, rgba(255,255,255,.6), #D6E4EE 45%); box-shadow: inset 0 0 0 4px rgba(255,255,255,.6)">
<div style="position: absolute; left: 0; right: 0; bottom: 0; height: 70px; background: #FFFFFF; border-radius: 50% 50% 0 0"></div>
<div data-photo style="position: absolute; left: 80px; top: 70px; width: 100px; height: 110px; border-radius: 50px 50px 6px 6px; background: #F5D6C6; display: flex; align-items: center; justify-content: center; font-size: 11px; color: #2E2A24">{{photo}}</div>
<span class="sf" style="left: 20px; --i: 0.00s; --d: 3s"></span><span class="sf" style="left: 57px; --i: 0.23s; --d: 4s"></span><span class="sf" style="left: 94px; --i: 0.46s; --d: 5s"></span><span class="sf" style="left: 131px; --i: 0.69s; --d: 6s"></span><span class="sf" style="left: 168px; --i: 0.92s; --d: 3s"></span><span class="sf" style="left: 205px; --i: 1.15s; --d: 4s"></span><span class="sf" style="left: 22px; --i: 1.38s; --d: 5s"></span><span class="sf" style="left: 59px; --i: 1.61s; --d: 6s"></span><span class="sf" style="left: 96px; --i: 1.84s; --d: 3s"></span><span class="sf" style="left: 133px; --i: 2.07s; --d: 4s"></span><span class="sf" style="left: 170px; --i: 2.30s; --d: 5s"></span><span class="sf" style="left: 207px; --i: 2.53s; --d: 6s"></span><span class="sf" style="left: 24px; --i: 2.76s; --d: 3s"></span><span class="sf" style="left: 61px; --i: 2.99s; --d: 4s"></span><span class="sf" style="left: 98px; --i: 0.22s; --d: 5s"></span><span class="sf" style="left: 135px; --i: 0.45s; --d: 6s"></span><span class="sf" style="left: 172px; --i: 0.68s; --d: 3s"></span><span class="sf" style="left: 209px; --i: 0.91s; --d: 4s"></span><span class="sf" style="left: 26px; --i: 1.14s; --d: 5s"></span><span class="sf" style="left: 63px; --i: 1.37s; --d: 6s"></span><span class="sf" style="left: 100px; --i: 1.60s; --d: 3s"></span><span class="sf" style="left: 137px; --i: 1.83s; --d: 4s"></span><span class="sf" style="left: 174px; --i: 2.06s; --d: 5s"></span><span class="sf" style="left: 211px; --i: 2.29s; --d: 6s"></span><span class="sf" style="left: 28px; --i: 2.52s; --d: 3s"></span><span class="sf" style="left: 65px; --i: 2.75s; --d: 4s"></span></div>
<div style="position: absolute; left: 30px; right: 30px; top: 240px; height: 80px; border-radius: 12px 12px 24px 24px; background: #1E5631; display: grid; place-items: center; font-family: 'Fraunces', serif; font-size: 22px; color: #FFF4E0">Pasko {{year}}</div></div>
<div style="position: absolute; left: 20px; right: 20px; top: 426px; text-align: center">
<p class="rv" style="--d: 1.20s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #B03024">MALIGAYANG PASKO</p>
<h1 data-fit class="rv" style="--d: 1.35s; margin: 8px 0 0; font-family: 'Fraunces', serif; font-weight: 700; font-size: 42px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 1.50s; margin: 4px 0 0; font-family: 'Fraunces', serif; font-size: 24px; line-height: 1.2; font-style: italic">{{turns}}</p>
<p class="rv" style="--d: 1.65s; margin: 14px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 1.80s; margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p class="rv" style="--d: 1.95s; margin: 4px 0 0; font-size: 14px; color: #665E53">Kindly reply by {{deadline}}</p></div><p class="cover" style="position: absolute; left: 20px; right: 20px; top: 450px; margin: 0; text-align: center; font-family: 'Fraunces', serif; font-size: 28px; font-style: italic; ">Give it a shake…</p>
`,
  open: { label: 'Shake the globe', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #B03024; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #B03024; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #B03024; border-radius: 999px; background: #F6EFE6; color: #B03024` },
  invite: worlds['event-xmas-reunion'],
  // colours and type for the chat
  chat: {
    bg: '#F6EFE6',
    head: '#FFFFFF',
    them: '#FFFFFF',
    ink: '#2E2A24',
    me: '#B03024',
    meInk: '#FFFFFF',
    accent: '#B03024',
    line: '#E4D8C8',
    mute: '#665E53',
    mono: '#B03024',
    body: "'DM Sans', sans-serif",
    display: "'Fraunces', serif",
    radius: '18px'
  },
  chatCss: ``
};
