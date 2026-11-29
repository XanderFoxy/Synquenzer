# Fortschritt: Steckbriefe Interpreten mit erstem Erfolg 1980-1999
Start: 29.11.2026
Ziel: arbeit/musik/daten/kuenstler-1980-1999.json
Bau-Ordner: arbeit/musik/steckbriefe80-bau/ (eigener Ordner; steckbriefe-bau/ gehört dem Parallel-Auftrag bis 1979)

## Erledigt
- Fortschrittsdatei angelegt

## Nächster Schritt
- interpreten.py: Interpreten aus charts-1980er/1990er/andere (+ 1960er-1970er, 2000er-2020er nur zur Abgrenzung) -> erste Erscheinung 1980-1999
- steckbriefe80-bau/interpreten.py -> interpreten.json: 387 Acts (erstes Auftauchen in ALLEN Chartdateien 1980-1999; Duett-Credits getrennt, Gäste feat./with/vs. nur beteiligt). Ausgeschlossen (schon vor 1980 in Daten): ABBA, Streisand, Bee Gees, Blondie, Bonnie Tyler, Chubby Checker, Connie Francis, Bowie, Diana Ross, Elton John, France Gall, Oliver Onions, Rod Stewart, Thom Pace
- artist_titel.py -> titel_kand.json (Artist-Links aus Song-Infoboxen), en_auto.json (233) + en_manuell.json (154) -> en_titel.json/txt
- batch_hole.py en en_titel.txt en_art.json läuft (Log hole_en.log)
- Nächster Schritt: Infobox musical artist parsen (origin, years_active, genre, background), langlinks de -> de-Artikel holen; Diskografie-GER-Spalten für ersten DE-Hit
- en_art.json fertig (387 Artikel), en_parse.py -> en_info.json (origin, years, genre, background, ll de, GER-Singles via ger.py, disko_titel)
- ger.py = Wikitabellen-Parser für GER/DE-Spalte (Single-Tabellen), getestet (Haddaway, Culture Beat ok)
- daten_hits.py -> daten_hits.json (Hits je Act aus unseren Chartdateien)
- en-Titel-Korrekturen in en_titel.json (Erasure (duo), Koreana (band), Münchener Freiheit (band), Roland Kaiser (singer), Adiemus->Karl Jenkins ...)
- Kette im Hintergrund: en_titel2 -> en_art.json, de_titel.txt -> de_art.json, disko_titel.txt -> en_disko_roh.json (Logs hole_*.log, Ende = ALLES_FERTIG in hole_disko.log)
- datum_einstieg: Chartein-Datum (Erstnotierung) ist auf Wikipedia nicht belegt (offiziellecharts nicht erreichbar) -> null; bei Nr.1 stattdessen nr1_ab
- Nächster Schritt: Texte je Act (art, vorher, durchbruch, sicherheit) in Bausteinen texte_01.json ... (je ~50 Acts), dann baue.py
- texte/t01..t03.txt geschrieben (Acts 0-137)
- t04,t05 geschrieben (bis Act 229)
- t06 geschrieben (bis Act 275)
- t07 geschrieben (bis Act 321)
- t08 geschrieben (alle 387 Texte da). Nächster Schritt: de-Artikel (de_art.json) + Disko (en_disko_roh.json) auswerten -> erster DE-Hit; baue.py
- Fakten-Korrekturen in texte/ (Ace of Base, Aqua, Blur, Nino, Kate Yanai, Taylor Dayne, Setlur, Hardcastle, Zucchero, Adamski, 11 deutsche Kleinacts nach de-Artikeln). de_charts.py = Parser Infobox Chartplatzierungen ({{Charts|DE|Platz|Einstiegsdatum|Wochen}}) + Charttabelle. de_disko.json läuft (184 Unterseiten X/Diskografie), danach de_titel3.txt
- baue.py geschrieben, erster Lauf ok (387, 359 geprüft). Nächster Schritt: Ergebnisse prüfen, nach de_disko-Abruf erneut bauen
- de_disko.json fertig. Läuft: de_titel3 -> de_art3.json, disko_titel2 -> en_disko_roh.json (Zusatz). baue.py: ERSTER_FIX, HERKUNFT_FIX, en_disko_map.json, Produktions-/Gast-Tabellen ausgeschlossen
- Genres kanonisiert, jahr1-Fix (1970s), Fallbacks unsicher. Nächster Schritt: Endprüfung (JSON, Felder, Stichproben), Bericht
- ERGEBNIS: arbeit/musik/daten/kuenstler-1980-1999.json (baue.py), pruefe.py ok (1 Hinweis: Baddiel/Three Lions ohne DE-Beleg). Fußnoten-/Wiederveröffentlichungs-Hinweise ergänzt. FERTIG bis auf Bericht
- Endstand: 387 Interpreten, 379 geprüft, 8 aus_wissen, 47 mit Einstiegsdatum, 88 schon vor 1980 erfolgreich, 74 offizielle Videolinks. Bericht übergeben.
- Neustart-Lauf: Ergebnis erneut geprüft (JSON ok, pruefe.py 1 Hinweis), Bericht erneut übergeben.
