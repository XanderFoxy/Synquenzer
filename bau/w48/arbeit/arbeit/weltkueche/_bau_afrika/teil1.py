# Afrika südlich der Sahara – Teil 1
def Z(m, e, t):
    return {"menge": m, "einheit": e, "zutat": t}

def Q(titel, url):
    return {"titel": titel, "url": url}

WP = "https://en.wikipedia.org/wiki/"

LAENDER = [
{
 "land": "Angola", "iso2": "AO", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Muamba-Hähnchen",
  "original": "Muamba de galinha",
  "kurz": "Hähnchen, in rotem Palmöl mit Okra, Kürbis, Knoblauch und Chili geschmort – Angolas Sonntagsessen, gegessen mit dem zähen Brei Funge.",
  "herkunft": "Muamba de galinha gilt in Angola als Nationalgericht und wird vor allem am Wochenende und zu Familienfesten gekocht. Der Name stammt vermutlich aus dem Kimbundu, einer Bantusprache Angolas; ‚moambe‘ heißt in Zentralafrika auch die Palmfrucht-Sauce selbst. Sehr eng verwandt sind Poulet à la Moambé in den beiden Kongo-Staaten und Poulet Nyembwe in Gabun – Huhn in Palmfrucht-Sauce wird in ganz Zentralafrika gekocht, und mehrere Länder sehen es als ihr Nationalgericht. In dieser Sammlung steht es nur einmal, hier bei Angola. Ein genaues Entstehungsdatum ist nicht überliefert.",
  "urrezept": "Huhn, am liebsten ein freilaufendes Landhuhn, wird mit Knoblauch, Zitrone und Salz mariniert und in reichlich rotem Palmöl (dendém) oder Palmfrucht-Sauce mit Zwiebeln und Tomaten geschmort. Okra, Kürbis und scharfer Chili (gindungo) kommen gegen Ende dazu. Gegessen wird mit Funge, einem zähen Brei aus Maniokmehl im Norden oder Maismehl im Süden.",
  "heute": "In der Stadt oft mit Masthähnchen und weniger Palmöl; manche nehmen Palmnuss-Konzentrat aus der Dose. Statt Funge gibt es auch Reis, und der Chili wird separat gereicht.",
  "echt_tipps": ["Unraffiniertes rotes Palmöl – es gibt Farbe und Geschmack", "Huhn vorher mit Knoblauch und Zitrone marinieren", "Okra und Kürbis erst spät zugeben, damit sie nicht zerfallen", "Mit Funge servieren und mit der Hand essen"],
  "beruehmte_versionen": [],
  "zutaten": [Z(1.4, "kg", "Hähnchenteile"), Z(4, "Zehen", "Knoblauch"), Z(1, "Stk", "Zitrone"), Z(1, "TL", "Salz"), Z(100, "ml", "rotes Palmöl"), Z(2, "Stk", "Zwiebeln"), Z(3, "Stk", "Tomaten"), Z(1, "Stk", "scharfe Chilischote"), Z(300, "ml", "Wasser"), Z(400, "g", "Kürbis"), Z(200, "g", "Okraschoten"), Z(250, "g", "feines Maniokmehl (für das Funge)"), Z(750, "ml", "Wasser (für das Funge)")],
  "portionen": 4,
  "schritte": [
   "Hähnchen in Stücke teilen, mit zerdrücktem Knoblauch, Zitronensaft und Salz einreiben und mindestens 1 Stunde marinieren.",
   "Palmöl in einem schweren Topf erhitzen, ohne dass es raucht, und die Hähnchenteile darin rundum anbraten.",
   "Gehackte Zwiebeln zugeben und glasig werden lassen, dann gewürfelte Tomaten und die ganze Chilischote einrühren.",
   "Wasser angießen, zudecken und 25 Minuten schmoren.",
   "Kürbis in Würfel schneiden, zugeben und 10 Minuten mitgaren.",
   "Okra putzen, in Stücke schneiden und weitere 10 Minuten mitkochen, bis Huhn und Gemüse weich sind; abschmecken.",
   "Für das Funge Wasser aufkochen, vom Herd nehmen und das Maniokmehl nach und nach mit einem kräftigen Holzlöffel einrühren, bis eine glatte, zähe, glänzende Masse entsteht; bei Bedarf kurz zurück auf die Hitze stellen.",
   "Funge mit einem nassen Löffel abstechen und mit der Muamba servieren."
  ],
  "zeit_min": 120, "schwierigkeit": "mittel",
  "quellen": [Q("Moambe chicken – Wikipedia (englisch)", WP + "Moambe_chicken"), Q("Angolan cuisine – Wikipedia (englisch)", WP + "Angolan_cuisine")]
 }]
},
{
 "land": "Äquatorialguinea", "iso2": "GQ", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Scharfe Fischsuppe",
  "original": "Pepesup",
  "kurz": "Eine klare, feurig scharfe Suppe aus Fisch oder Huhn mit afrikanischen Gewürzen – angeblich hilft sie gegen alles, von der Erkältung bis zum Kater.",
  "herkunft": "Pepesup ist die äquatorialguineische Form der in West- und Zentralafrika verbreiteten Pfeffersuppe (pepper soup). Der Name geht auf das englische ‚pepper soup‘ zurück und kam vermutlich über das englischbasierte Kreol der Insel Bioko ins Land. Gekocht wird sie mit Fisch, Huhn oder Fleisch, viel Chili und Gewürzen wie Kalebassenmuskat. Ein amtliches Nationalgericht hat Äquatorialguinea nicht, und gesicherte Angaben zur Geschichte der Suppe sind spärlich.",
  "urrezept": "Fisch oder Huhn wird in Wasser mit Zwiebeln, reichlich Chili und einer Mischung aus gerösteten, gemahlenen Samen und Rinden gekocht, bis eine klare, sehr scharfe Brühe entsteht.",
  "heute": "Meist mit einer fertigen Gewürzmischung für Pfeffersuppe; dazu gekochte Kochbananen oder Maniok.",
  "echt_tipps": ["Richtig scharf – das gehört dazu", "Fertige Pfeffersuppen-Gewürzmischung oder Kalebassenmuskat aus dem Afro-Laden", "Fisch nur kurz in der Brühe ziehen lassen", "Mit gekochter Kochbanane"],
  "beruehmte_versionen": [],
  "zutaten": [Z(1, "kg", "Fisch in Steaks (z. B. Wels oder Barsch)"), Z(1, "TL", "Salz"), Z(1.2, "l", "Wasser"), Z(1, "Stk", "Zwiebel"), Z(3, "Zehen", "Knoblauch"), Z(20, "g", "Ingwer"), Z(2, "Stk", "Scotch-Bonnet-Chilis"), Z(2, "EL", "Gewürzmischung für Pfeffersuppe (oder 2 Kalebassenmuskat-Samen, geröstet und gemahlen)"), Z(1, "Handvoll", "Basilikum (ideal: afrikanisches Basilikum)"), Z(2, "Stk", "grüne Kochbananen")],
  "portionen": 4,
  "schritte": [
   "Fisch säubern, salzen und 15 Minuten ziehen lassen.",
   "Wasser mit gehackter Zwiebel, Knoblauch, geriebenem Ingwer, zerdrückten Chilis und der Gewürzmischung aufkochen und 15 Minuten kochen.",
   "Kochbananen schälen, in Stücke schneiden und in einem zweiten Topf in Salzwasser etwa 20 Minuten weich kochen.",
   "Fisch in die Brühe legen und bei kleiner Hitze 10 Minuten ziehen lassen, nicht rühren, damit er nicht zerfällt.",
   "Mit Salz abschmecken und das Basilikum zupfen und zugeben.",
   "Suppe mit Fisch in Schalen geben und die Kochbananen dazu reichen."
  ],
  "zeit_min": 45, "schwierigkeit": "leicht",
  "quellen": [Q("Pepper soup – Wikipedia (englisch)", WP + "Pepper_soup"), Q("Cuisine of Equatorial Guinea – Wikipedia (englisch)", WP + "Cuisine_of_Equatorial_Guinea")]
 }]
},
{
 "land": "Äthiopien", "iso2": "ET", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Scharfer Hühnereintopf",
  "original": "Doro wat",
  "kurz": "Hähnchenkeulen und hartgekochte Eier in einer tiefroten, lange geschmorten Zwiebel-Berbere-Sauce – Äthiopiens Festtagsgericht auf Injera.",
  "herkunft": "Doro Wat gilt als eines der Nationalgerichte Äthiopiens und wird besonders zu Weihnachten (Genna) und Ostern (Fasika) gekocht, wenn die langen Fastenzeiten der orthodoxen Kirche enden. ‚Wat‘ ist das amharische Wort für Eintopf, ‚doro‘ heißt Huhn. Grundlage sind große Mengen langsam ohne Fett gerösteter Zwiebeln, die Gewürzmischung Berbere und die gewürzte Butter Niter Kibbeh. Traditionell wird das Huhn in zwölf Teile zerlegt. Gegessen wird mit Injera, dem säuerlichen, schwammigen Fladen aus Teff.",
  "urrezept": "Zwiebeln werden sehr fein gehackt und ohne Fett lange geröstet, dann mit Niter Kibbeh und Berbere eingekocht. Das zuvor in Zitronenwasser gewaschene Huhn schmort darin, zum Schluss kommen hartgekochte, eingeritzte Eier dazu.",
  "heute": "Im Alltag mit fertiger Berbere-Mischung und kürzerer Schmorzeit. In äthiopischen Restaurants weltweit gehört es zu den bekanntesten Gerichten, oft mit Ayib (Frischkäse) als milder Beilage.",
  "echt_tipps": ["Zwiebeln ohne Fett rösten, bis sie zu einer dunklen Paste werden (mindestens 30 Minuten)", "Niter Kibbeh statt normaler Butter", "Eier einritzen, damit sie die Sauce aufnehmen", "Mit Injera servieren und mit der rechten Hand essen"],
  "beruehmte_versionen": [{"wer": "Marcus Samuelsson", "was": "In Äthiopien geborener, in Schweden aufgewachsener Koch in New York, der Doro Wat in Kochbüchern und Fernsehsendungen einem großen Publikum vorgestellt hat."}],
  "zutaten": [Z(1.2, "kg", "Hähnchenkeulen ohne Haut (8 Stück)"), Z(1, "Stk", "Zitrone"), Z(1, "kg", "rote Zwiebeln"), Z(100, "g", "Niter Kibbeh (Ersatz: Butterschmalz mit einer Prise Kardamom und Bockshornklee)"), Z(4, "EL", "Berbere"), Z(5, "Zehen", "Knoblauch"), Z(30, "g", "Ingwer"), Z(2, "EL", "Tomatenmark"), Z(400, "ml", "Hühnerbrühe oder Wasser"), Z(1, "TL", "Salz"), Z(6, "Stk", "Eier"), Z(0.5, "TL", "Kardamom, gemahlen")],
  "portionen": 6,
  "schritte": [
   "Hähnchenkeulen in kaltes Wasser mit dem Saft der Zitrone legen, 20 Minuten ziehen lassen, abspülen, trocken tupfen und mehrmals einschneiden.",
   "Zwiebeln sehr fein hacken, am besten in der Küchenmaschine.",
   "Zwiebeln in einem großen Topf ohne Fett bei mittlerer Hitze 30–40 Minuten rösten und ständig rühren; wenn sie ansetzen, einen Löffel Wasser zugeben. Sie sollen zu einer dunkelbraunen Paste werden.",
   "Niter Kibbeh, gehackten Knoblauch und geriebenen Ingwer zugeben und 5 Minuten weiterrühren.",
   "Berbere und Tomatenmark einrühren und 5 Minuten rösten, bis es duftet.",
   "Brühe, Hähnchen und Salz zugeben und zugedeckt 45 Minuten schmoren, dabei die Keulen gelegentlich wenden.",
   "Eier in 10 Minuten hart kochen, schälen und rundum flach einritzen.",
   "Eier und Kardamom in die Sauce geben und 10 Minuten ziehen lassen.",
   "Doro Wat auf Injera anrichten, je Portion ein bis zwei Eier."
  ],
  "zeit_min": 150, "schwierigkeit": "mittel",
  "quellen": [Q("Wat (food) – Wikipedia (englisch)", WP + "Wat_(food)"), Q("Injera – Wikipedia (englisch)", WP + "Injera")]
 }, {
  "name": "Gewürztes Rindertatar",
  "original": "Kitfo",
  "kurz": "Fein gehacktes, rohes Rindfleisch, in warmer Gewürzbutter und Chilipulver geschwenkt – die Delikatesse der Gurage für Mutige.",
  "herkunft": "Kitfo stammt von den Gurage im Südwesten Zentraläthiopiens und ist heute im ganzen Land eine Spezialität, die man oft in eigenen Kitfo-Lokalen isst. Der Name leitet sich von einem Wort für ‚fein hacken‘ ab. Klassisch wird das magere Rindfleisch roh serviert; ‚leb leb‘ heißt die nur leicht erwärmte, ‚yebesele‘ die durchgegarte Version. Dazu gehören der Frischkäse Ayib, gekochter Blattkohl (gomen) und Kocho, ein Fladen aus der Ensete-Pflanze.",
  "urrezept": "Mageres Rindfleisch wird von Hand sehr fein gehackt und mit warmer Niter Kibbeh und Mitmita, einem scharfen Chilipulver mit Kardamom, vermischt; serviert mit Ayib, Gomen und Kocho.",
  "heute": "Viele bestellen es lauwarm oder ganz durchgegart. Außerhalb Äthiopiens gibt es dazu meist Injera statt Kocho.",
  "echt_tipps": ["Nur ganz frisches, mageres Rindfleisch von einem vertrauenswürdigen Metzger", "Mit dem Messer hacken statt durch den Fleischwolf drehen", "Butter nur warm, nicht heiß, wenn das Fleisch roh bleiben soll", "Ayib und Gomen gehören dazu"],
  "beruehmte_versionen": [{"wer": "Gurage-Gebiet", "was": "Die Heimatregion des Kitfo südwestlich von Addis Abeba; hier wird es traditionell mit Kocho aus der Ensete-Pflanze gegessen."}],
  "zutaten": [Z(500, "g", "sehr frisches, mageres Rinderfilet oder Rinderhüfte"), Z(80, "g", "Niter Kibbeh (gewürzte Butter)"), Z(2, "TL", "Mitmita (Ersatz: Cayennepfeffer mit einer Prise Kardamom)"), Z(0.5, "TL", "Kardamom, gemahlen"), Z(0.5, "TL", "Salz"), Z(250, "g", "Ayib oder krümeliger Frischkäse (Hüttenkäse)"), Z(300, "g", "Grünkohl oder Blattkohl"), Z(1, "Stk", "Zwiebel"), Z(1, "Stk", "grüne Chilischote")],
  "portionen": 4,
  "schritte": [
   "Wichtig: Rohes Fleisch nur ganz frisch verwenden; für Schwangere, Kleinkinder und ältere Menschen besser die durchgegarte Variante.",
   "Fleisch von Sehnen befreien, mit einem scharfen Messer sehr fein hacken und kalt stellen.",
   "Für das Gomen Zwiebel hacken und in etwas Niter Kibbeh anschwitzen, Kohl in Streifen und einen Schluck Wasser zugeben, 15 Minuten dünsten, mit Chili und Salz würzen.",
   "Ayib zerkrümeln und leicht salzen.",
   "Restliche Niter Kibbeh in einer Pfanne bei schwacher Hitze schmelzen und Mitmita, Kardamom und Salz einrühren.",
   "Pfanne vom Herd nehmen und das Fleisch einrühren, bis es gleichmäßig überzogen und höchstens lauwarm ist. Für ‚leb leb‘ 30–60 Sekunden bei kleiner Hitze rühren, für die gegarte Version 3–4 Minuten.",
   "Sofort mit Ayib, Gomen und Injera servieren."
  ],
  "zeit_min": 40, "schwierigkeit": "mittel",
  "quellen": [Q("Kitfo – Wikipedia (englisch)", WP + "Kitfo")]
 }]
},
{
 "land": "Benin", "iso2": "BJ", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Rote Maispaste mit Huhn",
  "original": "Amiwo (pâte rouge)",
  "kurz": "Maismehl, in einer würzigen Tomaten-Hühnerbrühe zu einer roten, saftigen Paste gerührt – das Festtagsgericht im Süden Benins.",
  "herkunft": "Amiwo stammt aus der Küche der Fon im Süden Benins und wird vor allem zu Festen wie Hochzeiten und Taufen gekocht. Grundlage ist die in ganz Westafrika verbreitete Paste aus Maismehl, die hier aber nicht in Wasser, sondern in der Brühe von gekochtem Huhn mit Tomaten und Zwiebeln gerührt wird und dadurch rot wird. Dazu gibt es das Huhn selbst, oft noch kurz angebraten. Ein Entstehungsdatum ist nicht überliefert; auch im benachbarten Togo wird die rote Paste gekocht.",
  "urrezept": "Huhn, oft ein Landhuhn oder Perlhuhn, wird mit Zwiebeln, Tomaten, Knoblauch, Ingwer und Chili zu einer kräftigen Sauce gekocht. In einen Teil dieser Sauce wird feines Maismehl gerührt, bis eine feste, rote Paste entsteht, die mit dem Huhn, rohen Zwiebelringen und Tomaten serviert wird.",
  "heute": "Auf Festen in großen Mengen gekocht; das Huhn wird danach häufig frittiert oder gegrillt. Manche geben Tomatenmark für die Farbe zu oder nehmen Fisch statt Huhn.",
  "echt_tipps": ["Die Paste in der Hühnerbrühe rühren, nicht in Wasser", "Feines, frisches Maismehl", "Huhn nach dem Kochen kurz anbraten oder grillen", "Mit rohen Zwiebelringen und Chili servieren"],
  "beruehmte_versionen": [],
  "zutaten": [Z(1.2, "kg", "Hähnchenteile"), Z(1, "TL", "Salz"), Z(3, "Zehen", "Knoblauch"), Z(20, "g", "Ingwer"), Z(1.2, "l", "Wasser"), Z(4, "EL", "Pflanzenöl"), Z(2, "Stk", "Zwiebeln"), Z(4, "Stk", "Tomaten"), Z(2, "EL", "Tomatenmark"), Z(1, "Stk", "Chilischote"), Z(300, "g", "feines Maismehl")],
  "portionen": 4,
  "schritte": [
   "Hähnchen mit Salz, zerdrücktem Knoblauch und geriebenem Ingwer einreiben, in einem Topf knapp mit Wasser bedecken und 30 Minuten kochen.",
   "Hähnchen herausnehmen und die Brühe aufbewahren.",
   "Hähnchen in einer Pfanne in 2 EL Öl rundum goldbraun anbraten und warm halten.",
   "Restliches Öl in einem Topf erhitzen, eine Zwiebel hacken und anschwitzen, dann pürierte Tomaten, Tomatenmark und Chili zugeben und 10 Minuten einkochen.",
   "Etwa 1 Liter Brühe zugießen, aufkochen und abschmecken; eine Tasse dieser Sauce zum Servieren beiseitestellen.",
   "Maismehl nach und nach einrieseln lassen und mit einem kräftigen Holzlöffel ständig rühren, bis eine dicke, glatte Paste entsteht.",
   "Zugedeckt bei kleiner Hitze 10 Minuten garen und zwischendurch kräftig durchrühren; ist die Paste zu fest, etwas Brühe zugeben.",
   "Paste portionsweise formen und mit Hähnchen, der beiseitegestellten Sauce und Ringen der zweiten Zwiebel servieren."
  ],
  "zeit_min": 75, "schwierigkeit": "mittel",
  "quellen": [Q("Beninese cuisine – Wikipedia (englisch)", WP + "Beninese_cuisine")]
 }]
},
{
 "land": "Botswana", "iso2": "BW", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Zerstampftes Rindfleisch",
  "original": "Seswaa",
  "kurz": "Rindfleisch, nur mit Salz stundenlang gekocht und dann zu zarten Fasern zerstampft – Botswanas Festessen.",
  "herkunft": "Seswaa gilt als Nationalgericht Botswanas und wird vor allem zu Hochzeiten, Beerdigungen und zum Unabhängigkeitstag am 30. September gekocht. Traditionell bereiten Männer es in großen dreibeinigen Eisentöpfen über offenem Feuer zu. Die Rinderhaltung hat in Botswana große wirtschaftliche und kulturelle Bedeutung, was den Stellenwert des Gerichts erklärt. Ein Entstehungsdatum ist nicht belegt.",
  "urrezept": "Fleisch mit Knochen und Fett, oft Rind, manchmal Ziege, wird nur mit Wasser, Salz und gelegentlich Zwiebel gekocht, bis es vom Knochen fällt, und dann im Topf mit einem Holzstößel zerstampft. Dazu gibt es Bogobe, einen Brei aus Sorghum oder Mais, und Blattgemüse (morogo).",
  "heute": "Auch mit Ziege oder Lamm; in der Stadt oft im Schnellkochtopf. Statt Sorghumbrei häufig Pap aus Maismehl.",
  "echt_tipps": ["Fleisch mit Knochen und Fett", "Nur Salz – keine Gewürzmischung", "Kochflüssigkeit fast vollständig einkochen lassen", "Mit Brei und grünem Blattgemüse servieren"],
  "beruehmte_versionen": [],
  "zutaten": [Z(1.5, "kg", "Rinderbrust oder Rinderbeinscheiben mit Knochen"), Z(1, "Stk", "Zwiebel"), Z(2, "l", "Wasser"), Z(2, "TL", "Salz"), Z(1, "Prise", "schwarzer Pfeffer (nach Belieben)")],
  "portionen": 6,
  "schritte": [
   "Fleisch in große Stücke schneiden und mit der halbierten Zwiebel in einen schweren Topf legen, mit Wasser bedecken.",
   "Aufkochen, den Schaum abschöpfen und salzen.",
   "Zugedeckt bei kleiner Hitze etwa 3 Stunden köcheln lassen, bis das Fleisch vom Knochen fällt; bei Bedarf Wasser nachgießen.",
   "Deckel abnehmen und die Flüssigkeit fast vollständig einkochen lassen.",
   "Knochen und Zwiebel herausnehmen und das Fleisch im Topf mit einem Holzstößel oder zwei Gabeln zerstampfen, bis es in feine Fasern zerfällt.",
   "Abschmecken und mit Maisbrei (siehe Sadza, Simbabwe) und Blattgemüse servieren."
  ],
  "zeit_min": 210, "schwierigkeit": "leicht",
  "quellen": [Q("Seswaa – Wikipedia (englisch)", WP + "Seswaa"), Q("Botswana cuisine – Wikipedia (englisch)", WP + "Botswana_cuisine")]
 }]
},
{
 "land": "Burkina Faso", "iso2": "BF", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Hirsebrei mit Okra-Sauce",
  "original": "Tô (Mooré: sagbo)",
  "kurz": "Ein fester Brei aus Hirse oder Mais, mit der Hand in eine sämige, würzige Okra-Sauce getunkt – der Alltag auf Burkina Fasos Tellern.",
  "herkunft": "Tô ist das Grundnahrungsmittel der Savannengebiete Westafrikas und wird in Burkina Faso, besonders auf dem Land, fast täglich gegessen. Er wird aus Hirse, Sorghum oder heute häufig Mais gekocht; ein Schuss Säure (Zitrone oder Tamarinde) oder Pflanzenasche macht ihn fester. Auch in Mali, Niger und im Norden Ghanas und Togos ist er verbreitet, in Ghana etwa als Tuo Zaafi. Gewürzt wird die Sauce typischerweise mit Soumbala, einer fermentierten Paste aus den Samen des Néré-Baums. Ein Entstehungsdatum gibt es nicht; Hirse wird im Sahel seit sehr langer Zeit angebaut.",
  "urrezept": "Hirse- oder Sorghummehl wird in Wasser, oft mit etwas Tamarinden- oder Zitronensaft, zu einem festen, glatten Brei geschlagen. Dazu gibt es eine Sauce aus Okra (gombo), Baobab-Blättern oder Sauerampfer, gewürzt mit Soumbala.",
  "heute": "In der Stadt meist aus Maismehl; die Sauce oft mit Fleisch, Fisch oder Brühwürfeln statt Soumbala.",
  "echt_tipps": ["Hirse- oder Sorghummehl statt nur Mais", "Soumbala in der Sauce für den kräftigen, typischen Geschmack", "Die Okra-Sauce darf Fäden ziehen", "Mit der rechten Hand ein Stück abzupfen und in die Sauce tunken"],
  "beruehmte_versionen": [],
  "zutaten": [Z(300, "g", "Hirsemehl (oder Sorghum- bzw. Maismehl)"), Z(1, "l", "Wasser (für den Tô)"), Z(1, "EL", "Zitronensaft"), Z(300, "g", "Rindfleisch"), Z(1, "Stk", "Zwiebel"), Z(600, "ml", "Wasser (für die Sauce)"), Z(1, "TL", "Salz"), Z(2, "Stk", "Tomaten"), Z(1, "EL", "Soumbala (Afro-Laden; sonst weglassen)"), Z(1, "Stk", "Chilischote"), Z(2, "EL", "Erdnussöl"), Z(300, "g", "Okraschoten")],
  "portionen": 4,
  "schritte": [
   "Rindfleisch würfeln und mit gehackter Zwiebel, Salz und dem Wasser für die Sauce 40 Minuten köcheln.",
   "Gewürfelte Tomaten, zerdrücktes Soumbala, Chili und Öl zugeben und 10 Minuten weiterkochen.",
   "Okra in dünne Scheiben schneiden, zugeben und 10 Minuten mitkochen, bis die Sauce sämig wird.",
   "Für den Tô 800 ml Wasser mit dem Zitronensaft aufkochen. 100 g Mehl mit 200 ml kaltem Wasser glatt rühren, unter Rühren ins kochende Wasser geben und 5 Minuten zu einem dünnen Brei kochen.",
   "Etwa ein Drittel dieses dünnen Breis in eine Schüssel abnehmen.",
   "Restliches Mehl nach und nach in den Topf rühren und mit einem kräftigen Holzspatel immer wieder gegen den Topfrand drücken, bis die Masse fest und glatt ist; ist sie zu fest, etwas vom abgenommenen Brei zurückgeben.",
   "Zugedeckt bei kleiner Hitze 5 Minuten ziehen lassen.",
   "Mit einer nassen Kelle Portionen formen und mit der Okra-Sauce servieren."
  ],
  "zeit_min": 80, "schwierigkeit": "mittel",
  "quellen": [Q("Burkinabé cuisine – Wikipedia (englisch)", WP + "Burkinab%C3%A9_cuisine"), Q("Parkia biglobosa (Néré) – Wikipedia (englisch)", WP + "Parkia_biglobosa")]
 }]
},
{
 "land": "Burundi", "iso2": "BI", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Bohnen mit Kochbananen",
  "original": "Ibiharage",
  "kurz": "Rote Bohnen, mit in Palmöl gebratenen Zwiebeln geschmort und mit Kochbananen im Topf gegart – Burundis schlichtes, sättigendes Hauptessen.",
  "herkunft": "Bohnen sind in Burundi das wichtigste Grundnahrungsmittel; auf Kirundi heißen sie ‚ibiharage‘. In vielen Familien kommen sie fast täglich auf den Tisch, zusammen mit Kochbananen, Süßkartoffeln, Maniok oder einem festen Brei (ubugali). Die Küche Burundis ist eng mit der Ruandas verwandt, beides sind dicht besiedelte Hochländer mit kleinbäuerlicher Landwirtschaft. Gartenbohnen stammen ursprünglich aus Amerika und verbreiteten sich nach dem 16. Jahrhundert in Afrika.",
  "urrezept": "Getrocknete Bohnen werden weich gekocht und mit in Palmöl gebratenen Zwiebeln, Salz und etwas Chili abgeschmeckt; oft garen Stücke von Kochbananen direkt im Topf mit.",
  "heute": "Häufig mit Tomaten, Knoblauch oder Brühwürfel verfeinert; statt Palmöl oft Pflanzenöl.",
  "echt_tipps": ["Getrocknete Bohnen über Nacht einweichen", "Zwiebeln in rotem Palmöl braten", "Kochbananen im Bohnentopf mitgaren", "Sparsam würzen – der Eigengeschmack zählt"],
  "beruehmte_versionen": [],
  "zutaten": [Z(400, "g", "getrocknete rote Bohnen"), Z(1.5, "l", "Wasser"), Z(2, "Stk", "grüne Kochbananen"), Z(2, "Stk", "Zwiebeln"), Z(4, "EL", "rotes Palmöl"), Z(2, "Stk", "Tomaten"), Z(1, "Stk", "Chilischote"), Z(1, "TL", "Salz")],
  "portionen": 4,
  "schritte": [
   "Bohnen über Nacht in reichlich Wasser einweichen.",
   "Abgießen, mit frischem Wasser aufkochen und 60–90 Minuten weich kochen.",
   "Kochbananen schälen, in Stücke schneiden und in den letzten 20 Minuten mitkochen.",
   "Zwiebeln in Ringe schneiden und im Palmöl goldgelb braten, gewürfelte Tomaten und Chili zugeben und 5 Minuten mitbraten.",
   "Zwiebelmischung zu den Bohnen geben, salzen und 10 Minuten offen köcheln; einige Bohnen am Topfrand zerdrücken, damit die Sauce sämig wird.",
   "Heiß servieren."
  ],
  "zeit_min": 120, "schwierigkeit": "leicht",
  "quellen": [Q("Burundian cuisine – Wikipedia (englisch)", WP + "Burundian_cuisine")]
 }, {
  "name": "Gegrillter Tanganjika-Barsch",
  "original": "Mukeke",
  "kurz": "Ein festfleischiger Barsch, den es nur im Tanganjikasee gibt, im Ganzen gegrillt und mit Zitrone und scharfem Pili-Pili serviert – Bujumburas Lieblingsfisch.",
  "herkunft": "Mukeke ist der burundische Name eines Barsches (Lates stappersii), der nur im Tanganjikasee vorkommt und mit dem Nilbarsch verwandt ist. In Bujumbura am Nordufer des Sees gilt gegrillter oder frittierter Mukeke als Spezialität, die man gern in Lokalen am Seeufer isst. Er wird meist im Ganzen zubereitet und schlicht gewürzt. Ein Entstehungsdatum gibt es für diese Zubereitung nicht.",
  "urrezept": "Der ganze, ausgenommene Fisch wird eingeschnitten, mit Salz, Zitrone und Knoblauch eingerieben und über Holzkohle gegrillt oder in Öl frittiert. Dazu gibt es Pommes frites oder Kochbananen und scharfes Pili-Pili-Öl.",
  "heute": "Auch als Filet in Tomatensauce. Außerhalb Burundis ersetzt man ihn durch Barsch, Zander oder Tilapia.",
  "echt_tipps": ["Ganzen Fisch mit Haut grillen", "Nur Salz, Zitrone und Knoblauch – der Fisch soll schmecken", "Über Holzkohle", "Pili-Pili-Öl getrennt dazu"],
  "beruehmte_versionen": [],
  "zutaten": [Z(4, "Stk", "ganze Barsche oder Tilapia (je etwa 350 g)"), Z(2, "Stk", "Zitronen"), Z(4, "Zehen", "Knoblauch"), Z(2, "TL", "Salz"), Z(4, "EL", "Öl (für die Marinade)"), Z(4, "Stk", "scharfe Chilischoten"), Z(1, "Stk", "kleine Zwiebel"), Z(100, "ml", "Öl (für das Pili-Pili)")],
  "portionen": 4,
  "schritte": [
   "Fische schuppen, ausnehmen, abspülen und auf jeder Seite dreimal schräg einschneiden.",
   "Knoblauch zerdrücken, mit Salz, dem Saft einer Zitrone und 2 EL Öl verrühren, die Fische damit innen und außen einreiben und 30 Minuten ziehen lassen.",
   "Für das Pili-Pili Chilis und Zwiebel sehr fein hacken, im Öl 5 Minuten sanft erhitzen, leicht salzen und abkühlen lassen.",
   "Holzkohlegrill vorbereiten und den Rost gut einölen.",
   "Fische 6–8 Minuten pro Seite grillen, bis sich das Fleisch an der Gräte leicht löst.",
   "Mit Zitronenspalten, Pili-Pili und Kochbananen oder Pommes frites servieren."
  ],
  "zeit_min": 60, "schwierigkeit": "mittel",
  "quellen": [Q("Lates stappersii – Wikipedia (englisch)", WP + "Lates_stappersii"), Q("Burundian cuisine – Wikipedia (englisch)", WP + "Burundian_cuisine")]
 }]
},
{
 "land": "Cabo Verde", "iso2": "CV", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Kapverdischer Mais-Bohnen-Eintopf",
  "original": "Cachupa",
  "kurz": "Langsam geschmorter Mais mit Bohnen, Gemüse und Fleisch oder Fisch – und am nächsten Morgen mit Spiegelei angebraten schmeckt er fast noch besser.",
  "herkunft": "Cachupa gilt als Nationalgericht der Kapverden. Sie entstand auf den Inseln, die erst ab dem 15. Jahrhundert von Portugiesen besiedelt wurden, aus dem Zusammentreffen portugiesischer Siedler und verschleppter Westafrikaner; Mais und Bohnen stammen ursprünglich aus Amerika. Man unterscheidet die einfache ‚cachupa pobre‘ mit Mais, Bohnen und Gemüse und die ‚cachupa rica‘ mit mehreren Fleisch- oder Fischsorten. Reste werden am nächsten Tag als ‚cachupa guisada‘ gebraten und mit Ei und Wurst gefrühstückt. Jede Insel hat ihre eigene Variante.",
  "urrezept": "Getrockneter, geschälter Mais wird mit mehreren Bohnensorten, Maniok, Süßkartoffel, Kürbis, Kohl und Kochbanane stundenlang gekocht; bei der rica kommen Schweinefleisch, Wurst (chouriço), Rind oder Huhn dazu, auf manchen Inseln auch Thunfisch.",
  "heute": "In der Diaspora in Portugal und den USA oft mit vorgekochtem Mais beschleunigt. Die gebratene cachupa guisada mit Spiegelei ist auf allen Inseln ein Frühstücksklassiker in Cafés.",
  "echt_tipps": ["Getrockneten, geschälten Mais (Hominy) über Nacht einweichen", "Mehrere Bohnensorten mischen", "Lange und langsam kochen, bis der Mais aufplatzt", "Reste am nächsten Tag mit Ei anbraten"],
  "beruehmte_versionen": [{"wer": "Cachupa rica", "was": "Die Festversion mit mehreren Fleischsorten wie Schweinefleisch, Huhn und Chouriço."}, {"wer": "Cachupa guisada", "was": "Am Folgetag in der Pfanne angebratene Reste, meist mit Spiegelei und Wurst zum Frühstück."}],
  "zutaten": [Z(500, "g", "getrockneter weißer Hominy-Mais (Samp)"), Z(250, "g", "getrocknete Bohnen, gemischt (z. B. Kidney-, Butter- und Augenbohnen)"), Z(3, "l", "Wasser"), Z(2, "Blatt", "Lorbeer"), Z(4, "EL", "Olivenöl"), Z(2, "Stk", "Zwiebeln"), Z(4, "Zehen", "Knoblauch"), Z(2, "Stk", "Tomaten"), Z(300, "g", "Schweineschulter"), Z(300, "g", "Hähnchenschenkel"), Z(200, "g", "Chouriço oder geräucherte Paprikawurst"), Z(300, "g", "Maniok"), Z(300, "g", "Süßkartoffel"), Z(300, "g", "Kürbis"), Z(1, "Stk", "grüne Kochbanane"), Z(300, "g", "Weißkohl"), Z(2, "TL", "Salz")],
  "portionen": 6,
  "schritte": [
   "Mais und Bohnen getrennt über Nacht (etwa 12 Stunden) einweichen.",
   "Abgießen und zusammen mit den Lorbeerblättern im Wasser 2 Stunden köcheln lassen.",
   "Inzwischen Zwiebeln und Knoblauch im Olivenöl anschwitzen, gewürfelte Tomaten zugeben und Schweinefleisch und Hähnchen in Stücken darin anbraten.",
   "Fleischmischung zum Mais geben und weitere 45 Minuten kochen.",
   "Maniok, Süßkartoffel, Kürbis und Kochbanane schälen, in große Stücke schneiden, zugeben und 20 Minuten garen.",
   "Kohl in Spalten und die Wurst in Scheiben zugeben und 15 Minuten mitgaren; der Mais soll weich, aber noch bissfest sein. Salzen.",
   "Cachupa in tiefen Tellern mit etwas Brühe servieren.",
   "Für die cachupa guisada am nächsten Tag Reste in Öl mit Zwiebeln knusprig anbraten und mit Spiegelei servieren."
  ],
  "zeit_min": 240, "schwierigkeit": "mittel",
  "quellen": [Q("Cachupa – Wikipedia (englisch)", WP + "Cachupa")]
 }]
},
{
 "land": "Demokratische Republik Kongo", "iso2": "CD", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Maniokblätter-Eintopf",
  "original": "Pondu (auch sombe, saka-saka)",
  "kurz": "Zerstampfte Maniokblätter, stundenlang mit Palmöl, Zwiebeln, Aubergine und Räucherfisch geschmort – das grüne Herz der kongolesischen Küche.",
  "herkunft": "Pondu ist das Lingala-Wort für Maniokblätter und für den daraus gekochten Eintopf, der in der DR Kongo zu den meistgegessenen Gerichten gehört. Dasselbe Gericht heißt in der Republik Kongo saka-saka, in Angola kissaca und in Ruanda und Burundi isombe; in dieser Sammlung steht es bei der DR Kongo. Maniok kam im 16. Jahrhundert mit portugiesischen Händlern aus Südamerika an die zentralafrikanische Küste und wurde rasch zum Grundnahrungsmittel. Rohe Maniokblätter enthalten Stoffe, die Blausäure bilden, und müssen deshalb lange gekocht werden. Ebenfalls sehr beliebt ist in der DR Kongo Huhn in Palmfrucht-Sauce (Moambe), das hier unter Angola als Muamba de galinha steht.",
  "urrezept": "Junge Maniokblätter werden im Mörser zerstampft und zwei bis drei Stunden in Wasser gekocht, dann mit Palmöl, Zwiebeln, Knoblauch, Aubergine, Chili und geräuchertem oder gesalzenem Fisch weitergeschmort. Dazu gibt es Fufu, Chikwangue (Maniokbrot) oder Reis.",
  "heute": "Fertig gemahlene, tiefgekühlte Maniokblätter sind in afrikanischen Läden üblich. Manche geben Erdnusspaste oder Lauch dazu.",
  "echt_tipps": ["Lange kochen – mindestens 2 Stunden, auch aus Sicherheitsgründen", "Rotes Palmöl", "Gesalzener oder geräucherter Fisch für die Würze", "Mit Fufu oder Chikwangue essen"],
  "beruehmte_versionen": [],
  "zutaten": [Z(1, "kg", "gemahlene Maniokblätter (tiefgekühlt)"), Z(1.5, "l", "Wasser"), Z(300, "g", "geräucherter oder gesalzener Fisch"), Z(2, "Stk", "Zwiebeln"), Z(4, "Zehen", "Knoblauch"), Z(1, "Stk", "Aubergine"), Z(1, "Stk", "Chilischote"), Z(150, "ml", "rotes Palmöl"), Z(1, "TL", "Salz")],
  "portionen": 6,
  "schritte": [
   "Maniokblätter auftauen lassen und mit dem Wasser in einem großen Topf aufkochen.",
   "Offen bei mittlerer Hitze 2 Stunden köcheln lassen, gelegentlich umrühren und bei Bedarf Wasser nachgießen.",
   "Salzfisch vorher 1 Stunde wässern (Räucherfisch nur säubern), Haut und Gräten entfernen und das Fleisch zerpflücken.",
   "Gehackte Zwiebeln, Knoblauch, die gewürfelte Aubergine, Chili und den Fisch zu den Blättern geben.",
   "Palmöl einrühren und weitere 45–60 Minuten köcheln, bis das Wasser fast verkocht ist und die Blätter weich und dunkelgrün sind.",
   "Mit Salz abschmecken und mit Fufu, Chikwangue oder Reis servieren."
  ],
  "zeit_min": 210, "schwierigkeit": "leicht",
  "quellen": [Q("Cuisine of the Democratic Republic of the Congo – Wikipedia (englisch)", WP + "Cuisine_of_the_Democratic_Republic_of_the_Congo"), Q("Cassava – Wikipedia (englisch)", WP + "Cassava")]
 }]
},
{
 "land": "Dschibuti", "iso2": "DJ", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Gewürzreis mit Lamm",
  "original": "Skoudehkaris",
  "kurz": "Reis, mit Lamm, Tomate und warmen Gewürzen wie Kardamom, Kreuzkümmel und Zimt in einem Topf gegart – Dschibutis Nationalgericht, mit Banane serviert.",
  "herkunft": "Skoudehkaris gilt als Nationalgericht Dschibutis. Es spiegelt die Lage des Landes an alten Handelswegen zwischen Arabien, Indien und Ostafrika wider: Reis und Gewürze wie Kardamom, Nelken und Zimt kamen über den Seehandel. Fast dasselbe Gericht wird in Somalia als ‚bariis iskukaris‘ gekocht und gilt auch dort als Nationalgericht; in dieser Sammlung steht es bei Dschibuti. Gegessen wird es zu Festen und im Ramadan, oft mit frischer Banane als Beilage.",
  "urrezept": "Lamm- oder Ziegenfleisch wird mit Zwiebeln, Tomaten und einer Gewürzmischung angebraten, die der somalischen Xawaash ähnelt; dann wird Reis mit Brühe dazugegeben und alles zusammen gegart.",
  "heute": "Auch mit Huhn, Rind oder Kamel; oft wird das Fleisch separat gebraten und auf den Reis gelegt. Dazu Banane und scharfe Chilisauce.",
  "echt_tipps": ["Basmatireis waschen und einweichen", "Ganze Gewürze zuerst im Fett anrösten", "Fleisch mit Knochen für mehr Geschmack", "Mit frischer Banane servieren"],
  "beruehmte_versionen": [],
  "zutaten": [Z(400, "g", "Basmatireis"), Z(3, "EL", "Öl"), Z(4, "Stk", "Kardamomkapseln"), Z(4, "Stk", "Gewürznelken"), Z(1, "Stk", "Zimtstange"), Z(2, "Stk", "Zwiebeln"), Z(3, "Zehen", "Knoblauch"), Z(700, "g", "Lammschulter in Stücken"), Z(1, "TL", "Kreuzkümmel, gemahlen"), Z(1, "TL", "Koriander, gemahlen"), Z(0.5, "TL", "Kurkuma"), Z(0.5, "TL", "schwarzer Pfeffer"), Z(1, "EL", "Tomatenmark"), Z(2, "Stk", "Tomaten"), Z(1, "l", "Wasser"), Z(1.5, "TL", "Salz"), Z(2, "Stk", "Bananen")],
  "portionen": 4,
  "schritte": [
   "Reis waschen, bis das Wasser klar bleibt, und 30 Minuten einweichen.",
   "Öl in einem schweren Topf erhitzen und Kardamom, Nelken und Zimt 1 Minute anrösten.",
   "Gehackte Zwiebeln goldbraun braten, Knoblauch kurz mitbraten.",
   "Lamm zugeben und anbraten, dann gemahlene Gewürze, Tomatenmark und gewürfelte Tomaten einrühren.",
   "Wasser angießen, salzen und zugedeckt etwa 60 Minuten schmoren, bis das Fleisch zart ist.",
   "Flüssigkeit prüfen: Es sollten etwa 650 ml im Topf sein, sonst auffüllen. Reis abgießen, einrühren und aufkochen.",
   "Deckel auflegen und bei kleinster Hitze 20 Minuten garen.",
   "10 Minuten ruhen lassen, auflockern und mit Bananen servieren."
  ],
  "zeit_min": 110, "schwierigkeit": "mittel",
  "quellen": [Q("Bariis iskukaris – Wikipedia (englisch)", WP + "Bariis_iskukaris"), Q("Djiboutian cuisine – Wikipedia (englisch)", WP + "Djiboutian_cuisine")]
 }, {
  "name": "Dschibutische Ziegenfleischsuppe",
  "original": "Fah-fah (soupe djiboutienne)",
  "kurz": "Eine kräftige, scharfe Suppe aus Ziegenfleisch, Gemüse, grünem Chili und Koriander, in die man Fladenbrot tunkt.",
  "herkunft": "Fah-fah, auf Französisch ‚soupe djiboutienne‘, ist eine kräftige Suppe aus Ziegen- oder Lammfleisch und gehört zu den bekanntesten Gerichten Dschibutis. Sie wird mit Gemüse, grünem Chili und frischem Koriander gekocht und mit Fladenbrot gegessen. Über Ursprung und Alter gibt es keine gesicherten Angaben.",
  "urrezept": "Ziegenfleisch mit Knochen wird mit Zwiebeln, Knoblauch, grünem Chili und Koriander lange gekocht; Gemüse wie Kartoffeln, Karotten und Kohl kommt dazu.",
  "heute": "Auch mit Lamm oder Rind; mit Zitrone und frischem Koriander abgeschmeckt.",
  "echt_tipps": ["Ziegenfleisch mit Knochen", "Lange kochen, damit die Brühe kräftig wird", "Grüner Chili und frischer Koriander zum Schluss", "Mit Fladenbrot zum Eintunken"],
  "beruehmte_versionen": [],
  "zutaten": [Z(800, "g", "Ziegen- oder Lammfleisch mit Knochen"), Z(2, "l", "Wasser"), Z(1, "Stk", "Zwiebel"), Z(4, "Zehen", "Knoblauch"), Z(1, "TL", "Kreuzkümmel, gemahlen"), Z(0.5, "TL", "Kurkuma"), Z(1.5, "TL", "Salz"), Z(2, "Stk", "Kartoffeln"), Z(2, "Stk", "Karotten"), Z(2, "Stk", "Tomaten"), Z(200, "g", "Weißkohl"), Z(2, "Stk", "grüne Chilischoten"), Z(1, "Bund", "Koriander"), Z(1, "Stk", "Zitrone")],
  "portionen": 4,
  "schritte": [
   "Fleisch in Stücke teilen, mit dem Wasser aufkochen und den Schaum abschöpfen.",
   "Gehackte Zwiebel, Knoblauch, Kreuzkümmel, Kurkuma und Salz zugeben und 75–90 Minuten köcheln.",
   "Kartoffeln und Karotten würfeln und mit den gewürfelten Tomaten zugeben, 15 Minuten kochen.",
   "Kohl in Streifen schneiden und 10 Minuten mitkochen.",
   "Chilis und die Hälfte des Korianders fein hacken, zugeben und 2 Minuten ziehen lassen.",
   "Mit Zitronensaft abschmecken, mit dem restlichen Koriander bestreuen und mit Fladenbrot servieren."
  ],
  "zeit_min": 120, "schwierigkeit": "leicht",
  "quellen": [Q("Fah-fah – Wikipedia (englisch)", WP + "Fah-fah"), Q("Djiboutian cuisine – Wikipedia (englisch)", WP + "Djiboutian_cuisine")]
 }]
},
{
 "land": "Elfenbeinküste", "iso2": "CI", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Maniok-Couscous mit gegrilltem Fisch",
  "original": "Attiéké poisson braisé",
  "kurz": "Leicht säuerlicher, lockerer Couscous aus fermentiertem Maniok mit einem ganzen gegrillten Fisch, Tomaten-Zwiebel-Salat und Chili – Abidjans Abendessen schlechthin.",
  "herkunft": "Attiéké wird aus geriebenem, fermentiertem und gedämpftem Maniok hergestellt und stammt von den Völkern der Lagunenregion im Süden der Elfenbeinküste, etwa den Ebrié und Adjoukrou. Die Herstellung ist traditionell Arbeit von Frauen und wird von Generation zu Generation weitergegeben. Im Dezember 2024 hat die UNESCO das Wissen um die Herstellung von Attiéké in die Repräsentative Liste des immateriellen Kulturerbes aufgenommen. Heute wird Attiéké in ganz Westafrika gegessen und auch exportiert.",
  "urrezept": "Geschälter Maniok wird gerieben, mit einem Starter aus bereits fermentiertem Maniok vermischt und einige Tage fermentiert, dann ausgepresst, zu Körnchen gerieben, gesiebt, leicht getrocknet und gedämpft. Dazu isst man gegrillten Fisch mit Gewürzpaste.",
  "heute": "Fertiges Attiéké gibt es getrocknet oder tiefgekühlt und muss nur noch gedämpft werden. Als ‚Garba‘ ist es mit frittiertem Thunfisch, rohen Zwiebeln und Chili eines der billigsten und beliebtesten Straßenessen Abidjans.",
  "echt_tipps": ["Attiéké dämpfen, nicht kochen, und mit den Fingern auflockern", "Ganzen Fisch (Tilapia, Dorade) mit Gewürzpaste über Holzkohle grillen", "Frischer Salat aus Tomaten, Zwiebeln und Gurke", "Scharfe Chilisauce extra dazu"],
  "beruehmte_versionen": [{"wer": "Garba, Abidjan", "was": "Attiéké mit frittiertem Thunfisch, rohen Zwiebeln, Tomaten und Chili – das typische Straßenessen der Stadt."}],
  "zutaten": [Z(4, "Stk", "Tilapia oder Doraden (je etwa 400 g)"), Z(2, "Stk", "Zwiebeln"), Z(4, "Zehen", "Knoblauch"), Z(30, "g", "Ingwer"), Z(1, "Stk", "Chilischote"), Z(1, "TL", "Salz"), Z(6, "EL", "Öl"), Z(1, "Stk", "Zitrone"), Z(3, "Stk", "Tomaten"), Z(1, "Stk", "Gurke"), Z(1, "Stk", "rote Zwiebel"), Z(1, "EL", "Essig"), Z(600, "g", "Attiéké (getrocknet oder tiefgekühlt, Afro-Laden)")],
  "portionen": 4,
  "schritte": [
   "Fische säubern und beidseitig mehrmals einschneiden.",
   "Zwiebeln, Knoblauch, Ingwer, Chili, Salz, 4 EL Öl und Zitronensaft zu einer Paste mixen und die Fische damit innen, außen und in den Schnitten einreiben; 30 Minuten ziehen lassen.",
   "Für den Salat Tomaten, Gurke und rote Zwiebel würfeln und mit Essig, 2 EL Öl und Salz anmachen.",
   "Fische auf dem Holzkohlegrill bei mittlerer Hitze 8–10 Minuten je Seite grillen.",
   "Attiéké nach Packungsangabe zubereiten: mit wenig Wasser beträufeln, im Dämpfeinsatz etwa 10 Minuten dämpfen, mit einer Gabel auflockern, salzen und mit etwas Öl beträufeln.",
   "Attiéké mit Fisch, Salat und Chilisauce anrichten."
  ],
  "zeit_min": 70, "schwierigkeit": "mittel",
  "quellen": [Q("Attiéké – Wikipedia (englisch)", WP + "Atti%C3%A9k%C3%A9")]
 }, {
  "name": "Huhn im Tontopf",
  "original": "Kédjénou",
  "kurz": "Huhn und Gemüse garen ganz ohne Wasser im eigenen Saft im verschlossenen Tontopf – zart, würzig und überraschend leicht.",
  "herkunft": "Kedjenou wird meist den Baoulé in der Mitte der Elfenbeinküste zugeschrieben. Traditionell gart es in einem versiegelten Tontopf (canari) auf Glut; statt umzurühren, schüttelt man den Topf regelmäßig. Der Name soll auf Baoulé so viel wie ‚schütteln‘ bedeuten, das ist aber nicht sicher belegt. Es gilt neben Attiéké als eines der bekanntesten Gerichte des Landes und wird gern mit Attiéké oder Reis serviert.",
  "urrezept": "Ein zerteiltes Landhuhn wird mit Zwiebeln, Tomaten, Aubergine, Chili, Ingwer und Knoblauch ohne Wasser in einen Tontopf geschichtet, mit Bananenblättern verschlossen und über Holzkohle gegart.",
  "heute": "Meist in einem schweren Topf mit Deckel; auch mit Perlhuhn oder Fisch.",
  "echt_tipps": ["Kein oder kaum Wasser – das Huhn gart im eigenen Saft", "Topf dicht verschließen (Bananenblatt oder Alufolie unter den Deckel)", "Nicht umrühren, sondern den Topf schütteln", "Landhuhn mit festem Fleisch"],
  "beruehmte_versionen": [],
  "zutaten": [Z(1.5, "kg", "Huhn (am besten Landhuhn), in Stücken"), Z(1, "TL", "Salz"), Z(2, "Stk", "Zwiebeln"), Z(3, "Stk", "Tomaten"), Z(1, "Stk", "Aubergine"), Z(2, "Stk", "Chilischoten"), Z(30, "g", "Ingwer"), Z(4, "Zehen", "Knoblauch"), Z(1, "Blatt", "Lorbeer"), Z(2, "Zweige", "Thymian"), Z(2, "EL", "Öl")],
  "portionen": 4,
  "schritte": [
   "Huhn in Stücke teilen und salzen.",
   "Zwiebeln in Ringe schneiden, Tomaten und Aubergine würfeln, Ingwer, Knoblauch und Chili fein hacken.",
   "Alles mit dem Huhn, Lorbeer, Thymian und Öl in einen schweren Topf (Tontopf oder Gusseisen) schichten.",
   "Ein Stück Alufolie oder ein Bananenblatt auflegen und den Deckel fest daraufsetzen.",
   "Bei sehr kleiner Hitze 60–75 Minuten garen und etwa alle 10 Minuten den Topf mit beiden Händen kräftig schütteln, statt ihn zu öffnen.",
   "Nach 60 Minuten prüfen: Das Huhn sollte zart sein und in viel eigenem Saft liegen. Abschmecken.",
   "Mit Attiéké oder Reis servieren."
  ],
  "zeit_min": 90, "schwierigkeit": "leicht",
  "quellen": [Q("Kedjenou – Wikipedia (englisch)", WP + "Kedjenou")]
 }]
},
{
 "land": "Eritrea", "iso2": "ER", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Scharfer Rindfleischeintopf",
  "original": "Tsebhi zigni",
  "kurz": "Rindfleisch, in Unmengen Zwiebeln und der roten Gewürzmischung Berbere langsam geschmort und mit Injera gegessen – das eritreische Festessen.",
  "herkunft": "Zigni gilt als Nationalgericht Eritreas und wird zu Festen, Hochzeiten und an Feiertagen gekocht. ‚Tsebhi‘ ist das tigrinische Wort für Eintopf. Wie in der ganzen Küche am Horn von Afrika sind die Gewürzmischung Berbere und eine große Menge langsam eingekochter Zwiebeln die Grundlage. Gegessen wird mit Injera, das in Eritrea auf Tigrinya Taita heißt. Zigni wurzelt in der einheimischen Küche, die Eritrea mit Äthiopien teilt; die Tomaten im heutigen Rezept werden teils auf den italienischen Einfluss der Kolonialzeit zurückgeführt.",
  "urrezept": "Rindfleisch wird in kleine Würfel geschnitten und mit fein gehackten, zuerst ohne Fett gerösteten Zwiebeln, Berbere, Tomaten, Knoblauch und gewürzter Butter (tesmi) lange geschmort.",
  "heute": "Auch mit Lamm oder als Hühnervariante; oft mit hartgekochtem Ei. Im Ausland mit gekaufter Berbere-Mischung.",
  "echt_tipps": ["Zwiebeln sehr fein hacken und zuerst ohne Fett rösten, bis sie fast zerfallen", "Großzügig Berbere – das Gericht soll tiefrot sein", "Mit gewürzter Butter (tesmi) abrunden", "Auf Injera servieren und mit der Hand essen"],
  "beruehmte_versionen": [],
  "zutaten": [Z(800, "g", "rote Zwiebeln"), Z(3, "EL", "Öl"), Z(60, "g", "Butter oder gewürzte Butter (tesmi)"), Z(4, "Zehen", "Knoblauch"), Z(20, "g", "Ingwer"), Z(4, "EL", "Berbere"), Z(2, "Stk", "Tomaten"), Z(2, "EL", "Tomatenmark"), Z(800, "g", "Rindfleisch (Schulter), in 2-cm-Würfeln"), Z(1, "TL", "Salz"), Z(400, "ml", "Wasser"), Z(0.5, "TL", "Kardamom, gemahlen")],
  "portionen": 4,
  "schritte": [
   "Zwiebeln sehr fein hacken, am besten in der Küchenmaschine.",
   "Im trockenen Topf bei mittlerer Hitze etwa 15 Minuten rösten und rühren, bis das Wasser verdampft ist und sie weich und goldbraun sind.",
   "Öl, Butter, gehackten Knoblauch und geriebenen Ingwer zugeben und kurz mitbraten.",
   "Berbere einrühren und 2–3 Minuten rösten; wenn es ansetzt, einen Schluck Wasser zugeben.",
   "Pürierte Tomaten und Tomatenmark zugeben und 10 Minuten einkochen.",
   "Fleisch und Salz zugeben und 5 Minuten rundum anbraten.",
   "Wasser angießen und zugedeckt 60–75 Minuten schmoren, bis das Fleisch zart und die Sauce dick und glänzend ist.",
   "Mit Kardamom abschmecken und mit Injera servieren."
  ],
  "zeit_min": 120, "schwierigkeit": "mittel",
  "quellen": [Q("Zigni – Wikipedia (englisch)", WP + "Zigni"), Q("Eritrean cuisine – Wikipedia (englisch)", WP + "Eritrean_cuisine")]
 }, {
  "name": "Kichererbsen-Eintopf",
  "original": "Tsebhi shiro",
  "kurz": "Geröstetes, gewürztes Kichererbsenmehl, zu einem samtigen Eintopf gekocht – günstig, schnell und an Fastentagen unverzichtbar.",
  "herkunft": "Shiro wird aus geröstetem Kichererbsen- oder Ackerbohnenmehl gekocht, das bereits mit Gewürzen vermischt ist. Es ist in Eritrea und Äthiopien gleichermaßen verbreitet; in dieser Sammlung steht es bei Eritrea, weil Äthiopien schon mit Doro Wat und Kitfo vertreten ist. In beiden Ländern ist Shiro an den vielen Fastentagen der orthodoxen Kirche wichtig, an denen keine tierischen Produkte gegessen werden. In Eritrea wird es gern brodelnd in einem kleinen Tonpfännchen serviert, das ‚tegamino‘ heißt – ein Wort aus der italienischen Kolonialzeit.",
  "urrezept": "Kichererbsen, Ackerbohnen oder Erbsen werden geröstet und mit Berbere, Knoblauch, Ingwer und weiteren Gewürzen zu Mehl gemahlen. Dieses Mehl wird in Wasser mit angeschwitzten Zwiebeln und Öl eingerührt und zu einem dicken Brei gekocht.",
  "heute": "Fertiges Shiro-Pulver gibt es in afrikanischen Läden. In Restaurants kommt außerhalb der Fastenzeit oft Butter dazu.",
  "echt_tipps": ["Zwiebeln fein hacken und lange anschwitzen", "Das Pulver langsam einrühren, damit es nicht klumpt", "An Fastentagen ohne Butter, nur mit Öl", "Brodelnd heiß mit Injera servieren"],
  "beruehmte_versionen": [],
  "zutaten": [Z(2, "Stk", "rote Zwiebeln"), Z(4, "EL", "Öl"), Z(3, "Zehen", "Knoblauch"), Z(1, "Stk", "Tomate"), Z(700, "ml", "Wasser"), Z(120, "g", "Shiro-Pulver (Ersatz: geröstetes Kichererbsenmehl mit 2 TL Berbere)"), Z(1, "TL", "Salz"), Z(1, "Stk", "grüne Chilischote")],
  "portionen": 4,
  "schritte": [
   "Zwiebeln fein hacken und im Öl etwa 10 Minuten weich und goldgelb dünsten.",
   "Gehackten Knoblauch und die geriebene Tomate zugeben und 5 Minuten mitgaren.",
   "Wasser angießen und aufkochen.",
   "Shiro-Pulver unter ständigem Rühren mit dem Schneebesen einrieseln lassen.",
   "Bei kleiner Hitze etwa 15 Minuten köcheln und oft rühren, bis die Masse cremig wie eine dicke Suppe ist; bei Bedarf Wasser nachgießen.",
   "Salzen, mit Chili in Streifen belegen und heiß mit Injera servieren."
  ],
  "zeit_min": 35, "schwierigkeit": "leicht",
  "quellen": [Q("Shiro (food) – Wikipedia (englisch)", WP + "Shiro_(food)")]
 }]
},
]
