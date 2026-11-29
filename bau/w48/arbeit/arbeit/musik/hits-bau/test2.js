// Prüflauf Hit-Archiv 2 (Entdecken): node test2.js <port>   (NODE_PATH=$(npm root -g))
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const PORT = process.argv[2] || '8766';
const BASIS = `http://127.0.0.1:${PORT}/`;
const FOTOS = path.join(__dirname, 'fotos2');
fs.mkdirSync(FOTOS, { recursive: true });
const GROESSEN = [[428, 926], [926, 428], [760, 1000]];
const bericht = [];

async function kleineZiele(page) {
  return page.evaluate(() => {
    const zu = [];
    document.querySelectorAll('a[href], button, [role="tab"], input').forEach(el => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const st = getComputedStyle(el);
      if (st.visibility === 'hidden' || st.display === 'none') return;
      if (el.closest('[hidden]') || el.closest('.sheet:not(.offen)')) return;
      if (el.classList.contains('skip')) return;
      let h = r.height, w = r.width;
      if (el.classList.contains('chip')) h += 6;
      if (h < 44 - 0.5 || w < 44 - 0.5) zu.push((el.getAttribute('class') || el.tagName) + ' ' + Math.round(w) + 'x' + Math.round(h) + ' „' + (el.textContent || '').trim().slice(0, 30) + '“');
    });
    return zu;
  });
}
async function ueberlauf(page) { return page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth); }
async function warte(page, sel, ms) { await page.waitForSelector(sel, { timeout: ms || 8000 }); await page.waitForTimeout(120); }

