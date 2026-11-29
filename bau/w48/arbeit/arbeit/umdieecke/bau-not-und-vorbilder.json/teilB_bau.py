import json, urllib.parse, sys
def L(q):
    e=urllib.parse.quote_plus(q)
    return {"booklooker":"https://www.booklooker.de/B%C3%BCcher/Angebote/titel="+e,
            "zvab":"https://www.zvab.com/servlet/SearchResults?kn="+e,
            "ebay":"https://www.ebay.de/sch/i.html?_nkw="+e}
V=[]
def add(**k):
    q=k.pop('suche'); l=L(q)
    k['gebraucht_kaufen_link']=l['booklooker']; k['weitere_suchlinks']=[{"seite":"ZVAB","url":l['zvab']},{"seite":"eBay","url":l['ebay']}]
    V.append(k)
add(rang=1, titel="Schlaue Tips und Tricks mit Tick, Trick & Track (mindestens 4 Bände)", verlag="Egmont Schneider, München (Disney-Lizenz); Bd. 3 gezeichnet von Fernando Güell",
    jahre="Bd. 1: 1995 (Händlerangabe), Bd. 2: 1997, Bd. 3: 1998, Bd. 4: Jahr nicht belegt (vermutlich um 1999)",
    isbn=["978-3-505-10233-2 (Bd. 1)","978-3-505-10458-9 (Bd. 2)","978-3-505-10782-5 (Bd. 3)","978-3-505-11191-4 (Bd. 4)"],
    was_drin_war="Praktische Tipps und Tricks, erzählt von Tick, Trick und Track – laut einem Händlertext zu Natur, Technik und Handwerk. Bd. 3 hat 156 Seiten mit vielen Zeichnungen. Innenseiten nicht selbst gesehen.",
    warum_er_es_liebte_vermutung="Vermutung: Das ist das ‚Schlaue Buch‘ aus den Comics, das man endlich wirklich in der Hand halten konnte – mit den drei Neffen, die immer einen Ausweg wissen. Genau das Gefühl, das ‚Um die Ecke‘ wecken soll.",
    passt_zu=["Schlaues Buch","Tipps und Tricks","90er-Kindheit"], suche="Schlaue Tips und Tricks Tick Trick Track",
    quellen=[{"titel":"Deutsche Digitale Bibliothek: Bd. 3 (1998, 156 S., Ill. Fernando Güell)","url":"https://www.deutsche-digitale-bibliothek.de/item/5YY6WGFS3LP6HX4IIJOQIR34WUXEI2ER"},
             {"titel":"Amazon.de: Bd. 2","url":"https://www.amazon.de/Schlaue-Tipps-Tricks-Trick-Track/dp/3505104582"},
             {"titel":"AbeBooks: Bd. 1 (Egmont Schneider 1995)","url":"https://www.abebooks.com/9783505102332/Schlaue-Tipps-Tricks-Tick-Trick-3505102334/plp"}],
    sicherheit="teilweise", sicherheit_hinweis="Bände und ISBN aus Katalog- und Händlerangaben; Jahr von Bd. 1 evtl. Platzhalter, Bd. 4 ohne Jahr; Themen nur aus einem Shoptext.")
