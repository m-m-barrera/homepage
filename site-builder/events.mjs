// The wording for each kind of event: the invitation, the RSVP chat, the cards, the videos and the private page.
// Everything that names the event starts here, so a debut never says "wedding".
export const EVENTS = ['wedding', 'debut', 'birthday', 'binyag', 'anniversary', 'company', 'other'];

const LABEL = { wedding: 'wedding', debut: 'debut', birthday: 'birthday', binyag: 'binyag', anniversary: 'anniversary', company: 'event', other: 'celebration' };
const HOST = { wedding: 'the couple', anniversary: 'the couple', debut: 'the celebrant', birthday: 'the family', binyag: 'the family', company: 'the organizer', other: 'the host' };
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const lower = s => s.replace(/^(\d+(?:st|nd|rd|th) )?(?!Christmas|Easter|Halloween|Pasko)([A-Z][a-z]+)(?= [a-z]|$)/, (_, n, x) => (n || '') + x.toLowerCase());   // "Engagement party" → "engagement party", but "Year-End Party" stays

// "Miguel & Andrea" → two names. A company's name is never split.
export function people(c) {
  if (c.event === 'company') return [c.couple, ''];
  const [first, ...rest] = c.couple.split(/\s*&\s*/);
  return [first, rest.join(' & ')];
}

const ordinal = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');

// "Sofia's 18th birthday", "My debut" → "18th birthday", "debut", because the names are added where they're needed
function clean(name, couple) {
  let s = String(name || '').trim().replace(/\s+/g, ' ');
  const rest = [couple, couple.split(' ')[0]].map((n, i) => plain(s).startsWith(plain(n)) ? /^(['’]s?)?\s+(.+)$/.exec(s.slice(n.length)) : null).filter((m, i) => m && (i === 0 || m[1]))[0];
  if (rest) s = rest[2];
  if (plain(s) === plain(couple)) return '';
  const turning = /^(?:is )?turn(?:s|ing) (\d{1,3})!?$/i.exec(s);   // "Lucas turns 7" → "7th birthday"
  if (turning) return ordinal(+turning[1]) + ' birthday';
  return s.replace(/^(my|our|the)\s+/i, '').slice(0, 60);
}

export function wording(c) {
  const type = EVENTS.includes(c.event) ? c.event : 'wedding', names = c.couple, company = type === 'company';
  const own = type === 'wedding' ? '' : clean(c.eventName, names), label = own ? lower(own) : LABEL[type];
  const [, second] = people({ ...c, event: type });
  const title = company ? `${names} ${own || 'event'}` : type === 'wedding' && !second ? names : `${names}’s ${label}`;
  const inside = title.replace(/^(The|Our) (?=[A-Z])/, x => x.toLowerCase());   // for the middle of a sentence
  const the = company && !/^(the|our)\b/i.test(title) ? 'the ' + title : inside;

  const w = {
    type, label, title,
    host: HOST[type],                          // "ask the host for the link"
    invited: own || (type === 'wedding' || company || type === 'other' ? 'You’re invited' : label),   // the small line above the names
    share: `You’re invited to ${the}`,         // the link preview on Messenger, before the date
    status: type === 'company' || type === 'other' ? 'see you' : LABEL[type],
    hello: `Hi! You’re invited to ${the}.`,
    news: 'It’s on {when}, and we’d love for you to be there.',
    updates: 'event updates',
    song: type === 'anniversary' ? 'our song' : 'our theme song',   // "Play our theme song"
    music: type === 'binyag' || company || type === 'other' ? 'What music would you like to hear on the day?' : 'What music gets you on the dance floor?',
    sorry: 'Thank you for letting us know. We hope to see you next time.',
    details: { Ceremony: 'Where', Reception: 'Then' },
    page: 'Your event page', after: 'After the event', photos: 'event photos',
    gifts: company ? 'Here’s how to send your gift or contribution.' : 'Your presence is the best gift. If you’d like to bless us, here’s how.',
    card: company ? ['', `invites you to the ${own || 'celebration'}`] : [`You’re invited to the ${label} of`, 'We’d love for you to be there'],
    sign: company ? ['Welcome to', own] : [`Welcome to the ${label} of`, ''],
    video: own || label[0].toUpperCase() + label.slice(1),
    thanks: company ? 'Thank you for coming and for making this event a success.' : 'Thank you for your love, your laughter and your dance moves. You made our day.',
    ninong: ['You’ve always been there for us…', '…so on {when}, we want you right beside us.', 'Will you stand with us as our']   // the video that asks sponsors
  };
  if (type === 'wedding') Object.assign(w, {
    share: 'We’re getting married', status: 'getting married', hello: `Hi! It’s ${names} here.`, news: 'We’re getting married on {when}, and we’d love for you to be there.',
    updates: 'wedding updates', song: 'our song', sorry: 'Thank you for letting us know. You’ll be in our hearts on the day.', details: {}, page: 'Your wedding page', after: 'After the wedding', photos: 'wedding photos',
    card: ['Together with their families', 'invite you to their wedding'], sign: ['Welcome to the wedding of', ''], video: 'are getting married on',
    ninong: ['You’ve been there for every big moment of our lives…', '…so on {when}, we want you right beside us.', 'Will you stand with us as our']
  });
  if (type === 'debut') Object.assign(w, {
    hello: `Hi! It’s ${names} here.`, news: 'I’m turning 18! We’re celebrating on {when}, and we’d love for you to be there.',
    video: 'turns 18 on',
    ninong: ['You’ve been there for every big moment of my life…', '…so on {when}, I want you right beside me.', 'Will you stand with me as my']
  });
  if (type === 'binyag') w.ninong = ['You’ve always been family to us…', '…so on {when}, we want you right beside {names}.', `Will you be ${names}’s`];
  return w;
}

// "Ceremony: Blue Leaf, 6:00 PM" → "Where: Blue Leaf, 6:00 PM" when it isn't a wedding
export function details(c, w = wording(c)) {
  return (c.details || []).map(String).map(d => d.replace(/^(Ceremony|Reception):/, (all, k) => (w.details[k] || k) + ':'));
}

// one design can word something differently per event: events: { sign: { wedding: 'KASAL', other: 'TARA NA' } } fills {{sign}}
export const designWords = (design, type) => Object.fromEntries(Object.entries(design.events || {}).map(([k, v]) => [k, v[type] ?? v.other]));

// The number an event is about, for designs that show it: 7 for "7th birthday", 20 for "20-Year Reunion", 18 for a debut. Empty if there's none.
export function number(w) {
  const m = /\b(\d{1,3})(?:st|nd|rd|th|[ -]years?)\b/i.exec(w.label);
  return m ? +m[1] : /\bfirst\b/i.test(w.label) ? 1 : w.type === 'debut' ? 18 : '';
}

// What follows the names in a design, like "Sofia turns 7" or "The Santos Family / Housewarming"
export function turns(w, second) {
  const n = number(w), is = second ? 'are' : 'is';
  if (w.type === 'wedding') return is + ' getting married';
  if (n && isAge(w)) return `turn${second ? '' : 's'} ${n}`;
  if (w.type === 'birthday' && w.label === LABEL.birthday) return is + ' having a birthday';
  if (w.type === 'company' && w.invited === 'You’re invited') return 'invites you';
  if (w.type === 'other' && w.label === LABEL.other) return `invite${second ? '' : 's'} you to celebrate`;
  return w.label[0].toUpperCase() + w.label.slice(1);
}
export const isAge = w => w.type === 'debut' || (w.type === 'birthday' && !!number(w));
