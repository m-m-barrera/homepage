// Team puzzle. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-team-building',
  name: 'Team puzzle',
  motif: ['#2BB673', '#FFC93C'],  // the two colours that change to match a client's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #EFF9F3; color: #1C3B2E; font-family: 'DM Sans', sans-serif`,
  css: `.pz{position:absolute;box-shadow:inset 0 0 0 3px rgba(255,255,255,.6);transform:translate(var(--x),var(--y)) rotate(var(--r));opacity:.95;transition:transform .9s cubic-bezier(.3,1.3,.5,1),opacity .4s ease 1.6s;transition-delay:var(--i)}.open .pz{transform:none;opacity:0;transition:transform .9s cubic-bezier(.3,1.3,.5,1),opacity .5s ease 1.4s;transition-delay:var(--i),1.4s}.pzph{opacity:0;transition:opacity .5s ease 1.4s}.open .pzph{opacity:1}`,
  scene: `
<div style="position: absolute; left: 50%; margin-left: -120px; top: 80px; width: 240px; height: 280px">
<div class="pzph" style="position: absolute; inset: 0"><div data-photo style="width: 100%; height: 100%; border-radius: 18px; background: #CFEBDC; display: flex; align-items: center; justify-content: center; font-size: 13px; color: #1C3B2E">{{photo}}</div></div><div class="pz" style="--x: -160px; --y: -200px; --r: -40deg; --i: 0.00s; left: 0px; top: 0px; width: 120px; height: 140px; background: #2BB673; border-radius: 18px 0 0 0"></div><div class="pz" style="--x: 160px; --y: -200px; --r: 40deg; --i: 0.15s; left: 120px; top: 0px; width: 120px; height: 140px; background: #FFC93C; border-radius: 0 18px 0 0"></div><div class="pz" style="--x: -160px; --y: 200px; --r: 30deg; --i: 0.30s; left: 0px; top: 140px; width: 120px; height: 140px; background: #FFC93C; border-radius: 0 0 0 18px"></div><div class="pz" style="--x: 160px; --y: 200px; --r: -30deg; --i: 0.45s; left: 120px; top: 140px; width: 120px; height: 140px; background: #2BB673; border-radius: 0 0 18px 0"></div></div>
<div style="position: absolute; left: 20px; right: 20px; top: 396px; text-align: center">
<p class="rv" style="--d: 1.70s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #14724A">STRONGER TOGETHER</p>
<h1 data-fit class="rv" style="--d: 1.85s; margin: 8px 0 0; font-family: 'Fredoka', sans-serif; font-weight: 700; font-size: 46px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 2.00s; margin: 4px 0 0; font-family: 'Fredoka', sans-serif; font-size: 24px; line-height: 1.2; font-weight: 600">{{turns}}</p>
<p class="rv" style="--d: 2.15s; margin: 14px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 2.30s; margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p class="rv" style="--d: 2.45s; margin: 4px 0 0; font-size: 14px; color: #4C6A5C">Kindly reply by {{deadline}}</p></div><p class="cover" style="position: absolute; left: 20px; right: 20px; top: 430px; margin: 0; text-align: center; font-family: 'Fredoka', sans-serif; font-size: 28px; font-style: italic; ">Every piece matters…</p>
`,
  open: { label: 'Build the team', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #14724A; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #14724A; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #14724A; border-radius: 999px; background: #EFF9F3; color: #14724A` },
  invite: worlds['event-team-building'],
  // colours and type for the chat
  chat: {
    bg: '#EFF9F3',
    head: '#FFFFFF',
    them: '#FFFFFF',
    ink: '#1C3B2E',
    me: '#14724A',
    meInk: '#FFFFFF',
    accent: '#14724A',
    line: '#CBE6D7',
    mute: '#4C6A5C',
    mono: '#14724A',
    body: "'DM Sans', sans-serif",
    display: "'Fredoka', sans-serif",
    radius: '18px'
  },
  chatCss: ``
};
