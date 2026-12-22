# Couple sites

`/w/<link name>` pages are made on the fly by `functions/w/[slug]/index.js` from the Sites tab in the Orders Sheet.

- `google/Engine.gs`: the order engine, runs in Google Apps Script (put the Orders Sheet ID at the top). Its web app address goes in `couple.js`.
- `designs/`: one file per design. `chat.css` and `chat.js`: the RSVP chat. After changing any of these, run `node site-builder/bundle.mjs`.
- `build.mjs`: makes a standalone page from a JSON file, used for the samples in `/rsvp`.
