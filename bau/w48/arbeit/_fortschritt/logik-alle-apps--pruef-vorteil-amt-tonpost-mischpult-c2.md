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
