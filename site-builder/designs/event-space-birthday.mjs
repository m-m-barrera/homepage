// Space mission. Words in {{double braces}} are filled in from the client's details.
import worlds from '../worlds/events.mjs';

export default {
  id: 'event-space-birthday',
  name: 'Space mission',
  motif: ['#6B4FD0', '#FFD166'],  // the two colours that change to match a client's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Orbitron:wght@600;800&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: linear-gradient(#0B0D2E, #2A1B5C 70%, #F26B3A 100%); color: #FFFFFF; font-family: 'DM Sans', sans-serif`,
  css: `.rocket{transition:transform 1.6s cubic-bezier(.6,0,.4,1) .4s}.open .rocket{transform:translateY(-760px)}.flame{transform-origin:top center;animation:fl .15s ease-in-out infinite alternate}@keyframes fl{to{transform:scaleY(1.3)}}.closed .flame{opacity:0}.pl{opacity:0;transform:scale(.4);transition:all .8s cubic-bezier(.3,1.4,.5,1)}.open .pl{opacity:1;transform:none;transition-delay:var(--d)}`,
  scene: `
<div aria-hidden="true" style="position: absolute; left: 50%; top: 0; width: 390px; height: 780px; margin-left: -195px"><svg aria-hidden="true" style="position: absolute; inset: 0" width="390" height="600"><circle cx="0" cy="0" r="1.0" fill="#FFFFFF" opacity=".7"/><circle cx="67" cy="97" r="1.6" fill="#FFFFFF" opacity=".7"/><circle cx="134" cy="194" r="2.2" fill="#FFFFFF" opacity=".7"/><circle cx="201" cy="291" r="1.0" fill="#FFFFFF" opacity=".7"/><circle cx="268" cy="388" r="1.6" fill="#FFFFFF" opacity=".7"/><circle cx="335" cy="485" r="2.2" fill="#FFFFFF" opacity=".7"/><circle cx="12" cy="582" r="1.0" fill="#FFFFFF" opacity=".7"/><circle cx="79" cy="79" r="1.6" fill="#FFFFFF" opacity=".7"/><circle cx="146" cy="176" r="2.2" fill="#FFFFFF" opacity=".7"/><circle cx="213" cy="273" r="1.0" fill="#FFFFFF" opacity=".7"/><circle cx="280" cy="370" r="1.6" fill="#FFFFFF" opacity=".7"/><circle cx="347" cy="467" r="2.2" fill="#FFFFFF" opacity=".7"/><circle cx="24" cy="564" r="1.0" fill="#FFFFFF" opacity=".7"/><circle cx="91" cy="61" r="1.6" fill="#FFFFFF" opacity=".7"/><circle cx="158" cy="158" r="2.2" fill="#FFFFFF" opacity=".7"/><circle cx="225" cy="255" r="1.0" fill="#FFFFFF" opacity=".7"/><circle cx="292" cy="352" r="1.6" fill="#FFFFFF" opacity=".7"/><circle cx="359" cy="449" r="2.2" fill="#FFFFFF" opacity=".7"/><circle cx="36" cy="546" r="1.0" fill="#FFFFFF" opacity=".7"/><circle cx="103" cy="43" r="1.6" fill="#FFFFFF" opacity=".7"/><circle cx="170" cy="140" r="2.2" fill="#FFFFFF" opacity=".7"/><circle cx="237" cy="237" r="1.0" fill="#FFFFFF" opacity=".7"/><circle cx="304" cy="334" r="1.6" fill="#FFFFFF" opacity=".7"/><circle cx="371" cy="431" r="2.2" fill="#FFFFFF" opacity=".7"/><circle cx="48" cy="528" r="1.0" fill="#FFFFFF" opacity=".7"/><circle cx="115" cy="25" r="1.6" fill="#FFFFFF" opacity=".7"/><circle cx="182" cy="122" r="2.2" fill="#FFFFFF" opacity=".7"/><circle cx="249" cy="219" r="1.0" fill="#FFFFFF" opacity=".7"/><circle cx="316" cy="316" r="1.6" fill="#FFFFFF" opacity=".7"/><circle cx="383" cy="413" r="2.2" fill="#FFFFFF" opacity=".7"/><circle cx="60" cy="510" r="1.0" fill="#FFFFFF" opacity=".7"/><circle cx="127" cy="7" r="1.6" fill="#FFFFFF" opacity=".7"/><circle cx="194" cy="104" r="2.2" fill="#FFFFFF" opacity=".7"/><circle cx="261" cy="201" r="1.0" fill="#FFFFFF" opacity=".7"/><circle cx="328" cy="298" r="1.6" fill="#FFFFFF" opacity=".7"/><circle cx="5" cy="395" r="2.2" fill="#FFFFFF" opacity=".7"/><circle cx="72" cy="492" r="1.0" fill="#FFFFFF" opacity=".7"/><circle cx="139" cy="589" r="1.6" fill="#FFFFFF" opacity=".7"/><circle cx="206" cy="86" r="2.2" fill="#FFFFFF" opacity=".7"/><circle cx="273" cy="183" r="1.0" fill="#FFFFFF" opacity=".7"/></svg></div>
<div class="pl" style="--d: 1.6s; position: absolute; left: 24px; top: 60px; width: 70px; height: 70px; border-radius: 50%; background: radial-gradient(circle at 30% 30%, #FFB86B, #E0663A)"></div>
<div class="pl" style="--d: 1.8s; position: absolute; right: 30px; top: 150px; width: 46px; height: 46px; border-radius: 50%; background: radial-gradient(circle at 30% 30%, #9EE7FF, #3A8DDE); box-shadow: 0 0 0 8px rgba(158,231,255,.25)"></div>
<svg class="rocket" aria-hidden="true" style="position: absolute; left: 50%; top: 330px; margin-left: -45px" width="90" height="200" viewBox="0 0 90 200"><path d="M45 0 C 75 30 78 90 70 140 H20 C 12 90 15 30 45 0Z" fill="#F2F4F8"/><circle cx="45" cy="70" r="16" fill="#3A8DDE" stroke="#2A1B5C" stroke-width="4"/><path d="M20 110 L0 160 L22 150Z M70 110 L90 160 L68 150Z" fill="#E0663A"/><path class="flame" d="M28 142 Q45 200 62 142Z" fill="#FFD166"/></svg>
<p class="cover" style="position: absolute; left: 0; right: 0; top: 200px; margin: 0; text-align: center; font-family: 'Orbitron', sans-serif; font-size: 22px; font-weight: 800; letter-spacing: .08em">T-MINUS 10…</p>
<div style="position: absolute; left: 20px; right: 20px; top: 216px; text-align: center">
<div class="rv" data-photo style="--d: 1.7s; margin: 0 auto 16px; display: flex; align-items: center; justify-content: center; width: 150px; height: 150px; border-radius: 50%; border: 4px solid #FFD166; background: #2A1B5C">{{photo}}</div>
<p class="rv" style="--d: 1.90s; margin: 0; font-size: 12px; font-weight: 700; letter-spacing: .28em; color: #FFD166">MISSION BRIEFING</p>
<h1 data-fit class="rv" style="--d: 2.05s; margin: 8px 0 0; font-family: 'Orbitron', sans-serif; font-weight: 800; font-size: 42px; line-height: 1.15">{{NAMES}}</h1>
<p class="rv" style="--d: 2.20s; margin: 4px 0 0; font-family: 'Orbitron', sans-serif; font-size: 24px; line-height: 1.2; font-weight: 600; font-size: 18px; letter-spacing: .06em">{{TURNS}}</p>
<p class="rv" style="--d: 2.35s; margin: 14px 0 0; font-size: 16px; font-weight: 700">Launch: {{weekday}}, {{date}}</p>
<p class="rv" style="--d: 2.50s; margin: 4px 0 0; font-size: 15px">Base: {{place}}</p>
<p class="rv" style="--d: 2.65s; margin: 4px 0 0; font-size: 14px; color: #CFC8F0">Join the crew by {{deadline}}</p></div>
`,
  open: { label: 'Launch', style: `padding: 15px 30px; border: none; border-radius: 999px; background: #FFD166; color: #0B0D2E; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; box-shadow: 0 6px 16px rgba(0,0,0,.18)` },
  rsvp: { style: `border: none; border-radius: 999px; background: #FFD166; color: #0B0D2E; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1.5px solid #FFFFFF; border-radius: 999px; background: transparent; color: #FFFFFF` },
  invite: worlds['event-space-birthday'],
  // colours and type for the chat
  chat: {
    bg: '#120F3A',
    head: '#1A1550',
    them: '#2A1B5C',
    ink: '#FFFFFF',
    me: '#FFD166',
    meInk: '#0B0D2E',
    accent: '#FFD166',
    line: '#44358C',
    mute: '#CFC8F0',
    mono: '#FFD166',
    body: "'DM Sans', sans-serif",
    display: "'Orbitron', sans-serif",
    radius: '18px'
  },
  chatCss: `.who b{font-size:16px}`
};
