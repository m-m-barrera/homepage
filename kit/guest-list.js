// The guest list's own rules, with nothing on screen: reading a pasted list, applying a change, and the Excel file.
import { zip } from './lib.js';

export const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();   // the same as norm_ in Engine.gs
export const newId = () => 'g' + [...crypto.getRandomValues(new Uint8Array(5))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 9);   // the same shape as in Guests.gs
export const linkFor = (site, name) => site + '?to=' + encodeURIComponent(name);

// what the list looks like after one change; the page shows this while the change is on its way to the Sheet
export function apply(list, o) {
  const { guests, tables } = list;
  if (o.op === 'add') { const have = new Set(guests.map(g => g.id)); return { tables, guests: [...guests, ...o.guests.filter(g => !have.has(g.id)).map(g => ({ party: '', table: '', with: '', reply: null, ...g }))] }; }
  if (o.op === 'edit') return { tables, guests: guests.map(g => g.id === o.id ? { ...g, ...o.set } : g) };
  if (o.op === 'remove') return { tables, guests: guests.filter(g => g.id !== o.id) };
  if (o.op === 'table') { const { table, name, where } = o, same = t => t.table.toLowerCase() === table.toLowerCase(); return { guests, tables: tables.some(same) ? tables.map(t => same(t) ? { ...t, name, where } : t) : [...tables, { table, name, where }] }; }
  return list;
}

const seatsOf = n => Math.min(200, Math.max(1, Math.floor(Number(n)) || 1));
const isCount = s => /^\d{1,3}\s*(pax|seats?|persons?|people|guests?|heads?)?$/i.test(s) && parseInt(s) > 0;
const HEAD = { name: /^(full |guest |guest.?s? ?|invited? ?)*names?\b/i, party: /^(group|family|party|household|side)\b/i, seats: /^(seats?|pax|no\.? of|number of|count|heads?|qty)\b/i };

// "3. Juan Cruz (4 pax)" → Juan Cruz, 4 seats
function line(text) {
  let s = text, seats = 0, m;
  for (let was; was !== s;) { was = s; s = s.replace(/^\s*(?:[-*•·–—▪◦☐☑✓✔]+|\d{1,3}[.)](?=\s|\D)|\[[ xX]?\])\s*/, ''); }
  s = s.replace(/\s+/g, ' ').trim();
  if (!/\p{L}/u.test(s) || /:$/.test(s) || /^table\s*\w{1,3}$/i.test(s)) return null;   // a heading, not a guest
  const cells = s.split(/\s*[,;]\s*/).filter(Boolean);
  if (cells.length > 1 && isCount(cells.at(-1))) {
    seats = seatsOf(parseInt(cells.pop()));
    return cells.length === 2 ? { name: cells[0], party: cells[1], seats } : { name: cells.join(', '), party: '', seats };
  }
  if (m = /^(.*?\S)\s*[(\[:–-]?\s*(\d{1,3})\s*(?:pax|seats?|persons?|people|guests?|heads?)\s*[)\]]?$/i.exec(s) || /^(.*?\S)\s*[(\[]?\s*[x×]\s*(\d{1,3})\s*[)\]]?$/i.exec(s) || /^(.*?\S)\s*[(\[]\s*(\d{1,3})\s*[)\]]$/.exec(s)) seats = seatsOf(m[2]);
  else if (m = /^(.*?\S)\s*[(\[]?\s*(?:\+|plus)\s*(\d{1,2}|one)\s*[)\]]?$/i.exec(s)) seats = seatsOf((Number(m[2]) || 1) + 1);
  else if (m = /^(.*?\S)\s*[(\[]?\s*(?:\+|plus|and|&)\s*(?:a )?guest\s*[)\]]?$/i.exec(s)) seats = 2;
  else if (m = /^(.*?\S)\s*[-–: ]\s*(\d{1,3})$/.exec(s)) seats = seatsOf(m[2]);
  const name = m ? m[1].replace(/\s*[-–:(]$/, '') : s;
  return { name, party: '', seats: seats || (/\s(&|and|at)\s/i.test(name) ? 2 : 1) };
}

// Reads what someone pasted from Notes, Messenger, Excel or Google Sheets. Gives { guests, skipped }.
export function parse(text) {
  const lines = String(text || '').split(/\r?\n/).filter(l => l.trim()), guests = [], skipped = [];
  let map = null;
  lines.forEach((l, i) => {
    let g;
    if (l.includes('\t')) {
      const cells = l.split('\t').map(c => c.trim().replace(/^"(.*)"$/, '$1').trim());
      const at = k => cells.findIndex(c => HEAD[k].test(c));
      if (i === 0 && at('name') >= 0) { map = { name: at('name'), party: at('party'), seats: at('seats') }; return; }
      if (map) g = { name: cells[map.name] || '', party: cells[map.party] || '', seats: seatsOf(parseInt(cells[map.seats])) };
      else {
        const n = cells.findIndex(c => /\p{L}/u.test(c)), rest = cells.slice(n + 1), count = rest.find(isCount);
        g = n < 0 ? null : { name: cells[n], party: rest.find(c => /\p{L}/u.test(c) && !isCount(c)) || '', seats: 1 };
        if (g) g.seats = count ? seatsOf(parseInt(count)) : line(g.name)?.seats || 1;
      }
      if (g && !/\p{L}/u.test(g.name)) g = null;
    } else {
      if (i === 0 && /^(full |guest )?names?( of guests?)?\s*(,|;|$)|^guest ?list\b/i.test(l.trim())) return;
      g = line(l);
    }
    if (g && !/^example:/i.test(g.name)) guests.push({ name: g.name.slice(0, 80), party: g.party.slice(0, 80), seats: g.seats }); else skipped.push(l.trim());
  });
  return { guests, skipped };
}

const xml = s => String(s).replace(/[^\t\n\r\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// A real Excel file, so mobile numbers keep their first 0 and nothing a guest typed can run as a formula. The first row is the headings.
export function excel(rows, widths) {
  const col = i => String.fromCharCode(65 + i), head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships', main = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
  const cell = (v, r, i) => typeof v === 'number' ? `<c r="${col(i)}${r + 1}"><v>${v}</v></c>` : v === '' || v == null ? '' : `<c r="${col(i)}${r + 1}" t="inlineStr" s="${r ? 0 : 1}"><is><t xml:space="preserve">${xml(v)}</t></is></c>`;
  const files = {
    '[Content_Types].xml': `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`,
    '_rels/.rels': `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="r1" Type="${rel}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
    'xl/workbook.xml': `<workbook xmlns="${main}" xmlns:r="${rel}"><sheets><sheet name="Guest list" sheetId="1" r:id="r1"/></sheets></workbook>`,
    'xl/_rels/workbook.xml.rels': `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="r1" Type="${rel}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="r2" Type="${rel}/styles" Target="styles.xml"/></Relationships>`,
    'xl/styles.xml': `<styleSheet xmlns="${main}"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="2"><xf xfId="0"/><xf xfId="0" fontId="1" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
    'xl/worksheets/sheet1.xml': `<worksheet xmlns="${main}"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${rows.map((r, n) => `<row r="${n + 1}">${r.map((v, i) => cell(v, n, i)).join('')}</row>`).join('')}</sheetData></worksheet>`
  };
  return new Blob([zip(Object.entries(files).map(([name, s]) => ({ name, bytes: new TextEncoder().encode(head + s) })))], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
