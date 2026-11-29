# Kategorien 1-6: Klassik, Romantik, Maerchen, Realismus, Moderne (Familienroman), Moderne (Kafka)
from bd_hilfe import amazon, booklooker, gutenberg, links, bild, q, GB

U_FAUST = GB + "johann-wolfgang-von-goethe/books/faust-eine-tragoedie/"
U_KOHLHAAS = GB + "heinrich-von-kleist/books/heinrich-von-kleist-michael-kohlhaas/"
U_SANDMANN = GB + "eta-hoffmann/books/eta-hoffmann-der-sandmann/"
U_SCHLEMIHL = GB + "adelbert-von-chamisso/books/chamisso-peter-schlemihls-wundersame-geschichte/"
U_KHM = GB + "brueder-grimm/books/kinder-und-hausmaerchen/"
U_HAUFF = GB + "wilhelm-hauff/books/wilhelm-hauffs-maerchen/"
U_EFFI = GB + "theodor-fontane/books/effi-briest-2/"
U_STOPF = GB + "wilhelm-raabe/books/wilhelm-raabe-stopfkuchen/"
U_BUDD = GB + "thomas-mann/books/buddenbrooks/"
U_RADETZKY = GB + "joseph-roth/books/radetzkymarsch/"
U_PROZESS = GB + "franz-kafka/books/der-prozess/"
U_TOP = "https://projekt-gutenberg.org/bibliothek/meistgelesen/"

K = []

