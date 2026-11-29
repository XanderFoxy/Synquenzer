// Rendert icon.svg zu PNG (180/192/512). Aufruf: node skripte/icons.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
(async () => {
  const wurzel = path.join(__dirname, '..');
  const svg = fs.readFileSync(path.join(wurzel, 'icon.svg'), 'utf8');
  const browser = await chromium.launch();
  for (const g of [180, 192, 512]) {
    const page = await browser.newPage({ viewport: { width: g, height: g }, deviceScaleFactor: 1 });
    await page.setContent(`<html><body style="margin:0">${svg.replace('<svg ', `<svg width="${g}" height="${g}" `)}</body></html>`);
    await page.screenshot({ path: path.join(wurzel, `icon-${g}.png`), clip: { x: 0, y: 0, width: g, height: g } });
    await page.close();
  }
  await browser.close();
})();
