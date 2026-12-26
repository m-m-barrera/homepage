// The debut issue. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-debut',
  name: 'The debut issue',
  motif: ['#7A2E3A', '#C9A28E'],  // the two colours that change to match a client's motif
  events: {
    ISSUE: { wedding: 'THE WEDDING ISSUE', debut: 'THE DEBUT ISSUE', birthday: 'THE BIRTHDAY ISSUE', company: 'THE EVENT ISSUE', other: 'THE SPECIAL ISSUE' }
  },
  fonts: 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,500;0,6..96,700;1,6..96,500&family=Inter:wght@400;600;700&display=swap',
  stage: `background: #FBF6F1; color: #2A1B1E; font-family: 'Inter', sans-serif`,
  css: `.mag{transform-origin:left center;transition:transform 1.1s cubic-bezier(.5,0,.3,1),opacity .3s ease .8s,visibility 0s 1.1s}.open .mag{transform:perspective(1200px) rotateY(-95deg);opacity:0;visibility:hidden}.zoom{animation:zoom 6s ease-out both}@keyframes zoom{from{transform:scale(1.12)}}.mag .mg{font-size:120px;opacity:.16}`,
  scene: `
<div style="position: absolute; left: 24px; right: 24px; top: 32px">
<p style="margin: 0; padding-right: var(--room, 0px); display: flex; justify-content: space-between; font-size: 10px; font-weight: 700; letter-spacing: .2em; color: #7A2E3A"><span>ELEGANZA</span><span>{{ISSUE}}</span></p>
<p class="rv" style="--d: .5s; margin: 22px 0 0; font-family: 'Bodoni Moda', serif; font-weight: 500; font-size: 54px; line-height: 1; font-style: italic">Contents</p>
<h1 data-fit class="rv" style="--d: .65s; margin: 12px 0 22px; font-family: 'Bodoni Moda', serif; font-weight: 700; font-size: 30px; line-height: 1.2; color: #7A2E3A">{{title}}</h1>
<div class="rv" style="--d: 0.8s; display: flex; gap: 16px; padding: 16px 0; border-top: 1px solid #E3D3CB"><p style="margin: 0; width: 60px; flex-shrink: 0; font-family: 'Bodoni Moda', serif; font-size: 40px; font-weight: 700; line-height: 1; color: #7A2E3A">18</p><div><p style="margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .18em">THE DATE</p><p style="margin: 4px 0 0; font-family: 'Bodoni Moda', serif; font-size: 20px; line-height: 1.3">{{weekday}}, {{date}}</p></div></div>
<div class="rv" style="--d: 0.95s; display: flex; gap: 16px; padding: 16px 0; border-top: 1px solid #E3D3CB"><p style="margin: 0; width: 60px; flex-shrink: 0; font-family: 'Bodoni Moda', serif; font-size: 40px; font-weight: 700; line-height: 1; color: #7A2E3A">24</p><div><p style="margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .18em">THE VENUE</p><p style="margin: 4px 0 0; font-family: 'Bodoni Moda', serif; font-size: 20px; line-height: 1.3">{{place}}</p></div></div>
<div class="rv" style="--d: 1.1s; display: flex; gap: 16px; padding: 16px 0; border-top: 1px solid #E3D3CB"><p style="margin: 0; width: 60px; flex-shrink: 0; font-family: 'Bodoni Moda', serif; font-size: 40px; font-weight: 700; line-height: 1; color: #7A2E3A">36</p><div><p style="margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .18em">THE GUEST LIST</p><p style="margin: 4px 0 0; font-family: 'Bodoni Moda', serif; font-size: 20px; line-height: 1.3">You’re on it</p></div></div>
<div class="rv" style="--d: 1.25s; display: flex; gap: 16px; padding: 16px 0; border-top: 1px solid #E3D3CB"><p style="margin: 0; width: 60px; flex-shrink: 0; font-family: 'Bodoni Moda', serif; font-size: 40px; font-weight: 700; line-height: 1; color: #7A2E3A">54</p><div><p style="margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .18em">KINDLY REPLY</p><p style="margin: 4px 0 0; font-family: 'Bodoni Moda', serif; font-size: 20px; line-height: 1.3">On or before {{deadline}}</p></div></div></div>
<div class="mag" style="position: absolute; inset: 0; overflow: hidden; color: #FFFFFF; background: #8E6464">
<div class="zoom" data-photo style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: #8E6464; color: #FFFFFF">{{photo}}</div>
<div style="position: absolute; inset: 0; background: linear-gradient(rgba(42,27,30,.45), rgba(42,27,30,.1) 45%, rgba(42,27,30,.6))"></div>
<div style="position: absolute; left: 20px; right: 20px; top: 22px">
<p style="margin: 0; text-align: center; font-family: 'Bodoni Moda', serif; font-size: 56px; font-weight: 700; line-height: 1; letter-spacing: -.01em">ELEGANZA</p>
<p style="margin: 6px 0 0; display: flex; justify-content: space-between; font-size: 10px; font-weight: 700; letter-spacing: .16em"><span>{{ISSUE}}</span><span>{{MONTHYEAR}}</span></p>
<div style="margin-top: 40px; width: 62%; display: flex; flex-direction: column; gap: 18px; text-shadow: 0 1px 8px rgba(0,0,0,.35)">
<div><p style="margin: 0; font-family: 'Bodoni Moda', serif; font-size: 26px; font-weight: 700">The cover star</p><p style="margin: 2px 0 0; font-size: 13px; line-height: 1.4">{{names}}, up close</p></div>
<div><p style="margin: 0; font-family: 'Bodoni Moda', serif; font-size: 26px; font-weight: 700">The night</p><p style="margin: 2px 0 0; font-size: 13px; line-height: 1.4">Everything to know before the big day</p></div>
<div><p style="margin: 0; font-family: 'Bodoni Moda', serif; font-size: 26px; font-weight: 700">The guest list</p><p style="margin: 2px 0 0; font-size: 13px; line-height: 1.4">Starring you</p></div></div></div>
<div style="position: absolute; left: 20px; right: 20px; bottom: 150px; text-shadow: 0 1px 10px rgba(0,0,0,.35)">
<p style="margin: 0; font-family: 'Bodoni Moda', serif; font-weight: 700; font-size: 76px; line-height: 1.02">{{#second}}<span data-fit style="display: block">{{first}}</span><span data-fit style="display: block">&amp; {{second}}</span>{{/second}}{{^second}}<span data-fit style="display: block">{{names}}</span>{{/second}}</p>
<p data-fit style="margin: 8px 0 0; font-family: 'Bodoni Moda', serif; font-size: 32px; font-style: italic; font-weight: 500">{{turns}}</p></div>
<div aria-hidden="true" style="position: absolute; right: 20px; bottom: 84px; padding: 8px; background: #FFFFFF; color: #111111; font-size: 9px; text-align: center"><svg width="64" height="34" viewBox="0 0 64 34" fill="#111111"><rect x="0" width="2" height="34"/><rect x="4" width="1" height="34"/><rect x="7" width="3" height="34"/><rect x="12" width="1" height="34"/><rect x="15" width="2" height="34"/><rect x="19" width="4" height="34"/><rect x="25" width="1" height="34"/><rect x="28" width="2" height="34"/><rect x="32" width="3" height="34"/><rect x="37" width="1" height="34"/><rect x="40" width="2" height="34"/><rect x="44" width="4" height="34"/><rect x="50" width="1" height="34"/><rect x="53" width="3" height="34"/><rect x="58" width="2" height="34"/><rect x="62" width="2" height="34"/></svg><br>INVITE ONLY</div></div>
`,
  open: { label: 'Open the issue', style: `padding: 15px 30px; border: none; border-radius: 0; background: #FFFFFF; color: #7A2E3A; font-family: 'Inter', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 0; background: #7A2E3A; color: #FFFFFF; font-family: 'Inter', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #7A2E3A; border-radius: 0; background: #FBF6F1; color: #7A2E3A` },
  invite: worlds['event-debut'],
  // colours and type for the chat
  chat: {
    bg: '#FBF6F1',
    head: '#FFFFFF',
    them: '#FFFFFF',
    ink: '#2A1B1E',
    me: '#7A2E3A',
    meInk: '#FFFFFF',
    accent: '#7A2E3A',
    line: '#E3D3CB',
    mute: '#7A6365',
    mono: '#7A2E3A',
    body: "'Inter', sans-serif",
    display: "'Bodoni Moda', serif",
    radius: '2px'
  },
  chatCss: ``
};
