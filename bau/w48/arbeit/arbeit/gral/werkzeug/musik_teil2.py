# Teil 2: Synth-Apps iOS, Stem-Trennung, Gesang/Pitch, Notensatz, Lern-Apps, Gehörbildung
from musik_teil1 import amz, h, q

K2 = []

# 7 ---------------------------------------------------------------- Synth iOS
K2.append({
    "id": "synth-ios",
    "name": "Synthesizer-Apps für iPad/iPhone",
    "warum_wichtig": "Gute Synth-Apps kosten einen Bruchteil von Hardware und laufen als AUv3 direkt in GarageBand, Logic, Cubasis oder Koala.",
    "gral": {
        "produkt": "Moog Animoog Z",
        "hersteller": "Moog Music",
        "preis_ca_eur": 15,
        "preis_hinweis": "ca. 10–20 € je nach Freischaltung (App Store) – Stand Nov 2026, Preis vor Kauf prüfen",
        "warum": "Der Synth, der zeigt, was ein Touchscreen kann: Klänge wandern durch eine Landschaft aus Klangfarben, gesteuert per Finger, MPE-Controller oder Modulation. Mit Moog-Filter, Hüllkurven, Delay und Arpeggiator; läuft als AUv3 und auf dem Mac.",
        "einzigartig": {
            "was_nur_er_kann": "Anisotrope Synthese: Man zeichnet einen Pfad (Orbit) durch eine zweidimensionale Karte aus Klangfarben, und der Ton bewegt sich lebendig darauf.",
            "gegenueber": "Minimoog Model D, AudioKit Synth One und Waldorf Nave arbeiten mit klassischen Oszillatoren bzw. Wavetables ohne solchen Klangraum-Pfad.",
            "beleg": "Moog-Herstellerseite"
        },
        "links": [h("Moog Music (Hersteller)", "https://www.moogmusic.com/")]
    },
    "preis_leistung": {
        "produkt": "Moog Minimoog Model D (App)",
        "preis_ca_eur": 15,
        "warum": "Für den Preis von zwei Kaffee die Moog-eigene Nachbildung des berühmtesten Synths: drei Oszillatoren, Moog-Kaskadenfilter, dazu Arpeggiator, Looper und Effekte, die das Original nicht hat. Läuft als AUv3.",
        "einzigartig": {
            "was_nur_er_kann": "Vom Hersteller des Originals selbst modellierte Model-D-Schaltung, ergänzt um Arpeggiator und Looper.",
            "gegenueber": "Andere Minimoog-artige Apps sind Nachbauten fremder Hersteller ohne die Original-Schaltungsdaten.",
            "beleg": "Moog-Herstellerseite (aus Wissen)"
        },
        "links": [h("Moog Music (Hersteller)", "https://www.moogmusic.com/")]
    },
    "geheimtipp": {
        "produkt": "AudioKit Synth One",
        "preis_ca_eur": 0,
        "warum": "Ein vollwertiger polyphoner Synth komplett kostenlos – ohne Werbung, ohne In-App-Käufe, quelloffen. Mit mehreren Oszillatoren, Filtern, Arpeggiator und Sequencer, vielen Presets von Sounddesignern und MIDI-Learn.",
        "einzigartig": {
            "was_nur_er_kann": "Der einzige wirklich tiefe iOS-Synth, der dauerhaft gratis und ohne jeden Zusatzkauf ist (Open Source).",
            "gegenueber": "Animoog Z, Model D, Nave und Drambo kosten Geld oder haben In-App-Käufe.",
            "beleg": "AudioKit-Herstellerseite"
        },
        "worauf_die_leute_schwoeren": "In iOS-Musikforen die Standard-Empfehlung für Einsteiger: 'erst Synth One, dann weiß man, was man kaufen will'.",
        "links": [h("AudioKit (Hersteller)", "https://audiokitpro.com/synth/")]
    },
    "alternativen": [
        {"produkt": "Drambo", "wofuer": "modulare Groovebox mit eingebauten Synth-Modulen", "preis_ca_eur": 25},
        {"produkt": "Waldorf Nave", "wofuer": "Wavetable-Synth von Waldorf, auch Wavetables aus Sprache", "preis_ca_eur": 20},
        {"produkt": "Korg Gadget 3", "wofuer": "viele Mini-Synths und Drum-Maschinen in einer Produktions-App", "preis_ca_eur": 40}
    ],
    "worauf_achten": [
        "AUv3-Unterstützung (mehrere Instanzen in der DAW)",
        "MPE-Unterstützung, falls man einen Ausdrucks-Controller hat",
        "Preset-Auswahl",
        "Pflege durch den Hersteller (iPadOS-Updates)",
        "In-App-Käufe vorher ansehen"
    ],
    "vermeiden": [
        "Apps ohne Updates seit Jahren – sie brechen bei neuen iPadOS-Versionen",
        "Zehn ähnliche Analog-Apps kaufen statt eine richtig zu lernen"
    ],
    "quellen": [
        q("Moog Music (Hersteller)", "https://www.moogmusic.com/", "hersteller"),
        q("AudioKit Synth One (Hersteller)", "https://audiokitpro.com/synth/", "hersteller"),
        q("Loopy-Pro-Forum (iOS-Musik-Community)", "https://forum.loopypro.com/", "reddit")
    ],
    "sicherheit": "aus_wissen",
    "neu_pruefen": "2027-06 (Preise und Pflege nach iPadOS 27 prüfen)"
})

