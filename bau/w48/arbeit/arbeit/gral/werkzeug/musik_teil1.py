# Teil 1: DAWs Desktop/mobil, Beat-Apps, Mastering, Mixing-EQ, Synth-Plugins
from urllib.parse import quote_plus


def amz(q):
    return {"shop": "Amazon.de (Suche)", "url": "https://www.amazon.de/s?k=" + quote_plus(q)}


def h(name, url):
    return {"shop": name, "url": url}


def q(titel, url, art):
    return {"titel": titel, "url": url, "art": art}


K = []

# 1 ---------------------------------------------------------------- DAW Desktop
K.append({
    "id": "daw-desktop",
    "name": "DAW am Rechner (Mac/Windows)",
    "warum_wichtig": "Die DAW ist das Herzstück: In ihr wird aufgenommen, arrangiert, gemischt – ein Wechsel später kostet Monate an Gewöhnung.",
    "gral": {
        "produkt": "Ableton Live 12 Suite (mit Gratis-Upgrade auf Live 13)",
        "hersteller": "Ableton",
        "preis_ca_eur": 599,
        "preis_hinweis": "ca. 599 €, bis zum Erscheinen von Live 13 (Anfang 2027) 20 % günstiger (ca. 479 €), Upgrade auf Live 13 Suite inklusive – Stand Nov 2026",
        "warum": "Live ist der Standard für elektronische Musik und Live-Auftritte: Die Session-Ansicht startet Clips frei und taktgenau, die Arrangement-Ansicht ist eine klassische Zeitleiste. Suite enthält 17 Instrumente, über 70 Effekte, Stem-Trennung (seit 12.3) und Max for Live. Wer Live 12 jetzt kauft, bekommt Live 13 (Step-Sequencer, ARA 2, Drum Synth, Melodyne essential in Suite) gratis.",
        "einzigartig": {
            "was_nur_er_kann": "Max for Live ist fest eingebaut: eine komplette grafische Programmierumgebung, mit der man eigene Instrumente, Effekte und Sequencer direkt in der DAW baut oder aus tausenden Community-Geräten lädt.",
            "gegenueber": "Logic, Cubase, FL Studio und Reaper haben keine eingebaute Patch-Programmierumgebung; Bitwigs The Grid ist ein Modularsystem, aber keine allgemeine Programmiersprache mit vergleichbar großer Geräte-Bibliothek.",
            "beleg": "Ableton-Herstellerseite (Max for Live); Live-13-Ankündigung 10.11.2026 (DJ Mag, Beatportal)"
        },
        "links": [h("Ableton (Hersteller)", "https://www.ableton.com/de/live/"), amz("Ableton Live 12 Suite")]
    },
    "preis_leistung": {
        "produkt": "Logic Pro (Mac, aktuell Version 13)",
        "preis_ca_eur": 230,
        "preis_hinweis": "einmalig ca. 230 € im Mac App Store (USA 199,99 $), alle Updates bisher kostenlos; alternativ im Abo Apple Creator Studio – Stand Nov 2026",
        "warum": "Für einen Einmalpreis gibt es eine komplette Profi-DAW mit riesiger Instrumenten- und Loop-Bibliothek, Session Players (Drummer, Bass, Keyboard, Synth) und Stem Splitter. Seit Logic 13 (05.11.2026) zerlegt der Stem Splitter sogar das Schlagzeug in Kick, Snare, Hi-Hat, Toms, Becken und Rest. Käufer von 2013 haben bis heute nichts nachbezahlt.",
        "einzigartig": {
            "was_nur_er_kann": "Trennt einen fertigen Mix lokal auf dem Mac in Stems und das Schlagzeug weiter in sechs Einzelteile – im normalen Kaufpreis, ohne Cloud.",
            "gegenueber": "Ableton 12 Suite, Cubase Pro und FL Studio trennen nur in grobe Stems (Gesang, Drums, Bass, Rest); im MusicRadar-Vergleich von 11 Trenn-Werkzeugen lag Logic vorn.",
            "beleg": "Production Expert zu Logic Pro 13; MusicRadar-Test 'I tested 11 of the best stem separation tools'"
        },
        "links": [h("Apple (Hersteller)", "https://www.apple.com/de/logic-pro/"), h("Mac App Store", "https://apps.apple.com/de/app/logic-pro/id634148309"), amz("Logic Pro Mac")]
    },
    "geheimtipp": {
        "produkt": "REAPER 7",
        "preis_ca_eur": 55,
        "preis_hinweis": "60 $ (privat oder unter 20.000 $ Jahresumsatz), 225 $ gewerblich – gleiche Software; Lizenz gilt bis Version 8.99; 60 Tage voll testen – Stand Nov 2026",
        "warum": "Für ein Zehntel des Preises der großen DAWs bekommt man eine Aufnahme- und Misch-Umgebung auf Profi-Niveau: freies Routing, sehr geringer CPU-Verbrauch, stabile Updates im Wochentakt. Läuft auf Windows, Mac und Linux. Schwäche: kaum eigene Instrumente, Oberfläche erst nüchtern.",
        "einzigartig": {
            "was_nur_er_kann": "Jede Spur ist zugleich Audio-, MIDI- und Bus-Spur mit bis zu 128 Kanälen, fast jede Funktion lässt sich per Skript (Lua, EEL, Python) oder eigener Aktionsfolge umbauen, und die ganze DAW passt als kleiner Download portabel auf einen USB-Stick.",
            "gegenueber": "Ableton, Logic, Cubase und FL Studio haben feste Spurtypen, mehrere Gigabyte Installation und keine portable Version.",
            "beleg": "reaper.fm (Lizenz, Funktionen); Produce Like A Pro 'Best Value DAW'"
        },
        "worauf_die_leute_schwoeren": "In Foren gilt Reaper als 'bestgehütetes Geheimnis': wer vor allem aufnimmt und mischt (Bands, Metal, Podcasts), braucht nichts Teureres; die Community-Skripte (ReaPack, SWS) machen es zu dem, was man will.",
        "links": [h("Cockos (Hersteller)", "https://www.reaper.fm/"), amz("Reaper DAW")]
    },
    "alternativen": [
        {"produkt": "Bitwig Studio 6", "wofuer": "Sounddesign und Modulation: jeder Parameter lässt sich von beliebig vielen Modulatoren steuern; läuft nativ auf Linux", "preis_ca_eur": 399},
        {"produkt": "FL Studio 2026 Producer Edition", "wofuer": "Beats/Hip-Hop mit dem schnellsten Pattern- und Piano-Roll-Workflow; lebenslang kostenlose Updates", "preis_ca_eur": 199},
        {"produkt": "Cubase Pro 16", "wofuer": "Komponisten, Filmmusik, MIDI-Arbeit, VariAudio und neue Instrument Stacks", "preis_ca_eur": 599},
        {"produkt": "Cubase Elements 16", "wofuer": "Einstieg in die Cubase-Welt mit 48 Audiospuren", "preis_ca_eur": 100}
    ],
    "worauf_achten": [
        "Betriebssystem: Logic nur Mac, Bitwig/Reaper auch Linux",
        "Arbeitsweise: Clips live starten (Ableton/Bitwig) oder klassisch linear (Cubase/Logic/Reaper)",
        "Mitgelieferte Instrumente und Sounds – sonst kommen schnell Hunderte Euro für Plugins dazu",
        "Update-Politik: lebenslang gratis (FL Studio, bisher Logic) oder Bezahl-Upgrades (Ableton, Cubase, Bitwig)",
        "Testversion nutzen: alle großen DAWs lassen sich 30–90 Tage kostenlos ausprobieren"
    ],
    "vermeiden": [
        "Die 'Intro'-/'Essentials'-Stufe kaufen und nach drei Monaten an Spurgrenzen stoßen – Upgrade kostet dann mehr als gleich Standard",
        "Ableton Live 12 jetzt noch zum vollen Preis kaufen: bis Live 13 erscheint, gibt es 20 % Rabatt und das Upgrade gratis",
        "DAW nach YouTube-Hype wechseln: Foren-Konsens 'die beste DAW ist die, die du beherrschst'"
    ],
    "quellen": [
        q("Ableton announces Live 13 (DJ Mag, 10.11.2026)", "https://djmag.com/tech/ableton-announces-live-13-featuring-new-step-sequencer-updated-racks-and-ara-2-support", "presse"),
        q("Ableton Announces Live 13 with Step Sequencer, Drum Synth & ARA 2 (Beatportal)", "https://www.beatportal.com/articles/1721100-ableton-announces-live-13-with-step-sequencer-drum-synth-and-ara-2", "presse"),
        q("Logic Pro 13 splits drum stems into kit pieces (Production Expert)", "https://www.production-expert.com/production-expert-1/logic-pro-13-splits-drum-stems-into-kit-pieces-and-rebuilds-the-browser", "presse"),
        q("I tested 11 of the best stem separation tools (MusicRadar)", "https://www.musicradar.com/music-tech/i-tested-11-of-the-best-stem-separation-tools-and-you-might-already-have-the-winner-in-your-daw", "test"),
        q("Cockos Reaper DAW Review – The Best Value DAW? (Produce Like A Pro)", "https://producelikeapro.com/blog/cockos-reaper-daw-review/", "test"),
        q("Why Reaper is still my go-to DAW (SoundGuys)", "https://soundguys.com/why-reaper-is-still-my-go-to-daw-after-many-years-119778", "presse"),
        q("REAPER – Kauf und Lizenz (Hersteller)", "https://www.reaper.fm/purchase.php", "hersteller")
    ],
    "sicherheit": "teilweise",
    "neu_pruefen": "2027-02 (Ableton Live 13 erscheint, Preise der Live-13-Stufen prüfen)"
})

