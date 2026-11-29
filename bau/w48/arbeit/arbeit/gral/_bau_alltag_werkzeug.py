# Baut daten/alltag-werkzeug.json (Heiliger Gral: Werkzeug, EDC, Haushalt)
import json, os
from urllib.parse import quote_plus

HIER = os.path.dirname(os.path.abspath(__file__))
ZIEL = os.path.join(HIER, "daten", "alltag-werkzeug.json")

PH = "ca., Stand Nov 2026 – Schätzwert aus Wissen (Mitte 2026), nicht live geprüft"
PH_BELEGT = "ca., Stand Nov 2026 – Deal-Preis laut mydealz-Feed vom 31.10.2026"


def amz(q):
    return {"shop": "Amazon.de (Suche)", "url": "https://www.amazon.de/s?k=" + quote_plus(q)}


def hs(name, url):
    return {"shop": name, "url": url}


def rd(sub, titel=None):
    return {"titel": titel or f"r/{sub} (Subreddit; Konsens aus Wissen, nicht live gelesen)",
            "url": f"https://www.reddit.com/r/{sub}/", "art": "reddit"}


WAFFG = {"titel": "Gesetzestext § 42a WaffG (Einhandmesser, feststehende Messer)",
         "url": "https://www.gesetze-im-internet.de/waffg_2002/__42a.html", "art": "presse"}


def warentest(q):
    return {"titel": f"Stiftung Warentest – Suche „{q}“ (in dieser Runde nicht abrufbar)",
            "url": "https://www.test.de/suche/?q=" + quote_plus(q), "art": "test"}


K = []

# 1 ─ Multitool
K.append({
    "id": "multitool",
    "name": "Multitool (Zange mit Werkzeugen)",
    "warum_wichtig": "Ein gutes Multitool ersetzt unterwegs den halben Werkzeugkasten – ein schlechtes verbiegt sich beim ersten festen Griff.",
    "gral": {
        "produkt": "Leatherman Wave+",
        "hersteller": "Leatherman (USA)",
        "preis_ca_eur": 130,
        "preis_hinweis": PH,
        "warum": "18 Werkzeuge in rund 240 g. Glatte Klinge, Wellenschliff-Klinge, Säge und Feile liegen außen: Man klappt sie bei geschlossener Zange mit einer Hand aus, und sie rasten ein. Die Drahtschneider sind austauschbare Einsätze aus hartem 154CM-Stahl, und Leatherman gibt 25 Jahre Garantie.",
        "einzigartig": {
            "was_nur_er_kann": "Vier außen liegende, einhändig ausklappbare und verriegelnde Werkzeuge PLUS austauschbare Drahtschneider in einem Werkzeug unter 250 g. Diese Kombination macht das Wave seit Jahren zum Standard-Multitool.",
            "gegenueber": "Leatherman Rebar und die meisten Baumarkt-Multitools: Werkzeuge nur bei aufgeklappter Zange erreichbar, Drahtschneider fest verbaut (aus_wissen).",
            "beleg": "Herstellerangaben Leatherman (18 Werkzeuge, 154CM-Wechselschneider, 25 Jahre Garantie); seit Jahren Standardempfehlung in r/multitools und r/EDC (aus_wissen, Threads nicht live gelesen)."
        },
        "links": [hs("Leatherman", "https://www.leatherman.com/"), amz("Leatherman Wave Plus")]
    },
    "preis_leistung": {
        "produkt": "Leatherman Wingman",
        "preis_ca_eur": 60,
        "preis_hinweis": PH,
        "warum": "14 Werkzeuge, federnde Zange und Schere, eine außen erreichbare Klinge – und dieselben 25 Jahre Leatherman-Garantie zum halben Wave-Preis. Für Haushalt, Fahrrad und Auto reicht das fast immer.",
        "links": [hs("Leatherman", "https://www.leatherman.com/"), amz("Leatherman Wingman")]
    },
    "geheimtipp": {
        "produkt": "Leatherman Free P4",
        "preis_ca_eur": 150,
        "preis_hinweis": PH,
        "warum": "Für rund 20–30 € mehr als das Wave+ öffnet sich hier alles mit einer Hand: Die Zange schnappt per Magnet auf, und alle 21 Werkzeuge – auch die innen liegenden – klappt man mit dem Daumen aus, ohne Fingernagel. Jedes Werkzeug verriegelt.",
        "worauf_die_leute_schwoeren": "Sinngemäß: Wer einmal ein FREE in der Hand hatte, will keine Fingernagel-Kerben mehr; das Arc ist die Luxusversion mit MagnaCut-Klinge. Kritik: Die Zange ist etwas weniger kräftig als beim Wave. (aus_wissen)",
        "einzigartig": {
            "was_nur_er_kann": "Magnetische Bauweise: Zange und sämtliche inneren Werkzeuge lassen sich einhändig öffnen.",
            "gegenueber": "Wave+ und die meisten klassischen Multitools (Victorinox SwissTool, Gerber): innere Werkzeuge nur mit zwei Händen bzw. über die Fingernagel-Kerbe (aus_wissen).",
            "beleg": "Leatherman-Herstellerangaben zur FREE-Serie (Magnet-Architektur, 21 Werkzeuge beim P4) – aus_wissen."
        },
        "links": [hs("Leatherman", "https://www.leatherman.com/"), amz("Leatherman Free P4")]
    },
    "alternativen": [
        {"produkt": "Leatherman Arc", "wofuer": "FREE-Bauweise mit MagnaCut-Klinge – für Stahl-Fans, der „Gral“ vieler in r/multitools", "preis_ca_eur": 250},
        {"produkt": "Leatherman Skeletool CX", "wofuer": "Sehr leicht (rund 140 g) für die Hosentasche, nur 7 Werkzeuge", "preis_ca_eur": 90},
        {"produkt": "Victorinox SwissTool (z. B. Spirit MX)", "wofuer": "Schweizer Alternative mit lebenslanger Garantie auf Fertigungsfehler", "preis_ca_eur": 130},
        {"produkt": "Nextool Flagship Pro", "wofuer": "Budget-Liebling aus China, schwankende Qualität, keine 25 Jahre Garantie", "preis_ca_eur": 45}
    ],
    "worauf_achten": [
        "Welche Werkzeuge erreicht man bei geschlossener Zange? Genau die benutzt man im Alltag.",
        "Verriegeln alle Klingen und Schraubendreher? Sonst klappen sie unter Druck auf die Finger.",
        "Gewicht und Länge: unter ca. 250 g für die Hosentasche, sonst Gürtelholster",
        "Garantie (Leatherman 25 Jahre, Victorinox lebenslang auf Fertigungsfehler)",
        "Recht: Eine einhändig feststellbare Klinge macht das Tool zum Einhandmesser (§ 42a WaffG) – in der Öffentlichkeit nur mit berechtigtem Interesse führen."
    ],
    "vermeiden": [
        "Gefälschte Leatherman-Tools von Marktplatz-Händlern (verdächtig billig) – beim Fachhandel oder direkt bei Amazon kaufen",
        "No-Name-Multitools, deren Nieten nach Wochen wackeln und deren Zangen sich verbiegen",
        "Das Tool ohne Grund in der Stadt, auf Volksfesten oder in Waffenverbotszonen dabeihaben – Bußgeld möglich"
    ],
    "quellen": [
        {"titel": "Leatherman – Herstellerseite", "url": "https://www.leatherman.com/", "art": "hersteller"},
        rd("multitools"), rd("EDC"), WAFFG
    ],
    "sicherheit": "aus_wissen",
    "neu_pruefen": "2027-03 (Preise; mögliche neue FREE-/Arc-Generation)"
})

