// /calendar?title=…&start=20270614&end=20270615&location=…
// start and end are days (20270614) or times in UTC (20270614T060000Z)
// Gives the event as an .ics file, which iPhone, iPad and Mac open in Apple Calendar.
const text = (v, max) => String(v || '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max);
const esc = v => v.replace(/[\\;,]/g, '\\$&');
const isDate = v => {
  const m = /^(\d{4})(\d{2})(\d{2})(?:T([01]\d|2[0-3])[0-5]\d[0-5]\dZ)?$/.exec(v || '');
  const t = m && new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return !!t && t.getUTCMonth() === +m[2] - 1 && t.getUTCDate() === +m[3];
};

// calendar files allow 75 bytes a line; longer lines continue after a space
function fold(line) {
  const size = c => new TextEncoder().encode(c).length;
  let out = '', n = 0;
  for (const c of line) {
    if (n + size(c) > 73) { out += '\r\n '; n = 1; }
    out += c; n += size(c);
  }
  return out;
}

export function onRequestGet({ request }) {
  const q = new URL(request.url).searchParams;
  const start = q.get('start'), end = q.get('end'), title = text(q.get('title'), 120), place = text(q.get('location'), 200);
  if (!title || !isDate(start) || !isDate(end) || start.length !== end.length || end <= start) return new Response('This calendar link is incomplete.', { status: 400 });
  const allDay = start.length === 8, kind = allDay ? ';VALUE=DATE' : '';
  const stamp = new Date().toISOString().replace(/[-:]|\.\d+/g, '');
  const uid = [...title].reduce((h, c) => (h * 31 + c.codePointAt(0)) >>> 0, 7).toString(36);
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//The Guestlist Co.//RSVP//EN', 'BEGIN:VEVENT',
    `UID:${start}-${uid}@theguestlistcoph.com`, `DTSTAMP:${stamp}`, `DTSTART${kind}:${start}`, `DTEND${kind}:${end}`,
    `SUMMARY:${esc(title)}`, ...(place ? [`LOCATION:${esc(place)}`] : []), ...(allDay ? ['TRANSP:TRANSPARENT'] : []), 'END:VEVENT', 'END:VCALENDAR'];
  return new Response(lines.map(fold).join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8', 'Content-Disposition': 'inline; filename="event.ics"', 'X-Content-Type-Options': 'nosniff' }
  });
}
