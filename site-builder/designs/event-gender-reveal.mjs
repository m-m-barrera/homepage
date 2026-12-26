// Pop the balloon. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-gender-reveal',
  name: 'Pop the balloon',
  motif: ['#E86FA4', '#4C93E8'],  // the two colours that change to match a client's motif
  events: {
    EYE: { other: 'HE OR SHE?', wedding: '{{INVITED}}', debut: '{{INVITED}}', birthday: '{{INVITED}}', binyag: '{{INVITED}}', anniversary: '{{INVITED}}', company: '{{INVITED}}' },
    BIG: { other: '<span style="color: #D14A86">Pink</span> or <span style="color: #2F74C7">blue</span>?', wedding: '{{names}}', debut: '{{names}}', birthday: '{{names}}', binyag: '{{names}}', anniversary: '{{names}}', company: '{{names}}' },
    JOIN: { other: 'Join {{names}} as we find out!', wedding: 'Come and celebrate with us!', debut: 'Come and celebrate with us!', birthday: 'Come and celebrate with us!', binyag: 'Come and celebrate with us!', anniversary: 'Come and celebrate with us!', company: 'Come and celebrate with us!' }
  },
  fonts: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: linear-gradient(135deg, #FCE4EE 0%, #E3F0FF 100%); color: #3B3550; font-family: 'DM Sans', sans-serif`,
  css: `.bl{transition:transform .25s ease-in,opacity .2s ease-in .15s}.open .bl{transform:scale(1.25);opacity:0}.cf{position:absolute;left:50%;top:50%;width:10px;height:14px;border-radius:2px;opacity:0}.open .cf{animation:burst 1.1s cubic-bezier(.2,.7,.2,1) forwards;animation-delay:calc(.25s + var(--i))}@keyframes burst{0%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(var(--x),calc(var(--y) + 120px)) rotate(400deg)}}@keyframes float{50%{transform:translateY(-10px)}}.closed .bl{animation:float 2.4s ease-in-out infinite}`,
  scene: `
<div style="position: absolute; left: 50%; top: 260px; width: 0; height: 0"><span class="cf" style="--x: -140px; --y: -160px; --i: 0.00s; background: #F7A8C4"></span><span class="cf" style="--x: 130px; --y: -170px; --i: 0.02s; background: #8EC5FF"></span><span class="cf" style="--x: -90px; --y: -220px; --i: 0.04s; background: #8EC5FF"></span><span class="cf" style="--x: 80px; --y: -230px; --i: 0.06s; background: #F7A8C4"></span><span class="cf" style="--x: -160px; --y: -40px; --i: 0.08s; background: #FFD166"></span><span class="cf" style="--x: 160px; --y: -50px; --i: 0.10s; background: #8EC5FF"></span><span class="cf" style="--x: -60px; --y: -260px; --i: 0.12s; background: #F7A8C4"></span><span class="cf" style="--x: 40px; --y: -280px; --i: 0.14s; background: #FFD166"></span><span class="cf" style="--x: -120px; --y: 60px; --i: 0.16s; background: #8EC5FF"></span><span class="cf" style="--x: 120px; --y: 70px; --i: 0.18s; background: #F7A8C4"></span><span class="cf" style="--x: 0px; --y: -300px; --i: 0.20s; background: #8EC5FF"></span><span class="cf" style="--x: -30px; --y: 90px; --i: 0.22s; background: #FFD166"></span></div>
<div class="bl" style="position: absolute; left: 50%; top: 120px; width: 200px; height: 240px; margin-left: -100px">
<div style="width: 200px; height: 230px; border-radius: 50% 50% 46% 46%; background: radial-gradient(circle at 28% 20%, #FFFFFF 0 10%, #3B3550 11%); display: grid; place-items: center; color: #FFFFFF; font-family: 'Fredoka', sans-serif; font-size: 90px; font-weight: 700">?</div>
<div style="width: 1px; height: 120px; margin: 0 auto; background: #3B3550"></div></div>
<div style="position: absolute; left: 20px; right: 20px; top: 100px; text-align: center">
<div class="rv" data-photo style="--d: 0.8s; margin: 0 auto 16px; display: flex; align-items: center; justify-content: center; width: 190px; height: 190px; border-radius: 50%; border: 6px solid #FFFFFF; background: #EADDF2; margin-bottom: 26px">{{photo}}</div>
<p class="rv" style="--d: 0.90s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #A83C80">{{EYE}}</p>
<h1 data-fit class="rv" style="--d: 1.05s; margin: 8px 0 0; font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: 50px; line-height: 1.15">{{BIG}}</h1>
<p class="rv" style="--d: 1.20s; margin: 4px 0 0; font-family: 'Fredoka', sans-serif; font-size: 24px; line-height: 1.2; font-size: 19px; font-weight: 600">{{JOIN}}</p>
<p class="rv" style="--d: 1.35s; margin: 14px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 1.50s; margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p class="rv" style="--d: 1.65s; margin: 4px 0 0; font-size: 14px; color: #665F7A">Kindly reply by {{deadline}}</p></div>
`,
  open: { label: 'Pop the balloon', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #3B3550; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #3B3550; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #3B3550; border-radius: 999px; background: transparent; color: #3B3550` },
  invite: worlds['event-gender-reveal'],
  // colours and type for the chat
  chat: {
    bg: '#F6EEF6',
    head: '#FFFFFF',
    them: '#FFFFFF',
    ink: '#3B3550',
    me: '#3B3550',
    meInk: '#FFFFFF',
    accent: '#3B3550',
    line: '#E0D5E8',
    mute: '#665F7A',
    mono: '#A83C80',
    body: "'DM Sans', sans-serif",
    display: "'Fredoka', sans-serif",
    radius: '18px'
  },
  chatCss: ``
};
