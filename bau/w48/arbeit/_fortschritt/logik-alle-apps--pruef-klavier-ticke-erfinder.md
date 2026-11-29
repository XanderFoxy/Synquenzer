# GEGENPRÜFUNG Klavier / Ticke / Erfinder (Fortschritt)
Start 29.11. (Prüfer). Bau-Bericht: _fortschritt/logik-alle-apps--klavier-ticke-erfinder.md
- [ ] Klavier gegenprüfen
- [ ] Ticke gegenprüfen
- [ ] Erfinder gegenprüfen
Nächster Schritt: Stand der Ordner ansehen, Server/Tests finden
- 05:20 KLAVIER geprüft: Bau-Tests ok (unterbrechung 22/22 ×3, übungen alle ok ×3). Eigener Test klavier/test/pruef/gegen.cjs (A interrupted, B Ton geschlossen, C Pause→Takt wählen, D 7× Tippen, E pagehide/pageshow, F Übung-Stand, G Tippen hält Countdown) → 2 Fehler gefunden + behoben:
  P1 Ton 'closed' beim Spielen: lief als Geist weiter (Knopf „Anhalten“, kein Ton); jetzt Pause an der Stelle (js/app.js Hörer +'closed'; js/wiedergabe.js plane() plant nicht auf geschlossenem Ton).
  P2 Pause, dann Takt wählen: alter Zeiger blieb stehen → pauseLoesen() blendet ihn aus (js/app.js).
  gegen.cjs 19/19 hoch/quer/falt. Sicherung vor Prüfer-Änderungen: .sicherung/klavier-vor-pruef/
  Hinweis: „Weiter ab Takt N“ ist nur aria-label; sichtbar sind Zeiger + Hinweis-Text. Bitte-prüfen entsprechend formulieren.
Nächster Schritt: Klavier Rundgang/Export/Perf kurz gegenlaufen, dann Ticke (sw.js Prüfsummen nachrechnen)
- 05:30 TICKE geprüft: Prüfsummen unabhängig nachgerechnet (ticke-test/pruefsummen-gegen.py): 0.3.1 alle 63 richtig; veröffentlichte 0.3.0 kern.js falsch (Befund bestätigt), 0.2.1 war richtig. Update-Weg 0.2.1→0.3.1 (ticke-test/update-test.cjs, Server 8877 umschaltbar): Hinweis „Neue Fassung bereit“ → Jetzt laden → 0.3.1 aktiv, alter Speicher weg, offline ok. sw-test + unterbrechung 10/10 ok. baum.js-Messspeicher: nur Systemschriften → kein Schriftlade-Risiko. Keine Änderung nötig.
Nächster Schritt: Erfinder (diff zu push, Rundgang, Chips, Personen, sw)
- 05:45 ERFINDER geprüft: P3 gefunden + behoben: content-visibility-Schätzung 60 px, echt 65,5 px (Abstand 6 px bleibt durch die Eingrenzung im Eintrag) → ohne Scroll-Verankerung (Safari) springt die Liste beim Hochwischen um ~28 px je 300 px; vorher (push) 0. stil.css: contain-intrinsic-size auto 65.5px → 0 Sprünge in allen 3 Formen (erfinder-test/pruef/hoehen.cjs). sw.js neu: erfinder-2-fece38a5 (nur sw_eintragen() aus bau_app.py, Daten nicht neu gebaut). Hash 5c025b1b vorher nachgerechnet = stimmte.
Nächster Schritt: personen/sw/chip Tests + Rundgang (läuft) prüfen, Klavier-Rundgang/Export-Ergebnis lesen, Bericht
- 05:55 Tests nach Prüfer-Änderungen: Klavier unterbrechung 22/22 ×3, übungen 24/24 ×3, gegen 19/19 ×3, Export 24/24, Rundgang 92 Knöpfe (nur „Beide“ = aktiv), Hand-Knöpfe 44 px Treffer ok ×3. Perf 4× unter Last (load 6): neu und push gleich (Öffnen 130-270 ms, Abspielen 55-86 ms, vereinzelt 50-76 ms bei Note/Takt) → kein Rückschritt; Bau-Aussage „alle anderen 0“ nur ohne Last.
  Erfinder: personen gleiche Stelle ×3, sw 17 Dateien erfinder-2-fece38a5 offline ok, Chips 44 ok, Rundgang 868 Seiten ok.
- [x] Klavier  [x] Ticke  [x] Erfinder  → FERTIG, Bericht abgegeben
