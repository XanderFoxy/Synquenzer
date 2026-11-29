// Ruckler beim Tippen: CPU 4× gedrosselt, Long Tasks (> 50 ms) und Antwortzeit je Tipp (Event Timing), Layout-Sprünge.
const { chromium } = require('playwright');
const G = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/gt/';
const U = 'http://localhost:8961/app/';
const PROFIL = { tief: 46, hoch: 58, kern: [49, 58], typ: 'Bariton (Schätzung)', uebergaenge: [54, 58], quelle: 'profil' };
(async () => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${G}werkzeug/fuehrung/ges3.wav`, '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, hasTouch: true, isMobile: true, colorScheme: 'dark', permissions: ['microphone'] });
  await ctx.addInitScript((p) => {
    if (!localStorage.getItem('gt.stimme')) localStorage.setItem('gt.stimme', JSON.stringify(p));
    window.__lt = []; window.__ev = []; window.__cls = 0;
    try { new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push(Math.round(e.duration)); }).observe({ type: 'longtask', buffered: true }); } catch (e) {}
    try { new PerformanceObserver((l) => { for (const e of l.getEntries()) if (e.interactionId) window.__ev.push({ n: e.name, d: Math.round(e.duration) }); }).observe({ type: 'event', durationThreshold: 16, buffered: true }); } catch (e) {}
    try { new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); } catch (e) {}
  }, PROFIL);
  const p = await ctx.newPage(); const fehler = [];
  p.on('pageerror', (e) => fehler.push('pageerror: ' + e.message)); p.on('console', (m) => { if (m.type() === 'error') fehler.push('console: ' + m.text()); });
  const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const messe = async (name, tun, warte = 900) => {
    await p.evaluate(() => { window.__lt = []; window.__ev = []; window.__cls = 0; });
    const t0 = Date.now(); await tun(); await p.waitForTimeout(warte);
    const r = await p.evaluate(() => ({ lt: window.__lt.slice(), ev: window.__ev.slice(), cls: window.__cls }));
    const evMax = r.ev.length ? Math.max(...r.ev.map((e) => e.d)) : 0;
    console.log(`${name.padEnd(34)} Long Tasks: ${r.lt.length ? r.lt.join('/') + ' ms' : 'keine'} | längste Tipp-Antwort ${evMax} ms | Layout-Sprung ${r.cls.toFixed(3)}`);
    return { name, ...r, evMax };
  };
  const erg = [];
  await p.goto(U + '#start'); await p.waitForTimeout(2500);
  erg.push(await messe('Leiste: Einsingen', () => p.locator('.leiste a[data-nav="einsingen"]').tap(), 1800));
  erg.push(await messe('Einheit: Überspringen', () => p.locator('.eh-fuss button', { hasText: 'Überspringen' }).tap()));
  erg.push(await messe('Tempo +', () => p.locator('.tr-tempo button[aria-label="Schneller"]').tap()));
  erg.push(await messe('Vorsingen: Stimme (Klangprobe)', () => p.locator('.tr-optionen .segment').first().locator('button', { hasText: 'Stimme' }).tap()));
  erg.push(await messe('Begleitung: Bordun', () => p.locator('.tr-optionen .segment').nth(1).locator('button', { hasText: 'Bordun' }).tap()));
  erg.push(await messe('Klick an/aus', () => p.locator('.tr-klick').tap()));
  erg.push(await messe('Start (Mikro + Ablauf)', () => p.locator('.tr-start').tap(), 2500));
  erg.push(await messe('Stopp → Pause', () => p.locator('.tr-start').tap({ force: true })));
  erg.push(await messe('Fortsetzen', () => p.locator('.tr-start').tap(), 2000));
  erg.push(await messe('Stopp → Pause (2)', () => p.locator('.tr-start').tap({ force: true })));
  erg.push(await messe('Leiste: Stimme', () => p.locator('.leiste a[data-nav="stimme"]').tap(), 1200));
  erg.push(await messe('Leiste: Übungen', () => p.locator('.leiste a[data-nav="uebungen"]').tap(), 1200));
  erg.push(await messe('Übungen: Filter Atem', () => p.locator('.chips button', { hasText: 'Atem' }).first().tap()));
  erg.push(await messe('Leiste: Start', () => p.locator('.leiste a[data-nav="start"]').tap(), 1500));
  await p.goto(U + '#lied/the-wall/ueben/r1-2/1'); await p.waitForTimeout(2000);
  erg.push(await messe('Liedzeile: Start', () => p.locator('.tr-start').tap(), 2500));
  erg.push(await messe('Liedzeile: Stopp', () => p.locator('.tr-start').tap({ force: true })));
  await p.goto(U + '#stimme'); await p.waitForTimeout(1500);
  const alle = erg.flatMap((e) => e.lt);
  console.log(`\nGESAMT: ${alle.length} Long Tasks, längster ${alle.length ? Math.max(...alle) : 0} ms; längste Tipp-Antwort ${Math.max(...erg.map((e) => e.evMax))} ms`);
  console.log(fehler.length ? 'FEHLER:\n' + [...new Set(fehler)].join('\n') : 'keine Konsolenfehler');
  await b.close();
})().catch((e) => { console.error('ABBRUCH', e); process.exit(1); });
