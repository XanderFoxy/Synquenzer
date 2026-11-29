import json, sys

def Z(menge, einheit, zutat):
    return {"menge": menge, "einheit": einheit, "zutat": zutat}

def Q(titel, url):
    return {"titel": titel, "url": url}

LAENDER = [
 {
  "land": "China", "iso2": "CN", "kontinent": "Asien",
  "gerichte": [
   {
    "name": "Peking-Ente (knusprig gebratene Ente mit Pfannkuchen)",
    "original": "Běijīng kǎoyā",
    "kurz": "Hauchdünne, glasig-knusprige Haut, im Pfannkuchen mit süßer Bohnensauce und Lauchzwiebel gerollt – ein Bissen, den man nie vergisst.",
    "herkunft": "Gebratene Ente ist in der chinesischen Hofküche seit Langem bekannt; ein frühes schriftliches Zeugnis ist das Ernährungsbuch „Yinshan Zhengyao“ des Hofbeamten Hu Sihui aus dem Jahr 1330 (Yuan-Dynastie). Als die Ming-Kaiser im 15. Jahrhundert ihre Hauptstadt nach Peking verlegten, wurde der Entenbraten zur Spezialität der Stadt. Das Restaurant Bianyifang führt seine Gründung auf das Jahr 1416 zurück und brät traditionell im geschlossenen Ofen. 1864 eröffnete Yang Quanren das Quanjude, das die Enten frei hängend über Obstholzfeuer brät und den Ruf der Peking-Ente in die Welt trug. Heute gilt das Gericht als kulinarisches Aushängeschild Chinas und wird gern Staatsgästen serviert.",
    "urrezept": "Verwendet wird die weiße Peking-Ente, die eigens dafür gemästet wird. Zwischen Haut und Fleisch wird Luft geblasen, die Ente mit kochendem Wasser übergossen, mit Malzzuckersirup bestrichen und luftgetrocknet, damit die Haut beim Braten glasig und knusprig wird. Gebraten wird im offenen Hängeofen über Obstholz oder im geschlossenen Ofen. Am Tisch zerlegt der Koch die Ente in viele dünne Scheiben mit Haut; dazu gibt es dünne Weizenpfannkuchen, süße Weizenmehlsauce (Tianmianjiang) sowie Lauchzwiebel- und Gurkenstreifen.",
    "heute": "Viele Pekinger Häuser servieren die Ente in mehreren Gängen: zuerst die Haut pur mit etwas Zucker, dann Fleisch mit Haut im Pfannkuchen, zum Schluss eine Suppe aus der Karkasse. Moderne Restaurants setzen auf magerere Enten und noch dünnere, fettärmere Haut. Im Westen wird meist eine schnellere Ofenversion mit Honigglasur gemacht, die dem Original nahekommt, es aber nicht ganz erreicht.",
    "echt_tipps": [
      "Haut vom Fleisch gelöst, überbrüht und mindestens über Nacht luftgetrocknet – sonst wird sie nicht knusprig",
      "Glasur aus Malzzucker (oder Honig) mit etwas Essig für die mahagonirote Farbe",
      "Am Tisch frisch tranchiert: jedes Stück mit Haut und einer dünnen Fettschicht",
      "Hauchdünne, warme Pfannkuchen, durch die man fast hindurchsehen kann"
    ],
    "beruehmte_versionen": [
      {"wer": "Quanjude, Peking", "was": "Seit 1864 die bekannteste Adresse; brät im offenen Hängeofen über Obstholz."},
      {"wer": "Bianyifang, Peking", "was": "Beruft sich auf eine Gründung im Jahr 1416 und steht für die Bratmethode im geschlossenen Ofen."},
      {"wer": "Dong Zhenxiang (Restaurant Da Dong, Peking)", "was": "Machte eine besonders magere, knusprige Variante der Peking-Ente bekannt."}
    ],
    "zutaten": [
      Z(1, "Stück", "küchenfertige Ente (ca. 2 kg)"),
      Z(2, "TL", "Salz"),
      Z(1, "TL", "Fünf-Gewürze-Pulver"),
      Z(2, "l", "kochendes Wasser zum Überbrühen"),
      Z(3, "EL", "Malzzuckersirup oder Honig"),
      Z(2, "EL", "Reisessig"),
      Z(1, "EL", "Shaoxing-Reiswein (oder trockener Sherry)"),
      Z(250, "g", "Weizenmehl (für die Pfannkuchen)"),
      Z(180, "ml", "kochendes Wasser (für den Teig)"),
      Z(1, "EL", "Sesamöl"),
      Z(6, "EL", "süße Bohnensauce (Tianmianjiang) oder Hoisinsauce"),
      Z(1, "Bund", "Lauchzwiebeln"),
      Z(1, "Stück", "Salatgurke")
    ],
    "portionen": 4,
    "schritte": [
      "Ente innen und außen trocken tupfen. Mit den Fingern vorsichtig die Haut an Brust und Keulen vom Fleisch lösen, ohne sie einzureißen.",
      "Die Bauchhöhle mit Salz und Fünf-Gewürze-Pulver einreiben. Die Ente über dem Spülbecken halten und rundum langsam mit dem kochenden Wasser übergießen – die Haut zieht sich sichtbar zusammen.",
      "Sirup, Essig und Reiswein mit 2 EL heißem Wasser verrühren und die Haut dünn damit bestreichen.",
      "Die Ente unabgedeckt auf einem Gitter im Kühlschrank 24 Stunden trocknen lassen; nach 12 Stunden ein zweites Mal glasieren.",
      "Backofen auf 200 °C (Ober-/Unterhitze) vorheizen. Ente mit der Brust nach oben auf den Rost über eine Fettpfanne mit etwas Wasser setzen, 20 Minuten braten, dann bei 170 °C weitere 60 Minuten braten.",
      "Für die Pfannkuchen Mehl mit dem kochenden Wasser verrühren, zu einem glatten Teig kneten und 30 Minuten zugedeckt ruhen lassen. Zu einer Rolle formen, in 16 Stücke teilen und flach drücken.",
      "Jeweils ein Stück dünn mit Sesamöl bestreichen, ein zweites daraufdrücken und das Paar hauchdünn ausrollen. In einer trockenen Pfanne je Seite etwa 30 Sekunden backen und noch warm auseinanderziehen. Unter einem Tuch warm halten.",
      "Zum Schluss den Ofen für 5–10 Minuten auf 230 °C stellen, bis die Haut tief rotbraun und knusprig ist. Die Ente 10 Minuten ruhen lassen.",
      "Lauchzwiebeln und Gurke in feine Streifen schneiden. Die Ente in dünne Scheiben mit Haut schneiden.",
      "Pfannkuchen mit Bohnensauce bestreichen, Ente, Lauchzwiebel und Gurke darauflegen, aufrollen und sofort essen."
    ],
    "zeit_min": 150,
    "schwierigkeit": "anspruchsvoll",
    "quellen": [
      Q("Wikipedia (en): Peking duck", "https://en.wikipedia.org/wiki/Peking_duck"),
      Q("Wikipedia (de): Peking-Ente", "https://de.wikipedia.org/wiki/Peking-Ente")
    ]
   },
   {
    "name": "Jiaozi (chinesische Teigtaschen)",
    "original": "Jiǎozi",
    "kurz": "Saftige, selbst gefaltete Teigtaschen, die Familien in China zum Neujahrsfest gemeinsam formen – Wohlfühlessen pur.",
    "herkunft": "Teigtaschen werden in China seit vielen Jahrhunderten gegessen: In Gräbern aus der Tang-Zeit bei Turpan (Xinjiang) fand man getrocknete, gut erhaltene Jiaozi. Der Legende nach soll der Arzt Zhang Zhongjing (Östliche Han-Dynastie) sie erfunden haben, um Menschen mit erfrorenen Ohren eine wärmende Mahlzeit zu geben – das ist nicht belegt. Vor allem in Nordchina gehören Jiaozi zum Neujahrsfest: Die Familie faltet sie gemeinsam am Silvesterabend, und ihre Form erinnert an alte Silberbarren, die für Wohlstand stehen. Verwandte gibt es in ganz Asien, etwa Gyoza in Japan, Mandu in Korea oder Buuz in der Mongolei.",
    "urrezept": "Ein einfacher Teig aus Weizenmehl und Wasser wird zu kleinen runden Blättern ausgerollt, die am Rand dünner sind als in der Mitte. Die klassische Füllung im Norden besteht aus gehacktem Schweinefleisch mit Chinakohl oder Schnittknoblauch, Ingwer, Lauchzwiebel, Sojasauce, Reiswein und Sesamöl. Die Taschen werden in Wasser gekocht (Shuijiao) und in dunklen Reisessig mit Knoblauch getunkt.",
    "heute": "Neben den gekochten gibt es gedämpfte (Zhengjiao) und in der Pfanne angebratene Teigtaschen (Guotie). Die Füllungen reichen von Lamm mit Karotte über Garnelen bis zu vegetarischen mit Ei und Pilzen. Tiefgekühlte Jiaozi sind in China Alltagsessen, zum Fest wird aber weiterhin selbst gefaltet.",
    "echt_tipps": [
      "Teig selbst gemacht und Blätter einzeln ausgerollt: dünner Rand, etwas dickere Mitte",
      "Füllung immer in eine Richtung rühren und dabei nach und nach Wasser einarbeiten – so bleibt sie saftig",
      "Beim Kochen zwei- bis dreimal kaltes Wasser nachgießen, damit die Füllung gar wird, ohne dass der Teig platzt",
      "Schlichter Dip aus dunklem Reisessig und Knoblauch"
    ],
    "beruehmte_versionen": [],
    "zutaten": [
      Z(400, "g", "Weizenmehl (Type 550)"),
      Z(220, "ml", "kaltes Wasser"),
      Z(0.5, "TL", "Salz (für den Teig)"),
      Z(400, "g", "Schweinehackfleisch (nicht zu mager)"),
      Z(300, "g", "Chinakohl"),
      Z(1, "TL", "Salz (für den Kohl)"),
      Z(3, "Stück", "Lauchzwiebeln"),
      Z(20, "g", "Ingwer"),
      Z(2, "EL", "helle Sojasauce"),
      Z(1, "EL", "Shaoxing-Reiswein"),
      Z(1, "EL", "Sesamöl"),
      Z(0.5, "TL", "weißer Pfeffer"),
      Z(80, "ml", "Wasser oder Hühnerbrühe (für die Füllung)"),
      Z(4, "EL", "dunkler Reisessig"),
      Z(2, "Zehen", "Knoblauch"),
      Z(1, "TL", "Chiliöl (nach Geschmack)")
    ],
    "portionen": 4,
    "schritte": [
      "Mehl, Salz und Wasser 10 Minuten zu einem glatten, festen Teig kneten und zugedeckt 30 Minuten ruhen lassen.",
      "Chinakohl fein hacken, mit 1 TL Salz mischen, 15 Minuten ziehen lassen und dann mit den Händen kräftig ausdrücken.",
      "Hackfleisch mit Sojasauce, Reiswein, Pfeffer und fein geriebenem Ingwer mischen. Mit Stäbchen immer in dieselbe Richtung rühren und dabei nach und nach das Wasser einarbeiten, bis die Masse glänzt und zusammenhält. Kohl, fein geschnittene Lauchzwiebeln und Sesamöl unterheben.",
      "Teig vierteln, jedes Stück zu einer daumendicken Rolle formen und in 10 Stücke schneiden. Die Stücke flach drücken und zu runden Blättern von etwa 8 cm ausrollen, dabei den Rand dünner lassen als die Mitte.",
      "Je 1 gehäuften TL Füllung in die Mitte setzen, das Blatt zum Halbmond falten, oben zusammendrücken und die Ränder zu beiden Seiten in kleine Falten legen. Fertige Taschen auf ein bemehltes Brett setzen.",
      "Einen großen Topf Wasser zum Kochen bringen, die Jiaozi portionsweise hineingeben und sanft umrühren. Sobald es aufkocht, 150 ml kaltes Wasser zugießen; das noch zweimal wiederholen. Sie sind fertig, wenn sie oben schwimmen und prall sind.",
      "Knoblauch fein hacken und mit Essig und Chiliöl verrühren. Jiaozi mit einer Schaumkelle herausheben und sofort mit dem Dip servieren."
    ],
    "zeit_min": 90,
    "schwierigkeit": "mittel",
    "quellen": [
      Q("Wikipedia (en): Jiaozi", "https://en.wikipedia.org/wiki/Jiaozi"),
      Q("Wikipedia (de): Jiaozi", "https://de.wikipedia.org/wiki/Jiaozi")
    ]
   }
  ]
 },
 {
  "land": "Japan", "iso2": "JP", "kontinent": "Asien",
  "gerichte": [
   {
    "name": "Sushi (Nigiri und Maki)",
    "original": "Sushi (Nigiri-zushi, Maki-zushi)",
    "kurz": "Körperwarmer, leicht säuerlicher Reis und perfekt geschnittener Fisch – Sushi zeigt, wie viel Geschmack in wenigen, sorgfältig behandelten Zutaten steckt.",
    "herkunft": "Die Wurzeln liegen in einer Konservierungsmethode, bei der Fisch über Monate in gekochtem Reis fermentiert wurde (Narezushi); sie kam vermutlich aus Südostasien über China nach Japan. Am Biwa-See wird mit Funazushi bis heute eine solche Urform hergestellt. In der Edo-Zeit verkürzte man den Vorgang, indem man den Reis mit Essig säuerte, statt ihn gären zu lassen. Im frühen 19. Jahrhundert entstand in Edo, dem heutigen Tokio, das handgeformte Nigiri als schneller Imbiss an Straßenständen; als Erfinder wird oft Hanaya Yohei genannt, der die Technik um 1824 in seinem Laden in Ryōgoku erfunden oder verfeinert haben soll – sicher belegt ist das nicht. Seit 2013 steht die traditionelle japanische Esskultur (Washoku) auf der UNESCO-Liste des immateriellen Kulturerbes.",
    "urrezept": "Das frühe Edo-Sushi (Edomae) verwendete Fisch aus der Bucht von Edo, der wegen fehlender Kühlung oft gesalzen, in Essig mariniert, in Sojasauce eingelegt oder gegart wurde. Die Reisballen waren deutlich größer als heute. Entscheidend war schon damals der Reis: gewürzt mit Essig, Salz und wenig Zucker und mit der Hand nur locker gepresst.",
    "heute": "Mit moderner Kühlung wurde roher Fisch zum Standard; das Spektrum reicht vom Förderband-Imbiss bis zum Tresen, an dem der Meister Stück für Stück serviert (Omakase). Im Ausland entstanden Inside-out-Rollen mit Avocado, Frischkäse oder Frittiertem. Lachs gehört erst seit den 1980er-Jahren zum Sushi – vorher galt er in Japan roh als ungeeignet.",
    "echt_tipps": [
      "Der Reis ist das Herz: japanischer Rundkornreis, körperwarm, so locker gepresst, dass er im Mund zerfällt",
      "Fisch mit einem einzigen langen Schnitt quer zur Faser geschnitten, nie gesägt",
      "Wasabi sparsam zwischen Fisch und Reis, nicht in die Sojasauce gerührt",
      "Nigiri mit der Fischseite kurz in die Sojasauce tippen, nicht mit dem Reis"
    ],
    "beruehmte_versionen": [
      {"wer": "Jiro Ono (Sukiyabashi Jiro, Tokio)", "was": "Der Sushi-Meister wurde durch einen Dokumentarfilm von 2011 weltweit bekannt und steht für strenge Edomae-Tradition."}
    ],
    "zutaten": [
      Z(450, "g", "japanischer Sushireis (Rundkorn)"),
      Z(500, "ml", "Wasser"),
      Z(70, "ml", "Reisessig"),
      Z(2, "EL", "Zucker"),
      Z(1.5, "TL", "Salz"),
      Z(300, "g", "Lachs- oder Thunfischfilet, ausdrücklich zum Rohverzehr geeignet (vorher tiefgekühlt)"),
      Z(2, "Blatt", "Nori-Algenblätter"),
      Z(0.5, "Stück", "Salatgurke"),
      Z(2, "TL", "Wasabipaste"),
      Z(50, "g", "eingelegter Ingwer (Gari)"),
      Z(100, "ml", "Sojasauce")
    ],
    "portionen": 4,
    "schritte": [
      "Reis in einer Schüssel unter mehrmaligem Wasserwechsel waschen, bis das Wasser fast klar bleibt, dann 30 Minuten im Sieb abtropfen lassen.",
      "Reis mit 500 ml Wasser aufkochen, zugedeckt bei kleinster Hitze 12 Minuten garen, vom Herd nehmen und 10 Minuten geschlossen quellen lassen.",
      "Essig, Zucker und Salz erwärmen, bis sich alles gelöst hat. Reis in eine breite Schüssel geben, die Mischung darüberträufeln und mit einem Spatel in schneidenden Bewegungen unterheben. Dabei fächeln, bis der Reis glänzt und nur noch körperwarm ist. Mit einem feuchten Tuch abdecken.",
      "Fisch gut gekühlt mit einem sehr scharfen Messer quer zur Faser in etwa 7 × 3 cm große, 5 mm dicke Scheiben schneiden. Reste und Gurke in lange, bleistiftdicke Streifen schneiden.",
      "Für Nigiri die Hände mit Essigwasser anfeuchten und etwa 20 g Reis locker zu einem länglichen Ballen formen. Eine Fischscheibe in die andere Hand legen, einen Hauch Wasabi daraufstreichen, den Reis daraufsetzen und mit zwei Fingern sanft in Form drücken.",
      "Für Maki ein halbes Noriblatt mit der rauen Seite nach oben auf eine Bambusmatte legen, dünn mit Reis bedecken und oben 1 cm frei lassen. Fisch- oder Gurkenstreifen darauflegen und mit der Matte fest aufrollen.",
      "Rollen mit einem nassen Messer in je 6 Stücke schneiden. Alles sofort mit Sojasauce, Gari und Wasabi servieren."
    ],
    "zeit_min": 75,
    "schwierigkeit": "mittel",
    "quellen": [
      Q("Wikipedia (en): Sushi", "https://en.wikipedia.org/wiki/Sushi"),
      Q("Wikipedia (de): Sushi", "https://de.wikipedia.org/wiki/Sushi"),
      Q("Wikipedia (en): Japanese cuisine", "https://en.wikipedia.org/wiki/Japanese_cuisine")
    ]
   },
   {
    "name": "Ramen (japanische Nudelsuppe)",
    "original": "Rāmen",
    "kurz": "Eine über Stunden gezogene Brühe, federnde Nudeln und ein Ei mit flüssigem Kern – Ramen ist eine ganze Mahlzeit in einer Schüssel.",
    "herkunft": "Ramen geht auf chinesische Weizennudelsuppen zurück, die chinesische Einwanderer Ende des 19. Jahrhunderts in Hafenstädte wie Yokohama brachten; lange hieß das Gericht deshalb Shina-Soba oder Chuka-Soba, also „chinesische Nudeln“. Als erster Ramen-Laden für ein breites Publikum gilt das 1910 in Asakusa (Tokio) eröffnete Rairaiken. Nach dem Zweiten Weltkrieg machten günstiges Weizenmehl und Straßenstände die Suppe zum Volksessen. 1958 brachte Momofuku Ando in Osaka die erste Instant-Nudelsuppe heraus. Seither sind viele Regionalstile entstanden, etwa Miso-Ramen aus Sapporo oder Tonkotsu-Ramen mit milchiger Schweineknochenbrühe aus Fukuoka.",
    "urrezept": "Die frühen Tokioter Ramen waren Shoyu-Ramen: eine klare Brühe aus Huhn und Schweineknochen, gewürzt mit einer Sojasaucen-Würze (Tare), dazu Weizennudeln mit Kansui, einem alkalischen Wasser, das ihnen Biss und gelbliche Farbe gibt. Belegt wurde mit geschmortem Schweinefleisch (Chashu), eingelegten Bambussprossen (Menma), Nori und Lauchzwiebeln.",
    "heute": "Heute gibt es unzählige Stile: Shio (Salz), Miso, Tonkotsu, Tsukemen zum Dippen und vegane Brühen. Spitzenläden kochen Brühen aus mehreren Komponenten und stellen eigene Nudeln her. Der Tokioter Laden Tsuta erhielt 2015 als erstes Ramen-Restaurant einen Stern des bekanntesten Restaurantführers.",
    "echt_tipps": [
      "Brühe, Würze (Tare), Aromafett, Nudeln und Belag werden getrennt vorbereitet und erst in der Schüssel vereint",
      "Nudeln mit Kansui für den typischen Biss – nur kurz in viel sprudelndem Wasser kochen",
      "Schüssel vorwärmen und sofort essen; Schlürfen ist erwünscht",
      "Das Ei (Ajitama) 6½ Minuten gekocht und mehrere Stunden in Soja-Mirin-Sud mariniert"
    ],
    "beruehmte_versionen": [
      {"wer": "Rairaiken, Tokio", "was": "Gilt als erster Ramen-Laden für ein breites Publikum, eröffnet 1910 in Asakusa."},
      {"wer": "Tsuta, Tokio", "was": "Bekam 2015 als erstes Ramen-Restaurant einen Stern eines großen Restaurantführers."}
    ],
    "zutaten": [
      Z(1.5, "kg", "Hühnerkarkassen und Hühnerflügel"),
      Z(2.5, "l", "Wasser (für die Brühe)"),
      Z(1, "Stück", "Zwiebel"),
      Z(30, "g", "Ingwer"),
      Z(4, "Zehen", "Knoblauch"),
      Z(7, "Stück", "Lauchzwiebeln (aufgeteilt)"),
      Z(10, "g", "Kombu (getrockneter Seetang)"),
      Z(4, "Stück", "getrocknete Shiitake-Pilze"),
      Z(600, "g", "Schweinebauch ohne Schwarte"),
      Z(100, "ml", "Sojasauce"),
      Z(100, "ml", "Mirin"),
      Z(50, "ml", "Sake"),
      Z(2, "EL", "Zucker"),
      Z(4, "Stück", "Eier"),
      Z(500, "g", "frische Ramen-Nudeln"),
      Z(80, "g", "Menma (eingelegte Bambussprossen, optional)"),
      Z(1, "Blatt", "Nori, in Streifen")
    ],
    "portionen": 4,
    "schritte": [
      "Hühnerteile kalt aufsetzen, aufkochen und 5 Minuten sprudelnd kochen. Abgießen und unter kaltem Wasser abspülen – so wird die Brühe klar.",
      "Mit 2,5 l frischem Wasser, halbierter Zwiebel, Ingwerscheiben, Knoblauch und 3 Lauchzwiebeln aufsetzen und 3 Stunden knapp unter dem Siedepunkt ziehen lassen; gelegentlich abschäumen. In der letzten halben Stunde Kombu und Shiitake zugeben.",
      "Währenddessen den Schweinebauch zu einer Rolle binden, rundum anbraten und mit Sojasauce, Mirin, Sake, Zucker und 200 ml Wasser zugedeckt 2 Stunden schmoren; dabei mehrmals wenden. Fleisch abkühlen lassen, die Schmorflüssigkeit als Würze (Tare) aufheben.",
      "Eier 6½ Minuten kochen, in Eiswasser abschrecken und schälen. In 150 ml abgekühlter Schmorflüssigkeit mit 150 ml Wasser mindestens 4 Stunden, am besten über Nacht, marinieren.",
      "Brühe durch ein Sieb gießen, das obenauf schwimmende Hühnerfett abschöpfen und beiseitestellen. Brühe heiß halten und mit Salz abschmecken.",
      "Chashu in dünne Scheiben schneiden und in einer heißen Pfanne kurz anrösten. Restliche Lauchzwiebeln in feine Ringe schneiden.",
      "Schüsseln mit heißem Wasser vorwärmen. In jede Schüssel 3 EL Tare und 1 TL Hühnerfett geben und mit 400 ml kochend heißer Brühe aufgießen.",
      "Nudeln in reichlich sprudelndem Wasser nach Packungsangabe (meist 1–2 Minuten) kochen, gut abtropfen lassen und in die Brühe legen.",
      "Mit Chashu, halbiertem Ei, Menma, Lauchzwiebeln und Nori belegen und sofort servieren."
    ],
    "zeit_min": 240,
    "schwierigkeit": "anspruchsvoll",
    "quellen": [
      Q("Wikipedia (en): Ramen", "https://en.wikipedia.org/wiki/Ramen"),
      Q("Wikipedia (de): Ramen", "https://de.wikipedia.org/wiki/Ramen")
    ]
   }
  ]
 },
 {
  "land": "Nordkorea", "iso2": "KP", "kontinent": "Asien",
  "gerichte": [
   {
    "name": "Pjöngjang-Naengmyeon (kalte Buchweizennudelsuppe)",
    "original": "Phyŏngyang raengmyŏn",
    "kurz": "Eiskalte, leicht säuerliche Brühe und zarte Buchweizennudeln – ein überraschend feines, stilles Gericht, das viele erst beim zweiten Löffel ganz verstehen.",
    "herkunft": "Kalte Buchweizennudeln sind eine alte Spezialität aus dem Norden Koreas, besonders aus der Gegend um Pjöngjang; eine koreanische Chronik der Jahresbräuche von 1849 (Dongguk Sesigi) nennt sie bereits als Winterspeise. Ursprünglich aß man sie im Winter im beheizten Zimmer, mit der eiskalten Brühe von Rettich-Wasserkimchi (Dongchimi). Das 1960 eröffnete Restaurant Okryu-gwan in Pjöngjang gilt als berühmteste Adresse des Landes. Nach dem Koreakrieg brachten Geflüchtete das Gericht in den Süden, wo es bis heute als Pyeongyang-Naengmyeon in eigenen Lokalen serviert wird; es ist also ein gemeinsames Erbe, wird hier aber Nordkorea zugeordnet, wo es herkommt. Beim innerkoreanischen Gipfeltreffen im April 2018 wurden Nudeln aus dem Okryu-gwan aufgetischt, was in Seoul einen regelrechten Naengmyeon-Ansturm auslöste.",
    "urrezept": "Der Teig besteht überwiegend aus Buchweizenmehl, oft mit etwas Stärke, und wird frisch durch eine Presse direkt ins kochende Wasser gedrückt. Die Brühe mischt man aus kalter Rinderbrühe – früher teils auch Fasanenbrühe – und dem Saft von Dongchimi; sie ist klar, mild und leicht säuerlich. Obenauf liegen Rindfleischscheiben, eingelegter Rettich, Gurke, Birne und ein halbes Ei. Essig und scharfer Senf kommen erst bei Tisch dazu.",
    "heute": "In Südkorea hat sich eine Kennerszene um sehr schlichte, fast fade wirkende Brühen gebildet; daneben gibt es die scharfe Variante aus Hamhung ohne Brühe (Bibim-Naengmyeon). Heute gilt Naengmyeon vor allem als Sommergericht. Fertigpackungen haben meist eine deutlich süßere Brühe als das Original.",
    "echt_tipps": [
      "Hoher Buchweizenanteil: graue, leicht brüchige Nudeln mit nussigem Duft",
      "Brühe aus Rind und Rettich-Wasserkimchi, eiskalt, aber nicht gefroren",
      "Zurückhaltend gewürzt – Essig und Senf erst bei Tisch nach Geschmack",
      "Nudeln nach dem Kochen in eiskaltem Wasser kräftig abspülen, damit sie fest werden"
    ],
    "beruehmte_versionen": [
      {"wer": "Okryu-gwan, Pjöngjang", "was": "Großrestaurant am Taedong-Fluss und das bekannteste Naengmyeon-Lokal Nordkoreas."}
    ],
    "zutaten": [
      Z(600, "g", "Rinderbrust oder Beinscheibe"),
      Z(3, "l", "Wasser"),
      Z(1, "Stück", "Zwiebel"),
      Z(6, "Zehen", "Knoblauch"),
      Z(20, "g", "Ingwer"),
      Z(1, "EL", "helle Sojasauce"),
      Z(2, "TL", "Salz"),
      Z(300, "g", "weißer Rettich (Daikon)"),
      Z(500, "ml", "Wasser (für die Rettichlake)"),
      Z(3, "EL", "Reisessig (für die Lake)"),
      Z(2, "EL", "Zucker"),
      Z(400, "g", "Naengmyeon- oder Buchweizennudeln (Asialaden)"),
      Z(0.5, "Stück", "Salatgurke"),
      Z(0.5, "Stück", "Nashi-Birne"),
      Z(2, "Stück", "Eier"),
      Z(4, "EL", "Reisessig (bei Tisch)"),
      Z(4, "TL", "scharfer Senf (bei Tisch)")
    ],
    "portionen": 4,
    "schritte": [
      "Rindfleisch 1 Stunde in kaltem Wasser wässern. Mit 3 l frischem Wasser, Zwiebel, Knoblauch und Ingwer aufsetzen, abschäumen und 90 Minuten leise köcheln lassen.",
      "Fleisch herausnehmen und abgedeckt abkühlen lassen. Brühe durch ein feines Sieb gießen, mit Sojasauce und Salz würzen, abkühlen lassen, das erstarrte Fett abheben und die Brühe kalt stellen.",
      "Für die Rettichlake den Rettich in dünne Scheiben schneiden und mit Wasser, Essig, Zucker und 1 TL Salz mindestens 4 Stunden, besser 1–2 Tage, im Kühlschrank ziehen lassen. Ehrlich gesagt: Echtes Dongchimi gärt mehrere Wochen, die Schnellversion ahmt die Säure nur nach.",
      "Kalte Rinderbrühe und Rettichlake etwa im Verhältnis 3 : 1 mischen, abschmecken und 30 Minuten ins Gefrierfach stellen, bis sich am Rand feine Eiskristalle bilden.",
      "Eier hart kochen und halbieren. Fleisch in dünne Scheiben, Gurke und Birne in feine Streifen schneiden.",
      "Nudeln nach Packungsangabe (meist 1–3 Minuten) kochen, sofort in eiskaltem Wasser kräftig durchreiben und spülen, gut abtropfen lassen und zu Nestern drehen.",
      "Nudelnester in tiefe Schalen legen, die eiskalte Brühe angießen und mit Fleisch, Rettich, Gurke, Birne und Ei belegen. Essig und Senf extra dazu reichen."
    ],
    "zeit_min": 150,
    "schwierigkeit": "mittel",
    "quellen": [
      Q("Wikipedia (en): Naengmyeon", "https://en.wikipedia.org/wiki/Naengmyeon"),
      Q("Wikipedia (en): Okryu-gwan", "https://en.wikipedia.org/wiki/Okryu-gwan")
    ]
   }
  ]
 },
 {
  "land": "Südkorea", "iso2": "KR", "kontinent": "Asien",
  "gerichte": [
   {
    "name": "Kimchi (fermentierter Chinakohl)",
    "original": "Baechu-gimchi",
    "kurz": "Scharf, sauer, knackig und lebendig: Selbst angesetzter Kimchi schmeckt jede Woche anders und macht jede Schale Reis zum Fest.",
    "herkunft": "Milchsauer eingelegtes Gemüse ist in Korea seit vielen Jahrhunderten der wichtigste Wintervorrat. Die rote Schärfe kam erst später: Chili ist in Korea erstmals 1614 schriftlich belegt; Bücher des 17. und 18. Jahrhunderts beschreiben schon Kimchi mit Chili, allgemein durchgesetzt hat er sich darin aber erst im 19. Jahrhundert. Der heutige Chinakohl kam sogar erst Ende des 19. Jahrhunderts nach Korea – Kimchi aus ganzem Chinakohl ist also vergleichsweise jung. Das gemeinsame Einlegen im Spätherbst (Kimjang) nahm die UNESCO 2013 für Südkorea und 2015 für Nordkorea in die Liste des immateriellen Kulturerbes auf – Kimchi ist also ein Erbe beider Koreas und wird hier Südkorea zugeordnet, wo es am stärksten als Nationalgericht gilt. 2020 entbrannte außerdem ein Streit mit China, als eine internationale Norm für das chinesische Sauergemüse Paocai in chinesischen Medien als Kimchi-Norm dargestellt wurde; Südkorea wies das zurück.",
    "urrezept": "Chinakohl wird gesalzen, bis er geschmeidig ist, und dann Blatt für Blatt mit einer Paste aus koreanischen Chiliflocken (Gochugaru), Knoblauch, Ingwer, Rettich, Lauchzwiebeln, fermentierten Garnelen oder Fischsauce und etwas Klebreisbrei bestrichen. Traditionell reift er in Tontöpfen (Onggi), die im Winter in die Erde gegraben wurden.",
    "heute": "Es gibt Hunderte Sorten, etwa Rettichwürfel-Kimchi (Kkakdugi), Gurken-Kimchi oder milden weißen Kimchi ohne Chili. Viele südkoreanische Haushalte haben einen eigenen Kimchi-Kühlschrank. Kimchi steckt heute in Eintöpfen (Kimchi-jjigae), Bratreis, Pfannkuchen und Fusionsgerichten wie Tacos.",
    "echt_tipps": [
      "Grobes Meersalz und echte koreanische Chiliflocken (Gochugaru) – sie sind fruchtig und nicht zu scharf",
      "Fermentierte Garnelen (Saeujeot) oder Fischsauce für die tiefe Würze",
      "Erst 1–2 Tage bei Raumtemperatur angären, dann kühl langsam reifen lassen",
      "Immer unter die Lake drücken und nur mit sauberem Besteck herausnehmen"
    ],
    "beruehmte_versionen": [
      {"wer": "Museum Kimchikan, Seoul", "was": "Museum zur Geschichte des Kimchi mit Kursen zum Selbermachen."},
      {"wer": "Maangchi", "was": "Die koreanisch-amerikanische Videoköchin zeigt Schritt für Schritt traditionellen Chinakohl-Kimchi.", "url": "https://www.maangchi.com"}
    ],
    "zutaten": [
      Z(2, "kg", "Chinakohl (2 Köpfe)"),
      Z(150, "g", "grobes Meersalz"),
      Z(2, "EL", "Klebreismehl"),
      Z(250, "ml", "Wasser"),
      Z(1, "EL", "Zucker"),
      Z(80, "g", "Gochugaru (koreanische Chiliflocken)"),
      Z(4, "EL", "Fischsauce"),
      Z(2, "EL", "fermentierte Garnelen (Saeujeot, optional)"),
      Z(8, "Zehen", "Knoblauch"),
      Z(20, "g", "Ingwer"),
      Z(1, "Stück", "kleine Zwiebel"),
      Z(300, "g", "weißer Rettich (Daikon)"),
      Z(1, "Bund", "Lauchzwiebeln")
    ],
    "portionen": 10,
    "schritte": [
      "Kohlköpfe von unten einschneiden und längs auseinanderreißen. Kurz in Wasser tauchen und das Salz zwischen die Blätter streuen, am dicken Strunkende mehr.",
      "6–8 Stunden salzen lassen und alle 2 Stunden wenden, bis sich die dicken Blattrippen biegen lassen, ohne zu brechen.",
      "Kohl dreimal gründlich in frischem kaltem Wasser waschen und mit der Schnittfläche nach unten 1 Stunde abtropfen lassen.",
      "Klebreismehl mit dem Wasser unter Rühren zu einem dünnen Brei kochen, Zucker einrühren und abkühlen lassen.",
      "Knoblauch, Ingwer und Zwiebel fein pürieren und mit dem Brei, Gochugaru, Fischsauce und Garnelen verrühren. Rettich in Streichholzstreifen und Lauchzwiebeln in 3-cm-Stücke schneiden und untermischen. Dabei Handschuhe tragen.",
      "Die Paste Blatt für Blatt auf den Kohl streichen, die Hälften zusammenklappen und dicht in ein großes Glas oder eine Box drücken; oben etwa 3 cm Platz lassen.",
      "1–2 Tage bei Zimmertemperatur gären lassen, bis es säuerlich riecht und Bläschen aufsteigen; täglich mit einem sauberen Löffel herunterdrücken. Danach in den Kühlschrank stellen: Nach etwa einer Woche schmeckt er rund, nach drei Wochen kräftig sauer."
    ],
    "zeit_min": 510,
    "schwierigkeit": "mittel",
    "quellen": [
      Q("Wikipedia (en): Kimchi", "https://en.wikipedia.org/wiki/Kimchi"),
      Q("Wikipedia (en): Kimjang", "https://en.wikipedia.org/wiki/Kimjang"),
      Q("Wikipedia (de): Kimchi", "https://de.wikipedia.org/wiki/Kimchi")
    ]
   },
   {
    "name": "Bibimbap (gemischter Reis mit Gemüse)",
    "original": "Bibimbap",
    "kurz": "Eine bunte Schale voller Gemüse, Fleisch und Spiegelei, die man erst mit scharfer Paste vermischt – im heißen Steintopf mit knuspriger Reiskruste ein Erlebnis.",
    "herkunft": "Bibimbap bedeutet „gemischter Reis“. Als älteste Erwähnung gilt meist eine Notiz um 1590 in der Sammlung „Gijae japgi“ des Gelehrten Bak Dongnyang, wo das Gericht unter dem chinesischen Namen Hondonban auftaucht; das erste bekannte Rezept steht im anonymen Kochbuch „Siuijeonseo“ aus dem späten 19. Jahrhundert. Zur Entstehung gibt es nur Theorien: Manche verbinden es mit dem Mischen der Opferspeisen nach Ahnenriten, andere mit dem Aufbrauchen von Resten am Jahresende oder mit schnellem Essen für Bauern auf dem Feld. Bekannt sind vor allem die Versionen aus Jeonju und Jinju; die Variante im glühend heißen Steintopf (Dolsot) geht der Überlieferung nach auf ein Lokal in Jeonju zurück, das 1969 eine Steinschale einführte, damit der Reis länger warm bleibt.",
    "urrezept": "Warmer Reis wird mit einzeln zubereitetem, gewürztem Gemüse (Namul) belegt – etwa Spinat, Sojasprossen, Farnspitzen, Rettich und Pilze –, dazu kommen Rindfleisch, ein Ei und Gochujang (fermentierte Chilipaste). Jede Zutat wird getrennt gewürzt, damit die Farben und Aromen beim Mischen erhalten bleiben. In Jeonju gehören traditionell ein Reis, der in Rinderbrühe gekocht ist, und Sojasprossen dazu.",
    "heute": "Bibimbap ist in Südkorea Alltagsessen in Kantinen genauso wie im Restaurant; im Ausland ist es eines der bekanntesten koreanischen Gerichte. Es gibt Varianten mit rohem Rindfleisch (Yukhoe), mit Meeresfrüchten oder rein pflanzlich mit Tofu.",
    "echt_tipps": [
      "Jedes Gemüse einzeln blanchieren oder anbraten und separat mit Sesamöl, Salz und Knoblauch würzen",
      "Farben im Kreis anordnen: weiß, grün, gelb, rot, braun",
      "Im Steintopf den Reis mit Sesamöl auf den Boden drücken und warten, bis er hörbar knistert",
      "Gochujang-Sauce mit Sesamöl, etwas Zucker und Essig glattrühren, erst bei Tisch mischen"
    ],
    "beruehmte_versionen": [
      {"wer": "Jeonju (Stadt in Südkorea)", "was": "Gilt als Heimat des bekanntesten Bibimbap; die Stadt feiert es mit einem eigenen Fest."}
    ],
    "zutaten": [
      Z(400, "g", "Rundkornreis"),
      Z(250, "g", "Rinderhack oder dünn geschnittenes Rindfleisch"),
      Z(3, "EL", "Sojasauce (aufgeteilt)"),
      Z(1, "EL", "Zucker"),
      Z(4, "Zehen", "Knoblauch"),
      Z(200, "g", "Blattspinat"),
      Z(200, "g", "Sojabohnensprossen"),
      Z(2, "Stück", "Karotten"),
      Z(1, "Stück", "Zucchini"),
      Z(150, "g", "Shiitake-Pilze"),
      Z(4, "Stück", "Eier"),
      Z(5, "EL", "Sesamöl (aufgeteilt)"),
      Z(2, "EL", "geröstete Sesamsamen"),
      Z(3, "EL", "Gochujang (fermentierte Chilipaste)"),
      Z(1, "TL", "Reisessig"),
      Z(2, "EL", "neutrales Öl"),
      Z(1, "TL", "Salz")
    ],
    "portionen": 4,
    "schritte": [
      "Reis waschen und nach Packungsangabe garen.",
      "Rindfleisch mit 2 EL Sojasauce, 2 TL Zucker, 1 gehackten Knoblauchzehe und 1 EL Sesamöl mischen und 15 Minuten ziehen lassen.",
      "Spinat 30 Sekunden blanchieren, kalt abschrecken, ausdrücken und mit 1 TL Sesamöl, etwas Salz und Knoblauch würzen. Sojasprossen 5 Minuten zugedeckt in wenig Salzwasser garen und ebenso würzen.",
      "Karotten und Zucchini in feine Streifen, Pilze in Scheiben schneiden. Jedes Gemüse getrennt in wenig Öl 1–2 Minuten anbraten und leicht salzen; die Pilze mit 1 EL Sojasauce.",
      "Rindfleisch in einer heißen Pfanne krümelig braten, bis es leicht karamellisiert.",
      "Für die Sauce Gochujang, 1 EL Sesamöl, 1 TL Zucker, Essig und 1 EL Sesam glattrühren.",
      "Eier als Spiegeleier mit flüssigem Eigelb braten.",
      "Reis in Schalen (oder in mit Sesamöl gefettete, auf dem Herd erhitzte Steintöpfe) füllen, Gemüse und Fleisch kreisförmig daraufsetzen, das Ei in die Mitte legen und mit Sesam bestreuen.",
      "Bei Tisch Sauce nach Geschmack dazugeben und alles kräftig durchmischen."
    ],
    "zeit_min": 60,
    "schwierigkeit": "mittel",
    "quellen": [
      Q("Wikipedia (en): Bibimbap", "https://en.wikipedia.org/wiki/Bibimbap"),
      Q("Wikipedia (de): Bibimbap", "https://de.wikipedia.org/wiki/Bibimbap")
    ]
   }
  ]
 },
 {
  "land": "Taiwan", "iso2": "TW", "kontinent": "Asien",
  "gerichte": [
   {
    "name": "Rindfleisch-Nudelsuppe nach taiwanischer Art",
    "original": "Niúròu miàn",
    "kurz": "Butterweiches, rotgeschmortes Rindfleisch in würzig-dunkler Brühe mit dicken Weizennudeln – Taiwans liebste Trostsuppe.",
    "herkunft": "Rindfleisch wurde in Taiwan lange wenig gegessen, weil Rinder als Arbeitstiere galten und viele Menschen aus Dankbarkeit oder religiösen Gründen darauf verzichteten. Erst nach 1949, als mit der Regierung der Kuomintang zahlreiche Soldaten und Flüchtlinge vom Festland kamen, verbreitete sich die Suppe. Oft erzählt wird, dass Veteranen aus Sichuan in den Militärsiedlungen von Gangshan bei Kaohsiung die rot geschmorte Version mit Bohnenpaste erfanden; belegt ist das nicht. Die Stadt Taipeh veranstaltet seit 2005 ein eigenes Rindfleischnudel-Fest, und die Suppe wird häufig als heimliches Nationalgericht Taiwans bezeichnet.",
    "urrezept": "Typisch ist die rotgeschmorte Fassung (Hongshao): Rinderbeinscheibe wird mit scharfer Bohnenpaste (Doubanjiang), Sojasauce, Kandiszucker, Sternanis, Sichuanpfeffer, Ingwer und Lauchzwiebeln stundenlang geschmort. Dazu kommen dicke Weizennudeln, Pak Choi und als Würze bei Tisch eingelegter Senfkohl (Suancai).",
    "heute": "Neben der dunklen Hongshao-Brühe gibt es die klare Version (Qingdun) und Varianten mit Tomate. Spitzenläden verwenden Rindfleisch aus verschiedenen Teilstücken, Sehnen und Knochenmark. In Taipeh treten Lokale beim jährlichen Wettbewerb gegeneinander an.",
    "echt_tipps": [
      "Beinscheibe oder Wade mit Sehnen – sie wird nach 2–3 Stunden gallertartig zart",
      "Bohnenpaste und Gewürze erst in Öl anrösten, bevor die Flüssigkeit dazukommt",
      "Nudeln getrennt kochen, damit die Brühe klar und kräftig bleibt",
      "Eingelegter Senfkohl und Chiliöl bei Tisch"
    ],
    "beruehmte_versionen": [
      {"wer": "Yong Kang Beef Noodles, Taipeh", "was": "Traditionsreiches Lokal, das seit Jahrzehnten für die rotgeschmorte Sichuan-Version steht."}
    ],
    "zutaten": [
      Z(1, "kg", "Rinderbeinscheibe oder Rinderwade"),
      Z(3, "EL", "neutrales Öl"),
      Z(30, "g", "Ingwer"),
      Z(6, "Zehen", "Knoblauch"),
      Z(4, "Stück", "Lauchzwiebeln"),
      Z(2, "EL", "scharfe Bohnenpaste (Doubanjiang)"),
      Z(2, "Stück", "Tomaten"),
      Z(3, "Stück", "Sternanis"),
      Z(1, "Stück", "Zimtstange"),
      Z(1, "TL", "Sichuanpfeffer"),
      Z(2, "Blatt", "Lorbeerblätter"),
      Z(80, "ml", "Shaoxing-Reiswein"),
      Z(80, "ml", "helle Sojasauce"),
      Z(2, "EL", "dunkle Sojasauce"),
      Z(20, "g", "Kandiszucker"),
      Z(2.5, "l", "Wasser"),
      Z(500, "g", "dicke Weizennudeln"),
      Z(4, "Stück", "Pak Choi"),
      Z(100, "g", "eingelegter Senfkohl (Suancai, optional)")
    ],
    "portionen": 4,
    "schritte": [
      "Rindfleisch in 4 cm große Stücke schneiden, kalt aufsetzen, 5 Minuten sprudelnd kochen, abgießen und abspülen.",
      "Öl in einem schweren Topf erhitzen, Ingwerscheiben, Knoblauch und Lauchzwiebelstücke 2 Minuten anbraten. Bohnenpaste zugeben und 1 Minute rösten, bis das Öl rot wird.",
      "Fleisch, gewürfelte Tomaten, Sternanis, Zimt, Sichuanpfeffer und Lorbeer zugeben und kurz mitbraten. Mit Reiswein ablöschen.",
      "Beide Sojasaucen, Kandiszucker und Wasser angießen, aufkochen, abschäumen und zugedeckt bei kleiner Hitze 2,5 Stunden schmoren, bis das Fleisch weich ist.",
      "Gewürze nach Möglichkeit herausfischen und die Brühe abschmecken; sie soll kräftig, leicht süß und scharf sein.",
      "Nudeln in reichlich Wasser nach Packungsangabe kochen, Pak Choi in den letzten 1–2 Minuten mitgaren. Gut abtropfen lassen.",
      "Nudeln und Pak Choi in große Schalen geben, Fleisch daraufsetzen und mit heißer Brühe übergießen. Mit Lauchzwiebeln bestreuen und Senfkohl dazu reichen."
    ],
    "zeit_min": 180,
    "schwierigkeit": "mittel",
    "quellen": [
      Q("Wikipedia (en): Beef noodle soup", "https://en.wikipedia.org/wiki/Beef_noodle_soup"),
      Q("Wikipedia (en): Taiwanese cuisine", "https://en.wikipedia.org/wiki/Taiwanese_cuisine")
    ]
   }
  ]
 }
]

if __name__ == "__main__":
    json.dump(LAENDER, open(sys.argv[1], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
