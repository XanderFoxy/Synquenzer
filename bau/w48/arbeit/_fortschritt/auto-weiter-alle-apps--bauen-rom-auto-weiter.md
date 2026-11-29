# Rom-App: Auto-Weiter nach Antwort
Stand: Start (Fortschrittsdatei neu angelegt)
Arbeitsordner: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/rom/
Ausgang: sw.js VERSION rom-1-6d50db25
Nächster Schritt: app.js Quiz/Zeitreise/Karteikarten lesen
- Erledigt: Code gelesen; Baseline-Prüflauf grün (77 s). Sicherung der Originale: /tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/_sicherung-rom-auto/
- Plan: Quiz (vQuiz) Auto-Weiter 1200/2500 ms + Countdown-Balken (CSS-Animation scaleX, pausierbar), Sperre 450 ms nach neuer Frage,
  Zustand 'frage'|'antwort'|'weg' + Schritt-Token; pointerdown auf .erklaerung = anhalten; visibilitychange = anhalten.
  Zeitreise: nach Prüfen FLIP in richtige Reihenfolge, Countdown 3 s/6,5 s -> zeige(true); Antippen = anhalten; Prüfen-Sperre 450 ms.
  Karteikarten: Raus-Animation 200 ms, Sperre gegen Doppeltipp, Umdrehen-Sperre 350 ms.
- Baustein quiz.js fertig (rom-auto-bausteine/quiz.js), nächster: zeitreise.js
- Bausteine eingebaut

## Fortsetzung (Agent 2, Logik-Prüfung Rom + Weltküche)
- Sicherungen: .sicherung/rom-vor-logik/rom.tar, .sicherung/weltkueche-vor-logik/weltkueche.tar (Stand vor Logik-Prüfung; Rom enthält schon Auto-Weiter-Bausteine)
- Nächster Schritt: Rom FASSUNG hochzählen, bau_app.py, pruefung.js; Playwright-Test Auto-Weiter (Quiz/Zeitreise/Karten)
- ERLEDIGT Punkt 5 Rom: FASSUNG=2, Version rom-2-7caa56d2 (ändert sich mit jedem Bau). pruefung.js erweitert (Auto-Weiter 4/4, Tippen hält an, Doppeltipp, Zeitreise neue Runde von selbst, Karten-Doppeltipp). Prüflauf: Alles ok, 182 ok, 2 min.
  Karten: Sperre nach frischer Karte nur nach Gewusst/Nochmal (300 ms), nicht beim Öffnen (war toter erster Tipp).
- Nächster Schritt: Rom Logik 1–4 (Knöpfe abtasten, Unterbrechung, Longtasks), dann Weltküche.
- ERLEDIGT Rom Unterbrechung: laufende Quiz-Runde in sessionStorage 'roma-laufend' (Frage, Punkte, Fehler); nach Seiten-Wegwurf weiter bei derselben Frage + Meldung; in der App verlassen = neu. Test in pruefung.js (185 ok).
- Rom Knopf-Abtastung (skripte/knoepfe.js, neu): keine toten Knöpfe (nur „Zum Inhalt“-Sprunglink, ist für Tastatur), 284 interne Links alle gültig.
  Longtasks bei Reiterwechsel 55–146 ms unter 4× Drossel (Layout/Paint der langen Listen mit vielen SVG); content-visibility getestet: halbiert Layout, aber Zurück-Scroll-Position würde springen -> NICHT eingebaut.
- Nächster Schritt: Rom Orte-Liste stückweise zeichnen (optional), dann Weltküche (Kochmodus-Timer, Wake Lock, Unterbrechung).
- ERLEDIGT Weltküche Fixes (FASSUNG 6, weltkueche-6-54a34604): Zurück = dorthin wo man herkam (Verlauf), gleicher Filter zeichnet nicht neu,
  Zutaten-Haken gespeichert, Kochmodus Doppeltipp-Sperre 320 ms, Wake Lock ohne Doppel-Anfrage, Timer im Gerätespeicher (überlebt Neuladen,
  klingelt nach Rückkehr), Ton (AudioContext) nach Unterbrechung resume, Timer-Pille role=button, Hinweistext Timer angepasst.
  Neuer Test skripte/pruefung_logik.js: 21 ok. knoepfe.js (Weltküche-Fassung) lief: keine toten Knöpfe, 199 Links ok.
- Nächster Schritt: Gegenprobe alte Fassung mit pruefung_logik.js, dann pruefung.js + pruefung_offline.js, knoepfe erneut.
- Weltküche: Kochmodus-Sperre 300 ms; pruefung_offline.js Wartezeit 260→360 ms angepasst; offline 88 ok, pruefung 114 ok. Version weltkueche-6-3939d09a.
- Rom: gleicher Filter (Orte/Karte) zeichnet nicht neu; rom-2-db9361a4; pruefung 185 ok.
- Nächster Schritt: READMEs ergänzen, Schlussläufe (knoepfe beide, pruefung_logik), Rückgabe.
- READMEs ergänzt (Rom: knoepfe.js, roma-laufend, Fassung 2; Weltküche: pruefung_logik.js, knoepfe.js, Fassung 6).
- Schlussläufe Weltküche: pruefung 114 ok, offline 88 ok, logik 21 ok, knoepfe: keine toten Knöpfe (Fußzeile „Über diese Sammlung“ = Messartefakt durch content-visibility, von Hand geprüft: öffnet), 199 Links ok.
- Läuft: Rom knoepfe Schlusslauf (Hintergrund). Danach Rückgabe.
- ERLEDIGT Sprunglink „Zum Inhalt“ (Tastatur) führte in BEIDEN Apps per #ansicht zur Startseite bzw. schloss das Gericht -> jetzt nur Fokus. Gegenprobe alte Fassung: Fehler bestätigt.
- Rom knoepfe Schlusslauf (10:45 min): keine toten Knöpfe, keine Konsolenfehler; Longtasks Reiterwechsel Geschichte/Orte 53–187 ms bei 4× Drossel (nicht behoben, s. o.).
- SCHLUSS: Rom rom-2-c7fdce0e (pruefung 185 ok), Weltküche weltkueche-6-10074cda (pruefung 114, offline 88, logik 21 ok). AUFGABE FERTIG, Rückgabe geschrieben.
