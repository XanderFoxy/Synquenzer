// Kurzer Prüflauf: node skripte/pruefung.js [leaflet-ordner]
// Startet einen kleinen Server und prüft hochkant (428×926), quer (926×428) und aufgeklappt (760×1000):
// Konsole, Tippflächen, kein seitliches Scrollen, Zeitstrahl, Sprung Ereignis↔Ort, Personen, Quiz bis zum Ende,
// Zeitreise (Ziehen), Karteikarten, Orte/Filter, Karte (lädt oder Ersatzliste), Spaziergänge, Erleben, Praktisch.
// Ohne Netz zu cdnjs kann man den Leaflet-Ordner aus dem npm-Paket angeben (z. B. …/package/dist); dann werden
// Leaflet-Anfragen lokal beantwortet und die Kartenkacheln durch eine leere Kachel ersetzt.
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const WURZEL = path.join(__dirname, '..');
const BILDER = path.join(WURZEL, '_pruefung');
const LEAFLET = process.argv[2] || '';
const PORT = 8771;
const TYPEN = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const KACHEL = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAEUlEQVR4nGN48eACVsQwtCQA4oimATON1J0AAAAASUVORK5CYII=', 'base64');
fs.mkdirSync(BILDER, { recursive: true });

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(WURZEL, p);
  if (!f.startsWith(WURZEL) || !fs.existsSync(f)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPEN[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

const fehler = [];
const ok = (bed, text) => { console.log((bed ? '  ok   ' : '  FEHLT ') + text); if (!bed) fehler.push(text); };

async function kontext(browser, vp, mitKarte, dunkel) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: true, isMobile: false, colorScheme: dunkel ? 'dark' : 'light' });
  await ctx.route('https://cdnjs.cloudflare.com/**', async (route) => {
    if (!mitKarte || !LEAFLET) return route.abort();
    const name = route.request().url().split('/').pop();
    const f = path.join(LEAFLET, name);
    if (!fs.existsSync(f)) return route.abort();
    return route.fulfill({ status: 200, headers: { 'Content-Type': name.endsWith('.css') ? 'text/css' : 'text/javascript', 'Access-Control-Allow-Origin': '*' }, body: fs.readFileSync(f) });
  });
  await ctx.route('https://tile.openstreetmap.org/**', (route) => route.fulfill({ status: 200, headers: { 'Content-Type': 'image/png', 'Access-Control-Allow-Origin': '*' }, body: KACHEL }));
  return ctx;
}