add(rang=2, titel="Micky-Maus-Sammelreihe „Das schlaue Buch“ (Karten und Ausschneideseiten für den Ordner)", verlag="Egmont Ehapa, als Beilage im wöchentlichen Micky-Maus-Heft",
    jahre="1. Serie Hefte 27/1994–24/1996, „Survival“ 24/1997–5/1998 (eigener Ordner), „Detektive – Das Handbuch“ 12–23/1998, „Das schlaue Buch 2000“ 12–28/2000, „Das neue schlaue Buch“ 18/2001–31/2001",
    isbn=[], was_drin_war="Wissen und Tipps im Stil des Schlauen Buchs zum Sammeln; eine ganze Serie nur zum Überleben draußen, eine zu Detektiv-Tricks. Wie die Karten gezeichnet waren, steht in keiner gefundenen Quelle.",
    warum_er_es_liebte_vermutung="Vermutung: Jede Woche ein neues Stück ‚Schlaues Buch‘ vom Kiosk – Sammeln, Abheften, Nachschlagen. Das macht süchtig und passt zu einer App, die Kniff für Kniff wächst.",
    passt_zu=["Schlaues Buch","Micky-Maus-Tipps","Kiosk","Survival"], suche="Micky Maus schlaue Buch Sammelordner",
    quellen=[{"titel":"Wikipedia: Micky Maus (Zeitschrift), Sammelkarten","url":"https://de.wikipedia.org/wiki/Micky_Maus_(Zeitschrift)"},{"titel":"Wikipedia: Das Schlaue Buch","url":"https://de.wikipedia.org/wiki/Das_Schlaue_Buch"}],
    sicherheit="belegt", sicherheit_hinweis="Serien und Heftnummern laut Wikipedia; Zeichenstil und Einzelthemen nicht belegt.")
add(rang=3, titel="Das Survival-Buch: Überleben in Extremsituationen (deutsche Ausgabe der Worst-Case-Reihe)", verlag="Ullstein Taschenbuch, München; Folgebände bei Ullstein und List. Original: Chronicle Books (USA), Autoren Joshua Piven und David Borgenicht",
    jahre="Grundband 2000 (181 S.), „Das Travel Survival Buch“ 2001, „Das Christmas-Survival-Buch“ 2008; Original ab 1999; Neuausgabe arsEdition 2020",
    isbn=["978-3-548-36256-4 (Ullstein 2000)","978-3-548-36310-3 (Travel, 2001)","978-3-8458-3334-7 (arsEdition 2020)"],
    was_drin_war="Schritt-für-Schritt-Anleitungen für Notfälle und verrückte Lagen, gezeigt mit schlichten Figuren ohne Gesicht wie auf Sicherheitskarten im Flugzeug.",
    warum_er_es_liebte_vermutung="Vermutung: Die glatten Strichfiguren und die nummerierten Schritte – man versteht alles in drei Bildern. Wenn Xander ‚Menschen wie auf Hinweisschildern‘ im Kopf hat, ist es wohl diese Reihe.",
    passt_zu=["Anleitungen in Bildern","Piktogramm-Figuren","Notfälle"], suche="Survival-Buch Piven",
    quellen=[{"titel":"Wikipedia (englisch): Worst-Case Scenario series","url":"https://en.wikipedia.org/wiki/Worst-Case_Scenario_series"},{"titel":"Deutsche Digitale Bibliothek: Ullstein 36256, 2000, 181 S.","url":"https://www.deutsche-digitale-bibliothek.de/item/6XFNVJT4YLMZXVQKXN4GTHTE35KDWRK4"},{"titel":"LovelyBooks: Das Travel Survival Buch","url":"https://www.lovelybooks.de/autor/Joshua-Piven/Das-Travel-Survival-Buch-144754880-w/"}],
    sicherheit="teilweise", sicherheit_hinweis="Bände und ISBN aus Katalog und Händlern; Farben der deutschen Cover und Verkauf am Kiosk nicht belegt. Für Erwachsene geschrieben.")
