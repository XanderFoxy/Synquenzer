# Fortschritt: Adversariale Prüfung Fanseiten (Garfield, ALF, 80er)
Arbeitsordner: arbeit/fanseiten/  · Prüf-Notizen: arbeit/fanseiten/pruefung/
## Stand
- [x] 1. Fakten-Stichprobe Garfield (24) -> pruefung/fakten-garfield.md (2 Berichtigungen noch NICHT in Daten eingetragen)
- [x] 1b. ALF (24) -> pruefung/fakten-alf.md (1 Berichtigung Freevee, noch NICHT eingetragen)
- [x] 1c. 80er (22) -> pruefung/fakten-80er.md (Baywatch-Ergänzung noch NICHT eingetragen)
- [x] 2. Urheberrecht/Bildlizenzen
- [x] 3. Links
- [ ] 4. UI (Playwright 3 Formate)
- [ ] 5. Baukasten/README
- [ ] Neu bauen + Bericht
## Nächster Schritt
Bildlizenzen prüfen (bilder in daten/*.json), dann Berichtigungen eintragen
- [x] Berichtigungen eingetragen: pruefung/berichtigungen.py (idempotent; patcht daten/*.json + Recherche-Quellen), Backup pruefung/vorher/
- [x] Links: 128 Wikipedia-Links geprüft -> 127 ok, 1 kaputt (Project:_ALF -> Project_ALF, behoben); 235 andere Hosts aus Sandbox gesperrt (000)
- [x] Bildlizenzen: 27 Fotos, Lizenz je Datei per API (bilder-info.json) bestätigt, Bildunterschrift zeigt Urheber+Lizenz(Link)+Commons
- offen: JustWatch-Slug-Links (/de/Serie/...) -> im Adapter auf Suche umstellen; dann Neubau + Playwright
- [x] adapter_achtziger.py: pruef_link() -> JustWatch-Direktlinks werden Suchlinks (titel vor „ – “)
- [x] Neubau 1 (nach Berichtigungen): garfield 1.0-6fdfc0b7, alf 1.0-87263a18, achtziger 1.0-f65de2a7; pruefe.js ALLES OK (Server: python3 -m http.server 8765 im Fanseiten-Ordner)
- nächster: eigene Gegenprüfung pruefung/gegenpruefung.js (Tippflächen inkl. Bildunterschrift/Quellenlisten, Foto-Ersatz, Safe-Area, Wusstest-Knopf, Fanseiten-Links)
