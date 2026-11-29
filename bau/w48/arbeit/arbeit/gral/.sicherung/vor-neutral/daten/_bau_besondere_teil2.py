#!/usr/bin/env python3
# Teil 2: Kategorien 6-10 (Taschen-Synth, Handpan, Theremin, Loop-Station, Gesten)

def amz(q):
    return {"shop": "Amazon.de (Suche)", "url": "https://www.amazon.de/s?k=" + q.replace(" ", "+")}

def her(url):
    return {"shop": "Hersteller", "url": url}

ST = "ca., Stand Nov 2026"

K6 = {
    "id": "taschen-synth",
    "name": "Taschen-Synths (Stylophone, Pocket Operator & Co.)",
    "warum_wichtig": "Ein Instrument für die Hosentasche: spontan Musik machen ohne Steckdose, Kabel und Laptop.",
    "gral": {
        "produkt": "Pocket Operator PO-33 K.O!",
        "hersteller": "Teenage Engineering",
        "preis_ca_eur": 95,
        "preis_hinweis": ST + "; aus_wissen",
        "warum": "Ein Sampler im Taschenrechnerformat mit eingebautem Mikrofon: Man nimmt Stimme, Klopfen oder Musik direkt auf, verteilt sie auf Melodie- und Drum-Plätze und baut mit dem 16-Schritt-Sequencer ganze Songs aus verketteten Pattern. Läuft wochenlang mit zwei AAA-Batterien und hat einen Lautsprecher (aus_wissen).",
        "einzigartig": {
            "was_nur_er_kann": "Mikrofon-Sampler plus Sequencer für unter 100 € – und mehrere Pocket Operators synchronisieren sich über ein normales Klinkenkabel, ohne MIDI.",
            "gegenueber": "Stylophone hat weder Sequencer noch Sampler; Korg NTS-1 mkII hat kein Mikrofon zum Sampeln und keinen Lautsprecher.",
            "beleg": "aus_wissen (Teenage-Engineering-Produktbeschreibung, nicht neu geprüft)"
        },
        "links": [her("https://teenage.engineering/products/po"), amz("Pocket Operator PO-33")]
    },
    "preis_leistung": {
        "produkt": "Dubreq Stylophone (Original-Neuauflage)",
        "preis_ca_eur": 30,
        "preis_hinweis": ST + "; aus_wissen",
        "warum": "Der Kult-Synth seit 1968: Man tippt mit einem Metallstift auf eine Metall-Tastatur, dazu Vibrato und Lautsprecher. Bekannt aus David Bowies „Space Oddity“. Kostet so viel wie ein Mittagessen und macht sofort Spaß, auch Kindern (aus_wissen).",
        "links": [her("https://dubreq.com/"), amz("Stylophone Dubreq")]
    },
    "geheimtipp": {
        "produkt": "Korg NTS-1 digital kit mkII",
        "preis_ca_eur": 190,
        "preis_hinweis": ST + "; aus_wissen",
        "warum": "Ein Bausatz, den man ohne Löten zusammensteckt, mit Touch-Tastatur, Arpeggiator/Sequencer und hochwertigen Effekten (Hall, Delay, Modulation). Der Clou: Er lädt Oszillatoren und Effekte von Drittentwicklern (logue SDK) – für rund das Doppelte eines Pocket Operators bekommt man eine erweiterbare Klangmaschine (aus_wissen).",
        "einzigartig": {
            "was_nur_er_kann": "Neue Klangerzeuger und Effekte von anderen Entwicklern nachladen – in einem Gerät der 200-€-Klasse.",
            "gegenueber": "Pocket Operators und Stylophone haben feste Klänge.",
            "beleg": "aus_wissen (Korg-Produktbeschreibung logue SDK, nicht neu geprüft)"
        },
        "worauf_die_leute_schwoeren": "Sinngemäß: klingt deutlich größer als es aussieht, vor allem die Effekte; mit Fremd-Oszillatoren fast unendlich erweiterbar (aus_wissen).",
        "links": [her("https://www.korg.com/"), amz("Korg NTS-1 mkII")]
    },
    "alternativen": [
        {"produkt": "Teenage Engineering EP-133 K.O. II", "wofuer": "großer Bruder des PO-33: Sampler-Groovebox mit mehr Speicher und Pads (aus_wissen)", "preis_ca_eur": 300},
        {"produkt": "Stylophone Gen X-1", "wofuer": "analoger Stylophone mit LFO, Hüllkurve und Delay (aus_wissen)", "preis_ca_eur": 80},
        {"produkt": "Pocket Operator PO-20 Arcade / PO-35 Speak", "wofuer": "Chiptune-Klänge bzw. Sprach-Synth (aus_wissen)", "preis_ca_eur": 70},
        {"produkt": "Korg Volca-Serie", "wofuer": "etwas größer, eigene Lautsprecher, Sync untereinander (aus_wissen)", "preis_ca_eur": 150}
    ],
    "worauf_achten": [
        "Eingebauter Lautsprecher oder nur Kopfhörer/Line-Out?",
        "Sync mit anderen Geräten (Klinke, MIDI, USB).",
        "Batterie oder Akku – und wie lange er hält.",
        "Speichert er Pattern/Songs?",
        "Bauweise: Pocket Operators sind offene Platinen und brauchen eine Hülle."
    ],
    "vermeiden": [
        "Pocket Operator ohne Schutzhülle in der Hosentasche tragen – Display und Platine sind offen (aus_wissen).",
        "Billig-Kopien des Stylophone ohne Markenangabe.",
        "Taschen-Synths als Studio-Ersatz erwarten – sie sind Ideen- und Spaßgeräte."
    ],
    "quellen": [
        {"titel": "Teenage Engineering: Pocket Operators", "url": "https://teenage.engineering/products/po", "art": "hersteller"},
        {"titel": "Dubreq: Stylophone", "url": "https://dubreq.com/", "art": "hersteller"},
        {"titel": "Korg (Herstellerseite)", "url": "https://www.korg.com/", "art": "hersteller"},
        {"titel": "r/pocketoperators", "url": "https://www.reddit.com/r/pocketoperators/", "art": "reddit"}
    ],
    "sicherheit": "aus_wissen",
    "neu_pruefen": "2027-03 (Preise prüfen; Kategorie wurde ohne Websuche erstellt)"
}

