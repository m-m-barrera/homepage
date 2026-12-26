// Written in the Stars. Words in {{double braces}} are filled in from the couple's details.
import invite from '../worlds/celestial.mjs';

export default {
  id: 'celestial',
  name: 'Written in the Stars',
  motif: ['#26305C', '#E8D5A3'],  // the two colours that change to match a couple's motif
  fonts: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,500&family=DM+Sans:wght@500;700&display=swap',
  stage: `background: radial-gradient(circle at 50% 30%, #1C2550 0%, #0B1026 70%); color: #F3EBD6; font-family: 'Cormorant Garamond', serif`,
  css: `.tw{fill:#FFFFFF;animation:tw 2.5s ease-in-out infinite;animation-delay:var(--t)}@keyframes tw{50%{opacity:.25}}.line{stroke-dasharray:1200;stroke-dashoffset:1200;transition:stroke-dashoffset 2.4s ease .2s}.open .line{stroke-dashoffset:0}.moon{transition:transform 2s ease}.open .moon{transform:translateY(-10px)}`,
  scene: `
<svg aria-hidden="true" style="position: absolute; left: 0; top: 0; width: 100%; height: 100%" preserveAspectRatio="xMidYMin slice" viewBox="0 0 390 600"><g><circle class="tw" style="--t: 0.00s" cx="0" cy="20" r="1.0"/><circle class="tw" style="--t: 0.37s" cx="73" cy="151" r="1.5"/><circle class="tw" style="--t: 0.74s" cx="146" cy="282" r="2.0"/><circle class="tw" style="--t: 1.11s" cx="219" cy="413" r="1.0"/><circle class="tw" style="--t: 1.48s" cx="292" cy="544" r="1.5"/><circle class="tw" style="--t: 1.85s" cx="365" cy="115" r="2.0"/><circle class="tw" style="--t: 2.22s" cx="48" cy="246" r="1.0"/><circle class="tw" style="--t: 0.09s" cx="121" cy="377" r="1.5"/><circle class="tw" style="--t: 0.46s" cx="194" cy="508" r="2.0"/><circle class="tw" style="--t: 0.83s" cx="267" cy="79" r="1.0"/><circle class="tw" style="--t: 1.20s" cx="340" cy="210" r="1.5"/><circle class="tw" style="--t: 1.57s" cx="23" cy="341" r="2.0"/><circle class="tw" style="--t: 1.94s" cx="96" cy="472" r="1.0"/><circle class="tw" style="--t: 2.31s" cx="169" cy="43" r="1.5"/><circle class="tw" style="--t: 0.18s" cx="242" cy="174" r="2.0"/><circle class="tw" style="--t: 0.55s" cx="315" cy="305" r="1.0"/><circle class="tw" style="--t: 0.92s" cx="388" cy="436" r="1.5"/><circle class="tw" style="--t: 1.29s" cx="71" cy="567" r="2.0"/><circle class="tw" style="--t: 1.66s" cx="144" cy="138" r="1.0"/><circle class="tw" style="--t: 2.03s" cx="217" cy="269" r="1.5"/><circle class="tw" style="--t: 2.40s" cx="290" cy="400" r="2.0"/><circle class="tw" style="--t: 0.27s" cx="363" cy="531" r="1.0"/><circle class="tw" style="--t: 0.64s" cx="46" cy="102" r="1.5"/><circle class="tw" style="--t: 1.01s" cx="119" cy="233" r="2.0"/><circle class="tw" style="--t: 1.38s" cx="192" cy="364" r="1.0"/><circle class="tw" style="--t: 1.75s" cx="265" cy="495" r="1.5"/><circle class="tw" style="--t: 2.12s" cx="338" cy="66" r="2.0"/><circle class="tw" style="--t: 2.49s" cx="21" cy="197" r="1.0"/><circle class="tw" style="--t: 0.36s" cx="94" cy="328" r="1.5"/><circle class="tw" style="--t: 0.73s" cx="167" cy="459" r="2.0"/><circle class="tw" style="--t: 1.10s" cx="240" cy="30" r="1.0"/><circle class="tw" style="--t: 1.47s" cx="313" cy="161" r="1.5"/><circle class="tw" style="--t: 1.84s" cx="386" cy="292" r="2.0"/><circle class="tw" style="--t: 2.21s" cx="69" cy="423" r="1.0"/><circle class="tw" style="--t: 0.08s" cx="142" cy="554" r="1.5"/><circle class="tw" style="--t: 0.45s" cx="215" cy="125" r="2.0"/><circle class="tw" style="--t: 0.82s" cx="288" cy="256" r="1.0"/><circle class="tw" style="--t: 1.19s" cx="361" cy="387" r="1.5"/><circle class="tw" style="--t: 1.56s" cx="44" cy="518" r="2.0"/><circle class="tw" style="--t: 1.93s" cx="117" cy="89" r="1.0"/><circle class="tw" style="--t: 2.30s" cx="190" cy="220" r="1.5"/><circle class="tw" style="--t: 0.17s" cx="263" cy="351" r="2.0"/><circle class="tw" style="--t: 0.54s" cx="336" cy="482" r="1.0"/><circle class="tw" style="--t: 0.91s" cx="19" cy="53" r="1.5"/><circle class="tw" style="--t: 1.28s" cx="92" cy="184" r="2.0"/><circle class="tw" style="--t: 1.65s" cx="165" cy="315" r="1.0"/></g></svg>
<svg class="moon" aria-hidden="true" style="position: absolute; right: 30px; top: 40px" width="60" height="60" viewBox="0 0 60 60"><path d="M40 6 A26 26 0 1 0 54 44 A20 20 0 1 1 40 6Z" fill="#F3E3B0"/></svg>
<svg aria-hidden="true" style="position: absolute; left: 50%; margin-left: -195px; top: 60px" width="390" height="340" viewBox="0 0 390 340"><path class="line" d="M195 170 L150 120 L105 135 L90 185 L120 240 L195 300 L270 240 L300 185 L285 135 L240 120 L195 170" fill="none" stroke="#E8D5A3" stroke-width="1.5" stroke-linejoin="round"/><circle cx="195" cy="170" r="5" fill="#FFF6D6"/><circle cx="195" cy="170" r="12" fill="#FFF6D6" opacity=".18"/><circle cx="150" cy="120" r="5" fill="#FFF6D6"/><circle cx="150" cy="120" r="12" fill="#FFF6D6" opacity=".18"/><circle cx="105" cy="135" r="5" fill="#FFF6D6"/><circle cx="105" cy="135" r="12" fill="#FFF6D6" opacity=".18"/><circle cx="90" cy="185" r="5" fill="#FFF6D6"/><circle cx="90" cy="185" r="12" fill="#FFF6D6" opacity=".18"/><circle cx="120" cy="240" r="5" fill="#FFF6D6"/><circle cx="120" cy="240" r="12" fill="#FFF6D6" opacity=".18"/><circle cx="195" cy="300" r="5" fill="#FFF6D6"/><circle cx="195" cy="300" r="12" fill="#FFF6D6" opacity=".18"/><circle cx="270" cy="240" r="5" fill="#FFF6D6"/><circle cx="270" cy="240" r="12" fill="#FFF6D6" opacity=".18"/><circle cx="300" cy="185" r="5" fill="#FFF6D6"/><circle cx="300" cy="185" r="12" fill="#FFF6D6" opacity=".18"/><circle cx="285" cy="135" r="5" fill="#FFF6D6"/><circle cx="285" cy="135" r="12" fill="#FFF6D6" opacity=".18"/><circle cx="240" cy="120" r="5" fill="#FFF6D6"/><circle cx="240" cy="120" r="12" fill="#FFF6D6" opacity=".18"/></svg>
<p class="cover" style="position: absolute; left: 0; right: 0; top: 430px; margin: 0; text-align: center; font-size: 26px; font-style: italic">Some things are<br>written in the stars…</p>
<div style="position: absolute; left: 0; right: 0; top: 410px; text-align: center">
<div class="rv" data-photo style="--d: 2.4s; width: 120px; height: 120px; margin: 0 auto; border-radius: 50%; border: 1px solid #E8D5A3; background: #26305C; display: flex; align-items: center; justify-content: center; font-family: 'DM Sans', sans-serif; font-size: 12px; color: #B9BFD8">{{photo}}</div>
<p class="rv" style="--d: 2.6s; margin: 18px 0 0; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: .32em; color: #E8D5A3">{{INVITED}}</p>
<h1 data-fit class="rv" style="--d: 2.8s; margin: 6px 0 0; font-weight: 500; font-style: italic; font-size: 48px; line-height: 1">{{names}}</h1>
<p class="rv" style="--d: 3s; margin: 10px 0 0; font-size: 20px">{{date}} · {{place}}</p>
<p class="rv" style="--d: 3.1s; margin: 6px 0 0; font-family: 'DM Sans', sans-serif; font-size: 13px; color: #B9BFD8">Kindly reply by {{deadline}}</p>
</div>
`,
  open: { label: 'Connect the stars', style: `padding: 15px 30px; border: 1px solid #E8D5A3; border-radius: 999px; background: transparent; color: #F3EBD6; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700` },
  rsvp: { style: `border-radius: 999px; background: #E8D5A3; color: #0B1026; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 700` },
  again: { style: `border: 1px solid #E8D5A3; border-radius: 999px; background: transparent; color: #E8D5A3` },
  invite,
  // colours and type for the chat
  chat: {
    bg: '#0B1026',
    head: '#121A3C',
    them: '#1F2958',
    ink: '#F3EBD6',
    me: '#E8D5A3',
    meInk: '#0B1026',
    accent: '#E8D5A3',
    line: '#2F3A70',
    mute: '#B9BFD8',
    mono: '#E8D5A3',
    body: "'DM Sans', sans-serif",
    display: "'Cormorant Garamond', serif",
    radius: '999px'
  },
  chatCss: `main{background-image:radial-gradient(circle at 20% 30%,#FFFFFF55 1px,transparent 1.6px),radial-gradient(circle at 70% 65%,#FFFFFF44 1px,transparent 1.6px);background-size:120px 130px,170px 150px;background-attachment:local}`
};
