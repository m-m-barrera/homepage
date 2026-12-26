// Snow Globe. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'snow-globe',
  name: 'Snow Globe',
  motif: ['#B23A48', '#2F4858'],  // the two colours that change to match a couple's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;1,500&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #E8EEF3; color: #22313F; font-family: 'DM Sans', sans-serif`,
  css: `.gl{transform-origin:50% 90%}.open .gl{animation:shk .5s ease-in-out 2}@keyframes shk{25%{transform:rotate(-8deg)}75%{transform:rotate(8deg)}}.sf{position:absolute;top:-10px;width:6px;height:6px;border-radius:50%;background:#FFFFFF;opacity:0}.open .sf{animation:fall var(--d) linear infinite;animation-delay:calc(1s + var(--i))}@keyframes fall{0%{opacity:0;transform:translateY(0)}10%{opacity:1}100%{opacity:1;transform:translateY(240px) translateX(10px)}}`,
  scene: `
<div class="gl" style="position: absolute; left: 50%; top: 70px; width: 260px; height: 330px; margin-left: -130px">
<div style="position: absolute; left: 0; top: 0; width: 260px; height: 260px; border-radius: 50%; overflow: hidden; background: radial-gradient(circle at 35% 30%, rgba(255,255,255,.6), #C3D4E2 45%); box-shadow: inset 0 0 0 4px rgba(255,255,255,.6)">
<div style="position: absolute; left: 0; right: 0; bottom: 0; height: 70px; background: #FFFFFF; border-radius: 50% 50% 0 0"></div>
<div data-photo style="position: absolute; left: 80px; top: 70px; width: 100px; height: 110px; border-radius: 50px 50px 6px 6px; background: #D7E3EC; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 11px; color: #22313F">{{photo}}</div>
<span class="sf" style="left: 20px; --i: 0.00s; --d: 3s"></span><span class="sf" style="left: 57px; --i: 0.23s; --d: 4s"></span><span class="sf" style="left: 94px; --i: 0.46s; --d: 5s"></span><span class="sf" style="left: 131px; --i: 0.69s; --d: 6s"></span><span class="sf" style="left: 168px; --i: 0.92s; --d: 3s"></span><span class="sf" style="left: 205px; --i: 1.15s; --d: 4s"></span><span class="sf" style="left: 22px; --i: 1.38s; --d: 5s"></span><span class="sf" style="left: 59px; --i: 1.61s; --d: 6s"></span><span class="sf" style="left: 96px; --i: 1.84s; --d: 3s"></span><span class="sf" style="left: 133px; --i: 2.07s; --d: 4s"></span><span class="sf" style="left: 170px; --i: 2.30s; --d: 5s"></span><span class="sf" style="left: 207px; --i: 2.53s; --d: 6s"></span><span class="sf" style="left: 24px; --i: 2.76s; --d: 3s"></span><span class="sf" style="left: 61px; --i: 2.99s; --d: 4s"></span><span class="sf" style="left: 98px; --i: 0.22s; --d: 5s"></span><span class="sf" style="left: 135px; --i: 0.45s; --d: 6s"></span><span class="sf" style="left: 172px; --i: 0.68s; --d: 3s"></span><span class="sf" style="left: 209px; --i: 0.91s; --d: 4s"></span><span class="sf" style="left: 26px; --i: 1.14s; --d: 5s"></span><span class="sf" style="left: 63px; --i: 1.37s; --d: 6s"></span><span class="sf" style="left: 100px; --i: 1.60s; --d: 3s"></span><span class="sf" style="left: 137px; --i: 1.83s; --d: 4s"></span><span class="sf" style="left: 174px; --i: 2.06s; --d: 5s"></span><span class="sf" style="left: 211px; --i: 2.29s; --d: 6s"></span><span class="sf" style="left: 28px; --i: 2.52s; --d: 3s"></span><span class="sf" style="left: 65px; --i: 2.75s; --d: 4s"></span></div>
<div style="position: absolute; left: 30px; right: 30px; top: 240px; height: 80px; border-radius: 12px 12px 24px 24px; background: #2F4858; display: grid; place-items: center; font-family: 'Cormorant Garamond', serif; font-size: 22px; color: #F6E7D8"><span data-fit>{{monogram}} · {{dateShort}}</span></div></div>
<div style="position: absolute; left: 20px; right: 20px; top: 450px; text-align: center; color: #22313F"><p class="rv" style="--d: 1.2s; margin: 0; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: .3em; color: #B23A48">{{INVITED}}</p><h1 data-fit class="rv" style="--d: 1.4s; margin: 8px 0 0; font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 46px; line-height: 1.02">{{names}}</h1><p class="rv" style="--d: 1.6s; margin: 10px 0 0; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700">{{date}} · {{place}}</p><p class="rv" style="--d: 1.7s; margin: 4px 0 0; font-family: 'DM Sans', sans-serif; font-size: 14px">Kindly reply by {{deadline}}</p></div>
`,
  open: { label: 'Shake the globe', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #B23A48; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border-radius: 999px; background: #B23A48; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #A83341; border-radius: 999px; background: #E8EEF3; color: #A83341` },
  invite: worlds['snow-globe'],
  // colours and type for the chat
  chat: {
    bg: '#E8EEF3',
    head: '#F8FBFD',
    them: '#F8FBFD',
    ink: '#22313F',
    me: '#B23A48',
    meInk: '#FFFFFF',
    accent: '#A83341',
    line: '#C3D4E2',
    mute: '#526474',
    mono: '#2F4858',
    body: "'DM Sans', sans-serif",
    display: "'Cormorant Garamond', serif",
    radius: '999px'
  },
  chatCss: `main{background-image:radial-gradient(circle at 20% 30%,#FFFFFF 2px,transparent 2.6px),radial-gradient(circle at 70% 65%,#FFFFFF 3px,transparent 3.6px);background-size:90px 110px,150px 140px;background-attachment:local}`
};
