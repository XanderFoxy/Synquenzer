// Orientierung und Navigation (Fassung 1.5): node werkzeug/test-nav.cjs [bilder-ordner]
// Prüft in 428×926, 926×428 und 760×1000: Suche „Schwein“ → Dossier „Das Schwein“ zuerst, Ha-Adam/Elohim/Allah/Hubal/
// Tiergötter finden den richtigen Abschnitt; Pfadleiste im Kopf („Abschnitt x von y“) folgt dem Lesen; Dossier → Vers →
// „Zurück zu …“ an dieselbe Stelle (≤ 60 px); Inhaltsverzeichnis mit markiertem Abschnitt; Browser-Zurück; Themen A–Z und
// Überschneidungen öffnen und führen in den Abschnitt; Tippflächen ≥ 44 px; kein waagerechtes Scrollen; keine Konsolenfehler.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');

const APP = path.resolve(__dirname, '..');
const BILDER = process.argv[2] || '';
const PORT = 8000 + Math.floor(Math.random() * 900);
const BASIS = `http://127.0.0.1:${PORT}/`;
const warte = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: APP, stdio: 'ignore' });
  await warte(700);
  const browser = await chromium.launch();
  let fehler = 0;
  const pruef = (ok, text) => { if (!ok) { fehler++; console.log('   FEHLER:', text); } else console.log('   ok:', text); };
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
      const tippOk = async (wo, sel) => {
        const klein = await page.evaluate((s) => [...document.querySelectorAll(s)].filter((e) => e.offsetParent && getComputedStyle(e).visibility !== 'hidden')
          .map((e) => { const r = e.getBoundingClientRect(); return [e.className || e.tagName, Math.round(r.width), Math.round(r.height)]; })
          .filter(([, bw, bh]) => bh < 44 || bw < 44), sel);
        pruef(klein.length === 0, `Tippflächen ≥ 44 px (${wo})` + (klein.length ? ': ' + JSON.stringify(klein.slice(0, 4)) : ''));
      };
      const ort = () => page.evaluate(() => (document.getElementById('kopf-ort') || {}).textContent || '');
      const hash = () => page.evaluate(() => location.hash);
      const y = () => page.evaluate(() => Math.round(window.scrollY));

      // 1. Start: zwei Wege zu den Themen
      await page.goto(BASIS);
      await page.waitForSelector('.sure-zeile');
      const wege = await page.$$eval('.wege .weg-karte', (as) => as.map((a) => a.getAttribute('href')));
      pruef(wege.join(' ') === '#/themen/index #/themen/quer', `Start: Karten Themen A–Z und Überschneidungen (${wege.join(' ')})`);
      await tippOk('Start', '.weg-karte, .held .knopf, .weiter-karte');
      await breiteOk('Start'); await foto('n1-start');

      // 2. Suche: Schwein → Dossier „Das Schwein“ zuerst
      await page.click('#knopf-suche');
      await page.waitForSelector('#such-ein');
      await page.fill('#such-ein', 'Schwein');
      await page.waitForSelector('#such-erg .such-dkopf', { timeout: 10000 });
      const erst = await page.$eval('#such-erg .such-dkopf', (a) => a.getAttribute('href'));
      pruef(erst === '#/t/schwein', `Suche „Schwein“: erstes Thema ist das Dossier „Das Schwein“ (${erst})`);
      await page.waitForSelector('#such-erg .eintrag[href^="#/s/"]', { timeout: 10000 });
      await breiteOk('Suche'); await foto('n2-suche-schwein');
      for (const [q, k, ab] of [['Ha-Adam', 'adam_eva', true], ['Elohim', 'elohim_allah', true], ['Allah', 'elohim_allah', false], ['Hubal', null, true], ['Tiergötter', 'schwein', true]]) {
        await page.fill('#such-ein', q);
        await page.waitForFunction((qq) => { const e = document.querySelector('#such-erg .such-dkopf'); return e && document.getElementById('such-ein').value === qq; }, q, { timeout: 10000 }).catch(() => {});
        await warte(250);
        const r = await page.evaluate(() => {
          const d = document.querySelector('#such-erg .such-dkopf');
          const a = document.querySelector('#such-erg .such-ab .such-thema');
          return { d: d && d.getAttribute('href'), a: a && a.getAttribute('href'), alle: [...document.querySelectorAll('#such-erg .such-dkopf')].map((x) => x.getAttribute('href')).slice(0, 4) };
        });
        const okD = k ? r.d === '#/t/' + k : !!r.d;
        pruef(okD && (!ab || /^#\/t\/[a-z_]+\/ab\d+$/.test(r.a || '')), `Suche „${q}“ → ${r.d} → ${r.a} (${r.alle.join(', ')})`);
      }
      // „Hubal“ trifft die Hubal-Abschnitte (Kaaba, Mondgott-These, Elohim/Allah)
      await page.fill('#such-ein', 'Tiergott');
      await warte(500);
      await page.fill('#such-ein', 'Hubal');
      await warte(700);
      await page.waitForFunction(() => document.getElementById('such-ein').value === 'Hubal' && document.querySelector('#such-erg .such-ab .such-thema b mark'), null, { timeout: 8000 }).catch(() => {});
      const hubal = await page.$$eval('#such-erg .such-ab .such-thema b', (bs) => bs.slice(0, 6).map((b) => b.textContent));
      pruef(hubal.some((t) => /Hubal/.test(t)), `Suche „Hubal“: Abschnitt mit Hubal im Titel oben (${hubal[0]})`);
      // „Eva“: ganzes Wort – kein „Evangelium“ als Treffer-Markierung
      await page.fill('#such-ein', 'Eva');
      await page.waitForFunction(() => document.getElementById('such-ein').value === 'Eva' && document.querySelector('#such-erg .such-dkopf'), null, { timeout: 8000 }).catch(() => {});
      await warte(300);
      const eva = await page.evaluate(() => [...document.querySelectorAll('#such-erg mark')].map((m) => m.parentElement.textContent).filter((t) => /Evangeli/i.test(t) && !/\bEva\b/.test(t)).length);
      pruef(eva === 0, 'Suche „Eva“ markiert kein „Evangelium“');
      await page.fill('#such-ein', 'Schwein');
      await page.waitForFunction(() => document.getElementById('such-ein').value === 'Schwein' && document.querySelector('#such-erg .such-dkopf[href="#/t/schwein"]'), null, { timeout: 8000 });
      await page.click('#such-erg .such-dkopf[href="#/t/schwein"]');
      await page.waitForSelector('.thema-kopf');
      pruef((await hash()).startsWith('#/t/schwein') && await page.isVisible('#rueck'), 'Treffer öffnet das Dossier, Leiste „Zurück zu Suche …“');
      pruef(/Zurück zu Suche/.test(await page.textContent('#rueck-knopf')), `Weg-Leiste: ${await page.textContent('#rueck-knopf')}`);

      // 3. Pfadleiste im Kopf folgt dem Lesen
      await page.goto(BASIS + '#/t/schwein/ab3');
      await page.waitForSelector('#ab3');
      await warte(250);
      pruef(/^Abschnitt 4 von 24 · /.test(await ort()), `Pfadleiste an ab3: „${await ort()}“`);
      await page.evaluate(() => { const e = document.getElementById('ab10'); window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 40); });
      await warte(350);
      const o10 = await ort(); const h10 = await hash();
      const m10 = /^Abschnitt (\d+) von 24/.exec(o10);
      pruef(m10 && h10 === `#/t/schwein/ab${+m10[1] - 1}`, `Pfadleiste und Link ziehen mit: „${o10.slice(0, 40)}“ = ${h10}`);
      const fp = await page.evaluate(() => +getComputedStyle(document.getElementById('kopf')).getPropertyValue('--fp'));
      pruef(fp > 0.05 && fp < 0.95, `Fortschrittslinie ${fp}`);
      await tippOk('Dossier', '.kopf-ort-knopf, .kopf-knopf, .inhalt-chips .chip');
      await breiteOk('Dossier'); await foto('n3-dossier-ab10');

      // 4. Dossier → Vers (Chip) → „Zurück zu“ an dieselbe Stelle
      const chip = await page.evaluateHandle(() => {
        const kh = document.getElementById('kopf').offsetHeight;
        const im = (e) => { const r = e.getBoundingClientRect(); return r.top > kh + 10 && r.bottom < innerHeight - 140; };
        let c = [...document.querySelectorAll('#sek-abschnitte .verse-chips a, #sek-abschnitte a.vref')].find(im);
        if (!c) { c = document.querySelector('#ab10 ~ section .verse-chips a, #ab10 ~ section a.vref'); c.scrollIntoView({ block: 'center' }); }
        return c;
      });
      await warte(300);
      const vorher = await y(); const vorOrt = await ort(); const ziel = await chip.evaluate((c) => c.getAttribute('href'));
      await chip.click();
      await page.waitForFunction((z) => location.hash === z, ziel);
      const [, zs, za] = /#\/s\/(\d+)\/(\d+)/.exec(ziel);
      await page.waitForSelector('#v' + za);
      await warte(350);
      const ank = await page.evaluate((a) => {
        const v = document.getElementById('v' + a); const r = v.getBoundingClientRect();
        const vor = v.previousElementSibling; const rv = vor ? vor.getBoundingClientRect() : null;
        return { top: r.top, vorSichtbar: !!rv && rv.bottom > document.getElementById('kopf').offsetHeight + 4, kt: document.querySelector('.kopf-ort-knopf .kt').textContent };
      }, +za);
      const vOrt = await ort();
      pruef(ank.kt.startsWith(zs + ' · ') && new RegExp(`^Vers ${za} von \\d+`).test(vOrt), `Vers-Ankunft: Kopf „${ank.kt}“ / „${vOrt}“`);
      pruef(ank.top >= 0 && ank.top < h * 0.6, `Zielvers ${zs}:${za} im Bild (top ${Math.round(ank.top)})`);
      if (h > 560 && +za > 1) pruef(ank.vorSichtbar, 'hochkant: Vorvers als Zusammenhang sichtbar');
      const pille = await page.textContent('#rueck-knopf');
      pruef(/Zurück zu Das Schwein · Abschn\. \d+/.test(pille), `Weg-Leiste nennt Dossier und Abschnitt: „${pille}“`);
      await tippOk('Weg-Leiste', '#rueck button');
      await foto('n4-vers-aus-dossier');
      await page.click('#rueck-knopf');
      await page.waitForSelector('#sek-abschnitte');
      await warte(400);
      const nachher = await y();
      pruef(Math.abs(nachher - vorher) <= 60 && (await ort()) === vorOrt, `„Zurück zu“: wieder an derselben Stelle (${vorher} → ${nachher}, ${vorOrt.slice(0, 24)})`);

      // 5. Browser-Zurück: Vers-Link im Text, dann goBack
      const chip2 = await page.evaluateHandle(() => {
        const kh = document.getElementById('kopf').offsetHeight;
        return [...document.querySelectorAll('#sek-abschnitte .verse-chips a, #sek-abschnitte a.vref')].find((e) => { const r = e.getBoundingClientRect(); return r.top > kh + 10 && r.bottom < innerHeight - 140; })
          || (() => { const c = document.querySelector('#ab12 ~ section .verse-chips a, #ab12 ~ section a.vref'); c.scrollIntoView({ block: 'center' }); return c; })();
      });
      await warte(300);
      const v2 = await y();
      await chip2.click();
      await page.waitForFunction(() => /^#\/s\//.test(location.hash));
      await warte(300);
      await page.goBack();
      await page.waitForSelector('#sek-abschnitte');
      await warte(400);
      const n2 = await y();
      pruef(Math.abs(n2 - v2) <= 60, `Browser-Zurück aus dem Vers: an derselben Stelle (${v2} → ${n2})`);

      // 6. Inhaltsverzeichnis: aktueller Abschnitt markiert, Sprung, Zurück
      const hVor = await hash(); const yVor = await y();
      await page.click('.kopf-ort-knopf');
      await page.waitForSelector('#blatt.auf .inhalt-zeile.an');
      await warte(350);
      const inh = await page.evaluate(() => ({ n: document.querySelectorAll('#blatt .inhalt-zeile').length, an: document.querySelector('#blatt .inhalt-zeile.an').getAttribute('data-id'), pfad: document.querySelector('#blatt .pfad').textContent.replace(/\s+/g, ' ') }));
      pruef(inh.n >= 24 && hVor.endsWith('/' + inh.an) && /Start.*Themen.*Das Schwein/.test(inh.pfad), `Inhalt: ${inh.n} Einträge, markiert ${inh.an}, Pfad „${inh.pfad}“`);
      await tippOk('Inhalt', '#blatt .inhalt-zeile, #blatt .pfad a, #blatt .zu');
      await foto('n5-inhalt');
      await page.click('#blatt .inhalt-zeile[data-id="ab20"]');
      await page.waitForFunction(() => location.hash === '#/t/schwein/ab20');
      await warte(400);
      pruef(/^Abschnitt 21 von 24/.test(await ort()) && !(await page.isVisible('#blatt')), `Inhalt → ab20: „${(await ort()).slice(0, 50)}“`);
      await foto('n6-ab20');
      await page.goBack();
      await page.waitForFunction((hv) => location.hash === hv, hVor);
      await warte(400);
      const yZ = await y();
      pruef(Math.abs(yZ - yVor) <= 60, `Browser-Zurück nach Inhalt-Sprung: ${hVor} (${yVor} → ${yZ})`);

      // 7. Themen A–Z
      await page.goto(BASIS + '#/themen/index');
      await page.waitForSelector('#index-ein');
      pruef((await page.$$('details.stichwort')).length > 200, `Index: ${(await page.$$('details.stichwort')).length} Stichwörter`);
      await tippOk('Index', '.abc-leiste .chip, details.stichwort summary');
      await breiteOk('Index'); await foto('n7-index');
      await page.fill('#index-ein', 'Schwein');
      await warte(200);
      const sicht = await page.$$eval('#index-liste li[data-n]', (ls) => ls.filter((l) => !l.hidden).map((l) => l.querySelector('summary b').textContent));
      pruef(sicht.includes('Schwein'), `Index-Filter „Schwein“: ${sicht.join(', ')}`);
      await page.click('#index-liste li[data-n="schwein"] summary');
      await page.waitForSelector('#index-liste li[data-n="schwein"] .eintrag');
      const iz = await page.$eval('#index-liste li[data-n="schwein"] .eintrag', (a) => a.getAttribute('href'));
      pruef(/^#\/t\/schwein\/ab\d+$/.test(iz), `Stichwort Schwein: erste Stelle im Dossier „Das Schwein“ (${iz})`);
      await foto('n8-index-schwein');
      const yI = await y();
      await page.click('#index-liste li[data-n="schwein"] .eintrag');
      await page.waitForFunction((z) => location.hash === z, iz);
      await page.waitForSelector('.thema-kopf');
      await warte(300);
      pruef(/Zurück zu Themen A–Z/.test(await page.textContent('#rueck-knopf')), 'Index → Abschnitt, Leiste „Zurück zu Themen A–Z“');
      await page.click('#rueck-knopf');
      await page.waitForSelector('#index-liste li[data-n="schwein"] details[open] .eintrag');
      await warte(300);
      pruef(Math.abs((await y()) - yI) <= 60, 'zurück im Index: Stichwort noch offen, gleiche Stelle');

      // 8. Überschneidungen
      await page.goto(BASIS + '#/themen/quer');
      await page.waitForSelector('.quer-karte');
      const nAlle = (await page.$$('.quer-karte')).length;
      await page.click('.quer-filter [data-u="umstritten"]');
      await warte(150);
      const nUm = (await page.$$('.quer-karte')).length;
      const urteile = await page.$$eval('.quer-karte .u-marke', (s) => [...new Set(s.map((x) => x.textContent))]);
      pruef(nAlle >= 50 && nUm > 0 && nUm < nAlle && urteile.join() === 'umstritten', `Überschneidungen: ${nAlle}, gefiltert „umstritten“ ${nUm}`);
      await tippOk('Überschneidungen', '.quer-filter .chip, .quer-link');
      await breiteOk('Überschneidungen'); await foto('n9-quer');
      const qz = await page.$eval('.quer-karte .quer-link', (a) => a.getAttribute('href'));
      await page.click('.quer-karte .quer-link');
      await page.waitForFunction((z) => location.hash === z, qz);
      await page.waitForSelector('.thema-kopf');
      await warte(300);
      const qa = qz.split('/').pop();
      const qTop = await page.evaluate((id) => document.getElementById(id).getBoundingClientRect().top, qa);
      pruef(qTop >= 0 && qTop < 160, `Überschneidung → Abschnitt ${qz} oben (${Math.round(qTop)} px)`);
      await page.goBack();
      await page.waitForSelector('.quer-karte');
      pruef((await page.$$('.quer-karte')).length === nUm, 'Browser-Zurück: Filter „umstritten“ bleibt');

      // 9. Themen-Seite: Wege oben, Dossiers wie gehabt
      await page.goto(BASIS + '#/themen');
      await page.waitForSelector('.thema-karte.dossier');
      const nd = (await page.$$('.thema-karte.dossier')).length;
      pruef(nd === 20 && (await page.$$('.wege .weg-karte')).length === 2, `Themen: ${nd} Dossiers, dazu Themen A–Z und Überschneidungen`);
      const ak = await page.getAttribute('#zurueck', 'aria-label');
      pruef(/^Zurück zu /.test(ak || ''), `Kopf-Zurück nennt das Ziel („${ak}“)`);

      pruef(konsole.length === 0, 'keine Konsolenfehler' + (konsole.length ? ': ' + konsole.slice(0, 5).join(' | ') : ''));
      await ctx.close();
    }
  } catch (e) {
    fehler++;
    console.log('ABBRUCH:', e.message);
  } finally {
    await browser.close();
    server.kill();
  }
  console.log(fehler ? `\n${fehler} Fehler` : '\nAlles ok');
  process.exit(fehler ? 1 : 0);
})();
