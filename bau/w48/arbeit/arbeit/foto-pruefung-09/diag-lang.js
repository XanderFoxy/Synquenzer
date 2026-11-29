// Grundlinie: lange Aufgaben ohne Masken (Software-GL) vs. mit einer Maske + Regler ziehen
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const WURZEL = path.resolve(__dirname, '../../arbeit/foto');
const PNG = fs.readFileSync(path.join(__dirname, 'masken-test.png')).toString('base64');
const TYP = { '.js': 'text/javascript', '.html': 'text/html' };
const server = http.createServer((q, r) => { const u = decodeURIComponent(new URL(q.url, 'http://x').pathname); const f = path.join(WURZEL, u === '/' ? 'index.html' : u);
  if (!fs.existsSync(f)) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise((o) => server.listen(0, o)); const port = server.address().port;
  const browser = await chromium.launch(); const ctx = await browser.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1 });
  await ctx.addInitScript(() => { try { localStorage.setItem('bildwerk-einfuehrung', '1'); } catch {} });
  const page = await ctx.newPage();
  await page.goto(`http://localhost:${port}/index.html?test`); await page.waitForFunction(() => !!window.bildwerk);
  const r = await page.evaluate(async ({ png }) => {
    const app = window.bildwerk; const bin = atob(png), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    await app.oeffne(new File([u8], 'm.png', { type: 'image/png' })); for (let i = 0; i < 100 && !app.test.analyse(); i++) await new Promise((o) => setTimeout(o, 100));
    await new Promise((o) => setTimeout(o, 3000));
    const n0 = app.test.langeAufgaben.length;
    // 20 Regler-Schritte global (Belichtung)
    for (let i = 0; i < 20; i++) { app.aendere((d) => { let s = d.schritte.find((x) => x.art === 'regler'); if (!s) { s = { id: 'r1', art: 'regler', stufe: 40, an: true, deckkraft: 1, params: { belichtung: 0 } }; d.schritte.push(s); } s.params.belichtung = i * 0.02; s.params.lichter = -i; return d; }); await new Promise((o) => setTimeout(o, 60)); }
    await new Promise((o) => setTimeout(o, 1000));
    const ohne = app.test.langeAufgaben.slice(n0).map(Math.round);
    return { ohne };
  }, { png: PNG });
  console.log(JSON.stringify(r));
  await browser.close(); server.close();
})();
