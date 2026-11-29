# Fortschritt: bohlen-alphaville / fanseiten-pruefen
Start 2026-11-29. Prüfordner: F/pruefung/fanseiten-pruefen/ (F = scratchpad/arbeit/fanseiten)
## Erledigt
- (1) Stichprobe 40 gezogen: F/pruefung/fanseiten-pruefen/stichprobe.py -> stichprobe.json (14 Bohlen-Disko, 16 Bohlen-Prod, 10 Alphaville)
- Netz: curl Wikipedia 429 (Rate-Limit), discogs/offiziellecharts per curl vom Proxy gesperrt -> WebFetch/WebSearch + roh-Cache (recherche-*/roh/*.wiki) nutzen
## Nächster Schritt
- Stichproben gegen roh-Wikitext + WebFetch (Discogs/offiziellecharts) prüfen, Ergebnisse in F/pruefung/fanseiten-pruefen/befunde.md
- (2) charteintrag.py (Parser) + vergleich_prod.py -> 8 Jahresfehler, 1 unsicher (befunde.md)
- (3) Bohlen Disko/Leben geprüft (befunde.md). Nächster: Alphaville-Stichproben 31-40, dann Termine
- (4) Bohlen-Termine 2027 per Suche bestätigt (Berlin/Oberhausen/München/Hamburg/Magdeburg; Duisburg nur Presse = B)
- (5) berichtige.py angewendet (8 Jahre, Touché unsicher, Album-Hinweise klarer, Spandau 31.08.2019, '30'-Anmerkung). Backup: F/pruefung/fanseiten-pruefen/vorher/. Nächster: Alphaville-Zeitleiste kurz prüfen, dann bauen + pruefe.js
- (6) adapter_bohlen.py: Plakette 'unsicher' (gelb) für sicherheit=unsicher (Backup vorher/). Touché typ 'unklar…'. musik_daten.py + baue.py . bohlen -> Fassung 1.0-30237b16, 829 KB, JS ok. Alphaville-Daten unverändert (kein Neubau nötig).
- Rechtliches: 0 Fotos, 0 Cover, keine Liedtexte/langen Zitate; Markennamen nur als Hallennamen (Uber Eats Music Hall, GETEC, O2, Avicii, Quarterback) – belassen (Ortsnamen).
- Alphaville-Termine per Suche bestätigt (Monheim 04.12.26, Prag 30.01.27, Mainz 15.06.27, Königstein 04.07.27, Walbeck 20.08.27, Straßburg, Hannover); offizielle Seite alphaville.earth nicht erreichbar.
## Nächster Schritt: Server starten, pruefe.js alle 6, Bericht
- (7) pruefe.js alle 6: ALLES OK (F/pruefung/fanseiten-pruefen/pruef-lauf.txt, Bilder F/prueffotos-pruefen). FERTIG – nur noch Bericht.
