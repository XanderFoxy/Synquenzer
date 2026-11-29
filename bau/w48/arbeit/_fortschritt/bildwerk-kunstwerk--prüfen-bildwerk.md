# Prüfen Bildwerk 0.8–0.9

- [03:3x] Start, keine Vorarbeit vorhanden. Nächster Schritt: Plan + Bau-Berichte lesen.
- [x] Basis gelesen (Plan, Bau-Berichte A/B, masken.js teilHaut, labor.js kunst*). Rückschritt-Tests laufen im Hintergrund → bw-test/pruef10/ober.log, labor.log
- Nächster Schritt: Prüf-Harness bw-test/pruef10/pruef-abnahme.js (10 eigene Testbilder + Haut-Referenz) schreiben
- [x] szenen.js (10 eigene Testbilder + Referenzmasken) + vorschau.js/montage.js; Bilder angesehen: brauchbar
- Nächster Schritt: pruef-abnahme.js (Messungen) schreiben und laufen lassen
- [x] pruef-abnahme.js + messen.js laufen (Porträt 58 s): Clipping nie höher (alle 17 Ops). AUFFÄLLIG: highkey Tonwert-Umkehr 13,9 ‰, Regler +2 EV Umkehr 37 ‰, Low-Key Aura +9,5 Stufen, Haare im Low-Key ×0,33, Schärfe-Tipp nur fein ×1,09 (Haare ×1,13), Überschwinger Kunst 63 %/Schärfe 26 % (Metrik prüfen), Hintergrund −2EV Saum 49 Stufen (weiche Maskenkante). Haut ohne Modell nur Gesicht 0,23 (Arme 0,02!) – mit Tipp/Modell 0,98
- Nächster Schritt: 1:1-Ausschnitte ansehen (ausschnitt.js), Ursachen der Umkehr finden
- [x] Sicherung 0.9.0 → scratchpad/.sicherung/foto-vor-pruef10/; Arbeitskopie für Fixes: scratchpad/arbeit/foto-p10 (Harness: BW_WURZEL=…, BW_AUS=…)
- Befund Low-Key: Kurve punktweise → Rauschen/Haut-Textur ×1,23, Haare ×0,33 (zerdrückt); High-Key Haut-Textur ×0,65. Plan: Key-Kurve aus kantenerhaltender Basis (karte.a = b2) als Licht-Gewinn → Textur bleibt
- [x] Lauf 1 (Ausgangslage 0.9.0) fertig: pruef-abnahme.json, lauf1.log, bilder/. Clipping nie höher (nur Rundung 1→1 Stufe in Nacht). BEFUND: Gegenlicht/Schnee: Kunstwerk DUNKELT das Motiv ab (50→30) – Ursache motivKarte: eHell/eMo aus Gesichts-Ellipse inkl. Himmel (kleines Gesicht) → Anker falsch, Volumen drückt Gesicht runter. Schärfe: sichtbarer heller Saum an harten Kanten (Gegenlicht). Landschaft Kunst Umkehr 25‰ (prüfen)
- Fix in foto-p10: Key-Kurve liest G1 (feinstes Band) statt Pixel → Low-Key Haut-Rauschen ×1,23→×0,90
- [05:12 Neustart] Gefunden (nicht notiert gewesen): foto-p10/labor.js hat zusätzlich 0.9.1 Aufhell-Licht (stil.fuell, lk.z, modus 0) für Gegenlicht + motivKarte Gesichts-Kern FK (eHell aus Kern, eMo gekappt). p10-kunst.json 04:05 = Messung danach. Nächster Schritt: p10-kunst.json auswerten, dann weiter mit Schärfe-Saum, highkey-Umkehr, Haut ohne Modell.
