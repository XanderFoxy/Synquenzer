// Weltküche – Service Worker.
// App-Schale (SCHALE, mit Länderliste und Kurztexten für die Suche) wird beim Installieren gespeichert.
// Die Rezepte eines Landes (daten/app/l-<land>.json) erst, wenn sie gebraucht werden – in einem eigenen Speicher,
// der ein Update übersteht, damit einmal geöffnete Länder und Favoriten auch offline (z. B. in der Küche) gehen.
// Strategie: Netz zuerst (2,5 s Zeitlimit), sonst aus dem Speicher – so kommt eine neue Fassung sofort an.
// VERSION und SCHALE trägt skripte/bau_app.py ein (Fassung + Prüfsumme). Nicht von Hand ändern:
// neue Fassung = FASSUNG in skripte/bau_app.py hochzählen und das Skript laufen lassen.
const VERSION = 'weltkueche-7-4b36c381';
const SCHALE = ['./', './index.html', './stil.css', './app.js', './manifest.webmanifest', './icon.svg', './icon-180.png', './icon-192.png', './icon-512.png', './daten/app/index.json', './daten/app/kurz.json'];
const PREFIX = 'weltkueche-';
const DATEN_SPEICHER = 'weltkueche-daten';
const ALT_DATEN = /\/daten\/app\/k-[a-z]+\.json$/;   // Kontinent-Dateien bis Fassung 6 – werden nicht mehr gebraucht

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION)
    .then((c) => Promise.all(SCHALE.map((d) => c.add(new Request(d, { cache: 'reload' })).catch(() => {}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((k) => Promise.all(k.filter((n) => n.startsWith(PREFIX) && n !== VERSION && n !== DATEN_SPEICHER).map((n) => caches.delete(n))))
    .then(() => caches.open(DATEN_SPEICHER))
    .then((c) => c.keys().then((r) => Promise.all(r.filter((q) => ALT_DATEN.test(new URL(q.url).pathname)).map((q) => c.delete(q)))))
    .catch(() => {})
    .then(() => self.clients.claim()));
});
function mitZeit(p, ms) { return Promise.race([p, new Promise((_, f) => setTimeout(() => f(new Error('zeit')), ms))]); }
const istDaten = (pfad) => /\/daten\/app\/l-[a-z]+\.json$/.test(pfad);
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;          // Quellen-Links usw.: nicht anfassen
  if (url.pathname.endsWith('/sw.js')) return;
  e.respondWith((async () => {
    const c = await caches.open(istDaten(url.pathname) ? DATEN_SPEICHER : VERSION);
    try {
      const r = await mitZeit(fetch(e.request), 2500);
      if (r.ok && r.type === 'basic') c.put(e.request, r.clone()).catch(() => {});
      return r;
    } catch (err) {
      let r = await c.match(e.request, { ignoreSearch: true });
      if (!r && e.request.mode === 'navigate') r = await c.match('./index.html') || await c.match('./');
      return r || new Response('offline', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  })());
});
