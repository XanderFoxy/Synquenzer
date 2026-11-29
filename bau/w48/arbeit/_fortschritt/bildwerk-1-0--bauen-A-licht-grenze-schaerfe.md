# Bildwerk 1.0 Schritt A – Fortschritt
Arbeitsordner: scratchpad/arbeit/foto (App). Tests: scratchpad/bw-test/plan10 (+ neu: scratchpad/bw-test/a10/)
- [x] Sicherung: scratchpad/.sicherung/foto-vor-1-0/ (alle 26 Dateien aus arbeit/foto, Stand vor 1.0)
- [x] PLAN-1-0.md gelesen, Code gelesen (gl.js FS_WAECHTER, labor.js kunst/mehrband, modi.js kunstFeld/licht/schaerfe, app.js aendere/setzeRegler/reiterNeu, regler.js zeile)
## Entwurf (Entscheidungen)
- A1 Anker gleicher Helligkeit: gl.js FS_WAECHTER + labor.js gamutOk
- grenze.js (neu, rein): tonPruefung(vor,nach) Metriken + ok; mischeDocs(A,B,t) Zahlen interpolieren; Bisektion
- app.js: generische Nachprüfung nach jeder Änderung (entprellt, nicht beim Ziehen): Probebild 256 px gegen Basis (nur Retusche-Schritte),
  verletzt -> Änderung per Bisektion zurücknehmen (ohneVerlauf) + Meldung „Grenze erreicht“; Regler (belichtung, kontrast, lichter, tiefen, weiss, schwarz): Bereich beim Start suchen, beim Ziehen am Rand stehen bleiben
- A6 Vorschläge als Schalter (kein Stapeln)
- Licht formen = Kunstwerk-Knopf umbenannt + neue D&B-Stile natuerlich/plastisch/dramatisch (Bildmaßstab-Details, Licht folgt Motiv, Haut entsättigt), Low/High-Key bleiben
- Schärfe: Bildmaßstab-Bänder struktur/kontur in mehrband, Lupe 1:1 automatisch (gl.js rendereAusschnitt, app.js Lupe)
## Stand
- nächster Schritt: A1 + grenze.js
- [x] A1 Anker (gl.js FS_WAECHTER Zeile 109 + labor.js gamutOk Zeile 323): min(q.x, cbrt(g)) statt mix(q.x,0.5,0.6)
- [x] grenze.js geschrieben (tonPruefung, bewerte, erlaubt, sucheStaerke, zwischen, zwischenSchritte, pruefArt, pruefungFuer, grenzText) – noch nicht node --check / nicht eingebunden
- (12:40 Neustart nach Unterbrechung; weiter mit: node --check grenze.js, Einbau app.js)
- 12:50 Code gelesen (app.js Auto-Modus Kunstwerk-Knopf, modi.js kunstFeld/licht/schaerfe, labor.js kunst-Shader/KUNST_STILE, regler.js zeile). Entscheidung neu: „Licht formen“ = EIGENE Schritt-Art (ART.LICHTFORM) mit eigenem Shader, neuer Knopf ganz oben im Auto-Modus; Kunstwerk bleibt unverändert (keine Regression).
