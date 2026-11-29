// Kurzer Prüflauf: node skripte/pruefung.js [port]
// Startet einen kleinen Server und prüft hochkant / quer / aufgeklappt: Konsole, Filter, Suche, Gericht,
// Portionsrechner, Schritte, Kochmodus, Zufall, Favoriten, Tippflächen, kein seitliches Scrollen.
// Fassung 7: Länderseite (Das Gericht des Landes, Mehr aus …), Daten je Land, Filter weltberühmt, Herz auf Karten, Beinoten-Suche.
// Prüfbilder landen in _pruefung/ (nur zur Kontrolle, nicht veröffentlichen).
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const WURZEL = path.join(__dirname, '..');
const BILDER = path.join(WURZEL, '_pruefung');
const PORT = +(process.argv[2] || 8766);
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

async function lauf(browser, name, vp) {
  console.log(`\n== ${name} ${vp.width}×${vp.height}`);
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: true });
  const page = await ctx.newPage();
  const konsole = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') konsole.push(m.text()); });
  page.on('pageerror', (e) => konsole.push('pageerror: ' + e.message));
  const geladen = [];
  page.on('request', (r) => { if (r.url().includes('/daten/app/')) geladen.push(path.basename(r.url())); });
  const bild = (n) => page.screenshot({ path: path.join(BILDER, `${name}-${n}.png`) });
  const quer = () => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

  const t0 = Date.now();
  await page.goto(`http://localhost:${PORT}/`);
  await page.waitForSelector('.karte');
  console.log(`  Start fertig nach ${Date.now() - t0} ms`);
  const ohneKurz = geladen.filter((x) => x !== 'kurz.json');   // Kurztexte dürfen gleich nach dem Start kommen
  ok(ohneKurz.length === 1 && ohneKurz[0] === 'index.json', `beim Start nur index.json (+ kurz.json) geladen (${geladen.join(', ')})`);
  ok((await page.$$('.karte')).length >= 190, `Länderkarten: ${(await page.$$('.karte')).length}`);
  ok((await page.$$('.highlight')).length === 3, 'drei Highlights (Weltberühmt, Chili, Koshari)');
  ok(await quer() <= 0, 'kein seitliches Scrollen (Start)');
  await bild('1-start');

  // Filter
  await page.click('.chip[data-f="afrika"]');
  const afr = await page.$$eval('.karte', (k) => k.map((x) => x.dataset.k));
  ok(afr.length >= 50 && afr.every((k) => k === 'afrika'), `Filter Afrika: ${afr.length} Karten, alle Afrika`);
  await page.click('.chip[data-f="europa"]');
  const eu = await page.$$eval('.karte .karte-land', (k) => k.map((x) => x.textContent));
  ok(eu.includes('Türkei') && eu.includes('Deutschland') && eu.includes('Irland') && eu.includes('Vereinigtes Königreich'), `Filter Europa enthält Türkei, Deutschland, Irland, UK (${eu.length})`);
  ok(new Set(eu).size === eu.length, 'jedes Land nur einmal');
  await bild('2-filter-europa');
  await page.click('.chip[data-f="alle"]');

  // Suche
  await page.fill('#suche', 'koshari');
  await page.waitForTimeout(150);
  const t1 = await page.$$eval('.zeile b', (b) => b.map((x) => x.textContent));
  ok(t1[0] === 'Koshari', `Suche „koshari“ → ${t1.slice(0, 3).join(', ')}`);
  await page.fill('#suche', 'Kasekuchen');
  await page.waitForTimeout(150);
  const t2 = await page.$$eval('.zeile b', (b) => b.map((x) => x.textContent));
  ok(t2.some((x) => /Käsekuchen/.test(x)), `Suche ohne Umlaut „Kasekuchen“ → ${t2.slice(0, 2).join(', ')}`);
  await page.fill('#suche', 'peru');
  await page.waitForTimeout(150);
  const t3 = await page.$$eval('.zeile small', (b) => b.map((x) => x.textContent));
  ok(t3.length >= 7 && t3.slice(0, 7).every((x) => x.startsWith('Peru')), `Suche „peru“ → ${t3.length} Treffer, die Gerichte aus Peru zuerst`);
  await bild('3-suche');
  await page.fill('#suche', 'xyzzy');
  await page.waitForTimeout(150);
  ok(await page.isVisible('.leer'), 'leere Suche zeigt Hinweis');
  await page.click('#suche-x');

  // Gericht: Koshari öffnen, Portionsrechner
  await page.fill('#suche', 'koshari');
  await page.waitForTimeout(150);
  await page.click('.zeile');
  await page.waitForSelector('.zutat');
  ok(geladen.includes('l-eg.json') && geladen.filter((x) => /^l-/.test(x)).length === 1, `erst beim Öffnen nur Ägypten nachgeladen: ${geladen.join(', ')}`);
  ok(await page.isVisible('.zeitleiste') && (await page.$$('.zl-punkt')).length >= 3, 'Zeitleiste da');
  ok((await page.$$('.echt-liste li')).length >= 2, 'Echt vs. Abwandlung da');
  ok((await page.$$('.quellen a[target="_blank"]')).length >= 1, 'Quellen-Links öffnen außerhalb');
  const vorher = await page.$$eval('.zutat .menge', (m) => m.map((x) => x.textContent));
  const p0 = +(await page.textContent('#portionen-zahl b'));
  await page.click('[data-p="1"]');
  await page.click('[data-p="1"]');
  const p1 = +(await page.textContent('#portionen-zahl b'));
  const nachher = await page.$$eval('.zutat .menge', (m) => m.map((x) => x.textContent));
  ok(p1 === p0 + 2, `Portionen ${p0} → ${p1}`);
  ok(vorher.join('|') !== nachher.join('|'), `Mengen umgerechnet: ${vorher[0]} → ${nachher[0]}`);
  const z = (s) => parseFloat(s.replace(/[^\d,]/g, '').replace(',', '.'));
  const gZeile = vorher.findIndex((x) => / g$/.test(x));
  if (gZeile >= 0) {
    const erwart = z(vorher[gZeile]) * (p1 / p0);
    ok(Math.abs(z(nachher[gZeile]) - erwart) / erwart < 0.08, `Gramm richtig skaliert: ${vorher[gZeile]} ×${p1}/${p0} → ${nachher[gZeile]}`);
  }
  await page.click('.zutat');
  ok(await page.getAttribute('.zutat', 'aria-pressed') === 'true', 'Zutat abhaken');
  await page.click('.schritt');
  ok(await page.getAttribute('.schritt', 'aria-pressed') === 'true', 'Schritt abhaken');
  ok(/1 von/.test(await page.textContent('#schritt-zahl')), 'Fortschritt zählt');
  ok(await quer() <= 0, 'kein seitliches Scrollen (Gericht)');
  await bild('4-gericht');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await bild('4b-gericht-unten');

  // Kochmodus
  await page.click('#aktion-kochen');
  await page.waitForSelector('#kochen:not([hidden])');
  ok(/\/kochen$/.test(page.url()), 'Kochmodus hat eigene Adresse (Zurück schließt)');
  const s1 = await page.textContent('#kochen-zaehler');
  await page.click('#kochen-weiter');
  await page.waitForTimeout(300);
  const s2 = await page.textContent('#kochen-zaehler');
  ok(s1 !== s2, `Kochmodus weiter: ${s1} → ${s2}`);
  ok((await page.textContent('#wach-text')).length > 3, `Wach-Anzeige: ${await page.textContent('#wach-text')}`);
  await page.click('#kochen-zutaten-knopf');
  ok(await page.isVisible('#kochen-zutaten'), 'Zutaten im Kochmodus');
  await bild('5-kochmodus');
  await page.click('#kochen-zutaten-zu');
  const timer = await page.$('.timer-knopf');
  if (timer) { await timer.click(); await page.waitForTimeout(700); ok(await page.isVisible('.timer-knopf.laeuft'), 'Timer läuft'); await page.click('.timer-knopf.laeuft'); }
  await page.goBack();
  await page.waitForTimeout(200);
  ok(await page.isHidden('#kochen'), 'Zurück schließt den Kochmodus');

  // Favorit
  await page.click('#aktion-merken');
  ok(await page.textContent('#merk-zahl') === '1', 'Favorit zählt');

  // Spanien: Käsekuchen richtig benannt, weltberühmt, alle Gerichte als Reiter + Länderseite
  await page.goto(`http://localhost:${PORT}/#/g/es-tarta-de-queso-de-la-vina`);
  await page.waitForSelector('.zutat');
  ok(/^Baskischer Käsekuchen$/.test(await page.textContent('.g-held h1')) && /San Sebastián/.test(await page.textContent('.g-held')), `Spanien-Käsekuchen heißt „${await page.textContent('.g-held h1')}“ (San Sebastián)`);
  ok(await page.isVisible('.abzeichen.welt'), 'Käsekuchen trägt die Plakette „weltberühmt“');
  ok((await page.$$('.g-tab[href^="#/g/"]')).length >= 8 && await page.isVisible('.g-tab.alle[href="#/l/es"]'), `Spanien: ${(await page.$$('.g-tab[href^="#/g/"]')).length} Gerichte als Reiter + Länderseite`);

  // Länderseite Deutschland: Gericht des Landes groß, darunter „Mehr aus Deutschland“
  await page.goto(`http://localhost:${PORT}/#/l/de`);
  await page.waitForSelector('#land .gk');
  const deRef = await page.textContent('#land .gk.gross .gk-text b');
  const deAlle = await page.$$eval('#land .gk .gk-text b', (b) => b.map((x) => x.textContent));
  ok(/Das Gericht des Landes/.test(await page.textContent('#h-ref')) && /Bratwurst/.test(deRef), `Deutschland: Gericht des Landes = ${deRef}`);
  ok(deAlle.length >= 6 && /Mehr aus Deutschland/.test(await page.textContent('#h-mehr')), `Deutschland: ${deAlle.length} Gerichte, „Mehr aus Deutschland“`);
  await page.waitForSelector('#l-warum:not([hidden])', { timeout: 4000 }).catch(() => {});
  ok(await page.isVisible('#l-warum'), '„Warum dieses Gericht?“ mit Begründung');
  ok(await quer() <= 0, 'kein seitliches Scrollen (Länderseite)');
  await bild('4c-land-de');
  // Herz auf einer Karte → Favoriten
  const herz = page.locator('#land .gk:not(.gross) .herz').first();
  await herz.click();
  ok(await herz.getAttribute('aria-pressed') === 'true' && await page.textContent('#merk-zahl') === '2', 'Herz auf der Karte legt zu den Favoriten');
  // Tschechien
  await page.goto(`http://localhost:${PORT}/#/l/cz`);
  await page.waitForSelector('#land .gk');
  const cz = await page.textContent('#land');
  ok(/Svíčková/.test(cz) && /Szegediner Gulasch/.test(cz), 'Tschechien: Svíčková und Szegediner Gulasch');
  // Mauretanien: Gericht des Landes steht bei Senegal (Verweis)
  await page.goto(`http://localhost:${PORT}/#/l/mr`);
  await page.waitForSelector('#land .gk');
  ok(await page.isVisible('.l-verweis') && /^#\/g\/sn-/.test(await page.getAttribute('#land .gk.gross .gk-link', 'href')), 'Mauretanien: Verweis auf das Rezept bei Senegal');
  // Filter weltberühmt
  await page.goto(`http://localhost:${PORT}/#/`);
  await page.fill('#suche', '');
  await page.waitForSelector('.karte');
  await page.click('.chip[data-welt]');
  const wk = await page.$$eval('#start-inhalt .gk', (k) => k.map((x) => !!x.querySelector('.plakette')));
  ok(wk.length >= 60 && wk.every(Boolean), `Filter weltberühmt: ${wk.length} Gerichte, alle mit Plakette`);
  await bild('4d-weltberuehmt');
  await page.click('.chip[data-welt]');
  ok((await page.$$('.karte')).length >= 190, 'Filter weltberühmt aus: wieder alle Länder');
  // Suche: Originalname und Beinote
  await page.focus('#suche');
  await page.waitForFunction(() => performance.getEntriesByType('resource').some((e) => e.name.endsWith('kurz.json')), null, { timeout: 4000 }).catch(() => {});
  await page.waitForTimeout(150);
  await page.fill('#suche', 'svickova');
  await page.waitForTimeout(200);
  ok((await page.$$eval('.zeile small', (b) => b.map((x) => x.textContent))).some((x) => /Tschechien/.test(x)), 'Suche Originalname „svickova“ findet Tschechien');
  await page.fill('#suche', 'dumplings');
  await page.waitForTimeout(200);
  ok((await page.$$eval('.zeile b', (b) => b.map((x) => x.textContent))).includes('Jiaozi'), 'Suche Beinote „dumplings“ findet Jiaozi');
  await page.fill('#suche', 'swedish meatballs');
  await page.waitForTimeout(200);
  ok((await page.$$eval('.zeile b', (b) => b.map((x) => x.textContent))).some((x) => /Fleischbällchen/.test(x)), 'Suche Beinote „swedish meatballs“ findet Köttbullar');
  await page.click('#suche-x');
  // USA: Jamie Oliver nur als Link
  await page.goto(`http://localhost:${PORT}/#/g/us-chili-con-carne`);
  await page.waitForSelector('.zutat');
  const jo = await page.$$eval('.zl-version a', (a) => a.map((x) => x.href));
  ok(jo.some((u) => u.includes('jamieoliver.com')), 'Chili: berühmte Version nur verlinkt');

  // Merkliste
  await page.goto(`http://localhost:${PORT}/#/merkliste`);
  await page.reload();
  await page.waitForSelector('.merk-kopf');
  ok((await page.$$('.merk-zeile')).length === 2, 'Favoriten zeigen beide Gerichte (bleiben nach Neuladen; alte Adresse #/merkliste geht weiter)');
  await bild('6-merkliste');

  // Zufall
  await page.goto(`http://localhost:${PORT}/#/`);
  await page.fill('#suche', '');
  await page.waitForSelector('.karte');
  await page.click('#zufall-knopf');
  await page.waitForSelector('#zufall:not([hidden]) .zufall-karte b');
  const zf1 = await page.textContent('#zufall-karte b');
  await page.click('#zufall-nochmal');
  const zf2 = await page.textContent('#zufall-karte b');
  ok(zf1 !== zf2, `Zufall würfelt neu: ${zf1} → ${zf2}`);
  await page.waitForTimeout(500);
  await bild('7-zufall');
  await page.click('#zufall-ansehen');
  await page.waitForSelector('.g-held h1');
  ok((await page.textContent('.g-held h1')) === zf2, 'Zufall → Ansehen öffnet das Gericht');

  // Tippflächen auf Start und Gericht
  for (const adr of ['#/', '#/g/eg-kushari', '#/l/de', '#/l/mr', '#/favoriten']) {
    await page.goto(`http://localhost:${PORT}/${adr}`);
    if (adr === '#/') await page.fill('#suche', '');
    await page.waitForSelector({ '#/': '.karte', '#/favoriten': '.merk-zeile' }[adr] || (adr.startsWith('#/l/') ? '#land .gk' : '.zutat'));
    if (adr.startsWith('#/l/')) await page.click('#l-warum summary').catch(() => {});
    const klein = await page.evaluate(() => Array.from(document.querySelectorAll('button, a, input, summary')).filter((e) => {
      const r = e.getBoundingClientRect(); if (!r.width || !r.height) return false;
      if (e.closest('[hidden]') || e.classList.contains('sprung')) return false;
      return r.height < 40 || r.width < 40;
    }).map((e) => `${e.tagName.toLowerCase()}.${e.className} ${Math.round(e.getBoundingClientRect().width)}×${Math.round(e.getBoundingClientRect().height)}`));
    ok(klein.length === 0, `Tippflächen ≥ 40 px (${adr})${klein.length ? ': ' + klein.slice(0, 5).join('; ') : ''}`);
  }

  // Dunkel
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto(`http://localhost:${PORT}/#/g/jp-sushi`);
  await page.waitForSelector('.zutat');
  await bild('8-dunkel');

  ok(konsole.length === 0, `keine Konsolenfehler${konsole.length ? ': ' + konsole.slice(0, 3).join(' | ') : ''}`);
  await ctx.close();
}

(async () => {
  fs.mkdirSync(BILDER, { recursive: true });
  await new Promise((r) => server.listen(PORT, r));
  const browser = await chromium.launch();
  try {
    await lauf(browser, 'hochkant', { width: 428, height: 926 });
    await lauf(browser, 'quer', { width: 926, height: 428 });
    await lauf(browser, 'aufgeklappt', { width: 760, height: 1000 });
  } catch (e) {
    fehler.push('Abbruch: ' + e.message.split('\n')[0]);
    console.log('ABBRUCH', e.message);
  }
  await browser.close();
  server.close();
  console.log(fehler.length ? `\n${fehler.length} Fehler:\n - ${fehler.join('\n - ')}` : '\nAlles grün.');
  process.exit(fehler.length ? 1 : 0);
})();
