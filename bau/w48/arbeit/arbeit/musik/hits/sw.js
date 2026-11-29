/* Hit-Archiv – Service Worker.
 * Konvention: Bei JEDER Änderung an Dateien oder Daten VERSION hochzählen (hit-archiv-1, -2, …),
 * damit das Update auf dem iPhone ankommt. Jahrzehnt-, Wochen-, Steckbrief- und Stil-Dateien werden
 * erst beim ersten Öffnen geladen und dann für offline behalten (Cache je Version).
 */
var VERSION = 'hit-archiv-3';
var SCHALE = 'schale-' + VERSION;
var DATEN = 'daten-' + VERSION;
var LISTE = [
  './', 'index.html', 'stil.css', 'app.js', 'merk.js', 'manifest.webmanifest',
  'icon.svg', 'icon-180.png', 'entdecken.js',
  'daten/meta.json', 'daten/suche.json', 'daten/register.json', 'daten/jahre.json'
];

self.addEventListener('install', function (ev) {
  ev.waitUntil(
    caches.open(SCHALE).then(function (c) {
      return c.addAll(LISTE.map(function (u) { return new Request(u, { cache: 'reload' }); }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (ev) {
  ev.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== SCHALE && k !== DATEN; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function ausNetz(req, cacheName) {
  return fetch(req).then(function (res) {
    if (res && res.ok && res.type === 'basic') {
      var kopie = res.clone();
      caches.open(cacheName).then(function (c) { c.put(req, kopie); });
    }
    return res;
  });
}

self.addEventListener('fetch', function (ev) {
  var req = ev.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Seite selbst: erst Netz (frische Fassung), sonst gespeicherte Fassung
  if (req.mode === 'navigate') {
    ev.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) { var k = res.clone(); caches.open(SCHALE).then(function (c) { c.put('index.html', k); }); }
        return res;
      }).catch(function () {
        return caches.match('index.html', { cacheName: SCHALE }).then(function (r) { return r || caches.match('./'); });
      })
    );
    return;
  }

  // Jahrzehnt-, Wochen-, Steckbrief- und Stil-Daten: einmal laden, dann aus dem Speicher (auch offline)
  if (/\/daten\/(\d{4}|nr1-\d{4}|kuenstler-\d+|stile|geschichte)\.json$/.test(url.pathname)) {
    ev.respondWith(
      caches.open(DATEN).then(function (c) {
        return c.match(req).then(function (r) { return r || ausNetz(req, DATEN); });
      })
    );
    return;
  }

  // Schale (HTML, CSS, JS, Symbole, Index): aus dem Speicher, sonst Netz
  ev.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (r) { return r || ausNetz(req, SCHALE); })
  );
});
