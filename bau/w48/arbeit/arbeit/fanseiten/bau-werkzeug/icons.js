// Rendert App-Icons (PNG) aus den Thema-SVGs. Aufruf: node icons.js <svg> <zielordner> [<svg> <zielordner> ...]
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const a = process.argv.slice(2);
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  for (let i = 0; i < a.length; i += 2) {
    const svg = fs.readFileSync(a[i], 'utf8');
    for (const n of [180, 192, 512]) {
      await page.setViewportSize({ width: n, height: n });
      await page.setContent('<html><body style="margin:0"><div id="i" style="width:' + n + 'px;height:' + n + 'px">' +
        svg.replace('<svg ', '<svg width="' + n + '" height="' + n + '" ') + '</div></body></html>');
      await page.locator('#i').screenshot({ path: a[i + 1] + '/icon-' + n + '.png' });
    }
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
