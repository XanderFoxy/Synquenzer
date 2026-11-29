# Teil 3 der Umdenker-Daten (Musik & Klang): Kategorien 21-28
from umdenker_musik_teil1 import L, Q, amz, tho, A

K3 = []

K3.append({
  "id": "3d-klang-objekte",
  "name": "Raumklang / 3D-Audio",
  "warum_wichtig": "Klang von oben, hinten, mitten im Raum – im Kino, im Wohnzimmer und inzwischen im Kopfhörer.",
  "gral": {
    "produkt": "Dolby Atmos (objektbasierter Ton)",
    "hersteller": "Dolby Laboratories",
    "jahr": 2012,
    "preis_ca_eur": None,
    "preis_hinweis": "Format, kein Einzelprodukt; zu Hause über Atmos-Soundbars, AV-Receiver oder Kopfhörer mit Streaming (z. B. Apple Music, Tidal, Amazon Music)",
    "warum": "Statt jeden Klang fest einem Kanal (vorne links, hinten rechts …) zuzuweisen, bekommt jeder Klang eine Position im Raum (X/Y/Z) als Zusatzinfo. Das Wiedergabegerät rechnet selbst aus, wie es diese Position mit seinen vorhandenen Lautsprechern darstellt.",
    "einzigartig": {
      "was_nur_er_kann": "Eine einzige Mischung passt sich an jedes System an – vom Kinosaal mit Deckenlautsprechern bis zur Soundbar oder zum Kopfhörer.",
      "gegenueber": "5.1/7.1-Kanalmischungen: für eine feste Lautsprecherzahl gemacht, keine Höhe.",
      "beleg": "Wikipedia: erste Installation im El Capitan Theatre, Los Angeles, zur Premiere von Pixars ‚Merida/Brave‘ im Juni 2012; Spuren können Kanal oder ‚Objekt‘ mit Positionsdaten sein; Konkurrent DTS:X folgte 2015."
    },
    "links": [L("Dolby (Hersteller)", "https://www.dolby.com/de/"), amz("Dolby Atmos Soundbar")]
  },
  "umdenken": {
    "altes_konzept": "Raumklang = mehr Kanäle.",
    "neuer_ansatz": "Raumklang = Klangobjekte mit Koordinaten; der Lautsprecher-Aufbau wird erst bei der Wiedergabe berücksichtigt.",
    "ausschlaggebendes_argument": "Einmal mischen, überall richtig abspielen – das machte Atmos für Kinos, Heimkino und Musik-Streaming gleichzeitig attraktiv.",
    "was_daraus_wurde": "Erfolg: in Kino, Heimkino, Spielen und Musik-Streaming verbreitet. Ehrlich: Bei Musik ist der Mehrwert umstritten – manche Atmos-Mischungen klingen schwächer als die Stereo-Version, und über Kopfhörer ist es immer eine Simulation.",
    "erbe_heute": "Fürs Wohnzimmer: Soundbar mit nach oben strahlenden Lautsprechern oder AV-Receiver mit Deckenboxen. Für Musik zum Ausprobieren: Kopfhörer + Streamingdienst mit Atmos (ohne Zusatzkosten bei mehreren Diensten)."
  },
  "alternativen": [
    A("DTS:X", "objektbasierter Konkurrent", None),
    A("Sony 360 Reality Audio", "objektbasiertes Musikformat", None)
  ],
  "quellen": [
    Q("Wikipedia: Dolby Atmos", "https://en.wikipedia.org/wiki/Dolby_Atmos", "presse"),
    Q("TechRadar: Ist Dolby Atmos die Zukunft des Kinotons?", "https://www.techradar.com/news/audio/is-dolby-atmos-the-future-of-cinema-sound-1088428", "presse"),
    Q("Mix: Immersive Sound im Kino", "https://www.mixonline.com/sfp/immersive-sound-cinema-423230", "presse")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-12"
})

K3.append({
  "id": "stem-trennung-ki",
  "name": "Songs in Spuren zerlegen (Stem-Trennung)",
  "warum_wichtig": "Aus einer fertigen Mischung Gesang, Schlagzeug, Bass und Rest zurückholen – zum Üben, Remixen, Restaurieren.",
  "gral": {
    "produkt": "Deezer Spleeter (frei, quelloffen) – der Durchbruch der KI-Stemtrennung für alle",
    "hersteller": "Deezer Research (Paris)",
    "jahr": 2019,
    "preis_ca_eur": 0,
    "preis_hinweis": "kostenlos (MIT-Lizenz); heutiges Erbe meist in DAWs eingebaut (z. B. Logic Pro, Ableton Live Suite, FL Studio) oder gratis mit UVR5",
    "warum": "Ein neuronales Netz, trainiert an sehr vielen Songs, lernt, wie Stimme, Drums oder Bass klingen, und trennt eine Stereo-Datei in 2, 4 oder 5 Spuren – auf normalen Computern, schneller als Echtzeit.",
    "einzigartig": {
      "was_nur_er_kann": "Jeder konnte plötzlich kostenlos eine fertige Mischung ‚entmischen‘ – vorher war das nur mit Tricks und sehr begrenzt möglich.",
      "gegenueber": "Frühere ‚Karaoke‘-Tricks (Mitte auslöschen per Phasendrehung): nimmt nur, was genau in der Mitte liegt, mit vielen Fehlern.",
      "beleg": "MusicRadar/CDM (Nov. 2019) und das Fachpaper im Journal of Open Source Software: vortrainierte Modelle für 2/4/5 Spuren, offen veröffentlicht. Peter Jacksons Team nutzte eine ähnliche eigene KI (‚MAL‘), um Lennons Stimme für ‚Now and Then‘ (2023) zu befreien (NPR, MusicRadar)."
    },
    "links": [L("Spleeter auf GitHub", "https://github.com/deezer/spleeter"), L("Apple Logic Pro (Stem Splitter)", "https://www.apple.com/de/logic-pro/")]
  },
  "umdenken": {
    "altes_konzept": "Eine fertige Mischung ist wie ein gebackener Kuchen – die Zutaten bekommt man nicht zurück.",
    "neuer_ansatz": "Die KI hört wie ein Mensch, welche Anteile zu welchem Instrument gehören, und rechnet sie auseinander.",
    "ausschlaggebendes_argument": "Gratis und für jeden – dadurch explodierte die Anwendung (Üben ohne Gesang, Remixe, DJ-Sets, Restaurierung alter Aufnahmen).",
    "was_daraus_wurde": "Großer Erfolg der Idee; Spleeter selbst wird kaum noch weiterentwickelt, bessere Modelle (Meta Demucs, Roformer) haben übernommen. Heute ist Stem-Trennung Standardfunktion in vielen Programmen. Rechtlich heikel bleibt die Nutzung fremder Songs für Veröffentlichungen.",
    "erbe_heute": "Kauf-Empfehlung: Mac-Nutzer – Logic Pro (Stem Splitter, seit Logic Pro 13 auch Schlagzeug in Einzelteile). Kostenlos und sehr gut: Ultimate Vocal Remover (UVR5) mit Roformer-Modellen. Bestes Bezahl-Spezialwerkzeug: Steinberg SpectraLayers Pro."
  },
  "alternativen": [
    A("Ultimate Vocal Remover 5 (UVR5)", "gratis, Forum-Favorit mit Roformer-Modellen", 0),
    A("Steinberg SpectraLayers Pro", "Profi-Werkzeug, spektrale Nacharbeit", None),
    A("LALAL.AI", "Online-Dienst, einfach", None)
  ],
  "quellen": [
    Q("MusicRadar: Deezer stellt Spleeter vor", "https://musicradar.com/news/deezer-introduces-spleeter-a-free-tool-that-anyone-can-use-to-create-stems-from-stereo-audio-files", "presse"),
    Q("CDM: Deezers Spleeter – Open-Source-KI zum Stem-Trennen", "https://cdm.link/2019/11/deezers-spleeter-open-source-ai-tool-to-split-stems/", "presse"),
    Q("Journal of Open Source Software: Spleeter-Paper (PDF)", "https://joss.theoj.org/papers/10.21105/joss.02154.pdf", "test"),
    Q("NPR: Wie KI half, ‚Now and Then‘ zu vollenden", "https://www.npr.org/sections/world-cafe/2023/11/02/1208848690/the-beatles-last-song-now-and-then", "presse"),
    Q("MusicRadar: Wie KI-Stemtrennung den ‚letzten‘ Beatles-Song möglich machte", "https://www.musicradar.com/news/ai-stem-separation-now-and-then-the-beatles", "presse")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-06"
})

K3.append({
  "id": "dj-echtzeit-stems",
  "name": "DJ-Software mit Live-Spurtrennung",
  "warum_wichtig": "DJs können live aus zwei Songs einen neuen machen – Gesang des einen über den Beat des anderen.",
  "gral": {
    "produkt": "algoriddim djay Pro AI – Neural Mix",
    "hersteller": "algoriddim (München)",
    "jahr": 2020,
    "preis_ca_eur": None,
    "preis_hinweis": "djay gratis mit Pro-Abo für alle Funktionen (Preis im App Store prüfen)",
    "warum": "Trennt jeden Song während des Auflegens in Gesang, Drums und Instrumente – ohne vorher vorbereitete Dateien. Lief 2020 zuerst auf iPhone/iPad mit Apples Neural Engine.",
    "einzigartig": {
      "was_nur_er_kann": "Live-Acapella oder Live-Instrumental aus jedem beliebigen Track auf Knopfdruck, sogar auf dem Tablet.",
      "gegenueber": "Das ‚Stems‘-Dateiformat von Native Instruments (2015): funktionierte nur mit eigens vorbereiteten Mehrspur-Dateien, die kaum ein Label lieferte.",
      "beleg": "Digital DJ Tips und Engadget (Juni 2020): Neural Mix trennt Gesang, Instrumente und Drums in Echtzeit; Serato zog 2022 mit ‚Serato Stems‘ (DJ Pro 3.0) nach (MusicRadar)."
    },
    "links": [L("algoriddim (Hersteller)", "https://algoriddim.com/neural-mix"), L("Serato Stems", "https://serato.com/dj/pro/stems")]
  },
  "umdenken": {
    "altes_konzept": "DJs mischen ganze Songs; Acapellas muss man suchen oder kaufen.",
    "neuer_ansatz": "Jeder Song wird beim Abspielen zum Baukasten.",
    "ausschlaggebendes_argument": "Mashups und kreative Übergänge ohne Vorbereitung – mit der eigenen Musiksammlung.",
    "was_daraus_wurde": "Durchgesetzt: Echtzeit-Stems sind heute in den großen DJ-Programmen angekommen (zuerst djay und VirtualDJ 2020, dann Serato 2022, weitere folgten). Klangqualität bei schnellem Hin- und Herschalten noch nicht perfekt.",
    "erbe_heute": "Kauf-Empfehlung: Für iPad/Mac-Einsteiger djay Pro; für Clubs mit Serato-Hardware: Serato DJ Pro mit Stems."
  },
  "alternativen": [
    A("Serato DJ Pro (Stems)", "Club-Standard mit Echtzeit-Stems", None),
    A("VirtualDJ", "früh mit Echtzeit-Stems, für Windows/Mac", None)
  ],
  "quellen": [
    Q("Digital DJ Tips: Gesang, Drums und Melodie live trennen mit djay Pro AI", "https://www.digitaldjtips.com/2020/06/djay-pro-ai-talkthrough-review/", "test"),
    Q("Engadget: djay Pro AI Neural Mix", "https://www.engadget.com/djay-pro-ai-machine-learning-neural-mix-isolate-audio-elements-on-the-fly-130014409.html", "presse"),
    Q("MusicRadar: Serato bringt Stem-Trennung (DJ Jazzy Jeff: ‚mein Gehirn brennt‘)", "https://www.musicradar.com/news/serato-dj-stems-audio-separation", "presse"),
    Q("Digital DJ Tips: Echtzeit-Stems kommen zu Serato (2022)", "https://www.digitaldjtips.com/2022/10/real-time-stems-separation-comes-to-serato-dj-software/", "presse")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-06"
})

K3.append({
  "id": "gitarrenverstaerker-profiling",
  "name": "Gitarrenverstärker digital",
  "warum_wichtig": "Der Verstärker ist die halbe Gitarre – aber Röhrenverstärker sind schwer, laut und teuer.",
  "gral": {
    "produkt": "Kemper Profiling Amplifier",
    "hersteller": "Kemper (Recklinghausen, Christoph Kemper)",
    "jahr": 2011,
    "preis_ca_eur": 650,
    "preis_hinweis": "günstigster Kemper heute: Profiler Player ca. 600–700 €; Profiler Head/Stage deutlich teurer",
    "warum": "Statt einen Verstärker im Werk am Computer nachzubauen, ‚fotografiert‘ der Kemper den Klang eines echten Verstärkers samt Box und Mikrofon: Er schickt Testsignale hindurch und lernt aus dem, was zurückkommt.",
    "einzigartig": {
      "was_nur_er_kann": "Den eigenen Lieblingsverstärker (oder den eines Studios) einmal erfassen und überall mitnehmen.",
      "gegenueber": "Modeling, z. B. Line 6 POD (1998, rote ‚Bohne‘ mit 16 Werks-Nachbildungen): Hersteller entscheidet, welche Verstärker es gibt.",
      "beleg": "Thomann-Ratgeber Amp-Modeling: POD 1998 als damaliger Stand der Technik; Unterschied Profiling = Nutzer erstellen ihre Sounds selbst. Guitar World (Test Profiler MK2): Kemper hat ‚Capture‘-Technik bei Tonex, Quad Cortex und Helix Stadium nach sich gezogen."
    },
    "links": [L("Kemper (Hersteller)", "https://www.kemper-amps.com/"), tho("Kemper Profiler Player"), amz("Kemper Profiler Player")]
  },
  "umdenken": {
    "altes_konzept": "Digitaler Verstärker = Nachbau nach Schaltplan durch den Hersteller.",
    "neuer_ansatz": "Digitaler Verstärker = Messgerät, das jeden realen Verstärker abbildet – die Nutzer bauen die Klangbibliothek.",
    "ausschlaggebendes_argument": "Profis konnten ihren echten Bühnen-Sound im Koffer mitnehmen – identisch jeden Abend, ohne Röhrenverstärker.",
    "was_daraus_wurde": "Großer Erfolg: Kemper wurde Standard auf vielen Bühnen und in Studios; die Grundidee (‚Capture‘) haben fast alle Konkurrenten übernommen. Kritik: veraltet wirkende Bedienoberfläche.",
    "erbe_heute": "Kauf-Empfehlung: günstig und hervorragend – IK Multimedia TONEX One (ca. 160–240 €, Captures abspielen). Mittelklasse: Kemper Profiler Player. Premium-Bodeneffektgerät: Neural DSP Quad Cortex (ca. 1.600–1.850 $; Quad Cortex Mini angekündigt)."
  },
  "alternativen": [
    A("IK Multimedia TONEX One", "Captures im Mini-Pedal, sehr günstig", 200),
    A("Neural DSP Quad Cortex", "Capture + Modeling im Profi-Bodengerät", None),
    A("Line 6 Helix Stadium", "Modeling-Marktführer mit Capture", None)
  ],
  "quellen": [
    Q("Thomann Online-Ratgeber: Was ist Amp-Modeling?", "https://www.thomann.de/de/onlineexpert_page_amp_modeling_what_is_amp_modeling.html", "presse"),
    Q("Guitar World: Kemper Profiler Head MK2 Test", "https://www.guitarworld.com/gear/combo-amps/kemper-profiler-head-mk2-review", "test"),
    Q("Killer Guitar Rigs: Quad Cortex vs Kemper Profiler", "https://killerguitarrigs.com/neural-dsp-quad-cortex-vs-kemper-profiler/", "test"),
    Q("guitarguitar: Quad Cortex in 2026 – Langzeittest", "https://www.guitarguitar.co.uk/news/142078", "test")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-03 (Quad Cortex Mini Preis)"
})

K3.append({
  "id": "musik-erkennen",
  "name": "Musik erkennen",
  "warum_wichtig": "‚Was läuft da gerade?‘ – früher oft eine Frage für immer.",
  "gral": {
    "produkt": "Shazam",
    "hersteller": "Shazam Entertainment (London), seit 2018 Apple",
    "jahr": 2002,
    "preis_ca_eur": 0,
    "preis_hinweis": "kostenlos (App, in iPhone/Android integriert)",
    "warum": "Hört wenige Sekunden zu, sucht im Klangbild nur die markantesten Spitzen (eine Art Sternenkarte), bildet daraus einen ‚Fingerabdruck‘ und findet ihn in einer riesigen Datenbank – auch bei Lärm in der Kneipe.",
    "einzigartig": {
      "was_nur_er_kann": "Erkennung aus kurzen, verrauschten Ausschnitten in Sekunden – anfangs (2002 in Großbritannien) sogar per normalem Handy-Anruf.",
      "gegenueber": "Vorher: Radiosender anrufen, Plattenhändler fragen, Textzeilen raten.",
      "beleg": "Avery Wang (2003): ‚An Industrial-Strength Audio Search Algorithm‘ – Spektrogramm-Spitzen als ‚Konstellationskarte‘, Paare von Spitzen als Suchschlüssel; Start als kommerzieller Dienst 2002."
    },
    "links": [L("Shazam", "https://www.shazam.com/de")]
  },
  "umdenken": {
    "altes_konzept": "Musik erkennen = Musikwissen eines Menschen.",
    "neuer_ansatz": "Nicht die Melodie erkennen, sondern ein robustes Muster weniger lauter Punkte – unempfindlich gegen Lärm und schnell durchsuchbar.",
    "ausschlaggebendes_argument": "Funktioniert fast immer und in Sekunden.",
    "was_daraus_wurde": "Großer Erfolg; 2018 von Apple übernommen und tief ins iPhone integriert. Dieselbe Fingerabdruck-Idee nutzen heute Plattformen, um Urheberrechte in Videos zu erkennen.",
    "erbe_heute": "Kostenlos: Shazam. Wer nur noch die Melodie im Kopf hat: Google-Suche ‚Song suchen‘ (summen) oder SoundHound."
  },
  "alternativen": [
    A("SoundHound", "erkennt auch Gesummtes", 0),
    A("Google ‚Song suchen‘ (summen)", "Melodie summen statt Aufnahme", 0)
  ],
  "quellen": [
    Q("Avery Wang: An Industrial-Strength Audio Search Algorithm (PDF)", "https://www.princeton.edu/~cuff/ele201/files/Wang03-shazam.pdf", "test"),
    Q("TechSpot: How Shazam Works", "https://techspot.com/article/2753-how-shazam-works", "presse"),
    Q("Northwestern University: Audio Fingerprinting (Kursunterlage, PDF)", "https://users.cs.northwestern.edu/~zra446/doc/Rafii%20-%20Audio%20Fingerprinting%20-%20NU%20EECS%20352%202014.pdf", "presse")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "—"
})

K3.append({
  "id": "musik-streaming",
  "name": "Musik besitzen vs. Musik streamen",
  "warum_wichtig": "Wie wir Musik bezahlen, bestimmt, wie Künstler leben und wie wir Musik entdecken.",
  "gral": {
    "produkt": "Spotify",
    "hersteller": "Spotify (Stockholm; Daniel Ek, Martin Lorentzon)",
    "jahr": 2008,
    "preis_ca_eur": 12.99,
    "preis_hinweis": "Premium Individual 12,99 €/Monat in Deutschland (seit Aug 2025); kostenlos mit Werbung",
    "warum": "Nicht mehr Songs kaufen und verwalten, sondern Zugriff auf fast alle Musik sofort – kostenlos mit Werbung oder gegen Monatsabo. Gegründet ausdrücklich als Antwort auf die Piraterie.",
    "einzigartig": {
      "was_nur_er_kann": "Freemium bei Musik: so bequem wie illegales Herunterladen, aber legal und mit Bezahlung an die Rechteinhaber.",
      "gegenueber": "iTunes-Downloadkauf (pro Lied bezahlen) und Tauschbörsen wie Napster/Pirate Bay.",
      "beleg": "Britannica: Gründung 2006, Start 2008 in Schweden mit Lizenzen der großen Labels, Freemium-Modell; Idee ‚besser als Piraterie, aber mit Vergütung für die Musikindustrie‘."
    },
    "links": [L("Spotify Premium", "https://www.spotify.com/de/premium/")]
  },
  "umdenken": {
    "altes_konzept": "Musik ist ein Produkt, das man besitzt (Platte, CD, Datei).",
    "neuer_ansatz": "Musik ist ein Dienst wie Wasser aus der Leitung – man bezahlt für Zugang.",
    "ausschlaggebendes_argument": "Bequemer als Piraterie: sofort, überall, alles.",
    "was_daraus_wurde": "Gewaltiger Erfolg und Rettung der Musikindustrie-Umsätze – aber dauerhaft kritisiert für sehr niedrige Auszahlungen pro Stream an Künstler (aus allgemeiner Berichterstattung, hier nicht einzeln belegt). Preise steigen seit 2023 regelmäßig.",
    "erbe_heute": "Spotify bleibt Marktführer mit den besten Playlists/Empfehlungen. Wer bessere Klangqualität oder Künstler fairer bezahlen will: Apple Music (verlustfrei inklusive), Qobuz oder Bandcamp-Käufe."
  },
  "alternativen": [
    A("Apple Music", "verlustfreie Qualität und Atmos inklusive", None),
    A("Qobuz", "Hi-Res-Streaming und Downloadkauf", None),
    A("Bandcamp", "Musik direkt bei Künstlern kaufen", None)
  ],
  "quellen": [
    Q("Britannica: Spotify", "https://www.britannica.com/topic/Spotify", "presse"),
    Q("TechRadar: Great tech innovators – Daniel Ek", "https://techradar.com/news/world-of-tech/great-tech-innovators-daniel-ek-1295794", "presse"),
    Q("GameStar: Spotify-Preiserhöhung USA 2026 – was das für Deutschland bedeutet", "https://www.gamestar.de/artikel/spotify-preiserhoehung-usa-2026-deutschland-folgt,3446362.html", "presse")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-03 (Preis Deutschland)"
})

K3.append({
  "id": "gesangssynthese",
  "name": "Gesang aus dem Computer",
  "warum_wichtig": "Eine Stimme singen lassen, ohne Sänger – für Demos, Chöre, Produktionen.",
  "gral": {
    "produkt": "Hatsune Miku (Vocaloid 2)",
    "hersteller": "Crypton Future Media (Sapporo) mit Yamahas Vocaloid-Technik",
    "jahr": 2007,
    "preis_ca_eur": None,
    "preis_hinweis": "heute: Synthesizer V Studio 2 Pro ca. 99 $ inkl. einer Stimme; VOCALOID7 ca. 129 $",
    "warum": "Man gibt Noten und Text ein, die Software singt. Der Clou bei Miku: Die Stimme bekam ein Gesicht – eine Figur mit Namen, Alter und Aussehen, die Fans für eigene Lieder, Videos und Bilder nutzen durften.",
    "einzigartig": {
      "was_nur_er_kann": "Ein Musikprogramm wurde zum Popstar: Tausende Produzenten schrieben Lieder ‚für sie‘, später gab es Konzerte mit Projektion.",
      "gegenueber": "Frühere Vocaloid-Stimmen (2004, z. B. MEIKO) als reine Klangbibliotheken – technisch ähnlich, kommerziell schwach.",
      "beleg": "Wikipedia: Miku erschien am 31.08.2007 und war bald die meistverkaufte Software bei Amazon Japan; Yamaha-Forscherseite (Hideki Kenmochi): erste Vocaloid-Produkte verkauften sich schlecht, Miku war ein ‚beispielloser Hit‘."
    },
    "links": [L("Crypton Future Media (Hatsune Miku)", "https://www.crypton.co.jp/"), L("Dreamtonics (Synthesizer V)", "https://dreamtonics.com/"), L("VOCALOID (Yamaha)", "https://www.vocaloid.com/en/")]
  },
  "umdenken": {
    "altes_konzept": "Gesangssoftware = Werkzeug, das einen Sänger ersetzen soll.",
    "neuer_ansatz": "Gesangssoftware = Figur, um die eine Gemeinschaft entsteht.",
    "ausschlaggebendes_argument": "Nicht die Technik, sondern Charakter + offene Nutzungsrechte für Fans machten den Unterschied.",
    "was_daraus_wurde": "Riesenerfolg in Japan und weltweit (eigene Musikszene, Konzerte). Technisch ist Vocaloid inzwischen von KI-Sängern überholt; Crypton setzte zeitweise auf eigene Technik, Miku kam 2024 als ‚V6 AI‘ zu Vocaloid zurück (Fan-Wiki, nicht amtlich belegt).",
    "erbe_heute": "Kauf-Empfehlung für natürlich klingenden KI-Gesang: Synthesizer V Studio 2 Pro (Sound On Sound: ‚erstaunliche Technik zu überraschend kleinem Preis‘). Für Cubase-Nutzer und Vocaloid-Stimmen: VOCALOID7."
  },
  "alternativen": [
    A("Synthesizer V Studio 2 Pro", "aktueller Maßstab für KI-Gesang", 95),
    A("Yamaha VOCALOID7", "Nachfolger der Original-Technik", 120),
    A("ACE Studio", "KI-Gesang im Abo", None)
  ],
  "quellen": [
    Q("Wikipedia: Hatsune Miku", "https://en.wikipedia.org/wiki/Hatsune_Miku", "presse"),
    Q("Yamaha: Forscher Hideki Kenmochi (Vocaloid)", "https://www.yamaha.com/en/tech-design/research/student/researcher-hideki-kenmochi", "hersteller"),
    Q("Red Bull Music Academy: The Making of Vocaloid", "https://daily.redbullmusicacademy.com/2014/11/vocaloid-feature", "presse"),
    Q("Sound On Sound: Dreamtonics Synthesizer V Studio 2 Pro (Test)", "https://www.soundonsound.com/reviews/dreamtonics-synthesizer-v-studio-2-pro", "test")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-06"
})

K3.append({
  "id": "e-drums",
  "name": "Elektronisches Schlagzeug",
  "warum_wichtig": "Schlagzeug üben, ohne dass Nachbarn ausziehen.",
  "gral": {
    "produkt": "Roland V-Drums TD-10 mit Netzfellen (Mesh Heads)",
    "hersteller": "Roland, Netzfell zusammen mit Remo entwickelt",
    "jahr": 1997,
    "preis_ca_eur": None,
    "preis_hinweis": "TD-10 nur gebraucht; heutige V-Drums mit Netzfellen von Einsteiger- bis Profiklasse",
    "warum": "Statt harter Gummi- oder Plastikpads ein dreilagiges Netzfell, das wie ein Trampolin federt: Der Stock prallt zurück wie bei einem echten Fell, aber es ist sehr leise. Die Spannung lässt sich wie bei einer Trommel einstellen.",
    "einzigartig": {
      "was_nur_er_kann": "Spielgefühl eines akustischen Fells bei Zimmerlautstärke.",
      "gegenueber": "E-Drums der 80er/90er (z. B. Simmons, harte Pads): unnatürlicher Rückprall, schmerzhaft für Handgelenke, laut beim Anschlag.",
      "beleg": "Roland: TD-10 (1997) mit ‚weltweit erstem Netzfell für Snare und Toms‘, entwickelt mit Remo; Wikipedia: Mesh-Felle werden bis heute von Remo gefertigt."
    },
    "links": [L("Roland V-Drums (Hersteller)", "https://www.roland.com/de/categories/drums_percussion/v-drums_kits/"), tho("Roland V-Drums"), amz("Roland V-Drums")]
  },
  "umdenken": {
    "altes_konzept": "E-Drum-Pad = harter Sensor, auf den man schlägt.",
    "neuer_ansatz": "E-Drum-Pad = echtes Fell, nur luftdurchlässig – Sensor darunter.",
    "ausschlaggebendes_argument": "Schlagzeuger konnten zu Hause üben und dabei dieselbe Technik wie am echten Set trainieren.",
    "was_daraus_wurde": "Durchschlagender Erfolg: Netzfelle sind heute Standard bei fast allen besseren E-Drums, und Roland ist Marktführer.",
    "erbe_heute": "Kauf-Empfehlung: ein Roland-V-Drums-Set mit Netzfellen in der eigenen Preisklasse; Budget-Alternative: Sets mit Netzfellen von Alesis oder Millenium (Spielgefühl einfacher)."
  },
  "alternativen": [
    A("Alesis-Sets mit Netzfellen", "günstiger Einstieg", None),
    A("Yamaha DTX (TCS-Pads)", "eigene Lösung mit Silikon-Fellen", None)
  ],
  "quellen": [
    Q("Roland: Innovation of V-Drums – Interface", "https://www.roland.com/global/promos/innovation_of_v-drums/interface/", "hersteller"),
    Q("Wikipedia: Roland V-Drums", "https://en.wikipedia.com/wiki/V-Drums", "presse")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-12"
})
