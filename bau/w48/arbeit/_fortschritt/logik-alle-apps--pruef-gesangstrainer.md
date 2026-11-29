# Gegenprüfung Gesangstrainer (Logik)
Stand: FERTIG (nur Bericht)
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
- ruckler.cjs (Bauer): 5 Long Tasks (max 106 ms bei Seitenwechsel/Dekodieren, 4×), Tipp-Antwort max 88 ms, CLS ~0 → ok.
- B4 NEU: kein Wake Lock → iPhone sperrt nach 30 s ohne Berühren → Seite unsichtbar → Übung/Mitsingen/Warm-up-Uhr halten an (Xander: „Übungen halten an“).
## Eingebaut (von mir)
- js/wach.js NEU (Wake Lock, mehrere Nutzer, neu holen bei visible)
- trainer.js: import wach; setzeStart→wach('trainer',an); zeigePause setzt durchText (B2); unterbrechen(≠hand)→mikroAbbauen() (B1); nach await mikrofon if(weg())return (B3)
- mitsingen.js: import wach; spiele/pause/schliesse
- app.js: wach dynamisch geladen; Zeile start/stopp/aufraeumen; Warm-up-Uhr start/pause/ende/zeigeSchritt/aufraeumen
- Nachtest 1 ok: gegen.cjs alle (nurWeg: 2. Strom, wach 1/0; luecke/neuladen: Kopfzeile Durchgang 2/3; vorbereiten: Pausen-Hinweis bleibt), unterbrechung/neuladen/atem-test/atem-zeile/knoepfe/fuehrung-mikro/ruckler ok, keine Konsolenfehler. Summary-Zeilen #uebungen 34/34 ok, Verlauf löschen ok (einzel-pruef.cjs).
- B5 mitsingen: Ton „interrupted“ bei sichtbarer Seite → spielte nicht weiter, Knopf zeigte Pause → jetzt statechange → pause() + Meldung (msTon ok).
- B6 trainer: statechange 'ton' entprellt (300 ms), damit kurzes Umschalten beim Mikro-Neuholen keine Pausen-Schleife auslöst.
- Nachtest 2 ok: nurTon/stumm/nurWeg/atem/blip (kurzes Umschalten hält nicht an), unterbrechung.cjs, neuladen.cjs, keine Konsolenfehler.
## Endstand
- Geändert gesamt ggü. push: js/app.js js/trainer.js js/ton.js js/takt.js js/bewertung.js js/vokalspiegel.js js/mitsingen.js stil.css + NEU js/wach.js
- Version 0.2.1 (nur Übersicht trägt Versionen, kein Service Worker)
## Nächster Schritt
- Bericht abgeben
