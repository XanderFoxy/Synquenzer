# Fortschritt: elektronik-werkstatt / fallbeispiel-keyboard
Ziel: arbeit/elektronik/daten/fallbeispiele.json (Hauptfall Arranger-Keyboard 90er, Display durch Besenstiel zerstört; + 3 Kurzfälle)
Rohnotizen: arbeit/elektronik/daten/fallbeispiele_roh/

## Stand
- [x] Recherche Hauptfall (Notizen: arbeit/elektronik/daten/fallbeispiele_roh/notizen_psr8000.md; WebFetch/curl blockiert außer Wikipedia, nur WebSearch)
- [ ] (alt) Recherche Hauptfall (Baujahr, Display, Anschluss, Teilenummer, Ersatz, Schwestermodelle, Adapter, typ. Fehler, Foren, Dienste DE)
- [x] 3 Kurzfälle recherchiert (fallbeispiele_roh/notizen_kurzfaelle.md: Korg 01/W Display, Kassettendeck, NES 72-Pin)
- [x] JSON geschrieben + geprüft: _bau/f9_zusammen.py -> daten/fallbeispiele.json (60 KB; 4 Fälle, 24 Plan-Schritte, 8 Zusatzfehler Hauptfall, 13 offene Fragen, 74 Quellen; Verweise auf reparatur.json, Quellen-ids, Status, Marken in Oberfläche, Emoji, json.tool OK)
- [ ] Bericht

## Notizen

Nächster Schritt: 3 Kurzfälle recherchieren (Synth-Display z.B. Korg M1/Roland D-50, Kassettendeck ohne Ton, NES 72-Pin-Wackelkontakt), dann JSON-Baustein schreiben.
Nächster Schritt: Baustein _bau/f1_fallbeispiele.py schreiben -> daten/fallbeispiele.json, mit python3 prüfen (Verweise auf reparatur.json-ids baeume/fehler/sicherheit).
- Baustein-Plan: _bau/f0_quellen.py (Quellen) -> _f0.json; _bau/f1_hauptfall.py -> _f1.json; _bau/f2_kurzfaelle.py -> _f2.json; _bau/f9_zusammen.py -> fallbeispiele.json
- [x] f0: _bau/f0_quellen.py -> daten/_f0_quellen.json (75 Quellen; gemeinsame ids mit reparatur.json identisch)
- [x] f1: _bau/f1_hauptfall.py -> daten/_f1_hauptfall.json
- [x] f2: _bau/f2_kurzfaelle.py -> daten/_f2_kurzfaelle.json (3 Kurzfälle)

## Nächster Schritt
FERTIG. Nur noch Bericht. Neu bauen: python3 -I daten/_bau/f0_quellen.py, f1_hauptfall.py, f2_kurzfaelle.py, dann f9_zusammen.py