add(rang=4, titel="Das Schlaue Buch des Fähnlein Fieselschweif (das Comic-Vorbild) – heute als Sammelband „Das schlaue Buch – Die Geheimnisse des Fähnlein Fieselschweif“", verlag="Comic-Vorbild: Disney-Geschichten von Carl Barks; Sammelband: Egmont Comic Collection, Köln",
    jahre="Im Comic ab 1954 (erste Geschichte im März 1954 gedruckt); Sammelband 2016 (440 S.)", isbn=["978-3-7704-3869-3 (Sammelband 2016)"],
    was_drin_war="Im Comic ein dünnes Pfadfinderbuch, in dem angeblich die Antwort auf jede Frage des Lebens steht. Der Sammelband vereint Comics rund ums Fähnlein und das Buch; ob echte Anleitungen enthalten sind, ist nicht geprüft.",
    warum_er_es_liebte_vermutung="Vermutung: Die Idee, dass ein kleines Buch für jede Lage einen Trick hat – das ist der Kern aller Bücher auf dieser Liste und der Kern von ‚Um die Ecke‘.",
    passt_zu=["Schlaues Buch","Fähnlein Fieselschweif"], suche="Das schlaue Buch Geheimnisse des Fähnlein Fieselschweif",
    quellen=[{"titel":"Wikipedia: Das Schlaue Buch","url":"https://de.wikipedia.org/wiki/Das_Schlaue_Buch"}],
    sicherheit="belegt", sicherheit_hinweis="Comic-Herkunft und Sammelband laut Wikipedia; der Sammelband ist zu spät für Xanders Kindheit, taugt aber als heutiger Ersatz.")
add(rang=5, titel="Das geheime Buch für drinnen und draußen (Unipart-Verlag) und ähnliche Unipart-Bücher", verlag="Unipart-Verlag", jahre="um 1990",
    isbn=["978-3-8122-3173-2 (laut Wikipedia)"],
    was_drin_war="Laut Wikipedia bewusst am Schlauen Buch orientiert: Survival-Tipps, kurz gefasstes Allgemeinwissen und Comic-Zeichnungen.",
    warum_er_es_liebte_vermutung="Vermutung: Ein echtes ‚Schlaues Buch‘ zum Anfassen, noch vor den Disney-Ausgaben – geheimnisvoll schon durch den Titel.",
    passt_zu=["Schlaues Buch","Survival","Comic"], suche="Das geheime Buch für drinnen und draußen",
    quellen=[{"titel":"Wikipedia: Das Schlaue Buch (Abschnitt zu realen Nachahmungen)","url":"https://de.wikipedia.org/wiki/Das_Schlaue_Buch"}],
    sicherheit="unsicher", sicherheit_hinweis="Im Netz kaum dokumentiert; weitere Titel außer diesem nicht belegt.")
add(rang=6, titel="Das Buch der 1000 Tricks und Rätsel / Trickkiste: 1000 Langeweile-Killer-Tips", verlag="Loewe, Bindlach (Trickkiste auch als Lizenzausgabe bei Ravensburger); Autor des Trick-Buchs: Nikolaus Lenz",
    jahre="vermutlich um 1992 (Katalog-Treffer Lenz/Loewe 1992); Schreibweise „Tips“ deutet auf die Zeit vor 2000", isbn=["978-3-7855-2749-8 (1000 Tricks und Rätsel)","978-3-473-51819-7 (Trickkiste)"],
    was_drin_war="Zaubertricks, Rätsel und Beschäftigungsideen für Kinder – 349 bzw. 251 Seiten.",
    warum_er_es_liebte_vermutung="Vermutung: Die ‚1000‘ im Titel – ein Buch, das nie leer wird. Passt zu Xanders Erinnerung an ‚1000 Dinge‘ und ‚1000 Tricks‘.",
    passt_zu=["1000 Dinge","Tricks"], suche="Buch der 1000 Tricks und Rätsel",
    quellen=[{"titel":"Deutsche Digitale Bibliothek: Trickkiste – 1000 Langeweile-Killer-Tips","url":"https://www.deutsche-digitale-bibliothek.de/item/JOFLJLV6DSZOU7TKZHIGK65EVY6SC3Q7"},{"titel":"eBay-Produktseite: Das Buch der 1000 Tricks und Rätsel","url":"https://www.ebay.de/p/1506190108"}],
    sicherheit="teilweise", sicherheit_hinweis="Titel und ISBN belegt, Erscheinungsjahr nicht sicher; eine feste Reihe ist nicht belegt.")
