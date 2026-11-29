// Kurzprüfung 1.3.1: reiner Hinweis (toast) fängt keine Tipps ab; Toast-Knopf hat 44-px-Tippfläche. node p7_toast.cjs <APP>
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const APP = path.resolve(process.argv[2]); const PORT = 8797;
(async () => {
  const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: APP, stdio: 'ignore' });
  await new Promise((r) => setTimeout(r, 700));
  const browser = await chromium.launch(); let ok = true; const fehler = [];
  for (const [w, h] of [[428, 926], [926, 428]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true });
    const page = await ctx.newPage();
    page.on('console', (m) => { if (m.type() === 'error') fehler.push(m.text()); });
    page.on('pageerror', (e) => fehler.push(e.message));
    await page.goto(`http://127.0.0.1:${PORT}/#/s/2/62`); await page.waitForSelector('.vers', { timeout: 15000 });
    await page.click('#knopf-sprache'); await page.waitForTimeout(400);
    const r = await page.evaluate(() => {
      const t = document.querySelector('#toast'); const b = t.getBoundingClientRect();
      const el = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
      return { an: t.classList.contains('an'), trifft: !!(el && t.contains(el)), pe: getComputedStyle(t).pointerEvents };
    });
    const g1 = r.an && !r.trifft; ok = ok && g1;
    console.log(`${g1 ? 'ok' : 'FEHLER'} ${w}x${h}: Hinweis sichtbar=${r.an}, fängt Tipp ab=${r.trifft} (pointer-events ${r.pe})`);
    const k = await page.evaluate(() => {   // Hinweis mit Knopf: Tippfläche messen
      const t = document.querySelector('#toast'); t.innerHTML = '<span>x</span><button type="button">Rückgängig</button>'; t.classList.add('an');
      const b = t.querySelector('button'); const bb = b.getBoundingClientRect(); const a = getComputedStyle(b, '::after');
      const el = document.elementFromPoint(bb.left + bb.width / 2, bb.top - 3);
      return { h: bb.height, aIns: a.inset || a.top, randTrifft: el === b, pe: getComputedStyle(b).pointerEvents };
    });
    const g2 = k.randTrifft && k.pe === 'auto' && k.h + 8 >= 44; ok = ok && g2;
    console.log(`${g2 ? 'ok' : 'FEHLER'} ${w}x${h}: Toast-Knopf ${k.h}px + Rand (Tipp 3px über dem Knopf trifft ihn: ${k.randTrifft})`);
    await ctx.close();
  }
  console.log(fehler.length ? 'FEHLER Konsole: ' + fehler.join(' | ') : 'ok keine Konsolenfehler');
  await browser.close(); server.kill(); process.exit(ok && !fehler.length ? 0 : 1);
})();
