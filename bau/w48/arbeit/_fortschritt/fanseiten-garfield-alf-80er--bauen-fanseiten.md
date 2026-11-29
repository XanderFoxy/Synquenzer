# Fortschritt: Fanseiten bauen (Garfield, ALF, 80er)
Arbeitsordner: arbeit/fanseiten/
## Stand
- [ ] 1. Datenstruktur analysiert
- [ ] 2. Kern (kern/) gebaut
- [ ] 3. Bau-Skript (baue.py) -> garfield/ alf/ achtziger/
- [ ] 4. Bilder lokal
- [ ] 5. Tests
## Nächster Schritt
Datenstruktur analysieren
## Erkenntnisse (02:xx)
- upload.wikimedia.org + thumb.wikimedia.org + commons.wikimedia.org: Proxy 403 -> Bilder NICHT lokal holbar. Plan: Laufzeit-Link (upload.../thumb/.../500px-), Fallback thumb.wikimedia.org, dann gezeichneter Platzhalter. Bau nimmt lokale Datei, falls bilder-lokal/<id>.jpg da ist.
- bau-werkzeug/bilder-info.json = Maße+Thumb-URLs (über en.wikipedia API, ok)
- Architektur: Rohdaten -> adapter_*.py -> Normformat "fanseite-1" -> baue.py kopiert kern/ + thema -> garfield/ alf/ achtziger/
- [x] bau-werkzeug/fs_hilfe.py, normalisiere.py, adapter_garfield.py fertig (FEHLT-Prüfung: 0 echte Lücken). Ausgabe normiert/garfield.json
- nächster: adapter_alf.py, adapter_achtziger.py, dann kern/
