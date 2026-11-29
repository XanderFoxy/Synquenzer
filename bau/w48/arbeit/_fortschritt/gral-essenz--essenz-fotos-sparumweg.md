# Fortschritt: gral-essenz (Essenz, Fotos, Sparumweg)
Start: 2026-11-29
- [ ] Datenstruktur sichten
- [x] Datenstruktur gesichtet: 25 Bereiche (Dateien ohne ab18-*, erotik-ab18, buecher-index). Je Datei kategorien[].gral{produkt,preis_ca_eur,preis_hinweis,warum,links}, preis_leistung, geheimtipp.
  Übersicht: _fortschritt/gral-essenz-uebersicht.txt
- Netz: en.wikipedia.org/w/api.php geht (aber 429 Ratenlimit -> Sammelabfragen, titles=A|B|..., Pausen). commons.wikimedia.org und geizhals.de vom Proxy gesperrt.
- Nächster Schritt: je Bereich Produkt wählen (Baustein _fortschritt/gral-essenz-wahl.json), dann Wikipedia-Sammelabfrage.
- [x] Wahl je Bereich: _fortschritt/gral-essenz-wahl.json (bereich -> kategorie-id), 25 Bereiche
- [x] Wiki-Sammelabfragen: _fortschritt/essenz-wiki/q1.json (pageimages), q2.json (Bildlisten); Skript essenz-wiki/wiki.py (Backoff bei 429)
  Kandidaten-Dateien: Leatherman Wave 060407 115706.jpg, Grimm 1812 cover, Sapiens png, William-Strang 1001, Garmin Forerunner 970.jpg, Canon EOS R50 (52694437103).jpg, Lavazza 0002782 m.jpg, Sukajan 02, D-Ticket VBN, Pixel 10a svg, AirPods Pro 3 with case, IPhone 1st Gen.svg, Meta Quest 3 display unit, 1Password screenshot
  Ohne Foto (null): RC-505, Launchkey, Ableton, Bryson, Atomic Habits, Schwanitz, Planet Erde II, CeraVe(Logo), Ninja, Duck.ai, vhs
- Nächster Schritt: imageinfo+extmetadata (q3.json), dann Preise/Sparumwege per WebSearch
- [x] Fotos geprüft (q3.json) -> Baustein _fortschritt/gral-essenz-fotos.json (13 Bereiche mit Foto, Rest null). Lavazza-Bild = alte Werbung -> null.
- Nächster Schritt: Preise/Sparumwege (WebSearch) -> Baustein gral-essenz-spar.json
- [x] Spar-Recherche fertig: _fortschritt/gral-essenz-spar-notizen.md (Ableton Edu = 50 %, D-Ticket Job 44,10 €, RC-505 Thomann 499/459, AirPods ~199, iPhone 17 919, Quest 3 599,99, Wave+ ab 127, Lavazza-Aktionen, CeraVe 14,39/16,85, Duck.ai Abo, 1Password, iPhone 16 849)
- WICHTIG: _essenz.json darf KEINEN Schlüssel "kategorien" haben (bau_app.py würde es als Bereich lesen) -> Liste unter "bereiche".
- Nächster Schritt: Bau-Skript _fortschritt/essenz-teil1.py (Bereiche 1-13) und essenz-teil2.py (14-25), dann essenz-zusammen.py -> daten/_essenz.json
- [x] Baustein essenz-teil1.py fertig (13 Bereiche: alltag-werkzeug .. genuss), lauffähig geprüft
- Nächster Schritt: essenz-teil2.py (gesundheit, gratis-werkzeuge, kueche, mode-individuell, musik-hardware, musik-software, spartipps, sprachen-gratis, technik, umdenker-musik, umdenker-technik, vr-ar)
- [x] Baustein essenz-teil2.py fertig (12 Bereiche), lauffähig
- Nächster Schritt: essenz-zusammen.py -> arbeit/gral/daten/_essenz.json, JSON prüfen, bau_app.py-Verträglichkeit prüfen (kein "kategorien")
- [x] FERTIG: arbeit/gral/daten/_essenz.json (25 Bereiche, 13 mit freiem Foto, 69 KB), mit python3 geprüft; erzeugt von _fortschritt/essenz-zusammen.py (wiederholbar). bau_app.py NICHT ausgeführt (Recherche-Auftrag); Datei hat kein "kategorien" -> bau_app überspringt sie mit Warnung.
- Offen: Bücher/Film ohne Foto haben hersteller_foto_link null (kein Hersteller); Preise teils aus Gral-Daten (nicht live); Sukajan ohne belegten Spar-Umweg.
