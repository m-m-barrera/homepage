// Bingo card: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'bingo',
  name: 'Bingo card',
  pair: 'photobooth',
  motif: ['#22223B', '#FFD166'],
  fonts: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#22223B',
    bg: '#22223B',
    ink: '#F2E9E4',
    soft: '#C9ADA7',
    body: `'DM Sans', sans-serif`,
    head: `'Fredoka', sans-serif`,
    headSize: '32px',
    line: '#6A6E92',
    field: '#2E2E4E',
    btn: '#FFD166',
    btnInk: '#22223B',
    on: '#FFD166',
    onInk: '#22223B',
    off: '#2E2E4E',
    offInk: '#F2E9E4',
    err: '#FF9B9B',
    round: '12px'
  },
  css: '.balls{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.balls span{display:grid;place-items:center;height:44px;border-radius:8px;background:#FFFFFF;color:#22223B;font-weight:700;font-size:16px}.balls .free{background:#C9303B;color:#FFFFFF;font-size:12px}',
  hero: `<div style="padding: 34px 24px 0; text-align: center"><p style="font-family: 'Fredoka', sans-serif; font-size: 54px; line-height: 1.2; font-weight: 700; letter-spacing: .1em; color: #FFD166">BINGO!</p><h1 style="margin: 4px 0 14px; font: 700 17px/1.35 'DM Sans', sans-serif">{{news}}</h1><div class="balls" aria-hidden="true"><span>B6</span><span>I14</span><span>N20</span><span>G27</span><span>O61</span><span>B2</span><span>I19</span><span class="free">FREE</span><span>G50</span><span>O72</span></div><p style="margin: 12px 0 0; font-size: 14px; color: #C9ADA7">{{date}} · {{place}}</p></div>`,
  done: `<p style="padding-top: 44px; font-family: 'Fredoka', sans-serif; font-size: 56px; line-height: 1.2; font-weight: 700; color: #FFD166"><span data-show="yes">BINGO!</span><span data-show="no">SALAMAT!</span></p>`,
  events: {
    news: { wedding: '{{names}} are getting married', other: '{{names}} · {{event}}' }
  },
  words: {
    label: 'Player name',
    go: 'Join the game',
    q: '{first}, are you in the game?',
    yes: 'BINGO, I’m in!',
    no: 'Sitting this round out',
    count: 'Players in your group',
    msg: 'Shout-out for {{them}}',
    msgHold: 'Your message…',
    send: 'Lock my card',
    yesDone: 'You’re in, {first}! {n|1 player|{n} players}',
    noDone: 'Next round’s on us, {first}!'
  }
};
