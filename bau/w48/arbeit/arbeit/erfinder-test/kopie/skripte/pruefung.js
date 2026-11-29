// Kurzer Prüflauf: node skripte/pruefung.js [port]
// Startet einen kleinen Server, prüft hochkant/quer/aufgeklappt: Konsole, Suche, Akte, Zeitleiste, Kopieren,
// Personen, Info, Tippflächen, kein seitliches Scrollen. Prüfbilder landen in _pruefung/ (nur zur Kontrolle).
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const WURZEL = path.join(__dirname, '..');
const BILDER = path.join(WURZEL, '_pruefung');
const PORT = +(process.argv[2] || 8765);
const TYPEN = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };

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

async function lauf(browser, name, vp) {
  console.log(`\n== ${name} ${vp.width}×${vp.height}`);
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: true, isMobile: false });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: `http://localhost:${PORT}` });
  const page = await ctx.newPage();
  const konsole = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') konsole.push(m.type() + ': ' + m.text()); });
  page.on('pageerror', (e) => konsole.push('pageerror: ' + e.message));
  const t0 = Date.now();
  await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'load' });
  await page.waitForSelector('.kachel');
  console.log(`  Start sichtbar nach ${Date.now() - t0} ms`);
  const breit = async () => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  ok(await breit() <= 0, 'Start: kein seitliches Scrollen');
  ok(await page.locator('.kachel').count() === 7, 'Start: 7 Bereiche');
  await page.screenshot({ path: path.join(BILDER, `${name}-1-start.png`) });

  // Tippflächen der Hauptbedienung
  const klein = await page.evaluate(() => [...document.querySelectorAll('.leiste-unten a, .chip, .suchfeld input, .kachel, .knopf')]
    .filter((el) => el.offsetParent !== null).map((el) => { const r = el.getBoundingClientRect(); return { t: (el.textContent || el.className).trim().slice(0, 30), w: r.width, h: r.height }; })
    .filter((r) => r.h < 44 || r.w < 44));
  ok(klein.length === 0, `Tippflächen ≥ 44 px${klein.length ? ' – zu klein: ' + JSON.stringify(klein.slice(0, 4)) : ''}`);

  // Suche
  await page.fill('#q', 'edison');
  await page.waitForTimeout(250);
  const treffer = await page.locator('#start-inhalt .karte').count();
  ok(treffer >= 2, `Suche „edison“: ${treffer} Akten`);
  await page.fill('#q', 'Glühbirne');
  await page.waitForTimeout(200);
  ok(await page.locator('#start-inhalt .karte h3', { hasText: 'Glühbirne' }).count() === 1, 'Suche „Glühbirne“ findet die Akte');
  await page.fill('#q', 'gluehbirne');
  await page.waitForTimeout(200);
  ok(await page.locator('#start-inhalt .karte').count() >= 1, 'Suche „gluehbirne“ (ue-Schreibweise) findet auch');
  await page.fill('#q', '1876');
  await page.waitForTimeout(200);
  ok(await page.locator('#start-inhalt .karte').count() >= 1, 'Suche nach Jahr 1876');
  await page.fill('#q', 'Froschschenkel');
  await page.waitForTimeout(1200);
  ok(await page.locator('#start-inhalt .karte').count() >= 1, 'Volltextsuche „Froschschenkel“');
  await page.screenshot({ path: path.join(BILDER, `${name}-2-suche.png`) });
  await page.fill('#q', 'glühbirne');
  await page.waitForTimeout(200);
  await page.locator('#start-inhalt .karte').first().tap();
  await page.waitForSelector('.zeitleiste .ereignis');

  // Akte
  await page.waitForTimeout(150);
  ok(await breit() <= 0, 'Akte: kein seitliches Scrollen');
  const ereignisse = await page.locator('.zeitleiste .ereignis').count();
  ok(ereignisse >= 3, `Zeitleiste: ${ereignisse} Beteiligte`);
  ok(await page.locator('.seite.bekannt h2').count() === 1 && await page.locator('.seite.zuerst h2').count() === 1, 'Gegenüberstellung Bekannt/Zuerst');
  ok(await page.locator('.ampel.a-teils').count() === 1, 'Ampel sichtbar');
  ok(await page.locator('.quellen a').count() >= 3, 'Quellen-Links');
  ok(await page.locator('.zeitstrahl .zp').count() >= 3, 'Zeitstrahl mit Punkten');
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(BILDER, `${name}-3-akte.png`) });
  await page.screenshot({ path: path.join(BILDER, `${name}-3b-akte-ganz.png`), fullPage: true });
  // Zeitstrahl antippen -> Zeitleiste
  await page.locator('#zum-strahl').tap();
  await page.waitForTimeout(800);
  const zlOben = await page.evaluate(() => document.querySelector('#zeitleiste').getBoundingClientRect().top);
  ok(zlOben < 200, `Zeitstrahl springt zur Zeitleiste (oben bei ${Math.round(zlOben)} px)`);
  // Rollen hervorheben
  await page.locator('.legende .chip').first().tap();
  const gedimmt = await page.locator('.ereignis.gedimmt').count();
  ok(gedimmt > 0, `Rolle antippen dimmt andere (${gedimmt})`);
  await page.locator('.legende .chip').first().tap();
  ok(await page.locator('.ereignis.gedimmt').count() === 0, 'Nochmal antippen hebt auf');
  // Kopieren
  await page.locator('#kopieren').scrollIntoViewIfNeeded();
  await page.locator('#kopieren').tap();
  await page.waitForTimeout(300);
  const text = await page.evaluate(() => navigator.clipboard.readText());
  ok(text.includes('ERFINDER-CHECK: Glühbirne') && text.includes('QUELLEN') && /https:\/\//.test(text) && text.includes('ZEITLEISTE'), `Diskussions-Karte kopiert (${text.length} Zeichen)`);
  ok(await page.locator('#meldung.zeigen').count() === 1, 'Meldung „Kopiert“');
  if (name === 'hochkant') fs.writeFileSync(path.join(BILDER, 'karte-gluehbirne.txt'), text);

  // Zurück-Knopf -> Startseite mit Suchtext
  await page.locator('#zurueck').tap();
  await page.waitForSelector('#q');
  ok((await page.inputValue('#q')) === 'glühbirne', 'Zurück: Suche bleibt erhalten');

  // Bereich
  await page.fill('#q', '');
  await page.waitForTimeout(150);
  await page.locator('.kachel').nth(3).tap();
  await page.waitForSelector('#bliste .karte');
  ok(await page.locator('#bliste .karte').count() >= 10, 'Bereich Computer: Liste');
  await page.locator('[data-s="vorlauf"]').tap();
  await page.locator('[data-f="mythos"]').tap();
  const myth = await page.locator('#bliste .karte').count();
  ok(myth >= 1, `Bereich-Filter Mythos: ${myth}`);
  await page.screenshot({ path: path.join(BILDER, `${name}-4-bereich.png`) });

  // Personen
  await page.locator('.leiste-unten a[data-tab="personen"]').tap();
  await page.waitForSelector('.personen-liste a');
  ok(await breit() <= 0, 'Personen: kein seitliches Scrollen');
  await page.fill('#pq', 'tesla');
  await page.waitForTimeout(200);
  ok(await page.locator('.personen-liste a').count() >= 1, 'Personensuche „tesla“');
  await page.fill('#pq', '');
  await page.locator('[data-pf="mehrfach"]').tap();
  await page.waitForTimeout(100);
  await page.screenshot({ path: path.join(BILDER, `${name}-5-personen.png`) });
  await page.locator('.personen-liste a').first().tap();
  await page.waitForSelector('.auftritt');
  const auftr = await page.locator('.auftritt').count();
  ok(auftr >= 2, `Person mit mehreren Auftritten: ${auftr}`);
  await page.screenshot({ path: path.join(BILDER, `${name}-6-person.png`) });

  // Info
  await page.locator('.leiste-unten a[data-tab="info"]').tap();
  await page.waitForSelector('.balken');
  ok(await breit() <= 0, 'Info: kein seitliches Scrollen');
  await page.screenshot({ path: path.join(BILDER, `${name}-7-info.png`) });

  // Mythos-Akte direkt (Tiefenlink) + dunkles Thema
  await page.locator('[data-thema="dark"]').tap();
  await page.goto(`http://localhost:${PORT}/#/akte/smartphone`);
  await page.waitForSelector('.zeitleiste .ereignis');
  ok(await page.locator('.kicker a').count() === 2, 'Smartphone: in zwei Bereichen');
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(BILDER, `${name}-8-dunkel.png`) });
  await page.evaluate(() => localStorage.removeItem('erfinder-thema'));

  // alle Akten einmal öffnen (Daten vollständig, keine Fehler)
  const ids = await page.evaluate(async () => (await (await fetch('daten/app/register.json')).json()).akten.map((a) => a.id));
  if (name === 'hochkant') {
    let schlecht = 0;
    for (const id of ids) {
      await page.goto(`http://localhost:${PORT}/#/akte/${id}`);
      await page.waitForSelector('.zeitleiste .ereignis', { timeout: 4000 }).catch(() => { schlecht++; });
      if (await breit() > 0) { schlecht++; console.log('    seitlich zu breit: ' + id); }
    }
    ok(schlecht === 0, `alle ${ids.length} Akten öffnen ohne Fehler und ohne seitliches Scrollen`);
  }
  ok(konsole.length === 0, `keine Konsolenfehler${konsole.length ? ': ' + konsole.slice(0, 5).join(' | ') : ''}`);
  await ctx.close();
}

