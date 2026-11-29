// Test Fassung 1.3 „Farben und Widerspruchs-Netz“: node werkzeug/test-netz.cjs [bilder-ordner]
// 428×926, 926×428, 760×1000: Surenkacheln mit Randstreifen + Zeichen + Etikett, Legende „Anteil der Anmerkungen je Art“,
// Notiz-Chips mit Leit-Art, Netz-Zeile an 2:62 (Widerspruch/Aufhebung zu 3:85), Sprung → Weg-Leiste „Zurück zu 2:62“,
// zweiter Sprung → Krümel, Zurück per Leiste und per Wischen, Netz-Blatt mit Satz + Quelle, Rückkehr öffnet es wieder,
// Suchtreffer mit Rahmen, Filter mit Rahmen, Netz erst mit der Sure geladen. Keine Konsolenfehler, kein waagerechtes
// Scrollen, Tippflächen ≥ 44 px. Bilder (deviceScaleFactor 1) nur zum Ansehen beim Bau.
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
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true, serviceWorkers: 'block' });
      const page = await ctx.newPage();
      const konsole = [];
      const geladen = [];
      page.on('console', (m) => { if ((m.type() === 'error' || m.type() === 'warning') && !/blocked by Playwright/.test(m.text())) konsole.push(m.type() + ': ' + m.text()); });
      page.on('pageerror', (e) => konsole.push('pageerror: ' + e.message));
      page.on('request', (r) => geladen.push(r.url().replace(BASIS, '')));
      const foto = async (n) => { if (BILDER) await page.screenshot({ path: path.join(BILDER, `${w}x${h}-${n}.png`) }); };
      const breiteOk = async (wo) => {
        const sw = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        pruef(sw <= 1, `kein waagerechtes Scrollen (${wo}, ${sw}px)`);
      };
      const klein = (sel) => page.evaluate((s) => [...document.querySelectorAll(s)].filter((e) => e.offsetParent && getComputedStyle(e).visibility !== 'hidden')
        .map((e) => e.getBoundingClientRect()).filter((r) => r.height < 44 || r.width < 44).length, sel);
      const titel = () => page.textContent('#seitentitel');

      // 1. Start: Kacheln mit Randstreifen + Zeichen + Etikett, Legende
      await page.goto(BASIS);
      await page.waitForSelector('.sure-zeile');
      const start = await page.evaluate(() => {
        const z = [...document.querySelectorAll('.sure-zeile')];
        const mit = z.filter((li) => /\bl-[wspghel]\b/.test(li.className));
        const a = mit[0] && mit[0].querySelector('a');
        const marke = mit[0] && mit[0].querySelector('.leit');
        return { n: z.length, mit: mit.length, rand: a ? parseFloat(getComputedStyle(a).borderInlineStartWidth) : 0,
          svg: !!(marke && marke.querySelector('svg')), text: marke ? marke.textContent.trim() : '' };
      });
      pruef(start.n === 114 && start.mit >= 100 && start.rand >= 3.5 && start.svg && start.text.length > 3,
        `Surenkacheln: ${start.mit}/114 mit Randstreifen (${start.rand}px), Zeichen und Etikett („${start.text}“)`);
      pruef(!geladen.some((u) => /daten\/netz\//.test(u)), 'Netz wird auf der Startseite nicht geladen');
      await breiteOk('Start'); await foto('n1-start');
      pruef(await page.isVisible('.ort-filter [data-act="legende"]'), 'Legende-Knopf „Balken: Anteil der Anmerkungen je Art“ sichtbar');
      await page.click('.ort-filter [data-act="legende"]');
      await page.waitForSelector('#blatt.auf #lg-balken');
      await warte(350);
      const lg = await page.evaluate(() => ({ t: document.querySelector('#lg-balken').textContent, leit: document.querySelectorAll('.lg-leit li').length, netz: document.querySelectorAll('.lg-netz li').length }));
      pruef(/Anteil der Anmerkungen je Art/.test(lg.t) && /nicht „Prozent bedenklich“/.test(lg.t) && lg.leit === 7 && lg.netz === 5, 'Legende erklärt Balken, 7 Leit-Arten, 5 Netz-Arten');
      await foto('n2-legende');
      await page.click('#blatt .zu');
      await warte(400);

      // 2. Sure 2, Vers 62: Notiz-Chip mit Leit-Art, Netz-Zeile
      await page.goto(BASIS + '#/s/2/62');
      await page.waitForSelector('#v62 .netz-zeile', { timeout: 8000 });
      pruef(geladen.some((u) => /daten\/netz\/002\.json/.test(u)), 'Netz der Sure 2 mit der Sure geladen');
      const v62 = await page.evaluate(() => {
        const nc = document.querySelector('#v62 .nc');
        const art = nc && nc.querySelector('.nc-art');
        const z = [...document.querySelectorAll('#v62 .netz-zeile [data-act="netz-sprung"]')].map((b) => b.dataset.z);
        return { art: art ? art.textContent.trim() : '', svg: !!(art && art.querySelector('svg')), ziele: z,
          w: !!document.querySelector('#v62 .netz-zeile .nz-art.nz-w, #v62 .netz-zeile .nz-art.nz-a') };
      });
      pruef(v62.svg && v62.art.length > 3, `Notiz-Chip an 2:62 mit Zeichen und Leit-Art („${v62.art}“)`);
      pruef(v62.w && v62.ziele.some((z) => /^3:85/.test(z)), `Netz-Zeile 2:62: Widerspruch/Aufhebung mit 3:85 (${v62.ziele.slice(0, 6).join(', ')})`);
      pruef((await klein('#v62 .netz-zeile button, #v62 .nc')) === 0, 'Netz-Zeile und Notiz-Chips: Tippflächen ≥ 44 px');
      await breiteOk('Sure 2'); await foto('n3-v62');

      // 3. Sprung 2:62 → 3:85 → weiter, Weg-Leiste mit Krümel, zurück per Leiste
      await page.click('#v62 .netz-zeile [data-act="netz-sprung"][data-z^="3:85"]');
      await page.waitForSelector('#v85');
      await warte(250);
      pruef((await titel()).startsWith('3 ') && await page.isVisible('#rueck'), 'Sprung nach 3:85, Weg-Leiste sichtbar');
      pruef(/Zurück zu 2:62/.test(await page.textContent('#rueck-knopf')), 'Leiste: „Zurück zu 2:62“');
      await page.waitForSelector('#v85 .netz-zeile');
      const weiter = await page.$('#v85 .netz-zeile [data-act="netz-sprung"]:not([data-z^="2:62"])');
      pruef(!!weiter, 'an 3:85 gibt es ein weiteres Sprungziel');
      const ziel2 = await weiter.getAttribute('data-z');
      await weiter.click();
      await page.waitForFunction((z) => location.hash.startsWith('#/s/' + z.split(':')[0] + '/'), ziel2);
      await warte(300);
      const kr = await page.evaluate(() => ({ k: document.querySelector('#weg-kruemel').textContent, h: document.querySelector('#weg-kruemel').hidden, b: document.querySelector('#rueck-knopf').textContent }));
      pruef(/Zurück zu 3:85/.test(kr.b) && (w < 381 || (!kr.h && /2:62/.test(kr.k))), `zweiter Sprung nach ${ziel2}: „${kr.b.trim()}“, Krümel „${kr.k}“`);
      pruef((await klein('#rueck button')) === 0, 'Weg-Leiste: Tippflächen ≥ 44 px');
      await breiteOk('Sprung'); await foto('n4-weg');
      await page.click('#rueck-knopf');
      await page.waitForFunction(() => location.hash === '#/s/3/85');
      await warte(250);
      pruef(/Zurück zu 2:62/.test(await page.textContent('#rueck-knopf')), 'Leiste zurück: wieder bei 3:85, „Zurück zu 2:62“');

      // 4. Wischen zur Seite = zurück
      await page.evaluate(async () => {
        const el = document.querySelector('#v85 .de') || document.body;
        const mk = (x, y) => new Touch({ identifier: 1, target: el, clientX: x, clientY: y });
        const send = (typ, x, y) => el.dispatchEvent(new TouchEvent(typ, { bubbles: true, cancelable: true, touches: typ === 'touchend' ? [] : [mk(x, y)], changedTouches: [mk(x, y)] }));
        send('touchstart', 60, 400);
        for (let x = 80; x <= 260; x += 30) { send('touchmove', x, 404); await new Promise((r) => setTimeout(r, 16)); }
        send('touchend', 260, 404);
      });
      await page.waitForFunction(() => location.hash === '#/s/2/62', null, { timeout: 4000 }).catch(() => {});
      await warte(300);
      pruef((await page.evaluate(() => location.hash)) === '#/s/2/62' && !(await page.isVisible('#rueck')), 'Wischen zur Seite führt zurück zu 2:62, Weg zu Ende');
      const v62imBild = await page.evaluate(() => { const r = document.getElementById('v62').getBoundingClientRect(); return r.top > -40 && r.top < innerHeight * 0.6; });
      pruef(v62imBild, '2:62 nach dem Zurück wieder im Bild');

      // 5. Netz-Blatt: Satz + Quelle + Status; Sprung daraus und zurück öffnet das Blatt wieder
      await page.click('#v62 .nz-mehr');
      await page.waitForSelector('#blatt.auf .nz-liste');
      await warte(350);
      const nb = await page.evaluate(() => ({
        w: !!document.querySelector('#nz-w, #nz-a'), satz: document.querySelectorAll('#blatt .nz-satz').length,
        quelle: document.querySelectorAll('#blatt .nz-quelle .st').length, thema: !!document.querySelector('#nz-t'), gegen: document.querySelectorAll('#blatt .nz-gegen').length,
      }));
      pruef(nb.w && nb.satz > 0 && nb.quelle > 0, `Netz-Blatt 2:62: Widerspruch/Aufhebung mit ${nb.satz} Sätzen, Quelle + Status, Thema ${nb.thema}, Gegenstimmen ${nb.gegen}`);
      pruef((await klein('#blatt .nz-c, #blatt .zu')) === 0, 'Netz-Blatt: Sprung-Chips ≥ 44 px');
      await foto('n5-netzblatt');
      await page.click('#blatt .nz-c[data-z^="3:85"]');
      await page.waitForSelector('#v85');
      await warte(400);
      pruef(!(await page.isVisible('#blatt')) && await page.isVisible('#rueck'), 'Sprung aus dem Netz-Blatt: Blatt zu, Weg-Leiste da');
      await page.click('#rueck-knopf');
      await page.waitForSelector('#blatt.auf .nz-liste', { timeout: 5000 }).catch(() => {});
      await warte(300);
      pruef((await page.evaluate(() => location.hash)) === '#/s/2/62' && await page.isVisible('#blatt .nz-liste'), 'Zurück: wieder bei 2:62 mit offenem Netz-Blatt');
      await page.click('#blatt .zu');
      await warte(400);

      // 6. Notiz-Karte: Leit-Band, getypte Querverweise, Netz-Knopf
      await page.click('#v62 .nc');
      await page.waitForSelector('#blatt.auf .leit-band');
      await warte(300);
      const nk = await page.evaluate(() => ({ band: document.querySelector('.leit-band').textContent, typ: document.querySelectorAll('#blatt .qv .nz-c').length, netz: !!document.querySelector('#blatt [data-act="netz"]') }));
      pruef(nk.band.length > 5 && nk.typ > 0 && nk.netz, `Notiz-Karte: Leit-Art, ${nk.typ} Querverweise mit Netz-Art, Netz-Knopf`);
      await foto('n6-notiz');
      await page.click('#blatt .zu');
      await warte(400);

      // 7. Suche: Rahmen + Etikett an Notiz- und Verstreffern, Legende
      await page.goto(BASIS + '#/suche/Spannung');
      await page.waitForSelector('#such-erg .eintrag', { timeout: 10000 });
      await warte(200);
      const su = await page.evaluate(() => {
        const e = [...document.querySelectorAll('#such-erg .eintrag')];
        const mit = e.filter((x) => /\bl-[wspghel]\b/.test(x.className) && x.querySelector('.leit svg'));
        return { n: e.length, mit: mit.length, leg: !!document.querySelector('#such-erg [data-act="legende"]'), rand: mit[0] ? parseFloat(getComputedStyle(mit[0]).borderInlineStartWidth) : 0 };
      });
      pruef(su.mit > 10 && su.leg && su.rand >= 3.5, `Suche „Spannung“: ${su.mit}/${su.n} Treffer mit Rahmen, Zeichen und Etikett, Legende`);
      await breiteOk('Suche'); await foto('n7-suche');

      // 8. Filter: Rahmen
      await page.goto(BASIS + '#/filter/widerspruch');
      await page.waitForSelector('.eintraege .eintrag');
      const fi = await page.$$eval('.eintraege .eintrag', (e) => e.filter((x) => /\bl-[wspghel]\b/.test(x.className)).length);
      pruef(fi > 100, `Filter Widersprüche: ${fi} Einträge mit Rahmen`);
      await foto('n8-filter');

      // 9. Arabische Bedienung: Netz-Zeile mit arabischen Ziffern und Beschriftung
      await page.goto(BASIS + '#/s/2/62');
      await page.waitForSelector('#v62 .netz-zeile');
      await page.click('#knopf-sprache');
      await page.waitForSelector('html[data-ui="ar"] #v62 .netz-zeile');
      await warte(400);
      const ar = await page.evaluate(() => ({ dir: document.querySelector('#v62 .netz-zeile').getAttribute('dir'), t: document.querySelector('#v62 .netz-zeile').textContent }));
      pruef(ar.dir === 'rtl' && /[٠-٩]/.test(ar.t), 'Arabische Bedienung: Netz-Zeile von rechts nach links, arabische Ziffern');
      await breiteOk('Sure 2 arabisch'); await foto('n9-arabisch');
      await page.click('#knopf-sprache');
      await warte(300);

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
