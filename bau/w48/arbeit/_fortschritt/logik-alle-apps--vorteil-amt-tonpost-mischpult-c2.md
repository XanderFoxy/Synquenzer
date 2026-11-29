# Logik-Prüfung Mein Vorteil / Mein Amt / Ton-Post / Mischpult / c2 (Fortschritt)
Stand: Start 29.11. 04:03 UTC
- [x] Arbeitsordner angelegt (arbeit/amt, ton-post, mischpult, c2 via git archive), mv vorhanden
- [x] Sicherungen: .sicherung/{amt,ton-post,mischpult,c2,mein-vorteil}-vor-logik/*.tar
- [ ] Mein Vorteil: Logik/Unterbrechung/Knöpfe/Ruckler/Abläufe
- [ ] Mein Amt
- [ ] Ton-Post
- [ ] Mischpult
- [ ] c2 (Feinschliff Maram)
Nächster Schritt: Überblick je App (Größe, Versionen, Audio/Mikro-Stellen)

## 04:2x Fortsetzung
- Überblick: ton-post (Upload, kein SW, keine Version), mischpult (SW mischpult-schale-v2 / V 0.2.0, Prüfsummen-Liste DATEIEN/PRUEF in sw.js), c2 (Lern-App, sw.js), amt (nur index.html + belege), mv (index.html 274 KB, Tests).
- Reihenfolge: c2 (Abläufe P5) → mischpult (Audio-Unterbrechung) → mv → amt → ton-post.
- c2 BEFUNDE: (a) Üben/Quiz: kein automatisches Weiter; (b) Quiz-Fragezeit lief bei App-Wechsel/Mitteilung weiter (Zeit vorbei beim Zurückkommen); (c) Sprech-Aufnahme: Unterbrechung (Anruf/Sperre/Track ended) nicht behandelt, Doppeltipp startete 2 Aufnahmen.
- c2 GEÄNDERT (noch ungetestet): ueben.js (autoWeiter/weiterZeit + sitzung weiter()), quiz.js (anhalten/fortsetzen, autoWeiter), schreiben.js (Aufnahme-Unterbrechung), app.css (.weiter-uhr), neu.json 0.7.0, sw.js+app.js VERSION 0.7.0
- Nächster Schritt: c2 Playwright-Test (Server Port 8771)
- 04:40 c2 GETESTET (tests-logik/c2.cjs, c2rec.cjs): auto weiter ok (richtig 1,2 s / falsch 2,5 s), Tippen hält an, App-Wechsel hält an, 10 Übungen = 10 Buchungen (keine Doppelzählung), Quiz-Zeit steht bei Unterbrechung + läuft weiter (Fix: scaleX statt matrix), Aufnahme: Doppeltipp 1 Strom, App-Wechsel/Track.stop → sauber beendet + gespeichert. 0 Konsolenfehler. Knopf-Crawler läuft (c2-knoepfe.json).
- MISCHPULT BEFUND: Wiedergabe-Unterbrechung (AudioContext suspended/interrupted, Element pausiert vom System) → Knopf zeigte weiter „Pause“, erst 2 Tipps nötig. BEHOBEN kern.js (pause-Ereignis + onstatechange → unterbrochen()), Version 0.2.1 (ui.js V, senden.js VERSION, sw.js V + SCHALE v3 + PRUEF neu via tests-logik/mp-pruef.cjs). Test mp.cjs grün (Suspend/El-Pause → Knopf Play, Fortsetzen an derselben Stelle; A/B + Eingriff-Wechsel kein Fehlalarm), 0 Fehler.
- Nächster Schritt: Mischpult-Startseite Knöpfe, dann Mein Vorteil.