# 2 ─ Taschenmesser
K.append({
    "id": "taschenmesser",
    "name": "Taschenmesser (Alltag, in Deutschland führbar)",
    "warum_wichtig": "Das Messer, das man jeden Tag dabeihat – in Deutschland entscheidet das Waffengesetz mit, welches man ohne besonderen Grund tragen darf.",
    "gral": {
        "produkt": "Victorinox Huntsman",
        "hersteller": "Victorinox (Schweiz)",
        "preis_ca_eur": 40,
        "preis_hinweis": PH,
        "warum": "Das klassische Schweizer Offiziersmesser: 91 mm lang, rund 15 Funktionen, darunter große und kleine Klinge, Federschere, Holzsäge, Korkenzieher sowie Dosen- und Flaschenöffner. Der Stahl lässt sich leicht nachschärfen, und Victorinox gibt lebenslange Garantie auf Material- und Fertigungsfehler.",
        "einzigartig": {
            "was_nur_er_kann": "Schere, Holzsäge und Korkenzieher in einem 91-mm-Messer, das zweihändig öffnet und nicht arretiert. Es ist damit kein Einhandmesser nach § 42a WaffG und in Deutschland grundsätzlich ohne besonderen Grund führbar (Ausnahmen: Veranstaltungen, Verbotszonen).",
            "gegenueber": "Die r/knives-Lieblinge Spyderco Para 3 und Benchmade Bugout sind Einhandmesser (Führen nur mit berechtigtem Interesse); die kleineren Victorinox-Modelle Spartan (ohne Schere und Säge) und Climber (ohne Säge) können weniger.",
            "beleg": "Victorinox-Herstellerangaben; § 42a WaffG (Einhandmesser = einhändig feststellbare Klinge) – aus_wissen."
        },
        "links": [hs("Victorinox", "https://www.victorinox.com/"), amz("Victorinox Huntsman")]
    },
    "preis_leistung": {
        "produkt": "Opinel N°08 (Buche, Inox oder Carbone)",
        "preis_ca_eur": 15,
        "preis_hinweis": PH,
        "warum": "Französischer Klassiker seit über 100 Jahren: 8,5-cm-Klinge, Holzgriff, rund 45 g. Der Drehring (Virobloc) sperrt die Klinge offen und geschlossen. Man öffnet es mit zwei Händen, deshalb gilt es nicht als Einhandmesser.",
        "links": [hs("Opinel", "https://www.opinel.com/"), amz("Opinel No 8")]
    },
    "geheimtipp": {
        "produkt": "Victorinox Pioneer X Alox",
        "preis_ca_eur": 50,
        "preis_hinweis": PH,
        "warum": "Für rund 10 € mehr als ein Huntsman bekommt man Griffschalen aus Aluminium statt Kunststoff: schlanker, kratzfest und fast unzerstörbar. Dazu Federschere, große Klinge, Dosen- und Flaschenöffner und Ahle. Viele tragen es jahrzehntelang.",
        "worauf_die_leute_schwoeren": "Sinngemäß in r/victorinox und r/EDC: Alox ist die beste Version jedes Schweizer Messers. Cadet Alox und Pioneer X gelten als perfekte Alltagsmesser, weil sie in jeder Hosentasche verschwinden. (aus_wissen)",
        "einzigartig": {
            "was_nur_er_kann": "Alox-Aluminiumschalen plus echte Federschere im 93-mm-Format: robust wie ein Werkzeug, flach wie ein Schlüssel.",
            "gegenueber": "Huntsman und andere Kunststoff-Modelle: dicker, die Schalen können brechen; Alox Cadet (84 mm): keine Schere (aus_wissen).",
            "beleg": "Victorinox-Herstellerangaben zur Alox-Reihe – aus_wissen."
        },
        "links": [hs("Victorinox", "https://www.victorinox.com/"), amz("Victorinox Pioneer X Alox")]
    },
    "alternativen": [
        {"produkt": "Victorinox Cadet Alox", "wofuer": "Kleinste und flachste Alox-Variante ohne Schere", "preis_ca_eur": 35},
        {"produkt": "Victorinox Climber", "wofuer": "Günstiger Einstieg mit Schere", "preis_ca_eur": 30},
        {"produkt": "Spyderco Para 3", "wofuer": "r/knives-Liebling (Einhandmesser – in Deutschland nur mit berechtigtem Interesse führen)", "preis_ca_eur": 170},
        {"produkt": "Chris Reeve Sebenza 31", "wofuer": "Sammler-„Gral“ in r/knives, Titan-Rahmenverriegelung (ebenfalls Einhandmesser)", "preis_ca_eur": 500}
    ],
    "worauf_achten": [
        "Öffnungsart: zweihändig zu öffnen oder nicht feststellbar – dann kein Einhandmesser nach § 42a",
        "Feststehende Klingen über 12 cm dürfen nicht geführt werden (Regel vor dem Kauf prüfen; das Waffenrecht wurde 2024 verschärft)",
        "Werkzeuge, die man wirklich nutzt – die Schere ist meist das meistbenutzte",
        "Griff: Alox (Aluminium) robust und flach, Kunststoff griffiger",
        "Stahl: Inox ist rostfrei und leicht nachzuschärfen, Carbone schärfer, rostet aber"
    ],
    "vermeiden": [
        "Einhandmesser mit Daumenpin oder Flipper ohne berechtigtes Interesse in der Öffentlichkeit führen",
        "Messer auf Volksfesten, Sportveranstaltungen oder in Waffen-/Messerverbotszonen dabeihaben (seit Ende 2024 verschärft, aus_wissen)",
        "Billige Kopien von Schweizer Messern mit weichem Stahl und wackligen Werkzeugen",
        "Springmesser – seit der Verschärfung 2024 weitgehend verboten (aus_wissen, vor Kauf prüfen)"
    ],
    "quellen": [
        {"titel": "Victorinox – Herstellerseite", "url": "https://www.victorinox.com/", "art": "hersteller"},
        {"titel": "Opinel – Herstellerseite", "url": "https://www.opinel.com/", "art": "hersteller"},
        rd("victorinox"), rd("knives"), WAFFG
    ],
    "sicherheit": "aus_wissen",
    "neu_pruefen": "2027-01 (aktuelle Waffenrechts-Regeln und Verbotszonen prüfen)"
})

# 3 ─ Taschenlampe
K.append({
    "id": "taschenlampe",
    "name": "Taschenlampe (EDC & Haushalt)",
    "warum_wichtig": "Beim Stromausfall oder beim Reifenwechsel nachts vermisst man sie sofort – und der Unterschied zwischen Baumarkt- und Enthusiasten-Lampen ist riesig.",
    "gral": {
        "produkt": "Emisar D4K",
        "hersteller": "Hank Wang / Intl-Outdoor (China)",
        "preis_ca_eur": 60,
        "preis_hinweis": PH + "; Versand aus China, Akku extra",
        "warum": "Vier LEDs, 21700-Akku, je nach gewählter LED mehrere tausend Lumen Spitze, dazu farbige Leucht-LEDs im Schalter als Akku-Anzeige und Nachtlicht. Man wählt beim Kauf die LED, etwa Nichia 519A mit sehr natürlicher Farbwiedergabe (CRI über 90), und optional die Zweikanal-Version. Gesteuert wird sie über die frei programmierbare Firmware Anduril 2: stufenlos dimmbar, mit Temperaturregelung und Sperre gegen versehentliches Einschalten.",
        "einzigartig": {
            "was_nur_er_kann": "Man stellt sich die Lampe selbst zusammen (LED-Typ, Farbtemperatur, Zweikanal mit stufenlosem Mischen von warm zu kalt) und bekommt die Open-Source-Firmware Anduril 2 dazu.",
            "gegenueber": "Ledlenser, Fenix und Olight: feste LED und feste Modi, keine programmierbare Oberfläche, kein Mischen der Farbtemperatur (aus_wissen).",
            "beleg": "Shop-Angaben Intl-Outdoor (LED-Auswahl, Anduril 2); r/flashlight-Konsens (aus_wissen)."
        },
        "links": [hs("Intl-Outdoor (Hersteller-Shop)", "https://intl-outdoor.com/"), amz("Emisar D4K")]
    },
    "preis_leistung": {
        "produkt": "Wurkkos TS10",
        "preis_ca_eur": 22,
        "preis_hinweis": PH,
        "warum": "Anduril 2, drei High-CRI-LEDs (Farbwiedergabe nahe am Tageslicht), Magnet im Endstück und Clip – für deutlich unter 25 €. In r/flashlight seit Jahren die Standardantwort auf „gute erste Lampe“.",
        "links": [hs("Wurkkos", "https://wurkkos.com/"), amz("Wurkkos TS10")]
    },
    "geheimtipp": {
        "produkt": "Emisar D3AA",
        "preis_ca_eur": 45,
        "preis_hinweis": PH + "; Versand aus China",
        "warum": "Läuft mit normalen AA-Akkus (z. B. Eneloop) oder 14500-Lithium und lädt laut Hersteller beide per USB-C direkt in der Lampe. Drei 519A-LEDs, Anduril 2 und Leucht-LEDs: das Enthusiasten-Paket der D4K, aber mit Batterien, die es in jedem Supermarkt gibt.",
        "worauf_die_leute_schwoeren": "Sinngemäß: Die D3AA ist die Lampe, die man auch Nicht-Nerds schenken kann – AA-Batterien als Notfall-Reserve gibt es überall. (aus_wissen)",
        "einzigartig": {
            "was_nur_er_kann": "Eingebaute USB-C-Ladung für NiMH-AA und 14500-Li-Ion in einer Lampe mit Anduril 2.",
            "gegenueber": "Die meisten AA-Lampen laden gar nicht oder nur Lithium-Akkus; Lampen mit Ladebuchse brauchen meist Spezialakkus (aus_wissen).",
            "beleg": "Intl-Outdoor-Produktangaben D3AA und Diskussionen in r/flashlight 2024 (aus_wissen – Ladefunktion vor Kauf im Shop prüfen)."
        },
        "links": [hs("Intl-Outdoor (Hersteller-Shop)", "https://intl-outdoor.com/"), amz("Emisar D3AA")]
    },
    "alternativen": [
        {"produkt": "Convoy S2+", "wofuer": "Bastler-Klassiker für 18650, viele LED-Varianten", "preis_ca_eur": 15},
        {"produkt": "Sofirn IF22A", "wofuer": "Weitwurf und Flutlicht in einer 21700-Lampe mit Anduril 2", "preis_ca_eur": 40},
        {"produkt": "Ledlenser P7R Core", "wofuer": "Im Laden erhältlich, deutsche Garantie, einfache Bedienung", "preis_ca_eur": 80}
    ],
    "worauf_achten": [
        "Akkuformat: 18650/21700 für lange Laufzeit, AA/14500, wenn Batterien überall erhältlich sein sollen",
        "Farbwiedergabe (CRI ≥ 90) und warmes Licht (ca. 4000–5000 K) – natürlicher als bläuliches 6500 K",
        "Sperre (Lockout), damit sie in der Tasche nicht angeht und heiß wird",
        "Ehrliche Lumen nach ANSI/PLATO FL1 und Dauerleistung statt nur Spitzenwert",
        "USB-C-Ladung in der Lampe – praktisch, aber nicht bei jeder Enthusiasten-Lampe dabei"
    ],
    "vermeiden": [
        "„Militär-Taschenlampen“ mit 100.000 Lumen für 15 € – Fantasiewerte",
        "No-Name-Akkus mit übertriebener Kapazität (z. B. „9900 mAh“ bei 18650)",
        "Olight: gut verarbeitet, in r/flashlight aber oft als überteuert und aggressiv vermarktet kritisiert (aus_wissen)",
        "Lampen mit Turbo ohne Temperaturregelung – sie werden gefährlich heiß"
    ],
    "quellen": [
        {"titel": "Intl-Outdoor – Hank-Lampen (Emisar/Noctigon)", "url": "https://intl-outdoor.com/", "art": "hersteller"},
        {"titel": "Wurkkos – Herstellerseite", "url": "https://wurkkos.com/", "art": "hersteller"},
        {"titel": "Anduril-Firmware (Quellcode und Handbuch)", "url": "https://github.com/ToyKeeper/anduril", "art": "hersteller"},
        rd("flashlight")
    ],
    "sicherheit": "aus_wissen",
    "neu_pruefen": "2027-03 (neue Hank-/Wurkkos-Modelle erscheinen laufend)"
})