(async () => {
  const browser = await chromium.launch();
  for (const [w, h] of GROESSEN) {
    const tag = `${w}x${h}`;
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true });
    const page = await ctx.newPage();
    const fehler = [];
    let offlinePhase = false; // beabsichtigte Netzfehler im Offline-Teil zählen nicht
    page.on('console', m => { if (m.type() === 'error' && !(offlinePhase && /ERR_FAILED|ERR_INTERNET_DISCONNECTED/.test(m.text()))) fehler.push('console: ' + m.text()); });
    page.on('pageerror', e => fehler.push('pageerror: ' + e.message));
    const ok = (bed, text) => bericht.push(`${tag} ${bed ? 'OK ' : 'FEHLER'} ${text}`);
    async function pruefeSeite(name) {
      const k = await kleineZiele(page);
      ok(!k.length, 'Tippflächen ' + name + (k.length ? ' ' + k.slice(0, 5).join(' | ') : ''));
      const u = await ueberlauf(page);
      ok(u <= 0, 'kein seitliches Scrollen ' + name + ' (' + u + ')');
    }

    // Start: Entdecken-Kacheln
    await page.goto(BASIS, { waitUntil: 'networkidle' });
    await warte(page, '.e-kachel');
    ok(await page.locator('.e-kachel').count() === 4, 'Start: 4 Entdecken-Kacheln');
    ok(await page.locator('.kachel').count() === 8, 'Start: Jahrzehnt-Kacheln unverändert (8)');
    await pruefeSeite('Start');
    await page.screenshot({ path: path.join(FOTOS, `${tag}-a-start.png`) });

    // Kalender über die Kachel
    await page.locator('.e-kal').click();
    await warte(page, '.kal-karte');
    ok(/#\/kalender/.test(page.url()), 'Kachel öffnet Kalender');
    const proben = [
      ['1960-03-12', 'Banjo Boy', false, 'Monatsliste'],
      ['1985-01-01', 'The Wild Boys', true, 'Chartwoche'],
      ['1998-06-15', 'Ein Schwein namens Männer', true, 'Chartwoche'],
      ['2026-11-01', 'Housewife', true, 'Chartwoche'],
    ];
    for (const [d, titel, archiv, art] of proben) {
      await page.fill('#kal-d', d);
      await page.dispatchEvent('#kal-d', 'change');
      await page.waitForFunction(dd => location.hash.indexOf(dd) >= 0 && document.querySelector('.kal-karte[data-land="de"] .k-titel'), d, { timeout: 8000 });
      await page.waitForTimeout(200);
      const t = await page.textContent('.kal-karte[data-land="de"] .k-titel');
      const zeit = await page.textContent('.kal-karte[data-land="de"] .kal-zeit');
      const hatArchiv = await page.locator('.kal-karte[data-land="de"] .archiv-knopf').count() > 0;
      const kauf = await page.getAttribute('.kal-karte[data-land="de"] .kauf-gross', 'href');
      const video = await page.locator('.kal-karte[data-land="de"] .knopf.video').count();
      ok(t.trim() === titel, `Kalender ${d}: „${t.trim()}“ (${zeit.trim()})`);
      ok(zeit.indexOf(art) === 0, `Kalender ${d}: Art ${art}`);
      ok(hatArchiv === archiv, `Kalender ${d}: Archiv-Link ${archiv ? 'da' : 'nicht da (vor 1977)'}`);
      ok(/^https:\/\/music\.apple\.com\/de\/search\?term=/.test(kauf || '') && video === 1, `Kalender ${d}: Kauf- und Video-Knopf`);
      if (d === '1985-01-01') {
        const href = await page.getAttribute('.kal-karte[data-land="de"] .archiv-knopf', 'href');
        ok(href === 'https://www.offiziellecharts.de/charts/single/for-date-473295600000', 'Archiv-Link 31.12.1984 = 0:00 Uhr MEZ (' + href.slice(-15) + ')');
      }
    }
    await page.screenshot({ path: path.join(FOTOS, `${tag}-b-kalender-2026.png`) });
    await pruefeSeite('Kalender');
    // Blättern
    await page.fill('#kal-d', '1985-01-01'); await page.dispatchEvent('#kal-d', 'change');
    await page.waitForTimeout(300);
    await page.click('[data-kal="weiter"]');
    await page.waitForFunction(() => location.hash.indexOf('1985-01-07') >= 0, null, { timeout: 5000 }).catch(() => {});
    ok(page.url().indexOf('1985-01-07') >= 0, 'Kalender: „Nächste Ausgabe“ springt auf 7.1.1985');
    await page.click('[data-kal="zurueck"]');
    await page.waitForFunction(() => location.hash.indexOf('1985-01-06') >= 0, null, { timeout: 5000 }).catch(() => {});
    ok(page.url().indexOf('1985-01-06') >= 0, 'Kalender: „Vorige Ausgabe“ springt zurück');
    // Lücke und 50er
    await page.fill('#kal-d', '1960-12-15'); await page.dispatchEvent('#kal-d', 'change');
    await page.waitForTimeout(400);
    ok((await page.textContent('#kal-erg')).indexOf('Keine Ausgabe') >= 0, 'Kalender: Lücke Dezember 1960 erklärt');
    await page.fill('#kal-d', '1957-05-20'); await page.dispatchEvent('#kal-d', 'change');
    await page.waitForTimeout(500);
    ok(await page.locator('.kal-karte[data-land="us"]').count() === 1 && await page.locator('.kal-karte[data-land="uk"]').count() === 1, 'Kalender 1957: auch USA und Großbritannien');
    await page.screenshot({ path: path.join(FOTOS, `${tag}-c-kalender-1957.png`), fullPage: true });
    // Liedkarte aus dem Kalender
    await page.fill('#kal-d', '1998-06-15'); await page.dispatchEvent('#kal-d', 'change');
    await page.waitForTimeout(400);
    await page.locator('.kal-karte[data-land="de"] a[href^="#/lied/"]').click();
    await warte(page, '.sheet.offen .karte');
    ok(true, 'Kalender: Liedkarte öffnet sich');
    await page.locator('.sheet-zu').click();
    await page.waitForTimeout(400);
    ok(page.url().indexOf('1998-06-15') >= 0, 'Kalender bleibt nach Schließen der Liedkarte auf dem Datum');

    // Jahrbuch
    await page.goto(BASIS + '#/jahrbuch');
    await warte(page, '.jb-zeile');
    ok(await page.locator('.jb-zeile').count() >= 70, 'Jahrbuch: Kapitel 1950–2026 (' + await page.locator('.jb-zeile').count() + ')');
    await pruefeSeite('Jahrbuch');
    await page.locator('.jb-zeile[href="#/jahr/1985"]').click();
    await warte(page, '.jb-lauf');
    ok((await page.textContent('.jb-jahreshit')).indexOf('Live Is Life') >= 0, 'Jahr 1985: Jahreshit „Live Is Life“');
    ok(await page.locator('.jb-lauf').count() >= 10, 'Jahr 1985: Nummer-eins-Liste (' + await page.locator('.jb-lauf').count() + ')');
    ok(await page.locator('.jb-neu-k').count() >= 5, 'Jahr 1985: neue Interpreten (' + await page.locator('.jb-neu-k').count() + ')');
    await pruefeSeite('Jahr 1985');
    await page.screenshot({ path: path.join(FOTOS, `${tag}-d-jahr-1985.png`) });
    await page.locator('.jb-lauf-haupt').nth(3).click();
    await warte(page, '.sheet.offen .karte');
    ok(true, 'Jahr: Lauf öffnet Liedkarte');
    // Steckbrief aus der Liedkarte
    await page.locator('.sheet.offen .verweise a[href^="#/k/"]').first().click();
    await warte(page, '.sb-karte');
    ok(/#\/k\//.test(page.url()) && await page.locator('.sb-name').count() === 1, 'Liedkarte → Steckbrief: ' + (await page.textContent('.sb-name')));
    ok((await page.textContent('.sb-raster')).indexOf('Gab es sie schon vorher?') >= 0, 'Steckbrief: „Gab es sie schon vorher?“');
    ok(await page.locator('.treffer a[href^="#/lied/"]').count() >= 1, 'Steckbrief: Lieder im Archiv');
    await pruefeSeite('Steckbrief');
    await page.screenshot({ path: path.join(FOTOS, `${tag}-e-steckbrief.png`) });
    await page.locator('a[data-zurueck]').click();
    await page.waitForTimeout(500);
    ok(/#\/(lied|jahr)\//.test(page.url()), 'Steckbrief: Zurück führt in der App zurück (' + page.url().split('#')[1] + ')');

    // Künstler A–Z
    await page.goto(BASIS + '#/kuenstler?b=M');
    await warte(page, '#az-liste .treffer-z');
    ok(await page.locator('#az-liste .treffer-z').count() > 20, 'Künstler A–Z: Buchstabe M');
    await page.fill('#az-q', 'queen');
    await page.waitForTimeout(200);
    ok((await page.textContent('#az-liste')).indexOf('Queen') >= 0, 'Künstler A–Z: Filter „queen“');
    await pruefeSeite('Künstler A–Z');

    // Stammbaum
    await page.goto(BASIS + '#/stile');
    await warte(page, 'svg.baum .b-k');
    ok(await page.locator('svg.baum .b-k').count() === 102, 'Stammbaum: 102 Stile gezeichnet');
    ok(await page.locator('svg.baum .b-kanten path').count() >= 280, 'Stammbaum: Verbindungen (' + await page.locator('svg.baum .b-kanten path').count() + ')');
    await pruefeSeite('Stammbaum');
    await page.screenshot({ path: path.join(FOTOS, `${tag}-f-stammbaum.png`) });
    await page.locator('svg.baum .b-k[data-id="disco"]').scrollIntoViewIfNeeded();
    await page.locator('svg.baum .b-k[data-id="disco"]').click();
    await warte(page, 'svg.mini-baum');
    ok(/#\/stil\/disco$/.test(page.url()), 'Stammbaum: Tipp auf Disco öffnet den Stil');
    const t3 = await page.textContent('#haupt');
    ok(['Was war neu?', 'Technik', 'Wegbereiter', 'Typische Hits'].every(x => t3.indexOf(x) >= 0), 'Stil: Erklärung, Technik, Wegbereiter, Hits');
    await pruefeSeite('Stil Disco');
    await page.screenshot({ path: path.join(FOTOS, `${tag}-g-disco.png`) });
    await page.locator('svg.mini-baum .mb-k[href="#/stil/funk"]').click();
    await warte(page, 'svg.mini-baum');
    ok(/#\/stil\/funk$/.test(page.url()), 'Mini-Stammbaum: Wurzel Funk antippbar');
    const imArchiv = page.locator('.treffer a[href^="#/lied/"]').first();
    if (await imArchiv.count()) { await imArchiv.click(); await warte(page, '.sheet.offen .karte'); ok(true, 'Stil: typischer Hit springt ins Archiv'); }
    else ok(false, 'Stil Funk: kein Hit im Archiv');

    // Chartgeschichte
    await page.goto(BASIS + '#/charts');
    await warte(page, '.g-zeit li');
    ok((await page.textContent('#haupt')).indexOf('Wöchentlich – nicht täglich') >= 0, 'Chartgeschichte: seit wann, wer zählt, wöchentlich');
    await pruefeSeite('Chartgeschichte');

    // Suche: Interpreten und Stile
    await page.goto(BASIS);
    await warte(page, '#q');
    await page.fill('#q', 'disco');
    await page.waitForSelector('.such-gruppen a[href="#/stil/disco"]', { timeout: 8000 }).catch(() => {});
    ok(await page.locator('.such-gruppen a[href="#/stil/disco"]').count() === 1, 'Suche „disco“ findet den Stil');
    await page.fill('#q', 'abba');
    await page.waitForTimeout(300);
    ok(await page.locator('.such-gruppen a[href="#/k/abba"]').count() === 1, 'Suche „abba“ findet den Steckbrief');
    await pruefeSeite('Suche');
    await page.screenshot({ path: path.join(FOTOS, `${tag}-h-suche.png`) });

    // Offline (nur einmal, hochkant)
    if (w === 428) {
      await page.goto(BASIS + '#/kalender?d=1985-01-01');
      await page.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready);
      await page.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller, null, { timeout: 8000 }).catch(() => {});
      await page.reload(); // jetzt laufen alle Abrufe über den Service Worker
      await warte(page, '.kal-karte');
      await page.goto(BASIS + '#/jahr/1985'); await warte(page, '.jb-lauf');
      await ctx.setOffline(true);
      offlinePhase = true;
      await page.reload();
      await warte(page, '.kal-karte, .jb-lauf', 8000).catch(() => {});
      ok(await page.locator('.jb-lauf').count() > 0, 'Offline: Jahr 1985 lädt aus dem Speicher');
      await page.goto(BASIS + '#/kalender?d=1988-07-01');
      await page.waitForTimeout(800);
      ok(await page.locator('.kal-karte[data-land="de"] .k-titel').count() === 1, 'Offline: Kalender 1988 (gleiches Jahrzehnt) geht');
      await page.goto(BASIS + '#/kalender?d=2012-07-01');
      await page.waitForTimeout(800);
      ok((await page.textContent('#kal-erg')).indexOf('offline') >= 0 || (await page.textContent('#kal-erg')).indexOf('Laden fehlgeschlagen') >= 0, 'Offline: nicht geladenes Jahrzehnt sagt es ehrlich');
      await page.goto(BASIS);
      await page.waitForTimeout(500);
      ok(await page.locator('.e-kachel').count() === 4, 'Offline: Startseite geht');
      await ctx.setOffline(false);
      offlinePhase = false;
    }
    ok(!fehler.length, 'keine Konsolenfehler ' + fehler.slice(0, 5).join(' | '));
    await ctx.close();
  }
  await browser.close();
  // Startgröße
  const H = path.join(__dirname, '..', 'hits');
  let roh = 0, gz = 0;
  for (const f of ['index.html', 'stil.css', 'app.js', 'merk.js', 'daten/meta.json']) {
    const b = fs.readFileSync(path.join(H, f)); roh += b.length; gz += zlib.gzipSync(b, { level: 9 }).length;
  }
  bericht.push(`Startdaten (index+css+app+merk+meta): ${(roh / 1024).toFixed(1)} KB roh / ${(gz / 1024).toFixed(1)} KB gzip`);
  for (const f of ['entdecken.js', 'daten/register.json', 'daten/jahre.json', 'daten/nr1-1980.json', 'daten/kuenstler-0.json', 'daten/stile.json']) {
    const b = fs.readFileSync(path.join(H, f));
    bericht.push(`bei Bedarf ${f}: ${(b.length / 1024).toFixed(1)} KB / ${(zlib.gzipSync(b, { level: 9 }).length / 1024).toFixed(1)} KB gzip`);
  }
  const txt = bericht.join('\n');
  fs.writeFileSync(path.join(__dirname, 'test2-ergebnis.txt'), txt + '\n');
  console.log(txt);
  console.log('FEHLER gesamt:', bericht.filter(z => z.indexOf('FEHLER') >= 0).length);
})();
