# Weltküche Fotos – Asien (Recherche)
Ziel: arbeit/weltkueche/daten/fotos/asien.json
Arbeitsordner Werkzeug/Cache: arbeit/weltkueche/_fotos_as/ (Skripte von _fotos_eu übernommen und angepasst, cache/)
Quellen: daten/asien_ost_suedost.json (16 Länder, 24 Gerichte), daten/asien_sued_zentral.json (14 Länder, 22) + neu/asien-ost.json (62 neue) + neu/asien-sued-nahost.json nur Süd/Zentral-ISO (34 neue) = ca. 142
Netz (lt. Europa-Lauf): nur en/de.wikipedia API, Commons/upload gesperrt -> Bewertung über Beschreibung/Kategorien.
## Stand
- [x] 07:xx Bestand gelesen, Ordner angelegt
- [x] liste.py -> _fotos_as/gerichte.json (142 Gerichte, alle mit ID; neue: id_berechnet nach bau_app.py-Regel); ZUSATZ-Artikel in liste.py; kandidaten.py ALLG-Set (allgemeine Artikel)
- [~] schritt_a.py läuft (artikel.json), dann schritt_b.py (artikel_bilder.json), schritt_c.py (bildinfo.json)
## Nächster Schritt
Schritte A/B/C, dann uebersicht.py VON BIS -> Bewertung in wahl.tsv (id<TAB>Dateiname|SUCHE|KEINS<TAB>passt|Suchbegriffe<TAB>abweichung)
