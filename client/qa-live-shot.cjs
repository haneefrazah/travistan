const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://travistanpk.com', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForTimeout(6000);
  await p.screenshot({ path: 'live-top.png', clip: { x: 0, y: 0, width: 1440, height: 140 } });
  await p.screenshot({ path: 'live-desktop.png' });
  await b.close();
  process.exit(0);
})();
