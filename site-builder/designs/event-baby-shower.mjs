// Baby bloom. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-baby-shower',
  name: 'Baby bloom',
  motif: ['#E0A800', '#FFE58A'],  // the two colours that change to match a client's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #FFFBEA; color: #4A4232; font-family: 'DM Sans', sans-serif`,
  css: `.fl{position:absolute;left:50%;top:210px;width:0;height:0}.pt{position:absolute;left:-34px;top:-120px;width:68px;height:120px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#FFE58A;transform-origin:34px 120px;transform:rotate(var(--r)) scale(0);transition:transform .8s cubic-bezier(.3,1.4,.5,1);transition-delay:var(--i)}.p2{background:#FFF4C2;width:50px;left:-25px;height:96px;top:-96px;transform-origin:25px 96px}.open .pt{transform:rotate(var(--r)) scale(1)}.ctr{transform:scale(.6);transition:transform .6s ease .2s}.open .ctr{transform:scale(1)}@keyframes sp{to{transform:rotate(360deg)}}.open .fl{animation:sp 60s linear infinite 1.5s}`,
  scene: `
<div class="fl" aria-hidden="true"><div class="pt" style="--r: 0deg; --i: 0.00s"></div><div class="pt" style="--r: 45deg; --i: 0.05s"></div><div class="pt" style="--r: 90deg; --i: 0.10s"></div><div class="pt" style="--r: 135deg; --i: 0.15s"></div><div class="pt" style="--r: 180deg; --i: 0.20s"></div><div class="pt" style="--r: 225deg; --i: 0.25s"></div><div class="pt" style="--r: 270deg; --i: 0.30s"></div><div class="pt" style="--r: 315deg; --i: 0.35s"></div><div class="pt p2" style="--r: 22deg; --i: 0.30s"></div><div class="pt p2" style="--r: 68deg; --i: 0.35s"></div><div class="pt p2" style="--r: 112deg; --i: 0.40s"></div><div class="pt p2" style="--r: 158deg; --i: 0.45s"></div><div class="pt p2" style="--r: 202deg; --i: 0.50s"></div><div class="pt p2" style="--r: 248deg; --i: 0.55s"></div><div class="pt p2" style="--r: 292deg; --i: 0.60s"></div><div class="pt p2" style="--r: 338deg; --i: 0.65s"></div></div>
<div class="ctr" style="position: absolute; left: 50%; top: 135px; width: 150px; height: 150px; margin-left: -75px; border-radius: 50%; padding: 6px; background: #E0A800"><div data-photo style="width: 100%; height: 100%; border-radius: 50%; background: #FFF1B8; display: flex; align-items: center; justify-content: center; font-size: 12px; color: #4A4232">{{photo}}</div></div>
<div style="position: absolute; left: 20px; right: 20px; top: 410px; text-align: center">
<p class="rv" style="--d: 1.30s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #7E5F00">{{INVITED}}</p>
<h1 data-fit class="rv" style="--d: 1.45s; margin: 8px 0 0; font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: 46px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 1.60s; margin: 4px 0 0; font-family: 'Fredoka', sans-serif; font-size: 24px; line-height: 1.2; font-weight: 600; font-size: 20px">Come and bloom with us</p>
<p class="rv" style="--d: 1.75s; margin: 14px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 1.90s; margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p class="rv" style="--d: 2.05s; margin: 4px 0 0; font-size: 14px; color: #6E6450">Kindly reply by {{deadline}}</p></div><p class="cover" style="position: absolute; left: 20px; right: 20px; top: 420px; margin: 0; text-align: center; font-family: 'Fredoka', sans-serif; font-size: 28px; font-style: italic; ">Something lovely is coming…</p>
`,
  open: { label: 'Open the flower', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #FFCF33; color: #4A3B00; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #FFCF33; color: #4A3B00; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #7E5F00; border-radius: 999px; background: #FFFBEA; color: #7E5F00` },
  invite: worlds['event-baby-shower'],
  // colours and type for the chat
  chat: {
    bg: '#FFFBEA',
    head: '#FFFFFF',
    them: '#FFFFFF',
    ink: '#4A4232',
    me: '#7E5F00',
    meInk: '#FFFFFF',
    accent: '#7E5F00',
    line: '#F0E2B4',
    mute: '#6E6450',
    mono: '#7E5F00',
    body: "'DM Sans', sans-serif",
    display: "'Fredoka', sans-serif",
    radius: '18px'
  },
  chatCss: ``
};
