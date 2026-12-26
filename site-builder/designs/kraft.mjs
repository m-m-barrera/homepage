// Kraft Envelope. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'kraft',
  name: 'Kraft Envelope',
  motif: ['#7A8B5C', '#C9A27A'],  // the two colours that change to match a couple's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #EFE7DA; color: #3B2A1E; font-family: 'DM Sans', sans-serif`,
  css: `.env{transition:transform .9s cubic-bezier(.6,0,.3,1) .7s}.open .env{transform:translateY(720px)}.flap{transform-origin:top;transition:transform .6s ease}.open .flap{transform:rotateX(180deg)}.seal{transition:transform .4s ease,opacity .4s ease}.open .seal{transform:scale(1.4);opacity:0}.letter{opacity:0;transform:translateY(420px);transition:transform 1.1s cubic-bezier(.2,.7,.2,1) .6s,opacity .4s ease .6s}.open .letter{opacity:1;transform:none}`,
  scene: `
<div class="letter" style="position: absolute; left: 22px; right: 22px; top: 40px; bottom: 96px; padding: 26px 20px; background: #FFFCF5; box-shadow: 0 12px 30px rgba(0,0,0,.12); display: flex; flex-direction: column; align-items: center; gap: 12px; text-align: center; color: #3B2A1E">
<div style="position: absolute; inset: 8px; border: 1px dashed #7A8B5C; pointer-events: none"></div>
<p style="margin: 0; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: .3em; color: #83592F">{{INVITED}}</p>
<div data-photo style="width: 200px; height: 230px; border-radius: 6px; background: #E2D3BA; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 13px; color: #3B2A1E">{{photo}}</div>
<h1 data-fit style="margin: 4px 0 0; font-family: 'Caveat', cursive; font-weight: 700; font-size: 50px; line-height: 1.05">{{names}}</h1>
<p style="margin: 0; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700">{{date}} · {{place}}</p>
<p style="margin: 0; font-family: 'DM Sans', sans-serif; font-size: 14px">Kindly reply by {{deadline}}</p></div>
<div class="env" style="position: absolute; left: 20px; right: 20px; top: 300px; height: 240px; perspective: 800px">
<div style="position: absolute; inset: 0; background: #C9A27A; border-radius: 6px; box-shadow: 0 16px 34px rgba(0,0,0,.2)"></div>
<svg aria-hidden="true" style="position: absolute; inset: 0" width="100%" height="240" viewBox="0 0 350 240" preserveAspectRatio="none"><path d="M0 240 L175 120 L350 240Z" fill="#B48B60" opacity=".5"/><path d="M0 0 L175 140 L0 240Z M350 0 L175 140 L350 240Z" fill="#FFFFFF" opacity=".12"/></svg>
<svg class="flap" aria-hidden="true" style="position: absolute; left: 0; top: 0" width="100%" height="140" viewBox="0 0 350 140" preserveAspectRatio="none"><path d="M0 0 H350 L175 140Z" fill="#B48B60"/></svg>
<div aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 100px; height: 4px; background: #E2D3BA; opacity: .7"></div>
<div class="seal" style="position: absolute; left: 50%; top: 108px; width: 70px; height: 70px; margin-left: -35px; border-radius: 50%; background: #66774A; display: flex; align-items: center; justify-content: center; font-family: 'Caveat', cursive; font-size: 26px; color: #FFFFFF">{{monogram}}</div></div>
<p class="cover" style="position: absolute; left: 20px; right: 20px; top: 200px; margin: 0; text-align: center; font-family: 'Caveat', cursive; font-size: 28px; font-style: italic; color: #3B2A1E">Special delivery…</p>
`,
  open: { label: 'Untie the twine', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #5F7042; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border-radius: 999px; background: #5F7042; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #566638; border-radius: 999px; background: #EFE7DA; color: #566638` },
  invite: worlds['kraft'],
  // colours and type for the chat
  chat: {
    bg: '#EFE7DA',
    head: '#FFFCF5',
    them: '#FFFCF5',
    ink: '#3B2A1E',
    me: '#5F7042',
    meInk: '#FFFFFF',
    accent: '#566638',
    line: '#DCC9AA',
    mute: '#6B5A48',
    mono: '#83592F',
    body: "'DM Sans', sans-serif",
    display: "'Caveat', cursive",
    radius: '999px'
  },
  chatCss: `.who b{font-weight:700;font-size:26px}`
};