# 8 ---------------------------------------------------------------- Stem-Trennung
K2.append({
    "id": "stem-trennung",
    "name": "Stem-Trennung (Gesang, Drums, Bass aus fertigen Songs)",
    "warum_wichtig": "Mit Stems kann man Remixe bauen, Playbacks ohne Gesang erzeugen, Instrumente heraushören und alte Aufnahmen retten.",
    "gral": {
        "produkt": "Steinberg SpectraLayers Pro (aktuelle Version)",
        "hersteller": "Steinberg",
        "preis_ca_eur": 299,
        "preis_hinweis": "ca. 299 € (Pro), günstigere Elements-Stufe – Stand Nov 2026, Version vor Kauf prüfen",
        "warum": "Trennt nicht nur Gesang, Drums, Bass und Rest, sondern auch Klavier, Gitarre, Schlagzeug-Einzelteile, Nachhall und Rauschen – und erlaubt danach, im Spektrogramm einzelne Störgeräusche wegzumalen. Im MusicRadar-Vergleich von 11 Werkzeugen auf Platz 2; in Gearspace-Threads 'das beste, das ich benutzt habe'.",
        "einzigartig": {
            "was_nur_er_kann": "Spektrale Bearbeitung mit Ebenen wie in einem Bildprogramm: Klänge im Spektrogramm markieren, ausschneiden, auf eigene Ebenen legen und dort weiterbearbeiten.",
            "gegenueber": "UVR5, LALAL.AI und die Stem-Funktionen in Logic/Ableton liefern fertige Stems, aber keine spektrale Nachbearbeitung mit Ebenen.",
            "beleg": "MusicRadar-Test 11 Stem-Tools; Gearspace 'Best stem separator 2025'"
        },
        "links": [h("Steinberg (Hersteller)", "https://www.steinberg.net/de/spectralayers/"), amz("Steinberg SpectraLayers Pro")]
    },
    "preis_leistung": {
        "produkt": "Ultimate Vocal Remover 5 (UVR5) mit Roformer-Modellen",
        "preis_ca_eur": 0,
        "warum": "Kostenlos, quelloffen und lokal: Man wählt aus vielen KI-Modellen (Demucs, MDX, BS-Roformer, Mel-Roformer); die Roformer-Modelle führen seit 2025 die Bestenlisten an. Kein Upload, keine Minutenlimits. Oberfläche etwas technisch.",
        "einzigartig": {
            "was_nur_er_kann": "Ensemble-Modus: kombiniert mehrere KI-Modelle zu einem saubereren Ergebnis – und man kann immer das neueste Spitzenmodell nachladen.",
            "gegenueber": "Logic, Ableton und Cubase nutzen je ein festes Modell; LALAL.AI und Moises sind Cloud-Dienste mit Abo und Minutenkontingent.",
            "beleg": "Gearspace: 'UVR is still the GOAT, especially with the Roformer models'; KVR-Forum 'Is UVR5 the best stem separator?'"
        },
        "links": [h("UVR (Projektseite)", "https://ultimatevocalremover.com/"), h("GitHub (Download)", "https://github.com/Anjok07/ultimatevocalremovergui")]
    },
    "geheimtipp": {
        "produkt": "Logic Pro Stem Splitter (in Logic Pro 13 enthalten)",
        "preis_ca_eur": 230,
        "preis_hinweis": "kein Extra-Preis: Teil von Logic Pro (ca. 230 € einmalig), braucht einen Mac mit Apple-Chip – Stand Nov 2026",
        "warum": "Wer einen Apple-Silicon-Mac mit Logic hat, besitzt den Sieger des MusicRadar-Vergleichs schon. Seit Logic 13 trennt er zusätzlich das Schlagzeug in Kick, Snare, Hi-Hat, Toms, Becken und Rest – ideal, um Grooves nachzubauen.",
        "einzigartig": {
            "was_nur_er_kann": "Schlagzeug aus einem fertigen Mix in sechs einzelne Kit-Spuren zerlegen, direkt in der DAW und offline.",
            "gegenueber": "Ableton 12 Suite, Cubase Pro und FL Studio trennen Drums nicht in Einzelteile; UVR braucht dafür Spezialmodelle und Zusatzschritte.",
            "beleg": "Production Expert zu Logic Pro 13; MusicRadar-Test"
        },
        "worauf_die_leute_schwoeren": "'Du hast den Gewinner vielleicht schon in deiner DAW' – Mac-Nutzer brauchen meist kein Extra-Werkzeug.",
        "links": [h("Apple (Hersteller)", "https://www.apple.com/de/logic-pro/"), h("Mac App Store", "https://apps.apple.com/de/app/logic-pro/id634148309")]
    },
    "alternativen": [
        {"produkt": "RipX DAW", "wofuer": "nach der Trennung einzelne Noten im Stem verändern", "preis_ca_eur": 100},
        {"produkt": "iZotope RX 11", "wofuer": "Restauration und Dialog-Reparatur, Music Rebalance", "preis_ca_eur": 400},
        {"produkt": "LALAL.AI", "wofuer": "Browser-Dienst ohne Installation, gute Gesangstrennung", "preis_ca_eur": 15}
    ],
    "worauf_achten": [
        "Lokal oder Cloud (Datenschutz, Minutenkontingente)",
        "Wie viele Stem-Arten (nur 4 oder auch Klavier, Gitarre, Drum-Teile)?",
        "Artefakte bei Gesang (Zischen, 'Unterwasser'-Klang)",
        "Nachbearbeitung möglich?",
        "Geschwindigkeit auf dem eigenen Rechner (GPU)"
    ],
    "vermeiden": [
        "Abos von Web-Diensten, wenn UVR5 lokal gleich gut oder besser trennt",
        "Getrennte Stems ohne Rechte veröffentlichen – Urheberrecht gilt weiter",
        "Alte Spleeter-basierte Tools: deutlich schlechter als Roformer-Modelle"
    ],
    "quellen": [
        q("I tested 11 of the best stem separation tools (MusicRadar)", "https://www.musicradar.com/music-tech/i-tested-11-of-the-best-stem-separation-tools-and-you-might-already-have-the-winner-in-your-daw", "test"),
        q("Best stem separator 2025 (Gearspace)", "https://gearspace.com/threads/best-stem-separator-2025.1443674/post-17685912", "reddit"),
        q("Is UVR5 the best stem separator? (KVR-Forum)", "https://www.kvraudio.com/forum/viewtopic.php?p=8906542", "reddit"),
        q("Logic Pro 13 splits drum stems into kit pieces (Production Expert)", "https://www.production-expert.com/production-expert-1/logic-pro-13-splits-drum-stems-into-kit-pieces-and-rebuilds-the-browser", "presse"),
        q("We tested 5 of the best stem separation tools – the best one was free (MusicRadar)", "https://www.musicradar.com/news/5-best-stem-separation-software", "test")
    ],
    "sicherheit": "teilweise",
    "neu_pruefen": "2027-03 (neue KI-Modelle erscheinen im Monatstakt)"
})

