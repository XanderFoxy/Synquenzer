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
## Stand 2 (Keyboard + Reparatur gelesen)
- Keyboard-Display-Angaben per Websuche bestätigt: 320x240 hinterleuchtet (soundprogramming), 10 LCD-Taster A-J je 5 links/rechts + 8 LCD-Drehregler unten (Handbuch), 4x C/LR14 Pufferzellen (Handbuch), 64 Stimmen, 61 Tasten. yamaha.com-PDF nicht erreichbar (Netz gesperrt).
- SICHERHEITSFEHLER gefunden (schwer): reparatur.json sicherheit[] (netz-aus "warten", elkos-entladen = Anleitung zum Entladen!, trenntrafo, eine-hand = Live-Messen, hochspannung-licht "nur ausgeschaltet anfassen", esd "falls an Netzspannung"),
  Bäume g2 (Sicherung innen am Netzteil), g4/g5/g6/g8, d4, d5, e-d-licht, s5, w2, w4, f3, e-t-scan = Messen im offenen eingesteckten Gerät; e-g-kurzschluss-primaer ("mit Trenntrafo am Netzteil arbeiten"), e-g-netzteil-intern, e-g-elkos, e-s-elkos (Netzteil-Elkos selbst tauschen);
  fehler elkos.loesung[0] (entladen), fehler hintergrundlicht (DIY Inverter stilllegen), werkzeug trenntrafo ("Netzteile im Betrieb messen");
  Fall Keyboard: Schritt 1 "einige Minuten warten, damit Elkos entladen", Schritt 6 Testen bei offenem Gehäuse; Schritt 3 "Inverter prüfen und ersetzen"; Kurzfall Synth Schritt 5 "Inverter abklemmen, nur für Geübte"; Kassettendeck Schritt 5 Versorgung im Betrieb messen.
- Plan: Patch-Skript bau/korrekturen.py (idempotent), angewendet auf daten/*.json + in daten_bauen.py; neuer gefahr-Typ "klein" in app.js gefahrBox; je Baum Ergebnis "e-*-netzgeraet" (Fachwerkstatt).
## Nächster Schritt
- cfg_*.py/Übungs-JS Rechnungen prüfen, dann korrekturen.py schreiben
## Stand 3 (Korrekturen angewendet)
- NEU bau/korrekturen.py (idempotent, geprüft: 2. Lauf gleiche md5). Angewendet auf daten/lehrplan.json, daten/teile/teil1-3.json, daten/reparatur.json, daten/fallbeispiele.json.
  Sicherungskopie der Originale: arbeit/elektronik/bau/pruef2/vorher/
- bau/daten_bauen.py ruft korrekturen.lehrplan/reparatur/faelle auf; App-Daten neu gebaut (OK 47 Lektionen). Bäume: 95 Knoten (5 neue "e-*-netzgeraet"), alle erreichbar, Quellen ok.
- Übungen gerechnet: Ohm-Aufgaben, Teiler, Leistung (AUF), LED, Regler, Draht (Materialwerte), MM-Simulator 7,3 mA – alles richtig.
## Nächster Schritt
- app.js: gefahrBox 'klein' + FINGERWEG Inverter-Text + VERSION 1.0.1; ueb-labor.js Ohm-Regler: außerhalb Bereich zurücksetzen statt klemmen; dann node --check, sw-liste.mjs, Tests
## Stand 4
- app.js: gefahrBox('klein') (Box "Nur bei Kleinspannung", bei Prüfknoten oben), Präfix im Text ausgeblendet; FINGERWEG Inverter -> Fachwerkstatt; VERSION 1.0.1; sw.js neu (node bau/sw-liste.mjs).
- ueb-labor.js Ohm-Regler: außerhalb Bereich -> Regler zurück auf letzten gültigen Wert (U=R×I stimmt immer), I=0 -> R unendlich -> zurück.
- Tests: test-loeser 69/69 OK; test-ansichten: 3 Größen, 95 Knoten, 57 Ergebnisse, offline Cache ew-1.0.1 ok, keine Konsolenfehler; NEU bau/test-pruefung.cjs (Inhalte+Ohm) FEHLER keine.
## Nächster Schritt
- letzter Testlauf (ansichten + pruefung + update), Bericht
## ABGESCHLOSSEN (Stand 5)
- Letzte Läufe: test-ansichten (3 Größen, 95 Knoten, offline ew-1.0.1-06d80cf203807133, keine Konsolenfehler), test-update (Banner + Neuladen ok), test-pruefung (keine Fehler), test-loeser 69/69.
- CCFL-Spannung per Suche bestätigt (Zünd ~1 kV+, Brenn mehrere 100 V).
- Bericht an Hauptsitzung übergeben. Nichts veröffentlicht, kein git.
