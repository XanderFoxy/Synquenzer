#!/usr/bin/env python3
# Baut buecher-kiosk.json aus den Rohfunden (funde.md). Nur belegte Angaben; Unsicheres markiert.
import json, urllib.parse as up

ZIEL = "/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/umdieecke/daten/buecher-kiosk.json"

def links(q):
    qp = up.quote_plus(q)
    qd = "-".join(q.lower().replace("&", " ").replace(",", " ").split())
    return [
        {"seite": "booklooker", "url": "https://www.booklooker.de/B%C3%BCcher/Angebote/titel=" + qp},
        {"seite": "ZVAB", "url": "https://www.zvab.com/servlet/SearchResults?kn=" + qp},
        {"seite": "Kleinanzeigen (ehem. eBay Kleinanzeigen)", "url": "https://www.kleinanzeigen.de/s-" + up.quote(qd) + "/k0"},
        {"seite": "Medimops", "url": "https://www.medimops.de/produkte-C0/?fcIsSearch=1&searchparam=" + qp},
    ]

WP_SB = {"titel": "Wikipedia: Das Schlaue Buch", "url": "https://de.wikipedia.org/wiki/Das_Schlaue_Buch"}
WP_MM = {"titel": "Wikipedia: Micky Maus (Zeitschrift), Abschnitt Sammelkarten", "url": "https://de.wikipedia.org/wiki/Micky_Maus_(Zeitschrift)#Sammelkarten"}
DDB_TTT = {"titel": "Deutsche Digitale Bibliothek / DNB: Schlaue Tips und Tricks mit Tick, Trick & Track, Bd. 3", "url": "https://www.deutsche-digitale-bibliothek.de/item/5YY6WGFS3LP6HX4IIJOQIR34WUXEI2ER"}

