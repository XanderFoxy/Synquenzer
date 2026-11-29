import json, sys

def Z(menge, einheit, zutat):
    return {"menge": menge, "einheit": einheit, "zutat": zutat}

def Q(titel, url):
    return {"titel": titel, "url": url}

LAENDER = [
 {
  "land": "Vietnam", "iso2": "VN", "kontinent": "Asien",
  "gerichte": [
   {
    "name": "Phở (Reisnudelsuppe mit Rindfleisch)",
    "original": "Phở bò",
    "kurz": "Eine klare, nach Sternanis und gerösteter Zwiebel duftende Brühe, in der hauchdünnes Rindfleisch erst in der Schale gart – Vietnams Frühstück, das man nie vergisst.",
    "herkunft": "Phở entstand um den Beginn des 20. Jahrhunderts in Nordvietnam, in der Gegend von Hanoi und der Provinz Nam Định, während der französischen Kolonialzeit. Woher Name und Idee stammen, ist umstritten: Manche sehen Einflüsse des französischen Pot-au-feu, andere chinesischer Rindfleisch-Nudelsuppen. Als ein Grund gilt, dass unter den Franzosen mehr Rinder geschlachtet wurden und Knochen billig zu haben waren. Nach der Teilung des Landes 1954 brachten Menschen aus dem Norden die Suppe nach Saigon, wo sie süßer und mit vielen frischen Kräutern gegessen wurde. Nach 1975 trugen vietnamesische Geflüchtete Phở in die ganze Welt.",
    "urrezept": "Die nördliche Phở bò ist eine lange gezogene, klare Rinderknochenbrühe mit gerösteter Zwiebel und Ingwer, Sternanis, Zimt, schwarzem Kardamom und Fischsauce. In der Schale liegen breite, flache Reisnudeln (Bánh phở), gegartes Rindfleisch oder hauchdünne rohe Scheiben, die in der kochenden Brühe garen, dazu Lauchzwiebeln und Koriander.",
    "heute": "Im Süden kommen bei Tisch Sojasprossen, Thai-Basilikum, Sägezahnkoriander, Limette, Chili sowie Hoisin- und Chilisauce dazu – Puristen aus Hanoi lehnen die süßen Saucen ab. Daneben gibt es Phở gà mit Huhn, gebratene Phở-Nudeln und vegetarische Brühen. Im Ausland ist Phở eines der bekanntesten asiatischen Gerichte überhaupt.",
    "echt_tipps": [
      "Zwiebeln und Ingwer vor dem Kochen über offener Flamme oder unter dem Grill schwärzen",
      "Knochen blanchieren und die Brühe nur sieden, nie sprudeln lassen – sie muss klar bleiben",
      "Gewürze trocken anrösten und erst in der letzten Stunde zugeben",
      "Rohe Rindfleischscheiben hauchdünn schneiden und mit kochend heißer Brühe übergießen"
    ],
    "beruehmte_versionen": [
      {"wer": "Phở Thìn, Hanoi", "was": "Bekanntes Lokal in der Lò-Đúc-Straße, berühmt für Phở mit kurz angebratenem Rindfleisch."},
      {"wer": "Phở Gia Truyền, Hanoi", "was": "Familienbetrieb in der Bát-Đàn-Straße, vor dem man für klassische nördliche Phở oft Schlange steht."}
    ],
    "zutaten": [
      Z(2, "kg", "Rinderknochen (Mark- und Beinknochen)"),
      Z(500, "g", "Rinderbrust"),
      Z(300, "g", "Rinderhüfte oder Filet (zum Rohgaren)"),
      Z(4, "l", "Wasser"),
      Z(2, "Stück", "Zwiebeln"),
      Z(80, "g", "Ingwer"),
      Z(5, "Stück", "Sternanis"),
      Z(1, "Stück", "Zimtstange"),
      Z(2, "Stück", "schwarze Kardamomkapseln"),
      Z(4, "Stück", "Gewürznelken"),
      Z(1, "EL", "Koriandersamen"),
      Z(1, "TL", "Fenchelsamen"),
      Z(5, "EL", "Fischsauce"),
      Z(20, "g", "Kandiszucker (oder 1 EL Zucker)"),
      Z(2, "TL", "Salz"),
      Z(500, "g", "breite Reisnudeln (Bánh phở)"),
      Z(1, "Bund", "Lauchzwiebeln"),
      Z(1, "Bund", "Koriander"),
      Z(2, "Stück", "Limetten"),
      Z(2, "Stück", "rote Chilis")
    ],
    "portionen": 4,
    "schritte": [
      "Knochen und Rinderbrust mit kaltem Wasser bedecken, aufkochen und 10 Minuten sprudelnd kochen. Abgießen, alles abspülen und den Topf säubern.",
      "Zwiebeln halbieren, Ingwer längs halbieren und über der Gasflamme oder unter dem Backofengrill rundum schwärzen. Verkohlte Stellen grob abreiben.",
      "Knochen, Brust, Zwiebeln und Ingwer mit 4 l Wasser aufsetzen, einmal aufkochen und dann 5–6 Stunden offen nur sieden lassen; regelmäßig abschäumen. Die Brust nach etwa 90 Minuten herausnehmen und in kaltes Wasser legen.",
      "Sternanis, Zimt, Kardamom, Nelken, Koriander- und Fenchelsamen in einer trockenen Pfanne rösten, bis sie duften, in ein Gewürzsäckchen füllen und in der letzten Stunde in der Brühe ziehen lassen.",
      "Brühe durch ein feines Sieb gießen, mit Fischsauce, Zucker und Salz abschmecken und sehr heiß halten.",
      "Hüfte 20 Minuten anfrieren und dann quer zur Faser hauchdünn schneiden. Die Brust in dünne Scheiben schneiden.",
      "Reisnudeln nach Packungsangabe einweichen oder kurz kochen, abspülen und in vorgewärmte Schalen verteilen.",
      "Brustscheiben und rohes Fleisch auf die Nudeln legen, Lauchzwiebeln und Koriander darüberstreuen und mit kochender Brühe übergießen. Limette und Chili dazu reichen."
    ],
    "zeit_min": 390,
    "schwierigkeit": "mittel",
    "quellen": [
      Q("Wikipedia (en): Pho", "https://en.wikipedia.org/wiki/Pho"),
      Q("Wikipedia (de): Phở", "https://de.wikipedia.org/wiki/Ph%E1%BB%9F")
    ]
   },
   {
    "name": "Bánh mì (vietnamesisches Baguette-Sandwich)",
    "original": "Bánh mì thịt",
    "kurz": "Splitternde Kruste, luftige Krume, dazu Pastete, würziges Fleisch, Essiggemüse, Koriander und Chili – ein Sandwich mit dem Geschmack zweier Kulturen.",
    "herkunft": "Das Baguette kam mit den Franzosen im 19. Jahrhundert nach Vietnam; „bánh mì“ bedeutet schlicht „Brot aus Weizen“. Lange aß man es auf französische Art mit Butter, Pastete oder Wurst. Das gefüllte Sandwich mit vietnamesischen Zutaten setzte sich in den 1950er-Jahren in Saigon durch; die 1958 eröffnete Bäckerei Hòa Mã wird oft als eine der ersten Adressen genannt. Mit vietnamesischen Auswanderern kam es nach 1975 nach Amerika, Australien und Europa, und 2011 nahm ein großes englisches Wörterbuch das Wort „banh mi“ auf.",
    "urrezept": "Grundlage ist ein kurzes, sehr luftiges Baguette mit dünner Kruste. Die klassische Füllung (Bánh mì thịt) besteht aus Leberpastete, selbst gerührter Eier-Butter-Creme oder Mayonnaise, kalter Schweinefleischwurst (Chả lụa) oder Schweinebraten, süß-sauer eingelegten Karotten und Rettich (Đồ chua), Gurke, Koriander, frischer Chili und einem Spritzer Würzsauce.",
    "heute": "Es gibt unzählige Füllungen: gegrilltes Zitronengras-Schwein, Fleischbällchen in Tomatensauce, Spiegelei, Hähnchen oder Tofu. In Hội An und Ho-Chi-Minh-Stadt haben einzelne Stände Kultstatus. Weltweit wird Bánh mì heute auch in Fusionsvarianten verkauft.",
    "echt_tipps": [
      "Leichtes, innen fast hohles Baguette mit dünner Kruste – kurz aufgebacken, damit es splittert",
      "Pastete und Mayonnaise bis in die Ecken streichen",
      "Das Essiggemüse (Đồ chua) mindestens eine Stunde vorher einlegen: süß, sauer, knackig",
      "Viel Koriander und frische Chili – nicht sparen"
    ],
    "beruehmte_versionen": [
      {"wer": "Bánh Mì Phượng, Hội An", "was": "Stand mit Kultstatus, den der Fernsehkoch und Autor Anthony Bourdain international bekannt machte."},
      {"wer": "Bánh Mì Huỳnh Hoa, Ho-Chi-Minh-Stadt", "was": "Bekannt für besonders üppig mit Pastete und Wurst gefüllte Baguettes."}
    ],
    "zutaten": [
      Z(4, "Stück", "kurze, luftige helle Baguettes (je ca. 20 cm)"),
      Z(200, "g", "Karotten"),
      Z(200, "g", "weißer Rettich (Daikon)"),
      Z(120, "ml", "Reisessig"),
      Z(120, "ml", "Wasser"),
      Z(4, "EL", "Zucker (aufgeteilt)"),
      Z(1, "TL", "Salz"),
      Z(400, "g", "Schweinenacken"),
      Z(2, "Stängel", "Zitronengras"),
      Z(2, "Zehen", "Knoblauch"),
      Z(1, "Stück", "Schalotte"),
      Z(2, "EL", "Fischsauce"),
      Z(1, "EL", "neutrales Öl"),
      Z(120, "g", "Leberpastete"),
      Z(4, "EL", "Mayonnaise"),
      Z(0.5, "Stück", "Salatgurke"),
      Z(1, "Bund", "Koriander"),
      Z(2, "Stück", "rote Chilis"),
      Z(2, "TL", "Sojasauce oder flüssige Speisewürze")
    ],
    "portionen": 4,
    "schritte": [
      "Karotten und Rettich in Streichholzstreifen schneiden, mit dem Salz verkneten, 10 Minuten ziehen lassen, abspülen und ausdrücken. Mit Essig, Wasser und 3 EL Zucker in ein Glas füllen und mindestens 1 Stunde einlegen.",
      "Vom Zitronengras nur den hellen, weichen Teil verwenden. Zitronengras, Knoblauch und Schalotte sehr fein hacken und mit Fischsauce, 1 EL Zucker und Öl verrühren.",
      "Schweinenacken in dünne Scheiben schneiden, mit der Marinade mischen und mindestens 30 Minuten ziehen lassen.",
      "Fleisch in einer sehr heißen Pfanne oder auf dem Grill portionsweise 2–3 Minuten braten, bis es an den Rändern karamellisiert.",
      "Baguettes im auf 200 °C vorgeheizten Ofen 3–4 Minuten aufbacken, bis die Kruste knistert, und seitlich aufschneiden, ohne sie zu teilen.",
      "Eine Innenseite mit Pastete, die andere mit Mayonnaise bestreichen.",
      "Fleisch, Gurkenstreifen, abgetropftes Essiggemüse, Koriander und Chili hineinfüllen, mit etwas Sojasauce beträufeln und sofort essen."
    ],
    "zeit_min": 90,
    "schwierigkeit": "leicht",
    "quellen": [
      Q("Wikipedia (en): Bánh mì", "https://en.wikipedia.org/wiki/B%C3%A1nh_m%C3%AC")
    ]
   }
  ]
 },
 {
  "land": "Thailand", "iso2": "TH", "kontinent": "Asien",
  "gerichte": [
   {
    "name": "Tom Yum Goong (scharf-saure Garnelensuppe)",
    "original": "Tom yam kung",
    "kurz": "Zitronengras, Galgant und Limettenblätter, dazu Chili und Limettensaft – eine Suppe, die zugleich scharf, sauer, salzig und duftend ist und sofort wach macht.",
    "herkunft": "Tom Yum stammt aus Zentralthailand; „tom“ heißt kochen, „yam“ steht für den scharf-sauren, gemischten Geschmack thailändischer Salate. Die Suppe verbindet einheimische Kräuter wie Zitronengras, Galgant und Kaffirlimettenblätter mit Süßwassergarnelen aus den Flüssen der Zentralebene. Wann genau sie entstand, ist nicht belegt; die heute verbreitete cremige Variante mit Chilipaste und Milch gilt als deutlich jünger als die klare Brühe und soll erst in den 1980er-Jahren aufgekommen sein. Ende 2024 nahm die UNESCO Tom Yum Kung in die Liste des immateriellen Kulturerbes der Menschheit auf.",
    "urrezept": "Die klare Fassung (Nam sai) ist eine leichte Brühe, in der Zitronengras, Galgant und Kaffirlimettenblätter ziehen; dazu kommen Garnelen, Pilze, zerdrückte kleine Chilis, Fischsauce und reichlich Limettensaft, der erst am Ende dazukommt, damit er frisch bleibt. Das orangefarbene Fett aus den Garnelenköpfen gibt Farbe und Tiefe.",
    "heute": "Sehr beliebt ist die cremige Variante (Nam khon) mit gerösteter Chilipaste (Nam Prik Pao) und Kondens- oder Kokosmilch. Tom Yum gibt es auch mit Huhn, Fisch oder gemischten Meeresfrüchten, als Nudelsuppe und als Geschmacksrichtung für Knabbereien und Instantnudeln.",
    "echt_tipps": [
      "Große Garnelen mit Kopf – das Kopffett macht die Suppe orange und aromatisch",
      "Kräuter nur zerdrücken oder grob schneiden; sie würzen, werden aber nicht mitgegessen",
      "Limettensaft erst ganz am Ende bei ausgeschaltetem Herd",
      "Sauer, salzig und scharf stehen gleich stark nebeneinander, süß nur ein Hauch"
    ],
    "beruehmte_versionen": [],
    "zutaten": [
      Z(500, "g", "große Garnelen mit Kopf und Schale"),
      Z(1, "EL", "neutrales Öl"),
      Z(1.2, "l", "Wasser"),
      Z(3, "Stängel", "Zitronengras"),
      Z(40, "g", "Galgant"),
      Z(6, "Blatt", "Kaffirlimettenblätter"),
      Z(200, "g", "Austern- oder Strohpilze"),
      Z(6, "Stück", "kleine scharfe Chilis"),
      Z(3, "EL", "Fischsauce"),
      Z(1, "TL", "Zucker"),
      Z(2, "EL", "Nam Prik Pao (geröstete Chilipaste in Öl; für die cremige Variante)"),
      Z(100, "ml", "ungesüßte Kondensmilch oder Kokosmilch (optional, für die cremige Variante)"),
      Z(4, "EL", "frischer Limettensaft"),
      Z(0.5, "Bund", "Koriander")
    ],
    "portionen": 4,
    "schritte": [
      "Garnelen bis auf das Schwanzende schälen und den Darm entfernen. Köpfe und Schalen im Öl anrösten, bis sie orange sind, mit dem Wasser aufgießen, 15 Minuten köcheln und absieben.",
      "Zitronengras in 4 cm lange Stücke schneiden und flach klopfen, Galgant in Scheiben schneiden, Limettenblätter vom Mittelnerv zupfen, Chilis andrücken.",
      "Brühe aufkochen, Zitronengras, Galgant und Limettenblätter hineingeben und 5 Minuten ziehen lassen.",
      "Pilze, Fischsauce, Zucker und – für die cremige Variante – die Chilipaste zugeben und 2 Minuten köcheln.",
      "Garnelen einlegen und 1–2 Minuten garen, bis sie gerade rosa sind. Wer mag, jetzt die Milch einrühren und nicht mehr kochen lassen.",
      "Herd ausschalten, Chilis und Limettensaft unterrühren und abschmecken: Es soll deutlich sauer, salzig und scharf sein.",
      "Mit Korianderblättern bestreut sofort servieren, am besten mit Jasminreis."
    ],
    "zeit_min": 40,
    "schwierigkeit": "leicht",
    "quellen": [
      Q("Wikipedia (en): Tom yum", "https://en.wikipedia.org/wiki/Tom_yum"),
      Q("UNESCO: Tom Yum Kung (Immaterielles Kulturerbe, 2024)", "https://ich.unesco.org/en/RL/tom-yum-kung-01879")
    ]
   },
   {
    "name": "Pad Thai (gebratene Reisnudeln)",
    "original": "Phat thai",
    "kurz": "Süß, sauer, salzig und nussig zugleich: im Wok gebratene Reisnudeln mit Tamarinde, Garnelen, Ei und Erdnüssen – Bangkoks berühmtestes Straßengericht.",
    "herkunft": "Gebratene Reisnudeln brachten chinesische Einwanderer nach Siam. Unter Premierminister Plaek Phibunsongkhram wurde das Gericht ab Ende der 1930er- und in den 1940er-Jahren als „thailändische“ Nudelpfanne gefördert – im Rahmen einer Kampagne, die das Nationalgefühl stärken und, so wird berichtet, in Zeiten knappen Reises den Verkauf von Nudeln ankurbeln sollte. Der Name Pad Thai, „thailändisch gebraten“, stammt aus dieser Zeit. Seither ist das Gericht eines der bekanntesten Aushängeschilder der thailändischen Küche.",
    "urrezept": "Schmale getrocknete Reisnudeln (Sen lek) werden mit Tamarindenpaste, Palmzucker und Fischsauce im Wok gebraten; dazu kommen Tofu, getrocknete Garnelen, eingelegter süßer Rettich, Ei, Schnittknoblauch und Sojasprossen. Serviert wird mit gerösteten Erdnüssen, Limette, Chiliflocken und rohem Gemüse wie Bananenblüte.",
    "heute": "Heute gibt es Pad Thai mit frischen Garnelen, Huhn oder vegetarisch, manche Garküchen wickeln es in ein hauchdünnes Omelett. Im Ausland wird es oft mit Ketchup oder zu viel Zucker gekocht, was mit dem Original wenig zu tun hat.",
    "echt_tipps": [
      "Die Säure kommt aus Tamarinde, nicht aus Ketchup oder Essig",
      "Nudeln nur einweichen, nicht kochen – sie garen im Wok fertig",
      "Kleine Portionen bei sehr hoher Hitze braten, damit nichts verklebt",
      "Getrocknete Garnelen und eingelegter Rettich für die typische Würze"
    ],
    "beruehmte_versionen": [
      {"wer": "Thipsamai, Bangkok", "was": "Seit Jahrzehnten bekannte Garküche, oft als Adresse für klassisches Pad Thai genannt, auch im Omelett-Mantel."}
    ],
    "zutaten": [
      Z(150, "g", "schmale Reisnudeln (3–5 mm)"),
      Z(3, "EL", "Tamarindenpaste"),
      Z(2, "EL", "Palmzucker"),
      Z(2, "EL", "Fischsauce"),
      Z(3, "EL", "neutrales Öl"),
      Z(2, "Stück", "Schalotten"),
      Z(2, "Zehen", "Knoblauch"),
      Z(80, "g", "fester Tofu"),
      Z(1, "EL", "getrocknete Garnelen"),
      Z(1, "EL", "eingelegter süßer Rettich (Chai Po), gehackt"),
      Z(150, "g", "rohe Garnelen, geschält"),
      Z(2, "Stück", "Eier"),
      Z(100, "g", "Sojasprossen"),
      Z(0.5, "Bund", "Schnittknoblauch oder Lauchzwiebeln"),
      Z(40, "g", "geröstete Erdnüsse"),
      Z(1, "Stück", "Limette"),
      Z(1, "TL", "Chiliflocken")
    ],
    "portionen": 2,
    "schritte": [
      "Nudeln 30–40 Minuten in lauwarmem Wasser einweichen, bis sie biegsam, aber noch fest sind, und abgießen.",
      "Tamarinde, Palmzucker und Fischsauce in einem kleinen Topf erwärmen, bis der Zucker gelöst ist. Die Sauce soll süß, sauer und salzig zugleich schmecken.",
      "Tofu würfeln, Schalotten und Knoblauch hacken, Schnittknoblauch in 3 cm lange Stücke schneiden, Erdnüsse grob hacken.",
      "Wok sehr heiß werden lassen, 2 EL Öl hineingeben und den Tofu goldbraun braten. Schalotten, Knoblauch, getrocknete Garnelen und Rettich 30 Sekunden mitbraten.",
      "Garnelen 1 Minute mitbraten. Nudeln mit 3 EL Wasser zugeben und wenden, bis sie weicher werden, dann die Sauce zugießen und weiterbraten, bis sie aufgesogen ist.",
      "Alles an den Rand schieben, das restliche Öl in die Mitte geben, Eier hineinschlagen, kurz stocken lassen und dann mit den Nudeln vermischen.",
      "Zwei Drittel der Sprossen und den Schnittknoblauch unterheben, 30 Sekunden schwenken und vom Herd nehmen.",
      "Mit Erdnüssen, Limettenvierteln, Chiliflocken und den restlichen rohen Sprossen servieren."
    ],
    "zeit_min": 45,
    "schwierigkeit": "mittel",
    "quellen": [
      Q("Wikipedia (en): Pad thai", "https://en.wikipedia.org/wiki/Pad_thai"),
      Q("Wikipedia (de): Pad Thai", "https://de.wikipedia.org/wiki/Pad_Thai")
    ]
   }
  ]
 },
 {
  "land": "Indonesien", "iso2": "ID", "kontinent": "Asien",
  "gerichte": [
   {
    "name": "Rendang (geschmortes Rindfleisch in Kokosmilch)",
    "original": "Rendang daging",
    "kurz": "Stundenlang in Kokosmilch und Gewürzpaste geschmort, bis das Fleisch dunkel, fast trocken und unglaublich aromatisch ist – Geduld, die man schmeckt.",
    "herkunft": "Rendang stammt von den Minangkabau in West-Sumatra und gehört dort zu Hochzeiten, Festtagen und Zeremonien. Weil das lange Schmoren Wasser entzieht, hält sich echtes Rendang ohne Kühlung lange; das passte zur Minangkabau-Tradition des Merantau, bei der junge Männer zum Arbeiten in die Fremde zogen. 2011 wählten die Leser eines großen US-Nachrichtensenders Rendang zum köstlichsten Gericht der Welt, und 2018 erklärte Indonesien es zu einem von fünf Nationalgerichten. Auch in Malaysia, Singapur und Brunei ist Rendang verbreitet und wird teils als eigenes Erbe beansprucht; 2018 sorgte die britische Kochshow MasterChef, in der ein Juror das Hühner-Rendang einer malaysischen Kandidatin als „nicht knusprig“ kritisierte, in Malaysia, Indonesien und Singapur für Empörung. Hier wird es Indonesien zugeordnet, das als Herkunftsland gilt.",
    "urrezept": "Rindfleisch wird mit frischer Kokosmilch und einer Paste aus Chili, Schalotten, Knoblauch, Ingwer, Galgant und Kurkuma sowie mit Zitronengras, Kurkumablatt, Kaffirlimettenblättern und Asam Kandis (einer getrockneten sauren Frucht) gekocht. Unter häufigem Rühren reduziert man über viele Stunden, bis die Kokosmilch Öl abgibt und das Fleisch darin fast brät. Die feuchtere Zwischenstufe heißt Kalio; erst die dunkle, trockene Endstufe ist Rendang im eigentlichen Sinn.",
    "heute": "In den Restaurants der Padang-Küche gibt es Rendang in ganz Indonesien, oft eher als Kalio mit mehr Sauce. Malaysische Versionen werden häufig mit gerösteter Kokosraspel-Paste (Kerisik) gebunden. Es gibt Rendang auch aus Huhn, Ente, Jackfrucht oder Ei, und eingemacht wird es als Reiseproviant verkauft.",
    "echt_tipps": [
      "Fleisch mit etwas Fett und Bindegewebe (Rinderwade, Brust) in großen Stücken",
      "Frische, dicke Kokosmilch – am Ende muss sie sich in Öl und dunkle Würzpaste trennen",
      "Langsam und mit viel Rühren reduzieren, mindestens 3–4 Stunden",
      "Kurkumablatt und Kaffirlimettenblätter für den typischen Duft"
    ],
    "beruehmte_versionen": [],
    "zutaten": [
      Z(1, "kg", "Rinderwade oder Rinderbrust"),
      Z(1.2, "l", "Kokosmilch"),
      Z(10, "Stück", "getrocknete rote Chilis (eingeweicht)"),
      Z(6, "Stück", "frische rote Chilis"),
      Z(10, "Stück", "Schalotten"),
      Z(6, "Zehen", "Knoblauch"),
      Z(30, "g", "Ingwer"),
      Z(40, "g", "Galgant"),
      Z(20, "g", "frische Kurkuma (oder 1 TL gemahlen)"),
      Z(3, "Stängel", "Zitronengras"),
      Z(6, "Blatt", "Kaffirlimettenblätter"),
      Z(1, "Blatt", "Kurkumablatt (optional)"),
      Z(2, "Stück", "Asam Kandis (oder 1 EL Tamarindenpaste)"),
      Z(2, "TL", "Salz"),
      Z(1, "TL", "Palmzucker (optional)")
    ],
    "portionen": 6,
    "schritte": [
      "Fleisch in etwa 5 cm große Würfel schneiden.",
      "Chilis, Schalotten, Knoblauch, Ingwer, Galgant und Kurkuma mit etwas Kokosmilch zu einer feinen Paste mixen.",
      "Kokosmilch und Paste in einen breiten, schweren Topf geben. Zitronengras flach klopfen und verknoten, mit Limettenblättern, Kurkumablatt und Asam Kandis dazugeben und unter Rühren 10 Minuten kochen.",
      "Fleisch und Salz zugeben und offen bei mittlerer Hitze köcheln lassen, dabei alle paar Minuten umrühren. Nach etwa 90 Minuten ist die Sauce dick und cremig – das ist die Kalio-Stufe.",
      "Hitze reduzieren und weiter einkochen, dabei häufig rühren. Nach 2,5–3 Stunden setzt sich Öl ab und die Paste färbt sich braun.",
      "Jetzt ständig rühren und das Fleisch im eigenen Öl braten, bis es dunkelbraun ist und die Paste fast trocken daran haftet (noch 30–60 Minuten).",
      "Abschmecken, Zitronengras und Asam Kandis entfernen. Am besten schmeckt Rendang am nächsten Tag, mit gedämpftem Reis."
    ],
    "zeit_min": 270,
    "schwierigkeit": "mittel",
    "quellen": [
      Q("Wikipedia (en): Rendang", "https://en.wikipedia.org/wiki/Rendang"),
      Q("Wikipedia (de): Rendang", "https://de.wikipedia.org/wiki/Rendang")
    ]
   },
   {
    "name": "Nasi Goreng (indonesischer Bratreis)",
    "original": "Nasi goreng",
    "kurz": "Rauchiger, süß-würziger Bratreis mit Spiegelei, Krabbenchips und Gurke – Indonesiens Frühstück, Mitternachtssnack und Seelenessen in einem.",
    "herkunft": "Nasi goreng heißt einfach „gebratener Reis“. Die Technik, gekochten Reis vom Vortag im Wok zu braten, geht vermutlich auf chinesische Einwanderer zurück; in Indonesien wurde daraus mit süßer Sojasauce (Kecap manis), Garnelenpaste (Terasi) und Chili ein eigenes Gericht. In der Kolonialzeit gelangte es in die Niederlande, wo es bis heute sehr beliebt ist. 2018 nahm das indonesische Tourismusministerium Nasi goreng in die Liste der fünf Nationalgerichte auf. Auch in Malaysia, Singapur und Brunei ist Bratreis Alltagsessen, als Nationalgericht gilt Nasi goreng aber vor allem in Indonesien.",
    "urrezept": "Kalter Reis vom Vortag wird mit einer gestampften Paste aus Schalotten, Knoblauch, Chili und gerösteter Garnelenpaste gebraten und mit Kecap manis und Salz gewürzt. Dazu kommen ein Spiegelei, Krabbenchips (Kerupuk), Gurke, Tomate, Röstzwiebeln und eingelegtes Gemüse (Acar).",
    "heute": "Es gibt unzählige Varianten: mit Huhn, Garnelen, Ziegenfleisch (Nasi goreng kambing), Sardellen oder Rindfleisch, mit Sate-Spießen oder als „Spezial“ mit allem. Straßenstände braten nachts über großer Flamme. In Europa wird oft eine milde Fertigwürzung verwendet, die vom Original weit entfernt ist.",
    "echt_tipps": [
      "Reis vom Vortag, gut gekühlt und trocken – frischer Reis wird matschig",
      "Garnelenpaste vorher rösten und mit Schalotten, Knoblauch und Chili im Mörser zerstoßen",
      "Süße Sojasauce sparsam, damit der Reis leicht karamellisiert statt zu kleben",
      "Mit Spiegelei mit knusprigem Rand, Krabbenchips und Röstzwiebeln"
    ],
    "beruehmte_versionen": [
      {"wer": "Nasi Goreng Kambing Kebon Sirih, Jakarta", "was": "Seit Jahrzehnten bekannter Stand für Bratreis mit Ziegenfleisch."}
    ],
    "zutaten": [
      Z(800, "g", "gekochter Jasminreis vom Vortag (aus ca. 300 g Rohreis)"),
      Z(6, "Stück", "Schalotten"),
      Z(3, "Zehen", "Knoblauch"),
      Z(3, "Stück", "rote Chilis"),
      Z(1, "TL", "Garnelenpaste (Terasi)"),
      Z(3, "EL", "neutrales Öl"),
      Z(250, "g", "Hähnchenbrust oder geschälte Garnelen"),
      Z(3, "EL", "Kecap manis (süße Sojasauce)"),
      Z(1, "EL", "helle Sojasauce"),
      Z(0.5, "TL", "Salz"),
      Z(4, "Stück", "Eier"),
      Z(1, "Stück", "Salatgurke"),
      Z(2, "Stück", "Tomaten"),
      Z(4, "EL", "Röstzwiebeln"),
      Z(50, "g", "Krabbenchips (Kerupuk)")
    ],
    "portionen": 4,
    "schritte": [
      "Garnelenpaste in einer trockenen Pfanne 1–2 Minuten rösten, bis sie duftet.",
      "Schalotten, Knoblauch und Chilis grob hacken und mit der Garnelenpaste im Mörser oder Mixer zu einer groben Paste verarbeiten.",
      "Wok sehr heiß werden lassen, 2 EL Öl hineingeben und die Paste 2 Minuten braten, bis sie duftet und dunkler wird.",
      "Hähnchen in kleinen Stücken zugeben und 3–4 Minuten braten, bis es gar ist.",
      "Reis zugeben, Klumpen mit dem Pfannenwender lösen und 3–4 Minuten bei hoher Hitze wenden, bis jedes Korn mit Paste überzogen und heiß ist.",
      "Kecap manis, Sojasauce und Salz zugeben und 1–2 Minuten weiterbraten, bis der Reis leicht karamellisiert.",
      "In einer zweiten Pfanne im restlichen Öl Spiegeleier mit knusprigem Rand braten. Krabbenchips nach Packungsangabe frittieren.",
      "Reis anrichten, je ein Ei daraufsetzen und mit Gurken- und Tomatenscheiben, Röstzwiebeln und Krabbenchips servieren."
    ],
    "zeit_min": 35,
    "schwierigkeit": "leicht",
    "quellen": [
      Q("Wikipedia (en): Nasi goreng", "https://en.wikipedia.org/wiki/Nasi_goreng"),
      Q("Wikipedia (de): Nasi Goreng", "https://de.wikipedia.org/wiki/Nasi_Goreng")
    ]
   }
  ]
 },
 {
  "land": "Philippinen", "iso2": "PH", "kontinent": "Asien",
  "gerichte": [
   {
    "name": "Adobo (in Essig und Sojasauce geschmortes Huhn und Schwein)",
    "original": "Adobong manok at baboy",
    "kurz": "Säuerlich, salzig, knoblauchig und tief würzig: Das Schmorgericht in Essig ist so einfach wie genial und schmeckt am zweiten Tag noch besser.",
    "herkunft": "Schon vor der spanischen Kolonialzeit garten die Menschen auf den Philippinen Fleisch und Fisch in Essig und Salz, um es im tropischen Klima haltbar zu machen. Die Spanier nannten diese Zubereitung nach ihrer eigenen Marinade „adobo“; der Name ist bereits in einem Tagalog-Wörterbuch des Franziskaners Pedro de San Buenaventura von 1613 belegt. Die Sojasauce kam vermutlich über chinesische Händler dazu. Adobo gilt heute als inoffizielles Nationalgericht der Philippinen, und jede Familie schwört auf ihre eigene Version. Das spanische und lateinamerikanische Adobo ist trotz gleichen Namens etwas anderes, meist eine Würzmarinade mit Paprika oder Chili.",
    "urrezept": "Huhn, Schwein oder beides wird in Essig – traditionell aus Zuckerrohr, Kokossaft oder Palmsaft –, Knoblauch, ganzem schwarzem Pfeffer und Lorbeer geschmort. Die älteste Form kommt ohne Sojasauce aus und wird nur mit Salz gewürzt (Adobong puti, „weißes Adobo“). Zum Schluss wird das Fleisch oft im eigenen Fett angebraten, bis es karamellisiert.",
    "heute": "Es gibt Adobo mit Kokosmilch (Adobo sa gata), mit Kurkuma (Adobong dilaw), mit Tintenfisch und Tinte (Adobong pusit) oder vegetarisch mit Wasserspinat (Adobong kangkong). In der philippinischen Diaspora ist Adobo das Gericht, das am stärksten für Zuhause steht.",
    "echt_tipps": [
      "Philippinischer Zuckerrohr- oder Kokosessig – milder als Branntweinessig",
      "Nach dem Aufgießen den Essig einige Minuten offen kochen lassen, ohne zu rühren, damit die scharfe Säure verfliegt",
      "Viel Knoblauch und ganzer schwarzer Pfeffer",
      "Zum Schluss das Fleisch in der eingekochten Sauce oder im eigenen Fett anbraten"
    ],
    "beruehmte_versionen": [],
    "zutaten": [
      Z(600, "g", "Hähnchenschenkel mit Knochen"),
      Z(400, "g", "Schweinebauch"),
      Z(120, "ml", "Zuckerrohr- oder Kokosessig (ersatzweise milder Reisessig)"),
      Z(80, "ml", "Sojasauce"),
      Z(12, "Zehen", "Knoblauch"),
      Z(4, "Blatt", "Lorbeerblätter"),
      Z(1, "TL", "schwarze Pfefferkörner"),
      Z(250, "ml", "Wasser"),
      Z(1, "TL", "brauner Zucker (optional)"),
      Z(1, "EL", "neutrales Öl")
    ],
    "portionen": 4,
    "schritte": [
      "Schweinebauch in 4 cm große Würfel schneiden, große Hähnchenschenkel halbieren. Knoblauch schälen und andrücken.",
      "Fleisch mit Sojasauce, der Hälfte des Knoblauchs und den Pfefferkörnern mischen und 30 Minuten marinieren.",
      "Öl in einem schweren Topf erhitzen und den restlichen Knoblauch goldgelb braten. Fleisch ohne Marinade zugeben und rundum anbraten.",
      "Marinade, Wasser und Lorbeer zugeben, dann den Essig angießen und nicht umrühren. Aufkochen und 5 Minuten offen kochen lassen.",
      "Deckel auflegen und alles bei kleiner Hitze etwa 40 Minuten schmoren, bis das Schweinefleisch weich ist.",
      "Deckel abnehmen und die Sauce bei mittlerer Hitze auf etwa ein Drittel einkochen; nach Geschmack mit Zucker abrunden.",
      "Wer es knusprig mag, nimmt das Fleisch heraus, brät es in einer Pfanne im ausgetretenen Fett an und gibt es zurück in die Sauce.",
      "Mit viel gedämpftem Reis servieren."
    ],
    "zeit_min": 90,
    "schwierigkeit": "leicht",
    "quellen": [
      Q("Wikipedia (en): Philippine adobo", "https://en.wikipedia.org/wiki/Philippine_adobo"),
      Q("Wikipedia (en): Philippine cuisine", "https://en.wikipedia.org/wiki/Philippine_cuisine")
    ]
   }
  ]
 },
 {
  "land": "Malaysia", "iso2": "MY", "kontinent": "Asien",
  "gerichte": [
   {
    "name": "Nasi Lemak (Kokosreis mit Sambal)",
    "original": "Nasi lemak",
    "kurz": "Duftender Kokosreis mit feurig-süßem Sambal, knusprigen Sardellen, Erdnüssen, Ei und Gurke – Malaysias Frühstück im Bananenblatt.",
    "herkunft": "Nasi lemak, wörtlich „reichhaltiger“ oder „fetter Reis“, stammt aus der malaiischen Küche der Malaiischen Halbinsel. Schon 1875 taucht der Name in einem französisch-malaiischen Wörterbuch des Missionars Pierre Favre auf; 1909 erwähnt ihn der britische Kolonialbeamte Richard Winstedt in einem Buch über das malaiische Alltagsleben. Traditionell wurde es morgens gegessen und in Bananenblätter gewickelt verkauft (Nasi lemak bungkus). Malaysia betrachtet es als Nationalgericht; auch in Singapur, Brunei, Südthailand und auf den indonesischen Riau-Inseln ist es verbreitet, gilt aber vor allem als malaysisch.",
    "urrezept": "Reis wird in Kokosmilch mit Pandanblättern, oft auch etwas Ingwer oder Zitronengras, gegart. Dazu gehört ein Sambal aus getrockneten Chilis, Schalotten, Knoblauch, Garnelenpaste und Tamarinde, der lange eingekocht wird, bis er dunkelrot und leicht süß ist. Klassische Beilagen sind frittierte kleine Sardellen (Ikan bilis), geröstete Erdnüsse, ein hart gekochtes oder gebratenes Ei und Gurkenscheiben.",
    "heute": "Heute gibt es Nasi lemak rund um die Uhr, oft mit gebratenem Huhn (Ayam goreng), Rendang, Tintenfisch-Sambal oder Herzmuscheln. Man bekommt es im Bananenblatt-Päckchen am Straßenrand genauso wie in schicken Cafés und sogar als Geschmacksrichtung für Kuchen und Eis.",
    "echt_tipps": [
      "Reis mit Kokosmilch und Pandan gegart, sodass er duftet und die Körner einzeln bleiben",
      "Sambal lange in Öl einkochen, bis sich das Öl rot absetzt",
      "Sardellen und Erdnüsse frisch und knusprig frittiert",
      "Im Bananenblatt serviert, das zusätzlich Aroma gibt"
    ],
    "beruehmte_versionen": [
      {"wer": "Nasi Lemak Antarabangsa, Kuala Lumpur", "was": "Bekannter Stand im Viertel Kampung Baru, oft mit langer Schlange."},
      {"wer": "Village Park Restaurant, Petaling Jaya", "was": "Berühmt für Nasi lemak mit knusprig gebratenem Huhn."}
    ],
    "zutaten": [
      Z(400, "g", "Jasminreis"),
      Z(400, "ml", "Kokosmilch"),
      Z(200, "ml", "Wasser"),
      Z(4, "Blatt", "Pandanblätter, verknotet"),
      Z(15, "g", "Ingwer, in Scheiben"),
      Z(1.5, "TL", "Salz (aufgeteilt)"),
      Z(20, "Stück", "getrocknete Chilis"),
      Z(6, "Stück", "Schalotten"),
      Z(4, "Zehen", "Knoblauch"),
      Z(1, "TL", "Garnelenpaste (Belacan)"),
      Z(100, "ml", "neutrales Öl (für den Sambal)"),
      Z(1, "Stück", "große Zwiebel"),
      Z(2, "EL", "Tamarindenpaste"),
      Z(3, "EL", "Zucker"),
      Z(100, "g", "getrocknete kleine Sardellen (Ikan bilis)"),
      Z(100, "g", "rohe Erdnüsse mit Haut"),
      Z(300, "ml", "Öl zum Frittieren"),
      Z(4, "Stück", "Eier"),
      Z(1, "Stück", "Salatgurke")
    ],
    "portionen": 4,
    "schritte": [
      "Getrocknete Chilis entkernen und 30 Minuten in heißem Wasser einweichen.",
      "Reis waschen und mit Kokosmilch, Wasser, Pandan, Ingwer und 1 TL Salz aufkochen. Zugedeckt bei kleinster Hitze 15 Minuten garen und 10 Minuten ruhen lassen, dann locker auflockern.",
      "Abgetropfte Chilis, Schalotten, Knoblauch und Garnelenpaste mit wenig Wasser fein pürieren.",
      "Die Paste im Öl bei mittlerer Hitze 20–25 Minuten unter Rühren braten, bis sie dunkelrot ist und sich das Öl absetzt. Zwiebelringe, Tamarinde, Zucker und ½ TL Salz zugeben und 5 Minuten köcheln, bis der Sambal süß-scharf und dick ist.",
      "Sardellen abspülen, trocken tupfen und im heißen Frittieröl goldbraun frittieren. Erdnüsse im selben Öl bei mittlerer Hitze knusprig frittieren. Beides auf Küchenpapier abtropfen lassen; nach Wunsch eine Handvoll Sardellen in den Sambal rühren.",
      "Eier 9 Minuten hart kochen oder als Spiegeleier braten. Gurke in Scheiben schneiden.",
      "Reis auf ein Stück Bananenblatt oder einen Teller geben und mit Sambal, Sardellen, Erdnüssen, Ei und Gurke anrichten."
    ],
    "zeit_min": 75,
    "schwierigkeit": "mittel",
    "quellen": [
      Q("Wikipedia (en): Nasi lemak", "https://en.wikipedia.org/wiki/Nasi_lemak")
    ]
   }
  ]
 },
 {
  "land": "Singapur", "iso2": "SG", "kontinent": "Asien",
  "gerichte": [
   {
    "name": "Hainan-Hühnerreis (pochiertes Huhn mit Brühreis)",
    "original": "Hǎinán jīfàn",
    "kurz": "Seidig zartes, sanft pochiertes Huhn, Reis, der nach Hühnerfett, Knoblauch und Pandan duftet, und eine frische Chilisauce – schlicht, aber unwiderstehlich.",
    "herkunft": "Das Gericht geht auf Auswanderer von der chinesischen Insel Hainan zurück, die ihre Art, Huhn zu garen – bekannt aus der Gegend von Wenchang –, nach Südostasien mitbrachten. In Singapur entwickelte sich daraus in der ersten Hälfte des 20. Jahrhunderts der Hühnerreis, wie man ihn heute kennt; als früher Verkäufer wird oft der Straßenhändler Wong Yi Guan genannt. Heute gilt das Gericht als eines der Nationalgerichte Singapurs und gehört zur Hawker-Kultur der Garküchen, die die UNESCO 2020 in die Liste des immateriellen Kulturerbes aufnahm. Auch Malaysia beansprucht den Hühnerreis als eigenes Gericht, 2009 kam es darüber zu einem öffentlichen Streit; hier wird er Singapur zugeordnet, wo er am stärksten als Nationalgericht gilt.",
    "urrezept": "Ein ganzes Huhn wird knapp unter dem Siedepunkt pochiert und danach in Eiswasser getaucht, damit die Haut straff und leicht gallertig wird. Im Fett und in der Brühe des Huhns gart der Reis mit Knoblauch, Ingwer, Schalotten und Pandan. Dazu gibt es eine Chilisauce mit Knoblauch, Ingwer und Kalamansi-Limette, dunkle süße Sojasauce, Gurke und eine Schale Brühe.",
    "heute": "Neben dem weißen, pochierten Huhn wird oft auch geröstetes Huhn angeboten. Garküchen, Restaurants und Hotels wetteifern um das zarteste Huhn; in Malaysia gibt es Varianten mit Reisbällchen, etwa in Malakka.",
    "echt_tipps": [
      "Huhn nur ziehen lassen, nie sprudelnd kochen, und danach sofort in Eiswasser",
      "Reis vorher in Hühnerfett mit Knoblauch und Schalotten anrösten",
      "Chilisauce frisch gemixt, mit Ingwer, Knoblauch, Limettensaft und einem Schuss Brühe",
      "Das Huhn lauwarm oder zimmerwarm servieren, nicht heiß"
    ],
    "beruehmte_versionen": [
      {"wer": "Tian Tian Hainanese Chicken Rice, Maxwell Food Centre, Singapur", "was": "Garküchenstand mit Kultstatus, den unter anderem Anthony Bourdain lobte."}
    ],
    "zutaten": [
      Z(1, "Stück", "ganzes Huhn (ca. 1,6 kg)"),
      Z(1, "EL", "grobes Salz zum Abreiben"),
      Z(70, "g", "Ingwer (aufgeteilt)"),
      Z(4, "Stück", "Lauchzwiebeln"),
      Z(4, "l", "Wasser"),
      Z(400, "g", "Jasminreis"),
      Z(2, "EL", "Hühnerfett (vom Huhn abgeschnitten) oder neutrales Öl"),
      Z(8, "Zehen", "Knoblauch (aufgeteilt)"),
      Z(2, "Stück", "Schalotten"),
      Z(2, "Blatt", "Pandanblätter, verknotet"),
      Z(1.5, "TL", "Salz (aufgeteilt)"),
      Z(6, "Stück", "rote Chilis"),
      Z(3, "EL", "Limetten- oder Kalamansisaft"),
      Z(1, "TL", "Zucker"),
      Z(3, "EL", "dunkle süße Sojasauce"),
      Z(1, "TL", "Sesamöl"),
      Z(1, "Stück", "Salatgurke"),
      Z(0.5, "Bund", "Koriander")
    ],
    "portionen": 4,
    "schritte": [
      "Huhn mit grobem Salz abreiben und abspülen. Fettstücke an der Öffnung abschneiden und beiseitelegen. 50 g Ingwer in Scheiben und die Lauchzwiebeln in die Bauchhöhle stecken.",
      "Wasser in einem großen Topf aufkochen. Huhn an den Keulen halten, dreimal kurz ein- und austauchen und dann ganz hineinlegen. Sobald es wieder siedet, die Hitze auf kleinste Stufe stellen und das Huhn zugedeckt 40–45 Minuten knapp unter dem Siedepunkt ziehen lassen, bis die Keule am Knochen mindestens 75 °C erreicht.",
      "Huhn 10 Minuten in Eiswasser legen, abtropfen lassen und dünn mit Sesamöl bestreichen. Die Brühe aufheben.",
      "Reis waschen und abtropfen lassen. Hühnerfett langsam auslassen, 4 gehackte Knoblauchzehen und die Schalotten darin goldgelb anschwitzen und den Reis 2 Minuten mitrösten.",
      "Reis mit 600 ml Hühnerbrühe, Pandan und 1 TL Salz aufkochen, zugedeckt 15 Minuten bei kleinster Hitze garen und 10 Minuten ruhen lassen.",
      "Für die Chilisauce Chilis, 4 Knoblauchzehen, 20 g Ingwer, Limettensaft, Zucker, ½ TL Salz und 3 EL Brühe fein mixen und abschmecken.",
      "Huhn in Stücke schneiden, auf Gurkenscheiben legen und mit Koriander bestreuen.",
      "Mit Reis, Chilisauce, dunkler Sojasauce und einer Schale heißer Brühe mit Lauchzwiebelringen servieren."
    ],
    "zeit_min": 100,
    "schwierigkeit": "mittel",
    "quellen": [
      Q("Wikipedia (en): Hainanese chicken rice", "https://en.wikipedia.org/wiki/Hainanese_chicken_rice"),
      Q("Wikipedia (en): Singaporean cuisine", "https://en.wikipedia.org/wiki/Singaporean_cuisine")
    ]
   },
   {
    "name": "Chili-Krabbe (Krabbe in scharf-süßer Tomatensauce)",
    "original": "Chilli crab (Làjiāo pángxiè)",
    "kurz": "Ganze Krabbe in einer dicken, süß-scharfen Sauce mit Eierfäden, die man mit frittierten Brötchen bis zum letzten Tropfen auftunkt – herrlich unordentlich.",
    "herkunft": "Die Chili-Krabbe gilt als Erfindung der Singapurerin Cher Yam Tian, die in den 1950er-Jahren mit ihrem Mann Lim Choon Ngee Krabben in Chili-Tomaten-Sauce ausprobierte und sie ab 1956 von einem Schiebekarren am Kallang-Fluss verkaufte; 1963 eröffnete das Paar das Restaurant Palm Beach. In den 1960er-Jahren soll der Koch Hooi Kok Wai die heute typische Version mit Sambal und verquirltem Ei geprägt haben. Seither ist das Gericht neben dem Hühnerreis eines der bekanntesten Aushängeschilder Singapurs. Ähnliche Krabbengerichte gibt es auch in Malaysia, die Singapurer Version ist aber die berühmteste.",
    "urrezept": "Schlammkrabben werden in Stücke geteilt, kurz frittiert oder angebraten und dann in einer Sauce aus Chili, Knoblauch, Ingwer, Tomaten- und Chilisauce, Zucker und Essig geschmort. Zum Schluss bindet man die Sauce mit Stärke und zieht verquirltes Ei zu seidigen Fäden hinein. Dazu gibt es frittierte oder gedämpfte Hefebrötchen (Mantou).",
    "heute": "Ebenso beliebt ist inzwischen die Pfeffer-Krabbe mit schwarzem Pfeffer. Viele Fischrestaurants in Singapur bieten eigene Varianten mit mehr Sambal, Salzei- oder Buttersauce an. Wegen der hohen Preise für Schlammkrabben gilt das Gericht heute eher als Festessen.",
    "echt_tipps": [
      "Ganz frische Schlammkrabbe – die Scheren vorher anknacken, damit die Sauce eindringt",
      "Würzpaste aus frischer Chili, Knoblauch, Schalotten und Garnelenpaste, nicht nur Flaschensauce",
      "Das Ei erst zum Schluss bei kleiner Hitze in Fäden einrühren",
      "Frittierte Mantou zum Auftunken sind Pflicht"
    ],
    "beruehmte_versionen": [
      {"wer": "Cher Yam Tian und Lim Choon Ngee", "was": "Gelten als Erfinder; nach dem Verkauf vom Schiebekarren ab 1956 eröffneten sie 1963 das Restaurant Palm Beach."},
      {"wer": "Hooi Kok Wai", "was": "Der Koch soll in den 1960er-Jahren die Version mit Sambal und Ei geprägt haben."}
    ],
    "zutaten": [
      Z(2, "Stück", "Schlammkrabben (je ca. 800 g, lebend frisch oder vom Händler vorbereitet)"),
      Z(3, "EL", "neutrales Öl"),
      Z(6, "Stück", "rote Chilis"),
      Z(6, "Zehen", "Knoblauch"),
      Z(4, "Stück", "Schalotten"),
      Z(30, "g", "Ingwer"),
      Z(1, "TL", "Garnelenpaste (Belacan)"),
      Z(100, "ml", "Tomatenketchup"),
      Z(3, "EL", "süße Chilisauce"),
      Z(2, "EL", "Zucker"),
      Z(1, "EL", "Reisessig"),
      Z(1, "TL", "Salz"),
      Z(300, "ml", "Wasser oder Hühnerbrühe"),
      Z(1, "EL", "Speisestärke"),
      Z(2, "Stück", "Eier"),
      Z(2, "Stück", "Lauchzwiebeln"),
      Z(0.5, "Bund", "Koriander"),
      Z(8, "Stück", "Mantou (chinesische Hefebrötchen, tiefgekühlt)"),
      Z(500, "ml", "Öl zum Frittieren")
    ],
    "portionen": 4,
    "schritte": [
      "Krabben tierschutzgerecht töten oder vom Fischhändler vorbereiten lassen. Panzer abheben, Kiemen entfernen, den Körper vierteln und die Scheren mit dem Messerrücken anknacken.",
      "Chilis, Knoblauch, Schalotten, Ingwer und Garnelenpaste mit 2 EL Wasser zu einer feinen Paste mixen.",
      "Öl im Wok erhitzen und die Krabbenstücke portionsweise 3–4 Minuten braten, bis die Schalen rot sind. Herausnehmen.",
      "Die Paste im verbliebenen Öl 3–4 Minuten braten, bis sie duftet und etwas dunkler wird.",
      "Ketchup, Chilisauce, Zucker, Essig, Salz und Wasser zugeben und aufkochen. Krabben zurück in den Wok geben und zugedeckt 8–10 Minuten schmoren, dabei einmal wenden.",
      "Stärke mit 2 EL Wasser verrühren und einrühren, bis die Sauce dick und glänzend ist. Hitze reduzieren, die verquirlten Eier in dünnem Strahl hineingießen und sanft rühren, bis sich Fäden bilden.",
      "Mantou im heißen Öl goldbraun frittieren oder nach Packungsangabe dämpfen.",
      "Krabbe mit der Sauce anrichten, mit Lauchzwiebeln und Koriander bestreuen und mit den Mantou servieren. Krabbenzange und viele Servietten bereitlegen."
    ],
    "zeit_min": 60,
    "schwierigkeit": "mittel",
    "quellen": [
      Q("Wikipedia (en): Chilli crab", "https://en.wikipedia.org/wiki/Chilli_crab"),
      Q("Wikipedia (en): Singaporean cuisine", "https://en.wikipedia.org/wiki/Singaporean_cuisine")
    ]
   }
  ]
 }
]

if __name__ == "__main__":
    json.dump(LAENDER, open(sys.argv[1], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
