# Fortschritt: buecher-entscheiden
- Start 2026-11-29. Schritt 1: buecher-runde2.json und vorbild-buecher.json lesen.
- [x] Schritt 1: beide JSON gelesen. Top 2 aus runde2: Worst-Case/Survival-Buch (Ullstein) 68 %, Micky-Maus-Sammelreihe 53 %.
- WebSearch-Budget der Runde aufgebraucht (Limit 200, geteilt). Nur direkte Seitenabrufe (WebFetch) versuchen, keine Suchmaschinen-Umwege.
- Naechster Schritt: WebFetch Wikipedia (en Worst-Case, de Micky Maus Sammelkarten), AbeBooks-Seite Grundband; dann vorbild-buecher.json per Skript werkzeug/buecher_entscheiden.py neu schreiben.
- [x] Schritt 2: Nachpruefung. WebSearch gesperrt (Budget). WebFetch: nur Wikipedia erreichbar (abebooks.co.uk, deutsche-digitale-bibliothek.de, schweitzer-online.de: Host nicht freigegeben -> nicht weiter versucht).
  Wikipedia en Worst-Case series: bestaetigt "The Complete Worst-Case Scenario Survival Handbook" + "Complete ... Man Skills"; nichts zu Farbe/Bindung/Format/deutsch. Brenda Brown nur fuer Book of Survival Questions.
  Wikipedia de Micky Maus: Survival-Serie 24/1997-5/1998, eigener Sammelordner als Beilage, redaktionell begleitet; Serie 3 statt "ueblichen Pappkarten" Ausschneideseiten; kein Best-of.
- Sicherung alte Datei: werkzeug/vorbild-buecher.vor-entscheiden.json
- Naechster Schritt: werkzeug/buecher_entscheiden.py schreiben und ausfuehren.
- [x] Schritt 3: werkzeug/buecher_entscheiden.py geschrieben + ausgefuehrt -> daten/vorbild-buecher.json neu (top: 1 Worst-Case/Survival-Buch, 2 Micky-Maus-Sammelreihe, 3 SAS Gem, 4 Life Hacks, 5 Unipart; TTT -> ausgeschlossen; Loewe -> weitere). JSON ok, ISBN-Pruefziffern ok, https ok, kein Emoji. passt_zu_xander nur in dieser Datei (hinweis_intern).
- Offen fuer Hauptsitzung: App-Daten not-und-vorbilder.json (bau-not-und-vorbilder.json/teilB_bau.py) haben noch TTT auf Rang 1 und "Xander" in einer Vermutung -> neu bauen.
- FERTIG bis auf Bericht.
