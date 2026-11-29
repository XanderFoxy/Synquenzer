# Fortschritt: weihnachten-originalnoten--satz-deutsch
Start 2026-11-29. Status: begonnen, Bestandsaufnahme.
Nächster Schritt: vorhandene Noten + Parser ansehen.
## Stand 1 (Bestand)
- Vorhanden (nicht anfassen): daten/noten/*-klavier.musicxml (Vorgänger), Werkzeuge _bau/klavier/werkzeug/ (ly_lesen.py, klavier_bau.py), Wikipedia-Rohtexte _bau/klavier/roh-wiki/*.wiki
- Eigener Werkzeugordner: arbeit/weihnachten-app/_bau/original-deutsch/ (quellen/, werkzeug/)
- Parallel läuft satz-international im selben Zielordner daten/noten/original/ -> nur eigene IDs schreiben, deutsch.json
- Quellen-Befund: Stille Nacht Originalmelodie (de/en-wiki, Mohr-Autograph D-Dur 6/8 zweistimmig) + en-wiki "First edition"/"Contemporary"; O Tannenbaum: Anschütz 1824 sang auf Volksweise aus Mildheimischem Liederbuch 1799 ("Es lebe hoch der Zimmermannsgeselle"), heute Lauriger-Horatius-Melodie; O du fröhliche, Leise rieselt: Melodie-Score in de-wiki
Nächster Schritt: Rest der Wiki-Scores (Ros, Kinderlein, Alle Jahre, Kling) + WebSearch Originalfassungen
## Stand 2 (Recherche weitgehend fertig)
- Netz: nur *.wikipedia.org (curl); WebFetch/IMSLP/Commons/sachsen.de geblockt; WebSearch nur Zusammenfassungen
- Quellen gesichert: _bau/original-deutsch/quellen/en__*.wiki (Kinderlein, Alle Jahre, O Tannenbaum, Leise rieselt, O sanctissima) + _bau/klavier/roh-wiki/de__*.wiki
- Befunde je Lied (für deutsch.json):
  * Stille Nacht: Urschrift Gruber 1818 verschollen; älteste erhaltene = Mohr-Autograph ca. 1820–25, D-Dur 6/8, 2 Stimmen + Gitarre, verziert (dis/cis-Nebennoten, Pause nach "Nacht", Steigerung "Schlafe in himmlischer Ruh" tiefer: cis-cis-cis-e-d-cis statt e-e-g-e-cis); Text "heilige Paar", "Holder Knab' im lockigten Haar", "Schlafe". Heute schlichter, oft C-/B-Dur, z. T. 3/2 (ORF).
  * O Tannenbaum: Anschütz 1824 Text "Wie treu sind deine Blätter" (heute "grün"); Melodie Volksweise (Mildheim 1799 "Es lebe hoch der Zimmermannsgeselle"); de-wiki: später Lauriger-Horatius-Melodie -> Form 1824 unsicher
  * O du fröhliche: Falk 1816 "Allerdreifeiertagslied", Erstdruck Bericht 30.1.1817; Text "Freue, freue dich, Christenheit" (ohne "o"), Schreibung "fröliche"; Melodie O sanctissima 1792 (European Magazine, 2 Stimmen + Bass), Tonart unbekannt
  * Leise rieselt: Ebel 1895 nur Text ("liegt der See", heute "ruht"); Melodie Herkunft unbelegt
  * Es ist ein Ros: Praetorius Musae Sioniae VI Nr. 53, 1609; Satz 4-stimmig aus de-wiki (Alt T.4: de "d c4 c" vs en "d c2" -> de genommen, vermerkt); Text 1609 "als uns die Alten sungen, aus Jesse kam die Art"
  * Ihr Kinderlein: Schulz 1794 ("Wie reizend, wie wonnig"), Eickhoff 1832 änderte Schlusswendung (EG 43), GL 248 = 1794-Schluss; Wiki-Noten = welche? unbekannt
  * Alle Jahre wieder: Hey 1837 Text, Silcher 1842 Melodie (Zwölf Kinderlieder ... Speckter); Erstdruck-Tonart unbekannt
  * Kling Glöckchen: Enslin 1854, Erstausgabe-Melodie von Wilhelm Speyer = NICHT die heutige; heutige Melodie anonym, belegt 1862 (Oberhoffer)
Nächster Schritt: Bauwerkzeug _bau/original-deutsch/werkzeug/satz.py (LilyPond-relative + Akkorde + \rest) schreiben
## Stand 3 (Plan festgelegt)
- Plan je Lied: original = älteste erreichbare/belegte Fassung (Text+Melodie wie belegt, schlichter Satz: Melodie+Bass oder Originalsatz); standard = heutige Textfassung + Klaviersatz (eigener Satz)
- Echte Erstfassung im Notentext belegt: Stille Nacht (Mohr-Autograph via Wikipedia), Ros (Praetorius-Satz). Textunterschiede belegt: O Tannenbaum (treu/grün), Leise rieselt (liegt/ruht), O du fröhliche (fröliche, ohne "o"). Nur Melodie wie heute (Erstfassung NICHT eingesehen): Kinderlein, Alle Jahre, Kling (1854 Speyer-Melodie fehlt) -> unsicher markieren
- Tonarten: SN D, OT G, OdF C, LR G, Ros F, IK D, AJ D, KG F
Nächster Schritt: werkzeug/satz.py schreiben
## Stand 4 (16 Dateien gebaut + geprüft)
- Werkzeug: _bau/original-deutsch/werkzeug/satz.py (Parser+MusicXML+Prüfung), lieder_deutsch.py (Daten), bauen.py, parser_test.mjs
- 16 Dateien: daten/noten/original/<id>-original.musicxml + <id>-standard.musicxml (ids: stille-nacht, o-tannenbaum, o-du-froehliche, leise-rieselt-der-schnee, es-ist-ein-ros-entsprungen, ihr-kinderlein-kommet, alle-jahre-wieder, kling-gloeckchen)
- Eigene Prüfung 0 Fehler; einlesen.js 0 Fehler (_bau/original-deutsch/parser-test-ergebnis.txt); Bau-Bericht _bau/original-deutsch/bau-bericht.json
- Ros original: Einklang Alt/Tenor (T. 3/4 und 8/9) = original, im Kopf vermerken
Nächster Schritt: music21-Prüflauf (venv-m21), Sichtprüfung, dann deutsch.json
## Stand 5
- music21-Prüflauf 0 Probleme (_bau/original-deutsch/m21-pruefung.json); Sichtprüfung mit Notensatz der Klavier-App (sicht/*.png, nur für mich): Stille Nacht orig, Ros orig, Kling std, Tannenbaum std ok
Nächster Schritt: werkzeug/json_bauen.py -> daten/noten/original/deutsch.json
## Stand 6 – FERTIG
- deutsch.json geschrieben (8 Lieder, Felder id/titel/komponist/texter/jahr/original{datei,etikett,art,als_erstfassung_belegt,fassung,tonart,takt,takte,begleitung,quelle,was_anders_als_heute}/standard{...}/lizenz_hinweise/unsicher/weiterlesen/geprueft)
- Alle Prüfungen grün: eigene Prüfung 0, einlesen.js 0, music21 0, xmllint ok; node --check der .mjs/.cjs ok
- Offen für Hauptsitzung: Dateien in App/Service-Worker aufnehmen (sw.js nicht angefasst); Anzeige-Etikett original.etikett nutzen (ehrlich: 3 Lieder ohne belegte Erstfassung)
