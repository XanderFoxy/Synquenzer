// Zeitleisten-Punkt 336: springt er zurück, wenn man weitergewischt hat?
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const APP = path.resolve(__dirname, '..');
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(APP, p); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => { await new Promise((r) => srv.listen(0, r)); const B = 'http://127.0.0.1:' + srv.address().port + '/';
  const br = await chromium.launch(); const pg = await (await br.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1, serviceWorkers: 'block' })).newPage();
  await pg.goto(B + '#welt/ursprung'); await pg.waitForTimeout(1200);
  await pg.click('.zl-punkt[data-i="4"]'); await pg.waitForTimeout(900); const a = await pg.$eval('#zl-spur', (e) => e.scrollLeft);
  await pg.click('.zl-punkt[data-i="0"]'); await pg.waitForTimeout(900); const b = await pg.$eval('#zl-spur', (e) => e.scrollLeft);
  console.log('nach Punkt 4:', a, ' nach Punkt 0:', b, a > b ? 'OK springt zurück' : 'FEHLER'); await br.close(); srv.close(); })();
