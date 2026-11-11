/* Screenshot key routes at desktop + mobile, report horizontal overflow and console errors. */
const { chromium } = require('playwright');

const ROUTES = ['/', '/road-status', '/guides', '/about', '/contact'];
const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'laptop', width: 1280, height: 800 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 390, height: 844 },
];

(async () => {
  const browser = await chromium.launch();
  const out = [];
  for (const route of ROUTES) {
    for (const vp of VIEWPORTS) {
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await ctx.newPage();
      const errors = [];
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text().slice(0, 140)));
      page.on('pageerror', (e) => errors.push(String(e).slice(0, 140)));
      try {
        await page.goto(`http://localhost:5173${route}`, { waitUntil: 'networkidle', timeout: 30000 });
        await page.waitForTimeout(2500);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
        await page.screenshot({ path: `qa-${route === '/' ? 'home' : route.slice(1)}-${vp.name}.png` });
        out.push(`${route} @${vp.name} (${vp.width}px): overflow=${overflow} errors=${errors.length}`);
        errors.slice(0, 3).forEach((e) => out.push(`   ERR: ${e}`));
      } catch (e) {
        out.push(`${route} @${vp.name}: FAILED ${String(e).slice(0, 120)}`);
      }
      await ctx.close();
    }
  }
  await browser.close();
  console.log(out.join('\n'));
})();