# 4 ─ Rucksack
K.append({
    "id": "reiserucksack",
    "name": "Reiserucksack (Handgepäck / One-Bag)",
    "warum_wichtig": "Mit dem richtigen Rucksack reist man nur mit Handgepäck – keine Koffergebühr, kein Warten am Gepäckband, kein verlorenes Gepäck.",
    "gral": {
        "produkt": "Peak Design Travel Backpack 45L",
        "hersteller": "Peak Design (USA)",
        "preis_ca_eur": 300,
        "preis_hinweis": PH,
        "warum": "Ein Rucksack, drei Größen: Per Reißverschluss komprimiert man ihn von 45 auf 35 Liter (Handgepäck-Format) und kleiner. Das Hauptfach klappt komplett auf wie ein Koffer, Zugriff gibt es auch von hinten und von der Seite; Hüft- und Schultergurte lassen sich verstauen. Laut Hersteller mit lebenslanger Garantie.",
        "einzigartig": {
            "was_nur_er_kann": "Wächst und schrumpft ohne Zubehör zwischen rund 30 und 45 Litern – derselbe Rucksack fürs Billigflieger-Handgepäck und für die Wochenreise.",
            "gegenueber": "Osprey Farpoint 40, Aer Travel Pack 3 und Decathlon Forclaz Travel haben ein festes Volumen (aus_wissen).",
            "beleg": "Peak-Design-Herstellerangaben (30/35/45 L); Diskussionen in r/onebag (aus_wissen)."
        },
        "links": [hs("Peak Design", "https://www.peakdesign.com/"), amz("Peak Design Travel Backpack 45L")]
    },
    "preis_leistung": {
        "produkt": "Decathlon Forclaz Travel 500 Organizer 40 L",
        "preis_ca_eur": 80,
        "preis_hinweis": PH,
        "warum": "Hauptfach klappt auf wie ein Koffer, Handgepäckmaß, gepolstertes Tragesystem mit Hüftgurt und eine durchdachte Innenaufteilung – für einen Bruchteil der Markenpreise. In r/onebag gilt Decathlon seit Jahren als bester Budget-Tipp.",
        "links": [hs("Decathlon", "https://www.decathlon.de/"), amz("Forclaz Travel 500 40L")]
    },
    "geheimtipp": {
        "produkt": "Osprey Farpoint 40 (Herrenschnitt) / Fairview 40 (Damenschnitt)",
        "preis_ca_eur": 170,
        "preis_hinweis": PH,
        "warum": "Kostet gut 100 € weniger als der Peak Design, trägt sich mit dem gepolsterten Hüftgurt aber wie ein Trekkingrucksack. Muss er doch aufgegeben werden, verschwindet das Tragesystem hinter einer Abdeckung. Dazu kommt Ospreys außergewöhnlich weite Garantie.",
        "worauf_die_leute_schwoeren": "Sinngemäß in r/onebag: Der Farpoint 40 ist der sichere Tipp für die erste Reise nur mit Handgepäck – bequem, robust, Garantie unschlagbar, aber nicht der schickste. (aus_wissen)",
        "einzigartig": {
            "was_nur_er_kann": "„All Mighty Guarantee“: Osprey repariert laut eigener Aussage jeden Schaden und Defekt, egal aus welchem Grund und wie alt der Rucksack ist – nicht nur Fertigungsfehler.",
            "gegenueber": "Peak Design, Aer und Decathlon decken laut ihren Bedingungen im Kern Material- und Fertigungsfehler ab, nicht Unfallschäden (aus_wissen).",
            "beleg": "Osprey-Garantiebedingungen „All Mighty Guarantee“ (aus_wissen, vor Kauf auf der Herstellerseite prüfen)."
        },
        "links": [hs("Osprey", "https://www.osprey.com/"), amz("Osprey Farpoint 40")]
    },
    "alternativen": [
        {"produkt": "Aer Travel Pack 3", "wofuer": "Business-Look, robustes Cordura-Nylon", "preis_ca_eur": 260},
        {"produkt": "Tom Bihn Aeronaut 45", "wofuer": "Kultmarke aus Seattle, sehr langlebig (Import)", "preis_ca_eur": 350},
        {"produkt": "Osprey Daylite Plus", "wofuer": "Leichter Tagesrucksack für Alltag und Ausflug", "preis_ca_eur": 60}
    ],
    "worauf_achten": [
        "Maße der Airline: Handgepäck oft 55×40×20 cm, „persönlicher Gegenstand“ bei Billigfliegern oft nur 40×30×20 cm",
        "Öffnung wie ein Koffer (Clamshell) statt Toplader – man packt wie im Koffer",
        "Hüftgurt ab ca. 30 Litern, sonst schmerzen die Schultern",
        "Leergewicht: unter 1,5 kg ideal; manche Premium-Rucksäcke wiegen 2 kg",
        "Garantie und Reparierbarkeit"
    ],
    "vermeiden": [
        "Zu großer Rucksack (über 45 Liter) fürs Handgepäck – wird am Gate nachgemessen und aufgegeben",
        "Den Peak Design unterschätzen: rund 2 kg Leergewicht zählen bei 7- bis 10-kg-Grenzen",
        "Billig-Rucksäcke ohne Hüftgurt für lange Fußwege"
    ],
    "quellen": [
        {"titel": "Peak Design – Travel Backpack", "url": "https://www.peakdesign.com/", "art": "hersteller"},
        {"titel": "Osprey – Herstellerseite und Garantie", "url": "https://www.osprey.com/", "art": "hersteller"},
        {"titel": "Decathlon Deutschland", "url": "https://www.decathlon.de/", "art": "hersteller"},
        rd("onebag")
    ],
    "sicherheit": "aus_wissen",
    "neu_pruefen": "2027-03 (Garantiebedingungen und Modellnachfolger prüfen)"
})

# 5 ─ Koffer
K.append({
    "id": "koffer",
    "name": "Koffer (Handgepäck & Aufgabegepäck)",
    "warum_wichtig": "Ein Koffer muss Gepäckbänder, Kopfsteinpflaster und grobe Verlader überleben – billig gekauft heißt hier oft zweimal gekauft.",
    "gral": {
        "produkt": "Briggs & Riley Baseline Global Carry-On",
        "hersteller": "Briggs & Riley (USA)",
        "preis_ca_eur": 650,
        "preis_hinweis": PH,
        "warum": "Weichgepäck aus robustem ballistischem Nylon; das Teleskopgestänge liegt außen, innen bleibt der Boden flach. Mit dem CX-System zieht man den Koffer auseinander und drückt ihn nach dem Packen wieder auf Normalmaß zusammen. Berühmt ist er aber vor allem für seine Garantie.",
        "einzigartig": {
            "was_nur_er_kann": "„Simple as that“-Garantie: Briggs & Riley repariert lebenslang kostenlos – ausdrücklich auch Schäden, die Fluggesellschaften verursacht haben.",
            "gegenueber": "Rimowa und Samsonite garantieren im Kern gegen Material- und Fertigungsfehler; Airline-Schäden sind dort nicht pauschal kostenlos abgedeckt (aus_wissen).",
            "beleg": "Briggs-&-Riley-Garantiebedingungen „Simple as that“ (aus_wissen, vor Kauf prüfen)."
        },
        "links": [hs("Briggs & Riley", "https://www.briggs-riley.com/"), amz("Briggs Riley Baseline")]
    },
    "preis_leistung": {
        "produkt": "Hauptstadtkoffer X-Berg (Handgepäck 55 cm)",
        "preis_ca_eur": 70,
        "preis_hinweis": PH,
        "warum": "Berliner Marke, auf Amazon sehr verbreitet: Hartschale, vier Doppelrollen, TSA-Schloss und Handgepäckmaß für deutlich unter 100 €. Für zwei, drei Reisen im Jahr reicht das völlig; das Material je nach Serie (ABS oder Polycarbonat) vor dem Kauf prüfen.",
        "links": [hs("Hauptstadtkoffer", "https://www.hauptstadtkoffer.de/"), amz("Hauptstadtkoffer X-Berg")]
    },
    "geheimtipp": {
        "produkt": "Samsonite Cosmolite Spinner 55",
        "preis_ca_eur": 300,
        "preis_hinweis": PH,
        "warum": "Aus Curv, einem selbstverstärkten Polypropylen-Gewebe: Der Handgepäck-Koffer wiegt nur rund 1,5–1,7 kg und ist trotzdem sehr schlagfest. Für einen Bruchteil des Rimowa-Preises bekommt man Premium-Gefühl und laut Samsonite 10 Jahre Garantie.",
        "worauf_die_leute_schwoeren": "Sinngemäß: Der Cosmolite ist das leichteste Hartschalen-Ding, das wirklich hält; die Muschelform sieht edel aus, Kratzer sieht man aber auf glänzenden Farben. (aus_wissen)",
        "einzigartig": {
            "was_nur_er_kann": "Curv-Material, für das Samsonite bei Koffern die exklusiven Nutzungsrechte hält: extrem leicht und trotzdem biegsam-schlagfest.",
            "gegenueber": "Polycarbonat-Koffer (Rimowa Essential, Eigenmarken) sind schwerer, ABS-Koffer bruchanfälliger (aus_wissen).",
            "beleg": "Samsonite-Herstellerangaben zu Curv und Cosmolite (aus_wissen)."
        },
        "links": [hs("Samsonite", "https://www.samsonite.de/"), amz("Samsonite Cosmolite Spinner 55")]
    },
    "alternativen": [
        {"produkt": "Rimowa Original Cabin", "wofuer": "Aluminium-Status-„Gral“; Dellen gelten als Patina", "preis_ca_eur": 1300},
        {"produkt": "Samsonite S'Cure Spinner 55", "wofuer": "Rahmenverschluss statt Reißverschluss – nichts kann aufreißen, dafür schwerer", "preis_ca_eur": 140},
        {"produkt": "Travelpro Platinum Elite", "wofuer": "Favorit von Flugpersonal in den USA, in Deutschland selten (Import)", "preis_ca_eur": null}
    ],
    "worauf_achten": [
        "Material: Polycarbonat oder Curv statt ABS (ABS bricht eher)",
        "Doppelrollen, idealerweise austauschbar (gute Hersteller nutzen z. B. Hinomoto-Rollen aus Japan)",
        "Teleskopgriff ohne Wackeln, solide Reißverschlüsse (YKK) oder Rahmenverschluss",
        "Garantie: Deckt sie auch Airline-Schäden ab?",
        "Leergewicht – Handgepäck ist oft auf 7–10 kg begrenzt"
    ],
    "vermeiden": [
        "Billige ABS-Koffer: Risse in der Schale nach wenigen Flügen",
        "Koffer mit nicht austauschbaren Rollen – Rolle kaputt heißt Koffer kaputt",
        "Glänzende Oberflächen, wenn Kratzer stören",
        "„55 cm“-Angaben ohne Rollen und Griff gemessen – vor dem Flug selbst nachmessen"
    ],
    "quellen": [
        {"titel": "Briggs & Riley – Herstellerseite und Garantie", "url": "https://www.briggs-riley.com/", "art": "hersteller"},
        {"titel": "Samsonite Deutschland", "url": "https://www.samsonite.de/", "art": "hersteller"},
        rd("onebag"), rd("BuyItForLife")
    ],
    "sicherheit": "aus_wissen",
    "neu_pruefen": "2027-03 (Preise, Garantiebedingungen)"
})

