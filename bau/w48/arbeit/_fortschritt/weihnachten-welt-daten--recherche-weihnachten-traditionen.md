# Fortschritt: Weihnachten-Welt – Recherche Traditionen (nur Daten, nichts bauen)
Start: 29.11.2026
Ziel: /…/scratchpad/arbeit/musik/daten/weihnachten-welt.json ({ursprung, laender, was_dazugehoert, quellen})
Bausteine (Zwischenstände): /…/scratchpad/arbeit/musik/weihnachten-welt-bausteine/ (ursprung.json, laender-*.json, dazu.json)

## Erledigt
- Fortschrittsdatei angelegt, Bausteinordner angelegt
- Baustein ursprung.json fertig (9 Themen: Baum, Kranz, Kalender, Christkind, Nikolaus/Santa inkl. Coca-Cola-Mythos, Markt, Stille Nacht, Krippe, 25.12.) – arbeit/musik/weihnachten-welt-bausteine/ursprung.json
- Hinweis: evangelisch.de per WebFetch gesperrt, WebSearch geht

- laender-1.json fertig (11: DE AT CH GB IE FR IT ES NL PT DK), laender-2.json fertig (9: SE NO FI IS PL CZ RU UA GR) – in arbeit/musik/weihnachten-welt-bausteine/
- URL-Prüfung per curl (Wikipedia-Seiten 200) in urlcheck.txt/urls2.txt/urls3.txt; es.wikipedia, argentina.travel, evangelisch.de per Fetch nicht erreichbar
- laender-3.json fertig (14: US CA MX VE CO BR AR ET EG PH JP KR IN AU) → zusammen 34 Länder
- dazu.json fertig (21 Themen)

- ZUSAMMENGEFÜHRT: arbeit/musik/daten/weihnachten-welt.json (9 Ursprünge, 34 Länder, 21 Was-dazugehört, 197 Quellen, Adventssonntage 2026–2028), python3-geprüft (Pflichtfelder, ISO eindeutig, 3–5 Sätze, keine Markennamen außer Feld nur_intern)
- Skript: arbeit/musik/weihnachten-welt-bausteine/zusammenfuehren.py (Wikipedia-Weiterleitungen → kanonische URLs aus canon.tsv)

## Nächster Schritt
- FERTIG. Nur noch Bericht an Hauptsitzung.