kandidaten = [
  {
    "reihe": "Micky-Maus-Magazin: Sammelreihe „Das schlaue Buch“ (Sammelkarten mit Sammelordner)",
    "einzeltitel_beispiele": [
      "„Das schlaue Buch“ (1. Serie, Hefte 27/1994–24/1996)",
      "„Das schlaue Buch – Survival“ (2. Serie, Hefte 24/1997–5/1998, eigener Sammelordner als Beilage)",
      "„Detektive – Das Handbuch“ (Hefte 12–23/1998)",
      "„Das schlaue Buch 2000“ (3. Serie, Hefte 12–28/2000, Ausschneideseiten)",
      "„Das neue schlaue Buch“ (4. Serie, Hefte 18/2001–31/2001, Karteikarten für Sammelordner)"
    ],
    "verlag": "Egmont Ehapa (Micky-Maus-Magazin)",
    "jahre": "1994–2001",
    "vertrieb": "Kiosk / Zeitschriftenhandel (Beilage zur wöchentlichen Micky Maus), Sammelreihe mit Ordner",
    "illustrationsstil": "Nicht belegt. Zu erwarten sind Disney-Comicfiguren (Tick, Trick und Track) plus Sachzeichnungen – bitte am Fundstück prüfen. Format: Karten ca. 8,5 × 11,5 cm.",
    "inhalt": "Sammelkarten im Stil des Schlauen Buchs vom Fähnlein Fieselschweif: Wissen und Tipps zu verschiedenen Themen; die 2. Serie ausschließlich zum Thema Survival, begleitet von Artikeln im Heft.",
    "passt_zu_xander": {
      "punkte": 72,
      "kiosk": "Ja – lag dem Micky-Maus-Heft am Kiosk bei.",
      "reihe": "Ja – vier Serien über sieben Jahre, mit Sammelordner.",
      "piktogramm_figuren": "Unklar – der Stil ist nicht belegt.",
      "anleitungen": "Ja, zumindest in der Survival-Serie (wie man draußen zurechtkommt).",
      "erste_hilfe": "Nicht belegt, bei einer Survival-Serie aber naheliegend.",
      "tausend": "Nein – kein „1000“ im Titel.",
      "abzug": "Es waren Karten im Ordner, keine richtigen Bücher. Dafür ist der Bezug zum Fähnlein Fieselschweif direkt, und die Zeit passt genau zu Bim Bam Bino."
    },
    "isbn_beispiele": [],
    "gebraucht_suchlinks": links("Micky Maus schlaue Buch Sammelordner"),
    "bild_hinweis": "Kleinanzeigen- oder eBay-Suche nach „Micky Maus schlaue Buch Sammelordner“ zeigt Fotos von Ordnern und Karten (nicht kopieren, nur ansehen): https://www.kleinanzeigen.de/s-micky-maus-schlaue-buch-sammelordner/k0",
    "quellen": [WP_MM, WP_SB]
  },
  {
    "reihe": "„Schlaue Tips und Tricks mit Tick, Trick & Track“ (mehrbändig)",
    "einzeltitel_beispiele": [
      "Schlaue Tips und Tricks mit Tick, Trick & Track, Bd. 3 (1998, 156 S., zahlreiche Illustrationen)",
      "Bd. 1 und Bd. 2: dass es sie gibt, folgt aus der Bandzählung; Titel und Jahr sind nicht belegt"
    ],
    "verlag": "Egmont Schneider, München (Illustration: Fernando Güell, Übersetzung: Gudrun Smed-Puknatis)",
    "jahre": "Bd. 3: 1998; die anderen Bände nicht belegt (vermutlich um 1997/98)",
    "vertrieb": "Buchhandel (Kinderbuchverlag). Kiosk nicht belegt.",
    "illustrationsstil": "Comic (Disney-Enten; der Illustrator zeichnet Disney-Figuren). „Zahlreiche Illustrationen“ laut Katalog; ob farbig, ist nicht belegt.",
    "inhalt": "Tipps und Tricks, präsentiert von Tick, Trick und Track – also ein echtes Buch im Sinne des Schlauen Buchs. Die genauen Themen sind nicht geprüft.",
    "passt_zu_xander": {
      "punkte": 70,
      "kiosk": "Nicht belegt (eher Buchhandel oder Kaufhaus).",
      "reihe": "Ja – mindestens drei Bände.",
      "piktogramm_figuren": "Eher Comic-Enten als Piktogramm-Menschen.",
      "anleitungen": "Ja – „Tips und Tricks“.",
      "erste_hilfe": "Nicht belegt.",
      "tausend": "Nein.",
      "abzug": "Passt sehr gut zum Fähnlein-Fieselschweif-Gefühl und zur Zeit. Am Kiosk gab es das Buch aber eher nicht."
    },
    "isbn_beispiele": ["978-3-505-10782-5 (Bd. 3)"],
    "gebraucht_suchlinks": links("Schlaue Tips und Tricks mit Tick Trick Track"),
    "bild_hinweis": "Cover über die ISBN suchen, z. B. https://www.zvab.com/servlet/SearchResults?kn=9783505107825",
    "quellen": [DDB_TTT]
  },
  {
    "reihe": "Worst-Case-Szenario / „Worst-Case Scenario Survival Handbook“-Reihe",
    "einzeltitel_beispiele": [
      "Deutsche Erstausgabe bei Ullstein 2000 (181 S., illustriert; genauer Titel nicht belegt)",
      "Das Worst-Case-Szenario-Survival-Handbuch: Überleben in Extremsituationen (Neuausgabe 2020, 272 S.)",
      "Originalreihe (USA): u. a. Travel, Dating & Sex, Book of Survival Questions, Ausgaben für Kinder"
    ],
    "verlag": "Deutsch: Ullstein (2000, Taschenbuch 2002), arsEdition (2020). Original: Chronicle Books (1999), später Quirk Books",
    "jahre": "1999 (Original), 2000 (deutsch)",
    "vertrieb": "Buchhandel / Taschenbuch. Kiosk nicht belegt.",
    "illustrationsstil": "Schlichte einfarbige Strichzeichnungen von Brenda Brown: schematische Menschen, die Schritt für Schritt zeigen, was zu tun ist – ähnlich wie die Sicherheitskarte im Flugzeug. „Piktogrammartig“ ist eine Einschätzung; bitte am Cover prüfen.",
    "inhalt": "Nummerierte Anleitungen für Notfälle und Extremsituationen, etwa wie man aus Treibsand herauskommt oder eine Tür aufbricht. Weltweit über 10 Millionen verkaufte Bücher und viele Folgebände.",
    "passt_zu_xander": {
      "punkte": 60,
      "kiosk": "Nein – Buchhandel.",
      "reihe": "Ja – in den USA eine große Reihe; auf Deutsch sind nur wenige Bände belegt.",
      "piktogramm_figuren": "Ja – am nächsten an den „vektorisierten Menschen“, die Xander beschreibt.",
      "anleitungen": "Ja – Schritt für Schritt.",
      "erste_hilfe": "Teilweise – Notfall- und Rettungsthemen.",
      "tausend": "Nein.",
      "abzug": "Für Erwachsene geschrieben und erst ab 2000 auf Deutsch, also eher Jugend als Kindheit."
    },
    "isbn_beispiele": ["3-548-36256-7 / 978-3-548-36256-4 (Ullstein 2000)", "978-3-8458-3334-7 (arsEdition 2020)", "978-0-8118-2555-9 (Original, Chronicle Books)"],
    "gebraucht_suchlinks": links("Worst-Case-Szenario Survival-Handbuch"),
    "bild_hinweis": "Cover und Beispielseiten: https://www.ebay.de/p/7042134240",
    "quellen": [
      {"titel": "Wikipedia (en): Worst-Case Scenario series", "url": "https://en.wikipedia.org/wiki/Worst-Case_Scenario_series"},
      {"titel": "LovelyBooks: David Borgenicht (deutscher Titel, ISBN 2020)", "url": "https://www.lovelybooks.de/autor/David-Borgenicht/"},
      {"titel": "eBay-Produktseite arsEdition 2020", "url": "https://www.ebay.de/p/7042134240"}
    ]
  },
  {
    "reihe": "Unipart-Verlag: „Schlaue Bücher“-Nachahmer (um 1990)",
    "einzeltitel_beispiele": ["Das geheime Buch für drinnen und draußen"],
    "verlag": "Unipart-Verlag",
    "jahre": "um 1990",
    "vertrieb": "Nicht belegt (Buchhandel oder Kaufhaus).",
    "illustrationsstil": "Comic-Darstellungen (laut Wikipedia); Genaueres ist nicht belegt.",
    "inhalt": "Laut Wikipedia orientiert am Schlauen Buch: Survival-Tipps, kompaktes Allgemeinwissen, Comics.",
    "passt_zu_xander": {
      "punkte": 58,
      "kiosk": "Nicht belegt.",
      "reihe": "Wikipedia spricht von „verschiedenen Publikationen“; einzelne Titel außer dem genannten sind nicht belegt.",
      "piktogramm_figuren": "Comic – möglich.",
      "anleitungen": "Ja – Survival-Tipps.",
      "erste_hilfe": "Nicht belegt.",
      "tausend": "Nein.",
      "abzug": "Bezieht sich direkt aufs Schlaue Buch, ist aber im Netz kaum dokumentiert. Am besten über die ISBN suchen."
    },
    "isbn_beispiele": ["978-3-8122-3173-2 (Das geheime Buch für drinnen und draußen, ISBN laut Wikipedia)"],
    "gebraucht_suchlinks": links("Das geheime Buch für drinnen und draußen"),
    "bild_hinweis": "Kein Coverbild online gefunden; per ISBN bei ZVAB oder booklooker suchen: https://www.zvab.com/servlet/SearchResults?kn=9783812231732",
    "quellen": [WP_SB]
  },
  {
    "reihe": "Loewe-„1000“-Bücher: Tricks, Rätsel, Langeweile-Killer",
    "einzeltitel_beispiele": [
      "Das Buch der 1000 Tricks und Rätsel (Nikolaus Lenz, 349 S.)",
      "Trickkiste: 1000 Langeweile-Killer-Tips (251 S., Ravensburger-Ausgabe in Lizenz von Loewe, Bindlach)"
    ],
    "verlag": "Loewe, Bindlach (Lizenzausgabe bei Ravensburger)",
    "jahre": "Nicht belegt (die Schreibweise „Tips“ ist alte Rechtschreibung, also vermutlich vor etwa 2000)",
    "vertrieb": "Buchhandel. Kiosk nicht belegt.",
    "illustrationsstil": "Nicht belegt.",
    "inhalt": "Kinder-Sachbücher mit Tricks, Rätseln und Beschäftigungsideen.",
    "passt_zu_xander": {
      "punkte": 45,
      "kiosk": "Nicht belegt.",
      "reihe": "Zwei Titel, die ähnlich heißen – eine feste Reihe ist nicht belegt.",
      "piktogramm_figuren": "Unbekannt.",
      "anleitungen": "Teilweise – Tricks und Beschäftigung.",
      "erste_hilfe": "Eher nein.",
      "tausend": "Ja – „1000“ steht im Titel.",
      "abzug": "Passt zur Erinnerung an „1000 Tricks“, aber kaum zu Erster Hilfe oder zum Zurechtkommen im Leben."
    },
    "isbn_beispiele": ["978-3-7855-2749-8 (Das Buch der 1000 Tricks und Rätsel)", "978-3-473-51819-7 (Trickkiste)"],
    "gebraucht_suchlinks": links("Buch der 1000 Tricks und Rätsel"),
    "bild_hinweis": "Cover: https://www.ebay.de/p/1506190108",
    "quellen": [
      {"titel": "Deutsche Digitale Bibliothek: Trickkiste – 1000 Langeweile-Killer-Tips", "url": "https://www.deutsche-digitale-bibliothek.de/item/JOFLJLV6DSZOU7TKZHIGK65EVY6SC3Q7"},
      {"titel": "eBay-Produktseite: Das Buch der 1000 Tricks und Rätsel", "url": "https://www.ebay.de/p/1506190108"}
    ]
  },
  {
    "reihe": "Yps (Heft mit Gimmick)",
    "einzeltitel_beispiele": [
      "Jährlich wiederkehrende Abenteuer-Serie (meist mit Abenteuer-Zelt)",
      "Detektiv- und Agenten-Reihen mit Ausrüstung",
      "Gimmicks wie Überlebensausrüstung, Urzeitkrebse, Solarzeppelin, Zaubertricks"
    ],
    "verlag": "Gruner + Jahr, ab 1999 Egmont Ehapa",
    "jahre": "1975–2000 wöchentlich (Neuauflage für Erwachsene 2012–2017)",
    "vertrieb": "Kiosk (Heft)",
    "illustrationsstil": "Comic, farbig; dazu Bastelbögen und Sachseiten",
    "inhalt": "Comics, Bastelbögen, Hintergrundwissen zum Gimmick, Abenteuer-, Detektiv- und Agentenausrüstung.",
    "passt_zu_xander": {
      "punkte": 40,
      "kiosk": "Ja.",
      "reihe": "Ja – Heftreihe.",
      "piktogramm_figuren": "Nein – klassische Comics.",
      "anleitungen": "Teilweise – Gimmick-Anleitungen und Basteln.",
      "erste_hilfe": "Nicht belegt.",
      "tausend": "Nein.",
      "abzug": "Hefte, keine Bücher. Es geht mehr um Spielzeug als um Lebens-Anleitungen."
    },
    "isbn_beispiele": [],
    "gebraucht_suchlinks": links("Yps Heft Abenteuer"),
    "bild_hinweis": "Cover-Übersicht auf der Fanseite: https://www.ypsfanpage.de",
    "quellen": [{"titel": "Wikipedia: Yps", "url": "https://de.wikipedia.org/wiki/Yps"}]
  },
  {
    "reihe": "Dangerous Book for Boys (deutsch)",
    "einzeltitel_beispiele": ["Dangerous Book for Boys – Das einzig wahre Handbuch für Väter und ihre Söhne"],
    "verlag": "cbj (Random House), Original HarperCollins UK; Autoren Conn und Hal Iggulden",
    "jahre": "2007 (dt. Erstausgabe), Taschenbuch 2009",
    "vertrieb": "Buchhandel",
    "illustrationsstil": "Strichzeichnungen im Retro-Stil (Einschätzung; bitte am Cover prüfen)",
    "inhalt": "Anleitungen und Wissen für Jungen, etwa Knoten und Basteln draußen. Die genauen Kapitel sind hier nicht geprüft.",
    "passt_zu_xander": {
      "punkte": 35,
      "kiosk": "Nein.",
      "reihe": "Ein Einzelband, dazu ähnliche Folgebücher.",
      "piktogramm_figuren": "Eher nein.",
      "anleitungen": "Ja.",
      "erste_hilfe": "Nicht geprüft.",
      "tausend": "Nein.",
      "abzug": "Erschien erst 2007 und ist ein einzelnes dickes Buch, keine Kiosk-Reihe."
    },
    "isbn_beispiele": ["978-3-570-13361-3 (cbj 2007)", "978-3-570-22046-7 (cbj Taschenbuch 2009)"],
    "gebraucht_suchlinks": links("Dangerous Book for Boys einzig wahre Handbuch"),
    "bild_hinweis": "Cover beim Verlag: https://www.penguin.de/buecher/conn-iggulden-dangerous-book-for-boys/buch/9783570133613",
    "quellen": [{"titel": "Penguin Random House: Dangerous Book for Boys (cbj)", "url": "https://www.penguin.de/buecher/conn-iggulden-dangerous-book-for-boys/buch/9783570133613"}]
  },
  {
    "reihe": "Il Manuale delle Giovani Marmotte (das „echte“ Schlaue Buch aus Italien)",
    "einzeltitel_beispiele": ["Manuale delle Giovani Marmotte (7 Bände, 1969–1974)"],
    "verlag": "Mondadori (Italien); in mehrere Sprachen übersetzt",
    "jahre": "1969–1974",
    "vertrieb": "Buchhandel (Italien). Eine deutsche Ausgabe ist nicht belegt.",
    "illustrationsstil": "Disney-Comiczeichnungen (Genaueres nicht belegt)",
    "inhalt": "Disney-Bücher mit Tipps, Ratschlägen, Allgemeinwissen und Kuriosem über Natur und Leben – die reale Umsetzung des Pfadfinder-Handbuchs von Tick, Trick und Track.",
    "passt_zu_xander": {
      "punkte": 30,
      "kiosk": "Nein.",
      "reihe": "Ja – sieben Bände.",
      "piktogramm_figuren": "Nein – Disney-Comic.",
      "anleitungen": "Ja.",
      "erste_hilfe": "Nicht belegt.",
      "tausend": "Nein.",
      "abzug": "Zu früh und auf Italienisch; eine deutsche Ausgabe ist nicht belegt. Es ist aber das Vorbild für alles Schlaue-Buch-Artige."
    },
    "isbn_beispiele": [],
    "gebraucht_suchlinks": links("Manuale delle Giovani Marmotte"),
    "bild_hinweis": "Wikipedia-Artikel mit Bild einer französischen Ausgabe: https://en.wikipedia.org/wiki/Junior_Woodchucks",
    "quellen": [{"titel": "Wikipedia (en): Junior Woodchucks", "url": "https://en.wikipedia.org/wiki/Junior_Woodchucks"}]
  },
  {
    "reihe": "Das schlaue Buch – Die Geheimnisse des Fähnlein Fieselschweif (Sammelband)",
    "einzeltitel_beispiele": ["Das schlaue Buch – Die Geheimnisse des Fähnlein Fieselschweif (440 S., gebunden)"],
    "verlag": "Egmont Comic Collection, Köln",
    "jahre": "2016",
    "vertrieb": "Buchhandel",
    "illustrationsstil": "Disney-Comic, farbig",
    "inhalt": "Comic-Sammelband rund ums Fähnlein Fieselschweif und das Schlaue Buch. Ob echte Anleitungen enthalten sind, ist nicht geprüft.",
    "passt_zu_xander": {
      "punkte": 25,
      "kiosk": "Nein.",
      "reihe": "Nein – ein Band.",
      "piktogramm_figuren": "Nein.",
      "anleitungen": "Nicht belegt.",
      "erste_hilfe": "Nein.",
      "tausend": "Nein.",
      "abzug": "Zu spät, also nicht das Buch von damals – aber ein guter Nostalgie-Ersatz."
    },
    "isbn_beispiele": ["978-3-7704-3869-3"],
    "gebraucht_suchlinks": links("Das schlaue Buch Geheimnisse des Fähnlein Fieselschweif"),
    "bild_hinweis": "Cover: https://www.whakoom.com/ediciones/393666/das_schlaue_buch_die_geheimnisse_des_fahnlein_fieselschweif-hardcover_440_s",
    "quellen": [WP_SB, {"titel": "Whakoom: Ausgabe 440 S.", "url": "https://www.whakoom.com/ediciones/393666/das_schlaue_buch_die_geheimnisse_des_fahnlein_fieselschweif-hardcover_440_s"}]
  },
  {
    "reihe": "Trick 17 (Lifehack-Reihe)",
    "einzeltitel_beispiele": ["Trick 17 – 1000 geniale Lifehacks, die dir den Tag retten (2019)", "Trick 17 Pockezz – Spiel & Spaß (2018)", "Trick 17 Advent und Weihnachten (2021)"],
    "verlag": "frechverlag (Topp)",
    "jahre": "ab ca. 2016",
    "vertrieb": "Buchhandel und Handel. Kiosk nicht belegt.",
    "illustrationsstil": "Nicht belegt.",
    "inhalt": "Alltagstricks und Lifehacks.",
    "passt_zu_xander": {
      "punkte": 30,
      "kiosk": "Nicht belegt.",
      "reihe": "Ja – viele Bände.",
      "piktogramm_figuren": "Unbekannt.",
      "anleitungen": "Ja.",
      "erste_hilfe": "Nicht belegt.",
      "tausend": "Ja – „1000 geniale Lifehacks“.",
      "abzug": "Viel zu spät für Xanders Kindheit, kann es also nicht sein. Steht nur da, weil „1000“ und „Tricks“ passen."
    },
    "isbn_beispiele": [],
    "gebraucht_suchlinks": links("Trick 17 1000 geniale Lifehacks"),
    "bild_hinweis": "Cover: https://www.ebay.de/p/14042124451",
    "quellen": [{"titel": "eBay-Produktseite: Trick 17 – 1000 geniale Lifehacks", "url": "https://www.ebay.de/p/14042124451"}]
  },
  {
    "reihe": "Kinder-Handbücher für Detektive und Spione (Schneider / Kosmos)",
    "einzeltitel_beispiele": [
      "Das grosse Buch der Spione, Detektive, Piraten & Forscher – Information, Spiel und Spaß (F. Schneider, München 1994, 116 S.)",
      "Die drei ??? verraten Tips und Tricks – Geheimwissen für Detektive (Kosmos 1998)"
    ],
    "verlag": "F. Schneider / Kosmos",
    "jahre": "1994, 1998",
    "vertrieb": "Buchhandel",
    "illustrationsstil": "Nicht belegt.",
    "inhalt": "Detektiv- und Spionagetricks, Spiel und Wissen.",
    "passt_zu_xander": {
      "punkte": 25,
      "kiosk": "Nein.",
      "reihe": "Nein – einzelne Bücher.",
      "piktogramm_figuren": "Unbekannt.",
      "anleitungen": "Ja, aber nur zu einem Thema.",
      "erste_hilfe": "Nein.",
      "tausend": "Nein.",
      "abzug": "Nur ein Thema statt „viele tausend Tricks für alles“."
    },
    "isbn_beispiele": [],
    "gebraucht_suchlinks": links("Die drei ??? verraten Tips und Tricks"),
    "bild_hinweis": "Cover: https://www.ebay.de/p/1204381305",
    "quellen": [{"titel": "eBay-Produktseite: Die drei ??? verraten Tips und Tricks (1998)", "url": "https://www.ebay.de/p/1204381305"}]
  }
]

