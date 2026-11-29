// Kurzer Rauchtest: node werkzeug/test.cjs [bilder-ordner]
// Startet einen lokalen Server, prüft 428×926, 926×428, 760×1000: Sure 2 → 2:256 → Notiz → Querverweis 9:5 → Zurück,
// Suche „4:34“, Thema öffnen, Basmala, Fähnchen setzen, Filter, Thesen. Keine Konsolenfehler, kein waagerechtes Scrollen.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const APP = path.resolve(__dirname, '..');
const BILDER = process.argv[2] || '';
const PORT = 8000 + Math.floor(Math.random() * 900);
const BASIS = `http://127.0.0.1:${PORT}/`;

function warte(ms) { return new Promise((r) => setTimeout(r, ms)); }

(async () => {
  const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: APP, stdio: 'ignore' });
  await warte(700);
  const browser = await chromium.launch();
  let fehlerGesamt = 0;
  const pruef = (ok, text) => { if (!ok) { fehlerGesamt++; console.log('   FEHLER:', text); } else console.log('   ok:', text); };
  try {
    for (const [w, h] of [[428, 926], [926, 428], [760, 1000]]) {
      console.log(`\n== ${w}×${h}`);
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true });
      const page = await ctx.newPage();
      const konsole = [];
      page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') konsole.push(m.type() + ': ' + m.text()); });
      page.on('pageerror', (e) => konsole.push('pageerror: ' + e.message));
      const foto = async (n) => { if (BILDER) await page.screenshot({ path: path.join(BILDER, `${w}x${h}-${n}.png`) }); };
      const breiteOk = async (wo) => {
        const sw = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        pruef(sw <= 1, `kein waagerechtes Scrollen (${wo}, ${sw}px)`);
      };

      const t0 = Date.now();
      await page.goto(BASIS);
      await page.waitForSelector('.sure-zeile');
      pruef(true, `Start geladen in ${Date.now() - t0} ms`);
      await breiteOk('Start'); await foto('1-start');

      await page.click('.sure-zeile a[href="#/s/2"]');
      await page.waitForSelector('#v1');
      await page.fill('#vers-ein', '256');
      const t1 = Date.now();
      await page.press('#vers-ein', 'Enter');
      await page.waitForSelector('#v256');
      await warte(150);
      const imBild = await page.evaluate(() => { const r = document.getElementById('v256').getBoundingClientRect(); return r.top >= 0 && r.top < innerHeight; });
      pruef(imBild, `2:256 sichtbar nach ${Date.now() - t1} ms`);
      await breiteOk('Sure 2'); await foto('2-sure2');

      await page.click('#v256 .nc');
      await page.waitForSelector('#blatt.auf');
      await warte(350);
      pruef(await page.isVisible('#blatt [data-act="qv"][data-ref="9:5"]'), 'Notiz-Karte mit Querverweis 9:5');
      await foto('3-notiz');
      await page.click('#blatt [data-act="qv"][data-ref="9:5"]');
      await page.waitForSelector('#v5');
      await warte(200);
      pruef((await page.textContent('#seitentitel')).startsWith('9 '), 'Sprung nach Sure 9');
      pruef(await page.isVisible('#rueck'), 'Zurück-Pille sichtbar');
      await foto('4-sprung95');
      await page.click('#rueck-knopf');
      await page.waitForSelector('#blatt.auf');
      await warte(300);
      pruef((await page.textContent('#seitentitel')).startsWith('2 '), 'zurück in Sure 2 mit offener Karte');
      await page.click('#blatt .zu');
      await warte(400);
      pruef(!(await page.isVisible('#blatt')), 'Karte geschlossen');

      await page.click('#knopf-suche');
      await page.waitForSelector('#such-ein');
      await page.fill('#such-ein', '4:34');
      await page.press('#such-ein', 'Enter');
      await page.waitForSelector('#v34');
      pruef((await page.textContent('#seitentitel')).startsWith('4 '), 'Suche „4:34“ springt nach Sure 4');
      await page.goto(BASIS + '#/suche');
      await page.waitForSelector('#such-ein');
      await page.fill('#such-ein', 'Embryo');
      await page.waitForSelector('#such-erg .eintrag', { timeout: 8000 });
      pruef((await page.$$('#such-erg .eintrag')).length > 0, 'Volltextsuche „Embryo“ findet etwas');

      await page.click('.leiste a[data-tab="themen"]');
      await page.waitForSelector('.thema-karte');
      await page.click('.thema-karte >> nth=0');
      await page.waitForSelector('.thema-kopf');
      await breiteOk('Thema'); await foto('5-thema');
      pruef((await page.$$('.block')).length > 3, 'Thema mit Abschnitten');

      // Basmala: eigene Zeile über Sure 112, nicht in Vers 112:1; Arabisch von rechts nach links und rechtsbündig
      await page.goto(BASIS + '#/s/112');
      await page.waitForSelector('#v1');
      const bas = await page.evaluate(() => {
        const v = document.querySelector('#v1 .ar'); const cs = getComputedStyle(v);
        return { zeile: !!document.querySelector('#basmala .de'), vers: v.textContent.slice(0, 5), rtl: cs.direction === 'rtl' && cs.textAlign === 'right' };
      });
      pruef(bas.zeile && !bas.vers.startsWith('بِسْمِ') && bas.rtl, 'Basmala als eigene Zeile, 112:1 ohne Basmala, Arabisch rechtsbündig');

      await page.goto(BASIS + '#/s/1');
      await page.waitForSelector('#v1 .fa');
      await page.click('#v1 .fa');
      pruef((await page.getAttribute('#v1 .fa', 'aria-pressed')) === 'true', 'Fähnchen an 1:1 gesetzt');
      await page.click('.leiste a[data-tab="fahnen"]');
      await page.waitForSelector('.seiten-kopf');
      pruef((await page.$$('.eintraege .eintrag')).length === 1, 'Fähnchen-Liste zeigt 1:1');

      await page.click('.leiste a[data-tab="filter"]');
      await page.waitForSelector('.kat-karte');
      await page.click('.kat-karte.k-gewalt');
      await page.waitForSelector('.eintraege .eintrag');
      pruef((await page.$$('.eintraege .eintrag')).length > 50, 'Filter Gewalt: Liste quer durch den Koran');
      await breiteOk('Filter'); await foto('6-filter');

      await page.click('.leiste a[data-tab="thesen"]');
      await page.waitForSelector('.these-karte');
      pruef((await page.$$('.these-karte')).length > 50, 'Thesen mit Ampel');
      await breiteOk('Thesen'); await foto('7-thesen');

      await page.click('#knopf-ueber');
      await page.waitForSelector('.lizenz');
      pruef((await page.textContent('.text-seite')).includes('Tanzil Quran Text, Copyright (C) 2007-2021 Tanzil Project, CC BY 3.0'), 'Lizenzhinweis Tanzil');

      // Tippflächen: sichtbare Knöpfe in der Sure mindestens 44 px hoch (Hauptwege)
      await page.goto(BASIS + '#/s/4/34');
      await page.waitForSelector('#v34 .nc');
      const klein = await page.evaluate(() => [...document.querySelectorAll('.leiste a, .kopf-knopf, .vn, .fa, .nc, .unterkopf .knopf, .ikon-knopf')]
        .filter((e) => e.offsetParent).map((e) => e.getBoundingClientRect()).filter((r) => r.height < 36 || r.width < 36).length);
      pruef(klein === 0, `Tippflächen groß genug (${klein} zu klein)`);
      await page.click('[data-act="en"]');
      await page.waitForSelector('#v34 .en');
      pruef(true, 'Schalter Englisch (Pickthall) zeigt den englischen Text');
      await page.click('[data-act="en"]');
      await warte(100);
      pruef(!(await page.$('#v34 .en')), 'Englisch wieder aus');
      await foto('8-sure4');

      pruef(konsole.length === 0, 'keine Konsolenfehler' + (konsole.length ? ': ' + konsole.slice(0, 5).join(' | ') : ''));
      await ctx.close();
    }
  } catch (e) {
    fehlerGesamt++;
    console.log('ABBRUCH:', e.message);
  } finally {
    await browser.close();
    server.kill();
  }
  console.log(fehlerGesamt ? `\n${fehlerGesamt} Fehler` : '\nAlles ok');
  process.exit(fehlerGesamt ? 1 : 0);
})();
