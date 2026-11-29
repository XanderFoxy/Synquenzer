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
- [x] adapter_alf.py, adapter_achtziger.py fertig (FEHLT 0). normiert/*.json werden von normalisiere.py erzeugt.
- Plan Kern: index.html mit Start-JSON inline; daten/<bereich>.json lazy; Hash-Routen #/start #/b/<id>[/<anker>][?g=&v=&h=] #/suche #/merken
- nächster: kern/kern.css, kern/kern.js, kern/sw-vorlage.js, themen/*.json, bau-werkzeug/baue.py
- [x] kern/kern.css, kern/kern.js, kern/sw-vorlage.js; themen/*.json + themen/zeichne.py (-> *-buehne.svg, *-icon.svg); bau-werkzeug/icons.js, baue.py
- [x] Erster Bau ok: python3 -I bau-werkzeug/baue.py <F>  -> garfield/ alf/ achtziger/
- nächster: Playwright-Prüfung (bau-werkzeug/pruefe.js), Feinschliff
- [x] bau-werkzeug/pruefe.js läuft (Server: python3 -m http.server 8765 im Fanseiten-Ordner; node pruefe.js http://127.0.0.1:8765/ prueffotos). Stand 03:50: ALLES OK (alle 3 Themen, 3 Formate, Offline ok)
- nächster: Prüfbilder ansehen, Optik-Feinschliff, PNG-Icons verkleinern
- [x] Feinschliff 04:0x: breite Bühnen-SVGs (viewBox 800, xMaxYMid slice) für quer, Tigerstreifen neu, Icons per ImageMagick verkleinert (4–29 KB), Jahrzehnt-Knöpfe "70er", 80er "68 Serien", Spiel-Status als Plakette + Filtergruppe f
- nächster: hole_bilder.py (für Hauptsitzung), LIESMICH.md (Baukasten-Anleitung), Abschlussprüfung
- [x] FERTIG 04:1x: hole_bilder.py, LIESMICH.md, Suche-Ausschnitt an Wortgrenze. Endprüfung ALLES OK. Nur noch Bericht.
