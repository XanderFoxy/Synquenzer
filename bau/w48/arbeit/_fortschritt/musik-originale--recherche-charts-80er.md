# Fortschritt: Recherche Charts 1980er (Original-Finder)
Start: 29.11.2026
Ziel: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/charts-1980er.json
Bausteine: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/charts80-bau/

## Erledigt
- Ordner angelegt

## Nächster Schritt
- Netz prüfen (Wikipedia-API, iTunes-API)
- Listen DE-Nr.-1 1980-1989 + Jahres-Top-20 von de.wikipedia holen und speichern
- Netz: curl nur *.wikipedia.org (iTunes, Discogs, MusicBrainz, Wikidata, offiziellecharts, YouTube gesperrt). WebFetch ebenso gesperrt. WebSearch mode=extended liest Seiteninhalte (offiziellecharts Jahrescharts!) -> Plätze 11-20 so holen.
- listen/de_nr1_1980..1989.json gespeichert (de.wikipedia, mit Nr.1-Zeilen + Jahreshitparade Top 10)
- Skripte: charts80-bau/hole_seite.py (lang titel ziel), suche.py (lang query)
- jahr_11_20.txt: Plätze 11-20 je Jahr (1980: 11-15 drin, Rest folgt)
- jahr_11_20.txt: 1980-1986 komplett (Top10 der WebSearch stimmt mit Wikipedia überein -> verlässlich). Offen 1987-1989
