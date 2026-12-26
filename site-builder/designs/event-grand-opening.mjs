// Grand opening. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-grand-opening',
  name: 'Grand opening',
  motif: ['#2E5E4E', '#E4572E'],  // the two colours that change to match a client's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=DM+Sans:wght@400;500;700&display=swap',
  stage: `background: #FFF7EC; color: #1F1A17; font-family: 'DM Sans', sans-serif`,
  css: `.dr{transition:transform 1.3s cubic-bezier(.6,0,.3,1) .1s}.dl{transform-origin:left center}.drr{transform-origin:right center}.open .dl{transform:perspective(900px) rotateY(80deg)}.open .drr{transform:perspective(900px) rotateY(-80deg)}.glow{opacity:0;transition:opacity 1.2s ease .5s}.open .glow{opacity:1}`,
  scene: `
<div class="glow" aria-hidden="true" style="position: absolute; inset: 0; background: radial-gradient(circle at 50% 35%, rgba(255,220,160,.8) 0%, transparent 60%)"></div><div style="position: absolute; left: 40px; right: 40px; top: 80px; text-align: center">
<div class="rv" data-photo style="--d: 1s; margin: 0 auto 16px; display: flex; align-items: center; justify-content: center; width: 200px; height: 250px; border-radius: 100px 100px 8px 8px; background: #F2E3CF; margin-bottom: 22px">{{photo}}</div>
<p class="rv" style="--d: 1.20s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #B93A15">THE DOORS ARE OPEN</p>
<h1 data-fit class="rv" style="--d: 1.35s; margin: 8px 0 0; font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 46px; line-height: 1.15">{{names}}</h1>
<p class="rv" style="--d: 1.50s; margin: 4px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: 24px; line-height: 1.2; font-weight: 500">{{turns}}</p>
<p class="rv" style="--d: 1.65s; margin: 14px 0 0; font-size: 16px; font-weight: 700">{{weekday}}, {{date}}</p>
<p class="rv" style="--d: 1.80s; margin: 4px 0 0; font-size: 15px">{{place}}</p>
<p class="rv" style="--d: 1.95s; margin: 4px 0 0; font-size: 14px; color: #665B50">Kindly reply by {{deadline}}</p></div>
<div aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 0; height: 640px"><div class="dr dl" style="position: absolute; top: 0; bottom: 0; left: 0; width: 50%; background: #2E5E4E; box-shadow: inset 0 0 0 10px #1F4236; border-radius: 195px 0 0 0"><div style="position: absolute; inset: 40px 26px 60px; border: 3px solid #1F4236; border-radius: 150px 0 0 0"></div><span style="position: absolute; right: 16px; top: 52%; width: 10px; height: 34px; border-radius: 5px; background: #E4572E"></span></div><div class="dr drr" style="position: absolute; top: 0; bottom: 0; right: 0; width: 50%; background: #2E5E4E; box-shadow: inset 0 0 0 10px #1F4236; border-radius: 0 195px 0 0"><div style="position: absolute; inset: 40px 26px 60px; border: 3px solid #1F4236; border-radius: 0 150px 0 0"></div><span style="position: absolute; left: 16px; top: 52%; width: 10px; height: 34px; border-radius: 5px; background: #E4572E"></span></div></div>
`,
  open: { label: 'Cut the ribbon', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #B93A15; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #B93A15; color: #FFFFFF; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #B93A15; border-radius: 999px; background: #FFF7EC; color: #B93A15` },
  invite: worlds['event-grand-opening'],
  // colours and type for the chat
  chat: {
    bg: '#FFF7EC',
    head: '#FFFFFF',
    them: '#FFFFFF',
    ink: '#1F1A17',
    me: '#B93A15',
    meInk: '#FFFFFF',
    accent: '#B93A15',
    line: '#EDDCC3',
    mute: '#665B50',
    mono: '#B93A15',
    body: "'DM Sans', sans-serif",
    display: "'Space Grotesk', sans-serif",
    radius: '18px'
  },
  chatCss: ``
};
