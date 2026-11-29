// Unterbrechung mitten in der Übung (Mitteilung/App-Wechsel): hidden + AudioContext suspend + Mikro-Spur beendet,
// dann zurück. Soll: Pause an derselben Stelle, Fortsetzen bei Durchgang k, Mikrofon nimmt wieder auf.
const { chromium } = require('playwright');
const G = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/gt/';
const U = 'http://localhost:8961/app/';
const PROFIL = { tief: 46, hoch: 58, kern: [49, 58], typ: 'Bariton (Schätzung)', uebergaenge: [54, 58], quelle: 'profil' };
const ROUTE = process.argv[2] || '#uebung/vokal-leiter';
(async () => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${G}werkzeug/fuehrung/ges3.wav`, '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1, colorScheme: 'dark', permissions: ['microphone'] });
  await ctx.addInitScript((p) => {
    if (!localStorage.getItem('gt.stimme')) localStorage.setItem('gt.stimme', JSON.stringify(p));
    window.__ctxe = []; window.__stroeme = [];
    const AC = window.AudioContext; window.AudioContext = function (...a) { const c = new AC(...a); window.__ctxe.push(c); return c; }; window.AudioContext.prototype = AC.prototype;
    const md = navigator.mediaDevices, gum = md.getUserMedia.bind(md);
    md.getUserMedia = async (c) => { const s = await gum(c); window.__stroeme.push(s); return s; };
    let vis = 'visible';
    Object.defineProperty(document, 'visibilityState', { get: () => vis, configurable: true });
    Object.defineProperty(document, 'hidden', { get: () => vis === 'hidden', configurable: true });
    window.__sichtbar = (v) => { vis = v ? 'visible' : 'hidden'; document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new Event(v ? 'pageshow' : 'pagehide')); };
  }, PROFIL);
  const p = await ctx.newPage();
  const fehler = [];
  p.on('pageerror', (e) => fehler.push('pageerror: ' + e.message));
  p.on('console', (m) => { if (m.type() === 'error') fehler.push('console: ' + m.text()); });
  await p.goto(U + ROUTE); await p.waitForSelector('.tr-start'); await p.waitForTimeout(800);
  const schneller = async (n) => { for (let i = 0; i < n; i++) { const k = p.locator('.tr-tempo button[aria-label="Schneller"]'); if (await k.isDisabled()) break; await k.tap(); } };
  await schneller(14);
  await p.locator('.tr-start').tap();
  // bis Durchgang 1 fertig ist und Durchgang 2 läuft
  for (let i = 0; i < 400; i++) { await p.waitForTimeout(150); if (await p.locator('.tr-chip').count() >= 1 && /Durchgang 2/.test(await p.locator('.tr-durch').innerText())) break; }
  await p.waitForTimeout(1500);
  const vor = { chips: await p.locator('.tr-chip').count(), durch: await p.locator('.tr-durch').innerText(), phase: await p.locator('.tr-phase').innerText() };
  console.log('vor Unterbrechung:', JSON.stringify(vor));
  // --- Unterbrechung: Mitteilung weggewischt / App-Wechsel
  await p.evaluate(async () => {
    window.__sichtbar(false);
    for (const c of window.__ctxe) { try { await c.suspend(); } catch (e) {} }
    for (const s of window.__stroeme) for (const t of s.getTracks()) { t.stop(); t.dispatchEvent(new Event('ended')); }
  });
  await p.waitForTimeout(1200);
  await p.evaluate(() => window.__sichtbar(true));
  await p.waitForTimeout(600);
  const pause = { chips: await p.locator('.tr-chip').count(), durch: await p.locator('.tr-durch').innerText(), phase: await p.locator('.tr-phase').innerText(), knopf: await p.locator('.tr-start-text').innerText(), hinweis: await p.locator('.tr-hinweis').innerText() };
  console.log('nach Rückkehr:', JSON.stringify(pause));
  await p.screenshot({ path: G + 'fotos/l-unterbrochen.png' });
  const nStroeme0 = await p.evaluate(() => window.__stroeme.length);
  await p.locator('.tr-start').tap();
  await p.waitForTimeout(800);
  console.log('nach Fortsetzen-Tipp:', JSON.stringify({ chips: await p.locator('.tr-chip').count(), durch: await p.locator('.tr-durch').innerText(), phase: await p.locator('.tr-phase').innerText(), neueMikroStroeme: (await p.evaluate(() => window.__stroeme.length)) - nStroeme0 }));
  // warten bis der nächste Durchgang ausgewertet ist
  const c0 = await p.locator('.tr-chip').count();
  for (let i = 0; i < 400; i++) { await p.waitForTimeout(150); if (await p.locator('.tr-chip').count() > c0 || await p.locator('.tr-erg').count()) break; }
  const letzte = await p.evaluate(() => window.__gtLetzte && { gesamt: window.__gtLetzte.e && window.__gtLetzte.e.gesamt, gueltig: window.__gtLetzte.e && window.__gtLetzte.e.gueltig, frames: window.__gtLetzte.frames, toene: window.__gtLetzte.stimme.length });
  console.log('nächster Durchgang:', JSON.stringify({ chips: await p.locator('.tr-chip').count(), chipTexte: await p.locator('.tr-chip').allInnerTexts(), letzte }));
  await p.screenshot({ path: G + 'fotos/l-fortgesetzt.png' });
  console.log(fehler.length ? 'FEHLER:\n' + fehler.join('\n') : 'keine Konsolenfehler');
  await b.close();
})().catch((e) => { console.error('ABBRUCH', e); process.exit(1); });