async function lauf(browser, name, vp) {
  console.log(`\n== ${name} ${vp.width}×${vp.height}`);
  const ctx = await kontext(browser, vp, true);
  const page = await ctx.newPage();
  const konsole = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') konsole.push(m.type() + ': ' + m.text()); });
  page.on('pageerror', (e) => konsole.push('pageerror: ' + e.message));
  const breit = async () => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  const klein = async (sel) => page.evaluate((s) => [...document.querySelectorAll(s)]
    .filter((el) => el.offsetParent !== null && getComputedStyle(el).visibility !== 'hidden')
    .map((el) => { const r = el.getBoundingClientRect(); return { t: (el.textContent || el.getAttribute('aria-label') || el.className).trim().slice(0, 26), w: Math.round(r.width), h: Math.round(r.height) }; })
    .filter((r) => r.h < 44 || r.w < 44), sel);
  const geh = async (hash) => { await page.evaluate((h) => { location.hash = h; }, hash); await page.waitForTimeout(250); };

  const t0 = Date.now();
  await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'load' });
  await page.waitForSelector('.kachel');
  console.log(`  Start sichtbar nach ${Date.now() - t0} ms`);
  await page.waitForSelector('.fund-karte', { timeout: 5000 }).catch(() => {});
  ok(await page.locator('.kachel').count() === 8, 'Start: 8 Bereiche');
  ok(await page.locator('.fund-karte').count() === 2, 'Start: „Heute entdecken“ geladen');
  ok(await breit() <= 0, 'Start: kein seitliches Scrollen');
  const k1 = await klein('.leiste a, .kachel, .rang-karte, .kopf-knopf:not([hidden])');
  ok(k1.length === 0, 'Tippflächen Start ≥ 44 px' + (k1.length ? ' – ' + JSON.stringify(k1.slice(0, 4)) : ''));
  await page.waitForTimeout(300); await page.screenshot({ path: path.join(BILDER, `${name}-1-start.png`) });

  // Zeitstrahl
  await page.locator('.leiste a[data-tab="geschichte"]').tap();
  await page.waitForSelector('.ev');
  ok(await page.locator('.epoche').count() === 11, 'Zeitstrahl: 11 Epochen');
  ok(await page.locator('.ev').count() === 125, `Zeitstrahl: ${await page.locator('.ev').count()} Ereignisse`);
  ok(await page.locator('.ev.sage').count() >= 8, 'Zeitstrahl: Sagen markiert');
  ok(await breit() <= 0, 'Zeitstrahl: kein seitliches Scrollen');
  const k2 = await klein('.segment a, .epochen-leiste .chip, .filter-zeile .chip, .ev');
  ok(k2.length === 0, 'Tippflächen Zeitstrahl ≥ 44 px' + (k2.length ? ' – ' + JSON.stringify(k2.slice(0, 4)) : ''));
  await page.locator('.epochen-leiste .chip[data-ep="spaetantike"]').tap();
  await page.waitForTimeout(1300);
  const sp = await page.evaluate(() => { const r = document.getElementById('ep-spaetantike').getBoundingClientRect(); return r.top; });
  ok(sp > 0 && sp < 320, `Epochen-Sprung landet oben (top ${Math.round(sp)})`);
  ok(await page.locator('.epochen-leiste .chip.jetzt[data-ep="spaetantike"]').count() === 1, 'Aktive Epoche hervorgehoben');
  await page.waitForTimeout(300); await page.screenshot({ path: path.join(BILDER, `${name}-2-zeitstrahl.png`) });
  await page.locator('[data-aktion="zeit-kern"]').tap();
  await page.waitForTimeout(150);
  ok(await page.locator('.ev').count() === 28, `Filter Kerndaten: ${await page.locator('.ev').count()}`);
  await page.locator('[data-aktion="zeit-kern"]').tap();
  await page.waitForTimeout(150);

  // Ereignis -> Ort -> Ereignis
  await page.locator('.ev', { hasText: 'Die Iden des März' }).first().tap();
  await page.waitForSelector('.detail-kopf h1');
  ok((await page.locator('.detail-kopf h1').textContent()).includes('Iden'), 'Ereignisseite offen');
  ok(await page.locator('.marke-tag.belegt').count() >= 1, 'Ereignis als Geschichte markiert');
  ok(await page.locator('.link-karte.ort-karte').count() >= 2, 'Ereignis zeigt Orte');
  ok(await page.locator('.person-karte').count() >= 1, 'Ereignis zeigt Personen');
  await page.waitForTimeout(300); await page.screenshot({ path: path.join(BILDER, `${name}-3-ereignis.png`), fullPage: false });
  await page.locator('.ort-karte', { hasText: 'Largo di Torre Argentina' }).first().tap();
  await page.waitForSelector('.aktionen');
  ok((await page.locator('.detail-kopf h1').textContent()).includes('Largo'), 'Sprung Ereignis → Ort');
  const geschah = page.locator('.abschnitt', { hasText: 'Was geschah hier?' }).locator('.link-karte');
  ok(await geschah.count() >= 1, 'Ort: „Was geschah hier?“ mit Ereignis');
  ok(await breit() <= 0, 'Ortsseite: kein seitliches Scrollen');
  const k3 = await klein('.aktion, .link-karte, .quelle-link');
  ok(k3.length === 0, 'Tippflächen Ortsseite ≥ 44 px' + (k3.length ? ' – ' + JSON.stringify(k3.slice(0, 4)) : ''));
  await page.waitForTimeout(300); await page.screenshot({ path: path.join(BILDER, `${name}-4-ort.png`) });
  await page.locator('[data-aktion="merken"]').tap();
  ok(await page.locator('[data-aktion="merken"].an').count() === 1, 'Ort merken');
  await geschah.first().tap();
  await page.waitForSelector('.detail-kopf .grosses-jahr');
  ok((await page.locator('.detail-kopf h1').textContent()).includes('Iden'), 'Sprung Ort → Ereignis');
  await page.locator('#zurueck').tap();
  await page.waitForTimeout(300);
  ok((await page.locator('.detail-kopf h1').textContent()).includes('Largo'), 'Zurück-Knopf führt zum Ort');

  // Sage-Ereignis
  await geh('#/ereignis/romulus-und-remus-die-gruendungssage');
  await page.waitForSelector('.hinweis-box.sage');
  ok(await page.locator('.detail-kopf .marke-tag.sage').count() === 1, 'Sage-Ereignis markiert und erklärt');

  // Personen
  await geh('#/personen');
  await page.waitForSelector('.person-karte');
  ok(await page.locator('.person-karte').count() === 70, 'Personen: 70');
  await page.fill('#psuche', 'caesar');
  await page.waitForTimeout(100);
  const pc = await page.locator('.person-karte').count();
  ok(pc >= 1 && pc < 10, `Personensuche „caesar“: ${pc}`);
  await page.locator('.person-karte').first().tap();
  await page.waitForSelector('.merksatz');
  ok(true, 'Personenkarte mit Merksatz');

  // Lernen + Quiz bis Ende
  await geh('#/lernen');
  await page.waitForSelector('.spiel-karte');
  ok(await page.locator('.spiel-karte').count() === 8, 'Lernen: 8 Spiele/Stapel');
  await page.waitForTimeout(300); await page.screenshot({ path: path.join(BILDER, `${name}-5-lernen.png`) });
  await page.locator('.spiel-karte[href="#/quiz/2"]').tap();
  await page.waitForSelector('.antwort');
  const k4 = await klein('.antwort');
  ok(k4.length === 0, 'Tippflächen Quiz ≥ 44 px');
  // Automatisch weiter: gerade Fragen per Knopf, ungerade von selbst (richtig 1,2 s / falsch 2,5 s); Frage 3: Tippen hält an
  const nr = async () => +(await page.locator('.quiz-kopf span').first().textContent()).match(/\d+/)[0];
  let autoOk = 0, haltOk = false, doppelOk = true;
  for (let i = 0; i < 10; i++) {
    await page.waitForTimeout(480);   // Sperre gegen Doppeltipp nach neuer Frage
    const b1 = await page.locator('.antwort').nth(i % 4).boundingBox();
    const b2 = await page.locator('.antwort').nth((i + 1) % 4).boundingBox();
    await page.touchscreen.tap(b1.x + b1.width / 2, b1.y + b1.height / 2);
    await page.touchscreen.tap(b2.x + b2.width / 2, b2.y + b2.height / 2);   // zweiter Tipp direkt danach darf nichts ändern
    await page.waitForSelector('.erklaerung');
    if (i === 0) { await page.waitForTimeout(300); await page.screenshot({ path: path.join(BILDER, `${name}-6-quiz.png`) }); }
    const gew = await page.locator('.antwort.gewaehlt').count();
    if (gew !== 1) doppelOk = false;
    if (i === 2) {
      await page.waitForTimeout(500);
      await page.locator('.erklaerung p').tap();
      await page.waitForTimeout(2800);
      haltOk = (await nr()) === 3 && (await page.locator('.auto-leiste.angehalten').count()) === 1;
      await page.locator('[data-q="weiter"]').tap();
    } else if (i % 2 === 1 && i < 9) {
      const t0 = Date.now();
      await page.waitForFunction((n) => { const s = document.querySelector('.quiz-kopf span'); return s && +s.textContent.match(/\d+/)[0] === n; }, i + 2, { timeout: 4000 });
      if (Date.now() - t0 < 3200) autoOk++;
    } else {
      await page.locator('[data-q="weiter"]').tap();
    }
  }
  ok(autoOk === 4, `Quiz: automatisch weiter (${autoOk}/4)`);
  ok(haltOk, 'Quiz: Tippen auf die Erklärung hält den Countdown an');
  ok(doppelOk, 'Quiz: Doppeltipp wählt nur eine Antwort');
  await page.waitForSelector('.ergebnis');
  ok(await page.locator('.ergebnis .punktzahl').count() === 1, 'Quiz bis zum Ergebnis: ' + (await page.locator('.ergebnis .punktzahl').textContent()));

  if (name === 'hochkant') {
    // Unterbrechung (Mitteilung/App-Wechsel): Countdown hält an; wirft das iPhone die Seite weg, geht es bei derselben Frage weiter
    await geh('#/quiz/1');
    await page.waitForSelector('.antwort');
    for (let q = 0; q < 3; q++) {
      await page.waitForTimeout(480);
      await page.locator('.antwort').first().tap();
      await page.waitForSelector('.erklaerung');
      if (q < 2) { await page.locator('[data-q="weiter"]').tap(); await page.waitForTimeout(100); }
    }
    const punkteVor = await page.locator('.quiz-punkte').textContent();
    await page.evaluate(() => {
      Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
      document.dispatchEvent(new Event('visibilitychange'));
      window.dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }));
    });
    await page.waitForTimeout(2800);
    ok((await page.locator('.auto-leiste.angehalten').count()) === 1 && (await page.locator('.quiz-kopf span').first().textContent()).includes('Frage 3'), 'Quiz: im Hintergrund hält der Countdown an');
    await page.reload({ waitUntil: 'load' });
    await page.waitForSelector('.antwort');
    ok((await page.locator('.quiz-kopf span').first().textContent()).includes('Frage 4 von 10') && (await page.locator('.quiz-punkte').textContent()) === punkteVor, `Quiz: nach Neuladen weiter bei Frage 4 (${punkteVor})`);
    await geh('#/lernen');
    await geh('#/quiz/1');
    await page.waitForSelector('.antwort');
    ok((await page.locator('.quiz-kopf span').first().textContent()).includes('Frage 1 von 10'), 'Quiz: in der App verlassen = neue Runde');
  }

  // Zeitreise: ziehen
  await geh('#/zeitreise');
  await page.waitForSelector('.zr-karte');
  const vorher = await page.$$eval('.zr-karte', (l) => l.map((x) => x.dataset.id));
  const g0 = await page.locator('.zr-griff').first().boundingBox();
  const gl = await page.locator('.zr-griff').last().boundingBox();
  await page.mouse.move(g0.x + g0.width / 2, g0.y + g0.height / 2);
  await page.mouse.down();
  for (let s = 1; s <= 12; s++) { await page.mouse.move(g0.x + g0.width / 2, g0.y + g0.height / 2 + (gl.y - g0.y + 20) * s / 12); await page.waitForTimeout(16); }
  await page.mouse.up();
  await page.waitForTimeout(200);
  const nachher = await page.$$eval('.zr-karte', (l) => l.map((x) => x.dataset.id));
  ok(nachher[nachher.length - 1] === vorher[0] && nachher.length === 6, 'Zeitreise: Karte nach unten gezogen');
  ok(await page.locator('.zr-nr').first().textContent() === 'I', 'Zeitreise: Nummern aktualisiert');
  await page.waitForTimeout(300); await page.screenshot({ path: path.join(BILDER, `${name}-7-zeitreise.png`) });
  await page.locator('#zr-pruefen').tap();
  await page.waitForSelector('.ergebnis');
  ok(await page.locator('.zr-karte small:not([hidden])').count() === 6, 'Zeitreise: Prüfen zeigt Jahre');
  if (name === 'hochkant') {
    // Nach dem Prüfen: Countdown, dann von selbst neue Runde (höchstens 6,5 s)
    await page.waitForSelector('#zr-pruefen', { timeout: 8000 });
    ok(await page.locator('.zr-karte small:not([hidden])').count() === 0, 'Zeitreise: neue Runde startet von selbst');
  }

  // Karteikarten
  await geh('#/karten/merk');
  await page.waitForSelector('#kkarte');
  await page.locator('#kkarte').tap();
  await page.waitForTimeout(550);
  ok(await page.locator('#kkarte.offen').count() === 1, 'Karteikarte umgedreht');
  await page.waitForTimeout(300); await page.screenshot({ path: path.join(BILDER, `${name}-8-karteikarte.png`) });
  await page.locator('[data-kk="gewusst"]').tap();
  await page.locator('[data-kk="gewusst"]').tap({ force: true }).catch(() => {});   // Doppeltipp zählt nur einmal
  await page.waitForTimeout(350);
  ok((await page.locator('.kk-zaehler').textContent()).includes('1 / 25'), 'Karteikarten: Gewusst gezählt');

  // Orte
  await geh('#/orte');
  await page.waitForSelector('.ort-karte');
  ok(await page.locator('#oliste .ort-karte').count() === 67, 'Orte: 67');
  await page.locator('[data-art="kirche"]').tap();
  ok(await page.locator('#oliste .ort-karte').count() === 16, 'Filter Kirchen: 16');
  await page.locator('[data-oep="Barock"]').tap();
  const kb = await page.locator('#oliste .ort-karte').count();
  ok(kb >= 1 && kb < 16, `Filter Kirchen + Barock: ${kb}`);
  await page.locator('[data-oep="alle"]').tap();
  await page.locator('[data-art="alle"]').tap();
  await page.fill('#osuche', 'pantheon');
  await page.waitForTimeout(80);
  ok(await page.locator('#oliste .ort-karte').count() === 1, 'Ortssuche „pantheon“');
  await page.fill('#osuche', '');
  ok(await breit() <= 0, 'Orte: kein seitliches Scrollen');
  await page.waitForTimeout(300); await page.screenshot({ path: path.join(BILDER, `${name}-9-orte.png`) });

  // Karte
  await geh('#/karte');
  if (LEAFLET) {
    await page.waitForSelector('.leaflet-container', { timeout: 8000 }).catch(() => {});
    const pins = await page.locator('.pin').count();
    ok(pins === 67, `Karte geladen, ${pins} Stecknadeln`);
    await page.selectOption('#kep', 'Barock');
    await page.waitForTimeout(150);
    const pb = await page.locator('.pin').count();
    ok(pb === 13, `Karte: Epoche Barock → ${pb} Nadeln`);
    await page.selectOption('#kep', 'alle');
    await page.waitForTimeout(150);
    const kh = await page.locator('#krahmen').boundingBox();
    ok(kh && kh.height >= (vp.height < 560 ? 195 : 270) && kh.y + kh.height <= vp.height, `Kartenhöhe ${kh && Math.round(kh.height)} px, passt in den Bildschirm`);
    await page.waitForTimeout(400);
    await page.waitForTimeout(300); await page.screenshot({ path: path.join(BILDER, `${name}-10-karte.png`) });
    await page.$eval('.leaflet-marker-icon[title="Kolosseum"]', (el) => el.click());   // Nadeln liegen dicht: direkt das Element
    await page.waitForSelector('.pop .knopf', { timeout: 3000 });
    await page.waitForTimeout(400);
    await page.locator('.pop .knopf').click();
    await page.waitForSelector('.aktionen');
    const h1 = await page.locator('.detail-kopf h1').textContent();
    ok(h1.includes('Kolosseum'), 'Karte → Ortsseite (' + h1 + ')');
    await page.locator('.aktion', { hasText: 'Auf der Karte' }).tap();
    await page.waitForSelector('.leaflet-popup', { timeout: 5000 }).catch(() => {});
    ok(await page.locator('.leaflet-popup').count() === 1, 'Ortsseite → Karte mit offenem Ort');
  } else {
    await page.waitForSelector('.hinweis-box', { timeout: 15000 });
    ok(await page.locator('#kersatz .ort-karte').count() >= 10, 'Karte ohne cdnjs: Ersatzliste');
  }

  // Spaziergänge
  await geh('#/wege');
  await page.waitForSelector('.weg-karte');
  ok(await page.locator('.weg-karte').count() === 3, 'Spaziergänge: 3');
  await page.locator('.weg-karte').first().tap();
  await page.waitForSelector('.stopp');
  ok(await page.locator('.stopp').count() === 9, 'Antikes Rom: 9 Stopps');
  if (LEAFLET) { await page.waitForSelector('#wflaeche .leaflet-container', { timeout: 6000 }).catch(() => {}); ok(await page.locator('#wflaeche .pin.nr').count() === 9, 'Routenkarte mit Nummern'); }
  ok(await breit() <= 0, 'Spaziergang: kein seitliches Scrollen');
  await page.waitForTimeout(300); await page.screenshot({ path: path.join(BILDER, `${name}-11-weg.png`) });

  // Erleben, Geheimtipps, Praktisch
  await page.locator('.leiste a[data-tab="erleben"]').tap();
  await page.waitForSelector('.erleben-karte');
  ok(await page.locator('#erlliste .erleben-karte').count() === 22, 'Erleben: 22');
  await page.locator('[data-typ="fest"]').tap();
  ok(await page.locator('#erlliste .erleben-karte').count() === 4, 'Erleben-Filter Feste: 4');
  await page.locator('[data-typ="alle"]').tap();
  await page.waitForTimeout(300); await page.screenshot({ path: path.join(BILDER, `${name}-12-erleben.png`) });
  await page.locator('.segment a[href="#/tipps"]').tap();
  await page.waitForSelector('.tipp-karte');
  ok(await page.locator('.tipp-karte').count() === 25, 'Geheimtipps: 25');
  await page.locator('.segment a[href="#/praktisch"]').tap();
  await page.waitForSelector('.akkordeon details');
  ok(await page.locator('.akkordeon details').count() === 15, 'Praktisch: 15');
  const k5 = await klein('.akkordeon summary, .seiten-liste a, .segment a');
  ok(k5.length === 0, 'Tippflächen Praktisch ≥ 44 px' + (k5.length ? ' – ' + JSON.stringify(k5.slice(0, 4)) : ''));
  await geh('#/info');
  await page.waitForSelector('[data-aktion="zuruecksetzen"]');
  ok(true, 'Info-Seite');

  // Rang nach dem Spielen
  await geh('#/');
  await page.waitForSelector('.rang-karte');
  const rang = await page.locator('.rang-karte small').last().textContent();
  console.log('  Rang: ' + rang.trim());

  ok(konsole.length === 0, 'Keine Konsolenfehler' + (konsole.length ? ' – ' + konsole.slice(0, 5).join(' | ') : ''));
  await ctx.close();
}

