// Kurzer Prüflauf: node _bau/test.js  (Prüfbilder nach _bau/bilder/, nur zur Kontrolle)
'use strict';
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');
const APP = path.resolve(__dirname, '..');
const BILDER = path.join(__dirname, 'bilder');
fs.mkdirSync(BILDER, { recursive: true });
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.musicxml': 'application/xml' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(APP, p);
  if (!f.startsWith(APP) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('nicht da'); }
  res.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
});
const fehler = []; const ok = [];
function pruef(bed, text) { (bed ? ok : fehler).push(text); if (!bed) console.log('FEHLER:', text); }

(async () => {
  await new Promise((r) => server.listen(0, r));
  const BASIS = 'http://127.0.0.1:' + server.address().port + '/';
  const browser = await chromium.launch();
  async function seite(vp, iso) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: true, serviceWorkers: 'block' });
    const page = await ctx.newPage();
    const log = [];
    page.on('console', (m) => { if (m.type() === 'error') log.push(m.text()); });
    page.on('pageerror', (e) => log.push('pageerror: ' + e.message));
    page.on('response', (r) => { if (r.status() >= 400) log.push('HTTP ' + r.status() + ' ' + r.url()); });
    // Fremde Bilder (Wikimedia) sind in der Prüfumgebung gesperrt: durch ein Mini-Bild ersetzen
    await page.route(/wikimedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="4" height="3"/>' }));
    await page.clock.setFixedTime(new Date(iso));
    return { ctx, page, log };
  }
  const VPS = [{ width: 428, height: 926 }, { width: 926, height: 428 }, { width: 760, height: 1000 }];
  // 1) Kerzen nach Datum (Berlin-Zeit; 00:30 Uhr deutsche Zeit = Vortag in UTC)
  const FAELLE = [
    ['2026-11-28T12:00:00+01:00', 0, 'Bald ist Advent'],
    ['2026-11-29T00:30:00+01:00', 1, 'Erster Advent'],
    ['2026-12-01T09:00:00+01:00', 1, 'Adventszeit'],
    ['2026-12-06T09:00:00+01:00', 2, 'Zweiter Advent'],
    ['2026-12-13T09:00:00+01:00', 3, 'Dritter Advent'],
    ['2026-12-20T09:00:00+01:00', 4, 'Vierter Advent'],
    ['2026-12-23T23:30:00+01:00', 4, 'Adventszeit'],
    ['2026-12-24T09:00:00+01:00', 4, 'Frohe Weihnachten'],
    ['2027-01-06T20:00:00+01:00', 4, 'Frohe Weihnachten'],
    ['2027-01-10T09:00:00+01:00', 0, 'Ein neues Jahr'],
    ['2027-11-28T09:00:00+01:00', 1, 'Erster Advent'],
    ['2027-12-19T09:00:00+01:00', 4, 'Vierter Advent'],
    ['2028-12-24T09:00:00+01:00', 4, 'Frohe Weihnachten'],
  ];
  for (const [iso, n, titel] of FAELLE) {
    const { ctx, page, log } = await seite(VPS[0], iso);
    await page.goto(BASIS);
    await page.waitForSelector('#kranz svg');
    const brennt = await page.$$eval('#kranz .kerze.brennt', (e) => e.length);
    const t = await page.textContent('#k-titel');
    const cd = await page.textContent('#k-countdown');
    pruef(brennt === n, iso + ': ' + brennt + ' brennende Kerzen (soll ' + n + ')');
    pruef(t.trim() === titel, iso + ': Titel „' + t.trim() + '“ (soll „' + titel + '“) · ' + cd.replace(/\s+/g, ' ').trim());
    pruef(!log.length, iso + ': keine Konsolenfehler ' + log.join(' | '));
    if (iso.startsWith('2026-11-29') || iso.startsWith('2026-12-24')) await page.screenshot({ path: path.join(BILDER, 'kranz-' + iso.slice(0, 10) + '.png') });
    await ctx.close();
  }
  // 2) Je Gerät: Start, Kerze antippen, Kalender (01.12.: Tür 1 auf, Tür 2 zu), Bereiche
  for (const vp of VPS) {
    const name = vp.width + 'x' + vp.height;
    const { ctx, page, log } = await seite(vp, '2026-12-01T08:00:00+01:00');
    await page.goto(BASIS);
    await page.waitForSelector('#kranz svg');
    await page.screenshot({ path: path.join(BILDER, name + '-start.png') });
    const breit = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    pruef(breit <= 0, name + ': kein seitliches Scrollen (' + breit + ')');
    await page.tap('#kranz .kerze.brennt > rect', { force: true });
    await page.waitForTimeout(200);
    pruef(await page.$('#kranz .kerze.glimmt') !== null, name + ': brennende Kerze glimmt beim Antippen');
    await page.tap('#kranz .kerze[data-i="2"] > rect', { force: true });
    await page.waitForTimeout(300);
    pruef((await page.textContent('#toast')).includes('13. Dezember'), name + ': aus-Kerze sagt Datum: ' + await page.textContent('#toast'));
    // Tab-Größen
    const tabs = await page.$$eval('.tabs a', (as) => as.map((a) => { const r = a.getBoundingClientRect(); return [r.width, r.height]; }));
    pruef(tabs.every(([w, h]) => w >= 44 && h >= 44), name + ': Tabs ≥ 44 px ' + JSON.stringify(tabs.map((t) => t.map(Math.round))));
    // Heutiges Türchen → Kalender, Tür 1 öffnet
    await page.tap('#k-heute');
    await page.waitForSelector('#blatt:not([hidden])', { timeout: 4000 });
    pruef(await page.$eval('.tuer[data-tag="1"]', (e) => e.classList.contains('offen')), name + ': Türchen 1 ist offen');
    pruef((await page.textContent('#blatt-titel')).includes('Adventskalender'), name + ': Türchen-1-Inhalt: ' + await page.textContent('#blatt-titel'));
    await page.screenshot({ path: path.join(BILDER, name + '-tuer1.png') });
    await page.tap('.blatt-zu');
    await page.waitForTimeout(150);
    await page.tap('.tuer[data-tag="2"]');
    await page.waitForTimeout(300);
    pruef(await page.$eval('.tuer[data-tag="2"]', (e) => !e.classList.contains('offen')), name + ': Türchen 2 bleibt zu');
    pruef((await page.textContent('#toast')).includes('2. Dezember'), name + ': Türchen 2 sagt: ' + await page.textContent('#toast'));
    const tueren = await page.$$eval('.tuer', (ts) => ts.map((t) => { const r = t.getBoundingClientRect(); return Math.min(r.width, r.height); }));
    pruef(Math.min(...tueren) >= 44, name + ': Türchen ≥ 44 px (kleinste ' + Math.round(Math.min(...tueren)) + ')');
    await page.waitForTimeout(3600);
    await page.screenshot({ path: path.join(BILDER, name + '-kalender.png'), fullPage: vp.width < 500 });
    // gemerkt nach Neuladen?
    await page.reload(); await page.waitForSelector('.tuer');
    pruef(await page.$eval('.tuer[data-tag="1"]', (e) => e.classList.contains('offen')), name + ': Türchen 1 nach Neuladen noch offen');
    // Bereiche durchtippen
    for (const [tab, detail] of [['welt', '.raster a.karte'], ['lieder', '.raster a.karte'], ['rezepte', '.raster a.karte'], ['gedichte', '.raster a.karte']]) {
      await page.tap('.tabs a[data-tab="' + tab + '"]');
      await page.waitForSelector('#v-' + tab + ' ' + detail);
      if (vp.width === 428 && tab === 'welt') await page.screenshot({ path: path.join(BILDER, name + '-welt.png') });
      await page.tap('#v-' + tab + ' ' + detail);
      await page.waitForSelector('#v-' + tab + ' .detail');
      const h2 = await page.textContent('#v-' + tab + ' .detail h2');
      pruef(!!h2, name + ': ' + tab + '-Detail „' + h2 + '“');
      if (vp.width === 428) await page.screenshot({ path: path.join(BILDER, name + '-' + tab + '-detail.png') });
      await page.tap('#v-' + tab + ' [data-zurueck]');
      await page.waitForSelector('#v-' + tab + ' .raster');
    }
    // Ursprung + Verweis aus Tür (Gedicht) an Tag 2 prüfen wir unten
    pruef(!log.length, name + ': keine Konsolenfehler ' + log.join(' | '));
    await ctx.close();
  }
  // 3) Am 29.11.2026: Türchen 1 noch zu; Tür 2 am 02.12. → Gedicht-Verweis springt richtig; Spieluhr startet
  {
    const { ctx, page, log } = await seite(VPS[0], '2026-11-29T10:00:00+01:00');
    await page.goto(BASIS + '#kalender'); await page.waitForSelector('.tuer');
    await page.tap('.tuer[data-tag="1"]'); await page.waitForTimeout(300);
    pruef(await page.$eval('.tuer[data-tag="1"]', (e) => !e.classList.contains('offen')), '29.11.: Türchen 1 noch zu · ' + await page.textContent('#toast'));
    await ctx.close();
    const s2 = await seite(VPS[0], '2026-12-02T10:00:00+01:00');
    await s2.page.goto(BASIS + '#kalender'); await s2.page.waitForSelector('.tuer');
    await s2.page.tap('.tuer[data-tag="2"]'); await s2.page.waitForSelector('#blatt:not([hidden]) [data-verweis]');
    await s2.page.waitForTimeout(300);
    const txt = await s2.page.textContent('[data-verweis]');
    await s2.page.tap('[data-verweis]'); await s2.page.waitForSelector('#v-gedichte .detail h2');
    pruef((await s2.page.textContent('#v-gedichte .detail h2')) === 'Advent', '02.12.: Verweis „' + txt + '“ führt zum Gedicht');
    await s2.page.goto(BASIS + '#lieder/stille-nacht'); await s2.page.waitForSelector('[data-noten]');
    await s2.page.tap('[data-noten]'); await s2.page.waitForTimeout(500);
    const lt = await s2.page.textContent('.liedtext');
    pruef(/Stille Nacht/.test(lt), 'Spieluhr: Liedtext „' + lt.slice(0, 40) + '…“');
    await s2.page.goto(BASIS + '#welt/ursprung/adventskranz'); await s2.page.waitForSelector('#v-welt .detail h2');
    pruef(!s2.log.length && !log.length, 'keine Konsolenfehler (29.11./02.12.) ' + s2.log.concat(log).join(' | '));
    await s2.ctx.close();
  }
  // 4) Offline: Service Worker installiert, dann ohne Netz neu laden
  {
    const ctx = await browser.newContext({ viewport: VPS[0], deviceScaleFactor: 1, hasTouch: true });
    const page = await ctx.newPage(); const log = [];
    page.on('pageerror', (e) => log.push(e.message));
    await page.goto(BASIS);
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.reload(); await page.waitForSelector('#kranz svg');
    const kontrolliert = await page.evaluate(() => !!navigator.serviceWorker.controller);
    await ctx.setOffline(true);
    await page.reload(); await page.waitForSelector('#kranz svg', { timeout: 5000 });
    await page.tap('.tabs a[data-tab="kalender"]'); await page.waitForSelector('.tuer', { timeout: 5000 });
    pruef(kontrolliert && !log.length, 'Offline: Start + Kalender laden ohne Netz (SW aktiv: ' + kontrolliert + ')');
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log('\nOK ' + ok.length + ' · FEHLER ' + fehler.length);
  ok.forEach((t) => console.log('  ok  ' + t));
  fs.writeFileSync(path.join(__dirname, 'test-ergebnis.txt'), 'OK ' + ok.length + ' FEHLER ' + fehler.length + '\n' + fehler.join('\n') + '\n---\n' + ok.join('\n'));
  process.exit(fehler.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
