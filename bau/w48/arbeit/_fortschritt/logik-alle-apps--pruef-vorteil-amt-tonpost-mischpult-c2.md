# Gegenprüfung Mein Vorteil / Mein Amt / Ton-Post / Mischpult / c2 (Logik 1–5)
Stand: Start 29.11. (Gegenprüfung)
Bauer-Bericht: _fortschritt/logik-alle-apps--vorteil-amt-tonpost-mischpult-c2.md
- [ ] Sicherungen vor Gegenprüfung (.sicherung/<app>-vor-gegenpruefung-logik/)
- [ ] Diffs Bauer vs. push lesen
- [ ] c2, Mischpult, MV, Ton-Post, Amt nachspielen
Nächster Schritt: Sicherungen + Diffs
- [x] Sicherungen: .sicherung/{c2,mischpult,ton-post,amt,mein-vorteil}-vor-gegenpruefung-logik/*.tar; Originale (vor Bauer) entpackt in gp-orig/
- [x] Server: c2 8771, mischpult 8772, mv 8773, ton-post 8774, amt 8775 (python http.server)
- c2 BEFUND (Gegenprüfung, tests-gp/c2-harm.cjs, rohe Touch-Ereignisse): Geistertipp. Quer 926x428: Finger auf Weiter genau beim Ablauf der Uhr → nächste Übung berührt (1/1); Doppeltipp Weiter → nächste Übung berührt (1/1); Quiz Doppeltipp „Nächste Frage" → nächste Frage beantwortet 6/7, Quiz-Wettlauf → Quiz beendet (X getroffen). Hochkant: Quiz Doppeltipp 1/16.
- Plan: ueben.js tippSchutz(bereich) (Klick blockiert, wenn Druck vor Umschalten begann oder <400 ms danach; Tastatur e.detail 0 frei) in sitzung zeige()/ende() + quiz frage()/ende(); autoWeiter hält auch bei Druck auf den Weiter-Knopf an.
- c2 BEHOBEN (ueben.js, quiz.js): Seitenweiter Geistertipp-Wächter neuGezeigt() (Klick blockiert, wenn Druck vor dem Umschalten oder < 400 ms danach; fs-weg setzt zurück; detail 0 frei), aufgerufen in sitzung zeige/onFertig/ende + quiz frage/ende; autoWeiter hält auch bei Druck auf Weiter. Nachher harm-Test: 0 Schäden hochkant + quer (vorher quer Sitzung 1/1+1/1, Quiz-Doppel 6/7).
- c2 BEFUND 2 + BEHOBEN: quer 926x428 lag die Rückmeldung (richtig/falsch + Erklärung) unter dem Rand (0 % sichtbar), Uhr schaltete ungesehen weiter. zeigeRueck() scrollt sie ins Bild (nur wenn nötig; hochkant/aufgeklappt dy 0). Jetzt 100 % in allen 3 Größen, Weiter frei.
- Version bleibt 0.7.0 (Bauer-Fassung unveröffentlicht), Kommentare 0.7.0.
- Nächster Schritt: c2-bauer.cjs (Bauer-Test mit 450 ms Lesezeit), Aufnahme-Test, Knopf-Crawler, dann Mischpult.
- c2 Bauer-Test (tests-gp/c2-bauer.cjs, 450 ms Lesezeit): alles grün, 10 Übungen = 10 Buchungen, Quiz-Zeit steht/läuft weiter, 0 Fehler.
- c2 BEFUND 3 + BEHOBEN schreiben.js: Doppeltipp auf „Aufnahme starten" beendete die Aufnahme sofort wieder (0-s-Aufnahme; Bauer-Test hatte dadurch App-Wechsel MITTEN in der Aufnahme nie geprüft). Stopp erst ab 700 ms. tests-gp/c2rec2.cjs: Doppeltipp → läuft, App-Wechsel mitten drin → unterbrochen + gespeichert + Mikro aus, danach neue Aufnahme (Mikro neu) ok, abspielbar, Seitenwechsel → Mikro aus. 0 Fehler.
- c2 BEFUND 4 + BEHOBEN schreiben.js: Redemittel-Knöpfe in „Sprechen" taten nichts (Handler brach bei !schreiben ab) → schreiben jetzt in die Notizen (ohne Tastatur), Hinweiszeile; Schreiben: Leerzeichen vor eingefügtem Satz („Satz. Ich“).
- c2 Knopf-Crawler (tests-gp/c2-knoepfe-gp.json): 139 getippt; ohne Wirkung nur Stand sichern (Download, c2sichern ok) + die 3 Redemittel (jetzt behoben); kaputt nur Wünsche (Fremd-Anfrage im Crawler gesperrt).
- MISCHPULT geprüft (tests-gp/mp-gp.cjs, 4×): Bauer-Fälle grün; System-Resume spielt nicht von selbst, Knopf bleibt Abspielen; A/B 6× schnell kein Fehlalarm; Prüfsummen sw.js 25/25 richtig; pro Tipp keine langen Aufgaben (mp-lt.cjs). Keine Änderung nötig.
- Nächster Schritt: MV nachmessen (Server 8773 jetzt Wurzel arbeit/mv!), Spartricks-Filter 102 ms ansehen; dann Ton-Post, Amt.
- MV BEFUND (Bauer offen gelassen) + BEHOBEN spartricks.js: Chip-Tipp (Geld zurück, Einkaufen, Gratis, Freizeit) 55–80 ms lang (4×). Ursache: zeigeChip las offsetLeft direkt nach innerHTML → erzwungenes Layout 37–54 ms im Tipp. Jetzt zeigeChip im nächsten Bild + spaeter(l): Karten ab 7 ein Bild später einblenden (nicht bei Sprungziel S.ziel). Tipp-JS 6–27 ms, Long Tasks 3 Läufe: 0/0/1×55 (vorher 4–5 je Lauf). Vorher-Kopie gp-orig/spartricks.vor-gp.js.
- Nächster Schritt: MV node --test, Bauer-mv.cjs nachlaufen (Knöpfe/Reiter), dann Ton-Post, Amt.
- MV node --test 187/187 grün (nach spartricks.js). mv-bauer.cjs: Spartricks „Geld zurück" nicht mehr lang; offen: erstes Öffnen Essen 150/Filme 115/Deals 89/Konzerte 86/Spartricks 99 ms, Lokale 55, Konzerte „Bis 200 km" 52 (4×).
- TON-POST geprüft: Bauer-Test grün (Neustart 144 ms nach Rückkehr), kurzer App-Wechsel (<4 s) → kein unnötiger Neustart, Doppeltipp Senden → je Datei 1 PUT. Keine Änderung.
- AMT geprüft: 55 Knöpfe, „Ausführliche Fassung/Ganzen Block kopieren" nur in zugeklappten Kästen (Crawler-Artefakt) – aufgeklappt kopieren sie (2213/2400/5331 Zeichen). Links/Belege ok. Keine Änderung.
- c2 quiz.js: neuGezeigt() auch nach Antwort. neu.json Punkt v070-redemittel, sw.js Kommentar. Vorher/Nachher Geistertipp (PORT 8781 = Bauer-Fassung): quer Sitzung 1/1+1/1, Quiz Doppel 9/11, Wettlauf 1/16 → nachher 0 überall. Prüfungsmodus Doppeltipp: kein Überspringen (beide).
- Finale c2-Läufe grün: c2-bauer, c2rec2, rueck-sicht 100 % in 3 Größen, 0 Fehler.
- Nächster Schritt: Abschlussprüfungen (Krypto-grep, Supabase-Zeilen unverändert, Dateiliste), Fotos, Bericht.
- MV sw.js-Kommentar + README ergänzt (Spartricks), filme-neu + spartricks Tests 23/23 grün. Krypto-grep 0. c2 Supabase-/rpc-Zeilen unverändert. Fotos tests-gp/c2-quiz-rueck-{926,428,760}.png, c2-redemittel-*.png (kein seitliches Scrollen).
- FERTIG: Server beendet, Bericht übergeben.