K7 = {
    "id": "handpan",
    "name": "Handpan – elektronisch und akustisch",
    "warum_wichtig": "Die Handpan klingt sofort schön und meditativ; elektronische Modelle bringen Kopfhörerbetrieb, beliebige Tonleitern und MIDI dazu.",
    "gral": {
        "produkt": "Neotone One Digital Handpan",
        "hersteller": "Neotone",
        "preis_ca_eur": 2800,
        "preis_hinweis": ST + "; je nach Thomann-Länderseite ca. 2.690–2.899 €, B-Ware günstiger",
        "warum": "Eine digitale Handpan in echter Handpan-Form mit Mulde (Dimple) in den Tonfeldern. Die Sensoren erkennen Anschläge von 20 bis 5.000 g auf 0,5 cm genau, die Verzögerung liegt bei 5 ms, MIDI ist eingebaut. Jede Tonleiter lässt sich programmieren.",
        "einzigartig": {
            "was_nur_er_kann": "Fühlt sich durch die Dimple-Form und die positionsgenaue Sensorik fast wie eine echte Pan an – ein Käufer schreibt, sie sei die einzige digitale Handpan, die einer akustischen in Klang und Gefühl wirklich nahekommt –, kann aber jede Tonleiter spielen.",
            "gegenueber": "Roland Mood Pan hat 9 flache Pads; die Lumen Handpan ist an ihre Tonart gebunden; eine akustische Handpan hat genau eine Tonleiter.",
            "beleg": "Thomann-Produktangaben (20–5.000 g, 0,5 cm, 5 ms, MIDI) und Kundenrezension."
        },
        "links": [{"shop": "Händler (Thomann)", "url": "https://www.thomann.de/de/neotone_one_digital_handpan_ash.htm"}, amz("Neotone Handpan")]
    },
    "preis_leistung": {
        "produkt": "Roland Mood Pan MN-10",
        "preis_ca_eur": 520,
        "preis_hinweis": ST + "; Thomann ca. 519 $ (30-Tage-Bestpreis 555 $), US-Handel 610–660 $",
        "warum": "Elektronische Handtrommel mit 9 drucksensitiven Feldern (eines davon zum Steuern), 12 Klängen und 13 Effekten. Die Felder lassen sich auf Tonleitern legen, falsche Töne sind unmöglich. Bluetooth für Audio und MIDI, USB-C, 6 AA-Batterien für bis zu 5 Stunden, App Mood Pan Plus.",
        "links": [{"shop": "Händler (Thomann)", "url": "https://www.thomann.de/de/roland_mn_10_mood_pan.htm"}, amz("Roland Mood Pan")]
    },
    "geheimtipp": {
        "produkt": "Sela Harmony Handpan (akustisch, Edelstahl)",
        "preis_ca_eur": 950,
        "preis_hinweis": "aus_wissen; je nach Tonleiter und Händler",
        "warum": "Ein echtes Instrument mit 9 Tönen aus Edelstahl von einem großen Percussion-Hersteller, laut Sela eines seiner meistverkauften Modelle wegen des Preis-Leistungs-Verhältnisses. Für rund ein Drittel der Neotone bekommt man den echten Klang, braucht nie Strom oder Software-Updates und kann es wiederverkaufen.",
        "einzigartig": {
            "was_nur_er_kann": "Echter akustischer Handpan-Klang mit Obertönen und Resonanz, kein Lautsprecher dazwischen.",
            "gegenueber": "Neotone und Mood Pan klingen über Lautsprecher bzw. Kopfhörer; Billig-Handpans haben oft unsaubere Stimmung (aus_wissen).",
            "beleg": "Sela-Herstellerseite (Harmony: Edelstahl, ideal für Einsteiger, Bestseller wegen Preis-Leistung)."
        },
        "worauf_die_leute_schwoeren": "In Handpan-Kreisen gilt sinngemäß: lieber das Einsteigermodell eines bekannten Herstellers als eine Billig-„Handpan“ von Marktplätzen; als Anfänger-Tonleiter wird meist D Kurd empfohlen (aus_wissen + Händlerratgeber).",
        "links": [her("https://selapercussion.com/en/"), amz("Sela Harmony Handpan")]
    },
    "alternativen": [
        {"produkt": "Neotone Mutant", "wofuer": "größere Digital-Handpan mit 6 Bereichen und 18 Tonfeldern; Kritik an Software und Kopfhörerausgang", "preis_ca_eur": 3800},
        {"produkt": "Lumen Handpan", "wofuer": "elektronisch mit 360°-Klang, aber an die Tonart gebunden; Kritik am Kundendienst", "preis_ca_eur": 1500},
        {"produkt": "Yishama Handpan", "wofuer": "akustische Oberklasse; außerhalb der EU gefertigt, Zoll und MwSt kommen dazu (Preis aus_wissen)", "preis_ca_eur": 3000},
        {"produkt": "Stahlzungentrommel (Steel Tongue Drum)", "wofuer": "günstiger Einstieg mit ähnlich ruhigem Klang, aber deutlich einfacher (aus_wissen)", "preis_ca_eur": 100}
    ],
    "worauf_achten": [
        "Tonleiter: D Kurd gilt als einsteigerfreundlich; elektronische Modelle erlauben Wechsel.",
        "Material: Edelstahl (rostfrei) oder Nitrierstahl (wärmer, braucht Pflege).",
        "Elektronisch: Anschlagempfindlichkeit, auch leise Schläge müssen ankommen.",
        "Kopfhörer- und MIDI-Anschluss, Akku- bzw. Batterielaufzeit.",
        "Hersteller mit Service und Nachstimm-Angebot."
    ],
    "vermeiden": [
        "Billig-„Handpans“ von Marktplätzen mit unsauberer Stimmung (aus_wissen).",
        "Roland Mood Pan, wenn man sehr leise spielt: Thomann-Nutzer (Ø 3/5) berichten, dass sanfte Anschläge selbst bei höchster Empfindlichkeit nicht auslösen.",
        "Kleine E-Handpan-Marken ohne Kundendienst – laut Instruments du Monde verschwinden solche Marken oft schnell.",
        "Neotone Mutant ohne Probe: Kritik an asymmetrischem Ding, langen Ladezeiten und schwachem Kopfhörerausgang."
    ],
    "quellen": [
        {"titel": "Thomann: Neotone One Digital Handpan", "url": "https://www.thomann.de/de/neotone_one_digital_handpan_ash.htm", "art": "test"},
        {"titel": "Thomann: Roland MN-10 Mood Pan", "url": "https://www.thomann.de/de/roland_mn_10_mood_pan.htm", "art": "test"},
        {"titel": "TechRadar: Roland Mood Pan hands-on", "url": "https://www.techradar.com/audio/this-digital-hand-pan-is-as-useful-for-meditation-as-it-is-for-learning-the-minecraft-soundtrack", "art": "test"},
        {"titel": "Gearnews: Roland Mood Pan", "url": "https://www.gearnews.com/?p=223421", "art": "presse"},
        {"titel": "Sound On Sound: Lumen Handpan", "url": "https://www.soundonsound.com/reviews/lumen-handpan", "art": "test"},
        {"titel": "Instruments du Monde: Electronic handpan", "url": "https://instruments-du-monde.com/en-ie/blogs/handpan/electronic-handpan", "art": "presse"},
        {"titel": "Sela: Which Handpan is right for me?", "url": "https://selapercussion.com/en/?p=14325", "art": "hersteller"},
        {"titel": "Instruments du Monde: Best handpan comparison", "url": "https://instruments-du-monde.com/en/blogs/handpan/best-handpan-comparison", "art": "presse"}
    ],
    "sicherheit": "teilweise",
    "neu_pruefen": "2027-06 (Mood-Pan-Firmware zur Anschlagempfindlichkeit; neue E-Handpans)"
}

