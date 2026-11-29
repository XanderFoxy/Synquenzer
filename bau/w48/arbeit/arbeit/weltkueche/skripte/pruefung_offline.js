// Gegenprüfung: Suche (Sonderfälle), Filter + Suche, Kochmodus (Tasten, Wischen, Timer, Direktlink),
// Offline mit Service Worker (auf localhost von Hand angemeldet, weil die App ihn nur unter https anmeldet).
//   node skripte/pruefung_offline.js [port]
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const WURZEL = path.join(__dirname, '..');
const PORT = +(process.argv[2] || 8767);
const TYPEN = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(WURZEL, p);
  if (!f.startsWith(WURZEL) || !fs.existsSync(f)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPEN[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
const fehler = [];
const ok = (bed, t) => { console.log((bed ? '  ok   ' : '  FEHLT ') + t); if (!bed) fehler.push(t); };
const U = `http://localhost:${PORT}/`;

async function suche(page, q) {
  await page.fill('#suche', q);
  await page.waitForTimeout(150);
  return page.$$eval('#start-inhalt .zeile b', (b) => b.map((x) => x.textContent));
}

async function lauf(browser, vp) {
  console.log(`\n== ${vp.width}×${vp.height}`);
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: true });
  const page = await ctx.newPage();
  const konsole = [];
  page.on('console', (m) => { if (m.type() === 'error') konsole.push(m.text()); });
  page.on('pageerror', (e) => konsole.push('pageerror: ' + e.message));
  await page.goto(U); await page.waitForSelector('.karte');

  // Suche: Akzente, Umlaute, Groß/klein, Leerzeichen, Zeichen, die HTML wären
  ok((await suche(page, 'cevapi')).some((t) => /Ćevapi/.test(t)), 'Suche „cevapi“ findet Ćevapi');
  ok((await suche(page, 'pho')).some((t) => /Phở/.test(t)), 'Suche „pho“ findet Phở');
  ok((await suche(page, '  KÄSE  ')).length > 0, 'Suche „  KÄSE  “ findet etwas');
  ok((await suche(page, 'kase')).length > 0, 'Suche „kase“ (ohne Umlaut) findet etwas');
  ok((await suche(page, 'turkei')).some(() => true), 'Suche „turkei“ findet Türkei-Gerichte');
  ok((await suche(page, 'kokos')).length >= 5, 'Suche nach Zutat „kokos“');
  ok((await suche(page, 'mexiko taco')).some((t) => /Tacos/.test(t)), 'zwei Wörter „mexiko taco“');
  await suche(page, '<img src=x onerror=alert(1)>');
  ok(!(await page.$('#start-inhalt img')), 'Suche mit HTML wird nicht als HTML eingesetzt');
  ok(/Nichts gefunden/.test(await page.textContent('.treffer-info')), 'Nichts gefunden bei Unsinn');
  // Filter + Suche: Treffer außerhalb des Filters
  await page.fill('#suche', '');
  await page.click('.chip[data-f="afrika"]');
  await suche(page, 'paella');
  ok(await page.isVisible('#start-inhalt .leer button[data-f="alle"]'), 'Filter Afrika + „paella“: Knopf „In allen Ländern suchen“');
  await page.click('#start-inhalt .leer button[data-f="alle"]');
  await page.waitForTimeout(150);
  ok((await page.$$eval('#start-inhalt .zeile b', (b) => b.map((x) => x.textContent))).some((t) => /Paella/.test(t)), 'danach Paella gefunden');
  await page.click('#suche-x');
  ok((await page.$$('.karte')).length >= 190, 'Suche leeren zeigt wieder alle Karten');
  // Fassung 7: Länderkarte führt zur Länderseite; weltberühmt als Filter mit Plakette
  const esKarte = await page.$eval('.karte[href="#/l/es"]', (a) => a.textContent);
  ok(/Paella/.test(esKarte) && /weitere Gerichte/.test(esKarte), 'Spanien-Karte: Paella + „weitere Gerichte“, führt zur Länderseite');
  await page.click('.chip[data-welt]');
  const kk = await page.$$eval('#start-inhalt .gk', (k) => k.filter((x) => /Baskischer Käsekuchen/.test(x.textContent)).map((x) => !!x.querySelector('.plakette')));
  ok(kk.length === 1 && kk[0], 'Filter weltberühmt: Baskischer Käsekuchen mit Plakette');
  await suche(page, 'paella');
  ok((await page.$$eval('#start-inhalt .zeile small', (b) => b.map((x) => x.textContent))).every((t) => /weltberühmt/.test(t)), 'Suche bei Filter weltberühmt: nur weltberühmte Treffer');
  await page.fill('#suche', '');
  await page.click('.chip[data-welt]');

  // Kochmodus per Direktlink, Tasten, Wischen, Timer
  await page.goto(U + '#/g/de-sauerbraten/kochen');
  await page.waitForSelector('#kochen:not([hidden])');
  ok(/Schritt 1 von/.test(await page.textContent('#kochen-zaehler')), 'Direktlink …/kochen öffnet Kochmodus');
  await page.keyboard.press('ArrowRight'); await page.waitForTimeout(400);
  ok(/Schritt 2 von/.test(await page.textContent('#kochen-zaehler')), 'Pfeil rechts = weiter');
  await page.keyboard.press('ArrowLeft'); await page.waitForTimeout(400);
  ok(/Schritt 1 von/.test(await page.textContent('#kochen-zaehler')), 'Pfeil links = zurück');
  const b = await page.$('#kochen-buehne'); const r = await b.boundingBox();
  const wisch = async (x0, x1) => {
    await page.dispatchEvent('#kochen-buehne', 'pointerdown', { clientX: x0, clientY: r.y + r.height / 2, pointerType: 'touch', isPrimary: true });
    await page.dispatchEvent('#kochen-buehne', 'pointerup', { clientX: x1, clientY: r.y + r.height / 2 + 5, pointerType: 'touch', isPrimary: true });
    await page.waitForTimeout(400);
  };
  await wisch(r.x + r.width * 0.8, r.x + r.width * 0.2);
  ok(/Schritt 2 von/.test(await page.textContent('#kochen-zaehler')), 'nach links wischen = weiter');
  await wisch(r.x + r.width * 0.2, r.x + r.width * 0.8);
  ok(/Schritt 1 von/.test(await page.textContent('#kochen-zaehler')), 'nach rechts wischen = zurück');
  // Schritt mit Zeitangabe suchen → Timer-Knopf
  let timer = false;
  for (let i = 0; i < 9 && !timer; i++) {
    timer = !!(await page.$('#kochen-timer [data-timer]'));
    if (!timer) { await page.click('#kochen-weiter'); await page.waitForTimeout(350); }
  }
  ok(timer, 'Timer-Knopf bei Schritt mit Zeitangabe');
  if (timer) {
    await page.click('#kochen-timer [data-timer]:not([data-timer="stopp"])');
    await page.waitForTimeout(700);
    ok(!!(await page.$('#kochen-timer [data-timer="stopp"]')), 'Timer läuft, Stopp-Knopf da');
    await page.click('#kochen-timer [data-timer="stopp"]');
  }
  await page.click('#kochen-zu'); await page.waitForTimeout(200);
  ok(await page.isHidden('#kochen'), 'X schließt den Kochmodus');
  ok(!/\/kochen$/.test(page.url()), 'Adresse ohne /kochen nach dem Schließen');
  // Kochmodus bis zum Ende
  await page.click('#aktion-kochen'); await page.waitForSelector('#kochen:not([hidden])');
  for (let i = 0; i < 14; i++) {
    if (/Alle Schritte/.test(await page.textContent('#kochen-zaehler'))) break;
    await page.click('#kochen-weiter'); await page.waitForTimeout(360);   // Doppeltipp-Sperre 300 ms
  }
  ok(/Alle Schritte/.test(await page.textContent('#kochen-zaehler')), 'bis zum Ende durchklicken');
  await page.click('#kochen-weiter'); await page.waitForTimeout(250);
  ok(await page.isHidden('#kochen'), '„Schließen“ am Ende schließt');
  ok(/Alles erledigt/.test(await page.textContent('#schritt-zahl')), 'Schritte auf der Seite abgehakt');
  // Tippflächen im Kochmodus
  await page.click('#aktion-kochen'); await page.waitForSelector('#kochen:not([hidden])');
  const klein = await page.$$eval('#kochen button:not([hidden])', (bs) => bs.filter((x) => x.offsetParent).map((x) => { const q = x.getBoundingClientRect(); return [x.id || x.className, Math.round(q.width), Math.round(q.height)]; }).filter(([, w, h]) => w < 44 || h < 44));
  ok(!klein.length, 'Kochmodus-Knöpfe mind. 44 px ' + JSON.stringify(klein));
  await page.click('#kochen-zu');
  ok(!konsole.length, 'keine Konsolenfehler ' + konsole.join(' | '));
  await ctx.close();
}

