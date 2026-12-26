// Our story book. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-golden-anniv',
  name: 'Our story book',
  motif: ['#4A1F1F', '#B8902F'],  // the two colours that change to match a client's motif
  light: false,  // gold words sit on the dark book cover, so a dark motif mustn't darken them
  fonts: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,500&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #F5EFE3; color: #3A2C1A; font-family: 'DM Sans', sans-serif`,
  css: `.bk{perspective:1200px}.bc{transform-origin:left center;transition:transform 1.1s cubic-bezier(.6,0,.3,1);backface-visibility:hidden}.open .bc{transform:rotateY(-160deg)}`,
  scene: `
<div class="bk" style="position: absolute; left: 34px; right: 34px; top: 44px; height: 430px">
<div style="position: absolute; inset: 0; padding: 22px; border-radius: 6px; background: #FFFCF4; box-shadow: 0 12px 26px rgba(0,0,0,.15); color: #3A2C1A; text-align: center">
<p style="margin: 0; font-size: 11px; font-weight: 700; letter-spacing: .3em; color: #7D5E14">CHAPTER {{#age}}{{age}}{{/age}}{{^age}}ONE{{/age}}</p>
<div data-photo style="height: 250px; margin-top: 12px; border-radius: 4px; background: #E7DCC5; display: flex; align-items: center; justify-content: center; font-size: 13px; color: #3A2C1A">{{photo}}</div>
<p style="margin: 14px 0 0; font-family: 'Playfair Display', serif; font-style: italic; font-size: 20px; line-height: 1.3">“The best chapters are the ones we share with you.”</p></div>
<div class="bc" style="position: absolute; inset: 0; border-radius: 6px; background: #4A1F1F; color: #D9B45A; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; text-align: center; box-shadow: 0 12px 26px rgba(0,0,0,.25)">
<div style="position: absolute; inset: 14px; border: 2px solid #B8902F; border-radius: 4px"></div>
<p style="margin: 0; font-family: 'Playfair Display', serif; font-size: 40px; line-height: 1">Our Story</p><p data-fit style="margin: 0; font-size: 12px; letter-spacing: .24em">{{NAMES}}</p></div></div>
<div style="position: absolute; left: 20px; right: 20px; top: 496px; text-align: center">
<p class="rv" style="--d: 1.20s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #7D5E14">{{INVITED}}</p>
<h1 data-fit class="rv" style="--d: 1.35s; margin: 8px 0 0; font-family: 'Playfair Display', serif; font-weight: 700; font-size: 40px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 1.50s; margin: 14px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 1.65s; margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p class="rv" style="--d: 1.80s; margin: 4px 0 0; font-size: 14px; color: #6B5B45">Kindly reply by {{deadline}}</p></div>
`,
  open: { label: 'Open our story', style: `padding: 15px 30px; border: none; border-radius: 6px; background: #7D5E14; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 6px; background: #7D5E14; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #7D5E14; border-radius: 6px; background: #F5EFE3; color: #7D5E14` },
  invite: worlds['event-golden-anniv'],
  // colours and type for the chat
  chat: {
    bg: '#F5EFE3',
    head: '#FFFCF4',
    them: '#FFFCF4',
    ink: '#3A2C1A',
    me: '#7D5E14',
    meInk: '#FFFFFF',
    accent: '#7D5E14',
    line: '#E2D5BB',
    mute: '#6B5B45',
    mono: '#7D5E14',
    body: "'DM Sans', sans-serif",
    display: "'Playfair Display', serif",
    radius: '18px'
  },
  chatCss: ``
};
