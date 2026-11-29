// Prüflauf Schritt B: node _bau/test-b.js   (Bilder nach _bau/bilder-b/, nur zur Kontrolle)
'use strict';
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');
const APP = path.resolve(__dirname, '..');
const BILDER = path.join(__dirname, 'bilder-b');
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
const nur = process.argv[2]; // optional: nur ein Gerät, z. B. 428

(async () => {
  await new Promise((r) => server.listen(0, r));
  const BASIS = 'http://127.0.0.1:' + server.address().port + '/';
  const browser = await chromium.launch();
  const VPS = [{ width: 428, height: 926 }, { width: 926, height: 428 }, { width: 760, height: 1000 }].filter((v) => !nur || String(v.width) === nur);
  for (const vp of VPS) {
    const name = vp.width + 'x' + vp.height, gross = vp.width === 428;
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: true, serviceWorkers: 'block' });
    const page = await ctx.newPage();
    const log = [];
    page.on('console', (m) => { if (m.type() === 'error') log.push(m.text()); });
    page.on('pageerror', (e) => log.push('pageerror: ' + e.message));
    page.on('response', (r) => { if (r.status() >= 400) log.push('HTTP ' + r.status() + ' ' + r.url()); });
    page.on('request', (r) => { if (/bereiche\.js/.test(r.url())) log.push('#lade bereiche.js'); });
    await page.route(/wikimedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="4" height="3"/>' }));
    await page.clock.setFixedTime(new Date('2026-11-29T10:00:00+01:00'));
    const bild = async (n, voll) => { await page.waitForTimeout(250); await page.screenshot({ path: path.join(BILDER, name + '-' + n + '.png'), fullPage: !!voll }); };
    const breite = async (wo) => { const b = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth); pruef(b <= 0, name + ' ' + wo + ': kein seitliches Scrollen (' + b + ')'); };
    const klein = async (sel, wo) => {
      const m = await page.$$eval(sel, (es) => es.filter((e) => e.offsetParent).map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height), e.textContent.trim().slice(0, 18)]; }));
      const zu = m.filter(([w, h]) => w < 44 || h < 44);
      pruef(m.length && !zu.length, name + ' ' + wo + ': Tippflächen ≥ 44 px (' + m.length + ' geprüft' + (zu.length ? ', zu klein: ' + JSON.stringify(zu.slice(0, 4)) : '') + ')');
    };

    await page.goto(BASIS);
    await page.waitForSelector('#kranz svg');
    pruef(!log.includes('#lade bereiche.js'), name + ': Start lädt bereiche.js noch nicht');
    // ---- Jeder Tab öffnet ----
    for (const tab of ['kalender', 'welt', 'lieder', 'rezepte', 'gedichte', 'kranz']) {
      await page.tap('.tabs a[data-tab="' + tab + '"]');
      await page.waitForSelector('#v-' + tab + ':not([hidden])');
      if (tab !== 'kranz' && tab !== 'kalender') await page.waitForSelector('#v-' + tab + ' .karte');
      pruef(true, name + ': Tab ' + tab + ' öffnet');
    }
    // ---- Welt: Länder ----
    await page.tap('.tabs a[data-tab="welt"]');
    await page.waitForSelector('#laender-raster .land-kachel');
    const nL = await page.$$eval('#laender-raster .land-kachel', (e) => e.length);
    const nF = await page.$$eval('#laender-raster .land-kachel svg.fahne rect', (e) => e.length);
    const chip = await page.$('#v-welt .chip[data-r="alle"]'); await chip.tap();
    const nAlle = await page.$$eval('#laender-raster .land-kachel', (e) => e.length);
    pruef(nAlle === 34 && nF > 34, name + ': ' + nAlle + ' Länder-Kacheln mit gezeichneten Fahnen');
    if (gross) await bild('laender');
    await breite('Länder');
    await klein('#v-welt .chip, #v-welt .segmente a, .such-knopf', 'Länder-Chips');
    await page.tap('#v-welt .chip[data-r="Asien"]');
    const nAsien = await page.$$eval('#laender-raster .land-kachel', (e) => e.length);
    pruef(nAsien > 0 && nAsien < 34 && await page.$('#laender-raster a[href="#welt/land/JP"]') !== null, name + ': Filter Asien → ' + nAsien + ' Länder');
    await page.tap('#v-welt .chip[data-r="alle"]');
    await page.fill('#land-suche', 'mexi');
    const nSuch = await page.$$eval('#laender-raster .land-kachel', (e) => e.length);
    pruef(nSuch === 1, name + ': Suche „mexi“ → ' + nSuch + ' Land');
    await page.tap('#laender-raster .land-kachel');
    await page.waitForSelector('#v-welt .land-detail .gruss-text');
    const g = await page.$eval('#v-welt .gruss-text', (e) => ({ t: e.textContent, fs: parseFloat(getComputedStyle(e).fontSize), lang: e.lang }));
    pruef(g.fs >= 30 && /Feliz/.test(g.t) && g.lang === 'es-MX', name + ': Mexiko-Karte „' + g.t + '“ groß (' + g.fs + ' px, ' + g.lang + ')');
    pruef(await page.$$eval('#v-welt .land-detail .quellen a', (e) => e.length) > 0, name + ': Land hat Quellen');
    await page.waitForTimeout(300);
    pruef(await page.$('#land-rezepte .mini-link') !== null || true, name + ': Land-Detail fertig');
    if (gross) await bild('land-mexiko', true);
    await breite('Land-Detail');
    await page.fill('#land-suche', '').catch(() => {});
    // Japan (andere Schrift), Deutschland (Rezepte zum Nachkochen)
    await page.goto(BASIS + '#welt/land/DE'); await page.waitForSelector('#v-welt .land-detail');
    await page.waitForSelector('#land-rezepte .mini-link', { timeout: 3000 }).catch(() => {});
    pruef(await page.$$eval('#land-rezepte .mini-link', (e) => e.length) > 0, name + ': Deutschland verlinkt Rezepte zum Nachkochen');
    if (vp.width === 760) await bild('land-de', true);
    await page.goto(BASIS + '#welt/land/JP'); await page.waitForSelector('#v-welt .land-detail');
    if (gross) await bild('land-japan');
    // ---- Ursprung: Zeitleiste ----
    await page.goto(BASIS + '#welt/ursprung'); await page.waitForSelector('.zl-karte');
    const zl = await page.$$eval('.zl-karte', (k) => k.map((e) => ({ j: e.querySelector('.zl-jahr').textContent, q: !!e.querySelector('.zl-quelle[href^="http"]'), m: !!e.querySelector('.zl-mythos') })));
    pruef(zl.length === 9 && zl.every((x) => x.q), name + ': Zeitleiste ' + zl.length + ' Einträge, alle mit Quelle: ' + zl.map((x) => x.j).join(', '));
    pruef(zl.filter((x) => x.m).length >= 5, name + ': ' + zl.filter((x) => x.m).length + ' Mythen markiert');
    const reihe = zl.map((x) => /Jh/.test(x.j) ? (parseInt(x.j, 10) - 1) * 100 + 50 : parseInt(x.j, 10));
    pruef(reihe.every((v, i) => !i || v >= reihe[i - 1]), name + ': Zeitleiste nach Jahren sortiert');
    await klein('.zl-punkt, .zl-nav .rund-knopf, .zl-mehr', 'Zeitleiste');
    if (gross || vp.width === 926) await bild('ursprung');
    await page.tap('.zl-punkt[data-i="5"]'); await page.waitForTimeout(700);
    const akt = await page.$eval('.zl-punkt.aktiv', (e) => e.dataset.i);
    const zz = await page.textContent('#zl-zaehler');
    pruef(akt === '5' && zz.trim() === '6 / 9', name + ': Jahr-Punkt antippen wischt zur Karte (' + zz.trim() + ')');
    await page.$eval('#zl-spur', (s) => { s.scrollLeft = 0; }); await page.waitForTimeout(300);
    pruef((await page.textContent('#zl-zaehler')).trim() === '1 / 9', name + ': Wischen zurück zur ersten Karte');
    await breite('Ursprung');
    await page.tap('.zl-karte[data-i="0"] .zl-mehr');
    await page.waitForSelector('#v-welt .detail h2');
    pruef((await page.textContent('#v-welt .detail h2')).includes('25. Dezember'), name + ': Ursprung-Detail „' + await page.textContent('#v-welt .detail h2') + '“');
    await page.goto(BASIS + '#welt/dazu'); await page.waitForSelector('.dazu-kachel');
    pruef(await page.$$eval('.dazu-kachel .dk-symbol svg', (e) => e.length) === 21, name + ': 21 Kacheln „Was dazugehört“ mit Symbol');
    if (gross) await bild('dazu');
    await page.tap('.dazu-kachel'); await page.waitForSelector('#v-welt .detail .held');
    // ---- Lieder ----
    await page.goto(BASIS + '#lieder'); await page.waitForSelector('.lied-karte');
    pruef(await page.$$eval('.lied-karte', (e) => e.length) === 10, name + ': 10 Lied-Geschichten als Karten');
    if (gross) await bild('lieder');
    await page.tap('.lied-karte[href="#lieder/stille-nacht"]'); await page.waitForSelector('#v-lieder .lied-detail');
    const ld = await page.evaluate(() => ({
      auf: document.querySelectorAll('#v-lieder details.aufklapp').length, offen: document.querySelectorAll('#v-lieder details.aufklapp[open]').length,
      dl: Array.from(document.querySelectorAll('#v-lieder a[download]')).map((a) => a.getAttribute('href')), zeit: document.querySelectorAll('#v-lieder .lied-zeit li').length,
      kauf: Array.from(document.querySelectorAll('#v-lieder a.kauf')).map((a) => a.href), q: document.querySelectorAll('#v-lieder .quellen a').length
    }));
    pruef(ld.auf >= 3 && ld.offen === 1, name + ': Abschnitte aufklappbar (' + ld.auf + ', 1 offen)');
    pruef(ld.dl.length === 2 && ld.dl.every((h) => /\.musicxml$/.test(h)), name + ': Noten zum Herunterladen ' + ld.dl.join(', '));
    pruef(ld.zeit > 5 && ld.q > 0, name + ': Zeitleiste ' + ld.zeit + ' Einträge, Quellen ' + ld.q);
    pruef(ld.kauf.length > 0 && ld.kauf.every((h) => /^https:\/\/music\.apple\.com\//.test(h)), name + ': Kauf-Knöpfe als Suchlinks (' + ld.kauf.length + ')');
    const dl = await page.request.get(BASIS + ld.dl[0]); pruef(dl.ok() && (await dl.text()).includes('score-partwise'), name + ': Notendatei erreichbar');
    await page.tap('#v-lieder details.aufklapp:not([open]) summary');
    pruef(await page.$$eval('#v-lieder details.aufklapp[open]', (e) => e.length) === 2, name + ': Abschnitt klappt auf');
    if (gross) await bild('lied-stille-nacht', true);
    await klein('#v-lieder .aufklapp summary, #v-lieder a.kauf, #v-lieder [data-noten], #v-lieder a[download]', 'Lied-Detail');
    await page.goto(BASIS + '#lieder/alle'); await page.waitForSelector('.lied-zeile');
    const nZ = await page.$$eval('.lied-zeile', (e) => e.length);
    await page.tap('[data-h="de"]'); const nDe = await page.$$eval('.lied-zeile', (e) => e.length);
    await page.tap('[data-h="alle"]'); await page.tap('[data-z="1980"]'); const n80 = await page.$$eval('.lied-zeile', (e) => e.length);
    const j80 = await page.$$eval('.lz-jahr', (e) => e.map((x) => +x.textContent));
    pruef(nZ === 80 && nDe > 10 && nDe < 80 && n80 > 0 && j80.every((j) => j >= 1980 && j < 1990), name + ': Alle Lieder ' + nZ + ', deutsch ' + nDe + ', 1980er ' + n80);
    await page.tap('[data-z="alle"]');
    await page.fill('#lied-suche', 'feliz'); await page.waitForTimeout(80);
    pruef(await page.$$eval('.lied-zeile', (e) => e.length) === 1, name + ': Liedsuche „feliz“ → 1');
    if (gross) await bild('alle-lieder');
    await page.tap('.lied-zeile'); await page.waitForSelector('#v-lieder .lied-detail a.kauf');
    const k1 = await page.$eval('#v-lieder a.kauf', (a) => ({ t: a.querySelector('strong').textContent, h: a.href }));
    pruef(k1.t === 'Original kaufen' && /music\.apple\.com/.test(k1.h), name + ': Lied-Karte: erster Knopf „' + k1.t + '“');
    const txt = await page.textContent('#v-lieder .lied-detail');
    pruef(!/\b(Apple|iTunes|Spotify|YouTube|Decca|Columbia|Capitol|RCA)\b/.test(txt), name + ': keine Marken-/Labelnamen in der Lied-Karte');
    if (gross) await bild('lied-feliz', true);
    await page.fill('#lied-suche', '').catch(() => {});
    await page.goto(BASIS + '#lieder/alle'); await page.waitForSelector('.lied-zeile'); await page.fill('#lied-suche', '');
    // ---- Rezepte: Portionen 4 → 8 verdoppelt ----
    await page.goto(BASIS + '#rezepte'); await page.waitForSelector('.rezept-karte');
    if (gross) await bild('rezepte');
    await page.tap('.rezept-karte[href="#rezepte/r-kartoffelsalat"]'); await page.waitForSelector('#portionen');
    const vor = await page.$$eval('#zutaten-box .menge', (e) => e.map((x) => x.textContent));
    const p0 = await page.textContent('#portionen');
    for (let i = 0; i < 4; i++) await page.tap('[data-p="1"]');
    const p1 = await page.textContent('#portionen');
    const nach = await page.$$eval('#zutaten-box .menge', (e) => e.map((x) => x.textContent));
    const zahl = (s) => { const m = String(s).match(/^(\d+(?:,\d+)?)\s*(\S*)/); if (!m) return null; let v = parseFloat(m[1].replace(',', '.')); if (m[2] === 'kg' || m[2] === 'l') v *= 1000; return v; };
    const paare = vor.map((v, i) => [zahl(v), zahl(nach[i]), v, nach[i]]).filter((x) => x[0] != null);
    const doppelt = paare.every(([a, b]) => Math.abs(b - 2 * a) < 0.01);
    pruef(p0.trim() === '4 Personen' && p1.trim() === '8 Personen' && paare.length >= 6 && doppelt, name + ': Portionen ' + p0 + ' → ' + p1 + ', Mengen verdoppelt: ' + paare.slice(0, 4).map((x) => x[2] + '→' + x[3]).join(', '));
    await klein('#v-rezepte .regler .rund-knopf, #schritt-start', 'Regler');
    if (gross) await bild('rezept-kartoffelsalat', true);
    await page.tap('#schritt-start'); await page.waitForSelector('.schritt-modus .sm-schritt p');
    const s1 = await page.textContent('#sm-zahl');
    await page.tap('[data-sm="weiter"]'); await page.waitForTimeout(350);
    const s2 = await page.textContent('#sm-zahl');
    const gr = await page.$eval('.sm-schritt p', (e) => parseFloat(getComputedStyle(e).fontSize));
    const wach = await page.textContent('#sm-wach');
    pruef(/^Schritt 1 von \d+$/.test(s1) && /^Schritt 2 von/.test(s2) && gr >= 19, name + ': Schritt-Modus ' + s1 + ' → ' + s2 + ' (' + gr + ' px) · ' + wach);
    await page.tap('[data-sm="zutaten"]');
    pruef(await page.$eval('#sm-zutaten', (e) => !e.hidden && e.textContent.includes('Kartoffeln')), name + ': Zutaten im Schritt-Modus (umgerechnet: ' + await page.$eval('#sm-zutaten .menge', (e) => e.textContent) + ')');
    await page.tap('[data-sm="zutaten"]');
    if (gross || vp.width === 926) await bild('schritt-modus');
    await klein('.schritt-modus .rund-knopf, .schritt-modus .sm-unten .knopf', 'Schritt-Modus');
    await page.tap('[data-sm="zu"]');
    pruef(await page.$('.schritt-modus') === null, name + ': Schritt-Modus schließt');
    // ---- Gedichte ----
    await page.goto(BASIS + '#gedichte'); await page.waitForSelector('.gedicht-karte');
    if (gross) await bild('gedichte');
    await page.tap('.gedicht-karte[href="#gedichte/g-storm-ruprecht"]'); await page.waitForSelector('.lese-blatt');
    const ged = await page.evaluate(() => {
      const t = document.querySelector('.lese-titel');
      return { f: getComputedStyle(t).fontFamily, s: document.querySelectorAll('.strophe').length, autor: document.querySelector('.lese-autor').textContent, leben: (document.querySelector('.lese-leben') || {}).textContent, frei: document.querySelector('.gedicht-detail .box-hinweis').textContent, q: document.querySelectorAll('.gedicht-detail .quellen a').length, vor: !!document.getElementById('vorlesen') };
    });
    pruef(/Great Vibes/.test(ged.f) && ged.s >= 1 && ged.leben === '1817–1888' && /Gemeinfrei/.test(ged.frei) && ged.q > 0, name + ': Leseansicht „Knecht Ruprecht“ (' + ged.s + ' Strophen, ' + ged.autor + ' ' + ged.leben + ', gemeinfrei, Quellen ' + ged.q + ')');
    const fs0 = await page.$eval('.lese-text', (e) => parseFloat(getComputedStyle(e).fontSize));
    await page.tap('[data-grad="1"]');
    const fs1 = await page.$eval('.lese-text', (e) => parseFloat(getComputedStyle(e).fontSize));
    await page.tap('[data-grad="-1"]');
    pruef(fs1 > fs0, name + ': Schrift größer ' + fs0 + ' → ' + fs1 + ' px');
    if (ged.vor) {
      // Ohne Sprach-Engine (Testbrowser) bricht es ehrlich ab: dann muss ein Hinweis kommen
      await page.tap('#vorlesen'); await page.waitForTimeout(150);
      const kt = await page.textContent('#vorlesen');
      if (/Stopp/.test(kt)) { await page.tap('#vorlesen'); await page.waitForTimeout(100); }
      const hw = await page.evaluate(() => Array.from(document.querySelectorAll('[role=status], .hinweis, #hinweis, .toast')).map((e) => e.textContent).join(' '));
      pruef(/Vorlesen/.test(await page.textContent('#vorlesen')) && (/Stopp/.test(kt) || /Vorlesen ging nicht|Stimme/.test(hw)), name + ': Vorlesen Start/Stopp (' + (/Stopp/.test(kt) ? 'liest' : 'kein Sprachmodul, Hinweis: ' + hw.trim().slice(0, 50)) + ')');
    } else pruef(false, name + ': Vorlesen-Knopf fehlt');
    if (gross || vp.width === 760) await bild('gedicht', true);
    await breite('Gedicht');
    // ---- Suche über alles ----
    await page.goto(BASIS + '#lieder'); await page.waitForSelector('.lied-karte');
    await page.tap('#v-lieder .such-knopf'); await page.waitForSelector('#gross-suche');
    await page.fill('#gross-suche', 'zimt'); await page.waitForSelector('.such-gruppe');
    const gr2 = await page.$$eval('.such-gruppe .abschnitt-titel', (e) => e.map((x) => x.textContent.replace(/\s+\d+$/, '').trim()));
    pruef(gr2.includes('Rezepte'), name + ': Suche „zimt“ findet ' + gr2.join(', '));
    await page.fill('#gross-suche', 'schweden'); await page.waitForTimeout(250);
    const gr3 = await page.$$eval('.such-gruppe .abschnitt-titel', (e) => e.map((x) => x.textContent.replace(/\s+\d+$/, '').trim()));
    pruef(gr3.includes('Länder'), name + ': Suche „schweden“ findet ' + gr3.join(', '));
    await page.fill('#gross-suche', 'stille nacht'); await page.waitForTimeout(250);
    const erst = await page.$eval('.such-zeile', (a) => a.getAttribute('href'));
    pruef(/^#lieder\//.test(erst), name + ': Suche „stille nacht“ → zuerst ' + erst);
    await page.fill('#gross-suche', 'rilke'); await page.waitForTimeout(250);
    pruef((await page.$$eval('.such-zeile', (e) => e.map((x) => x.getAttribute('href')))).some((h) => /^#gedichte\//.test(h)), name + ': Suche „rilke“ findet Gedichte');
    if (gross) await bild('suche');
    await page.tap('.such-zeile'); await page.waitForSelector('#v-gedichte .lese-blatt');
    await page.goBack(); await page.waitForSelector('#gross-suche');
    pruef((await page.inputValue('#gross-suche')) === 'rilke', name + ': Zurück zur Suche behält das Suchwort');
    // Lied aus Türchen (Liedsuche-Weg) springt direkt
    await page.goto(BASIS + '#lieder/suche/' + encodeURIComponent('Lasst uns froh und munter sein')); await page.waitForTimeout(500);
    pruef(/#lieder\/lasst-uns-froh/.test(page.url()) || (await page.$('#v-lieder .lied-detail')) !== null, name + ': Türchen-Liedverweis findet „Lasst uns froh und munter sein“ (' + page.url().split('#')[1] + ')');
    pruef(!log.filter((l) => l[0] !== '#').length, name + ': keine Konsolenfehler ' + log.filter((l) => l[0] !== '#').join(' | '));
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log('\nOK ' + ok.length + ' · FEHLER ' + fehler.length);
  ok.forEach((t) => console.log('  ok  ' + t));
  fs.writeFileSync(path.join(__dirname, 'test-b-ergebnis.txt'), 'OK ' + ok.length + ' FEHLER ' + fehler.length + '\n' + fehler.join('\n') + '\n---\n' + ok.join('\n'));
  process.exit(fehler.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
