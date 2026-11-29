// Erzeugt icon-180.png, icon-192.png, icon-512.png aus icon.svg (Playwright/Chromium).
// Aufruf: node werkzeug/icons.cjs   (danach python3 werkzeug/bau.py – Prüfsummen!)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
(async () => {
  const app = path.resolve(__dirname, '..');
  const svg = fs.readFileSync(path.join(app, 'icon.svg'), 'utf8');
  const browser = await chromium.launch();
  for (const n of [180, 192, 512]) {
    const page = await browser.newPage({ viewport: { width: n, height: n }, deviceScaleFactor: 1 });
    await page.setContent(`<html><body style="margin:0">${svg.replace('<svg ', `<svg width="${n}" height="${n}" `)}</body></html>`);
    await page.screenshot({ path: path.join(app, `icon-${n}.png`), clip: { x: 0, y: 0, width: n, height: n } });
    await page.close();
  }
  await browser.close();
  console.log('Icons geschrieben');
})();
