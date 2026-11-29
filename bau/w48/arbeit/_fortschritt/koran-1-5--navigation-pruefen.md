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
- [x] 2a nav-test.cjs gelaufen (beide Formate, keine Konsolenfehler), Ergebnis: _nav_test/nav-ergebnis.json, Bilder nav-bilder/ (23 je Format)
  Messwerte: Scroll-Rückkehr exakt (Dossier 4745=4745, Suche 1761=1761, Start ±6px, Themenliste quer 914 statt 1006);
  Vers-Chip im Dossier -> KEINE Pille; vref -> Pille "Zurück zu Das Schwein"; Wischen ok; Dossier 40,6 Bildschirme hoch (quer 48,8);
  Schwein-Karte Nr. 11/21, 2,2 Bildschirme tief; Start ohne Link zu Themen; Suche Tiergott/Tiergötter/verteufelt = 0 Treffer;
  quer im Vers nur 1 Vers sichtbar (kein Nachbarvers).
Nächster Schritt: Bilder ansehen, Zusatztest abN-Rückkehr, dann Plan
- [x] 2b nav-test2.cjs: BUG Dossier über #/t/schwein/ab0 geöffnet, bis ab3 gelesen (y=5015), Vers, zurück -> y=577 (ab0-Anfang), Leseposition verloren (quer 3089 -> 387).
  Suche: Göttertier/Verteufelung/Tiergötter/Elohim/Y-Chromosom = 0; "Ha-Adam" 27 Fehltreffer; "Eva" 14 Themen-Treffer (Evangelium?); Suche "Schwein": Dossier "Das Schwein" nicht zuerst, 20 von 26 gezeigt, flach.
  Bilder angesehen: 04/06 (keine Abschnittsanzeige mitten im Dossier), 07 quer (nur 1 Vers, keine Pille), 09 (Pille überdeckt Notiz-Chip), 11 (Suche).
Nächster Schritt: bau.py-Stellen für Suchindex nachsehen, dann navigation-plan.md schreiben
