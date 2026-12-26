// Library card: an RSVP style. How these files work is in ../README.md.
export default {
  id: 'library',
  name: 'Library card',
  pair: 'typewriter',
  card: true,
  motif: ['#6B3E26', '#F6E9C8'],
  keep: ['#B4202A'],
  fonts: 'https://fonts.googleapis.com/css2?family=Special+Elite&family=DM+Sans:wght@400;500;700&display=swap',
  look: {
    page: '#E9DFCF',
    bg: '#E9DFCF',
    ink: '#2B2622',
    soft: '#6B6158',
    body: `'DM Sans', sans-serif`,
    head: `'Special Elite', cursive`,
    headWeight: 400,
    headSize: '28px',
    line: '#A8926F',
    field: '#FFFBF2',
    btn: '#6B3E26',
    btnInk: '#FFFFFF',
    on: '#6B3E26',
    onInk: '#FFFFFF',
    off: '#FFFBF2',
    offInk: '#2B2622',
    err: '#B4202A',
    round: '4px'
  },
  css: '.lr{display:grid;grid-template-columns:1fr 1.5fr;gap:6px;padding:6px 0;border-top:1px solid #D8C49C;font-size:14px}.stamp{display:inline-block;padding:5px 10px;border:2px solid #B4202A;color:#B4202A;transform:rotate(-4deg)}',
  hero: `<div style="margin: 34px 24px 0; padding: 18px 16px; background: #F6E9C8; border: 1px solid #C9B79B; box-shadow: 0 8px 18px rgba(0,0,0,.1); font-family: 'Special Elite', cursive"><p style="text-align: center; font-size: 13px; letter-spacing: .15em">THE GUEST LIST LIBRARY</p><h1 style="margin: 8px 0 12px; text-align: center; font-weight: 400; font-size: 22px; line-height: 1.2">“{{names}}: {{book}}”</h1><div class="lr"><span>DATE DUE</span><span>{{dateShort}}</span></div><div class="lr"><span>BORROWER</span><span>____________</span></div><div class="lr"><span>PLACE</span><span>{{place}}</span></div><div class="stamp" style="margin-top: 12px">REPLY BY {{DEADLINE}}</div></div>`,
  done: `<div style="padding-top: 44px"><div class="stamp pop" style="padding: 8px 16px; border-width: 3px; font-family: 'Special Elite', cursive; font-size: 24px"><span data-show="yes">CHECKED OUT</span><span data-show="no">RETURNED</span></div></div>`,
  events: {
    book: { wedding: 'A Love Story', company: 'A Company Story', other: 'A New Chapter' },
    chapter: { wedding: '{first}, will you be there for the final chapter?', other: '{first}, will you be there for the next chapter?' }
  },
  words: {
    label: 'Borrower’s name',
    go: 'Check out the book',
    q: '{{chapter}}',
    yes: 'Reserve my copy',
    no: 'Return unread',
    count: 'Copies (guests)',
    msg: 'Write in the margins',
    msgHold: 'A note for {{them}}…',
    send: 'Stamp my card',
    yesDone: 'Reserved for {first}: {n|1 copy|{n} copies}',
    noDone: 'Returned with love, {first}.'
  }
};
