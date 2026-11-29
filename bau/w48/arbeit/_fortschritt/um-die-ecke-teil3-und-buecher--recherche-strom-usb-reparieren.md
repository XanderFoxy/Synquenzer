# Fortschritt: Recherche Strom/USB/Reparieren (Um die Ecke)
Ziel: daten/strom-usb-reparieren.json (~30 Kniffe), Format wie daten/kueche.json (bereich, stand, hinweis, felder, zaehlung, kniffe[unterthema...], unterthemen[]). ID-Präfix "su-".
Bausteine: arbeit/umdieecke/bau-strom/ (quellen-notizen.md, teilN.py -> teilN.json, zusammen.py)
## Erledigt
- Format gelesen (kueche.json)
## Nächster Schritt
- Recherche läuft: Reparaturbonus, RaR, Balkon, PD, Flug erledigt (Notizen in bau-strom/quellen-notizen.md). Offen: Solar, Kurbel/BBK, Dynamo, Auto, Powerstation, Repair-Café, iFixit, Ökodesign Handy, Batterie-VO, Balkon Mietrecht/Notstrom, Li-Akku Entsorgung, USB-C 5,1k, Mythen
- 29.11. Recherche zu ~80 % (siehe quellen-notizen.md). Noch offen: Freie-Energie-Mythos, Auto-12V, Hohlstecker-Polarität, Effektgeräte 9V, iFixit, USB-Tester, GaN, Ersatzteil Haushaltsgeräte. Dann Bau: bau-strom/teil1.py (USB/Powerbank), teil2.py (ohne Steckdose/Balkon), teil3.py (Reparieren/Recht/Finger weg), zusammen.py
- Baustein bau-strom/h.py + teil1.py -> teil1.json (11 Kniffe usb_strom) FERTIG. Nächster: teil2.py (powerbank, ohne_steckdose, balkon), teil3.py (reparieren, rechte, finger_weg), zusammen.py
- (Neustart erkannt) Plan teil2: unterthemen ohne_steckdose (su-laufzeit PFLICHT, da teil1 darauf verweist; powerstation, solar, kurbelradio/BBK, dynamo, auto-12v, flugzeug, aggregat finger_weg) + balkon (800W/MaStR, miete/schuko, mythos stromausfall). teil3: reparieren (repair-cafe, anleitungen, bonus, ersatzteile, label), rechte (recht-reparatur, akku-tausch/Batterie-VO), finger_weg (akku öffnen, netzspannung, einspeisen, freie-energie mythos, entsorgen vorsicht). siehe_auch -> dasselbe-billiger db24, db26, db28, db34. Vor teil3: Reparaturbonus-Stand 2026 per WebSearch nachprüfen.
- Reparaturbonus/Einspeisen/Kondensator-Quellen nachrecherchiert (quellen-notizen.md Ende). Nächster: teil2.py schreiben.
- teil2.py -> teil2.json FERTIG (11 Kniffe: 8 ohne_steckdose inkl. su-laufzeit + su-fw-aggregat, 3 balkon). Nächster: teil3.py (reparieren, rechte, finger_weg), dann zusammen.py
- teil3.py -> teil3.json (12 Kniffe: 4 reparieren, 3 rechte, 5 finger_weg) + teil3-sa.json (sichere_alternative) FERTIG. Nächster: zusammen.py (unterthemen, zaehlung, denkweise, siehe_auch db24/db26/db28/db34, finger_weg_ids, SA für su-fw-aggregat), dann prüfen.
- FERTIG 29.11.: zusammen.py -> arbeit/umdieecke/daten/strom-usb-reparieren.json (34 Kniffe, 31 geprüft, 3 aus_wissen, 8 vorsicht, 5 finger_weg, 2 Mythen; 6 Unterthemen; denkweise, siehe_auch db24/26/28/34, finger_weg_ids, sichere_alternative). JSON geprüft (json.tool + Asserts: Pflichtfelder, Marken, keine Netzspannungs-/Akku-Öffnen-Schritte). Offen: Berlin-/Bayern-Bonus unklar (markiert).
