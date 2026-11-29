# Gegenprüfung Gesangstrainer (Logik)
Stand: Tests laufen
- Basis: gt/app (Bauer-Stand 0.2.1) ist neuer als push/gesangstrainer (8 Dateien geändert, s. Bauer-Bericht). Sicherung vor meinen Änderungen: .sicherung/gesangstrainer-vor-logik/app-nach-bauer-vor-pruefung.tar
- Server: python3 -m http.server 8961 in gt/
- Mein Test: gt/werkzeug/logik/gegen.cjs (Szenarien nurWeg,nurTon,stumm,luecke,vorbereiten,mehrfach,neuladen,atem)
## Erledigt
- Bauer-Test unterbrechung.cjs: ok.
- gegen.cjs alle 8 Szenarien laufen: Pause/Fortsetzen richtig, Mikro nimmt danach auf (40 Töne), keine Konsolenfehler.
## Befunde (offen)
- B1 nurWeg: Hinweis verspricht „Mikrofon verbinde ich neu“, holt aber nur neu, wenn Spur tot/stumm → bei iOS-„live aber still“ erst 2. Pause. Plan: unterbrechen(grund≠hand) → SZ.tot=true.
- B2 luecke/neuladen: Kopfzeile zeigt in der Pause „Durchgang 1/3“ bzw. „3 Durchgänge“, Hinweis sagt Durchgang 2 → zeigePause setzt durchText.
- B3 vorbereiten: Kopfhörer-Tipp überschreibt Pausen-Hinweis (nach await mikrofon) → weg()-Prüfung vor Hinweis.
- mehrfach: ok (Puls-Animation nur Testartefakt, force-Tap). Long Tasks 4×: 150,103,52,69 – noch zuordnen.
## Nächster Schritt
- ruckler.cjs laufen lassen, Long Tasks zuordnen; B1–B3 beheben; mitsingen/zeile/stimme/vokalspiegel Unterbrechung prüfen
