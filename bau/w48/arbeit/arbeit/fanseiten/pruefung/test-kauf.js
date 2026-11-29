// Test Kauf-Knopf „Im Store kaufen“ mit nachgebildeter Store-Such-Antwort (JSONP). Aufruf: node test-kauf.js <basis-url> <bildordner>
const { chromium } = require('playwright');
const BASIS = process.argv[2], BILD = process.argv[3];
const fehler = [];
const f = t => { fehler.push(t); console.log('FEHLER', t); };
const L = (id, name, artist, coll, collArtist, datum, count, preis) => ({ wrapperType: 'track', kind: 'song', trackName: name, artistName: artist, collectionName: coll,
  collectionArtistName: collArtist, releaseDate: datum + 'T08:00:00Z', trackCount: count, trackPrice: preis, currency: 'EUR',
  trackViewUrl: `https://music.apple.com/de/album/x/${id}?i=${id}9&uo=4`, collectionViewUrl: `https://music.apple.com/de/album/x/${id}?uo=4` });
const A = (id, name, artist, datum) => ({ wrapperType: 'collection', collectionType: 'Album', collectionName: name, artistName: artist, releaseDate: datum + 'T08:00:00Z',
  collectionPrice: 9.99, currency: 'EUR', collectionViewUrl: `https://music.apple.com/de/album/y/${id}?uo=4` });
