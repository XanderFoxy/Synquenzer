# Fortschritt: ALF aufwerten (Wusstest-du-Titel, Fakten prüfen, eigener Look)
Start: 2026-11-29
- [x] 1 Bestandsaufnahme: Wusstest-Einträge haben NIE titel (kern zeigt nur "Wusstest du?"+Text). garfield 44 (Karten haben Titel), alf 32 (zeitleiste 9 + kurioses 8 Karten OHNE Titel),
      achtziger 68 (Titel = Serienname als Präfix), bimbambino 18 (kurioses 11 ohne Titel). satz() schneidet bei "27. Juni", "James M.", "Bros." falsch ab.
      Melmac-Karte (alf theorien-5 "Warum explodierte Melmac?") Text beginnt mit "Laut englischer Wikipedia..." -> ohne Titel kontextlos.
- Netz: nur WebFetch/WebSearch brauchbar (curl wikipedia 429, commons/upload gesperrt). WebFetch en.wikipedia ALF ok.
- [ ] 2 Generator: Titelpflicht für Wusstest-du (Plan: fs_hilfe.wusstest_aufbereiten(norm) in baue.py nach normalisiere; kern.js zeigt Bereich-Chip, h3 Titel, Text, Quelle-Link)
- [ ] 3 ALF-Fakten prüfen (30 Aussagen) -> Datei notizen-alf/pruefung-2911.md
- [ ] 4 ALF-Look (SVG-Bühne, Kachelsymbole, Bild-ansehen-Knopf, Commons-Fotos)
- [ ] 5 Neubau aller Ordner, node --check, Playwright 3 Formate
Nächster Schritt: 3 Faktenprüfung (lokale Wikipedia-Texte in notizen-alf/*.txt greppen)