# 2 ---------------------------------------------------------------- DAW iPad/iPhone
K.append({
    "id": "daw-mobil",
    "name": "DAW auf iPad und iPhone",
    "warum_wichtig": "Unterwegs Ideen festhalten und ganze Songs bauen – entscheidend ist, ob Projekte später am Rechner weiterleben.",
    "gral": {
        "produkt": "Logic Pro für iPad",
        "hersteller": "Apple",
        "preis_ca_eur": 129,
        "preis_hinweis": "nur im Abo Apple Creator Studio: ca. 12,99 €/Monat oder 129 €/Jahr (Familie bis 6 Personen, Studenten günstiger); braucht ein neueres iPad mit aktuellem iPadOS – Stand Nov 2026",
        "warum": "Die vollständigste DAW auf dem Tablet: Spuren mit Touch-Mixer, die Logic-Instrumente (Alchemy, Sampler, Drum Machine Designer), Session Players und Stem Splitter. Projekte lassen sich am Mac in Logic Pro weiterbearbeiten. Nachteil: kein Einmalkauf.",
        "einzigartig": {
            "was_nur_er_kann": "Stem-Trennung und mitspielende KI-Session-Musiker (Drummer, Bass, Keyboard) direkt auf dem iPad, mit Projekten, die 1:1 in Logic am Mac aufgehen.",
            "gegenueber": "Cubasis 3, BeatMaker 3, Koala und GarageBand haben weder Stem Splitter noch Session Players in dieser Form.",
            "beleg": "Apple Newsroom 05/2025 (Logic Pro für Mac und iPad); Apple-Produktseite"
        },
        "links": [h("Apple (Hersteller)", "https://www.apple.com/de/logic-pro-for-ipad/"), amz("Logic Pro iPad")]
    },
    "preis_leistung": {
        "produkt": "GarageBand (iPhone/iPad)",
        "preis_ca_eur": 0,
        "warum": "Kostenlos auf jedem Apple-Gerät und erstaunlich vollständig: Live Loops, Drummer, Touch-Instrumente, Sampler, Gitarrenverstärker und AUv3-Plugins. Für Skizzen und erste Songs reicht es lange.",
        "einzigartig": {
            "was_nur_er_kann": "Kostet nichts und die Projekte öffnen sich direkt in Logic Pro – der einzige Gratis-Weg von der Handy-Skizze in eine Profi-DAW.",
            "gegenueber": "Cubasis LE und BandLab sind ebenfalls gratis, aber ohne nahtlosen Weg zu einer großen Desktop-DAW mit gleichen Instrumenten.",
            "beleg": "Apple-Produktseite GarageBand"
        },
        "links": [h("Apple (Hersteller)", "https://www.apple.com/de/ios/garageband/"), h("App Store", "https://apps.apple.com/de/app/garageband/id408709785")]
    },
    "geheimtipp": {
        "produkt": "Cubasis 3",
        "preis_ca_eur": 50,
        "preis_hinweis": "Einmalkauf ca. 50 €, regelmäßig 50 % im Angebot; Gratisversion Cubasis LE – Stand Nov 2026",
        "warum": "Für einen einmaligen Preis eine echte Desktop-artige DAW: unbegrenzte Audio- und MIDI-Spuren, Mischpult mit Kanalzug und Sidechain, Audio-Time-Stretching, AUv3-Host – und es läuft auch auf dem iPhone und auf älteren iPads, auf denen Logic nicht startet.",
        "einzigartig": {
            "was_nur_er_kann": "Vollwertige Mehrspur-DAW als Einmalkauf auf iPhone und iPad zugleich, mit Projektübergabe an Cubase am Rechner.",
            "gegenueber": "Logic für iPad gibt es nur im Abo und nur fürs iPad; NanoStudio 2 hat keine Audiospuren; GarageBand ist auf wenige Spuren-Funktionen beschränkt.",
            "beleg": "Steinberg-Produktseite Cubasis; Forum-Konsens (Loopy-Pro-Forum)"
        },
        "worauf_die_leute_schwoeren": "Wer kein Abo will, nimmt Cubasis: 'der beste Einmalkauf unter den iPad-DAWs', vor allem im Rabatt.",
        "links": [h("Steinberg (Hersteller)", "https://www.steinberg.net/de/cubasis/"), amz("Cubasis 3")]
    },
    "alternativen": [
        {"produkt": "Loopy Pro", "wofuer": "Live-Looping und AUv3-Host für Auftritte – keine klassische DAW", "preis_ca_eur": 30},
        {"produkt": "NanoStudio 2", "wofuer": "MIDI-lastige Produktionen mit eigenen Synths, sehr effizient", "preis_ca_eur": 18},
        {"produkt": "BandLab", "wofuer": "kostenlos, Zusammenarbeit über die Cloud, auch Android", "preis_ca_eur": 0}
    ],
    "worauf_achten": [
        "Abo oder Einmalkauf – Logic für iPad gibt es nur im Abo",
        "Geräte-Voraussetzungen: Logic braucht ein neueres iPad",
        "Läuft die App auch auf dem iPhone?",
        "Export: Stems, MIDI und Projektübergabe an die Desktop-DAW",
        "AUv3-Unterstützung für Synth-Apps"
    ],
    "vermeiden": [
        "Logic für iPad auf einem alten iPad einplanen – es startet dort nicht",
        "Ein Jahresabo abschließen, nur um GarageBand-Niveau zu nutzen",
        "Wichtige Projekte nur lokal auf dem iPad lassen – regelmäßig exportieren"
    ],
    "quellen": [
        q("Logic Pro amplifies beat making on Mac and iPad (Apple Newsroom, 05/2025)", "https://www.apple.com/newsroom/2025/05/logic-pro-amplifies-beat-making-on-mac-and-ipad-with-advanced-new-capabilities/", "hersteller"),
        q("Logic Pro für iPad (Apple)", "https://www.apple.com/de/logic-pro-for-ipad/", "hersteller"),
        q("Cubasis (Steinberg)", "https://www.steinberg.net/de/cubasis/", "hersteller"),
        q("Koala Sampler vs BeatMaker 3 – which one is the best (Loopy-Pro-Forum)", "https://forum.loopypro.com/discussion/45300/koala-sampler-vs-beatmaker-3-which-one-is-the-best", "reddit")
    ],
    "sicherheit": "teilweise",
    "neu_pruefen": "2027-06 (WWDC: neue Logic-/GarageBand-Versionen)"
})

