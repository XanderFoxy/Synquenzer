const { chromium } = require('playwright');
const http = require('http'); const fs = require('fs'); const path = require('path');
const APP = process.argv[2];
const server = http.createServer((req, res) => { const u = new URL(req.url, 'http://x'); let rel = decodeURIComponent(u.pathname.replace('/g/', '')) || 'index.html'; const d = path.join(APP, rel); if (!fs.existsSync(d) || fs.statSync(d).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, {'Content-Type': d.endsWith('.js') ? 'text/javascript' : d.endsWith('.css') ? 'text/css' : d.endsWith('.json') ? 'application/json' : d.endsWith('.html') ? 'text/html' : 'image/svg+xml'}); fs.createReadStream(d).pipe(res); });
(async () => {
  await new Promise((r) => server.listen(18799, '127.0.0.1', r));
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, serviceWorkers: 'block' });
  const p = await ctx.newPage();
  await p.goto('http://127.0.0.1:18799/g/#/b/musik-hardware/taschenstudio-sequencer');
  await p.waitForSelector('.karte.ziel'); await p.waitForTimeout(500);
  const s = p.locator('.karte.ziel details.klapp summary', { hasText: 'Quellen' });
  await s.scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
  console.log(JSON.stringify(await p.evaluate(() => {
    const s = [...document.querySelectorAll('.karte.ziel details.klapp summary')].find(x => x.textContent.includes('Quellen'));
    const r = s.getBoundingClientRect(); const el = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return { r: [r.x, r.y, r.width, r.height], hit: el && (el.className || el.tagName), hitText: el && el.textContent.slice(0, 60), scrollY, h: document.documentElement.scrollHeight };
  })));
  await p.screenshot({ path: process.argv[3] });
  await b.close(); server.close();
})();
