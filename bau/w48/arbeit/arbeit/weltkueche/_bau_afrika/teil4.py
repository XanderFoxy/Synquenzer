# Afrika südlich der Sahara – Teil 4
from teil1 import Z, Q, WP

LAENDER = [
{
 "land": "Senegal", "iso2": "SN", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Senegalesischer Fischreis",
  "original": "Ceebu jën (Thieboudienne)",
  "kurz": "Ein gefüllter Fisch und Gemüse, in Tomatensauce geschmort, und Reis, der in genau dieser Sauce gart – Senegals stolzes Nationalgericht und UNESCO-Kulturerbe.",
  "herkunft": "Ceebu jën – auf Wolof ‚Reis und Fisch‘ – gilt als Nationalgericht Senegals und stammt aus Saint-Louis im Norden des Landes. Angeblich hat eine Köchin namens Penda Mbaye es im 19. Jahrhundert erfunden; belegt ist das nicht. Dass Reis zum Grundnahrungsmittel wurde, hängt mit der französischen Kolonialzeit zusammen, als Bruchreis aus Indochina eingeführt wurde – deshalb wird bis heute gern Bruchreis genommen. 2021 hat die UNESCO Ceebu jën in die Repräsentative Liste des immateriellen Kulturerbes aufgenommen.",
  "urrezept": "Ein Fisch, klassisch der Zackenbarsch Thiof, wird mit einer Paste aus Petersilie, Knoblauch, Chili und Zwiebel (roof) gefüllt und in Öl mit Tomatenmark, Zwiebeln, fermentierter Meeresschnecke (yeet) und getrocknetem Fisch (guedj) geschmort. Gemüse wie Maniok, Kohl, Karotten, Aubergine, Kürbis und Okra gart darin; danach gart der Reis in der Sauce. Die knusprige Kruste am Topfboden (xoon) ist besonders begehrt.",
  "heute": "Neben der roten Version mit Tomate gibt es eine weiße ohne Tomatenmark; mit Fleisch heißt das Gericht Ceebu yapp. Weil der Thiof durch Überfischung teuer geworden ist, wird oft anderer Fisch verwendet.",
  "echt_tipps": ["Fisch mit ‚roof‘ (Petersilie-Knoblauch-Chili-Paste) füllen", "Bruchreis, in der Sauce gegart", "Yeet und Guedj für den typischen Meeresgeschmack", "Die Kruste vom Topfboden mitservieren"],
  "beruehmte_versionen": [{"wer": "Saint-Louis (Senegal)", "was": "Die alte Kolonialhauptstadt im Norden gilt als Heimat des Gerichts und seiner angeblichen Erfinderin Penda Mbaye."}, {"wer": "Pierre Thiam", "was": "Senegalesischer Koch in New York, der Ceebu jën und die senegalesische Küche mit Kochbüchern international bekannt gemacht hat."}],
  "zutaten": [Z(1, "Bund", "glatte Petersilie"), Z(4, "Zehen", "Knoblauch"), Z(1, "Stk", "Chilischote"), Z(3, "Stk", "Zwiebeln"), Z(2, "TL", "Salz"), Z(1.5, "kg", "festfleischiger Fisch in dicken Steaks (Zackenbarsch, Dorade oder Wolfsbarsch)"), Z(150, "ml", "Erdnussöl"), Z(140, "g", "Tomatenmark"), Z(2, "l", "Wasser"), Z(1, "Stk", "fermentierte Meeresschnecke (yeet, nach Belieben)"), Z(1, "Stk", "getrockneter Fisch (guedj, nach Belieben)"), Z(1, "Stk", "Scotch-Bonnet-Chili"), Z(300, "g", "Maniok"), Z(3, "Stk", "Karotten"), Z(500, "g", "Weißkohl"), Z(1, "Stk", "Aubergine"), Z(300, "g", "Kürbis"), Z(6, "Stk", "Okraschoten"), Z(600, "g", "Bruchreis (Duftreis)"), Z(1, "Stk", "Limette")],
  "portionen": 6,
  "schritte": [
   "Für das Roof Petersilie, Knoblauch, Chili und eine halbe Zwiebel mit etwas Salz zu einer Paste zerstoßen. Fischsteaks einschneiden und die Schnitte damit füllen.",
   "Öl in einem großen, schweren Topf erhitzen, den Fisch kurz von beiden Seiten anbraten und herausnehmen.",
   "Zwei gehackte Zwiebeln im Öl weich braten, Tomatenmark mit einem Schluck Wasser einrühren und etwa 10 Minuten rösten, bis es dunkelrot ist.",
   "Wasser, Yeet, Guedj, Salz und die ganze Scotch-Bonnet zugeben und aufkochen.",
   "Maniok, Karotten und Kohl in großen Stücken 20 Minuten garen, dann Aubergine, Kürbis, Okra und den Fisch zugeben und weitere 15–20 Minuten garen.",
   "Fisch und Gemüse herausnehmen und warm halten; eine Tasse Sauce zum Servieren abnehmen.",
   "Reis waschen, in die Sauce geben (es sollten etwa 1,2 Liter Flüssigkeit im Topf sein), aufkochen und zugedeckt bei kleinster Hitze 25–30 Minuten garen, bis die Flüssigkeit aufgenommen ist; der Boden darf ansetzen.",
   "Reis auf eine große Platte geben, Fisch und Gemüse darauf anrichten, die Kruste dazulegen und mit Sauce und Limette servieren."
  ],
  "zeit_min": 150, "schwierigkeit": "anspruchsvoll",
  "quellen": [Q("Thieboudienne – Wikipedia (englisch)", WP + "Thieboudienne")]
 }, {
  "name": "Zitronen-Zwiebel-Hähnchen",
  "original": "Yassa ginaar (Poulet yassa)",
  "kurz": "Hähnchen, über Nacht in Zitrone und Bergen von Zwiebeln mariniert, gegrillt und in der karamellisierten Zwiebelsauce geschmort – sauer, süß und scharf.",
  "herkunft": "Yassa wird meist der Casamance im Süden Senegals zugeschrieben, oft der Küche der Diola. Von dort verbreitete es sich in ganz Senegal und in die Nachbarländer Gambia, Mali und Guinea. ‚Ginaar‘ heißt auf Wolof Huhn; mit Fisch heißt das Gericht Yassa jën. Kennzeichen ist die lange Marinade in Zitronensaft mit sehr vielen Zwiebeln.",
  "urrezept": "Huhn wird in Zitronensaft, Zwiebeln, Chili und Salz mariniert, über Holzkohle gegrillt und dann in den langsam gebratenen Zwiebeln der Marinade geschmort; dazu weißer Reis.",
  "heute": "Fast immer mit Senf in der Marinade, oft auch mit Oliven; auch mit Fisch, Lamm oder vegetarisch.",
  "echt_tipps": ["Mindestens 4 Stunden, besser über Nacht marinieren", "Viele Zwiebeln – etwa so viel Zwiebeln wie Huhn", "Huhn erst grillen, dann in der Zwiebelsauce schmoren", "Mit frischer Limette und Chili"],
  "beruehmte_versionen": [{"wer": "Casamance", "was": "Die Region im Süden Senegals gilt als Heimat des Yassa."}],
  "zutaten": [Z(1, "kg", "Zwiebeln"), Z(4, "Zehen", "Knoblauch"), Z(1, "Stk", "Scotch-Bonnet-Chili"), Z(4, "Stk", "Zitronen"), Z(2, "EL", "mittelscharfer Senf"), Z(1.5, "TL", "Salz"), Z(1, "TL", "schwarzer Pfeffer"), Z(4, "EL", "Erdnussöl"), Z(1.2, "kg", "Hähnchenteile"), Z(1, "Blatt", "Lorbeer"), Z(200, "ml", "Wasser"), Z(320, "g", "Reis")],
  "portionen": 4,
  "schritte": [
   "Zwiebeln in Ringe schneiden, Knoblauch und Chili fein hacken und mit Zitronensaft, Senf, Salz, Pfeffer und 2 EL Öl mischen.",
   "Hähnchen in die Marinade legen und über Nacht kühl ziehen lassen.",
   "Hähnchen herausnehmen, abtropfen lassen und auf dem Grill oder unter dem Backofengrill 20–25 Minuten rundum bräunen.",
   "Zwiebeln aus der Marinade nehmen und im restlichen Öl etwa 20 Minuten goldbraun und weich braten.",
   "Restliche Marinade, Lorbeer, Wasser und das Hähnchen zugeben und zugedeckt 25 Minuten schmoren.",
   "Abschmecken und mit Reis servieren."
  ],
  "zeit_min": 90, "schwierigkeit": "leicht",
  "quellen": [Q("Yassa (food) – Wikipedia (englisch)", WP + "Yassa_(food)")]
 }]
},
{
 "land": "Seychellen", "iso2": "SC", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Oktopus-Kokos-Curry",
  "original": "Kari koko zourit",
  "kurz": "Zarter Oktopus in einem milden Curry aus Kokosmilch, Zimt und Masala – das Meer der Seychellen im Teller.",
  "herkunft": "Kokos-Currys (kari koko) mit Fisch oder Oktopus (zourit) gehören zu den bekanntesten Gerichten der Seychellen. Die kreolische Küche der Inseln vereint afrikanische, französische, indische und chinesische Einflüsse, entsprechend der Herkunft der Bewohner. Typisch sind Kokosmilch, frischer Fisch und Gewürze wie Zimt, der auf den Inseln früher in großem Stil angebaut wurde, sowie Kurkuma und Masala. Ein amtliches Nationalgericht gibt es nicht.",
  "urrezept": "Oktopus wird weich gekocht, in Stücke geschnitten und mit Zwiebeln, Knoblauch, Ingwer, Masala, Kurkuma und Zimtblättern angebraten, dann in Kokosmilch gegart.",
  "heute": "Auch mit Fisch, Huhn oder in traditionellen Lokalen mit Flughundfleisch; dazu Reis und Chutneys.",
  "echt_tipps": ["Oktopus vorher weich kochen", "Kokosmilch statt Sahne", "Zimtblätter oder ein Stück Zimtstange", "Mit Reis und Chutney"],
  "beruehmte_versionen": [],
  "zutaten": [Z(1, "kg", "Oktopus, küchenfertig"), Z(3, "EL", "Öl"), Z(1, "Stk", "Zwiebel"), Z(3, "Zehen", "Knoblauch"), Z(20, "g", "Ingwer"), Z(2, "EL", "Masala- oder mildes Currypulver"), Z(1, "TL", "Kurkuma"), Z(2, "Blatt", "Zimtblätter (oder 1 Zimtstange)"), Z(400, "ml", "Kokosmilch"), Z(1, "Stk", "Chilischote"), Z(1, "Prise", "Salz"), Z(1, "Stk", "Limette"), Z(320, "g", "Reis")],
  "portionen": 4,
  "schritte": [
   "Oktopus in Wasser 45–60 Minuten weich köcheln, abkühlen lassen und in Stücke schneiden.",
   "Zwiebel, Knoblauch und Ingwer fein hacken und im Öl weich dünsten.",
   "Masala, Kurkuma und Zimt 1 Minute mitrösten.",
   "Oktopus zugeben und 3 Minuten darin wenden.",
   "Kokosmilch und Chili zugeben und 15 Minuten sanft köcheln.",
   "Mit Salz und Limettensaft abschmecken und mit Reis servieren."
  ],
  "zeit_min": 90, "schwierigkeit": "mittel",
  "quellen": [Q("Seychellois cuisine – Wikipedia (englisch)", WP + "Seychellois_cuisine")]
 }, {
  "name": "Kochbananen in Kokosmilch",
  "original": "Ladob",
  "kurz": "Reife Kochbananen, langsam in Kokosmilch mit Vanille, Zimt und Muskat gegart – süß als Dessert, in der salzigen Variante mit Fisch.",
  "herkunft": "Ladob ist ein typisches Gericht der Seychellen, das süß als Nachtisch oder salzig als Beilage gekocht wird. Der Name kommt vermutlich vom französischen ‚à la daube‘, also geschmort. Für die süße Version nimmt man reife Kochbananen, Brotfrucht oder Süßkartoffeln mit Kokosmilch, Zucker, Vanille und Muskat; die salzige wird mit gesalzenem Fisch gekocht.",
  "urrezept": "Reife Kochbananen oder Brotfrucht werden in Kokosmilch mit Zucker, Vanille, Zimt und Muskat weich gegart.",
  "heute": "Auch mit Maniok oder Süßkartoffel; als Dessert warm oder kalt.",
  "echt_tipps": ["Reife Kochbananen mit schwarzer Schale", "Echte Vanille und frisch geriebene Muskatnuss", "Langsam köcheln, wenig rühren", "Warm servieren"],
  "beruehmte_versionen": [],
  "zutaten": [Z(4, "Stk", "reife Kochbananen"), Z(400, "ml", "Kokosmilch"), Z(200, "ml", "Wasser"), Z(60, "g", "brauner Zucker"), Z(1, "Stk", "Vanilleschote"), Z(1, "Stk", "Zimtstange"), Z(1, "Prise", "Salz"), Z(1, "Prise", "Muskatnuss, frisch gerieben")],
  "portionen": 4,
  "schritte": [
   "Kochbananen schälen, längs halbieren und quer in zwei Stücke schneiden.",
   "Kokosmilch, Wasser, Zucker, die aufgeschnittene Vanilleschote, Zimt und Salz in einem breiten Topf aufkochen.",
   "Kochbananen einlegen und 15–20 Minuten sanft köcheln, bis sie weich sind und die Sauce dicklich wird.",
   "Mit Muskat bestreuen.",
   "Vanilleschote und Zimt entfernen und warm servieren."
  ],
  "zeit_min": 30, "schwierigkeit": "leicht",
  "quellen": [Q("Seychellois cuisine – Wikipedia (englisch)", WP + "Seychellois_cuisine")]
 }]
},
{
 "land": "Sierra Leone", "iso2": "SL", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Maniokblätter-Eintopf mit Fleisch und Fisch",
  "original": "Cassava leaf (Krio: plasas)",
  "kurz": "Fein gehackte Maniokblätter, in Palmöl mit Rindfleisch, Räucherfisch und Chili lange geschmort – Sierra Leones Lieblingsessen über Reis.",
  "herkunft": "Der Maniokblatt-Eintopf gilt als Nationalgericht Sierra Leones und kommt in den meisten Familien regelmäßig auf den Tisch, immer mit Reis. In der Verkehrssprache Krio heißen solche Blattgemüse-Eintöpfe ‚plasas‘; neben Maniokblättern werden auch Süßkartoffelblätter so gekocht. Anders als in Zentralafrika (siehe Pondu, DR Kongo) kommen hier meist Fleisch, Fisch und teils Erdnusspaste dazu. Weil rohe Maniokblätter Stoffe enthalten, die Blausäure bilden, werden sie lange gekocht.",
  "urrezept": "Junge Maniokblätter werden im Mörser fein zerstampft und mit Rindfleisch, Huhn, Räucherfisch, Zwiebeln und Scotch-Bonnet-Chili gekocht, zum Schluss mit reichlich rotem Palmöl und manchmal Erdnusspaste.",
  "heute": "Meist mit tiefgekühlten, gemahlenen Blättern; Brühwürfel sind verbreitet.",
  "echt_tipps": ["Blätter sehr fein hacken oder stampfen", "Mindestens 1,5 Stunden kochen", "Mischung aus Fleisch und Räucherfisch", "Rotes Palmöl und Scotch-Bonnet"],
  "beruehmte_versionen": [],
  "zutaten": [Z(500, "g", "Rindfleisch"), Z(300, "g", "Hähnchenteile"), Z(2, "Stk", "Zwiebeln"), Z(1.5, "TL", "Salz"), Z(1.2, "l", "Wasser"), Z(800, "g", "gemahlene Maniokblätter (tiefgekühlt)"), Z(200, "g", "Räucherfisch"), Z(2, "Stk", "Scotch-Bonnet-Chilis"), Z(150, "ml", "rotes Palmöl"), Z(2, "EL", "Erdnusspaste (nach Belieben)"), Z(400, "g", "Reis")],
  "portionen": 6,
  "schritte": [
   "Fleisch in Stücke schneiden und mit einer gehackten Zwiebel, Salz und 500 ml Wasser 30 Minuten kochen.",
   "Maniokblätter und das restliche Wasser zugeben und 60 Minuten köcheln, dabei regelmäßig umrühren.",
   "Räucherfisch entgräten und zerpflücken, die zweite Zwiebel und die Chilis hacken und alles zugeben.",
   "Palmöl und nach Belieben Erdnusspaste einrühren und 30–40 Minuten weiterköcheln, bis das Wasser größtenteils verkocht und die Blätter weich sind.",
   "Mit Salz abschmecken.",
   "Reis kochen und den Eintopf darüber servieren."
  ],
  "zeit_min": 120, "schwierigkeit": "leicht",
  "quellen": [Q("Sierra Leonean cuisine – Wikipedia (englisch)", WP + "Sierra_Leonean_cuisine")]
 }]
},
{
 "land": "Simbabwe", "iso2": "ZW", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Maisbrei mit Rindfleisch-Schmortopf",
  "original": "Sadza ne nyama",
  "kurz": "Ein fester, weißer Maisbrei, mit der Hand zu Bällchen geformt und in einen Rindfleisch-Tomaten-Schmortopf getunkt – im südlichen Afrika isst man so fast jeden Tag.",
  "herkunft": "Sadza ist der Shona-Name für den festen Brei aus weißem Maismehl, der in Simbabwe als Nationalgericht gilt; ‚ne nyama‘ heißt ‚mit Fleisch‘. Derselbe Brei ist im ganzen östlichen und südlichen Afrika Grundnahrungsmittel: als Ugali in Kenia und Tansania, Nsima in Malawi, Nshima in Sambia, Xima in Mosambik, Pap oder Papa in Südafrika und Lesotho und Posho in Uganda. Um Wiederholungen zu vermeiden, steht er in dieser Sammlung nur einmal, hier bei Simbabwe. Mais stammt aus Amerika und verdrängte im 19. und 20. Jahrhundert vielerorts die älteren Breie aus Hirse und Sorghum.",
  "urrezept": "Weißes Maismehl wird erst zu einem dünnen Brei gekocht und dann mit weiterem Mehl und einem flachen Holzlöffel zu einem festen, glatten Brei geschlagen. Dazu gibt es Fleisch in Tomaten-Zwiebel-Sauce und Blattgemüse (muriwo).",
  "heute": "Mit Rind, Huhn, kleinen getrockneten Fischen (kapenta) oder nur mit Gemüse; das Mehl heißt im Handel ‚mealie meal‘.",
  "echt_tipps": ["Feines weißes Maismehl", "Erst einen dünnen Brei kochen, dann das Mehl portionsweise einarbeiten", "Kräftig gegen den Topfrand drücken, bis keine Klümpchen bleiben", "Mit der rechten Hand Bällchen formen und in die Sauce tunken"],
  "beruehmte_versionen": [],
  "zutaten": [Z(800, "g", "Rindfleisch (Schulter oder Beinscheibe)"), Z(1, "TL", "Salz"), Z(500, "ml", "Wasser (für das Fleisch)"), Z(2, "EL", "Öl"), Z(2, "Stk", "Zwiebeln"), Z(2, "Zehen", "Knoblauch"), Z(4, "Stk", "Tomaten"), Z(300, "g", "Grünkohl, Blattkohl oder Mangold"), Z(400, "g", "feines weißes Maismehl"), Z(1.2, "l", "Wasser (für den Sadza)")],
  "portionen": 4,
  "schritte": [
   "Fleisch würfeln und mit Salz und Wasser etwa 60 Minuten köcheln, bis es zart ist.",
   "Das Wasser fast ganz verkochen lassen, dann Öl, eine gehackte Zwiebel und Knoblauch zugeben und das Fleisch darin anbraten.",
   "Gewürfelte Tomaten zugeben und 15 Minuten zu einer dicken Sauce einkochen.",
   "Für das Muriwo die zweite Zwiebel hacken, in etwas Öl anschwitzen, den Kohl in Streifen zugeben und 10 Minuten dünsten; salzen.",
   "Für den Sadza 1 Liter Wasser erhitzen. 150 g Maismehl mit 200 ml kaltem Wasser verrühren, einrühren und 5–8 Minuten zu einem dünnen Brei kochen.",
   "Restliches Mehl portionsweise einrühren und mit einem kräftigen Holzlöffel immer wieder gegen den Topfrand drücken, bis der Brei fest und glatt ist.",
   "Zugedeckt bei kleinster Hitze 5 Minuten garen und noch einmal kräftig durchschlagen.",
   "Mit einem nassen Löffel Portionen abstechen und mit Fleisch und Muriwo servieren."
  ],
  "zeit_min": 100, "schwierigkeit": "mittel",
  "quellen": [Q("Ugali – Wikipedia (englisch)", WP + "Ugali"), Q("Zimbabwean cuisine – Wikipedia (englisch)", WP + "Zimbabwean_cuisine")]
 }]
},
{
 "land": "Somalia", "iso2": "SO", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Somalisches Pfannenfleisch",
  "original": "Suqaar",
  "kurz": "Klein gewürfeltes Rind- oder Lammfleisch, schnell mit Zwiebeln, Paprika und der Gewürzmischung Xawaash gebraten – zum Frühstück mit Fladen oder abends mit Reis.",
  "herkunft": "Suqaar ist ein schnelles Pfannengericht der somalischen Küche aus klein geschnittenem Fleisch. Gewürzt wird es mit Xawaash, einer Mischung aus Kreuzkümmel, Koriander, Kardamom, Zimt, Nelken, Pfeffer und Kurkuma, die zeigt, wie sehr Somalia über Jahrhunderte vom Gewürzhandel im Indischen Ozean geprägt wurde. Man isst es zum Frühstück mit Canjeero, sonst mit Reis, Pasta oder Fladenbrot; die Pasta erinnert an die italienische Kolonialzeit. Das somalische Gewürzreis-Gericht Bariis iskukaris steht in dieser Sammlung unter Dschibuti als Skoudehkaris.",
  "urrezept": "Rind-, Lamm- oder Ziegenfleisch wird in kleine Würfel geschnitten und mit Zwiebeln, Knoblauch, Tomaten, Paprika und Xawaash scharf angebraten und kurz geschmort; zum Schluss kommen frischer Koriander und Zitrone dazu.",
  "heute": "Auch mit Huhn; die Gewürzmischung wird oft fertig gekauft.",
  "echt_tipps": ["Fleisch sehr klein schneiden", "Xawaash frisch rösten und mahlen", "Bei hoher Hitze schnell braten", "Mit Koriander, Zitrone und scharfer Chilisauce"],
  "beruehmte_versionen": [],
  "zutaten": [Z(700, "g", "Rinder- oder Lammhüfte"), Z(3, "EL", "Öl"), Z(1, "Stk", "Zwiebel"), Z(3, "Zehen", "Knoblauch"), Z(2, "TL", "Xawaash (Ersatz: 1 TL Kreuzkümmel, 1/2 TL Koriander, 1/2 TL Kurkuma, 1/2 TL Pfeffer, je 1 Prise Kardamom, Zimt und Nelke)"), Z(1, "Stk", "grüne Paprika"), Z(1, "Stk", "Tomate"), Z(1, "Stk", "grüne Chilischote"), Z(1, "TL", "Salz"), Z(0.5, "Bund", "Koriander"), Z(1, "Stk", "Zitrone")],
  "portionen": 4,
  "schritte": [
   "Fleisch in etwa 1 cm große Würfel schneiden.",
   "Öl stark erhitzen und das Fleisch portionsweise 3–4 Minuten scharf anbraten.",
   "Gehackte Zwiebel, Knoblauch und Xawaash zugeben und 2 Minuten mitbraten.",
   "Paprika, Tomate und Chili gewürfelt zugeben und 5 Minuten garen.",
   "Salzen, bei Bedarf einen Schluck Wasser zugeben und noch 5 Minuten schmoren, bis das Fleisch zart ist.",
   "Mit gehacktem Koriander und Zitronensaft vollenden und mit Canjeero oder Reis servieren."
  ],
  "zeit_min": 30, "schwierigkeit": "leicht",
  "quellen": [Q("Somali cuisine – Wikipedia (englisch)", WP + "Somali_cuisine")]
 }, {
  "name": "Somalischer Sauerteig-Pfannkuchen",
  "original": "Canjeero (auch laxoox)",
  "kurz": "Ein dünner, schwammiger, leicht säuerlicher Pfannkuchen, der nur von einer Seite gebacken wird – Somalias Frühstücksbrot.",
  "herkunft": "Canjeero, im Norden auch laxoox genannt, ist das typische Frühstücksbrot Somalias und Dschibutis. Der Teig aus Weizen-, Sorghum- oder Maismehl wird über Nacht gesäuert und auf einer heißen Platte dünn ausgestrichen. Er ist mit dem äthiopischen Injera und dem jemenitischen Lahoh verwandt. Zum Frühstück isst man ihn mit Butter oder Sesamöl und Zucker zum Tee oder mit Suqaar.",
  "urrezept": "Teig aus Sorghum- oder Weizenmehl und Wasser wird mit einem Rest vom Vortag über Nacht gesäuert und mit einer kreisenden Bewegung dünn auf eine heiße Platte gestrichen; gebacken wird nur von unten, bis die Oberseite voller Löcher ist.",
  "heute": "Meist mit Weizen- und Maismehl und etwas Hefe; in Läden der Diaspora gibt es fertige Mischungen.",
  "echt_tipps": ["Teig über Nacht gären lassen", "Sehr dünnflüssig wie Crêpe-Teig", "Nur von einer Seite backen, nicht wenden", "Mit Butterschmalz und Zucker oder zu Suqaar"],
  "beruehmte_versionen": [],
  "zutaten": [Z(200, "g", "Weizenmehl"), Z(100, "g", "feines Sorghum- oder Maismehl"), Z(1, "TL", "Trockenhefe"), Z(1, "TL", "Zucker"), Z(550, "ml", "lauwarmes Wasser"), Z(0.5, "TL", "Salz"), Z(0.5, "TL", "Natron"), Z(1, "EL", "Öl für die Pfanne")],
  "portionen": 4,
  "schritte": [
   "Mehle, Hefe und Zucker mit dem Wasser zu einem glatten, dünnen Teig verrühren.",
   "Abgedeckt an einem warmen Ort 8–12 Stunden (über Nacht) gären lassen.",
   "Salz und Natron einrühren; der Teig soll dünnflüssig sein, sonst etwas Wasser zugeben.",
   "Eine beschichtete Pfanne bei mittlerer Hitze erhitzen und hauchdünn ölen.",
   "Eine Kelle Teig in die Mitte geben und mit dem Kellenboden spiralförmig von innen nach außen dünn verstreichen.",
   "Ohne zu wenden 1–2 Minuten backen, bis die Oberfläche trocken und voller Löcher ist.",
   "Canjeero stapeln, warm halten und mit Butter und Zucker oder mit Suqaar servieren."
  ],
  "zeit_min": 45, "schwierigkeit": "mittel",
  "quellen": [Q("Lahoh – Wikipedia (englisch)", WP + "Lahoh"), Q("Somali cuisine – Wikipedia (englisch)", WP + "Somali_cuisine")]
 }]
},
{
 "land": "Südafrika", "iso2": "ZA", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Gewürzter Hackfleischauflauf mit Eierguss",
  "original": "Bobotie",
  "kurz": "Mild-currywürziges Hackfleisch mit Rosinen und Chutney unter einer goldenen Eierhaube, dazu gelber Reis – Südafrikas Nationalgericht mit kapmalaiischen Wurzeln.",
  "herkunft": "Bobotie wird oft als Nationalgericht Südafrikas bezeichnet, offiziell ist es das aber nicht. Am Kap ist es seit dem 17. Jahrhundert bekannt und eng mit der Küche der Kapmalaien verbunden, deren Vorfahren die Niederländische Ostindien-Kompanie im 17. und 18. Jahrhundert als Sklaven, Arbeiter oder Verbannte aus Südostasien ans Kap brachte. Ein ähnliches Gericht soll schon in einem niederländischen Kochbuch von 1609 stehen. Die Herkunft des Namens ist unsicher; genannt werden das malaiische ‚boemboe‘ (Currygewürze) und das indonesische Bobotok. Heute wird Bobotie im ganzen Land in Familien und Restaurants gekocht.",
  "urrezept": "Hackfleisch, früher oft Hammel und Schwein, heute meist Rind oder Lamm, wird mit Zwiebeln, Curry, Kurkuma, in Milch eingeweichtem Brot, Rosinen, Chutney und Zitrone gewürzt, in eine Form gefüllt, mit Lorbeer- oder Zitronenblättern belegt und mit einem Eier-Milch-Guss überbacken. Dazu gibt es gelben Reis mit Rosinen und Chutney.",
  "heute": "Auch mit Linsen oder Gemüse; in Restaurants oft in kleinen Portionsformen.",
  "echt_tipps": ["Süß-säuerlich-würzige Balance aus Curry, Chutney und Rosinen", "In Milch eingeweichtes Brot macht die Masse saftig", "Lorbeerblätter in den Eierguss stecken", "Mit gelbem Reis und Chutney servieren"],
  "beruehmte_versionen": [{"wer": "Bo-Kaap, Kapstadt", "was": "Das historische Viertel der Kapmalaien mit bunten Häusern; Lokale und Kochkurse dort halten die Tradition lebendig."}],
  "zutaten": [Z(2, "Scheiben", "Weißbrot"), Z(375, "ml", "Milch"), Z(2, "EL", "Öl"), Z(2, "Stk", "Zwiebeln"), Z(2, "Zehen", "Knoblauch"), Z(2, "EL", "mildes Currypulver"), Z(1, "TL", "Kurkuma"), Z(1, "kg", "Rinder- oder Lammhackfleisch"), Z(60, "g", "Rosinen"), Z(3, "EL", "Fruchtchutney (Mango oder Aprikose)"), Z(1, "Stk", "Zitrone"), Z(1.5, "TL", "Salz"), Z(3, "Stk", "Eier"), Z(4, "Blatt", "Lorbeer"), Z(300, "g", "Langkornreis"), Z(1, "Stk", "Zimtstange")],
  "portionen": 6,
  "schritte": [
   "Ofen auf 180 °C vorheizen. Brot in 125 ml Milch einweichen.",
   "Zwiebeln und Knoblauch hacken und im Öl weich dünsten, Curry und die Hälfte des Kurkumas 1 Minute mitrösten.",
   "Hackfleisch zugeben und krümelig anbraten.",
   "Vom Herd nehmen; ausgedrücktes Brot (Milch auffangen), die Hälfte der Rosinen, Chutney, Zitronensaft, Salz und 1 Ei unterrühren.",
   "Masse in eine Auflaufform füllen und glatt streichen.",
   "2 Eier mit 250 ml Milch, der aufgefangenen Milch und einer Prise Salz verquirlen, darübergießen und die Lorbeerblätter hineinstecken.",
   "35–40 Minuten backen, bis der Guss gestockt und goldgelb ist.",
   "Inzwischen Reis mit dem restlichen Kurkuma, der Zimtstange und den übrigen Rosinen gar kochen und mit Bobotie und Chutney servieren."
  ],
  "zeit_min": 75, "schwierigkeit": "mittel",
  "quellen": [Q("Bobotie – Wikipedia (englisch)", WP + "Bobotie"), Q("South African cuisine – Wikipedia (englisch)", WP + "South_African_cuisine")]
 }, {
  "name": "Curry im ausgehöhlten Brot",
  "original": "Bunny chow",
  "kurz": "Ein Viertel oder halber Laib Weißbrot, ausgehöhlt und randvoll mit scharfem Curry gefüllt – Durbans berühmtes Essen aus der Hand.",
  "herkunft": "Bunny Chow entstand in Durban unter der großen indischstämmigen Bevölkerung, deren Vorfahren ab 1860 als Vertragsarbeiter auf die Zuckerrohrfelder Natals kamen. Wann und wo genau das erste Bunny Chow verkauft wurde, ist nicht belegt; die meisten Erzählungen verorten es in Lokalen indischstämmiger Händler im Zentrum Durbans, und meist wird es auf die 1940er-Jahre datiert. Eine verbreitete, aber unsichere Deutung leitet ‚Bunny‘ von ‚Bania‘ ab, einer indischen Händlergemeinschaft. Oft wird außerdem erzählt, dass das Brot zur Zeit der Rassentrennung als essbare Verpackung zum Mitnehmen diente, weil schwarze Arbeiter in vielen Lokalen nicht bedient wurden.",
  "urrezept": "Ein ungeschnittenes Kastenweißbrot wird in Viertel oder Hälften geteilt, ausgehöhlt und mit scharfem Curry aus Bohnen, Lamm oder Huhn gefüllt; das herausgenommene Brotstück kommt als Deckel obendrauf.",
  "heute": "Bestellt wird nach Größe (Viertel, Halb, Ganz) und Füllung. Gegessen wird mit den Händen, dazu geriebener Karottensalat mit Chili.",
  "echt_tipps": ["Frisches, ungeschnittenes Kastenweißbrot", "Scharfes Durban-Curry mit Kartoffeln", "Das herausgeschnittene Brot zum Tunken nutzen", "Mit den Händen essen, dazu Karottensalat"],
  "beruehmte_versionen": [{"wer": "Durban", "was": "Garküchen und Curry-Lokale der Stadt verkaufen Bunny Chow als Viertel, Halbes oder Ganzes, meist mit Lamm-, Hühner- oder Bohnencurry."}],
  "zutaten": [Z(3, "EL", "Öl"), Z(1, "Stk", "Zimtstange"), Z(2, "Stk", "Kardamomkapseln"), Z(1, "TL", "Fenchelsamen"), Z(8, "Blatt", "Curryblätter"), Z(1, "Stk", "Zwiebel"), Z(3, "Zehen", "Knoblauch"), Z(20, "g", "Ingwer"), Z(3, "EL", "scharfes Currypulver (Masala)"), Z(1, "TL", "Kurkuma"), Z(800, "g", "Lammschulter oder Hähnchenschenkel in Stücken"), Z(2, "Stk", "Tomaten"), Z(1.5, "TL", "Salz"), Z(500, "ml", "Wasser"), Z(2, "Stk", "Kartoffeln"), Z(0.5, "Bund", "Koriander"), Z(2, "Stk", "ungeschnittene Kastenweißbrote"), Z(2, "Stk", "Karotten"), Z(1, "Stk", "kleine Zwiebel (für den Salat)"), Z(1, "Stk", "Chilischote"), Z(1, "EL", "Essig")],
  "portionen": 4,
  "schritte": [
   "Öl erhitzen und Zimt, Kardamom, Fenchel und Curryblätter 1 Minute anrösten.",
   "Gehackte Zwiebel goldbraun braten, Knoblauch und Ingwer kurz mitbraten.",
   "Currypulver und Kurkuma mit einem Schluck Wasser einrühren und 2 Minuten rösten.",
   "Fleisch zugeben und 5 Minuten anbraten, dann gewürfelte Tomaten, Salz und Wasser zugeben und zugedeckt 60 Minuten schmoren.",
   "Kartoffeln würfeln, zugeben und 20 Minuten garen, bis die Sauce dick ist; mit gehacktem Koriander abschmecken.",
   "Für den Salat Karotten raspeln und mit fein gehackter Zwiebel, Chili, Essig und einer Prise Salz mischen.",
   "Brote quer halbieren, das Innere herauslösen und eine etwa 2 cm dicke Wand stehen lassen; das herausgenommene Stück aufbewahren.",
   "Curry einfüllen, das Brotstück obenauf setzen und mit dem Karottensalat servieren."
  ],
  "zeit_min": 110, "schwierigkeit": "mittel",
  "quellen": [Q("Bunny chow – Wikipedia (englisch)", WP + "Bunny_chow")]
 }]
},
{
 "land": "Südsudan", "iso2": "SS", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Nil-Fischeintopf",
  "original": "Kajaik",
  "kurz": "Getrockneter Nilfisch, mit Zwiebeln, Tomaten, Okra und Erdnusspaste zu einem kräftigen Eintopf gekocht und mit Sorghumfladen gegessen.",
  "herkunft": "Kajaik wird als Eintopf aus getrocknetem oder geräuchertem Fisch beschrieben, der im Südsudan entlang des Nils und im Sumpfgebiet des Sudd gegessen wird. Fisch ist für viele Völker am Nil, etwa Dinka, Nuer und Schilluk, neben Rinderhaltung und Sorghum eine wichtige Nahrungsquelle. Ein amtliches Nationalgericht hat der Südsudan nicht. Die verfügbaren Angaben zu Namen und Zubereitung sind spärlich und schwanken; das Rezept hier ist deshalb nur eine vorsichtige Annäherung. Gegessen wird mit Kisra (Sorghumfladen) oder Asida (fester Brei).",
  "urrezept": "Getrockneter oder geräucherter Fisch wird eingeweicht und mit Zwiebeln, Tomaten, Okra und etwas Erdnusspaste zu einem dicken Eintopf gekocht; regional unterschiedlich.",
  "heute": "Regional sehr verschieden, auch mit frischem Fisch.",
  "echt_tipps": ["Getrockneter oder geräucherter Fisch", "Fisch vorher gut einweichen und entgräten", "Mit Sorghumfladen oder festem Brei essen"],
  "beruehmte_versionen": [],
  "zutaten": [Z(300, "g", "getrockneter oder geräucherter Fisch (z. B. Wels oder Tilapia)"), Z(2, "EL", "Öl"), Z(2, "Stk", "Zwiebeln"), Z(3, "Stk", "Tomaten"), Z(1, "Stk", "Chilischote"), Z(700, "ml", "Wasser"), Z(3, "EL", "Erdnusspaste"), Z(150, "g", "Okraschoten"), Z(1, "TL", "Salz")],
  "portionen": 4,
  "schritte": [
   "Fisch wässern – geräucherten 2–3 Stunden, getrockneten über Nacht –, dann Haut und Gräten entfernen und zerpflücken.",
   "Gehackte Zwiebeln im Öl weich dünsten.",
   "Gewürfelte Tomaten und Chili zugeben und 5 Minuten garen.",
   "Wasser und Fisch zugeben und 20 Minuten köcheln.",
   "Erdnusspaste mit etwas Brühe glatt rühren und einrühren; Okra in Scheiben zugeben und 15 Minuten weiterköcheln.",
   "Salzen und mit Sorghumfladen oder festem Brei servieren."
  ],
  "zeit_min": 60, "schwierigkeit": "leicht",
  "quellen": [Q("South Sudanese cuisine – Wikipedia (englisch)", WP + "South_Sudanese_cuisine")]
 }]
},
{
 "land": "Tansania", "iso2": "TZ", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Pommes-Omelett",
  "original": "Chipsi mayai",
  "kurz": "Pommes frites, direkt in der Pfanne in ein Omelett eingebacken – Tansanias billigstes und beliebtestes Straßenessen.",
  "herkunft": "Chipsi mayai heißt auf Swahili ‚Chips und Eier‘ und ist in Tansania an unzähligen Straßenständen zu bekommen, besonders in Daressalam. Es soll an den Straßenständen von Daressalam als einfaches, sättigendes Imbissgericht entstanden sein; wann genau und durch wen, ist nicht bekannt. Gegessen wird es mit Ketchup, Chilisauce und Kachumbari. Den festen Maisbrei Ugali, den man in Tansania ebenfalls als Nationalgericht nennt, beschreibt diese Sammlung unter Simbabwe (Sadza).",
  "urrezept": "Frisch frittierte Kartoffelstäbchen werden in einer kleinen Pfanne mit verquirlten, gesalzenen Eiern übergossen und von beiden Seiten gebacken, bis ein fester Fladen entsteht.",
  "heute": "Auch mit Zwiebeln, Paprika oder Würstchen im Ei; beliebt als Mittag- oder Abendessen.",
  "echt_tipps": ["Frisch frittierte Pommes, nicht aus dem Ofen", "Eier direkt über die heißen Pommes in der Pfanne gießen", "Einmal wenden, damit beide Seiten goldbraun werden", "Mit Kachumbari und Chilisauce"],
  "beruehmte_versionen": [],
  "zutaten": [Z(500, "g", "festkochende Kartoffeln"), Z(750, "ml", "Öl zum Frittieren"), Z(1, "TL", "Salz"), Z(4, "Stk", "Eier"), Z(1, "Stk", "Tomate"), Z(0.5, "Stk", "Zwiebel"), Z(1, "Stk", "Chilischote")],
  "portionen": 2,
  "schritte": [
   "Kartoffeln schälen, in Stäbchen schneiden, waschen und gut trocken tupfen.",
   "Bei 160 °C 5 Minuten vorfrittieren, abtropfen lassen, dann bei 180 °C 3 Minuten goldbraun frittieren und salzen.",
   "Eier mit einer Prise Salz verquirlen.",
   "Eine kleine Pfanne mit 1 EL Öl erhitzen, die Hälfte der Pommes darin verteilen und die Hälfte der Eier darübergießen.",
   "2–3 Minuten stocken lassen, mit Hilfe eines Tellers wenden und weitere 2 Minuten backen; die zweite Portion genauso.",
   "Für das Kachumbari Tomate, Zwiebel und Chili fein würfeln und salzen; zum Omelett mit Chilisauce servieren."
  ],
  "zeit_min": 35, "schwierigkeit": "leicht",
  "quellen": [Q("Chipsi mayai – Wikipedia (englisch)", WP + "Chipsi_mayai"), Q("Tanzanian cuisine – Wikipedia (englisch)", WP + "Tanzanian_cuisine")]
 }, {
  "name": "Marinierte Rindfleischspieße",
  "original": "Mishkaki",
  "kurz": "Kleine Rindfleischwürfel, in Limette, Knoblauch, Ingwer und Gewürzen mariniert und über Holzkohle gegrillt – der Duft der abendlichen Swahili-Küste.",
  "herkunft": "Mishkaki sind Grillspieße, die an der Swahili-Küste Tansanias und Kenias, besonders in Daressalam und auf Sansibar, abends an Straßengrills verkauft werden. Die Würze mit Limette, Ingwer und Curry zeigt den arabischen und indischen Einfluss an der Küste. Anders als das schlicht gesalzene Nyama choma aus Kenia wird das Fleisch kräftig mariniert, oft mit geriebener grüner Papaya, die es zarter macht.",
  "urrezept": "Rindfleisch wird in kleine Würfel geschnitten, mit Limette, Knoblauch, Ingwer, Chili, Curry und oft grüner Papaya mariniert, auf Spieße gesteckt und über Holzkohle gegrillt.",
  "heute": "Auch mit Huhn oder Ziege; auf dem abendlichen Essensmarkt in Sansibar-Stadt zusammen mit vielen anderen Grillgerichten.",
  "echt_tipps": ["Mindestens 4 Stunden marinieren", "Geriebene grüne Papaya macht das Fleisch zart", "Kleine Stücke, eng aufgesteckt", "Über Holzkohle grillen und beim Wenden bestreichen"],
  "beruehmte_versionen": [{"wer": "Forodhani-Gärten, Sansibar-Stadt", "was": "Allabendlicher Essensmarkt am Meer, auf dem Mishkaki und andere Grillgerichte verkauft werden."}],
  "zutaten": [Z(800, "g", "Rinderhüfte"), Z(4, "Zehen", "Knoblauch"), Z(20, "g", "Ingwer"), Z(1, "Stk", "Chilischote"), Z(2, "Stk", "Limetten"), Z(1, "TL", "Currypulver"), Z(1, "TL", "Kreuzkümmel, gemahlen"), Z(2, "EL", "geriebene grüne Papaya (nach Belieben)"), Z(3, "EL", "Öl"), Z(1, "TL", "Salz"), Z(8, "Stk", "Holzspieße")],
  "portionen": 4,
  "schritte": [
   "Holzspieße 30 Minuten in Wasser legen.",
   "Fleisch in etwa 2 cm große Würfel schneiden.",
   "Knoblauch, Ingwer und Chili zerstoßen und mit Limettensaft, Gewürzen, Papaya, Öl und Salz verrühren.",
   "Fleisch darin 4–12 Stunden kühl marinieren.",
   "Fleisch eng auf die Spieße stecken.",
   "Über heißer Holzkohle 8–10 Minuten rundum grillen und dabei mit Marinade bestreichen.",
   "Mit Limettenspalten und Kachumbari servieren."
  ],
  "zeit_min": 40, "schwierigkeit": "leicht",
  "quellen": [Q("Forodhani Gardens – Wikipedia (englisch)", WP + "Forodhani_Gardens"), Q("Tanzanian cuisine – Wikipedia (englisch)", WP + "Tanzanian_cuisine")]
 }]
},
{
 "land": "Togo", "iso2": "TG", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Blattgemüse-Eintopf mit Fleisch und Räucherfisch",
  "original": "Gboma dessi",
  "kurz": "Blätter der afrikanischen Aubergine oder Spinat, mit Tomaten, Palmöl, Rindfleisch und Räucherfisch geschmort – Togos Lieblingssauce zum Maisbrei Akoumé.",
  "herkunft": "Gboma dessi ist eine der bekanntesten Saucen der Ewe im Süden Togos; ‚dessi‘ (Ewe: detsi) bezeichnet eine Sauce oder Suppe. Gboma ist die afrikanische Aubergine Solanum macrocarpon, deren Blätter wie Spinat gekocht werden. Die Sauce wird mit Fleisch, Räucherfisch und manchmal Krabben zubereitet und mit Akoumé, einem festen, oft leicht gesäuerten Maisbrei, oder mit Fufu gegessen. Sehr ähnliche Gerichte gibt es im benachbarten Benin und im Südosten Ghanas; ein amtliches Nationalgericht hat Togo nicht.",
  "urrezept": "Fleisch und Räucherfisch werden mit Zwiebeln, Tomaten, Ingwer und Chili in Palmöl gekocht; dann kommen die gewaschenen, grob geschnittenen Gboma-Blätter dazu und garen nur kurz mit.",
  "heute": "Außerhalb Westafrikas mit Blattspinat; manche geben Krabben oder Garnelen dazu.",
  "echt_tipps": ["Gboma-Blätter oder kräftiger Blattspinat", "Rotes Palmöl", "Mischung aus Fleisch und Räucherfisch", "Mit Akoumé oder Fufu essen"],
  "beruehmte_versionen": [],
  "zutaten": [Z(500, "g", "Rindfleisch"), Z(1, "TL", "Salz"), Z(1, "Stk", "Zwiebel"), Z(20, "g", "Ingwer"), Z(2, "Zehen", "Knoblauch"), Z(400, "ml", "Wasser"), Z(80, "ml", "rotes Palmöl"), Z(2, "EL", "Tomatenmark"), Z(4, "Stk", "Tomaten"), Z(1, "Stk", "Chilischote"), Z(200, "g", "Räucherfisch"), Z(600, "g", "Gboma-Blätter oder Blattspinat")],
  "portionen": 4,
  "schritte": [
   "Fleisch würfeln und mit Salz, einer halben Zwiebel, geriebenem Ingwer, Knoblauch und dem Wasser 40 Minuten kochen.",
   "Palmöl in einem zweiten Topf erhitzen, die restliche Zwiebel hacken und anschwitzen, Tomatenmark, pürierte Tomaten und Chili zugeben und 10 Minuten einkochen.",
   "Fleisch mit der Brühe und den entgräteten, zerpflückten Räucherfisch zugeben und 10 Minuten köcheln.",
   "Blätter waschen und grob hacken; Gboma-Blätter vorher kurz blanchieren, um die Bitterkeit zu mildern.",
   "Blätter zugeben, 5 Minuten mitgaren und abschmecken.",
   "Mit Akoumé (fester Maisbrei, Zubereitung wie Sadza – siehe Simbabwe) oder Fufu servieren."
  ],
  "zeit_min": 70, "schwierigkeit": "leicht",
  "quellen": [Q("Togolese cuisine – Wikipedia (englisch)", WP + "Togolese_cuisine"), Q("Solanum macrocarpon – Wikipedia (englisch)", WP + "Solanum_macrocarpon")]
 }]
},
{
 "land": "Tschad", "iso2": "TD", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Okra-Gemüse-Eintopf",
  "original": "Daraba",
  "kurz": "Okra, Auberginen, Tomaten und Süßkartoffel, mit Erdnusspaste zu einem sämigen Eintopf gekocht und mit Hirsebrei gegessen.",
  "herkunft": "Im Tschad isst man fast täglich ‚la boule‘, einen festen Brei aus Hirse oder Sorghum, verwandt mit dem Tô aus Burkina Faso, zusammen mit einer Sauce. Daraba ist eine dieser Saucen: ein Eintopf aus Okra, Tomaten, Süßkartoffeln, Blattgemüse und Erdnusspaste. Die Küche des Tschad ist vielfältig – im Norden arabisch und nomadisch geprägt, im Süden stärker von Feldfrüchten wie Hirse, Erdnüssen und Okra. Ein festgelegtes Nationalgericht gibt es nicht, und Zusammensetzung und Namen der Saucen schwanken regional; die Angaben hier sind entsprechend unsicher.",
  "urrezept": "Okra, Auberginen, Tomaten und Zwiebeln werden in Wasser gekocht, mit Erdnusspaste gebunden und mit Chili gewürzt; manchmal kommen Süßkartoffeln, Kürbis oder Fleisch dazu.",
  "heute": "Auch mit getrocknetem Fisch vom Tschadsee oder mit Fleisch.",
  "echt_tipps": ["Viel Okra – die Sauce darf Fäden ziehen", "Erdnusspaste zum Binden", "Mit festem Hirse- oder Sorghumbrei essen"],
  "beruehmte_versionen": [],
  "zutaten": [Z(400, "g", "Okraschoten"), Z(1, "Stk", "Aubergine"), Z(1, "Stk", "Süßkartoffel"), Z(3, "Stk", "Tomaten"), Z(1, "Stk", "Zwiebel"), Z(2, "EL", "Öl"), Z(700, "ml", "Wasser"), Z(1, "Stk", "Chilischote"), Z(3, "EL", "Erdnusspaste"), Z(1, "TL", "Salz")],
  "portionen": 4,
  "schritte": [
   "Okra in Scheiben schneiden, Aubergine und Süßkartoffel würfeln, Tomaten und Zwiebel hacken.",
   "Zwiebel im Öl weich dünsten, Tomaten zugeben und 5 Minuten garen.",
   "Wasser, Süßkartoffel und Aubergine zugeben und 15 Minuten köcheln.",
   "Okra und Chili zugeben und 10 Minuten weiterköcheln.",
   "Erdnusspaste mit etwas Brühe glatt rühren, einrühren und 10 Minuten sämig kochen; salzen.",
   "Mit festem Hirsebrei (Zubereitung wie Tô – siehe Burkina Faso) servieren."
  ],
  "zeit_min": 50, "schwierigkeit": "leicht",
  "quellen": [Q("Chadian cuisine – Wikipedia (englisch)", WP + "Chadian_cuisine")]
 }]
},
{
 "land": "Uganda", "iso2": "UG", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Im Bananenblatt gedämpftes Huhn",
  "original": "Luwombo",
  "kurz": "Huhn in Erdnusssauce, in Bananenblätter gebunden und stundenlang gedämpft – das Festessen des Königreichs Buganda.",
  "herkunft": "Luwombo stammt aus dem Königreich Buganda im Zentrum Ugandas. Der Überlieferung nach servierte es der königliche Chefkoch Kawuuta 1887 erstmals Kabaka (König) Mwanga II.; danach blieb es lange dem Hof und hohen Gästen vorbehalten. Luwombo wird zu Hochzeiten, Weihnachten und anderen besonderen Anlässen gekocht und gilt als eines der Nationalgerichte Ugandas. Der Name bezeichnet das Bananenblatt-Päckchen, in dem die Zutaten garen.",
  "urrezept": "Huhn, Rind, Räucherfisch oder Pilze werden mit Erdnusssauce, Zwiebeln, Tomaten und Gewürzen in angewelkte Bananenblätter gebunden und lange gedämpft, oft über einem Topf mit Matooke.",
  "heute": "In Restaurants meist mit Huhn; in Europa im Dämpfeinsatz, notfalls in Backpapier-Päckchen.",
  "echt_tipps": ["Bananenblätter kurz über der Flamme anwelken, damit sie nicht reißen", "Erdnusssauce aus frisch gerösteten, gemahlenen Erdnüssen", "Langsam dämpfen, mindestens 1,5 Stunden", "Mit Matooke servieren"],
  "beruehmte_versionen": [],
  "zutaten": [Z(200, "g", "rohe Erdnüsse (oder 150 g Erdnusspaste)"), Z(300, "ml", "Wasser"), Z(1, "TL", "Salz"), Z(0.5, "TL", "Currypulver"), Z(1.2, "kg", "Hähnchenteile"), Z(2, "Stk", "Zwiebeln"), Z(3, "Stk", "Tomaten"), Z(1, "Stk", "Chilischote"), Z(4, "Stk", "große Bananenblätter"), Z(1, "Stk", "Küchengarn (etwa 2 m)")],
  "portionen": 4,
  "schritte": [
   "Erdnüsse ohne Fett rösten, fein mahlen und mit dem Wasser, Salz und Curry 10 Minuten zu einer dünnen Sauce kochen.",
   "Hähnchenteile salzen; Zwiebeln und Tomaten in Stücke schneiden, Chili hacken.",
   "Bananenblätter über einer Flamme oder in heißem Wasser geschmeidig machen und je zwei kreuzweise übereinanderlegen.",
   "Huhn, Zwiebeln, Tomaten und Chili darauf verteilen, mit Erdnusssauce übergießen, die Blätter zu einem Beutel zusammenfassen und fest verschnüren.",
   "Päckchen in einen Dämpfeinsatz über kochendes Wasser setzen und zugedeckt 1,5–2 Stunden dämpfen; Wasser nachfüllen.",
   "Päckchen am Tisch öffnen und mit Matooke servieren."
  ],
  "zeit_min": 150, "schwierigkeit": "mittel",
  "quellen": [Q("Luwombo – Wikipedia (englisch)", WP + "Luwombo"), Q("Ugandan cuisine – Wikipedia (englisch)", WP + "Ugandan_cuisine")]
 }, {
  "name": "Gedämpfter Kochbananenbrei",
  "original": "Matooke",
  "kurz": "Grüne Kochbananen, in ihren eigenen Blättern gedämpft und zu einem goldgelben, cremigen Brei gedrückt – das Grundnahrungsmittel Ugandas.",
  "herkunft": "Matooke heißt in Uganda sowohl die grüne ostafrikanische Hochlandbanane als auch der daraus gedämpfte Brei. Uganda gehört zu den Ländern mit dem höchsten Bananenverzehr der Welt, und Matooke ist besonders in Buganda und im Westen das wichtigste Grundnahrungsmittel. Traditionell werden die geschälten Früchte in Bananenblätter gewickelt, über Stunden gedämpft und dann im Blatt zerdrückt. Dazu gibt es Erdnusssauce, Fleisch- oder Bohneneintöpfe.",
  "urrezept": "Geschälte grüne Matooke werden in Bananenblätter gewickelt, über kochendem Wasser ein bis zwei Stunden gedämpft und im Päckchen mit den Händen zu einem glatten Brei gedrückt, der noch einmal nachgart.",
  "heute": "Auch einfach in Wasser gekocht und gestampft, oder als Katogo mit Innereien oder Bohnen zum Frühstück.",
  "echt_tipps": ["Grüne Kochbananen (Matooke oder grüne Plantains)", "In Bananenblättern dämpfen statt in Wasser kochen", "Im geschlossenen Päckchen zerdrücken", "Mit Erdnusssauce servieren"],
  "beruehmte_versionen": [],
  "zutaten": [Z(1.5, "kg", "grüne Kochbananen (etwa 12 Stück)"), Z(4, "Stk", "Bananenblätter"), Z(1, "l", "Wasser"), Z(1, "Prise", "Salz"), Z(1, "Stk", "Zwiebel"), Z(1, "Stk", "Tomate"), Z(400, "ml", "Wasser (für die Sauce)"), Z(150, "g", "Erdnusspaste"), Z(0.5, "TL", "Salz (für die Sauce)")],
  "portionen": 4,
  "schritte": [
   "Kochbananen mit einem Messer schälen (Handschuhe oder geölte Hände, der Saft klebt) und in Wasser legen.",
   "Einen großen Topf mit Wasser füllen und einen Dämpfeinsatz mit Bananenblättern auslegen.",
   "Bananen in die Blätter wickeln, auf den Einsatz legen und den Deckel auflegen.",
   "1–1,5 Stunden dämpfen, bis die Bananen ganz weich sind; Wasser nachfüllen.",
   "Päckchen mit einem Tuch fassen, die Bananen im Blatt mit den Händen zerdrücken, salzen und weitere 15 Minuten dämpfen.",
   "Für die Sauce Zwiebel und Tomate hacken und im Wasser 10 Minuten kochen, Erdnusspaste und Salz einrühren und 15 Minuten köcheln.",
   "Matooke mit der Erdnusssauce servieren."
  ],
  "zeit_min": 120, "schwierigkeit": "mittel",
  "quellen": [Q("Matooke – Wikipedia (englisch)", WP + "Matooke")]
 }]
},
{
 "land": "Zentralafrikanische Republik", "iso2": "CF", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Gnetum-Blätter in Erdnusssauce",
  "original": "Koko",
  "kurz": "Hauchfein geschnittene Blätter einer Waldliane, mit Erdnusspaste, Palmöl und Räucherfisch geschmort – Waldküche aus Zentralafrika.",
  "herkunft": "Koko heißt in der Zentralafrikanischen Republik die Liane Gnetum africanum, deren Blätter in den Wäldern des Kongobeckens gesammelt werden. Die zähen Blätter werden in feinste Streifen geschnitten und mit Erdnusspaste, Palmöl und Räucherfisch oder Fleisch gekocht; dazu isst man Gozo, einen Brei oder Kloß aus Maniok. Dieselbe Pflanze heißt in Kamerun okok oder eru und in der DR Kongo fumbwa. Ein amtliches Nationalgericht hat die Zentralafrikanische Republik nicht; Koko wird aber oft als typisches Gericht genannt. Weil Gnetum fast nur wild gesammelt wird, sind die Bestände vielerorts übernutzt.",
  "urrezept": "Die Blätter werden zu einem Bündel gerollt und mit einem scharfen Messer in hauchdünne Streifen geschnitten, dann mit Erdnusspaste, Palmöl, Zwiebeln, Räucherfisch und Chili lange geschmort.",
  "heute": "Getrocknete, bereits geschnittene Gnetum-Blätter gibt es in afrikanischen Läden, meist unter den kamerunischen Namen okok oder eru.",
  "echt_tipps": ["Blätter so fein wie möglich schneiden", "Erdnusspaste und Palmöl zusammen", "Mit Räucherfisch", "Mit Gozo (Maniokbrei) essen"],
  "beruehmte_versionen": [],
  "zutaten": [Z(150, "g", "getrocknete, geschnittene Gnetum-Blätter (okok/eru; Ersatz: 500 g Grünkohl in feinen Streifen)"), Z(4, "EL", "rotes Palmöl"), Z(1, "Stk", "Zwiebel"), Z(800, "ml", "Wasser"), Z(200, "g", "Erdnusspaste"), Z(200, "g", "Räucherfisch"), Z(1, "Stk", "Chilischote"), Z(1, "TL", "Salz")],
  "portionen": 4,
  "schritte": [
   "Getrocknete Blätter 30 Minuten in Wasser einweichen und abgießen.",
   "Gehackte Zwiebel im Palmöl anschwitzen.",
   "Wasser zugießen, die Erdnusspaste glatt einrühren und aufkochen.",
   "Blätter, entgräteten Räucherfisch und Chili zugeben und 30–40 Minuten köcheln, dabei regelmäßig umrühren.",
   "Kochen, bis die Sauce dick und die Blätter weich sind; salzen.",
   "Mit Maniokbrei (Gozo) oder Fufu servieren."
  ],
  "zeit_min": 70, "schwierigkeit": "leicht",
  "quellen": [Q("Gnetum africanum – Wikipedia (englisch)", WP + "Gnetum_africanum")]
 }]
},
]
