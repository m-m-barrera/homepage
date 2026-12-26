// Passport. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'passport',
  name: 'Passport',
  motif: ['#0E2A47', '#6B1E2E'],  // the two colours that change to match a couple's motif
  events: { republic: { wedding: 'REPUBLIKA NG PAG-IBIG', anniversary: 'REPUBLIKA NG PAG-IBIG', other: 'REPUBLIKA NG SAYA' }, dest: { wedding: 'FOREVER', anniversary: 'FOREVER', debut: 'EIGHTEEN', company: 'THE EVENT', other: 'THE PARTY' } },  // words that change with the kind of event
  keep: ['#D9B76E'],
  fonts: 'https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Cormorant+Garamond:wght@600&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: #0E2A47; color: #2B2622; font-family: 'DM Sans', sans-serif`,
  css: `.book{perspective:1200px}.coverp{transform-origin:left center;transition:transform 1.1s cubic-bezier(.6,0,.3,1);backface-visibility:hidden}.open .coverp{transform:rotateY(-165deg)}.stamp{opacity:0;transform:scale(2.2) rotate(-14deg)}.open .stamp{animation:stamp .35s cubic-bezier(.3,1.5,.5,1) 1.6s forwards}@keyframes stamp{to{opacity:.9;transform:scale(1) rotate(-14deg)}}@media (prefers-reduced-motion: reduce){.open .stamp{opacity:.9;transform:rotate(-14deg)}}`,
  scene: `
<div class="book" style="position: absolute; left: 30px; right: 30px; top: 70px; height: 470px">
<div style="position: absolute; inset: 0; padding: 22px 20px; border-radius: 10px; background: #F6EFDF; background-image: repeating-linear-gradient(135deg, rgba(14,42,71,.05) 0 2px, transparent 2px 10px); font-family: 'Courier Prime', monospace; font-size: 14px">
<p style="margin: 0; font-size: 11px; letter-spacing: .2em; color: #7A6F5E">{{republic}} · TYPE P</p>
<div style="display: flex; gap: 14px; margin-top: 14px"><div data-photo style="width: 110px; height: 140px; flex-shrink: 0; background: #D9CDB6; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 12px; color: #6B6158">{{photo}}</div>
<div style="display: grid; gap: 8px; font-size: 13px; min-width: 0; overflow-wrap: anywhere"><div><span style="font-size: 10px; color: #7A6F5E">BEARERS</span><br><b>{{NAMES}}</b></div><div><span style="font-size: 10px; color: #7A6F5E">DESTINATION</span><br><b>{{dest}}</b></div><div><span style="font-size: 10px; color: #7A6F5E">DEPARTURE</span><br><b>{{dateShort}}</b></div><div><span style="font-size: 10px; color: #7A6F5E">PORT</span><br><b>{{PLACE}}</b></div></div></div>
<p style="margin: 20px 0 0; font-size: 12px; color: #7A6F5E; word-break: break-all">P&lt;PHL{{FIRST}}{{#second}}&lt;&lt;{{SECOND}}{{/second}}&lt;&lt;&lt;&lt;{{dest}}&lt;&lt;&lt;&lt;&lt;</p>
<div class="stamp" style="position: absolute; right: 26px; bottom: 70px; padding: 10px 16px; border: 3px double #B4202A; border-radius: 10px; color: #B4202A; text-align: center; font-weight: 700"><div style="font-size: 20px; letter-spacing: .1em">APPROVED</div><div style="font-size: 12px">{{dateShort}}</div></div>
</div>
<div class="coverp" style="position: absolute; inset: 0; border-radius: 10px; background: #6B1E2E; box-shadow: 0 20px 40px rgba(0,0,0,.35); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 22px; color: #D9B76E; text-align: center">
<p style="margin: 0; font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 24px; letter-spacing: .2em">PASAPORTE</p>
<svg width="110" height="110" viewBox="0 0 110 110" aria-hidden="true"><circle cx="55" cy="55" r="50" fill="none" stroke="#D9B76E" stroke-width="2"/><circle cx="55" cy="55" r="38" fill="none" stroke="#D9B76E" stroke-width="1"/><path d="M55 80 C 30 62 28 40 44 36 C 50 35 54 40 55 44 C 56 40 60 35 66 36 C 82 40 80 62 55 80Z" fill="#D9B76E"/></svg>
<p style="margin: 0; font-family: 'Cormorant Garamond', serif; font-weight: 600; font-size: 20px; letter-spacing: .3em">PASSPORT</p>
<p style="margin: 0; font-size: 11px; letter-spacing: .25em">{{monogram}} · {{year}}</p>
</div></div>
<div style="position: absolute; left: 0; right: 0; top: 566px; text-align: center; color: #F6EFDF">
<p class="rv" style="--d: 2s; margin: 0; font-family: 'Courier Prime', monospace; font-size: 14px; letter-spacing: .12em">{{INVITED}} · VISA APPROVED</p>
<p class="rv" style="--d: 2.2s; margin: 8px 0 0; font-size: 13px; color: #B9C4D1">Kindly reply by {{deadline}}</p>
</div>
`,
  open: { label: 'OPEN PASSPORT', style: `padding: 15px 30px; border: 1.5px solid #D9B76E; border-radius: 6px; background: transparent; color: #D9B76E; font-family: 'Courier Prime', monospace; font-size: 16px; font-weight: 700; letter-spacing: .1em` },
  rsvp: { style: `border-radius: 6px; background: #D9B76E; color: #0E2A47; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #D9B76E; border-radius: 6px; background: transparent; color: #D9B76E` },
  invite: worlds['passport'],
  // colours and type for the chat
  chat: {
    bg: '#0E2A47',
    head: '#0A2038',
    them: '#17395C',
    ink: '#F6EFDF',
    me: '#D9B76E',
    meInk: '#0E2A47',
    accent: '#D9B76E',
    line: '#2C5078',
    mute: '#B9C4D1',
    mono: '#D9B76E',
    body: "'DM Sans', sans-serif",
    display: "'Cormorant Garamond', serif",
    radius: '8px'
  },
  chatCss: ``
};
