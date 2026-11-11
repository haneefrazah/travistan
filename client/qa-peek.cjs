const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded', timeout: 20000 });
  await p.waitForTimeout(1200);
  const info = await p.evaluate(() => document.elementsFromPoint(720, 20).map((e) => `${e.tagName} :: ${String(e.className).slice(0, 70)}`));
  console.log(JSON.stringify(info, null, 1));
  const sec = await p.evaluate(() => {
    const h = document.querySelector('section');
    return h ? h.getBoundingClientRect().top : 'none';
  });
  console.log('first section top =', sec, 'scrollY=', await p.evaluate(() => window.scrollY));
  await p.screenshot({ path: 'qa-peek.png' });
  await b.close();
  process.exit(0);
})();
