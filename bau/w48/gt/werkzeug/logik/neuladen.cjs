// Einheit: Schritt 4, Durchgang 2 läuft → iPhone verwirft die Seite (pagehide + Neuladen) → Schritt 4, Fortsetzen bei Durchgang 2.
const { chromium } = require('playwright');
const G = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/gt/';
const U = 'http://localhost:8961/app/';
const PROFIL = { tief: 46, hoch: 58, kern: [49, 58], typ: 'Bariton (Schätzung)', uebergaenge: [54, 58], quelle: 'profil' };
(async () => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${G}werkzeug/fuehrung/ges3.wav`, '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, hasTouch: true, isMobile: true, colorScheme: 'dark', permissions: ['microphone'] });
  await ctx.addInitScript((p) => { if (!localStorage.getItem('gt.stimme')) localStorage.setItem('gt.stimme', JSON.stringify(p)); }, PROFIL);
  const p = await ctx.newPage(); const fehler = [];
  p.on('pageerror', (e) => fehler.push('pageerror: ' + e.message)); p.on('console', (m) => { if (m.type() === 'error') fehler.push('console: ' + m.text()); });
  await p.goto(U + '#einsingen/the-wall'); await p.waitForSelector('.tr-start'); await p.waitForTimeout(600);
  for (let i = 0; i < 3; i++) { await p.locator('.eh-fuss button', { hasText: 'Überspringen' }).tap(); await p.waitForTimeout(350); }
  const titel = await p.locator('.eh-held h1').innerText();
  console.log('vorher:', await p.locator('.eh-schritt').innerText(), titel);
  for (let i = 0; i < 14; i++) { const k = p.locator('.tr-tempo button[aria-label="Schneller"]'); if (await k.isDisabled()) break; await k.tap(); }
  await p.locator('.tr-start').tap();
  for (let i = 0; i < 400; i++) { await p.waitForTimeout(150); if (await p.locator('.tr-chip').count() >= 1 && /Durchgang 2/.test(await p.locator('.tr-durch').innerText())) break; }
  await p.waitForTimeout(800);
  console.log('läuft:', await p.locator('.tr-durch').innerText(), '| Chips:', (await p.locator('.tr-chip').allInnerTexts()).join(' / ').replace(/\n/g, ' '));
  await p.evaluate(() => window.dispatchEvent(new Event('pagehide')));
  await p.reload(); await p.waitForSelector('.tr-start'); await p.waitForTimeout(900);
  const nach = { schritt: await p.locator('.eh-schritt').innerText(), titel: await p.locator('.eh-held h1').innerText(), knopf: await p.locator('.tr-start-text').innerText(), phase: await p.locator('.tr-phase').innerText(),
    chips: (await p.locator('.tr-chip').allInnerTexts()).join(' / ').replace(/\n/g, ' '), vonVorn: await p.locator('.tr-vonvorn').isVisible(), meldung: await p.locator('#meldung').innerText() };
  console.log('nach Neuladen:', JSON.stringify(nach), nach.titel === titel ? 'GLEICHER SCHRITT' : 'ANDERER SCHRITT');
  await p.screenshot({ path: G + 'fotos/l-neuladen.png' });
  await p.locator('.tr-start').tap(); await p.waitForTimeout(700);
  console.log('Fortsetzen:', await p.locator('.tr-durch').innerText(), '|', await p.locator('.tr-phase').innerText());
  await p.locator('.tr-start').tap({ force: true }); await p.waitForTimeout(300); // Stopp → Pause
  console.log('Stopp mitten drin:', await p.locator('.tr-phase').innerText(), '|', await p.locator('.tr-start-text').innerText());
  await p.locator('.tr-vonvorn').tap(); await p.waitForTimeout(700);
  console.log('Von vorn:', await p.locator('.tr-durch').innerText(), '| Chips', await p.locator('.tr-chip').count());
  await p.locator('.tr-start').tap({ force: true }); await p.waitForTimeout(300);
  console.log('Stopp in Durchgang 1 ohne Ergebnis:', await p.locator('.tr-phase').innerText(), '|', await p.locator('.tr-start-text').innerText(), '| Von vorn sichtbar', await p.locator('.tr-vonvorn').isVisible());
  console.log(fehler.length ? 'FEHLER:\n' + fehler.join('\n') : 'keine Konsolenfehler');
  await b.close();
})().catch((e) => { console.error('ABBRUCH', e); process.exit(1); });
