# Zentralasien und Mongolei
from teil1 import z, wp

LAENDER = [
{
 "land": "Kasachstan", "iso2": "KZ", "kontinent": "Asien",
 "gerichte": [
  {
   "name": "Beschbarmak (Fleisch mit Teigplatten)",
   "original": "Besbarmaq (kasachisch), Beshbarmak (russisch)",
   "kurz": "Zartes gekochtes Fleisch auf breiten Teigplatten mit Zwiebelsoße, gegessen mit den Fingern – das Gastmahl der Steppe.",
   "herkunft": "Beschbarmak bedeutet „fünf Finger“, weil das Gericht traditionell mit der Hand gegessen wird; Kasachen nennen es oft schlicht „Et“ (Fleisch). Es stammt aus der Küche der Steppennomaden, bei denen gekochtes Fleisch von Pferd oder Schaf das Festessen schlechthin war. Zum Brauch gehört, dass der Gastgeber das Fleisch nach Rang verteilt: Der Schafskopf geht an den ehrwürdigsten Gast, der ihn mit den anderen teilt. Auch Kirgisistan sieht Beschbarmak als Nationalgericht, und Baschkiren und Tataren kennen ihn ebenfalls; hier steht er bei Kasachstan, wo er ebenso als Nationalgericht gilt.",
   "urrezept": "Große Stücke Pferdefleisch, Hammel oder Rind, oft mit Kazy (Pferdewurst), werden stundenlang gekocht; in der Brühe gart man hauchdünne, große Teigplatten. Auf einer großen Platte liegen die Teigplatten, darauf das geschnittene Fleisch und Tuzdyk, in fetter Brühe gezogene Zwiebeln mit Pfeffer. Die Brühe (Sorpa) wird in Schalen dazu getrunken.",
   "heute": "In Städten oft mit Rind oder Lamm und mit gekauften Teigplatten, manchmal mit Kartoffeln. Bei Hochzeiten und Familienfesten gehört Beschbarmak weiterhin auf den Tisch.",
   "echt_tipps": [
    "Fleisch mit Knochen lange und sanft kochen, wenn möglich auch Pferd und Kazy",
    "Teig hauchdünn ausrollen und in große Rauten oder Quadrate schneiden",
    "Zwiebeln nicht braten, sondern mit heißer, fetter Brühe übergießen (Tuzdyk)",
    "Die gesalzene Brühe (Sorpa) in Schalen dazu reichen"
   ],
   "beruehmte_versionen": [],
   "zutaten": [
    z(1.5, "kg", "Lammfleisch mit Knochen (Schulter, Rippe) oder Rind"),
    z(3, "l", "Wasser"),
    z(3, "Stück", "Zwiebeln (1 für die Brühe, 2 für das Tuzdyk)"),
    z(2, "Stück", "Lorbeerblätter"),
    z(1, "TL", "schwarze Pfefferkörner"),
    z(3, "TL", "Salz (aufgeteilt)"),
    z(400, "g", "Weizenmehl"),
    z(1, "Stück", "Ei"),
    z(150, "ml", "Wasser oder abgekühlte Brühe (für den Teig)"),
    z(1, "TL", "schwarzer Pfeffer, gemahlen")
   ],
   "portionen": 6,
   "schritte": [
    "Fleisch mit kaltem Wasser aufsetzen, aufkochen und den Schaum gründlich abschöpfen. Eine halbierte Zwiebel, Lorbeer und Pfefferkörner zugeben und 2–2,5 Stunden sanft köcheln; in der letzten halben Stunde 2,5 TL Salz zugeben.",
    "Mehl, Ei, Wasser und 0,5 TL Salz zu einem festen Teig kneten und 30 Minuten abgedeckt ruhen lassen.",
    "Teig portionsweise 1–2 mm dünn ausrollen, in Rauten oder Quadrate von 8–10 cm schneiden und kurz antrocknen lassen.",
    "Für das Tuzdyk 2 Zwiebeln in Ringe schneiden, mit gemahlenem Pfeffer in eine Schüssel geben, mit zwei Kellen heißer Brühe samt Fett übergießen und zugedeckt ziehen lassen.",
    "Fleisch herausnehmen, vom Knochen lösen, in Stücke schneiden und warm halten.",
    "Teigplatten portionsweise in der leise kochenden Brühe 3–4 Minuten garen und auf eine große Platte legen.",
    "Fleisch auf den Teig legen und die Zwiebeln darüber verteilen.",
    "Die restliche Brühe in Schalen dazu servieren."
   ],
   "zeit_min": 180,
   "schwierigkeit": "mittel",
   "quellen": [wp("Beshbarmak", "Beshbarmak"), wp("Kazakh cuisine", "Kazakh_cuisine")]
  }
 ]
},
{
 "land": "Kirgisistan", "iso2": "KG", "kontinent": "Asien",
 "gerichte": [
  {
   "name": "Kuurdak (gebratenes Hammelfleisch)",
   "original": "Kuurdak",
   "kurz": "Hammelfleisch, im eigenen Fett im Kessel gebraten, mit Zwiebeln und Kartoffeln – einfach, deftig und eines der ältesten Gerichte der Nomaden.",
   "herkunft": "Kuurdak, abgeleitet vom kirgisischen Wort für „braten“, gehört zu den ältesten Gerichten der kirgisischen Nomaden: Frisch geschlachtetes Fleisch und Innereien werden im eigenen Fett im Kessel (Kasan) gebraten. Es war ein typisches Essen für den Tag der Schlachtung, weil Leber, Herz und Nieren sofort verbraucht werden mussten. Neben dem Beschbarmak, den Kirgisistan ebenfalls als Nationalgericht sieht (hier bei Kasachstan eingeordnet), gilt Kuurdak als eines der typischsten kirgisischen Gerichte. In Kasachstan heißt eine verwandte Form „Kuyrdak“ und wird dort meist aus Innereien gemacht.",
   "urrezept": "Hammel- oder Rindfleisch und Innereien wie Leber, Herz und Niere werden in kleinen Stücken im Kasan in Schwanzfett kräftig angebraten und mit Zwiebeln, Salz und Pfeffer im eigenen Saft fertig geschmort. Dazu isst man Brot (Nan) oder Boorsok, frittierte Teigstücke.",
   "heute": "Heute meist mit Kartoffeln, oft auch mit Paprika und Tomaten; in Lokalen wird Kuurdak gern auf einer heißen Gusseisenplatte serviert.",
   "echt_tipps": [
    "Im schweren Kasan oder Gusseisentopf mit sehr heißem Fett braten",
    "Hammel- oder Schwanzfett statt neutralem Öl",
    "Kleine Würfel und wenig Wasser – das Fleisch soll braten, nicht kochen",
    "Zum Schluss rohe Zwiebelringe und frische Kräuter darüber"
   ],
   "beruehmte_versionen": [],
   "zutaten": [
    z(800, "g", "Lammschulter ohne Knochen"),
    z(200, "g", "Lammleber oder -herz (optional)"),
    z(80, "g", "Lammfett (oder 4 EL Pflanzenöl)"),
    z(3, "Stück", "Zwiebeln"),
    z(600, "g", "festkochende Kartoffeln"),
    z(2, "EL", "Pflanzenöl (für die Kartoffeln)"),
    z(1, "TL", "Kreuzkümmelsamen"),
    z(1.5, "TL", "Salz"),
    z(1, "TL", "schwarzer Pfeffer"),
    z(100, "ml", "Wasser"),
    z(0.5, "Bund", "Dill oder Petersilie")
   ],
   "portionen": 4,
   "schritte": [
    "Fleisch in 2 cm große Würfel schneiden, Leber oder Herz etwas kleiner, Fett fein würfeln.",
    "Fett im Kasan oder Gusseisentopf auslassen und die Grieben herausnehmen.",
    "Fleisch portionsweise bei starker Hitze rundum braun anbraten, Innereien zum Schluss nur 2 Minuten mitbraten.",
    "Zwei Zwiebeln in Halbringen zugeben, mit Salz, Pfeffer und Kreuzkümmel würzen und 5 Minuten mitbraten.",
    "Wasser zugießen und zugedeckt bei kleiner Hitze 30 Minuten schmoren.",
    "Kartoffeln würfeln und in einer zweiten Pfanne im Öl goldbraun und gar braten.",
    "Kartoffeln unter das Fleisch heben und ohne Deckel weiterbraten, bis keine Flüssigkeit mehr da ist.",
    "Mit der dritten Zwiebel in dünnen Ringen und gehackten Kräutern bestreuen und mit Brot servieren."
   ],
   "zeit_min": 75,
   "schwierigkeit": "leicht",
   "quellen": [wp("Kuurdak", "Kuurdak"), wp("Kyrgyz cuisine", "Kyrgyz_cuisine")]
  },
  {
   "name": "Ashlyan-Fu (kalte Nudelsuppe)",
   "original": "Ashlyan-fu",
   "kurz": "Eiskalte, säuerlich-scharfe Nudelsuppe mit glasigen Stärkestreifen – der Geschmack von Karakol am Issyk-Kul-See.",
   "herkunft": "Ashlyan-Fu ist eine kalte, säuerlich-scharfe Nudelsuppe, die die Dunganen nach Kirgisistan brachten. Die Dunganen sind chinesischsprachige Muslime (Hui), die nach einem gescheiterten Aufstand im Nordwesten Chinas Ende der 1870er-Jahre nach Zentralasien flohen. Ein Zentrum ihrer Küche ist die Stadt Karakol am Issyk-Kul-See, wo am Basar viele kleine Ashlyan-Fu-Lokale nebeneinander liegen. Inzwischen gehört Ashlyan-Fu in ganz Kirgisistan zu den beliebtesten Gerichten und wird auch in Bischkek überall angeboten.",
   "urrezept": "Weizennudeln und Streifen aus Stärkegelee liegen in einer kalten Brühe mit Essig, Chiliöl, Knoblauch und gebratenem Gemüse wie Paprika und Tomate; obenauf kommen Streifen von dünnem Omelett. Dazu isst man oft frittierte Teigtaschen mit Kartoffelfüllung.",
   "heute": "Mal mit Fleisch, mal vegetarisch; Schärfe und Säure stellt jeder am Tisch selbst ein. In Cafés in ganz Kirgisistan ist es vor allem im Sommer beliebt.",
   "echt_tipps": [
    "Wirklich kalt servieren, die Brühe vorher gut kühlen",
    "Säuerlich-scharf durch Essig, Chiliöl und Knoblauch",
    "Glasige Stärkestreifen und Omelettstreifen gehören dazu",
    "In Karakol mit frittierten Teigtaschen vom Basar essen"
   ],
   "beruehmte_versionen": [
    {"wer": "Ashlyan-Fu-Lokale am Basar von Karakol", "was": "Eine Reihe kleiner Lokale, die fast nur Ashlyan-Fu und frittierte Teigtaschen verkaufen und für viele Reisende die erste Adresse sind."}
   ],
   "zutaten": [
    z(60, "g", "Kartoffelstärke"),
    z(500, "ml", "Wasser (für das Stärkegelee)"),
    z(300, "g", "dicke Weizennudeln"),
    z(3, "Stück", "Eier"),
    z(1, "l", "Gemüse- oder Fleischbrühe"),
    z(5, "EL", "heller Essig (Reis- oder Weißweinessig)"),
    z(1, "EL", "Sojasoße"),
    z(1, "TL", "Zucker"),
    z(1, "TL", "Salz"),
    z(2, "Stück", "Tomaten"),
    z(1, "Stück", "rote Paprika"),
    z(4, "Zehen", "Knoblauch (aufgeteilt)"),
    z(2, "EL", "Chiliflocken"),
    z(5, "EL", "Pflanzenöl (aufgeteilt)"),
    z(0.5, "Bund", "Koriandergrün oder Dill")
   ],
   "portionen": 4,
   "schritte": [
    "Stärke mit 100 ml kaltem Wasser glatt rühren. 400 ml Wasser aufkochen, die Stärke unter ständigem Rühren einlaufen lassen und kochen, bis die Masse glasig und dick ist. In eine geölte Form etwa 1 cm hoch gießen und mindestens 2 Stunden kalt stellen.",
    "Für das Chiliöl 4 EL Öl stark erhitzen und über Chiliflocken und 2 gehackte Knoblauchzehen gießen.",
    "Paprika und Tomaten würfeln und mit 2 gehackten Knoblauchzehen in 1 EL Öl 5 Minuten braten.",
    "Brühe mit Essig, Sojasoße, Zucker, Salz und dem Gemüse mischen und gut kühlen.",
    "Eier verquirlen, in einer beschichteten Pfanne zu dünnen Omeletts backen, aufrollen und in Streifen schneiden.",
    "Nudeln kochen und kalt abspülen; Stärkegelee in Streifen schneiden.",
    "Nudeln und Gelee in Schalen verteilen, mit kalter Brühe übergießen und mit Omelettstreifen, Chiliöl und Kräutern servieren."
   ],
   "zeit_min": 60,
   "schwierigkeit": "leicht",
   "quellen": [wp("Kyrgyz cuisine", "Kyrgyz_cuisine"), wp("Dungan people", "Dungan_people")]
  }
 ]
},
{
 "land": "Tadschikistan", "iso2": "TJ", "kontinent": "Asien",
 "gerichte": [
  {
   "name": "Qurutob (Brot in Joghurtsoße)",
   "original": "Qurutob",
   "kurz": "Butteriges Fladenbrot, getränkt in salzig-säuerlicher Joghurtsoße, mit heißen Zwiebeln und frischem Gemüse – gemeinsam mit der Hand aus einer Schale gegessen.",
   "herkunft": "Qurutob gilt als Nationalgericht Tadschikistans: Stücke von Fladenbrot werden in aufgelöstem Qurut getränkt und mit gebratenen Zwiebeln und frischem Gemüse belegt. Der Name verbindet „Qurut“, getrocknete, salzige Bällchen aus Sauermilch, mit dem persischen „ob“ für Wasser. Qurut ist eine alte Vorratsform der Hirten Zentralasiens, die Milch in der Sonne trockneten, um sie haltbar zu machen. Gegessen wird Qurutob gemeinsam mit der rechten Hand aus einer großen Holzschale. Auch Plov (Oshi palav) ist in Tadschikistan sehr wichtig und wurde 2016, im selben Jahr wie das usbekische Plov, in die UNESCO-Liste des immateriellen Kulturerbes aufgenommen; in dieser Sammlung steht Plov bei Usbekistan.",
   "urrezept": "Fatir, ein mit Butter oder Fett geschichtetes Fladenbrot aus dem Lehmofen, wird in Stücke gerissen und mit Qurut übergossen, das zuvor in warmem Wasser eingeweicht und glattgerührt wurde. Darüber kommen in Öl oder Butter gebratene Zwiebeln, dann rohe Zwiebeln, Tomaten, Gurken und Kräuter wie Koriander, Dill und Basilikum.",
   "heute": "Restaurants servieren Qurutob auch mit Fleisch; statt Fatir wird oft gewöhnliches Fladenbrot genommen. In der Diaspora ersetzt man Qurut durch Joghurt mit Feta – das schmeckt ähnlich salzig-säuerlich, ist aber nicht dasselbe.",
   "echt_tipps": [
    "Echter Qurut (im osteuropäischen oder zentralasiatischen Laden) statt Joghurt",
    "Butteriges, geschichtetes Fladenbrot, das sich vollsaugt, aber nicht zerfällt",
    "Zwiebeln mit dem heißen Fett über das Brot gießen",
    "Viel frisches Gemüse und Kräuter obenauf und sofort essen"
   ],
   "beruehmte_versionen": [],
   "zutaten": [
    z(150, "g", "Qurut (ersatzweise 500 g Joghurt 10 % Fett und 100 g Feta)"),
    z(400, "ml", "warmes Wasser"),
    z(400, "g", "Fladenbrot (am besten geschichtetes Fatir)"),
    z(2, "Stück", "Zwiebeln"),
    z(80, "ml", "Pflanzenöl oder 60 g Butter"),
    z(3, "Stück", "Tomaten"),
    z(2, "Stück", "Gurken"),
    z(0.5, "Bund", "Koriandergrün"),
    z(0.5, "Bund", "Dill"),
    z(4, "Stück", "Basilikumstängel"),
    z(1, "Prise", "Salz")
   ],
   "portionen": 4,
   "schritte": [
    "Qurut grob zerstoßen und 2–3 Stunden in warmem Wasser einweichen, dann glatt mixen, bis er so dünn wie Buttermilch ist. Mit Ersatz: Joghurt, Feta und 200 ml Wasser glatt rühren.",
    "Brot in mundgerechte Stücke zupfen und in eine große, flache Schale legen.",
    "Qurut-Soße darübergießen und 5 Minuten einziehen lassen.",
    "Eine Zwiebel in Ringe schneiden, im Öl goldbraun braten und mitsamt dem heißen Fett über das Brot gießen.",
    "Tomaten, Gurken und die zweite Zwiebel in Scheiben schneiden und darauf verteilen, Kräuter grob zupfen und darüberstreuen.",
    "Sofort servieren und gemeinsam aus der Schale essen."
   ],
   "zeit_min": 30,
   "schwierigkeit": "leicht",
   "quellen": [wp("Qurutob", "Qurutob"), wp("Tajik cuisine", "Tajik_cuisine"), {"titel": "UNESCO: Oshi Palav (Tadschikistan, 2016)", "url": "https://ich.unesco.org/en/RL/oshi-palav-a-traditional-meal-and-its-social-and-cultural-contexts-in-tajikistan-01191"}]
  }
 ]
},
{
 "land": "Turkmenistan", "iso2": "TM", "kontinent": "Asien",
 "gerichte": [
  {
   "name": "Dograma (Brot-Fleisch-Suppe)",
   "original": "Dograma",
   "kurz": "Von Hand zerrissenes Fladenbrot mit Hammelfleisch und Zwiebeln, übergossen mit heißer Brühe – das gesellige Festessen der Turkmenen.",
   "herkunft": "Dograma, abgeleitet vom turkmenischen Wort für „zerkleinern“, ist ein Festgericht aus zerrupftem Fladenbrot, gekochtem Hammelfleisch, Zwiebeln und Tomaten, übergossen mit kräftiger Brühe. Das Brot, meist Çörek aus dem Lehmofen (Tamdyr), wird von Hand in kleine Stücke gerissen, oft gemeinsam in der Familie, was zum geselligen Teil gehört. Dograma wird zu Feiertagen und Familienfesten gekocht und gilt vielen als das typischste turkmenische Gericht. Auch Plov (Palaw) ist in Turkmenistan sehr verbreitet; es steht in dieser Sammlung bei Usbekistan.",
   "urrezept": "Hammelfleisch mit Knochen wird mit Zwiebeln und etwas Tomate lange zu Brühe gekocht. Das Fleisch wird fein gehackt und mit dem zerrupften Tamdyr-Brot, rohen Zwiebelringen und Pfeffer vermischt und dann mit heißer Brühe übergossen, bis das Brot sie aufgesogen hat.",
   "heute": "Heute auch mit Rind oder Hähnchen; die Brühe wird oft mit Tomatenmark gewürzt. In Restaurants wird Dograma als Suppe mit Brot serviert.",
   "echt_tipps": [
    "Fester, leicht altbackener Fladen, der die Brühe aufnimmt, ohne zu matschen",
    "Brot von Hand reißen, nicht schneiden",
    "Fettreiches Hammelfleisch mit Knochen für eine kräftige Brühe",
    "Reichlich schwarzer Pfeffer und rohe Zwiebeln"
   ],
   "beruehmte_versionen": [],
   "zutaten": [
    z(1, "kg", "Lammfleisch mit Knochen (Schulter oder Hals)"),
    z(2.5, "l", "Wasser"),
    z(3, "Stück", "Zwiebeln"),
    z(2, "Stück", "Tomaten"),
    z(1, "EL", "Tomatenmark"),
    z(2, "Stück", "Lorbeerblätter"),
    z(2, "TL", "Salz"),
    z(1, "TL", "schwarzer Pfeffer, gemahlen"),
    z(500, "g", "rundes Fladenbrot vom Vortag")
   ],
   "portionen": 6,
   "schritte": [
    "Fleisch mit kaltem Wasser aufsetzen, aufkochen und abschäumen. Eine halbierte Zwiebel und Lorbeer zugeben und 1,5–2 Stunden sanft köcheln.",
    "Brot einige Stunden vorher in kleine Stücke reißen und an der Luft leicht antrocknen lassen.",
    "Fleisch herausnehmen, vom Knochen lösen und fein hacken.",
    "Eine Zwiebel und die Tomaten würfeln, in 2 EL Fett von der Brühe anbraten, Tomatenmark kurz mitrösten, alles in die Brühe geben und 10 Minuten köcheln; mit Salz abschmecken.",
    "Brotstücke, Fleisch, die dritte Zwiebel in hauchdünnen Ringen und Pfeffer in einer großen Schüssel mischen.",
    "Mit heißer Brühe übergießen, 5 Minuten ziehen lassen und in Schalen mit zusätzlicher Brühe servieren."
   ],
   "zeit_min": 150,
   "schwierigkeit": "leicht",
   "quellen": [wp("Turkmen cuisine", "Turkmen_cuisine")]
  }
 ]
},
{
 "land": "Usbekistan", "iso2": "UZ", "kontinent": "Asien",
 "gerichte": [
  {
   "name": "Plov (Reis mit Lamm und Karotten)",
   "original": "Osh / Palov",
   "kurz": "Reis, Lamm, süße Karotten, Kreuzkümmel und ganze Knoblauchknollen aus dem großen Kessel – Usbekistans Herzstück, gekocht für Freunde, Feste und Hochzeiten.",
   "herkunft": "Plov, auf Usbekisch Osh oder Palov, ist das wichtigste Gericht Usbekistans: Reis, Karotten, Zwiebeln und Fleisch, im großen Kessel (Kasan) über offenem Feuer gekocht. Die Pilaw-Familie ist in Persien und Zentralasien seit dem Mittelalter belegt; die Erzählungen, Alexander der Große oder der Arzt Avicenna hätten Plov erfunden, sind Legenden. 2016 nahm die UNESCO die usbekische Plov-Kultur und -Tradition in die Liste des immateriellen Kulturerbes auf, im selben Jahr auch das tadschikische Oshi Palav. Gekocht wird Plov traditionell von Männern, bei großen Anlässen von einem Meisterkoch (Oshpaz), etwa beim Morgen-Plov zu Hochzeiten. Verwandte sind der türkische Pilav, das iranische Polo, das indische Pulao und das afghanische Qabili Palau.",
   "urrezept": "Hammelfleisch wird in Baumwollsaatöl oder Schwanzfett angebraten, dazu kommen viele Zwiebeln und gelbe Karotten in Streichholzstreifen. Diese Grundlage (Zirvak) wird mit Kreuzkümmel, Berberitzen und Chili gewürzt und gekocht, darauf kommen der Reis, ganze Knoblauchknollen und manchmal Kichererbsen oder Rosinen. Gegart wird erst offen, dann zugedeckt im Dampf.",
   "heute": "Jede Region hat ihren Stil: Taschkent-Plov wird gemischt und oft mit Pferdewurst und Wachteleiern serviert, Samarkand-Plov in Schichten, und in Fergana und Buchara gibt es eigene Varianten. In Städten gibt es eigene Plov-Zentren mit riesigen Kesseln; zu Hause wird oft mit Rind und Sonnenblumenöl gekocht. Plov ist in der ganzen früheren Sowjetunion verbreitet.",
   "echt_tipps": [
    "Gelbe Karotten in langen Streichholzstreifen, von Hand geschnitten",
    "Stark erhitztes Öl und eine kräftig gebräunte Grundlage (Zirvak), bevor der Reis kommt",
    "Ganzer Kreuzkümmel, Berberitzen und ganze Knoblauchknollen",
    "Reis nicht rühren, sondern in Ruhe dämpfen; dazu Tomaten-Zwiebel-Salat (Achichuk)"
   ],
   "beruehmte_versionen": [
    {"wer": "Besh Qozon (Zentralasiatisches Plov-Zentrum), Taschkent", "was": "Großküche, in der täglich Plov in riesigen Kesseln über Feuer gekocht wird; eine der bekanntesten Plov-Adressen der Hauptstadt."}
   ],
   "zutaten": [
    z(1, "kg", "Lammschulter (oder Rind), in 4-cm-Stücken"),
    z(150, "ml", "Pflanzenöl (traditionell Baumwollsaatöl)"),
    z(3, "Stück", "Zwiebeln"),
    z(1, "kg", "Karotten (gelbe, wenn erhältlich)"),
    z(800, "g", "Reis (Devzira oder ein fester Mittelkornreis)"),
    z(100, "g", "getrocknete Kichererbsen (optional, am Vortag eingeweicht)"),
    z(2, "Stück", "ganze Knoblauchknollen"),
    z(1, "EL", "Kreuzkümmelsamen (aufgeteilt)"),
    z(1, "EL", "getrocknete Berberitzen"),
    z(1, "Stück", "getrocknete Chilischote"),
    z(1, "EL", "Salz (plus nach Geschmack)"),
    z(1.3, "l", "heißes Wasser (aufgeteilt)"),
    z(3, "Stück", "Tomaten (für Achichuk)"),
    z(1, "Stück", "Zwiebel (für Achichuk)")
   ],
   "portionen": 6,
   "schritte": [
    "Reis mehrmals waschen und 1 Stunde in warmem Salzwasser einweichen.",
    "Karotten in 5 mm dicke Streichholzstreifen schneiden, Zwiebeln in Halbringe.",
    "Öl im Kasan oder schweren Bräter stark erhitzen, bis es leicht raucht, und die Zwiebeln goldbraun braten.",
    "Fleisch zugeben und rundum kräftig braun anbraten.",
    "Karotten obenauf geben, 3 Minuten ohne Rühren braten lassen, dann wenden und etwa 10 Minuten weiterbraten, bis sie weich sind.",
    "Die Hälfte des Kreuzkümmels zwischen den Händen zerreiben, mit Berberitzen, Chili, Kichererbsen und Salz zugeben und mit 700 ml heißem Wasser bedecken. 40 Minuten köcheln lassen; die Brühe soll deutlich salzig schmecken.",
    "Reis abgießen und gleichmäßig auf der Grundlage verteilen, ohne zu mischen. Heißes Wasser vorsichtig über einen Schaumlöffel angießen, bis es etwa 1,5 cm über dem Reis steht.",
    "Bei hoher Hitze kochen, bis das Wasser verkocht ist. Knoblauchknollen (äußere Haut entfernt) in den Reis drücken und den restlichen Kreuzkümmel darüberstreuen.",
    "Reis zu einer Kuppel formen, mit einem Kochlöffelstiel Löcher bis zum Boden stechen, Deckel auflegen und bei kleinster Hitze 25–30 Minuten dämpfen.",
    "Für Achichuk die Zwiebel hauchdünn schneiden, salzen, kurz ausdrücken und abspülen; mit Tomaten in dünnen Halbmonden mischen und pfeffern.",
    "Plov vorsichtig umheben oder schichtweise auf eine große Platte geben: Reis, Karotten, Fleisch, obenauf der Knoblauch. Mit Achichuk servieren."
   ],
   "zeit_min": 150,
   "schwierigkeit": "mittel",
   "quellen": [wp("Pilaf", "Pilaf"), wp("Uzbek cuisine", "Uzbek_cuisine"), {"titel": "UNESCO: Palov culture and tradition (Usbekistan, 2016)", "url": "https://ich.unesco.org/en/RL/palov-culture-and-tradition-01166"}]
  }
 ]
},
{
 "land": "Mongolei", "iso2": "MN", "kontinent": "Asien",
 "gerichte": [
  {
   "name": "Buuz (gedämpfte Teigtaschen)",
   "original": "Buuz",
   "kurz": "Saftige, gedämpfte Teigtaschen mit Hammelfleisch, die beim ersten Biss Brühe freigeben – das Neujahrsessen der Mongolei.",
   "herkunft": "Buuz sind gedämpfte Teigtaschen mit Hammel- oder Rinderhack und gelten als Nationalgericht der Mongolei. Der Name geht auf das chinesische „Baozi“ zurück, die Form mit der kleinen Öffnung oben ist aber typisch mongolisch. Ihren festen Platz haben Buuz zum Mondneujahr Tsagaan Sar: Familien formen in den Tagen davor gemeinsam Hunderte und frieren sie draußen in der Kälte ein, um die vielen Gäste zu bewirten. Auch im Alltag gibt es Buuz in jeder Imbissstube (Guanz); verwandt sind die frittierten Khuushuur, die vor allem zum Naadam-Fest im Sommer gegessen werden.",
   "urrezept": "Ein einfacher Teig aus Mehl und Wasser wird mit gehacktem, fettem Hammelfleisch, Zwiebel, Knoblauch, Salz und etwas Wasser gefüllt. Die Teigkreise werden zu kleinen Säckchen mit einer Öffnung oben gefaltet und etwa 20 Minuten gedämpft. Gegessen wird mit der Hand, dazu salziger Milchtee (Suutei Tsai).",
   "heute": "Häufig mit Rind, manchmal mit Kartoffeln oder Kohl gestreckt; tiefgekühlte Buuz sind in Ulaanbaatar überall erhältlich.",
   "echt_tipps": [
    "Fettes Hammelfleisch, grob gehackt statt fein gewolft",
    "Etwas Wasser in der Füllung für einen saftigen Biss mit Brühe",
    "Oben eine kleine Öffnung lassen, damit Dampf entweicht",
    "Heiß essen und zuerst die Brühe aus der Öffnung schlürfen"
   ],
   "beruehmte_versionen": [],
   "zutaten": [
    z(500, "g", "Weizenmehl"),
    z(250, "ml", "Wasser (für den Teig)"),
    z(2, "TL", "Salz (aufgeteilt)"),
    z(700, "g", "Lamm- oder Rinderhack (ca. 20 % Fett)"),
    z(1, "Stück", "Zwiebel"),
    z(3, "Zehen", "Knoblauch"),
    z(0.5, "TL", "schwarzer Pfeffer"),
    z(80, "ml", "kaltes Wasser (für die Füllung)")
   ],
   "portionen": 4,
   "schritte": [
    "Mehl, 0,5 TL Salz und Wasser zu einem glatten Teig kneten und abgedeckt 30 Minuten ruhen lassen.",
    "Zwiebel und Knoblauch fein hacken und mit Hack, 1,5 TL Salz, Pfeffer und kaltem Wasser 2 Minuten verkneten.",
    "Teig zu Rollen formen, in etwa 30 Stücke teilen und zu Kreisen von 9 cm ausrollen, die Mitte etwas dicker als den Rand.",
    "Je 1 EL Füllung in die Mitte setzen, den Rand rundum in kleinen Falten hochziehen und zusammendrehen, oben eine kleine Öffnung lassen.",
    "Dämpfeinsatz einölen, Buuz mit Abstand hineinsetzen und über sprudelndem Wasser 18–20 Minuten dämpfen.",
    "Heiß servieren, nach Belieben mit Krautsalat und Tee."
   ],
   "zeit_min": 90,
   "schwierigkeit": "mittel",
   "quellen": [wp("Buuz", "Buuz"), wp("Tsagaan Sar", "Tsagaan_Sar"), wp("Mongolian cuisine", "Mongolian_cuisine")]
  },
  {
   "name": "Khorkhog (Hammel mit heißen Steinen)",
   "original": "Khorkhog (Horhog)",
   "kurz": "Hammelfleisch, mit glühend heißen Steinen im geschlossenen Gefäß gegart – das Sommer-Festessen der mongolischen Hirten.",
   "herkunft": "Khorkhog ist ein Festessen der mongolischen Hirten: Hammelfleisch wird mit im Feuer erhitzten Steinen in einem geschlossenen Metallgefäß gegart. Es gilt als jüngere Abwandlung des Boodog, bei dem die Steine in den ausgelösten Tierkörper kommen; der Überlieferung nach nahm man erst zur Zeit der sowjetischen Truppen im Land ausgemusterte Metallkannen, und bis heute dient meist eine Milchkanne. Die Hitze der Steine und der entstehende Dampf garen Fleisch und Gemüse von innen. Khorkhog wird vor allem im Sommer im Freien für Gäste, Familienfeste und Ausflüge gekocht. Nach dem Essen reicht man die heißen, fettigen Steine von Hand zu Hand; der Überlieferung nach sollen sie Müdigkeit vertreiben und gesund sein, belegt ist das nicht.",
   "urrezept": "Ein frisch geschlachtetes Schaf wird in Stücke mit Knochen zerteilt und abwechselnd mit glühend heißen, glatten Steinen, Salz, Zwiebeln und etwas Wasser in ein Gefäß geschichtet, das verschlossen auf dem Feuer gart. Später kamen Kartoffeln, Karotten und Kohl dazu.",
   "heute": "Touristencamps bieten Khorkhog als Erlebnis an. Zu Hause wird es ohne Steine im schweren Topf oder im Schnellkochtopf nachgekocht; die Fassung hier ist eine solche Topfversion, denn heiße Steine in einem dicht verschlossenen Gefäß bauen gefährlichen Druck auf.",
   "echt_tipps": [
    "Hammel mit Knochen und Fett in großen Stücken",
    "Im Original nur glatte, völlig trockene Steine – feuchte oder poröse Steine können im Feuer platzen",
    "Wenig Wasser: Fleisch und Gemüse sollen im Dampf garen, nicht kochen",
    "Die heiße Brühe aus dem Gefäß dazu trinken"
   ],
   "beruehmte_versionen": [],
   "zutaten": [
    z(1.5, "kg", "Lammfleisch mit Knochen (Schulter, Rippen), in großen Stücken"),
    z(2, "TL", "Salz"),
    z(1, "TL", "schwarzer Pfeffer"),
    z(3, "Zehen", "Knoblauch"),
    z(2, "Stück", "Zwiebeln"),
    z(4, "Stück", "Karotten"),
    z(800, "g", "Kartoffeln"),
    z(400, "g", "Weißkohl"),
    z(250, "ml", "Wasser")
   ],
   "portionen": 6,
   "schritte": [
    "Fleisch mit Salz, Pfeffer und zerdrücktem Knoblauch einreiben und 30 Minuten ziehen lassen.",
    "Zwiebeln vierteln, Karotten und Kartoffeln in große Stücke, Kohl in breite Spalten schneiden.",
    "Einen schweren Bräter stark erhitzen und das Fleisch ohne Öl rundum kräftig anbräunen – das ersetzt die Röstaromen der heißen Steine.",
    "Zwiebeln darauf verteilen, Wasser angießen, Deckel auflegen und bei kleiner Hitze 60 Minuten garen (oder im Ofen bei 170 °C).",
    "Karotten und Kartoffeln obenauf schichten, leicht salzen und weitere 30 Minuten garen.",
    "Kohl obenauf legen und 15 Minuten mitgaren.",
    "Fleisch und Gemüse auf eine große Platte geben und die Brühe in Schalen dazu reichen."
   ],
   "zeit_min": 150,
   "schwierigkeit": "leicht",
   "quellen": [wp("Khorkhog", "Khorkhog"), wp("Mongolian cuisine", "Mongolian_cuisine"), wp("Boodog", "Boodog")]
  }
 ]
}
]
