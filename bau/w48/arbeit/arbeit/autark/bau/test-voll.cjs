// Volltest: node bau/test-voll.cjs   (Server: python3 -m http.server 8791 im Ordner app)
const { chromium } = require('playwright');
const BASIS = process.env.BASIS || 'http://127.0.0.1:8791/';
const ACHT = ['rodecaster-pro-2', 'yamaha-ag06-mk1', 'tc-helicon-perform-vk', 'korg-microkorg-2002', 'kodamo-essencefm', 'yamaha-reface-dx', 'roland-gaia-sh01', 'korg-microarranger'];
const VPS = [[428, 926], [926, 428], [760, 1000]];
let fehlerZahl = 0;
const pruef = (ok, text) => { if (!ok) { fehlerZahl++; console.log('  FEHLER:', text); } else console.log('  ok:', text); };

async function tippflaechen(p) {
  return p.evaluate(() => {
    const zuKlein = [];
    for (const el of document.querySelectorAll('button, a, input, select, textarea, summary, [role="button"]')) {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      const st = getComputedStyle(el); if (st.visibility === 'hidden') continue;
      if (el.closest('[hidden]') || (el.closest('details:not([open])') && el.tagName !== 'SUMMARY')) continue;
      let h = r.height; let w = r.width;
      if (el.type === 'checkbox' || el.type === 'radio') { const l = el.closest('label, .zeile2'); if (l) { const lr = l.getBoundingClientRect(); h = lr.height; w = lr.width; } }
      if (h < 43.5 || w < 43.5) zuKlein.push(`${el.tagName.toLowerCase()}${el.className ? '.' + String(el.className).split(' ')[0] : ''} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}" ${Math.round(w)}×${Math.round(h)}`);
    }
    return zuKlein;
  });
}
const ueberlauf = (p) => p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

async function geraetWaehlen(p, text, id) {
  await p.fill('#suche', text);
  await p.click(`#treffer .vorschlag[data-id="${id}"]`);
}

