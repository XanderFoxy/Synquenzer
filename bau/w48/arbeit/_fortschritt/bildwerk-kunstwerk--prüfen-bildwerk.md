# Prüfen Bildwerk 0.8–0.9

- [03:3x] Start, keine Vorarbeit vorhanden. Nächster Schritt: Plan + Bau-Berichte lesen.
- [x] Basis gelesen (Plan, Bau-Berichte A/B, masken.js teilHaut, labor.js kunst*). Rückschritt-Tests laufen im Hintergrund → bw-test/pruef10/ober.log, labor.log
- Nächster Schritt: Prüf-Harness bw-test/pruef10/pruef-abnahme.js (10 eigene Testbilder + Haut-Referenz) schreiben
- [x] szenen.js (10 eigene Testbilder + Referenzmasken) + vorschau.js/montage.js; Bilder angesehen: brauchbar
- Nächster Schritt: pruef-abnahme.js (Messungen) schreiben und laufen lassen
- [x] pruef-abnahme.js + messen.js laufen (Porträt 58 s): Clipping nie höher (alle 17 Ops). AUFFÄLLIG: highkey Tonwert-Umkehr 13,9 ‰, Regler +2 EV Umkehr 37 ‰, Low-Key Aura +9,5 Stufen, Haare im Low-Key ×0,33, Schärfe-Tipp nur fein ×1,09 (Haare ×1,13), Überschwinger Kunst 63 %/Schärfe 26 % (Metrik prüfen), Hintergrund −2EV Saum 49 Stufen (weiche Maskenkante). Haut ohne Modell nur Gesicht 0,23 (Arme 0,02!) – mit Tipp/Modell 0,98
- Nächster Schritt: 1:1-Ausschnitte ansehen (ausschnitt.js), Ursachen der Umkehr finden