# 6 ─ Saugroboter
K.append({
    "id": "saugroboter",
    "name": "Saugroboter mit Wischstation",
    "warum_wichtig": "Der Roboter putzt täglich, während man arbeitet – entscheidend sind Navigation, Station und dass er nicht an Kabeln, Socken und Teppichkanten hängen bleibt.",
    "gral": {
        "produkt": "Roborock Saros 10R",
        "hersteller": "Roborock (China)",
        "preis_ca_eur": 1000,
        "preis_hinweis": PH + "; zum Start 2025 deutlich teurer, Saugroboter verlieren im ersten Jahr oft 30–40 %",
        "warum": "Flaggschiff ohne Laserturm: Eine 3D-/Kamera-Navigation (StarSight) ersetzt den LiDAR-Aufsatz, daher ist er nur knapp 8 cm hoch und kommt unter viele Sofas und Betten. Laut Hersteller rund 20.000 Pa Saugleistung; die Station saugt ihn ab, wäscht die Mopps mit warmem Wasser und trocknet sie. Die Roborock-App gilt als die ausgereifteste am Markt.",
        "einzigartig": {
            "was_nur_er_kann": "Volle Flaggschiff-Navigation ohne Laserturm bei rund 8 cm Bauhöhe.",
            "gegenueber": "Die meisten LiDAR-Roboter (z. B. Ecovacs Deebot X-Reihe, ältere Roborock S8) sind mit Turm etwa 9,5–10 cm hoch; Dreame löst das mit einem einfahrbaren Laser (aus_wissen).",
            "beleg": "Roborock-Herstellerangaben zum Saros 10R (StarSight, 7,98 cm), Fachpresse 2025 (aus_wissen)."
        },
        "links": [hs("Roborock Deutschland", "https://de.roborock.com/"), amz("Roborock Saros 10R")]
    },
    "preis_leistung": {
        "produkt": "Dreame L10s Ultra Gen 2",
        "preis_ca_eur": 380,
        "preis_hinweis": PH,
        "warum": "Komplette Station für deutlich unter 500 €: Sie saugt den Staubbehälter ab, wäscht und trocknet die Wischpads und füllt Wasser nach; ein Wischpad fährt zur Kante hin aus. LiDAR-Navigation und Hinderniserkennung decken den Alltag ab.",
        "links": [hs("Dreame", "https://www.dreametech.com/"), amz("Dreame L10s Ultra Gen 2")]
    },
    "geheimtipp": {
        "produkt": "Dreame X50 Ultra Complete",
        "preis_ca_eur": 850,
        "preis_hinweis": PH,
        "warum": "Oft günstiger als Roborocks Topmodell und kann etwas, das kaum ein anderer kann: Mit ausfahrbaren „Beinen“ (ProLeap) klettert er laut Hersteller über zweistufige Schwellen bis etwa 6 cm. Dazu ein einfahrbarer Laser, sehr starke Saugleistung und Wischpads, die er vor Teppichen in der Station ablegt.",
        "worauf_die_leute_schwoeren": "Sinngemäß in r/RobotVacuums: Roborock hat die beste App und Zuverlässigkeit, Dreame bietet mehr Hardware fürs Geld; wer Schwellen in der Wohnung hat, nimmt Dreame. (aus_wissen)",
        "einzigartig": {
            "was_nur_er_kann": "Überwindet Türschwellen und Absätze bis ca. 6 cm mit ausfahrbarem Kletterfahrwerk – Wohnungen mit Stufen gehen ohne Rampe.",
            "gegenueber": "Roborock Saros 10R (Kletterfahrwerk bis ca. 4 cm), die meisten anderen Roboter nur ca. 2 cm (aus_wissen).",
            "beleg": "Dreame-Herstellerangaben zum X50 Ultra (ProLeap, 6 cm), Fachpresse 2025 (aus_wissen)."
        },
        "links": [hs("Dreame", "https://www.dreametech.com/"), amz("Dreame X50 Ultra")]
    },
    "alternativen": [
        {"produkt": "Roborock Saros Z70", "wofuer": "Mit Greifarm, der Socken und Kleinkram wegräumt – teure Kuriosität", "preis_ca_eur": 1800},
        {"produkt": "Ecovacs Deebot X8 Pro Omni", "wofuer": "Wischwalze statt Pads, die sich laufend mit Frischwasser reinigt – stark auf Fliesen", "preis_ca_eur": 700},
        {"produkt": "Roborock Q-Reihe (z. B. Q7)", "wofuer": "Nur saugen, LiDAR, günstig", "preis_ca_eur": 200},
        {"produkt": "Dreame-Modell mit Valetudo", "wofuer": "Komplett ohne Cloud (Open-Source-Firmware, Rooten nötig) – für Datenschutz-Fans", "preis_ca_eur": null}
    ],
    "worauf_achten": [
        "LiDAR- oder 3D-Navigation mit Karte (keine Zufallsfahrer)",
        "Kamera-/KI-Hinderniserkennung für Kabel, Socken und Haustier-Hinterlassenschaften",
        "Station: Absaugen, Mopp-Wäsche mit warmem Wasser, Trocknung; Festwasseranschluss optional",
        "Schwellen- und Möbelhöhe in der eigenen Wohnung nachmessen",
        "Günstige Ersatzteile (Bürsten, Filter, Beutel), lange App-Updates und Datenschutz"
    ],
    "vermeiden": [
        "Billige Zufallsfahrer ohne Karte – fahren stundenlang und lassen Ecken aus",
        "Marken mit unsicherer Zukunft bei App und Ersatzteilen (iRobot geriet 2025 in schwere Finanznot, aus_wissen – aktuellen Stand prüfen)",
        "Kamera-Roboter mit bekannten Sicherheitslücken ohne Updates (2024 zeigten Forscher auf der DEF CON Lücken bei Ecovacs-Geräten, aus_wissen)",
        "Topmodelle zur UVP kaufen – die Preise fallen schnell"
    ],
    "quellen": [
        {"titel": "Roborock Deutschland", "url": "https://de.roborock.com/", "art": "hersteller"},
        {"titel": "Dreame – Herstellerseite", "url": "https://www.dreametech.com/", "art": "hersteller"},
        {"titel": "RTINGS – Staubsauger- und Saugroboter-Tests", "url": "https://www.rtings.com/vacuum", "art": "test"},
        warentest("Saugroboter"),
        {"titel": "Valetudo – Cloud-freie Firmware für Saugroboter", "url": "https://valetudo.cloud/", "art": "hersteller"},
        rd("RobotVacuums")
    ],
    "sicherheit": "aus_wissen",
    "neu_pruefen": "2027-01 (nach CES 2027 neue Roborock-/Dreame-Flaggschiffe; Modelle 2026 ggf. schon Nachfolger)"
})

