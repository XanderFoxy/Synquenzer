// Prüfung 29.11.: neue Sicherheits-Knoten, Ohm-Regler-Konsistenz, Sicher-Seite. Bilder nach bau/pruef2/.
const T = require('./test-gemein.cjs');
const path = require('path');
const OUT = path.join(__dirname, 'pruef2');
const VP = [[428, 926], [926, 428], [760, 1000]];
const SEITEN = [['g4', '#/hilfe/geht-nicht-an/g4'], ['netzgeraet', '#/hilfe/geht-nicht-an/e-g-netzgeraet'], ['licht', '#/hilfe/display/e-d-licht'],
  ['fehler-licht', '#/fehler/hintergrundlicht'], ['sicher', '#/sicher'], ['fall', '#/fall/arranger-display-bruch']];
(async () => {
  const srv = await T.server();
  const fehler = []; const bericht = [];
  const b = await T.chromium.launch();
  try {
    for (const [w, h] of VP) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, serviceWorkers: 'block', hasTouch: true });
      await ctx.addInitScript(([k, z]) => { try { if (!sessionStorage.getItem('init')) { localStorage.setItem(k, JSON.stringify(z)); sessionStorage.setItem('init', '1'); } } catch {} }, [T.KEY, T.ALLES]);
      const p = await ctx.newPage(); T.fehlerSammler(p, fehler, `${w}x${h}`);
      await p.goto(T.BASE); await p.waitForSelector('.pfad');
      for (const [name, hash] of SEITEN) {
        await p.evaluate((x) => { location.hash = x; }, hash);
        await p.waitForTimeout(300);
        const txt = await p.$eval('#haupt, main', (e) => e.innerText).catch(() => '');
        const klein = (await T.kleineZiele(p)).filter((z) => !z.inline); const ov = await T.ueberlauf(p);
        const pruef = {
          g4: () => /Nur bei Kleinspannung/.test(txt) && /eingebautes Netzteil/.test(txt),
          netzgeraet: () => /ab hier Fachwerkstatt/.test(txt),
          licht: () => /Fachwerkstatt/.test(txt) && !/Versorgungsspannung des Lichts am Stecker messen/.test(txt),
          'fehler-licht': () => !/stilllegen oder ausbauen/.test(txt) && /nicht daran messen/.test(txt),
          sicher: () => !/über einen Widerstand entladen/.test(txt) && /nicht selbst entladen/.test(txt) && !/mit einer Hand messen/.test(txt),
          fall: () => !/Minuten warten/.test(txt) && /Gehäuse vollständig schließen/.test(txt)
        }[name]();
        bericht.push(`${w}x${h} ${name.padEnd(13)} inhalt=${pruef ? 'ok' : 'FALSCH'} ueberlauf=${ov} klein=${klein.length}`);
        if (!pruef || ov > 0) fehler.push(`${w}x${h} ${name}: inhalt=${pruef} ueberlauf=${ov}`);
        if (w !== 760 || name === 'g4') await p.screenshot({ path: path.join(OUT, `p-${w}x${h}-${name}.png`) });
      }
      await ctx.close();
    }
    // Ohm-Regler: U = R × I muss auch am Rand stimmen
    {
      const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, serviceWorkers: 'block', hasTouch: true });
      await ctx.addInitScript(([k, z]) => { try { localStorage.setItem(k, JSON.stringify(z)); } catch {} }, [T.KEY, T.ALLES]);
      const p = await ctx.newPage(); T.fehlerSammler(p, fehler, 'ohm');
      await p.goto(T.BASE + '#/l/ohmsches-gesetz/ueben'); await p.waitForSelector('#r-U');
      const setze = (k, v) => p.evaluate(([k, v]) => { const e = document.querySelector('#r-' + k); e.value = v; e.dispatchEvent(new Event('input')); }, [k, v]);
      const lies = () => p.evaluate(() => ['U', 'R', 'I'].map((k) => +document.querySelector('#r-' + k).value));
      const faelle = [];
      // R fest (Standard): U hoch auf 24 → I = 1; dann U auf 24 bei R=1? R ist fest, I folgt
      await setze('U', 24); faelle.push(['U=24, R fest', await lies()]);
      await p.click('[data-f="U"]'); await setze('R', 1); faelle.push(['U fest, R=1 (I wäre 24 A)', await lies()]);
      await setze('I', 0); faelle.push(['U fest, I=0 (R wäre unendlich)', await lies()]);
      await setze('R', 48); faelle.push(['U fest, R=48', await lies()]);
      for (const [n, [U, R, I]] of faelle) {
        const ok = Math.abs(U - R * I) < 0.06 * Math.max(1, U);
        bericht.push(`Ohm ${n}: U=${U} R=${R} I=${I} -> ${ok ? 'U=R×I ok' : 'WIDERSPRUCH'}`);
        if (!ok) fehler.push('Ohm ' + n);
      }
      await ctx.close();
    }
  } finally { await b.close(); srv.kill(); }
  console.log(bericht.join('\n'));
  const echt = fehler.filter((f) => !/Service Worker registration blocked/.test(f));
  console.log('\nFEHLER:' + (echt.length ? '\n' + echt.join('\n') : ' keine'));
  process.exit(echt.length ? 1 : 0);
})();
