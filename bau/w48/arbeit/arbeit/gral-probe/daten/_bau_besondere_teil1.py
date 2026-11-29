#!/usr/bin/env python3
# Teil 1: Kategorien 1-5 (Blas-MIDI, Kalimba, MIDI-Gitarre, MPE-Tasten, MPE-Flächen)

def amz(q):
    return {"shop": "Amazon.de (Suche)", "url": "https://www.amazon.de/s?k=" + q.replace(" ", "+")}

def her(url):
    return {"shop": "Hersteller", "url": url}

ST = "ca., Stand Nov 2026"

K1 = {
    "id": "windcontroller",
    "name": "Windcontroller & digitale Blasinstrumente (Blas-MIDI)",
    "warum_wichtig": "Wer Saxofon, Klarinette oder Flöte spielt, kann damit leise über Kopfhörer üben und jeden Synthesizer mit dem Atem steuern.",
    "gral": {
        "produkt": "Aerophone Pro AE-30",
        "hersteller": "Roland",
        "preis_ca_eur": 1650,
        "preis_hinweis": ST + "; US-Handel ca. 1.749 $, in DE je nach Händler ca. 1.550–1.750 € (DE-Preis aus_wissen)",
        "warum": "Bewegliche Tasten wie beim Saxofon, Atem- und Beißsensor, dazu frei belegbare Regler und ein Bewegungssensor, der beim Neigen des Instruments Klangparameter ändert. Zwei Klangerzeuger: SuperNATURAL-Blasklänge, die auf die Spielweise reagieren, und ZEN-Core – dieselbe Synth-Engine wie in Rolands Fantom und Jupiter-X. Lautsprecher, Kopfhörerausgang, Batteriebetrieb und Editor-App.",
        "einzigartig": {
            "was_nur_er_kann": "Saxofon-Griffe auf echten, beweglichen Tasten plus eine vollwertige Studio-Synth-Engine (ZEN-Core) im Instrument – man spielt mit Atem und Bewegung dieselben Klänge, die sonst ein 3.000-€-Keyboard-Synth erzeugt.",
            "gegenueber": "Akai EWI Solo/EWI5000 haben unbewegliche Sensortasten und keine ZEN-Core-Engine; Travel Sax 2 hat nur eine einfache Klangauswahl; Aodyo Sylphyo spielt Klänge nur zusammen mit dem Empfänger Link.",
            "beleg": "Produktbeschreibung bei Adorama/Roland: ZEN-Core wie in FANTOM und JUPITER-X, neuer Bewegungssensor, anpassbare Griffe und Regler."
        },
        "links": [her("https://www.roland.com/global/products/aerophone_pro/"), amz("Roland Aerophone AE-30")]
    },
    "preis_leistung": {
        "produkt": "Roland Aerophone AE-20",
        "preis_ca_eur": 850,
        "preis_hinweis": ST + "; Startpreis 999 $, Tiefstpreis seit April 2026 ca. 799 $ (US); DE-Preis aus_wissen",
        "warum": "Roland nennt es eine verkleinerte Fassung des Pro mit derselben Spielbarkeit und demselben Ausdruck. Mit Bluetooth, Lautsprecher und Kopfhörerausgang. In Foren das am häufigsten empfohlene Mittelklasse-Modell für Saxofonisten.",
        "links": [her("https://www.roland.com/global/products/aerophone_ae-20/"), amz("Roland Aerophone AE-20")]
    },
    "geheimtipp": {
        "produkt": "Odisei Music Travel Sax 2",
        "preis_ca_eur": 660,
        "preis_hinweis": ST + "; musicstore.de ca. 659,90 €, US 789–839 $ je nach Farbe",
        "warum": "Nur 23 cm lang und rund 335 g schwer: Es passt in jede Tasche und hat trotzdem echte Saxofon-Griffe. Mitgeliefert werden ein Alt-Mundstück und Adapter für Sopran-, Tenor- und Bariton-Mundstücke, dazu ein Akku für bis zu 6 Stunden, Lautsprecher, Kopfhörerausgang und MIDI mit kostenloser App.",
        "einzigartig": {
            "was_nur_er_kann": "Saxofon-Griffe, eigener Lautsprecher und Akku in einem Gerät von der Größe einer Blockflöte; man übt mit dem eigenen Mundstück.",
            "gegenueber": "Roland AE-20/AE-30 und Akai EWI sind etwa so lang wie eine Klarinette oder länger; WARBL ist kleiner, hat aber keine Saxofon-Griffe und keinen Klang.",
            "beleg": "Händlerangaben (23 cm, 335 g, Akku bis 6 h, Mundstück-Adapter); eine Thomann-Seite nennt 450 g."
        },
        "worauf_die_leute_schwoeren": "Saxofonisten auf Reisen loben, dass man nach kurzer Eingewöhnung ohne Griffprobleme zwischen echtem Alt und Travel Sax wechselt. Kritik: Die Tasten klappern hörbar, das Plastik wirkt billig.",
        "links": [her("https://www.odiseimusic.com/"), amz("Odisei Travel Sax 2")]
    },
    "alternativen": [
        {"produkt": "Akai EWI Solo", "wofuer": "EWI-Spielweise mit Sensortasten, eingebauter Lautsprecher, Griffe für Sax/Flöte/Oboe; nur USB-MIDI", "preis_ca_eur": 500},
        {"produkt": "Aodyo Sylphyo V2 (+ Link)", "wofuer": "drahtlos, Gyroskop für Bewegungssteuerung; Klänge nur mit Empfänger Link", "preis_ca_eur": 1000},
        {"produkt": "WARBL", "wofuer": "Tin Whistle, Flöte und Dudelsack (mit Sack): Infrarot-Sensoren messen den Fingerabstand zum Tonloch für Slides und Vibrato; Open Source, reiner USB-MIDI-Controller", "preis_ca_eur": 200},
        {"produkt": "Roland Aerophone Brisa", "wofuer": "Flötenspieler: querflötenähnliches Modell mit 100 Klängen, Lautsprecher und Akku (seit Nov 2025)", "preis_ca_eur": 1700},
        {"produkt": "Akai EWI5000 (Restposten/gebraucht)", "wofuer": "drahtlos, ca. 3 GB SONiVOX-Klänge, ca. 12 h Akku; vielerorts ausgelaufen", "preis_ca_eur": 700}
    ],
    "worauf_achten": [
        "Tastenart: bewegliche Tasten (Aerophone, Travel Sax) fühlen sich wie Saxofon an, Sensortasten (EWI) sind schneller, brauchen aber Umgewöhnung.",
        "Griffsysteme: Saxofon, Flöte, Oboe, Blockflöte, EWI – passt das zu deinem Instrument?",
        "Eingebaute Klänge und Lautsprecher oder reiner MIDI-Controller?",
        "Verbindung: USB-Kabel für Live und Aufnahme; Bluetooth-MIDI hat spürbare Verzögerung.",
        "Atem- und Beißsensor einstellbar (Empfindlichkeit, Kurven)."
    ],
    "vermeiden": [
        "Bluetooth-MIDI für Live-Spiel – Nutzer berichten von hörbarer Latenz.",
        "No-Name-Billig-Blasinstrumente: schwache Atemreaktion, kaum Support (aus_wissen).",
        "Travel Sax 2 in sehr leisen Räumen: die Tasten klappern trotz Kopfhörer.",
        "Neue EWI5000 zu Altpreisen: Modell ist bei vielen Händlern ausgelaufen."
    ],
    "quellen": [
        {"titel": "The 8 Best MIDI Wind Controllers (2026)", "url": "https://www.musicianwave.com/best-midi-wind-controllers/", "art": "test"},
        {"titel": "r/windsynth: What is currently a good instrument to buy", "url": "https://www.reddit.com/r/windsynth/comments/1js8ef7/what_is_currently_a_good_instrument_to_buy/", "art": "reddit"},
        {"titel": "Gearspace: Choosing a wind synth", "url": "https://gearspace.com/threads/choosing-a-wind-synth.1416639/", "art": "test"},
        {"titel": "Roland Aerophone AE-20 (Herstellerseite)", "url": "https://www.roland.com/global/products/aerophone_ae-20/", "art": "hersteller"},
        {"titel": "MusicRadar: Roland launches Aerophone AE-20", "url": "https://www.musicradar.com/news/roland-aerophone-ae20-digital-wind-instrument", "art": "presse"},
        {"titel": "Sound On Sound: Roland introduce Aerophone Brisa", "url": "https://www.soundonsound.com/news/roland-introduce-aerophone-brisa", "art": "presse"},
        {"titel": "Musicstore: Odisei Music Travel Sax 2", "url": "https://www.musicstore.de/en_DE/EUR/Odisei-Music-Travel-Sax-2-black/art-BLA0006323-000", "art": "presse"},
        {"titel": "Chiff and Fipple: New WARBL MIDI Wind Controller", "url": "https://www.chiffandfipple.com/t/new-warbl-midi-wind-controller/99512", "art": "reddit"}
    ],
    "sicherheit": "teilweise",
    "neu_pruefen": "2027-06 (Preise in EUR prüfen; EWI-Nachfolger von Akai/inMusic möglich)"
}