# 7 ─ Akku-Staubsauger
K.append({
    "id": "akku-staubsauger",
    "name": "Akku-Staubsauger (Stielsauger)",
    "warum_wichtig": "Der Akku-Stielsauger hat bei vielen den Bodenstaubsauger ersetzt – Akku, Filter und Bürste entscheiden, ob er nach zwei Jahren noch Freude macht.",
    "gral": {
        "produkt": "Dyson V15 Detect Absolute",
        "hersteller": "Dyson (Großbritannien)",
        "preis_ca_eur": 500,
        "preis_hinweis": PH,
        "warum": "Bis 240 Air Watt Saugleistung, bis ca. 60 Minuten im Eco-Modus, wechselbarer Akku. Ein grüner Laser an der Softwalze macht feinen Staub auf Hartboden sichtbar; ein Piezo-Sensor zählt die angesaugten Partikel, zeigt ihre Größe im Display und regelt die Leistung automatisch. Komplett abgedichtetes Filtersystem mit HEPA-Filter.",
        "einzigartig": {
            "was_nur_er_kann": "Er zählt und misst die angesaugten Staubpartikel und zeigt live, wie viel und wie feiner Staub gerade aufgesaugt wird – das ist der „Staubsauger mit Funktion X“.",
            "gegenueber": "Dreame, Shark, Tineco und Samsung haben inzwischen Staublichter bzw. einfache Schmutzsensoren (z. B. Farbring), aber keine Partikelzählung nach Größe (aus_wissen).",
            "beleg": "Dyson-Herstellerangaben V15 Detect (Laser, Piezo-Sensor, 240 AW); Fachpresse- und RTINGS-Tests (aus_wissen)."
        },
        "links": [hs("Dyson Deutschland", "https://www.dyson.de/"), amz("Dyson V15 Detect Absolute")]
    },
    "preis_leistung": {
        "produkt": "Dreame R-Reihe (z. B. Dreame R20)",
        "preis_ca_eur": 200,
        "preis_hinweis": PH,
        "warum": "Wechselakku, Display, LED-Bodendüse und kräftiger Motor für einen Bruchteil des Dyson-Preises; in Vergleichen der Fachpresse häufig als Preis-Leistungs-Tipp genannt (aus_wissen, genaues Modell vor Kauf vergleichen).",
        "links": [hs("Dreame", "https://www.dreametech.com/"), amz("Dreame R20 Akkusauger")]
    },
    "geheimtipp": {
        "produkt": "Bosch Unlimited 7 / Unlimited 10 (ProAnimal)",
        "preis_ca_eur": 300,
        "preis_hinweis": PH,
        "warum": "Der Akku stammt aus dem 18-Volt-System „Power for ALL“: Derselbe Akku läuft in Bosch-Grün-Bohrschraubern, Heckenscheren und Rasentrimmern sowie in Geräten weiterer Marken der Allianz. Ein zweiter Akku ist günstig, und schwächelt der Akku nach Jahren, kauft man einfach einen Standard-Akku nach.",
        "worauf_die_leute_schwoeren": "Sinngemäß in deutschen Heimwerker-Foren: Wer sowieso Bosch Grün hat, nimmt den Unlimited – Akkus teilen spart Geld; Dyson-Fans finden ihn etwas schwächer. (aus_wissen)",
        "einzigartig": {
            "was_nur_er_kann": "Wechselakku, der auch in Heimwerker- und Gartengeräten mehrerer Marken läuft.",
            "gegenueber": "Dyson, Dreame, Shark und Samsung nutzen eigene Akkus, die nur in den Sauger passen (aus_wissen).",
            "beleg": "Bosch-Herstellerangaben (Power for ALL 18 V) – aus_wissen."
        },
        "links": [hs("Bosch Hausgeräte", "https://www.bosch-home.com/de/"), amz("Bosch Unlimited ProAnimal")]
    },
    "alternativen": [
        {"produkt": "Dyson V12 Detect Slim", "wofuer": "Laser und Partikelsensor in leichterem Gerät – gut für Wohnungen", "preis_ca_eur": 380},
        {"produkt": "Dyson Gen5detect", "wofuer": "Stärkster Dyson-Stielsauger, für große Häuser und Teppich", "preis_ca_eur": 650},
        {"produkt": "Samsung Bespoke Jet AI", "wofuer": "Mit Station, die den Behälter selbst entleert", "preis_ca_eur": 600}
    ],
    "worauf_achten": [
        "Wechselbarer Akku statt fest verbautem",
        "Anti-Verheddern-Bürste bei langen Haaren und Haustieren",
        "Abgedichtetes Filtersystem mit HEPA-Filter für Allergiker",
        "Gewicht in der Hand – über 3 kg wird Saugen über Kopf anstrengend",
        "Preis eines Ersatzakkus und Ersatzteilversorgung"
    ],
    "vermeiden": [
        "Fest verbaute Akkus – nach 3–4 Jahren wird der ganze Sauger zu Elektroschrott",
        "Billig-Geräte mit Fantasie-Angaben in Pascal – Air Watt oder Tests vergleichen",
        "Grau-Importe ohne deutsche Garantie (aus_wissen)",
        "Dauerhaft im Boost-Modus saugen – der Akku ist nach wenigen Minuten leer"
    ],
    "quellen": [
        {"titel": "Dyson Deutschland", "url": "https://www.dyson.de/", "art": "hersteller"},
        {"titel": "Bosch Hausgeräte", "url": "https://www.bosch-home.com/de/", "art": "hersteller"},
        {"titel": "RTINGS – Staubsauger-Tests", "url": "https://www.rtings.com/vacuum", "art": "test"},
        warentest("Akku-Staubsauger"),
        rd("VacuumCleaners")
    ],
    "sicherheit": "aus_wissen",
    "neu_pruefen": "2027-03 (Dyson-Nachfolger, z. B. neuere Piston-/Detect-Modelle; Warentest-Ergebnis prüfen)"
})

# 8 ─ Akkuschrauber
K.append({
    "id": "akkuschrauber",
    "name": "Akku-Bohrschrauber",
    "warum_wichtig": "Das meistbenutzte Elektrowerkzeug im Haushalt – und mit dem ersten Gerät legt man sich meist für Jahre auf ein Akku-System fest.",
    "gral": {
        "produkt": "Bosch Professional GSR 12V-35 FC (FlexiClick)",
        "hersteller": "Bosch Professional (Deutschland)",
        "preis_ca_eur": 300,
        "preis_hinweis": PH + "; Set mit 2 Akkus, Ladegerät und Aufsätzen",
        "warum": "Bürstenloser 12-Volt-Schrauber, kompakt und leicht, mit bis zu 35 Nm. Der Clou ist FlexiClick: Den Kopf tauscht man werkzeuglos – Bohrfutter, Bit-Halter, Winkelaufsatz und Exzenteraufsatz zum Schrauben direkt an der Wand. Ideal für Möbel, Schränke und Küchen.",
        "einzigartig": {
            "was_nur_er_kann": "Ein Gerät, vier Köpfe: werkzeugloser Wechsel zwischen Bohrfutter, Bit-Aufnahme, Winkel- und Exzenteraufsatz – damit kommt man in Schrankecken und an Kanten, wo normale Schrauber nicht hinpassen.",
            "gegenueber": "Makita DF333, Metabo PowerMaxx BS 12 sowie die Standard-Schrauber von DeWalt und Einhell haben einen festen Kopf, Winkelaufsätze gibt es nur als loses Zubehör. Vergleichbar ist nur Milwaukees M12 „Installation Driver“ (aus_wissen).",
            "beleg": "Bosch-Professional-Herstellerangaben zum FlexiClick-System; r/Tools-Lob für das Milwaukee-Pendant (aus_wissen)."
        },
        "links": [hs("Bosch Professional", "https://www.bosch-professional.com/de/de/"), amz("Bosch GSR 12V-35 FC")]
    },
    "preis_leistung": {
        "produkt": "Makita DDF485Z (18 V LXT, Solo)",
        "preis_ca_eur": 90,
        "preis_hinweis": PH + "; ohne Akku und Ladegerät",
        "warum": "Bürstenlos, zwei Gänge, rund 50 Nm, kompakt. Vor allem ist er der Einstieg ins Makita-18-V-System mit über 300 Geräten – vom Bohrhammer über den Rasenmäher bis zur Akku-Kaffeemaschine.",
        "links": [hs("Makita Deutschland", "https://www.makita.de/"), amz("Makita DDF485Z")]
    },
    "geheimtipp": {
        "produkt": "Parkside Performance Akku-Bohrschrauber 20 V (Lidl, X20V Team)",
        "preis_ca_eur": 100,
        "preis_hinweis": PH + "; Set mit Akku und Ladegerät, nur in Lidl-Aktionen bzw. online",
        "warum": "Für den Preis eines Makita-Solo-Geräts bekommt man bürstenlosen Motor, Akku und Ladegerät, dazu 3 Jahre Lidl-Garantie. Das X20V-Team-System umfasst inzwischen sehr viele Haus- und Gartengeräte.",
        "worauf_die_leute_schwoeren": "Sinngemäß in r/Heimwerker: Für Hobby und Wohnung reicht Parkside Performance völlig; wer täglich arbeitet, kauft Makita oder Bosch Blau. (aus_wissen)",
        "einzigartig": {
            "was_nur_er_kann": "Komplettset mit bürstenlosem Motor und Akku für ca. 100 € plus 3 Jahre Garantie beim Discounter.",
            "gegenueber": "Markenhersteller verkaufen in dieser Preisklasse meist nur das Solo-Gerät ohne Akku (aus_wissen).",
            "beleg": "Lidl-Aktionsangebote und Heimwerker-Tests (aus_wissen)."
        },
        "links": [hs("Lidl", "https://www.lidl.de/"), amz("Parkside Performance Akku Bohrschrauber 20V")]
    },
    "alternativen": [
        {"produkt": "Milwaukee M12 FDDXKIT (Installation Driver)", "wofuer": "Vier Wechselköpfe wie FlexiClick, Profi-Liga", "preis_ca_eur": 350},
        {"produkt": "Makita DTD153 (Schlagschrauber)", "wofuer": "Für lange Schrauben, Terrasse, Holzbau – schont das Handgelenk", "preis_ca_eur": 110},
        {"produkt": "Bosch AdvancedDrill 18 (Grün, Power for ALL)", "wofuer": "Wer den Akku auch für Sauger und Garten nutzen will", "preis_ca_eur": 100}
    ],
    "worauf_achten": [
        "Zuerst das Akku-System wählen (Makita LXT, Bosch Professional, Bosch Grün/Power for ALL, Metabo CAS, Einhell/Parkside) – danach laufen alle Geräte mit denselben Akkus",
        "Bürstenloser Motor (stärker, effizienter, langlebiger)",
        "Zwei Gänge und eine fein einstellbare Drehmomentkupplung für Möbel",
        "12 V für Möbel und Überkopf, 18 V für große Bohrungen in Holz und Metall",
        "Für Beton keinen Bohrschrauber nehmen, sondern einen Bohrhammer"
    ],
    "vermeiden": [
        "Billig-Sets mit „Koffer voller Bits“ und schwachem Akku",
        "Mehrere Akku-Systeme mischen – jedes braucht eigene Akkus und Ladegeräte",
        "Schlagbohrschrauber für Stahlbeton – das kann nur ein Bohrhammer (SDS-plus) richtig"
    ],
    "quellen": [
        {"titel": "Bosch Professional", "url": "https://www.bosch-professional.com/de/de/", "art": "hersteller"},
        {"titel": "Makita Deutschland", "url": "https://www.makita.de/", "art": "hersteller"},
        rd("Tools"), rd("Heimwerker")
    ],
    "sicherheit": "aus_wissen",
    "neu_pruefen": "2027-03 (Set-Preise und Lidl-Aktionen schwanken stark)"
})

