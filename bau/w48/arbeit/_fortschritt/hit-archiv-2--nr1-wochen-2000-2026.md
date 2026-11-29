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
