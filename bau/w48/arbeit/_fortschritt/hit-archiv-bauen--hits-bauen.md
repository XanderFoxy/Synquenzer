# Fortschritt Hit-Archiv (hits)
Stand: Start 29.11.2026
## Erledigt
- Daten gesichtet (5 Quelldateien; jedes Lied hat kaufen[0].art=original; Felder je Datei verschieden -> Normalisierung in bau.py)
## Entscheidungen
- Filter "nur Originale" = ohne Coverversionen (vorlage/original_aufnahme), weil jede Karte eine Original-Stufe hat
- Kauf-Leiter: 1. Kauf-Eintrag = Stufe Original, weitere original/naechstes_original = Stufe 2, compilation = Stufe 3
- Disclaimer-Saetze (Suchlink nicht geprueft) aus den Hinweisen entfernen, einmal global zeigen
- Keine Markennamen in Oberflaeche (Shop/Video/Quelle neutral benennen)
- Dubletten: Schluessel Titel+Erst-Interpret normalisiert; Primaer = Jahrzehnt-Dateien, andere.json ergaenzt; Lied in jedem Jahrzehnt seiner Chartjahre
## Naechster Schritt
- hits-bau/bau.py schreiben -> hits/daten/{1960..2020}.json + suche.json
