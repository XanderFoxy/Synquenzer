# Teil 1 der Umdenker-Daten (Musik & Klang): Kategorien 1-10
from urllib.parse import quote_plus

def L(shop, url):
    return {"shop": shop, "url": url}

def Q(titel, url, art):
    return {"titel": titel, "url": url, "art": art}

def amz(q):
    return L("Amazon.de (Suche)", "https://www.amazon.de/s?k=" + quote_plus(q))

def tho(q):
    return L("Thomann (Suche)", "https://www.thomann.de/de/search_dir.html?sw=" + quote_plus(q))

def A(produkt, wofuer, preis=None):
    return {"produkt": produkt, "wofuer": wofuer, "preis_ca_eur": preis}

K1 = []

K1.append({
  "id": "fm-synthesizer",
  "name": "FM-Synthesizer",
  "warum_wichtig": "FM-Synthese klingt glasklar, metallisch und lebendig, galt aber 40 Jahre lang als kaum programmierbar.",
  "gral": {
    "produkt": "Kodamo EssenceFM (MKII)",
    "hersteller": "Kodamo (Frankreich)",
    "jahr": 2020,
    "preis_ca_eur": 1300,
    "preis_hinweis": "ca. 1.090–1.300 € je nach Händler, Stand Nov 2026",
    "warum": "Sechs Operatoren, bis zu 300 Stimmen, dazu klassische Filter wie bei einem analogen Synth. Der große Touchscreen zeigt Operatoren, Hüllkurven und Wellenformen als Grafik, die man direkt mit dem Finger verändert; eigene Wellenformen lassen sich zeichnen, MPE wird unterstützt.",
    "einzigartig": {
      "was_nur_er_kann": "FM wird sichtbar: Man zieht Hüllkurven und Operator-Verhältnisse auf dem Bildschirm, statt Zahlenkolonnen auf einem Zwei-Zeilen-Display abzuarbeiten.",
      "gegenueber": "Yamaha DX7 (1983): Dutzende Parameter über Folientasten und einen einzigen Datenschieber – berühmt für den Klang, berüchtigt für die Bedienung.",
      "beleg": "Perfect Circuit nennt die Touch-Oberfläche ‚intuitiv, macht FM-Programmierung schnell und einfach‘; Bonedo-Test 4,5/5 lobt die extrem reaktionsschnelle Touch-Bedienung; Thomann-Kunden 4,6/5."
    },
    "links": [L("Perfect Circuit (Händler)", "https://www.perfectcircuit.com/kodamo-essence-fm.html"), tho("Kodamo EssenceFM"), amz("Kodamo EssenceFM")]
  },
  "umdenken": {
    "altes_konzept": "FM-Klänge entstehen aus Zahlen (Frequenzverhältnisse, Modulationstiefen, achtstufige Hüllkurven), die man blind über Menüs eingibt. Ergebnis: Die meisten DX7-Besitzer nutzten nur Werks-Presets.",
    "neuer_ansatz": "Ein Touchscreen als ‚Fenster‘ in die Klangerzeugung plus Drehregler, und hinter der FM ein vertrauter subtraktiver Filter – man kann wie bei einem Analog-Synth arbeiten und FM dosiert dazunehmen.",
    "ausschlaggebendes_argument": "Man sieht, was man hört. Wer nie FM verstanden hat, kann hier ausprobieren und sofort erkennen, welcher Operator was macht.",
    "was_daraus_wurde": "Ehrlich: ein gefeiertes Nischenprodukt einer kleinen, 2019 gegründeten Firma, kein Massenerfolg. ‚Der erste bedienbare FM-Synth‘ ist eher Gefühl als Tatsache – zur selben Zeit gingen Korg (opsix, 2021, Operator-Mischpult mit Fadern) und Elektron (Digitone, 2018, vereinfachte FM mit wenigen Makros) dasselbe Problem auf anderen Wegen an. Kodamo hat später mit VFM37/VFM61 eigene Keyboard-Synths nachgelegt.",
    "erbe_heute": "Wer FM wirklich verstehen und gestalten will: EssenceFM (bester Überblick am Bildschirm). Wer günstig und mit Tasten einsteigen will: Korg opsix mk II (Operator-Fader, deutlich billiger). Wer FM im Groove-Kontext will: Elektron Digitone II."
  },
  "alternativen": [
    A("Korg opsix mk II", "FM mit Operator-Mischpult und Tastatur, günstiger Einstieg", None),
    A("Elektron Digitone II", "FM in einer Groovebox mit Elektron-Sequencer", None),
    A("Yamaha DX7 (gebraucht) / Dexed (gratis Plugin)", "Original-FM; Dexed bildet den DX7 kostenlos am Computer mit grafischem Editor nach", 0)
  ],
  "quellen": [
    Q("MusicRadar: EssenceFM – 300-Stimmen-Synth, FM-Hardware der Zukunft", "https://musicradar.com/news/essencefm-is-a-300-voice-synth-that-looks-like-the-fm-hardware-of-the-future", "presse"),
    Q("Perfect Circuit: Kodamo Essence FM MKII", "https://www.perfectcircuit.com/kodamo-essence-fm.html", "presse"),
    Q("Bonedo: Test Kodamo EssenceFM", "https://www.bonedo.de/?p=553430", "test"),
    Q("Thomann: Kundenbewertungen EssenceFM MKII", "https://www.thomann.co.uk/kodamo_essence_fm_mkii_reviews.htm", "test"),
    Q("MATRIXSYNTH: Superbooth 20HE – Kodamo EssenceFM", "https://www.matrixsynth.com/2020/04/superbooth-20he-new-kodamo-essensefm.html", "presse"),
    Q("Elektronauts-Forum: Kodamo EssenceFM (Nutzer-Vergleich mit Yamaha FS1R)", "https://www.elektronauts.com/t/kodamo-essencefm/96116?page=2", "reddit"),
    Q("MusicTech: Big Review Korg opsix (DX7 als ‚Programmier-Albtraum‘)", "https://musictech.com/reviews/hardware-instruments/the-big-review-korg-opsix/", "test"),
    Q("Sound On Sound: Korg opsix Test (Feb. 2021)", "https://www.soundonsound.com/reviews/korg-opsix", "test")
  ],
  "sicherheit": "teilweise",
  "neu_pruefen": "2027-06 (Preis/Verfügbarkeit Kodamo prüfen)"
})

