# Fortschritt: Elektronik-Werkstatt – Reparatur-Methodik (Recherche)
Ziel: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/elektronik/daten/reparatur.json
Teile: (1) Entscheidungsbäume (2) Typische Fehler 80er/90er (3) Ersatzteile/Nachbau (4) Werkzeug (5) Rechtliches

## Stand
- [x] Ordner + Fortschrittsdatei angelegt (Start, keine Vorarbeit vorhanden)
- [x] Quellen recherchiert -> daten/_quellen.md (WebFetch blockiert, nur WebSearch; reicht)
- [x] Baustein b0: daten/_bau/b0_quellen.py -> daten/_quellen.json (80 Quellen)
- [x] Teil 1: daten/_bau/b1_baeume.py -> daten/_teil1_baeume.json (7 Bäume)
- [ ] Teil 2 -> daten/_teil2.json
- [ ] Teil 3 -> daten/_teil3.json
- [ ] Teil 4+5 -> daten/_teil45.json
- [ ] Zusammenführen + python3-Prüfung -> reparatur.json

## Nächster Schritt
Teil 2 Fehlerbilder: daten/_bau/b2_fehler.py (ids muessen zu verweis-Feldern aus Teil 1 passen: elkos, kalte-loetstelle, eprom, display-nachruestung, hintergrundlicht, flachband, leitgummi, folientastatur, potis-schalter, floppy-emulator, pufferbatterie, auslaufende-batterie, repair-cafe(Teil3)).
Danach b3_ersatz.py, b4_werkzeug_recht.py, b9_zusammen.py (Pruefung Verweise+Quellen-ids).
