// Koran im Faktencheck – Service Worker.
// Schale (App-Dateien + daten/index.json) wird beim Einrichten geladen und JEDE Datei gegen ihre Prüfsumme geprüft:
// liefert der Server (CDN-Cache bis 600 s) noch eine alte Datei, scheitert die Einrichtung, der alte Worker bleibt –
// so gibt es nie halbe Fassungen. Suren, Themen, Filter, Thesen, Suche werden erst beim Ansehen gespeichert
// (nur wenn die Prüfsumme stimmt). Dieser Daten-Cache bleibt über neue Fassungen hinweg erhalten: der Schlüssel
// enthält die Prüfsumme, darum werden nach einem Update nur geänderte Dateien neu geladen – alles andere bleibt offline.
// VERSION, SCHALE, PRUEF und DATEN trägt werkzeug/bau.py ein – nicht von Hand ändern.
// Neue Fassung: FASSUNG in werkzeug/bau.py hochzählen; bau.py IMMER als letzten Schritt laufen lassen.
const VERSION = 'koran-1.1-c0a7521f';
const SCHALE = ["./", "./index.html", "./stil.css", "./app.js", "./manifest.webmanifest", "./icon.svg", "./daten/index.json"];
const PRUEF = {"./":"3a0d3bfc97da6512","./index.html":"3a0d3bfc97da6512","./stil.css":"61491b2e91d87236","./app.js":"5eee26255f1d7dfc","./manifest.webmanifest":"5a4619b5b5929a85","./icon.svg":"d69f539a775aa9b4","./daten/index.json":"dd8da426ff4e1ee3"};
const DATEN = {"./daten/kategorien.json":"2a7b8c30ecc2c583","./daten/s/001.json":"4a52264d18cbf116","./daten/s/002.json":"456eb1ba7f37550e","./daten/s/003.json":"3f23e2d78ff0b840","./daten/s/004.json":"db9606f6748e2574","./daten/s/005.json":"bbbc93f0c204a906","./daten/s/006.json":"8822f8ba5ff538df","./daten/s/007.json":"243c1dac0b0566ca","./daten/s/008.json":"ddef2aabb97767cd","./daten/s/009.json":"f5bc45aec137dc16","./daten/s/010.json":"15d1c1d376b26f45","./daten/s/011.json":"78ab73669cafb20a","./daten/s/012.json":"341e99e6dbaf71dd","./daten/s/013.json":"8e5f53a167ec77ba","./daten/s/014.json":"99bc1b767b9314bf","./daten/s/015.json":"b53b0c70c177a456","./daten/s/016.json":"4ae2a3f1653c5d8e","./daten/s/017.json":"bfecb3f1046f68dd","./daten/s/018.json":"9e958af7a3b823f7","./daten/s/019.json":"08d453ebf42223d8","./daten/s/020.json":"9389515018cc64fd","./daten/s/021.json":"40c03787be1b6f37","./daten/s/022.json":"fcbfdf79913bd793","./daten/s/023.json":"be63353e24430fdf","./daten/s/024.json":"1d4c35507bc9709a","./daten/s/025.json":"e37ec821fd8e2b3b","./daten/s/026.json":"d9d41337931e3207","./daten/s/027.json":"a793e426dedc37cb","./daten/s/028.json":"393eaafd737efead","./daten/s/029.json":"6dfdbdd3e3204d97","./daten/s/030.json":"e197790afcbc7e58","./daten/s/031.json":"348f3a5e8a9c6cd1","./daten/s/032.json":"0c55d29e8cbe178f","./daten/s/033.json":"d871c3ec0b54c667","./daten/s/034.json":"c8bc29074c30f550","./daten/s/035.json":"598a34d633b72aac","./daten/s/036.json":"4634d7bb97e0680b","./daten/s/037.json":"aed1c1b7d3b04f20","./daten/s/038.json":"a198f6e3131e6c82","./daten/s/039.json":"737850a9118c7e6c","./daten/s/040.json":"50e3d50402af6552","./daten/s/041.json":"2d9fb23c061604c4","./daten/s/042.json":"262585990cf67013","./daten/s/043.json":"528c56daa8092aa9","./daten/s/044.json":"440d5d69aedbfd30","./daten/s/045.json":"45a57884c7c36e06","./daten/s/046.json":"a001bcb895730b05","./daten/s/047.json":"f324bcffc8c6b48f","./daten/s/048.json":"12430e5b9ee6983a","./daten/s/049.json":"7f76b48821f19474","./daten/s/050.json":"07ad96fbe42f3319","./daten/s/051.json":"f6dcec6432576eb9","./daten/s/052.json":"e6d1758ed8d28474","./daten/s/053.json":"1e6215e266317ddf","./daten/s/054.json":"c81680b7b42a81c7","./daten/s/055.json":"39961a5485e7574c","./daten/s/056.json":"df1d6ceac01baf99","./daten/s/057.json":"6bc7788eb5466cba","./daten/s/058.json":"42ac6eedcd72dfbc","./daten/s/059.json":"cc3e215286b81500","./daten/s/060.json":"9af538ae22ff3e4f","./daten/s/061.json":"270b9abca13a5482","./daten/s/062.json":"62209ac4118e0e07","./daten/s/063.json":"a3aeb0dfd2b0416a","./daten/s/064.json":"c0376ebfc46e2f8f","./daten/s/065.json":"bf2ed61e6e4700b8","./daten/s/066.json":"8ce3abbb635b934e","./daten/s/067.json":"dec5e9f3161bfa83","./daten/s/068.json":"91b333f14cd558ed","./daten/s/069.json":"3025a79c2326408c","./daten/s/070.json":"f57d1b307600a853","./daten/s/071.json":"7f490fcc378be7ce","./daten/s/072.json":"ad2ac820519989e4","./daten/s/073.json":"f1a81cb67e004333","./daten/s/074.json":"7b45092e6582512d","./daten/s/075.json":"3358e0e8a525f4a9","./daten/s/076.json":"587ef4c0dd85e40d","./daten/s/077.json":"c60a36b63ff358d6","./daten/s/078.json":"cb28d4fa76b2fc37","./daten/s/079.json":"b8da257bebafbe95","./daten/s/080.json":"cf75e897a5284fcd","./daten/s/081.json":"dbaf9592d3ebf480","./daten/s/082.json":"71b496a1b1c207f8","./daten/s/083.json":"adc9cfbbc7464238","./daten/s/084.json":"25c4123f9591f270","./daten/s/085.json":"49851438a5d2c4e4","./daten/s/086.json":"99391547f5137ab8","./daten/s/087.json":"8aa24b98049d3183","./daten/s/088.json":"d14b72328790e410","./daten/s/089.json":"481496b05db52e11","./daten/s/090.json":"428a2ce763843282","./daten/s/091.json":"7c09b7430c5f0c3b","./daten/s/092.json":"2f60ef0d8671561a","./daten/s/093.json":"e05a9e3d6a3c486b","./daten/s/094.json":"3099c86c74ed15c4","./daten/s/095.json":"fda2f2cbec857404","./daten/s/096.json":"93342b2ab3bb3b57","./daten/s/097.json":"02d45ffae941cdb9","./daten/s/098.json":"a6ca251196105a56","./daten/s/099.json":"8ed80f7753a407ff","./daten/s/100.json":"d0933e0c973af9d9","./daten/s/101.json":"a2c48e90e97b490f","./daten/s/102.json":"4c11a922297daf18","./daten/s/103.json":"608d68ad21c9dba3","./daten/s/104.json":"7d909ca6f2406bcc","./daten/s/105.json":"17dce4af333745a3","./daten/s/106.json":"7c63f851a584fb7e","./daten/s/107.json":"9c714cbd212691c2","./daten/s/108.json":"b361d1327a846879","./daten/s/109.json":"988203f943829056","./daten/s/110.json":"6a66c0a8f9735fc7","./daten/s/111.json":"9c22d3a799734c18","./daten/s/112.json":"6705af8af2b3746b","./daten/s/113.json":"555158953de1bb0d","./daten/s/114.json":"21f463a240700ef4","./daten/suche-de.json":"2d763b518e8425fc","./daten/themen/astrologie.json":"13963d402e432649","./daten/themen/entstehung.json":"a87f0e1ae845f623","./daten/themen/frauen_trauma.json":"59ea33945ca1d0b2","./daten/themen/geschichte.json":"85172e33a7477e24","./daten/themen/gewalt.json":"5e545046135f8c9e","./daten/themen/halal_haram.json":"22e8e41f71d64b64","./daten/themen/kaaba.json":"c54058a7d52b649b","./daten/themen/legenden.json":"4ffd88577ffac437","./daten/themen/psychologie.json":"e395a3935969c7ba","./daten/themen/schwein.json":"a1bba222fd96762c","./daten/themen/stellen.json":"5fac481bfe51973b","./daten/themen/struktur.json":"fa9b32fe0df703d6","./daten/themen/ueberlieferung.json":"6dcb4041e12507a2","./daten/themen/vorlaeufer.json":"c038e6f9b540d8b2","./daten/themen/wissenschaft.json":"3e91281d5ffc6f0f","./daten/themen/wunder.json":"4392a4da42f254f9","./daten/themen.json":"da833a97bdb2a2e6","./daten/thesen.json":"2a3dab96d47565d9"};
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
