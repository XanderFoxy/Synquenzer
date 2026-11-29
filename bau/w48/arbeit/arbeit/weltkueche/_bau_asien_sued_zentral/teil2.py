# Südasien: Nepal, Bhutan, Malediven, Afghanistan
from teil1 import z, wp

LAENDER = [
{
 "land": "Nepal", "iso2": "NP", "kontinent": "Asien",
 "gerichte": [
  {
   "name": "Dal Bhat (Linsen mit Reis)",
   "original": "Dāl bhāt tarkārī",
   "kurz": "Linsensuppe, Reis, Gemüsecurry und frisch gestoßenes Achar auf einem Teller – das Essen, das Nepal zweimal am Tag satt und glücklich macht.",
   "herkunft": "Dal Bhat – Linsen (Dal) mit gekochtem Reis (Bhat) – ist in Nepal das tägliche Hauptessen, in vielen Familien zweimal am Tag. Dazu gehören Tarkari (Gemüsecurry), Achar (frisch gestoßenes oder eingelegtes Würzgemüse) und oft Saag (Blattgemüse); in höheren Lagen tritt an die Stelle des Reises oft Dhido, ein fester Brei aus Hirse, Buchweizen oder Mais. Das Gericht ist auch in Nordindien und Bangladesch verbreitet, gilt aber nirgends so sehr als Nationalgericht wie in Nepal; unter Trekkern kursiert der Spruch „Dal Bhat power, 24 hour“. Berühmt ist das Thakali-Set aus dem Kali-Gandaki-Tal, gewürzt mit Jimbu, einem getrockneten Himalaya-Lauchkraut.",
   "urrezept": "Linsen werden mit Kurkuma weich gekocht und zum Schluss mit in Ghee gerösteten Gewürzen wie Kreuzkümmel, Knoblauch oder Jimbu aromatisiert (Jhaneko). Dazu gibt es einfach gekochten Reis, ein trockenes Kartoffel- oder Blumenkohl-Tarkari, gebratenes Blattgemüse und ein frisch gestoßenes Tomaten- oder Rettich-Achar. Gegessen wird mit der rechten Hand, Nachschlag ist selbstverständlich.",
   "heute": "In Lokalen und Berghütten wird Dal Bhat als Teller-Set mit Nachschlag serviert. Thakali-Restaurants in Kathmandu und Pokhara bieten aufwendige Sets auf Messingtellern, oft mit Hühnchen- oder Hammelcurry.",
   "echt_tipps": [
    "Dal zum Schluss mit Jhaneko (in Ghee gerösteten Gewürzen) aromatisieren",
    "Achar frisch: geröstete Tomaten mit Timur (Nepal-Pfeffer) und Chili zerstoßen",
    "Tarkari, Saag und Achar gehören dazu – nicht nur Linsen und Reis",
    "Einen Löffel Ghee über den heißen Reis geben"
   ],
   "beruehmte_versionen": [
    {"wer": "Thakali-Küche aus dem Kali-Gandaki-Tal", "was": "Die Thakali aus dem Mustang-Distrikt sind für besonders sorgfältige Dal-Bhat-Sets bekannt, die in ganz Nepal als „Thakali Khana“ angeboten werden."}
   ],
   "zutaten": [
    z(300, "g", "Langkornreis"),
    z(200, "g", "rote oder gelbe Linsen (Masoor oder Mung Dal)"),
    z(1, "l", "Wasser (für die Linsen)"),
    z(1, "TL", "Kurkuma (aufgeteilt)"),
    z(2.5, "TL", "Salz (aufgeteilt)"),
    z(2, "EL", "Ghee"),
    z(1, "TL", "Kreuzkümmelsamen"),
    z(5, "Zehen", "Knoblauch (aufgeteilt)"),
    z(1, "TL", "Jimbu (optional) oder 1 Prise Asant"),
    z(500, "g", "Kartoffeln"),
    z(300, "g", "Blumenkohl"),
    z(1, "Stück", "Zwiebel"),
    z(1, "EL", "Ingwer-Knoblauch-Paste"),
    z(1, "TL", "Kreuzkümmel, gemahlen"),
    z(1, "TL", "Koriander, gemahlen"),
    z(0.5, "TL", "Chilipulver"),
    z(4, "EL", "Pflanzenöl (aufgeteilt)"),
    z(4, "Stück", "Tomaten (1 für das Tarkari, 3 für das Achar)"),
    z(1, "Stück", "grüne Chili"),
    z(0.5, "TL", "Timur oder Szechuanpfeffer"),
    z(0.5, "Bund", "Koriandergrün"),
    z(300, "g", "Blattspinat")
   ],
   "portionen": 4,
   "schritte": [
    "Linsen waschen, mit dem Wasser und 0,5 TL Kurkuma aufkochen, abschäumen und 25 Minuten weich köcheln; mit 1 TL Salz abschmecken.",
    "Reis waschen und garen.",
    "Für das Tarkari 2 EL Öl erhitzen, gehackte Zwiebel goldgelb braten, Ingwer-Knoblauch-Paste, Kreuzkümmel, Koriander, restliches Kurkuma und Chili kurz mitrösten. Kartoffelwürfel, Blumenkohlröschen, 1 gewürfelte Tomate, 1 TL Salz und einen Schluck Wasser zugeben und zugedeckt 20 Minuten garen.",
    "Für das Achar 3 Tomaten in einer trockenen Pfanne oder über der Flamme rösten, bis die Haut schwarz wird, dann schälen. Timur kurz rösten und mit Tomaten, Chili, 1 Knoblauchzehe und einer Prise Salz im Mörser zerstoßen; Koriander unterheben.",
    "Spinat mit 2 gehackten Knoblauchzehen in 2 EL Öl zusammenfallen lassen und leicht salzen.",
    "Für das Jhaneko Ghee erhitzen, Kreuzkümmel und 2 Knoblauchzehen in Scheiben goldbraun braten, Jimbu oder Asant kurz dazugeben und zischend in die Linsen gießen. Sofort den Deckel auflegen.",
    "Reis in die Mitte eines großen Tellers geben, Dal in einem Schälchen und Tarkari, Spinat und Achar rundherum anrichten."
   ],
   "zeit_min": 60,
   "schwierigkeit": "leicht",
   "quellen": [wp("Dal bhat", "Dal_bhat"), wp("Nepalese cuisine", "Nepalese_cuisine")]
  },
  {
   "name": "Momo (nepalesische Teigtaschen)",
   "original": "Momo",
   "kurz": "Saftige gedämpfte Teigtaschen mit einer würzig-scharfen Tomaten-Sesam-Soße – Nepals liebstes Straßenessen.",
   "herkunft": "Ob Momos von Tibet nach Nepal kamen oder umgekehrt, ist umstritten; meist gilt Tibet als Ursprung, und der tibetische Name wird auf ein nordwestchinesisches Wort für gedämpfte Brötchen zurückgeführt. Nach Nepal kamen sie der verbreiteten Darstellung nach mit Newar-Händlern, die über den Himalaya mit Lhasa handelten; nach 1959 brachten tibetische Flüchtlinge weitere Varianten nach Nepal und Indien. Im Kathmandutal wurden sie zu einem der beliebtesten Straßengerichte, klassisch mit Büffelfleisch gefüllt und mit einer Tomaten-Sesam-Soße serviert. Auch Tibet, Bhutan sowie Darjeeling und Sikkim in Indien haben eigene Momo-Traditionen; als Alltagsessen sind sie aber nirgends so allgegenwärtig wie in Nepal.",
   "urrezept": "Ein dünner Teig aus Weizenmehl und Wasser wird mit fein gehacktem Büffel- oder Yakfleisch, Zwiebeln, Ingwer, Knoblauch, Koriander und etwas Fett gefüllt, zu runden Säckchen oder Halbmonden gefaltet und im mehrstöckigen Topf gedämpft. Dazu gibt es ein Achar aus gerösteten Tomaten, Sesam und Timur.",
   "heute": "Heute gibt es Füllungen mit Hähnchen, Schwein, Gemüse oder Käse; Momos werden gebraten (Kothey), in scharfer Brühe serviert (Jhol Momo), in Chilisoße geschwenkt (C-Momo) oder frittiert. Momo-Läden gibt es inzwischen auch in Indien, Europa und Nordamerika.",
   "echt_tipps": [
    "Füllung mit etwas Fett und Wasser saftig halten, damit beim Reinbeißen Brühe austritt",
    "Teig hauchdünn, die Ränder dünner als die Mitte",
    "Achar aus gerösteten Tomaten, Sesam und Timur (Nepal-Pfeffer)",
    "Dämpfeinsatz einölen und nur 10–12 Minuten dämpfen"
   ],
   "beruehmte_versionen": [],
   "zutaten": [
    z(400, "g", "Weizenmehl"),
    z(220, "ml", "Wasser (für den Teig)"),
    z(1, "EL", "Pflanzenöl (für den Teig)"),
    z(500, "g", "Hähnchenschenkel-Hack (oder Schwein- oder Rinderhack mit Fett)"),
    z(1, "Stück", "Zwiebel"),
    z(4, "Stück", "Frühlingszwiebeln"),
    z(5, "Zehen", "Knoblauch (aufgeteilt)"),
    z(1, "Stück", "Ingwer (3 cm)"),
    z(0.5, "Bund", "Koriandergrün"),
    z(1, "TL", "Timur oder Szechuanpfeffer, gemahlen (aufgeteilt)"),
    z(2, "EL", "geschmolzene Butter oder Öl (für die Füllung)"),
    z(4, "EL", "kaltes Wasser (für die Füllung)"),
    z(2, "TL", "Salz (aufgeteilt)"),
    z(4, "Stück", "Tomaten"),
    z(3, "EL", "Sesam"),
    z(2, "Stück", "getrocknete rote Chilis"),
    z(0.5, "Stück", "Limette")
   ],
   "portionen": 4,
   "schritte": [
    "Mehl, 0,5 TL Salz, Öl und Wasser zu einem glatten, festen Teig kneten und abgedeckt 30 Minuten ruhen lassen.",
    "Hack mit fein gehackter Zwiebel, Frühlingszwiebeln, 3 Knoblauchzehen, geriebenem Ingwer, Koriander, 0,5 TL Timur, 1 TL Salz, Butter und Wasser verkneten und kalt stellen.",
    "Für das Achar Sesam ohne Fett goldbraun rösten. Tomaten in einer heißen Pfanne oder unter dem Grill rösten, bis die Haut stellenweise schwarz ist, Chilis kurz mitrösten.",
    "Tomaten, Chilis, Sesam, 2 Knoblauchzehen, restlichen Timur, 0,5 TL Salz und Limettensaft fein pürieren.",
    "Teig in zwei Rollen teilen, jeweils in 20 Stücke schneiden und zu dünnen Kreisen (etwa 8 cm) ausrollen, die Ränder besonders dünn.",
    "Je 1 TL Füllung in die Mitte setzen, den Rand rundum in kleinen Falten zusammenraffen und oben zudrehen – oder einfach zu Halbmonden falten.",
    "Dämpfeinsatz einölen, Momos mit etwas Abstand hineinsetzen und über kochendem Wasser 10–12 Minuten dämpfen.",
    "Sofort mit dem Achar servieren."
   ],
   "zeit_min": 100,
   "schwierigkeit": "mittel",
   "quellen": [wp("Momo (food)", "Momo_(food)"), wp("Nepalese cuisine", "Nepalese_cuisine")]
  }
 ]
},
{
 "land": "Bhutan", "iso2": "BT", "kontinent": "Asien",
 "gerichte": [
  {
   "name": "Ema Datshi (Chili-Käse-Eintopf)",
   "original": "Ema datshi",
   "kurz": "Chilis als Gemüse, geschmolzen in cremigem Käse – Bhutans Nationalgericht ist scharf, einfach und unvergesslich.",
   "herkunft": "Ema Datshi ist das bekannteste Gericht Bhutans; der Name bedeutet in Dzongkha „Chili-Käse“. In Bhutan gelten Chilis nicht als Gewürz, sondern als Gemüse und werden frisch oder getrocknet in großen Mengen gegessen. Wann Chilischoten nach Bhutan kamen, ist nicht genau belegt; sicher ist nur, dass sie aus Amerika stammen und sich erst nach dem 16. Jahrhundert in Asien verbreiteten. Der Käse Datshi wird aus Kuh- oder Yakmilch gemacht, und Ema Datshi wird fast täglich mit rotem Reis gegessen.",
   "urrezept": "Lange grüne oder getrocknete rote Chilis werden längs aufgeschnitten und mit Zwiebeln, etwas Öl oder Butter und Wasser gekocht. Zum Schluss kommt reichlich Datshi hinein, ein weicher, leicht säuerlicher Käse, der zu einer cremigen Soße schmilzt. Dazu gibt es roten Bhutan-Reis.",
   "heute": "Je nach Familie mit Tomaten, Knoblauch oder Koriander; Abwandlungen mit Kartoffeln (Kewa Datshi) oder Pilzen (Shamu Datshi) sind ebenso verbreitet. Für Touristen wird es oft milder gekocht. Im Ausland ersetzt man Datshi meist durch Feta, Hüttenkäse oder eine Mischung – das kommt nahe, ist aber nicht dasselbe.",
   "echt_tipps": [
    "Chilis sind die Hauptzutat, nicht die Würze",
    "Weicher, säuerlicher Käse, der schmilzt, ohne Fäden zu ziehen",
    "Nach Zugabe des Käses nicht mehr kräftig kochen, nur ziehen lassen",
    "Mit rotem Reis servieren"
   ],
   "beruehmte_versionen": [],
   "zutaten": [
    z(300, "g", "lange grüne Chilis (gemischt mild und scharf)"),
    z(1, "Stück", "Zwiebel"),
    z(2, "Stück", "Tomaten"),
    z(3, "Zehen", "Knoblauch"),
    z(1, "EL", "Butter oder Öl"),
    z(250, "ml", "Wasser"),
    z(150, "g", "Feta"),
    z(100, "g", "Hüttenkäse"),
    z(1, "Prise", "Salz (Vorsicht, Feta ist salzig)"),
    z(300, "g", "roter Reis (Bhutan) oder Naturreis")
   ],
   "portionen": 4,
   "schritte": [
    "Reis waschen und garen (roter Reis braucht etwa 25 Minuten).",
    "Chilis waschen und längs halbieren; wer es milder mag, entfernt die Kerne. Danach Hände gründlich waschen.",
    "Chilis mit der in Streifen geschnittenen Zwiebel, Butter und Wasser in einen Topf geben und zugedeckt 10 Minuten köcheln.",
    "Tomaten in Spalten und den angedrückten Knoblauch zugeben und 3 Minuten mitkochen.",
    "Feta zerbröseln, mit dem Hüttenkäse über die Chilis verteilen, Deckel auflegen und bei kleiner Hitze 3–5 Minuten schmelzen lassen. Den Topf nur schwenken, nicht rühren.",
    "Abschmecken und mit dem Reis servieren."
   ],
   "zeit_min": 35,
   "schwierigkeit": "leicht",
   "quellen": [wp("Ema datshi", "Ema_datshi"), wp("Bhutanese cuisine", "Bhutanese_cuisine")]
  }
 ]
},
{
 "land": "Malediven", "iso2": "MV", "kontinent": "Asien",
 "gerichte": [
  {
   "name": "Garudhiya (Thunfischbrühe)",
   "original": "Garudhiya",
   "kurz": "Eine klare, kräftige Brühe aus fangfrischem Thunfisch, am Tisch mit Limette, Chili und Zwiebel gewürzt – so schmeckt das Meer der Malediven.",
   "herkunft": "Garudhiya ist eine klare Fischbrühe aus Thunfisch und gilt als Nationalgericht der Malediven. Fisch, vor allem Echter Bonito und Gelbflossen-Thun, traditionell mit Angelrute und Leine gefangen, ist seit Jahrhunderten Grundlage von Ernährung und Handel des Inselstaats. Die Brühe ist ein ursprüngliches Essen der Fischerfamilien: Der frische Fang wird mit Wasser und Salz gekocht, abgeschäumt und mit Reis gegessen. Lange eingekocht entsteht daraus Rihaakuru, eine dicke, salzige Fischpaste, die als Würze dient.",
   "urrezept": "Nur Thunfisch in großen Stücken, Wasser und Salz, teils mit Curryblättern, Zwiebel und Chili. Gegessen wird die Brühe mit Reis, dazu Limette, rohe Zwiebel und scharfe Chili, manchmal auch mit Roshi (Fladenbrot).",
   "heute": "In Restaurants für Gäste wird Garudhiya oft kräftiger gewürzt. Rihaakuru gibt es in Familien selbst gemacht und als fertiges Produkt.",
   "echt_tipps": [
    "Nur fangfrischer Thunfisch, keine Konserve",
    "Nicht sprudelnd kochen und den Schaum gründlich abschöpfen, damit die Brühe klar bleibt",
    "Am Tisch selbst würzen: Limette, Chili, rohe Zwiebel",
    "Mit Reis servieren und nach Inselart mit der Hand mischen"
   ],
   "beruehmte_versionen": [],
   "zutaten": [
    z(1, "kg", "frischer Thunfisch (Bonito oder Gelbflossen), in großen Stücken"),
    z(1.5, "l", "Wasser"),
    z(2, "TL", "Salz"),
    z(1, "Stück", "Zwiebel"),
    z(1, "Zweig", "Curryblätter"),
    z(3, "Stück", "kleine scharfe Chilis"),
    z(300, "g", "Reis"),
    z(2, "Stück", "Limetten"),
    z(1, "Stück", "rote Zwiebel (zum Servieren)")
   ],
   "portionen": 4,
   "schritte": [
    "Fisch waschen und in große Stücke (etwa 5 cm) schneiden.",
    "Wasser mit Salz, der halbierten Zwiebel und den Curryblättern aufkochen.",
    "Fisch einlegen, wieder aufkochen lassen und den Schaum gründlich abschöpfen. Bei kleiner Hitze 15–20 Minuten sanft ziehen lassen, nicht sprudelnd kochen.",
    "Inzwischen Reis kochen, rote Zwiebel fein würfeln, Chilis hacken und Limetten in Spalten schneiden.",
    "Brühe und Fischstücke in Schalen füllen; jeder würzt selbst mit Limette, Zwiebel und Chili und gießt die Brühe über seinen Reis."
   ],
   "zeit_min": 40,
   "schwierigkeit": "leicht",
   "quellen": [wp("Garudhiya", "Garudhiya"), wp("Maldivian cuisine", "Maldivian_cuisine")]
  },
  {
   "name": "Mas Huni (Thunfisch-Kokos-Frühstück)",
   "original": "Mas huni",
   "kurz": "Thunfisch, frische Kokosnuss, Zwiebel, Chili und Limette, mit den Fingern vermengt und mit warmem Fladenbrot gegessen – das Frühstück der Malediven.",
   "herkunft": "Mas Huni ist das klassische maledivische Frühstück, gegessen mit warmem Roshi-Fladenbrot und süßem Tee. „Mas“ heißt auf Dhivehi Fisch, „huni“ geriebene Kokosnuss – beides ist auf den Atollen seit jeher reichlich vorhanden. Ursprünglich wurde geräucherter oder getrockneter Thunfisch verwendet, der sich in der Hitze lange hält. Heute nehmen viele Haushalte Thunfisch aus der Dose.",
   "urrezept": "Gekochter und zerpflückter oder geräucherter Thunfisch (Valhomas), frisch geriebene Kokosnuss, fein gehackte rote Zwiebel, kleine scharfe Chilis, Limettensaft und Salz werden mit den Fingern verrieben, damit sich die Aromen verbinden. Dazu gibt es Roshi, ein dünnes, ungesäuertes Fladenbrot.",
   "heute": "Häufig mit Dosenthunfisch, manchmal mit Curryblättern; in Hotels Teil des Frühstücksbuffets. In Roshi eingeschlagen und gebacken heißt die Füllung Masroshi, ein beliebter Snack.",
   "echt_tipps": [
    "Frisch geriebene Kokosnuss statt getrockneter Raspel",
    "Zwiebel und Chili mit Salz zwischen den Fingern zerreiben, bevor Fisch und Kokos dazukommen",
    "Ordentlich Limette und wirklich scharfe kleine Chilis",
    "Warmes, frisch gebackenes Roshi dazu"
   ],
   "beruehmte_versionen": [],
   "zutaten": [
    z(300, "g", "Thunfisch (Dose, abgetropft, oder gekochter frischer Thunfisch)"),
    z(150, "g", "frisch geriebene Kokosnuss (oder TK)"),
    z(1, "Stück", "rote Zwiebel"),
    z(2, "Stück", "kleine scharfe Chilis"),
    z(1, "Stück", "Limette"),
    z(0.5, "TL", "Salz"),
    z(4, "Stück", "Curryblätter (optional)"),
    z(250, "g", "Weizenmehl (für das Roshi)"),
    z(150, "ml", "warmes Wasser (für das Roshi)"),
    z(1, "EL", "Pflanzenöl (für das Roshi)"),
    z(1, "Prise", "Salz (für das Roshi)")
   ],
   "portionen": 4,
   "schritte": [
    "Mehl, Salz, Öl und Wasser zu einem weichen Teig kneten und 15 Minuten abgedeckt ruhen lassen.",
    "Zwiebel und Chilis sehr fein hacken, Curryblätter in feine Streifen schneiden. Alles mit dem Salz in einer Schüssel zwischen den Fingern zerreiben.",
    "Thunfisch zerpflücken, mit Kokos und Limettensaft zugeben und mit der Hand gründlich vermengen. Abschmecken.",
    "Teig in 8 Kugeln teilen und jeweils sehr dünn rund ausrollen.",
    "Fladen in einer trockenen, heißen Pfanne pro Seite 30–60 Sekunden backen, bis sich Blasen und braune Flecken zeigen; in einem Tuch warm halten.",
    "Mas Huni mit dem Roshi servieren: Stücke abreißen und damit die Mischung greifen."
   ],
   "zeit_min": 35,
   "schwierigkeit": "leicht",
   "quellen": [wp("Mas huni", "Mas_huni"), wp("Maldivian cuisine", "Maldivian_cuisine")]
  }
 ]
},
{
 "land": "Afghanistan", "iso2": "AF", "kontinent": "Asien",
 "gerichte": [
  {
   "name": "Kabuli Palau (Reis mit Lamm, Karotten und Rosinen)",
   "original": "Qābilī palaw (Kabuli palaw)",
   "kurz": "Locker gedämpfter Gewürzreis mit zartem Lamm, gekrönt von glänzenden Karottenstreifen, Rosinen und Nüssen – Afghanistans Festtagsessen.",
   "herkunft": "Qabili Palau, oft Kabuli Palau genannt, gilt als Nationalgericht Afghanistans. Woher der Name kommt, ist nicht sicher geklärt: Manche leiten ihn von der Hauptstadt Kabul ab, andere vom persischen „qābil“ (fähig, vortrefflich), weil das Gericht als Prüfstein für gute Köche gilt. Es gehört zur großen Pilaw-Familie, die von Persien über Zentralasien bis Indien reicht; das usbekische Plov und das persische Polo sind Verwandte, unterscheiden sich aber in Technik und Würze. Qabili Palau wird für Hochzeiten, Feiertage wie das Opferfest und für Gäste gekocht.",
   "urrezept": "Lammfleisch mit Knochen wird mit tief gebräunten Zwiebeln zu Brühe gekocht. Langkörniger Reis wird vorgegart, mit der gewürzten Brühe (Kreuzkümmel, Kardamom, Zimt, Nelken, schwarzer Pfeffer) und oft etwas karamellisiertem Zucker für die braune Farbe vermischt und im geschlossenen Topf gedämpft. Das Fleisch liegt unter dem Reis, obenauf kommen in Öl glasierte Karottenstreifen, Rosinen und oft Mandeln oder Pistazien.",
   "heute": "In der afghanischen Diaspora wird oft mit Rind oder Hähnchen gekocht und im Ofen gedämpft; meist wird Basmati verwendet. Restaurants servieren es gern üppig mit Pistazien und Mandeln.",
   "echt_tipps": [
    "Lockere, nicht klebende Körner durch Einweichen, kurzes Vorkochen und langsames Dämpfen",
    "Braune Farbe durch tief gebräunte Zwiebeln und eine Spur karamellisierten Zucker",
    "Karotten und Rosinen getrennt glasieren und erst obenauf legen",
    "Fleisch unter dem Reis verstecken und beim Servieren aufdecken"
   ],
   "beruehmte_versionen": [],
   "zutaten": [
    z(1, "kg", "Lammschulter mit Knochen, in großen Stücken"),
    z(500, "g", "Basmatireis"),
    z(2, "Stück", "Zwiebeln"),
    z(120, "ml", "Pflanzenöl (aufgeteilt)"),
    z(1.5, "l", "Wasser"),
    z(300, "g", "Karotten"),
    z(150, "g", "dunkle Rosinen"),
    z(50, "g", "Mandelstifte oder Pistazien"),
    z(1, "EL", "Zucker (aufgeteilt)"),
    z(2, "TL", "Kreuzkümmel, gemahlen"),
    z(1, "TL", "Kardamom, gemahlen"),
    z(0.5, "TL", "Zimt"),
    z(0.5, "TL", "Nelken, gemahlen"),
    z(1, "TL", "schwarzer Pfeffer"),
    z(3, "TL", "Salz (plus Salz für das Reiswasser)")
   ],
   "portionen": 6,
   "schritte": [
    "Reis waschen, bis das Wasser klar bleibt, und 1 Stunde in kaltem Wasser einweichen.",
    "Zwiebeln fein hacken und in 80 ml Öl bei mittlerer Hitze etwa 15 Minuten tief braun braten.",
    "Lamm zugeben, rundum anbraten, salzen und mit dem Wasser aufgießen. Aufkochen, abschäumen und zugedeckt etwa 75 Minuten köcheln, bis das Fleisch zart ist.",
    "Karotten in Streichholzstreifen schneiden und im restlichen Öl mit 1 TL Zucker 4 Minuten braten. Rosinen 1 Minute mitbraten, bis sie prall sind, Nüsse kurz mitrösten und alles beiseitestellen.",
    "Fleisch herausnehmen. Restlichen Zucker in einem kleinen Topf mit 1 EL Öl dunkel karamellisieren, mit 600 ml Brühe ablöschen und mit allen Gewürzen kräftig abschmecken.",
    "Reis in reichlich kochendem Salzwasser 4–5 Minuten vorkochen und abgießen.",
    "Fleisch in einen breiten, schweren Topf legen, Reis darüber verteilen und die gewürzte Brühe gleichmäßig darübergießen. Karotten, Rosinen und Nüsse obenauf setzen.",
    "Mit einem Kochlöffelstiel einige Löcher bis zum Boden stechen. Deckel mit einem Küchentuch umwickeln, aufsetzen und 5 Minuten bei mittlerer, dann 35 Minuten bei kleinster Hitze dämpfen.",
    "Karotten beiseiteschieben, den Reis locker auf eine große Platte heben, Fleisch daraufsetzen und mit Karotten, Rosinen und Nüssen bedecken."
   ],
   "zeit_min": 160,
   "schwierigkeit": "mittel",
   "quellen": [wp("Kabuli pulao", "Kabuli_pulao"), wp("Afghan cuisine", "Afghan_cuisine")]
  },
  {
   "name": "Ashak (Lauch-Teigtaschen mit Joghurt)",
   "original": "Āshak",
   "kurz": "Zarte, mit Lauch gefüllte Teigtaschen auf Knoblauchjoghurt, übergossen mit Hackfleischsoße und getrockneter Minze – ein afghanisches Festessen.",
   "herkunft": "Ashak sind afghanische Teigtaschen mit einer Füllung aus Lauch oder Frühlingszwiebeln (Gandana), serviert mit Knoblauchjoghurt, einer Hackfleisch-Tomaten-Soße und getrockneter Minze. Weil jede Tasche von Hand gefaltet wird, sind sie aufwendig und werden vor allem zu Festen wie dem Fastenbrechen oder zu Hochzeiten gemacht, oft gemeinsam in der Familie. Nahe verwandt sind die mit Fleisch gefüllten, gedämpften Mantu, die in Afghanistan ebenso beliebt sind und in Zentralasien und der Türkei Gegenstücke haben. Ashak mit ihrer vegetarischen Füllung unter einer Fleischsoße sind dagegen eine afghanische Eigenheit.",
   "urrezept": "Hauchdünner Teig aus Mehl, Wasser und Salz wird rund ausgestochen, mit fein geschnittenem, gesalzenem und ausgedrücktem Gandana-Lauch mit Chili gefüllt, zu Halbmonden gefaltet und gekocht. Angerichtet werden sie auf Chaka (abgetropftem Knoblauchjoghurt), übergossen mit Qorma aus Hackfleisch, Zwiebeln und Tomate und bestreut mit getrockneter Minze.",
   "heute": "Vegetarische Varianten verwenden Linsen- oder Kichererbsensoße statt Hackfleisch. In der Diaspora nimmt man oft fertige Teigblätter für Wan-Tan aus dem Asienladen, was viel Zeit spart.",
   "echt_tipps": [
    "Lauch gründlich salzen und ausdrücken, sonst weicht der Teig durch",
    "Teig sehr dünn ausrollen",
    "Dicker, abgetropfter Knoblauchjoghurt als Unterlage",
    "Großzügig getrocknete Minze obenauf"
   ],
   "beruehmte_versionen": [],
   "zutaten": [
    z(300, "g", "Weizenmehl"),
    z(150, "ml", "Wasser"),
    z(2.5, "TL", "Salz (aufgeteilt)"),
    z(500, "g", "Lauch oder Frühlingszwiebeln"),
    z(1, "TL", "Chiliflocken"),
    z(0.5, "TL", "schwarzer Pfeffer"),
    z(4, "EL", "Pflanzenöl (aufgeteilt)"),
    z(300, "g", "Rinder- oder Lammhack"),
    z(1, "Stück", "Zwiebel"),
    z(4, "Zehen", "Knoblauch (aufgeteilt)"),
    z(2, "EL", "Tomatenmark"),
    z(1, "TL", "Koriander, gemahlen"),
    z(200, "ml", "Wasser (für die Soße)"),
    z(400, "g", "griechischer Joghurt (10 % Fett)"),
    z(2, "EL", "getrocknete Minze")
   ],
   "portionen": 4,
   "schritte": [
    "Mehl, 0,5 TL Salz und Wasser zu einem festen, glatten Teig kneten und abgedeckt 30 Minuten ruhen lassen.",
    "Lauch sehr fein hacken, mit 1 TL Salz mischen, 10 Minuten ziehen lassen und kräftig ausdrücken. Mit Chili, Pfeffer und 2 EL Öl vermengen.",
    "Für die Soße die gehackte Zwiebel in 2 EL Öl braun braten, Hack krümelig mitbraten, 2 gehackte Knoblauchzehen, Tomatenmark, Koriander, 0,5 TL Salz und das Wasser zugeben und 20 Minuten dick einköcheln.",
    "Joghurt mit 2 gepressten Knoblauchzehen und 0,5 TL Salz verrühren.",
    "Teig portionsweise sehr dünn ausrollen und Kreise von etwa 8 cm ausstechen.",
    "Je 1 TL Füllung daraufsetzen, den Rand befeuchten und zu Halbmonden zudrücken.",
    "Ashak portionsweise in leicht siedendem Salzwasser 4–5 Minuten garen und mit dem Schaumlöffel herausheben.",
    "Die Hälfte des Joghurts auf eine Platte streichen, Ashak darauflegen, mit dem restlichen Joghurt und der Hackfleischsoße bedecken und mit Minze bestreuen."
   ],
   "zeit_min": 100,
   "schwierigkeit": "mittel",
   "quellen": [wp("Aushak", "Aushak"), wp("Afghan cuisine", "Afghan_cuisine")]
  }
 ]
}
]
