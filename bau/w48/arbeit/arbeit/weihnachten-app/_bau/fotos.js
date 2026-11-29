// Prüfbilder (nur zur Kontrolle): node _bau/fotos.js [datum] [hash]
const { chromium } = require('playwright'); const http = require('http'); const fs = require('fs'); const path = require('path');
const APP = path.resolve(__dirname, '..'); const OUT = path.join(__dirname, 'bilder');
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.musicxml': 'application/xml' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(APP, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => { await new Promise((r) => srv.listen(0, r)); const B = 'http://127.0.0.1:' + srv.address().port + '/';
  const datum = process.argv[2] || '2026-11-29T10:00:00+01:00'; const hash = process.argv[3] || ''; const tag = process.argv[4] || 'foto';
  const br = await chromium.launch();
  for (const vp of [{ width: 428, height: 926 }, { width: 926, height: 428 }, { width: 760, height: 1000 }]) {
    const ctx = await br.newContext({ viewport: vp, deviceScaleFactor: 1, serviceWorkers: 'block' }); const p = await ctx.newPage();
    await p.route(/wikimedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="4" height="3"><rect width="4" height="3" fill="#345"/></svg>' }));
    await p.clock.setFixedTime(new Date(datum));
    await p.goto(B + hash); await p.waitForTimeout(1200);
    await p.screenshot({ path: path.join(OUT, tag + '-' + vp.width + 'x' + vp.height + '.png'), fullPage: vp.width === 428 });
    await ctx.close(); }
  await br.close(); srv.close(); })();
