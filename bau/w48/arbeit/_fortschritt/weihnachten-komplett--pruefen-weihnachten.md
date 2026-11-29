# Prüfrunde Weihnachts-App
Start: 29.11.2026, Ordner arbeit/weihnachten-app/
## Erledigt
- Gedichte-Autoren geprüft: alle > 70 J. tot (jüngster Hardy †1928, Rilke †1926) – ok
- Emoji-Scan aller Dateien: keine
- Animationen: alle @keyframes/transitions nur transform/opacity; Schnee pausiert (body.pausiert, visibilitychange) – ok
- Safe-Areas: env(safe-area-inset-*) in style.css – ok
- FIX: "Am iPhone" -> "Am Handy" in _bau/b-teile/03-lieder.js, bereiche.js neu gebaut (bereiche-bauen.sh)
## Offen / nächster Schritt
- FIX geplant: Quellen-Beschriftung neutral (KFC in Japan, coca-colacompany.com) in app.js quellenHtml
- Prüfskript _bau/pruef-runde.js: Startgewicht, Tippflächen, tote Links/Knöpfe, Konsole, 428x926/926x428/760x1000
- VEROEFFENTLICHEN.txt, Versionen hochzählen (wz-3, ?v=3, VERSION '3')
## Stand 2 (nach Prüfskript-Lauf 1: 121 ok / 19 Fehler)
- Prüfskript: _bau/pruef-runde.js (Ergebnis _bau/pruef-runde-ergebnis.txt, Bilder _bau/bilder-pruef/), Detail: _bau/pruef-detail.js
- Messwert Start: 196 KB roh / 131 KB gezippt, 7 Dateien, keine Bereichsdaten -> ok
- Kranz 29.11.=1, 06.12.=2, 13.12.=3, 20.12.=4 -> ok
- FIXES gemacht: app.js quellenHtml neutral (KFC/coca-cola), Kerzen-Trefferfläche 80->96 (war 43 px), style.css .inhalt minmax(0,1fr) (Gedichte ragten 21 px raus), .quellen a min-height 44 + gap 0, .rund-knopf flex:none, .bilder figure>a min-height 44; bereiche.css .zl-quelle min-height 44
- "toter Knopf" Zeitleiste-Punkt 336 = springt zur schon offenen Karte, kein Fehler
- Nächster Schritt: Lauf 2, Prüfbilder ansehen, Versionen auf 3, VEROEFFENTLICHEN.txt
## Stand 3 – FERTIG
- Lauf 2: 139 ok, 1 "Fehler" = Fehlalarm (Zeitleisten-Punkt 336 springt zur schon offenen Karte; pruef-punkt.js bestätigt: springt zurück 1400->0)
- Alter Test _bau/test.js: 89 ok, 0 Fehler (Ergebnis _bau/test-ergebnis-pruefrunde.txt)
- Versionen: sw.js wz-3, ?v=3 (index.html, sw.js), app.js VERSION '3'
- Kommentar mit Namen aus b-teile entfernt, bereiche.js neu gebaut; fonts/LIZENZ.txt neutral
- VEROEFFENTLICHEN.txt: 29 Dateien, ~915 KB, vollständig abgeglichen, alle (außer sw.js/LIZENZ) im SW
- Bericht abgegeben
