// Messung: Longtasks unter 4x Drossel – Kurztexte laden vs. Suche tippen
const { chromium } = require('playwright');
const http = require('http'); const fs = require('fs'); const path = require('path');
const W = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const T = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(W, p); if (!fs.existsSync(f)) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise((r) => srv.listen(8793, r));
  const br = await chromium.launch();
  for (let lauf = 0; lauf < 3; lauf++) {
    const ctx = await br.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1, hasTouch: true });
    await ctx.addInitScript(() => { window.__lt = []; try { new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__lt.push(Math.round(e.duration)))).observe({ type: 'longtask', buffered: true }); } catch (e) {} });
    const pg = await ctx.newPage();
    const cdp = await ctx.newCDPSession(pg);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await pg.goto('http://localhost:8793/'); await pg.waitForSelector('.karte');
    const start = await pg.evaluate(() => window.__lt.slice()); await pg.evaluate(() => { window.__lt = []; });
    await pg.waitForTimeout(2500);
    const leer = await pg.evaluate(() => window.__lt.slice()); await pg.evaluate(() => { window.__lt = []; });
    await pg.locator('#suche').type('rei', { delay: 120 }); await pg.waitForTimeout(600);
    const tippen = await pg.evaluate(() => window.__lt.slice());
    console.log(`Lauf ${lauf}: Start ${JSON.stringify(start)} | danach im Leerlauf (Kurztexte) ${JSON.stringify(leer)} | Suche tippen ${JSON.stringify(tippen)}`);
    await ctx.close();
  }
  await br.close(); srv.close();
})();