K2 = {
    "id": "elektronische-kalimba",
    "name": "Elektronische Kalimba & Daumenklavier",
    "warum_wichtig": "Die Kalimba ist das einfachste Melodie-Instrument überhaupt – mit Tonabnehmer oder als Synth wird sie bühnen- und studiotauglich.",
    "gral": {
        "produkt": "Kalimba (Synthesizer)",
        "hersteller": "Bastl Instruments",
        "preis_ca_eur": 550,
        "preis_hinweis": ST + "; Kickstarter 389/420/489 € (ausverkauft), erste Auslieferung ab Dez 2026, im Handel ab 1. Halbjahr 2027 für mind. 550 €",
        "warum": "12 spielbare Zungen, jede mit Berührungssensor, Anschlagdynamik, Mikrotuning und eigener LED. Dazu Mikrofone und ein Beschleunigungssensor im Gehäuse; die Klangerzeugung mischt Physical Modeling und FM, gesteuert über sechs Makroregler. Effekte (Hall, Delay, Filter, Tape, Verzerrer, Bitcrusher), Tonleitern, Arpeggiator, Lautsprecher, Akku und MIDI über USB-C und 3,5-mm-TRS. Das Kickstarter-Projekt sammelte über 1 Mio. €.",
        "einzigartig": {
            "was_nur_er_kann": "Man spielt Zungen wie bei einer echten Kalimba, aber der Klang ist ein Synthesizer: Anschlag, Berührung und Bewegung des Gehäuses fließen über Sensoren und Mikrofone in Physical-Modeling- und FM-Klänge ein – laut Bastl reagiert er wie ein akustisches Instrument.",
            "gegenueber": "Die MIDIKalimba ist nur ein Controller ohne eigenen Klang; Kalimbas mit Tonabnehmer haben nur ihren einen Klang; Roland Mood Pan hat Pads statt Zungen.",
            "beleg": "Bastl-Produktseite und Berichte von Synthtopia/MusicRadar/Gearnews (Sensoren: Touch je Zunge, Mikrofone, Beschleunigungssensor; Physical Modeling + FM)."
        },
        "links": [her("https://bastl-instruments.com/instruments/kalimba"), amz("Bastl Kalimba")]
    },
    "preis_leistung": {
        "produkt": "Gecko 17-Ton-Kalimba mit Tonabnehmer (EQ-Modell)",
        "preis_ca_eur": 60,
        "preis_hinweis": ST + "; aus_wissen, Modellbezeichnung je nach Händler",
        "warum": "Eine klassische 17-Zungen-Kalimba in C-Dur mit eingebautem Tonabnehmer und Klinkenbuchse. Unverstärkt spielt man sie leise zu Hause, am Verstärker oder Interface wird sie bühnentauglich. Gecko gehört in Kalimba-Foren zu den meistgenannten Marken für Einsteiger.",
        "links": [amz("Gecko Kalimba 17 Tonabnehmer")]
    },
    "geheimtipp": {
        "produkt": "MIDIKalimba (Shiela Dixon / PeacockMedia)",
        "preis_ca_eur": 200,
        "preis_hinweis": "Kleinserie über Tindie/Etsy; Preis nicht geprüft (aus_wissen)",
        "warum": "Ein MIDI-Controller in Kalimba-Form: Man spielt mit Daumen oder Fingern auf berührungsempfindlichen Feldern und steuert damit jeden Software- oder Hardware-Klang. Ein Looper ist eingebaut, MIDI geht über USB und TRS. 2025 neu entworfen.",
        "einzigartig": {
            "was_nur_er_kann": "Kalimba-Griffe für jeden beliebigen Klang (Klavier, Streicher, Synth) und ein eingebauter Looper.",
            "gegenueber": "Akustische Kalimbas und die Bastl Kalimba sind auf ihre eigenen Klänge festgelegt; Pad-Controller haben keine Kalimba-Anordnung.",
            "beleg": "Tindie-Produktseite (Looper, USB-MIDI, TRS-MIDI; kein eingebauter Ton) und Synthtopia/Matrixsynth Juli 2025."
        },
        "worauf_die_leute_schwoeren": "Nutzer nennen sie gut spielbar und reaktionsschnell. Man muss aber wissen: Sie macht selbst keinen Ton, man braucht ein Handy, Tablet oder einen Rechner mit Klängen.",
        "links": [{"shop": "Hersteller (Tindie)", "url": "https://www.tindie.com/products/shieladixon/midikalimba-a-touch-sensitive-midi-controller"}, amz("MIDI Kalimba Controller")]
    },
    "alternativen": [
        {"produkt": "Hugh Tracey Kalimba mit Tonabnehmer", "wofuer": "das traditionelle Original-Design aus Südafrika, afrikanische Stimmung (aus_wissen)", "preis_ca_eur": 150},
        {"produkt": "Hokema Sansula", "wofuer": "Kalimba auf Trommelfell-Resonator, schwebender Klang mit Wah-Effekt (aus_wissen)", "preis_ca_eur": 200},
        {"produkt": "Kalimba mit Mikrofon-Tonabnehmer (Instruments du Monde)", "wofuer": "akustisches Instrument mit Verstärkung, kein MIDI", "preis_ca_eur": 210}
    ],
    "worauf_achten": [
        "Zungenzahl und Stimmung (17 Zungen in C-Dur ist Standard für Anfänger-Noten).",
        "Tonabnehmer: passiv (Piezo) oder aktiv mit EQ – passive brummen eher.",
        "Eigener Klang oder nur MIDI-Controller?",
        "Umstimmbarkeit bzw. Mikrotuning für andere Tonleitern.",
        "Liefertermin bei Crowdfunding-Geräten."
    ],
    "vermeiden": [
        "Bastl Kalimba vor den ersten unabhängigen Tests zum Handelspreis kaufen – Kickstarter-Termine verschieben sich oft.",
        "Billig-Kalimbas mit scharfkantigen Zungen und schlechter Stimmhaltung (aus_wissen).",
        "MIDIKalimba ohne Klangquelle bestellen – sie erzeugt selbst keinen Ton."
    ],
    "quellen": [
        {"titel": "Bastl Instruments: Kalimba", "url": "https://bastl-instruments.com/instruments/kalimba", "art": "hersteller"},
        {"titel": "Synthtopia: Bastl Kalimba Electroacoustic Instrument Now Available To Pre-Order", "url": "https://www.synthtopia.com/content/2026/05/07/bastl-kalimba-electroacoustic-instrument-now-available-to-pre-order/", "art": "presse"},
        {"titel": "Synthtopia: Bastl Kalimba hands-on demo", "url": "https://www.synthtopia.com/content/2026/05/17/bastl-kalimba-synth-hands-on-demo/", "art": "presse"},
        {"titel": "MusicRadar: Bastl Instruments Kalimba", "url": "https://www.musicradar.com/music-tech/synths/three-years-in-the-making-bastl-instruments-quirky-kalimba-is-a-fusion-of-traditional-instrument-design-and-state-of-the-art-internals-treat-it-like-an-acoustic-instrument-it-will-answer-like-one", "art": "presse"},
        {"titel": "Gearnews: Bastl Kalimba", "url": "https://www.gearnews.com/bastl-kalimba-synthesizer/", "art": "presse"},
        {"titel": "Synth Anatomy: Bastl Kalimba (Kickstarter)", "url": "https://synthanatomy.com/2026/06/bastl-kalimba-this-portable-synthesizer-plays-like-an-acoustic-instrument.html", "art": "presse"},
        {"titel": "Tindie: MIDIKalimba", "url": "https://www.tindie.com/products/shieladixon/midikalimba-a-touch-sensitive-midi-controller", "art": "hersteller"},
        {"titel": "Matrixsynth: First look at redesigned MIDIKalimba", "url": "https://www.matrixsynth.com/2025/07/first-look-at-redesigned-midikalimba.html", "art": "presse"}
    ],
    "sicherheit": "teilweise",
    "neu_pruefen": "2027-06 (Bastl Kalimba im Handel, erste Tests und Endpreis)"
}

