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
