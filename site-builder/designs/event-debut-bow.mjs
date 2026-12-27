// Ribbons and bows. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/debuts.mjs';

export default {
  id: 'event-debut-bow',
  name: 'Ribbons and bows',
  motif: ['#E58FAA', '#B25272'],  // the two colours that change to match a client's motif
  keep: [],
  fonts: 'https://fonts.googleapis.com/css2?family=Parisienne&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #FFF5F4; color: #4A2534; font-family: 'DM Sans', sans-serif`,
  css: `.bx{transition:transform 1s cubic-bezier(.6,0,.3,1) .55s}.open .bl{transform:translateX(-110%)}.open .bt{transform:translateY(-110%)}.open .bb{transform:translateY(110%)}.open .br{transform:translateX(110%)}.un{transition:transform .7s cubic-bezier(.5,0,.3,1),opacity .4s ease .4s}.open .un{opacity:0}.open .b1{transform:scale(.1) rotate(40deg)}.open .b2{transform:scale(.1) rotate(-40deg)}.open .b3{transform:translateY(170px)}.open .b4{transform:scale(.2)}.tie{opacity:0;transform:scale(.2);transform-origin:0 0;transition:all .8s cubic-bezier(.3,1.6,.5,1) 1.5s}.open .tie{opacity:1;transform:none}`,
  scene: `
<div style="position: absolute; left: 20px; right: 20px; top: 104px; text-align: center">
<div class="rv" data-photo style="--d: 1s; margin: 0 auto; display: flex; align-items: center; justify-content: center; width: 210px; height: 250px; border-radius: 16px; background: #F8DCE3; box-shadow: 0 0 0 7px #FFFFFF, 0 0 0 9px #E9A9BC, 0 12px 26px rgba(150,70,100,.16)">{{photo}}</div>
<div style="height: 30px"></div>
<p class="rv" style="--d: 1.5s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #B25272">{{INVITED}}</p>
<h1 data-fit class="rv" style="--d: 1.7s; margin: 4px 0 0; font-family: 'Parisienne', cursive; font-weight: 400; font-size: 54px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 1.9s; margin: 4px 0 0; font-family: 'Parisienne', cursive; font-size: 28px; line-height: 1.2; color: #B25272">{{turns}}</p>
<p class="rv" style="--d: 2.1s; margin: 12px 0 0; font-size: 16px; font-weight: 700">{{date}} · {{place}}</p>
<p class="rv" style="--d: 2.2s; margin: 4px 0 0; font-size: 14px; color: #7A5563">Kindly reply by {{deadline}}</p></div>
<svg aria-hidden="true" viewBox="0 0 390 780" width="390" height="780" style="position: absolute; left: 50%; top: 0; margin-left: -195px; overflow: visible; pointer-events: none"><g transform="translate(195 94) scale(.52)"><g class="tie"><path d="M0 0C-34 -62 -118 -66 -122 -14C-126 40 -44 40 0 0Z" fill="#E58FAA"/><path d="M-10 0C-40 -34 -92 -40 -94 -12C-96 16 -44 18 -10 0Z" fill="#CC6C8B"/><path d="M0 0C34 -62 118 -66 122 -14C126 40 44 40 0 0Z" fill="#E58FAA"/><path d="M10 0C40 -34 92 -40 94 -12C96 16 44 18 10 0Z" fill="#CC6C8B"/><path d="M-4 4C-20 50 -58 78 -66 128L-40 116L-28 136C-18 90 4 60 6 8ZM4 4C20 50 58 78 66 128L40 116L28 136C18 90 -4 60 -6 8Z" fill="#DB7E9B"/><rect x="-19" y="-19" width="38" height="38" rx="11" fill="#CC6C8B"/><path d="M-8 -14V14M4 -15V15" stroke="#B25272" stroke-width="2"/></g></g></svg>
<div class="cover" aria-hidden="true" style="position: absolute; inset: 0; background: #FBE3E8; background-image: radial-gradient(circle, #FFFFFF 3px, transparent 3.5px); background-size: 34px 34px; transition: opacity .8s ease .9s, visibility 0s 1.7s"></div>
<div class="bx bl" aria-hidden="true" style="position: absolute; left: 0; width: 50%; top: 303px; height: 34px; background: linear-gradient(#EDA5BA 0 4px, #E58FAA 4px 30px, #CC6C8B 30px)"></div>
<div class="bx br" aria-hidden="true" style="position: absolute; right: 0; width: 50%; top: 303px; height: 34px; background: linear-gradient(#EDA5BA 0 4px, #E58FAA 4px 30px, #CC6C8B 30px)"></div>
<div class="bx bt" aria-hidden="true" style="position: absolute; left: 50%; margin-left: -17px; width: 34px; top: -80px; height: 400px; background: linear-gradient(90deg, #EDA5BA 0 4px, #E58FAA 4px 30px, #CC6C8B 30px)"></div>
<div class="bx bb" aria-hidden="true" style="position: absolute; left: 50%; margin-left: -17px; width: 34px; top: 320px; bottom: -120px; background: linear-gradient(90deg, #EDA5BA 0 4px, #E58FAA 4px 30px, #CC6C8B 30px)"></div>
<svg aria-hidden="true" viewBox="0 0 390 780" width="390" height="780" style="position: absolute; left: 50%; top: 0; margin-left: -195px; overflow: visible; pointer-events: none"><g transform="translate(195 320) scale(1.35)"><path class="un b1" d="M0 0C-34 -62 -118 -66 -122 -14C-126 40 -44 40 0 0Z" fill="#E58FAA"/><path class="un b1" d="M-10 0C-40 -34 -92 -40 -94 -12C-96 16 -44 18 -10 0Z" fill="#CC6C8B"/><path class="un b2" d="M0 0C34 -62 118 -66 122 -14C126 40 44 40 0 0Z" fill="#E58FAA"/><path class="un b2" d="M10 0C40 -34 92 -40 94 -12C96 16 44 18 10 0Z" fill="#CC6C8B"/><path class="un b3" d="M-4 4C-20 50 -58 78 -66 128L-40 116L-28 136C-18 90 4 60 6 8ZM4 4C20 50 58 78 66 128L40 116L28 136C18 90 -4 60 -6 8Z" fill="#DB7E9B"/><rect class="un b4" x="-19" y="-19" width="38" height="38" rx="11" fill="#CC6C8B"/><path class="un b4" d="M-8 -14V14M4 -15V15" stroke="#B25272" stroke-width="2"/></g></svg>
<p class="cover" style="position: absolute; left: 20px; right: 20px; top: 116px; margin: 0; text-align: center; font-family: 'Parisienne', cursive; font-size: 30px; line-height: 1.25"><span style="display: inline-block; padding: 8px 26px; border-radius: 999px; background: #FFF5F4">Something pretty inside</span></p>
`,
  open: { label: 'Untie the bow', style: `padding: 15px 30px; border: none; font-size: 16px; box-shadow: 0 6px 16px rgba(0,0,0,.18); border-radius: 999px; background: #B25272; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-weight: 700` },
  rsvp: { style: `border: none; font-size: 15px; border-radius: 999px; background: #B25272; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-weight: 700` },
  again: { style: `border: 1.5px solid #B25272; border-radius: 999px; background: #FCEBEE; color: #A94767; font-family: 'DM Sans', sans-serif; font-weight: 700` },
  invite: worlds['event-debut-bow'],
  plainArt: true,  // its program and reply parts are light, so the corner art keeps its own colours there
  // colours and type for the chat
  chat: {
    bg: '#FCEBEE',
    head: '#FFF9F8',
    them: '#FFFFFF',
    ink: '#4A2534',
    me: '#B25272',
    meInk: '#FFFFFF',
    accent: '#A94767',
    line: '#F0CBD5',
    mute: '#7A5563',
    mono: '#A94767',
    body: "'DM Sans', sans-serif",
    display: "'Parisienne', cursive",
    radius: '999px'
  },
  chatCss: ``
};
