// The wording for each kind of event: the invitation, the RSVP chat, the cards, the videos and the private page.
// Everything that names the event starts here, so a debut never says "wedding".
export const EVENTS = ['wedding', 'debut', 'birthday', 'binyag', 'anniversary', 'company', 'other'];

const LABEL = { wedding: 'wedding', debut: 'debut', birthday: 'birthday', binyag: 'binyag', anniversary: 'anniversary', company: 'event', other: 'celebration' };
const HOST = { wedding: 'the couple', anniversary: 'the couple', debut: 'the celebrant', birthday: 'the family', binyag: 'the family', company: 'the organizer', other: 'the host' };
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const lower = s => s.replace(/^(\d+(?:st|nd|rd|th) )?([A-Z][a-z]+)(?= [a-z]|$)/, (_, n, x) => (n || '') + x.toLowerCase());   // "Engagement party" → "engagement party", but "Year-End Party" stays

// "Miguel & Andrea" → two names. A company's name is never split.
export function people(c) {
  if (c.event === 'company') return [c.couple, ''];
  const [first, ...rest] = c.couple.split(/\s*&\s*/);
  return [first, rest.join(' & ')];
}

// "Sofia's 18th birthday", "My debut" → "18th birthday", "debut", because the names are added where they're needed
function clean(name, couple) {
  let s = String(name || '').trim().replace(/\s+/g, ' ');
  const rest = [couple, couple.split(' ')[0]].map((n, i) => plain(s).startsWith(plain(n)) ? /^(['’]s?)?\s+(.+)$/.exec(s.slice(n.length)) : null).filter((m, i) => m && (i === 0 || m[1]))[0];
  if (rest) s = rest[2];
  if (plain(s) === plain(couple)) return '';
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
    music: type === 'binyag' || company || type === 'other' ? 'What music would you like to hear on the day?' : 'What music gets you on the dance floor?',
    sorry: 'Thank you for letting us know. We hope to see you next time.',
    details: { Ceremony: 'Where', Reception: 'Then' },
    page: 'Your event page', after: 'After the event', photos: 'event photos',
    gifts: company ? 'Here’s how to send your gift or contribution.' : 'Your presence is the best gift. If you’d like to bless us, here’s how.',
    card: company ? ['', `invites you to the ${own || 'celebration'}`] : [`You’re invited to the ${label} of`, 'We’d love for you to be there'],
    sign: company ? ['Welcome to', own] : [`Welcome to the ${label} of`, ''],
    video: own || label[0].toUpperCase() + label.slice(1),
    thanks: company ? 'Thank you for coming and for making this event a success.' : 'Thank you for your love, your laughter and your dance moves. You made our day.'
  };
  if (type === 'wedding') Object.assign(w, {
    share: 'We’re getting married', status: 'getting married', hello: `Hi! It’s ${names} here.`, news: 'We’re getting married on {when}, and we’d love for you to be there.',
    updates: 'wedding updates', sorry: 'Thank you for letting us know. You’ll be in our hearts on the day.', details: {}, page: 'Your wedding page', after: 'After the wedding', photos: 'wedding photos',
    card: ['Together with their families', 'invite you to their wedding'], sign: ['Welcome to the wedding of', ''], video: 'are getting married on'
  });
  if (type === 'debut') Object.assign(w, {
    hello: `Hi! It’s ${names} here.`, news: 'I’m turning 18! We’re celebrating on {when}, and we’d love for you to be there.',
    video: 'turns 18 on'
  });
  return w;
}

// "Ceremony: Blue Leaf, 6:00 PM" → "Where: Blue Leaf, 6:00 PM" when it isn't a wedding
export function details(c, w = wording(c)) {
  return (c.details || []).map(String).map(d => d.replace(/^(Ceremony|Reception):/, (all, k) => (w.details[k] || k) + ':'));
}

// one design can word something differently per event: events: { sign: { wedding: 'KASAL', other: 'TARA NA' } } fills {{sign}}
export const designWords = (design, type) => Object.fromEntries(Object.entries(design.events || {}).map(([k, v]) => [k, v[type] ?? v.other]));
