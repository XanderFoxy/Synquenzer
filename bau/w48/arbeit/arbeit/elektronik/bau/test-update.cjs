// Update-Weg: App mit Service Worker laden, dann neue Fassung (geänderte sw.js) bereitstellen -> Banner „Neue Fassung bereit“, Tippen lädt neu.
const { chromium } = require('playwright');
const { spawn, execSync } = require('child_process');
const fs = require('fs'); const path = require('path');
const APP = path.join(__dirname, '..', 'app');
const KOPIE = path.join(__dirname, 'pruef', '_update-kopie');
(async () => {
  fs.rmSync(KOPIE, { recursive: true, force: true }); execSync(`cp -r "${APP}" "${KOPIE}"`);
  const PORT = 9100 + Math.floor(Math.random() * 800), BASE = `http://127.0.0.1:${PORT}/`;
  const srv = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1', '--directory', KOPIE], { stdio: 'ignore' });
  for (let i = 0; i < 50; i++) { try { if ((await fetch(BASE)).ok) break; } catch {} await new Promise((r) => setTimeout(r, 100)); }
  const b = await chromium.launch(); const out = []; const fehler = [];
  try {
    const ctx = await b.newContext({ viewport: { width: 428, height: 926 } });
    const p = await ctx.newPage();
    p.on('pageerror', (e) => fehler.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') fehler.push(m.text()); });
    await p.goto(BASE); await p.waitForSelector('.pfad');
    await p.evaluate(async () => { await navigator.serviceWorker.ready; });
    await p.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 10000 });
    out.push('Erststart: Worker übernimmt still, Banner sichtbar=' + await p.$eval('#update', (e) => getComputedStyle(e).display !== 'none'));
    // neue Fassung: sw.js ändern
    const sw = path.join(KOPIE, 'sw.js'); fs.writeFileSync(sw, fs.readFileSync(sw, 'utf8').replace(/const PRUEF = '[^']*'/, "const PRUEF = 'neu-123'"));
    { const t = new Date(Date.now() + 5000); fs.utimesSync(sw, t, t); } // Testserver vergleicht nur ganze Sekunden (304)
    console.log('sw neu:', fs.readFileSync(sw, 'utf8').match(/const PRUEF = '[^']*'/)[0]);
    const upd = await p.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); window._st = []; r.addEventListener('updatefound', () => { const w = r.installing; window._st.push('found'); w.addEventListener('statechange', () => window._st.push(w.state)); }); try { await r.update(); return 'ok'; } catch (e) { return 'fehler ' + e.message; } });
    await p.waitForTimeout(2500); console.log('update:', upd, await p.evaluate(() => window._st.join(',')));
    await p.waitForTimeout(3000);
    out.push('Zustand: ' + await p.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); return JSON.stringify({ inst: r.installing?.state, wait: r.waiting?.state, akt: r.active?.state, caches: await caches.keys() }); }));
    console.log(out.join('\n'));
    try { await p.waitForSelector('#update.an', { timeout: 10000 }); } catch (e) { out.push('KEIN BANNER: ' + await p.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); return JSON.stringify({ inst: r.installing?.state, wait: r.waiting?.state, st: window._st }); })); throw e; }
    out.push('Neue Fassung: Banner erscheint');
    const vorher = await p.evaluate(() => performance.timeOrigin);
    await Promise.all([p.waitForEvent('load', { timeout: 10000 }), p.click('#update-jetzt')]);
    await p.waitForSelector('.pfad');
    const nachher = await p.evaluate(() => performance.timeOrigin);
    const caches_ = await p.evaluate(async () => (await caches.keys()).join(','));
    out.push(`Nach „Jetzt laden“: neu geladen=${nachher !== vorher}, Caches=${caches_}`);
  } finally { await b.close(); srv.kill(); fs.rmSync(KOPIE, { recursive: true, force: true }); }
  const txt = out.join('\n') + '\nFEHLER: ' + (fehler.join(' | ') || 'keine');
  fs.writeFileSync(path.join(__dirname, 'pruef', 'update.txt'), txt); console.log(txt);
})();
