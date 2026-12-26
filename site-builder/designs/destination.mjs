// Destination. Words in {{double braces}} are filled in from the couple's details.
import worlds from '../worlds/weddings.mjs';

export default {
  id: 'destination',
  name: 'Destination',
  motif: ['#E76F51', '#1E3A34'],  // the two colours that change to match a couple's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;1,500&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #EAF3EF; color: #1E3A34; font-family: 'DM Sans', sans-serif`,
  css: `.rt{stroke-dasharray:900;stroke-dashoffset:900;transition:stroke-dashoffset 2s ease .3s}.open .rt{stroke-dashoffset:0}.pin2{transform:scale(0);transform-origin:250px 90px;transition:transform .5s cubic-bezier(.3,1.6,.5,1) 2.2s}.open .pin2{transform:scale(1)}`,
  scene: `
<div style="position: absolute; left: 50%; top: 20px; width: 390px; margin-left: -195px"><svg aria-hidden="true" style="display: block; overflow: visible" width="390" height="600" viewBox="0 0 390 600">
<path d="M-1600 470 H0 C 80 450 120 500 200 480 C 280 460 330 500 390 480 H2000 V1400 H-1600Z" fill="#CFE8DF"/><path d="M220 0 C 260 80 380 60 390 120 H2000 V-90 H220Z" fill="#CFE8DF"/>
<path class="rt" d="M70 520 C 60 420 180 430 170 340 C 160 250 300 260 300 170 C 300 120 260 100 250 90" fill="none" stroke="#E76F51" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>
<path class="rt" d="M70 520 C 60 420 180 430 170 340 C 160 250 300 260 300 170 C 300 120 260 100 250 90" fill="none" stroke="#1E3A34" stroke-width="3" stroke-linecap="round" opacity=".15"/>
<circle cx="70" cy="520" r="10" fill="#1E3A34"/><text x="90" y="526" font-family="DM Sans, sans-serif" font-size="14" font-weight="700" fill="#1E3A34">You</text>
<g class="pin2"><path d="M250 90 C 230 60 232 40 250 34 C 268 40 270 60 250 90Z" fill="#E76F51"/><circle cx="250" cy="52" r="7" fill="#FFF"/></g></svg>
<p class="rv" style="--d: 2.4s; position: absolute; left: 130px; width: 240px; top: 6px; margin: 0; text-align: center; font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 700; color: #1E6B5C"><span data-fit>{{place}}</span></p></div>
<div style="position: absolute; left: 20px; right: 20px; top: 566px; text-align: center; color: #1E3A34"><p class="rv" style="--d: 2.5s; margin: 0; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: .3em; color: #1E6B5C">{{INVITED}}</p><h1 data-fit class="rv" style="--d: 2.7s; margin: 8px 0 0; font-family: 'Fraunces', serif; font-weight: 700; font-size: 40px; line-height: 1.02">{{names}}</h1><p class="rv" style="--d: 2.9s; margin: 10px 0 0; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700">{{date}} · {{place}}</p><p class="rv" style="--d: 3.0s; margin: 4px 0 0; font-family: 'DM Sans', sans-serif; font-size: 14px">Kindly reply by {{deadline}}</p></div>
<p class="cover" style="position: absolute; left: 20px; right: 20px; top: 240px; margin: 0; text-align: center; font-family: 'Fraunces', serif; font-size: 28px; font-style: italic; color: #1E3A34">Where are we going?</p>
`,
  open: { label: 'Show the route', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #BC4728; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border-radius: 999px; background: #BC4728; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #B04125; border-radius: 999px; background: #EAF3EF; color: #B04125` },
  invite: worlds['destination'],
  // colours and type for the chat
  chat: {
    bg: '#EAF3EF',
    head: '#FBFEFC',
    them: '#FBFEFC',
    ink: '#1E3A34',
    me: '#BC4728',
    meInk: '#FFFFFF',
    accent: '#B04125',
    line: '#C3DED3',
    mute: '#4C6A62',
    mono: '#1E6B5C',
    body: "'DM Sans', sans-serif",
    display: "'Fraunces', serif",
    radius: '999px'
  },
  chatCss: ``
};
