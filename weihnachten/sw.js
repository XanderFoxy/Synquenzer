/* Service Worker – Weihnachtszeit. Bei jeder neuen Fassung VERSION hochzählen (und ?v= in index.html sowie VERSION in app.js). */
'use strict';
var VERSION = 'wz-4';
// Muss da sein, sonst startet die App offline nicht
var KERN = [
  './', 'index.html', 'style.css?v=4', 'app.js?v=4', 'manifest.webmanifest', 'icon.svg', 'icon-180.png',
  'fonts/cinzel-latin.woff2', 'fonts/greatvibes-latin.woff2', 'fonts/nunitosans-latin.woff2',
  'daten/kalender.json'
];
// Alles Übrige: wird nach dem ersten Start im Hintergrund geholt, damit später alles offline geht.
// Fehlt eine Datei, bricht das die Installation nicht ab.
var REST = [
  'bereiche.js?v=4', 'bereiche.css?v=4', 'noten.js?v=4', 'noten.css?v=4', 'icon-192.png', 'icon-512.png',
  'fonts/nunitosans-latin-ext.woff2', 'fonts/nunitosans-italic-latin.woff2',
  'daten/welt.json', 'daten/lieder-artikel.json', 'daten/lieder.json', 'daten/rezepte.json', 'daten/gedichte.json',
  'daten/noten/stille-nacht.musicxml', 'daten/noten/stille-nacht-original.musicxml', 'daten/noten/jingle-bells.musicxml',
  'daten/noten/o-tannenbaum.musicxml', 'daten/noten/leise-rieselt-der-schnee.musicxml', 'daten/noten/o-du-froehliche.musicxml',
  'daten/noten-frei.json', 'daten/noten-original.json',
  'daten/noten/alle-jahre-wieder-klavier.musicxml', 'daten/noten/hark-the-herald-angels-sing-klavier.musicxml', 'daten/noten/ihr-kinderlein-kommet-klavier.musicxml',
  'daten/noten/jingle-bells-klavier.musicxml', 'daten/noten/joy-to-the-world-klavier.musicxml', 'daten/noten/kling-gloeckchen-klavier.musicxml',
  'daten/noten/lasst-uns-froh-und-munter-sein-klavier.musicxml', 'daten/noten/leise-rieselt-der-schnee-klavier.musicxml', 'daten/noten/morgen-kommt-der-weihnachtsmann-klavier.musicxml',
  'daten/noten/o-come-all-ye-faithful-klavier.musicxml', 'daten/noten/o-du-froehliche-klavier.musicxml', 'daten/noten/o-tannenbaum-klavier.musicxml',
  'daten/noten/stille-nacht-klavier.musicxml', 'daten/noten/stille-nacht-original-klavier.musicxml'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return c.addAll(KERN.map(function (u) { return new Request(u, { cache: 'reload' }); })).then(function () {
      return Promise.all(REST.map(function (u) { return c.add(new Request(u, { cache: 'reload' })).catch(function () { /* später beim Öffnen */ }); }));
    });
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('wz-') === 0 && k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
function merken(req, res) {
  if (res && res.ok && res.type === 'basic') { var kopie = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, kopie); }); }
  return res;
}
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Bilder und Links nach außen: normal laden
  // Seite selbst: erst Netz (damit Updates sofort ankommen), offline aus dem Speicher
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(function (r) { return merken(new Request('index.html'), r); }).catch(function () {
      return caches.match('index.html', { ignoreSearch: true });
    }));
    return;
  }
  // Schriften und Noten ändern sich nie: Speicher zuerst
  if (/\/(fonts|daten\/noten)\//.test(url.pathname)) {
    e.respondWith(caches.match(req).then(function (h) { return h || fetch(req).then(function (r) { return merken(req, r); }); }));
    return;
  }
  // Alles andere (Daten, Code): sofort aus dem Speicher, im Hintergrund frisch holen
  e.respondWith(caches.match(req).then(function (h) {
    var netz = fetch(req).then(function (r) { return merken(req, r); }).catch(function () { return h; });
    return h || netz;
  }));
});
