# Fortschritt: elektronik-werkstatt -- werkstatt-pruefen (adversariale Prüfung)
Start: 2026-11-29. Arbeitsordner: arbeit/elektronik/. App-Daten werden mit `python3 -I bau/daten_bauen.py` aus daten/*.json gebaut
(lehrplan.json stammt aus daten/teile/teil1-5.json via werkzeug/zusammenfuehren.py) -> Korrekturen in daten/*.json UND teile/*.json.
## Erledigt
- Lesbarer Auszug aller 47 Lektionen: arbeit/elektronik/bau/pruef2/lektionen.txt (komplett gelesen)
- Lehrplan fachlich gelesen: Rechnungen alle richtig (Ohm, Leistung, Reihe, LED, Regler, Farbcode, SMD, 104).
## Gefundene Korrekturen (noch NICHT angewendet)
- L12: "230 V sind ein Mittelwert (Effektivwert)" -> Effektivwert ist quadratischer Mittelwert, umformulieren
- L20: "Schaltregler ... werden kaum warm" -> "deutlich weniger warm"
- L25: Sicherung tauschen: nur von außen zugänglicher Halter; innen auf Netzteilplatine = Fachwerkstatt
- L15: "lassen Gleichspannung nicht dauerhaft durch" -> Gleichstrom
- L12/L30: DC-Zeichen = gerade Linie, oft mit gestrichelter Linie darunter
## Nächster Schritt
- fallbeispiele.json (Keyboard-Display-Angaben) + reparatur.json lesen, dann cfg_*.py / Übungs-JS rechnen prüfen