async function offlineLauf(browser) {
  console.log('\n== offline (Service Worker)');
  const ctx = await browser.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const konsole = [];
  page.on('pageerror', (e) => konsole.push('pageerror: ' + e.message));
  await page.goto(`http://localhost:${PORT}/`);
  await page.waitForSelector('.kachel');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForTimeout(1500);
  await ctx.setOffline(true);
  await page.reload();
  await page.waitForSelector('.kachel', { timeout: 6000 }).catch(() => {});
  ok(await page.locator('.kachel').count() === 7, 'offline: Startseite lädt');
  await page.goto(`http://localhost:${PORT}/#/akte/telefon`);
  await page.waitForSelector('.zeitleiste .ereignis', { timeout: 6000 }).catch(() => {});
  ok(await page.locator('.zeitleiste .ereignis').count() >= 3, 'offline: Akte „Telefon“ mit Zeitleiste');
  ok(await page.locator('#offline:not([hidden])').count() === 1, 'offline: Hinweis sichtbar');
  ok(konsole.length === 0, 'offline: keine Fehler');
  await ctx.close();
}

(async () => {
  fs.mkdirSync(BILDER, { recursive: true });
  await new Promise((r) => server.listen(PORT, r));
  const browser = await chromium.launch();
  try {
    await lauf(browser, 'hochkant', { width: 428, height: 926 });
    await lauf(browser, 'quer', { width: 926, height: 428 });
    await lauf(browser, 'gefaltet', { width: 760, height: 1000 });
    await offlineLauf(browser);
  } finally {
    await browser.close();
    server.close();
  }
  console.log(fehler.length ? `\n${fehler.length} Punkte offen` : '\nAlles bestanden');
  process.exit(fehler.length ? 1 : 0);
})();
