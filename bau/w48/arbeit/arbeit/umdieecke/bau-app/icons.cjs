// Erzeugt icon-180/192/512.png aus app/icon.svg (einmalig beim Bau)
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const app = path.join(__dirname, '..', 'app');
  const svg = fs.readFileSync(path.join(app, 'icon.svg'), 'utf8');
  const b = await chromium.launch();
  for (const n of [180, 192, 512]) {
    const p = await b.newPage({ viewport: { width: n, height: n }, deviceScaleFactor: 1 });
    await p.setContent('<html><body style="margin:0">' + svg.replace('<svg ', '<svg width="' + n + '" height="' + n + '" ') + '</body></html>');
    await p.screenshot({ path: path.join(app, 'icon-' + n + '.png'), clip: { x: 0, y: 0, width: n, height: n } });
    await p.close();
  }
  await b.close();
  console.log('icons ok');
})();
