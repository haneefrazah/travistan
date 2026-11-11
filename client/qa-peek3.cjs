const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://localhost:5173/', { waitUntil: 'networkidle', timeout: 40000 });
  const info = await p.evaluate(() => {
    const headers = [...document.querySelectorAll('header')].map((h) => ({
      top: Math.round(h.getBoundingClientRect().top),
      height: Math.round(h.getBoundingClientRect().height),
      cls: h.className.slice(0, 60),
    }));
    const imgs = [...document.querySelectorAll('img')].map((i) => ({
      src: i.getAttribute('src'),
      top: Math.round(i.getBoundingClientRect().top),
      w: Math.round(i.getBoundingClientRect().width),
    }));
    return { headers, imgs: imgs.slice(0, 6) };
  });
  console.log(JSON.stringify(info, null, 1));
  await b.close();
  process.exit(0);
})();
