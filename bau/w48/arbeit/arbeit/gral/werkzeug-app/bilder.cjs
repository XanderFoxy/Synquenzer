// Prüfbilder nur für die Entwicklung: node bilder.cjs <app> <ordner> <breite> <hoehe> <hash> <selektor-zum-scrollen> <name>
const { chromium } = require('playwright');
const http = require('http'); const fs = require('fs'); const path = require('path');
const APP = path.resolve(process.argv[2]);
const server = http.createServer((req, res) => { const u = new URL(req.url, 'http://x'); let rel = decodeURIComponent(u.pathname.replace('/g/', '')) || 'index.html'; const d = path.join(APP, rel); if (!fs.existsSync(d) || fs.statSync(d).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, {'Content-Type': d.endsWith('.js') ? 'text/javascript' : d.endsWith('.css') ? 'text/css' : d.endsWith('.json') ? 'application/json' : d.endsWith('.html') ? 'text/html' : 'image/svg+xml'}); fs.createReadStream(d).pipe(res); });
(async () => {
  await new Promise((r) => server.listen(18797, '127.0.0.1', r));
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: +process.argv[4], height: +process.argv[5] }, deviceScaleFactor: 1, serviceWorkers: 'block' });
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  const p = await ctx.newPage();
  await p.goto('http://127.0.0.1:18797/g/' + process.argv[6]);
  await p.waitForSelector('main > :not(.laden)'); await p.waitForTimeout(500);
  const sel = process.argv[7];
  if (sel && sel !== '-') { await p.locator(sel).first().scrollIntoViewIfNeeded(); await p.evaluate((s) => { const e = document.querySelector(s); if (e) scrollTo(0, e.getBoundingClientRect().top + scrollY - 8); }, sel); await p.waitForTimeout(200); }
  await p.screenshot({ path: path.join(process.argv[3], process.argv[8] + '.png') });
  await b.close(); server.close();
})();
