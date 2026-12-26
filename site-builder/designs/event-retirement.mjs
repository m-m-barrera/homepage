// Clock out. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-retirement',
  name: 'Clock out',
  motif: ['#B4532A', '#FFB347'],  // the two colours that change to match a client's motif
  events: {
    STAMP: { other: 'CLOCKED OUT', company: 'CLOCKED OUT', wedding: 'JUST US TWO', debut: 'PARTY TIME', birthday: 'PARTY TIME', binyag: 'BLESSED', anniversary: 'PARTY TIME' }
  },
  fonts: 'https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Fraunces:ital,wght@0,700;1,500&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: #F4EFE6; color: #2D2A26; font-family: 'DM Sans', sans-serif; transition: background 1.4s ease .8s`,
  css: `.open#r{background:#FFE7C2!important}.slip{transition:transform .6s ease-in}.open .slip{transform:translateY(46px)}.stamp{opacity:0;transform:scale(2) rotate(-10deg)}.open .stamp{animation:stamp .3s cubic-bezier(.3,1.5,.5,1) .7s forwards}@keyframes stamp{to{opacity:.9;transform:rotate(-10deg)}}.sunr{opacity:0;transform:translateY(120px);transition:transform 1.8s ease 1s,opacity .6s ease 1s}.open .sunr{opacity:.6;transform:none}`,
  scene: `
<div aria-hidden="true" class="sunr" style="position: absolute; left: 50%; top: 620px; width: 260px; height: 260px; margin-left: -130px; border-radius: 50%; background: #FFB347"></div>
<div style="position: absolute; left: 50%; top: 40px; width: 220px; height: 120px; margin-left: -110px; border-radius: 12px; background: #3A3A3A; box-shadow: 0 10px 20px rgba(0,0,0,.2)"><div style="position: absolute; left: 20px; right: 20px; top: 18px; height: 40px; border-radius: 6px; background: #A8D5A2; display: grid; place-items: center; font-family: 'Courier Prime', monospace; font-weight: 700; font-size: 22px; color: #1E3A1A">5:00 PM</div><div style="position: absolute; left: 50%; bottom: 0; width: 120px; height: 10px; margin-left: -60px; background: #111"></div></div>
<div class="slip" style="position: absolute; left: 50%; top: 150px; width: 190px; margin-left: -112px; padding: 16px; background: #FFFDF6; border: 1px solid #D8CFBF; font-family: 'Courier Prime', monospace; font-size: 13px">
<p style="margin: 0; font-weight: 700; text-align: center">TIME CARD</p><p style="margin: 6px 0 0">NAME: {{NAMES}}</p><p style="margin: 2px 0 0">DATE: {{dateShort}}</p><p style="margin: 2px 0 0">SHIFT: PARTY</p>
<div class="stamp" style="margin: 10px auto 0; width: 160px; padding: 6px; border: 3px solid #B4202A; color: #B4202A; text-align: center; font-weight: 700; font-size: 20px">{{STAMP}}</div></div>
<div style="position: absolute; left: 20px; right: 20px; top: 424px; text-align: center">
<p class="rv" style="--d: 1.10s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #A34722">{{INVITED}}</p>
<h1 data-fit class="rv" style="--d: 1.25s; margin: 8px 0 0; font-family: 'Fraunces', serif; font-weight: 700; font-size: 46px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 1.40s; margin: 4px 0 0; font-family: 'Fraunces', serif; font-size: 24px; line-height: 1.2; font-size: 20px; font-style: italic">Come share a story and a laugh</p>
<p class="rv" style="--d: 1.55s; margin: 14px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 1.70s; margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p class="rv" style="--d: 1.85s; margin: 4px 0 0; font-size: 14px; color: #665A4B">Kindly reply by {{deadline}}</p></div>
`,
  open: { label: 'Clock out', style: `padding: 15px 30px; border: none; border-radius: 8px; background: #2D2A26; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 8px; background: #A34722; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #2D2A26; border-radius: 8px; background: transparent; color: #2D2A26` },
  invite: worlds['event-retirement'],
  // colours and type for the chat
  chat: {
    bg: '#FFE7C2',
    head: '#FFF6E6',
    them: '#FFFDF6',
    ink: '#2D2A26',
    me: '#A34722',
    meInk: '#FFFFFF',
    accent: '#A34722',
    line: '#EBCFA2',
    mute: '#665A4B',
    mono: '#A34722',
    body: "'DM Sans', sans-serif",
    display: "'Fraunces', serif",
    radius: '18px'
  },
  chatCss: ``
};
