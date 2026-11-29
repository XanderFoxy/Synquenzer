# Afrika südlich der Sahara – Teil 2
from teil1 import Z, Q, WP

LAENDER = [
{
 "land": "Eswatini", "iso2": "SZ", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Kürbis-Maisbrei",
  "original": "Sidvudvu",
  "kurz": "Weich gekochter Kürbis, mit Maismehl zu einem goldgelben, leicht süßen Brei gerührt – Hausmannskost der Swasi.",
  "herkunft": "Sidvudvu ist ein Brei aus Kürbis und Maismehl aus der Küche der Swasi (emaSwati). Kürbisse werden in Eswatini traditionell zusammen mit Mais angebaut. Ein amtlich festgelegtes Nationalgericht hat Eswatini nicht; als typisch gelten neben Sidvudvu auch Sishwala, ein fester Maisbrei mit Fleisch, und Emasi, eine Sauermilch. Gesicherte Angaben zu Herkunft und Alter des Gerichts gibt es nicht.",
  "urrezept": "Kürbis wird geschält, in Wasser weich gekocht und zerdrückt; dann wird Maismehl eingerührt und zu einem dicken Brei gegart, je nach Geschmack mit etwas Zucker oder Salz und Butter.",
  "heute": "Als Frühstück oder Beilage; manche geben Milch oder Sauermilch dazu.",
  "echt_tipps": ["Reifen, süßen Kürbis nehmen", "Maismehl langsam einrühren, damit keine Klümpchen entstehen", "Zum Schluss ein Stück Butter", "Mit Sauermilch probieren"],
  "beruehmte_versionen": [],
  "zutaten": [Z(800, "g", "Kürbis (z. B. Butternut)"), Z(500, "ml", "Wasser"), Z(150, "g", "weißes Maismehl"), Z(0.5, "TL", "Salz"), Z(1, "EL", "Zucker (nach Belieben)"), Z(20, "g", "Butter")],
  "portionen": 4,
  "schritte": [
   "Kürbis schälen, entkernen und würfeln.",
   "In dem Wasser zugedeckt 15–20 Minuten weich kochen.",
   "Kürbis im Topf mit dem Kochwasser grob zerdrücken.",
   "Maismehl unter ständigem Rühren einrieseln lassen.",
   "Zugedeckt bei kleiner Hitze 15–20 Minuten garen und alle paar Minuten kräftig umrühren.",
   "Mit Salz, nach Belieben Zucker und der Butter abschmecken und warm servieren."
  ],
  "zeit_min": 45, "schwierigkeit": "leicht",
  "quellen": [Q("Cuisine of Eswatini – Wikipedia (englisch)", WP + "Cuisine_of_Eswatini")]
 }]
},
{
 "land": "Gabun", "iso2": "GA", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Räucherfisch in Wildmangokern-Sauce",
  "original": "Poisson fumé à l’odika",
  "kurz": "Geräucherter Fisch in einer dunklen, nussig-rauchigen Sauce aus den Kernen der Wildmango – Gabuns ‚einheimische Schokolade‘ im Kochtopf.",
  "herkunft": "Odika wird aus den gerösteten, gemahlenen und zu Blöcken gepressten Kernen der Wildmango (Irvingia gabonensis) hergestellt; wegen ihrer dunklen Farbe heißen die Blöcke auch ‚chocolat‘ oder Gabun-Schokolade. Der Baum wächst in den Regenwäldern West- und Zentralafrikas und trägt Gabun im wissenschaftlichen Namen. Die Sauce wird mit geräuchertem Fisch oder Fleisch gekocht und mit Maniokstangen oder Reis gegessen. Als bekanntestes Gericht Gabuns gilt Poulet Nyembwe, Huhn in Palmfrucht-Sauce; weil dieses Gericht in mehreren Ländern als Nationalgericht gilt, steht es in dieser Sammlung nur einmal, unter Angola.",
  "urrezept": "Odika-Blöcke werden gerieben und in heißem Wasser aufgelöst; die Sauce wird mit Räucherfisch, Zwiebeln, Chili und manchmal Palmöl eingekocht, bis sie dick und glänzend ist. Die Kerne binden die Sauce von selbst.",
  "heute": "Auch mit geräuchertem Fleisch oder Huhn. In Nigeria und Kamerun werden dieselben Kerne als Ogbono gemahlen und zum Andicken von Suppen verwendet; Ogbono-Pulver ist in Europa leichter zu bekommen.",
  "echt_tipps": ["Echte Odika-Blöcke oder geröstetes Ogbono-Pulver", "Räucherfisch für das typische Raucharoma", "Langsam rühren, bis die Sauce leicht zieht und glänzt", "Mit Maniokstangen servieren"],
  "beruehmte_versionen": [],
  "zutaten": [Z(400, "g", "Räucherfisch (z. B. Makrele oder Wels)"), Z(100, "g", "Odika (oder 80 g Ogbono-Pulver, ohne Fett geröstet)"), Z(1, "Stk", "Zwiebel"), Z(2, "Zehen", "Knoblauch"), Z(1, "Stk", "Chilischote"), Z(3, "EL", "rotes Palmöl (nach Belieben)"), Z(600, "ml", "Wasser"), Z(1, "TL", "Salz"), Z(1, "Prise", "schwarzer Pfeffer"), Z(4, "Stk", "Maniokstangen (Chikwangue) oder 300 g Reis")],
  "portionen": 4,
  "schritte": [
   "Räucherfisch von Haut und Gräten befreien, in Stücke teilen und 10 Minuten in warmem Wasser einweichen, damit er milder wird.",
   "Odika fein reiben.",
   "Zwiebel, Knoblauch und Chili fein hacken und im Palmöl 5 Minuten anschwitzen.",
   "Wasser angießen und aufkochen.",
   "Odika nach und nach einrühren und unter Rühren etwa 10 Minuten köcheln, bis die Sauce dicklich wird.",
   "Fisch zugeben und 10 Minuten sanft ziehen lassen; mit Salz und Pfeffer abschmecken.",
   "Maniokstangen in Scheiben schneiden und dämpfen oder Reis kochen und zur Sauce servieren."
  ],
  "zeit_min": 45, "schwierigkeit": "mittel",
  "quellen": [Q("Irvingia gabonensis – Wikipedia (englisch)", WP + "Irvingia_gabonensis"), Q("Gabonese cuisine – Wikipedia (englisch)", WP + "Gabonese_cuisine")]
 }]
},
{
 "land": "Gambia", "iso2": "GM", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Gambischer Erdnuss-Eintopf",
  "original": "Domoda",
  "kurz": "Rindfleisch oder Huhn in einer dicken, samtigen Erdnuss-Tomaten-Sauce mit Kürbis und Limette – Gambias Nationalgericht über Reis.",
  "herkunft": "Domoda gilt als Nationalgericht Gambias und wird in fast jeder Familie gekocht, meist mit weißem Reis. Erdnüsse waren lange Gambias wichtigstes Exportgut und prägen die Küche des Landes. Erdnusseintöpfe gibt es in ganz Westafrika; eng verwandt ist das Maafe, das in dieser Sammlung bei Mali steht. Typisch für die gambische Domoda sind Kürbis oder Süßkartoffel und ein Spritzer Limette. Die Erdnuss selbst stammt aus Südamerika und kam im 16. Jahrhundert über portugiesische Händler nach Westafrika.",
  "urrezept": "Fleisch (Rind, Lamm oder Huhn) wird mit Zwiebeln und Tomatenmark angebraten und dann in Wasser mit reichlich Erdnusspaste gekocht; Kürbis oder Süßkartoffel, Chili und Limettensaft kommen dazu.",
  "heute": "Auch vegetarisch oder mit Fisch; oft mit Brühwürfel abgeschmeckt.",
  "echt_tipps": ["Ungesüßte, reine Erdnusspaste", "Lange köcheln, bis sich oben rötliches Öl absetzt", "Kürbis oder Süßkartoffel mitgaren", "Mit Limettensaft und Chili abschmecken"],
  "beruehmte_versionen": [],
  "zutaten": [Z(700, "g", "Rindfleisch oder Hähnchenteile"), Z(1, "TL", "Salz"), Z(2, "EL", "Öl"), Z(2, "Stk", "Zwiebeln"), Z(3, "Zehen", "Knoblauch"), Z(3, "EL", "Tomatenmark"), Z(2, "Stk", "Tomaten"), Z(200, "g", "Erdnusspaste, ungesüßt"), Z(1, "l", "Wasser"), Z(1, "Stk", "Scotch-Bonnet-Chili"), Z(400, "g", "Kürbis"), Z(1, "Stk", "Süßkartoffel"), Z(1, "Stk", "Limette"), Z(320, "g", "Reis")],
  "portionen": 4,
  "schritte": [
   "Fleisch würfeln, salzen und im Öl rundum anbraten.",
   "Gehackte Zwiebeln und Knoblauch zugeben und 5 Minuten mitbraten.",
   "Tomatenmark und gewürfelte Tomaten zugeben und 5 Minuten einkochen.",
   "Erdnusspaste mit 300 ml warmem Wasser glatt rühren und mit dem restlichen Wasser zugeben.",
   "Chili im Ganzen hineinlegen und 45 Minuten köcheln; oft umrühren, da die Sauce leicht ansetzt.",
   "Kürbis und Süßkartoffel würfeln und 20 Minuten mitgaren.",
   "Wenn die Sauce dick ist und sich Öl absetzt, Chili herausnehmen und mit Limettensaft abschmecken.",
   "Mit Reis servieren."
  ],
  "zeit_min": 90, "schwierigkeit": "leicht",
  "quellen": [Q("Domoda – Wikipedia (englisch)", WP + "Domoda")]
 }]
},
{
 "land": "Ghana", "iso2": "GH", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Fufu mit scharfer Tomatensuppe",
  "original": "Fufu ne nkrakra nkwan (Light Soup)",
  "kurz": "Ein weicher, elastischer Kloß aus gestampftem Maniok und Kochbanane in einer scharfen, tomatigen Fleischsuppe – gegessen mit der Hand und ohne zu kauen.",
  "herkunft": "Fufu ist eines der bekanntesten Gerichte Westafrikas; das Wort stammt aus dem Twi der Akan in Ghana. Dort wird Fufu aus gekochtem Maniok und grüner Kochbanane in einem großen Holzmörser gestampft, oft von zwei Personen im Takt: Eine stampft, die andere wendet. Dazu gibt es Suppen wie die scharfe Light Soup (Tomatensuppe mit Ziege, Huhn oder Fisch), Erdnuss- oder Palmnusssuppe. Ähnliche Klöße kennt man in Nigeria, Kamerun und den Kongo-Ländern; hier steht Fufu bei Ghana, wo Wort und Zubereitung besonders fest verankert sind. Maniok kam erst nach dem 16. Jahrhundert aus Südamerika; davor wurde vor allem Yams gestampft.",
  "urrezept": "Gekochter Maniok und Kochbanane werden im Mörser abwechselnd gestampft und mit nassen Händen gewendet, bis ein glatter, elastischer Teig entsteht. Für die Light Soup werden Fleisch, Zwiebeln, Tomaten, Chili und Ingwer gekocht; Tomaten, Zwiebeln und Chilis werden danach püriert und zurück in die Suppe passiert.",
  "heute": "In der Stadt und im Ausland oft aus Fufu-Pulver im Topf gerührt; elektrische Fufu-Stampfmaschinen sind verbreitet.",
  "echt_tipps": ["Selbst gestampft aus frischem Maniok und Kochbanane", "Suppe dünn und scharf, mit Ziegenfleisch oder Huhn", "Fufu nicht kauen, sondern kleine Stücke schlucken", "Mit der rechten Hand essen"],
  "beruehmte_versionen": [],
  "zutaten": [Z(800, "g", "Ziegen- oder Hähnchenfleisch in Stücken"), Z(2, "Stk", "Zwiebeln"), Z(30, "g", "Ingwer"), Z(3, "Zehen", "Knoblauch"), Z(1.5, "TL", "Salz"), Z(1.5, "l", "Wasser"), Z(4, "Stk", "Tomaten"), Z(2, "Stk", "Scotch-Bonnet-Chilis"), Z(2, "EL", "Tomatenmark"), Z(800, "g", "frischer Maniok"), Z(2, "Stk", "grüne Kochbananen")],
  "portionen": 4,
  "schritte": [
   "Fleisch mit einer gehackten Zwiebel, geriebenem Ingwer, Knoblauch und Salz ohne Wasser in einen Topf geben und zugedeckt 10 Minuten im eigenen Saft dünsten, dabei gelegentlich umrühren.",
   "Wasser, die ganzen Tomaten, die halbierte zweite Zwiebel und die Chilis zugeben und 15 Minuten kochen.",
   "Tomaten, Zwiebel und Chilis herausnehmen, mit etwas Brühe pürieren und durch ein Sieb zurück in die Suppe streichen.",
   "Tomatenmark einrühren und weitere 30–40 Minuten köcheln, bis das Fleisch weich ist; abschmecken.",
   "Maniok schälen, in Stücke schneiden und die harte Mittelfaser entfernen; Kochbananen schälen und in Stücke schneiden. Beides in Wasser 20–25 Minuten weich kochen.",
   "Abgießen und portionsweise im großen Mörser stampfen, abwechselnd Maniok und Kochbanane; Stößel und Hände immer wieder anfeuchten, bis der Teig glatt und elastisch ist. Ohne Mörser geht es mit Kartoffelstampfer und Knethaken der Küchenmaschine.",
   "Mit nassen Händen oder in einer nassen Schale zu Kugeln formen.",
   "Fufu in tiefe Teller legen und mit der heißen Suppe übergießen."
  ],
  "zeit_min": 100, "schwierigkeit": "anspruchsvoll",
  "quellen": [Q("Fufu – Wikipedia (englisch)", WP + "Fufu"), Q("Light soup – Wikipedia (englisch)", WP + "Light_soup")]
 }, {
  "name": "Reis mit Bohnen",
  "original": "Waakye",
  "kurz": "Reis und Bohnen, mit getrockneten Hirseblättern gekocht, die alles rotbraun färben – Ghanas Lieblingsfrühstück mit einer langen Liste an Beilagen.",
  "herkunft": "Waakye stammt aus dem Norden Ghanas und wird meist den Mole-Dagbon (Dagomba) zugeschrieben; den Namen führen manche auf ein Dagbani-Wort für eine Bohnensorte, andere auf das Hausa-Wort ‚wake‘ (Bohnen) zurück. Populär wurde das Gericht in ganz Ghana über die Zongo genannten Viertel, in denen Hausa und andere Zuwanderer aus dem Norden leben. Typisch sind die getrockneten roten Blätter oder Stängel einer Sorghumhirse, die beim Kochen Farbe abgeben. Verkauft wird Waakye morgens an Straßenständen, oft auf einem Blatt angerichtet, mit Beilagen wie der scharfen Chili-Fisch-Paste Shito, Spaghetti, Gari, Ei, Kochbanane und Salat.",
  "urrezept": "Augenbohnen oder rote Bohnen werden mit getrockneten Sorghumblättern vorgekocht; dann kommt Reis dazu und gart in der rotbraunen Kochflüssigkeit.",
  "heute": "Die Liste der Beilagen ist lang: Shito, Tomatensauce, gekochtes Ei, Fisch, Fleisch, Spaghetti, Gari und Avocado.",
  "echt_tipps": ["Getrocknete Sorghumblätter für Farbe und Aroma", "Bohnen vorkochen, bevor der Reis dazukommt", "Mit Shito servieren", "Auf einem Blatt anrichten, wie an den Straßenständen"],
  "beruehmte_versionen": [],
  "zutaten": [Z(250, "g", "getrocknete Augenbohnen oder rote Bohnen"), Z(1.5, "l", "Wasser"), Z(6, "Stk", "getrocknete Sorghumblätter oder -stängel (Afro-Laden, sonst weglassen)"), Z(400, "g", "Langkornreis"), Z(1, "TL", "Salz"), Z(4, "Stk", "Eier"), Z(4, "EL", "Shito oder scharfes Chili-Öl"), Z(2, "Stk", "reife Kochbananen")],
  "portionen": 4,
  "schritte": [
   "Bohnen über Nacht einweichen.",
   "Mit den Sorghumblättern in frischem Wasser 45–60 Minuten kochen, bis sie fast weich sind und das Wasser rotbraun ist.",
   "Reis waschen, bis das Wasser klar bleibt.",
   "Reis zu den Bohnen geben; die Flüssigkeit sollte etwa 2 cm über dem Reis stehen, sonst abgießen oder nachfüllen. Salzen.",
   "Aufkochen und zugedeckt bei kleinster Hitze 20 Minuten garen, dann die Blätter entfernen.",
   "Eier hart kochen und Kochbananen in Scheiben in Öl goldbraun braten.",
   "Waakye kurz ruhen lassen und mit Ei, Shito und Kochbanane servieren."
  ],
  "zeit_min": 90, "schwierigkeit": "leicht",
  "quellen": [Q("Waakye – Wikipedia (englisch)", WP + "Waakye")]
 }]
},
{
 "land": "Guinea", "iso2": "GN", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Fonio mit Rindfleisch-Okra-Sauce",
  "original": "Fonio à la sauce gombo",
  "kurz": "Ein uraltes westafrikanisches Zwerggetreide, in Minuten locker gegart, dazu eine sämige Sauce mit Rindfleisch und Okra – Hochlandküche aus dem Fouta Djallon.",
  "herkunft": "Ein eindeutig festgelegtes Nationalgericht hat Guinea nicht; im Alltag isst man Reis mit wechselnden Saucen aus Erdnüssen, Blättern oder Okra. Besonders typisch für das Bergland Fouta Djallon ist Fonio (Digitaria exilis), eine der ältesten Getreidearten Westafrikas. Guinea gehört zu den größten Fonio-Erzeugern der Welt. Das winzige, glutenfreie Korn gart sehr schnell und wurde in den letzten Jahren auch in Europa und Nordamerika bekannt.",
  "urrezept": "Fonio wird gründlich gewaschen und über Dampf gegart, dann aufgelockert. Dazu gibt es eine Sauce aus Fleisch, Zwiebeln, Tomaten, Okra und Chili.",
  "heute": "Vorgewaschener Fonio ist auch in Europa erhältlich und quillt in wenigen Minuten. In der Stadt wird er oft durch Reis ersetzt.",
  "echt_tipps": ["Fonio mehrmals waschen, bis kein Sand mehr am Boden liegt", "Über Dampf garen oder in wenig Wasser quellen lassen, dann mit der Gabel auflockern", "Sauce mit Okra und frischem Chili", "Aus einer gemeinsamen Schüssel essen"],
  "beruehmte_versionen": [],
  "zutaten": [Z(600, "g", "Rindfleisch"), Z(3, "EL", "Öl"), Z(2, "Stk", "Zwiebeln"), Z(2, "EL", "Tomatenmark"), Z(3, "Stk", "Tomaten"), Z(600, "ml", "Wasser (für die Sauce)"), Z(1, "TL", "Salz"), Z(1, "Stk", "Chilischote"), Z(200, "g", "Okraschoten"), Z(300, "g", "Fonio"), Z(450, "ml", "Wasser (für den Fonio)"), Z(1, "EL", "Butter")],
  "portionen": 4,
  "schritte": [
   "Rindfleisch würfeln und im Öl anbraten, gehackte Zwiebeln, Tomatenmark und gewürfelte Tomaten zugeben und 5 Minuten mitbraten.",
   "Wasser, Salz und Chili zugeben und 50 Minuten köcheln.",
   "Okra in Scheiben schneiden und 10 Minuten mitkochen, bis die Sauce sämig ist.",
   "Fonio in einer Schüssel mit Wasser waschen, das Wasser vorsichtig abgießen und wiederholen, bis es klar bleibt.",
   "Wasser für den Fonio mit einer Prise Salz aufkochen, Fonio einrühren, Deckel auflegen, Herd ausschalten und 5 Minuten quellen lassen.",
   "Mit einer Gabel auflockern und die Butter unterziehen.",
   "Fonio mit der Sauce servieren."
  ],
  "zeit_min": 75, "schwierigkeit": "leicht",
  "quellen": [Q("Digitaria exilis (Fonio) – Wikipedia (englisch)", WP + "Digitaria_exilis")]
 }]
},
{
 "land": "Guinea-Bissau", "iso2": "GW", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Palmnuss-Eintopf mit Fisch",
  "original": "Caldo de chabéu",
  "kurz": "Fisch oder Huhn in einer dicken, orangeroten Sauce aus gepressten Palmnüssen – Guinea-Bissaus Nationalgericht über Reis.",
  "herkunft": "Caldo de chabéu gehört zu den bekanntesten Gerichten Guinea-Bissaus; als Nationalgericht wird allerdings meist der Erdnusseintopf Caldo de mancarra genannt. ‚Chabéu‘ heißt im Kriol des Landes die Frucht der Ölpalme, ‚caldo‘ ist portugiesisch und bedeutet Brühe. Die Ölpalme ist in Westafrika heimisch, und Palmnuss-Suppen gibt es in vielen Ländern, etwa die Palm Butter in Liberia. Die bissau-guineische Version wird meist mit Fisch oder Meeresfrüchten gekocht und über Reis gegessen.",
  "urrezept": "Frische Palmnüsse werden gekocht, im Mörser zerstampft und mit Wasser ausgedrückt; der orangefarbene Saft wird mit Zwiebeln, Chili und Fisch, Huhn oder Garnelen eingekocht, bis er dick wird.",
  "heute": "Statt frischer Nüsse wird oft Palmnuss-Konzentrat aus der Dose verwendet, häufig zusammen mit Okra.",
  "echt_tipps": ["Palmnusssaft oder gutes Palmnuss-Konzentrat, nicht nur Palmöl", "Lange einkochen, bis die Sauce dick ist und Öl obenauf schwimmt", "Fisch erst zum Schluss, damit er nicht zerfällt", "Mit weißem Reis"],
  "beruehmte_versionen": [],
  "zutaten": [Z(1, "kg", "festfleischiger Fisch in Stücken (z. B. Barsch oder Dorade) oder Hähnchenteile"), Z(1, "TL", "Salz"), Z(1, "Stk", "Zitrone"), Z(3, "Zehen", "Knoblauch"), Z(800, "g", "Palmnuss-Konzentrat (Dose)"), Z(600, "ml", "Wasser"), Z(2, "Stk", "Zwiebeln"), Z(2, "Stk", "Chilischoten"), Z(1, "Blatt", "Lorbeer"), Z(150, "g", "Okraschoten (nach Belieben)"), Z(320, "g", "Reis")],
  "portionen": 4,
  "schritte": [
   "Fisch mit Salz, Zitronensaft und zerdrücktem Knoblauch 20 Minuten marinieren.",
   "Palmnuss-Konzentrat mit dem Wasser im Topf glatt rühren und aufkochen.",
   "Gehackte Zwiebeln, Chilis und Lorbeer zugeben und 30–40 Minuten köcheln, bis die Sauce dicklich ist und Öl obenauf schwimmt; dabei oft umrühren.",
   "Okra in Stücke schneiden und 10 Minuten mitkochen.",
   "Fisch einlegen und 10–12 Minuten sanft garen; nicht rühren, nur den Topf schwenken.",
   "Abschmecken und mit Reis servieren."
  ],
  "zeit_min": 80, "schwierigkeit": "mittel",
  "quellen": [Q("Palm nut soup – Wikipedia (englisch)", WP + "Palm_nut_soup"), Q("Guinea-Bissauan cuisine – Wikipedia (englisch)", WP + "Guinea-Bissauan_cuisine")]
 }]
},
{
 "land": "Kamerun", "iso2": "CM", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Bitterblatt-Erdnuss-Eintopf",
  "original": "Ndolé",
  "kurz": "Die herb-bitteren Blätter des Bitterblatt-Strauchs in einer cremigen Sauce aus frischen Erdnüssen, mit Rindfleisch und Garnelen – Kameruns Nationalgericht.",
  "herkunft": "Ndolé gilt als Nationalgericht Kameruns und stammt aus der Küche der Duala in der Küstenregion um Douala. Namengebend sind die Blätter des Bitterblatts (Vernonia amygdalina), die gekocht und gewaschen werden, um die Bitterkeit zu mildern. Ndolé wird gern am Sonntag und zu Festen gekocht. Gegessen wird es mit Kochbananen, Maniokstangen (Miondo oder Bobolo) oder Reis.",
  "urrezept": "Bitterblätter werden gekocht und mehrmals ausgewaschen und dann mit gekochten, fein gemahlenen frischen Erdnüssen, Zwiebeln, Knoblauch und Fleisch, Stockfisch oder getrockneten Garnelen zu einem dicken Eintopf gekocht; obenauf kommen in Öl gebratene Zwiebeln und Garnelen.",
  "heute": "Getrocknete oder tiefgekühlte, bereits gewaschene Bitterblätter erleichtern die Arbeit. In Europa ersetzt man sie manchmal durch Spinat und Grünkohl, dann fehlt aber die typische Bitternote.",
  "echt_tipps": ["Echte Bitterblätter, gut ausgewaschen – leicht bitter darf es bleiben", "Rohe Erdnüsse kochen und fein mahlen, keine Erdnussbutter", "Getrocknete Garnelen oder Stockfisch für die Tiefe", "Zum Schluss mit gebratenen Zwiebeln und Garnelen krönen"],
  "beruehmte_versionen": [],
  "zutaten": [Z(500, "g", "Rindfleisch"), Z(2, "Stk", "Zwiebeln"), Z(4, "Zehen", "Knoblauch"), Z(20, "g", "Ingwer"), Z(1.5, "TL", "Salz"), Z(1, "l", "Wasser"), Z(300, "g", "rohe, geschälte Erdnüsse"), Z(400, "g", "Bitterblätter, getrocknet oder tiefgekühlt (Ersatz: Spinat und Grünkohl)"), Z(2, "EL", "getrocknete Garnelen, gemahlen"), Z(1, "Stk", "Chilischote"), Z(100, "ml", "Öl"), Z(250, "g", "rohe Garnelen, geschält")],
  "portionen": 6,
  "schritte": [
   "Rindfleisch würfeln und mit einer gehackten Zwiebel, Knoblauch, Ingwer, Salz und dem Wasser 50 Minuten kochen.",
   "Erdnüsse in Wasser 20 Minuten kochen, abgießen und mit etwas Fleischbrühe sehr fein pürieren.",
   "Bitterblätter nach Packungsangabe vorbereiten: aufkochen, abgießen, in kaltem Wasser kneten und gut ausdrücken; bei starker Bitterkeit wiederholen.",
   "Erdnusspüree in die Fleischbrühe rühren und 15 Minuten köcheln, dabei oft rühren, weil es leicht ansetzt.",
   "Blätter, gemahlene getrocknete Garnelen und den gehackten Chili zugeben und 15 Minuten weiterköcheln.",
   "Die zweite Zwiebel in Ringe schneiden und im Öl goldbraun braten, die Garnelen 2–3 Minuten mitbraten.",
   "Die Hälfte davon unter das Ndolé rühren, den Rest obenauf geben.",
   "Mit Kochbananen oder Maniokstangen servieren."
  ],
  "zeit_min": 120, "schwierigkeit": "mittel",
  "quellen": [Q("Ndolé – Wikipedia (englisch)", WP + "Ndol%C3%A9"), Q("Cameroonian cuisine – Wikipedia (englisch)", WP + "Cameroonian_cuisine")]
 }, {
  "name": "Hähnchen ‚Generaldirektor‘ mit Kochbananen",
  "original": "Poulet DG (poulet directeur général)",
  "kurz": "Gebratenes Hähnchen und frittierte reife Kochbananen in einer bunten Gemüsesauce – ein Gericht, das schon im Namen nach Wohlstand klingt.",
  "herkunft": "Poulet DG ist ein vergleichsweise junges kamerunisches Gericht aus der Restaurantküche; wann genau es entstand, ist nicht belegt. ‚DG‘ steht für ‚directeur général‘: Es galt als so aufwendig und teuer, dass es sich angeblich nur Generaldirektoren und Wohlhabende leisten konnten. Wer es erfunden hat, ist nicht bekannt. Heute ist es ein Festtags- und Restaurantklassiker, auch über Kamerun hinaus.",
  "urrezept": "Hähnchenteile werden gewürzt und angebraten oder frittiert, reife Kochbananen in Scheiben frittiert; dann wird alles kurz in einer Sauce aus Zwiebeln, Tomaten, Karotten, Paprika, grünen Bohnen, Knoblauch, Ingwer und Petersilie geschmort.",
  "heute": "Viele Varianten mit weiterem Gemüse; manche heben die Kochbananen erst zum Schluss unter, damit sie knusprig bleiben.",
  "echt_tipps": ["Reife, gelb-schwarze Kochbananen frittieren", "Hähnchen vorher marinieren und goldbraun braten", "Gemüse bissfest lassen", "Viel frische Petersilie und Knoblauch"],
  "beruehmte_versionen": [],
  "zutaten": [Z(4, "Zehen", "Knoblauch"), Z(30, "g", "Ingwer"), Z(1, "Bund", "glatte Petersilie"), Z(1.5, "TL", "Salz"), Z(0.5, "TL", "schwarzer Pfeffer"), Z(1.2, "kg", "Hähnchenteile"), Z(500, "ml", "Öl zum Frittieren"), Z(4, "Stk", "reife Kochbananen"), Z(2, "Stk", "Zwiebeln"), Z(2, "Stk", "Karotten"), Z(150, "g", "grüne Bohnen"), Z(3, "Stk", "Tomaten"), Z(1, "Stk", "rote Paprika"), Z(1, "Stk", "grüne Paprika"), Z(1, "Stk", "Chilischote"), Z(200, "ml", "Hühnerbrühe")],
  "portionen": 4,
  "schritte": [
   "Knoblauch, Ingwer, die Hälfte der Petersilie, Salz und Pfeffer zu einer Paste zerstoßen und das Hähnchen damit 30 Minuten marinieren.",
   "Hähnchenteile im heißen Öl etwa 12–15 Minuten goldbraun und gar braten, abtropfen lassen.",
   "Kochbananen schälen, schräg in Scheiben schneiden und im Öl goldbraun frittieren.",
   "3 EL Öl in einem großen Topf erhitzen und gehackte Zwiebeln, Karotten in Scheiben und Bohnen 5 Minuten anbraten.",
   "Gewürfelte Tomaten, Paprika in Streifen, Chili und Brühe zugeben und 10 Minuten köcheln.",
   "Hähnchen zugeben und zugedeckt 15 Minuten schmoren.",
   "Kochbananen und die restliche gehackte Petersilie vorsichtig unterheben, 5 Minuten ziehen lassen und servieren."
  ],
  "zeit_min": 90, "schwierigkeit": "mittel",
  "quellen": [Q("Cameroonian cuisine – Wikipedia (englisch)", WP + "Cameroonian_cuisine")]
 }]
},
{
 "land": "Kenia", "iso2": "KE", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Gegrilltes Ziegenfleisch",
  "original": "Nyama choma",
  "kurz": "Ziegen- oder Rindfleisch, langsam über Holzkohle gegrillt und gemeinsam am Tisch zerteilt – Kenias geselligstes Essen.",
  "herkunft": "Nyama choma bedeutet auf Swahili ‚gegrilltes Fleisch‘ und gilt in Kenia als inoffizielles Nationalgericht. Meist ist es Ziegenfleisch, oft auch Rind; in Grilllokalen bestellt man nach Gewicht, und das Fleisch kommt in Stücke geschnitten auf einem Holzbrett an den Tisch. Dazu gibt es Kachumbari, einen Tomaten-Zwiebel-Salat, und Ugali, den festen Maisbrei, der in dieser Sammlung unter Simbabwe als Sadza beschrieben ist. Nyama choma ist auch in Tansania und Uganda verbreitet.",
  "urrezept": "Fleischstücke mit Knochen werden nur gesalzen und langsam über Holzkohle gegrillt, bis sie durch, aber noch saftig sind.",
  "heute": "Manche marinieren mit Zitrone, Knoblauch oder Gewürzen. Am Wochenende trifft man sich gern zum gemeinsamen Grillen.",
  "echt_tipps": ["Ziegenfleisch mit Knochen (Keule, Rippen)", "Nur Salz – der Geschmack kommt vom Holzkohlefeuer", "Langsam bei mittlerer Glut, nicht verbrennen lassen", "Mit Kachumbari und Salz zum Dippen"],
  "beruehmte_versionen": [{"wer": "Carnivore, Nairobi", "was": "Seit 1980 bekanntes Grillrestaurant, in dem Fleisch auf langen Spießen über einem großen Holzkohlefeuer gegrillt und am Tisch aufgeschnitten wird."}],
  "zutaten": [Z(1.5, "kg", "Ziegen- oder Lammfleisch mit Knochen (Keule, Rippen)"), Z(2, "TL", "grobes Salz"), Z(1, "Stk", "Zitrone"), Z(4, "Stk", "Tomaten"), Z(1, "Stk", "rote Zwiebel"), Z(1, "Stk", "Chilischote"), Z(0.5, "Bund", "Koriander"), Z(1, "Stk", "Limette")],
  "portionen": 4,
  "schritte": [
   "Fleisch in große Stücke von etwa 300 g teilen, salzen und 30 Minuten bei Raumtemperatur liegen lassen.",
   "Holzkohlegrill anheizen, bis die Kohlen mit weißer Asche bedeckt sind.",
   "Fleisch mit 15–20 cm Abstand zur Glut 60–75 Minuten grillen und etwa alle 10 Minuten wenden.",
   "Für das Kachumbari Tomaten und Zwiebel in feine Würfel schneiden (die Zwiebel für mehr Milde kurz in Salzwasser legen), Chili und Koriander hacken und alles mit Limettensaft und einer Prise Salz mischen.",
   "Fleisch 5 Minuten auf einem Brett ruhen lassen, in mundgerechte Stücke schneiden und mit Zitrone beträufeln.",
   "Mit Kachumbari, Salz zum Dippen und Maisbrei servieren."
  ],
  "zeit_min": 110, "schwierigkeit": "leicht",
  "quellen": [Q("Nyama choma – Wikipedia (englisch)", WP + "Nyama_choma"), Q("Kachumbari – Wikipedia (englisch)", WP + "Kachumbari")]
 }, {
  "name": "Mais mit Bohnen nach Kikuyu-Art",
  "original": "Githeri",
  "kurz": "Ganze Maiskörner und Bohnen, zusammen gekocht und mit Zwiebeln, Tomaten und Gemüse gebraten – das einfache Alltagsgericht, das in Kenia jeder kennt.",
  "herkunft": "Githeri stammt aus der Küche der Kikuyu im zentralen Hochland Kenias und ist heute im ganzen Land verbreitet, etwa als preiswertes Schulessen. Ursprünglich wurden nur Mais und Bohnen zusammen gekocht und mit Salz gegessen. Landesweit für Gesprächsstoff sorgte das Gericht 2017, als ein Wähler mit einer Tüte Githeri in der Wahlschlange fotografiert wurde und als ‚Githeri Man‘ bekannt wurde.",
  "urrezept": "Getrocknete Maiskörner und Bohnen werden zusammen weich gekocht und mit Salz gegessen.",
  "heute": "Meist gebraten mit Zwiebeln, Tomaten, Kartoffeln, Karotten und Blattgemüse, manchmal mit Fleisch. Mit Kartoffeln und Grünzeug zerstampft wird daraus Mukimo.",
  "echt_tipps": ["Getrocknete Maiskörner und Bohnen statt Dosenware", "Zusammen kochen, bis beides weich, aber nicht matschig ist", "Zum Schluss mit Zwiebeln und Tomaten anbraten"],
  "beruehmte_versionen": [],
  "zutaten": [Z(250, "g", "getrockneter weißer Mais (geschälte Körner)"), Z(250, "g", "getrocknete rote Bohnen"), Z(2, "l", "Wasser"), Z(3, "EL", "Öl"), Z(2, "Stk", "Zwiebeln"), Z(3, "Stk", "Tomaten"), Z(1, "TL", "Currypulver"), Z(2, "Stk", "Kartoffeln"), Z(2, "Stk", "Karotten"), Z(1, "TL", "Salz"), Z(1, "Bund", "Koriander")],
  "portionen": 4,
  "schritte": [
   "Mais und Bohnen über Nacht einweichen.",
   "Zusammen in frischem Wasser 1,5–2 Stunden weich kochen und abgießen.",
   "Zwiebeln im Öl goldbraun braten, Tomaten und Currypulver zugeben und 5 Minuten einkochen.",
   "Kartoffeln und Karotten würfeln, mit 300 ml Wasser zugeben und 15 Minuten garen.",
   "Mais und Bohnen unterheben, salzen und 10 Minuten weiterköcheln.",
   "Mit gehacktem Koriander bestreuen und servieren."
  ],
  "zeit_min": 150, "schwierigkeit": "leicht",
  "quellen": [Q("Githeri – Wikipedia (englisch)", WP + "Githeri")]
 }]
},
{
 "land": "Komoren", "iso2": "KM", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Languste in Vanille-Kokos-Sauce",
  "original": "Langouste à la vanille",
  "kurz": "Languste in einer cremigen Sauce aus Kokosmilch und Vanille – ein Festessen, das die zwei Schätze der Komoren vereint: Meer und Gewürze.",
  "herkunft": "Die Komoren gehören zu den bekannten Vanille-Anbaugebieten im Indischen Ozean; die Vanille kam in der Kolonialzeit auf die Inseln. Languste in Vanillesauce wird oft als Nationalgericht genannt, ist aber ein jüngeres, französisch geprägtes Fest- und Restaurantgericht, das besonders auf Mayotte beliebt wurde. Im Alltag isst man eher Reis mit Fisch, Maniok und Kochbananen, oft mit Kokosmilch. Die Kombination zeigt die Mischung aus ostafrikanischer, arabischer und französischer Küche auf den Inseln.",
  "urrezept": "Langustenschwänze werden kurz angebraten und in einer Sauce aus Kokosmilch oder Sahne mit ausgekratzter Vanilleschote, Zwiebel und Knoblauch gegart; dazu Reis.",
  "heute": "Auch mit Garnelen oder Fisch; in Hotels oft nach französischer Art mit Sahne und Weißwein.",
  "echt_tipps": ["Echte Vanilleschote, keine Aromen", "Languste nur kurz garen, sonst wird sie zäh", "Die Sauce ist nicht süß – kein Zucker", "Mit weißem Reis"],
  "beruehmte_versionen": [],
  "zutaten": [Z(4, "Stk", "Langustenschwänze (je etwa 250 g; Ersatz: 800 g große Garnelen)"), Z(1, "Stk", "Vanilleschote"), Z(1, "Stk", "Zwiebel"), Z(2, "Zehen", "Knoblauch"), Z(30, "g", "Butter"), Z(400, "ml", "Kokosmilch"), Z(1, "Prise", "Salz"), Z(1, "Prise", "schwarzer Pfeffer"), Z(1, "Stk", "Chilischote (nach Belieben)"), Z(1, "Stk", "Limette"), Z(300, "g", "Reis")],
  "portionen": 4,
  "schritte": [
   "Langustenschwänze längs halbieren und den Darm entfernen.",
   "Vanilleschote längs aufschneiden und das Mark herauskratzen.",
   "Zwiebel und Knoblauch fein hacken und in der Hälfte der Butter glasig dünsten.",
   "Kokosmilch, Vanillemark und Schote sowie nach Belieben Chili zugeben, 10 Minuten leise köcheln, salzen und pfeffern.",
   "Langusten in der restlichen Butter mit der Schnittfläche nach unten 2 Minuten anbraten.",
   "In die Sauce legen und 5–6 Minuten ziehen lassen, bis sie gerade gar sind.",
   "Vanilleschote entfernen, mit Limettensaft abschmecken und mit Reis servieren."
  ],
  "zeit_min": 40, "schwierigkeit": "mittel",
  "quellen": [Q("Comorian cuisine – Wikipedia (englisch)", WP + "Comorian_cuisine")]
 }]
},
{
 "land": "Republik Kongo", "iso2": "CG", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Fisch im Blattpäckchen",
  "original": "Maboké (Einzahl: liboké)",
  "kurz": "Flussfisch mit Zwiebeln, Tomaten und Chili, in Blätter gewickelt und über Glut gegart – saftig, rauchig und ganz ohne Topf.",
  "herkunft": "Liboké, in der Mehrzahl maboké, heißt auf Lingala ein in Blätter gewickeltes Päckchen, das über Glut oder im Dampf gart. In beiden Kongo-Staaten ist es eine beliebte Zubereitung für Fisch aus dem Kongo-Fluss, etwa Wels; in dieser Sammlung steht das Gericht bei der Republik Kongo (Brazzaville). Gewickelt wird in Bananenblätter oder die großen Blätter von Pfeilwurzgewächsen. Die Technik ist sehr alt, ein Entstehungsdatum gibt es nicht.",
  "urrezept": "Fischstücke werden mit Zwiebeln, Tomaten, Knoblauch, Chili und manchmal Palmöl auf Blätter gelegt, zu Päckchen verschnürt und in der Glut oder auf dem Grill gegart.",
  "heute": "Auch mit Huhn oder Pilzen. In Europa in Bananenblättern aus dem Asialaden oder in Backpapier im Ofen.",
  "echt_tipps": ["Dicke Fischstücke mit Haut", "In Bananenblätter wickeln – sie geben Aroma", "Über Holzkohleglut garen", "Mit Chikwangue (Maniokbrot) servieren"],
  "beruehmte_versionen": [],
  "zutaten": [Z(1, "kg", "Fisch in Stücken (Wels, Barsch oder Tilapia)"), Z(1, "TL", "Salz"), Z(1, "Stk", "Zitrone"), Z(2, "Stk", "Zwiebeln"), Z(3, "Stk", "Tomaten"), Z(3, "Zehen", "Knoblauch"), Z(2, "Stk", "Chilischoten"), Z(3, "EL", "rotes Palmöl"), Z(4, "Stk", "große Bananenblätter"), Z(1, "Stk", "Küchengarn (etwa 2 m)")],
  "portionen": 4,
  "schritte": [
   "Fisch salzen und mit Zitronensaft beträufeln.",
   "Zwiebeln und Tomaten würfeln, Knoblauch und Chili fein hacken und mit Palmöl und einer Prise Salz mischen.",
   "Bananenblätter kurz über einer Flamme oder in heißem Wasser geschmeidig machen.",
   "Je zwei Blattstücke übereinanderlegen, etwas Gemüse daraufgeben, dann den Fisch und obenauf wieder Gemüse; zu Päckchen falten und mit Küchengarn verschnüren.",
   "Auf dem Holzkohlegrill bei mittlerer Glut oder im Ofen bei 200 °C 30–35 Minuten garen.",
   "Päckchen am Tisch öffnen und mit Chikwangue oder Reis servieren."
  ],
  "zeit_min": 60, "schwierigkeit": "leicht",
  "quellen": [Q("Cuisine of the Democratic Republic of the Congo – Wikipedia (englisch)", WP + "Cuisine_of_the_Democratic_Republic_of_the_Congo")]
 }]
},
{
 "land": "Lesotho", "iso2": "LS", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Gesäuerter Sorghumbrei",
  "original": "Motoho",
  "kurz": "Ein milchig-säuerlicher, cremiger Brei aus fermentiertem Sorghummehl – Frühstück im kühlen Hochland von Lesotho.",
  "herkunft": "Motoho ist ein traditioneller Brei der Basotho aus Sorghum, das einige Tage mit Wasser fermentiert wird und dadurch leicht säuerlich schmeckt. Sorghum ist im Hochland Lesothos neben Mais ein wichtiges Getreide; aus ihm wird auch das Sorghumbier Joala gebraut. Ein amtliches Nationalgericht hat Lesotho nicht. Im Alltag ist ‚papa‘, fester Maisbrei mit Blattgemüse (moroho), am häufigsten – dieser Brei steht in der Sammlung unter Simbabwe als Sadza. Gesicherte Angaben zu Alter und genauer Zubereitung des Motoho sind spärlich.",
  "urrezept": "Sorghummehl wird mit lauwarmem Wasser angerührt und ein bis drei Tage an einem warmen Ort gesäuert; dann wird die Mischung in kochendes Wasser gerührt und zu einem glatten, dünnen bis cremigen Brei gekocht.",
  "heute": "Fertiges Sorghum-Breipulver gibt es im Supermarkt; gegessen wird Motoho mit Zucker, Milch oder Butter.",
  "echt_tipps": ["Sorghummehl statt Maismehl", "Mindestens einen Tag warm gären lassen, bis es angenehm säuerlich riecht", "Unter ständigem Rühren kochen, damit es glatt bleibt", "Mit etwas Zucker oder Butter servieren"],
  "beruehmte_versionen": [],
  "zutaten": [Z(200, "g", "Sorghummehl (Mohrenhirse)"), Z(400, "ml", "lauwarmes Wasser (für den Ansatz)"), Z(600, "ml", "Wasser (zum Kochen)"), Z(1, "Prise", "Salz"), Z(2, "EL", "Zucker (nach Belieben)"), Z(20, "g", "Butter (nach Belieben)")],
  "portionen": 4,
  "schritte": [
   "Sorghummehl mit dem lauwarmen Wasser in einer Schüssel glatt verrühren.",
   "Abgedeckt an einem warmen Ort (25–30 °C) 24–48 Stunden stehen lassen, bis die Mischung säuerlich riecht und leicht blubbert.",
   "Wasser zum Kochen in einem Topf aufkochen.",
   "Den Ansatz durchrühren und unter ständigem Rühren einlaufen lassen.",
   "Bei kleiner Hitze 15–20 Minuten köcheln und dabei ständig rühren, bis der Brei glatt und sämig ist; bei Bedarf etwas Wasser zugeben.",
   "Salzen, nach Belieben mit Zucker und Butter verfeinern und warm in Schalen servieren."
  ],
  "zeit_min": 30, "schwierigkeit": "leicht",
  "quellen": [Q("Culture of Lesotho – Wikipedia (englisch)", WP + "Culture_of_Lesotho"), Q("Sorghum bicolor – Wikipedia (englisch)", WP + "Sorghum_bicolor")]
 }]
},
{
 "land": "Liberia", "iso2": "LR", "kontinent": "Afrika",
 "gerichte": [{
  "name": "Palmbutter-Eintopf",
  "original": "Palm butter",
  "kurz": "Ein dicker, orangeroter Eintopf aus Palmnusscreme mit Rindfleisch, Huhn und Räucherfisch, über Reis serviert – Liberias Sonntagsessen.",
  "herkunft": "Palm Butter gehört zu den bekanntesten Gerichten Liberias und wird oft als Nationalgericht genannt. Gekocht wird es aus dem Fruchtfleisch der Ölpalme, die in den Wäldern des Landes wächst. Palmnuss-Suppen gibt es in ganz Westafrika, etwa Caldo de chabéu in Guinea-Bissau; die liberianische Fassung wird besonders dick gekocht und über Reis gegessen, das wichtigste Grundnahrungsmittel des Landes. Alternativ gibt es dazu Dumboy, einen zähen Kloß aus gestampftem Maniok.",
  "urrezept": "Palmnüsse werden gekocht, im Mörser gestampft und mit Wasser ausgepresst; der Saft wird mit Rindfleisch, Huhn, Räucherfisch, Zwiebeln und Chili lange eingekocht, bis er buttrig dick ist.",
  "heute": "Meist mit Palmnuss-Konzentrat aus der Dose; oft mit Krabben oder Garnelen, Brühwürfel sind üblich.",
  "echt_tipps": ["Dick einkochen – der Name ‚Butter‘ kommt von der Konsistenz", "Mischung aus Fleisch und Räucherfisch", "Scharf mit Scotch-Bonnet-Chili", "Mit Reis oder Dumboy"],
  "beruehmte_versionen": [],
  "zutaten": [Z(500, "g", "Rindfleisch"), Z(500, "g", "Hähnchenteile"), Z(2, "Stk", "Zwiebeln"), Z(1, "TL", "Salz"), Z(1, "l", "Wasser"), Z(800, "g", "Palmnuss-Konzentrat (Dose)"), Z(2, "Stk", "Scotch-Bonnet-Chilis"), Z(200, "g", "Räucherfisch"), Z(400, "g", "Reis")],
  "portionen": 6,
  "schritte": [
   "Rind und Huhn in Stücke schneiden und mit einer gehackten Zwiebel, Salz und 500 ml Wasser 30 Minuten kochen.",
   "Palmnuss-Konzentrat mit dem restlichen Wasser verrühren und zum Fleisch geben.",
   "Die zweite Zwiebel hacken und mit den Chilis und dem entgräteten, zerpflückten Räucherfisch zugeben.",
   "Offen 45–60 Minuten köcheln und häufig umrühren, bis der Eintopf dick ist und sich Öl absetzt.",
   "Mit Salz abschmecken.",
   "Reis kochen und den Eintopf darüber servieren."
  ],
  "zeit_min": 100, "schwierigkeit": "leicht",
  "quellen": [Q("Liberian cuisine – Wikipedia (englisch)", WP + "Liberian_cuisine"), Q("Palm nut soup – Wikipedia (englisch)", WP + "Palm_nut_soup")]
 }]
},
]
