# Fortschritt: Koran 1.5 Navigation prüfen (nur lesen, Plan schreiben)
- [x] 1 Code gelesen (app.js Router route() Z.302, Stapel Z.193, Weg/wegSprung Z.1527, zeigeThema Z.994, zeigeThemen Z.974, Suche Z.1143, Klick-Verteiler Z.1590)
  Befunde aus Code: Vers-Chips im Dossier (.verse-chips a.chip) sind KEIN wegSprung (nur a.vref im Fließtext) -> kein "Zurück zu"-Knopf;
  Dossier-Inhaltschips nur 5 Sektionen (Abschnitte/Tabellen/...), kein Abschnitts-TOC, nichts klebt; Themen-Liste 20 lange Karten ohne Index;
  diskussion-Text in schwein.json nennt "Xander" (Oberfläche!).
- Schnappschuss der App zum Testen: religion/v2/dossiers-1-5/_nav_test/app (Kopie, Original unberührt)
- [ ] 2 Playwright-Wege 428x926 + 926x428, Bilder nav-bilder/ (Skript: religion/v2/dossiers-1-5/_nav_test/nav-test.cjs)
- [ ] 3 Plan navigation-plan.md
- [ ] 4 Bericht
Nächster Schritt: Testskript schreiben
