const { chromium } = require('playwright');
(async () => {
  const [, , datei, aus, w, h] = process.argv;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +w || 1240, height: +h || 900 }, deviceScaleFactor: 1 });
  await p.goto('file://' + datei);
  await p.screenshot({ path: aus, fullPage: true });
  await b.close();
})();