# 3 ---------------------------------------------------------------- Beat/Sampler mobil
K.append({
    "id": "beat-sampler-mobil",
    "name": "Beat- und Sampler-Apps (iPad/iPhone)",
    "warum_wichtig": "Für Beats aus Geräuschen, Platten und Stimmen ist ein schneller Sampler wichtiger als eine volle DAW.",
    "gral": {
        "produkt": "Koala Sampler",
        "hersteller": "Elf Audio (Marek Bereza)",
        "preis_ca_eur": 6,
        "preis_hinweis": "ca. 6 € Grundpreis; Erweiterungen Samurai, Mixer und AUv3 zusammen ca. 17 € – Stand Nov 2026",
        "warum": "Der schnellste Weg vom Geräusch zum Beat: antippen, aufnehmen, schneiden, auf 16 Pads spielen, Pattern bauen. Effekte werden live gespielt wie bei einer Roland SP-404, das Ergebnis lässt sich sofort neu sampeln. Läuft auf iPhone, iPad und Android.",
        "einzigartig": {
            "was_nur_er_kann": "Effekt-Pads werden wie Instrumente live in die Aufnahme gespielt und das Ergebnis per Resample-Taste in Sekunden zu einem neuen Sample – samplen vom Mikrofon oder aus anderen Apps ohne Menüs.",
            "gegenueber": "BeatMaker 3 kann mehr, braucht für dasselbe aber viele Schritte; GarageBand hat keinen solchen Pad-Sampler-Ablauf.",
            "beleg": "Loopy-Pro-Forum 'Koala Sampler vs BeatMaker 3': 'in Koala macht man in einer Minute, was in BeatMaker länger dauert'"
        },
        "links": [h("Koala Sampler (Hersteller)", "https://www.koalasampler.com/")]
    },
    "preis_leistung": {
        "produkt": "BeatMaker 3",
        "preis_ca_eur": 27,
        "warum": "Für ähnlich viel Geld wie ein voll ausgebauter Koala bekommt man eine MPC-artige Produktionsumgebung mit der tiefsten Sampler-Engine auf iOS: Keygroups, Slicing, Mixer, Automation, AUv3-Host. Ein Kauf, keine Zusatzkäufe.",
        "einzigartig": {
            "was_nur_er_kann": "Die detaillierteste Sample-Bearbeitung auf iOS mit Banks, Keygroups und Modulation in einer MPC-ähnlichen Oberfläche.",
            "gegenueber": "Koala ist schneller, aber flacher; GarageBands Sampler ist sehr einfach.",
            "beleg": "Loopy-Pro-Forum: 'als reine Sampler-Engine ist BeatMakers weit tiefer und auf iOS fast konkurrenzlos'"
        },
        "links": [h("Intua (Hersteller)", "https://intua.net/"), h("App Store", "https://apps.apple.com/de/app/beatmaker-3/id1060317024")]
    },
    "geheimtipp": {
        "produkt": "Drambo",
        "preis_ca_eur": 25,
        "warum": "Ein modulares Groovebox-System für den Preis eines Abendessens: Aus Modulen baut man eigene Drum-Maschinen, Synths, Sequencer und Effekte. Bietet Parameter-Locks pro Schritt wie bei Elektron-Geräten und läuft auch als AUv3 in anderen Apps.",
        "einzigartig": {
            "was_nur_er_kann": "Freies Zusammenstecken von Klangerzeugern, Sequencern und Modulatoren zu eigenen Instrumenten, mit Schritt-Automation pro Parameter (Elektron-Workflow) – als App.",
            "gegenueber": "Koala und BeatMaker 3 haben eine feste Struktur; GarageBand und Cubasis kennen keine Parameter-Locks.",
            "beleg": "Beepstreet-Herstellerseite; Foren-Beschreibung als 'Octatrack fürs iPad'"
        },
        "worauf_die_leute_schwoeren": "Gilt in iOS-Musikforen als die App, die ein teures Elektron-Gerät am ehesten ersetzt – mit steiler Lernkurve, aber ohne Grenzen.",
        "links": [h("Beepstreet (Hersteller)", "https://beepstreet.com/")]
    },
    "alternativen": [
        {"produkt": "Novation Groovebox / Launchpad-App", "wofuer": "kostenloser Einstieg mit Loops", "preis_ca_eur": 0},
        {"produkt": "Loopy Pro", "wofuer": "Live-Looping mit Gesang und Instrumenten", "preis_ca_eur": 30}
    ],
    "worauf_achten": [
        "Wie schnell kommt man vom Aufnehmen zum spielbaren Pad?",
        "Undo/Redo im Sequencer",
        "Export als Einzelspuren (Stems) oder MIDI",
        "AUv3: lässt sich die App in andere Apps einbinden?",
        "Pflege: wann kam das letzte Update?"
    ],
    "vermeiden": [
        "Koala: Sequencer ohne Undo – vor großen Änderungen Pattern kopieren",
        "BeatMaker 3: seltene Updates, Nutzer berichten teils von Abstürzen – vor wichtigen Projekten sichern",
        "Alle Koala-Erweiterungen sofort kaufen – erst die Grund-App testen"
    ],
    "quellen": [
        q("Koala Sampler vs BeatMaker 3 – which one is the best (Loopy-Pro-Forum)", "https://forum.loopypro.com/discussion/45300/koala-sampler-vs-beatmaker-3-which-one-is-the-best", "reddit"),
        q("BeatMaker 3 vs Koala Sampler (Audiobus-Forum)", "https://forum.audiob.us/discussion/43554/beatmaker-3-vs-koala-sampler-the-ios-sampler-on-2021", "reddit"),
        q("BeatMaker 3 im App Store", "https://apps.apple.com/gb/app/beatmaker-3/id1060317024", "hersteller")
    ],
    "sicherheit": "teilweise",
    "neu_pruefen": "2027-03 (BeatMaker-Pflege, Koala-Updates)"
})

