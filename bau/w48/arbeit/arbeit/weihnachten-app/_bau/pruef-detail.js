// Einzelprüfung: was ragt in #gedichte heraus, was sind die leeren Links in #lieder/stille-nacht
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const APP = path.resolve(__dirname, '..');
const srv = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; const f = path.join(APP, p); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' }[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise((r) => srv.listen(0, r)); const B = 'http://127.0.0.1:' + srv.address().port + '/';
  const br = await chromium.launch();
  const pg = await (await br.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1, serviceWorkers: 'block' })).newPage();
  await pg.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await pg.clock.setFixedTime(new Date('2026-11-29T10:00:00+01:00'));
  await pg.goto(B + '#gedichte'); await pg.waitForTimeout(1200);
  console.log(await pg.evaluate(() => { const W = innerWidth; return [...document.querySelectorAll('body *')].filter((e) => { const b = e.getBoundingClientRect(); return b.right > W + 1 && b.width > 0 && !e.closest('.schnee'); }).slice(0, 8).map((e) => e.tagName + '.' + [...e.classList].join('.') + ' r=' + Math.round(e.getBoundingClientRect().right) + ' w=' + Math.round(e.getBoundingClientRect().width) + ' ' + (e.textContent || '').trim().slice(0, 40)); }));
  await pg.goto(B + '#lieder/stille-nacht'); await pg.waitForTimeout(1200);
  console.log(await pg.evaluate(() => [...document.querySelectorAll('section.ansicht:not([hidden]) a')].filter((e) => { const b = e.getBoundingClientRect(); return b.height > 0 && b.height < 30 && !e.textContent.trim(); }).map((e) => e.outerHTML.slice(0, 220) + ' | parent ' + e.parentNode.className)));
  await br.close(); srv.close();
})();