(async () => {
  const b = await chromium.launch();
  for (const [w, h] of VPS) {
    const tag = `${w}x${h}`;
    console.log(`\n=== ${tag} ===`);
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true, isMobile: false });
    const p = await ctx.newPage();
    const fehler = [];
    p.on('console', (m) => { if (m.type() === 'error') { const u = (m.location() || {}).url || ''; if (/wikimedia/.test(u + m.text())) return; fehler.push(m.text() + ' @' + u); } });
    p.on('pageerror', (e) => fehler.push('pageerror ' + e.message));
    p.on('dialog', (d) => d.accept());
    await p.goto(BASIS, { waitUntil: 'networkidle' });
    await p.evaluate(() => { try { localStorage.clear(); } catch {} });
    await p.goto(BASIS, { waitUntil: 'networkidle' });
    await p.screenshot({ path: `bau/bilder/${tag}-0-start.png` });

    // 1 · Setup mit vier Geräten über die Suche
    await geraetWaehlen(p, 'rodecaster', 'rodecaster-pro-2');
    await geraetWaehlen(p, 'perform', 'tc-helicon-perform-vk');
    await geraetWaehlen(p, 'microkorg', 'korg-microkorg-2002');
    await geraetWaehlen(p, 'essence', 'kodamo-essencefm');
    await p.fill('#suche', '');
    const titel = await p.$$eval('.geraet', (els) => Object.fromEntries(els.map((e) => [e.dataset.id, e.querySelector('.kabel-box b').textContent])));
    pruef(/15-V-Stufe/.test(titel['rodecaster-pro-2']), 'RØDECaster: USB-C an 15-V-Stufe → ' + titel['rodecaster-pro-2']);
    pruef(/PD-Trigger 12 V, Mitte −/.test(titel['tc-helicon-perform-vk']), 'Perform-VK: ' + titel['tc-helicon-perform-vk']);
    pruef(/PD-Trigger 9 V, Mitte −/.test(titel['korg-microkorg-2002']), 'microKORG: ' + titel['korg-microkorg-2002']);
    pruef(/PD-Trigger 12 V, Mitte \+/.test(titel['kodamo-essencefm']), 'EssenceFM: ' + titel['kodamo-essencefm']);
    const uw = await p.$eval('#uebersicht', (e) => e.textContent);
    pruef(/12 V gibt es hier mit Mitte \+ \(EssenceFM\) und Mitte − \(Perform-VK\)/.test(uw), 'Warnung gemischte 12-V-Polarität');
    const wPerf = await p.$eval('.geraet[data-id="tc-helicon-perform-vk"]', (e) => [...e.querySelectorAll('.warn')].map((x) => x.className + ':' + x.textContent).join(' | '));
    pruef(/gelb:.*nur von Händlern/.test(wPerf), 'Perform-VK: gelbe Warnung „nur Händler“');
    pruef((await p.evaluate(() => location.hash)) === '#setup=rodecaster-pro-2,tc-helicon-perform-vk,korg-microkorg-2002,kodamo-essencefm', 'Hash spiegelt Auswahl');
    await p.screenshot({ path: `bau/bilder/${tag}-1-setup.png` });
    pruef((await ueberlauf(p)) <= 0, 'kein seitlicher Überlauf (Setup)');

    // 2 · Link mit #setup öffnen stellt die Auswahl wieder her
    const link = BASIS + '#setup=' + ACHT.join(',');
    const p2 = await ctx.newPage();
    p2.on('pageerror', (e) => fehler.push('p2 pageerror ' + e.message));
    await p2.goto(link, { waitUntil: 'networkidle' });
    const ids = await p2.$$eval('.geraet', (els) => els.map((e) => e.dataset.id));
    pruef(ids.join() === ACHT.join(), `#setup-Link: ${ids.length} Geräte in richtiger Reihenfolge`);
    const rotArr = await p2.$eval('.geraet[data-id="korg-microarranger"]', (e) => !!e.querySelector('.warn.rot'));
    pruef(rotArr, 'microARRANGER: rote Warnung (Polarität unbelegt)');
    await p2.click('.geraet[data-id="tc-helicon-perform-vk"] [data-aktion="polcheck"]');
    await p2.waitForTimeout(3600);
    pruef(await p2.$eval('#dlg', (d) => d.open && /−12,0/.test(d.textContent)), 'Polaritäts-Check zeigt −12,0');
    await p2.screenshot({ path: `bau/bilder/${tag}-2-polcheck.png` });
    // gemessen eintragen für microARRANGER
    await p2.click('[data-aktion="dlg-zu"]');
    await p2.click('.geraet[data-id="korg-microarranger"] [data-aktion="polcheck"]');
    await p2.click('[data-aktion="gemessen"][data-w="p"]');
    pruef((await p2.evaluate(() => location.hash)).includes('korg-microarranger:p'), 'Messung landet im Link (:p)');
    await p2.click('[data-aktion="dlg-zu"]');
    pruef((await tippflaechen(p2)).length === 0, 'Tippflächen ≥ 44 px (Setup): ' + (await tippflaechen(p2)).join('; '));
    // Foto mit Fallback (Bild extern; hier oft gesperrt)
    await p2.click('.geraet[data-id="korg-microkorg-2002"] details.mehr > summary');
    await p2.waitForTimeout(800);
    pruef(await p2.$eval('.geraet[data-id="korg-microkorg-2002"] .foto-platz', (e) => /Ashley Pomeroy|Foto/.test(e.textContent)), 'Foto-Bereich mit Urheber/Fallback');
    await p2.screenshot({ path: `bau/bilder/${tag}-2b-details.png` });

    // 3 · Einkaufsliste mit den 7 ASINs
    await p2.click('#nav button[data-b="einkauf"]');
    await p2.waitForSelector('#einkauf-beispiel');
    await p2.click('#einkauf-beispiel');
    await p2.waitForTimeout(200);
    const zahl = await p2.$eval('#einkauf-zahl', (e) => e.textContent);
    pruef(/7 erkannt/.test(zahl) && /7 bekannt/.test(zahl), 'Einkauf: ' + zahl.trim());
    const karten = await p2.$$eval('#einkauf-erg article', (els) => els.length);
    pruef(karten === 7, 'Einkauf: 7 Produktkarten');
    const asobi = await p2.$eval('#einkauf-erg article', (e) => e.textContent);
    pruef(/Perform-VK.*passt nicht/.test(asobi), 'B0GXBBQSCZ: Perform-VK passt nicht (0,8 A)');
    await p2.fill('#einkauf-feld', (await p2.$eval('#einkauf-feld', (e) => e.value)) + '\nhttps://www.amazon.de/dp/B0ABCDEFGH?tag=xyz\nhttps://amzn.to/abc');
    await p2.click('#einkauf-pruefen');
    pruef(await p2.$eval('#einkauf-erg', (e) => /Unbekannt: B0ABCDEFGH/.test(e.textContent) && /Kurzlink/.test(e.textContent)), 'unbekannte ASIN ehrlich + Kurzlink-Hinweis');
    const links = await p2.$$eval('#einkauf-erg a[href*="amazon"]', (as) => as.map((a) => a.href));
    pruef(links.length > 0 && links.every((u) => /^https:\/\/www\.amazon\.de\/dp\/[A-Z0-9]{10}$/.test(u)), `nur saubere /dp/-Links (${links.length})`);
    await p2.screenshot({ path: `bau/bilder/${tag}-3-einkauf.png` });
    pruef((await tippflaechen(p2)).length === 0, 'Tippflächen ≥ 44 px (Einkauf): ' + (await tippflaechen(p2)).join('; '));

    // 4 · Powerbank-Rechner
    await p2.click('#nav button[data-b="rechner"]');
    await p2.waitForSelector('#stunden');
    await p2.$eval('#stunden', (e) => { e.value = '2'; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); });
    await p2.waitForTimeout(300);
    const rtext = await p2.$eval('#rechner-erg', (e) => e.textContent);
    pruef(/Nennkapazität nötig/.test(rtext) && /Empfehlung/.test(rtext), 'Rechner zeigt Wh und Empfehlung');
    const last = await p2.$eval('#rechner-erg .wert b', (e) => e.textContent);
    pruef(/81,3 W/.test(last), 'Last 8 Geräte = 81,3 W → ' + last);
    // nur zwei Geräte anhaken: Mischpult + Perform-VK
    for (const id of ACHT) if (!['rodecaster-pro-2', 'tc-helicon-perform-vk'].includes(id)) await p2.click(`[data-an="${id}"]`);
    await p2.$eval('#stunden', (e) => { e.value = '1'; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); });
    await p2.waitForTimeout(300);
    const empf = await p2.$eval('#rechner-erg', (e) => e.textContent);
    pruef(/reicht/.test(empf), 'Rechner: 2 Geräte, 1 h → eine Bank reicht');
    pruef(/Anker 737[^]*Kann nicht versorgen: Perform-VK/.test(empf), 'Falle Anker 737: kein 12 V an USB-C erkannt');
    await p2.screenshot({ path: `bau/bilder/${tag}-4-rechner.png` });
    for (const id of ACHT) if (!['rodecaster-pro-2', 'tc-helicon-perform-vk'].includes(id)) await p2.click(`[data-an="${id}"]`);
    pruef((await tippflaechen(p2)).length === 0, 'Tippflächen ≥ 44 px (Rechner): ' + (await tippflaechen(p2)).join('; '));

    // 5 · Boxen-Filter
    await p2.click('#nav button[data-b="boxen"]');
    await p2.waitForSelector('#boxen-zahl');
    const z0 = await p2.$eval('#boxen-zahl', (e) => e.textContent);
    await p2.click('[data-filter="akku"]');
    const z1 = await p2.$eval('#boxen-zahl', (e) => e.textContent);
    await p2.click('[data-filter="usbc"]');
    const z2 = await p2.$eval('#boxen-zahl', (e) => e.textContent);
    await p2.click('[data-filter="xlr"]');
    const z3 = await p2.$eval('#boxen-zahl', (e) => e.textContent);
    pruef(z0.startsWith('20 von 20') && parseInt(z1) < 20 && parseInt(z2) <= parseInt(z1) && parseInt(z3) <= parseInt(z2), `Boxen-Filter: ${z0} → ${z1} → ${z2} → ${z3}`);
    await p2.screenshot({ path: `bau/bilder/${tag}-5-boxen.png` });
    await p2.click('[data-filter="akku"]'); await p2.click('[data-filter="usbc"]'); await p2.click('[data-filter="xlr"]');
    await p2.click('[data-meinebox="mackie_thump_go"]');
    pruef((await p2.evaluate(() => location.hash)).includes('&box=mackie_thump_go'), 'Meine Box im Link');
    pruef((await tippflaechen(p2)).length === 0, 'Tippflächen ≥ 44 px (Boxen): ' + (await tippflaechen(p2)).join('; '));

    // 6 · Signalweg
    await p2.click('#nav button[data-b="signal"]');
    await p2.waitForSelector('.signal-svg');
    const svgs = await p2.$$eval('.signal-svg', (s) => s.map((x) => x.getAttribute('aria-label')));
    pruef(svgs.length === 2 && /Perform-VK/.test(svgs[0]) && /PD-Trigger 12 V Mitte −/.test(svgs[1]), 'Signalweg: Ton + Strom getrennt, Perform-VK mit PD 12 V Mitte −');
    const liste = await p2.$eval('#b-signal details', (e) => e.textContent);
    pruef(/Mikrofon → XLR → Perform-VK → XLR → RØDECaster Pro II/.test(liste), 'Mikrofon → XLR → Perform-VK → XLR → Mischpult');
    pruef(/RØDECaster Pro II → XLR \(Main Out → Line In\) → Mackie Thump GO/.test(liste), 'Mischpult → XLR → gewählte Box');
    await p2.screenshot({ path: `bau/bilder/${tag}-6-signal.png`, fullPage: w === 428 });
    pruef((await ueberlauf(p2)) <= 0, 'kein seitlicher Überlauf (Signal)');

    // 7 · Wissen
    await p2.click('#nav button[data-b="wissen"]');
    await p2.waitForSelector('#ruhig');
    await p2.screenshot({ path: `bau/bilder/${tag}-7-wissen.png` });
    pruef((await tippflaechen(p2)).length === 0, 'Tippflächen ≥ 44 px (Wissen): ' + (await tippflaechen(p2)).join('; '));

    // 8 · Offline (einmal genügt)
    if (w === 428) {
      await p2.evaluate(() => navigator.serviceWorker.ready);
      await p2.reload({ waitUntil: 'networkidle' });
      await p2.waitForTimeout(600);
      const kontrolliert = await p2.evaluate(() => !!navigator.serviceWorker.controller);
      await ctx.setOffline(true);
      await p2.goto(link, { waitUntil: 'load' });
      await p2.waitForSelector('.geraet', { timeout: 5000 }).catch(() => {});
      const n = await p2.$$eval('.geraet', (els) => els.length);
      await p2.click('#nav button[data-b="boxen"]');
      const bx = await p2.waitForSelector('#boxen-zahl', { timeout: 5000 }).then(() => true).catch(() => false);
      await p2.click('#nav button[data-b="rechner"]');
      const rc = await p2.waitForSelector('#rechner-erg .wert', { timeout: 5000 }).then(() => true).catch(() => false);
      pruef(kontrolliert && n === 8 && bx && rc, `offline: SW aktiv=${kontrolliert}, Setup ${n} Geräte, Boxen=${bx}, Rechner=${rc}`);
      await ctx.setOffline(false);
    }
    pruef(fehler.length === 0, 'keine Konsolenfehler ' + (fehler.length ? JSON.stringify(fehler.slice(0, 5)) : ''));
    await ctx.close();
  }
  await b.close();
  console.log(fehlerZahl ? `\n${fehlerZahl} FEHLER` : '\nALLES OK');
  process.exit(fehlerZahl ? 1 : 0);
})();