# 9 ---------------------------------------------------------------- Gesang / Pitch
K2.append({
    "id": "gesang-pitch",
    "name": "Gesangs-Tools: Tonhöhenkorrektur",
    "warum_wichtig": "Ein guter Take mit drei schiefen Tönen muss nicht neu gesungen werden – und der typische Auto-Tune-Effekt ist ein eigener Stil.",
    "gral": {
        "produkt": "Celemony Melodyne 5 editor",
        "hersteller": "Celemony",
        "preis_ca_eur": 499,
        "preis_hinweis": "editor ca. 499 €, studio ca. 849 € (mehrere Spuren gleichzeitig), assistant ca. 241 €, essential ca. 99 € – Stand Nov 2026",
        "warum": "Der Maßstab für unhörbare Korrektur: Gesang erscheint als Notenblöcke, Tonhöhe, Drift, Vibrato, Timing, Lautstärke und Formanten lassen sich pro Ton einstellen. Über ARA arbeitet es direkt in Logic, Cubase, Studio One, Reaper und ab Live 13 auch in Ableton. Alle Stufen nutzen dieselben Algorithmen.",
        "einzigartig": {
            "was_nur_er_kann": "DNA (Direct Note Access): einzelne Töne innerhalb eines Akkords – etwa in einer Gitarren- oder Klavieraufnahme – verschieben, verlängern oder umstimmen.",
            "gegenueber": "Auto-Tune Pro 11, Waves Tune, Logic Flex Pitch und Cubase VariAudio arbeiten nur einstimmig; nur RipX versucht Ähnliches, aber als eigene DAW.",
            "beleg": "Celemony-Herstellerseite; Sound On Sound 'Auto-Tune vs Melodyne'"
        },
        "links": [h("Celemony (Hersteller)", "https://www.celemony.com/de/melodyne"), amz("Melodyne 5 editor")]
    },
    "preis_leistung": {
        "produkt": "Celemony Melodyne 5 assistant",
        "preis_ca_eur": 241,
        "warum": "Gesang ist fast immer einstimmig – und dafür hat assistant alle Werkzeuge von editor (Formant, Drift, Vibrato, Lautstärke, Timing) zur Hälfte des Preises. Wer Ableton Live 13 Suite kauft, bekommt Melodyne essential bereits dazu und kann günstig aufsteigen.",
        "einzigartig": {
            "was_nur_er_kann": "Volle Melodyne-Detailbearbeitung pro Ton für einstimmiges Material zum halben editor-Preis.",
            "gegenueber": "Melodyne essential hat nur das Hauptwerkzeug; Auto-Tune Pro 11 kostet ähnlich viel, ist aber vor allem für Echtzeit gedacht.",
            "beleg": "Celemony-Editionsvergleich; MusicRadar-Test Melodyne 5.1"
        },
        "links": [h("Celemony (Hersteller)", "https://www.celemony.com/de/melodyne/what-is-melodyne"), amz("Melodyne 5 assistant")]
    },
    "geheimtipp": {
        "produkt": "Waves Tune Real-Time",
        "preis_ca_eur": 35,
        "preis_hinweis": "Waves-Plugins sind fast dauerhaft reduziert, typischerweise 30–40 € – Stand Nov 2026, aus Wissen",
        "warum": "Echtzeit-Tonhöhenkorrektur mit sehr geringer Latenz, die man schon beim Einsingen auf dem Kopfhörer hat – vom natürlichen Glätten bis zum harten Robotereffekt. Kostet im Angebot einen Bruchteil von Auto-Tune Pro.",
        "einzigartig": {
            "was_nur_er_kann": "Der harte 'Auto-Tune-Sound' live beim Aufnehmen, mit Formant-Korrektur und Tonleiter-Vorgabe, für den Preis eines Abendessens.",
            "gegenueber": "Melodyne arbeitet nicht in Echtzeit; Auto-Tune Pro 11 leistet dasselbe, kostet aber rund das Sechsfache.",
            "beleg": "Waves-Herstellerseite (aus Wissen)"
        },
        "worauf_die_leute_schwoeren": "In Produzenten-Foren die übliche Budget-Antwort auf 'Auto-Tune ist zu teuer': für Trap/Pop-Effekt reicht es.",
        "links": [h("Waves (Hersteller)", "https://www.waves.com/plugins/waves-tune-real-time"), amz("Waves Tune Real-Time")]
    },
    "alternativen": [
        {"produkt": "Antares Auto-Tune Pro 11", "wofuer": "der Original-Effekt, Harmony Player für Chorstimmen", "preis_ca_eur": 215},
        {"produkt": "Logic Flex Pitch / Cubase VariAudio", "wofuer": "schon in der DAW enthalten, für einfache Korrekturen", "preis_ca_eur": 0},
        {"produkt": "Auburn Sounds Graillon 3", "wofuer": "gratis Grundversion für Pitch-Effekte", "preis_ca_eur": 0}
    ],
    "worauf_achten": [
        "Nachträglich (Melodyne) oder Echtzeit (Auto-Tune, Waves Tune)",
        "ARA-Unterstützung in der eigenen DAW",
        "Einstimmig reicht für Gesang – mehrstimmig nur für Instrumente nötig",
        "Formant-Korrektur gegen 'Mickymaus'-Klang",
        "Was in der DAW schon enthalten ist (Flex Pitch, VariAudio, Melodyne essential in Live 13 Suite)"
    ],
    "vermeiden": [
        "Melodyne studio kaufen, wenn man nicht mehrere Spuren gleichzeitig bearbeiten muss",
        "Gesang 'totkorrigieren': jede Note auf 100 % klingt künstlich",
        "Melodyne essential für Profi-Gesang – zu wenig Werkzeuge"
    ],
    "quellen": [
        q("Auto-Tune vs Melodyne (Sound On Sound)", "https://www.soundonsound.com/reviews/auto-tune-vs-melodyne", "test"),
        q("Celemony Melodyne 5.1 review (MusicRadar)", "https://www.musicradar.com/reviews/celemony-melodyne-51", "test"),
        q("Antares Auto-Tune Pro 11 review (MusicRadar)", "https://musicradar.com/reviews/antares-auto-tune-pro-11-review", "test"),
        q("Antares Auto-Tune Pro 11 (Sound On Sound)", "https://www.soundonsound.com/reviews/antares-auto-tune-pro-11", "test"),
        q("Melodyne (Celemony)", "https://www.celemony.com/de/melodyne", "hersteller")
    ],
    "sicherheit": "teilweise",
    "neu_pruefen": "2027-06 (Melodyne 6 ist seit Jahren erwartet)"
})

