# Fortschritt: Steckbriefe Interpreten mit erstem Erfolg ab 2000
Start: 29.11.2026
Ziel: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/kuenstler-ab-2000.json
Bau: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/steckbriefe2000-bau/ (eigener Ordner)
Vorlage: steckbriefe-bau/ (bis 1979, fertig, Skripte s1..s6) und steckbriefe80-bau/ (1980-1999)

## Erledigt
- Fortschrittsdatei + Bauordner angelegt

## Nächster Schritt
- Skripte aus steckbriefe-bau/ sichten und für ab 2000 anpassen
- s1_interpreten.py -> interpreten.json: 411 kanonische Interpreten (erster Archiv-Titel ab 2000, aus allen charts-*.json; KANON-Tabelle für Bandnamen mit &/and; feat./with/vs./presents = Gast; Namen aus kuenstler-bis-1979/1980-1999 ausgeschlossen). Links aus charts-2000er-2020er.json-bau (lieder_basis, de/en_titel_je_lied) + charts-andere-bau/lieder_verkn.json
- Hilfsmodule kopiert: hole.py (Cache roh/), infobox.py, auswerten_hilfe.py, de_charts.py (Infobox Chartplatzierungen mit Einstiegsdatum + Charttabelle)
- Netz: de/en Wikipedia action=raw geht (200)
## Nächster Schritt
- s2_titel.py (de/en-Artikel je Interpret, Caches disko_de/disko_de2/de_art/en_art aus charts-2000er-2020er.json-bau)
- hole.py: Suche (rest.php) nur 2 Versuche (429-Drosselung), s2_titel.py läuft -> titel.json (Log s2.log), fortsetzbar (fertig-Flag)
- s3_fakten.py geschrieben (Charttabelle + Infobox Chartplatzierungen mit Einstiegsdatum, Personendaten, Infobox Band, en-Infobox, Kontext Castingshow/ESC/YouTube/TikTok, Liedartikel-Einstiege) -> fakten.json
## Nächster Schritt
- nach s2: titel_hand.json für Lücken, dann s3, dann s4_baue.py (eigene Fassung nach Vorlage steckbriefe-bau/s4_baue.py)
- (Fortsetzung nach Neustart) s2 FERTIG: titel.json 411 (406 de, 377 en). liste.txt = Name|erster Archivtitel. Falsche en-Treffer erkannt (ATC, Christian, Kasimir1441, Spadafora/Dee/Octavian, T-Low) -> titel_hand.json
- titel_hand.json + p1_titel_hand.py angewandt; s3_fakten.py läuft im Hintergrund (s3.log/s3.err) -> fakten.json
- Texte (Format wie steckbriefe80-bau/texte: name | art | früher als | erste Veröff. | vorher | Durchbruch) kommen nach texte/t01..t08.txt
- texte/t01-t03 geschrieben (21 Savage .. Kesha)
- texte/t04, t05 geschrieben (bis Rihanna)
- texte/t06, t07 geschrieben (bis Íñigo Quintero)
- s4_baue.py + fix.json + hilfen80.py geschrieben; erster Lauf: 411, geprüft 392, mit_datum 45 (zu wenig -> prüfen)
- titel_hand: Bastille (Band), Finch en=None; s3 neu gelaufen
- s4 verbessert (Anmerkung Charteinstieg, Archiv-Vorrang, Stil-Split, Herkunft-Klammern, unsicher ohne DE-Chart); Lauf 2: geprüft 397
- s4: Stil/Herkunft bereinigt (Lauf 4: geprüft 405, aus_wissen 6). Nächster Schritt: Gast-Kennzeichnung, Text-Check Nr.-1-Aussagen gegen Daten
- Gast-Filter, Hinweise aktualisiert, s5_textcheck.py (Nr.-1-Aussagen ok), s6_pruefe.py: 411, 0 Fehler, JSON ok -> daten/kuenstler-ab-2000.json (670 KB)
## FERTIG (29.11.)
- Ergebnis: arbeit/musik/daten/kuenstler-ab-2000.json (411 Interpreten, 405 geprüft, 6 aus_wissen, 45 mit Einstiegsdatum, 4 ohne DE-Chartbeleg, 52 schon vor 2000 erfolgreich, 127 offizielle Videolinks), JSON mit python3 geprüft (s6_pruefe.py: 0 Fehler)
- Bau neu: s4_baue.py (+ fix.json, hilfen80.py, texte/t01-t07.txt), s5_textcheck.py, s6_pruefe.py
- Offen: Einstiegsdaten nur, wo de-Wikipedia sie nennt; einige erste Hits nur mit Erscheinungsjahr (jahr_art); El Profesor ohne Herkunft