add(rang=7, titel="Wer?, Was?, Wann?, Wie?, Wo? – interessante Fragen, spannende Antworten", verlag="Tessloff, Nürnberg (Schwesterbände u. a. „Jetzt weiß ich warum!“, „Wie ist das möglich?“, „Unglaublich – aber wahr“)",
    jahre="um 1995 (Katalogangabe)", isbn=["978-3-7886-0382-3"],
    was_drin_war="Allgemeinwissen als Frage und Antwort auf 190 Seiten. Anleitungen sind nicht belegt.",
    warum_er_es_liebte_vermutung="Vermutung: Der Titel klingt fast genau wie Xanders Erinnerung ‚Wer? Wie? Was?‘. Jede Seite eine Frage, die man sich selbst nie gestellt hätte.",
    passt_zu=["Wer? Wie? Was?","Fragen und Antworten"], suche="Tessloff Wer Was Wann Wie Wo",
    quellen=[{"titel":"Deutsche Digitale Bibliothek: Wer?, Was?, Wann?, Wie?, Wo? (nur als Suchtreffer gesehen)","url":"https://deutsche-digitale-bibliothek.de/item/IRXPDCCUGMAVBEJ6UBKUTYEMCKWLDKSA"}],
    sicherheit="teilweise", sicherheit_hinweis="Titel und ISBN belegt; Jahr nur aus Katalog-Suchtreffer; ein Buch mit genau dem Titel „Wer? Wie? Was?“ wurde nicht gefunden.")
add(rang=8, titel="WAS IST WAS", verlag="Tessloff, Nürnberg", jahre="1961–1963 als Monatshefte, danach Bücher; klassische Reihe bis Band 147 (2024)", isbn=[],
    was_drin_war="Sachbücher zu Geschichte, Tieren, Weltall, Technik für 8- bis 12-Jährige, je 48 Seiten mit vielen Bildern. Keine Anleitungen.",
    warum_er_es_liebte_vermutung="Vermutung: Fast jedes Kinderzimmer hatte ein paar Bände – das gute Gefühl, ein Thema ganz zu verstehen.",
    passt_zu=["Was ist was","Wissen"], suche="Was ist was Tessloff",
    quellen=[{"titel":"Wikipedia: Was ist was","url":"https://de.wikipedia.org/wiki/Was_ist_was"}], sicherheit="belegt", sicherheit_hinweis="Reihe gut belegt; als Anleitungsbuch passt sie nicht.")
add(rang=9, titel="Wieso? Weshalb? Warum?", verlag="Ravensburger Buchverlag", jahre="Hauptreihe spätestens 1999 belegt (Band 5); Startjahr nicht sicher geprüft", isbn=[],
    was_drin_war="Sachwissen für kleinere Kinder mit Klappen, Frage und Antwort; rund 250 Bände in drei Altersstufen, z. B. „Pass auf im Straßenverkehr“.",
    warum_er_es_liebte_vermutung="Vermutung: Klappen aufmachen und dahinter die Antwort finden – ein frühes ‚Aha‘. Eher für die Zeit vor der Schule.",
    passt_zu=["Wieso? Weshalb? Warum?","Fragen und Antworten"], suche="Wieso Weshalb Warum Ravensburger",
    quellen=[{"titel":"eBay-Produktseite: Pass auf im Straßenverkehr (Band 5, 1999)","url":"https://www.ebay.de/p/4121537"}],
    sicherheit="teilweise", sicherheit_hinweis="Reihe sicher, Startjahr nicht geprüft.")