# 4 ---------------------------------------------------------------- Mastering
K.append({
    "id": "mastering",
    "name": "Mastering-Software",
    "warum_wichtig": "Mastering macht den fertigen Mix laut, ausgewogen und auf allen Lautsprechern stimmig – hier entscheidet sich, ob ein Song neben Profi-Produktionen besteht.",
    "gral": {
        "produkt": "iZotope Ozone 12 Advanced",
        "hersteller": "iZotope (Native Instruments)",
        "preis_ca_eur": 499,
        "preis_hinweis": "Liste ca. 499–549 €; Standard ca. 219 €, Elements ca. 55 €; oft deutlich reduziert – Stand Nov 2026",
        "warum": "Die komplette Mastering-Kette in einem Plugin: Master Assistant als Startpunkt, EQ, Dynamik, Stereobild, Maximizer mit neuem IRC-5-Algorithmus. Neu in Version 12 (Sep 2025): Stem EQ, Bass Control und Unlimiter. Bonedo 4,5/5, MusicRadar lobt das Gesamtpaket.",
        "einzigartig": {
            "was_nur_er_kann": "Stem EQ: Im fertigen Stereomix lassen sich Gesang, Bass, Schlagzeug und Rest in Echtzeit getrennt entzerren; der Unlimiter gibt zu stark limitierten Mixen ihre Spitzen zurück.",
            "gegenueber": "FabFilter Pro-L 2, Newfangled Elevate und IK T-RackS bearbeiten nur den Gesamtmix; Stem EQ und Unlimiter gibt es nur in Ozone Advanced, nicht in Standard/Elements.",
            "beleg": "Sound On Sound: Ozone 12 Advanced (Stem EQ bis zu vier Stems in Echtzeit); Bonedo-Test"
        },
        "links": [h("iZotope (Hersteller)", "https://www.izotope.com/en/products/ozone.html"), amz("iZotope Ozone 12")]
    },
    "preis_leistung": {
        "produkt": "FabFilter Pro-L 2",
        "preis_ca_eur": 170,
        "warum": "Der Limiter, auf den sich Mix- und Mastering-Leute einigen: acht Limiter-Charaktere, bis 32-faches Oversampling, True-Peak-Begrenzung und eine Lautheitsmessung nach EBU R128 im selben Fenster. Bei Dubspot höher bewertet als Ozone 12 Advanced – zu einem Drittel des Preises.",
        "einzigartig": {
            "was_nur_er_kann": "Verbindet acht umschaltbare Limiter-Algorithmen, eine Audition-Taste (nur das Weggenommene hören) und eine vollständige LUFS-/True-Peak-Anzeige in einem schlanken Einzel-Plugin.",
            "gegenueber": "Ozones Maximizer gibt es nur im großen Paket; viele günstige Limiter (Gratis-Limiter, DAW-Limiter) bieten weder Stilwahl noch eingebaute Lautheitsmessung.",
            "beleg": "Sound On Sound: FabFilter Pro-L 2; Dubspot-Vergleich Ozone 12 Advanced vs Pro-L 2"
        },
        "links": [h("FabFilter (Hersteller)", "https://www.fabfilter.com/products/pro-l-2-limiter-plug-in"), amz("FabFilter Pro-L 2")]
    },
    "geheimtipp": {
        "produkt": "Newfangled Audio Elevate (Bundle mit EQuivocate)",
        "preis_ca_eur": 185,
        "preis_hinweis": "Liste ca. 199 $, bei Händlern oft für einen Bruchteil im Angebot – Stand Nov 2026",
        "warum": "Ein Limiter, der den Klang nach dem menschlichen Gehör in bis zu 26 Bänder teilt und jedes Band einzeln und adaptiv regelt. So wird es laut, ohne dass Bass und Gesang sich gegenseitig 'wegpumpen'. Dazu ein Transienten-Shaper und Clipper im selben Plugin.",
        "einzigartig": {
            "was_nur_er_kann": "Adaptive Begrenzung in bis zu 26 gehörgerechten Bändern (MEL-Skala) in einem einzigen Limiter.",
            "gegenueber": "Pro-L 2 und Ozones Maximizer arbeiten als Breitband-Limiter; Mehrband-Kompressoren sind getrennte Geräte und haben meist nur 3–6 Bänder.",
            "beleg": "Mix-Magazin-Test, Sonicscoop, MusicRadar, Sound On Sound"
        },
        "worauf_die_leute_schwoeren": "Gilt in Fachforen als 'robustester Mehrband-Limiter' und Mastering-Insidertipp, besonders für dichte, laute Genres.",
        "links": [h("Newfangled Audio (Hersteller)", "https://www.newfangledaudio.com/"), amz("Newfangled Audio Elevate")]
    },
    "alternativen": [
        {"produkt": "iZotope Ozone 12 Elements", "wofuer": "Einstieg mit Master Assistant und Maximizer", "preis_ca_eur": 55},
        {"produkt": "Youlean Loudness Meter 2", "wofuer": "kostenlose LUFS-Messung für Streaming-Lautheit", "preis_ca_eur": 0},
        {"produkt": "LANDR / Online-Mastering", "wofuer": "Automatik-Mastering ohne eigene Plugins, im Abo", "preis_ca_eur": 10}
    ],
    "worauf_achten": [
        "True-Peak-Begrenzung (Pflicht für Streaming)",
        "Lautheitsanzeige in LUFS",
        "Ganze Kette (Ozone) oder einzelner Limiter – was fehlt in der eigenen DAW?",
        "CPU-Last bei hoher Oversampling-Stufe",
        "Testversion mit eigenem Mix vergleichen, nicht mit Presets"
    ],
    "vermeiden": [
        "Ozone Standard kaufen, wenn man Stem EQ will – das gibt es nur in Advanced",
        "Auf Werte wie −6 LUFS 'hochdrücken': Streaming-Dienste regeln ohnehin herunter",
        "Assistenten-Ergebnis ungeprüft übernehmen"
    ],
    "quellen": [
        q("iZotope Ozone 12 Advanced (Sound On Sound)", "https://www.soundonsound.com/reviews/izotope-ozone-12-advanced", "test"),
        q("iZotope Ozone 12 Advanced review (MusicRadar)", "https://www.musicradar.com/music-tech/fx/izotope-ozone-12-advanced-review", "test"),
        q("Ozone 12 Advanced vs Pro-L 2 (Dubspot)", "https://blog.dubspot.com/plugins/compare/ozone-12-advanced-vs-pro-l-2", "test"),
        q("FabFilter Pro-L 2 (Sound On Sound)", "https://www.soundonsound.com/reviews/fabfilter-pro-l-2", "test"),
        q("Ozone vs FabFilter for mastering (KVR-Forum)", "https://www.kvraudio.com/forum/viewtopic.php?p=8926559", "reddit"),
        q("Review: Newfangled Audio Elevate (Mix)", "https://www.mixonline.com/recording/review-newfangled-audio-elevate-mastering-limiter", "test")
    ],
    "sicherheit": "belegt",
    "neu_pruefen": "2027-09 (Ozone 13 im üblichen Jahresrhythmus erwartet)"
})