# 10 ---------------------------------------------------------------- Notensatz
K2.append({
    "id": "notensatz",
    "name": "Notensatz (Noten schreiben und drucken)",
    "warum_wichtig": "Wer für Band, Chor, Orchester oder Schüler Noten schreibt, braucht sauberen Stich, schnelle Eingabe und gute Wiedergabe.",
    "gral": {
        "produkt": "Steinberg Dorico Pro 6",
        "hersteller": "Steinberg",
        "preis_ca_eur": 579,
        "warum": "Gilt als das Programm mit dem schönsten automatischen Notenbild: Abstände, Bögen, Stimmen und Seitenumbrüche stimmen meist ohne Nacharbeit. Version 6 (2025) brachte ein Korrekturlese-Panel, das Fehler auflistet, und Cutaway-Partituren. Sound On Sound: 'schliffiges Update'; Scoring Notes hebt Korrekturlesen hervor.",
        "einzigartig": {
            "was_nur_er_kann": "Automatisches Verdichten (Condensing): In der Dirigentenpartitur fasst Dorico Stimmen wie Flöte 1 und 2 selbstständig auf ein System zusammen und trennt sie wieder, wenn die Musik es verlangt.",
            "gegenueber": "Sibelius und MuseScore können das nicht automatisch; Finale wird seit August 2024 nicht mehr weiterentwickelt.",
            "beleg": "Sound On Sound: Steinberg Dorico 6; Scoring Notes 'Dorico 6 review: Proof positive'"
        },
        "links": [h("Steinberg (Hersteller)", "https://www.steinberg.net/de/dorico/"), amz("Dorico Pro 6")]
    },
    "preis_leistung": {
        "produkt": "MuseScore Studio 4",
        "preis_ca_eur": 0,
        "warum": "Kostenlos und quelloffen, mit überraschend gutem Notenbild und – das ist der Clou – realistischer Wiedergabe über die kostenlosen Muse Sounds (Orchester, Klavier, Chor). Für Schule, Band und Hobby reicht es fast immer.",
        "einzigartig": {
            "was_nur_er_kann": "Hochwertige Orchester-Samples (Muse Sounds) gratis zur Wiedergabe direkt aus der Partitur – in einer komplett kostenlosen Software.",
            "gegenueber": "Dorico SE ist gratis, aber auf 8 Spieler begrenzt; Sibelius First gibt es nur im Abo; beide klingen ohne Zusatz-Samples deutlich einfacher.",
            "beleg": "MuseScore-Herstellerseite (aus Wissen)"
        },
        "links": [h("MuseScore (Hersteller)", "https://musescore.org/de")]
    },
    "geheimtipp": {
        "produkt": "Steinberg Dorico Elements 6",
        "preis_ca_eur": 99,
        "warum": "Dieselbe Notensatz-Technik wie Dorico Pro für ein Sechstel des Preises, für Besetzungen bis zu 24 Spielern – das reicht für Band, Chor und kleines Ensemble. Sound On Sound: deckt die meisten Bedürfnisse von Schülern und Hobby-Musikern ab. Später günstiger Aufstieg auf Pro möglich.",
        "einzigartig": {
            "was_nur_er_kann": "Profi-Stichqualität von Dorico für unter 100 €, als Einmalkauf.",
            "gegenueber": "Sibelius-Stufen gibt es nur im Abo; MuseScore ist gratis, braucht für Profi-Layouts aber mehr Handarbeit.",
            "beleg": "Sound On Sound: Steinberg Dorico 6 (Elements ca. 99 $)"
        },
        "worauf_die_leute_schwoeren": "Unter Notensatz-Leuten der Rat für Umsteiger von Finale: 'Elements kaufen, und wenn man an Grenzen kommt, auf Pro upgraden'.",
        "links": [h("Steinberg (Hersteller)", "https://www.steinberg.net/de/dorico/"), amz("Dorico Elements 6")]
    },
    "alternativen": [
        {"produkt": "Avid Sibelius Ultimate", "wofuer": "Branchenstandard in Verlagen und Schulen, im Abo", "preis_ca_eur": 200},
        {"produkt": "Dorico SE 6", "wofuer": "gratis bis 8 Spieler", "preis_ca_eur": 0},
        {"produkt": "Dorico für iPad", "wofuer": "Noten auf dem Tablet, Grundfunktionen gratis", "preis_ca_eur": 0}
    ],
    "worauf_achten": [
        "Größe der Besetzung (Spieler-Limits der günstigen Stufen)",
        "Eingabe: Tastatur, MIDI-Keyboard oder Stift",
        "Wiedergabe-Klänge",
        "Austausch per MusicXML mit anderen Programmen",
        "Einmalkauf oder Abo"
    ],
    "vermeiden": [
        "Finale neu kaufen oder darauf setzen: MakeMusic hat die Entwicklung im August 2024 eingestellt",
        "Pro kaufen für Klavier-Leadsheets – Elements oder MuseScore reichen",
        "Alte Projekte nur im Finale-Format lassen – rechtzeitig als MusicXML exportieren"
    ],
    "quellen": [
        q("Steinberg Dorico 6 (Sound On Sound)", "https://www.soundonsound.com/reviews/steinberg-dorico-6", "test"),
        q("Dorico 6 review: Proof positive (Scoring Notes)", "https://www.scoringnotes.com/reviews/dorico-6/", "test"),
        q("Steinberg releases Dorico 6 (KVR Audio)", "https://www.kvraudio.com/news/steinberg-releases-dorico-6-music-notation-software-63691", "presse"),
        q("Dorico (Steinberg)", "https://www.steinberg.net/de/dorico/", "hersteller")
    ],
    "sicherheit": "teilweise",
    "neu_pruefen": "2027-05 (Dorico 7 im Zwei-Jahres-Rhythmus möglich)"
})

