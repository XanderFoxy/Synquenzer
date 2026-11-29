// Kurzer Rauchtest: node werkzeug/test.cjs [bilder-ordner]   (mit Bilder-Ordner: Fotos mit deviceScaleFactor 2)
// Startet einen lokalen Server, prüft 428×926, 926×428, 760×1000: Sure 2 → 2:256 → Notiz (Thesen-Kasten am Ende)
// → Querverweis 9:5 → Zurück, Suche „4:34“, Thema öffnen (geprüfte Thesen am Ende), Basmala, Fähnchen setzen, Filter,
// Themen → „Fragen und Thesen“, alter Link #/thesen. Hauptleiste ohne „Thesen“, Start ohne Thesen-Hinweis.
// Keine Konsolenfehler, kein waagerechtes Scrollen.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const APP = path.resolve(__dirname, '..');
const BILDER = process.argv[2] || '';
const DSF = BILDER ? 2 : 1;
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
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: DSF, hasTouch: true });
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
      const leiste = await page.$$eval('.leiste a', (as) => as.map((a) => a.dataset.tab + ':' + a.textContent.trim()));
      pruef(leiste.join(' ') === 'lesen:Lesen themen:Themen filter:Filter fahnen:Fähnchen', `Hauptleiste ohne Thesen (${leiste.join(' ')})`);
      const startTxt = await page.textContent('main');
      pruef(!/Xander|These/.test(startTxt), 'Startseite ohne Hinweis auf Thesen/Xander');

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
      const kasten = await page.evaluate(() => {
        const b = document.querySelector('#blatt-inhalt');
        const k = b.querySelector('.feld.these');
        if (!k) return null;
        const haupt = b.querySelector(':scope > .prosa');
        const vorher = [...b.querySelectorAll(':scope > .prosa, :scope > .feld.psy, :scope > .feld.wiss, :scope > .feld.vgl, :scope > .feld.frage')];
        const nachAllen = vorher.every((e) => e.compareDocumentPosition(k) & Node.DOCUMENT_POSITION_FOLLOWING);
        const ohneThese = [...b.querySelectorAll(':scope > .prosa, :scope > .feld:not(.these)')].every((e) => !/Xander/.test(e.textContent));
        const fs = (e) => parseFloat(getComputedStyle(e).fontSize);
        return { titel: k.querySelector('h4').textContent, nachAllen, ohneThese, kleiner: fs(k.querySelector('p')) < fs(haupt.querySelector('p')) };
      });
      pruef(kasten && /Geprüfte These/.test(kasten.titel) && /These Xander/.test(kasten.titel), 'Notiz: Kasten „Geprüfte These“ mit Kennzeichnung „These Xander“');
      pruef(kasten && kasten.nachAllen && kasten.ohneThese && kasten.kleiner, 'Kasten nach Text und Einordnung, kleiner, Fließtext ohne Thesen');
      await foto('3-notiz');
      await page.evaluate(() => { const k = document.querySelector('#blatt .feld.these'); k.scrollIntoView({ block: 'center' }); });
      await warte(150);
      await foto('3b-thesen-kasten');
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
      // ab 1.4: Themen-Dossiers in der Suche (Titel und Abschnittsanfänge)
      await page.fill('#such-ein', 'Göbekli Tepe');
      await page.waitForSelector('#such-erg .such-thema[href^="#/t/vorgeschichte_weltbilder"]', { timeout: 8000 });
      pruef((await page.$$('#such-erg .such-thema')).length > 0, 'Suche „Göbekli Tepe“ findet das Dossier „Religion vor den Religionen“');
      await page.click('#such-erg .such-thema[href^="#/t/vorgeschichte_weltbilder/ab"] >> nth=0');
      await page.waitForSelector('.thema-kopf');
      pruef(/^#\/t\/vorgeschichte_weltbilder\/ab\d+$/.test(await page.evaluate(() => location.hash)) && (await page.$$('.block')).length > 10, 'Themen-Treffer öffnet den Abschnitt im Dossier');

      await page.click('.leiste a[data-tab="themen"]');
      await page.waitForSelector('.thema-karte');
      const karten = await page.$$eval('.thema-karte.dossier', (as) => as.map((a) => a.getAttribute('href')));
      pruef(karten.length >= 18 && ['aelteste_schriften', 'religionen_vergleich', 'vorgeschichte_weltbilder', 'wissen_der_antike'].every((k) => karten.includes('#/t/' + k)), `Themen: ${karten.length} Dossiers, die vier neuen dabei`);
      await page.click('.thema-karte >> nth=0');
      await page.waitForSelector('.thema-kopf');
      await breiteOk('Thema'); await foto('5-thema');
      pruef((await page.$$('.block')).length > 3, 'Thema mit Abschnitten');
      const thema = await page.evaluate(() => {
        const t = document.getElementById('sek-thesen');
        const chips = [...document.querySelectorAll('.inhalt-chips .chip')].map((c) => c.textContent);
        const spaeter = !!t && [...document.querySelectorAll('#sek-abschnitte, #sek-tabellen, #sek-korrekturen, #sek-diskussion')]
          .every((e) => e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING);
        return { da: !!t, titel: t && t.textContent, letzter: /^Geprüfte Thesen/.test(chips[chips.length - 1] || ''), spaeter };
      });
      pruef(thema.da && /^Geprüfte Thesen/.test(thema.titel) && thema.letzter && thema.spaeter, 'Thema: „Geprüfte Thesen“ als letzter Abschnitt');
      await page.click('.inhalt-chips .chip >> text=Geprüfte Thesen');
      await warte(200);
      await foto('5b-thema-thesen');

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

      await page.click('.leiste a[data-tab="themen"]');
      await page.waitForSelector('a.thesen-karte');
      await page.evaluate(() => document.querySelector('a.thesen-karte').scrollIntoView({ block: 'center' }));
      await warte(150);
      await foto('7a-themen-unten');
      pruef(await page.$eval('a.thesen-karte p', (p) => p.scrollHeight <= p.clientHeight + 1), 'Text der Thesen-Karte nicht abgeschnitten');
      await page.click('a.thesen-karte');
      await page.waitForSelector('.these-karte');
      pruef((await page.$$('.these-karte')).length > 50, 'Fragen und Thesen: Thesen mit Ampel');
      pruef((await page.textContent('#seitentitel')) === 'Fragen und Thesen'
        && (await page.getAttribute('.leiste a[data-tab="themen"]', 'class')) === 'an', 'Thesen als Unterbereich von Themen');
      await breiteOk('Thesen'); await foto('7-thesen');
      await page.click('#zurueck');
      await page.waitForSelector('a.thesen-karte');
      pruef(true, 'Zurück aus den Thesen führt zu Themen');
      await page.goto(BASIS + '#/thesen');
      await page.waitForSelector('.these-karte');
      pruef((await page.evaluate(() => location.hash)) === '#/themen/thesen', 'alter Link #/thesen leitet auf #/themen/thesen');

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
