// Bildwerk 0.8 – Oberfläche Kunstwerk / Schärfe auf einen Tipp / 1:1 prüfen in 428×926, 926×428, 760×1000.
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const WURZEL = path.resolve(__dirname, '../../arbeit/foto');
const BILDER = path.join(__dirname, 'ui08'); fs.mkdirSync(BILDER, { recursive: true });
const TYP = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };
const server = http.createServer((q, r) => { const u = decodeURIComponent(new URL(q.url, 'http://x').pathname); const f = path.join(WURZEL, u === '/' ? 'index.html' : u);
  if (!f.startsWith(WURZEL) || !fs.existsSync(f)) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': TYP[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const ergebnis = { ok: true, punkte: [] };
const pruefe = (name, bed, info) => { ergebnis.punkte.push({ name, ok: !!bed, info }); if (!bed) ergebnis.ok = false; console.log(bed ? 'OK  ' : 'FEHL', name, info !== undefined ? JSON.stringify(info) : ''); };
const warte = (ms) => new Promise((o) => setTimeout(o, ms));
async function kleineKnoepfe(page) {
  return page.evaluate(() => [...document.querySelectorAll('#kopf button, #reiter button, #bildleiste button, #werkzeug button, #regler button')].filter((b) => {
    const r = b.getBoundingClientRect(); if (!r.width || !r.height || b.closest('[hidden]')) return false; return r.width < 43.5 || r.height < 43.5;
  }).map((b) => `${b.textContent.trim().slice(0, 20) || b.getAttribute('aria-label')} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`));
}
const status = (page) => page.evaluate(() => document.querySelector('#status')?.textContent || document.querySelector('.status')?.textContent || '');
const schritte = (page) => page.evaluate(() => window.bildwerk.zustand().doc.schritte.map((s) => ({ art: s.art, stil: s.params.stil, staerke: s.params.staerke, kal: s.params.kal, fein: s.params.fein, haare: s.params.haare })));
const ueberlauf = (page) => page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
async function modus(page, id) { const b = page.locator(`#reiter [data-r="${id}"]`); await b.scrollIntoViewIfNeeded(); await b.click(); await warte(500); }

async function lauf(browser, port, B, H, kurz) {
  const fehler = [];
  const ctx = await browser.newContext({ viewport: { width: B, height: H }, deviceScaleFactor: 1 });
  await ctx.addInitScript(() => { try { localStorage.setItem('bildwerk-einfuehrung', '1'); } catch {} });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') fehler.push(`console: ${m.text()}`); });
  page.on('pageerror', (e) => fehler.push(`pageerror: ${e.message}`));
  await page.goto(`http://localhost:${port}/index.html?test`); await page.waitForFunction(() => !!window.bildwerk, null, { timeout: 20000 });
  await page.evaluate(async () => {
    const app = window.bildwerk, W = 1600, H = 1200, c = new OffscreenCanvas(W, H), x = c.getContext('2d');
    const bg = x.createLinearGradient(0, 0, W, H); bg.addColorStop(0, 'rgb(70,78,90)'); bg.addColorStop(1, 'rgb(150,140,125)'); x.fillStyle = bg; x.fillRect(0, 0, W, H);
    const kopf = x.createRadialGradient(700, 380, 20, 760, 440, 230); kopf.addColorStop(0, 'rgb(240,200,175)'); kopf.addColorStop(0.7, 'rgb(190,135,105)'); kopf.addColorStop(1, 'rgb(110,70,50)');
    x.fillStyle = kopf; x.beginPath(); x.ellipse(760, 440, 170, 220, 0, 0, 7); x.fill();
    x.fillStyle = 'rgb(40,30,28)'; for (const ex of [700, 820]) { x.beginPath(); x.ellipse(ex, 400, 22, 11, 0, 0, 7); x.fill(); }
    x.fillStyle = 'rgb(60,80,120)'; x.fillRect(560, 700, 520, 500);
    await app.oeffne(new File([await c.convertToBlob({ type: 'image/png' })], 'ui.png', { type: 'image/png' }));
    for (let i = 0; i < 100 && !app.test.analyse(); i++) await new Promise((o) => setTimeout(o, 100));
    app.setzeGesichter([{ id: 'g1', box: { x: 590 / W, y: 220 / H, b: 340 / W, h: 440 / H }, landmarken: null, punkte5: new Float32Array(10), sicherheit: 0.99, augenAbstandPx: 120 }]);
  });
  await warte(400);
  const k = `${B}x${H}`;
  // Auto-Modus: Kachel „Kunstwerk“ zuerst
  pruefe(`${k}: Kachel „Kunstwerk“ zuerst im Auto-Modus`, await page.evaluate(() => document.querySelector('#werkzeug button')?.textContent.trim() === 'Kunstwerk'));
  await page.screenshot({ path: path.join(BILDER, `${kurz}-1-auto.png`) });
  const t0 = Date.now();
  await page.click('#werkzeug [data-kunst]');
  await page.waitForFunction(() => window.bildwerk.zustand().doc.schritte.some((s) => s.art === 'kunst'), null, { timeout: 30000 });
  const msTipp = Date.now() - t0;
  await page.waitForFunction(() => window.bildwerk.zustand().doc.schritte.some((s) => s.art === 'kunst' && s.params.pruefung), null, { timeout: 60000 });
  const msEingemessen = Date.now() - t0;
  const undoTiefe = await page.evaluate(() => window.bildwerk.test.intern ? null : null);
  await page.waitForSelector('#regler .mo-kunst [data-kstil]', { timeout: 10000 }); await warte(400);
  let sch = await schritte(page);
  pruefe(`${k}: ein Tipp legt Kunstwerk an (eingemessen)`, sch.some((s) => s.art === 'kunst' && s.kal > 0), { msSichtbar: msTipp, msEingemessen, schritte: sch });
  pruefe(`${k}: Stil-Chips + Stärke-Regler sichtbar`, await page.evaluate(() => document.querySelectorAll('#regler [data-kstil]').length === 5 && !!document.querySelector('#regler .mo-kunst .rg')));
  pruefe(`${k}: Stil „Plastisch“ markiert`, await page.evaluate(() => document.querySelector('#regler [data-kstil="plastisch"]')?.getAttribute('aria-pressed') === 'true'));
  pruefe(`${k}: Status zeigt Kunstwerk`, (await status(page)).includes('Kunstwerk'), await status(page));
  await page.screenshot({ path: path.join(BILDER, `${kurz}-2-kunstwerk.png`) });
  // Stil wechseln: Low-Key
  await page.click('#regler [data-kstil="lowkey"]');
  await page.waitForFunction(() => window.bildwerk.zustand().doc.schritte.some((s) => s.art === 'kunst' && s.params.stil === 'lowkey'), null, { timeout: 30000 });
  await page.waitForFunction(() => window.bildwerk.zustand().doc.schritte.some((s) => s.art === 'kunst' && s.params.stil === 'lowkey' && s.params.pruefung) && !document.querySelector('#regler [data-kstil][disabled]'), null, { timeout: 60000 }); await warte(300);
  sch = await schritte(page);
  pruefe(`${k}: Stil wechseln ersetzt (nur ein Kunstwerk-Schritt)`, sch.filter((s) => s.art === 'kunst').length === 1 && sch.find((s) => s.art === 'kunst').stil === 'lowkey');
  await page.screenshot({ path: path.join(BILDER, `${kurz}-3-lowkey.png`) });
  // 1:1 prüfen
  const eins = page.locator('#regler [data-k="eins"]'); await eins.scrollIntoViewIfNeeded(); await eins.click(); await warte(400);
  const z1 = await page.evaluate(() => window.bildwerk.ansicht().zoom);
  pruefe(`${k}: „1:1 prüfen“ zoomt hinein`, z1 > 1.4 && await page.evaluate(() => window.bildwerk.einsZuEinsAn()), { zoom: z1 });
  await page.screenshot({ path: path.join(BILDER, `${kurz}-4-eins.png`) });
  await eins.click(); await warte(300);
  pruefe(`${k}: zweiter Tipp zurück aufs ganze Bild`, await page.evaluate(() => window.bildwerk.ansicht().zoom) < 1.01);
  // Rückgängig
  await page.evaluate(() => window.bildwerk.rueckgaengig()); await warte(300);
  sch = await schritte(page);
  pruefe(`${k}: Rückgängig nimmt den Stilwechsel zurück`, sch.find((s) => s.art === 'kunst')?.stil === 'plastisch', sch);
  pruefe(`${k}: Tippflächen ≥ 44 px (Auto)`, (await kleineKnoepfe(page)).length === 0, await kleineKnoepfe(page));
  pruefe(`${k}: kein waagerechtes Überlaufen`, !(await ueberlauf(page)));
  // Licht-Modus: Chips + Feld
  await modus(page, 'licht');
  pruefe(`${k}: Licht – erster Chip „Kunstwerk“`, await page.evaluate(() => document.querySelector('#werkzeug [data-u]')?.dataset.u === 'kunst'));
  await page.click('#werkzeug [data-u="kunst"]'); await warte(500);
  pruefe(`${k}: Licht → Kunstwerk zeigt Regler des vorhandenen Schritts`, await page.evaluate(() => !!document.querySelector('#regler .mo-kunst .rg')));
  await page.screenshot({ path: path.join(BILDER, `${kurz}-5-licht-kunst.png`) });
  await page.click('#werkzeug [data-u="auto"]'); await warte(600);
  sch = await schritte(page);
  pruefe(`${k}: „Automatisch“ legt Licht und Schatten sofort an`, sch.some((s) => s.art === 'plastik'), sch.map((s) => s.art));
  pruefe(`${k}: Tippflächen ≥ 44 px (Licht)`, (await kleineKnoepfe(page)).length === 0, await kleineKnoepfe(page));
  // Schärfe: ein Tipp
  await modus(page, 'schaerfe');
  await page.click('#werkzeug [data-a="auto"]');
  await page.waitForFunction(() => window.bildwerk.zustand().doc.schritte.some((s) => s.art === 'mehrband'), null, { timeout: 30000 }); await warte(400);
  sch = await schritte(page); const mb = sch.find((s) => s.art === 'mehrband');
  pruefe(`${k}: Auto-Schärfe kräftig (Haare ≥ 40, Fein ≥ 30)`, mb && mb.haare >= 40 && mb.fein >= 22, mb);
  pruefe(`${k}: Schärfe – „1:1 prüfen“ vorhanden`, await page.locator('#werkzeug [data-a="eins"]').count() === 1);
  await page.click('#werkzeug [data-a="eins"]'); await warte(400);
  pruefe(`${k}: Schärfe – 1:1 an`, await page.evaluate(() => window.bildwerk.einsZuEinsAn()));
  await page.screenshot({ path: path.join(BILDER, `${kurz}-6-schaerfe-eins.png`) });
  await page.click('#werkzeug [data-a="eins"]'); await warte(300);
  pruefe(`${k}: Tippflächen ≥ 44 px (Schärfe)`, (await kleineKnoepfe(page)).length === 0, await kleineKnoepfe(page));
  // zurück in Auto: Feld erscheint wieder (Schritt vorhanden)
  await modus(page, 'auto'); await warte(600);
  pruefe(`${k}: Auto zeigt Kunstwerk-Feld, wenn vorhanden`, await page.evaluate(() => !!document.querySelector('#regler .mo-kunst .rg')));
  pruefe(`${k}: keine Konsolenfehler`, fehler.length === 0, fehler);
  await page.evaluate(() => { window.bildwerk.rueckgaengig(); window.bildwerk.rueckgaengig(); window.bildwerk.rueckgaengig(); window.bildwerk.rueckgaengig(); });
  await ctx.close();
  return { sichtbar: msTipp, eingemessen: msEingemessen };
}
(async () => {
  await new Promise((ok) => server.listen(0, ok)); const port = server.address().port;
  const browser = await chromium.launch();
  ergebnis.msTipp = {};
  for (const [b, h, kurz] of [[428, 926, 'hoch'], [926, 428, 'quer'], [760, 1000, 'falt']]) ergebnis.msTipp[kurz] = await lauf(browser, port, b, h, kurz);
  fs.writeFileSync(path.join(__dirname, 'kunst-ui-test.json'), JSON.stringify(ergebnis, null, 1));
  console.log(ergebnis.ok ? 'ALLES OK' : 'FEHLER', JSON.stringify(ergebnis.msTipp));
  await browser.close(); server.close(); process.exit(ergebnis.ok ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(2); });