# 11 ---------------------------------------------------------------- Instrument lernen
K2.append({
    "id": "lern-apps-instrument",
    "name": "Lern-Apps für Instrumente (Gitarre, Klavier, Gesang)",
    "warum_wichtig": "Eine gute App hört zu, korrigiert sofort und hält dran – eine schlechte bringt nur Tasten-Nachdrücken bei.",
    "gral": {
        "produkt": "Yousician",
        "hersteller": "Yousician Ltd.",
        "preis_ca_eur": 140,
        "preis_hinweis": "Jahresabo je nach Paket ca. 100–180 €, Monatsabo deutlich teurer – Stand Nov 2026, aus Wissen",
        "warum": "Eine App für Gitarre, Klavier, Bass, Ukulele und Gesang, die über das Handy-Mikrofon hört, ob man richtig spielt. Lernpfade, Songs und Übungen sind spielerisch aufgebaut. Im deutschen Vergleich von trusted.de Testsieger (Note 1,3) vor Simply Piano und Flowkey (je 1,5).",
        "einzigartig": {
            "was_nur_er_kann": "Ein Abo für fünf Instrumente inklusive Gesang, mit Echtzeit-Erkennung auch akustischer Instrumente über das Mikrofon.",
            "gegenueber": "Flowkey und Skoove sind nur Klavier; Simply hat getrennte Apps; JustinGuitar hat keine Echtzeit-Bewertung.",
            "beleg": "trusted.de-Vergleich Klavier-Apps (Yousician 1,3)"
        },
        "links": [h("Yousician (Hersteller)", "https://yousician.com/")]
    },
    "preis_leistung": {
        "produkt": "JustinGuitar",
        "preis_ca_eur": 0,
        "warum": "Ein kompletter, sauber aufgebauter Gitarrenkurs von einem erfahrenen Lehrer, über 1.000 Lektionen kostenlos auf der Website und YouTube; die App ergänzt Übungen und Song-Begleitung. Lehrt Technik in der richtigen Reihenfolge statt nur Songs.",
        "einzigartig": {
            "was_nur_er_kann": "Vollständiger Lehrplan vom ersten Akkord bis Blues und Jazz, kostenlos und ohne Abo-Zwang.",
            "gegenueber": "Yousician, Fender Play und Simply Guitar verlangen für den Hauptinhalt ein Abo.",
            "beleg": "JustinGuitar-Website (aus Wissen); Reddit r/guitar FAQ empfiehlt ihn als Standard"
        },
        "links": [h("JustinGuitar (Hersteller)", "https://www.justinguitar.com/")]
    },
    "geheimtipp": {
        "produkt": "Piano Marvel",
        "preis_ca_eur": 120,
        "preis_hinweis": "Grundstufe gratis, Premium ca. 130 $/Jahr oder ca. 15–18 $/Monat – Stand Nov 2026",
        "warum": "Für ähnlich viel Geld wie Simply Piano oder Flowkey lernt man hier wirklich Notenlesen: Methodenkurse, große Notenbibliothek und ein standardisierter Blattspiel-Test, der den Fortschritt misst. Am besten mit MIDI-Keyboard, Mikrofon-Modus auf iOS wird besser.",
        "einzigartig": {
            "was_nur_er_kann": "SASR (Standard Assessment of Sight Reading): ein normierter Blattspiel-Test, der die Lesefähigkeit in Punkten misst und über die Zeit verfolgt.",
            "gegenueber": "Simply Piano, Flowkey, Skoove und Yousician haben keinen standardisierten Blattspiel-Test.",
            "beleg": "Piano-Marvel-Reviews (Pianist's Compass, Top Ten Reviews); App-Store-Preise"
        },
        "worauf_die_leute_schwoeren": "Bei Klavierlehrern und in Piano-Foren die App, die 'echtes Notenlesen statt Leuchttasten nachdrücken' beibringt.",
        "links": [h("Piano Marvel (Hersteller)", "https://pianomarvel.com/"), h("App Store", "https://apps.apple.com/de/app/piano-marvel-lessons-music/id1016751878")]
    },
    "alternativen": [
        {"produkt": "Flowkey", "wofuer": "Lieblingssongs am Klavier mit echtem Handvideo, ohne Spielchen", "preis_ca_eur": 120},
        {"produkt": "Simply Piano", "wofuer": "schneller, spielerischer Einstieg für Kinder und Anfänger", "preis_ca_eur": 120},
        {"produkt": "Skoove", "wofuer": "Klavier mit Notenlesen von Anfang an, KI-Rückmeldung", "preis_ca_eur": 120},
        {"produkt": "Melodics", "wofuer": "Fingerdrumming, Pads und E-Drums mit genauer Timing-Bewertung", "preis_ca_eur": 100}
    ],
    "worauf_achten": [
        "Erkennung per Mikrofon oder MIDI (MIDI ist genauer)",
        "Lernt man Notenlesen oder nur Nachspielen?",
        "Kostenlose Testphase und Kündigung",
        "Jahresabo statt Monatsabo (oft weniger als die Hälfte)",
        "Ersetzt keinen Lehrer für Haltung und Technik"
    ],
    "vermeiden": [
        "Monatsabo laufen lassen, obwohl man nicht übt",
        "Nur Gamification-Apps: Fortschritt stockt oft nach dem Anfang",
        "Mehrere Klavier-Apps gleichzeitig abonnieren"
    ],
    "quellen": [
        q("Die besten Klavier-lernen-Apps (trusted.de)", "https://trusted.de/beste-klavier-lernen-apps", "test"),
        q("Best piano learning apps (American Songwriter)", "https://americansongwriter.com/best-piano-learning-apps/", "test"),
        q("Piano Marvel review: Best lesson platform so far (Pianist's Compass)", "https://pianistscompass.com/?p=15455", "test"),
        q("Piano Marvel review (Top Ten Reviews)", "https://www.toptenreviews.com/piano-marvel-review", "test")
    ],
    "sicherheit": "teilweise",
    "neu_pruefen": "2027-03 (Abo-Preise ändern sich häufig)"
})

