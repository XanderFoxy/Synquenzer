# Fortschritt: Autark musizieren – App bauen
Stand: 2026-11-29
- [x] Daten gesichtet (geraete 79, produkte 14 inkl. 7 einkaufskorb, wissen 12, powerbanks 8+2 PS, boxen 20)
- [ ] bau/daten.py: kopiert Daten minifiziert nach app/daten/, normalisiert Powerbank-Ports, Typen-Volt/Polarität
- [ ] App-Grundgerüst (index.html, app.css, app.js, speicher.js, sw.js, manifest, icons)
- [ ] Bereiche: setup (app.js), einkauf.js, rechner.js, boxen.js, signal.js, wissen.js (lazy import)
- [ ] Tests (node --check, Playwright 428x926, 926x428, 760x1000, offline)
Plan/Entscheidungen:
- Ordner: arbeit/autark/app/ (App), arbeit/autark/bau/ (Skripte, Tests)
- Link: #setup=id1,id2,...  optional :p / :m = selbst gemessen Mitte +/−; optional &box=boxid
- Tabs ohne Hash, Tab im Speicher; SW-Konvention wie elektronik (V, PRUEF, KERN, REST via bau/sw-liste.mjs)
Nächster Schritt: bau/daten.py schreiben
