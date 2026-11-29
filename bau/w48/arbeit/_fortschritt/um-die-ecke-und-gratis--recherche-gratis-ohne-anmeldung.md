# Fortschritt: Recherche „Kostenlos – sofort nutzbar" (Heiliger Gral)
Ziel: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/gral/daten/gratis-werkzeuge.json
Format wie musik-software.json/apps.json: {bereich, stand, hinweise[], kategorien:[{id,name,warum_wichtig,gral,preis_leistung,geheimtipp,alternativen,worauf_achten,vermeiden,quellen,sicherheit,neu_pruefen}]}
Je Werkzeug Pflichtfelder: login_noetig, kostenlos_umfang, wasserzeichen, werbung, datenschutz_hinweis, plattform, link, zuletzt_geprueft (+ produkt, hersteller, preis_ca_eur 0, preis_hinweis, warum, einzigartig, links)
Bausteine: .../arbeit/gral/daten/_gratis-bausteine/kNN-<id>.json (je Kategorie eine Datei), Zusammenbau: _gratis-bausteine/bau.py

## Stand
- [ ] Recherche & Bausteine (21 Kategorien geplant): bilder-erzeugen, bild-bearbeiten, hochskalieren, video-schneiden, video-ki, lippensync, untertitel, sprachausgabe, musik-ki, stems, audio-reinigen, uebersetzen, chat, pdf, praesentation, logo-grafik, dateien-senden, bildschirmaufnahme, fotos-restaurieren, sprachen-lernen, dateien-umwandeln
- [ ] Zusammenbau + JSON-Prüfung
## Erledigte Kategorien
k01 bilder-erzeugen, k02 bild-bearbeiten, k03 hochskalieren (Bausteine geschrieben, bau.py prüft ok). Notizen für video-schneiden, video-ki, lippensync, untertitel, sprachausgabe stehen in _gratis-bausteine/notizen.md (recherchiert, Baustein noch offen).
## Nächster Schritt
k04 video-schneiden, k05 video-ki, k06 lippensync, k07 untertitel, k08 sprachausgabe aus notizen.md schreiben; dann recherchieren: musik-ki, stems, audio-reinigen, uebersetzen, chat, pdf, praesentation, logo, dateien-senden, bildschirmaufnahme, fotos-restaurieren, sprachen, dateien-umwandeln. Zusammenbau: python3 _gratis-bausteine/bau.py
