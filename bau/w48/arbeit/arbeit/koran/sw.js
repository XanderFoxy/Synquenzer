// Koran im Faktencheck – Service Worker.
// Schale (App-Dateien + daten/index.json) wird beim Einrichten geladen und JEDE Datei gegen ihre Prüfsumme geprüft:
// liefert der Server (CDN-Cache bis 600 s) noch eine alte Datei, scheitert die Einrichtung, der alte Worker bleibt –
// so gibt es nie halbe Fassungen. Suren, Themen, Filter, Thesen, Suche werden erst beim Ansehen gespeichert
// (nur wenn die Prüfsumme stimmt). Dieser Daten-Cache bleibt über neue Fassungen hinweg erhalten: der Schlüssel
// enthält die Prüfsumme, darum werden nach einem Update nur geänderte Dateien neu geladen – alles andere bleibt offline.
// VERSION, SCHALE, PRUEF und DATEN trägt werkzeug/bau.py ein – nicht von Hand ändern.
// Neue Fassung: FASSUNG in werkzeug/bau.py hochzählen; bau.py IMMER als letzten Schritt laufen lassen.
const VERSION = 'koran-1.1-ef52967b';
const SCHALE = ["./", "./index.html", "./stil.css", "./app.js", "./manifest.webmanifest", "./icon.svg", "./daten/index.json"];
const PRUEF = {"./":"b02e9436840904a0","./index.html":"b02e9436840904a0","./stil.css":"fc8450d7fbecc92a","./app.js":"44dce9a385b58f46","./manifest.webmanifest":"5a4619b5b5929a85","./icon.svg":"d69f539a775aa9b4","./daten/index.json":"dd8da426ff4e1ee3"};
const DATEN = {"./daten/kategorien.json":"2a7b8c30ecc2c583","./daten/s/001.json":"4a52264d18cbf116","./daten/s/002.json":"cc22d0133ee6b81f","./daten/s/003.json":"1d08c2af2e0a1bf5","./daten/s/004.json":"c8fef888fe6c0789","./daten/s/005.json":"ea81dcb8e38b5d46","./daten/s/006.json":"e95d6fd6fe78ba53","./daten/s/007.json":"165c78bb0243541c","./daten/s/008.json":"6981a1ca0f0063cf","./daten/s/009.json":"137663624e22824f","./daten/s/010.json":"3a312f8f32232f26","./daten/s/011.json":"c1a3f041e491354e","./daten/s/012.json":"f79cad413d2e7cda","./daten/s/013.json":"48c0078e0cd632d0","./daten/s/014.json":"cf1c26ee281173ba","./daten/s/015.json":"8017127bceee112a","./daten/s/016.json":"3d02e4ba5474c155","./daten/s/017.json":"5d2459859181b415","./daten/s/018.json":"d43fab848df87067","./daten/s/019.json":"f1bc8ad4777c7156","./daten/s/020.json":"d7e97d868dfe64b0","./daten/s/021.json":"3c6ebcde15b73502","./daten/s/022.json":"e20ab6b384397c92","./daten/s/023.json":"090732571a5fe6c0","./daten/s/024.json":"0f76bfff461806af","./daten/s/025.json":"f42731d834a46042","./daten/s/026.json":"672310655dbd4935","./daten/s/027.json":"69c0c69f12c76b6a","./daten/s/028.json":"018f0ace03d201b7","./daten/s/029.json":"5646d23cfa40e512","./daten/s/030.json":"5591afd4e915c735","./daten/s/031.json":"ef984e76cfb465c0","./daten/s/032.json":"42130e3bcd869bc0","./daten/s/033.json":"d6974b9708e8da50","./daten/s/034.json":"173d670a54bf2ad5","./daten/s/035.json":"d5b35319e9eb8396","./daten/s/036.json":"100d9734e459c2f2","./daten/s/037.json":"a6065d9204c05916","./daten/s/038.json":"f47c2fc8ac42e59e","./daten/s/039.json":"c2d0a7323fe392a5","./daten/s/040.json":"d4ae0992baf4002c","./daten/s/041.json":"328d06746e8e5b0f","./daten/s/042.json":"2901e6b605879c88","./daten/s/043.json":"c43038d2b4e718e4","./daten/s/044.json":"a1addbbc15c91763","./daten/s/045.json":"9a986e41551723dd","./daten/s/046.json":"e81f0c0b0670e925","./daten/s/047.json":"4f9babc0c6ae78f9","./daten/s/048.json":"6ff32d7396260044","./daten/s/049.json":"70988a61260a3a82","./daten/s/050.json":"2c86471cddba2c65","./daten/s/051.json":"3157d62a12a75fb7","./daten/s/052.json":"c6f96769007e6b55","./daten/s/053.json":"362e35d0fe22c88f","./daten/s/054.json":"fc9febe37d7b7a62","./daten/s/055.json":"d733709be367d596","./daten/s/056.json":"e53cfb2a48b4e685","./daten/s/057.json":"6bc7788eb5466cba","./daten/s/058.json":"42ac6eedcd72dfbc","./daten/s/059.json":"4b3603a05776a8a3","./daten/s/060.json":"4e0bb33844e53c0e","./daten/s/061.json":"270b9abca13a5482","./daten/s/062.json":"6e539c5108ea9204","./daten/s/063.json":"a3aeb0dfd2b0416a","./daten/s/064.json":"cbd9271617a1936a","./daten/s/065.json":"a47a0968d9797bc5","./daten/s/066.json":"8ce3abbb635b934e","./daten/s/067.json":"dec5e9f3161bfa83","./daten/s/068.json":"e75814b55ea19674","./daten/s/069.json":"6e3b901c4829ee14","./daten/s/070.json":"17b0b1ff1bec5f05","./daten/s/071.json":"69d9ea6208f815d1","./daten/s/072.json":"a896bedb6049ae5e","./daten/s/073.json":"f1a81cb67e004333","./daten/s/074.json":"860d803ea7dffdcb","./daten/s/075.json":"8d4e2b41de8b1eb6","./daten/s/076.json":"6ca380414ff917ab","./daten/s/077.json":"c60a36b63ff358d6","./daten/s/078.json":"cb28d4fa76b2fc37","./daten/s/079.json":"4a17d064d89c5a73","./daten/s/080.json":"cf75e897a5284fcd","./daten/s/081.json":"9ee56ca093bf24e2","./daten/s/082.json":"71b496a1b1c207f8","./daten/s/083.json":"adc9cfbbc7464238","./daten/s/084.json":"25c4123f9591f270","./daten/s/085.json":"49851438a5d2c4e4","./daten/s/086.json":"99391547f5137ab8","./daten/s/087.json":"8aa24b98049d3183","./daten/s/088.json":"d14b72328790e410","./daten/s/089.json":"481496b05db52e11","./daten/s/090.json":"428a2ce763843282","./daten/s/091.json":"cfc8a223721e0a32","./daten/s/092.json":"2f60ef0d8671561a","./daten/s/093.json":"e05a9e3d6a3c486b","./daten/s/094.json":"3099c86c74ed15c4","./daten/s/095.json":"e71f0f8468ee78b7","./daten/s/096.json":"93342b2ab3bb3b57","./daten/s/097.json":"02d45ffae941cdb9","./daten/s/098.json":"a6ca251196105a56","./daten/s/099.json":"8ed80f7753a407ff","./daten/s/100.json":"d0933e0c973af9d9","./daten/s/101.json":"a2c48e90e97b490f","./daten/s/102.json":"4c11a922297daf18","./daten/s/103.json":"608d68ad21c9dba3","./daten/s/104.json":"7d909ca6f2406bcc","./daten/s/105.json":"503b672b788315e2","./daten/s/106.json":"fb3bd70e67b496e5","./daten/s/107.json":"d5aa2c0143edc4de","./daten/s/108.json":"b361d1327a846879","./daten/s/109.json":"7535a1ef9e7c1b5f","./daten/s/110.json":"6a66c0a8f9735fc7","./daten/s/111.json":"9c22d3a799734c18","./daten/s/112.json":"6705af8af2b3746b","./daten/s/113.json":"555158953de1bb0d","./daten/s/114.json":"1e64d6eb77377c40","./daten/suche-de.json":"2d763b518e8425fc","./daten/themen/astrologie.json":"13963d402e432649","./daten/themen/entstehung.json":"a87f0e1ae845f623","./daten/themen/frauen_trauma.json":"59ea33945ca1d0b2","./daten/themen/geschichte.json":"85172e33a7477e24","./daten/themen/gewalt.json":"5e545046135f8c9e","./daten/themen/halal_haram.json":"22e8e41f71d64b64","./daten/themen/kaaba.json":"c54058a7d52b649b","./daten/themen/legenden.json":"4ffd88577ffac437","./daten/themen/psychologie.json":"e395a3935969c7ba","./daten/themen/schwein.json":"a1bba222fd96762c","./daten/themen/stellen.json":"5fac481bfe51973b","./daten/themen/struktur.json":"fa9b32fe0df703d6","./daten/themen/ueberlieferung.json":"6dcb4041e12507a2","./daten/themen/vorlaeufer.json":"c038e6f9b540d8b2","./daten/themen/wissenschaft.json":"3e91281d5ffc6f0f","./daten/themen/wunder.json":"4392a4da42f254f9","./daten/themen.json":"da833a97bdb2a2e6","./daten/thesen.json":"2a3dab96d47565d9"};
const PREFIX = 'koran-';
const DCACHE = PREFIX + 'daten';
const dkey = (rel) => rel + '?h=' + DATEN[rel];

