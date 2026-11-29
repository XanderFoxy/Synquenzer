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