# 9 ─ Bohrhammer
K.append({
    "id": "bohrhammer",
    "name": "Bohrmaschine / Bohrhammer (für Beton)",
    "warum_wichtig": "Wer in Betonwände dübelt, braucht einen Bohrhammer – die Schlagbohrmaschine quält sich, der Bohrhammer geht durch wie durch Butter.",
    "gral": {
        "produkt": "Bosch Professional GBH 2-28 F",
        "hersteller": "Bosch Professional (Deutschland)",
        "preis_ca_eur": 250,
        "preis_hinweis": PH,
        "warum": "880 W, 3,2 Joule Schlagenergie, SDS-plus. Mit dem Wechselfutter wird er in Sekunden zur normalen Bohrmaschine mit Schnellspannfutter für Holz und Metall. Vibration Control und KickBack Control (stoppt den Motor, wenn der Bohrer blockiert und sich das Gerät verdrehen will) schonen Handgelenk und Nerven.",
        "einzigartig": {
            "was_nur_er_kann": "Ersetzt Bohrhammer und Bohrmaschine: Wechselfutter plus elektronischer Rückschlagschutz in einem Kabelgerät.",
            "gegenueber": "Bohrhämmer ohne Wechselfutter (z. B. Bosch GBH 2-26 DRE, Makita HR2470) bohren nur mit SDS-plus, für Holz und Metall braucht es ein wackligeres Adapterfutter; einen Rückschlagschutz haben die meisten Hobbygeräte nicht (aus_wissen).",
            "beleg": "Bosch-Professional-Herstellerangaben (3,2 J, Wechselfutter, KickBack/Vibration Control) – aus_wissen."
        },
        "links": [hs("Bosch Professional", "https://www.bosch-professional.com/de/de/"), amz("Bosch GBH 2-28 F")]
    },
    "preis_leistung": {
        "produkt": "Makita HR2470",
        "preis_ca_eur": 120,
        "preis_hinweis": PH,
        "warum": "780 W, 2,4 Joule, SDS-plus, drei Funktionen (Bohren, Hammerbohren, Meißeln). Seit vielen Jahren gebaut und unter Handwerkern als fast unverwüstlich bekannt – für 6- bis 10-mm-Dübel in Beton mehr als genug.",
        "links": [hs("Makita Deutschland", "https://www.makita.de/"), amz("Makita HR2470")]
    },
    "geheimtipp": {
        "produkt": "Makita HR2652 (mit eingebauter Staubabsaugung)",
        "preis_ca_eur": 330,
        "preis_hinweis": PH,
        "warum": "Für etwas mehr als der Bosch bekommt man einen Bohrhammer mit eingebauter Absaugung und HEPA-Filter: Der Bohrstaub landet direkt im Behälter statt auf Boden und Sofa. Dazu die Makita-Antivibrationstechnik (AVT).",
        "worauf_die_leute_schwoeren": "Sinngemäß: In Mietwohnungen mit Betonwänden spart die eingebaute Absaugung mehr Zeit als jedes Joule; Makita-Kabelhämmer gelten als Dauerläufer. (aus_wissen)",
        "einzigartig": {
            "was_nur_er_kann": "Staubabsaugung mit HEPA-Filter direkt im Gerät – kein Staubsauger, kein Helfer, kein Bohrstaub in der Wohnung.",
            "gegenueber": "Bosch GBH 2-28 F, Makita HR2470 und die meisten Bohrhämmer saugen nur über einen separaten Aufsatz oder Staubsauger ab (aus_wissen).",
            "beleg": "Makita-Herstellerangaben HR2652 – aus_wissen."
        },
        "links": [hs("Makita Deutschland", "https://www.makita.de/"), amz("Makita HR2652")]
    },
    "alternativen": [
        {"produkt": "Makita DHR171 (18 V)", "wofuer": "Leichter Akku-Bohrhammer für alle, die schon Makita-Akkus haben", "preis_ca_eur": 150},
        {"produkt": "Bosch Professional GBH 18V-22", "wofuer": "Akku-Variante im Bosch-Blau-System", "preis_ca_eur": 200},
        {"produkt": "Parkside-Bohrhammer (Lidl-Aktion)", "wofuer": "Für ein paar Löcher im Jahr", "preis_ca_eur": 60}
    ],
    "worauf_achten": [
        "SDS-plus-Aufnahme und Schlagenergie ab ca. 2 Joule für Beton",
        "Wechselfutter, wenn das Gerät auch Holz und Metall bohren soll",
        "Rückschlagschutz (KickBack) und Antivibration",
        "Staubabsaugung (eingebaut oder als Aufsatz) für die Wohnung",
        "Kabel = unbegrenzte Laufzeit und günstiger; Akku nur, wenn das Akku-System schon da ist"
    ],
    "vermeiden": [
        "Schlagbohrmaschine für Stahlbeton – sie schlägt nur leicht mechanisch, Bohrer glühen, Löcher werden unrund",
        "Billige SDS-Bohrer ohne ordentlichen Hartmetallkopf",
        "Ohne Leitungssucher bohren – Strom- und Wasserleitungen"
    ],
    "quellen": [
        {"titel": "Bosch Professional", "url": "https://www.bosch-professional.com/de/de/", "art": "hersteller"},
        {"titel": "Makita Deutschland", "url": "https://www.makita.de/", "art": "hersteller"},
        rd("Heimwerker"), rd("Tools")
    ],
    "sicherheit": "aus_wissen",
    "neu_pruefen": "2027-06 (Modellpflege bei Bosch/Makita selten, Preise prüfen)"
})

# 10 ─ Matratze
K.append({
    "id": "matratze",
    "name": "Matratze",
    "warum_wichtig": "Man liegt ein Drittel seines Lebens darauf – und kaum ein Markt ist so voller Fantasie-Rabatte und selbst gemachter „Testsieger“-Siegel.",
    "gral": {
        "produkt": "bett1.de Bodyguard",
        "hersteller": "bett1.de (Deutschland)",
        "preis_ca_eur": 250,
        "preis_hinweis": PH + "; 90×200 cm, häufig Aktionspreise",
        "warum": "Wendematratze aus Schaum mit zwei unterschiedlich festen Liegeseiten (laut Hersteller): Man wählt die Härte durch Umdrehen, statt beim Kauf raten zu müssen. Wurde von Stiftung Warentest in früheren Tests gut bewertet und war dort Testsieger (aus_wissen, Testjahr prüfen); 100 Nächte Probeschlafen.",
        "einzigartig": {
            "was_nur_er_kann": "Zwei Härtegrade in einer Matratze – die Härte entscheidet man zu Hause durch Umdrehen.",
            "gegenueber": "Die meisten Online-Matratzen (z. B. Emma One) und IKEA-Schaummatratzen haben eine Liegehärte pro Matratze (aus_wissen).",
            "beleg": "bett1-Herstellerangaben; frühere Stiftung-Warentest-Ergebnisse (aus_wissen – test.de war in dieser Runde nicht abrufbar)."
        },
        "links": [hs("bett1.de", "https://www.bett1.de/"), amz("bett1 Bodyguard Matratze")]
    },
    "preis_leistung": {
        "produkt": "IKEA Valevåg (Taschenfederkern)",
        "preis_ca_eur": 200,
        "preis_hinweis": PH + "; 90×200 cm",
        "warum": "Taschenfederkern, gut belüftet und punktelastisch, dazu IKEAs 25 Jahre Garantie auf Matratzen und ein großzügiges Umtauschrecht (Bedingungen prüfen). Man kann sie vorher im Möbelhaus probeliegen.",
        "links": [hs("IKEA Deutschland", "https://www.ikea.com/de/de/"), amz("Taschenfederkernmatratze 90x200")]
    },
    "geheimtipp": {
        "produkt": "Kaltschaummatratze mit Raumgewicht 50 (z. B. Ravensberger Medimed)",
        "preis_ca_eur": 300,
        "preis_hinweis": PH + "; 90×200 cm",
        "warum": "Bei Schaum ist das Raumgewicht (kg/m³) der wichtigste Qualitätswert: Ab RG 50 behält Kaltschaum deutlich länger seine Form. Viele stark beworbene Marken nennen ihr Raumgewicht nicht oder liegen darunter – hier bekommt man für ähnliches Geld den dichteren Schaum.",
        "worauf_die_leute_schwoeren": "Sinngemäß in deutschen Foren: Testsieger-Werbung ignorieren, auf Raumgewicht und Probeschlafen achten. (aus_wissen)",
        "einzigartig": {
            "was_nur_er_kann": "Hohes Raumgewicht (50 kg/m³) zum Preis einer Massenmarkt-Matratze.",
            "gegenueber": "Beworbene Online-Matratzen geben das Raumgewicht oft nicht an oder liegen niedriger (aus_wissen).",
            "beleg": "Herstellerangaben im Handel; allgemeine Verbraucher-Empfehlung, aufs Raumgewicht zu achten (aus_wissen)."
        },
        "links": [amz("Ravensberger Medimed Kaltschaummatratze RG 50")]
    },
    "alternativen": [
        {"produkt": "Emma One / Emma Original", "wofuer": "Bequeme Online-Bestellung, 100 Nächte, fast immer reduziert", "preis_ca_eur": 300},
        {"produkt": "Tempur-Matratze", "wofuer": "Visko-Schaum für Fans des „Einsinkens“, teuer", "preis_ca_eur": 1200},
        {"produkt": "Taschenfederkern aus dem Fachhandel", "wofuer": "Wer vor Ort probeliegen und beraten werden will", "preis_ca_eur": null}
    ],
    "worauf_achten": [
        "Probeschlafen (mindestens 100 Nächte) mit kostenloser Rückgabe",
        "Raumgewicht bei Schaum (RG ≥ 40, besser 50) bzw. Qualität des Taschenfederkerns",
        "Liegehärte nach Gewicht und Schlafposition (Seitenschläfer brauchen Nachgiebigkeit an Schulter und Hüfte)",
        "Waschbarer Bezug (Allergiker)",
        "Passender Lattenrost (Kaltschaum mag flexible Leisten)"
    ],
    "vermeiden": [
        "Dauer-Rabatte wie „statt 1.299 € nur 299 €“ – erfundene Preise",
        "Eigene „Testsieger“-Siegel ohne Stiftung Warentest oder Öko-Test dahinter bzw. veraltete Testjahre",
        "Online-Matratze ohne Probezeit",
        "Zu harte Matratze für Seitenschläfer – der Arm schläft ein"
    ],
    "quellen": [
        {"titel": "bett1.de – Bodyguard", "url": "https://www.bett1.de/", "art": "hersteller"},
        {"titel": "IKEA Deutschland – Matratzen", "url": "https://www.ikea.com/de/de/", "art": "hersteller"},
        warentest("Matratzen"),
        rd("Mattress", "r/Mattress (US-lastig; Konsens aus Wissen, nicht live gelesen)")
    ],
    "sicherheit": "aus_wissen",
    "neu_pruefen": "2027-01 (aktuellen Stiftung-Warentest-Matratzentest prüfen – Testsieger wechseln jährlich)"
})

