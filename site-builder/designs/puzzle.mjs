// Perfect Match. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'puzzle',
  name: 'Perfect Match',
  motif: ['#6C63FF', '#FF8FA3'],  // the two colours that change to match a couple's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #F2F4FF; color: #26244A; font-family: 'DM Sans', sans-serif`,
  css: `.pz{position:absolute;box-shadow:inset 0 0 0 3px rgba(255,255,255,.6);transform:translate(var(--x),var(--y)) rotate(var(--r));opacity:.95;transition:transform .9s cubic-bezier(.3,1.3,.5,1),opacity .4s ease 1.6s;transition-delay:var(--i)}.open .pz{transform:none;opacity:0;transition:transform .9s cubic-bezier(.3,1.3,.5,1),opacity .5s ease 1.4s;transition-delay:var(--i),1.4s}.pzph{opacity:0;transition:opacity .5s ease 1.4s}.open .pzph{opacity:1}`,
  scene: `
<div style="position: absolute; left: 50%; margin-left: -120px; top: 90px; width: 240px; height: 280px">
<div class="pzph" style="position: absolute; inset: 0"><div data-photo style="width: 100%; height: 100%; border-radius: 18px; background: #DADCF5; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 13px; color: #26244A">{{photo}}</div></div><div class="pz" style="--x: -160px; --y: -200px; --r: -40deg; --i: 0.00s; left: 0px; top: 0px; width: 120px; height: 140px; background: #6C63FF; border-radius: 18px 0 0 0"></div><div class="pz" style="--x: 160px; --y: -200px; --r: 40deg; --i: 0.15s; left: 120px; top: 0px; width: 120px; height: 140px; background: #FF8FA3; border-radius: 0 18px 0 0"></div><div class="pz" style="--x: -160px; --y: 200px; --r: 30deg; --i: 0.30s; left: 0px; top: 140px; width: 120px; height: 140px; background: #FF8FA3; border-radius: 0 0 0 18px"></div><div class="pz" style="--x: 160px; --y: 200px; --r: -30deg; --i: 0.45s; left: 120px; top: 140px; width: 120px; height: 140px; background: #6C63FF; border-radius: 0 0 18px 0"></div></div>
<div style="position: absolute; left: 20px; right: 20px; top: 420px; text-align: center; color: #26244A"><p class="rv" style="--d: 1.7s; margin: 0; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: .3em; color: #B93456">{{INVITED}}</p><h1 data-fit class="rv" style="--d: 1.9s; margin: 8px 0 0; font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: 46px; line-height: 1.02">{{names}}</h1><p class="rv" style="--d: 2.1s; margin: 10px 0 0; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700">{{date}} · {{place}}</p><p class="rv" style="--d: 2.2s; margin: 4px 0 0; font-family: 'DM Sans', sans-serif; font-size: 14px">Kindly reply by {{deadline}}</p></div><p class="cover" style="position: absolute; left: 20px; right: 20px; top: 440px; margin: 0; text-align: center; font-family: 'Fredoka', sans-serif; font-size: 28px; font-style: italic; color: #26244A">Some pieces just fit…</p>
`,
  open: { label: 'Put it together', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #5A50E6; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border-radius: 999px; background: #5A50E6; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #4F46D8; border-radius: 999px; background: #F2F4FF; color: #4F46D8` },
  invite: worlds['puzzle'],
  // colours and type for the chat
  chat: {
    bg: '#F2F4FF',
    head: '#FFFFFF',
    them: '#FFFFFF',
    ink: '#26244A',
    me: '#5A50E6',
    meInk: '#FFFFFF',
    accent: '#4F46D8',
    line: '#D3D6F2',
    mute: '#5C5A80',
    mono: '#B93456',
    body: "'DM Sans', sans-serif",
    display: "'Fredoka', sans-serif",
    radius: '18px'
  },
  chatCss: ``
};