K3 = {
    "id": "midi-gitarre",
    "name": "MIDI-Gitarren & Gitarren-Synthesizer",
    "warum_wichtig": "Mit Gitarrengriffen Synthesizer, Klavier oder Streicher spielen und Noten direkt in die DAW schreiben.",
    "gral": {
        "produkt": "SY-1000 + Tonabnehmer GK-5",
        "hersteller": "Boss",
        "preis_ca_eur": 1250,
        "preis_hinweis": ST + "; SY-1000 ca. 1.000 €, GK-5 ca. 250 € (aus_wissen)",
        "warum": "Der GK-5 wird unter die Saiten der eigenen Gitarre montiert und nimmt jede Saite einzeln ab. Der SY-1000 erzeugt daraus pro Saite Synth- und Instrumentenklänge, mischt sie mit dem normalen Gitarrensound und gibt MIDI aus. Gilt in Gitarren-Synth-Kreisen seit Jahren als Referenz für schnelles, sauberes Tracking (aus_wissen).",
        "einzigartig": {
            "was_nur_er_kann": "Weil jede Saite getrennt verarbeitet wird, kann man pro Saite einen anderen Klang oder eine andere Stimmung wählen – etwa offene Stimmungen oder eine 12-Saiter-Simulation, ohne die Gitarre umzustimmen.",
            "gegenueber": "Boss SY-200 und andere Synth-Pedale bekommen nur das Gesamtsignal (keine Einzelsaiten); Fishman TriplePlay und MIDI Guitar 3 liefern MIDI, aber keine eingebauten Klänge pro Saite.",
            "beleg": "aus_wissen (Boss-Produktunterlagen zu SY-1000 und GK-5, nicht neu geprüft)"
        },
        "links": [her("https://www.boss.info/global/products/sy-1000/"), amz("Boss SY-1000")]
    },
    "preis_leistung": {
        "produkt": "Fishman TriplePlay Connect",
        "preis_ca_eur": 300,
        "preis_hinweis": ST + "; aus_wissen",
        "warum": "Ein Hex-Tonabnehmer, der ohne Bohren an die eigene Gitarre geklemmt wird und jede Saite einzeln in MIDI wandelt. Die Klänge kommen aus iPhone, iPad oder Rechner (Software liegt bei). Für ein Viertel des Boss-Pakets bekommt man saubere MIDI-Noten in die DAW.",
        "links": [her("https://www.fishman.com/tripleplay/"), amz("Fishman TriplePlay Connect")]
    },
    "geheimtipp": {
        "produkt": "Jam Origin MIDI Guitar 3 (Software)",
        "preis_ca_eur": 100,
        "preis_hinweis": "aus_wissen; Preis je nach Ausgabe, Demo verfügbar",
        "warum": "Wandelt das ganz normale Tonabnehmer- oder Mikrofonsignal jeder Gitarre polyphon in MIDI um – ohne Spezialtonabnehmer und ohne Montage. Läuft als Plug-in in der DAW. Für einen Bruchteil der Hardware-Lösungen kann man sofort testen, ob einem MIDI-Gitarre überhaupt liegt.",
        "einzigartig": {
            "was_nur_er_kann": "Polyphones Gitarre-zu-MIDI mit dem vorhandenen Tonabnehmer, auch bei E-Bass und Akustikgitarre mit Pickup.",
            "gegenueber": "Boss GK-5, Fishman TriplePlay und Jamstik brauchen eigene Sensoren an oder in der Gitarre.",
            "beleg": "aus_wissen (Herstellerbeschreibung Jam Origin, nicht neu geprüft)"
        },
        "worauf_die_leute_schwoeren": "Sinngemäß in Gitarren-Foren: erstaunlich gutes Tracking für reine Software, ideal zum Ausprobieren und für Akkorde in die DAW; bei sehr schnellen Läufen und tiefen Saiten liegt Hardware vorn (aus_wissen).",
        "links": [her("https://www.jamorigin.com/"), amz("MIDI Guitar Software")]
    },
    "alternativen": [
        {"produkt": "Jamstik Studio MIDI Guitar", "wofuer": "vollwertige Gitarre mit eingebauter MIDI-Erkennung (Magnet- und Infrarotsensoren), kein Nachrüsten nötig (aus_wissen)", "preis_ca_eur": 1500},
        {"produkt": "Roland GM-800", "wofuer": "Gitarren-Synth-Modul mit ZEN-Core für realistische Klavier-, Streicher- und Synthklänge am GK-Abnehmer (aus_wissen)", "preis_ca_eur": 850},
        {"produkt": "Boss SY-200", "wofuer": "Synth-Klänge als Pedal ohne Spezialtonabnehmer, aber keine Einzelsaiten und kein MIDI-Tracking (aus_wissen)", "preis_ca_eur": 400}
    ],
    "worauf_achten": [
        "Tracking: Latenz und Fehltöne, vor allem auf den tiefen Saiten.",
        "Montage: Klemmen/Kleben am eigenen Instrument oder eigene MIDI-Gitarre.",
        "Anschluss: 13-Pin/Serial GK, USB, Bluetooth.",
        "Eingebaute Klänge oder nur MIDI an Rechner/Tablet.",
        "Sauberes Spiel nötig: Nebengeräusche werden zu Geisternoten."
    ],
    "vermeiden": [
        "Erwarten, dass MIDI-Gitarren schlampiges Spiel sauber übersetzen.",
        "Bluetooth-MIDI live (Verzögerung).",
        "Gebrauchte Alt-Tonabnehmer (GK-2A/GK-3) ohne Prüfung, ob das Zielgerät den Anschluss unterstützt (aus_wissen)."
    ],
    "quellen": [
        {"titel": "Boss SY-1000 (Herstellerseite)", "url": "https://www.boss.info/global/products/sy-1000/", "art": "hersteller"},
        {"titel": "Boss GK-5 (Herstellerseite)", "url": "https://www.boss.info/global/products/gk-5/", "art": "hersteller"},
        {"titel": "Fishman TriplePlay (Herstellerseite)", "url": "https://www.fishman.com/tripleplay/", "art": "hersteller"},
        {"titel": "Jam Origin MIDI Guitar (Herstellerseite)", "url": "https://www.jamorigin.com/", "art": "hersteller"},
        {"titel": "r/guitarsynth", "url": "https://www.reddit.com/r/guitarsynth/", "art": "reddit"}
    ],
    "sicherheit": "aus_wissen",
    "neu_pruefen": "2027-03 (Preise und mögliche Nachfolger GK-/SY-Reihe prüfen; Kategorie wurde ohne Websuche erstellt)"
}