const ANTWORT = {
  'brother louie': [L(111, 'Brother Louie', 'Modern Talking', 'Bravo Hits 80er', 'Various Artists', '2004-01-01', 40, 1.29),
    L(222, "Brother Louie '98 (New Version)", 'Modern Talking', "Back for Good", null, '1998-03-30', 20, 1.29),
    L(333, 'Brother Louie (Karaoke Version)', 'Karaoke Stars', 'Karaoke Hits', null, '2012-01-01', 10, 0.99),
    L(444, 'Brother Louie', 'Modern Talking', 'Brother Louie - Single', null, '1986-01-13', 2, 1.29),
    L(555, 'Brother Louie', 'Modern Talking', 'Ready for Romance - The 3rd Album', null, '1986-05-26', 10, 1.29)],
  'big in japan': [L(666, 'Big in Japan (Remastered)', 'Alphaville', 'Forever Young (Remastered)', null, '1984-09-27', 10, 1.29),
    L(777, 'Big in Japan', 'Alphaville', 'Die ultimative Chartshow – 80er', 'Various Artists', '2010-01-01', 50, 1.29)],
  'the 1st album': [A(888, 'The 1st Album', 'Modern Talking', '1985-03-01'), A(999, 'The 1st Album (Remastered)', 'Modern Talking', '2010-01-01')],
};
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 428, height: 926 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  const anfragen = [];
  let verzoegerung = 0;
  await ctx.route('https://itunes.apple.com/**', async route => {
    const u = new URL(route.request().url());
    anfragen.push(u.search);
    const term = u.searchParams.get('term').toLowerCase(), cb = u.searchParams.get('callback');
    const key = Object.keys(ANTWORT).find(k => term.indexOf(k) >= 0);
    const res = key ? ANTWORT[key] : [];
    if (verzoegerung) await new Promise(r => setTimeout(r, verzoegerung));
    await route.fulfill({ status: 200, contentType: 'text/javascript; charset=utf-8', body: `${cb}(${JSON.stringify({ resultCount: res.length, results: res })});` });
  });
  await ctx.addInitScript(() => { window.__geoeffnet = []; window.open = (u) => { window.__geoeffnet.push(String(u)); return {}; }; });
  const page = await ctx.newPage();
  const konsole = [];
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) konsole.push(m.text()); });
  page.on('pageerror', e => konsole.push('pageerror ' + e.message));
  const oeffne = async (th, suche) => {
    await page.goto(BASIS + th + '/#/b/diskografie', { waitUntil: 'networkidle' });
    await page.waitForSelector('.kat-liste li');
    await page.fill('[data-act="ksuche"]', suche);
    await page.waitForTimeout(250);
    // Eintrag mit genau diesem Titel (sonst der erste)
    const nr = await page.$$eval('.kat-liste li .kz-text b', (bs, t) => Math.max(0, bs.findIndex(b => b.textContent.trim() === t)), suche);
    const li = page.locator('.kat-liste li').nth(nr);
    await li.locator('.kz').click();
    return li;
  };
  const zustand = async (li) => li.locator('a.kauf').evaluate(a => ({ z: a.dataset.kz, href: a.href, t: a.textContent.trim() }));
  const warte = async (li, z) => li.locator(`a.kauf[data-kz="${z}"]`).waitFor({ timeout: 4000 }).then(() => true).catch(() => false);

  // 1) Lied: Single 1986 muss gewinnen (nicht Sammlung, nicht '98, nicht Karaoke)
  let li = await oeffne('bohlen', 'Brother Louie');
  if (!await warte(li, 'ok')) f('Brother Louie: kein Treffer-Zustand');
  let s = await zustand(li);
  console.log('1 Brother Louie:', s.href, '|', s.t);
  // erlaubt: Single (444) oder Original-Album aus den Daten (555); nicht Sammlung/’98/Karaoke
  if (!/\/(444\?i=4449|555\?i=5559)&uo=4&app=itunes$/.test(s.href)) f('Brother Louie: falsche Kaufseite ' + s.href);
  if (!/Im Store kaufen/.test(s.t)) f('Beschriftung fehlt');
  const a1 = anfragen[anfragen.length - 1];
  if (!/country=de/.test(a1) || !/media=music/.test(a1) || !/entity=song/.test(a1) || !/limit=10/.test(a1) || !/callback=fsKauf/.test(a1)) f('Anfrage-Parameter falsch: ' + a1);
  console.log('  Anfrage:', a1);
  await li.locator('a.kauf').evaluate(a => a.scrollIntoView({ block: 'center' })); await page.waitForTimeout(300);
  await page.screenshot({ path: BILD + '/kauf-gefunden.png' });
  const bb = await li.locator('a.kauf').boundingBox();
  if (!bb || bb.height < 44) f('Kauf-Knopf zu klein ' + JSON.stringify(bb));

  // 2) Zwischenspeicher: gleiches Lied erneut -> keine neue Anfrage
  const n0 = anfragen.length;
  li = await oeffne('bohlen', 'Brother Louie');
  await warte(li, 'ok');
  console.log('2 Zwischenspeicher: neue Anfragen =', anfragen.length - n0);
  if (anfragen.length !== n0) f('Zwischenspeicher greift nicht');

  // 3) Album: entity=album + Album-Kaufseite
  li = await oeffne('bohlen', 'The 1st Album');
  const ist = await page.locator('.kat-liste li').evaluateAll(x => x.map(l => l.textContent.trim().slice(0, 40)));
  if (!await warte(li, 'ok')) f('Album: kein Treffer');
  s = await zustand(li);
  console.log('3 Album:', s.href, '|', anfragen[anfragen.length - 1].match(/entity=\w+/)[0], '|', ist[0]);
  if (s.href !== 'https://music.apple.com/de/album/y/888?uo=4&app=itunes') f('Album: falsche Kaufseite ' + s.href);

  // 4) Antippen, bevor die Antwort da ist -> öffnet danach selbst die Kaufseite
  verzoegerung = 400;
  li = await oeffne('alphaville', 'Big in Japan');
  await li.locator('a.kauf').click();
  await page.waitForFunction(() => window.__geoeffnet.length > 0, null, { timeout: 4000 }).catch(() => f('Früh-Tippen: nichts geöffnet'));
  const geo = await page.evaluate(() => window.__geoeffnet);
  console.log('4 Früh getippt, geöffnet:', geo.join(', '));
  if (!geo[0] || !/666\?i=6669&uo=4&app=itunes$/.test(geo[0])) f('Früh-Tippen: falsche Adresse ' + geo[0]);
  if (page.url().indexOf(BASIS) !== 0) f('Seite ist weg-navigiert: ' + page.url());
  verzoegerung = 0;

  // 5) Kein Treffer -> ehrlicher Hinweis + Suchlink
  li = await oeffne('bohlen', 'Cheri Cheri Lady');
  if (!await warte(li, 'leer')) f('Kein-Treffer-Zustand fehlt');
  s = await zustand(li);
  console.log('5 Ohne Treffer:', s.href, '|', s.t);
  if (!/^https:\/\/music\.apple\.com\/de\/search\?term=.*Cheri.*&app=itunes$/.test(s.href)) f('Suchlink falsch ' + s.href);
  await li.locator('a.kauf').evaluate(a => a.scrollIntoView({ block: 'center' })); await page.waitForTimeout(300);
  await page.screenshot({ path: BILD + '/kauf-leer.png' });

  // 6) Offline -> Hinweis, Suchlink
  await page.goto(BASIS + 'bohlen/#/b/diskografie', { waitUntil: 'networkidle' });
  await page.waitForSelector('.kat-liste li');
  await ctx.setOffline(true);
  await page.fill('[data-act="ksuche"]', 'Geronimo');
  await page.waitForTimeout(250);
  li = page.locator('.kat-liste li').first();
  await li.locator('.kz').click();
  if (!await warte(li, 'offline')) f('Offline-Zustand fehlt');
  s = await zustand(li);
  console.log('6 Offline:', s.t);
  await page.screenshot({ path: BILD + '/kauf-offline.png' });
  await ctx.setOffline(false);

  // 7) quer: Knopf passt in die Breite
  await page.setViewportSize({ width: 926, height: 428 });
  li = await oeffne('alphaville', 'Big in Japan');
  await warte(li, 'ok');
  const breit = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  if (breit[0] > breit[1] + 1) f('quer zu breit ' + breit);
  await li.locator('a.kauf').evaluate(a => a.scrollIntoView({ block: 'center' })); await page.waitForTimeout(300);
  await page.screenshot({ path: BILD + '/kauf-quer.png' });

  if (konsole.length) f('Konsole: ' + konsole.join(' | '));
  await browser.close();
  console.log(fehler.length ? `\n${fehler.length} FEHLER` : '\nKAUF-TEST OK');
})().catch(e => { console.error(e); process.exit(1); });
