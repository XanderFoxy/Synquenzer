# Fortschritt: Recherche Garfield (Fanseiten)
Start: 29.11.2026
Ziel: arbeit/fanseiten/daten/garfield.json
Notizen-Bausteine: arbeit/fanseiten/recherche-garfield/*.md (je Thema)

## Erledigt
- Ordner angelegt

## Nächster Schritt
- Websuche: Grunddaten (Wikipedia en/de), Ehapa-Hefte, Spiele (Pixowl), Macher, Fan-Theorien, Bilder (Commons)
- 01-grunddaten.md (en/de-wiki Kerndaten), 02-bilder.md (12 freie Bilder mit Lizenz) gespeichert
- Netz: commons/upload.wikimedia/apps.apple/gamesbeat/reddit NICHT erreichbar per WebFetch; en.wikipedia API (imageinfo) geht -> Lizenzinfos darüber
- 03-deutschland.md gespeichert (Bavaria 9/86-8/90, Ehapa 9/90-12/94; Grund Ende unbelegt)
- 04-spiele.md gespeichert (Liste + Survival of the Fattest = Camping-Fressspiel)
- 05-figuren-medien.md gespeichert (Figuren mit Debüts, Stimmen, Webkultur, Serie 2026, Film-Fortsetzung, Escape from Monday)
- 06-theorien-kurioses.md gespeichert
- 07-buecher-merch.md gespeichert
- 08-tv-film.md gespeichert
- 09-produktion.md gespeichert
- Recherche weitgehend fertig (Notizen 01-09). GoComics-Archiv seit 01.04.2025 nur 14 Tage gratis (Premium für alte Strips) -> in JSON vermerken.
## Nächster Schritt
- JSON bauen: Teil-Dateien arbeit/fanseiten/recherche-garfield/teil-*.json, dann bau-garfield-json.py zusammenführen -> daten/garfield.json, mit python3 prüfen
- teil-1.json fertig (meta, steckbrief, zeitleiste 31, macher 11, entstehung_strip)
- teil-2.json fertig (figuren 19, comics inkl. Archiv-Links, deutschland)
- teil-3.json fertig (tv_film 13, spiele 19 + Hinweis/Bestenliste, buecher 13)
- teil-4.json fertig (theorien 19, kurioses 14, sammeln, zukunft 5). Nächster Schritt: bau-garfield-json.py (bilder, quellen, unsicher) + Prüfung
## FERTIG (29.11.2026)
- daten/garfield.json gebaut + geprüft (python3 json.load ok; ~105 KB; 31 Zeitleiste, 11 Macher, 19 Figuren, 13 TV/Film, 19 Spiele, 13 Bücher, 19 Theorien, 14 Kurioses, 16 Bilder, 101 Quellen, 15 Unsicher)
- Neu bauen: python3 -I arbeit/fanseiten/recherche-garfield/bau-garfield-json.py (liest teil-1..4.json)
- Nur noch: Bericht an Hauptsitzung
