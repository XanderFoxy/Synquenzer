const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 420, height: 320 }, deviceScaleFactor: 1 });
 await p.setContent('<body style="margin:12px;background:#2E2550">' + fs.readFileSync(process.argv[2], 'utf8').replace('<svg ', '<svg style="width:396px;display:block" ') + '</body>');
 await p.screenshot({ path: process.argv[3] }); await b.close(); })();
