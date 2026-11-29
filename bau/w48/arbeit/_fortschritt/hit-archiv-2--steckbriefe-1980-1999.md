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
