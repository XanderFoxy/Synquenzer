# Fortschritt: Recherche Charts 2000–2026 (Original-Finder)
Start: 29.11.2026
Ziel: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/charts-2000er-2020er.json
Bausteine: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/charts-2000er-2020er.json-bau/
Vorlage: Pipeline aus arbeit/musik/charts-1990er.json-bau (hole_seite.py, batch_hole.py, wtparse.py, finde_artikel.py kopiert; resolve/baue_json dort als Muster)
Bereich: je Jahr 2000–2026 Nr.-1-Singles DE + Jahres-Top-10 DE

## Erledigt
- Ordner angelegt, Skripte kopiert

## Nächster Schritt
- listen/de_nr1_2000..2026.json holen (Liste der Nummer-eins-Hits in Deutschland (JJJJ))
- listen/de_nr1_2000..2026.json geholt (2026 per action=raw, API gab 429). 2026: keine Jahreshitparade (noch nicht erschienen)
- parse_listen.py -> nr1_alle.json (430 Nr.-1-Singles inkl. 1 aus 1999), jahr_top10.json (2000-2025 je 10)
- baue_basis.py -> lieder_basis.json: 511 Lieder (430 Nr.1 + 81 nur Top10). Fix: 2012 Pl.5 Reckoning Song (Interpret-Fehler in Wikipedia-Liste)
- de_titel_1.txt -> de_art.json (batch_hole.py läuft, Log de_art.log)
