// Cap toss. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-graduation',
  name: 'Cap toss',
  motif: ['#1D3A6E', '#E9B949'],  // the two colours that change to match a client's motif
  events: {
    CLASS: { other: 'CLASS OF {{year}}', wedding: '{{INVITED}}', debut: '{{INVITED}}', birthday: '{{INVITED}}', binyag: '{{INVITED}}', anniversary: '{{INVITED}}', company: '{{INVITED}}' },
    LINE: { other: 'The hard work is done.', wedding: 'Here’s to what’s next.', debut: 'Here’s to what’s next.', birthday: 'Here’s to another year.', anniversary: 'Here’s to many more.', binyag: 'Here’s to the little one.', company: 'Here’s to what’s next.' }
  },
  fonts: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,500&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: #12213D; color: #F6EFDF; font-family: 'DM Sans', sans-serif`,
  css: `.cap{position:absolute;top:620px;transition:transform 1.6s cubic-bezier(.2,.8,.3,1);transition-delay:var(--i)}.open .cap{transform:translate(var(--x),-560px) rotate(540deg)}.dip{opacity:0;transform:scaleY(.06);transform-origin:top;transition:transform 1.2s cubic-bezier(.3,.8,.3,1) 1s,opacity .2s ease 1s}.open .dip{opacity:1;transform:none}`,
  scene: `
<div aria-hidden="true" style="position: absolute; left: 50%; top: 0; width: 390px; height: 780px; margin-left: -195px"><svg class="cap" style="--i: 0.0s; --x: -40px; left: 60px" width="60" height="40" viewBox="0 0 60 40" aria-hidden="true"><path d="M30 2 L58 14 L30 26 L2 14Z" fill="#3E5F95"/><path d="M14 19 V30 C 22 36 38 36 46 30 V19 L30 26Z" fill="#2C4877"/><path d="M54 16 V30" stroke="#E9B949" stroke-width="2"/></svg><svg class="cap" style="--i: 0.1s; --x: 10px; left: 150px" width="60" height="40" viewBox="0 0 60 40" aria-hidden="true"><path d="M30 2 L58 14 L30 26 L2 14Z" fill="#3E5F95"/><path d="M14 19 V30 C 22 36 38 36 46 30 V19 L30 26Z" fill="#2C4877"/><path d="M54 16 V30" stroke="#E9B949" stroke-width="2"/></svg><svg class="cap" style="--i: 0.2s; --x: 30px; left: 230px" width="60" height="40" viewBox="0 0 60 40" aria-hidden="true"><path d="M30 2 L58 14 L30 26 L2 14Z" fill="#3E5F95"/><path d="M14 19 V30 C 22 36 38 36 46 30 V19 L30 26Z" fill="#2C4877"/><path d="M54 16 V30" stroke="#E9B949" stroke-width="2"/></svg><svg class="cap" style="--i: 0.3s; --x: 50px; left: 300px" width="60" height="40" viewBox="0 0 60 40" aria-hidden="true"><path d="M30 2 L58 14 L30 26 L2 14Z" fill="#3E5F95"/><path d="M14 19 V30 C 22 36 38 36 46 30 V19 L30 26Z" fill="#2C4877"/><path d="M54 16 V30" stroke="#E9B949" stroke-width="2"/></svg></div>
<p class="cover" style="position: absolute; left: 0; right: 0; top: 170px; margin: 0; text-align: center; font-family: 'Playfair Display', serif; font-style: italic; font-size: 30px">{{LINE}}</p>
<div class="dip" style="position: absolute; left: 30px; right: 30px; top: 60px; padding: 26px 22px; border-radius: 6px; background: #F6EFDF; color: #12213D; text-align: center; box-shadow: 0 14px 30px rgba(0,0,0,.3)">
<p style="margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .3em; color: #7D5C1E">{{CLASS}}</p>
<div data-photo style="width: 170px; height: 200px; margin: 14px auto 0; border: 4px solid #E9B949; background: #D9D2C0; display: flex; align-items: center; justify-content: center; font-size: 13px; color: #12213D">{{photo}}</div>
<h1 data-fit style="margin: 14px 0 0; font-family: 'Playfair Display', serif; font-weight: 700; font-size: 38px; line-height: 1.05">{{names}}</h1>
<p style="margin: 4px 0 0; font-family: 'Playfair Display', serif; font-style: italic; font-size: 18px">{{turns}}</p>
<p style="margin: 14px 0 0; padding-top: 14px; border-top: 1px solid #D9CFB8; font-weight: 700">{{weekday}}, {{date}}</p>
<p style="margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p style="margin: 4px 0 0; font-size: 14px; color: #4E5A68">Kindly reply by {{deadline}}</p>
<div style="position: absolute; right: 18px; bottom: -18px; width: 54px; height: 54px; border-radius: 50%; background: #B4202A; box-shadow: 0 0 0 4px #E9B949"></div></div>
`,
  open: { label: 'Toss the cap', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #E9B949; color: #12213D; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #E9B949; color: #12213D; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #E9B949; border-radius: 999px; background: transparent; color: #E9B949` },
  invite: worlds['event-graduation'],
  // colours and type for the chat
  chat: {
    bg: '#12213D',
    head: '#182B4F',
    them: '#213862',
    ink: '#F6EFDF',
    me: '#E9B949',
    meInk: '#12213D',
    accent: '#E9B949',
    line: '#38507D',
    mute: '#BFC8D9',
    mono: '#E9B949',
    body: "'DM Sans', sans-serif",
    display: "'Playfair Display', serif",
    radius: '18px'
  },
  chatCss: ``
};
