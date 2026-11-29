# Fortschritt: Nr.-1-Wochen DE 2000-2026
Start: 29.11.2026
Ziel: arbeit/musik/daten/nr1-wochen-2000-2026.json
Bau-Ordner: arbeit/musik/nr1-wochen-2000-bau/
Vorbild: arbeit/musik/daten/nr1-wochen-1980-1999.json + arbeit/musik/nr1-wochen-bau/*.py (gleiches Format)

## Erledigt
- Fortschrittsdatei angelegt

## Nächster Schritt
- vorhandene Wikitexte 2000-2026 suchen (charts-2000er-2020er Bau), sonst de/en-Wikipedia holen
- Vorhandene Wikitexte genutzt: charts-2000er-2020er.json-bau/listen/de_nr1_2000..2026.json (de, 2026 Stand 29.11. früh, letzte Woche 2026-11-27), listen_en/en_nr1_2000..2026.txt (en)
- nr1-wochen-2000-bau/zeilen.py -> zeilen.json (556 de-Zeilen). Wochenbeginn: bis 31.10.2005 Montag, ab 04.11.2005 Freitag (de-Liste hat Tippfehler 2004-11-03 Mi, 2005-11-02 Mi)
- nr1-wochen-2000-bau/en_parse.py -> en_wochen.json (alle en-Wochen 2000-2026, "No release" markiert; 2011 ohne oc-Links, Tabelle nur 4 Spalten)
- Nächster Schritt: vergleich.py (de vs en je Woche), dann baue.py/schreibe.py/pruefe.py nach Muster nr1-wochen-bau
- raster.py (Mo 2000-01-03..2005-10-31, Fr 2005-11-04..2026-11-27 = 1405 Wochen), vergleich.py: de/en stimmen in allen Wochen überein (nur Schreibweisen); de-Lücke 2004-11-01 (Tippfehler Call on Me 03.11.) per en geschlossen; en-Ausreißer 2015-05-05 ignoriert
- 2026-Listen neu geholt (nr1-wochen-2000-bau/neu/): identisch mit gespeicherten -> letzte Woche 2026-11-27 (Last Christmas). offiziellecharts.de nicht erreichbar
- baue.py -> roh_ergebnis.json: 1405 Wochen, 428 neue Nr.1, 102 Rückkehrer, 6 Wochen ohne neue Ausgabe, 26 Jahres-Nr.1 (2000-2025) dreifach abgeglichen; 2026 Jahrescharts fehlen noch
- abgleich_lieder.py -> lied_ids.json (429/429 Lieder der charts-2000er-2020er.json zugeordnet; nur 3 erklärbare Abweichungen)
- Nächster Schritt: schreibe.py -> daten/nr1-wochen-2000-2026.json, pruefe.py
- ERGEBNIS: arbeit/musik/daten/nr1-wochen-2000-2026.json (504 KB) via nr1-wochen-2000-bau/schreibe.py; pruefe.py ok + python3 -m json.tool ok: 1405 Wochen (2000-01-03..2026-11-27), 0 Lücken, 0 doppelt, 428 neue Nr.1, 102 Rückkehrer, 6 ohne neue Ausgabe, 2 mit Hinweis, 1329 mit offiziellecharts-Wochenlink, lied_id je Woche, 26 Jahres-Nr.1 (2026 null)
- FERTIG, nur noch Bericht
