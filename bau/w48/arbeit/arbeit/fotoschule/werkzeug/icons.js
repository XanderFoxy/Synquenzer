// Erzeugt icon-180/192/512.png aus app/icon.svg
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => {
  const A = path.join(__dirname, '..', 'app'), svg = fs.readFileSync(path.join(A, 'icon.svg'), 'utf8');
  const b = await chromium.launch(); const p = await b.newPage({ deviceScaleFactor: 1 });
  for (const n of [180, 192, 512]) {
    await p.setViewportSize({ width: n, height: n });
    await p.setContent('<html><body style="margin:0;background:#151413">' + svg.replace('<svg ', '<svg width="' + n + '" height="' + n + '" ') + '</body></html>');
    await p.screenshot({ path: path.join(A, 'icon-' + n + '.png'), clip: { x: 0, y: 0, width: n, height: n } });
  }
  await b.close(); console.log('icons ok');
})();
