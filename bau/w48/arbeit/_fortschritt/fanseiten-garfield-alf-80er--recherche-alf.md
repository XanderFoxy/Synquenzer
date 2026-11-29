# Fortschritt: Recherche ALF (alf.json)
Start: 2026-11-29
- [x] Wikipedia-Rohtexte (de/en) -> arbeit/fanseiten/notizen-alf/*.txt (u. a. de_alf, en_alf, en_char, en_game, en_game1, Personen)
- [x] Websuchen -> notizen-alf/websuche-notizen.md (Schedeen-Tod 14.06.2026 bestätigt, Zukunft: nichts Neues 2025/26, Streaming DE unsicher: RTL+/Kauf)
- [x] Bilder-Metadaten -> notizen-alf/bilder_roh.json (frei: Tommi Piper CC BY-SA 3.0, Anne Schedeen 2019 CC BY-SA 2.0, Bill Daily 2011 CC BY-SA 2.0, Paul Dooley CC BY-SA 2.0, Anne Meara 1975 PD, Josh Blake 1986 PD, Martin Sheen, Ed McMahon)
- Netz: NUR de/en.wikipedia.org per curl; commons/wikidata/andere Sprachen/justwatch/reddit/tvline blockiert. Wikipedia-API rate-limit -> sleep 3-60
- [ ] alf.json schreiben + prüfen (python json.load)
Nächster Schritt: alf.json per Generator notizen-alf/baue_alf.py schreiben (Teil 1: steckbrief..besetzung, Teil 2: Rest)
- [x] Episoden-Überblick, Presse-Belege Wright/Gregory, Bilder Alf (Mosel) -> websuche-notizen.md, info2.json
- [x] teil1.py (Q, steckbrief, zeitleiste, macher, besetzung, set_stimmung) geschrieben
