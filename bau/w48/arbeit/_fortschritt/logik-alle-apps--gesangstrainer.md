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
- A trainer.js FERTIG + getestet (werkzeug/logik/unterbrechung.cjs): vorher Neustart bei Durchgang 1 + 'kaum gehört' (0 Töne); jetzt 'Pausiert'→'Fortsetzen' bei Durchgang 2/3, Mikro neu geholt (1 neuer Strom), 40 Töne erkannt, keine Konsolenfehler.
  Änderungen: mikroLebt()/mikroAbbauen(), Track ended/mute + Null-Daten-Wächter (1,5 s) → stoere(), ctx statechange interrupted/suspended, unterbrechen()/zeigePause()/Von-vorn-Knopf, Pause in localStorage gt.trainerPause (30 Min.), pagehide.
- Analyse trainer.js, bewertung.js(Atem), app.js Einheit/Übung/Liedzeile, mitsingen.js teilweise
- B app.js Einheit FERTIG + getestet (werkzeug/logik/neuladen.cjs): Schritt 4 Durchgang 2 → pagehide+Neuladen → Schritt 4/7, Fortsetzen bei Durchgang 2, Chip 72 % bleibt, Meldung. Stand gt.einheitStand (3 h, selber Tag), gelöscht bei Abschluss/Neu beginnen.
- C gebaut: ton.js mikrofon neuVerbinden() (Spur ended/muted/Nullen → neu holen, visibilitychange, pointerdown weckt ctx); vokalspiegel.js Analyser an Ausgang (Safari!), Puffer wiederverwenden, Neu-Verbinden; mitsingen.js Pause bei hidden/pagehide + resume aus interrupted; app.js audio() weckt jeden Nicht-running-Zustand, Zeile: Vorspielen stoppt bei hidden, Stimmlage-Countdown + Warm-up-Uhr warten bei hidden, 'Zeit um – noch einmal' startet neu.
- D Atem FERTIG: bewertung.js Ruhe-Boden aus Halten+Einzähler (nicht Einatmen), Halten-Luft nur Hinweis, ehrliche Texte; trainer.js Untertitel je Phase ('Stille ist hier richtig' / 'misst dein sss'), Pegel-Linie nur in Ausatem-Feldern, Titel 'Kein „sss“ gehört', Chip 'kein „sss“'. Test werkzeug/logik/atem-test.mjs: leises sss -52 dB alt ungültig → neu 100 %.
- E Knöpfe: werkzeug/logik/knoepfe.cjs – 199 Knöpfe, 76 Links auf 15 Seiten: alle mit Wirkung (Auffällige geprüft = Testartefakte: Datei-Labels, confirm, Index-Verschiebung nach Nachladen).
- E Ruckler (werkzeug/logik/ruckler.cjs, CPU 4×): vorher 9 Long Tasks (max 128 ms), Tipp-Antwort max 128 ms → nachher 3 Long Tasks (Seitenaufbau/Dekodieren), Tipp-Antwort max ~80–112 ms. Maßnahmen: trainer.js male() ruhige Ebene zwischengespeichert + Zeiger statt Suche + matchMedia einmal + Größe gemerkt (ResizeObserver) – male fiel von 172 ms aus dem Profil; takt.js Klicks vorgerechnet (1 Knoten statt 6); trainer.js dekodiere Mono-Abmischung im Audio-Faden.
- Atem im Browser ok (Untertitel je Phase), Zeile-Mikro: nach Unterbrechung selbst neu verbunden (2. Strom live, 'du singst Ges3'), Pause-Fotos 428×926/926×428/760×1000 ohne Querscroll (fotos/l-pause-*.png). Alte Live-Anzeige wird bei Pause geleert. trainer.js importiert takt.js als Namensraum (robust bei altem Cache). .tr-start-box flex-wrap.
- Regression fuehrung/mikro.cjs ok, keine Konsolenfehler.
## Nächster Schritt
- FERTIG. Geänderte Dateien: js/app.js js/trainer.js js/ton.js js/takt.js js/bewertung.js js/vokalspiegel.js js/mitsingen.js stil.css. Neue Version 0.2.1 (nur Übersicht trägt Versionen; kein Service Worker). Nur noch Bericht abgeben.
