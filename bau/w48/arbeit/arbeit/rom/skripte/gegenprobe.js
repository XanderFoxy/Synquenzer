// Gegenprobe Rom (Unterbrechung, Doppeltipp, Zurück nach Seiten-Wegwurf, Ruckler bei 4× gedrosselter CPU): node skripte/gegenprobe.js
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');
const WURZEL = process.argv[2] ? path.resolve(process.argv[2]) : path.join(__dirname, '..');
const PORT = 8781;
const TYPEN = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(WURZEL, p);
  if (!f.startsWith(WURZEL) || !fs.existsSync(f)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPEN[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
const erg = [];
const ok = (b, t) => { console.log((b ? '  ok   ' : '  FEHLT ') + t); erg.push([b, t]); };
const versteckt = (page, an) => page.evaluate((an) => {
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (an ? 'hidden' : 'visible') });
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => an });
  document.dispatchEvent(new Event('visibilitychange'));
  if (an) window.dispatchEvent(new Event('pagehide')); else window.dispatchEvent(new Event('pageshow'));
}, an);

(async () => {
  await new Promise((r) => server.listen(PORT, r));
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 428, height: 926 }, hasTouch: true });
  await ctx.route('https://**', (r) => r.abort());
  const page = await ctx.newPage();
  const konsole = [];
  page.on('console', (m) => { if (m.type() === 'error') konsole.push(m.text()); });
  page.on('pageerror', (e) => konsole.push('pageerror: ' + e.message));
  await page.addInitScript(() => {
    window.__lt = [];
    try { new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__lt.push(Math.round(e.duration)))).observe({ type: 'longtask', buffered: true }); } catch (e) {}
  });
  await page.goto(`http://localhost:${PORT}/#/quiz/1`);
  await page.waitForSelector('.antwort');
  const nr = async () => (await page.locator('.quiz-kopf span').first().textContent());
  const punkte = async () => (await page.locator('.quiz-punkte').textContent());

  // 1) Doppeltipp auf Antwort (zwei verschiedene Antworten schnell)
  await page.waitForTimeout(500);
  const btns = page.locator('.antwort');
  const b0 = await btns.nth(0).boundingBox(), b1 = await btns.nth(1).boundingBox();
  await page.touchscreen.tap(b0.x + 30, b0.y + 15); await page.touchscreen.tap(b1.x + 30, b1.y + 15);
  ok((await page.locator('.antwort.gewaehlt').count()) === 1, 'Quiz Doppeltipp: nur eine Antwort gewählt');
  // 2) Weiter doppelt tippen: darf auf neuer Frage keine Antwort auslösen
  await page.locator('[data-q="weiter"]').tap();
  const w = await page.locator('.antwort').first().boundingBox();
  await page.touchscreen.tap(w.x + 20, w.y + 10);
  ok((await page.locator('.antwort.gewaehlt').count()) === 0 && (await nr()).includes('Frage 2'), 'Quiz: Tipp direkt nach Weiter löst keine Antwort aus (' + (await nr()) + ')');
  // 3) Unterbrechung in der Antwort-Phase: Countdown hält, nach Rückkehr bleibt angehalten, Weiter geht
  await page.waitForTimeout(500);
  await page.locator('.antwort').nth(2).tap();
  await page.waitForTimeout(200);
  await versteckt(page, true);
  await page.waitForTimeout(3000);
  await versteckt(page, false);
  ok((await nr()).includes('Frage 2') && (await page.locator('.auto-leiste.angehalten').count()) === 1, 'Quiz: hidden hält Countdown an, bleibt nach Rückkehr bei Frage 2');
  const p2 = await punkte();
  // 4) Reload (Seiten-Wegwurf) in Antwort-Phase -> nächste Frage, gleicher Stand
  await page.reload(); await page.waitForSelector('.antwort');
  ok((await nr()).includes('Frage 3') && (await punkte()) === p2, `Quiz Reload nach Antwort: ${await nr()} / ${await punkte()} (vorher ${p2})`);
  // 5) Reload in der Frage-Phase (noch nicht beantwortet) -> dieselbe Frage
  const frageText = await page.locator('.frage-karte h2').textContent();
  await page.reload(); await page.waitForSelector('.antwort');
  ok((await nr()).includes('Frage 3') && (await page.locator('.frage-karte h2').textContent()) === frageText, 'Quiz Reload in Frage-Phase: dieselbe Frage');
  // 6) Longtask beim Tippen einer Antwort unter 4x Drossel
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.evaluate(() => { window.__lt = []; });
  await page.waitForTimeout(600);
  await page.locator('.antwort').nth(0).tap();
  await page.waitForTimeout(400);
  const lt1 = await page.evaluate(() => window.__lt.slice());
  ok(lt1.every((d) => d <= 50), 'Quiz Antwort-Tipp 4x: Longtasks ' + JSON.stringify(lt1));
  await page.evaluate(() => { window.__lt = []; });
  await page.locator('[data-q="weiter"]').tap();
  await page.waitForTimeout(400);
  const lt2 = await page.evaluate(() => window.__lt.slice());
  ok(lt2.every((d) => d <= 50), 'Quiz Weiter-Tipp 4x: Longtasks ' + JSON.stringify(lt2));
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });

  // 7) Zeitreise: Ziehen, dann Unterbrechung ohne pointerup -> danach wieder ziehbar?
  await page.evaluate(() => { location.hash = '#/zeitreise'; });
  await page.waitForSelector('.zr-karte');
  await page.waitForTimeout(500);
  const ids0 = await page.$$eval('.zr-karte', (l) => l.map((k) => k.dataset.id));
  const g = await page.locator('.zr-griff').first().boundingBox();
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: g.x + g.width / 2, y: g.y + g.height / 2, id: 1 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: g.x + g.width / 2, y: g.y + g.height / 2 + 60, id: 1 }] });
  await page.waitForTimeout(100);
  const ziehtMitten = await page.locator('.zr-karte.zieht').count();
  // Unterbrechung: kein touchEnd (Anruf); nur visibilitychange
  await versteckt(page, true); await page.waitForTimeout(300); await versteckt(page, false);
  const haengt = await page.locator('.zr-karte.zieht').count();
  ok(ziehtMitten === 1 && haengt === 0, `Zeitreise: nach Unterbrechung mitten im Ziehen hängt keine Karte (zieht vorher ${ziehtMitten}, danach ${haengt})`);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] }).catch(() => {});
  await page.waitForTimeout(200);
  // zweiter Zug muss funktionieren
  const ids1 = await page.$$eval('.zr-karte', (l) => l.map((k) => k.dataset.id));
  const g2 = await page.locator('.zr-griff').nth(0).boundingBox();
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: g2.x + g2.width / 2, y: g2.y + g2.height / 2, id: 2 }] });
  for (let s = 1; s <= 8; s++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: g2.x + g2.width / 2, y: g2.y + g2.height / 2 + s * 25, id: 2 }] }); await page.waitForTimeout(20); }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await page.waitForTimeout(300);
  const ids2 = await page.$$eval('.zr-karte', (l) => l.map((k) => k.dataset.id));
  ok(JSON.stringify(ids2) !== JSON.stringify(ids1), 'Zeitreise: nach Unterbrechung wieder ziehbar');
  // 8) Reload mitten in Zeitreise -> Reihenfolge bleibt?
  await page.reload(); await page.waitForSelector('.zr-karte');
  const ids3 = await page.$$eval('.zr-karte', (l) => l.map((k) => k.dataset.id));
  ok(JSON.stringify(ids3) === JSON.stringify(ids2), 'Zeitreise: nach Seiten-Wegwurf dieselbe Runde in derselben Reihenfolge');
  // 9) Prüfen-Doppeltipp: zählt Runde nur einmal
  await page.waitForTimeout(500);
  const r0 = await page.evaluate(() => ((JSON.parse(localStorage.getItem('roma-v1')) || {}).zr || {}).runden || 0);
  { const pb = await page.locator('#zr-pruefen').boundingBox(); await page.touchscreen.tap(pb.x + 20, pb.y + 10); await page.touchscreen.tap(pb.x + 20, pb.y + 10); }
  await page.locator('#zr-ergebnis').waitFor();
  const r1 = await page.evaluate(() => ((JSON.parse(localStorage.getItem('roma-v1')) || {}).zr || {}).runden || 0);
  ok(r1 === r0 + 1, `Zeitreise: Prüfen zählt einmal (${r0}->${r1})`);
  // Unterbrechung im Countdown -> keine neue Runde von selbst nach Rückkehr
  await versteckt(page, true); await page.waitForTimeout(7000); await versteckt(page, false);
  ok((await page.locator('#zr-ergebnis').count()) === 1, 'Zeitreise: im Hintergrund keine neue Runde');
  // neue Runde Knopf
  await page.locator('[data-aktion="neu"]').first().tap();
  await page.waitForTimeout(400);
  ok((await page.locator('#zr-pruefen').count()) === 1, 'Zeitreise: Neue Runde per Knopf');

  // 10) Karteikarten: schnelles Mehrfachtippen auf Karte
  await page.evaluate(() => { location.hash = '#/karten/daten'; });
  await page.waitForSelector('#kkarte');
  await page.locator('#kkarte').tap();
  ok(await page.locator('#kkarte.offen').count() === 1, 'Karten: erster Tipp dreht sofort');
  { const kb = await page.locator('#kkarte').boundingBox(); await page.touchscreen.tap(kb.x + 40, kb.y + 40); }
  ok(await page.locator('#kkarte.offen').count() === 1, 'Karten: Doppeltipp dreht nicht zurück');
  await page.waitForTimeout(400);
  const vor = await page.locator('.kk-zaehler span').last().textContent();
  { const gb = await page.locator('[data-kk="gewusst"]').boundingBox(); await page.touchscreen.tap(gb.x + 20, gb.y + 10); await page.touchscreen.tap(gb.x + 20, gb.y + 10); }
  await page.waitForTimeout(500);
  const nach = await page.locator('.kk-zaehler span').last().textContent();
  ok(parseInt(nach) === parseInt(vor) + 1, `Karten: Doppeltipp Gewusst zählt einmal (${vor} -> ${nach})`);

  ok(konsole.length === 0, 'Konsole: ' + JSON.stringify(konsole.slice(0, 5)));
  await browser.close(); server.close();
  const f = erg.filter((e) => !e[0]);
  console.log(f.length ? `\n${f.length} FEHLT` : '\nAlles ok');
})().catch((e) => { console.error(e); process.exit(1); });
