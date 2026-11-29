// Test „arabische Leser“ (Fassung 1.2): node werkzeug/test-arabisch.cjs [bilder-ordner]
// 428×926, 926×428, 760×1000: Standard bleibt deutsch und lädt nichts Arabisches vorab; Schalter „العربية“ stellt
// Kopf, Leiste, Start, Sure-Bedienung auf RTL; Notizen/Übersetzung bleiben deutsch (LTR). Reiter Juzʾ/Ḥizb/Seiten,
// Mushaf-Schrift mit ۝ + arabischen Ziffern, Ortszeile, Randmarken, Sprungfeld („٢:٢٥٥“, „البقرة ٢٥٥“, „2:255“, „جزء عم“,
// „صفحة ٤٢“), Kurzlink #2:255, Sure 55 „umstritten“, Lizenzen unter „Über“, Service Worker cacht erst bei Bedarf.
// Keine Konsolenfehler, kein waagerechtes Scrollen, Tippflächen ≥ 44 px.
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
  let fehlerGesamt = 0;
  const pruef = (ok, text) => { if (!ok) { fehlerGesamt++; console.log('   FEHLER:', text); } else console.log('   ok:', text); };
  try {
    for (const [w, h] of [[428, 926], [926, 428], [760, 1000]]) {
      console.log(`\n== ${w}×${h}`);
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true });
      await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASIS.slice(0, -1) });
      const page = await ctx.newPage();
      const konsole = [];
      const anfragen = [];
      page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') konsole.push(m.type() + ': ' + m.text()); });
      page.on('pageerror', (e) => konsole.push('pageerror: ' + e.message));
      page.on('request', (r) => anfragen.push(r.url().replace(BASIS, '')));
      const foto = async (n) => { if (BILDER) { await warte(380); await page.screenshot({ path: path.join(BILDER, `${w}x${h}-${n}.png`) }); } };
      const breiteOk = async (wo) => {
        const sw = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        pruef(sw <= 1, `kein waagerechtes Scrollen (${wo}, ${sw}px)`);
      };
      const tippOk = async (wo, sel) => {
        const klein = await page.evaluate((s) => [...document.querySelectorAll(s)].filter((e) => e.offsetParent)
          .map((e) => { const r = e.getBoundingClientRect(); return [e.className || e.tagName, Math.round(r.width), Math.round(r.height)]; })
          .filter(([, bw, bh]) => bw < 44 || bh < 44), sel);
        pruef(klein.length === 0, `Tippflächen ≥ 44 px (${wo})` + (klein.length ? ': ' + JSON.stringify(klein.slice(0, 4)) : ''));
      };

      // 1. Standard: deutsch, nichts Arabisches geladen
      await page.goto(BASIS);
      await page.waitForSelector('.sure-zeile');
      await warte(300);
      pruef(!anfragen.some((u) => /orient\.js|ar-meta|daten\/u\/|woff2/.test(u)), 'Standardstart lädt nichts Arabisches vorab');
      pruef((await page.textContent('#knopf-sprache')).trim() === 'العربية', 'Pille „العربية“ im Kopf');
      pruef(!(await page.$('.reiter')), 'Standard: Startseite ohne neue Reiter (wie bisher)');
      await tippOk('Kopf', '.kopf-knopf, .kopf-sprache, .marke');
      await breiteOk('Start deutsch'); await foto('a1-start-de');

      // 2. العربية einschalten
      await page.click('#knopf-sprache');
      await page.waitForSelector('.sure-zeile[dir="rtl"]');
      const ui = await page.evaluate(() => ({
        kopf: document.getElementById('kopf').dir, leiste: [...document.querySelectorAll('.leiste a span')].map((s) => s.textContent).join(' '),
        pille: document.getElementById('knopf-sprache').textContent.trim(), held: getComputedStyle(document.querySelector('.held')).direction,
        z2: document.querySelector('.sure-zeile a[href="#/s/2"]').textContent.replace(/\s+/g, ' ').trim(),
        z55: document.querySelector('.sure-zeile a[href="#/s/55"]').textContent.replace(/\s+/g, ' ').trim(),
      }));
      pruef(ui.kopf === 'rtl' && ui.leiste === 'القراءة المواضيع التصفية علاماتي' && ui.pille === 'DE' && ui.held === 'rtl', `Kopf/Leiste/Start RTL arabisch (${ui.leiste})`);
      pruef(/سورة البقرة/.test(ui.z2) && /آياتها ٢٨٦/.test(ui.z2) && /مدنية/.test(ui.z2), `Surenzeile „سورة البقرة · آياتها ٢٨٦ · مدنية“ (${ui.z2.slice(0, 60)})`);
      pruef(/مختلف فيها/.test(ui.z55), 'Sure 55: Mekka/Medina „مختلف فيها“');
      pruef(!!(await page.$('.reiter')), 'Reiter السور/الأجزاء/الأحزاب/الصفحات sichtbar');
      await breiteOk('Start arabisch'); await foto('a2-start-ar');
      await tippOk('Start arabisch', '.reiter button, .kopf-sprache, .leiste a, .held .knopf');

      // 3. Reiter
      await page.click('[data-act="reiter"][data-r="juz"]');
      await page.waitForSelector('.ort-karte');
      pruef((await page.$$('.ort-karte')).length === 30, 'Reiter الأجزاء: 30 Karten');
      // Vokalzeichen-Reihenfolge (Fatḥa/Šadda) kann sich unterscheiden: kanonisch vergleichen
      pruef((await page.textContent('.ort-karte[href="#/s/78/1"]')).normalize('NFC').includes('عَمَّ'.normalize('NFC')), 'Juzʾ 30 (عمّ) beginnt bei 78:1 mit „عَمَّ“');
      await breiteOk('Juz'); await foto('a3-juz');
      await page.click('[data-act="reiter"][data-r="hizb"]');
      await page.waitForSelector('details.hizb');
      pruef((await page.$$('details.hizb')).length === 60, 'Reiter الأحزاب: 60 Aḥzāb');
      await page.click('details.hizb >> nth=4 >> summary');
      await warte(150);
      pruef((await page.$$('details.hizb[open] .viertel-liste a')).length === 4, 'Ḥizb 5 öffnet 4 Viertel');
      await breiteOk('Hizb'); await foto('a4-hizb');
      await page.click('[data-act="reiter"][data-r="seite"]');
      await page.waitForSelector('#seite-ein');
      await page.fill('#seite-ein', '٤٢');
      await warte(80);
      pruef(/تبدأ من البقرة/.test(await page.textContent('#seite-vorschau')), 'Seite ٤٢: Vorschau „تبدأ من البقرة …“');
      pruef(/الشمرلي/.test(await page.textContent('#reiter-inhalt')), 'Seiten-Reiter: ehrlicher Hinweis auf Šamarlī/Medina');
      await breiteOk('Seite'); await foto('a5-seite');
      await page.press('#seite-ein', 'Enter');
      await page.waitForFunction(() => /^#\/s\/2\/\d+$/.test(location.hash));
      pruef(true, `Seite ٤٢ öffnet ${await page.evaluate(() => location.hash)}`);

      // 4. Sure 2 im Mushaf (beim ersten Umschalten auf Arabisch automatisch an)
      await page.goto(BASIS + '#/s/2/255');
      await page.waitForSelector('#v255 .ar.uth');
      await page.waitForFunction(() => document.querySelector('#v255 .aend-uth'), null, { timeout: 5000 }).catch(() => {});
      await warte(300);
      const m = await page.evaluate(() => {
        const v = document.getElementById('v255');
        return {
          ende: (v.querySelector('.aend-uth') || {}).textContent, schrift: document.fonts.check('1em "Amiri Quran"', '۝'),
          nw: getComputedStyle(v.querySelector('.ar.uth .nw')).whiteSpace,
          ort: (document.getElementById('kopf-ort') || {}).textContent, titel: document.querySelector('.kopf-ort-knopf .kt').textContent,
          de: getComputedStyle(v.querySelector('.de')).direction, vk: getComputedStyle(v.querySelector('.vk')).direction,
          nc: v.querySelector('.nc') ? getComputedStyle(v.querySelector('.nc')).direction : 'ltr', vn: v.querySelector('.vn').textContent,
          juz3: !!document.querySelector('#v253 .rm-juz'), seite: [...document.querySelectorAll('.seitenlinie')].map((e) => e.textContent).slice(0, 3),
        };
      });
      pruef(m.ende === '۝٢٥٥' && m.schrift && m.nw === 'nowrap', `Mushaf: Versende ۝٢٥٥ in Mushaf-Schrift, letzte Zeile ohne Umbruch (${m.ende}, Schrift ${m.schrift})`);
      pruef(/جزء ٣/.test(m.ort) && /ص ٤٢/.test(m.ort) && m.titel === 'سورة البقرة', `Ortszeile im Kopf: ${m.titel} | ${m.ort}`);
      pruef(m.de === 'ltr' && m.nc === 'ltr' && m.vk === 'rtl' && m.vn === '٢:٢٥٥', 'Übersetzung/Notizen LTR deutsch, Versleiste RTL mit ٢:٢٥٥');
      pruef(m.juz3, 'Randmarke „الجزء ٣“ an 2:253');
      pruef(m.seite.length > 0 && /صفحة/.test(m.seite[0]), `Seitenlinien (${m.seite.join(' | ')})`);
      await breiteOk('Sure 2 Mushaf'); await foto('a6-sure2-mushaf');
      await tippOk('Sure arabisch', '.kopf-ort-knopf, .kopf-sprache, .unterkopf .knopf, .ikon-knopf, .vn, .fa, .nc');

      // Vers kopieren: Kurzlink #2:255
      await page.click('#v255 .vn');
      await warte(250);
      const kopie = await page.evaluate(() => navigator.clipboard.readText().catch(() => ''));
      pruef(/#2:255$/.test(kopie.trim()) && /البقرة ٢٥٥/.test(kopie), 'Vers kopieren: arabischer Text + „البقرة ٢٥٥ – 2:255“ + Kurzlink …#2:255');

      // 5. Sprungfeld (Tipp auf die Ortszeile)
      for (const [eingabe, ziel] of [['جزء عم', '#/s/78/1'], ['البقرة ٢٥٥', '#/s/2/255'], ['٢:٢٥٥', '#/s/2/255'], ['2:255', '#/s/2/255'], ['صفحة ٤٢', null], ['يس ١٢', '#/s/36/12']]) {
        await page.click('.kopf-ort-knopf');
        await page.waitForSelector('#sprung-ein');
        await page.fill('#sprung-ein', eingabe);
        await warte(60);
        const vorschau = await page.textContent('#sprung-vorschau');
        if (eingabe === 'جزء عم') await foto('a7-sprung');
        await page.press('#sprung-ein', 'Enter');
        if (ziel) await page.waitForFunction((z) => location.hash === z, ziel, { timeout: 4000 }).catch(() => {});
        else await page.waitForFunction(() => /^#\/s\/2\/\d+$/.test(location.hash), null, { timeout: 4000 }).catch(() => {});
        const hh = await page.evaluate(() => location.hash);
        pruef(ziel ? hh === ziel : /^#\/s\/2\/\d+$/.test(hh), `Sprungfeld „${eingabe}“ → ${hh} (${vorschau.slice(0, 50)})`);
        await page.waitForSelector('#blatt', { state: 'hidden' }).catch(() => {});
      }
      await page.click('.kopf-ort-knopf');
      await page.waitForSelector('#sprung-ein');
      await page.fill('#sprung-ein', 'البقرة ٣٠٠');
      await warte(60);
      pruef(/آياتها ٢٨٦/.test(await page.textContent('#sprung-vorschau')), 'Fehler ehrlich: „البقرة ٣٠٠“ → „آياتها ٢٨٦“');
      await page.click('#blatt .zu');
      await warte(400);

      // 6. Suche mit arabischer Eingabe (ohne den großen deutschen Index)
      await page.goto(BASIS + '#/suche');
      await page.waitForSelector('#such-ein');
      anfragen.length = 0;
      await page.fill('#such-ein', 'جزء عم');
      await page.press('#such-ein', 'Enter');
      await page.waitForFunction(() => location.hash === '#/s/78/1', null, { timeout: 4000 }).catch(() => {});
      pruef((await page.evaluate(() => location.hash)) === '#/s/78/1', 'Suche „جزء عم“ springt zu 78:1');
      pruef(!anfragen.some((u) => /suche-de\.json/.test(u)), 'arabische Eingabe lädt den deutschen Suchindex nicht');

      // 7. Kurzlinks
      for (const k of ['#2:255', '#٢:٢٥٥']) {
        await page.goto(BASIS + 'index.html' + k);
        await page.waitForFunction(() => location.hash === '#/s/2/255', null, { timeout: 4000 }).catch(() => {});
        pruef((await page.evaluate(() => location.hash)) === '#/s/2/255', `Kurzlink ${k} öffnet #/s/2/255`);
      }

      // 8. Sure 55, Themen (nur deutsch), Über
      await page.goto(BASIS + '#/s/55');
      await page.waitForSelector('.ort-strittig');
      pruef(/مختلف فيها/.test(await page.textContent('.ort-strittig')), 'Sure 55: Chip „مكية أو مدنية (مختلف فيها)“');
      await page.click('.leiste a[data-tab="themen"]');
      await page.waitForSelector('.thema-karte');
      pruef(!!(await page.$('.nur-de')), 'Themen: Hinweis „nur auf Deutsch“');
      await page.click('#knopf-ueber');
      await page.waitForSelector('.ar-box');
      const ueber = await page.textContent('.text-seite');
      pruef(/CC BY 3\.0/.test(ueber) && /OFL/.test(ueber) && /Uthmani, Version 1\.1/.test(ueber) && /SIL Open Font License/.test(ueber) && /Šamarlī/.test(ueber),
        'Über: Tanzil CC BY 3.0 (unverändert), Amiri OFL, Seiten-Hinweis');
      await breiteOk('Über arabisch'); await foto('a8-ueber-ar');

      // 9. zurück auf Deutsch – Mushaf bleibt an, Ortszeile deutsch
      await page.goto(BASIS + '#/s/18/10');
      await page.waitForSelector('#v10 .ar.uth');
      await page.click('#knopf-sprache');
      await page.waitForFunction(() => document.getElementById('kopf').dir === 'ltr');
      await page.waitForSelector('#kopf-ort');
      await warte(200);
      const de = await page.evaluate(() => ({ ort: document.getElementById('kopf-ort').textContent, leiste: document.querySelector('.leiste a span').textContent, uth: !!document.querySelector('#v10 .ar.uth') }));
      pruef(de.leiste === 'Lesen' && de.uth && /Juzʾ 15/.test(de.ort) && /S\. 29[45]/.test(de.ort), `zurück auf Deutsch, Mushaf bleibt: ${de.ort}`);
      await breiteOk('Sure 18 deutsch+Mushaf'); await foto('a9-sure18-de-mushaf');

      // 10. Service Worker: aktuelle Fassung (aus daten/index.json), Mushaf-Dateien erst bei Bedarf im Daten-Cache
      const sw = await page.evaluate(async () => {
        const r = await navigator.serviceWorker.ready;
        await new Promise((ok) => setTimeout(ok, 400));
        const dc = await caches.open('koran-daten');
        const keys = (await dc.keys()).map((k) => k.url.replace(location.origin, ''));
        const namen = await caches.keys();
        return { aktiv: !!r.active, namen, u: keys.filter((k) => /daten\/u\//.test(k)).length, orient: keys.some((k) => /orient\.js\?h=/.test(k)), schrift: keys.some((k) => /woff2\?h=/.test(k)) };
      });
      const fassung = await page.evaluate(async () => (await (await fetch('daten/index.json')).json()).fassung);
      pruef(sw.aktiv && sw.namen.some((n) => n.startsWith(`koran-${fassung}-`)), `Service Worker ${fassung} aktiv (${sw.namen.join(', ')})`);
      pruef(sw.u > 0 && sw.u < 114, `Mushaf-Suren nur nach Bedarf im Cache (${sw.u})`);
      pruef(sw.orient && sw.schrift, 'orient.js und Mushaf-Schrift nach erster Nutzung offline gespeichert');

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
