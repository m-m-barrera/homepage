// Makes the pictures in thumbs/svc/ from the finished samples. With the site running (see README, "Try it locally"):
// node site-builder/shoot-services.js http://localhost:8788
// Add part of a file's name to make only those: node site-builder/shoot-services.js http://localhost:8788 sets/ makes the collections' pictures. Several parts go with commas between them.
// Needs Playwright. PLAYWRIGHT can hold its path.
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright'), { join } = require('path');
const site = process.argv[2] || 'http://localhost:8788', only = process.argv[3] || '';
(async () => {
  const browser = await chromium.launch(), home = await browser.newPage();
  await home.goto(site, { waitUntil: 'domcontentloaded' });
  const all = await home.$$eval('.card[data-src]', cards => cards.map(c => [c.dataset.src, c.querySelector('img').getAttribute('src')]));
  const todo = all.map(([a, b]) => [a, b.replace(/^\//, '')]).filter(x => only.split(',').some(o => x[1].includes(o)));
  await home.close();
  await Promise.all(Array.from({ length: 5 }, async () => {
    const p = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    // the pictures don't need "Sample" across them; the page people open has it
    await p.route('**/w/sample/show**', async r => { const a = await r.fetch(); await r.fulfill({ response: a, body: (await a.text()).replace('"sample":true', '"sample":false,"live":true') }); });
    for (let next; (next = todo.pop());) {
      const [src, file] = next;
      try {
        await p.goto('about:blank'); await p.goto(new URL(src, site + '/').href, { waitUntil: 'load' });
        await p.addStyleTag({ content: '.ribbon{display:none!important}.show .row{display:none}.show:has(.video) .page{max-width:none;padding:0}.show #app:has(.video){display:grid;align-content:center;height:100vh}.show .video{width:100vw;border-radius:0}' });
        if (src.includes('/show')) await p.waitForSelector('body[data-ready]'); else await p.waitForTimeout(src.includes('#') ? 4200 : 1800);   // a seat finder with a name in its address opens on the answer
        await p.evaluate(() => document.fonts.ready);
        await p.screenshot({ path: join(__dirname, '..', file), type: 'jpeg', quality: 72 });
      } catch (e) { console.log(file, e.message.split('\n')[0]); }
    }
  }));
  console.log(all.length, 'cards'); await browser.close();
})();
