// Nur das Beste – Playwright-Lauf: drei Größen, alle Ansichten, Essenz-Karten, Tippflächen, keine Konsolenfehler, kein Querscrollen, offline.
// Aufruf: NODE_PATH=$(npm root -g) node test.cjs <app-ordner> <bild-ordner>
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const APP = path.resolve(process.argv[2]);
const BILDER = path.resolve(process.argv[3] || '.');
const BASIS = '/Synquenzer/gral/';
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml' };

const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  if (!u.pathname.startsWith(BASIS)) { res.writeHead(404); return res.end(); }
  let rel = decodeURIComponent(u.pathname.slice(BASIS.length)) || 'index.html';
  const datei = path.join(APP, rel);
  if (!datei.startsWith(APP) || !fs.existsSync(datei) || fs.statSync(datei).isDirectory()) { res.writeHead(404); return res.end('nicht da'); }
  res.writeHead(200, { 'Content-Type': TYP[path.extname(datei)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
  fs.createReadStream(datei).pipe(res);
});

const PNG1 = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64');
const fehler = [];
const pruef = [];
function ok(bed, t) { pruef.push((bed ? 'OK   ' : 'FEHL ') + t); if (!bed) fehler.push(t); }

// Name des Auftraggebers darf in der App nur im Spendenlink stehen
function grepName() {
  const funde = [];
  const geh = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
    const p = path.join(d, e.name);
    if (e.isDirectory()) return geh(p);
    if (!/\.(html|js|css|json|webmanifest|svg)$/.test(e.name)) return;
    const txt = fs.readFileSync(p, 'utf8');
    const re = /(^|[^A-Za-z])[Xx]ander/g;
    let m;
    while ((m = re.exec(txt))) funde.push(path.relative(APP, p) + ': ' + txt.slice(Math.max(0, m.index - 30), m.index + 20).replace(/\s+/g, ' '));
  });
  geh(APP);
  return funde;
}
const TIPP = 'button, .knopf, .chip, .chip-link, .nav-knopf, details.klapp > summary, .kachel, .treffer, .zurueck, .merk, .rl-link, .rl-frei, ' +
  '.sprungliste a, .foto-link, .alt-siehe, .unterstuetzen, .fuss .leise, select, .abschnitt-kopf.klein a, .marke';