# 1 ---------------------------------------------------------------------------
K.append({
 "id": "klassik-goethezeit",
 "name": "Klassik & Sturm und Drang",
 "warum_wichtig": "Um 1800 entsteht in Weimar die Sprache, aus der man bis heute zitiert – wer deutsche Literatur verstehen will, fängt hier an.",
 "gral": {
  "produkt": "Faust. Der Tragödie erster Teil",
  "hersteller": "Johann Wolfgang von Goethe",
  "jahr": 1808,
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Original deutsch. Verbreitetste günstige Ausgabe: Reclams Universal-Bibliothek – Faust I erschien dort 1867 als Band Nr. 1.",
  "preis_ca_eur": 4,
  "preis_hinweis": "Reclam-Heft ca. 3–5 € (aktueller Preis nicht einzeln geprüft; Buchpreisbindung)",
  "warum": "Ein Gelehrter, der alles studiert hat und doch nichts weiß, schließt eine Wette mit dem Teufel – und reißt dabei die junge Margarete (Gretchen) ins Unglück. Goethe arbeitete fast sein ganzes Leben an dem Stoff. Kaum ein deutsches Werk hat so viele Redewendungen in den Alltag geschickt, und es steht bis heute auf Lehr- und Spielplänen.",
  "einzigartig": {
   "was_nur_er_kann": "Verbindet Gelehrtendrama, Liebestragödie und Weltdeutung in Versen, die so eingängig sind, dass viele Wendungen Alltagssprache wurden (‚Gretchenfrage‘, ‚des Pudels Kern‘).",
   "gegenueber": "Schillers ‚Die Räuber‘ und Lessings ‚Nathan der Weise‘ sind straffer gebaut, haben aber weder diese Spannweite noch so viele geflügelte Worte.",
   "beleg": "Reclam-Verlagsgeschichte (Faust I = Nr. 1, 10.11.1867); Volltext bei Projekt Gutenberg-DE. Zitat-Wirkung: aus_wissen."
  },
  "links": links("Faust Der Tragödie erster Teil", "Goethe"),
  "bild": bild("Goethe (Stieler 1828).jpg", "Joseph Karl Stieler (1781–1858), Gemälde 1828", "Public Domain (gemeinfrei, laut Commons-Dateiseite)")
 },
 "preis_leistung": {
  "produkt": "Faust I – kostenlos bei Projekt Gutenberg-DE oder als Reclam-Heft",
  "hersteller": "Projekt Gutenberg-DE / Reclam",
  "preis_ca_eur": 0,
  "preis_hinweis": "online 0 €; Reclam-Heft ca. 3–5 €",
  "warum": "Der Text ist gemeinfrei: online und als E-Book kostenlos (Vorlage dort ist eine Reclam-Ausgabe). Gedruckt reicht das Reclam-Heft; wer Verständnishilfe will, nimmt eine Schulausgabe mit Worterklärungen.",
  "links": [gutenberg(U_FAUST), amazon("Faust I Reclam"), booklooker("Faust Der Tragödie erster Teil")]
 },
 "geheimtipp": {
  "produkt": "Michael Kohlhaas",
  "hersteller": "Heinrich von Kleist",
  "jahr": 1810,
  "preis_ca_eur": 3,
  "preis_hinweis": "Reclam-Heft ca. 2–4 € (aus Wissen); online kostenlos",
  "warum": "Ein Pferdehändler wird von einem Junker um zwei Pferde betrogen, findet vor Gericht kein Recht – und wird aus Gerechtigkeitssinn zum Brandstifter. Kleists Novelle ist auf rund 100 Seiten so dicht und atemlos erzählt wie ein moderner Thriller und fragt, wie weit man für sein Recht gehen darf.",
  "einzigartig": {
   "was_nur_er_kann": "Erzählt einen Rechtsfall mit der Kühle eines Protokolls und der Wucht einer Tragödie; der Name ‚Kohlhaas‘ steht bis heute für jemanden, der sein Recht ohne Rücksicht durchsetzt.",
   "gegenueber": "Goethes und Schillers Prosa ist ruhiger und belehrender; Kleists lange, nervöse Sätze treiben unaufhaltsam vorwärts.",
   "beleg": "aus_wissen; Volltext bei Projekt Gutenberg-DE (dort unter den 100 meistgelesenen Titeln)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: kurz, packend, ‚ein Thriller von 1810‘ – auch Leute, die Klassiker langweilig finden, lesen ihn oft in einem Rutsch. (aus Wissen, sinngemäß)",
  "gemeinfrei": True,
  "kostenlos_lesen_url": U_KOHLHAAS,
  "links": [gutenberg(U_KOHLHAAS)] + links("Michael Kohlhaas", "Kleist")
 },
 "alternativen": [
  {"produkt": "Die Leiden des jungen Werthers", "hersteller": "Johann Wolfgang von Goethe", "jahr": 1774, "wofuer": "Briefroman über eine unglückliche Liebe – gilt als erster Bestseller deutscher Sprache, löste europaweit das ‚Werther-Fieber‘ aus"},
  {"produkt": "Die Räuber", "hersteller": "Friedrich Schiller", "jahr": 1781, "wofuer": "Sturm-und-Drang-Drama über zwei verfeindete Brüder – laut, jung, rebellisch"},
  {"produkt": "Nathan der Weise", "hersteller": "Gotthold Ephraim Lessing", "jahr": 1779, "wofuer": "das Toleranz-Stück mit der Ringparabel"},
  {"produkt": "Woyzeck (Fragment)", "hersteller": "Georg Büchner", "jahr": "1836/37", "wofuer": "ein armer Soldat als tragischer Held – wirkt wie ein Stück des 20. Jahrhunderts"}
 ],
 "fuer_wen": "Einsteiger mit etwas Ausdauer; mit kommentierter Ausgabe gut machbar",
 "lesezeit_ca_h": 4,
 "gemeinfrei": True,
 "kostenlos_lesen_url": U_FAUST,
 "quellen": [
  q("Reclam: Der Reclam Verlag (Verlagsgeschichte, PDF)", "https://www.reclam.de/data/media/Der_Reclam_Verlag_2017.pdf", "verlag"),
  q("Revierpassagen: 150 Jahre Reclam-Hefte", "https://www.revierpassagen.de/46697/gewiss-nicht-immer-geliebt-aber-guenstig-gelesen-seit-150-jahren-gibt-es-die-reclam-heftchen/20171114_1601", "presse"),
  q("Projekt Gutenberg-DE: Faust", U_FAUST, "volltext"),
  q("Freies Deutsches Hochstift: Materialsammlung Werther (erster Bestseller deutscher Sprache)", "https://freies-deutsches-hochstift.de/assets/downloads/materialsammlung-werther.pdf", "fachstelle"),
  q("ZDF heute: Goethes Werther wird 250", "https://www.zdfheute.de/wissen/die-leiden-des-jungen-werther-goethe-100.html", "presse")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "bei Bedarf (Klassiker; nur Preise schwanken)"
})

# 2 ---------------------------------------------------------------------------
K.append({
 "id": "romantik",
 "name": "Romantik: das Unheimliche und die Sehnsucht",
 "warum_wichtig": "Die Romantik prägte das Unheimliche, die ‚blaue Blume‘ und frühe Horror-Motive – vieles, was heute in Fantasy und Gruselfilm steckt, beginnt hier.",
 "gral": {
  "produkt": "Der Sandmann",
  "hersteller": "E. T. A. Hoffmann",
  "jahr": 1816,
  "jahr_hinweis": "erschienen in ‚Nachtstücke‘, Band 1 (Erstdruck auf 1817 datiert)",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Original deutsch; als Einzelausgabe z. B. bei Reclam, frei bei Projekt Gutenberg-DE.",
  "preis_ca_eur": 3,
  "preis_hinweis": "Reclam-Heft ca. 2–4 € (aus Wissen)",
  "warum": "Der Student Nathanael glaubt, ein Schreckgespenst seiner Kindheit verfolge ihn, und verliebt sich in die schöne Olimpia – die sich als Automate entpuppt. Hoffmann lässt offen, ob das Grauen echt ist oder im Kopf entsteht. Sigmund Freud machte die Erzählung 1919 zum Hauptbeispiel seines Aufsatzes ‚Das Unheimliche‘; Offenbachs Oper ‚Hoffmanns Erzählungen‘ und das Ballett ‚Coppélia‘ greifen sie auf.",
  "einzigartig": {
   "was_nur_er_kann": "Eine der frühesten und bis heute bekanntesten Erzählungen über einen Menschen, der sich in eine Maschine verliebt – im Zeitalter künstlicher Intelligenz überraschend aktuell.",
   "gegenueber": "Eichendorffs ‚Taugenichts‘ zeigt die heitere, Novalis die philosophische Romantik; keine hat so stark auf Psychologie, Oper und Horror gewirkt.",
   "beleg": "aus_wissen (Freud, ‚Das Unheimliche‘, 1919; Offenbach; Coppélia); Volltext gemeinfrei bei Projekt Gutenberg-DE."
  },
  "links": links("Der Sandmann", "E.T.A. Hoffmann"),
  "bild": bild("E.T.A. Hoffmann Selbstportrait.jpg", "E. T. A. Hoffmann (Selbstbildnis, vor 1822)", "Public Domain (gemeinfrei, laut Commons-Dateiseite)")
 },
 "preis_leistung": {
  "produkt": "Der Sandmann – kostenlos online oder als Reclam-Heft",
  "hersteller": "Projekt Gutenberg-DE / Reclam",
  "preis_ca_eur": 0,
  "preis_hinweis": "online 0 €; gedruckt ca. 2–4 €",
  "warum": "Rund 50 Seiten, gemeinfrei: online und als E-Book kostenlos, gedruckt für wenige Euro; Schulausgaben erklären die schwierigen Stellen.",
  "links": [gutenberg(U_SANDMANN), amazon("Der Sandmann Reclam")]
 },
 "geheimtipp": {
  "produkt": "Peter Schlemihls wundersame Geschichte",
  "hersteller": "Adelbert von Chamisso",
  "jahr": 1814,
  "preis_ca_eur": 4,
  "preis_hinweis": "Reclam-Heft ca. 3–4 € (aus Wissen); online kostenlos",
  "warum": "Ein junger Mann verkauft dem ‚Mann im grauen Rock‘ seinen Schatten gegen einen nie leeren Glückssäckel – und merkt, dass ihn ohne Schatten niemand mehr ansehen will. Chamisso erzählt das wie ein Märchen für Erwachsene: leicht, witzig und traurig zugleich, in einem Abend gelesen.",
  "einzigartig": {
   "was_nur_er_kann": "Eine einzige, sofort verständliche Idee – der verkaufte Schatten – trägt eine ganze Geschichte über Außenseitertum und die Macht des Geldes.",
   "gegenueber": "Faust verkauft seine Seele im großen Weltdrama; Schlemihl verkauft ‚nur‘ seinen Schatten – gerade das Kleine macht es so unheimlich alltäglich.",
   "beleg": "Erstausgabe Nürnberg 1814, hg. von Fouqué (laut Projekt Gutenberg-DE); Wirkung: aus_wissen."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: ‚das schönste kleine Buch der Romantik‘ – in einer Stunde gelesen, lange im Kopf. (aus Wissen, sinngemäß)",
  "gemeinfrei": True,
  "kostenlos_lesen_url": U_SCHLEMIHL,
  "links": [gutenberg(U_SCHLEMIHL)] + links("Peter Schlemihls wundersame Geschichte", "Chamisso")
 },
 "alternativen": [
  {"produkt": "Aus dem Leben eines Taugenichts", "hersteller": "Joseph von Eichendorff", "jahr": 1826, "wofuer": "die heitere, musikalische Romantik – Wanderlust pur"},
  {"produkt": "Heinrich von Ofterdingen", "hersteller": "Novalis", "jahr": 1802, "wofuer": "Ursprung der ‚blauen Blume‘, des Symbols romantischer Sehnsucht (unvollendet)"},
  {"produkt": "Der goldne Topf", "hersteller": "E. T. A. Hoffmann", "jahr": 1814, "wofuer": "‚Märchen aus der neuen Zeit‘ – Fantasy mitten in Dresden"},
  {"produkt": "Des Knaben Wunderhorn", "hersteller": "Achim von Arnim / Clemens Brentano", "jahr": "1805–1808", "wofuer": "Sammlung alter Volkslieder, Quelle für viele spätere Vertonungen"}
 ],
 "fuer_wen": "Einsteiger (kurz)",
 "lesezeit_ca_h": 1.5,
 "gemeinfrei": True,
 "kostenlos_lesen_url": U_SANDMANN,
 "quellen": [
  q("Projekt Gutenberg-DE: Der Sandmann", U_SANDMANN, "volltext"),
  q("Projekt Gutenberg-DE: Peter Schlemihls wundersame Geschichte", U_SCHLEMIHL, "volltext"),
  q("Projekt Gutenberg-DE: E. T. A. Hoffmann (Autorenseite)", GB + "eta-hoffmann/", "volltext")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "bei Bedarf (Klassiker)"
})

# 3 ---------------------------------------------------------------------------
K.append({
 "id": "maerchen",
 "name": "Märchen",
 "warum_wichtig": "Rotkäppchen, Hänsel und Gretel, Schneewittchen: Die Sammlung der Brüder Grimm ist das deutschsprachige Buch, das die Welt am besten kennt.",
 "gral": {
  "produkt": "Kinder- und Hausmärchen",
  "hersteller": "Jacob und Wilhelm Grimm",
  "jahr": "1812/1815",
  "jahr_hinweis": "erste Ausgabe in zwei Bänden; Ausgabe letzter Hand 1857 mit rund 200 Märchen plus Kinderlegenden",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Original deutsch; vollständig frei bei Projekt Gutenberg-DE; gedruckt in vielen Gesamtausgaben.",
  "preis_ca_eur": 10,
  "preis_hinweis": "vollständige Gesamtausgaben im Buchhandel ab ca. 10 € (aus Wissen, nicht einzeln geprüft); online kostenlos",
  "warum": "Die Brüder sammelten Erzählungen aus mündlicher und schriftlicher Überlieferung und überarbeiteten sie über sieben Auflagen zu dem Ton, den alle kennen. Das Goethe-Institut nennt die Sammlung das meistgelesene, meistverkaufte und meistübersetzte deutschsprachige Buch; Übersetzungen gibt es in über 160 Sprachen. Die handschriftlich korrigierten Handexemplare der Grimms gehören seit 2005 zum UNESCO-Weltdokumentenerbe.",
  "einzigartig": {
   "was_nur_er_kann": "Fast jedes Kind der Welt kennt mindestens eine Geschichte daraus – oft ohne zu wissen, dass sie aus diesem Buch stammt, vom Bilderbuch bis zum Zeichentrickfilm.",
   "gegenueber": "Bechstein, Hauff oder Musäus sammelten bzw. schrieben ebenfalls Märchen, erreichten aber bei weitem nicht diese weltweite Verbreitung.",
   "beleg": "Goethe-Institut (meistgelesen/-verkauft/-übersetzt); deutschland.de (über 160 Sprachen); Grimmwelt Kassel (UNESCO 2005)."
  },
  "links": links("Kinder- und Hausmärchen vollständige Ausgabe", "Brüder Grimm")
 },
 "preis_leistung": {
  "produkt": "Kostenlos: vollständige Ausgabe bei Projekt Gutenberg-DE (auch als EPUB)",
  "hersteller": "Projekt Gutenberg-DE",
  "preis_ca_eur": 0,
  "warum": "Alle Märchen der Gesamtausgabe sind gemeinfrei und online wie als E-Book kostenlos – dort gehört der Titel zu den meistgelesenen. Wer die wissenschaftliche Fassung mit den Anmerkungen der Grimms sucht, greift zur dreibändigen Reclam-Ausgabe, herausgegeben von Heinz Rölleke (aus Wissen).",
  "links": [gutenberg(U_KHM), amazon("Kinder- und Hausmärchen Rölleke Reclam")]
 },
 "geheimtipp": {
  "produkt": "Märchen (u. a. ‚Das kalte Herz‘, ‚Kalif Storch‘, ‚Zwerg Nase‘)",
  "hersteller": "Wilhelm Hauff",
  "jahr": "1826–1828",
  "preis_ca_eur": 6,
  "preis_hinweis": "Taschenbuch ca. 5–10 € (aus Wissen); online kostenlos",
  "warum": "Hauff erfand seine Märchen selbst und bettete sie in spannende Rahmenhandlungen ein – eine Karawane in der Wüste, ein Wirtshaus im Spessart. ‚Das kalte Herz‘ über einen Schwarzwälder Köhler, der sein Herz gegen ein steinernes tauscht, ist eine der stärksten deutschen Erzählungen über Gier.",
  "einzigartig": {
   "was_nur_er_kann": "Kunstmärchen mit Romanspannung: Geschichten in Geschichten, orientalische Kulisse neben deutschem Wald.",
   "gegenueber": "Grimms Märchen sind kurz und schlicht; Hauffs sind länger, ausgeschmückter und haben einen erkennbaren Erzähler.",
   "beleg": "Volltexte bei Projekt Gutenberg-DE (‚Das kalte Herz‘ im Märchenalmanach auf das Jahr 1828)."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: ‚Das kalte Herz‘ bleibe ein Leben lang hängen – düsterer und erwachsener als die Grimms. (aus Wissen, sinngemäß)",
  "gemeinfrei": True,
  "kostenlos_lesen_url": U_HAUFF,
  "links": [gutenberg(U_HAUFF)] + links("Hauff Märchen Das kalte Herz", "Wilhelm Hauff")
 },
 "alternativen": [
  {"produkt": "Deutsches Märchenbuch", "hersteller": "Ludwig Bechstein", "jahr": 1845, "wofuer": "im 19. Jahrhundert sehr verbreitete Sammlung, teils dieselben Stoffe"},
  {"produkt": "Deutsche Sagen", "hersteller": "Jacob und Wilhelm Grimm", "jahr": "1816–1818", "wofuer": "Sagen statt Märchen: Orte, Geister, Riesen"},
  {"produkt": "Volksmärchen der Deutschen", "hersteller": "Johann Karl August Musäus", "jahr": "1782–1786", "wofuer": "ironisch erzählte Vorläufer der Grimms, u. a. Rübezahl"},
  {"produkt": "Undine", "hersteller": "Friedrich de la Motte Fouqué", "jahr": 1811, "wofuer": "Kunstmärchen über eine Wasserfrau, die eine Seele sucht"}
 ],
 "fuer_wen": "Einsteiger, Familie, Vorlesen",
 "lesezeit_ca_h": 20,
 "lesezeit_hinweis": "ganze Sammlung; ein einzelnes Märchen 5–15 Minuten",
 "gemeinfrei": True,
 "kostenlos_lesen_url": U_KHM,
 "quellen": [
  q("Goethe-Institut: Märchen der Gebrüder Grimm", "https://www.goethe.de/lrn/prj/mlg/mad/gri/de8832539.htm", "fachstelle"),
  q("deutschland.de: Grimms Märchen – Bedeutung weltweit", "https://www.deutschland.de/de/topic/kultur/grimms-maerchen-deutschland-bedeutung-weltweit", "presse"),
  q("Grimmwelt Kassel: The Children's and Household Tales", "https://www.grimmwelt.de/en/journal/the-childrens-and-household-tales", "museum"),
  q("Projekt Gutenberg-DE: Kinder- und Hausmärchen", U_KHM, "volltext"),
  q("Projekt Gutenberg-DE: Wilhelm Hauffs Märchen", U_HAUFF, "volltext")
 ],
 "sicherheit": "belegt",
 "neu_pruefen": "bei Bedarf (Klassiker)"
})

# 4 ---------------------------------------------------------------------------
K.append({
 "id": "realismus",
 "name": "Realismus: der Gesellschaftsroman des 19. Jahrhunderts",
 "warum_wichtig": "Zwischen 1850 und 1900 lernt der deutsche Roman, ganz normale Menschen und die Zwänge ihrer Gesellschaft genau zu zeigen.",
 "gral": {
  "produkt": "Effi Briest",
  "hersteller": "Theodor Fontane",
  "jahr": 1895,
  "jahr_hinweis": "Buchausgabe 1895 (teils auf 1896 datiert), vorher Vorabdruck in einer Zeitschrift (aus Wissen)",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Original deutsch; viele günstige Schul- und Taschenbuchausgaben, frei bei Projekt Gutenberg-DE.",
  "preis_ca_eur": 7,
  "preis_hinweis": "Reclam/Schulausgabe ca. 5–8 € (aus Wissen); online kostenlos",
  "warum": "Die 17-jährige Effi wird mit einem mehr als doppelt so alten Baron verheiratet, langweilt sich in der Provinz und hat eine kurze Affäre – Jahre später zerstört ein gefundener Briefstapel ihr Leben. Fontane urteilt nicht, sondern zeigt mit leiser Ironie, wie starre Ehrbegriffe Menschen zerdrücken. Thomas Mann schrieb 1919 sinngemäß, selbst eine auf sechs Bände geschrumpfte Romanbibliothek müsse ‚Effi Briest‘ enthalten.",
  "einzigartig": {
   "was_nur_er_kann": "Erzählt eine Tragödie fast nur in Gesprächen und Andeutungen – das Wichtigste passiert zwischen den Zeilen.",
   "gegenueber": "Flauberts ‚Madame Bovary‘ und Tolstois ‚Anna Karenina‘ behandeln ein ähnliches Thema dramatischer; Fontane ist leiser, ironischer und genauer im Ton seiner Zeit.",
   "beleg": "Thomas Mann 1919 (Anzeige von Wandreys Fontane-Buch, zitiert vom Literaturportal der Uni Göttingen); bei Projekt Gutenberg-DE unter den 20 meistgelesenen Titeln."
  },
  "links": links("Effi Briest", "Fontane"),
  "bild": bild("Theodor Fontane Breitbach.jpg", "Carl Breitbach (1833–1904), Gemälde 1883", "Public Domain (PD-Art, laut Commons-Dateiseite)")
 },
 "preis_leistung": {
  "produkt": "Effi Briest – kostenlos online, gedruckt als Schulausgabe",
  "hersteller": "Projekt Gutenberg-DE / diverse Schulverlage",
  "preis_ca_eur": 0,
  "preis_hinweis": "online 0 €; gedruckt ca. 5–8 €",
  "warum": "Gemeinfrei: bei Projekt Gutenberg-DE vollständig, auch als EPUB. Gedruckt gibt es günstige Schulausgaben mit Worterklärungen; in praktisch jeder Stadtbibliothek und Onleihe vorhanden.",
  "links": [gutenberg(U_EFFI), amazon("Effi Briest Reclam"), booklooker("Effi Briest")]
 },
 "geheimtipp": {
  "produkt": "Stopfkuchen. Eine See- und Mordgeschichte",
  "hersteller": "Wilhelm Raabe",
  "jahr": 1891,
  "preis_ca_eur": 8,
  "preis_hinweis": "Taschenbuch ca. 6–10 € (aus Wissen); online kostenlos",
  "warum": "Heinrich Schaumann, als Kind wegen seiner Fresslust ‚Stopfkuchen‘ verspottet, hat sich auf einen verrufenen Hof zurückgezogen – und löst beim Kaffee ganz nebenbei einen alten Mordfall. Raabe erzählt das als langen Monolog voller Witz und mit überraschender Auflösung. Kenner zählen das Buch zu den raffiniertesten Romanen des Realismus (aus Wissen).",
  "einzigartig": {
   "was_nur_er_kann": "Ein Krimi, als gemütliches Kaffeegespräch getarnt – und ein verlachter Außenseiter als heimlicher Held.",
   "gegenueber": "Fontane und Storm erzählen geradlinig; Raabe verschachtelt Zeit und Perspektive fast wie ein Autor des 20. Jahrhunderts.",
   "beleg": "aus_wissen; Volltext bei Projekt Gutenberg-DE."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: anfangs sperrig, dann ‚der witzigste Klassiker, den kaum einer kennt‘. (aus Wissen, sinngemäß)",
  "gemeinfrei": True,
  "kostenlos_lesen_url": U_STOPF,
  "links": [gutenberg(U_STOPF)] + links("Stopfkuchen", "Raabe")
 },
 "alternativen": [
  {"produkt": "Der Schimmelreiter", "hersteller": "Theodor Storm", "jahr": 1888, "wofuer": "düstere Deichgeschichte von der Nordsee, Schulklassiker"},
  {"produkt": "Die Judenbuche", "hersteller": "Annette von Droste-Hülshoff", "jahr": 1842, "wofuer": "frühe Kriminalnovelle aus einem westfälischen Dorf"},
  {"produkt": "Romeo und Julia auf dem Dorfe", "hersteller": "Gottfried Keller", "jahr": 1856, "wofuer": "tragische Liebesnovelle aus der Schweiz"},
  {"produkt": "Der Stechlin", "hersteller": "Theodor Fontane", "jahr": 1898, "wofuer": "Fontanes Altersroman, fast nur Gespräche – für Fortgeschrittene"}
 ],
 "fuer_wen": "Einsteiger bis Fortgeschritten",
 "lesezeit_ca_h": 8,
 "gemeinfrei": True,
 "kostenlos_lesen_url": U_EFFI,
 "quellen": [
  q("Uni Göttingen: Theodor Fontane, Effi Briest (Literaturportal)", "https://www.uni-goettingen.de/de/701744.html", "fachstelle"),
  q("Projekt Gutenberg-DE: Effi Briest", U_EFFI, "volltext"),
  q("Projekt Gutenberg-DE: Meistgelesen (Top 100)", U_TOP, "statistik"),
  q("Projekt Gutenberg-DE: Stopfkuchen", U_STOPF, "volltext")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "bei Bedarf (Klassiker)"
})

# 5 ---------------------------------------------------------------------------
K.append({
 "id": "moderne-familienroman",
 "name": "Klassische Moderne: der große Familien- und Zeitroman",
 "warum_wichtig": "Um 1900 erzählt der deutschsprachige Roman vom Niedergang ganzer Welten – Familien, Stände, Kaiserreiche.",
 "gral": {
  "produkt": "Buddenbrooks. Verfall einer Familie",
  "hersteller": "Thomas Mann",
  "jahr": 1901,
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Original deutsch (S. Fischer); seit 1.1.2026 gemeinfrei, vollständig bei Projekt Gutenberg-DE.",
  "preis_ca_eur": 15,
  "preis_hinweis": "Taschenbuch ca. 13–16 € (aus Wissen); seit 2026 online kostenlos",
  "warum": "Vier Generationen einer Lübecker Kaufmannsfamilie, vom Wohlstand bis zum Ende der Firma: Mann war bei Erscheinen erst 26 und wurde damit berühmt. Die Schwedische Akademie verlieh ihm 1929 den Nobelpreis ausdrücklich ‚vor allem‘ für dieses Buch. Weil Thomas Mann 1955 starb, ist sein Werk in Deutschland seit dem 1. Januar 2026 gemeinfrei.",
  "einzigartig": {
   "was_nur_er_kann": "Die Nobelpreis-Begründung nennt ausdrücklich diesen Roman – das ist beim Literaturnobelpreis selten. Er verbindet Familiensaga, Wirtschaftsgeschichte und feine Ironie zu einem Buch, das sich wie eine Serie liest.",
   "gegenueber": "‚Der Zauberberg‘ ist gedanklich reicher, aber deutlich anspruchsvoller; ‚Buddenbrooks‘ ist der zugänglichere Einstieg in Thomas Mann.",
   "beleg": "nobelprize.org (Begründung 1929: ‚principally for his great novel, Buddenbrooks‘); netzpolitik.org, Public Domain Day 2026."
  },
  "links": links("Buddenbrooks", "Thomas Mann"),
  "bild": bild("Thomas Mann Nobelpreis 1929.jpg", "unbekannt (anonym), 1929", "Public Domain (laut Commons-Dateiseite)")
 },
 "preis_leistung": {
  "produkt": "Buddenbrooks – seit 2026 kostenlos bei Projekt Gutenberg-DE",
  "hersteller": "Projekt Gutenberg-DE",
  "preis_ca_eur": 0,
  "warum": "Der vollständige Text (Vorlage: ungekürztes Taschenbuch) ist online und als E-Book frei. Achtung: Frei ist nur Manns Originaltext – neue Kommentare, Nachworte, Übersetzungen und der Satz der Verlage bleiben geschützt. Gedruckt: Taschenbuch ca. 15 € oder gebraucht deutlich günstiger.",
  "links": [gutenberg(U_BUDD), booklooker("Buddenbrooks")]
 },
 "geheimtipp": {
  "produkt": "Radetzkymarsch",
  "hersteller": "Joseph Roth",
  "jahr": 1932,
  "preis_ca_eur": 12,
  "preis_hinweis": "Taschenbuch ca. 10–14 € (aus Wissen); online kostenlos",
  "warum": "Drei Generationen der Familie Trotta – ihr Aufstieg beginnt mit einer Lebensrettung in der Schlacht von Solferino – gehen mit der Habsburger Monarchie unter. Roth erzählt melancholisch, genau und in großen Bildern; Stefan Zweig nannte es sinngemäß ein Buch des Abschieds.",
  "einzigartig": {
   "was_nur_er_kann": "Der Untergang Österreich-Ungarns, erzählt an einer einzigen Familie – elegisch und ironisch zugleich.",
   "gegenueber": "Musils ‚Der Mann ohne Eigenschaften‘ behandelt dieselbe Zeit, ist aber unvollendet und um ein Vielfaches länger; Roth erzählt eine geschlossene Geschichte.",
   "beleg": "Volltext und Würdigung durch Stefan Zweig bei Projekt Gutenberg-DE."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: ‚das schönste Buch über das alte Österreich‘ – viele lesen es als Gegenstück zu Buddenbrooks. (aus Wissen, sinngemäß)",
  "gemeinfrei": True,
  "kostenlos_lesen_url": U_RADETZKY,
  "links": [gutenberg(U_RADETZKY)] + links("Radetzkymarsch", "Joseph Roth")
 },
 "alternativen": [
  {"produkt": "Der Zauberberg", "hersteller": "Thomas Mann", "jahr": 1924, "wofuer": "Sanatorium in Davos als Spiegel Europas vor 1914 – Thomas Mann für Fortgeschrittene, seit 2026 gemeinfrei"},
  {"produkt": "Der Mann ohne Eigenschaften", "hersteller": "Robert Musil", "jahr": "1930/1933", "wofuer": "unvollendeter Jahrhundertroman, eher Gedanken- als Handlungsroman"},
  {"produkt": "Traumnovelle", "hersteller": "Arthur Schnitzler", "jahr": 1926, "wofuer": "kurz, Wiener Moderne, Eifersucht und Begehren in einer Nacht"},
  {"produkt": "Die Welt von Gestern", "hersteller": "Stefan Zweig", "jahr": 1942, "wofuer": "Erinnerungen an Europa vor den Weltkriegen (Autobiografie, gemeinfrei)"}
 ],
 "fuer_wen": "Fortgeschritten (lang, aber gut lesbar)",
 "lesezeit_ca_h": 22,
 "gemeinfrei": True,
 "kostenlos_lesen_url": U_BUDD,
 "quellen": [
  q("nobelprize.org: Thomas Mann – Facts (Begründung 1929)", "https://www.nobelprize.org/prizes/literature/1929/mann/facts/", "preis"),
  q("netzpolitik.org: Public Domain Day 2026 – diese Werke sind ab heute gemeinfrei", "https://netzpolitik.org/2026/public-domain-day-diese-werke-sind-ab-heute-gemeinfrei/", "presse"),
  q("Wikisource: Author Thomas Mann (gemeinfrei ab 1.1.2026)", "https://wikisource.org/wiki/Author:Thomas_Mann", "volltext"),
  q("Projekt Gutenberg-DE: Buddenbrooks", U_BUDD, "volltext"),
  q("Projekt Gutenberg-DE: Radetzkymarsch", U_RADETZKY, "volltext")
 ],
 "sicherheit": "belegt",
 "neu_pruefen": "2027-01 (welche Mann-Ausgaben neu und günstig erscheinen)"
})

# 6 ---------------------------------------------------------------------------
K.append({
 "id": "moderne-kafka",
 "name": "Moderne: Kafka und das Rätselhafte",
 "warum_wichtig": "Kein deutschsprachiger Autor prägt das Denken weltweit so stark: Für das Ausgeliefertsein an anonyme Mächte gibt es in vielen Sprachen das Wort ‚kafkaesk‘.",
 "gral": {
  "produkt": "Der Proceß",
  "hersteller": "Franz Kafka",
  "jahr": 1925,
  "jahr_hinweis": "nach Kafkas Tod (1924) von Max Brod herausgegeben; geschrieben 1914/15 (aus Wissen)",
  "sprache_original": "Deutsch",
  "deutsche_ausgabe": "Original deutsch; seit 1995 gemeinfrei, vollständig bei Projekt Gutenberg-DE; viele günstige Taschenbuchausgaben.",
  "preis_ca_eur": 8,
  "preis_hinweis": "Taschenbuch/Reclam ca. 5–10 € (aus Wissen); online kostenlos",
  "warum": "Josef K. wird an seinem 30. Geburtstag verhaftet, ohne je zu erfahren warum – und verstrickt sich in ein Gericht, das überall und nirgends ist. Kafka wollte seine Manuskripte vernichtet haben; sein Freund Max Brod veröffentlichte sie trotzdem. In der großen Leserumfrage von Le Monde und Fnac 1999 nach den 100 Büchern des Jahrhunderts landete der Roman auf Platz 3.",
  "einzigartig": {
   "was_nur_er_kann": "Beschreibt eine albtraumhafte Bürokratie so nüchtern, als wäre sie normal – daraus entsteht das ‚Kafkaeske‘, das man bis heute auf Behörden, Überwachung und undurchschaubare Systeme anwendet.",
   "gegenueber": "Musil und Thomas Mann erklären ihre Welt ausführlich; Kafka erklärt nichts – gerade deshalb lässt sich der Roman auf jede Epoche beziehen.",
   "beleg": "Le Monde, ‚Les 100 livres du siècle‘ (1999), Platz 3; bei Projekt Gutenberg-DE unter den 20 meistgelesenen Titeln."
  },
  "links": links("Der Proceß", "Kafka"),
  "bild": bild("Franz Kafka, 1923.jpg", "unbekannter Fotograf, 1923", "Public Domain (anonym, laut Commons-Dateiseite)")
 },
 "preis_leistung": {
  "produkt": "Der Proceß – kostenlos online; Einstieg: ‚Die Verwandlung‘",
  "hersteller": "Projekt Gutenberg-DE",
  "preis_ca_eur": 0,
  "warum": "Kafka ist seit 1995 gemeinfrei; der ganze Roman steht kostenlos online, gedruckte Ausgaben kosten meist unter 10 €. Wer Kafka erst testen will, liest ‚Die Verwandlung‘ (rund 70 Seiten) – der schnellste Einstieg.",
  "links": [gutenberg(U_PROZESS), amazon("Kafka Der Proceß Taschenbuch"), booklooker("Der Proceß Kafka")]
 },
 "geheimtipp": {
  "produkt": "Jakob von Gunten",
  "hersteller": "Robert Walser",
  "jahr": 1909,
  "preis_ca_eur": 12,
  "preis_hinweis": "Taschenbuch ca. 10–14 € (aus Wissen)",
  "warum": "Ein junger Mann tritt in eine seltsame Dienerschule ein, in der man nur eines lernt: klein, höflich und gehorsam zu sein. Walser erzählt das als Tagebuch – verspielt, komisch und unheimlich zugleich. Kafka las Walser mit Begeisterung (aus Wissen); der Roman wirkt wie ein heller Zwilling von Kafkas Welten.",
  "einzigartig": {
   "was_nur_er_kann": "Macht aus Unterordnung eine fast fröhliche Lebenskunst – eine Erzählstimme, die es in der Literatur kein zweites Mal gibt.",
   "gegenueber": "Kafkas Helden kämpfen gegen das System; Walsers Jakob will freiwillig ein Niemand sein – heiterer, aber genauso abgründig.",
   "beleg": "aus_wissen."
  },
  "worauf_die_leute_schwoeren": "Sinngemäß: leise, merkwürdig, süchtig machend – Leser beschreiben Walser oft als den freundlicheren Verwandten Kafkas. (aus Wissen, sinngemäß)",
  "gemeinfrei": False,
  "gemeinfrei_hinweis": "Walser starb Ende 1956 – in Deutschland gemeinfrei ab 1. Januar 2027.",
  "links": links("Jakob von Gunten", "Robert Walser")
 },
 "alternativen": [
  {"produkt": "Die Verwandlung", "hersteller": "Franz Kafka", "jahr": 1915, "wofuer": "Einstieg: Gregor Samsa erwacht als Ungeziefer – rund 70 Seiten, gemeinfrei"},
  {"produkt": "Das Schloss", "hersteller": "Franz Kafka", "jahr": 1926, "wofuer": "zweiter großer Roman, noch rätselhafter (unvollendet)"},
  {"produkt": "Der Golem", "hersteller": "Gustav Meyrink", "jahr": 1915, "wofuer": "phantastischer Prag-Roman, damals ein Bestseller (aus Wissen); gemeinfrei"},
  {"produkt": "Die Aufzeichnungen des Malte Laurids Brigge", "hersteller": "Rainer Maria Rilke", "jahr": 1910, "wofuer": "Paris-Aufzeichnungen eines jungen Dichters, Wegbereiter des modernen Romans; gemeinfrei"}
 ],
 "fuer_wen": "Einsteiger bis Fortgeschritten (nicht lang, aber verstörend)",
 "lesezeit_ca_h": 7,
 "gemeinfrei": True,
 "kostenlos_lesen_url": U_PROZESS,
 "quellen": [
  q("Wikipedia: Le Monde's 100 Books of the Century", "https://en.wikipedia.org/wiki/Le_Monde%27s_100_Books_of_the_Century", "kanonliste"),
  q("Projekt Gutenberg-DE: Der Prozeß", U_PROZESS, "volltext"),
  q("Projekt Gutenberg-DE: Meistgelesen (Top 100)", U_TOP, "statistik")
 ],
 "sicherheit": "teilweise",
 "neu_pruefen": "2027-01 (Robert Walser wird gemeinfrei → kostenlos-Link ergänzen)"
})