# 5 ---------------------------------------------------------------- Mixing-EQ
K.append({
    "id": "mixing-eq",
    "name": "Equalizer für Mix und Mastering",
    "warum_wichtig": "Der EQ ist das meistbenutzte Plugin im Mix – ein guter spart Zeit bei jeder einzelnen Spur.",
    "gral": {
        "produkt": "FabFilter Pro-Q 4",
        "hersteller": "FabFilter",
        "preis_ca_eur": 169,
        "warum": "Seit Jahren der Standard-EQ in Studios: bis zu 24 Bänder, jedes Band dynamisch schaltbar, Linear-Phase, Mitte/Seite, Spektrum-Anzeige. Neu in Version 4 (Dez 2024): Spectral Dynamics, EQ Sketch (Kurve einfach malen), Character-Modi mit leichter Sättigung, Dolby Atmos bis 9.1.6. Thomann-Kunden 4,9/5.",
        "einzigartig": {
            "was_nur_er_kann": "Instance List: alle Pro-Q-4-Instanzen im ganzen Projekt in einem Fenster sehen und bearbeiten, mit Anzeige, wo sich Spuren im Frequenzbereich überlagern.",
            "gegenueber": "Kirchhoff-EQ, TDR Nova, Waves- und DAW-EQs zeigen nur die eigene Spur; keiner bietet eine projektweite Übersicht aller Instanzen.",
            "beleg": "FabFilter-Ankündigung Pro-Q 4; Sound On Sound und Tape Op (Kollisionsanzeige)"
        },
        "links": [h("FabFilter (Hersteller)", "https://www.fabfilter.com/products/pro-q-4-equalizer-plug-in"), amz("FabFilter Pro-Q 4")]
    },
    "preis_leistung": {
        "produkt": "TDR Nova (Tokyo Dawn Labs)",
        "preis_ca_eur": 0,
        "warum": "Kostenloser paralleler dynamischer EQ mit vier Bändern, Hoch-/Tiefpass und Breitband-Kompressor. Für zischende Gesangsspuren oder dröhnende Bässe reicht er, wofür andere 100 € verlangen.",
        "einzigartig": {
            "was_nur_er_kann": "Vollwertiger dynamischer EQ mit Sidechain, komplett gratis und ohne Registrierungszwang.",
            "gegenueber": "Pro-Q 4, Kirchhoff-EQ und Waves F6 sind kostenpflichtig; DAW-eigene EQs sind meist nicht dynamisch.",
            "beleg": "Tokyo-Dawn-Herstellerseite"
        },
        "links": [h("Tokyo Dawn Labs (Hersteller)", "https://www.tokyodawn.net/tdr-nova/")]
    },
    "geheimtipp": {
        "produkt": "Kirchhoff-EQ (Three-Body Technology)",
        "preis_ca_eur": 140,
        "preis_hinweis": "Liste ca. 149 $, im Angebot oft um 60 $ – Stand Nov 2026",
        "warum": "Folgt dem Pro-Q-Bedienkonzept, bietet aber 32 Bänder, 11 Filtertypen, dynamische Bänder und 30 nachgebildete Vintage-EQ-Kurven. Im Angebot kostet er oft nur ein Drittel von Pro-Q 4.",
        "einzigartig": {
            "was_nur_er_kann": "Vereint einen chirurgischen 32-Band-EQ mit 30 modellierten Kennlinien klassischer Hardware-EQs in einem Plugin.",
            "gegenueber": "Pro-Q 4 hat 24 Bänder und nur allgemeine Character-Modi, keine nachgebildeten Hardware-EQs; TDR Nova hat vier Bänder.",
            "beleg": "Gearnews-Test (32 Bänder, 30 Vintage-Modelle); KVR-Forum 'legit FabFilter alternative'"
        },
        "worauf_die_leute_schwoeren": "In KVR- und Cakewalk-Foren: 'ehrliche Pro-Q-Alternative', manche finden ihn klanglich sogar besser – vor allem im Sonderangebot ein No-Brainer.",
        "links": [h("Plugin Alliance (Vertrieb)", "https://www.plugin-alliance.com/en/products/tbt_kirchhoff-eq.html"), amz("Kirchhoff EQ")]
    },
    "alternativen": [
        {"produkt": "Logic/Cubase/Ableton-eigene EQs", "wofuer": "schon vorhanden, für die meisten Spuren ausreichend", "preis_ca_eur": 0},
        {"produkt": "Sonible smart:EQ 4", "wofuer": "KI-Vorschläge für schnelle Korrekturen", "preis_ca_eur": 129}
    ],
    "worauf_achten": [
        "Dynamische Bänder (gegen Zischen, Dröhnen)",
        "Spektrum-Anzeige und Vergleich mit anderen Spuren",
        "Linear-Phase-Modus fürs Mastering",
        "Mitte/Seite-Bearbeitung",
        "CPU-Bedarf bei vielen Instanzen"
    ],
    "vermeiden": [
        "Pro-Q 3 noch neu kaufen – Pro-Q 4 kostet gleich viel und kann mehr",
        "Nach Augen statt nach Gehör entzerren",
        "Mehrere teure EQs kaufen, die alle dasselbe tun"
    ],
    "quellen": [
        q("FabFilter releases Pro-Q 4 (Hersteller)", "https://www.fabfilter.com/news/1733994000/fabfilter-releases-pro-q-4-equalizer-plug-in", "hersteller"),
        q("FabFilter Pro-Q 4 (Sound On Sound)", "https://www.soundonsound.com/reviews/fabfilter-pro-q-4", "test"),
        q("FabFilter Pro-Q 4 Plug-In (Tape Op)", "https://tapeop.com/reviews/gear/166/fabfilter-pro-q-4-plug-in", "test"),
        q("Three-Body Technology Kirchhoff-EQ (Gearnews)", "https://www.gearnews.com/three-body-technology-kirchhoff-eq-surgical-uber-eq-for-mixing-and-mastering", "test"),
        q("Kirchhoff-EQ – legit FabFilter alternative (KVR-Forum)", "https://www.kvraudio.com/forum/viewtopic.php?p=8449840", "reddit")
    ],
    "sicherheit": "belegt",
    "neu_pruefen": "2027-12 (FabFilter-Updates)"
})