(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  const START = `http://127.0.0.1:${port}${BASIS}`;
  const browser = await chromium.launch();
  const index = JSON.parse(fs.readFileSync(path.join(APP, 'daten/index.json'), 'utf8'));
  const ab = JSON.parse(fs.readFileSync(path.join(APP, 'daten/ab18-index.json'), 'utf8'));
  const namen = grepName();
  ok(namen.length === 1 && /paypal\.me\/XanderFox/.test(namen[0]), `Name des Auftraggebers nur im Spendenlink (${namen.length}x${namen.length > 1 ? ': ' + namen.join(' | ') : ''})`);
  // Suchbegriffe aus den Daten: ein Horrorfilm, ein Gratis-Werkzeug, ein Buch aus der Bücher-Essenz
  const film = JSON.parse(fs.readFileSync(path.join(APP, index.bereiche.find((b) => b.id === 'filme-doku').datei.split('?')[0]), 'utf8'));
  const horror = film.kategorien.find((k) => /^horror/.test(k.id) && /^Horror/.test(k.name));
  const gratis = index.bereiche.find((b) => b.id === 'gratis-werkzeuge');
  const buch = (index.buecher || [])[0];
  const SUCH = [
    ['Horrorfilm', horror ? horror.plaketten[0].produkt.replace(/\s*\(.*$/, '') : 'fehlt', 'filme-doku'],
    ['Gratis-Werkzeug', gratis && gratis.e ? gratis.e.p : 'fehlt', 'gratis-werkzeuge'],
    ['Buch aus der Bücher-Essenz', buch ? buch.t : 'fehlt', buch ? buch.b : ''],
  ];
  const tippPruef = async (page, tag, wo) => {
    const klein = await page.evaluate((sel) => [...document.querySelectorAll(sel)].map((el) => {
      const r = el.getBoundingClientRect();
      const st = getComputedStyle(el);
      if (!r.width || !r.height || st.visibility === 'hidden') return null;
      return r.height < 43.5 ? `${el.tagName.toLowerCase()}.${[...el.classList].join('.')} „${(el.textContent || '').trim().slice(0, 24)}“ ${Math.round(r.height)}px` : null;
    }).filter(Boolean), TIPP);
    ok(klein.length === 0, `${tag} ${wo}: Tippflächen mindestens 44 px${klein.length ? ' – zu klein: ' + klein.slice(0, 4).join(' | ') : ''}`);
  };

  for (const vp of [{ width: 428, height: 926 }, { width: 926, height: 428 }, { width: 760, height: 1000 }]) {
    const tag = `${vp.width}x${vp.height}`;
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: vp.width < 700, isMobile: vp.width < 700, serviceWorkers: 'allow' });
    await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.fulfill({ status: 200, contentType: 'image/png', body: PNG1 }));
    const page = await ctx.newPage();
    const konsole = [];
    page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') konsole.push(`${m.type()}: ${m.text()}`); });
    page.on('pageerror', (e) => konsole.push('pageerror: ' + e.message));
    const quer = async (wo) => {
      const w = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
      ok(w[0] <= w[1], `${tag} ${wo}: kein Querscrollen (${w[0]} <= ${w[1]})`);
    };

    await page.goto(START);
    await page.waitForSelector('.kachel');
    ok(await page.locator('.kachel').count() === index.bereiche.length, `${tag} Start: ${index.bereiche.length} Bereichs-Kacheln`);
    ok((await page.title()).includes('Nur das Beste') && (await page.locator('.marke').innerText()).includes('Nur das Beste'), `${tag} Name „Nur das Beste“`);
    const nE = index.bereiche.filter((b) => b.e).length;
    ok(nE === index.bereiche.length && await page.locator('.kachel.ek .ek-produkt').count() === nE, `${tag} Start: Bestenliste mit ${nE} Beste-Wahl-Kacheln`);
    ok(await page.locator('.gruppe').count() === index.gruppen.length, `${tag} Start: ${index.gruppen.length} Gruppen`);
    ok(await page.locator('.buch-essenz .rangliste li').count() === (index.buecher || []).length && (index.buecher || []).length > 0, `${tag} Start: Bücher-Essenz (${(index.buecher || []).length} Werke)`);
    ok(!/Heiliger Gral/.test(await page.locator('body').innerText()), `${tag} Start: alter Name nicht sichtbar`);
    await tippPruef(page, tag, 'Start');
    const startText = await page.locator('main').innerText();
    ok(!/Erotik|Masturbator|Puppe/i.test(startText), `${tag} Start: kein Ab-18-Inhalt sichtbar`);
    ok(await page.locator('#q').getAttribute('placeholder') === 'Was willst du kaufen?', `${tag} Suche mit „Was willst du kaufen?“`);
    ok(await page.locator('.vr-karte h2').innerText() === 'Welche Brille war das?', `${tag} Karte „Welche Brille war das?“`);
    ok(await page.locator('a.unterstuetzen[href="https://paypal.me/XanderFox"]').count() === 1, `${tag} Link „Projekt unterstützen“`);
    ok(await page.locator('script[src*="paypal"]').count() === 0, `${tag} kein PayPal-Skript`);
    await quer('Start');
    await page.screenshot({ path: path.join(BILDER, `gral-${tag}-start.png`) });

    // Suche
    await page.fill('#q', 'kopfhörer');
    await page.waitForSelector('#treffer .treffer');
    const n = await page.locator('#treffer .treffer').count();
    ok(n > 0, `${tag} Suche „kopfhörer“: ${n} Treffer`);
    for (const [was, wort, bid] of SUCH) {
      await page.fill('#q', wort);
      await page.waitForTimeout(350);
      const hrefs = await page.$$eval('#treffer a.treffer', (as) => as.map((a) => a.getAttribute('href')));
      ok(hrefs.some((h) => h.startsWith('#/b/' + bid + '/')), `${tag} Suche findet ${was} „${wort}“ (${hrefs.length} Treffer)`);
    }
    await page.fill('#q', 'Tenga');
    await page.waitForTimeout(400);
    ok(await page.locator('#treffer .treffer').count() === 0, `${tag} Suche „Tenga“ findet nichts (Ab 18 versteckt)`);
    await page.fill('#q', 'sequencer');
    await page.waitForSelector('#treffer .treffer');
    await page.click('[data-aktion="preis-suche"][data-p="50"]');
    await page.waitForTimeout(250);
    const n50 = await page.locator('#treffer .treffer').count();
    await page.click('[data-aktion="preis-suche"][data-p="alle"]');
    await page.waitForTimeout(250);
    const nAlle = await page.locator('#treffer .treffer').count();
    ok(nAlle >= n50, `${tag} Preisfilter wirkt (bis 50 €: ${n50}, alle: ${nAlle})`);
    await page.selectOption('#f-bereich', 'musik-hardware');
    await page.waitForTimeout(250);
    ok(await page.locator('#treffer .treffer').count() >= 1, `${tag} Bereichsfilter Musik-Hardware`);
    await quer('Suche');
    await page.screenshot({ path: path.join(BILDER, `gral-${tag}-suche.png`) });
    await page.locator('#treffer .treffer').first().click();
    await page.waitForSelector('.karte.ziel');
    ok(true, `${tag} Treffer öffnet die Karte`);
    const ziel = page.locator('.karte.ziel');
    ok(await ziel.locator('.plakette.nr1 .band', { hasText: 'Beste Wahl' }).count() === 1 && await ziel.locator('.plakette.nr1 .nr').count() === 1, `${tag} Plakette Nr. 1 „Beste Wahl“ hervorgehoben`);
    ok(await ziel.locator('.band', { hasText: 'Preis-Leistung' }).count() === 1, `${tag} Plakette „Preis-Leistung“`);
    ok(await ziel.locator('.band', { hasText: 'Geheimtipp' }).count() === 1, `${tag} Plakette „Geheimtipp“`);
    ok(await ziel.locator('.schwoeren').count() >= 1, `${tag} „Darauf schwören die Leute“`);
    ok(await ziel.locator('.einzig').count() >= 1, `${tag} Plakette „Das kann nur …“`);
    ok(await page.locator('.band.xw').count() === 0 && !(await page.content()).includes('Xanders Wahl'), `${tag} kein persönliches Etikett`);
    ok(await page.locator('.xw-block h3', { hasText: 'Im direkten Vergleich' }).count() >= 1, `${tag} neutraler Vergleich (OP-XY/OP-Z)`);
    ok(await ziel.locator('a.knopf', { hasText: 'Amazon' }).count() >= 1, `${tag} Amazon-Knopf`);
    const hrefs = await page.$$eval('a.knopf', (as) => as.map((a) => a.href));
    ok(hrefs.every((h) => !/[?&](tag|ref|aff)=/i.test(h)), `${tag} keine Affiliate-Parameter in ${hrefs.length} Knöpfen`);
    await ziel.locator('details.klapp summary', { hasText: 'Quellen' }).click();
    ok(await ziel.locator('.quellen li').count() >= 1, `${tag} Quellen aufklappbar`);
    ok(await ziel.locator('.karte-fuss .neu-ab').count() === 1, `${tag} „Neu prüfen ab“ im Kartenfuß`);
    await ziel.locator('.merk').click();
    ok(await ziel.locator('.merk').getAttribute('aria-pressed') === 'true', `${tag} Merken`);
    await quer('Karte');
    await page.screenshot({ path: path.join(BILDER, `gral-${tag}-karte.png`) });

    // alle Bereiche: Essenz-Karte zuerst, Fotos mit Urheber und Lizenz, Nr. 1 auf jeder Karte
    let fotos = 0;
    for (const b of index.bereiche) {
      await page.evaluate((id) => { location.hash = '#/b/' + id; }, b.id);
      await page.waitForSelector(`.karten[data-b="${b.id}"]`);
      await page.click('[data-aktion="preis-bereich"][data-p="alle"]');
      const k = await page.locator('.karte').count();
      ok(k === b.anzahl, `${tag} Bereich ${b.id}: ${k}/${b.anzahl} Karten`);
      const erst = await page.evaluate(() => { const h = document.querySelector('.bereich-kopf'); const n = h && h.nextElementSibling; return n ? n.className + '|' + (n.querySelector('h2') || {}).textContent : ''; });
      ok(erst.startsWith('essenz|') && b.e && erst.endsWith('|' + b.e.p), `${tag} Bereich ${b.id}: beginnt mit Essenz-Karte`);
      const fig = await page.$$eval('main figure.bild', (fs) => fs.map((f) => {
        const c = f.querySelector('figcaption');
        const t = c ? c.textContent : '';
        return /Bild: \S/.test(t) && (c.querySelector('.lizenz') ? c.querySelector('.lizenz').textContent.trim() !== '' : / · \S/.test(t));
      }));
      fotos += fig.length;
      ok(fig.every(Boolean), `${tag} Bereich ${b.id}: ${fig.length} Fotos mit Urheber und Lizenz`);
      ok(await page.locator('.karte .plakette.nr1').count() === k, `${tag} Bereich ${b.id}: Nr. 1 auf jeder Karte`);
      await quer('Bereich ' + b.id);
    }
    ok(fotos >= 13, `${tag} freie Fotos insgesamt: ${fotos}`);
    await page.evaluate(() => { location.hash = '#/b/technik'; });
    await page.waitForSelector('.karten[data-b="technik"]');
    await tippPruef(page, tag, 'Bereich technik');
    await page.screenshot({ path: path.join(BILDER, `gral-${tag}-essenz.png`) });
    // Bücher: Filter „Kostenlos lesen“ und eigene Liste
    await page.evaluate(() => { location.hash = '#/b/buecher-weltliteratur'; });
    await page.waitForSelector('.karten[data-b="buecher-weltliteratur"]');
    const vorF = await page.locator('.karte').count();
    await page.click('[data-aktion="frei-bereich"]');
    const nachF = await page.locator('.karte').count();
    ok(nachF > 0 && nachF <= vorF, `${tag} Filter „Kostenlos lesen“ (${nachF}/${vorF} Karten)`);
    await page.click('[data-aktion="frei-bereich"]');
    ok(await page.locator('.karte').count() === vorF, `${tag} Filter „Kostenlos lesen“ wieder aus`);
    await page.evaluate(() => { location.hash = '#/kostenlos-lesen'; });
    await page.waitForSelector('.frei-liste li');
    ok(await page.locator('.frei-liste li').count() === index.frei_n, `${tag} Kostenlos lesen: ${index.frei_n} Werke`);
    await quer('Kostenlos lesen');
    await tippPruef(page, tag, 'Kostenlos lesen');
    await page.screenshot({ path: path.join(BILDER, `gral-${tag}-frei.png`) });
    await page.evaluate(() => { location.hash = '#/b/buecher-deutsch'; });
    await page.waitForSelector('.karten[data-b="buecher-deutsch"]');
    await page.waitForTimeout(300);
    ok(await page.locator('figure.bild figcaption').count() >= 1, `${tag} freie Bilder mit Lizenzzeile`);
    await page.evaluate(() => { location.hash = '#/b/musik-hardware'; });
    await page.waitForSelector('.karten[data-b="musik-hardware"]');
    await page.click('[data-aktion="preis-bereich"][data-p="200"]');
    const k200 = await page.locator('.karte').count();
    await page.click('[data-aktion="preis-bereich"][data-p="alle"]');
    ok(k200 <= await page.locator('.karte').count(), `${tag} Preisfilter im Bereich (${k200})`);
    await page.screenshot({ path: path.join(BILDER, `gral-${tag}-bereich.png`) });

    for (const [hash, sel, name] of [['#/merkliste', '.treffer', 'Merkliste'], ['#/neu', '.neu-liste li', 'Neu geprüft'], ['#/vr-frage', '.vr-karte h1', 'VR-Frage']]) {
      await page.evaluate((h) => { location.hash = h; }, hash);
      await page.waitForSelector(sel);
      ok(true, `${tag} ${name}`);
      await quer(name);
    }
    await page.screenshot({ path: path.join(BILDER, `gral-${tag}-vr.png`) });

    // Ab 18
    await page.evaluate(() => { location.hash = '#/ab18'; });
    await page.waitForSelector('.tor');
    ok(true, `${tag} Ab 18: Altersabfrage`);
    await quer('Altersabfrage');
    await page.click('[data-aktion="ab18-ja"]');
    await page.waitForSelector('.kachel');
    ok(await page.locator('.kachel').count() === ab.bereiche.length, `${tag} Ab 18: ${ab.bereiche.length} Bereiche`);
    for (const b of ab.bereiche) {
      await page.evaluate((id) => { location.hash = '#/ab18/b/' + id; }, b.id);
      await page.waitForSelector(`.karten[data-b="${b.id}"]`);
      ok(await page.locator('.karte').count() === b.anzahl, `${tag} Ab 18 ${b.id}: Karten`);
      ok(await page.locator('main img').count() === 0, `${tag} Ab 18 ${b.id}: keine Bilder`);
      await quer('Ab 18 ' + b.id);
    }
    await page.reload();
    await page.evaluate(() => { location.hash = '#/ab18'; });
    await page.waitForSelector('.kachel');
    ok(true, `${tag} Ab 18: Bestätigung bleibt im Gerät`);

    // Offline (Service Worker)
    await page.evaluate(() => { location.hash = '#/'; });
    await page.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller, null, { timeout: 15000 }).catch(() => {});
    const hatSw = await page.evaluate(() => !!(navigator.serviceWorker && navigator.serviceWorker.controller));
    ok(hatSw, `${tag} Service Worker aktiv`);
    if (hatSw) {
      await ctx.setOffline(true);
      await page.reload();
      await page.waitForSelector('.kachel', { timeout: 10000 }).catch(() => {});
      ok(await page.locator('.kachel').count() === index.bereiche.length, `${tag} offline: Startseite lädt`);
      await page.evaluate(() => { location.hash = '#/b/musik-hardware'; });
      const off = await page.waitForSelector('.karten[data-b="musik-hardware"]', { timeout: 8000 }).then(() => true, () => false);
      ok(off, `${tag} offline: schon geöffneter Bereich lädt`);
      await ctx.setOffline(false);
    }
    const echteFehler = konsole.filter((t) => !/net::ERR_INTERNET_DISCONNECTED/.test(t));
    ok(echteFehler.length === 0, `${tag} Konsole ohne Fehler/Warnungen${echteFehler.length ? ': ' + echteFehler.slice(0, 5).join(' | ') : ''}`);
    await ctx.close();
  }
  await browser.close();
  server.close();
  console.log(pruef.join('\n'));
  console.log(fehler.length ? `\n${fehler.length} FEHLER` : `\nAlles in Ordnung (${pruef.length} Prüfungen)`);
  process.exit(fehler.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
