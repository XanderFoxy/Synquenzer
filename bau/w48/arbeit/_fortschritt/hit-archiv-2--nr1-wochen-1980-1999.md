# Fortschritt: Nr.-1-Wochen DE 1980-1999
Start: 29.11.2026
Ziel: arbeit/musik/daten/nr1-wochen-1980-1999.json
Bau-Ordner: arbeit/musik/nr1-wochen-bau/

## Erledigt
- Vorhandene Wikitexte gefunden: arbeit/musik/charts80-bau/listen/de_nr1_1980..1989.json, arbeit/musik/charts-1990er.json-bau/listen/de_nr1_1990..1999.json (de.wikipedia, Nr.-1-Zeilen mit Chartein/Chartaus)
- Netz: curl nur *.wikipedia.org (laut 80er-Notizen)

## Nächster Schritt
- parse.py: Zeilen parsen, Wochentage prüfen, Wochen 1980-1999 aufspannen, jahres_nr1 aus Jahreshitparade/vorhandenen Daten
- en-Wochenlisten (List of number-one hits of YYYY (Germany)) nach nr1-wochen-bau/en_listen/ geholt; zeilen.json = 241 de-Zeilen (zeilen.py)
- en_parse.py -> nr1-wochen-bau/en_wochen.json: alle Montage 1980-1999 aus en-Listen (Rowspan-Parser), "No release"-Wochen markiert (keine_ausgabe), 1992+ mit offiziellecharts-Wochenlink (oc)
- Nächster Schritt: vergleich.py (de-Wochen aus Chartein/Chartaus je Montag vs en_wochen), Abweichungen listen
- Abgleich de vs en: 1043 Montage 1980-01-07..1999-12-27, keine Lücken. Echte Abweichung nur 1984-02-20/27 (de-Liste: Jenseits bis 02-26, Only You 02-27; en+de-Artikel Relax '6 Wochen 24.2.-5.4.' + chartsurfer: Only You 02-20, Relax ab 02-27) -> en-Fassung nehmen, unsicher markieren. 1980-04-07/14 Peter Kent: Liste 1 Woche, Artikel 2 Wochen -> Hinweis. offiziellecharts.de nicht erreichbar (ENOTFOUND)
- baue.py -> nr1-wochen-bau/roh_ergebnis.json (1043 Wochen, 203 neue Nr.1, 18 Rückkehrer, 20 Jahres-Nr.1 dreifach abgeglichen: de-Jahreshitparaden, en-Dagger, charts-1980er/1990er.json). Nächster Schritt: schreibe.py (Schreibweisen je Lied vereinheitlichen, Kopfdaten, Prüfungen) -> daten/nr1-wochen-1980-1999.json
- ERGEBNIS: arbeit/musik/daten/nr1-wochen-1980-1999.json (297 KB) via nr1-wochen-bau/schreibe.py; Prüfung pruefe.py ok: 1043 Wochen (1980-01-07..1999-12-27), 0 Lücken, 0 doppelt, 203 neue Nr.1, 18 Rückkehrer, 15 Wochen ohne neue Ausgabe, 3 unsicher, 20 Jahres-Nr.1
- FERTIG, nur noch Bericht
