# Elektronik-Werkstatt – App bauen (Fortschritt)
Ordner App: arbeit/elektronik/app/  · Bau-Skripte: arbeit/elektronik/bau/ (nicht veröffentlichen)
## Plan (Bausteine, je einzeln lauffähig)
1. bau/cfg_*.py (Übungs-Konfiguration je Lektion, eigene Texte) + bau/daten_bauen.py -> app/daten/index.json, modul-a..e.json, reparatur.json, faelle.json
2. app/speicher.js (laden/speichern, localStorage try/catch), app/grafik.js (SVG-Bauteile)
3. app/index.html, app.css, app.js (Router, Lernpfad, Lektion, Quiz, Assistent, Fälle, Teile, Sicherheit)
4. app/uebungen.js (Engines: labor-Presets, farbcode, multimeter, platine zonen/messen, karten, sortieren, paare, rechnen, loeten, chip, baum, fall)
5. sw.js (V, DATEIEN, PRUEF via bau/sw-liste.mjs), manifest, icons
6. Test: bau/test.cjs (Playwright 428x926, 926x428, 760x1000)
## Erledigt
- Daten gesichtet (47 Lektionen, 7 Bäume, 4 Fälle)
- Baustein 1 FERTIG: bau/cfg_a.py, cfg_b.py, cfg_c.py, cfg_de.py, bau/daten_bauen.py -> app/daten/{index,modul-a..e,reparatur,faelle}.json (OK 47 Lektionen; Quellentitel neutralisiert; suchbegriffe entfernt)
  Engines in cfg: labor(presets kreis strom draht ohm leistung reihe parallel teiler acdc rc elko led transistor linreg quarz spule trafo relais taste labornetzteil), farbcode, multimeter, platine(einstufen/finden), messen, karten, sortieren, paare, rechnen, loeten, chip, baum, fall, netz
## Nächster Schritt
- Baustein 2: app/speicher.js, app/grafik.js
- Baustein 2 FERTIG: app/speicher.js (laden/speichern/loeschen async, localStorage try/catch), app/grafik.js (icon, symbol, bauteil, werkzeug, stecker, motiv, bild, abzeichen, lampeG, batterieG, ledG, punkteG, widerstandG, GLOW_DEF), app/app.css
- Nächster: Baustein 3 app/index.html + app.js
- Baustein 3 FERTIG (ungetestet): app/index.html, app/app.js (Router #/ #/l/<id>/<lernen|ueben|quiz> #/hilfe[/baum/knoten] #/fehler/<id> #/faelle #/fall/<id> #/teile[/id] #/sicher #/mehr; Abzeichen; Quiz; SW-Registrierung mit Update-Knopf)
  uebungen.js Schnittstelle: starte(box, teil, ctx{lektion, ruhig(), piep(f,d), toast, mischen, esc, fertig(text)})
- Nächster: Baustein 4 app/uebungen.js
- Baustein 4a FERTIG: app/uebungen.js (starte, missionen, si/de-Format; Engines karten sortieren paare rechnen platine messen chip baum fall netz loeten farbcode). Lädt ueb-labor.js / ueb-mm.js per import() nach.
- Nächster: 4b app/ueb-mm.js (Multimeter), 4c app/ueb-labor.js (20 Presets)
- (Neustart 12:39 UTC) Geprüft: ueb-mm.js und ueb-labor.js existieren, node --check OK, alle 20 Labor-Presets vorhanden -> 4b/4c FERTIG
- Nächster: Baustein 5 sw.js + manifest + icons, dann 6 Test
- Baustein 5 FERTIG: app/icon.svg, icon-180/192/512/maskable-512.png (bau/icons.cjs), manifest.webmanifest, app/sw.js (V=ew-<VERSION aus app.js>, PRUEF sha256, KERN/REST; Update wartet auf postMessage 'jetzt'), bau/sw-liste.mjs (nach jeder Änderung laufen lassen!)
- Nächster: Baustein 6 bau/test.cjs (Server python -m http.server im app-Ordner), Smoke-Test, dann Übungen einzeln
- Test-Bausteine: bau/test-gemein.cjs (Server, Fehler, Tippflächen), bau/test-alle-uebungen.cjs (alle 64 Übungsteile rendern: OK, keine Fehler; Prüfbericht bau/pruef/alle-uebungen.txt)
- Fix: Chip-Pins Tippfläche größer (sp bis 42/46, volle Höhe)
- Nächster: bau/test.cjs (Ansichten 3 Viewports, Lektion 1 + Quiz, Löser je Engine, Assistent alle Bäume, offline)
- bau/test-loeser.cjs: löst ALLE 64 Übungsteile bis „Geschafft“ (Labor: kreis+ohm gezielt, Rest Regler/Knöpfe bewegt) -> alles OK
- Fixes: CSS .ring traf auch Widerstands-Ringe (jetzt svg.ring); unsichtbares „Sicherung defekt“-Schild fing Tipps auf Ω ab (pointer-events none für .glow/.pk/.sich/text); Multimeter hochkant kleiner (31vh)
- Nächster: Fallback-dispatch-Zähler im Löser, test-ansichten.cjs (3 Viewports, Bilder, Tippflächen), Assistent alle Bäume, offline
- bau/test-ansichten.cjs (3 Viewports x 16 Seiten, Von-null-Quiz, Assistent 7 Bäume/90 Knoten, Offline). Fixes: .chip bricht um (Fall-Seite lief 101px über), Speichern sofort bei pagehide/visibilitychange, Löser ohne Notklicks
- Fixes: [hidden] versteckt jetzt wirklich (Zurück-Pfeil auf Startseite), Multimeter quer an Höhe angepasst, Werkstattname in Fall-Daten neutralisiert (bau/daten_bauen.py NEUTRAL + dienste_de), Daten neu gebaut (OK 47)
- Prüfbilder gesehen: Start/Ohm/Farbcode/Multimeter/Paare/Platine/Fall 428, Start+MM 926x428, Start 760x1000 – ok
- Nächster: test-update.cjs (SW-Update-Banner), sw-liste neu, Endlauf aller Tests, Bericht
- bau/test-update.cjs: Update-Banner + „Jetzt laden“ 3/3 ok. Fixes: Reload nach Tipp auch in der Erst-Sitzung (gewollt-Flag), Banner auch wenn Update schon vor Listener lief, reg.update() bei Rückkehr in die App, Cache-Name = V + PRUEF (keine gemischten Fassungen)
- Nächster: Endlauf (sw-liste, node --check, alle-uebungen, loeser, ansichten), Prüfbilder Sicher/Start ohne Pfeil, Bericht
- ENDLAUF OK (13:5x UTC): node --check alle JS; Löser 69/69 Übungsteile „Geschafft“, 0 Notklicks; Ansichten 3 Viewports ohne Überlauf/Konsolenfehler; Quiz von null + Freischalten + Speichern nach Neuladen; Assistent 7 Bäume/90 Knoten; Offline ok; Update-Banner ok. sw.js PRUEF 9304f0127107771e, V ew-1.0.0
- ABGESCHLOSSEN. Bericht an Hauptsitzung geschickt. Veröffentlichen macht die Hauptsitzung (Ordner app/ hochladen; bau/ nicht).
