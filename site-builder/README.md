# Couple sites

`/w/<link name>` pages are made on the fly by `functions/w/[slug]/index.js` from the Sites tab in the Orders Sheet.

- `google/Engine.gs`: the order engine, runs in Google Apps Script (put the Orders Sheet ID at the top). Its web app address goes in `couple.js`.
- `designs/`: one file per design (64; the 32 for other events start with `event-`). `chat.css` and `chat.js`: the RSVP chat. After changing any of these or a style, run `node site-builder/bundle.mjs`.
- `styles/`: the 31 RSVP styles that replace the chat (Boarding pass, Dinner menu…), one file each. `form.mjs` builds their four steps, `form.css` and `form.js` are what they share, and `core.js` is what they share with the chat. The order's "RSVP style" picks one; blank is the chat. A style works with any design, or alone: then the site opens straight on it, and cards and videos use its `pair` design. `card: true` marks a style whose card reaches the top right corner, so the page leaves room above it for the music button.
- In a style, `{{names}}` words are filled when the page is made (see `render.mjs`), and `{first}`, `{n}` or `{n|seat|seats}` in the guest's browser. `events` holds words that change with the kind of event. `data-show="yes"` and `"no"` are for guests who come or can't. A new style also needs its name in `STYLES` in `google/Engine.gs`, a thumbnail `thumbs/rsvp-<id>.jpg`, and a run of `node site-builder/samples.mjs`, which makes the public samples in `/reply`.
- "Meal choices" (up to 6, with commas) adds a meal question for each guest, in any style or the chat. "Trivia question" is for Couple trivia: the question, then the answers, right one first, split by `|` or new lines.
- Music: "Music for your invitation" in the order form goes to "Music" in the Sites tab, and a button at the top right of the site plays `/kit/song-<name>.aac`. It starts softly at the first tap. Blank means no music. The 50 names are in three places, so change them together: `music/index.html` (where clients listen), `MUSIC` in `google/Engine.gs`, and the form's dropdown. `music.py` writes every track but the piano. Try `/w/sample?music=canon-in-d`. "Songs" is something else: the choices guests pick from.
- `events.mjs`: the wording for weddings, debuts, birthdays, binyag, anniversaries, company events and other celebrations. Any text that names the event belongs there. In a design, use `{{INVITED}}` for the small line above the names, and an `events` block for words that only fit some events (see `designs/jeepney.mjs`).
- Orders: the homepage's cart and checkout (`index.html`) send the whole order to `functions/order.js`, which fills in the Google Form, so it lands in the Orders Sheet like any form answer. It finds the form's questions by exact title and refuses to send if one is missing or the total differs from what the client saw. A new or renamed form question also needs a change in `DETAILS` there. `/order` opens the checkout; `/order?form=1` opens the Google Form, the backup. The checkout reads its music list from `/music/`. Names and numbers must never go in an address or a log.
- `build.mjs`: makes a standalone page from a JSON file, used for the samples in `/rsvp`.

- The venue and the RSVP deadline can come later. Until then a site says "Venue to follow" and "Reply date to follow"; `NO_DATE` and `NO_PLACE` in `render.mjs` reword the lines that need it, so check a new design with `/w/sample?tofollow&design=…`.

## Private page and extras

- `/w/<link name>/couple?k=<key>`: the client's private page, for every order. Starter has only "Your photo", with a line on where it shows (some designs have no space for one; `photoOn` in `functions/w/[slug]/couple.js`). Classic, Premium and add-ons also get gift details, print-ready PDFs, videos, guests' photos. The key is in the Sites tab ("Couple page").
- `/gifts`, `/seat`, `/welcome`, `/photos?k=<guest key>`: what guests open. The guest key comes from the couple's key, so changing "Couple key" in the Sites tab changes both links.
- What an order gets is in the Sites tab's "Includes" column. "Motif colours" takes names (`dusty blue and gold`) or codes (`#7F9BB5`); `motif.mjs` has the names it knows.
- `extras.mjs` makes the pages; the scripts, drawings and music are in `/kit`. PDFs and videos are made in the couple's browser, not on a server.
- Pages load `/kit` files from `/k/<version>/`, so browsers never mix old and new ones. A new file in `/kit` must be added to the `KIT` list in `extras.mjs`.
- `kit/thanks.js`: the thank-you video's eight styles. Each is one function that draws any moment of the video, plus the boxes the client can fill in. All ready-made wording is in `WORDS`. To add a style, add it to `STYLES`.
- `kit/ninong.js`: the ninong and ninang video, one for each sponsor by name. Its ready-made words are `ninong` in `events.mjs`. It's an add-on only, so no package in `PACKS` (`google/Engine.gs`) has it.
- Storage: the private R2 bucket `guestlist-photos`, bound to the Pages project as `PHOTOS`. `wall/<link name>/` has guests' photos, `couple/<link name>/` the couple's photo and gift details.
- All 32 save-the-date designs and all 32 "Other events" designs on the homepage have a file here. A new one needs: a file in `designs/`; `motif` (its two main colours; `keep` lists colours that never change, `boost` is for designs that are almost grey); a corner drawing in `kit/art.js` (it borrows Rustic Garden's until then); its name in `DESIGNS` in `google/Engine.gs`, exactly as on the homepage; a thumbnail in `thumbs/`; and a public sample in `rsvp/`.
- Words a scene can use are in `render()` in `render.mjs`. `{{#second}}…{{/second}}` shows only when there are two names. `{{age}}` is the number in the event's name (7 for "7th birthday"), `{{turns}}` is "turns 7", "Housewarming" and so on, and `{{#age}}…{{/age}}{{^age}}…{{/age}}` covers events with and without a number.
- Every video and PDF goes through `stamp()` in `kit/print.js`: SAMPLE on `/w/sample`, PREVIEW until the order is paid, nothing after.
- `/w/sample` and its pages show everything with made-up details; add `?design=moody&motif=navy+and+gold&event=debut` or `?rsvp=boarding` to look around.
- Try it locally: `npx wrangler pages dev . --r2=PHOTOS`
- `kit/vendor/`: mp4-muxer and qrcode-generator, both MIT licensed.
