# Fortschritt: Autark musizieren – App bauen
Stand: 2026-11-29
- [x] Daten gesichtet (geraete 79, produkte 14 inkl. 7 einkaufskorb, wissen 12, powerbanks 8+2 PS, boxen 20)
- [x] bau/daten.py: kopiert Daten minifiziert nach app/daten/ (geraete 58 KB, produkte 20, powerbanks 30, boxen 44, wissen 8.5), Ports normalisiert (ports_app), Typen v/pol
- [x] app/logik.js (reine Logik: Hash, Polarität, Kabel, Warnungen, Produkt-Prüfung, ASIN, Powerbank-Zuordnung) + bau/test-logik.mjs: alles OK
- [ ] App-Grundgerüst (index.html, app.css, app.js, speicher.js, sw.js, manifest, icons)
- [ ] Bereiche: setup (app.js), einkauf.js, rechner.js, boxen.js, signal.js, wissen.js (lazy import)
- [ ] Tests (node --check, Playwright 428x926, 926x428, 760x1000, offline)
Plan/Entscheidungen:
- Ordner: arbeit/autark/app/ (App), arbeit/autark/bau/ (Skripte, Tests)
- Link: #setup=id1,id2,...  optional :p / :m = selbst gemessen Mitte +/−; optional &box=boxid
- Tabs ohne Hash, Tab im Speicher; SW-Konvention wie elektronik (V, PRUEF, KERN, REST via bau/sw-liste.mjs)
- [x] speicher.js, symbole.js, index.html, app.css, app.js (Setup, Teilen, Polaritäts-Check, SW-Anmeldung) geschrieben, node --check ok
- [x] Schnelltest Setup ok (bau/test-kurz.cjs, Server: python3 -m http.server 8791 im app-Ordner), keine Konsolenfehler
- [x] einkauf.js, rechner.js geschrieben (node --check ok)
- [x] boxen.js, signal.js, wissen.js, sw.js (am-1.0.0, bau/sw-liste.mjs), manifest, icon.svg + PNGs (bau/icons.cjs) – alles node --check ok
- [x] Volltest bau/test-voll.cjs: ALLES OK in 428x926, 926x428, 760x1000 (Kabel, Warnungen, #setup-Link, Messung im Link, Einkauf 7/7, unbekannte ASIN, Rechner, Anker-737-Falle, Boxen-Filter, Signal, offline, 44 px, keine Konsolenfehler)
- [x] Prüfbilder angesehen; behoben: Quer-Leiste unter dem Kopf, nur neue Karte animiert (kein scale), Filterleiste nicht klebend, SVG-Schrift größer, Kopf-Teilen-Knopf verdrahtet, eigenes Setup bei fremdem Link zurückholbar, Sichern bei pagehide
- [x] Zusatztest bau/test-kurz.cjs ALLES OK; Volltest erneut ALLES OK; Start lokal 152 ms, 163 KB unkomprimiert in 8 Dateien
Nächster Schritt: Bericht (8 Zeilen + Bitte prüfen). FERTIG bis auf Bericht.
Beispiel-Link: https://autark-musik.pages.dev/#setup=rodecaster-pro-2,yamaha-ag06-mk1,tc-helicon-perform-vk,korg-microkorg-2002,kodamo-essencefm,yamaha-reface-dx,roland-gaia-sh01,korg-microarranger
Entscheidung: Amazon-Suchlinks NICHT anzeigen (Regel: nur /dp/ASIN) – stattdessen Suchbegriff zum Kopieren.
