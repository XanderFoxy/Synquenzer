# Logik-Prüfung Gesangstrainer
Stand: Analyse läuft (Basis 0.2.0, neu wird 0.2.1)
- Basis: gt/app == push/gesangstrainer (identisch, diff -rq leer). Kein Service Worker in der App; Version nur in uebersicht (0.2.0) – nicht mein Ordner, nur melden.
- Sicherung: .sicherung/gesangstrainer-vor-logik/app.tar
## Befunde (Analyse)
1. trainer.js spieler(): visibilitychange→hidden ruft stopp(true); Start danach = start() mit ergebnisse=[] → Übung von vorn (Xanders Fehler).
2. trainer.js mikrofon(): `if (SZ.strom) return true` – toter Strom (Track ended/muted nach iOS-Unterbrechung, oder Quelle an altem ctx) wird nie neu geholt → Mikro nimmt nicht mehr auf.
3. Kein ctx.onstatechange ('interrupted'/'suspended'), keine Track-ended/mute-Behandlung, kein pagehide.
4. seiteEinsingen (app.js ~1669): Fortschritt der Einheit (idx, erg) nur im Speicher → bei Neuladen durch iOS wieder Schritt 1.
5. mitsingen.js: kein visibility/pause; sichereCtx() weckt nur 'suspended', nicht 'interrupted'; Spiegel-Mikro nach Unterbrechung evtl. tot.
6. Atem (atem-448 etc.): bewerteAtem wertet nur 'aus'; Ruhe-Boden aus ein+halten (Einatmen-Geräusch hebt Boden) → besser halten + Einzähler. UI sagt beim Halten nichts dazu, dass Stille richtig ist.
## Plan
- A trainer.js: Mikro prüfen/neu holen, Unterbrechung → Pause an Stelle k, Fortsetzen-Knopf, Zustand in sessionStorage
- B app.js Einheit: Schritt + Ergebnisse in sessionStorage (Rückkehr nach Neuladen)
- C mitsingen.js/vokalspiegel/ton.js: Pause bei hidden, resume auch bei 'interrupted', Mikro neu
- D Atem-Logik
- E Playwright-Tests (Unterbrechung, Knöpfe, Long Tasks)
## Erledigt
- Analyse trainer.js, bewertung.js(Atem), app.js Einheit/Übung/Liedzeile, mitsingen.js teilweise
## Nächster Schritt
- vokalspiegel.js + ton.js mikrofon lesen, dann A bauen