K8 = {
    "id": "theremin",
    "name": "Theremin (Spielen ohne Berührung)",
    "warum_wichtig": "Das einzige Instrument, das man spielt, ohne es zu berühren – die Hände in der Luft bestimmen Tonhöhe und Lautstärke.",
    "gral": {
        "produkt": "Etherwave Theremin",
        "hersteller": "Moog",
        "preis_ca_eur": 800,
        "preis_hinweis": ST + "; Liste 899 $, oft um 750 $; UK ca. 859 £; Verfügbarkeit 2026 uneinheitlich (ein Händler meldet „eingestellt“, andere führen es)",
        "warum": "Klassisches analoges Theremin nach dem Überlagerungs-Prinzip (Heterodyn) wie das Original von 1920, mit Antennen für Tonhöhe und Lautstärke. Die Neuauflage von 2022 hat zusätzlich CV-Ausgänge, um Modular-Synths mit den Händen zu steuern. In Foren das am häufigsten empfohlene Instrument für alle, die richtig Theremin lernen wollen.",
        "einzigartig": {
            "was_nur_er_kann": "Echter analoger Heterodyn-Klang mit stufenloser Tonhöhe und natürlichem Vibrato – plus CV-Ausgänge für Modularsysteme.",
            "gegenueber": "Moog Theremini und Open.Theremin arbeiten digital; Stylophone-Theremin und Spielzeugmodelle haben kaum Tonumfang und Präzision.",
            "beleg": "Synthtopia (Etherwave: klassischer Klang plus moderne Modular-Anschlüsse), Moog-Forum und Kaufberatungen."
        },
        "links": [her("https://www.moogmusic.com/"), amz("Moog Etherwave Theremin")]
    },
    "preis_leistung": {
        "produkt": "Moog Theremini",
        "preis_ca_eur": 430,
        "preis_hinweis": ST + "; ab ca. 428 € (Preisvergleich), US 399 $",
        "warum": "Digitales Theremin mit einstellbarer Tonkorrektur: Bei 100 % rastet jede Handposition auf einen Ton der gewählten Tonleiter (21 Skalen) ein, bei 0 % spielt man frei. Ein Stimmgerät auf dem Display zeigt den Ton. Wie Stützräder beim Fahrrad – man dreht die Hilfe nach und nach herunter.",
        "links": [her("https://www.moogmusic.com/"), amz("Moog Theremini")]
    },
    "geheimtipp": {
        "produkt": "Open.Theremin V4 (Gaudi Labs)",
        "preis_ca_eur": 170,
        "preis_hinweis": "2022 ca. 151 $ fertig gebaut, auch als Bausatz; aktuellen Preis bei gaudi.ch prüfen",
        "warum": "Quelloffenes Theremin auf Arduino-Basis für rund ein Fünftel des Etherwave. Es hat CV-Ausgänge für Tonhöhe und Lautstärke und passt auch als Modul ins Eurorack. Eine MIDI-Firmware aus der Community gibt es. Man kann alles selbst umprogrammieren.",
        "einzigartig": {
            "was_nur_er_kann": "Vollständig offene Hard- und Software – Klang und Verhalten lassen sich selbst verändern, MIDI per Community-Firmware.",
            "gegenueber": "Moog Etherwave und Theremini sind geschlossene Systeme.",
            "beleg": "ModularGrid-Eintrag (Antennen, Audio, Gate, CV Pitch/Volume) und Theremin-World-Forum (MIDI-Firmware V1.0, März 2022)."
        },
        "worauf_die_leute_schwoeren": "Gemischt: viele lieben den Klang fürs Geld, andere sagen, bei der Spielbarkeit liegen analoge Modelle wie das Etherwave vorn.",
        "links": [her("https://www.gaudi.ch/OpenTheremin/"), amz("Open Theremin")]
    },
    "alternativen": [
        {"produkt": "Moog Claravox Centennial (gebraucht)", "wofuer": "Oberklasse mit analogem und digitalem Modus, Tonleiter-Quantisierung, MIDI, CV und Presets; limitiert, neu kaum noch erhältlich", "preis_ca_eur": 1500},
        {"produkt": "Dubreq Stylophone Theremin", "wofuer": "Spaß-Einstieg für wenig Geld, kein ernsthaftes Theremin (aus_wissen)", "preis_ca_eur": 70}
    ],
    "worauf_achten": [
        "Analog (Heterodyn) für klassischen Klang oder digital mit Tonkorrektur zum Lernen.",
        "Tonhöhenfeld: wie linear und stabil (Abstand pro Oktave).",
        "Anschlüsse: CV, MIDI, USB für DAW und Modular.",
        "Stativ- bzw. Mikrofonstativ-Gewinde für sauberen Stand.",
        "Störquellen im Raum (Metall, Handys) beeinflussen die Antennen."
    ],
    "vermeiden": [
        "Theremini-Menüs unterschätzen – ein Käufer nennt die Bedienung für ein Einsteigergerät unnötig kompliziert.",
        "Bei voller Tonkorrektur Vibrato erwarten – Sound On Sound: bei höchster Stufe verschwindet es.",
        "Billige Spielzeug-Theremine mit nur einer Antenne als „richtiges“ Theremin kaufen."
    ],
    "quellen": [
        {"titel": "Synthtopia: Moog Etherwave Theremin mit Modular-Anschlüssen", "url": "https://www.synthtopia.com/content/tag/moog-etherwave-theremin/", "art": "presse"},
        {"titel": "Moog-Forum: Etherwave-Diskussion", "url": "https://forum.moogmusic.com/viewtopic.php?p=185191", "art": "reddit"},
        {"titel": "MusicRadar: Moog Etherwave Theremin review", "url": "https://www.musicradar.com/reviews/tech/moog-etherwave-theremin-179236", "art": "test"},
        {"titel": "Sound On Sound: Moog Theremini", "url": "https://www.soundonsound.com/reviews/moog-theremini", "art": "test"},
        {"titel": "Keyboard Magazine: Moog Theremini reviewed", "url": "https://www.keyboardmag.com/gear/moog-theremini-reviewed", "art": "test"},
        {"titel": "MusicRadar: Moog Claravox Centennial", "url": "https://musicradar.com/news/moogs-new-claravox-centennial-theremin-could-be-the-ultimate-hands-off-instrument", "art": "presse"},
        {"titel": "ModularGrid: Gaudi.ch OpenTheremin V4", "url": "https://modulargrid.net/e/modules/view/41699", "art": "presse"}
    ],
    "sicherheit": "teilweise",
    "neu_pruefen": "2027-03 (Etherwave-Verfügbarkeit bei Moog/inMusic; Claravox-Nachfolger)"
}

