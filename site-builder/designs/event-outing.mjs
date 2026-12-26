// Company outing. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-outing',
  name: 'Company outing',
  motif: ['#FF8C42', '#5B9BD5'],  // the two colours that change to match a client's motif
  events: {
    HOME: { company: 'Office', other: 'Home' }
  },
  fonts: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;1,500&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #EEF6FF; color: #173B5E; font-family: 'DM Sans', sans-serif`,
  css: `.rt{stroke-dasharray:900;stroke-dashoffset:900;transition:stroke-dashoffset 2s ease .3s}.open .rt{stroke-dashoffset:0}.pin2{transform:scale(0);transform-origin:250px 90px;transition:transform .5s cubic-bezier(.3,1.6,.5,1) 2.2s}.open .pin2{transform:scale(1)}`,
  scene: `
<div aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 599px; bottom: 0; background: #D2E8FF"></div><svg aria-hidden="true" style="position: absolute; left: 0; top: 0" width="100%" height="600" viewBox="0 0 390 600" preserveAspectRatio="none"><path d="M0 470 C 80 450 120 500 200 480 C 280 460 330 500 390 480 V600 H0Z" fill="#D2E8FF"/><path d="M220 0 C 260 80 380 60 390 120 V0Z" fill="#D2E8FF"/></svg>
<div aria-hidden="true" style="position: absolute; left: 50%; top: 0; width: 390px; height: 780px; margin-left: -195px"><svg style="position: absolute; left: 0; top: 0" width="390" height="600" viewBox="0 -20 390 600">
<path class="rt" d="M70 520 C 60 420 180 430 170 340 C 160 250 300 260 300 170 C 300 120 260 100 250 90" fill="none" stroke="#FF8C42" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>
<path class="rt" d="M70 520 C 60 420 180 430 170 340 C 160 250 300 260 300 170 C 300 120 260 100 250 90" fill="none" stroke="#173B5E" stroke-width="3" stroke-linecap="round" opacity=".15"/>
<circle cx="70" cy="520" r="10" fill="#173B5E"/><text x="90" y="526" font-family="DM Sans, sans-serif" font-size="14" font-weight="700" fill="#173B5E">{{HOME}}</text>
<g class="pin2"><path d="M250 90 C 230 60 232 40 250 34 C 268 40 270 60 250 90Z" fill="#FF8C42"/><circle cx="250" cy="52" r="7" fill="#FFF"/></g></svg><p class="rv" style="--d: 2.3s; position: absolute; left: 20px; right: 175px; top: 56px; margin: 0; text-align: right; font-size: 15px; font-weight: 700; color: #A84A0C">{{place}}</p></div>
<div style="position: absolute; left: 20px; right: 20px; top: 546px; text-align: center">
<p class="rv" style="--d: 2.00s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #A84A0C">{{INVITED}}</p>
<h1 data-fit class="rv" style="--d: 2.15s; margin: 8px 0 0; font-family: 'Fraunces', serif; font-weight: 700; font-size: 38px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 2.30s; margin: 14px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 2.45s; margin: 4px 0 0; font-size: 14px; color: #4A6785">Kindly reply by {{deadline}}</p></div><p class="cover" style="position: absolute; left: 20px; right: 20px; top: 190px; margin: 0; text-align: center; font-family: 'Fraunces', serif; font-size: 28px; font-style: italic; ">Pack your bags…</p>
`,
  open: { label: 'Show the route', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #FF8C42; color: #3A1A00; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #FF8C42; color: #3A1A00; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #A84A0C; border-radius: 999px; background: #EEF6FF; color: #A84A0C` },
  invite: worlds['event-outing'],
  // colours and type for the chat
  chat: {
    bg: '#EEF6FF',
    head: '#FFFFFF',
    them: '#FFFFFF',
    ink: '#173B5E',
    me: '#A84A0C',
    meInk: '#FFFFFF',
    accent: '#A84A0C',
    line: '#CBE1F7',
    mute: '#4A6785',
    mono: '#A84A0C',
    body: "'DM Sans', sans-serif",
    display: "'Fraunces', serif",
    radius: '18px'
  },
  chatCss: ``
};
