// Prüfrunde Notenblatt „Original / Heute üblich“ (OSMD): drei Größen, keine Konsolenfehler, Stille Nacht Original + Heute öffnen und abspielen,
// Fassung ohne Noten, geschützte Lieder ohne Noten. OSMD kommt im Test aus der lokalen Kopie (CDN ist in der Prüfumgebung gesperrt).
// Aufruf: NODE_PATH=$(npm root -g) node _bau/originalnoten/test-blatt.js   (Server: python3 -m http.server 8951 im App-Ordner)
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const BASIS = 'http://localhost:8951/';
const BILDER = path.join(__dirname, 'bilder');
const OSMD_DATEI = path.join(__dirname, 'lib', 'opensheetmusicdisplay-1.8.9.min.js');
fs.mkdirSync(BILDER, { recursive: true });
const GROESSEN = [[428, 926], [926, 428], [760, 1000]];
(async () => {
  const b = await chromium.launch();
  const ergebnis = [];
  let alleFehler = 0, probleme = 0;
  for (const [w, h] of GROESSEN) {
    const name = w + 'x' + h;
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true, isMobile: w < 900, serviceWorkers: 'block' });
    let osmdAbrufe = 0;
    await ctx.route(/opensheetmusicdisplay@1\.8\.9\/build\/opensheetmusicdisplay\.min\.js$/, r => {
      osmdAbrufe++;
      r.fulfill({ status: 200, contentType: 'application/javascript', headers: { 'access-control-allow-origin': '*' }, body: fs.readFileSync(OSMD_DATEI) });
    });
    const p = await ctx.newPage();
    const fehler = [], aussen = new Set();
    p.on('requestfailed', r => { if (!r.url().startsWith(BASIS)) aussen.add(new URL(r.url()).hostname); });
    p.on('console', m => { if (m.type() === 'error' && !/ERR_TUNNEL_CONNECTION_FAILED|ERR_PROXY|ERR_NAME_NOT_RESOLVED/.test(m.text())) fehler.push(m.text()); });
    p.on('pageerror', e => fehler.push('pageerror: ' + e.message));
    const log = (t) => ergebnis.push(name + ': ' + t);
    const pruef = (ok, t) => { if (!ok) { probleme++; log('PROBLEM: ' + t); } };

    // Übersicht: Abschnitt „Original und heute“
    await p.goto(BASIS + '#lieder/noten');
    await p.waitForSelector('.bl-karte', { timeout: 10000 });
    const nKarten = await p.$$eval('.bl-karte', l => l.length);
    log('Übersicht: ' + nKarten + ' Karten „Original und heute“, ' + await p.$$eval('.nt-karte:not(.bl-karte)', l => l.length) + ' weitere');
    pruef(nKarten === 15, 'erwartet 15 Fassungs-Karten');
    await p.screenshot({ path: path.join(BILDER, name + '-uebersicht.png') });
    await p.fill('#nt-suche', 'tannen');
    log('Suche „tannen“: ' + await p.$$eval('.bl-karte', l => l.length) + ' Fassung(en)');
    await p.fill('#nt-suche', '');

    // Stille Nacht – Original
    const t0 = Date.now();
    await p.click('.bl-karte[href="#lieder/noten/blatt/stille-nacht"]');
    await p.waitForSelector('#bl-osmd svg', { timeout: 15000 });
    await p.waitForFunction(() => !document.querySelector('#nt-play').disabled, null, { timeout: 15000 });
    log('Stille Nacht Original gesetzt in ' + (Date.now() - t0) + ' ms (lokal), Auswahl: ' + await p.$eval('[data-fassung][aria-selected="true"] strong', e => e.textContent));
    await p.screenshot({ path: path.join(BILDER, name + '-sn-original.png') });
    await p.click('#nt-play');
    await p.waitForTimeout(2600);
    const lauf1 = await p.evaluate(() => ({
      laeuft: document.querySelector('#nt-play').classList.contains('laeuft'), takt: document.querySelector('#nt-takt').textContent,
      rot: document.querySelectorAll('#bl-osmd .bl-an').length, cursor: !!document.querySelector('#bl-osmd img')
    }));
    log('Original spielt: ' + JSON.stringify(lauf1));
    pruef(lauf1.laeuft && lauf1.cursor, 'Original spielt nicht oder kein Cursor');
    await p.screenshot({ path: path.join(BILDER, name + '-sn-original-spielt.png') });
    await p.click('#nt-play');
    pruef(!(await p.$eval('#nt-play', e => e.classList.contains('laeuft'))), 'Stopp geht nicht');

    // Umschalten auf „Heute üblich“
    await p.click('[data-fassung="heute"]');
    await p.waitForFunction(() => location.hash.endsWith('/heute') && !document.querySelector('#nt-play').disabled, null, { timeout: 15000 });
    await p.waitForTimeout(150);
    await p.click('#nt-play');
    await p.waitForTimeout(1800);
    const lauf2 = await p.evaluate(() => ({ laeuft: document.querySelector('#nt-play').classList.contains('laeuft'), takt: document.querySelector('#nt-takt').textContent,
      rot: document.querySelectorAll('#bl-osmd .bl-an').length, info: document.querySelector('.bl-info-kopf strong').textContent }));
    log('Heute spielt: ' + JSON.stringify(lauf2));
    pruef(lauf2.laeuft, 'Heute spielt nicht');
    await p.screenshot({ path: path.join(BILDER, name + '-sn-heute-spielt.png') });
    // Takt antippen (untere Hälfte des Blatts)
    await p.$eval('#bl-osmd', s => { const r = s.getBoundingClientRect(); window.scrollTo(0, Math.max(0, r.top + window.scrollY + r.height * 0.55 - 300)); });
    const box2 = await p.$eval('#bl-osmd', s => { const r = s.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
    await p.mouse.click(box2.x + box2.w * 0.5, box2.y + box2.h * 0.6);
    await p.waitForTimeout(500);
    log('Nach Antippen: ' + await p.$eval('#nt-takt', e => e.textContent));
    await p.click('#nt-play');
    // Hand, Tempo, Zoom
    await p.click('[data-hand="links"]');
    await p.$eval('#bl-tempo', e => { e.value = 60; e.dispatchEvent(new Event('input')); e.dispatchEvent(new Event('change')); });
    const breiteVor = await p.$eval('#bl-osmd svg', s => s.getBoundingClientRect().height);
    await p.click('[data-zoom="1"]');
    await p.waitForTimeout(300);
    const breiteNach = await p.$eval('#bl-osmd svg', s => s.getBoundingClientRect().height);
    log('Zoom +: Höhe ' + Math.round(breiteVor) + ' → ' + Math.round(breiteNach) + ' px, Tempo ' + await p.$eval('#bl-tempo-wert', e => e.textContent));
    await p.click('[data-zoom="-1"]');
    await p.click('#nt-play'); await p.waitForTimeout(1200);
    log('Nur linke Hand: rot markiert ' + await p.$$eval('#bl-osmd .bl-an', l => l.length) + ', Takt ' + await p.$eval('#nt-takt', e => e.textContent));
    await p.click('#nt-play');
    await p.click('[data-hand="beide"]');
    await p.$eval('#bl-tempo', e => { e.value = 100; e.dispatchEvent(new Event('change')); });

    // Fassung ohne Noten (Jingle Bells Original 1857)
    await p.goto(BASIS + '#lieder/noten/blatt/jingle-bells/original');
    await p.waitForSelector('#bl-ohne:not([hidden])', { timeout: 10000 });
    log('Jingle Bells Original: ' + await p.$eval('#bl-ohne strong', e => e.textContent) + ' | Spieler versteckt: ' + await p.$eval('#bl-spieler', e => e.hidden));
    await p.screenshot({ path: path.join(BILDER, name + '-jingle-ohne.png') });
    await p.click('[data-fassung-wechsel="heute"]');
    await p.waitForSelector('#bl-osmd svg', { timeout: 15000 });
    log('Jingle Bells Heute gesetzt');

    // Alle Fassungs-Dateien setzen lassen (nur im ersten Durchgang): Ladezeit und Fehler je Datei
    if (w === 428) {
      const liste = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'daten', 'noten-fassungen.json'), 'utf8')).lieder;
      const zeiten = [];
      for (const e of liste) for (const f of ['original', 'heute']) {
        if (!e[f].datei) continue;
        await p.goto(BASIS + '#lieder/noten/blatt/' + e.id + '/' + f);
        const s = Date.now();
        await p.waitForFunction(() => document.querySelector('#bl-osmd svg') && !document.querySelector('#nt-play').disabled, null, { timeout: 15000 })
          .catch(() => { probleme++; zeiten.push(e.id + '/' + f + ' FEHLT'); });
        const n = await p.evaluate(() => document.querySelectorAll('#bl-osmd svg').length);
        zeiten.push(e.id.slice(0, 14) + '/' + f[0] + ':' + (Date.now() - s) + 'ms');
        if (!n) probleme++;
      }
      log('Alle Dateien gesetzt: ' + zeiten.join(' '));
    }

    // Geschützt: keine Noten, Kauf-Link, Tonart
    await p.goto(BASIS + '#lieder/noten/original/white-christmas');
    await p.waitForSelector('.nt-schutz');
    const wc = await p.evaluate(() => ({ kauf: (document.querySelector('.kauf-original strong') || {}).textContent, tonart: Array.from(document.querySelectorAll('.fakten div')).map(d => d.textContent).filter(t => /Tonart/.test(t))[0],
      noten: !!document.querySelector('#bl-osmd, .nb-svg') }));
    log('White Christmas: ' + JSON.stringify(wc));
    pruef(wc.kauf === 'Original-Noten kaufen' && !wc.noten, 'White Christmas falsch');
    await p.screenshot({ path: path.join(BILDER, name + '-white-christmas.png') });
    await p.goto(BASIS + '#lieder/noten/original/christmas-time-is-here');
    await p.waitForSelector('.nt-schutz');
    log('Christmas Time Is Here: „exakt wie die Aufnahme“ ' + await p.$$eval('.bl-genau', l => l.length) + 'x, Tonart: ' + await p.evaluate(() => Array.from(document.querySelectorAll('.fakten div')).map(d => d.textContent).filter(t => /Tonart/.test(t))[0]));

    // Tippflächen und Querscrollen auf dem Notenblatt
    await p.goto(BASIS + '#lieder/noten/blatt/stille-nacht');
    await p.waitForSelector('#bl-osmd svg', { timeout: 15000 });
    const klein = await p.evaluate(() => Array.from(document.querySelectorAll('#lieder-inhalt a, #lieder-inhalt button, #lieder-inhalt input, #lieder-inhalt summary'))
      .filter(e => e.offsetParent && !e.closest('.quellen') && !e.closest('p')).map(e => { const r = e.getBoundingClientRect(); return [(e.textContent || e.id).trim().slice(0, 30), Math.round(r.width), Math.round(r.height)]; })
      .filter(x => x[1] < 44 || x[2] < 44));
    const quer = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    log('Tippflächen < 44 px: ' + JSON.stringify(klein) + ' | Querscrollen: ' + quer + ' px | OSMD-Abrufe: ' + osmdAbrufe);
    pruef(!klein.length && quer <= 0, 'Tippflächen/Querscrollen');
    await p.screenshot({ path: path.join(BILDER, name + '-sn-ganz.png'), fullPage: true });
    // Andere Wege weiter heil?
    for (const z of ['#lieder/noten/frei/stille-nacht', '#lieder/noten/original', '#lieder/stille-nacht', '#kranz', '#suche']) { await p.goto(BASIS + z); await p.waitForTimeout(400); }
    log('Konsolenfehler: ' + (fehler.length ? fehler.join(' | ') : 'keine') + (aussen.size ? ' (gesperrte Fremdseiten: ' + Array.from(aussen).join(', ') + ')' : ''));
    alleFehler += fehler.length;
    await ctx.close();
  }
  await b.close();
  console.log(ergebnis.join('\n'));
  console.log(alleFehler || probleme ? 'FEHLER: ' + alleFehler + ' Konsole, ' + probleme + ' Probleme' : 'OK – keine Konsolenfehler, keine Probleme');
})().catch(e => { console.error('ABBRUCH', e); process.exit(1); });
