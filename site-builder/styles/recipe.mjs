// Recipe card: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'recipe',
  name: 'Recipe card',
  pair: 'rustic',
  card: true,
  motif: ['#B5452B', '#E7DCCB'],
  fonts: 'https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#F4EBDD',
    bg: '#F4EBDD',
    ink: '#3A2A1E',
    soft: '#74604F',
    body: `'DM Sans', sans-serif`,
    head: `'Caveat', cursive`,
    headSize: '38px',
    line: '#C9B596',
    field: '#FFFDF7',
    btn: '#B5452B',
    btnInk: '#FFFFFF',
    on: '#B5452B',
    onInk: '#FFFFFF',
    off: '#FFFDF7',
    offInk: '#3A2A1E',
    err: '#A3281C',
    round: '6px'
  },
  hero: `<div style="margin: 34px 20px 0; padding: 20px; background: #FFFDF7; background-image: repeating-linear-gradient(transparent 0 31px, #E7DCCB 31px 32px); border-top: 10px solid #B5452B; box-shadow: 0 8px 20px rgba(0,0,0,.08); font: 600 23px/32px 'Caveat', cursive"><h1 style="font-size: 33px; line-height: 32px; font-weight: 700">{{title1}}</h1><p>• {{who1}}</p><p>• {{pinch}}</p><p>• Family &amp; friends, to taste</p><p style="color: #A83D25">Serve: {{date}}, {{place}}</p></div>`,
  done: `<p style="padding-top: 44px; font-family: 'Caveat', cursive; font-weight: 700; font-size: 50px; line-height: 1.1; color: #B5452B"><span data-show="yes">Bon appétit!</span><span data-show="no">Save me some</span></p>`,
  events: {
    title1: { wedding: 'Lola’s Recipe for Love', other: 'Lola’s Recipe for a Party' },
    pinch: { wedding: 'A lifetime of patience', other: 'A cup of good stories' },
    tip: { wedding: 'Your best advice for a happy marriage…', other: 'Your message for {{them}}…' }
  },
  words: {
    label: 'Who’s joining the kitchen?',
    go: 'Open the recipe',
    q: '{first}, will you be at the table?',
    yes: 'Save me a plate!',
    no: 'I’ll miss this one',
    count: 'Servings for your group',
    msg: 'Add your secret ingredient',
    msgHold: '{{tip}}',
    send: 'Add to the recipe',
    yesDone: '{n|1 serving|{n} servings} saved for you, {first}!',
    noDone: 'We’ll save you leftovers, {first}.'
  }
};
