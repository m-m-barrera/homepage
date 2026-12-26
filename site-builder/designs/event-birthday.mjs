// Level 30. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-birthday',
  name: 'Level 30',
  motif: ['#FF4F9A', '#4FF0E2'],  // the two colours that change to match a client's motif
  keep: ['#14102E', '#1E1842', '#2A2258', '#463A86'],
  fonts: 'https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Space+Mono:wght@400;700&display=swap',
  stage: `background: #14102E; color: #FFFFFF; font-family: 'Space Mono', monospace`,
  css: `@keyframes twinkle{50%{opacity:.15}}@keyframes bounce{50%{transform:translateY(-10px)}}@keyframes load{from{width:0}}@keyframes blink{50%{opacity:0}}.tw{position:absolute;width:4px;height:4px;background:#FFFFFF;animation:twinkle 2s steps(2) infinite}.bounce{animation:bounce 1.2s steps(3) infinite}.blink{animation:blink 1s steps(1) infinite}.open .load{animation:load 1.2s steps(16) .3s both}.px .rv{transform:translateX(-30px);transition-timing-function:steps(4)}.px.px .rv{transition-duration:.4s}.open .px .rv{transform:none}`,
  scene: `
<div aria-hidden="true" style="position: absolute; inset: 0; background: repeating-linear-gradient(0deg, rgba(0,0,0,.25) 0 2px, transparent 2px 4px)"></div>
<div aria-hidden="true" style="position: absolute; inset: 0"><div class="tw" style="left: 12%; top: 6%; animation-delay: -0s"></div><div class="tw" style="left: 80%; top: 10%; animation-delay: -0.6s"></div><div class="tw" style="left: 30%; top: 22%; animation-delay: -1.2s"></div><div class="tw" style="left: 90%; top: 40%; animation-delay: -0.3s"></div><div class="tw" style="left: 6%; top: 55%; animation-delay: -1.5s"></div><div class="tw" style="left: 60%; top: 82%; animation-delay: -0.9s"></div></div>
<div style="position: absolute; left: 22px; right: calc(22px + var(--room, 0px)); top: 50px; display: flex; justify-content: space-between; font-family: 'Press Start 2P', monospace; font-size: 10px; color: #FFD84F"><span>1UP 003000</span><span>HI-SCORE 999999</span></div>
<div aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 92px; display: flex; justify-content: center; gap: 8px"><svg width="27" height="24" viewBox="0 0 9 8" shape-rendering="crispEdges" fill="#FF4F9A"><path d="M1 0h2v1h1v1h1V1h1V0h2v1h1v3H8v1H7v1H6v1H5v1H4V7H3V6H2V5H1V4H0V1h1z"/></svg><svg width="27" height="24" viewBox="0 0 9 8" shape-rendering="crispEdges" fill="#FF4F9A"><path d="M1 0h2v1h1v1h1V1h1V0h2v1h1v3H8v1H7v1H6v1H5v1H4V7H3V6H2V5H1V4H0V1h1z"/></svg><svg width="27" height="24" viewBox="0 0 9 8" shape-rendering="crispEdges" fill="#FF4F9A"><path d="M1 0h2v1h1v1h1V1h1V0h2v1h1v3H8v1H7v1H6v1H5v1H4V7H3V6H2V5H1V4H0V1h1z"/></svg></div>
<div class="cover" style="position: absolute; left: 22px; right: 22px; top: 190px; text-align: center; font-family: 'Press Start 2P', monospace">
<p data-fit style="margin: 0; font-size: 18px; line-height: 1.6; color: #4FF0E2">{{NAMES}}</p>
<p class="bounce" style="margin: 28px 0 0; font-size: 46px; line-height: 1.25; color: #FF4F9A; text-shadow: 4px 4px 0 #7A1F9E">{{#age}}LEVEL<br>{{age}}{{/age}}{{^age}}PARTY<br>TIME{{/age}}</p>
<p style="margin: 34px 0 0; font-size: 11px; line-height: 2; color: #FFD84F">YOU’RE INVITED,<br>PLAYER 2</p>
<p class="blink" style="margin: 34px 0 0; font-size: 10px">INSERT COIN</p></div>
<div class="after px" style="--d: .1s; position: absolute; left: 22px; right: 22px; top: 150px; text-align: center">
<p style="margin: 0; font-family: 'Press Start 2P', monospace; font-size: 10px; color: #4FF0E2">LOADING PARTY...</p>
<div style="margin-top: 14px; padding: 3px; border: 3px solid #FFFFFF"><div class="load" style="height: 14px; background: #4FF0E2"></div></div>
<h1 data-fit class="rv" style="--d: 1.4s; margin: 30px 0 0; font-family: 'Press Start 2P', monospace; font-weight: 400; font-size: 24px; line-height: 1.6; color: #FF4F9A">{{NAMES}}</h1>
<p data-fit class="rv" style="--d: 1.55s; margin: 6px 0 22px; font-family: 'Press Start 2P', monospace; font-size: 14px; line-height: 1.6; color: #FFD84F">{{#age}}LEVEL {{age}} UNLOCKED!{{/age}}{{^age}}{{TURNS}}{{/age}}</p>
<div style="display: flex; flex-direction: column; gap: 10px; text-align: left">
<p class="rv" style="--d: 1.7s; margin: 0; padding: 12px 14px; border: 3px solid #4FF0E2; font-size: 15px"><strong style="color: #4FF0E2">QUEST</strong> · {{event}}</p>
<p class="rv" style="--d: 1.85s; margin: 0; padding: 12px 14px; border: 3px solid #4FF0E2; font-size: 15px"><strong style="color: #4FF0E2">DATE</strong> · {{weekday}}, {{date}}</p>
<p class="rv" style="--d: 2s; margin: 0; padding: 12px 14px; border: 3px solid #4FF0E2; font-size: 15px"><strong style="color: #4FF0E2">MAP</strong> · {{place}}</p>
<p class="rv" style="--d: 2.15s; margin: 0; padding: 12px 14px; border: 3px solid #FF7DB4; font-size: 15px"><strong style="color: #FF7DB4">JOIN BY</strong> · {{deadline}}</p></div></div>
`,
  open: { label: 'PRESS START', style: `padding: 15px 30px; border: none; border-radius: 0; background: #FF4F9A; color: #14102E; font-family: 'Press Start 2P', monospace; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 0; background: #FF4F9A; color: #14102E; font-family: 'Press Start 2P', monospace; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #4FF0E2; border-radius: 0; background: #14102E; color: #4FF0E2` },
  invite: worlds['event-birthday'],
  // colours and type for the chat
  chat: {
    bg: '#14102E',
    head: '#1E1842',
    them: '#2A2258',
    ink: '#FFFFFF',
    me: '#FF4F9A',
    meInk: '#14102E',
    accent: '#4FF0E2',
    line: '#463A86',
    mute: '#BDB4E6',
    mono: '#FFD84F',
    body: "'Space Mono', monospace",
    display: "'Press Start 2P', monospace",
    radius: '0'
  },
  chatCss: `.who b{font-size:13px;line-height:1.7}`
};
