# Baustein B6: Prüfskripte auf Fassung 7 (Länderseite, Daten je Land, Favoriten, weltberühmt)
import os
W = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))


def patch(datei, paare):
    p = os.path.join(W, 'skripte', datei)
    s = open(p, encoding='utf-8').read()
    if 'Fassung 7' in s:
        print(datei, 'schon gepatcht'); return
    for a, b in paare:
        assert s.count(a) == 1, (datei, s.count(a), a[:80])
        s = s.replace(a, b)
    open(p, 'w', encoding='utf-8').write(s)
    print(datei, 'ok')


patch('pruefung.js', [
    ("""// Portionsrechner, Schritte, Kochmodus, Zufall, Merkliste, Tippflächen, kein seitliches Scrollen.""",
     """// Portionsrechner, Schritte, Kochmodus, Zufall, Favoriten, Tippflächen, kein seitliches Scrollen.
// Fassung 7: Länderseite (Das Gericht des Landes, Mehr aus …), Daten je Land, Filter weltberühmt, Herz auf Karten, Beinoten-Suche."""),
    ("""  ok(geladen.length === 1 && geladen[0] === 'index.json', `beim Start nur index.json geladen (${geladen.join(', ')})`);""",
     """  const ohneKurz = geladen.filter((x) => x !== 'kurz.json');   // Kurztexte dürfen gleich nach dem Start kommen
  ok(ohneKurz.length === 1 && ohneKurz[0] === 'index.json', `beim Start nur index.json (+ kurz.json) geladen (${geladen.join(', ')})`);"""),
    ("""  ok(t3.length >= 2 && t3.every((x) => x.startsWith('Peru')), `Suche „peru“ → ${t3.length} Treffer`);""",
     """  ok(t3.length >= 7 && t3.slice(0, 7).every((x) => x.startsWith('Peru')), `Suche „peru“ → ${t3.length} Treffer, die Gerichte aus Peru zuerst`);"""),
    ("""  ok(geladen.includes('k-afrika.json') && !geladen.includes('k-europa.json'), `erst beim Öffnen nachgeladen: ${geladen.join(', ')}`);""",
     """  ok(geladen.includes('l-eg.json') && geladen.filter((x) => /^l-/.test(x)).length === 1, `erst beim Öffnen nur Ägypten nachgeladen: ${geladen.join(', ')}`);"""),
    ("""  // Merken
  await page.click('#aktion-merken');
  ok(await page.textContent('#merk-zahl') === '1', 'Merken zählt');

  // Spanien: Weltberühmt-Extra als eigener Reiter
  await page.goto(`http://localhost:${PORT}/#/g/es-tarta-de-queso-de-la-vina`);
  await page.waitForSelector('.zutat');
  ok(await page.isVisible('.abzeichen.welt'), 'Käsekuchen trägt „Weltberühmt“');
  ok((await page.$$('.g-tab')).length === 3, 'Spanien: 3 Reiter (2 Nationalgerichte + Extra)');""",
     """  // Favorit
  await page.click('#aktion-merken');
  ok(await page.textContent('#merk-zahl') === '1', 'Favorit zählt');

  // Spanien: Käsekuchen richtig benannt, weltberühmt, alle Gerichte als Reiter + Länderseite
  await page.goto(`http://localhost:${PORT}/#/g/es-tarta-de-queso-de-la-vina`);
  await page.waitForSelector('.zutat');
  ok(/^Baskischer Käsekuchen$/.test(await page.textContent('.g-held h1')) && /San Sebastián/.test(await page.textContent('.g-held')), `Spanien-Käsekuchen heißt „${await page.textContent('.g-held h1')}“ (San Sebastián)`);
  ok(await page.isVisible('.abzeichen.welt'), 'Käsekuchen trägt die Plakette „weltberühmt“');
  ok((await page.$$('.g-tab[href^="#/g/"]')).length >= 8 && await page.isVisible('.g-tab.alle[href="#/l/es"]'), `Spanien: ${(await page.$$('.g-tab[href^="#/g/"]')).length} Gerichte als Reiter + Länderseite`);

  // Länderseite Deutschland: Gericht des Landes groß, darunter „Mehr aus Deutschland“
  await page.goto(`http://localhost:${PORT}/#/l/de`);
  await page.waitForSelector('#land .gk');
  const deRef = await page.textContent('#land .gk.gross .gk-text b');
  const deAlle = await page.$$eval('#land .gk .gk-text b', (b) => b.map((x) => x.textContent));
  ok(/Das Gericht des Landes/.test(await page.textContent('#h-ref')) && /Bratwurst/.test(deRef), `Deutschland: Gericht des Landes = ${deRef}`);
  ok(deAlle.length >= 6 && /Mehr aus Deutschland/.test(await page.textContent('#h-mehr')), `Deutschland: ${deAlle.length} Gerichte, „Mehr aus Deutschland“`);
  await page.waitForSelector('#l-warum:not([hidden])', { timeout: 4000 }).catch(() => {});
  ok(await page.isVisible('#l-warum'), '„Warum dieses Gericht?“ mit Begründung');
  ok(await quer() <= 0, 'kein seitliches Scrollen (Länderseite)');
  await bild('4c-land-de');
  // Herz auf einer Karte → Favoriten
  const herz = page.locator('#land .gk:not(.gross) .herz').first();
  await herz.click();
  ok(await herz.getAttribute('aria-pressed') === 'true' && await page.textContent('#merk-zahl') === '2', 'Herz auf der Karte legt zu den Favoriten');
  // Tschechien
  await page.goto(`http://localhost:${PORT}/#/l/cz`);
  await page.waitForSelector('#land .gk');
  const cz = await page.textContent('#land');
  ok(/Svíčková/.test(cz) && /Szegediner Gulasch/.test(cz), 'Tschechien: Svíčková und Szegediner Gulasch');
  // Mauretanien: Gericht des Landes steht bei Senegal (Verweis)
  await page.goto(`http://localhost:${PORT}/#/l/mr`);
  await page.waitForSelector('#land .gk');
  ok(await page.isVisible('.l-verweis') && /^#\\/g\\/sn-/.test(await page.getAttribute('#land .gk.gross .gk-link', 'href')), 'Mauretanien: Verweis auf das Rezept bei Senegal');
  // Filter weltberühmt
  await page.goto(`http://localhost:${PORT}/#/`);
  await page.fill('#suche', '');
  await page.waitForSelector('.karte');
  await page.click('.chip[data-welt]');
  const wk = await page.$$eval('#start-inhalt .gk', (k) => k.map((x) => !!x.querySelector('.plakette')));
  ok(wk.length >= 60 && wk.every(Boolean), `Filter weltberühmt: ${wk.length} Gerichte, alle mit Plakette`);
  await bild('4d-weltberuehmt');
  await page.click('.chip[data-welt]');
  ok((await page.$$('.karte')).length >= 190, 'Filter weltberühmt aus: wieder alle Länder');
  // Suche: Originalname und Beinote
  await page.focus('#suche');
  await page.waitForFunction(() => performance.getEntriesByType('resource').some((e) => e.name.endsWith('kurz.json')), null, { timeout: 4000 }).catch(() => {});
  await page.waitForTimeout(150);
  await page.fill('#suche', 'svickova');
  await page.waitForTimeout(200);
  ok((await page.$$eval('.zeile small', (b) => b.map((x) => x.textContent))).some((x) => /Tschechien/.test(x)), 'Suche Originalname „svickova“ findet Tschechien');
  await page.fill('#suche', 'dumplings');
  await page.waitForTimeout(200);
  ok((await page.$$eval('.zeile b', (b) => b.map((x) => x.textContent))).includes('Jiaozi'), 'Suche Beinote „dumplings“ findet Jiaozi');
  await page.fill('#suche', 'swedish meatballs');
  await page.waitForTimeout(200);
  ok((await page.$$eval('.zeile b', (b) => b.map((x) => x.textContent))).some((x) => /Fleischbällchen/.test(x)), 'Suche Beinote „swedish meatballs“ findet Köttbullar');
  await page.click('#suche-x');"""),
    ("""  ok((await page.$$('.merk-zeile')).length === 1, 'Merkliste zeigt das gemerkte Gericht (bleibt nach Neuladen)');""",
     """  ok((await page.$$('.merk-zeile')).length === 2, 'Favoriten zeigen beide Gerichte (bleiben nach Neuladen; alte Adresse #/merkliste geht weiter)');"""),
    ("""  for (const adr of ['#/', '#/g/eg-kushari']) {
    await page.goto(`http://localhost:${PORT}/${adr}`);
    if (adr === '#/') await page.fill('#suche', '');
    await page.waitForSelector(adr === '#/' ? '.karte' : '.zutat');""",
     """  for (const adr of ['#/', '#/g/eg-kushari', '#/l/de', '#/l/mr', '#/favoriten']) {
    await page.goto(`http://localhost:${PORT}/${adr}`);
    if (adr === '#/') await page.fill('#suche', '');
    await page.waitForSelector({ '#/': '.karte', '#/favoriten': '.merk-zeile' }[adr] || (adr.startsWith('#/l/') ? '#land .gk' : '.zutat'));
    if (adr.startsWith('#/l/')) await page.click('#l-warum summary').catch(() => {});"""),
])