# 11 ─ Kopfkissen
K.append({
    "id": "kopfkissen",
    "name": "Kopfkissen",
    "warum_wichtig": "Das Kissen entscheidet über Nacken und Schultern – das passende hängt von Schlafposition und Schulterbreite ab, nicht vom Preis.",
    "gral": {
        "produkt": "Tempur Original (Nackenstützkissen)",
        "hersteller": "Tempur (Dänemark/USA)",
        "preis_ca_eur": 130,
        "preis_hinweis": PH,
        "warum": "Ergonomisch geformtes Nackenkissen aus viskoelastischem Tempur-Schaum: Es formt sich unter Körperwärme an, stützt die Halswirbelsäule und ist in mehreren Höhen passend zur Schulterbreite erhältlich. Viele mit Nackenschmerzen schwören darauf, andere finden es zu fest.",
        "einzigartig": {
            "was_nur_er_kann": "Das Original des Memory-Schaum-Nackenkissens, in Größen nach Schulterbreite – der Schaum geht auf eine NASA-Entwicklung zurück.",
            "gegenueber": "Günstige Memory-Schaum-Kissen gibt es meist nur in einer Einheitsgröße und mit weicherem, schneller ermüdendem Schaum (aus_wissen).",
            "beleg": "Tempur-Herstellerangaben (Größen, Material) – aus_wissen."
        },
        "links": [hs("Tempur Deutschland", "https://de.tempur.com/"), amz("Tempur Original Kissen")]
    },
    "preis_leistung": {
        "produkt": "IKEA Rumsmalva (ergonomisches Kissen)",
        "preis_ca_eur": 25,
        "preis_hinweis": PH,
        "warum": "Ergonomische Form mit Memory-Schaum für Seiten- und Rückenschläfer zum Bruchteil des Markenpreises; Bezug abnehmbar und waschbar.",
        "links": [hs("IKEA Deutschland", "https://www.ikea.com/de/de/"), amz("ergonomisches Kissen Memory Schaum")]
    },
    "geheimtipp": {
        "produkt": "Coop Home Goods Original Adjustable (höhenverstellbar)",
        "preis_ca_eur": 70,
        "preis_hinweis": PH,
        "warum": "Gefüllt mit Memory-Schaum-Flocken und Mikrofaser: Man nimmt Füllung heraus oder füllt nach, bis die Höhe genau passt. In US-Tests und in r/BuyItForLife oft empfohlen, in Deutschland über Amazon erhältlich.",
        "worauf_die_leute_schwoeren": "Sinngemäß: Das einzige Kissen, das man auf sich selbst einstellen kann – wer zwischen zu hoch und zu flach festhängt, ist damit endlich fertig. (aus_wissen)",
        "einzigartig": {
            "was_nur_er_kann": "Kissenhöhe fein selbst einstellen durch Entnehmen und Nachfüllen der Füllung.",
            "gegenueber": "Tempur und andere Formkissen haben eine feste Höhe; das Emma-Kissen lässt sich nur in Stufen über herausnehmbare Schichten anpassen (aus_wissen).",
            "beleg": "Herstellerangaben Coop Home Goods – aus_wissen."
        },
        "links": [hs("Coop Home Goods", "https://coophomegoods.com/"), amz("Coop Home Goods Original Adjustable Pillow")]
    },
    "alternativen": [
        {"produkt": "Emma Kissen", "wofuer": "Höhe in Stufen über herausnehmbare Schaumschichten", "preis_ca_eur": 70},
        {"produkt": "Daunen-/Federkissen 40×80 (RDS-zertifiziert)", "wofuer": "Für Bauchschläfer und Fans weicher Kissen", "preis_ca_eur": 60}
    ],
    "worauf_achten": [
        "Schlafposition: Seitenschläfer höheres, festes Kissen; Rückenschläfer mittel; Bauchschläfer flach",
        "Höhe passend zur Schulterbreite – verstellbare Kissen sind die sichere Wahl",
        "Waschbar bei 60 °C (Hausstauballergie)",
        "Rückgabe- oder Probeschlafrecht",
        "Format 40×80 statt 80×80: weniger Masse unter den Schultern"
    ],
    "vermeiden": [
        "Nackenkissen in falscher Größe – dann schlimmer als ein normales Kissen",
        "Memory-Schaum mit starkem Chemiegeruch – vorher auslüften, auf Prüfsiegel (z. B. Oeko-Tex) achten",
        "Kissen jahrelang nicht ersetzen (Richtwert alle 2–4 Jahre)"
    ],
    "quellen": [
        {"titel": "Tempur Deutschland", "url": "https://de.tempur.com/", "art": "hersteller"},
        {"titel": "Coop Home Goods", "url": "https://coophomegoods.com/", "art": "hersteller"},
        warentest("Kopfkissen"),
        rd("BuyItForLife")
    ],
    "sicherheit": "aus_wissen",
    "neu_pruefen": "2027-01 (Warentest-/Öko-Test-Kissentests prüfen)"
})

# 12 ─ Elektrische Zahnbürste
K.append({
    "id": "elektrische-zahnbuerste",
    "name": "Elektrische Zahnbürste",
    "warum_wichtig": "Zweimal täglich, ein Leben lang – elektrische Bürsten entfernen nachweislich mehr Belag als Handbürsten, die teuren Extras braucht aber kaum jemand.",
    "gral": {
        "produkt": "Oral-B iO Series 9",
        "hersteller": "Oral-B / Procter & Gamble (USA)",
        "preis_ca_eur": 200,
        "preis_hinweis": PH,
        "warum": "Magnetischer Antrieb mit Mikrovibrationen: leiser und sanfter als die alten Oral-B, aber mit der rotierend-oszillierenden Technik, die in Studien leicht vorn liegt. Die Andruckkontrolle leuchtet grün bei richtigem und rot bei zu starkem Druck; Sensoren erkennen, welche Zahnflächen man vergessen hat. Farbdisplay, mehrere Putzmodi, Reise-Ladeetui.",
        "einzigartig": {
            "was_nur_er_kann": "Rotierend-oszillierende Putztechnik mit Magnetantrieb, zweifarbiger Andruckanzeige (grün = richtig, rot = zu fest) und 3D-Positionserkennung in einem Gerät.",
            "gegenueber": "Philips Sonicare und andere Schallzahnbürsten schwingen seitlich; in der Cochrane-Übersicht schnitten rotierend-oszillierende Bürsten leicht besser ab, der klinische Unterschied ist aber klein (aus_wissen).",
            "beleg": "Oral-B-Herstellerangaben iO-Reihe; Cochrane-Übersichtsarbeiten zu elektrischen Zahnbürsten (aus_wissen)."
        },
        "links": [hs("Oral-B Deutschland", "https://www.oralb.de/"), amz("Oral-B iO Series 9")]
    },
    "preis_leistung": {
        "produkt": "Oral-B Pro 3 3000",
        "preis_ca_eur": 45,
        "preis_hinweis": PH,
        "warum": "Dieselbe rotierend-oszillierende Technik, 360°-Andruckkontrolle per Leuchtring, Zwei-Minuten-Timer mit 30-Sekunden-Signal, drei Modi. Für die Putzleistung zählen Technik und Bürstenkopf, nicht App und Display.",
        "links": [hs("Oral-B Deutschland", "https://www.oralb.de/"), amz("Oral-B Pro 3 3000")]
    },
    "geheimtipp": {
        "produkt": "Oral-B iO Series 2",
        "preis_ca_eur": 40,
        "preis_hinweis": PH_BELEGT + " (39,99 € bei Amazon, Prime)",
        "warum": "Zum Preis einer Pro 3 bekommt man den neuen iO-Magnetantrieb – spürbar leiser und sanfter, mit Andruckkontrolle und Timer. Nachteil: iO-Aufsteckbürsten kosten mehr als die klassischen.",
        "worauf_die_leute_schwoeren": "Sinngemäß in r/Dentistry: Die Bürste ist zweitrangig – zwei Minuten, richtige Technik, dazu Zahnseide oder Interdentalbürsten. Eine einfache Oral-B oder Sonicare reicht. (aus_wissen)",
        "einzigartig": {
            "was_nur_er_kann": "Den iO-Magnetantrieb mit Mikrovibrationen gibt es hier im 40-€-Gerät.",
            "gegenueber": "Pro 1, Pro 3 und andere Einsteiger-Modelle haben den klassischen, lauteren Getriebe-Antrieb (aus_wissen).",
            "beleg": "mydealz-Deal vom 31.10.2026 (39,99 € bei Amazon); Oral-B-Herstellerangaben zur iO-Reihe."
        },
        "links": [hs("Oral-B Deutschland", "https://www.oralb.de/"), amz("Oral-B iO Series 2")]
    },
    "alternativen": [
        {"produkt": "Philips Sonicare 3100", "wofuer": "Schall-Alternative für alle, die das Rotieren nicht mögen", "preis_ca_eur": 40},
        {"produkt": "Philips Sonicare DiamondClean 9000", "wofuer": "Schall-Oberklasse mit Glas-Ladebecher", "preis_ca_eur": 150},
        {"produkt": "Munddusche (z. B. Waterpik)", "wofuer": "Ergänzung für Zahnzwischenräume, Zahnspangen, Implantate", "preis_ca_eur": 60}
    ],
    "worauf_achten": [
        "Andruckkontrolle – die wichtigste Funktion gegen Zahnfleischschäden",
        "Timer mit 30-Sekunden-Takt",
        "Kosten der Aufsteckbürsten pro Jahr (alle 3 Monate wechseln; iO-Köpfe sind teurer)",
        "Akkulaufzeit und Reise-Ladegerät",
        "Technik nach Gefühl wählen: rotierend-oszillierend (Oral-B) oder Schall (Philips)"
    ],
    "vermeiden": [
        "Teure Topmodelle nur wegen App und Display kaufen",
        "Gefälschte Ersatzbürsten von Marktplatz-Händlern",
        "Zu fest drücken und schrubben wie mit der Handbürste"
    ],
    "quellen": [
        {"titel": "mydealz: Oral-B iO Series 2 für 39,99 € (31.10.2026)", "url": "https://www.mydealz.de/deals/prime-oral-b-io-series-2-ink-reise-etui-night-black-2862200", "art": "presse"},
        {"titel": "Oral-B Deutschland", "url": "https://www.oralb.de/", "art": "hersteller"},
        {"titel": "Cochrane-Review: Powered versus manual toothbrushing for oral health (2014)", "url": "https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD002281.pub3/full", "art": "test"},
        warentest("Elektrische Zahnbürsten"),
        rd("Dentistry")
    ],
    "sicherheit": "teilweise",
    "neu_pruefen": "2027-03 (Warentest-Ergebnis und Oral-B-/Philips-Nachfolger prüfen)"
})

