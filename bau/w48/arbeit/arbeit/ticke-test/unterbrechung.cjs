// Wie ich ticke: Unterbrechung mitten im Fragebogen / in der schnellen Wahl / im Timer → an derselben Stelle weiter, nichts doppelt.
// Aufruf: NODE_PATH=/opt/node-tools/node_modules node unterbrechung.cjs [basis] [hoch|quer|falt]
const { chromium } = require('playwright');
const BASIS = process.argv[2] || 'http://127.0.0.1:8783/';
const FORM = process.argv[3] || 'hoch';
const VP = { hoch: { width: 428, height: 926 }, quer: { width: 926, height: 428 }, falt: { width: 760, height: 1000 } }[FORM];
const ok = [], fail = []; const pruef = (b, t, x = '') => (b ? ok : fail).push(t + (x ? ' [' + x + ']' : ''));
const weg = (p) => p.evaluate(() => {
  Object.defineProperty(document, 'visibilityState', { get: () => 'hidden', configurable: true });
  document.dispatchEvent(new Event('visibilitychange'));
  window.dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }));
});
const da = (p) => p.evaluate(() => {
  Object.defineProperty(document, 'visibilityState', { get: () => 'visible', configurable: true });
  window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
  document.dispatchEvent(new Event('visibilitychange'));
});
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: VP, hasTouch: true, isMobile: true });
  const p = await ctx.newPage(); const fehler = [];
  p.on('pageerror', (e) => fehler.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') fehler.push(m.text()); });

  // Fragebogen
  await p.goto(BASIS + '?test=1#fragen/bigfive/start');
  await p.waitForSelector('.frage[data-bereit]');
  const nr = () => p.locator('.frage-kopf span').nth(1).textContent();
  for (let k = 0; k < 5; k++) { await p.waitForSelector('.frage[data-bereit]'); await p.locator('.antwort').nth(k % 5).tap(); await p.waitForTimeout(300); }
  await p.waitForSelector('.frage[data-bereit]');
  const vor = await nr();
  await weg(p); await p.waitForTimeout(500); await da(p); await p.waitForTimeout(300);
  const nach = await nr();
  pruef(vor === 'Frage 6 von 30' && nach === vor, 'Fragebogen: nach Unterbrechung dieselbe Frage', `${vor} → ${nach}`);
  await p.waitForSelector('.frage[data-bereit]');
  await p.locator('.antwort').nth(2).tap(); await p.waitForTimeout(350);
  pruef((await nr()) === 'Frage 7 von 30', 'Fragebogen: geht danach normal weiter');
  // Doppeltipp: zweiter Tipp darf nicht die nächste Frage beantworten
  await p.waitForSelector('.frage[data-bereit]');
  await p.locator('.antwort').nth(1).tap(); await p.waitForTimeout(240); await p.locator('.antwort').nth(1).tap().catch(() => {}); await p.waitForTimeout(400);
  const nachDoppel = await nr();
  pruef(nachDoppel === 'Frage 8 von 30', 'Fragebogen: Doppeltipp zählt nicht doppelt', nachDoppel);
  await p.locator('[data-fb=zurueck]').tap(); await p.waitForTimeout(200);
  pruef((await nr()) === 'Frage 7 von 30', 'Fragebogen: Zurück wirkt');

  // Schnelle Wahl
  await p.goto(BASIS + '?test=1#spiel/runde');
  await p.waitForSelector('.sp-paar[data-bereit]');
  const wahl = () => p.locator('.sp-nr').textContent();
  const w0 = await wahl();
  await p.locator('.sp-links').tap(); await p.waitForTimeout(500); await p.waitForSelector('.sp-paar[data-bereit]');
  const w1 = await wahl();
  await weg(p); await p.waitForTimeout(400); await da(p); await p.waitForTimeout(200);
  const w1b = await wahl();
  await p.locator('.sp-rechts').tap(); await p.waitForTimeout(500); await p.waitForSelector('.sp-paar[data-bereit]');
  const w2 = await wahl();
  const n = (s) => +s.match(/Wahl (\d+)/)[1];
  pruef(n(w1) === n(w0) + 1 && w1b === w1 && n(w2) === n(w1) + 1, 'Schnelle Wahl: Unterbrechung → selbe Wahl, dann +1', `${w0} → ${w1} → ${w1b} → ${w2}`);

  // Timer (Echte Mini-Pause, 3 Min.): Endzeit-Uhr läuft im Hintergrund richtig weiter, Pause/Weiter/Stopp wirken
  await p.goto(BASIS + '?test=1#training/uebung/f-pause');
  await p.waitForSelector('[data-tr="t-start"]');
  await p.locator('[data-tr="t-start"]').tap(); await p.waitForTimeout(1300);
  const u1 = await p.locator('[data-uhr]').textContent();
  await weg(p); await p.waitForTimeout(2100); await da(p); await p.waitForTimeout(300);
  const u2 = await p.locator('[data-uhr]').textContent();
  const sek = (s) => { const [m, x] = s.split(':').map(Number); return m * 60 + x; };
  pruef(sek(u1) - sek(u2) >= 2, 'Timer: zählt nach Rückkehr richtig (Endzeit)', `${u1} → ${u2}`);
  await p.locator('[data-tr="t-pause"]').tap(); await p.waitForTimeout(1200);
  const u3 = await p.locator('[data-uhr]').textContent();
  await p.waitForTimeout(1200);
  pruef(u3 === (await p.locator('[data-uhr]').textContent()), 'Timer: Pause hält an');
  pruef(await p.locator('[data-tr="t-start"]').count() === 1 && /Weiter/.test(await p.locator('[data-tr="t-start"]').textContent()), 'Timer: Weiter-Knopf da');
  await p.locator('[data-tr="t-stopp"]').tap(); await p.waitForTimeout(200);
  pruef(/3:00|03:00/.test(await p.locator('[data-uhr]').textContent()), 'Timer: Stopp setzt zurück');

  pruef(fehler.length === 0, 'keine Konsolenfehler', fehler.join(' | '));
  console.log(JSON.stringify({ form: FORM, ok: ok.length, fail }, null, 1)); for (const o of ok) console.log('ok:', o);
  await b.close(); process.exit(fail.length ? 1 : 0);
})();
