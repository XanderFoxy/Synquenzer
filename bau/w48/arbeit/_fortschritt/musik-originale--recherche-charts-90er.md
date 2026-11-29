# Fortschritt: musik-originale / Recherche Charts 1990er
Start: 29.11.2026 03:26 UTC
Ziel: scratchpad/arbeit/musik/daten/charts-1990er.json
Eigener Bauordner: scratchpad/arbeit/musik/charts90-mo-bau/

## Lage beim Start
- PARALLEL: Workflow "hit-archiv-jahrzehnte" arbeitet gleichzeitig am SELBEN Ziel (Fortschritt: _fortschritt/hit-archiv-jahrzehnte--recherche-charts-90er.md, Bau: arbeit/musik/charts-1990er.json-bau/). Dort fertig: lieder_basis.json (201 Lieder), nr1_alle.json, jahr_11_20.txt, de_art.json, en_art.json.
- Plan: deren fertige Zwischenstände NUR LESEN (Kopie in eigenen Ordner), nicht deren Dateien ändern. Doppelarbeit vermeiden: deren Endergebnis prüfen/ergänzen, falls es kommt; sonst selbst fertigstellen.

## Erledigt
- Fortschrittsdatei angelegt, eigener Bauordner angelegt

## Nächster Schritt
- Kopie der Zwischenstände, Tabelle aus Infoboxen bauen
- 03:33 kopie/ = Schnappschuss der Fremd-Zwischenstände (lieder_basis 201, de_art 117, en_art 112)
- tabelle.py -> tabelle.json / tabelle_kurz.txt (Infobox-Auszug je Lied; dei/eni)
- ergaenzung_uk_us.txt: 45 UK/US-Nr.-1 (90er) als Ergänzung
- en_raten.txt (156 Titel) -> art/en_raten.json (batch_hole läuft im Hintergrund, Log art/en_raten.log)
- WICHTIG Cover-Falle: bei vielen Liedern ist der verlinkte Artikel der des Originals (Without You, Killing Me Softly, Candle in the Wind, I Will Always Love You, Go West, Soleado, Hijo de la luna, Mambo No. 5, Nothing Compares 2 U, Tom's Diner, I Swear, Macarena, Con te partirò, Bailando, Flugzeuge im Bauch, Das Boot, Love Is All Around, Stand by Me, Please Don't Go, Can't Help Falling in Love, Knockin' on Heaven's Door, Living Next Door to Alice, Over the Rainbow) -> eigene Korrekturen in korrekturen.py
## Nächster Schritt
- korrekturen.py (Cover/Sonderfälle von Hand), dann Abgleich mit Fremd-Ergebnis bzw. eigener Bau
- texte/hg_A.json: Hintergrund 1-93 fertig
- texte/hg_B.json: Hintergrund 94-201 fertig; art/en_raten.json fertig (131 Titel)
- texte/hg_C.json: Hintergrund UK/US 45 fertig
- 03:42 waehle.py (Artikel+Infobox je Lied, Fassung des Hit-Interpreten) -> wahl.json/wahl_kurz.txt; zweite Raterunde art/en_raten3.json, art/de_raten.json laeuft; kopie/ ergänzt um de_kand/en_kand + Zuordnungen der Parallel-Arbeit
- overrides.py: V (Vorlagen/Cover), O (Erstveröff. von Hand), W (ohne Artikel)
- 03:53 Diskografie-Seiten (art/de_raten2.json) ausgewertet -> overrides.py ergänzt (Oli.P, Sisters, Erasure, Naidoo, Mayday, Krebs, Sampson, Kelly, 4 the Cause)
- 03:58 baue.py geschrieben (Ausgabe erst lokal charts-1990er.mo.json, dann Abgleich, dann Ziel)
- 04:05 alben/en_alben.json fertig (177); baue.py: Album-vor-Single, Künstler-Sammlung, Label-Kürzung, gleiche-Künstler-Vorlage
- 04:10 charts-1990er.mo.json gebaut: 246 Lieder (93 Nr.1, 108 Top20, 45 UK/US), 240 geprüft. Nächster Schritt: pruefe.py, Abgleich mit Parallel-Datei, dann nach daten/ kopieren
- 04:17 Feinschliff (Label der Single, Albumname aus Link-Text, DE-Chart erster Eintrag bei passender Infobox); pruefe.py ok
- 04:20 Parallel-Datei daten/charts-1990er.json (215 Lieder, 03:48) gesichert als kopie/fremd_charts-1990er.json; Abgleich läuft
- 04:30 Abgleich mit Parallel-Datei: 60 Abweichungen geprüft; Regeln verbessert (Chart-Eintrag nach Jahr, de-(Single)/(Album)-Daten, en-Charttabelle Germany)
- 04:36 ZIEL geschrieben: daten/charts-1990er.json (253 Lieder = 93 Nr.1 + 108 Top20 + 45 UK/US + 7 Eurodance aus Parallel-Recherche), pruefe.py ok. Parallel-Fassung (215) liegt als kopie/fremd_charts-1990er.json. Nächster Schritt: Bericht
- 04:40 FERTIG. Bericht an Aufrufer. Offene Punkte: Shop-Links nur Suchlinks; 13 DE-Höchstplätze offen; 17 Albumjahre aus Wissen