K4 = {
    "id": "mpe-tasten",
    "name": "Ausdrucks-Keyboards mit MPE (Tasten)",
    "warum_wichtig": "MPE lässt jede Note einzeln biegen, anschwellen und vibrieren – wie bei Geige oder Gitarre, aber auf einer Tastatur.",
    "gral": {
        "produkt": "Osmose",
        "hersteller": "Expressive E",
        "preis_ca_eur": 1900,
        "preis_hinweis": ST + "; Testberichte nennen 1.799 $ bzw. 1.968 €/1.699 £; Händlerpreis schwankt (aus_wissen)",
        "warum": "49 Tasten mit normalem Tastenweg, die nach dem Tastengrund noch weiter eingedrückt werden können (Druck pro Note) und sich seitlich bewegen lassen (Vibrato und Tonhöhe pro Note). Eingebaut ist die EaganMatrix-Klangerzeugung von Haken Audio, bedient über sechs Makroregler. Tester nennen die Tastatur bahnbrechend; den Synth am Gerät selbst zu programmieren sei aber mühsam.",
        "einzigartig": {
            "was_nur_er_kann": "Pro-Note-Ausdruck auf echten, beweglichen Klaviertasten: Anschlag, zusätzlicher Druck nach dem Tastengrund und seitliches Wackeln für Vibrato – Klaviertechnik bleibt nutzbar.",
            "gegenueber": "ROLI Seaboard nutzt weiche Silikonwellen statt Tasten; Synths mit polyphonem Aftertouch messen nur Druck, nicht seitliche Bewegung; LinnStrument und Erae sind Flächen ohne Tasten.",
            "beleg": "Tests von MusicRadar, Engadget und Sound On Sound: Tastatur reagiert auf Anschlag, aftertouchartigen Druck und seitliche Bewegung."
        },
        "links": [her("https://www.expressivee.com/"), amz("Expressive E Osmose")]
    },
    "preis_leistung": {
        "produkt": "ROLI Seaboard Block M",
        "preis_ca_eur": 380,
        "preis_hinweis": ST + "; aus_wissen",
        "warum": "Zwei Oktaven der typischen Seaboard-Silikonwellen mit 5D-Touch (Anschlag, Druck, Gleiten, Seitwärts, Loslassen), Akku und Bluetooth-MIDI. Für ein Fünftel des Osmose-Preises erlebt man echten MPE-Ausdruck – ideal zum Ausprobieren und unterwegs.",
        "links": [her("https://roli.com/"), amz("ROLI Seaboard Block M")]
    },
    "geheimtipp": {
        "produkt": "Keith McMillen K-Board Pro 4",
        "preis_ca_eur": 550,
        "preis_hinweis": "aus_wissen; vor allem über Import/US-Händler",
        "warum": "Vier Oktaven (48 Tasten) MPE in einem flachen, robusten Gehäuse; jede Taste misst Druck sowie Bewegung nach links/rechts und vor/zurück. Für knapp ein Drittel des Osmose-Preises bekommt man fast den Tonumfang eines Osmose als reinen Controller.",
        "einzigartig": {
            "was_nur_er_kann": "Vier Oktaven MPE-Tasten mit drei Ausdrucksrichtungen in einem flachen Gehäuse ohne Mechanik (aus_wissen).",
            "gegenueber": "Seaboard Block M hat nur zwei Oktaven; Osmose kostet das Dreifache.",
            "beleg": "aus_wissen (Herstellerangaben Keith McMillen, nicht neu geprüft)"
        },
        "worauf_die_leute_schwoeren": "Sinngemäß: der unterschätzte MPE-Controller – sehr viel Tonumfang fürs Geld, Tastengefühl aber gewöhnungsbedürftig und nicht wie Klaviertasten (aus_wissen).",
        "links": [her("https://www.keithmcmillen.com/"), amz("K-Board Pro 4")]
    },
    "alternativen": [
        {"produkt": "Expressive E Osmose CE", "wofuer": "dieselbe Tastatur als reiner Controller ohne eingebauten Synth", "preis_ca_eur": 1300},
        {"produkt": "ROLI Seaboard RISE 2", "wofuer": "49 Silikonwellen, Studio-Größe (aus_wissen)", "preis_ca_eur": 1400},
        {"produkt": "ASM Hydrasynth Explorer", "wofuer": "kompletter Synth mit polyphonem Aftertouch und Ribbon – nur Druck pro Note (aus_wissen)", "preis_ca_eur": 600}
    ],
    "worauf_achten": [
        "Welche Ausdrucksrichtungen werden gemessen (Anschlag, Druck, seitwärts, vor/zurück, Loslassen)?",
        "Tasten oder Silikon – bleibt deine Klaviertechnik nutzbar?",
        "Unterstützen deine Synths/Plug-ins MPE? Sonst ist der Mehrwert weg.",
        "Eingebauter Klang oder reiner Controller.",
        "Kalibrierung und Firmware-Pflege des Herstellers."
    ],
    "vermeiden": [
        "MPE-Controller kaufen, ohne MPE-fähige Klänge zu haben.",
        "Osmose als Synth zum Klangbauen am Gerät kaufen – die Engine ist hinter sechs Makros versteckt, tieferes Editieren braucht Software.",
        "Erwarten, dass Klaviertechnik auf Silikonwellen sofort funktioniert."
    ],
    "quellen": [
        {"titel": "Sound On Sound: Expressive E Osmose", "url": "https://www.soundonsound.com/reviews/expressive-e-osmose", "art": "test"},
        {"titel": "Engadget: Osmose review – a game-changing MPE keyboard but a frustrating synthesizer", "url": "https://www.engadget.com/expressive-e-osmose-review-a-game-changing-mpe-keyboard-but-a-frustrating-synthesizer-170001300.html", "art": "test"},
        {"titel": "MusicRadar: Expressive E Osmose review", "url": "https://www.musicradar.com/reviews/expressive-e-osmose-review", "art": "test"},
        {"titel": "MusicRadar: Expressive E Osmose CE review", "url": "https://www.musicradar.com/music-tech/midi-controllers/expressive-e-osmose-ce-review", "art": "test"},
        {"titel": "Perfect Circuit: Osmose Review", "url": "https://perfectcircuit.com/signal/expressive-e-osmose-review", "art": "test"}
    ],
    "sicherheit": "teilweise",
    "neu_pruefen": "2027-03 (Osmose-Preis, ROLI-Programm und K-Board-Verfügbarkeit prüfen)"
}