add(rang=10, titel="Das Mammut-Buch der Technik (David Macaulay)", verlag="Tessloff, Nürnberg; später Dorling Kindersley", jahre="1991, Neuausgabe 1999 (Original „The Way Things Work“ 1988)",
    isbn=["3-7886-0133-7 (1991, laut Händlerangebot)"], was_drin_war="Wie Maschinen funktionieren – erklärt mit witzigen Zeichnungen und einem Mammut, das alles ausprobieren muss.",
    warum_er_es_liebte_vermutung="Vermutung: Das ‚Warum‘ hinter jedem Trick – genau das Feld ‚warum‘ in jedem Kniff dieser App.",
    passt_zu=["Wie geht das?","Technik erklärt"], suche="Mammut-Buch der Technik",
    quellen=[{"titel":"Wikipedia (englisch): The Way Things Work","url":"https://en.wikipedia.org/wiki/The_Way_Things_Work"},{"titel":"Technisches Museum Wien: Das neue Mammut-Buch der Technik (1999)","url":"https://webopac.technischesmuseum.at/Details/fullCatalogue/2731"}],
    sicherheit="belegt", sicherheit_hinweis="Ausgaben belegt; Erklärbuch, keine Lebens-Tipps.")
add(rang=11, titel="Yps (Heft mit Gimmick)", verlag="Gruner + Jahr, ab 1999 Egmont Ehapa", jahre="1975–2000 wöchentlich; Neuauflage für Erwachsene 2012–2017", isbn=[],
    was_drin_war="Comics, Bastelbögen und jede Woche ein Gimmick – Urzeitkrebse, Detektiv- und Agenten-Ausrüstung, Abenteuer-Zelt – mit Erklärseiten dazu.",
    warum_er_es_liebte_vermutung="Vermutung: Am Kiosk gab es zum Lesen gleich etwas zum Ausprobieren dazu.",
    passt_zu=["Kiosk","Ausprobieren"], suche="Yps Heft Gimmick",
    quellen=[{"titel":"Wikipedia: Yps","url":"https://de.wikipedia.org/wiki/Yps"}], sicherheit="belegt", sicherheit_hinweis="Heft, kein Ratgeberbuch.")
add(rang=12, titel="Die drei ??? verraten Tips und Tricks – Geheimwissen für Detektive / Das grosse Buch der Spione, Detektive, Piraten & Forscher", verlag="Kosmos (1998) / F. Schneider, München (1994)", jahre="1994, 1998", isbn=[],
    was_drin_war="Detektiv- und Spionagetricks, Spiele und Wissen zu einem Thema.",
    warum_er_es_liebte_vermutung="Vermutung: Geheimwissen, das sonst keiner hat – das gleiche Gefühl wie ‚den Weg kennt kaum jemand‘.",
    passt_zu=["Tricks","Geheimwissen"], suche="Die drei Fragezeichen verraten Tips und Tricks",
    quellen=[{"titel":"eBay-Produktseite: Die drei ??? verraten Tips und Tricks (1998)","url":"https://www.ebay.de/p/1204381305"}], sicherheit="teilweise", sicherheit_hinweis="Titel belegt, Inhalt nicht selbst gesehen.")
add(rang=13, titel="Ich kann alles! Das Handbuch für Jungs / Dangerous Book for Boys (deutsch)", verlag="Fischer Taschenbuch (2007, Original Buster Books) / cbj (2007, Original HarperCollins)", jahre="beide 2007",
    isbn=["978-3-570-13361-3 (Dangerous Book, cbj 2007)"], was_drin_war="Anleitungen zu Knoten, Basteln, Tricks und Abenteuern draußen, mit einfachen Zeichnungen.",
    warum_er_es_liebte_vermutung="Vermutung: Passt nur, wenn Xander die Bücher als Jugendlicher hatte – für die Kindheit sind sie zu spät.",
    passt_zu=["Anleitungen","Abenteuer"], suche="Ich kann alles Handbuch für Jungs",
    quellen=[{"titel":"Penguin Random House: Dangerous Book for Boys (cbj)","url":"https://www.penguin.de/buecher/conn-iggulden-dangerous-book-for-boys/buch/9783570133613"}], sicherheit="belegt", sicherheit_hinweis="Erscheinungsjahre belegt, für die 90er zu spät.")
