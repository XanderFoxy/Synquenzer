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
- jahr_11_20.txt komplett 1980-1989. 1989: Wikipedia-Top10 fehlte Swing the Mood (Jahr 7) -> korrigiert in baue_basis.py
- nr1_alle.json (parse_nr1.py): 113 Nr.-1-Zeilen; lieder_basis.json (baue_basis.py): 218 Lieder (112 Nr.1 + 106 nur Top 20)
- Nächster Schritt: batch-Abruf de-Artikel (Inhalt+langlinks en) -> de_art/, dann en-Artikel -> en_art/; Infobox parsen
- de_art.json: 127 de-Artikel (Infobox Song: Veröffentlichung/Label/Album; Charts DEU-S Höchstplatz/Wochen), 118 mit en-Langlink
- infobox.py: Parser en_info/de_info/de_charts
- ergaenzung_uk_us.txt: 39 UK/US-Nr.-1 als Ergänzung (mit en-Titel)
- Suche per API zu langsam (429) -> Titel raten im Batch: de_raten.txt -> de_raten.json (läuft)
- Nächster Schritt: en-Artikel batch (en_art.json), dann tabelle bauen, Hintergrund-Texte in Bausteinen (texte_*.json)
- de_raten.json fertig: 47 weitere de-Artikel; 42 Lieder ohne de-Artikel. de_intros.json (intro.py) = erste Sätze je Lied
- ACHTUNG Cover: bei manchen Liedern ist der de-Artikel der des Originals (You Can't Hurry Love, Venus, Caravan of Love, The Twist, Always on My Mind, Looking for Freedom, In the Army Now, Only You, Whenever You Need Somebody, Girl You Know It's True, Wonderful World) -> Infobox-Daten dort = Original, nicht Hit-Fassung. Manuell setzen.
- en_titel.txt (358 Titel/Ratetitel) -> en_art.json (läuft, langsam wegen 429)
- Plan: tabelle.json (baue_tabelle.py) -> kompakt ausgeben -> je ~40 Lieder Datensätze von Hand in texte_A.py, texte_B.py ... (erst, album, hintergrund, sicherheit)
- texte_A.txt fertig (1-56)
- texte_B.txt fertig (57-112)
- en_art.json fertig (358), tabelle.json gebaut (257 Lieder inkl. 39 Ergänzungen; 26 ohne de/en-Artikel)
- texte_C.txt (113-170), texte_D.txt (171-218) fertig; Alben-Abruf en_alben.txt -> en_alben.json läuft
- texte_E.txt (219-257) fertig -> alle 257 Datensätze in texte_A..E.txt
- alben_info.json (Albumjahre aus en-Albumartikeln), Abgleich gemacht: 89 François=1989, 113 D.I.S.C.O.=1980, 139 Trio: Da Da Da nicht auf Original-LP 1981 -> album null
- Nächster Schritt: baue_json.py schreiben (Overrides: Labels 1,2,5,15,24,30,48,57,85,96,98,99,104,105,109,110,112; en-Ausschluss 13) -> daten/charts-1980er.json, mit python3 prüfen
- ERGEBNIS geschrieben: arbeit/musik/daten/charts-1980er.json (257 Lieder, 200 geprüft = 77.8 %, 57 aus_wissen; 457 KB), gebaut mit charts80-bau/baue_json.py; Prüfungen ok (json.load, Felder, Enums)
- Höchstplatz zusätzlich aus en-Charttabellen ({{Single chart|West Germany}}); 29 Lieder ohne Höchstplatz (markiert)
- Nur noch: Abschlussbericht
- FERTIG, Bericht übergeben