daten = {
  "stand": "2026-11-29",
  "winkel": [
    "Disney-Umfeld: das Schlaue Buch vom Fähnlein Fieselschweif und alles, was es als echtes Produkt nachbaut (Micky-Maus-Beilagen, Egmont-Schneider-Bücher, Mondadori-Original)",
    "Kiosk-Sammelreihen und Hefte (Micky-Maus-Sammelkarten mit Ordner, Yps)",
    "Kinder-Sachbücher mit „1000“ im Titel (Loewe; Trick 17 nur zum Abgrenzen)",
    "Anleitungsbücher mit schematischen Strichmännchen (Worst-Case-Szenario)",
    "Nachahmer um 1990 (Unipart-Verlag) und Jungen-Handbücher (Dangerous Book for Boys)"
  ],
  "ergebnis_kurz": "Keine Reihe passt in allen Punkten sicher. Am nächsten kommen: die Micky-Maus-Sammelreihe „Das schlaue Buch“ (Kiosk, 1994–2001, mit Ordner), die Egmont-Schneider-Bücher „Schlaue Tips und Tricks mit Tick, Trick & Track“ (1998) und – wegen der Strichmännchen-Anleitungen – das Worst-Case-Szenario-Survival-Handbuch (Ullstein 2000).",
  "offen": [
    "Wie die Micky-Maus-Karten und die Schneider-Bände gezeichnet sind, ist nicht belegt. Am schnellsten klärt das ein Blick auf die Kleinanzeigen-Fotos.",
    "Titel und ISBN von Band 1 und 2 der Schneider-Reihe sind nicht belegt.",
    "Titel der Unipart-Reihe außer dem einen sind nicht belegt.",
    "Folgende Seiten waren aus dieser Sitzung nicht abrufbar und sind nur aus Suchtreffern ausgewertet: deutsche-digitale-bibliothek.de, duckipedia.de, wuv.de, it.wikipedia.org."
  ],
  "kandidaten": kandidaten
}

with open(ZIEL, "w", encoding="utf-8") as f:
    json.dump(daten, f, ensure_ascii=False, indent=1)
print("geschrieben", ZIEL, len(kandidaten), "Kandidaten")