add(rang=14, titel="Trick 17 – 1000 geniale Lifehacks, die dir den Tag retten", verlag="frechverlag (Topp)", jahre="Reihe ab etwa 2016, dieser Band 2019", isbn=[],
    was_drin_war="Alltagstricks und Lifehacks in kurzen Bild-Tipps.",
    warum_er_es_liebte_vermutung="Kann nicht das Kindheitsbuch sein (viel zu spät). Steht hier, weil ‚1000‘ und ‚Tricks‘ passen – als heutiger Vergleich, was es schon gibt.",
    passt_zu=["1000 Dinge","Lifehacks"], suche="Trick 17 1000 geniale Lifehacks",
    quellen=[{"titel":"eBay-Produktseite: Trick 17 – 1000 geniale Lifehacks","url":"https://www.ebay.de/p/14042124451"}], sicherheit="teilweise", sicherheit_hinweis="Nur über Händlerseite belegt.")
nicht = [
 {"gesucht":"„Das große Buch der Tricks“","ergebnis":"Kein Buch mit genau diesem Titel belegt gefunden. Am nächsten: „Das Buch der 1000 Tricks und Rätsel“ (Loewe) und „Das grosse Buch der Spione, Detektive, Piraten & Forscher“ (Schneider 1994). Nichts erfunden."},
 {"gesucht":"„1000 Dinge, die …“ als Kinder-Ratgeberreihe","ergebnis":"Keine Reihe mit diesem Titel belegt. Mit ‚1000‘ im Titel gefunden: die Loewe-Bücher (vermutlich um 1992) und Trick 17 (2019, zu spät)."},
 {"gesucht":"Micky-Maus-Bastel- und Tipps-Bücher als eigene Bücher","ergebnis":"Belegt sind die Sammelreihen im Heft (1994–2001) und die Schneider-Bücher mit Tick, Trick und Track. Weitere eigene Micky-Maus-Bastelbücher wurden in dieser Runde nicht geprüft."},
 {"gesucht":"„Wer? Wie? Was?“ als genauer Reihentitel","ergebnis":"Nicht gefunden. Ähnlich: Tessloff „Wer?, Was?, Wann?, Wie?, Wo?“ (um 1995) und Ravensburger „Wieso? Weshalb? Warum?“."},
 {"gesucht":"Ein Universal-Handbuch für Erwachsene im Geist des Schlauen Buchs","ergebnis":"Wikipedia nennt ein Universal-Handbuch von Christian Ankowitsch als bewusste Nachahmung; Titel, Verlag und Jahr hier nicht nachgeprüft."}
]
out={"vorbilder":V,"vorbilder_nicht_gefunden":nicht,
     "frage_an_xander":"Waren auf den Bildern Tick, Trick und Track – oder glatte, gesichtslose Menschen wie auf Hinweisschildern? Und war es ein dickes Buch, mehrere Bände oder Karten im Ordner vom Kiosk?",
     "grundlage":"Zusammengeführt aus den Vorrecherchen daten/vorbild-buecher.json, buecher-kiosk.json, buecher-wissensreihen.json, buecher-piktogramm.json, buecher-runde2.json; Comic-Herkunft des Schlauen Buchs heute neu bei Wikipedia nachgelesen.",
     "grenzen":"Kataloge der Nationalbibliothek waren nicht erreichbar, die Websuche war in dieser Runde aufgebraucht. Innenseiten und Zeichenstile sind nicht selbst gesehen. Die Gebraucht-Links sind Suchanfragen, keine geprüften Angebote. Alles unter ‚warum_er_es_liebte_vermutung‘ ist ausdrücklich eine Vermutung."}
json.dump(out,open(sys.argv[1],'w'),ensure_ascii=False,indent=1)
print(len(V),'vorbilder')
