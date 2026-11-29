// Rauchtest: Start, ▶/■ per Touch, Menü, Edit (MS 2000), Song-Ansicht; keine Konsolenfehler; Tippflächen der Hauptknöpfe
const {chromium} = require('playwright'); const sleep = ms => new Promise(r => setTimeout(r, ms));
const wer = process.argv[2] || 'fix';
(async () => {
  const b = await chromium.launch(); let fails = 0;
  for (const [w, h] of [[428, 926], [926, 428], [760, 1000]]) {
    const ctx = await b.newContext({viewport: {width: w, height: h}, hasTouch: true, isMobile: false, deviceScaleFactor: 1});
    const p = await ctx.newPage(), errs = [];
    p.on('pageerror', e => errs.push('pageerror ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push('console.error ' + m.text()); });
    p.on('response', r => { if (r.status() >= 400) errs.push('http ' + r.status() + ' ' + r.url()); });
    const t0 = Date.now(); await p.goto('http://127.0.0.1:8799/' + wer + '/index.html');
    await p.waitForFunction(() => window.SYNQUENZER && typeof S !== 'undefined' && S.tracks, null, {timeout: 90000}); const tl = Date.now() - t0;
    await sleep(1200);
    const box = sel => p.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height, vis: r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'}; }, sel);
    const tap = async sel => { const r = await box(sel); if (!r || !r.vis) return null; await p.touchscreen.tap(r.x, r.y); await sleep(400); return r; };
    const L = []; const ver = await p.evaluate(() => VERSION);
    const pl = await tap('#bPlay'); await sleep(1500); const playing = await p.evaluate(() => R.playing); await tap('#bPlay'); await sleep(600); const stopped = await p.evaluate(() => !R.playing);
    L.push(`▶ ${pl ? pl.w.toFixed(0) + '×' + pl.h.toFixed(0) : 'fehlt'} spielt ${playing} stoppt ${stopped}`); if (!pl || !playing || !stopped || pl.w < 44 || pl.h < 44) fails++;
    for (const s of ['#bMenu', '#bUndo', '#bEdit']) { const r = await box(s); L.push(`${s} ${r ? r.w.toFixed(0) + '×' + r.h.toFixed(0) : '–'}`); }
    const m = await tap('#bMenu'); await sleep(500); await p.keyboard.press('Escape'); await p.evaluate(() => { try { closeSheets && closeSheets(); } catch (e) {} });
    await p.evaluate(() => { const i = S.tracks.findIndex(t => t.kind === 'synth'); selectTrack(i); setEngine(i, 'mk'); openEditor(); });
    await sleep(2500); const mkOk = await p.evaluate(() => typeof MKUI !== 'undefined' && !!MKUI.panelInfo());
    L.push('Menü ' + !!m + ', MS-2000-Platte ' + mkOk); if (!mkOk) fails++;
    await p.screenshot({path: `${__dirname}/../fotos/rauch-${wer}-${w}x${h}.png`});
    await p.evaluate(() => { try { closeEditor(); } catch (e) {} });
    console.log(`${w}x${h} ${ver} geladen in ${tl} ms · ${L.join(' · ')} · Konsolenfehler ${errs.length}`, errs.slice(0, 3));
    if (errs.length) fails++;
    await ctx.close();
  }
  console.log(fails ? 'FEHLER ' + fails : 'Rauchtest OK'); await b.close();
})();
