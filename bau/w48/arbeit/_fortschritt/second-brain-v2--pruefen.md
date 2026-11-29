# second-brain-v2 -- pruefen (29.11.2026)
## Stand
- [ ] (1) Vollstaendigkeit / Zuordnungstabelle
- [ ] (2) Links
- [ ] (3) Frontmatter
- [ ] (4) Datenschutz-grep
- [ ] (5) Wurzel-Einstieg
- [ ] (6) Zip
## Notizen
- Start: Fortschrittsdatei angelegt, v2 hat 81 Dateien.
- Plan + 3 Umbau-Fortschritte gelesen. FEHLT in v2 laut Plan: 10-projekte/{_moc,the-wall-fertig,weihnachtssong,apps-logik-pruefen,alltag-ordnen,zweites-gehirn-v2}.md,
  20-bereiche/entwicklung/{_moc,ziele,potenzial}.md, 99-system/{pflege,widersprueche,datenschutz-pruefung}.md, 90-archiv/sb1/wissen-verweis.md
  (40-quellen und 90-archiv/sb1-Fortschritt: laut Auftrag ausgenommen)
- Werkzeuge: $S/sb2-pruef-werkzeug/
- nachtrag.py: ziele, potenzial, widersprueche, datenschutz-pruefung, wissen-verweis geschrieben
- ERLEDIGT von Hand: 10-projekte/{_moc + 5}, entwicklung/_moc, 99-system/pflege.md, skripte/{lint.sh,buendel.sh}
- Nächster Schritt: index/README/log Links auf 40-quellen, 90-archiv/sb1-Notizen, 80-buendel, _PLAN reparieren (nicht im Paket), dann lint.sh laufen lassen
- ERLEDIGT (2) Links: index/README/log/neuigkeiten/offene-fragen repariert (40-quellen, sb1-Notizen, Bündel, Plan = "nur lokal, nicht im Paket"); lint.sh: 0 Funde
- Nächster Schritt: YAML-Prüfung mit Parser, Vollständigkeit Zeilenabgleich alt->neu, Namens-Abgleich gegen _quellen
- ERLEDIGT (3) Frontmatter: fm.py (PyYAML) 93 Dateien gültig (nur _PLAN status=entwurf, nicht im Paket)
- ERLEDIGT (1) Vollständigkeit: voll.py 3159 Zeilen, 145 nicht wörtlich = Umbauten (README->ueber-mich, FUER-KI->AGENTS, INHALT->index, Pfad-Umschreibungen); Stichproben DDG, TripAdvisor, Einordnungs-Fragen gefunden
- Nächster Schritt: (4) Datenschutz-grep inkl. Namen aus _quellen
