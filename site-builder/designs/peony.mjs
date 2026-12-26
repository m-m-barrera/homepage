// Blush Peony. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'peony',
  name: 'Blush Peony',
  motif: ['#C2738A', '#6E8463'],  // the two colours that change to match a couple's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Pinyon+Script&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #FCF1F1; color: #5A3A45; font-family: 'DM Sans', sans-serif`,
  css: `.fl{position:absolute;left:50%;top:210px;width:0;height:0}.pt{position:absolute;left:-34px;top:-120px;width:68px;height:120px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#F3B6C3;transform-origin:34px 120px;transform:rotate(var(--r)) scale(0);transition:transform .8s cubic-bezier(.3,1.4,.5,1);transition-delay:var(--i)}.p2{background:#FAD3DB;width:50px;left:-25px;height:96px;top:-96px;transform-origin:25px 96px}.open .pt{transform:rotate(var(--r)) scale(1)}.ctr{transform:scale(.6);transition:transform .6s ease .2s}.open .ctr{transform:scale(1)}@keyframes sp{to{transform:rotate(360deg)}}.open .fl{animation:sp 60s linear infinite 1.5s}`,
  scene: `
<div class="fl" aria-hidden="true"><div class="pt" style="--r: 0deg; --i: 0.00s"></div><div class="pt" style="--r: 40deg; --i: 0.05s"></div><div class="pt" style="--r: 80deg; --i: 0.10s"></div><div class="pt" style="--r: 120deg; --i: 0.15s"></div><div class="pt" style="--r: 160deg; --i: 0.20s"></div><div class="pt" style="--r: 200deg; --i: 0.25s"></div><div class="pt" style="--r: 240deg; --i: 0.30s"></div><div class="pt" style="--r: 280deg; --i: 0.35s"></div><div class="pt" style="--r: 320deg; --i: 0.40s"></div><div class="pt p2" style="--r: 20deg; --i: 0.30s"></div><div class="pt p2" style="--r: 60deg; --i: 0.35s"></div><div class="pt p2" style="--r: 100deg; --i: 0.40s"></div><div class="pt p2" style="--r: 140deg; --i: 0.45s"></div><div class="pt p2" style="--r: 180deg; --i: 0.50s"></div><div class="pt p2" style="--r: 220deg; --i: 0.55s"></div><div class="pt p2" style="--r: 260deg; --i: 0.60s"></div><div class="pt p2" style="--r: 300deg; --i: 0.65s"></div><div class="pt p2" style="--r: 340deg; --i: 0.70s"></div></div>
<div class="ctr" style="position: absolute; left: 50%; top: 135px; width: 150px; height: 150px; margin-left: -75px; border-radius: 50%; padding: 6px; background: #C2738A"><div data-photo style="width: 100%; height: 100%; border-radius: 50%; background: #F7D7DE; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 12px; color: #5A3A45">{{photo}}</div></div>
<div style="position: absolute; left: 20px; right: 20px; top: 390px; text-align: center; color: #5A3A45"><p class="rv" style="--d: 1.3s; margin: 0; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: .3em; color: #566C4B">{{INVITED}}</p><h1 data-fit class="rv" style="--d: 1.5s; margin: 8px 0 0; font-family: 'Pinyon Script', cursive; font-weight: 400; font-size: 56px; line-height: 1.02">{{names}}</h1><p class="rv" style="--d: 1.7s; margin: 10px 0 0; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700">{{date}} · {{place}}</p><p class="rv" style="--d: 1.8s; margin: 4px 0 0; font-family: 'DM Sans', sans-serif; font-size: 14px">Kindly reply by {{deadline}}</p></div>
`,
  open: { label: 'Watch it bloom', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #A84F6A; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border-radius: 999px; background: #A84F6A; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #A0475F; border-radius: 999px; background: #FCF1F1; color: #A0475F` },
  invite: worlds['peony'],
  // colours and type for the chat
  chat: {
    bg: '#FCF1F1',
    head: '#FFFAFA',
    them: '#FFFAFA',
    ink: '#5A3A45',
    me: '#A84F6A',
    meInk: '#FFFFFF',
    accent: '#A0475F',
    line: '#F2D3DA',
    mute: '#7A5662',
    mono: '#566C4B',
    body: "'DM Sans', sans-serif",
    display: "'Pinyon Script', cursive",
    radius: '999px'
  },
  chatCss: ``
};