async function offline(browser) {
  console.log('\n== Offline (Service Worker)');
  const ctx = await browser.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const konsole = [];
  page.on('pageerror', (e) => konsole.push('pageerror: ' + e.message));
  await page.goto(U); await page.waitForSelector('.karte');
  await page.evaluate(async () => { await navigator.serviceWorker.register('sw.js'); await navigator.serviceWorker.ready; });
  await page.reload(); await page.waitForSelector('.karte');
  ok(await page.evaluate(() => !!navigator.serviceWorker.controller), 'Service Worker steuert die Seite');
  await page.goto(U + '#/g/pe-cebiche'); await page.waitForSelector('#zutaten-liste');
  await page.waitForTimeout(400);
  await ctx.setOffline(true);
  await page.reload(); await page.waitForSelector('.karte, #zutaten-liste', { timeout: 8000 }).catch(() => {});
  ok(!!(await page.$('#zutaten-liste')), 'offline: einmal geöffnetes Gericht (Peru) lädt nach Neuladen');
  await page.goto(U + '#/'); await page.waitForSelector('.karte', { timeout: 8000 }).catch(() => {});
  ok((await page.$$('.karte')).length >= 190, 'offline: Startseite mit allen Ländern');
  await page.goto(U + '#/g/jp-ramen'); await page.waitForTimeout(3500);
  ok(!!(await page.$('#nochmal-laden')), 'offline: nie geöffnetes Land zeigt ehrliche Meldung + „Noch mal versuchen“');
  const t = await page.textContent('#g-spalten');
  ok(/offline/i.test(t), 'Meldung sagt „offline“: ' + t.slice(0, 90));
  await ctx.setOffline(false);
  await page.click('#nochmal-laden'); await page.waitForSelector('#zutaten-liste', { timeout: 8000 }).catch(() => {});
  ok(!!(await page.$('#zutaten-liste')), 'wieder online: „Noch mal versuchen“ lädt das Rezept');
  ok(!konsole.length, 'keine Seitenfehler ' + konsole.join(' | '));
  await ctx.close();
}

(async () => {
  await new Promise((r) => server.listen(PORT, r));
  const browser = await chromium.launch();
  try {
    await lauf(browser, { width: 428, height: 926 });
    await lauf(browser, { width: 926, height: 428 });
    await lauf(browser, { width: 760, height: 1000 });
    await offline(browser);
  } finally { await browser.close(); server.close(); }
  console.log(fehler.length ? `\n${fehler.length} Fehler` : '\nalles ok');
  process.exit(fehler.length ? 1 : 0);
})();
