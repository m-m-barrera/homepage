// Yearbook. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-reunion',
  name: 'Yearbook',
  motif: ['#1F2D4A', '#E9C46A'],  // the two colours that change to match a client's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,700;1,500&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: #E8E2D6; color: #1F2D4A; font-family: 'DM Sans', sans-serif`,
  css: `.yb{perspective:1200px}.yc{transform-origin:left center;transition:transform 1.1s cubic-bezier(.6,0,.3,1);backface-visibility:hidden}.open .yc{transform:rotateY(-160deg)}`,
  scene: `
<div class="yb" style="position: absolute; left: 34px; right: 34px; top: 44px; height: 420px">
<div style="position: absolute; inset: 0; padding: 18px; border-radius: 6px; background: #FFFDF6; box-shadow: 0 12px 26px rgba(0,0,0,.15)">
<p data-fit style="margin: 0; font-family: 'Bodoni Moda', serif; font-weight: 700; font-size: 20px">{{names}}</p><p style="margin: 2px 0 10px; font-size: 12px; color: #6B6158">Class of good times</p>
<div data-photo style="height: 150px; border-radius: 6px; background: #C9C2B2; display: flex; align-items: center; justify-content: center; font-size: 13px; color: #1F2D4A">{{photo}}</div>
<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 10px"><div style="height: 70px; border-radius: 6px; background: radial-gradient(circle at 50% 36%, rgba(255,255,255,.75) 0 11px, transparent 12px), radial-gradient(ellipse at 50% 100%, rgba(255,255,255,.75) 0 23px, transparent 24px), #C9A878"></div><div style="height: 70px; border-radius: 6px; background: radial-gradient(circle at 50% 36%, rgba(255,255,255,.75) 0 11px, transparent 12px), radial-gradient(ellipse at 50% 100%, rgba(255,255,255,.75) 0 23px, transparent 24px), #9DB593"></div><div style="height: 70px; border-radius: 6px; background: radial-gradient(circle at 50% 36%, rgba(255,255,255,.75) 0 11px, transparent 12px), radial-gradient(ellipse at 50% 100%, rgba(255,255,255,.75) 0 23px, transparent 24px), #BE9BB2"></div><div style="height: 70px; border-radius: 6px; background: radial-gradient(circle at 50% 36%, rgba(255,255,255,.75) 0 11px, transparent 12px), radial-gradient(ellipse at 50% 100%, rgba(255,255,255,.75) 0 23px, transparent 24px), #95A9C2"></div><div style="height: 70px; border-radius: 6px; background: radial-gradient(circle at 50% 36%, rgba(255,255,255,.75) 0 11px, transparent 12px), radial-gradient(ellipse at 50% 100%, rgba(255,255,255,.75) 0 23px, transparent 24px), #CFB27F"></div><div style="height: 70px; border-radius: 6px; background: radial-gradient(circle at 50% 36%, rgba(255,255,255,.75) 0 11px, transparent 12px), radial-gradient(ellipse at 50% 100%, rgba(255,255,255,.75) 0 23px, transparent 24px), #A99CC6"></div></div>
<p style="margin: 10px 0 0; font-family: 'Bodoni Moda', serif; font-style: italic; font-size: 15px">“See you there!”</p></div>
<div class="yc" style="position: absolute; inset: 0; border-radius: 6px; background: #1F2D4A; color: #E9C46A; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; text-align: center; box-shadow: 0 12px 26px rgba(0,0,0,.25)">
<p style="margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .3em">THE</p><p style="margin: 0; font-family: 'Bodoni Moda', serif; font-weight: 700; font-size: 44px; line-height: 1">Yearbook</p><div style="width: 60px; height: 2px; background: #E9C46A"></div><p style="margin: 0; font-family: 'Bodoni Moda', serif; font-style: italic; font-size: 22px">{{year}}</p><p style="margin: 0; font-size: 12px; letter-spacing: .2em">{{INVITED}}</p></div></div>
<div style="position: absolute; left: 20px; right: 20px; top: 496px; text-align: center">
<p class="rv" style="--d: 1.20s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #9A4522">{{INVITED}}</p>
<h1 data-fit class="rv" style="--d: 1.35s; margin: 8px 0 0; font-family: 'Bodoni Moda', serif; font-weight: 700; font-size: 42px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 1.50s; margin: 14px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 1.65s; margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p class="rv" style="--d: 1.80s; margin: 4px 0 0; font-size: 14px; color: #5F574D">Kindly reply by {{deadline}}</p></div>
`,
  open: { label: 'Open the yearbook', style: `padding: 15px 30px; border: none; border-radius: 6px; background: #1F2D4A; color: #F2D58A; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 6px; background: #1F2D4A; color: #F2D58A; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #1F2D4A; border-radius: 6px; background: transparent; color: #1F2D4A` },
  invite: worlds['event-reunion'],
  // colours and type for the chat
  chat: {
    bg: '#E8E2D6',
    head: '#F6F1E7',
    them: '#FFFDF6',
    ink: '#1F2D4A',
    me: '#1F2D4A',
    meInk: '#F2D58A',
    accent: '#1F2D4A',
    line: '#D2C9B7',
    mute: '#5F574D',
    mono: '#9A4522',
    body: "'DM Sans', sans-serif",
    display: "'Bodoni Moda', serif",
    radius: '18px'
  },
  chatCss: ``
};
