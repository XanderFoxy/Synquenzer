# Kategorien 13-18: Welterfolge, Krimi, Humor, Kinderbuch, Jugendbuch & Fantasy, Lyrik
from bd_hilfe import amazon, booklooker, gutenberg, links, bild, q, GB

U_STUDER = GB + "friedrich-glauser/books/wachtmeister-studer/"
U_MAXMORITZ = GB + "wilhelm-busch/books/wilhelm-busch-max-und-moritz/"
U_GRIPSHOLM = GB + "kurt-tucholsky/books/schloss-gripsholm/"
U_GB_START = "https://projekt-gutenberg.org/"

K = []

# 13 --------------------------------------------------------------------------
K.append({
 "id": "welterfolge-bestseller",
 "name": "Welterfolge: die meistverkauften deutschsprachigen Romane",
 "warum_wichtig": "Einige deutschsprachige Romane wurden viele Millionen Mal verkauft – sie zeigen, welche deutsche Literatur weltweit ankommt.",
 "gral": {
  "produkt": "Das Parfum. Die Geschichte eines Mörders",
  "hersteller": "Patrick Süskind",
  "jahr": 1985,
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Original deutsch (Diogenes); Taschenbuch.",
  "preis_ca_eur": 14,
  "preis_hinweis": "Taschenbuch ca. 13–15 € (aus Wissen)",
  "warum": "Jean-Baptiste Grenouille, geboren im stinkenden Paris des 18. Jahrhunderts, hat selbst keinen Eigengeruch, aber die beste Nase der Welt – und mordet, um den vollkommenen Duft herzustellen. Süskind verbindet Krimi, historischen Roman und Satire in einer sinnlichen, genauen Sprache. Laut dpa ist der Roman in 45 Sprachen übersetzt und millionenfach verkauft; laut einer Studie stand er über neun Jahre auf der Spiegel-Bestsellerliste. 2006 wurde er verfilmt.",
  "einzigartig": {
   "was_nur_er_kann": "Erzählt eine ganze Welt über den Geruchssinn – man glaubt beim Lesen fast zu riechen.",
   "gegenueber": "Remarques ‚Im Westen nichts Neues‘ und die Grimm-Märchen haben vermutlich noch mehr Leser; ‚Das Parfum‘ gilt als einer der erfolgreichsten deutschsprachigen Romane nach 1945. Eine gesicherte Gesamtverkaufszahl veröffentlicht der Verlag nicht.",
   "beleg": "tt.com/dpa zu Süskinds 70. Geburtstag (45 Sprachen, millionenfach verkauft); Diplomarbeit Uni Wien (über neun Jahre Spiegel-Liste); Diogenes Bio-Bibliographie."
  },
  "links": links("Das Parfum", "Süskind")
 },
 "preis_leistung": {
  "produkt": "Das Parfum – gebraucht oder Bibliothek",
  "hersteller": "Booklooker / Stadtbibliothek",
  "preis_ca_eur": 3,
  "preis_hinweis": "gebraucht oft ca. 2–4 € (aus Wissen)",
  "warum": "Als Massenbestseller gibt es sehr viele gebrauchte Exemplare; in jeder Bibliothek. Neu ca. 14 € als Taschenbuch.",
  "links": [booklooker("Das Parfum"), amazon("Das Parfum Süskind Taschenbuch")]
 },
 "geheimtipp": {
  "produkt": "Menschen im Hotel",
  "hersteller": "Vicki Baum",
  "jahr": 1929,
  "preis_ca_eur": 14,
  "preis_hinweis": "Taschenbuch ca. 12–15 € (aus Wissen)",
  "warum": "Ein paar Tage in einem Berliner Luxushotel: ein todkranker Buchhalter, der sein Erspartes verprassen will, eine müde Tänzerin, ein verschuldeter Baron, ein Fabrikant in Nöten. Das Buch lief zuerst als Fortsetzungsroman, wurde 1930 von Max Reinhardt auf die Bühne gebracht, millionenfach verkauft und 1932 in Hollywood mit Greta Garbo verfilmt – der Film gewann den Oscar als bester Film. Danach lange vergessen, wird es seit den 1980ern als Zeitroman der Neuen Sachlichkeit neu entdeckt.",
  "einzigartig": {
   "was_nur_er_kann": "Unterhaltung mit Filmtempo und genauem Blick auf die Weimarer Gesellschaft – Bestseller und Zeitdokument zugleich; Vorbild für viele Geschichten, in denen sich an einem Ort viele Schicksale kreuzen (aus Wissen).",
   "gegenueber": "‚Das Parfum‘ ist ein Kunstwerk im Gewand eines Thrillers; ‚Menschen im Hotel‘ ist sehr gut gebaute Unterhaltung – und bis heute frisch.",
   "beleg": "LeMO-Biografie Vicki Baum (Fortsetzungsroman, Bühne 1930); Deutsche Biographie (Wiederentdeckung); Jüdische Allgemeine (millionenfach verkauft)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: ‚liest sich wie eine Serie‘ – man will das Hotel gar nicht mehr verlassen. (aus Wissen, sinngemäß)",
  "gemeinfrei": False,
  "gemeinfrei_hinweis": "Baum † 1960 – gemeinfrei ab 1.1.2031.",
  "links": links("Menschen im Hotel", "Vicki Baum")
 },
 "alternativen": [
  {"produkt": "Im Westen nichts Neues", "hersteller": "Erich Maria Remarque", "jahr": 1929, "wofuer": "wohl der meistverkaufte deutschsprachige Roman (Schätzungen 20–40 Mio.) – siehe ‚Krieg, Diktatur & Exil‘"},
  {"produkt": "Der Vorleser", "hersteller": "Bernhard Schlink", "jahr": 1995, "wofuer": "erstes deutsches Buch auf Platz 1 der New-York-Times-Liste, in 39 Sprachen"},
  {"produkt": "Die unendliche Geschichte", "hersteller": "Michael Ende", "jahr": 1979, "wofuer": "Fantasy-Welterfolg – siehe ‚Jugendbuch & Fantasy‘"},
  {"produkt": "Heidi", "hersteller": "Johanna Spyri", "jahr": "1880/81", "wofuer": "Schweizer Kinderbuch, weltweit verbreitet (aus Wissen); gemeinfrei"},
  {"produkt": "Winnetou I", "hersteller": "Karl May", "jahr": 1893, "wofuer": "Abenteuer im Wilden Westen; May zählt zu den meistgelesenen deutschen Autoren (aus Wissen); gemeinfrei"}
 ],
 "fuer_wen": "Einsteiger",
 "lesezeit_ca_h": 8,
 "gemeinfrei": False,
 "quellen": [
  q("Tiroler Tageszeitung (dpa): Patrick Süskind wird 70", "https://www.tt.com/artikel/15476384/er-ist-kein-phantom-es-gibt-ihn-wirklich-patrick-sueskind-wird-70", "presse"),
  q("Diogenes: Patrick Süskind – Bio-Bibliographie (PDF)", "https://www.diogenes.ch/dam/jcr:628b9281-e5a7-4f2f-a338-e999bb1bc06c/Sueskind_170830015.pdf", "verlag"),
  q("Universität Wien: Diplomarbeit zu ‚Das Parfum‘ (Spiegel-Liste)", "https://services.phaidra.univie.ac.at/api/object/o:1253557/get", "studie"),
  q("LeMO (DHM): Biografie Vicki Baum", "https://www.dhm.de/lemo/biografie/vicki-baum.html", "museum"),
  q("Deutsche Biographie: Vicki Baum", "https://www.deutsche-biographie.de/dbo008354.html", "nachschlagewerk"),
  q("Jüdische Allgemeine: ‚Menschen im Hotel‘ – Autorin im Exil", "https://www.juedische-allgemeine.de/kultur/menschen-im-hotel-autorin-im-exil", "presse")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "bei Bedarf (Verkaufszahlen sind Schätzungen; Verlagsangaben fehlen)"
})

# 14 --------------------------------------------------------------------------
K.append({
 "id": "krimi",
 "name": "Krimi",
 "warum_wichtig": "Der deutschsprachige Krimi hat eigene Klassiker – vom bodenständigen Schweizer Wachtmeister bis zum Kommissär, dem Gerechtigkeit wichtiger ist als Beweise.",
 "gral": {
  "produkt": "Der Richter und sein Henker",
  "hersteller": "Friedrich Dürrenmatt",
  "jahr": "1950/51",
  "jahr_hinweis": "Fortsetzungen im ‚Schweizerischen Beobachter‘ (Dez. 1950 – März 1951), Buchausgabe 1952",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Original deutsch; Taschenbuch (Diogenes), viele Schulausgaben.",
  "preis_ca_eur": 10,
  "preis_hinweis": "Taschenbuch ca. 9–12 € (aus Wissen)",
  "warum": "Kommissär Bärlach, todkrank, ermittelt im Mord an einem Polizisten – und bringt dabei eine jahrzehntealte Wette mit seinem Erzfeind Gastmann zu Ende, der einst vor seinen Augen ein Verbrechen beging, das nie bewiesen wurde. Dürrenmatt dreht die Regeln des Krimis um: Es geht weniger ums Überführen als um Gerechtigkeit. Es war sein erster Kriminalroman und sein erster großer Erfolg; seit den 1970ern gehört er in Deutschland, Österreich und der Schweiz zur Schullektüre.",
  "einzigartig": {
   "was_nur_er_kann": "Ein Krimi, in dem der Ermittler selbst zum ‚Richter‘ wird und einen anderen als ‚Henker‘ benutzt – kurz (rund 120 Seiten) und mit einer Wendung, die man nicht vergisst.",
   "gegenueber": "Klassische Rätselkrimis lösen einen Fall; Dürrenmatt fragt, ob Gerechtigkeit mit legalen Mitteln überhaupt erreichbar ist. Sein späteres ‚Das Versprechen‘ treibt das noch weiter.",
   "beleg": "Deutsche Biographie (Bruch mit den Krimi-Prämissen, Schulkanon seit den 1970ern); SRF (Klassiker mit Weltruhm)."
  },
  "links": links("Der Richter und sein Henker", "Dürrenmatt")
 },
 "preis_leistung": {
  "produkt": "Der Richter und sein Henker – gebraucht oder Schulbibliothek",
  "hersteller": "Booklooker / Bibliothek",
  "preis_ca_eur": 2,
  "preis_hinweis": "gebraucht oft ca. 1–3 € (aus Wissen); neu ca. 10 €",
  "warum": "Weil es Schullektüre ist, gibt es unzählige gebrauchte Exemplare. Dürrenmatt ist geschützt († 1990).",
  "links": [booklooker("Der Richter und sein Henker"), amazon("Der Richter und sein Henker Taschenbuch")]
 },
 "geheimtipp": {
  "produkt": "Wachtmeister Studer",
  "hersteller": "Friedrich Glauser",
  "jahr": 1936,
  "preis_ca_eur": 12,
  "preis_hinweis": "Taschenbuch ca. 10–14 € (aus Wissen); online kostenlos",
  "warum": "Wachtmeister Studer von der Berner Kantonspolizei glaubt nicht an die Schuld eines jungen Mannes, der als Mörder eines Handlungsreisenden verhaftet wurde, und taucht in ein Schweizer Dorf ein. Glauser orientierte sich an Simenon, schrieb aber ganz schweizerisch: wenig Action, viel Atmosphäre und Mitgefühl für die Kleinen. Nach ihm heißt der Friedrich-Glauser-Preis (seit 1987), einer der bekanntesten deutschsprachigen Krimipreise.",
  "einzigartig": {
   "was_nur_er_kann": "Der Prototyp des bärbeißig-menschlichen Ermittlers im deutschsprachigen Krimi – Glauser gilt als Begründer des deutschsprachigen Kriminalromans.",
   "gegenueber": "Dürrenmatt ist philosophischer und kälter; Glauser wärmer und näher an den Menschen – mehr Dorfroman als Rätselkrimi.",
   "beleg": "getAbstract-Zusammenfassung (Begründer des deutschsprachigen Kriminalromans); Store norske leksikon (Glauser-Preis); Volltext bei Projekt Gutenberg-DE."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: ‚der Simenon der Schweiz‘ – wer Studer kennt, sieht, woher viele heutige Provinzkrimis kommen. (aus Wissen, sinngemäß)",
  "gemeinfrei": True,
  "kostenlos_lesen_url": U_STUDER,
  "links": [gutenberg(U_STUDER)] + links("Wachtmeister Studer", "Glauser")
 },
 "alternativen": [
  {"produkt": "Das Versprechen", "hersteller": "Friedrich Dürrenmatt", "jahr": 1958, "wofuer": "‚Requiem auf den Kriminalroman‘ – ein Kommissar, der nicht aufgeben kann"},
  {"produkt": "Die Judenbuche", "hersteller": "Annette von Droste-Hülshoff", "jahr": 1842, "wofuer": "früher Krimi-Klassiker: ungeklärter Mord im Dorf; gemeinfrei"},
  {"produkt": "Komm, süßer Tod", "hersteller": "Wolf Haas", "jahr": 1998, "wofuer": "schräger Krimi um Detektiv Brenner, sprachlich einzigartig"},
  {"produkt": "Der nasse Fisch", "hersteller": "Volker Kutscher", "jahr": 2007, "wofuer": "Berlin 1929, Vorlage der Serie ‚Babylon Berlin‘"},
  {"produkt": "Verbrechen", "hersteller": "Ferdinand von Schirach", "jahr": 2009, "wofuer": "Fälle eines Strafverteidigers, knapp und kühl erzählt"},
  {"produkt": "Die Therapie", "hersteller": "Sebastian Fitzek", "jahr": 2006, "wofuer": "Psychothriller-Debüt eines der meistverkauften deutschen Thrillerautoren (aus Wissen)"}
 ],
 "fuer_wen": "Einsteiger",
 "lesezeit_ca_h": 3,
 "gemeinfrei": False,
 "quellen": [
  q("Deutsche Biographie: Friedrich Dürrenmatt", "https://www.deutsche-biographie.de/sfz99557.html", "nachschlagewerk"),
  q("SRF: ‚Der Richter und sein Henker‘ hat nach 75 Jahren noch Biss", "https://www.srf.ch/kultur/literatur/der-richter-und-sein-henker-duerrenmatts-klassiker-hat-auch-nach-75-jahren-immer-noch-biss", "presse"),
  q("getAbstract: Wachtmeister Studer (Zusammenfassung)", "https://www.getabstract.com/de/zusammenfassung/wachtmeister-studer/4838", "zusammenfassung"),
  q("Store norske leksikon: Friedrich Glauser", "https://snl.no/Friedrich_Glauser", "nachschlagewerk"),
  q("Projekt Gutenberg-DE: Wachtmeister Studer", U_STUDER, "volltext")
 ],
 "sicherheit": "belegt",
 "neu_pruefen": "bei Bedarf (jährlich: Glauser-Preisträger als Gegenwarts-Tipps)"
})

# 15 --------------------------------------------------------------------------
K.append({
 "id": "humor-satire",
 "name": "Humor & Satire",
 "warum_wichtig": "Deutscher Humor hat einen schlechten Ruf – zu Unrecht: Von der Bildergeschichte bis zur Satire gibt es Klassiker, die seit Generationen funktionieren.",
 "gral": {
  "produkt": "Max und Moritz. Eine Bubengeschichte in sieben Streichen",
  "hersteller": "Wilhelm Busch",
  "jahr": 1865,
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Original deutsch; viele günstige Ausgaben mit Buschs Originalbildern, frei bei Projekt Gutenberg-DE.",
  "preis_ca_eur": 6,
  "preis_hinweis": "Ausgaben ca. 4–10 € (aus Wissen); online kostenlos",
  "warum": "Zwei Lausbuben spielen sieben Streiche – Hühner, Schneider, Lehrer, Onkel – und enden in der Mühle. Busch verbindet Bilder und knappe Verse so eingängig, dass viele Zeilen sprichwörtlich wurden. Das Buch gilt als Vorläufer des Comics: Die amerikanischen ‚Katzenjammer Kids‘ entstanden nach seinem Vorbild. Es gibt fast 300 Übersetzungen in Sprachen und Mundarten, bis hin zu Latein und Altgriechisch.",
  "einzigartig": {
   "was_nur_er_kann": "Bild und Vers greifen ineinander wie im Comic – schwarzer Humor, der Kinder und Erwachsene gleichermaßen trifft.",
   "gegenueber": "Spätere Humoristen wie Loriot oder Heinz Erhardt spielen ähnlich mit Sprache; kein deutscher Humorklassiker ist international so verbreitet.",
   "beleg": "deutschland.de (150 Jahre Max und Moritz: fast 300 Übersetzungen; Erscheinen Oktober 1865); Library of Congress (Katzenjammer Kids)."
  },
  "links": links("Max und Moritz", "Wilhelm Busch")
 },
 "preis_leistung": {
  "produkt": "Max und Moritz – kostenlos bei Projekt Gutenberg-DE",
  "hersteller": "Projekt Gutenberg-DE",
  "preis_ca_eur": 0,
  "warum": "Gemeinfrei (Busch † 1908): online und als E-Book frei; gedruckte Ausgaben mit den Originalbildern kosten wenige Euro.",
  "links": [gutenberg(U_MAXMORITZ), amazon("Max und Moritz Wilhelm Busch")]
 },
 "geheimtipp": {
  "produkt": "Schloß Gripsholm. Eine Sommergeschichte",
  "hersteller": "Kurt Tucholsky",
  "jahr": 1931,
  "preis_ca_eur": 8,
  "preis_hinweis": "Taschenbuch ca. 6–10 € (aus Wissen); online kostenlos",
  "warum": "Ein Erzähler fährt mit seiner Freundin, der ‚Prinzessin‘, in die Sommerferien nach Schweden und wohnt in einem Schloss – am Rand der leichten Liebesgeschichte taucht ein ernstes Kapitel über ein gequältes Kind in einem Heim auf. Tucholsky, sonst bissiger Satiriker, schreibt hier verliebt, verspielt und komisch.",
  "einzigartig": {
   "was_nur_er_kann": "Eines der heitersten Bücher der Weimarer Zeit – Sommer, Flirt und Wortwitz, kurz bevor alles dunkel wurde.",
   "gegenueber": "Max und Moritz ist derber Humor in Versen; Gripsholm ist feiner Prosawitz für Erwachsene.",
   "beleg": "Volltext bei Projekt Gutenberg-DE (Roman, 1931)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: das perfekte Urlaubsbuch – viele lesen es jeden Sommer wieder. (aus Wissen, sinngemäß)",
  "gemeinfrei": True,
  "kostenlos_lesen_url": U_GRIPSHOLM,
  "links": [gutenberg(U_GRIPSHOLM)] + links("Schloß Gripsholm", "Tucholsky")
 },
 "alternativen": [
  {"produkt": "Die Känguru-Chroniken", "hersteller": "Marc-Uwe Kling", "jahr": 2009, "wofuer": "ein kommunistisches Känguru zieht bei einem Kleinkünstler ein – Bestseller-Reihe"},
  {"produkt": "Galgenlieder", "hersteller": "Christian Morgenstern", "jahr": 1905, "wofuer": "Nonsens-Gedichte voller Wortwitz; gemeinfrei"},
  {"produkt": "Gesammelte Prosa", "hersteller": "Loriot", "wofuer": "Sketche und Texte des großen Humoristen"},
  {"produkt": "Er ist wieder da", "hersteller": "Timur Vermes", "jahr": 2012, "wofuer": "Satire: Hitler erwacht im heutigen Berlin"},
  {"produkt": "Bekenntnisse des Hochstaplers Felix Krull", "hersteller": "Thomas Mann", "jahr": 1954, "wofuer": "Thomas Manns komischer Roman über einen charmanten Betrüger; seit 2026 gemeinfrei"}
 ],
 "fuer_wen": "Einsteiger, Familie",
 "lesezeit_ca_h": 0.5,
 "gemeinfrei": True,
 "kostenlos_lesen_url": U_MAXMORITZ,
 "quellen": [
  q("deutschland.de: 150 Jahre Max und Moritz", "https://www.deutschland.de/de/topic/kultur/kuenste-architektur/150-jahre-max-und-moritz", "presse"),
  q("Library of Congress: Max und Moritz (Katalogeintrag)", "https://www.loc.gov/item/2021666776/", "bibliothek"),
  q("Projekt Gutenberg-DE: Max und Moritz", U_MAXMORITZ, "volltext"),
  q("Projekt Gutenberg-DE: Schloß Gripsholm", U_GRIPSHOLM, "volltext")
 ],
 "sicherheit": "belegt",
 "neu_pruefen": "bei Bedarf"
})

# 16 --------------------------------------------------------------------------
K.append({
 "id": "kinderbuch-klassiker",
 "name": "Kinderbuch-Klassiker",
 "warum_wichtig": "Bücher, die Kinder seit Generationen selbst lesen wollen – und die Erwachsene gern vorlesen.",
 "gral": {
  "produkt": "Emil und die Detektive",
  "hersteller": "Erich Kästner",
  "jahr": 1929,
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Original deutsch (Atrium); mit den Zeichnungen von Walter Trier.",
  "preis_ca_eur": 14,
  "preis_hinweis": "gebunden ca. 13–16 €, Taschenbuch günstiger (aus Wissen)",
  "warum": "Emil fährt allein nach Berlin, im Zug wird ihm sein Geld gestohlen – und eine Bande Berliner Kinder jagt mit ihm den Dieb durch die Großstadt. Kästner nimmt Kinder ernst, erzählt mit Tempo und Witz und lässt sie selbst die Lösung finden. Es war sein erstes Kinderbuch und ist sein bekanntestes; übersetzt in rund 60 Sprachen und vielfach verfilmt, zuerst 1931.",
  "einzigartig": {
   "was_nur_er_kann": "Kinder als Helden in der echten, modernen Großstadt statt im Märchenwald – mit Straßenbahn, Telefon und Teamarbeit.",
   "gegenueber": "Preußler und Ende erzählen Fantasiewelten; Kästner die wirkliche Welt seiner Zeit, mit Humor und klarer Moral.",
   "beleg": "Uni Köln, Arbeitsstelle für Leseforschung und Kinder- und Jugendmedien (rund 60 Sprachen); DNB Mediengeschichte; Verfilmung 1931: aus_wissen."
  },
  "links": links("Emil und die Detektive", "Kästner")
 },
 "preis_leistung": {
  "produkt": "Emil und die Detektive – Taschenbuch, gebraucht oder Bibliothek",
  "hersteller": "Booklooker / Kinderbibliothek",
  "preis_ca_eur": 3,
  "preis_hinweis": "gebraucht oft ca. 2–4 € (aus Wissen)",
  "warum": "In jeder Kinderbibliothek; gebraucht sehr günstig. Kästner ist geschützt († 1974, gemeinfrei ab 2045).",
  "links": [booklooker("Emil und die Detektive"), amazon("Emil und die Detektive Taschenbuch")]
 },
 "geheimtipp": {
  "produkt": "Timm Thaler oder Das verkaufte Lachen",
  "hersteller": "James Krüss",
  "jahr": 1962,
  "preis_ca_eur": 10,
  "preis_hinweis": "Taschenbuch ca. 8–12 € (aus Wissen)",
  "warum": "Der arme Junge Timm verkauft sein Lachen an den geheimnisvollen Baron Lefuet und gewinnt dafür jede Wette – doch ohne Lachen ist aller Reichtum nichts wert. Krüss erzählt ein modernes Teufelspakt-Märchen, spannend und klug; 1979 wurde es eine bekannte Fernsehserie (aus Wissen).",
  "einzigartig": {
   "was_nur_er_kann": "Ein Faust-Stoff für Kinder: Was ist ein Lachen wert? – eine Frage, die schon Zehnjährige packt.",
   "gegenueber": "Kästner zeigt die echte Großstadt, Krüss eine Parabel über Geld und Glück – nachdenklicher, aber genauso spannend.",
   "beleg": "aus_wissen."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: das Kinderbuch, über das man als Kind am längsten nachgedacht hat. (aus Wissen, sinngemäß)",
  "gemeinfrei": False,
  "links": links("Timm Thaler oder Das verkaufte Lachen", "James Krüss")
 },
 "alternativen": [
  {"produkt": "Der Räuber Hotzenplotz", "hersteller": "Otfried Preußler", "jahr": 1962, "wofuer": "Kasperl und Seppel jagen den Räuber – perfekt zum Vorlesen"},
  {"produkt": "Die kleine Hexe", "hersteller": "Otfried Preußler", "jahr": 1957, "wofuer": "eine junge Hexe will eine gute Hexe sein"},
  {"produkt": "Das doppelte Lottchen", "hersteller": "Erich Kästner", "jahr": 1949, "wofuer": "Zwillinge tauschen heimlich die Rollen"},
  {"produkt": "Jim Knopf und Lukas der Lokomotivführer", "hersteller": "Michael Ende", "jahr": 1960, "wofuer": "Reise mit der Lokomotive Emma"},
  {"produkt": "Eine Woche voller Samstage", "hersteller": "Paul Maar", "jahr": 1973, "wofuer": "das freche Sams mit den Wunschpunkten"},
  {"produkt": "Heidi", "hersteller": "Johanna Spyri", "jahr": "1880/81", "wofuer": "Bergkind in den Alpen; gemeinfrei"}
 ],
 "fuer_wen": "Kinder ab ca. 8 Jahren; zum Vorlesen ab ca. 6",
 "lesezeit_ca_h": 3,
 "gemeinfrei": False,
 "quellen": [
  q("Uni Köln (ALEKI): Erich Kästner – Biografie (PDF)", "https://aleki.uni-koeln.de/sites/aleki/user_upload/Material/Ausstellungen/Kaestner_Bio-fuers_web.pdf", "fachstelle"),
  q("DNB Mediengeschichte: Emil and the Detectives", "https://mediengeschichte.dnb.de/DBSMZBN/Content/EN/MassMedia/10-medienbeispiel-emil-und-die-detektive-en.html", "bibliothek"),
  q("deutschland.de: Erich Kästner – Autorenporträt", "https://www.deutschland.de/de/topic/kultur/erich-kaestner-autor-portrait", "presse")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "bei Bedarf"
})

# 17 --------------------------------------------------------------------------
K.append({
 "id": "jugendbuch-fantasy",
 "name": "Jugendbuch & Fantasy",
 "warum_wichtig": "Deutschsprachige Fantasy und Jugendbücher sind Welterfolge – von Phantásien bis zur Mühle im Koselbruch.",
 "gral": {
  "produkt": "Die unendliche Geschichte",
  "hersteller": "Michael Ende",
  "jahr": 1979,
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Original deutsch (Thienemann), zweifarbig gedruckt.",
  "preis_ca_eur": 22,
  "preis_hinweis": "gebunden ca. 20–26 € (aus Wissen, nicht einzeln geprüft)",
  "warum": "Der gehänselte Bastian stiehlt ein Buch, liest darin von Atréju und dem bedrohten Land Phantásien – und wird selbst Teil der Geschichte. Ende schrieb ein Buch über das Lesen und die Macht der Fantasie; die Originalausgabe ist zweifarbig gedruckt, eine Farbe für Bastians Welt, eine für Phantásien. Übersetzt in über 40 Sprachen; die Verkaufsangaben schwanken zwischen rund 9 und 10 Millionen.",
  "einzigartig": {
   "was_nur_er_kann": "Ein Fantasy-Roman, der seinen eigenen Leser zum Helden macht – das Buch im Buch.",
   "gegenueber": "‚Krabat‘ ist dunkler und kürzer; Funkes ‚Tintenherz‘ greift die Idee der Figuren, die aus Büchern steigen, als Abenteuerreihe auf. Ende ist philosophischer.",
   "beleg": "Deutsche Biographie (45 Sprachen); Uni Köln (rund 10 Mio., 40 Sprachen); Thienemann (über 9 Mio., 41 Sprachen) – Angaben schwanken."
  },
  "links": links("Die unendliche Geschichte", "Michael Ende")
 },
 "preis_leistung": {
  "produkt": "Die unendliche Geschichte – gebraucht in der zweifarbigen Ausgabe",
  "hersteller": "Booklooker / Bibliothek",
  "preis_ca_eur": 8,
  "preis_hinweis": "gebraucht oft ca. 5–10 € (aus Wissen)",
  "warum": "Neu gebunden kostet das Buch um 20 € und mehr; gebraucht gibt es die zweifarbige Ausgabe deutlich günstiger. Beim Kauf auf den zweifarbigen Druck achten – nicht jede Ausgabe hat ihn, und er gehört zum Erlebnis.",
  "links": [booklooker("Die unendliche Geschichte"), amazon("Die unendliche Geschichte Michael Ende")]
 },
 "geheimtipp": {
  "produkt": "Krabat",
  "hersteller": "Otfried Preußler",
  "jahr": 1971,
  "preis_ca_eur": 10,
  "preis_hinweis": "Taschenbuch ca. 9–12 € (aus Wissen)",
  "warum": "Der Betteljunge Krabat wird Lehrling in einer Mühle, deren Meister schwarze Magie lehrt – und jedes Jahr stirbt einer der Gesellen. Nur Freundschaft, Liebe und Mut können den Bann brechen. Preußler griff eine sorbische Sage aus der Lausitz auf; 1972 erhielt das Buch den Deutschen Jugendliteraturpreis. International ist es weit weniger bekannt, als es verdient.",
  "einzigartig": {
   "was_nur_er_kann": "Dunkle Fantasy ohne Drachen und Schwertkampf: Magie als Verführung zur Macht, eingebettet in eine echte Landschaft und eine alte Volkssage.",
   "gegenueber": "Ende baut eine bunte Traumwelt, Preußler eine bedrückend wirkliche – ‚Krabat‘ ist das ernstere, dichtere Buch.",
   "beleg": "Wikipedia: Krabat (Roman) – Deutscher Jugendliteraturpreis 1972, sorbische Sage; Goethe-Institut (Moderne Märchen)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: ‚das beste deutsche Jugendbuch‘ – auch Erwachsene lesen es immer wieder, unheimlich und tröstlich zugleich. (aus Wissen, sinngemäß)",
  "gemeinfrei": False,
  "links": links("Krabat", "Preußler")
 },
 "alternativen": [
  {"produkt": "Momo", "hersteller": "Michael Ende", "jahr": 1973, "wofuer": "graue Herren stehlen den Menschen die Zeit – aktueller denn je"},
  {"produkt": "Tintenherz", "hersteller": "Cornelia Funke", "jahr": 2003, "wofuer": "Figuren steigen aus Büchern – erster Band einer Bestseller-Reihe"},
  {"produkt": "Herr der Diebe", "hersteller": "Cornelia Funke", "jahr": 2000, "wofuer": "Kinderbande in Venedig, Funkes internationaler Durchbruch (aus Wissen)"},
  {"produkt": "Tschick", "hersteller": "Wolfgang Herrndorf", "jahr": 2010, "wofuer": "Roadtrip zweier Außenseiter; Deutscher Jugendliteraturpreis 2011, über 2 Mio. verkauft"},
  {"produkt": "Rico, Oskar und die Tieferschatten", "hersteller": "Andreas Steinhöfel", "jahr": 2008, "wofuer": "witziger Kinderkrimi aus Berlin"},
  {"produkt": "Die Wolke", "hersteller": "Gudrun Pausewang", "jahr": 1987, "wofuer": "Atomunfall in Deutschland, Schulklassiker"}
 ],
 "fuer_wen": "ab ca. 10–12 Jahren; Erwachsene ebenso",
 "lesezeit_ca_h": 12,
 "gemeinfrei": False,
 "quellen": [
  q("Deutsche Biographie: Michael Ende", "https://www.deutsche-biographie.de/sfz126264.html", "nachschlagewerk"),
  q("michaelende.de: The Neverending Story", "https://michaelende.de/en/node/5", "verlag"),
  q("Uni Köln (ALEKI): Michael Ende – Annotationen 2020 (PDF)", "https://idsl2.phil-fak.uni-koeln.de/sites/aleki/user_upload/Material/Ausstellungen/Ende_Annotationen_2020.pdf", "fachstelle"),
  q("Wikipedia: Krabat (novel)", "https://en.wikipedia.org/wiki/Krabat_(novel)", "nachschlagewerk"),
  q("Wikipedia: Why We Took the Car (Tschick)", "https://en.wikipedia.org/wiki/Why_We_Took_the_Car", "nachschlagewerk")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "bei Bedarf (jährlich: Deutscher Jugendliteraturpreis)"
})

# 18 --------------------------------------------------------------------------
K.append({
 "id": "lyrik",
 "name": "Lyrik",
 "warum_wichtig": "Gedichte sind die dichteste Form der Sprache – und von Goethe bis Kaléko das, was viele Menschen auswendig im Kopf tragen.",
 "gral": {
  "produkt": "Der ewige Brunnen",
  "hersteller": "Anthologie, hg. von Ludwig Reiners (1955), Neuausgabe von Dirk von Petersdorff (2023)",
  "jahr": "1955 / 2023",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "C.H. Beck, Neuausgabe 2023, rund 1.170 Seiten.",
  "preis_ca_eur": 28,
  "preis_hinweis": "gebunden 28 €, E-Book ca. 22 € (Stand der Recherche)",
  "warum": "Seit 1955 die Hausbibliothek der deutschen Gedichte: von den Anfängen über Goethe, Heine und Rilke bis zur Gegenwart, geordnet nach Lebensthemen wie Liebe, Natur, Kindheit, Alter und Tod. Die Neuausgabe von 2023 bringt mehr Dichterinnen als je zuvor und erstmals auch einige Songtexte. Sie gilt als eine der meistverkauften Sammlungen deutscher Gedichte.",
  "einzigartig": {
   "was_nur_er_kann": "Ein einziger Band, in dem man zu fast jedem Lebensanlass das passende Gedicht findet – geordnet nach Themen statt nach Epochen.",
   "gegenueber": "‚Der neue Conrady‘ ist umfangreicher und streng chronologisch – besser zum Studieren; ‚Der ewige Brunnen‘ ist besser zum Stöbern und Verschenken.",
   "beleg": "Perlentaucher (Neuausgabe 2023: 1167 Seiten, 28 €, ‚eine der meistverkauften Sammlungen‘); ebook.de / Börsenblatt (Preis)."
  },
  "links": links("Der ewige Brunnen", "Petersdorff")
 },
 "preis_leistung": {
  "produkt": "Klassische Gedichte kostenlos bei Projekt Gutenberg-DE",
  "hersteller": "Projekt Gutenberg-DE",
  "preis_ca_eur": 0,
  "warum": "Gedichte von Dichtern, die vor 1956 gestorben sind – etwa Goethe, Heine, Eichendorff, Rilke, Morgenstern –, sind gemeinfrei und kostenlos online. Für eine handliche gedruckte Auswahl genügt eine Gedicht-Anthologie im Taschenbuch (meist unter 10 €, aus Wissen).",
  "links": [gutenberg(U_GB_START), amazon("Deutsche Gedichte Anthologie Taschenbuch")]
 },
 "geheimtipp": {
  "produkt": "Das lyrische Stenogrammheft",
  "hersteller": "Mascha Kaléko",
  "jahr": 1933,
  "preis_ca_eur": 12,
  "preis_hinweis": "Taschenbuch ca. 10–14 € (aus Wissen)",
  "warum": "Großstadtgedichte aus dem Berlin der frühen 1930er: Büroalltag, möblierte Zimmer, Liebe auf Zeit – lakonisch, witzig, traurig, in einfachen Reimen. Der Band erschien im Januar 1933 bei Rowohlt und war Kalékos Durchbruch, bevor die Nazis die jüdische Dichterin verfolgten. Bis 2012 wurden rund 300.000 Exemplare verkauft; um ihren 50. Todestag 2025 erlebte sie eine Renaissance.",
  "einzigartig": {
   "was_nur_er_kann": "Alltag als Gedicht – so zugänglich, dass gerade Menschen, die ‚keine Lyrik mögen‘, hier anfangen.",
   "gegenueber": "Rilke ist feierlich und anspruchsvoll; Kaléko spricht wie eine kluge Freundin – näher an Kästner und Tucholsky.",
   "beleg": "Jüdische Allgemeine (Durchbruch, Renaissance); Rowohlt-Rechteseite; Forschungsliteratur (rund 300.000 Exemplare bis 2012, wiedergegeben in der Recherche)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: ‚Gedichte, die man weiterschickt‘ – viele kennen einzelne Zeilen von Karten, ohne den Namen zu wissen. (aus Wissen, sinngemäß)",
  "gemeinfrei": False,
  "gemeinfrei_hinweis": "Kaléko † 1975 – gemeinfrei ab 1.1.2046.",
  "links": links("Das lyrische Stenogrammheft", "Kaléko")
 },
 "alternativen": [
  {"produkt": "Buch der Lieder", "hersteller": "Heinrich Heine", "jahr": 1827, "wofuer": "romantische Liebesgedichte, darunter die ‚Loreley‘; vielfach vertont; gemeinfrei"},
  {"produkt": "Neue Gedichte", "hersteller": "Rainer Maria Rilke", "jahr": "1907/08", "wofuer": "‚Der Panther‘ und andere Dinggedichte; gemeinfrei"},
  {"produkt": "Duineser Elegien", "hersteller": "Rainer Maria Rilke", "jahr": 1923, "wofuer": "Rilkes Hauptwerk – schwer, aber einzigartig; gemeinfrei"},
  {"produkt": "Mohn und Gedächtnis", "hersteller": "Paul Celan", "jahr": 1952, "wofuer": "mit der ‚Todesfuge‘, dem bekanntesten Gedicht über die Shoah"},
  {"produkt": "Laut und Luise", "hersteller": "Ernst Jandl", "jahr": 1966, "wofuer": "experimentelle, witzige Sprachspiele"},
  {"produkt": "Der neue Conrady", "hersteller": "hg. von Karl Otto Conrady", "jahr": 2000, "wofuer": "das große deutsche Gedichtbuch von den Anfängen bis zur Gegenwart, chronologisch, rund 1.300 Seiten"}
 ],
 "fuer_wen": "Einsteiger (zum Stöbern)",
 "lesezeit_ca_h": 25,
 "lesezeit_hinweis": "ganzes Buch; ein Gedicht 1–3 Minuten",
 "gemeinfrei": False,
 "quellen": [
  q("Perlentaucher: Dirk von Petersdorff (Hg.), Der ewige Brunnen", "https://www.perlentaucher.de/buch/dirk-von-petersdorff/der-ewige-brunnen.html", "kritik"),
  q("Uni Jena: Börsenblatt-Meldung zum ‚Ewigen Brunnen‘ (PDF)", "https://glw.uni-jena.de/igl_femedia/4532/boersenblatt-des-deutschen-buchhandels.pdf", "presse"),
  q("Jüdische Allgemeine: Mascha Kaléko – Großstadtdichterin mit sprühendem Witz", "https://www.juedische-allgemeine.de/kultur/grossstadtdichterin-mit-spruehendem-witz/", "presse"),
  q("Rowohlt Rights: Mascha Kaléko, Das lyrische Stenogrammheft", "https://www.rowohlt.de/verlag/rights/book/mascha-kaleko-das-lyrische-stenogrammheft-kleines-lesebuch-fuer-grosse-9783499117848", "verlag"),
  q("Projekt Gutenberg-DE (Startseite)", U_GB_START, "volltext")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "bei Bedarf"
})
