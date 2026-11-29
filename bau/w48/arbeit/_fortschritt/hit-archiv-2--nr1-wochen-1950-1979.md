# Fortschritt: Recherche Nr.-1-Wochen 1950–1979 (DE, US, UK) + Chart-Geschichte
Start: 29.11.2026
Ziel: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/nr1-wochen-1950-1979.json
Bau: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/nr1-wochen-bau/ (roh/ = geholte Wikitexte)
Vorhanden (wiederverwendbar): ../charts-1960er-1970er.json-bau/listen/de_listen.json (de-Wiki-Listen Nr.1 1960–1979 als Wikitext), hole_seite.py

## Erledigt
- Fortschrittsdatei angelegt, Bauordner angelegt

## Nächster Schritt
- de-Wiki-Listen 1953–1959 + Artikel zur Chart-Geschichte holen, en-Wiki US-/UK-Listen 1950er holen
- Wikipedia-API stark gedrosselt (429): hole_mehr.py (5 Titel je Anfrage, Rückoff) -> roh/de.json läuft
- offiziellecharts.de vom Proxy gesperrt (nicht erreichbar). Archiv-Linkformat belegt über de-Wiki-Weblinks: 1977-Liste "https://www.offiziellecharts.de/charts/single/for-date-221094000000 (ab Januar 1977)" = 1977-01-03 0:00 MEZ in ms; 1978-Liste for-date-252543600000 (ab 2. Januar 1978). => vorlage_archiv_link gilt belegt ab 1977-01-03, davor null
