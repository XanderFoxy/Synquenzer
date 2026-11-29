// Sucht Elemente, die über den Rand ragen (Querscrollen). Aufruf: node dbg_breit.cjs <app> <hash> <breite> <hoehe>
const { chromium } = require('playwright');
const http = require('http'); const fs = require('fs'); const path = require('path');
const APP = path.resolve(process.argv[2]);
const server = http.createServer((req, res) => { const u = new URL(req.url, 'http://x'); let rel = decodeURIComponent(u.pathname.replace('/g/', '')) || 'index.html'; const d = path.join(APP, rel); if (!fs.existsSync(d) || fs.statSync(d).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, {'Content-Type': d.endsWith('.js') ? 'text/javascript' : d.endsWith('.css') ? 'text/css' : d.endsWith('.json') ? 'application/json' : d.endsWith('.html') ? 'text/html' : 'image/svg+xml'}); fs.createReadStream(d).pipe(res); });
(async () => {
  await new Promise((r) => server.listen(18798, '127.0.0.1', r));
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: +process.argv[4], height: +process.argv[5] }, serviceWorkers: 'block' });
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  const p = await ctx.newPage();
  await p.goto('http://127.0.0.1:18798/g/' + process.argv[3]);
  await p.waitForSelector('.karten'); await p.waitForTimeout(400); await p.evaluate(() => document.querySelectorAll('.karte').forEach((k) => { k.style.contentVisibility = 'visible'; }));
  console.log(JSON.stringify(await p.evaluate(() => {
    const W = innerWidth; const aus = [];
    document.querySelectorAll('body *').forEach((el) => { const r = el.getBoundingClientRect(); if (r.right > W + 1 && r.width) aus.push(el.tagName + '.' + el.className + ' r=' + Math.round(r.right) + ' w=' + Math.round(r.width) + ' "' + (el.textContent || '').slice(0, 40) + '"'); });
    const sw0 = document.documentElement.scrollWidth;
    const karten = [...document.querySelectorAll('main > *, .essenz *, body > *')];
    karten.forEach((k, i) => { if (!k.id) k.id = 'dbg' + i; });
    const schuld = [];
    for (const k of karten) { const d = k.style.display; k.style.display = 'none'; const s = document.documentElement.scrollWidth; k.style.display = d; if (s < sw0) schuld.push(k.id + ' ' + k.tagName + '.' + k.className + ' -> ' + s); }
    const kinder = [];
    if (schuld.length) {
      const k = document.getElementById(schuld[0].split(' ')[0]);
      k.querySelectorAll('*').forEach((el) => { if (el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflowX === 'visible') kinder.push(el.tagName + '.' + el.className + ' sw=' + el.scrollWidth + ' cw=' + el.clientWidth + ' "' + el.textContent.slice(0, 50) + '"'); });
    }
    return { sw: sw0, W, aus: aus.slice(0, 12), schuld, kinder: kinder.slice(0, 10) };
  }), null, 1));
  await b.close(); server.close();
})();
