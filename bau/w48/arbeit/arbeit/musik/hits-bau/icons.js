// Rendert icon-voll.svg (randlos, für iOS) zu PNG 180/192/512
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const svg = fs.readFileSync(path.join(__dirname, 'icon-voll.svg'), 'utf8');
  const b = await chromium.launch();
  for (const n of [180, 192, 512]) {
    const p = await b.newPage({ viewport: { width: n, height: n }, deviceScaleFactor: 1 });
    await p.setContent(`<html><body style="margin:0">${svg.replace('<svg ', `<svg width="${n}" height="${n}" `)}</body></html>`);
    await p.screenshot({ path: path.join(__dirname, '..', 'hits', `icon-${n}.png`), clip: { x: 0, y: 0, width: n, height: n } });
    await p.close();
  }
  await b.close();
})();
