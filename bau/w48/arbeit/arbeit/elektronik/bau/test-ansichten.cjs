// Ansichten in 3 Größen (Bilder + Tippflächen + Überlauf), Lektion 1 mit Quiz von null, Assistent durch alle Bäume, Offline.
const T = require('./test-gemein.cjs');
const fs = require('fs'); const path = require('path');
const VP = [[428, 926], [926, 428], [760, 1000]];
const SEITEN = [['start', '#/'], ['lektion', '#/l/ohmsches-gesetz'], ['ueben-ohm', '#/l/ohmsches-gesetz/ueben'], ['farbcode', '#/l/widerstand-farbcode/ueben'], ['multimeter', '#/l/multimeter-kennenlernen/ueben'],
  ['paare', '#/l/schaltplan-lesen/ueben'], ['fehler-platine', '#/l/alterungsfehler/ueben'], ['quiz', '#/l/ohmsches-gesetz/quiz'], ['hilfe', '#/hilfe'], ['baum', '#/hilfe/display'], ['fehler', '#/fehler/elkos'],
  ['faelle', '#/faelle'], ['fall', '#/fall/arranger-display-bruch'], ['teile', '#/teile'], ['sicher', '#/sicher'], ['mehr', '#/mehr']];
const nurBilder = process.argv[2] || '';
(async () => {
  const srv = await T.server();
  const fehler = []; const bericht = [];
  const b = await T.chromium.launch();
  const rep = JSON.parse(fs.readFileSync(path.join(T.APP, 'daten', 'reparatur.json')));
  const fehlerId = rep.fehler[0].id;
  try {
    // 1) Ansichten
    for (const [w, h] of VP) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, serviceWorkers: 'block', hasTouch: true });
      await ctx.addInitScript(([k, z]) => { try { if (!sessionStorage.getItem('init')) { localStorage.setItem(k, JSON.stringify(z)); sessionStorage.setItem('init', '1'); } } catch {} }, [T.KEY, T.ALLES]);
      const p = await ctx.newPage(); T.fehlerSammler(p, fehler, `${w}x${h}`);
      await p.goto(T.BASE); await p.waitForSelector('.pfad');
      for (const [name, hash0] of SEITEN) {
        const hash = hash0.replace('#/fehler/elkos', '#/fehler/' + fehlerId);
        await p.evaluate((x) => { location.hash = x; }, hash);
        await p.waitForTimeout(name.startsWith('ueben') || ['farbcode', 'multimeter', 'paare', 'fehler-platine'].includes(name) ? 500 : 250);
        await p.evaluate(() => document.querySelector('#dlg')?.open && document.querySelector('#dlg').close());
        const titel = await p.$eval('#titel', (e) => e.textContent);
        const klein = await T.kleineZiele(p); const ov = await T.ueberlauf(p);
        const kl = klein.filter((z) => !z.inline);
        bericht.push(`${w}x${h} ${name.padEnd(14)} "${titel.slice(0, 34)}" ueberlauf=${ov} klein=${kl.length}${kl.length ? ' ' + JSON.stringify(kl.slice(0, 5)) : ''} inline-links=${klein.length - kl.length}`);
        if (!nurBilder || nurBilder.split(',').includes(name)) await p.screenshot({ path: path.join(T.PRUEF, `a-${w}x${h}-${name}.png`) });
      }
      await ctx.close();
    }
    // 2) Von null: Lektion 1 Übung + Quiz, dann ist Lektion 2 frei; Speicher hält nach Neuladen
    {
      const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, serviceWorkers: 'block', hasTouch: true });
      const p = await ctx.newPage(); T.fehlerSammler(p, fehler, 'neu');
      await p.goto(T.BASE); await p.waitForSelector('.pfad');
      const zu = await p.locator('.pfad li.zu').count();
      await p.locator('.pfad a[aria-disabled]').first().click({ force: true }); await p.waitForTimeout(200);
      const toast = await p.$eval('#toast', (e) => e.textContent);
      await p.click('a.btn.breit'); await p.waitForSelector('.stepper');
      await p.click('.stepper [data-s="quiz"]'); await p.waitForSelector('.quiz-opt');
      const L1 = JSON.parse(fs.readFileSync(path.join(T.APP, 'daten', 'modul-a.json'))).lektionen[0];
      for (let i = 0; i < 3; i++) {
        const frage = await p.$eval('#schritt h2', (e) => e.textContent);
        const q = L1.quiz.find((x) => x.frage === frage);
        await p.click(`.quiz-opt button[data-k="${q.richtig}"]`); await p.click('#qw');
      }
      const erg = await p.$eval('.ergebnis h2', (e) => e.textContent);
      await p.evaluate(() => { location.hash = '#/'; }); await p.reload(); await p.waitForSelector('.pfad');
      const offen2 = await p.locator('.pfad li').nth(1).getAttribute('class');
      const abz = await p.locator('.abz-reihe button').first().innerHTML();
      bericht.push(`Von null: gesperrt=${zu}, Toast="${toast}", Quiz="${erg}", nach Neuladen Lektion 2: ${offen2}, Abzeichen Sicherheit an=${!/opacity="?\.?3/.test(abz)}`);
      // Mehr: Bewegung reduzieren schaltet Klasse
      await p.evaluate(() => { location.hash = '#/mehr'; }); await p.waitForSelector('#e-ruhig');
      await p.click('label.schalter:has(#e-ruhig)');
      bericht.push('Bewegung reduzieren: html.ruhig=' + await p.evaluate(() => document.documentElement.classList.contains('ruhig')));
      await ctx.close();
    }
    // 3) Assistent: jeder Baum, jeder Ast bis zum Ergebnis (Tiefensuche über die Knöpfe der Seite)
    {
      const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, serviceWorkers: 'block', hasTouch: true });
      const p = await ctx.newPage(); T.fehlerSammler(p, fehler, 'assistent');
      await p.goto(T.BASE + '#/hilfe'); await p.waitForSelector('.symptom');
      let ergebnisse = 0, knotenGes = 0, schritteMax = 0;
      for (const bm of rep.baeume) {
        // erst echter Weg per Tippen: immer erste Antwort, bis Ergebnis
        await p.evaluate((x) => { location.hash = x; }, '#/hilfe'); await p.waitForSelector('.symptom');
        await p.click(`a.symptom[href="#/hilfe/${bm.id}"]`); await p.waitForSelector('.baum-k');
        let n = 0;
        while (await p.locator('.wahl button').count() && n < 40) { await p.locator('.wahl button').first().click(); await p.waitForTimeout(40); n++; }
        const end = await p.$eval('.baum-k h2', (e) => e.textContent);
        schritteMax = Math.max(schritteMax, n);
        // Zurück-Knopf geht einen Schritt zurück
        if (n > 0) { await p.click('#zurueck'); await p.waitForTimeout(120); }
        const zur = await p.$eval('.baum-k h2', (e) => e.textContent);
        bericht.push(`Baum ${bm.id}: Tipp-Weg ${n} Schritte bis "${end.trim().slice(0, 50)}", zurück -> "${zur.trim().slice(0, 40)}"`);
        // alle Knoten direkt öffnen
        for (const [kid, k] of Object.entries(bm.knoten)) {
          await p.evaluate((x) => { location.hash = x; }, `#/hilfe/${bm.id}/${kid}`); await p.waitForTimeout(25);
          const ok = await p.locator('.baum-k').count(); knotenGes++;
          if (!ok) fehler.push(`[assistent] Knoten ${bm.id}/${kid} zeigt nichts`);
          if (k.art === 'ergebnis') ergebnisse++;
        }
      }
      bericht.push(`Assistent: ${rep.baeume.length} Bäume, ${knotenGes} Knoten geöffnet, ${ergebnisse} Ergebnisse, längster Tipp-Weg ${schritteMax}`);
      await ctx.close();
    }
    // 4) Offline: einmal laden (Service Worker), dann ohne Netz neu laden und Bereiche öffnen
    {
      const ctx = await b.newContext({ viewport: { width: 428, height: 926 } });
      await ctx.addInitScript(([k, z]) => { try { if (!sessionStorage.getItem('init')) { localStorage.setItem(k, JSON.stringify(z)); sessionStorage.setItem('init', '1'); } } catch {} }, [T.KEY, T.ALLES]);
      const p = await ctx.newPage(); T.fehlerSammler(p, fehler, 'offline');
      await p.goto(T.BASE); await p.waitForSelector('.pfad');
      await p.evaluate(async () => { await navigator.serviceWorker.ready; });
      await p.waitForFunction(async () => { const ks = await caches.keys(); if (!ks.length) return false; const c = await caches.open(ks[0]); return (await c.keys()).length >= 22; }, null, { timeout: 15000 });
      const n = await p.evaluate(async () => { const ks = await caches.keys(); const c = await caches.open(ks[0]); return ks[0] + ' ' + (await c.keys()).length; });
      await ctx.setOffline(true);
      await p.reload(); await p.waitForSelector('.pfad', { timeout: 8000 });
      const res = [];
      for (const h of ['#/l/sicherheit-zuerst/ueben', '#/hilfe/display', '#/faelle', '#/fall/arranger-display-bruch', '#/teile', '#/sicher']) {
        await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(400);
        const kaputt = await p.locator('text=Das hat nicht geklappt').count() + await p.locator('text=konnte nicht geladen').count();
        res.push(h + (kaputt ? ' KAPUTT' : ' ok'));
      }
      // Labor-Modul offline (nur aus Speicher)
      await p.evaluate(() => { location.hash = '#/l/stromkreis/ueben'; }); await p.waitForTimeout(500);
      res.push('labor ' + ((await p.locator('#lab-svg').count()) ? 'ok' : 'KAPUTT'));
      bericht.push(`Offline (Cache ${n}): ${res.join(', ')}`);
      // Update-Weg: Worker wartet nicht beim ersten Mal
      await ctx.close();
    }
  } finally { await b.close(); srv.kill(); }
  const txt = bericht.join('\n') + '\n\nFEHLER:\n' + fehler.filter((f) => !/Service Worker registration blocked/.test(f)).join('\n');
  fs.writeFileSync(path.join(T.PRUEF, 'ansichten.txt'), txt);
  console.log(txt);
})();
