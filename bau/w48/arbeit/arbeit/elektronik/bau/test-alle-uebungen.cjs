// Rendert jede Übung jeder Lektion (428x926) und sammelt Fehler, leere Übungen und zu kleine Tippflächen.
const T = require('./test-gemein.cjs');
const fs = require('fs'); const path = require('path');
(async () => {
  const srv = await T.server();
  const fehler = []; const bericht = [];
  const b = await T.chromium.launch();
  try {
    const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1, serviceWorkers: 'block' });
    await ctx.addInitScript(([k, z]) => { try { if (!sessionStorage.getItem('init')) { localStorage.setItem(k, JSON.stringify(z)); sessionStorage.setItem('init', '1'); } } catch {} }, [T.KEY, T.ALLES]);
    const p = await ctx.newPage(); T.fehlerSammler(p, fehler, 'uebungen');
    await p.goto(T.BASE); await p.waitForSelector('.pfad');
    const lek = [];
    for (const m of 'abcde') lek.push(...JSON.parse(fs.readFileSync(path.join(T.APP, 'daten', `modul-${m}.json`))).lektionen);
    const nur = process.argv[2] ? process.argv[2].split(',') : null;
    for (const l of lek) {
      if (nur && !nur.includes(l.id) && !nur.includes(String(l.nr))) continue;
      for (let k = 0; k < l.uebung.length; k++) {
        await p.evaluate((h) => { location.hash = h; }, `#/l/${l.id}/ueben`);
        await p.waitForSelector('#ub');
        if (k > 0) await p.click(`.teil-tabs button[data-k="${k}"]`);
        await p.waitForFunction(() => { const u = document.querySelector('#ub'); return u && !u.querySelector('p.leise:only-child'); }, null, { timeout: 5000 }).catch(() => {});
        await p.waitForTimeout(150);
        const info = await p.evaluate(() => { const u = document.querySelector('#ub'); return { n: u.querySelectorAll('button, input, select, [data-z], [tabindex]').length, txt: u.textContent.trim().slice(0, 80), h: Math.round(u.getBoundingClientRect().height) }; });
        const klein = (await T.kleineZiele(p)).filter((z) => !z.inline);
        const ov = await T.ueberlauf(p);
        bericht.push(`${l.nr} ${l.id} T${k + 1} ${l.uebung[k].e}: bedien=${info.n} h=${info.h} ueberlauf=${ov} klein=${klein.length ? JSON.stringify(klein.slice(0, 4)) : 0}`);
        if (info.n === 0) fehler.push(`[uebungen] ${l.id} T${k + 1}: keine Bedienelemente: ${info.txt}`);
        if (process.env.BILD) await p.screenshot({ path: path.join(T.PRUEF, `u-${l.nr}-${k + 1}.png`), fullPage: true });
      }
    }
  } finally { await b.close(); srv.kill(); }
  fs.writeFileSync(path.join(T.PRUEF, 'alle-uebungen.txt'), bericht.join('\n') + '\n\nFEHLER:\n' + fehler.join('\n'));
  console.log(bericht.join('\n')); console.log('FEHLER', fehler.length); console.log(fehler.slice(0, 40).join('\n'));
})();
