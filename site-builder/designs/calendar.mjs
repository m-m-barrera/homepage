// Desk Calendar. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'calendar',
  name: 'Desk Calendar',
  motif: ['#D7263D', '#1E2A36'],  // the two colours that change to match a couple's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Anton&family=Caveat:wght@700&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: #E9EEF2; color: #1E2A36; font-family: 'DM Sans', sans-serif`,
  css: `.pg{transform-origin:top center;transition:transform .5s ease-in,opacity .5s ease-in}.open .pg{transform:rotateX(110deg) translateY(-20px);opacity:0;transition-delay:var(--i)}.ring{stroke-dasharray:420;stroke-dashoffset:420;transition:stroke-dashoffset .9s ease 1.4s}.open .ring{stroke-dashoffset:0}.note{opacity:0;transform:rotate(-6deg) scale(.8);transition:all .5s ease 2.1s}.open .note{opacity:1;transform:rotate(-6deg)}`,
  scene: `
<div style="position: absolute; left: 40px; right: 40px; top: 90px; height: 400px; perspective: 900px">
<div style="position: absolute; left: 0; right: 0; top: -22px; height: 34px; border-radius: 14px 14px 0 0; background: #D7263D"></div>
<svg aria-hidden="true" style="position: absolute; left: 50%; margin-left: -135px; top: -34px" width="270" height="30" viewBox="0 0 270 30"><rect x="0" y="0" width="8" height="30" rx="4" fill="#5B6670"/><rect x="24" y="0" width="8" height="30" rx="4" fill="#5B6670"/><rect x="48" y="0" width="8" height="30" rx="4" fill="#5B6670"/><rect x="72" y="0" width="8" height="30" rx="4" fill="#5B6670"/><rect x="96" y="0" width="8" height="30" rx="4" fill="#5B6670"/><rect x="120" y="0" width="8" height="30" rx="4" fill="#5B6670"/><rect x="144" y="0" width="8" height="30" rx="4" fill="#5B6670"/><rect x="168" y="0" width="8" height="30" rx="4" fill="#5B6670"/><rect x="192" y="0" width="8" height="30" rx="4" fill="#5B6670"/><rect x="216" y="0" width="8" height="30" rx="4" fill="#5B6670"/><rect x="240" y="0" width="8" height="30" rx="4" fill="#5B6670"/><rect x="264" y="0" width="8" height="30" rx="4" fill="#5B6670"/></svg>
<div style="position: absolute; inset: 12px 0 0; border-radius: 0 0 14px 14px; background: #FFFFFF; display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: 0 18px 34px rgba(30,42,54,.18)">
<p style="margin: 0; font-size: 14px; font-weight: 700; letter-spacing: .3em; color: #B81A2F">{{MONTHYEAR}}</p>
<div style="position: relative"><p style="margin: 0; font-family: Anton, sans-serif; font-size: 150px; line-height: 1; min-width: 138px; text-align: center">{{dayNum}}</p><svg aria-hidden="true" style="position: absolute; left: -26px; top: -10px" width="190" height="180" viewBox="0 0 190 180"><ellipse class="ring" cx="95" cy="90" rx="88" ry="78" fill="none" stroke="#D7263D" stroke-width="5" stroke-linecap="round" transform="rotate(-8 95 90)"/></svg></div>
<p style="margin: 18px 0 0; font-size: 16px; font-weight: 700; letter-spacing: .2em; color: #5B6670">{{WEEKDAY}}</p>
</div>
<div style="position: absolute; inset: 12px 0 0"><div class="pg" style="--i: 0.00s; z-index: 10; position: absolute; inset: 0; border-radius: 0 0 14px 14px; background: #FFFFFF; display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: 0 1px 0 #E3E8EC"><p style="margin: 0; font-size: 14px; font-weight: 700; letter-spacing: .3em; color: #8A96A3">{{BEFORE4}}</p><p style="margin: 0; font-family: Anton, sans-serif; font-size: 120px; line-height: 1; color: #C7CFD6">1</p></div><div class="pg" style="--i: 0.25s; z-index: 9; position: absolute; inset: 0; border-radius: 0 0 14px 14px; background: #FFFFFF; display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: 0 1px 0 #E3E8EC"><p style="margin: 0; font-size: 14px; font-weight: 700; letter-spacing: .3em; color: #8A96A3">{{BEFORE3}}</p><p style="margin: 0; font-family: Anton, sans-serif; font-size: 120px; line-height: 1; color: #C7CFD6">8</p></div><div class="pg" style="--i: 0.50s; z-index: 8; position: absolute; inset: 0; border-radius: 0 0 14px 14px; background: #FFFFFF; display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: 0 1px 0 #E3E8EC"><p style="margin: 0; font-size: 14px; font-weight: 700; letter-spacing: .3em; color: #8A96A3">{{BEFORE2}}</p><p style="margin: 0; font-family: Anton, sans-serif; font-size: 120px; line-height: 1; color: #C7CFD6">20</p></div><div class="pg" style="--i: 0.75s; z-index: 7; position: absolute; inset: 0; border-radius: 0 0 14px 14px; background: #FFFFFF; display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: 0 1px 0 #E3E8EC"><p style="margin: 0; font-size: 14px; font-weight: 700; letter-spacing: .3em; color: #8A96A3">{{BEFORE1}}</p><p style="margin: 0; font-family: Anton, sans-serif; font-size: 120px; line-height: 1; color: #C7CFD6">31</p></div></div>
<p class="note" style="position: absolute; right: -16px; bottom: -30px; margin: 0; padding: 12px 16px; background: #FFE58A; font-family: 'Caveat', cursive; font-size: 26px; font-weight: 700; box-shadow: 0 6px 14px rgba(0,0,0,.12)">{{note}}</p>
</div>
<div style="position: absolute; left: 0; right: 0; top: 545px; text-align: center">
<p class="rv" style="--d: 2.3s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .32em; color: #B81A2F">{{INVITED}}</p>
<h1 data-fit class="rv" style="--d: 2.5s; margin: 6px 0 0; font-family: Anton, sans-serif; font-weight: 400; font-size: 40px; letter-spacing: .02em">{{NAMES}}</h1>
<p class="rv" style="--d: 2.7s; margin: 6px 0 0; font-size: 15px">{{place}} · Kindly reply by {{deadline}}</p>
</div>
`,
  open: { label: 'Flip to our day', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #1E2A36; color: #FFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700` },
  rsvp: { style: `border-radius: 999px; background: #C81F35; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #1E2A36; border-radius: 999px; background: transparent; color: #1E2A36` },
  events: { note: { wedding: 'Our day!', anniversary: 'Our day!', other: 'The big day!' } },
  invite: worlds['calendar'],
  // colours and type for the chat
  chat: {
    bg: '#E9EEF2',
    head: '#FFFFFF',
    them: '#FFFFFF',
    ink: '#1E2A36',
    me: '#C81F35',
    meInk: '#FFFFFF',
    accent: '#B81A2F',
    line: '#CFD8DF',
    mute: '#566370',
    mono: '#B81A2F',
    body: "'DM Sans', sans-serif",
    display: "'Anton', sans-serif",
    radius: '999px'
  },
  chatCss: `header{border-top:10px solid #D7263D}`
};
