// Wege-Prüfung 1.5 (adversarial): node werkzeug/test-wege.cjs [bilder-ordner] – Thesen/Filter/Notiz/Netz/Kette/Neu laden/Dossier-Links/Pfadleiste/Überschneidungen/Suche/Tippflächen in 428×926, 926×428, 760×1000
// node bedienung.cjs [bilder]   (Formate 428×926, 926×428, 760×1000)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs');
const APP = path.resolve(__dirname, '..');
const BILDER = process.argv[2] || '';
const PORT = 8100 + Math.floor(Math.random() * 800), BASIS = `http://127.0.0.1:${PORT}/`;
const warte = (ms) => new Promise((r) => setTimeout(r, ms));
let fehler = 0;
const pruef = (ok, t) => { if (!ok) { fehler++; console.log('   FEHLER:', t); } else console.log('   ok:', t); };
(async () => {
  const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: APP, stdio: 'ignore' });
  await warte(700);
  const browser = await chromium.launch();
  // Daten-Konsistenz Überschneidungen (gebaute App-Daten)
  const Q = JSON.parse(fs.readFileSync(path.join(APP, 'daten/ueberschneidungen.json')));
  const qe = Q.eintraege || Q.e || Q;
  for (const e of qe) if (!e.ziel) e.ziel = { dossier: e.d, abschnitt: e.i, abschnitt_titel: e.at };
  let qok = 0, qbad = [];
  for (const e of qe) {
    const z = e.ziel || {}; const k = z.dossier || z.d; const i = z.abschnitt ?? z.a;
    try { const T = JSON.parse(fs.readFileSync(path.join(APP, `daten/themen/${k}.json`))); const a = (T.abschnitte || T.ab)[i]; if (a && (!z.abschnitt_titel || a.titel === z.abschnitt_titel)) qok++; else qbad.push(e.id); } catch (x) { qbad.push(e.id + ':' + x.message); }
  }
  pruef(qbad.length === 0, `App-Daten: ${qok}/${qe.length} Überschneidungs-Ziele zeigen auf den Abschnitt mit dem erwarteten Titel ${qbad.join(',')}`);
  for (const [w, h] of [[428, 926], [926, 428], [760, 1000]]) {
    console.log(`\n== ${w}×${h}`);
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true });
    const page = await ctx.newPage();
    const konsole = [];
    page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') konsole.push(m.type() + ': ' + m.text()); });
    page.on('pageerror', (e) => konsole.push('pageerror: ' + e.message));
    const foto = async (n) => { if (BILDER) await page.screenshot({ path: path.join(BILDER, `${w}x${h}-${n}.png`) }); };
    const y = () => page.evaluate(() => Math.round(scrollY));
    const hash = () => page.evaluate(() => location.hash);
    const ort = () => page.evaluate(() => (document.getElementById('kopf-ort') || {}).textContent || '');
    const pille = async () => (await page.isVisible('#rueck')) ? (await page.textContent('#rueck-knopf')).trim() : '';
    const schritt = async (name, fn) => { try { await fn(); } catch (e) { fehler++; console.log('   ABBRUCH in', name + ':', e.message.split('\n')[0]); } };
    const tap = async (sel) => { try { await page.tap(sel, { timeout: 6000 }); } catch (e) { const d = await page.evaluate((s) => { const el = document.querySelector(s); if (!el) return 'fehlt'; const r = el.getBoundingClientRect(); const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return `top ${Math.round(r.top)} h ${Math.round(r.height)} verdeckt von ${t && (t.id || t.className || t.tagName)}`; }, sel); throw new Error(`tap ${sel}: ${d}`); } };
    const breit = async (wo) => { const sw = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth); pruef(sw <= 1, `kein waagerechtes Scrollen (${wo})`); };

    await schritt('A Start→Themen A–Z→Kopf-Zurück', async () => {
      await page.goto(BASIS); await page.waitForSelector('.sure-zeile');
      await page.tap('.weg-karte[href="#/themen/index"]'); await page.waitForSelector('#index-ein');
      pruef((await hash()) === '#/themen/index', 'Start → Tipp „Themen A–Z“ (1 Tipp)');
      await page.tap('#zurueck'); await page.waitForSelector('.sure-zeile');
      pruef(['', '#/'].includes(await hash()), 'Kopf-Zurück führt zur Startseite');
    });
    await schritt('B Reiter Themen → Dossier → Kopf-Zurück an dieselbe Stelle', async () => {
      await page.tap('nav a[data-tab="themen"]'); await page.waitForSelector('.thema-karte.dossier');
      await page.$eval('.thema-karte.dossier[href="#/t/schwein"]', (e) => e.scrollIntoView({ block: 'center' })); await warte(300);
      const y0 = await y();
      await page.tap('.thema-karte.dossier[href="#/t/schwein"]'); await page.waitForSelector('#sek-abschnitte');
      await warte(300);
      pruef(/Zurück zu Themen/.test(await page.getAttribute('#zurueck', 'aria-label') || ''), 'Dossier: Kopf-Zurück heißt „Zurück zu Themen“');
      await page.tap('#zurueck'); await page.waitForSelector('.thema-karte.dossier'); await warte(400);
      const y1 = await y(); pruef(Math.abs(y1 - y0) <= 60, `Themenliste: Kopf-Zurück an dieselbe Stelle (${y0} → ${y1})`);
    });
    await schritt('C Thesen → Dossier → Pille', async () => {
      await page.goto(BASIS + '#/themen/thesen'); await page.waitForSelector('.these-karte');
      const ln = await page.evaluateHandle(() => { const a = document.querySelector('a[href="#/t/adam_eva/sek-thesen"]') || document.querySelector('a[href$="/sek-thesen"]'); a.scrollIntoView({ block: 'center' }); return a; });
      await warte(300); const y0 = await y(); const ziel = await ln.evaluate((a) => a.getAttribute('href'));
      await ln.tap(); await page.waitForFunction((z) => location.hash === z, ziel); await page.waitForSelector('#sek-thesen'); await warte(400);
      const top = await page.evaluate(() => document.getElementById('sek-thesen').getBoundingClientRect().top);
      pruef(top >= 0 && top < 200, `Thesen → ${ziel}: Thesen-Teil oben (${Math.round(top)})`);
      const p = await pille(); pruef(/Zurück zu .*Thesen/.test(p), `Pille: „${p}“`);
      await page.tap('#rueck-knopf'); await page.waitForSelector('.these-karte'); await warte(400);
      pruef(Math.abs((await y()) - y0) <= 60, `Pille → Thesen an derselben Stelle (${y0} → ${await y()})`);
    });
    await schritt('D Filter → Vers → Pille', async () => {
      await page.goto(BASIS + '#/filter'); await page.waitForSelector('.kat-karte');
      await tap('.kat-karte'); await page.waitForSelector('.eintraege .eintrag');
      const e = await page.evaluateHandle(() => { const l = [...document.querySelectorAll('.eintraege .eintrag')]; const x = l[Math.min(5, l.length - 1)]; x.scrollIntoView({ block: 'center' }); return x; });
      await warte(300); const y0 = await y(); const hf = await hash();
      await e.tap(); await page.waitForFunction(() => /^#\/s\//.test(location.hash)); await warte(500);
      const p = await pille(); pruef(/Zurück zu/.test(p), `Filter → Vers: Pille „${p}“`);
      if (p) { await tap('#rueck-knopf'); } else { await page.goBack(); }
      await page.waitForFunction((x) => location.hash === x, hf); await page.waitForSelector('.eintraege .eintrag'); await warte(400);
      pruef(Math.abs((await y()) - y0) <= 60, `zurück im Filter an derselben Stelle (${y0} → ${await y()})`);
    });
    await schritt('E Sure 2:256 → Notiz → Querverweis → Pille', async () => {
      await page.goto(BASIS + '#/s/2/256'); await page.waitForSelector('#v256'); await warte(400);
      const nc = await page.$('#v256 .nc[data-act="notiz"]');
      pruef(!!nc, 'Vers 2:256 hat einen Notiz-Chip');
      await nc.tap(); await page.waitForSelector('#blatt.auf'); await warte(300);
      const qv = await page.$('#blatt [data-act="qv"]');
      pruef(!!qv, 'Notiz hat Querverweise');
      const ref = await qv.getAttribute('data-ref');
      await qv.tap(); await warte(700);
      const p = await pille(); pruef(/Zurück zu 2:256/.test(p), `Querverweis ${ref}: Pille „${p}“`);
      await page.tap('#rueck-knopf'); await warte(700);
      pruef(/^#\/s\/2\/256/.test(await hash()), `Pille → zurück auf 2:256 (${await hash()})`);
      const v = await page.evaluate(() => { const r = document.getElementById('v256').getBoundingClientRect(); return [r.top, r.bottom]; });
      pruef(v[1] > 0 && v[0] < h, `Vers 2:256 im Bild (${Math.round(v[0])})`);
      if (await page.isVisible('#blatt.auf')) { pruef(true, 'Notiz-Blatt wieder offen'); await page.tap('#blatt [data-act="zu"]').catch(() => page.keyboard.press('Escape')); }
    });
    await schritt('F Vers → Netz → Dossier → Pille', async () => {
      await page.goto(BASIS + '#/s/2/173'); await page.waitForSelector('#v173'); await warte(400);
      const nz = await page.$('#v173 [data-act="netz"]');
      pruef(!!nz, 'Vers 2:173 hat ein Netz');
      await nz.tap(); await page.waitForSelector('#blatt.auf'); await warte(300);
      const t = await page.$('#blatt a[href^="#/t/"], #blatt [data-act="netz-sprung"][data-z^="#/t/"], #blatt [data-act="netz-sprung"]');
      const z = t && (await t.getAttribute('href') || await t.getAttribute('data-z') || '');
      await t.tap(); await page.waitForFunction(() => /^#\/t\//.test(location.hash) || /^#\/s\//.test(location.hash)); await warte(600);
      const p = await pille(); pruef(/Zurück zu 2:173/.test(p), `Netz-Sprung ${z} → ${await hash()}: Pille „${p}“`);
      if (/^#\/t\//.test(await hash())) { const o = await ort(); pruef(/^Abschnitt \d+ von \d+/.test(o) || /#\/t\/[a-z_]+$/.test(await hash()), `Dossier-Pfadleiste „${o.slice(0, 40)}“`); }
      await page.tap('#rueck-knopf'); await warte(700);
      pruef(/^#\/s\/2\/173/.test(await hash()), `Pille → zurück auf 2:173 (${await hash()})`);
      if (await page.isVisible('#blatt.auf')) await page.tap('#blatt [data-act="zu"]').catch(() => {});
    });
    await schritt('G Kette Start→Themen→Adam/Eva→Inhalt→Vers, Browser-Zurück ×4', async () => {
      await page.goto(BASIS); await page.waitForSelector('.sure-zeile');
      await page.tap('nav a[data-tab="themen"]'); await page.waitForSelector('.thema-karte.dossier');
      await page.$eval('.thema-karte.dossier[href="#/t/adam_eva"]', (e) => e.scrollIntoView({ block: 'center' })); await warte(200);
      await page.tap('.thema-karte.dossier[href="#/t/adam_eva"]'); await page.waitForSelector('#sek-abschnitte'); await warte(300);
      await page.tap('.kopf-ort-knopf'); await page.waitForSelector('#blatt.auf .inhalt-zeile'); await warte(300);
      const n = await page.$$eval('#blatt .inhalt-zeile[data-id^="ab"]', (l) => l.length);
      pruef(n === 18, `Adam/Eva-Inhalt: ${n} Abschnitte`);
      await page.$eval('#blatt .inhalt-zeile[data-id="ab6"]', (e) => e.scrollIntoView({ block: 'center' })); await warte(150);
      await page.tap('#blatt .inhalt-zeile[data-id="ab6"]'); await page.waitForFunction(() => location.hash === '#/t/adam_eva/ab6'); await warte(400);
      pruef(/^Abschnitt 7 von 18 · Adam im Koran/.test(await ort()), `Pfadleiste „${(await ort()).slice(0, 45)}“`);
      await foto('b1-adam-ab6');
      const c = await page.evaluateHandle(() => { const x = document.querySelector('#ab6 .verse-chips a'); x.scrollIntoView({ block: 'center' }); return x; });
      await warte(300); const y6 = await y();
      await c.tap(); await page.waitForFunction(() => /^#\/s\//.test(location.hash)); await warte(500);
      const p = await pille(); pruef(/Zurück zu Adam und Eva · Abschn\. 7/.test(p), `Vers-Chip: Pille „${p}“`);
      const folge = [];
      for (let i = 0; i < 4; i++) { await page.goBack(); await warte(600); folge.push(await hash()); }
      pruef(folge[0].startsWith('#/t/adam_eva') && folge[folge.length - 1].replace('#/', '') === '' , `Browser-Zurück-Kette: ${folge.join(' → ')}`);
      await page.goForward(); await warte(500);
      pruef((await hash()) === '#/themen', `Browser-Vor: ${await hash()}`);
    });
    await schritt('H Neu laden auf Tiefenlink', async () => {
      await page.goto(BASIS + '#/t/elohim_allah/ab7'); await page.waitForSelector('#ab7'); await warte(400);
      const o1 = await ort();
      await page.reload(); await page.waitForSelector('#ab7'); await warte(600);
      const o2 = await ort(); const top = await page.evaluate(() => document.getElementById('ab7').getBoundingClientRect().top);
      pruef(/^Abschnitt 8 von 18 · Deuteronomium 32/.test(o2) && top > -40 && top < 200 && o1 === o2, `Neu laden #/t/elohim_allah/ab7: „${o2.slice(0, 40)}“ (top ${Math.round(top)})`);
      await foto('b2-elohim-ab7');
    });
    await schritt('I Dossier-Name im Text → anderes Dossier → Pille', async () => {
      await page.goto(BASIS + '#/t/elohim_allah/ab13'); await page.waitForSelector('#ab13'); await warte(400);
      const l = await page.evaluateHandle(() => { const x = [...document.querySelectorAll('#ab13 a[href^="#/t/"]')].find((a) => !a.closest('.verse-chips')); if (x) x.scrollIntoView({ block: 'center' }); return x; });
      const z = l && await l.evaluate((a) => a && a.getAttribute('href'));
      pruef(!!z, `Abschnitt 14 hat Dossier-Links (${z})`);
      await warte(300); const y0 = await y(); const o0 = await ort();
      await l.tap(); await page.waitForFunction((zz) => location.hash.startsWith(zz), z); await page.waitForSelector('#sek-abschnitte'); await warte(500);
      const p = await pille(); pruef(/Zurück zu El, Elohim, Allah · Abschn\. 14/.test(p), `Pille „${p}“`);
      await page.tap('#rueck-knopf'); await page.waitForFunction(() => location.hash.startsWith('#/t/elohim_allah')); await warte(500);
      pruef(Math.abs((await y()) - y0) <= 60 && (await ort()) === o0, `zurück an derselben Stelle (${y0} → ${await y()})`);
    });
    await schritt('J Pfadleiste: Inhalt-Blatt → Pfad „Themen“', async () => {
      await page.goto(BASIS + '#/t/schwein/ab22'); await page.waitForSelector('#ab22'); await warte(400);
      pruef(/^Abschnitt 23 von 24 · Stier, Schlange/.test(await ort()), `Schwein ab22: „${(await ort()).slice(0, 40)}“`);
      await page.tap('.kopf-ort-knopf'); await page.waitForSelector('#blatt.auf .pfad'); await warte(300);
      const an = await page.$eval('#blatt .inhalt-zeile.an', (e) => e.getAttribute('data-id'));
      pruef(an === 'ab22', `Inhalt markiert ${an}`);
      await page.tap('#blatt .pfad a[href="#/themen"]'); await page.waitForSelector('.thema-karte.dossier'); await warte(300);
      pruef((await hash()) === '#/themen' && !(await page.isVisible('#blatt.auf')), 'Pfad „Themen“ öffnet die Themenliste, Blatt zu');
      await page.goBack(); await page.waitForSelector('#ab22'); await warte(500);
      pruef((await hash()).startsWith('#/t/schwein'), `Browser-Zurück → Dossier (${await hash()})`);
    });
    await schritt('K Überschneidungen neu: 3 Ziele antippen', async () => {
      for (const id of ['dtn-32-8', 'y-adam-mt-eva', 'schwein-jesaja']) {
        await page.goto(BASIS + '#/themen/quer'); await page.waitForSelector('.quer-karte');
        const ent = qe.find((e) => e.id === id);
        const href = `#/t/${ent.ziel.dossier}/ab${ent.ziel.abschnitt}`;
        const l = await page.$(`.quer-link[href="${href}"]`);
        pruef(!!l, `Karte ${id} verlinkt ${href}`);
        await l.scrollIntoViewIfNeeded(); await l.tap(); await page.waitForFunction((z) => location.hash === z, href); await warte(500);
        const t = await page.evaluate((a) => { const s = document.getElementById(a); return s ? [Math.round(s.getBoundingClientRect().top), s.querySelector('h2,h3').textContent] : null; }, 'ab' + ent.ziel.abschnitt);
        pruef(t && t[0] >= 0 && t[0] < 200 && t[1].includes(ent.ziel.abschnitt_titel.slice(0, 25)), `${id} → „${t && t[1].slice(0, 40)}“ oben (${t && t[0]})`);
      }
      await breit('Überschneidungen');
    });
    await schritt('L Suche: Leser-Begriffe', async () => {
      await page.goto(BASIS); await page.waitForSelector('.sure-zeile');
      await page.tap('#knopf-suche'); await page.waitForSelector('#such-ein');
      for (const [q, k] of [['Göttertier', 'schwein'], ['verteufelt', 'schwein'], ['Y-Chromosom', 'adam_eva'], ['Kuntillet', 'elohim_allah'], ['Allahumma', 'elohim_allah'], ['Rippe', 'adam_eva'], ['Zaqqum', 'schwein']]) {
        await page.fill('#such-ein', q);
        await page.waitForFunction((qq) => document.getElementById('such-ein').value === qq && document.querySelector('#such-erg .such-dkopf'), q, { timeout: 9000 }).catch(() => {});
        await warte(300);
        const d = await page.$$eval('#such-erg .such-dkopf', (l) => l.map((x) => x.getAttribute('href')).slice(0, 3));
        pruef(d.includes('#/t/' + k), `Suche „${q}“ → ${d.join(', ')}`);
      }
      await breit('Suche'); await foto('b3-suche');
    });
    await schritt('M Tippflächen neue Teile', async () => {
      await page.goto(BASIS + '#/t/adam_eva/ab3'); await page.waitForSelector('#ab3'); await warte(300);
      const klein = await page.evaluate(() => [...document.querySelectorAll('.kopf-ort-knopf, #zurueck, .inhalt-chips .chip, .thema-fuss .knopf, #sek-abschnitte .verse-chips a')].filter((e) => e.offsetParent).map((e) => { const r = e.getBoundingClientRect(); const a = getComputedStyle(e, '::after'); const ex = (a.content && a.content !== 'none' && a.position === 'absolute') ? [-(parseFloat(a.left) || 0) - (parseFloat(a.right) || 0), -(parseFloat(a.top) || 0) - (parseFloat(a.bottom) || 0)] : [0, 0]; return [e.className || e.tagName, Math.round(r.width + ex[0]), Math.round(r.height + ex[1])]; }).filter(([, bw, bh]) => bh < 44 || bw < 44));
      pruef(klein.length === 0, 'Tippflächen ≥ 44 px (Dossier Adam/Eva, Vers-Chips mit unsichtbarer Tippfläche)' + (klein.length ? ' ' + JSON.stringify(klein.slice(0, 4)) : ''));
      await breit('Dossier Adam/Eva');
    });
    pruef(konsole.length === 0, 'keine Konsolenfehler' + (konsole.length ? ': ' + konsole.slice(0, 4).join(' | ') : ''));
    await ctx.close();
  }
  await browser.close(); server.kill();
  console.log(fehler ? `\n${fehler} Fehler` : '\nAlles ok');
  process.exit(fehler ? 1 : 0);
})();
