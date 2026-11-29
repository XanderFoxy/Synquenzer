# Teil 2 der Umdenker-Daten (Musik & Klang): Kategorien 11-20
from umdenker_musik_teil1 import L, Q, amz, tho, A

K2 = []

K2.append({
  "id": "tragbarer-synthesizer",
  "name": "Synthesizer für die Bühne",
  "warum_wichtig": "Erst als Synthesizer transportabel und sofort spielbar wurden, kamen sie in Bands und auf Bühnen.",
  "gral": {
    "produkt": "Moog Minimoog Model D",
    "hersteller": "R. A. Moog (Bob Moog mit Jim Scott, Bill Hemsath, Chad Hunt)",
    "jahr": 1970,
    "preis_ca_eur": None,
    "preis_hinweis": "Neuauflage 2022 um 5.000 $; Bob-Moog-Tribute-Edition 2026 um 4.000 $; Software-Version für iPhone/iPad ca. 15 $; Behringer-Nachbau ca. 200–400 €",
    "warum": "Die Bausteine eines großen Modularsystems (Oszillatoren, Filter, Hüllkurven) sind fest hinter der Frontplatte verdrahtet. Vorne bleiben nur Regler, Tastatur und die zwei Räder für Tonhöhe und Modulation – in einem Gehäuse, das man tragen kann.",
    "einzigartig": {
      "was_nur_er_kann": "Ohne ein einziges Kabel sofort ein fetter Synth-Klang; die Bedienung von links nach rechts folgt dem Signalweg.",
      "gegenueber": "Moog-Modularsysteme (1960er): schrankgroß, teuer, ohne Kabelgewirr kein Ton.",
      "beleg": "MusicTech: Hemsaths Prototyp verlegte alle Verbindungen hinter die Frontplatte; Vorstellung auf der AES-Messe im Oktober 1970; gilt als Archetyp aller späteren Synthesizer-Keyboards."
    },
    "links": [L("Moog (Hersteller)", "https://www.moogmusic.com/"), tho("Minimoog Model D"), amz("Minimoog Model D")]
  },
  "umdenken": {
    "altes_konzept": "Ein Synthesizer ist ein Labor aus Modulen, die man für jeden Klang neu verkabelt.",
    "neuer_ansatz": "Die sinnvollste Verkabelung wird fest eingebaut – weniger Freiheit, dafür sofort spielbar.",
    "ausschlaggebendes_argument": "Tourtauglich und für Keyboarder ohne Technikstudium bedienbar.",
    "was_daraus_wurde": "Großer Erfolg und Vorlage für fast alle Synth-Keyboards danach (Produktion bis 1981, mehrere Neuauflagen). Das Rad-Paar links neben der Tastatur ist bis heute Standard.",
    "erbe_heute": "Für Sammler: Moog Model D Neuauflage/Tribute-Edition. Für den Klang zum kleinen Preis: Behringer Model D oder die offizielle Minimoog-App (iOS). Moderne Alternative mit Speicherplätzen: Moog Subsequent 37 oder Korg Minilogue XD."
  },
  "alternativen": [
    A("Behringer Model D", "günstiger analoger Nachbau im Eurorack-Format", 300),
    A("Moog Minimoog Model D (iOS-App)", "offizielle Software-Version", 15),
    A("Korg Minilogue XD", "vierstimmig analog mit Speichern", 555)
  ],
  "quellen": [
    Q("MusicTech: Wie der Minimoog Model D zur Ikone wurde", "https://musictech.com/features/opinion-analysis/how-the-minimoog-model-d-became-a-massive-miniature-icon/", "presse"),
    Q("Magnetic Mag: Minimoog Model D kehrt 2022 in Produktion zurück", "https://magneticmag.com/2022/11/minimoog-model-d-returns-to-production/", "presse"),
    Q("Synthtopia: Minimoog Model D Bob Moog Tribute Edition (2026)", "https://www.synthtopia.com/content/2026/04/14/moog-intros-minimoog-model-d-bob-moog-tribute-edition/", "presse"),
    Q("Apple Logic Pro Handbuch: Der Minimoog", "https://help.apple.com/logicpro-instruments/mac/10.1/en.lproj/lgsife418277.html", "hersteller")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-06"
})

K2.append({
  "id": "modularsynth-eurorack",
  "name": "Modular-Synthesizer",
  "warum_wichtig": "Modulare Systeme sind die freieste Form, Klang zu bauen – waren aber lange nur etwas für Reiche.",
  "gral": {
    "produkt": "Doepfer A-100 (Begründer des Eurorack-Formats)",
    "hersteller": "Doepfer Musikelektronik (Gräfelfing bei München, Dieter Döpfer)",
    "jahr": 1995,
    "preis_ca_eur": None,
    "preis_hinweis": "Basissysteme und einzelne Module bei Doepfer und im Handel; Einstieg am Computer gratis mit VCV Rack Free",
    "warum": "Kleine Module in einem verbreiteten Industrie-Baugruppenformat, mit offen veröffentlichten mechanischen und elektrischen Maßen. Dadurch kann jede Firma Module bauen, die in jedes Gehäuse passen.",
    "einzigartig": {
      "was_nur_er_kann": "Ein offener Standard statt eines geschlossenen Systems – Module hunderter Hersteller lassen sich frei mischen.",
      "gegenueber": "Moog (5U) und Buchla: große, teure, untereinander inkompatible Systeme eines einzigen Herstellers.",
      "beleg": "Wikipedia: Doepfer A-100 begründete Eurorack (1995; im Eurorack-Artikel 1996), Spezifikation offen; über 15.000 Module (Stand 2022); TechCrunch spricht von hunderten Herstellern."
    },
    "links": [L("Doepfer (Hersteller)", "https://doepfer.de/"), L("VCV Rack (gratis Eurorack-Simulation)", "https://vcvrack.com/"), tho("Doepfer A-100")]
  },
  "umdenken": {
    "altes_konzept": "Ein Modularsystem kauft man komplett bei einem Hersteller.",
    "neuer_ansatz": "Ein Format wie eine Steckdosennorm: Doepfer liefert den Rahmen, alle anderen dürfen mitbauen.",
    "ausschlaggebendes_argument": "Klein, bezahlbar und offen – jeder kann mit wenigen Modulen anfangen und wachsen.",
    "was_daraus_wurde": "Erfolg, mit dem niemand rechnete: Ab Mitte der 2000er stiegen Firmen wie Make Noise und Tiptop Audio ein, heute ist Eurorack das dominierende Modularformat mit riesigem Ökosystem.",
    "erbe_heute": "Kauf-Empfehlung für Einsteiger: erst gratis mit VCV Rack am Computer üben, dann ein halbmodulares Gerät (z. B. Moog Mother-32 oder Make Noise 0-Coast), das sich später ins Rack einbauen lässt."
  },
  "alternativen": [
    A("VCV Rack Free", "Eurorack-Simulation am Computer, kostenlos", 0),
    A("Moog Mother-32", "halbmodularer Analog-Synth, Eurorack-kompatibel", None),
    A("Make Noise 0-Coast", "halbmodularer Einstieg mit ‚Westküsten‘-Klang", None)
  ],
  "quellen": [
    Q("Wikipedia: Doepfer A-100", "https://en.wikipedia.org/wiki/Doepfer_A-100", "presse"),
    Q("Wikipedia: Eurorack", "https://wikipedia.com/wiki/Eurorack", "presse"),
    Q("Sound On Sound: Modular Profile – Dieter Doepfer", "https://www.soundonsound.com/people/modular-profile-dieter-doepfer", "presse"),
    Q("TechCrunch: Meet the makers of modular", "https://techcrunch.com/2019/09/28/meet-the-makers-of-modular/amp", "presse"),
    Q("Perfect Circuit: Doepfer-Interview 2025", "https://www.perfectcircuit.com/signal/doepfer-interview-2025-1", "presse")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-12"
})

K2.append({
  "id": "grid-controller",
  "name": "Raster-Controller (Leuchttasten)",
  "warum_wichtig": "Die heute übliche Art, Musik-Software live zu spielen.",
  "gral": {
    "produkt": "monome grid",
    "hersteller": "monome (Brian Crabtree, Kelli Cain; USA)",
    "jahr": 2006,
    "preis_ca_eur": None,
    "preis_hinweis": "monome wird in kleinen Serien direkt verkauft; Massen-Erbe: Novation Launchpad, Ableton Push 3 (Controller ca. 949 €, Standalone ca. 1.899 €)",
    "warum": "Ein Kasten mit einem Raster hinterleuchteter Tasten – ohne jede Beschriftung. Was eine Taste tut und wann sie leuchtet, bestimmt allein die Software.",
    "einzigartig": {
      "was_nur_er_kann": "Ein ‚leeres‘ Instrument: Dasselbe Gerät ist Sequencer, Sample-Zerschneider oder Spielfeld, je nach Programm.",
      "gegenueber": "MIDI-Controller mit fest beschrifteten Knöpfen und Fadern für eine bestimmte Aufgabe.",
      "beleg": "Wikipedia (Monome): großer Einfluss; zusammen mit Yamahas Tenori-on (2007, Toshio Iwai) löste er das Interesse an Raster-Controllern aus, aus dem Akai APC40 und Novation Launchpad (2009, 199 $) hervorgingen. CDM: monome-Prototypen kamen vor dem Tenori-on."
    },
    "links": [L("monome (Hersteller)", "https://monome.org/"), L("Novation (Launchpad)", "https://novationmusic.com/"), amz("Novation Launchpad")]
  },
  "umdenken": {
    "altes_konzept": "Ein Controller ist eine Fernbedienung mit festen Funktionen.",
    "neuer_ansatz": "Minimalismus: Licht + Raster, Bedeutung kommt aus der Software (offenes Protokoll OSC statt MIDI).",
    "ausschlaggebendes_argument": "Man sieht den Rhythmus als Lichtmuster und spielt ihn mit den Fingern.",
    "was_daraus_wurde": "monome selbst blieb eine kleine, handgefertigte Nische – die Idee wurde Massenware: Launchpad, APC und Push machten das Leucht-Raster zum Standard für Ableton Live.",
    "erbe_heute": "Kauf-Empfehlung: Novation Launchpad (günstigster Weg ins Clip-Spielen) oder Ableton Push 3 (Raster mit Anschlagdynamik und MPE, auch ohne Computer)."
  },
  "alternativen": [
    A("Novation Launchpad X / Mini MK3", "Raster-Controller für Ableton, günstig", None),
    A("Ableton Push 3 Standalone", "Raster-Instrument ohne Computer", 1899),
    A("Akai APC64", "Raster plus Touch-Streifen", None)
  ],
  "quellen": [
    Q("Wikipedia: Monome", "https://wikipedia.com/wiki/Monome", "presse"),
    Q("CDM: Yamaha liefert Toshio Iwais Tenori-on aus (mit Korrektur zu monome)", "https://cdm.link/2007/03/12/yamaha-to-ship-toshio-iwais-tenori-on-but-will-open-hardware-win/", "presse"),
    Q("Wikipedia: Yamaha Tenori-on", "https://en.wikipedia.org/wiki/Tenori-On", "presse"),
    Q("MusicRadar: Push 3 macht Ableton Live standalone", "https://www.musicradar.com/news/ableton-push-3-standalone-live", "presse")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-06"
})

K2.append({
  "id": "musik-unterwegs",
  "name": "Musik unterwegs hören",
  "warum_wichtig": "Seit 1979 ist Musik ein persönlicher Soundtrack – überall.",
  "gral": {
    "produkt": "Sony Walkman TPS-L2",
    "hersteller": "Sony (Japan)",
    "jahr": 1979,
    "preis_ca_eur": None,
    "preis_hinweis": "nur noch gebraucht/Sammler; Sony baut weiter Walkman-Musikplayer (NW-Serie) für Hi-Res-Fans",
    "warum": "Sony nahm seinen Reporter-Kassettenrekorder ‚Pressman‘, warf Aufnahmeteil und Lautsprecher raus und gab ihm Stereo-Verstärker und federleichte Kopfhörer. Dazu zwei Kopfhörerbuchsen und eine ‚Hotline‘-Taste zum Reden.",
    "einzigartig": {
      "was_nur_er_kann": "Stereo-Musik nur für dich, beim Gehen, Joggen, Bahnfahren – vorher gab es tragbare Musik nur laut für alle.",
      "gegenueber": "Kassettenrekorder und Ghettoblaster mit Lautsprecher, größer und mit Aufnahmefunktion.",
      "beleg": "Mental Floss/IEEE Spectrum: Marktstart 1. Juli 1979; Marktforscher warnten, ohne Aufnahme kaufe es niemand; erster Monat nur ca. 3.000 Stück, dann Welterfolg."
    },
    "links": [L("Sony Deutschland (Walkman-Player)", "https://www.sony.de/"), amz("Sony Walkman")]
  },
  "umdenken": {
    "altes_konzept": "Ein tragbares Kassettengerät muss aufnehmen und einen Lautsprecher haben.",
    "neuer_ansatz": "Weglassen als Erfindung: nur Wiedergabe, nur Kopfhörer – dafür klein und persönlich.",
    "ausschlaggebendes_argument": "Musik wird privat und mobil.",
    "was_daraus_wurde": "Gegen die Marktforschung ein Welterfolg; ‚Walkman‘ wurde zum Gattungsbegriff. Das Prinzip lebt im iPod und im Smartphone mit Kopfhörern weiter.",
    "erbe_heute": "Heute erledigt das ein Smartphone mit guten kabellosen Kopfhörern. Wer bewusst ein reines Musikgerät will (ohne Ablenkung, Hi-Res): aktuelle Sony-Walkman-Player der NW-Serie."
  },
  "alternativen": [
    A("Smartphone + kabellose Kopfhörer", "Standard heute", None),
    A("Sony Walkman NW-Serie", "reiner Musikplayer mit Hi-Res", None)
  ],
  "quellen": [
    Q("Mental Floss: Der Sony Walkman wird 40", "https://www.mentalfloss.com/article/65620/july-1-1979-sonys-walkman-changes-recorded-history", "presse"),
    Q("IEEE Spectrum: Consumer Electronics Hall of Fame – Sony Walkman", "https://spectrum.ieee.org/consumer-electronics/gadgets/the-consumer-electronics-hall-of-fame-sony-walkman", "presse"),
    Q("Wikipedia: TPS-L2", "https://wikipedia.com/wiki/TPS-L2", "presse")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "—"
})

K2.append({
  "id": "musiksammlung-navigation",
  "name": "Große Musiksammlung bedienen",
  "warum_wichtig": "Tausende Titel nützen nichts, wenn man sie nicht schnell findet.",
  "gral": {
    "produkt": "Apple iPod mit Scroll- bzw. Click-Wheel",
    "hersteller": "Apple",
    "jahr": 2001,
    "preis_ca_eur": None,
    "preis_hinweis": "nicht mehr erhältlich (Apple hat die iPod-Reihe eingestellt); gebraucht",
    "warum": "Statt Pfeiltasten ein Rad, das man mit dem Daumen dreht: Je schneller man dreht, desto schneller rauscht die Liste. Ab 2004 waren die Tasten ins Rad selbst integriert (Click Wheel).",
    "einzigartig": {
      "was_nur_er_kann": "Mit einer Hand blind durch über 1.000 Lieder blättern – das Werbeversprechen war ‚1.000 Songs in deiner Tasche‘.",
      "gegenueber": "Frühe MP3-Player mit Pfeiltasten, kleinen Speichern und mühsamer Übertragung.",
      "beleg": "Wikipedia (iPod click wheel) und Macworld-Zeitleiste: erster iPod Oktober 2001 mit mechanischem Rad, 2002 berührungsempfindlich, 2004 Click Wheel (iPod mini)."
    },
    "links": [L("Apple (Musik heute: Apple Music)", "https://www.apple.com/de/apple-music/")]
  },
  "umdenken": {
    "altes_konzept": "Mehr Lieder = mehr Tasten und Menüs.",
    "neuer_ansatz": "Eine einzige Dreh-Bewegung, deren Tempo die Liste steuert; dazu automatischer Abgleich mit iTunes am Computer.",
    "ausschlaggebendes_argument": "Die eigene ganze Sammlung in der Hosentasche – und bedienbar ohne Hinschauen.",
    "was_daraus_wurde": "Riesenerfolg, der Apple neu aufstellte und den Weg zum iPhone ebnete. Durch Smartphones und Streaming überflüssig geworden und eingestellt; die Dreh-Idee lebt z. B. in der Digital Crown der Apple Watch weiter.",
    "erbe_heute": "Heute: Smartphone mit Streaming-App. Keine Kauf-Empfehlung für ein Nachfolgegerät nötig."
  },
  "alternativen": [
    A("Smartphone mit Streaming", "Standard heute", None)
  ],
  "quellen": [
    Q("Wikipedia: iPod click wheel", "https://en.wikipedia.org/wiki/IPod_click_wheel", "presse"),
    Q("Macworld: iPod-Zeitleiste", "https://www.macworld.com/article/1053499/ipodtimeline.html", "presse"),
    Q("TechRadar: 10 Jahre iPod", "https://www.techradar.com/news/portable-devices/mp3-players/10-years-of-ipod-the-gadget-that-put-apple-in-your-pocket-634046/2", "presse")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "—"
})

K2.append({
  "id": "geraeuschunterdrueckung",
  "name": "Kopfhörer mit Geräuschunterdrückung",
  "warum_wichtig": "Ruhe im Flugzeug, in der Bahn, im Großraumbüro – und leiser hören schont die Ohren.",
  "gral": {
    "produkt": "Bose QuietComfort (Idee 1978, Flieger-Headset 1989, erste QuietComfort 2000)",
    "hersteller": "Bose (Amar Bose)",
    "jahr": 2000,
    "preis_ca_eur": None,
    "preis_hinweis": "heutiges Bose-Spitzenmodell QuietComfort Ultra (2. Gen.) ca. 449 $; Testsieger rtings 2026: Sony WH-1000XM6 ca. 459 $",
    "warum": "Mikrofone hören den Umgebungslärm, die Elektronik erzeugt den genau umgekehrten Schall und löscht ihn im Ohr aus – besonders tiefes Brummen wie Triebwerke.",
    "einzigartig": {
      "was_nur_er_kann": "Lärm wird nicht nur abgedämpft, sondern aktiv ‚weggerechnet‘.",
      "gegenueber": "Passive Gehörschützer und dicke Polster: helfen bei hohen Tönen, kaum bei tiefem Dröhnen.",
      "beleg": "Bose Aviation: Amar Bose skizzierte die Idee 1978 auf einem Flug Europa–USA, weil die Bord-Kopfhörer im Lärm nutzlos waren; Bose-Pressestelle: erste QuietComfort im Jahr 2000, 22 Jahre nach Forschungsbeginn."
    },
    "links": [L("Bose (Hersteller)", "https://www.bose.de/"), L("Sony (WH-1000XM6)", "https://www.sony.de/"), amz("Sony WH-1000XM6"), amz("Bose QuietComfort Ultra Headphones")]
  },
  "umdenken": {
    "altes_konzept": "Gegen Lärm hilft nur Dämmung.",
    "neuer_ansatz": "Schall gegen Schall: Physik der Auslöschung, zuerst für Piloten, dann für alle.",
    "ausschlaggebendes_argument": "Wer einmal im Flugzeug Ruhe hatte, will nicht mehr zurück.",
    "was_daraus_wurde": "Großer Erfolg: Bose war jahrelang Maßstab (QC15 ab 2009 Branchenstandard), heute ist aktive Geräuschunterdrückung in fast allen besseren Kopfhörern. Sony hat Bose in vielen Tests überholt.",
    "erbe_heute": "Kauf-Empfehlung: Sony WH-1000XM6 (rtings 2026: beste getestete Kopfhörer, bessere Mikrofone). Wer Brille trägt oder große Ohren hat: Bose QuietComfort Ultra (2. Gen.) wegen Sitz und Komfort."
  },
  "alternativen": [
    A("Sony WH-1000XM6", "bestes Gesamtpaket laut rtings 2026", None),
    A("Bose QuietComfort Ultra Headphones (2. Gen.)", "Komfort, Reisen", None),
    A("Apple AirPods Pro 3", "Geräuschunterdrückung im Ohr", 249)
  ],
  "quellen": [
    Q("Bose Aviation: Geschichte", "https://boseaviation.com/about/history/", "hersteller"),
    Q("Bose Pressroom: QuietComfort 25 (Rückblick bis 2000/QC15)", "https://www.bose.com/pressroom/bose-quietcomfort-25-acoustic-noise-cancelling-headphones", "hersteller"),
    Q("Wikipedia: Bose Corporation", "https://en.wikipedia.com/wiki/BOSE", "presse"),
    Q("rtings: Sony WH-1000XM6 vs Bose QuietComfort Ultra (2nd Gen)", "https://www.rtings.com/headphones/tools/compare/bose-quietcomfort-ultra-headphones-2nd-gen-sony-wh-1000xm6/112689/63313", "test"),
    Q("Engadget: Beste Noise-Cancelling-Kopfhörer 2026", "https://www.engadget.com/best-noise-canceling-headphones-130029881.html", "test")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-05 (neue Sony/Bose-Generation)"
})

K2.append({
  "id": "kabellose-ohrhoerer",
  "name": "Kabellose Ohrhörer",
  "warum_wichtig": "Heute die meistgenutzte Art, Musik zu hören.",
  "gral": {
    "produkt": "Apple AirPods (1. Generation)",
    "hersteller": "Apple",
    "jahr": 2016,
    "preis_ca_eur": 249,
    "preis_hinweis": "heutiges Spitzenmodell AirPods Pro 3: UVP 249 €, im Handel oft ca. 185–200 €",
    "warum": "Zwei völlig kabellose Hörer in einem Etui, das gleichzeitig Aufbewahrung und Akku ist. Deckel auf neben dem iPhone – ein Tipp, verbunden; danach automatisch auf allen Apple-Geräten des Kontos.",
    "einzigartig": {
      "was_nur_er_kann": "Das Etui als Ladegerät und ‚Kopplungsknopf‘ zugleich – Bluetooth ohne Bluetooth-Menü.",
      "gegenueber": "Bluetooth-Headsets mit Kabel zwischen den Hörern, umständlicher Kopplung und schwacher Verbindung.",
      "beleg": "Apple-Pressemitteilung 7.9.2016 (W1-Chip, Ein-Tipp-Einrichtung, über 24 h mit Etui); IEEE Spectrum Hall of Fame: erst verspottet, dann millionenfach verkauft (Schätzung 14–16 Mio. im Jahr 2017)."
    },
    "links": [L("Apple (AirPods)", "https://www.apple.com/de/airpods/"), amz("Apple AirPods Pro 3")]
  },
  "umdenken": {
    "altes_konzept": "Kopfhörer = Kabel; Bluetooth = Kompromiss.",
    "neuer_ansatz": "Die Schachtel ist Teil des Produkts: laden, aufbewahren, koppeln in einem.",
    "ausschlaggebendes_argument": "Rausnehmen, reinstecken, hört – kein Kabelsalat, keine Einstellungen.",
    "was_daraus_wurde": "Erst Spott (‚abgeschnittene Zahnbürstenköpfe‘), dann einer der größten Elektronik-Erfolge des Jahrzehnts. Das Lade-Etui ist heute bei allen Herstellern Standard.",
    "erbe_heute": "Für iPhone-Nutzer: AirPods Pro 3 (Geräuschunterdrückung, Hörgerätefunktion). Für Android: Modelle mit Google Fast Pair (z. B. von Sony, Samsung, Google) – ähnlich schnelles Koppeln."
  },
  "alternativen": [
    A("Apple AirPods 4", "günstiger, offene Bauform", None),
    A("Sony WF-1000X-Reihe", "Android/iPhone, starke Geräuschunterdrückung", None)
  ],
  "quellen": [
    Q("Apple Newsroom: Apple Reinvents the Wireless Headphone with AirPods (7.9.2016)", "https://www.apple.com/newsroom/2016/09/apple-reinvents-the-wireless-headphones-with-airpods.html", "hersteller"),
    Q("IEEE Spectrum: Consumer Electronics Hall of Fame – Apple AirPods", "https://spectrum.ieee.org/the-consumer-electronics-hall-of-fame-apple-airpods", "presse"),
    Q("iMore: Eine Geschichte der AirPods – vom Meme zur Weltherrschaft", "https://www.imore.com/airpods/a-timeline-of-airpods-from-memes-to-world-domination", "presse")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-09 (neue AirPods)"
})

K2.append({
  "id": "hoergeraete",
  "name": "Hörgeräte",
  "warum_wichtig": "Millionen Menschen hören schlechter, aber nur ein Teil trägt ein Hörgerät – aus Kosten- und Schamgründen.",
  "gral": {
    "produkt": "Apple AirPods Pro – Hörgerätefunktion (Software)",
    "hersteller": "Apple",
    "jahr": 2024,
    "preis_ca_eur": 249,
    "preis_hinweis": "Funktion kostenlos per Software-Update; Hardware: AirPods Pro 2 oder AirPods Pro 3 (UVP 249 €)",
    "warum": "Ein Hörtest von wenigen Minuten am iPhone erstellt ein Hörprofil; danach verstärken die Ohrhörer Sprache und Umgebung passend dazu – für leichte bis mittlere Schwerhörigkeit, ab 18 Jahren.",
    "einzigartig": {
      "was_nur_er_kann": "Ein Gerät, das viele ohnehin besitzen, wird per Update zum zugelassenen Hörgerät – ohne Termin, ohne Stigma.",
      "gegenueber": "Klassische Hörgeräte über den Akustiker: oft mehrere tausend Euro, Anpassung vor Ort, sichtbares ‚Hilfsmittel‘.",
      "beleg": "FDA-Zulassung am 12.09.2024 als erstes rezeptfreies Hörgeräte-Software-Produkt; Studie mit 118 Erwachsenen zeigte ähnlichen Nutzen wie professionell angepasste Geräte (MacRumors, NPR, MedTech Dive); Apple bietet die Funktion auch in Deutschland an."
    },
    "links": [L("Apple (Hörgesundheit)", "https://www.apple.com/de/airpods-pro/hearing-health/"), amz("AirPods Pro 3")]
  },
  "umdenken": {
    "altes_konzept": "Hörgerät = Medizinprodukt vom Fachhandel.",
    "neuer_ansatz": "Hörgerät = Software-Funktion auf Unterhaltungs-Ohrhörern.",
    "ausschlaggebendes_argument": "Niedrige Schwelle: Test zu Hause, Gerät schon im Ohr, sieht aus wie Musikhören.",
    "was_daraus_wurde": "Neu und vielversprechend; ehrlich: nur für leichte bis mittlere Hörminderung gedacht und kein Ersatz für eine ärztliche Untersuchung bei stärkerem oder plötzlichem Hörverlust. Akkulaufzeit im Hörgerätemodus begrenzt (Apple: bis zu ca. 10 h bei Pro 3).",
    "erbe_heute": "Kauf-Empfehlung: AirPods Pro 3 (oder vorhandene AirPods Pro 2) mit iPhone. Bei stärkerem Hörverlust: HNO-Arzt und Hörakustiker."
  },
  "alternativen": [
    A("Klassisches Hörgerät vom Akustiker", "für stärkere Hörminderung, individuelle Anpassung", None)
  ],
  "quellen": [
    Q("MacRumors: Apple erhält FDA-Zulassung für Hörgerätefunktion", "https://www.macrumors.com/2024/09/12/airpods-pro-2-hearing-aid-fda-authorization", "presse"),
    Q("NPR: FDA genehmigt AirPods als Hörgeräte", "https://www.npr.org/2024/09/14/nx-s1-5112400/fda-airpods-hearing-aids-software-update", "presse"),
    Q("MedTech Dive: Apple FDA hearing aid software", "https://www.medtechdive.com/news/apple-fda-hearing-aid-software-airpods/726933/", "presse"),
    Q("Apple Deutschland: Hörgesundheit mit AirPods Pro", "https://www.apple.com/de/airpods-pro/hearing-health/", "hersteller"),
    Q("hifi.de: AirPods Pro 3 im Test", "https://hifi.de/test/airpods-pro-3-test-243322", "test")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-09"
})

K2.append({
  "id": "multiroom",
  "name": "Musik in allen Räumen (Multiroom)",
  "warum_wichtig": "Dieselbe Musik synchron in Küche, Wohnzimmer und Bad – oder überall etwas anderes.",
  "gral": {
    "produkt": "Sonos ZonePlayer ZP100",
    "hersteller": "Sonos (USA)",
    "jahr": 2005,
    "preis_ca_eur": None,
    "preis_hinweis": "heutiger Einstieg: Sonos Era 100 (Liste ca. 219 $, oft im Angebot); 2026 neu: günstigeres Era 100 SL ohne Mikrofon",
    "warum": "Jeder Player baut mit den anderen ein eigenes Funknetz (SonosNet, ein ‚Mesh‘), über das alle Räume exakt synchron spielen. Gesteuert wurde anfangs mit einem Handgerät mit Bildschirm, später mit Handy-Apps.",
    "einzigartig": {
      "was_nur_er_kann": "Multiroom ohne Kabelverlegung und ohne Installateur – Gerät hinstellen, fertig.",
      "gegenueber": "Fest verkabelte Multiroom-Anlagen vom Fachbetrieb, teuer und unflexibel.",
      "beleg": "Sound & Vision: erstes Unterhaltungselektronik-Produkt mit dieser Funk-Mesh-Technik; ZP100 im Januar 2005 für 499 $ vorgestellt; Firmengründung August 2002 (Sonos)."
    },
    "links": [L("Sonos (Hersteller)", "https://www.sonos.com/de-de/home"), amz("Sonos Era 100")]
  },
  "umdenken": {
    "altes_konzept": "Musik im ganzen Haus = Kabel in jeder Wand.",
    "neuer_ansatz": "Lautsprecher sind kleine Computer, die sich gegenseitig vernetzen.",
    "ausschlaggebendes_argument": "Einfach erweiterbar – Raum für Raum.",
    "was_daraus_wurde": "Sonos hat die Kategorie geschaffen und lange beherrscht. Ehrlich: Eine missglückte neue App 2024 kostete viel Vertrauen (aus Presseberichten bekannt, hier nicht einzeln belegt); Konkurrenz durch AirPlay 2 und Google Cast-Multiroom.",
    "erbe_heute": "Kauf-Empfehlung: Sonos Era 100 als Einstieg (Stereo, Trueplay-Klanganpassung). Wer nur Apple nutzt: AirPlay-2-Lautsprecher bzw. HomePod."
  },
  "alternativen": [
    A("Sonos Era 100 SL", "günstigere Variante ohne Mikrofon", None),
    A("Apple HomePod (AirPlay 2)", "Multiroom im Apple-Umfeld", None),
    A("Bluesound (BluOS)", "Hi-Res-Multiroom", None)
  ],
  "quellen": [
    Q("Sound & Vision: Sonos Digital Music System (Test)", "https://www.soundandvision.com/hometheaterinabox/805sonos/", "test"),
    Q("SmallNetBuilder: Music Meets Wireless Mesh Network", "https://www.smallnetbuilder.com/smarthome/smarthome-reviews/musicmeetswirelessmeshnetwork/", "test"),
    Q("Westport Tech Museum: Sonos ZonePlayer ZP100", "https://www.westporttechmuseum.com/products/sonos-zoneplayer-zp100-2005-2008", "presse"),
    Q("Sonos: How it started", "https://www.sonos.com/en/how-it-started", "hersteller"),
    Q("Tom's Guide: Sonos Play und Era 100 SL (2026)", "https://www.tomsguide.com/audio/speakers/sonos-launches-two-new-speakers-for-2026-what-you-need-to-know-about-sonos-play-and-era-100-sl", "presse")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "2027-06"
})

K2.append({
  "id": "raumkorrektur",
  "name": "Raumkorrektur für Lautsprecher",
  "warum_wichtig": "Der Raum verfälscht den Klang oft stärker als der Unterschied zwischen zwei Lautsprechern.",
  "gral": {
    "produkt": "Dirac Live",
    "hersteller": "Dirac Research (Uppsala, Schweden; 2001 aus der Universität Uppsala ausgegründet)",
    "jahr": None,
    "preis_ca_eur": None,
    "preis_hinweis": "steckt in vielen AV-Receivern/Prozessoren; z. B. miniDSP Flex mit Dirac ca. 925 $, Dirac-Lizenzen ca. 349 $ (Stereo) / 499 $ (Mehrkanal)",
    "warum": "Misst mit Mikrofon an mehreren Hörplätzen die komplette Impulsantwort von Lautsprecher plus Raum und korrigiert nicht nur, welche Frequenzen zu laut sind, sondern auch, wann der Schall ankommt (Zeit- und Phasenfehler).",
    "einzigartig": {
      "was_nur_er_kann": "‚Mixed-Phase‘-Filter: korrigiert Zeitverhalten und Frequenzgang zusammen – Bässe werden präziser, die Stereomitte schärfer.",
      "gegenueber": "Klassische Raumkorrektur (meist minimalphasige Equalizer): biegt nur die Lautstärke einzelner Frequenzen zurecht.",
      "beleg": "Dirac (Herstellerseite ‚correction, not EQ‘) und Audioholics-Interview mit Mathias Johansson: die meisten anderen Systeme sind minimalphasig; Mix-Test von Dirac Live im Studio."
    },
    "links": [L("Dirac (Hersteller)", "https://www.dirac.com/"), L("miniDSP (Geräte mit Dirac)", "https://www.minidsp.com/"), amz("miniDSP Dirac Live")]
  },
  "umdenken": {
    "altes_konzept": "Raum reparieren = Equalizer nachdrehen oder Dämmplatten kleben.",
    "neuer_ansatz": "Den Raum vermessen wie ein Arzt und das Zeitverhalten mitkorrigieren.",
    "ausschlaggebendes_argument": "Hörbar klarerer Klang aus vorhandenen Lautsprechern – ohne Umbau.",
    "was_daraus_wurde": "Erfolg in Heimkino, Studio und Autos (BMW-Unterstützung half früh). Die Idee kam im Alltag an: Sonos Trueplay (2015) misst den Raum mit dem iPhone-Mikrofon, IK Multimedia ARC liefert Messmikrofone für Studio-Monitore mit.",
    "erbe_heute": "Kauf-Empfehlung Heimkino: AV-Receiver/Prozessor mit Dirac Live. Für kleines Homestudio: IK iLoud Micro Monitor 2 (angekündigt Nov 2026, Versand ab Dez 2026, ca. 350 €/Paar inkl. ARC-Messmikrofon). Für Sonos-Besitzer: Trueplay einschalten (gratis)."
  },
  "alternativen": [
    A("Sonos Trueplay", "Raumanpassung per iPhone-Mikrofon, gratis in Sonos", 0),
    A("IK Multimedia ARC / iLoud Micro Monitor 2", "Studio-Monitore mit Messmikrofon und Korrektur", 350),
    A("Audyssey (in vielen Denon/Marantz-Receivern)", "verbreitete Raumkorrektur im Heimkino", None)
  ],
  "quellen": [
    Q("Dirac: Correction, not EQ", "https://www.dirac.com/home/correction-not-eq", "hersteller"),
    Q("Audioholics: Interview mit Mathias Johansson (Dirac)", "https://www.audioholics.com/dirac-room-correction-interview", "presse"),
    Q("Mix: Dirac Live Room Calibration – a real-world review", "https://www.mixonline.com/technology/dirac-live-room-calibration-correction-a-real-world-review", "test"),
    Q("Dealroom: Dirac (gegründet 2001, Spinout Universität Uppsala)", "https://dealroom.co/companies/dirac/", "presse"),
    Q("MacRumors: Sonos stellt Trueplay vor (2015)", "https://www.macrumors.com/2015/11/10/sonos-introduces-trueplay/", "presse"),
    Q("Sonos Newsroom: Trueplay und neuer PLAY:5", "https://sonos.com/newsroom/sonos-introduces-trueplay-tuning-software-and-new-flagship-play-5-smart-speaker", "hersteller")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "2027-06 (Startjahr Dirac Live belegen)"
})