patch('pruefung_offline.js', [
    ("""  // Weltberühmt-Extra als solches erkennbar
  const esKarte = await page.$eval('.karte[href="#/g/es-paella-valenciana"]', (a) => a.textContent);
  ok(/Weltberühmt/.test(esKarte), 'Spanien-Karte zeigt das Extra als „Weltberühmt“');""",
     """  // Fassung 7: Länderkarte führt zur Länderseite; weltberühmt als Filter mit Plakette
  const esKarte = await page.$eval('.karte[href="#/l/es"]', (a) => a.textContent);
  ok(/Paella/.test(esKarte) && /weitere Gerichte/.test(esKarte), 'Spanien-Karte: Paella + „weitere Gerichte“, führt zur Länderseite');
  await page.click('.chip[data-welt]');
  const kk = await page.$$eval('#start-inhalt .gk', (k) => k.filter((x) => /Baskischer Käsekuchen/.test(x.textContent)).map((x) => !!x.querySelector('.plakette')));
  ok(kk.length === 1 && kk[0], 'Filter weltberühmt: Baskischer Käsekuchen mit Plakette');
  await suche(page, 'paella');
  ok((await page.$$eval('#start-inhalt .zeile small', (b) => b.map((x) => x.textContent))).every((t) => /weltberühmt/.test(t)), 'Suche bei Filter weltberühmt: nur weltberühmte Treffer');
  await page.fill('#suche', '');
  await page.click('.chip[data-welt]');"""),
    ("""  ok(!!(await page.$('#nochmal-laden')), 'offline: nie geöffneter Kontinent zeigt ehrliche Meldung + „Noch mal versuchen“');""",
     """  ok(!!(await page.$('#nochmal-laden')), 'offline: nie geöffnetes Land zeigt ehrliche Meldung + „Noch mal versuchen“');"""),
])

