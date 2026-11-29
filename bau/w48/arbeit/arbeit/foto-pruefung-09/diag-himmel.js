// Diagnose: wirkt die Himmel-Maske im Bild? Pixel im Himmel mit/ohne Masken-Schritt
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const WURZEL = path.resolve(__dirname, '../../arbeit/foto');
const DATEN = JSON.parse(fs.readFileSync(path.join(__dirname, 'masken-test-daten.json'), 'utf8'));
const PNG = fs.readFileSync(path.join(__dirname, 'masken-test.png')).toString('base64');
const TYP = { '.js': 'text/javascript', '.html': 'text/html' };
const server = http.createServer((q, r) => { const u = decodeURIComponent(new URL(q.url, 'http://x').pathname); const f = path.join(WURZEL, u === '/' ? 'index.html' : u);
  if (!fs.existsSync(f)) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise((o) => server.listen(0, o)); const port = server.address().port;
  const browser = await chromium.launch(); const ctx = await browser.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1 });
  await ctx.addInitScript(() => { try { localStorage.setItem('bildwerk-einfuehrung', '1'); } catch {} });
  const page = await ctx.newPage(); const fehler = []; page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') fehler.push(m.text()); });
  await page.goto(`http://localhost:${port}/index.html?test`); await page.waitForFunction(() => !!window.bildwerk);
  const r = await page.evaluate(async ({ png }) => {
    const app = window.bildwerk; const bin = atob(png), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    await app.oeffne(new File([u8], 'm.png', { type: 'image/png' })); for (let i = 0; i < 100 && !app.test.analyse(); i++) await new Promise((o) => setTimeout(o, 100));
    app.wechsleReiter('auswahl'); await new Promise((o) => setTimeout(o, 800));
    document.querySelector('#regler [data-wz="himmel"]').click();
    for (let i = 0; i < 100 && !app.zustand().doc.schritte.some((s) => s.maske?.v === 2); i++) await new Promise((o) => setTimeout(o, 100));
    await new Promise((o) => setTimeout(o, 1600));
    const c = app.bildflaeche.querySelector('canvas'), s = app.zustand().doc.schritte.find((x) => x.maske?.v === 2);
    const lies = async () => { await new Promise((o) => requestAnimationFrame(() => requestAnimationFrame(o))); const px = await app.test.lesePixel(200, 220, 1, 1); return Array.from(px.slice(0, 3)); };
    const mit = await lies();
    app.aendere((d) => { d.schritte.find((x) => x.id === s.id).an = false; return d; }); const ohne = await lies();
    return { mit, ohne, schritt: { regler: s.params.regler, rid: s.maske.rasterId, hat: app.pipeline.hatRaster(s.maske.rasterId) }, canvas: [c?.width, c?.height] };
  }, { png: PNG });
  console.log(JSON.stringify(r), fehler.slice(0, 5));
  await browser.close(); server.close();
})();
