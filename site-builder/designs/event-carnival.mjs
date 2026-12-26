// Carnival. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-carnival',
  name: 'Carnival',
  motif: ['#EF233C', '#3A86FF'],  // the two colours that change to match a client's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Bungee&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #FFF6E0; color: #2B2D42; font-family: 'DM Sans', sans-serif`,
  css: `.bl{transition:transform .25s ease-in,opacity .2s ease-in .15s}.open .bl{transform:scale(1.25);opacity:0}.cf{position:absolute;left:50%;top:50%;width:10px;height:14px;border-radius:2px;opacity:0}.open .cf{animation:burst 1.1s cubic-bezier(.2,.7,.2,1) forwards;animation-delay:calc(.25s + var(--i))}@keyframes burst{0%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(var(--x),calc(var(--y) + 120px)) rotate(400deg)}}@keyframes float{50%{transform:translateY(-10px)}}.closed .bl{animation:float 2.4s ease-in-out infinite}`,
  scene: `
<div style="position: absolute; left: 50%; top: 260px; width: 0; height: 0"><span class="cf" style="--x: -140px; --y: -160px; --i: 0.00s; background: #EF233C"></span><span class="cf" style="--x: 130px; --y: -170px; --i: 0.02s; background: #3A86FF"></span><span class="cf" style="--x: -90px; --y: -220px; --i: 0.04s; background: #3A86FF"></span><span class="cf" style="--x: 80px; --y: -230px; --i: 0.06s; background: #EF233C"></span><span class="cf" style="--x: -160px; --y: -40px; --i: 0.08s; background: #FFFFFF"></span><span class="cf" style="--x: 160px; --y: -50px; --i: 0.10s; background: #3A86FF"></span><span class="cf" style="--x: -60px; --y: -260px; --i: 0.12s; background: #EF233C"></span><span class="cf" style="--x: 40px; --y: -280px; --i: 0.14s; background: #FFFFFF"></span><span class="cf" style="--x: -120px; --y: 60px; --i: 0.16s; background: #3A86FF"></span><span class="cf" style="--x: 120px; --y: 70px; --i: 0.18s; background: #EF233C"></span></div>
<div class="bl" style="position: absolute; left: 50%; top: 120px; width: 200px; height: 360px; margin-left: -100px"><div style="width: 200px; height: 230px; border-radius: 50% 50% 46% 46%; background: radial-gradient(circle at 28% 20%, #FFFFFF 0 8%, #EF233C 9%); display: grid; place-items: center; color: #FFFFFF; font-family: 'Bungee', sans-serif; font-size: 60px">{{age}}{{^age}}★{{/age}}</div><div style="width: 1px; height: 120px; margin: 0 auto; background: #2B2D42"></div></div>
<div style="position: absolute; left: 20px; right: 20px; top: 90px; text-align: center">
<div class="rv" data-photo style="--d: 0.8s; margin: 0 auto 16px; display: flex; align-items: center; justify-content: center; width: 200px; height: 200px; border-radius: 50%; background: #FFE0A3; border: 8px dashed #EF233C; margin-bottom: 26px">{{photo}}</div>
<p class="rv" style="--d: 1.00s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #CE1530">STEP RIGHT UP</p>
<h1 data-fit class="rv" style="--d: 1.15s; margin: 8px 0 0; font-family: 'Bungee', sans-serif; font-weight: 400; font-size: 44px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 1.30s; margin: 4px 0 0; font-family: 'Bungee', sans-serif; font-size: 24px; line-height: 1.2; font-size: 18px; color: #1F5FC7">{{TURNS}}</p>
<p class="rv" style="--d: 1.45s; margin: 14px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 1.60s; margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p class="rv" style="--d: 1.75s; margin: 4px 0 0; font-size: 14px; color: #5F6078">Kindly reply by {{deadline}}</p></div>
`,
  open: { label: 'Pop the balloon', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #CE1530; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #CE1530; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #CE1530; border-radius: 999px; background: #FFF6E0; color: #CE1530` },
  invite: worlds['event-carnival'],
  // colours and type for the chat
  chat: {
    bg: '#FFF6E0',
    head: '#FFFFFF',
    them: '#FFFFFF',
    ink: '#2B2D42',
    me: '#CE1530',
    meInk: '#FFFFFF',
    accent: '#CE1530',
    line: '#F1DDAF',
    mute: '#5F6078',
    mono: '#CE1530',
    body: "'DM Sans', sans-serif",
    display: "'Bungee', sans-serif",
    radius: '18px'
  },
  chatCss: `.who b{font-size:17px;font-weight:400}`
};
