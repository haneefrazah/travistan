const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://localhost:5173/', { waitUntil: 'domcontentloaded', timeout: 20000 });
  await p.waitForTimeout(2500);
  const info = await p.evaluate(() => {
    const main = document.querySelector('main');
    return {
      mainTop: main.getBoundingClientRect().top,
      bodyChildren: [...document.body.children].map((c) => `${c.tagName}.${String(c.className).slice(0, 40)} top=${Math.round(c.getBoundingClientRect().top)} h=${Math.round(c.getBoundingClientRect().height)}`),
      mainHTML: main.innerHTML.slice(0, 300),
    };
  });
  console.log(JSON.stringify(info, null, 1));
  await b.close();
  process.exit(0);
})();
