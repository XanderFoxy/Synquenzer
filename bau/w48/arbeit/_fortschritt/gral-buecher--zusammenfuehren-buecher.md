# Fortschritt: gral-buecher / zusammenfuehren-buecher
Start 2026-11-29. Schritt 0: Struktur der 6 buecher-*.json lesen.
## Schritt 1 (erledigt): Struktur + Dubletten gefunden
- 6 Dateien, 102 Kategorien, 329 Hauptplätze (gral/fach_standardwerk/preis_leistung/geheimtipp) + Alternativen. Liste: arbeit/gral/notizen/zusammen/liste.txt
- Kollisionen Hauptplatz<->Hauptplatz zwischen Dateien (5):
  1 Kommer Souverän investieren: praxis/geld-finanzen gral <-> sachbuch-bestseller/geld-anlegen gral
  2 Largo Babyjahre: praxis/erziehung gral <-> sachbuch-bestseller/kinder-erziehung gral
  3 Gombrich Kurze Weltgeschichte: geist/geschichte-welt preis_leistung <-> sachbuch/weltgeschichte-kurz gral
  4 Haffner Anmerkungen zu Hitler: geist/geschichte-deutschland geheimtipp <-> sachbuch/zeitgeschichte-ns gral
  5 Sacks Mann/Hut: geist/psychologie geheimtipp <-> natur-technik/gehirn-denken gral