async function ohneKarte(browser) {
  console.log('\n== Karte ohne Netz zu cdnjs (Ersatz)');
  const ctx = await kontext(browser, { width: 428, height: 926 }, false);
  const page = await ctx.newPage();
  const konsole = [];
  page.on('pageerror', (e) => konsole.push('pageerror: ' + e.message));
  await page.goto(`http://localhost:${PORT}/#/karte`, { waitUntil: 'load' });
  await page.waitForSelector('#kersatz .hinweis-box', { timeout: 15000 });
  ok(await page.locator('#kersatz .ort-karte').count() === 67, 'Ersatzliste mit allen Orten');
  await page.locator('[data-art="brunnen"]').tap();
  ok(await page.locator('#kersatz .ort-karte').count() === 4, 'Ersatzliste folgt dem Filter');
  await page.waitForTimeout(300); await page.screenshot({ path: path.join(BILDER, 'ersatz-karte.png') });
  await page.goto(`http://localhost:${PORT}/#/weg/vatikan-trastevere`, { waitUntil: 'load' });
  await page.waitForSelector('.stopp');
  await page.waitForSelector('.hinweis-box', { timeout: 15000 });
  ok(await page.locator('.stopp').count() === 10, 'Spaziergang ohne Karte: Stopps da');
  ok(konsole.length === 0, 'Keine Seitenfehler ohne Karte');
  await ctx.close();
  const dctx = await kontext(browser, { width: 428, height: 926 }, true, true);
  const d = await dctx.newPage();
  await d.goto(`http://localhost:${PORT}/#/ereignis/die-iden-des-maerz`, { waitUntil: 'load' });
  await d.waitForSelector('.detail-kopf');
  await d.waitForTimeout(300);
  await d.screenshot({ path: path.join(BILDER, 'dunkel-ereignis.png') });
  await d.goto(`http://localhost:${PORT}/#/`, { waitUntil: 'load' });
  await d.waitForSelector('.kachel');
  await d.waitForTimeout(300);
  await d.screenshot({ path: path.join(BILDER, 'dunkel-start.png') });
  await dctx.close();
}

(async () => {
  await new Promise((r) => server.listen(PORT, r));
  const browser = await chromium.launch();
  try {
    await lauf(browser, 'hochkant', { width: 428, height: 926 });
    await lauf(browser, 'quer', { width: 926, height: 428 });
    await lauf(browser, 'gefaltet', { width: 760, height: 1000 });
    await ohneKarte(browser);
  } catch (e) {
    console.log('ABBRUCH: ' + e.message.split('\n')[0]);
    fehler.push('Abbruch: ' + e.message.split('\n')[0]);
  }
  await browser.close();
  server.close();
  console.log(fehler.length ? `\n${fehler.length} Fehler:\n- ` + fehler.join('\n- ') : '\nAlles ok.');
  process.exit(fehler.length ? 1 : 0);
})();
