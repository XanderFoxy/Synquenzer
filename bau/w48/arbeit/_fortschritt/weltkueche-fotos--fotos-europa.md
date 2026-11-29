# Weltküche Fotos Europa – Fortschritt

Arbeitsordner Hilfsdateien: arbeit/weltkueche/_fotos_eu/ (Skripte, cache/ mit API-Antworten)
Ziel: arbeit/weltkueche/daten/fotos/europa.json

## Stand
- [x] Umfang: 72 Gerichte in App (app/k-europa.json, IDs), + 167 neue in daten/neu/{dach-west,nord-ost,sued-gb}.json (neue_gerichte) = 239
- Netz: nur en/de.wikipedia API erreichbar (commons, upload.wikimedia, wikidata, cs/fr gesperrt). en.wikipedia zeitweise 429 (geteilte IP) -> Backoff.
- IDs neue Gerichte: nach bau_app.py-Regel iso-slug(original) berechnet (Feld id_berechnet)

## Nächster Schritt
- liste.py -> gerichte.json bauen; holen.py mit Cache