K9 = {
    "id": "loop-station",
    "name": "Loop-Stationen (Looper)",
    "warum_wichtig": "Ein Looper macht aus einer Person eine ganze Band: Stimme, Beat und Instrument werden live übereinandergeschichtet.",
    "gral": {
        "produkt": "RC-505 MKII",
        "hersteller": "Boss",
        "preis_ca_eur": 580,
        "preis_hinweis": ST + "; aus_wissen",
        "warum": "Tisch-Loopstation mit fünf synchronen Stereospuren, jede mit eigenem Fader und eigenen Spur-Effekten, dazu Eingangseffekte für Stimme und Instrument, Mikrofoneingang mit Phantomspeisung und MIDI. Das Standardgerät der Beatbox- und Live-Looping-Szene; mehrere Kaufberatungen 2026 nennen es Testsieger (aus_wissen für Details).",
        "einzigartig": {
            "was_nur_er_kann": "Fünf Loop-Spuren gleichzeitig mit den Händen spielen und mischen – jede mit eigenem Fader und eigenen Live-Effekten; gilt als Wettbewerbsgerät der Loopstation-Kategorie bei der Grand Beatbox Battle (aus_wissen).",
            "gegenueber": "Fußlooper wie RC-600, RC-5 und Sheeran Looper werden mit den Füßen bedient und haben keine Spurfader für die Hände; der Boss RC-202 hat nur zwei Spuren.",
            "beleg": "aus_wissen (Boss-Produktunterlagen); Einstufung als Editor's Choice in einer Kaufberatung 2026."
        },
        "links": [her("https://www.boss.info/global/products/rc-505mk2/"), amz("Boss RC-505 MKII")]
    },
    "preis_leistung": {
        "produkt": "Boss RC-5",
        "preis_ca_eur": 200,
        "preis_hinweis": ST + "; aus_wissen",
        "warum": "Kompaktes Ein-Fuß-Pedal mit 99 Speicherplätzen für Loops, rund 13 Stunden Aufnahmezeit, eingebauten Schlagzeug-Rhythmen und MIDI-Sync. Mehrere Kaufberatungen 2026 setzen es auf Platz 1 – für Üben und Songwriting reicht es den meisten (aus_wissen für Details).",
        "links": [her("https://www.boss.info/global/products/rc-5/"), amz("Boss RC-5")]
    },
    "geheimtipp": {
        "produkt": "Chase Bliss Blooper",
        "preis_ca_eur": 520,
        "preis_hinweis": ST + "; aus_wissen",
        "warum": "Ein Looper für Klangexperimente: Sogenannte Modifier verändern den Loop live (Tempo stufenlos oder in Schritten, Rückwärts, Filter, Stottern, Ausdünnen) und lassen sich als neue Schicht festschreiben. Für etwa den Preis eines RC-505 MKII bekommt man statt mehr Spuren einen Looper, der Loops in neue Klänge verwandelt (aus_wissen).",
        "einzigartig": {
            "was_nur_er_kann": "Effekte und Tempoänderungen auf den Loop anwenden und das Ergebnis als neue Schicht speichern – der Loop entwickelt sich beim Spielen weiter (aus_wissen).",
            "gegenueber": "Boss RC-Serie und Sheeran Looper nehmen Loops nur auf und schichten sie; Effekte gibt es dort nur als Eingangs- oder Spur-Effekt.",
            "beleg": "aus_wissen (Chase-Bliss-Handbuch, nicht neu geprüft)"
        },
        "worauf_die_leute_schwoeren": "Sinngemäß in Effektpedal-Foren: für Ambient und Sounddesign der kreativste Looper; für einfaches Üben überdimensioniert und teuer (aus_wissen).",
        "links": [her("https://www.chasebliss.com/blooper"), amz("Chase Bliss Blooper")]
    },
    "alternativen": [
        {"produkt": "Boss RC-600", "wofuer": "Fuß-Loopstation mit 6 Spuren für Gitarristen; in Kaufberatungen bester Allrounder", "preis_ca_eur": 550},
        {"produkt": "Headrush Sheeran Looper+", "wofuer": "sehr einfach, für Singer-Songwriter und Straßenmusik", "preis_ca_eur": 200},
        {"produkt": "Boss RC-202", "wofuer": "kleiner Tisch-Looper mit 2 Spuren (aus_wissen)", "preis_ca_eur": 330}
    ],
    "worauf_achten": [
        "Bedienung: Hände (Tischgerät) oder Füße (Pedal) – je nachdem, ob du dabei ein Instrument hältst.",
        "Anzahl der Spuren und ob sie synchron laufen.",
        "Eingänge: Mikrofon mit Phantomspeisung, Instrument, Stereo.",
        "Sync: MIDI-Clock zu Drumcomputer oder DAW.",
        "Speicherplätze und Rückgängig-Funktion."
    ],
    "vermeiden": [
        "Einen Tisch-Looper für Gitarre im Stehen kaufen – dann fehlen die Hände.",
        "Zu viele Spuren zum Lernen – ein einfacher Looper wird häufiger benutzt (aus_wissen).",
        "Affiliate-Bestenlisten blind vertrauen – die Testsieger unterscheiden sich je nach Seite stark."
    ],
    "quellen": [
        {"titel": "Guitar World: Best looper pedals 2026", "url": "https://www.guitarworld.com/features/best-looper-pedals", "art": "test"},
        {"titel": "Guitar Player: Best looper pedals 2026", "url": "https://www.guitarplayer.com/gear/best-looper-pedals", "art": "test"},
        {"titel": "Guitar.com: Best looper pedals", "url": "https://guitar.com/guides/buyers-guide/best-looper-pedals/", "art": "test"},
        {"titel": "MusicRadar: Best looper pedals", "url": "https://www.musicradar.com/news/best-looper-pedals", "art": "test"},
        {"titel": "r/looperpedals", "url": "https://www.reddit.com/r/looperpedals/", "art": "reddit"}
    ],
    "sicherheit": "teilweise",
    "neu_pruefen": "2027-03 (Preise; mögliche Nachfolger der RC-Serie)"
}

