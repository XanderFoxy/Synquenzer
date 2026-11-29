// Erzeugt icon-180/192/512.png aus icon.svg
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => { const APP = path.resolve(__dirname, '..'); const svg = fs.readFileSync(path.join(APP, 'icon.svg'), 'utf8');
  const b = await chromium.launch();
  for (const n of [180, 192, 512]) { const p = await b.newPage({ viewport: { width: n, height: n }, deviceScaleFactor: 1 });
    await p.setContent('<html><body style="margin:0">' + svg.replace('<svg ', '<svg width="' + n + '" height="' + n + '" ') + '</body></html>');
    await p.screenshot({ path: path.join(APP, 'icon-' + n + '.png') }); await p.close(); }
  await b.close(); })();
