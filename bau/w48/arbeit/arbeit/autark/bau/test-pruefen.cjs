// Prüf-Runde (Sicherheit Polarität): node bau/test-pruefen.cjs  (Server: python3 -m http.server 8791 im Ordner app)
const { chromium } = require('playwright');
const BASIS = process.env.BASIS || 'http://127.0.0.1:8791/';
const ACHT = ['rodecaster-pro-2', 'yamaha-ag06-mk1', 'tc-helicon-perform-vk', 'korg-microkorg-2002', 'kodamo-essencefm', 'yamaha-reface-dx', 'roland-gaia-sh01', 'korg-microarranger', 'elektron-digitakt-2', 'arturia-keystep-37'];
let f = 0; const pruef = (ok, t) => { if (!ok) { f++; console.log('  FEHLER:', t); } else console.log('  ok:', t); };
(async () => {
  const b = await chromium.launch();
  for (const [w, h] of [[428, 926], [926, 428]]) {
    console.log(`=== ${w}x${h}`);
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true });
    const p = await ctx.newPage(); const fehler = [];
    p.on('console', (m) => { if (m.type() === 'error' && !/wikimedia/.test(m.text() + ((m.location() || {}).url || ''))) fehler.push(m.text()); });
    p.on('pageerror', (e) => fehler.push(e.message)); p.on('dialog', (d) => d.accept());
    await p.goto(BASIS + '#setup=' + ACHT.join(','), { waitUntil: 'networkidle' });
    await p.waitForSelector('.geraet');
    // alle Details öffnen
    await p.evaluate(() => document.querySelectorAll('details.mehr').forEach((d) => { d.open = true; }));
    const r = await p.evaluate(() => [...document.querySelectorAll('.geraet')].map((k) => ({
      id: k.dataset.id, titel: k.querySelector('.kabel-box b').textContent, marke: k.querySelector('.wert.pol b').textContent.trim(),
      gruen: [...k.querySelectorAll('details .prod')].filter((x) => { const l = x.querySelector('.led'); return l && l.className.trim() === 'led' && /messen|nur wenn/i.test(x.textContent); }).map((x) => x.querySelector('b').textContent.slice(0, 40)),
    })));
    for (const x of r) {
      if (['tc-helicon-perform-vk', 'korg-microkorg-2002', 'kodamo-essencefm', 'yamaha-reface-dx', 'roland-gaia-sh01', 'korg-microarranger', 'elektron-digitakt-2'].includes(x.id)) pruef(/messen/.test(x.titel), `${x.id}: Kabeltitel sagt messen („${x.titel}“)`);
      pruef(!x.gruen.length, `${x.id}: kein grünes Produkt mit Bedingung ${x.gruen.join(' | ')}`);
    }
    pruef(r.find((x) => x.id === 'elektron-digitakt-2').marke === 'Mitte + ?', 'Digitakt II (unbelegt) zeigt „Mitte + ?“: ' + r.find((x) => x.id === 'elektron-digitakt-2').marke);
    pruef(/USB-Kabel/.test(r.find((x) => x.id === 'arturia-keystep-37').titel), 'KeyStep 37 über USB 5 V: ' + r.find((x) => x.id === 'arturia-keystep-37').titel);
    const uw = await p.textContent('#uebersicht');
    pruef(/nur von Händlern belegt/.test(uw) && /Erst messen: .*microARRANGER/.test(uw), 'Übersicht nennt Händler-Polarität und Erst-messen');
    pruef(/Multimeter/.test(await p.textContent('#zettel')), 'Einkaufszettel mit Multimeter');
    if (w === 428) await p.screenshot({ path: 'bau/bilder/pruefen-setup.png', fullPage: false });
    // Einkauf: Beispiel-Liste, keine grüne Zeile bei Polaritäts-Produkten
    await p.click('#nav button[data-b="einkauf"]'); await p.click('#einkauf-beispiel'); await p.waitForTimeout(150);
    const e = await p.evaluate(() => [...document.querySelectorAll('#einkauf-erg article')].map((a) => ({ art: a.querySelector('p.klein').textContent, gruen: [...a.querySelectorAll('li.zeile2')].filter((li) => li.querySelector('.led').className.trim() === 'led').map((li) => li.querySelector('b').textContent) })));
    for (const a of e) if (/PD-Trigger|Step-up|Steckernetzteil/.test(a.art)) pruef(!a.gruen.length, `Einkauf ${a.art.slice(0, 40)}: nichts grün ${a.gruen.join(',')}`);
    if (w === 428) await p.screenshot({ path: 'bau/bilder/pruefen-einkauf.png' });
    // Rechner: Kfz-Hinweis
    await p.click('#nav button[data-b="rechner"]'); await p.waitForSelector('#rechner-erg .bank');
    const rt = await p.textContent('#rechner-erg');
    pruef(/Polarität des Kabels erst messen/.test(rt), 'Rechner: Kfz-Kabel erst messen');
    pruef(/1,5 A/.test(await p.evaluate(() => { const d = [...document.querySelectorAll('.bank')].find((x) => /25K/.test(x.textContent)); return d ? d.textContent : ''; })), 'Anker 25K zeigt 12 V/1,5 A');
    // Signal: Strom gestrichelt bis gemessen
    await p.click('#nav button[data-b="signal"]'); await p.waitForSelector('.signal-svg');
    const sv = await p.evaluate(() => [...document.querySelectorAll('.signal-svg')].map((s) => s.outerHTML).join(''));
    pruef(/PD 12 V Mitte − · messen/.test(sv) && /PD 12 V · erst messen/.test(sv), 'Signal: Polaritätslinien sagen messen');
    if (w === 428) await p.screenshot({ path: 'bau/bilder/pruefen-signal.png' });
    // Messung eintragen -> Titel (gemessen)
    await p.click('#nav button[data-b="setup"]');
    await p.click('.geraet[data-id="korg-microarranger"] [data-aktion="polcheck"]');
    await p.click('#dlg [data-aktion="gemessen"][data-w="p"]');
    await p.click('#dlg [data-aktion="dlg-zu"]');
    const t2 = await p.textContent('.geraet[data-id="korg-microarranger"] .kabel-box b');
    pruef(/Mitte \+ \(gemessen\)/.test(t2), 'microARRANGER nach Messung: ' + t2);
    pruef(/korg-microarranger:p/.test(decodeURIComponent(await p.evaluate(() => location.hash))), 'Messung steht im Link');
    pruef((await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 0, 'kein seitliches Scrollen');
    pruef(!fehler.length, 'keine Konsolenfehler ' + fehler.join(' | '));
    await ctx.close();
  }
  await b.close();
  console.log(f ? `${f} FEHLER` : 'ALLES OK'); process.exit(f ? 1 : 0);
})();