# 13 ─ Rasierer
K.append({
    "id": "rasierer",
    "name": "Elektrorasierer",
    "warum_wichtig": "Die tägliche Rasur entscheidet über Hautreizung oder Wohlgefühl – und Rasierer unterscheiden sich stärker, als ihre Werbung vermuten lässt.",
    "gral": {
        "produkt": "Braun Series 9 Pro (aktuelle Generation)",
        "hersteller": "Braun (Deutschland, Procter & Gamble)",
        "preis_ca_eur": 300,
        "preis_hinweis": PH_BELEGT + " (299,99 € bei Amazon)",
        "warum": "Folienrasierer mit 5+1 synchron arbeitenden Schneidelementen und einem um 40° beweglichen Scherkopf für Kinn und Hals. Ultradünne Präzisionsklingen und ein Sensor (Pro-SensoAdapt) passen die Leistung an die Bartdichte an. Gilt in Tests und Foren als gründlichster Elektrorasierer, vor allem bei dichtem Bart.",
        "einzigartig": {
            "was_nur_er_kann": "Die meisten Schneidelemente im Scherkopf (5+1) kombiniert mit Brauns Schall-Mikrovibrationen – dadurch nahe an der Nassrasur, auch bei dichtem Bart.",
            "gegenueber": "Panasonic (fünf Klingen, Linearmotor) und Philips (Rotationsköpfe) nutzen andere Systeme; die Schalltechnik hat nur Braun (aus_wissen).",
            "beleg": "Herstellertext im mydealz-Deal vom 31.10.2026 (5+1 Elemente, 40°-Kopf, Pro-SensoAdapt, 299,99 €); Fachtests (aus_wissen)."
        },
        "links": [hs("Braun Deutschland", "https://de.braun.com/"), amz("Braun Series 9 Pro")]
    },
    "preis_leistung": {
        "produkt": "Philips OneBlade Pro 360 (QP6542/15)",
        "preis_ca_eur": 40,
        "preis_hinweis": PH_BELEGT + " (39 € Abholpreis bei MediaMarkt)",
        "warum": "Kein klassischer Rasierer, sondern ein Mix aus Trimmer und Rasierer: kürzt, formt Konturen und rasiert. Die bewegliche 360°-Klinge reizt kaum, auch an Hals und Kinn. Ideal für Drei-Tage-Bart und empfindliche Haut, rasiert aber nicht so glatt wie ein Folienrasierer.",
        "links": [hs("Philips Deutschland", "https://www.philips.de/"), amz("Philips OneBlade Pro 360")]
    },
    "geheimtipp": {
        "produkt": "Panasonic Arc5 (z. B. ES-LV9)",
        "preis_ca_eur": 170,
        "preis_hinweis": PH,
        "warum": "Für gut die Hälfte des Braun-9-Preises: Linearmotor mit 14.000 Hüben pro Minute (laut Panasonic der schnellste), fünf Klingen und ein Bartdichtesensor. Viele berichten, er sei ähnlich gründlich wie die Series 9 und schneller fertig.",
        "worauf_die_leute_schwoeren": "Sinngemäß in Rasierforen: Panasonic ist der unterschätzte Rasierer – gleiche Liga wie Braun 9 für viel weniger Geld, aber Ersatzfolien sind teurer und in Deutschland schwerer zu bekommen. (aus_wissen)",
        "einzigartig": {
            "was_nur_er_kann": "Linearmotor mit 14.000 Hüben pro Minute – schneidet mehr Haare pro Zug, besonders beim kurzen Tagesbart.",
            "gegenueber": "Braun und Philips arbeiten mit anderem Antrieb und niedrigerer Schnittfrequenz (aus_wissen).",
            "beleg": "Panasonic-Herstellerangaben (Linearmotor 14.000/min) – aus_wissen."
        },
        "links": [hs("Panasonic Deutschland", "https://www.panasonic.com/de/"), amz("Panasonic Arc5 Rasierer")]
    },
    "alternativen": [
        {"produkt": "Philips i9000 Prestige Ultra (XP9406)", "wofuer": "Rotations-Oberklasse mit Druck- und Bewegungssensor, nass und trocken; im Deal 304,98 € statt 471,40 € Vergleichspreis (mydealz, 31.10.2026)", "preis_ca_eur": 305},
        {"produkt": "Braun Series 7 (360 Flex)", "wofuer": "Solider Mittelweg, oft unter 150 €", "preis_ca_eur": 130},
        {"produkt": "Henson AL13 (Rasierhobel)", "wofuer": "Nassrasur mit sehr geringem Klingenüberstand – kaum Schnitte, Klingen kosten Cent", "preis_ca_eur": 100},
        {"produkt": "Merkur 34C (Rasierhobel)", "wofuer": "Nassrasur-Klassiker aus Solingen", "preis_ca_eur": 40}
    ],
    "worauf_achten": [
        "System: Folie (Braun, Panasonic) für glatte Rasur und Hals; Rotation (Philips) für sanftes Hautgefühl; OneBlade für Stoppelbart",
        "Kosten für den Ersatz-Scherkopf (alle 12–18 Monate, oft 30–60 €)",
        "Reinigungsstation nur, wenn man die Kartuschen-Folgekosten akzeptiert",
        "Nass- und Trockenrasur (mit Schaum für empfindliche Haut)",
        "Akkulaufzeit und Ladeart"
    ],
    "vermeiden": [
        "Topmodelle zur UVP – im Handel oft 30–40 % billiger (Beispiel i9000: 305 € statt 471 € Vergleichspreis)",
        "Jahrelang mit alter Scherfolie rasieren – rasiert schlechter und reizt die Haut",
        "Billig-Ersatzscherköpfe und Fälschungen"
    ],
    "quellen": [
        {"titel": "mydealz: Braun Series 9 Pro für 299,99 € (31.10.2026)", "url": "https://www.mydealz.de/deals/braun-rasierer-herren-elektrisch-series-9-pro-2862252", "art": "presse"},
        {"titel": "mydealz: Philips OneBlade Pro 360 für 39 € (31.10.2026)", "url": "https://www.mydealz.de/deals/philips-oneblade-pro-360-qp654215-facebody-barttrimmer-2861578", "art": "presse"},
        {"titel": "mydealz: Philips i9000 Prestige Ultra für 304,98 € (31.10.2026)", "url": "https://www.mydealz.de/deals/philips-i9000-prestige-ultra-daynight-xp940679-inkl-reinigungsstation-massageaufsatz-fur-30498-eur-pvg-47140-eur-2862251", "art": "presse"},
        {"titel": "Braun Deutschland", "url": "https://de.braun.com/", "art": "hersteller"},
        {"titel": "Panasonic Deutschland", "url": "https://www.panasonic.com/de/", "art": "hersteller"},
        rd("wicked_edge")
    ],
    "sicherheit": "teilweise",
    "neu_pruefen": "2027-03 (Panasonic-Nachfolger, Warentest-Rasierertest prüfen)"
})

D = {
    "bereich": "Werkzeug, EDC und Haushalt",
    "stand": "Nov 2026",
    "hinweise": [
        "Preise sind ca.-Werte, Stand Nov 2026. Nur vier Preise sind durch einen mydealz-Feed vom 31.10.2026 belegt (Oral-B iO 2, Braun Series 9 Pro, Philips OneBlade Pro 360, Philips i9000); alle anderen sind Schätzwerte aus Wissen (Mitte 2026).",
        "Recherche-Lage dieser Runde: Das gemeinsame Websuche-Budget war aufgebraucht, und test.de ist im Netz dieser Sitzung gesperrt. Inhalte stammen daher überwiegend aus Wissen (sicherheit: aus_wissen/teilweise); Reddit-Threads wurden nicht live gelesen – „worauf_die_leute_schwoeren“ gibt den Konsens sinngemäß wieder.",
        "Zuerst neu prüfen: Saugroboter und Akku-Staubsauger (schnelle Modellwechsel), Matratze (Warentest-Testsieger), Einhandmesser-/Waffenrecht.",
        "Recht: In Deutschland dürfen Einhandmesser (einhändig feststellbare Klinge) und feststehende Messer über 12 cm nur mit berechtigtem Interesse geführt werden (§ 42a WaffG); seit Ende 2024 gelten zusätzliche Messerverbote, z. B. bei Veranstaltungen.",
        "Links ohne Affiliate: Herstellerseite und Amazon.de-Suche.",
        "Bilder weggelassen: keine frei lizenzierten Wikimedia-Bilder mit geprüftem Urheber/Lizenz."
    ],
    "kategorien": K
}

os.makedirs(os.path.dirname(ZIEL), exist_ok=True)
with open(ZIEL, "w", encoding="utf-8") as f:
    json.dump(D, f, ensure_ascii=False, indent=1)
print(ZIEL, len(K))
