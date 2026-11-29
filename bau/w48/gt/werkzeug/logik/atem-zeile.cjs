const { chromium } = require('playwright');
const G = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/gt/';
const U = 'http://localhost:8961/app/';
const PROFIL = { tief: 46, hoch: 58, kern: [49, 58], typ: 'Bariton (Schätzung)', uebergaenge: [54, 58], quelle: 'profil' };
(async () => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${G}werkzeug/fuehrung/ges3.wav`, '--autoplay-policy=no-user-gesture-required'] });
  const neuerKontext = async (w, h) => {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, colorScheme: 'dark', permissions: ['microphone'] });
    await ctx.addInitScript((p) => {
      if (!localStorage.getItem('gt.stimme')) localStorage.setItem('gt.stimme', JSON.stringify(p));
      window.__stroeme = []; const md = navigator.mediaDevices, gum = md.getUserMedia.bind(md); md.getUserMedia = async (c) => { const s = await gum(c); window.__stroeme.push(s); return s; };
      let vis = 'visible'; Object.defineProperty(document, 'visibilityState', { get: () => vis, configurable: true }); Object.defineProperty(document, 'hidden', { get: () => vis === 'hidden', configurable: true });
      window.__sichtbar = (v) => { vis = v ? 'visible' : 'hidden'; document.dispatchEvent(new Event('visibilitychange')); };
    }, PROFIL);
    return ctx;
  };
  const fehler = [];
  const beob = (p) => { p.on('pageerror', (e) => fehler.push('pageerror: ' + e.message)); p.on('console', (m) => { if (m.type() === 'error') fehler.push('console: ' + m.text()); }); };
  // 1. Atem 4-4-8
  let ctx = await neuerKontext(428, 926); let p = await ctx.newPage(); beob(p);
  await p.goto(U + '#uebung/atem-448'); await p.waitForSelector('.tr-start'); await p.waitForTimeout(600);
  for (let i = 0; i < 8; i++) { const k = p.locator('.tr-tempo button[aria-label="Schneller"]'); if (await k.isDisabled()) break; await k.tap(); }
  await p.locator('.tr-start').tap();
  const texte = new Set();
  for (let i = 0; i < 200; i++) { await p.waitForTimeout(150); texte.add((await p.locator('.tr-jetzt-t').innerText()).replace(/\n/g, ' – ')); if (/halten/i.test([...texte].pop()) && !(await p.locator('.l-foto-atem').count())) { await p.screenshot({ path: G + 'fotos/l-atem-halten.png' }); await p.evaluate(() => document.body.classList.add('l-foto-atem')); } if (await p.locator('.tr-chip').count()) break; }
  console.log('Atem-Anzeigen:\n  ' + [...texte].join('\n  '));
  console.log('Atem Durchgang 1:', (await p.locator('.tr-chip').first().innerText()).replace(/\n/g, ' '));
  await ctx.close();
  // 2. Zeile mit Mikrofon (ton.js): Unterbrechung → verbindet sich selbst neu
  ctx = await neuerKontext(428, 926); p = await ctx.newPage(); beob(p);
  await p.goto(U + '#lied/the-wall/zeile/r1-2'); await p.waitForTimeout(1500);
  const mic = p.locator('button[aria-label="Mikrofon"]').first();
  await mic.tap(); await p.waitForTimeout(1500);
  const vor = await p.evaluate(() => ({ n: window.__stroeme.length, anz: (document.querySelector('.anzeige') || {}).textContent }));
  await p.evaluate(() => { window.__sichtbar(false); for (const s of window.__stroeme) for (const t of s.getTracks()) { t.stop(); t.dispatchEvent(new Event('ended')); } });
  await p.waitForTimeout(800);
  await p.evaluate(() => window.__sichtbar(true));
  await p.waitForTimeout(2500);
  const nach = await p.evaluate(() => ({ n: window.__stroeme.length, live: window.__stroeme[window.__stroeme.length - 1].getAudioTracks()[0].readyState, anz: (document.querySelector('.anzeige') || {}).textContent, an: document.querySelector('button[aria-label="Mikrofon"]').getAttribute('aria-pressed') }));
  console.log('Zeile-Mikro vorher:', JSON.stringify(vor), '| nach Unterbrechung:', JSON.stringify(nach));
  await ctx.close();
  // 3. Pause-Zustand in drei Größen
  for (const [w, h] of [[428, 926], [926, 428], [760, 1000]]) {
    ctx = await neuerKontext(w, h); p = await ctx.newPage(); beob(p);
    await p.goto(U + '#uebung/vokal-leiter'); await p.waitForSelector('.tr-start'); await p.waitForTimeout(500);
    for (let i = 0; i < 14; i++) { const k = p.locator('.tr-tempo button[aria-label="Schneller"]'); if (await k.isDisabled()) break; await k.tap(); }
    await p.locator('.tr-start').tap();
    for (let i = 0; i < 300; i++) { await p.waitForTimeout(150); if (/Durchgang 2/.test(await p.locator('.tr-durch').innerText())) break; }
    await p.waitForTimeout(800); await p.evaluate(() => window.__sichtbar(false)); await p.waitForTimeout(300); await p.evaluate(() => window.__sichtbar(true)); await p.waitForTimeout(400);
    await p.locator('.tr-start').scrollIntoViewIfNeeded();
    const masse = await p.evaluate(() => { const r = (s) => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return `${Math.round(b.width)}×${Math.round(b.height)}`; }; return { start: r('.tr-start'), vonVorn: r('.tr-vonvorn'), quer: document.documentElement.scrollWidth - innerWidth }; });
    console.log(`${w}×${h} Pause: Start ${masse.start}, Von vorn ${masse.vonVorn}, Querscroll ${masse.quer}`);
    await p.screenshot({ path: `${G}fotos/l-pause-${w}x${h}.png` });
    await ctx.close();
  }
  console.log(fehler.length ? 'FEHLER:\n' + [...new Set(fehler)].join('\n') : 'keine Konsolenfehler');
  await b.close();
})().catch((e) => { console.error('ABBRUCH', e); process.exit(1); });
