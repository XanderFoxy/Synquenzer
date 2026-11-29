// Prüfrunde Klaviernoten: drei Bildschirmgrößen, keine Konsolenfehler, Hauptwege antippbar, ein freies Lied öffnen und abspielen.
// Aufruf: NODE_PATH=$(npm root -g) node _bau/noten/test-noten.js   (Server: python3 -m http.server 8937 --bind 127.0.0.1 im App-Ordner)
const { chromium } = require('playwright');
const path = require('path');
const BASIS = 'http://127.0.0.1:8937/';
const BILDER = path.join(__dirname, 'bilder');
require('fs').mkdirSync(BILDER, { recursive: true });
const GROESSEN = [[428, 926], [926, 428], [760, 1000]];
(async () => {
  const b = await chromium.launch();
  const ergebnis = [];
  let alleFehler = 0;
  for (const [w, h] of GROESSEN) {
    const name = w + 'x' + h;
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true, isMobile: w < 900 });
    const p = await ctx.newPage();
    const fehler = [];
    // Bilder von außen (z. B. Wikimedia) sind in der Prüfumgebung gesperrt: das ist kein App-Fehler, wird aber gezählt und gezeigt
    const aussen = new Set();
    p.on('requestfailed', r => { if (!r.url().startsWith(BASIS)) aussen.add(new URL(r.url()).hostname); });
    p.on('console', m => { if (m.type() === 'error' && !/ERR_TUNNEL_CONNECTION_FAILED|ERR_PROXY|ERR_NAME_NOT_RESOLVED/.test(m.text())) fehler.push(m.text()); });
    p.on('pageerror', e => fehler.push('pageerror: ' + e.message));
    const log = (t) => ergebnis.push(name + ': ' + t);
    await p.goto(BASIS + '#lieder');
    await p.waitForSelector('.lied-karte', { timeout: 10000 });
    // Segment „Klaviernoten“ antippen
    await p.click('#v-lieder .segmente a[data-seg="noten"]');
    await p.waitForSelector('.nt-karte', { timeout: 10000 });
    const nFrei = await p.$$eval('.nt-karte', l => l.length);
    log('Frei-Liste: ' + nFrei + ' Karten');
    await p.screenshot({ path: path.join(BILDER, name + '-frei.png') });
    // Filter und Suche
    await p.click('[data-nst="schwer"]');
    const nSchwer = await p.$$eval('.nt-karte', l => l.length);
    await p.click('[data-nst="alle"]');
    await p.fill('#nt-suche', 'stille');
    const nSuche = await p.$$eval('.nt-karte', l => l.length);
    await p.fill('#nt-suche', '');
    log('Filter schwer: ' + nSchwer + ', Suche „stille“: ' + nSuche);
    // Ein freies Lied öffnen und abspielen
    await p.click('.nt-karte[href="#lieder/noten/frei/stille-nacht"]');
    await p.waitForSelector('.nb-svg', { timeout: 10000 });
    await p.waitForFunction(() => !document.querySelector('#nt-play').disabled);
    await p.screenshot({ path: path.join(BILDER, name + '-stille-nacht.png') });
    await p.click('#nt-play');
    await p.waitForTimeout(2200);
    const lauf = await p.evaluate(() => ({
      laeuft: document.querySelector('#nt-play').classList.contains('laeuft'),
      takt: document.querySelector('#nt-takt').textContent,
      an: document.querySelectorAll('.nb-kopf.an').length,
      cursor: document.querySelector('.nb-cursor').style.transform,
      audio: (function () { try { return typeof AudioContext; } catch (e) { return 'x'; } })()
    }));
    log('Abspielen: ' + JSON.stringify(lauf));
    await p.screenshot({ path: path.join(BILDER, name + '-spielt.png') });
    // Takt antippen (zweite Zeile)
    const box = await p.$eval('.nb-svg', s => { const r = s.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
    await p.mouse.click(box.x + box.w * 0.7, box.y + Math.min(box.h - 10, 260));
    await p.waitForTimeout(600);
    log('Nach Antippen: ' + await p.$eval('#nt-takt', e => e.textContent));
    await p.click('#nt-play');
    log('Gestoppt: ' + !(await p.$eval('#nt-play', e => e.classList.contains('laeuft'))));
    // Hand und Tempo
    await p.click('[data-hand="rechts"]'); await p.click('[data-tempo="0.6"]');
    // Originale
    await p.goto(BASIS + '#lieder/noten/original');
    await p.waitForSelector('.nt-karte');
    log('Original-Liste: ' + await p.$$eval('.nt-karte', l => l.length) + ' Karten');
    await p.screenshot({ path: path.join(BILDER, name + '-original.png') });
    await p.click('.nt-karte[href="#lieder/noten/original/white-christmas"]');
    await p.waitForSelector('.nt-schutz');
    log('White Christmas: ' + await p.$eval('.nt-schutz strong', e => e.textContent) + ' | Kauf-Knopf: ' + await p.$eval('.kauf-original strong', e => e.textContent));
    await p.screenshot({ path: path.join(BILDER, name + '-white-christmas.png'), fullPage: true });
    // Kleine Tippflächen und Querscrollen prüfen
    const klein = await p.evaluate(() => Array.from(document.querySelectorAll('#lieder-inhalt a, #lieder-inhalt button, #lieder-inhalt summary, #v-lieder .segmente a'))
      .filter(e => e.offsetParent && !e.closest('.quellen') && !e.closest('p')).map(e => { const r = e.getBoundingClientRect(); return [e.textContent.trim().slice(0, 30), Math.round(r.width), Math.round(r.height)]; })
      .filter(x => x[1] < 44 || x[2] < 44));
    const quer = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    log('Tippflächen < 44 px: ' + JSON.stringify(klein) + ' | Querscrollen: ' + quer + ' px');
    // Lied-Seiten mit Knopf zu den Klaviernoten
    await p.goto(BASIS + '#lieder/stille-nacht');
    await p.waitForSelector('.klavier-knopf');
    await p.click('.klavier-knopf');
    await p.waitForSelector('.nb-svg');
    await p.goto(BASIS + '#lieder/rudolph');
    await p.waitForSelector('.klavier-knopf');
    log('Klavier-Knöpfe auf Lied-Seiten: ok');
    // Andere Bereiche weiter heil?
    for (const z of ['#kranz', '#kalender', '#welt', '#lieder/alle', '#rezepte', '#gedichte', '#suche']) { await p.goto(BASIS + z); await p.waitForTimeout(350); }
    log('Konsolenfehler: ' + (fehler.length ? fehler.join(' | ') : 'keine') + (aussen.size ? ' (gesperrte Fremdseiten: ' + Array.from(aussen).join(', ') + ')' : ''));
    alleFehler += fehler.length;
    await ctx.close();
  }
  await b.close();
  console.log(ergebnis.join('\n'));
  console.log(alleFehler ? 'FEHLER: ' + alleFehler : 'OK – keine Konsolenfehler');
})().catch(e => { console.error('ABBRUCH', e); process.exit(1); });
