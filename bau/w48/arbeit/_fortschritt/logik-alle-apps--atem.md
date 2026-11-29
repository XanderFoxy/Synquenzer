# Logik-Prüfung Atem (Fortschritt)
Stand: Start 29.11. 02:23 UTC
- [x] Sicherung: .sicherung/atem-vor-logik/atem.tar
- [ ] 1 Logik Mikro-Übung (summ-mikro.js) Halte-Phase
- [ ] 2 Unterbrechungen (sitzung/meditation/klang/summen/hypnose)
- [ ] 3 Tote Knöpfe (Playwright)
- [ ] 4 Ruckler (longtask)
- [ ] 5 Frage-Abläufe (Quiz?)
- [ ] Version hochzählen (VERSION app.js + SCHALE sw.js), README
Nächster Schritt: summ-mikro.js lesen
- 02:35 Befund-Analyse: summ-mikro.js = einzige Mikro-Übung. Nach dem Einatmen bleibt der Kreis groß stehen (sieht aus wie „Halten“), nach 6 s „Ich höre noch nichts“. Seite verdeckt → Übung wird BEENDET (nicht pausiert). AudioContext-Störung/Track mute/ended: nicht behandelt (zählt Stille).
- sitzung.js: hidden → Pause + Weiter an derselben Stelle (ok). klang.js: Störung → Pause (ok). hypnose.js: Pause-Symbol wechselt nicht auf Play (klein). meditation.js ok.
- Testserver: python http.server 8791 im Arbeitsordner; Tests in scratchpad/atem-logik/
- 02:55 summ-mikro.js NEU geschrieben (starte): Raum messen statt „still sein“, Einatmen ohne Pegel-Wertung, nach dem Einatmen „Summen“ (kein Halten), 5 s Hinweis, 10 s → nächster Atemzug, 2× → Hinweis „ohne Mikrofon“; Unterbrechung = Pause (hidden/ctx interrupted/Track mute+ended/digitale Stille 2 s) mit Weiter (neuer Kontext/Mikrofon bei Bedarf, Züge+Zeit bleiben); pagehide (nicht persisted) sichert. Neu-Entwurf liegt auch in atem-logik/summ-neu-starte.js
- Knopf-Rundgang läuft (atem-logik/rg1..3.jsonl)
Nächster Schritt: summ-Test (atem-logik/summ-test.js) schreiben + laufen lassen