K1.append({
  "id": "sequencer-parameter-locks",
  "name": "Step-Sequencer / Drumcomputer",
  "warum_wichtig": "Der Sequencer bestimmt, ob ein Beat lebt oder nach Maschine klingt.",
  "gral": {
    "produkt": "Elektron Parameter-Locks (eingeführt mit dem Machinedrum SPS-1)",
    "hersteller": "Elektron (Schweden)",
    "jahr": 2001,
    "preis_ca_eur": 1000,
    "preis_hinweis": "heute am besten im Digitakt II, ca. 945–1.049 €, Stand Nov 2026",
    "warum": "Jeder einzelne Schritt eines Musters kann eigene Werte für praktisch jeden Klangparameter speichern – Filter, Tonhöhe, Hall, sogar ein anderes Sample. Dadurch wird der Sequencer selbst zum Sounddesign-Werkzeug.",
    "einzigartig": {
      "was_nur_er_kann": "Klangänderungen werden an den Schritt ‚genagelt‘: Taste halten, Regler drehen, fertig – ohne Automationskurven, ohne Computer.",
      "gegenueber": "Klassische Step-Sequencer (z. B. Roland TR-Reihe): nur an/aus plus Akzent; Klangänderungen musste man live von Hand drehen oder in der DAW automatisieren.",
      "beleg": "Perfect Circuit: Der Machinedrum führte 2001 die Elektron-Sequencer-Idee ein, auf die jedes spätere Elektron-Gerät aufbaut; das Machinedrum-Handbuch nennt Parameter-Locks eine ‚Geheimwaffe‘."
    },
    "links": [L("Elektron (Hersteller)", "https://www.elektron.se/"), tho("Elektron Digitakt II"), amz("Elektron Digitakt II")]
  },
  "umdenken": {
    "altes_konzept": "Sequencer speichern Noten; der Klang bleibt pro Spur gleich.",
    "neuer_ansatz": "Der Sequencer speichert Klang-Zustände pro Schritt.",
    "ausschlaggebendes_argument": "Ein 16-Schritt-Muster kann klingen wie 16 verschiedene Instrumente – lebendige, sich verändernde Beats in einer kleinen Kiste.",
    "was_daraus_wurde": "Großer Erfolg: Parameter-Locks wurden das Markenzeichen von Elektron und sind in allen Geräten seit 2001 drin. Ähnliche Ideen tauchen heute in vielen Grooveboxen auf, oft unter anderem Namen. Vorläufer gab es (Forum-Diskussionen nennen Yamaha RY30 und nanoloop), aber erst Elektron machte es zum Bedienprinzip.",
    "erbe_heute": "Kauf-Empfehlung: Elektron Digitakt II (Sampler, 16 Spuren) – die reinste Form des Konzepts. Für Klangsynthese: Digitone II oder Syntakt."
  },
  "alternativen": [
    A("Elektron Syntakt", "Drum- und Synth-Maschine mit Parameter-Locks", None),
    A("Teenage Engineering OP-XY", "Step-Komponenten und Sequencer-Tricks in edlem Taschenformat", 2080),
    A("Polyend Play+", "Sample- und Synth-Groovebox mit Schritt-Effekten", 800)
  ],
  "quellen": [
    Q("Perfect Circuit: Elektron Syntakt (Geschichte des Elektron-Sequencers)", "https://perfectcircuit.com/signal/elektron-syntakt", "presse"),
    Q("MusicRadar: Die Geschichte von Elektron in 10 Geräten", "https://musicradar.com/news/story-of-elektron", "presse"),
    Q("Elektron: Machinedrum-Handbuch OS 1.63 (PDF)", "https://www.elektron.se/wp-content/uploads/2024/09/machinedrum_manual_OS1.63.pdf", "hersteller"),
    Q("Elektronauts-Forum: The History of P-Locking", "https://www.elektronauts.com/t/the-history-of-p-locking/98234", "reddit")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-06"
})

K1.append({
  "id": "daw-session-ansicht",
  "name": "Musikprogramme (DAW) für Live-Auftritte",
  "warum_wichtig": "Wer mit dem Computer auftritt, braucht ein Programm, das sich wie ein Instrument spielen lässt.",
  "gral": {
    "produkt": "Ableton Live – Session-Ansicht",
    "hersteller": "Ableton (Berlin)",
    "jahr": 2001,
    "preis_ca_eur": 279,
    "preis_hinweis": "Live 12 Intro 79 € / Standard 279 € / Suite 599 €; Live 13 ist für Anfang 2027 angekündigt, Käufe von Live 12 bekommen das Upgrade gratis (Stand Nov 2026)",
    "warum": "Statt eines Zeitstrahls von links nach rechts gibt es ein Raster aus ‚Clips‘, die man in beliebiger Reihenfolge startet. Alles läuft automatisch im Takt, Audio wird passend gedehnt.",
    "einzigartig": {
      "was_nur_er_kann": "Ein Song wird nicht abgespielt, sondern live zusammengesetzt – jede Kombination aus Loops ist sofort hörbar und bleibt synchron.",
      "gegenueber": "Cubase, Logic, Pro Tools (2001): rein linear, Wiedergabe von Anfang bis Ende wie ein Tonband.",
      "beleg": "MusicRadar (20 Jahre Live) und Wikipedia: Version 1.0 am 30.10.2001; die Session-Ansicht erlaubte erstmals, sich vom linearen Abspielen zu lösen."
    },
    "links": [L("Ableton (Hersteller)", "https://www.ableton.com/de/live/"), amz("Ableton Live 12")]
  },
  "umdenken": {
    "altes_konzept": "Musiksoftware = digitales Mehrspur-Tonband.",
    "neuer_ansatz": "Musiksoftware = Instrument zum Improvisieren; das Tonband (Arrangement) ist nur noch eine zweite Ansicht.",
    "ausschlaggebendes_argument": "Die Gründer (Monolake: Gerhard Behles, Robert Henke) bauten es für ihre eigenen Live-Sets – das Werkzeug kam aus der Bühnenpraxis, nicht aus dem Studio.",
    "was_daraus_wurde": "Riesenerfolg; Live ist Standard für elektronische Live-Musik. Das Clip-Raster wurde kopiert (z. B. Bitwig, Logic Live Loops) und hat eine eigene Hardware-Gattung erzeugt (Launchpad, Push).",
    "erbe_heute": "Kauf-Empfehlung: Ableton Live 12 Standard (jetzt kaufen = Live 13 gratis). Ohne Computer: Ableton Move (ca. 450–500 €) oder Push 3 Standalone."
  },
  "alternativen": [
    A("Bitwig Studio 6", "Clip-Raster plus starke Modulation", 399),
    A("Logic Pro (Mac) – Live Loops", "Clip-Raster im Apple-Programm, Einmalkauf", 230),
    A("Ableton Move", "Live-Prinzip als kleine Standalone-Kiste", 499)
  ],
  "quellen": [
    Q("Wikipedia: Ableton Live", "https://en.wikipedia.org/wiki/Ableton_Live", "presse"),
    Q("MusicRadar: 20 Jahre Ableton Live – erzählt von Gründern und Entwicklern", "https://www.musicradar.com/news/story-of-ableton-live-at-20", "presse"),
    Q("Robert Henke: Ableton Live (eigene Seite)", "https://roberthenke.com/technology/ableton_live.html", "hersteller"),
    Q("zplane-Interview mit Gerhard Behles", "https://products.zplane.de/blog/gerhard-behles-interview-ableton", "presse")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-03 (Live 13 erschienen?)"
})

K1.append({
  "id": "tragbare-workstation",
  "name": "Tragbare Musik-Workstations",
  "warum_wichtig": "Ein Gerät, mit dem man unterwegs ganze Stücke baut, ohne Laptop.",
  "gral": {
    "produkt": "Teenage Engineering OP-1 (heute OP-1 Field)",
    "hersteller": "Teenage Engineering (Schweden)",
    "jahr": 2011,
    "preis_ca_eur": 1890,
    "preis_hinweis": "OP-1 Field ca. 1.890 € (Thomann), Launch 2022 für 1.999 $",
    "warum": "Synthesizer, Sampler, Effekte, Sequencer und ein ‚Tonband‘-Recorder mit Akku in einem flachen Alu-Gehäuse. Man nimmt auf wie auf eine Bandmaschine statt Spuren und Dateien zu verwalten.",
    "einzigartig": {
      "was_nur_er_kann": "Die Bandmaschinen-Metapher (Spulen, Schneiden, Bandmodi) macht Aufnehmen spielerisch und schnell – Entscheidungen statt endlosem Editieren.",
      "gegenueber": "Laptop mit DAW (unendlich viele Möglichkeiten, aber Menüs und Ablenkung) und frühere Grooveboxen (nur Muster, keine Aufnahme ganzer Songs).",
      "beleg": "Sound On Sound und MusicRadar testeten den OP-1 Field; Perfect Circuit: Field verbessert ‚fast jeden Aspekt‘ des Originals; gearnews beschreibt die Bandmodi."
    },
    "links": [L("Teenage Engineering (Hersteller)", "https://teenage.engineering/products/op-1"), tho("OP-1 Field"), amz("Teenage Engineering OP-1 Field")]
  },
  "umdenken": {
    "altes_konzept": "Mobile Musikgeräte = Spielzeug oder abgespeckte Studiogeräte.",
    "neuer_ansatz": "Bewusste Begrenzung (vier Spuren, Bandlogik, Farben statt Text) als kreativer Vorteil – ein Instrument mit Charakter statt Werkzeugkasten.",
    "ausschlaggebendes_argument": "Man macht tatsächlich Musik statt zu klicken – überall, mit Akku.",
    "was_daraus_wurde": "Kultgerät mit treuer Fangemeinde. Als die Produktion 2018 stoppte, stiegen Gebrauchtpreise in den vierstelligen Bereich; 2019 kam es teurer zurück, der Field (2022) wurde für seinen Preis viel kritisiert (MusicRadar: Preis eigentlich nicht wert, gearnews: Preis schreckt ab).",
    "erbe_heute": "Wer das Original-Gefühl will: OP-1 Field. Wer weniger ausgeben will: andere ‚Taschenstudios‘ wie Dirtywave M8 oder Polyend Tracker+ (Tracker-Prinzip, weniger verspielt)."
  },
  "alternativen": [
    A("Dirtywave M8", "Tracker im Taschenformat, sehr tief", None),
    A("Polyend Tracker+", "Tracker-Groovebox mit Synths", None),
    A("Teenage Engineering EP-133 K.O. II", "günstiger Sampler im Taschenrechner-Look", None)
  ],
  "quellen": [
    Q("MusicRadar: Test Teenage Engineering OP-1 Field", "https://www.musicradar.com/reviews/teenage-engineering-op-1-field", "test"),
    Q("Sound On Sound: Teenage Engineering OP-1 Field", "https://www.soundonsound.com/reviews/teenage-engineering-op-1-field", "test"),
    Q("Perfect Circuit: OP-1 Field Review", "https://perfectcircuit.com/signal/teenage-engineering-op-1-field-review", "test"),
    Q("gearnews: OP-1 Field Test", "https://www.gearnews.com/teenage-engineering-op-1-field-review/", "test"),
    Q("MusicRadar: OP-1 vs OP-1 Field", "https://www.musicradar.com/news/op-1-vs-op-1-field-synth-best-buy", "presse")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-06"
})

K1.append({
  "id": "groovebox-ohne-bildschirm",
  "name": "Grooveboxen ohne eigenen Bildschirm",
  "warum_wichtig": "Kleine Komplettgeräte für Beats und Songs – je kleiner, desto eher hat man sie dabei.",
  "xanders_wahl": {"produkte": ["Teenage Engineering OP-Z", "Teenage Engineering OP-XY"], "ehrlicher_vergleich": "Der OP-Z ist der mutigere Umdenker (kein Bildschirm, Handy als Anzeige, Licht- und Videospuren); der OP-XY ist die alltagstauglichere Weiterentwicklung mit eingebautem Display und Tastatur. Wer nur Beats mit Klangänderung pro Schritt baut, ist mit einem Elektron Digitakt II oft schneller."},
  "gral": {
    "produkt": "Teenage Engineering OP-Z",
    "xanders_wahl": True,
    "hersteller": "Teenage Engineering (Schweden)",
    "jahr": 2018,
    "preis_ca_eur": None,
    "preis_hinweis": "Launch 569 €; bei großen Händlern inzwischen eingestellt, gebraucht erhältlich. Nachfolger-Prinzip: OP-XY (ca. 2.080–2.260 €)",
    "warum": "16 Spuren (Drums, Bass, Lead, Akkorde, Effekte – sogar Licht und Video) in einem Gerät so groß wie ein Lineal. Statt eines eingebauten Bildschirms nutzt er auf Wunsch das Smartphone oder Tablet als Anzeige; ‚Step Components‘ würfeln, wiederholen oder überspringen einzelne Schritte.",
    "einzigartig": {
      "was_nur_er_kann": "Verzicht auf den Bildschirm: Das Gerät ist dadurch winzig und günstig, das Handy liefert die Übersicht. Dazu steuert es Bühnenlicht und Videos mit (Spuren für Licht/Visuals).",
      "gegenueber": "Grooveboxen mit Display (Akai MPC, Elektron) – größer, schwerer, teurer.",
      "beleg": "MusicRadar, Sound On Sound, Engadget testeten den OP-Z: funktioniert allein, besser mit der kostenlosen App; Kritikpunkt: Farbcodes der Regler muss man auswendig lernen."
    },
    "links": [L("Teenage Engineering (Hersteller)", "https://teenage.engineering/products/op-xy"), tho("Teenage Engineering OP-XY"), amz("Teenage Engineering OP-Z")]
  },
  "umdenken": {
    "altes_konzept": "Jede Groovebox braucht einen eigenen Bildschirm.",
    "neuer_ansatz": "Der Bildschirm, den ohnehin jeder in der Tasche hat, wird mitbenutzt.",
    "ausschlaggebendes_argument": "Ein vollständiges Musik- (und Licht-)Studio, das in die Jackentasche passt.",
    "was_daraus_wurde": "Kult unter Fans, aber steile Lernkurve ohne Handy. Bemerkenswert ehrlich: Teenage Engineering ist beim Nachfolger OP-XY (2024) wieder zu einem eingebauten Bildschirm zurückgekehrt – die Idee ‚ohne Display‘ war mutig, aber nicht für alle die bessere Bedienung.",
    "erbe_heute": "Kauf-Empfehlung für Neukauf: OP-XY (Sequencer-Erbe des OP-Z plus Display, Updates bis OS 1.2 mit Drum-Synth und Mehrkanal-Audio über USB-C). Günstig: gebrauchter OP-Z."
  },
  "alternativen": [
    A("Teenage Engineering OP-XY", "Nachfolger mit Bildschirm und Tastatur", 2080),
    A("Ableton Move", "kleine Standalone-Groovebox mit Ableton-Anbindung", 499),
    A("Elektron Digitakt II", "Sample-Groovebox mit starkem Sequencer", 1000)
  ],
  "quellen": [
    Q("MusicRadar: Teenage Engineering OP-Z Test", "https://www.musicradar.com/reviews/teenage-engineering-op-z", "test"),
    Q("Sound On Sound: Teenage Engineering OP-Z", "https://www.soundonsound.com/reviews/teenage-engineering-op-z", "test"),
    Q("Engadget: OP-Z review – Small synth, big dreams", "https://www.engadget.com/2019-02-19-teenage-engineering-op-z-review-synth.html", "test"),
    Q("Cult of Mac: OP-Z nutzt das iPhone als Bildschirm", "https://www.cultofmac.com/news/op-z-pocket-synthesizer-uses-the-iphone-as-its-screen", "presse")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-03 (OP-XY-Updates, Preis)"
})

K1.append({
  "id": "ausdrucks-keyboards-mpe",
  "name": "Ausdrucksstarke Keyboards (MPE)",
  "warum_wichtig": "Eine normale Klaviatur kennt nur ‚wie fest‘ und ‚wie lange‘ – Geige oder Gesang können viel mehr.",
  "gral": {
    "produkt": "ROLI Seaboard (und der daraus entstandene MPE-Standard)",
    "hersteller": "ROLI (London), heute Luminary/ROLI",
    "jahr": 2013,
    "preis_ca_eur": 1299,
    "preis_hinweis": "Seaboard RISE 2 ca. 1.299 € (Launch-Preis, nur direkt bei ROLI)",
    "warum": "Die Tasten sind eine durchgehende weiche Fläche: Man kann jeden Ton einzeln biegen, gleiten lassen, durch Druck lauter machen und durch Hoch-/Runterstreichen die Klangfarbe ändern.",
    "einzigartig": {
      "was_nur_er_kann": "Vibrato, Glissando und Klangformung für jeden Finger einzeln – innerhalb eines Akkords.",
      "gegenueber": "Normale MIDI-Keyboards: Pitchbend-Rad verbiegt immer alle Töne gleichzeitig.",
      "beleg": "MIDI Association: MPE gibt jeder Note einen eigenen MIDI-Kanal; am 28.01.2018 offiziell als MIDI-Erweiterung ratifiziert. ROLI: 2015 trafen sich Roland Lamb, Roger Linn und Keith McMillen mit Software-Herstellern, um MPE zu ermöglichen."
    },
    "links": [L("ROLI (Hersteller)", "https://roli.com/"), amz("ROLI Seaboard")]
  },
  "umdenken": {
    "altes_konzept": "Klaviatur = 88 Schalter mit Anschlagstärke.",
    "neuer_ansatz": "Klaviatur = Fläche mit fünf Dimensionen pro Finger (Anschlag, Druck, Gleiten, Hoch/Runter, Loslassen).",
    "ausschlaggebendes_argument": "Synthesizer bekommen Ausdruck wie akustische Instrumente.",
    "was_daraus_wurde": "Zwiespältig: ROLI selbst ging 2021 in die Insolvenzverwaltung (Neustart als Luminary), die Seaboard-Fläche blieb Nische. Gewonnen hat aber die Idee: MPE ist offizieller MIDI-Standard und steckt heute in Ableton, Logic, Bitwig und vielen Hardware-Synths.",
    "erbe_heute": "Wer echte Klaviertasten will: Expressive E Osmose (normale Tasten, die man zusätzlich seitlich bewegen und drücken kann, ca. 1.799 €; Controller-Version Osmose CE ca. 999 €). Günstig: Synths mit polyphonem Aftertouch wie ASM Hydrasynth Explorer (ca. 530 €)."
  },
  "alternativen": [
    A("Expressive E Osmose", "MPE mit normalen Tasten plus Seitwärts-Bewegung, eingebauter EaganMatrix-Synth", 1799),
    A("Expressive E Osmose CE", "gleiche Tastatur ohne Klangerzeuger", 999),
    A("ASM Hydrasynth Explorer", "günstiger Synth mit polyphonem Aftertouch", 530)
  ],
  "quellen": [
    Q("MIDI Association: MIDI Polyphonic Expression (MPE)", "https://www.midi.org/midi-articles/midi-polyphonic-expression-mpe", "hersteller"),
    Q("ROLI: MPE-Geschichte", "https://roli.com/mpe", "hersteller"),
    Q("MusicTech: ROLI meldet sich mit Seaboard RISE 2 zurück (Luminary)", "https://www.musictech.net/news/gear/roli-luminary-announces-rise-2-mpe-seaboard-controller-after-two-years/", "presse"),
    Q("Sound On Sound: ROLI launches Seaboard RISE 2", "https://www.soundonsound.com/news/roli-launches-seaboard-rise-2", "presse"),
    Q("MusicRadar: Expressive E Osmose CE Test", "https://www.musicradar.com/music-tech/midi-controllers/expressive-e-osmose-ce-review", "test")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-06"
})

K1.append({
  "id": "tonhoehenkorrektur",
  "name": "Tonhöhenkorrektur für Gesang",
  "warum_wichtig": "Fast jede heutige Popproduktion nutzt sie – unauffällig oder als hörbarer Effekt.",
  "gral": {
    "produkt": "Auto-Tune",
    "hersteller": "Antares Audio Technologies (Erfinder: Andy Hildebrand)",
    "jahr": 1997,
    "preis_ca_eur": None,
    "preis_hinweis": "Auto-Tune Pro 11: Kauflizenz Liste ca. 460–500 $, häufig 50 % Rabatt; oder Abo ‚Auto-Tune Unlimited‘ 24,99 $/Monat",
    "warum": "Erkennt die Tonhöhe der Stimme in Echtzeit und zieht sie auf den nächsten richtigen Ton. Mit langsamer Einstellung unhörbar, mit Geschwindigkeit null entsteht der berühmte ‚Roboter-Effekt‘.",
    "einzigartig": {
      "was_nur_er_kann": "Echtzeit-Korrektur schon beim Singen – und als Nebenprodukt ein völlig neuer Gesangsklang.",
      "gegenueber": "Vorher: so lange singen, bis es passt, oder Bandstücke mühsam zusammenschneiden.",
      "beleg": "Red Bull Music Academy/NPR: Hildebrand übertrug Autokorrelation aus der Erdöl-Seismik (Exxon) auf Gesang; Chers ‚Believe‘ (19.10.1998) war der erste Hit, der Auto-Tune als Effekt nutzte."
    },
    "links": [L("Antares (Hersteller)", "https://www.antarestech.com/"), tho("Antares Auto-Tune Pro 11"), amz("Antares Auto-Tune")]
  },
  "umdenken": {
    "altes_konzept": "Falsche Töne korrigiert man durch neue Aufnahmen.",
    "neuer_ansatz": "Mathematik aus der Ölsuche: Dieselbe Methode, die Echos im Gestein findet, erkennt sich wiederholende Schwingungen – also Tonhöhe.",
    "ausschlaggebendes_argument": "Spart Studiozeit und rettet die emotional beste Aufnahme, auch wenn ein Ton schief ist. Danach eine zweite Umdeutung durch die Nutzer: Der Fehler (zu schnelle Korrektur) wurde zum Stilmittel.",
    "was_daraus_wurde": "Gigantischer Erfolg und Dauer-Streitthema (‚Betrug‘ vs. ‚Instrument‘). Hildebrand selbst hatte nicht erwartet, dass jemand es so extrem einsetzt. Heute Branchenstandard von Pop bis Rap.",
    "erbe_heute": "Für Live und Effekt: Auto-Tune Pro 11. Für unhörbare Feinarbeit lieber Melodyne. Gratis: Logic Pro Flex Pitch (Mac)."
  },
  "alternativen": [
    A("Celemony Melodyne 5", "Offline-Bearbeitung jeder Note, natürlicher", 241),
    A("Waves Tune Real-Time", "günstige Echtzeit-Korrektur", None),
    A("Logic Pro Flex Pitch", "in Logic enthalten", 0)
  ],
  "quellen": [
    Q("Red Bull Music Academy: Instrumental Instruments – Auto-Tune", "https://daily.redbullmusicacademy.com/2017/09/instrumental-instruments-auto-tune", "presse"),
    Q("NPR: 25 Jahre ‚Believe‘ – der Song, der Pop veränderte", "https://www.npr.org/2023/10/19/1207028349/25-years-ago-cher-released-a-song-that-would-change-the-sound-of-pop-music", "presse"),
    Q("MusicRadar: Wie Chers ‚Believe‘ Pop für immer veränderte", "https://musicradar.com/news/25-years-of-chers-believe-auto-tune", "presse"),
    Q("Production Expert: Auto-Tune Pro 11 verfügbar", "https://pro-tools-expert.com/production-expert-1/antares-auto-tune-pro-11-now-available", "presse")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-06"
})

K1.append({
  "id": "polyphone-audiobearbeitung",
  "name": "Noten in Audioaufnahmen bearbeiten",
  "warum_wichtig": "Einen falschen Ton in einem aufgenommenen Gitarren- oder Klavierakkord korrigieren – ohne neu aufzunehmen.",
  "gral": {
    "produkt": "Celemony Melodyne mit DNA (Direct Note Access)",
    "hersteller": "Celemony (München)",
    "jahr": 2009,
    "preis_ca_eur": 499,
    "preis_hinweis": "DNA gibt es ab Melodyne 5 editor, ca. 499 €; studio ca. 849 €; ohne DNA: assistant ca. 241 €, essential ca. 99 €",
    "warum": "Zeigt eine Audioaufnahme als einzelne Noten-‚Blobs‘ an, die man wie MIDI verschiebt, verlängert oder in der Lautstärke ändert – auch wenn mehrere Töne gleichzeitig klingen.",
    "einzigartig": {
      "was_nur_er_kann": "Einzelne Töne innerhalb eines Akkords einer fertigen Aufnahme verändern (z. B. Dur zu Moll).",
      "gegenueber": "Auto-Tune und frühere Tonhöhenkorrektur: nur einstimmiges Material (eine Stimme, ein Instrument).",
      "beleg": "Vorgestellt auf der Musikmesse Frankfurt im März 2008, erschienen als Melodyne editor im November 2009; Sound On Sound testete Melodyne DNA editor. ‚Zum ersten Mal in der Aufnahmegeschichte‘ ist die Formulierung des Herstellers."
    },
    "links": [L("Celemony (Hersteller)", "https://www.celemony.com/"), tho("Melodyne 5"), amz("Melodyne 5")]
  },
  "umdenken": {
    "altes_konzept": "Audio ist eine Wellenform – was aufgenommen ist, ist fest.",
    "neuer_ansatz": "Audio ist eine Ansammlung von Noten, die man einzeln greifen kann.",
    "ausschlaggebendes_argument": "Die perfekte Aufnahme mit einem kleinen Fehler muss nicht mehr weggeworfen werden.",
    "was_daraus_wurde": "Erfolg: Melodyne ist der Standard für natürliche Gesangs- und Instrumenten-Korrektur; Celemonys ARA-Schnittstelle bringt es direkt in viele DAWs (Studio One, Logic, Cubase u. a.).",
    "erbe_heute": "Kauf-Empfehlung: Melodyne 5 assistant (Gesang/einstimmig) – DNA für Akkorde gibt es ab editor."
  },
  "alternativen": [
    A("Hit'n'Mix RipX DAW", "Songs in Stems zerlegen und Noten darin bearbeiten", None),
    A("Steinberg SpectraLayers Pro", "spektrale Bearbeitung und Stem-Trennung", None)
  ],
  "quellen": [
    Q("Sound On Sound: Celemony Melodyne DNA editor", "https://www.soundonsound.com/reviews/celemony-melodyne-dna-editor", "test"),
    Q("MusicRadar: Musikmesse 08 – polyphones Audio in Melodyne bearbeiten", "https://www.musicradar.com/news/tech/musikmesse-08-edit-polyphonic-audio-files-in-melodyne-142319", "presse"),
    Q("AudioTechnology: 10 Jahre Polyphonie – Melodyne mit DNA", "https://audiotechnology.com/news/10-years-of-polyphony-melodyne-with-dna", "presse"),
    Q("Celemony: Technologien (DNA, ARA)", "https://www.celemony.com/ara", "hersteller")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-06 (Melodyne 6?)"
})

K1.append({
  "id": "drumcomputer-808",
  "name": "Drumcomputer",
  "warum_wichtig": "Der Klang einer Drum-Maschine prägt ganze Musikrichtungen.",
  "gral": {
    "produkt": "Roland TR-808 Rhythm Composer",
    "hersteller": "Roland (Japan)",
    "jahr": 1980,
    "preis_ca_eur": None,
    "preis_hinweis": "Original nur gebraucht und teuer (Sammlerpreise); Erben: Roland TR-8S ca. 700 $, Behringer RD-8 MKII ca. 200–320 €",
    "warum": "Erzeugt alle Klänge analog per Schaltung statt mit Aufnahmen echter Drums. Die tiefe, lang ausklingende Bassdrum und das knallige Händeklatschen klingen nach nichts Realem – genau das wurde ihr Markenzeichen.",
    "einzigartig": {
      "was_nur_er_kann": "Die ‚808‘-Bassdrum, die man lang und tief stimmen kann – heute ein eigenes Wort für den Bass im Hip-Hop und Trap.",
      "gegenueber": "Linn LM-1 (1980): echte Schlagzeug-Samples, realistischer, aber ein Vielfaches teurer.",
      "beleg": "Wikipedia/Smithsonian: Kommerzieller Flop (rund 12.000 Stück), gebraucht bald unter 100 $, dann Grundstein von Electro und Hip-Hop (‚Planet Rock‘, 1982)."
    },
    "links": [L("Roland (Hersteller)", "https://www.roland.com/de/"), tho("Roland TR-8S"), amz("Roland TR-8S")]
  },
  "umdenken": {
    "altes_konzept": "Ein Drumcomputer soll einen Schlagzeuger möglichst echt ersetzen – daran gemessen war die 808 gescheitert.",
    "neuer_ansatz": "Nicht Roland, sondern die Nutzer drehten es um: Der künstliche Klang ist kein Mangel, sondern ein neues Instrument.",
    "ausschlaggebendes_argument": "Spottbillig gebraucht + leicht programmierbar + ein Bass, den kein echtes Schlagzeug hat.",
    "was_daraus_wurde": "Ehrlich: als Produkt ein Misserfolg (Produktion nach ca. zwei bis drei Jahren eingestellt, u. a. weil die verwendeten Transistoren nicht mehr lieferbar waren), kulturell einer der wichtigsten Klangerzeuger überhaupt. Ein Umdenker durch Zufall.",
    "erbe_heute": "Kauf-Empfehlung: Roland TR-8S (808, 909 u. a. per ACB-Nachbildung plus eigene Samples) für Vielseitigkeit; Behringer RD-8 MKII für echten Analog-808-Klang zum kleinen Preis."
  },
  "alternativen": [
    A("Roland TR-8S", "808/909/707 nachgebildet plus Samples und FM", None),
    A("Behringer RD-8 MKII", "analoger 808-Nachbau, sehr günstig", 260),
    A("Roland TR-08 (Boutique)", "kleine 808-Neuauflage", None)
  ],
  "quellen": [
    Q("Wikipedia: Roland TR-808", "https://en.wikipedia.org/wiki/Roland_TR-808", "presse"),
    Q("Smithsonian Magazine: Geschichte der TR-808", "https://www.smithsonianmag.com/arts-culture/history-tr-808-drum-machine-180975205/", "presse"),
    Q("Roland: The Future Is Still 808", "https://www.roland.com/uk/promos/roland_tr-808/", "hersteller"),
    Q("MusicRadar: Behringer RD-8 MKII", "https://www.musicradar.com/news/behringer-says-that-the-rd-8-mkii-is-an-even-more-authentic-808-style-analogue-drum-machine", "presse")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-06"
})

K1.append({
  "id": "sampler-pads",
  "name": "Sampler / Beatmaschinen",
  "warum_wichtig": "Mit Samples Beats bauen ist die Grundlage von Hip-Hop und vieler elektronischer Musik.",
  "gral": {
    "produkt": "Akai MPC60 (Pads im 4×4-Raster)",
    "hersteller": "Akai Professional mit Roger Linn",
    "jahr": 1988,
    "preis_ca_eur": 1649,
    "preis_hinweis": "Original 1988: 5.000 $; heutiges Erbe MPC Live III ca. 1.649 € (MusicRadar)",
    "warum": "Samples werden mit den Fingern auf 16 anschlagdynamischen Gummipads gespielt, dazu ein Sequencer mit Linns berühmtem ‚Swing‘, der starre Raster menschlich wippen lässt.",
    "einzigartig": {
      "was_nur_er_kann": "Der Sampler wird zum Schlaginstrument: Beats werden eingetrommelt statt programmiert.",
      "gegenueber": "Fairlight CMI, E-mu Emulator (frühe 80er): Samples per Klaviatur und Bildschirm/Computer – teuer und eher Studiogerät.",
      "beleg": "Sound On Sound (MPC60 Revisited) und Wikipedia: Das 4×4-Raster stammt aus Linns früheren Geräten (Linn 9000, MidiStudio) und wurde durch die MPC zum Industriestandard."
    },
    "links": [L("Akai Professional (Hersteller)", "https://www.akaipro.com/"), tho("Akai MPC Live III"), amz("Akai MPC Live III")]
  },
  "umdenken": {
    "altes_konzept": "Sampler = Klaviatur-Instrument, das echte Instrumente nachahmt.",
    "neuer_ansatz": "Sampler = Trommel für beliebige Klangschnipsel, mit Groove-Gefühl im Sequencer.",
    "ausschlaggebendes_argument": "Ein Gerät, eine Hand voll Pads, fertiger Beat – ohne Computer und mit Groove.",
    "was_daraus_wurde": "Riesenerfolg: Die MPC wurde das Herzstück vieler Hip-Hop-Studios; das 4×4-Raster übernahmen Native Instruments (Maschine), Ableton (Push), Novation und viele mehr.",
    "erbe_heute": "Kauf-Empfehlung: Akai MPC Live III (Akku, ausdrucksstarke Pads, neue Sequencer-Werkzeuge). Günstiger Klassiker-Ersatz: Roland SP-404MKII."
  },
  "alternativen": [
    A("Roland SP-404MKII", "kompakter Sampler mit Effekten, Lo-Fi-Liebling", 470),
    A("Ableton Move", "Pads + Ableton-Anbindung, klein", 499),
    A("Koala Sampler (iOS/Android-App)", "MPC-Prinzip auf dem Handy", 6)
  ],
  "quellen": [
    Q("Sound On Sound: Akai MPC60 Revisited", "https://www.soundonsound.com/music-business/akai-mpc60-revisited", "presse"),
    Q("Wikipedia: Akai MPC", "https://en.wikipedia.org/wiki/Akai_MPC", "presse"),
    Q("MusicRadar: Die Geschichte der Akai MPC (MPC60 bis MPC Live III)", "https://www.musicradar.com/music-tech/its-the-heart-of-my-studio-the-story-of-the-akai-mpc-from-the-mpc60-to-the-mpc-live-iii", "presse"),
    Q("MusicRadar: Akai MPC Live 3 Test", "https://www.musicradar.com/music-tech/akai-mpc-live-3-review", "test")
  ],
  "sicherheit": "belegt",
  "neu_pruefen": "2027-06"
})