K5 = {
    "id": "mpe-flaechen",
    "name": "Ausdrucks-Controller als Gitter & Fläche (MPE)",
    "warum_wichtig": "Pads, die Druck und Fingerbewegung pro Note messen, machen elektronische Klänge so lebendig wie ein Saiteninstrument.",
    "gral": {
        "produkt": "LinnStrument (200 Pads)",
        "hersteller": "Roger Linn Design",
        "preis_ca_eur": 1550,
        "preis_hinweis": ST + "; 1.649 $ seit 1.1.2026 (Direktverkauf aus den USA, dazu Versand/Zoll); ab Okt 2026 10 % Rabatt nur im US-Onlineshop",
        "warum": "200 beleuchtete Pads in 8 Reihen, angeordnet in Quarten wie Bass- und Gitarrensaiten: Jede Tonleiter und jeder Akkord hat in jeder Tonart dieselbe Griffform. Jedes Pad misst Druck, seitliche Bewegung (Gleiten und Vibrato) und Vor-zurück-Bewegung. Entwickelt von Roger Linn, dem Erfinder von LinnDrum und MPC (aus_wissen).",
        "einzigartig": {
            "was_nur_er_kann": "Gitarren- bzw. Bassgriffe auf einem Pad-Gitter mit Gleiten der Tonhöhe über mehrere Pads hinweg – Melodien klingen wie auf einem bundlosen Instrument, Akkorde bleiben verschiebbar.",
            "gegenueber": "Erae II bietet frei gestaltbare Layouts, aber kein fest gestimmtes Saitengitter mit 200 Feldern; Ableton Push 3 hat nur 64 Pads; Seaboard und Osmose sind Tastaturen.",
            "beleg": "aus_wissen (Herstellerangaben Roger Linn Design); Preise laut rogerlinndesign.com Nov 2026."
        },
        "links": [her("https://www.rogerlinndesign.com/linnstrument"), amz("LinnStrument")]
    },
    "preis_leistung": {
        "produkt": "LinnStrument 128",
        "preis_ca_eur": 1100,
        "preis_hinweis": ST + "; 1.149 $ seit 1.1.2026 plus Versand/Zoll",
        "warum": "Dieselben Drei-Achsen-Pads und dieselbe Software wie das große Modell, nur 128 statt 200 Pads (16 statt 25 Spalten). Passt in einen Rucksack und reicht für die meisten Melodien und Akkorde.",
        "links": [her("https://www.rogerlinndesign.com/linnstrument"), amz("LinnStrument 128")]
    },
    "geheimtipp": {
        "produkt": "Embodme Erae II",
        "preis_ca_eur": 950,
        "preis_hinweis": ST + "; Schneidersladen 949 €, Launch-Preis 799 € zzgl. MwSt",
        "warum": "Eine durchgehende Fläche mit 16.000 Kraftsensoren, die schon unter 20 g Druck reagiert. Layouts für Tasten, Pads, Fader, XY-Felder oder Drums baut man selbst (Erae Lab). Dazu ein 8-Spur-Looper, Arpeggiator, Tonleitern, MIDI über USB-C und TRS, 24 CV/Gate-Ausgänge für Modularsysteme und eine offene Programmierschnittstelle – für weniger Geld als das große LinnStrument.",
        "einzigartig": {
            "was_nur_er_kann": "Ausdrucks-Fläche, Looper und 24 CV/Gate-Ausgänge in einem Gerät, mit selbst gezeichneten Layouts.",
            "gegenueber": "LinnStrument hat weder Looper noch CV-Ausgänge; Seaboard und Osmose haben feste Tastatur-Layouts.",
            "beleg": "Gearnews-Test (4,5/5), Synth Anatomy und Händlerangaben: 16.000 Sensoren, <20 g, 8-Spur-Looper, 24 CV/Gate, offene API."
        },
        "worauf_die_leute_schwoeren": "Verarbeitung und Fläche werden gelobt (Thomann-Kunden 4,8/5 bei 13 Wertungen); die Lernkurve ist steil und der Preis für Einsteiger hoch.",
        "links": [her("https://www.embodme.com/"), amz("Embodme Erae")]
    },
    "alternativen": [
        {"produkt": "Haken Continuum", "wofuer": "durchgehende Spielfläche ohne Raster, EaganMatrix eingebaut – die Oberklasse für Profis (aus_wissen)", "preis_ca_eur": 5000},
        {"produkt": "Ableton Push 3", "wofuer": "MPE-Pads plus Ableton-Steuerung bzw. Standalone-Groovebox (aus_wissen)", "preis_ca_eur": 1000},
        {"produkt": "ROLI Lightpad Block (gebraucht)", "wofuer": "kleine MPE-Fläche zum Reinschnuppern (aus_wissen)", "preis_ca_eur": 120}
    ],
    "worauf_achten": [
        "Layout: festes Quarten-Gitter (Gitarren-Logik) oder frei gestaltbar.",
        "Druckempfindlichkeit und Mindestdruck.",
        "Standalone-Funktionen: Arpeggiator, Looper, Tonleitern.",
        "Anschlüsse: USB, MIDI DIN/TRS, CV/Gate für Modular.",
        "Bezugsweg und Garantie: Direktimport aus den USA bedeutet Zoll und längere Wege."
    ],
    "vermeiden": [
        "LinnStrument ohne Zoll und Versand kalkulieren – der US-Preis ist nicht der Endpreis in Deutschland.",
        "Erae II als Plug-and-play-Keyboard erwarten – ohne Einarbeitung in Erae Lab bleibt viel ungenutzt.",
        "Eingestellte Geräte (z. B. Sensel Morph) neu zum Vollpreis kaufen (aus_wissen)."
    ],
    "quellen": [
        {"titel": "Roger Linn Design: LinnStrument Price Increase as of January 1, 2026", "url": "https://www.rogerlinndesign.com/more/price-increase", "art": "hersteller"},
        {"titel": "Matrixsynth: 10% off sale on LinnStrument models (Okt 2026)", "url": "https://www.matrixsynth.com/2026/10/10-off-sale-on-linnstrument-models.html", "art": "presse"},
        {"titel": "CDM: LinnStrument is back in stock", "url": "https://cdm.link/2021/08/roger-linn-linnstrument-is-back-in-stock-for-your-expressive-grid-needs/", "art": "presse"},
        {"titel": "Gearnews: Embodme Erae II Test", "url": "https://www.gearnews.com/?p=234351", "art": "test"},
        {"titel": "Synth Anatomy: Embodme Erae II", "url": "https://synthanatomy.com/2024/02/embodme-erae-ii-redesigned-mpe-touch-controller-for-the-modular-world.html", "art": "presse"},
        {"titel": "Engadget: Embodme Erae II hands-on", "url": "https://www.engadget.com/embodme-erae-ii-hands-on-a-customizable-mpe-midi-controller-for-your-soft-synths-and-analog-gear-213059410.html", "art": "test"},
        {"titel": "Schneidersladen: Embodme Erae II", "url": "https://schneidersladen.de/en/embodme-erae-ii", "art": "presse"}
    ],
    "sicherheit": "teilweise",
    "neu_pruefen": "2027-03 (LinnStrument-Preise/Zoll; Erae-Nachfolger)"
}

TEIL1 = [K1, K2, K3, K4, K5]
