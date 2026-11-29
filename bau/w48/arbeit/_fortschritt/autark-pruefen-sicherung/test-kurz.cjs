// Zusatztest: Teilen-Dialog, Beispiel-Setup, fremder Link + eigenes Setup zurück, Bewegung reduzieren. node bau/test-kurz.cjs
const { chromium } = require('playwright');
const BASIS = process.env.BASIS || 'http://127.0.0.1:8791/';
let f = 0; const ok = (c, t) => { console.log(c ? '  ok:' : '  FEHLER:', t); if (!c) f++; };
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const fehler = [];
  p.on('console', (m) => { if (m.type() === 'error') fehler.push(m.text()); });
  p.on('pageerror', (e) => fehler.push('pageerror ' + e.message));
  p.on('dialog', (d) => d.accept());
  await p.goto(BASIS, { waitUntil: 'networkidle' });
  await p.evaluate(() => { try { localStorage.clear(); } catch {} });
  await p.goto(BASIS, { waitUntil: 'networkidle' });
  await p.click('[data-aktion="beispiel"]');
  ok((await p.$$('.geraet')).length === 4, 'Beispiel-Setup: 4 Geräte');
  await p.click('#teilen-knopf');
  const link = await p.$eval('#teil-feld', (e) => e.value);
  ok(/#setup=rodecaster-pro-2,tc-helicon-perform-vk,korg-microkorg-2002,kodamo-essencefm$/.test(link), 'Teilen-Dialog zeigt Link: ' + link);
  await p.screenshot({ path: 'bau/bilder/zusatz-teilen.png' });
  await p.click('[data-aktion="dlg-zu"]');
  // fremder Link in derselben Sitzung
  await p.goto(BASIS + '#setup=korg-volca,boss-ds-1', { waitUntil: 'networkidle' });
  await p.reload({ waitUntil: 'networkidle' });
  ok((await p.$$('.geraet')).length === 2 && !!(await p.$('#vorher')), 'fremder Link: 2 Geräte, Hinweis „vorheriges Setup“');
  await p.click('[data-aktion="vorher-zurueck"]');
  ok((await p.$$('.geraet')).length === 4 && (await p.evaluate(() => location.hash)).includes('kodamo-essencefm'), 'eigenes Setup zurückgeholt');
  // Art-Filter und Bewegung reduzieren
  await p.click('[data-aktion="art"][data-art="mischpult"]');
  ok((await p.$$('#treffer .vorschlag')).length === 6, 'Art-Filter Mischpult: 6 Geräte');
  await p.click('#nav button[data-b="wissen"]');
  await p.click('#ruhig');
  ok(await p.evaluate(() => document.documentElement.classList.contains('ruhig')), 'Bewegung reduzieren schaltet um');
  await p.screenshot({ path: 'bau/bilder/zusatz-wissen.png', fullPage: true });
  ok(fehler.length === 0, 'keine Konsolenfehler ' + fehler.join(' | '));
  await b.close();
  console.log(f ? f + ' FEHLER' : 'ALLES OK');
  process.exit(f ? 1 : 0);
})();
