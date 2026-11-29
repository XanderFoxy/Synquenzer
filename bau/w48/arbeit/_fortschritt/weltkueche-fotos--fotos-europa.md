# Weltküche Fotos Europa – Fortschritt

Arbeitsordner Hilfsdateien: arbeit/weltkueche/_fotos_eu/ (Skripte, cache/ mit API-Antworten)
Ziel: arbeit/weltkueche/daten/fotos/europa.json

## Stand
- [x] Umfang: 72 Gerichte in App (app/k-europa.json, IDs), + 167 neue in daten/neu/{dach-west,nord-ost,sued-gb}.json (neue_gerichte) = 239
- Netz: nur en/de.wikipedia API erreichbar (commons, upload.wikimedia, wikidata, cs/fr gesperrt). en.wikipedia zeitweise 429 (geteilte IP) -> Backoff.
- IDs neue Gerichte: nach bau_app.py-Regel iso-slug(original) berechnet (Feld id_berechnet)

## Nächster Schritt
- liste.py -> gerichte.json bauen; holen.py mit Cache
- [x] 06:18 Schritt A/B/C fertig: _fotos_eu/{gerichte.json, artikel.json, artikel_bilder.json, bildinfo.json (1659 Dateien mit Lizenz/Beschreibung/Kategorien)}; Skripte liste.py api.py schritt_a/b/c.py kandidaten.py; API-Antworten in cache/
- Nächster Schritt: Kandidaten je Gericht zusammenfassen (uebersicht.py) und von Hand bewerten -> wahl.json
- [x] 06:35 Bewertung läuft: _fotos_eu/wahl.tsv (id, Dateiname-Teil | SUCHE, passt|Suchbegriffe, Rückfall). Gerichte 0–101 bewertet. uebersicht.py VON BIS N zeigt Kandidaten.
- Nächster Schritt: 102–238 bewerten, dann suche.py für SUCHE-Zeilen (de-API list=search srnamespace=6 findet Commons-Dateien), dann bauen.py -> daten/fotos/europa.json
- [x] 06:55 Alle 239 Gerichte erstbewertet in wahl.tsv (genau/SUCHE). Nächster Schritt: suche.py (de-API Dateisuche) für SUCHE-Zeilen -> suche.json, dann Kandidaten zeigen und entscheiden.
- [x] 07:10 Suchrunden fertig (suche.py, suche2.py q2.json -> extra.json; bildinfo.json ergänzt). Endentscheidungen für SUCHE-Zeilen in wahl2.tsv (überschreibt wahl.tsv). Nächster Schritt: bauen.py -> daten/fotos/europa.json, Prüfung.
- [x] 07:20 FERTIG: arbeit/weltkueche/daten/fotos/europa.json (239 Gerichte: 224 genau, 11 aehnlich, 4 keins; JSON geprüft). Bau: _fotos_eu/bauen.py (wahl.tsv + wahl2.tsv). Hinweis: API-Vorschau-URL ist die 960px-Stufe (Anzeige 640).
