# Fortschritt: kaufen-itunes-fanseiten
- [start] Fortschrittsdatei angelegt. Naechster Schritt: Sicherung nach .sicherung/fanseiten-vor-itunes/, dann Baukasten lesen.
- [1] Sicherung erledigt: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/.sicherung/fanseiten-vor-itunes/ (kern, bau-werkzeug, themen, Seiten, daten)
- [2] Recherche app=itunes: itunes.apple.com + apple-Doku-Hosts im Container GESPERRT (403/ENOTFOUND) -> CORS nicht direkt pruefbar.
  WebSearch: app=itunes ist kein offiziell dokumentierter Apple-Parameter, sondern seit 2015 bekannter Weg (MacDailyNews 07.08.2015,
  CD Baby DIY Musician, TuneCore-Hilfe "?ls=1&app=itunes"); Apple Community meldet, dass es nicht immer greift. Search-API-Doku (Archiv
  developer.apple.com iTuneSearchAPI) nennt Parameter callback fuer Cross-Site (JSONP); API setzt laut Tutorials kein CORS -> JSONP nutzen.
  Entscheidung: kaufen.js nutzt JSONP (funktioniert mit/ohne CORS), Zeitlimit 6 s, Fallback Suchlink.
- Naechster Schritt: Recherche Bluesystem Doebeln Staupitzbad, dann kaufen.js schreiben.
- [3] Doebeln/Staupitzbad: 5 WebSearches (Blue System Doebeln, Staupitzbad Konzert, Doebelner Anzeiger etc.) -> KEIN Beleg.
  Nur belegt: Staupitzbad war Konzert- und Ballhaus (Ansichtskarten 1899/1943, museum-digital Sachsen). concertarchives listet kein Doebeln.
  Bisher kein Doebeln-Eintrag in Daten. -> NICHT eintragen. Hosts setlist.fm/concertarchives nicht direkt geprueft (WebFetch-Hosts gesperrt).
- [4] Querverweise entfernt: adapter_alphaville.py (Und Dieter Bohlen?, Nur Beruehrungspunkte, Zur Bohlen-Fanseite; Pfad /verbindung_dieter_bohlen in _AUS_PRAEFIX),
  adapter_bohlen.py (Und Alphaville?, Zur Alphaville-Fanseite; _AUS.add('/produktionen/alphaville_marian_gold')), baue.py KEINE_GESCHWISTER.
  Hinweis: frueher wurde "Staubelsbad" gesucht (recherche-bohlen/bohlen-auftritte.json kandidaten_staubelsbad) - Daten NICHT angefasst.
- Naechster Schritt: kern/kaufen.js schreiben + in baue.py/kern.js einbinden.
- [5] kern/kaufen.js geschrieben (node --check ok). Naechster Schritt: Einbau kern.js (katDetail/katAuf/Klick), baue.py (kaufen.js vor kern.js in app.js), CSS .kauf
- [6] Patch angewendet: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/fanseiten/_patch-kaufen.py (kern.js katDetail/katAuf/Klick, kern.css .kauf, baue.py app.js=kaufen.js+kern.js, musik_hilfe kt). Texte in adapter_*/themen bohlen+alphaville auf 'Im Store kaufen' angepasst. Naechster Schritt: Bau + Test.
- [7] Bau ok (alle 6 Seiten), Fassungen: bohlen 1.0-3cb959c4, alphaville 1.0-6cf139e9. Naechster Schritt: Kauf-Test mit Mock + pruefe.js
- [8] Kauf-Test /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/fanseiten/pruefung/test-kauf.js: KAUF-TEST OK (Single/Original-Album statt Sammlung, Cache, Album entity=album, Frueh-Tippen, kein Treffer, offline, quer). Fix: pruefe() gibt laufende Suche je Knopf zurueck. Fotos /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/fanseiten/prueffotos-kauf/. Naechster Schritt: pruefe.js alle Seiten.
- [9] CSS-Fix Fallback-Farbe, pruefe.js akzeptiert 'Im Store'. Neu gebaut: bohlen 1.0-41fa25d5, alphaville 1.0-4a689e2c. Naechster Schritt: pruefe.js alle Seiten + Kauf-Test erneut.
- [10] pruefe.js alle 6 Seiten x 3 Formate: ALLES OK (nur gesperrte Fremdadressen). Kauf-Test erneut OK. LIESMICH.md ergaenzt. Rest: Bericht.
- [11] FERTIG. Server gestoppt. Bericht abgegeben.