patch('pruefung_logik.js', [
    ("""    // 2) Start → tief gescrollt → Gericht → Zurück: dieselbe Karte an derselben Stelle""",
     """    // 2) Start → tief gescrollt → Länderseite → Zurück: dieselbe Karte an derselben Stelle (Fassung 7: Karte führt zur Länderseite)"""),
    ("""    await page.touchscreen.tap(pb.x, pb.y);
    await page.waitForSelector('#g-spalten .block');
    await tippe('#zurueck');
    await page.waitForTimeout(500);
    const nach = await page.evaluate(() => [...document.querySelectorAll('.karte')].find((x) => /Peru/.test(x.textContent)).getBoundingClientRect().top);
    ok(Math.abs(nach - vor) < 12, `Zurück zum Start: Karte an derselben Stelle (${Math.round(vor)} → ${Math.round(nach)})`);""",
     """    await page.touchscreen.tap(pb.x, pb.y);
    await page.waitForSelector('#land .gk');
    // 2b) Länderseite → Gericht → Zurück: Länderseite an derselben Stelle
    await page.evaluate(() => { const k = [...document.querySelectorAll('#land .gk')].pop(); k.scrollIntoView({ block: 'center', behavior: 'instant' }); });
    await page.waitForTimeout(300);
    const lv = await page.evaluate(() => [...document.querySelectorAll('#land .gk')].pop().getBoundingClientRect());
    await page.touchscreen.tap(lv.x + 40, lv.y + lv.height / 2);
    await page.waitForSelector('#g-spalten .block');
    await tippe('#zurueck');
    await page.waitForTimeout(500);
    const ln = await page.evaluate(() => [...document.querySelectorAll('#land .gk')].pop().getBoundingClientRect().top);
    ok(!(await page.isHidden('#land')) && Math.abs(ln - lv.top) < 12, `Zurück zur Länderseite: Karte an derselben Stelle (${Math.round(lv.top)} → ${Math.round(ln)})`);
    await tippe('#zurueck');
    await page.waitForTimeout(500);
    const nach = await page.evaluate(() => [...document.querySelectorAll('.karte')].find((x) => /Peru/.test(x.textContent)).getBoundingClientRect().top);
    ok(Math.abs(nach - vor) < 12, `Zurück zum Start: Karte an derselben Stelle (${Math.round(vor)} → ${Math.round(nach)})`);"""),
    ("""    // 1) Zurück-Weg: Merkliste → Gericht → Zurück landet wieder auf der Merkliste""",
     """    // 1) Zurück-Weg: Favoriten (alte Merkliste wird übernommen) → Gericht → Zurück landet wieder bei den Favoriten (Fassung 7)"""),
])
