/* Service Worker – Weihnachtszeit. Bei jeder neuen Fassung VERSION hochzählen (und ?v= in index.html sowie VERSION in app.js). */
'use strict';
var VERSION = 'wz-5';
// Muss da sein, sonst startet die App offline nicht
var KERN = [
  './', 'index.html', 'style.css?v=5', 'app.js?v=5', 'manifest.webmanifest', 'icon.svg', 'icon-180.png',
  'fonts/cinzel-latin.woff2', 'fonts/greatvibes-latin.woff2', 'fonts/nunitosans-latin.woff2',
  'daten/kalender.json'
];
// Alles Übrige: wird nach dem ersten Start im Hintergrund geholt, damit später alles offline geht.
// Fehlt eine Datei, bricht das die Installation nicht ab.
var REST = [
  'bereiche.js?v=5', 'bereiche.css?v=5', 'noten.js?v=5', 'noten.css?v=5', 'icon-192.png', 'icon-512.png',
  'fonts/nunitosans-latin-ext.woff2', 'fonts/nunitosans-italic-latin.woff2',
  'daten/welt.json', 'daten/lieder-artikel.json', 'daten/lieder.json', 'daten/rezepte.json', 'daten/gedichte.json',
  'daten/noten/stille-nacht.musicxml', 'daten/noten/stille-nacht-original.musicxml', 'daten/noten/jingle-bells.musicxml',
  'daten/noten/o-tannenbaum.musicxml', 'daten/noten/leise-rieselt-der-schnee.musicxml', 'daten/noten/o-du-froehliche.musicxml',
  'daten/noten-frei.json', 'daten/noten-original.json',
  'daten/noten/alle-jahre-wieder-klavier.musicxml', 'daten/noten/hark-the-herald-angels-sing-klavier.musicxml', 'daten/noten/ihr-kinderlein-kommet-klavier.musicxml',
  'daten/noten/jingle-bells-klavier.musicxml', 'daten/noten/joy-to-the-world-klavier.musicxml', 'daten/noten/kling-gloeckchen-klavier.musicxml',
  'daten/noten/lasst-uns-froh-und-munter-sein-klavier.musicxml', 'daten/noten/leise-rieselt-der-schnee-klavier.musicxml', 'daten/noten/morgen-kommt-der-weihnachtsmann-klavier.musicxml',
  'daten/noten/o-come-all-ye-faithful-klavier.musicxml', 'daten/noten/o-du-froehliche-klavier.musicxml', 'daten/noten/o-tannenbaum-klavier.musicxml',
  'daten/noten/stille-nacht-klavier.musicxml', 'daten/noten/stille-nacht-original-klavier.musicxml',
  // Notenblatt „Original / Heute üblich“
  'daten/noten-fassungen.json',
  'daten/noten/original/alle-jahre-wieder-original.musicxml', 'daten/noten/original/alle-jahre-wieder-standard.musicxml', 'daten/noten/original/deck-the-halls-standard.musicxml',
  'daten/noten/original/es-ist-ein-ros-entsprungen-original.musicxml', 'daten/noten/original/es-ist-ein-ros-entsprungen-standard.musicxml', 'daten/noten/original/hark-the-herald-angels-sing-standard.musicxml',
  'daten/noten/original/ihr-kinderlein-kommet-original.musicxml', 'daten/noten/original/ihr-kinderlein-kommet-standard.musicxml', 'daten/noten/original/jingle-bells-standard.musicxml',
  'daten/noten/original/joy-to-the-world-original.musicxml', 'daten/noten/original/joy-to-the-world-standard.musicxml', 'daten/noten/original/kling-gloeckchen-original.musicxml',
  'daten/noten/original/kling-gloeckchen-standard.musicxml', 'daten/noten/original/leise-rieselt-der-schnee-original.musicxml', 'daten/noten/original/leise-rieselt-der-schnee-standard.musicxml',
  'daten/noten/original/o-du-froehliche-original.musicxml', 'daten/noten/original/o-du-froehliche-standard.musicxml', 'daten/noten/original/o-tannenbaum-original.musicxml',
  'daten/noten/original/o-tannenbaum-standard.musicxml', 'daten/noten/original/stille-nacht-original.musicxml', 'daten/noten/original/stille-nacht-standard.musicxml',
  'daten/noten/original/the-first-noel-standard.musicxml', 'daten/noten/original/tochter-zion-original.musicxml', 'daten/noten/original/tochter-zion-standard.musicxml',
  'daten/noten/original/we-wish-you-a-merry-christmas-standard.musicxml'
];
// Notensatz-Programm (OSMD, feste Version): lädt erst beim ersten Notenblatt, danach aus dem Speicher
var OSMD = /^https:\/\/(cdn\.jsdelivr\.net\/npm|unpkg\.com)\/opensheetmusicdisplay@1\.8\.9\//;
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return c.addAll(KERN.map(function (u) { return new Request(u, { cache: 'reload' }); })).then(function () {
      return Promise.all(REST.map(function (u) { return c.add(new Request(u, { cache: 'reload' })).catch(function () { /* später beim Öffnen */ }); }));
    });
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    // OSMD aus älteren Fassungen übernehmen (gleiche feste Version) – spart den erneuten Download
    return Promise.all(keys.filter(function (k) { return k.indexOf('wz-') === 0 && k !== VERSION; }).map(function (k) {
      return caches.open(k).then(function (alt) { return alt.keys().then(function (reqs) {
        return Promise.all(reqs.filter(function (r) { return OSMD.test(r.url); }).map(function (r) {
          return alt.match(r).then(function (res) { return res && caches.open(VERSION).then(function (c) { return c.put(r, res); }); });
        }));
      }); });
    })).then(function () { return caches.keys(); });
  }).then(function (keys) {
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
  if (OSMD.test(req.url)) {
    e.respondWith(caches.match(req).then(function (h) {
      return h || fetch(req).then(function (r) {
        if (r && r.ok) { var kopie = r.clone(); caches.open(VERSION).then(function (c) { c.put(req, kopie); }); }
        return r;
      });
    }));
    return;
  }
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
