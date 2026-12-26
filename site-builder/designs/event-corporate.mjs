// Summit badge. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-corporate',
  name: 'Summit badge',
  motif: ['#7C6CF0', '#6CF0C2'],  // the two colours that change to match a client's motif
  keep: ['#0E1116', '#161A22', '#1D2330', '#2A3140', '#F5F7FA'],
  fonts: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600;700&display=swap',
  stage: `background: #0E1116 linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px) 0 0 / 32px 32px; color: #E8ECF2; font-family: 'Inter', sans-serif`,
  css: `@keyframes drop{0%{transform:translateY(-640px) rotate(-10deg)}70%{transform:translateY(12px) rotate(4deg)}100%{transform:none}}@keyframes sway{0%,100%{transform:rotate(-1.5deg)}50%{transform:rotate(1.5deg)}}@keyframes scan{to{transform:translateY(62px)}}.drop{transform-origin:50% 0;animation:drop 1.3s cubic-bezier(.3,.8,.3,1) both}.sway{transform-origin:50% 0;animation:sway 4s ease-in-out 1.3s infinite}.flip{position:relative;height:430px;transform-style:preserve-3d;transition:transform .9s cubic-bezier(.3,.7,.2,1)}.open .flip{transform:rotateY(180deg)}.face{position:absolute;inset:0;overflow:hidden;border-radius:18px;box-shadow:0 20px 40px rgba(0,0,0,.5);backface-visibility:hidden;-webkit-backface-visibility:hidden}.scan{animation:scan 1.8s ease-in-out infinite alternate}`,
  scene: `
<div class="drop" style="position: absolute; left: 50%; top: 0; width: 310px; margin-left: -155px"><div class="sway">
<svg style="display: block; margin: 0 auto" width="200" height="130" viewBox="0 0 200 130" aria-hidden="true"><path d="M30 0 L92 122" stroke="#7C6CF0" stroke-width="16"/><path d="M170 0 L108 122" stroke="#6A5AE0" stroke-width="16"/><rect x="84" y="112" width="32" height="18" rx="4" fill="#B8C0CC"/></svg>
<div style="perspective: 1100px"><div class="flip">
<div class="face" style="background: #F5F7FA; color: #0E1116">
<div style="position: relative; padding: 32px 22px 20px; background: #6253DB; color: #FFFFFF"><div aria-hidden="true" style="position: absolute; left: 50%; top: 12px; width: 48px; height: 8px; margin-left: -24px; border-radius: 4px; background: #0E1116; opacity: .35"></div>
<h1 data-fit style="margin: 0; font-family: 'Space Grotesk', sans-serif; font-size: 32px; font-weight: 700; line-height: 1.15">{{names}}</h1><p data-fit style="margin: 6px 0 0; font-size: 12px; font-weight: 600; letter-spacing: .16em">{{TURNS}}</p></div>
<div data-photo style="height: 180px; display: flex; align-items: center; justify-content: center; background: #DDD9F7">{{photo}}</div>
<div style="padding: 16px 22px; display: flex; justify-content: space-between"><div><span style="padding: 4px 10px; border-radius: 999px; background: #0E1116; color: #6CF0C2; font-size: 11px; font-weight: 600; letter-spacing: .15em">GUEST</span><p style="margin: 12px 0 0; font-family: 'Space Grotesk', sans-serif; font-size: 24px; font-weight: 700">You’re in</p></div>
<div style="position: relative; width: 64px; height: 64px; overflow: hidden" aria-hidden="true"><svg width="64" height="64" viewBox="0 0 8 8" shape-rendering="crispEdges" fill="#0E1116"><path d="M0 0h3v3H0zM5 0h3v3H5zM0 5h3v3H0zM4 4h1v1H4zM6 4h2v1H6zM4 6h1v2H4zM6 6h1v1H6zM7 7h1v1H7zM4 1h1v1H4zM3 4h1v1H3z"/><path d="M1 1h1v1H1zM6 1h1v1H6zM1 6h1v1H1z" fill="#F5F7FA"/></svg><div class="scan" style="position: absolute; left: 0; right: 0; top: 0; height: 2px; background: #6CF0C2"></div></div></div></div>
<div class="face" style="transform: rotateY(180deg); background: #161A22; box-shadow: inset 0 0 0 1px #2A3140, 0 20px 40px rgba(0,0,0,.5)"><div style="padding: 30px 24px"><p style="margin: 0 0 4px; font-size: 11px; font-weight: 600; letter-spacing: .15em; color: #6CF0C2">{{INVITED}}</p><p style="margin: 0 0 20px; font-family: 'Space Grotesk', sans-serif; font-size: 26px; font-weight: 700; line-height: 1.15">{{names}}</p>
<div style="padding: 14px 0; border-top: 1px solid #2A3140"><p style="margin: 0; font-size: 11px; font-weight: 600; letter-spacing: .15em; color: #B9B0FF">DATE</p><p style="margin: 4px 0 0; font-size: 17px; font-weight: 600; line-height: 1.35">{{weekday}},<br>{{date}}</p></div>
<div style="padding: 14px 0; border-top: 1px solid #2A3140"><p style="margin: 0; font-size: 11px; font-weight: 600; letter-spacing: .15em; color: #B9B0FF">VENUE</p><p style="margin: 4px 0 0; font-size: 17px; font-weight: 600; line-height: 1.35">{{place}}</p></div>
<div style="padding: 14px 0; border-top: 1px solid #2A3140"><p style="margin: 0; font-size: 11px; font-weight: 600; letter-spacing: .15em; color: #B9B0FF">CONFIRM BY</p><p style="margin: 4px 0 0; font-size: 17px; font-weight: 600; line-height: 1.35">{{deadline}}</p></div></div></div></div></div></div></div>
`,
  open: { label: 'Flip the badge', style: `padding: 15px 30px; border: none; border-radius: 14px; background: #6CF0C2; color: #0E1116; font-family: 'Space Grotesk', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 14px; background: #6CF0C2; color: #0E1116; font-family: 'Space Grotesk', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #6CF0C2; border-radius: 14px; background: #0E1116; color: #6CF0C2` },
  invite: worlds['event-corporate'],
  // colours and type for the chat
  chat: {
    bg: '#0E1116',
    head: '#161A22',
    them: '#1D2330',
    ink: '#E8ECF2',
    me: '#6CF0C2',
    meInk: '#0E1116',
    accent: '#6CF0C2',
    line: '#2A3140',
    mute: '#A3ADBD',
    mono: '#B9B0FF',
    body: "'Inter', sans-serif",
    display: "'Space Grotesk', sans-serif",
    radius: '18px'
  },
  chatCss: ``
};