# 6 ---------------------------------------------------------------- Synth-Plugin
K.append({
    "id": "synth-plugin",
    "name": "Software-Synthesizer (Plugin)",
    "warum_wichtig": "Ein vielseitiger Synth liefert Bässe, Flächen und Leads für fast jedes Genre – und ersetzt oft fünf einzelne Instrumente.",
    "gral": {
        "produkt": "Xfer Serum 2",
        "hersteller": "Xfer Records",
        "preis_ca_eur": 235,
        "preis_hinweis": "ca. 249 $, für Besitzer von Serum 1 kostenlos; Mietkauf über Splice ca. 9,99 $/Monat – Stand Nov 2026",
        "warum": "Der meistgenutzte Synth der elektronischen Musik, seit März 2025 in Version 2: drei Oszillatoren, jeder umschaltbar zwischen Wavetable, Multisample, Sample, Granular und Spectral, dazu Arpeggiator und Clip-Sequencer. Bonedo 5/5, MusicRadar 'klügste Investition'. Nachteil: hohe CPU-Last bei vielen Stimmen.",
        "einzigartig": {
            "was_nur_er_kann": "Jeder Oszillator wechselt frei zwischen fünf Synthese-Arten inklusive Spectral-Resynthese – mit der größten Preset- und Tutorial-Szene, die es für einen Synth gibt.",
            "gegenueber": "Vital hat kein Granular und kein Multisample; Pigments hat keine Spectral-Resynthese dieser Art; bei keinem anderen Synth gibt es so viele fertige Sound-Packs.",
            "beleg": "Dubspot-Vergleich Serum 2 vs Vital; Xfer-Herstellerseite"
        },
        "links": [h("Xfer Records (Hersteller)", "https://xferrecords.com/products/serum-2"), amz("Xfer Serum")]
    },
    "preis_leistung": {
        "produkt": "Vital",
        "preis_ca_eur": 0,
        "preis_hinweis": "Basic gratis (voller Synth), Bezahlstufen nur für mehr Presets/Wavetables – Stand Nov 2026",
        "warum": "Die kostenlose Version ist der vollständige Wavetable-Synth, kein Demo: drei Oszillatoren, Spektral-Verformung, sichtbare Modulation per Drag & Drop. Man zahlt nur für Zusatz-Sounds. Läuft auch auf Linux.",
        "einzigartig": {
            "was_nur_er_kann": "Text zu Wavetable: man tippt ein Wort, Vital spricht es per Sprachsynthese und macht daraus eine spielbare Wellenform – im Gratis-Synth.",
            "gegenueber": "Serum 2 und Pigments kosten 200 €+ und laufen nicht nativ auf Linux; Surge XT ist frei, hat aber keine Text-zu-Wavetable-Funktion.",
            "beleg": "vital.audio; Dubspot-Vergleich; KVR-Forum 'Is Serum worth it when you get Vital for free?'"
        },
        "links": [h("Vital Audio (Hersteller)", "https://vital.audio/")]
    },
    "geheimtipp": {
        "produkt": "Arturia Pigments 7",
        "preis_ca_eur": 199,
        "preis_hinweis": "ca. 199 €, häufig für ca. 99 € im Angebot; Updates bisher kostenlos – Stand Nov 2026",
        "warum": "Für weniger Geld als Serum 2 deckt Pigments mehr Synthese-Arten ab: zwei Engines, jede frei wählbar aus Wavetable, Analog, Granular, Sample, Harmonic (additiv) und Modal (physikalisch), plus Vocoder. Version 7 (Dez 2025) brachte eine reaktive Spielseite und neue Filter. MusicRadar: Vielseitigkeit über jedem anderen Synth.",
        "einzigartig": {
            "was_nur_er_kann": "Sechs Synthese-Arten, inklusive Modal-Synthese (Physical Modelling) und echter Analog-Engine, frei kombinierbar in zwei Engines.",
            "gegenueber": "Serum 2 und Vital haben keine Modal-/Physical-Modelling-Engine und keine eigene Analog-Engine.",
            "beleg": "Arturia-Herstellerseite; MusicRadar-Test Pigments"
        },
        "worauf_die_leute_schwoeren": "In Foren gilt Pigments als 'der Synth, der alles kann' – wer nicht nur EDM-Bässe will, bekommt im Rabatt mehr als bei Serum.",
        "links": [h("Arturia (Hersteller)", "https://www.arturia.com/products/software-instruments/pigments/overview"), amz("Arturia Pigments")]
    },
    "alternativen": [
        {"produkt": "Surge XT", "wofuer": "Open Source (GPL3), komplett frei, sehr tief", "preis_ca_eur": 0},
        {"produkt": "u-he Diva", "wofuer": "Analog-Klassiker-Klang auf höchstem Niveau", "preis_ca_eur": 165},
        {"produkt": "Native Instruments Massive X", "wofuer": "moderne Bässe, in Komplete-Paketen enthalten", "preis_ca_eur": 149}
    ],
    "worauf_achten": [
        "Welche Synthese-Arten braucht man wirklich (Wavetable, Analog, Granular)?",
        "Preset-Auswahl und Szene (Tutorials, Packs)",
        "CPU-Last",
        "Update-Politik: Serum-1-Käufer bekamen Version 2 gratis",
        "Erst Vital oder Surge XT testen – oft reicht das"
    ],
    "vermeiden": [
        "Serum 2 auf schwachen Laptops mit vielen Stimmen – CPU-Last beachten",
        "Pigments zum Listenpreis kaufen – es ist fast immer irgendwo im Angebot",
        "Fünf Wavetable-Synths sammeln, die alle dasselbe können"
    ],
    "quellen": [
        q("Serum 2 vs Vital (Dubspot)", "https://blog.dubspot.com/plugins/compare/serum-2-vs-vital", "test"),
        q("Is Serum worth cashing out for, when you get Vital for free? (KVR-Forum)", "https://www.kvraudio.com/forum/viewtopic.php?p=8378516", "reddit"),
        q("Serum Alternatives – the best free and paid EDM VSTs (Gearnews)", "https://gearnews.com/serum-alternatives-the-best-free-and-paid-edm-vsts/", "presse"),
        q("Serum 2 (Xfer Records)", "https://xferrecords.com/products/serum-2", "hersteller"),
        q("Pigments (Arturia)", "https://www.arturia.com/products/software-instruments/pigments/overview", "hersteller")
    ],
    "sicherheit": "teilweise",
    "neu_pruefen": "2026-12 (Pigments 8 im Jahresrhythmus möglich)"
})
