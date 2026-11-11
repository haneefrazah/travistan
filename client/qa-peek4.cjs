const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://localhost:5173/', { waitUntil: 'networkidle', timeout: 40000 });
  const info = await p.evaluate(() => {
    const w = document.querySelector('.page-wipe');
    const cs = getComputedStyle(w);
    return { position: cs.position, display: cs.display, animationName: cs.animationName, animationDuration: cs.animationDuration };
  });
  console.log(info);
  await b.close();
  process.exit(0);
})();