# 12 ---------------------------------------------------------------- Gehör & Theorie
K2.append({
    "id": "gehoer-theorie",
    "name": "Gehörbildung und Musiktheorie",
    "warum_wichtig": "Wer Intervalle, Akkorde und Stufen hört, spielt Songs schneller nach, improvisiert besser und mischt genauer.",
    "gral": {
        "produkt": "EarMaster 7",
        "hersteller": "EarMaster ApS",
        "preis_ca_eur": 60,
        "preis_hinweis": "Desktop-Lizenz bzw. App-Freischaltung/Abo – Modell je Plattform verschieden, ca. 5 €/Monat bis ca. 60 € – Stand Nov 2026, aus Wissen",
        "warum": "Das umfangreichste Gehörbildungsprogramm: Intervalle, Akkorde, Tonleitern, Akkordfolgen, Rhythmus, Blattsingen und ein Jazz-Kurs, für Anfänger bis Musikstudium. Wird in Foren und an Musikschulen am häufigsten genannt.",
        "einzigartig": {
            "was_nur_er_kann": "Bewertet Nachsingen über das Mikrofon und Rhythmus-Klopfen – man antwortet mit der Stimme statt nur per Knopf.",
            "gegenueber": "Functional Ear Trainer und Tenuto lassen nur per Antippen antworten.",
            "beleg": "EarMaster-Forum 'Is EarMaster really the best ear training app?' (häufigste Empfehlung); Herstellerseite"
        },
        "links": [h("EarMaster (Hersteller)", "https://www.earmaster.com/de/")]
    },
    "preis_leistung": {
        "produkt": "Functional Ear Trainer",
        "preis_ca_eur": 0,
        "warum": "Gratis-App nach der Methode von Alain Benbassat: Erst erklingt eine Kadenz, dann ein Ton, und man bestimmt dessen Stufe in der Tonart. So lernt man, wie Töne sich in einem Song 'anfühlen' – genau das braucht man zum Heraushören.",
        "einzigartig": {
            "was_nur_er_kann": "Trainiert konsequent funktionales Hören (Tonstufen im Tonart-Zusammenhang) statt isolierter Intervalle.",
            "gegenueber": "Die meisten Apps (auch Tenuto) trainieren Intervalle losgelöst vom Tonart-Zusammenhang.",
            "beleg": "Herstellerseite (aus Wissen); Ear-Training-Übersichten"
        },
        "links": [h("Functional Ear Trainer (Hersteller)", "https://www.miles.be/")]
    },
    "geheimtipp": {
        "produkt": "Tenuto (musictheory.net)",
        "preis_ca_eur": 4,
        "warum": "Für einmal ca. 4 € die beliebten Übungen von musictheory.net offline auf iPhone und iPad: Noten lesen, Tonleitern, Akkorde, Intervalle, Gehör, Griffbrett und Klaviatur – alle frei einstellbar. Die Website mit Lektionen ist gratis.",
        "einzigartig": {
            "was_nur_er_kann": "Über 20 frei konfigurierbare Theorie- und Gehörübungen für einen Einmalpreis von wenigen Euro, ohne Abo.",
            "gegenueber": "EarMaster und Yousician kosten im Jahr ein Vielfaches; Functional Ear Trainer deckt keine Theorie ab.",
            "beleg": "musictheory.net (aus Wissen)"
        },
        "worauf_die_leute_schwoeren": "In Theorie-Foren der Standardlink für Einsteiger: 'musictheory.net für die Lektionen, Tenuto zum Üben unterwegs'.",
        "links": [h("musictheory.net (Hersteller)", "https://www.musictheory.net/products/tenuto")]
    },
    "alternativen": [
        {"produkt": "Teoria.com", "wofuer": "kostenlose Website mit Theorie und Gehörübungen", "preis_ca_eur": 0},
        {"produkt": "SoundGym", "wofuer": "Gehörtraining für Tontechnik (Frequenzen, Kompression)", "preis_ca_eur": 80}
    ],
    "worauf_achten": [
        "Funktionales Hören (Stufen) statt nur Intervalle",
        "Antworten per Stimme oder Instrument möglich?",
        "Anpassbarer Schwierigkeitsgrad",
        "Täglich 10 Minuten üben – Erinnerungen und Statistik helfen",
        "Einmalkauf oder Abo"
    ],
    "vermeiden": [
        "Nur Intervalle mit Merksongs üben – hilft beim Heraushören von Melodien kaum",
        "Teure Abos, bevor man die Gratis-Apps ausgeschöpft hat"
    ],
    "quellen": [
        q("Is EarMaster really the best ear training app out there? (EarMaster-Forum)", "https://www.earmaster.com/forum/viewtopic.php?p=38483", "reddit"),
        q("Best ear training apps in 2026: an honest comparison", "https://fifths-marketing.pages.dev/blog/best-ear-training-apps/", "test"),
        q("Tenuto (musictheory.net)", "https://www.musictheory.net/products/tenuto", "hersteller")
    ],
    "sicherheit": "aus_wissen",
    "neu_pruefen": "2027-06"
})
