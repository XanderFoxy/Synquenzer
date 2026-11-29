# Logik-Prüfung Klavier / Wie ich ticke / Erfinder-Check (Fortschritt)
Stand: 29.11. 03:14 UTC
- [x] Sicherungen: .sicherung/klavier-vor-logik/klavier-app.tar, ticke-vor-logik/ticke.tar, erfinder-vor-logik/erfinder.tar
- [x] Basis: klavier/app == push/klavier; arbeit/ticke neu aus push/ticke (0.3.0, identisch); arbeit/erfinder App-Dateien == push/erfinder (nur Extras: README, daten/*.json Rohrecherche, skripte, _pruefung)
- [ ] Klavier: Analyse, 1-5, Version
- [ ] Ticke: Analyse, 1-5, Version
- [ ] Erfinder: Analyse, 1-5, Version
Nächster Schritt: Klavier js lesen (app.js, wiedergabe.js, uebungen.js)
## Klavier – Befunde (Analyse 03:25)
K1 wiedergabe/app: Seite verdeckt/Ton-Störung beim Abspielen → kein Anhalten; Kontext 'interrupted' bleibt, Bild friert ein, Knopf zeigt weiter „Anhalten“; danach Start = von Bereichsanfang (Xanders Fehler-Muster). Kein 'closed'-Ersatz.
K2 uebungen.js: Weiter/Stufe/Reiter löschen den laufenden spaeter()-Timer nicht → Lesen: Frage wird übersprungen (Doppel-Weiter); Akkord: alter 900-ms-Timer räumt die Antworten der NEUEN Frage weg → hängt (keine Knöpfe, Phase 'lage').
K3 uebungen.js: nach richtig nur Lesen automatisch weiter (1,3 s); Akkord fertig/Intervall/Finden warten auf Weiter → Auto-Weiter mit Countdown-Balken, Tippen hält an, verdeckt hält an.
K4 app.js: Klick-Schalter ohne Abspielen → „Klick an“, aber nichts hörbar → Text „Klick an – beim Abspielen“. Bereich-Pille bei ganzem Stück ohne Wirkung → Hinweis.
K5 Scanner ohne Laufzeit: Hinweis + Link zur KI-Fassung vorhanden (ok). Kein Service Worker / keine Versionsnummer in der App.
Plan: wiedergabe.js (Zustand-Melder, position(), spiele({ab}), closed→neu), app.js (Unterbrechen→Pause an Stelle, Weiter), uebungen.js (Timer, Auto-Weiter). Test: klavier/test/logik/
- 03:45 GEBAUT Klavier: wiedergabe.js (beiTonZustand/tonZustand, closed→neuer Kontext, spiele({ab}), position()); app.js (Unterbrechen bei hidden/pagehide/Ton 'interrupted'|'suspended' → Pause an der Stelle, Knopf „Weiter ab Takt N“, Zeiger bleibt, Hinweis beim Zurückkommen, Stelle+Einstellungen in sessionStorage 30 Min. (Neuladen), Hand/Schleife beim Spielen = weiter an der Stelle, Klick-Hinweis, Bereich-Pille Hinweis); uebungen.js (Timer-Fehler K2 behoben, Auto-Weiter mit Countdown-Balken: Lesen 1,3 s, Akkord fertig 2,4 s, Intervall/Finden 2,2 s; Tippen/verdeckt hält an).
- Test klavier/test/logik/unterbrechung.cjs: 22/22 ok (hoch). Server: 8781 = neu (klavier/app), 8782 = vorher (test/logik/vorher/app). vorher-check.cjs: alte Fassung bleibt auf „Anhalten“, danach Neustart bei Segment 0.
Nächster Schritt: uebungen-test.cjs (Doppel-Weiter, Akkord hängt, Auto-Weiter, Tippen hält an), dann Knopf-Rundgang + Longtasks
- 03:58 KLAVIER FERTIG. Zusätzlich: tastatur.js (Tastenlagen gemerkt statt Layout-Zwang je Mitlauf, Leuchten ohne Reflow je Note), stil.css (Hand-Knöpfe Tippfläche 44 px unsichtbar per ::after).
  Tests (klavier/test/logik/): unterbrechung.cjs 22/22 hoch/quer/falt; uebungen-test.cjs 24/24 hoch/quer/falt (vorher 10 Fehler); ab-start.mjs 6/6; export-import.cjs 24/24; rundgang.cjs: 96 Knöpfe, alle mit Wirkung (nur „Beide“ = schon aktiv); perf.cjs 4×: nur Stück öffnen ~100-140 ms + erster Abspiel-Tipp (Ton-Aufbau) ~35-60 ms, alle anderen Tipps 0 LT; CLS 0,025. Alte Tests metronom/rundlauf/akkorde ok.
  Geänderte Dateien: js/wiedergabe.js, js/app.js, js/uebungen.js, js/tastatur.js, stil.css. Keine Versionsnummer/kein SW in der App.
  VORSCHLAG (nicht gebaut): Pause-Knopf von Hand = auch „an der Stelle weiter“ (heute: von vorn im Bereich).
Nächster Schritt: Ticke analysieren (arbeit/ticke)
- 04:10 TICKE Analyse: Fragebogen (ui.js) mit Doppeltipp-Sperre + Auto-Weiter 220 ms (Selbstauskunft, kein richtig/falsch – passt); Schnelle Wahl (spiel) zählt Reaktionszeit nicht, wenn verdeckt; Training-Timer per Endzeit (läuft bewusst im Hintergrund weiter: Fokus/Mini-Pause). Ohne Einwilligung nur Arbeitsspeicher (bewusst, steht in der App). Kein Ton/Mikro.
  Test arbeit/ticke-test/unterbrechung.cjs 10/10 ok (Server 8783 = arbeit/ticke). Rundgang läuft (ticke-test/rundgang.cjs).
- 04:25 ERFINDER Analyse: reine Akten-App (keine Aufgaben/Ton/Timer). Daten-Logik geprüft: 139/139 Akten vollständig, alle Personen-Verweise gültig, Zeitleisten sortiert. Rollen-Auffälligkeit: kernreaktor „Vorläufer“ Paul Kuroda 1956 (sagte natürliche Reaktoren voraus) steht nach Fermi 1942 → nur melden (Inhalt), nicht geändert.
  Server 8784 = arbeit/erfinder. Test arbeit/erfinder-test/rundgang.cjs (Links-Breitensuche, Knöpfe, Unterbrechung, Long Tasks).
- 04:45 TICKE BEFUND WICHTIG: veröffentlichte 0.3.0 – sw.js-Prüfsumme für kern.js (d873…) passt nicht zur kern.js im Commit (b07e…) → Service Worker richtet sich NIE ein („Offline noch nicht bereit“ dauerhaft; Geräte mit alter 0.2.1-Schale bleiben auf 0.2.1 hängen). Beleg: ticke-test/sw-test.cjs → caches [], reg false. Fix: sw-liste neu (ticke-w/werkzeug/sw-liste.mjs) → 0.3.1.
  Rundgang ticke: 45+16 Seiten, 0 Links ins Leere, 0 tote Knöpfe (167 „nicht tippbar“ = in zugeklappten Abschnitten, kein Fehler); Beleg-Marken haben ::before-Tippfläche. Long Tasks 4×: nur erster Muster-Baum 157 ms (Textmessung Canvas 34 ms) → Mess-Zwischenspeicher in muster/baum.js.
- 04:55 TICKE FERTIG 0.3.1: Ursache SW-Fehler = Werkzeug ticke-w/werkzeug/sw-liste.mjs rechnet Prüfsummen VOR dem Setzen der VERSION in kern.js (jede Fassung kaputt). Korrigierte Kopie: arbeit/ticke-test/sw-liste-fix.mjs (Werkzeug-Ordner selbst nicht angefasst). sw-test: Schale 0.3.1 im Speicher, „Offline bereit“, Offline-Start ok. muster/baum.js: Mess-Zwischenspeicher → Muster-Reiter erster Aufbau 131-157 → 87-103 ms (4×), Baum-SVG identisch (baum-gleich.cjs hoch/quer/falt). unterbrechung.cjs 10/10 hoch/quer/falt.
  Geänderte Dateien: module/muster/baum.js, kern.js (VERSION 0.3.1), sw.js (V 0.3.1 + Prüfsummen). Server 8785 = push/ticke (nur lesen, Vergleich).
Nächster Schritt: Erfinder – Rollen-Chips 44 px, Personenliste content-visibility, Version (bau_app.py FASSUNG)
- (Uhr 04:25 echt) ERFINDER GEBAUT: stil.css (Rollen-Chips ::after 44 px; Personenliste content-visibility:auto), app.js (Anker-Rückkehr: erster sichtbarer Link kommt an dieselbe Stelle; Einblende-translateY wird rausgerechnet – vorher 8-9 px versetzt), skripte/bau_app.py FASSUNG 2. personen.cjs: gleiche Stelle hoch/quer/falt ok, Personen öffnen 4× 68-110 ms.
Nächster Schritt: bau_app.py erneut laufen lassen (sw-Hash), rundgang.cjs + Vergleich push (8786), dann Bericht.
- (04:40 echt) ERFINDER FERTIG Fassung 2 (sw erfinder-2-5c025b1b): Chip-Tippfläche jetzt echt 44 px (Rahmen 1,5 px mitgerechnet; chip-treffer.cjs oben+unten ok). rundgang.cjs hoch/quer/falt: 868 Seiten, 0 Links ins Leere, Unterbrechung ok, keine Konsolenfehler; „Alle/Nach Jahr/Alle Personen → NICHTS“ = schon aktiv. sw-test.cjs: 17 Dateien im Speicher, Offline-Start + Akte offline ok. Personen öffnen 4×: vorher 208-332 ms → 87-116 ms; Zurück an gleiche Stelle ok.
  Geänderte Dateien: app.js, stil.css, sw.js, daten/app/register.json (fassung 2), skripte/bau_app.py (FASSUNG 2, nur Arbeitsordner).
ALLE DREI APPS FERTIG. Nächster Schritt: Bericht.