const neu = (d) => new Request(d, { cache: 'reload' });
const summe = async (r) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', await r.clone().arrayBuffer()))]
  .slice(0, 8).map((b) => b.toString(16).padStart(2, '0')).join('');

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const alle = await Promise.all(SCHALE.map(async (d) => {
      const r = await fetch(neu(d));
      if (!r.ok || (PRUEF[d] && (await summe(r)) !== PRUEF[d])) throw new Error(d + ' passt nicht zu ' + VERSION);
      return [d, r];
    }));
    const c = await caches.open(VERSION);
    for (const [d, r] of alle) await c.put(d, r);
    await self.skipWaiting();
  })().catch(async (f) => { await caches.delete(VERSION); throw f; }));
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const n of await caches.keys()) if (n.startsWith(PREFIX) && n !== VERSION && n !== DCACHE) await caches.delete(n);
    await self.clients.claim();
    // veraltete Datendateien (andere Prüfsumme) aus dem Daten-Cache räumen
    const gueltig = new Set(Object.keys(DATEN).map((d) => new URL(dkey(d), self.location).href));
    const dc = await caches.open(DCACHE);
    for (const k of await dc.keys()) if (!gueltig.has(k.url)) await dc.delete(k);
  })());
});

const offline = () => new Response('offline', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.endsWith('/sw.js')) return;
  const basis = new URL('./', self.registration.scope).pathname;
  const rel = './' + url.pathname.slice(basis.length);
  e.respondWith((async () => {
    const schale = await caches.open(VERSION);
    let r = await schale.match(rel === './' ? './' : rel, { ignoreSearch: true });
    if (!r && e.request.mode === 'navigate') r = await schale.match('./index.html');
    if (r) return r;
    if (rel.startsWith('./daten/') && DATEN[rel]) {
      const dc = await caches.open(DCACHE);
      r = await dc.match(dkey(rel));
      if (r) return r;
      try {
        const n = await fetch(neu(rel));
        if (n.ok && (await summe(n)) === DATEN[rel]) e.waitUntil(dc.put(dkey(rel), n.clone()));
        return n;
      } catch (f) { return offline(); }
    }
    try { return await fetch(e.request); } catch (f) { return offline(); }
  })());
});