- Viele Hauptplatz<->Alternative-Doppelungen: diese bekommen Verweis-Feld "siehe" in alternativen.
Nächster Schritt: Kollisionen auflösen (Patch-Skript notizen/zusammen/patch_dubletten.py)
## Entscheidungen Dubletten (Schritt 2, geplant)
- Kommer bleibt gral in sachbuch/geld-anlegen. praxis/geld-finanzen gral := Tenhagen "Das Finanztip-Buch" (aus sachbuch geheimtipp verschoben). sachbuch/geld-anlegen geheimtipp := Martin Weber "Genial einfach investieren" (aus praxis geheimtipp). praxis geheimtipp := Kommer "Souverän investieren vor und im Ruhestand" (bisher alt) – Titel prüfen.
- Largo bleibt gral in sachbuch/kinder-erziehung. praxis/erziehung gral := Juul (aus PL hochgestuft); PL := kostenloses Angebot (kindergesundheit-info.de, prüfen) ; Largo alt+siehe.
- Gombrich bleibt sachbuch gral. geist/geschichte-welt PL := Harari Taschenbuch gebraucht/Bibliothek.
- Haffner bleibt sachbuch gral. geist/geschichte-deutschland GT := Hagen Schulze "Kleine deutsche Geschichte".
- Sacks bleibt natur-technik gral. geist/psychologie GT := Gigerenzer "Bauchentscheidungen" (oder Cialdini, falls nicht belegbar).
- WebSearch-Budget ist AUFGEBRAUCHT (Test 1. Aufruf). Nur direkte Abrufe (Wikipedia-Artikel per curl/WebFetch) möglich.
## Schritt 3 (laufend): Stichproben per Wikipedia-API (Skript notizen/zusammen/wikiholen.py, Rohtexte in notizen/zusammen/wiki/)
- gemeinfrei-Liste: notizen/zusammen/gemeinfrei.txt
### Stichproben-Befunde (Wikipedia-Rohtexte)
- KORR Anna Karenina: Moser-Übersetzung Reclam um 1900 (nicht 1920), Moser 1853–1918 -> gemeinfrei ok
- KORR Largo Babyjahre: Carlsen 1993 (Untertitel 'Die frühkindliche Entwicklung aus biologischer Sicht'), Piper-TB 2017 ISBN 978-3-492-30684-3; Preis 26 vs 15 vereinheitlichen (~17)
- KORR Kommer: 7. Aufl. 2025 Untertitel 'Ein Investmentbuch für fortgeschrittene Privatanleger' ISBN 978-3-593-52064-3; Dt. Finanzbuchpreis 2016; 'Souverän investieren für Einsteiger' 3. Aufl. 2024; 'vor und im Ruhestand' Campus 2020 ISBN 978-3-593-51245-7
- KORR Traum der roten Kammer: Schwarz 2007 (Kap. 1–80), Woesler 2. Aufl. 2009 komplett; Qualität Kap. 81–120 kritisiert
- KORR Carson: dt. 1963 (Bertelsmann-Gruppe), Biederstein 1964, dtv 1968, Beck ab 1976 Vorwort Theo Löbsack (nicht Radkau); Beck 2022 Vorwort Jill Lepore
- KORR Levi Periodisches System: Plackmeyer Aufbau 1979, Hanser 1987; Royal Institution 2006 bestätigt
- KORR GTD: dt. 'Wie ich die Dinge geregelt kriege', Piper 2007
- KORR Erdsee erste Trilogie Nölle: 587 S. (DNB)
- OK: Gombrich 1935/DuMont 2011, Frankl 1946, Huston Smith 1958/91, Salih 1966/Lenos 1998, Márquez/Ploetz 2017, Rulfo/Frenk 1958/Ploetz 2008, Tolkien/Carroux 1969/70, Kuhn 1962/Suhrkamp 1967, Hawking/Kober 1988, Apelt 1845–1932, Ewiger Brunnen 1955/2023, Lilli Lehmann †1929/Aldrich, Lorenz 1949, Mariama Bâ 1979, Sobel Berlin Verlag 1996
- Für Ersatz: Juul 'Dit kompetente barn' 1996, dt. Rowohlt 1997, Neuübersetzung 2009 (rororo); Schulze 'Kleine deutsche Geschichte' Beck 1996, ISBN 3-406-40999-7, Bestseller 125.000; Gigerenzer 'Bauchentscheidungen' C. Bertelsmann 2007 ISBN 978-3-570-00937-6, Wissenschaftsbuch d. J. 2007 + Wirtschaftsbuchpreis 2007; Pantheon 2021
## Plan geändert (Kommer): Option P = Kommer bleibt gral in PRAXIS/geld-finanzen; sachbuch/geld-anlegen gral := Tenhagen Finanztip-Buch (Berlin 2017, ISBN 978-3-430-20231-2, aus eigenem Geheimtipp hochgestuft); sachbuch geheimtipp := Kommer 'Souverän investieren für Einsteiger' (3. Aufl. Campus 2024, ISBN 978-3-593-51868-8). Keine Kette über Dateien.
- Originale gesichert: notizen/zusammen/original/
- Patch-Skripte: notizen/zusammen/p1_dubletten.py, p2_korrekturen.py, p3_streitpunkte.py, p4_verweise.py, lauf.py (alle idempotent, arbeiten auf daten/buecher-*.json)
- ERLEDIGT: p1_dubletten.py (5 Kollisionen), p2_korrekturen.py (Anna K., Roter Kammer, Carson, Levi, GTD, Erdsee) geschrieben. Nächster: p3_streitpunkte.py, p4_verweise.py, lauf.py, dann index.
- ERLEDIGT (Lauf ok): python3 notizen/zusammen/lauf.py -> daten/buecher-*.json neu geschrieben. Log: notizen/zusammen/lauf-log.txt. 52 streitpunkte (8x belegt->teilweise), 49 siehe-Verweise, 0 Hauptplatz-Doppelungen.
- Nächster Schritt: Prüfskript (pruef.py) + Index-Bau (index_bau.py -> daten/buecher-index.json)
- ERLEDIGT: pruef.py (notizen/zusammen/pruef.py) -> 0 Fehler (null-Preise bei Njáls saga + Mahabharata bewusst erlaubt; withouthotair nur http). zeno/soundonsound auf https (in p2).
- Nächster: index_bau.py. start_auswahl geplant: Odyssee, Politeia, Hamlet, Don Quijote, Faust I, Darwin, 1001 Nacht, Proceß, 1984, Smith, Frankl, Kommer.
- ERLEDIGT: index_bau.py -> daten/buecher-index.json (33 KB; 6 Bereiche, 12 start_auswahl, 45 gemeinfrei_kostenlos). pruef.py: 0 Fehler. Darwin: Carus-PDF als sicher gemeinfreier Zweitlink.
- Reihenfolge zum Neubau: python3 notizen/zusammen/lauf.py && python3 notizen/zusammen/index_bau.py && python3 notizen/zusammen/pruef.py
- Rest: Endkontrolle der geänderten Kategorien, Bericht.
## FERTIG (Schritt 4 erledigt). Zahlen: 102 Kategorien, 329 Hauptplätze, 377 Alternativen (49 Verweise), ~630 verschiedene Titel. Bericht an Aufrufer abgegeben.