K10 = {
    "id": "gesten-instrumente",
    "name": "Gesten-Instrumente & Bewegungs-Controller",
    "warum_wichtig": "Bewegung wird Musik: Hände, Finger oder ein geschütteltes Gerät steuern Töne und Effekte.",
    "gral": {
        "produkt": "MI.MU Gloves",
        "hersteller": "MI.MU",
        "preis_ca_eur": 3000,
        "preis_hinweis": "aus_wissen; Preis stark schwankend, Kleinserie",
        "warum": "Handschuhe mit Sensoren für die Beugung jedes Fingers und die Lage der Hand im Raum, dazu Vibrationsrückmeldung. In der Software Glover legt man fest, welche Geste welchen MIDI- oder OSC-Befehl auslöst. Mitentwickelt von der Musikerin Imogen Heap (aus_wissen).",
        "einzigartig": {
            "was_nur_er_kann": "Fingerbeugung und Handhaltung getrennt erkennen – eine Faust, ein Fingerzeig oder eine Drehung lösen jeweils eigene Klänge und Effekte aus (aus_wissen).",
            "gegenueber": "MIDI-Ringe wie Genki Wave messen nur die Bewegung der Hand, nicht die Finger; Orba misst Berührung und Bewegung des Geräts.",
            "beleg": "aus_wissen (MI.MU-Herstellerangaben, nicht neu geprüft)"
        },
        "links": [her("https://mimugloves.com/"), amz("MiMu Gloves")]
    },
    "preis_leistung": {
        "produkt": "Artiphon Orba 2",
        "preis_ca_eur": 120,
        "preis_hinweis": "aus_wissen; Verfügbarkeit prüfen",
        "warum": "Ein handgroßer Puck mit 8 Feldern und Bewegungssensoren: Tippen, Drücken, Wischen, Schütteln und Neigen erzeugen Drums, Bass, Akkorde und Melodie. Lautsprecher, Looper und MIDI für Apps und DAW sind eingebaut (aus_wissen).",
        "links": [her("https://artiphon.com/"), amz("Artiphon Orba")]
    },
    "geheimtipp": {
        "produkt": "Genki Wave (MIDI-Ring)",
        "preis_ca_eur": 300,
        "preis_hinweis": "aus_wissen",
        "warum": "Ein Ring mit Bewegungssensor und Tasten, der per Bluetooth-MIDI Synths und Effekte steuert. Man spielt normal Gitarre oder Klavier weiter und fügt mit einer Handbewegung Vibrato, Filter oder Hall hinzu – mehr Ausdruck, ohne ein neues Instrument lernen zu müssen (aus_wissen).",
        "einzigartig": {
            "was_nur_er_kann": "Gestensteuerung, während beide Hände am eigenen Instrument bleiben (aus_wissen).",
            "gegenueber": "Orba und Theremin sind eigene Instrumente; MI.MU-Handschuhe kosten ein Vielfaches und stören beim Gitarrespielen.",
            "beleg": "aus_wissen (Genki-Herstellerangaben, nicht neu geprüft)"
        },
        "worauf_die_leute_schwoeren": "Sinngemäß: Ein Ring ist das alltagstauglichste Gesten-Werkzeug, weil er beim Spielen nicht im Weg ist (aus_wissen).",
        "links": [her("https://genkiinstruments.com/"), amz("Genki Wave MIDI Ring")]
    },
    "alternativen": [
        {"produkt": "Enhancia Neova", "wofuer": "MIDI-Ring für Keyboarder mit Gesten für Pitch und Modulation (aus_wissen)", "preis_ca_eur": 300},
        {"produkt": "Ultraleap Leap Motion Controller 2", "wofuer": "Kamera erkennt beide Hände in der Luft; mit Software als MIDI-Controller (aus_wissen)", "preis_ca_eur": 150},
        {"produkt": "Moog Theremini", "wofuer": "Gesten als klassisches Instrument (siehe Kategorie Theremin)", "preis_ca_eur": 430}
    ],
    "worauf_achten": [
        "Was wird gemessen: Finger, Hand, Gerät oder Kamera-Bild?",
        "Verbindung und Latenz (Bluetooth-MIDI vs USB).",
        "Akkulaufzeit bei Auftritten.",
        "Software zum Zuordnen der Gesten (frei belegbar?).",
        "Herstellerstatus: kleine Firmen stellen Produkte manchmal ein."
    ],
    "vermeiden": [
        "Gesten-Gadgets als Ersatz für ein Instrument erwarten – sie ergänzen eher.",
        "Ohne Plan für die Zuordnung kaufen – ohne gute Mapping-Software bleibt es Spielerei.",
        "Ausgelaufene Modelle ohne App-Updates (aus_wissen)."
    ],
    "quellen": [
        {"titel": "MI.MU Gloves (Herstellerseite)", "url": "https://mimugloves.com/", "art": "hersteller"},
        {"titel": "Artiphon (Herstellerseite)", "url": "https://artiphon.com/", "art": "hersteller"},
        {"titel": "Genki Instruments (Herstellerseite)", "url": "https://genkiinstruments.com/", "art": "hersteller"},
        {"titel": "Soundbrenner: Weird and bizarre MIDI devices", "url": "https://www.soundbrenner.com/blogs/articles/weird-and-bizarre-midi-devices-6-best-midi-controllers", "art": "presse"}
    ],
    "sicherheit": "aus_wissen",
    "neu_pruefen": "2027-03 (Verfügbarkeit Orba/Genki/MI.MU; Kategorie wurde ohne Websuche erstellt)"
}

TEIL2 = [K6, K7, K8, K9, K10]
