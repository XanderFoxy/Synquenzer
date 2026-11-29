# Fortschritt: Um die Ecke – Buchlook prüfen
Arbeitsordner: scratchpad/arbeit/umdieecke/ (App: app/, Bau: bau-app/bau-c.py, Bausteine bau-app/c/, Tests pruefen/)
- [x] Gestartet, Vorgänger-Fortschritt gelesen (buchlook-bauen: FERTIG, ude-4)
- [ ] Tests laufen lassen (test-c, test-extra, test-alle-karten)
- [ ] Prüfpunkte: Hommage ohne Kopie, Werkzeuge 1 Tipp, Inhalte (410, Finger-weg ohne Schritte), Kontrast, Tippflächen, offline
- [ ] Fehler beheben (immer in bau-app/c/ bzw. bau-c.py, dann neu bauen)
- [x] Tests grün beim Start: node --check alle JS ok; test-c ALLES OK (3 Formate); test-extra ALLES OK; test-alle-karten 410×2 ok
- [x] Daten identisch mit Sicherung (diff -r leer); 410 Kniffe, 35 Finger-weg, alle ohne s; Render überspringt Schritte bei fw
- [x] Keine Marken/Buchtitel in UI-Dateien (nur paypal-Link im Fuß, vorher schon da, Test verlangt ihn)
- Auffällig: --leiste 62px, Leiste ist aber ~65px hoch (prüfen); SW registriert nur bei https (Offline-Test: manuell registrieren)
- [ ] Eigene Prüfung pruefen/pruef-d.cjs (Tippflächen breit, Kontrast, Verdeckung unten, Offline, Leiste auf allen Seiten)
- [x] pruef-d.cjs Lauf 1 (Log pruefen/pruef-d-1.log): Befund Kontrast Grün „geprüft“/„Sichere Alternative“ 4,16 < 4,5 → bau-app/c/stil-c.css --gut/--gruen #1e7f4f → #1a7346 (4,88). Tippflächen ok (nur 1 Fließtext-Link), Leiste überall im Bild, Fuß nicht verdeckt. Offline: Startfehler war Testfehler (Reload auf #/rechner) → Test korrigiert.
- [x] --leiste 62px → 66px (Leiste ist 65 px hoch)
- [ ] Neu bauen (python3 bau-app/bau-c.py) + alle Tests
- [x] Neu gebaut (bau-c.py, SW bleibt ude-4 – noch unveröffentlicht), node --check ok
- [x] pruef-d Lauf 2 (pruefen/pruef-d-2.log): ALLES OK (13 Seiten × 3 Formate + Offline)
- [x] test-c ALLES OK, test-extra ALLES OK, test-alle-karten 410×2 ALLES OK, Daten gleich
- [ ] Sichtprüfung Bilder (Grün), Bericht
