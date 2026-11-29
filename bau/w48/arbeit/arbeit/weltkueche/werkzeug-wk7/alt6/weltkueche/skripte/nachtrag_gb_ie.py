# Schreibt daten/nachtrag_gb_ie.json: Großbritannien und Irland fehlten in allen Regionsdateien
# (Europa West/Süd und Europa Nord/Ost haben sie jeweils der anderen Datei überlassen).
# Fakten gegen Wikipedia (englisch) geprüft, 28.11.2026; Texte und Rezepte selbst formuliert.
import json, os
Z = lambda m, e, z: {"menge": m, "einheit": e, "zutat": z}
Q = lambda t, u: {"titel": t, "url": u}
daten = {"region": "Nachtrag: Großbritannien und Irland", "laender": [
 {"land": "Vereinigtes Königreich", "iso2": "GB", "kontinent": "Europa", "gerichte": [
  {"name": "Fish and Chips (Backfisch mit Pommes)", "original": "Fish and chips",
   "kurz": "Weißer Fisch in knusprigem Teig, dazu dicke Kartoffelstäbchen, Salz und Malzessig – das Imbissessen, das in Großbritannien selbst in zwei Weltkriegen nicht rationiert wurde.",
   "herkunft": "Gebratenen Fisch brachten jüdische Einwanderer mit spanischen und portugiesischen Wurzeln nach England, die vorher in den Niederlanden gelebt hatten; Charles Dickens erwähnt schon 1838 in „Oliver Twist“ ein Lager für gebratenen Fisch. Frittierte Kartoffelstäbchen verkaufte man zur selben Zeit vor allem im Norden Englands. Wer beides zuerst zusammen anbot, ist nicht sicher geklärt: Genannt werden Joseph Malin um 1860 im Londoner Stadtteil Bow und John Lees 1863 in Mossley in Lancashire. Dampftrawler in der Nordsee und die Eisenbahn brachten frischen Fisch schnell in die Industriestädte, so wurde das Gericht zum Essen der Arbeiter. In beiden Weltkriegen gehörte es zu den wenigen Speisen, die nicht rationiert wurden.",
   "urrezept": "Kabeljau oder Schellfisch wird in einen einfachen Teig aus Mehl und Wasser getaucht und in heißem Fett ausgebacken, dazu kommen dick geschnittene, im selben Fett frittierte Kartoffeln. Verkauft wurde es über die Theke, in Papier eingewickelt, gewürzt mit Salz und Malzessig.",
   "heute": "Viele Imbisse backen heute in Pflanzenöl statt in Rinderfett aus und rühren den Teig mit Bier oder Sprudelwasser an. Dazu gibt es Erbsenpüree (mushy peas), Sauce tartare oder Currysauce; das alte Zeitungspapier als Verpackung ist verschwunden. Freitags ist in vielen Orten immer noch Fischtag.",
   "echt_tipps": ["Fester weißer Fisch wie Kabeljau oder Schellfisch, dick geschnitten", "Kartoffeln zweimal frittieren: erst weich, dann knusprig", "Teig eiskalt und erst kurz vorher anrühren", "Mit Salz und Malzessig, dazu Erbsenpüree"],
   "beruehmte_versionen": [
    {"wer": "Joseph Malin, London", "was": "Eröffnete um 1860 in Bow einen der ersten Läden, die Fisch und Chips zusammen verkauften; die Vereinigung der britischen Fischbrater ehrte den Laden später als den ersten."},
    {"wer": "John Lees, Mossley", "was": "Verkaufte 1863 im Norden Englands Fisch mit Chips – der zweite große Anwärter auf den Titel."}],
   "zutaten": [Z(720, "g", "dicke Kabeljau- oder Schellfischfilets (4 Stücke)"), Z(1, "kg", "mehligkochende Kartoffeln"), Z(200, "g", "Weizenmehl, plus etwas zum Bestäuben"), Z(1, "TL", "Backpulver"), Z(300, "ml", "eiskaltes helles Bier oder Sprudelwasser"), Z(1, "TL", "Salz"), Z(2, "l", "Pflanzenöl oder Rinderfett zum Frittieren"), Z(4, "EL", "Malzessig zum Beträufeln"), Z(1, "Stk", "Zitrone")],
   "portionen": 4,
   "schritte": [
    "Kartoffeln schälen, in fingerdicke Stäbchen (etwa 1,5 cm) schneiden, 10 Minuten in kaltem Wasser wässern und gründlich trockentupfen.",
    "Das Fett in einem großen, schweren Topf oder der Fritteuse auf 140 °C erhitzen und die Kartoffeln portionsweise 6–8 Minuten blass und weich vorgaren. Auf einem Gitter abtropfen lassen.",
    "Mehl, Backpulver und Salz mischen, dann das eiskalte Bier zügig unterschlagen, bis ein glatter, dickflüssiger Teig entsteht – nicht lange rühren.",
    "Fisch trockentupfen, leicht salzen und dünn mit Mehl bestäuben, damit der Teig haftet.",
    "Das Fett auf 180 °C bringen. Die Fischstücke durch den Teig ziehen, abtropfen lassen und vom Körper weg ins Fett gleiten lassen; 5–7 Minuten goldbraun ausbacken, dabei einmal wenden.",
    "Den Fisch auf Küchenpapier abtropfen lassen und im Ofen bei 100 °C warm halten.",
    "Die Kartoffeln bei 180 °C ein zweites Mal 2–4 Minuten knusprig frittieren und salzen.",
    "Sofort mit Malzessig, Zitronenspalten und nach Wunsch Erbsenpüree servieren. Vorsicht mit heißem Fett: nie Wasser hineingeben und den Topf nicht unbeaufsichtigt lassen."],
   "zeit_min": 60, "schwierigkeit": "mittel",
   "quellen": [Q("Fish and chips – Wikipedia (englisch)", "https://en.wikipedia.org/wiki/Fish_and_chips"), Q("Fish and Chips – Wikipedia (deutsch)", "https://de.wikipedia.org/wiki/Fish_and_Chips")]},
  {"name": "Sonntagsbraten mit Yorkshire Pudding", "original": "Sunday roast (roast beef and Yorkshire pudding)",
   "kurz": "Rinderbraten aus dem Ofen, knusprige Ofenkartoffeln, Bratensoße und hoch aufgegangene Yorkshire Puddings – das Sonntagsessen britischer Familien.",
   "herkunft": "Der Sonntagsbraten entstand als großes Essen nach dem Gottesdienst, mit dem man das Fasten vor der Kirche brach. In seiner heutigen Form geht er vermutlich auf das späte 18. Jahrhundert zurück: Familien schoben den Braten vor dem Kirchgang in den Ofen, ärmere brachten ihn gegen eine kleine Gebühr zum Bäcker. Den Yorkshire Pudding backte man im Norden Englands im Fett, das vom Braten heruntertropfte; 1737 erschien ein solches Rezept als „dripping pudding“, und 1747 druckte Hannah Glasse als Erste den Namen „Yorkshire pudding“. Ursprünglich aß man ihn vorweg mit Soße, damit man danach weniger vom teuren Fleisch brauchte.",
   "urrezept": "Ein Stück Rind wird vor dem Feuer oder im Ofen gebraten; darunter steht eine Pfanne mit einfachem Teig aus Mehl, Eiern und Milch, der im heruntertropfenden Fett bäckt. Aus dem Bratensaft wird die Soße gerührt, Kartoffeln, Pastinaken und Rüben garen mit.",
   "heute": "Den Braten gibt es heute genauso oft mit Huhn, Lamm oder Schwein, dazu Gemüse der Saison; viele Pubs servieren ihn sonntags als eigenes Angebot. Die Yorkshire Puddings werden meist einzeln in Muffinformen gebacken und sind viel höher als früher – die Royal Society of Chemistry meinte 2008, ein echter müsse mindestens vier Zoll (etwa 10 cm) hoch sein.",
   "echt_tipps": ["Teig mindestens 30 Minuten ruhen lassen", "Das Fett in den Förmchen rauchend heiß, bevor der Teig hineinkommt", "Ofentür beim Backen nicht öffnen", "Soße aus dem Bratensatz rühren, nicht aus Pulver"],
   "beruehmte_versionen": [
    {"wer": "Hannah Glasse", "was": "Druckte 1747 in ihrem Kochbuch „The Art of Cookery Made Plain and Easy“ als Erste den Namen Yorkshire Pudding."}],
   "zutaten": [Z(1.5, "kg", "Rinderbraten am Stück (Hochrippe oder Roastbeef)"), Z(2, "TL", "Salz"), Z(1, "TL", "schwarzer Pfeffer, grob"), Z(1.2, "kg", "mehligkochende Kartoffeln"), Z(4, "Stk", "Möhren"), Z(3, "Stk", "Pastinaken"), Z(6, "EL", "Bratfett oder Pflanzenöl"), Z(140, "g", "Weizenmehl für die Puddings"), Z(4, "Stk", "Eier"), Z(200, "ml", "Milch"), Z(2, "EL", "Mehl für die Soße"), Z(500, "ml", "Rinderbrühe"), Z(2, "EL", "Meerrettich zum Servieren")],
   "portionen": 6,
   "schritte": [
    "Das Fleisch 1 Stunde vorher aus dem Kühlschrank nehmen und mit Salz und Pfeffer einreiben. Den Ofen auf 220 °C vorheizen.",
    "Für die Yorkshire Puddings Mehl, Eier, Milch und eine Prise Salz glatt verquirlen und mindestens 30 Minuten ruhen lassen.",
    "Kartoffeln schälen, halbieren, 8 Minuten in Salzwasser vorkochen, abgießen und im Topf kräftig schütteln, damit die Ränder aufrauen.",
    "Das Fleisch in einen Bräter legen, 20 Minuten bei 220 °C braten, dann auf 170 °C herunterschalten und je 500 g etwa 15 Minuten weiterbraten (rosa: 55–58 °C Kerntemperatur).",
    "In einer zweiten Form 4 EL Fett erhitzen, Kartoffeln, Möhren und Pastinaken darin wenden und neben dem Fleisch rösten, nach der Hälfte der Zeit wenden.",
    "Das Fleisch herausnehmen, locker abdecken und 20–30 Minuten ruhen lassen. Den Ofen auf 220 °C hochschalten, damit das Gemüse knusprig wird.",
    "In die Mulden eines Muffinblechs je etwas Fett geben und im Ofen 10 Minuten erhitzen, bis es raucht. Den Teig zügig bis zur Hälfte einfüllen und 20–25 Minuten backen, ohne die Ofentür zu öffnen.",
    "Für die Soße den Bratensatz im Bräter mit dem Mehl verrühren, 1 Minute anschwitzen, nach und nach die Brühe einrühren, 5 Minuten köcheln und durch ein Sieb gießen.",
    "Das Fleisch dünn aufschneiden und mit Gemüse, Yorkshire Puddings, Soße und Meerrettich servieren."],
   "zeit_min": 150, "schwierigkeit": "mittel",
   "quellen": [Q("Sunday roast – Wikipedia (englisch)", "https://en.wikipedia.org/wiki/Sunday_roast"), Q("Yorkshire pudding – Wikipedia (englisch)", "https://en.wikipedia.org/wiki/Yorkshire_pudding"), Q("Yorkshire Pudding – Wikipedia (deutsch)", "https://de.wikipedia.org/wiki/Yorkshire_Pudding")]}]},
 {"land": "Irland", "iso2": "IE", "kontinent": "Europa", "gerichte": [
  {"name": "Irish Stew (irischer Lammeintopf)", "original": "Irish stew (stobhach Gaelach)",
   "kurz": "Hammel- oder Lammfleisch, Kartoffeln und Zwiebeln, stundenlang leise geschmort – Irlands Nationalgericht und ein Dauerstreit, ob Karotten hineindürfen.",
   "herkunft": "In Irland kochte man über Jahrhunderte im Kessel über offenem Feuer; Backöfen gab es in den meisten Häusern nicht. Ins Fleischgericht kam meist altes Schaf: Schafe hielt man für Wolle und Milch, geschlachtet wurden die Tiere, die nichts mehr einbrachten – und die brauchten Stunden im Topf. Die Kartoffel kam etwa im 16. Jahrhundert nach Irland und wurde zur Grundlage; als „Irish stew“ ist das Gericht ungefähr seit 1800 bekannt. Bis heute streiten Puristen und Pragmatiker: Für die einen gehören nur Hammel, Kartoffeln, Zwiebeln und Wasser hinein, die anderen geben Karotten, Rüben oder Graupen dazu.",
   "urrezept": "Hammelnacken wird mit Zwiebeln und Kartoffeln in Lagen in einen Topf geschichtet, gesalzen und gepfeffert, knapp mit Wasser bedeckt und zugedeckt rund zwei Stunden leise gegart. Ein Teil der Kartoffeln zerfällt und bindet die Brühe; am Ende kommt Petersilie darüber.",
   "heute": "Meist wird zartes Lamm statt Hammel verwendet, oft auch Rind, und fast immer Karotten. Viele Pubs servieren eine mit dunklem Bier geschmorte Rindfleischfassung, die mit dem alten Eintopf wenig zu tun hat. Zum St. Patrick's Day am 17. März gehört der Eintopf fest dazu.",
   "echt_tipps": ["Hammel oder Lamm vom Nacken, mit Knochen – nicht Rind", "Einen Teil der Kartoffeln zerfallen lassen, sie binden die Brühe", "Nichts anbraten, nur leise schmoren", "Wenige Zutaten: Fleisch, Kartoffeln, Zwiebeln, Wasser, Petersilie"],
   "beruehmte_versionen": [
    {"wer": "Familie O'Brien, Grafen von Thomond", "was": "Eine ihrer Rezeptsammlungen aus dem späten 17. oder frühen 18. Jahrhundert gilt als Quelle für eines der ältesten bekannten Irish-Stew-Rezepte: Hammelnacken, Zwiebeln und Kartoffeln in Lagen, mit wenig Wasser gedämpft."}],
   "zutaten": [Z(1.2, "kg", "Lammnacken in Scheiben, mit Knochen (oder Hammel)"), Z(500, "g", "mehligkochende Kartoffeln"), Z(500, "g", "festkochende Kartoffeln"), Z(3, "Stk", "Zwiebeln"), Z(3, "Stk", "Möhren (nach Wunsch)"), Z(1, "l", "Wasser"), Z(2, "TL", "Salz"), Z(1, "TL", "schwarzer Pfeffer"), Z(2, "Zweige", "Thymian"), Z(1, "Bund", "glatte Petersilie")],
   "portionen": 4,
   "schritte": [
    "Grobes Fett vom Fleisch abschneiden und das Fleisch in große Stücke teilen, die Knochen bleiben dran.",
    "Zwiebeln in dicke Ringe schneiden, die mehligen Kartoffeln in dünne Scheiben, die festkochenden in große Stücke; Möhren nach Wunsch in dicke Scheiben.",
    "In einen schweren Topf schichten: zuerst die dünnen Kartoffelscheiben, darauf Fleisch, Zwiebeln und Möhren, jede Lage salzen und pfeffern, den Thymian dazwischenlegen.",
    "Mit kaltem Wasser aufgießen, bis alles knapp bedeckt ist, langsam aufkochen und den Schaum abschöpfen.",
    "Deckel auflegen und 1½ Stunden ganz leise köcheln lassen, nicht umrühren.",
    "Die großen Kartoffelstücke obenauf legen und weitere 30–40 Minuten garen, bis sie weich sind und das Fleisch sich vom Knochen löst.",
    "Abschmecken, gehackte Petersilie darüberstreuen und mit Brot und Butter servieren."],
   "zeit_min": 150, "schwierigkeit": "leicht",
   "quellen": [Q("Irish stew – Wikipedia (englisch)", "https://en.wikipedia.org/wiki/Irish_stew"), Q("Irish Stew – Wikipedia (deutsch)", "https://de.wikipedia.org/wiki/Irish_Stew")]},
  {"name": "Colcannon (Kartoffelpüree mit Kohl)", "original": "Colcannon (cál ceannann)",
   "kurz": "Cremiges Kartoffelpüree mit Weiß- oder Grünkohl und Frühlingszwiebeln, in der Mitte ein See aus geschmolzener Butter.",
   "herkunft": "Colcannon war über Jahrhunderte ein billiges Essen für das ganze Jahr, denn Kartoffeln und Kohl wuchsen in fast jedem irischen Garten. Der Name kommt vermutlich vom irischen „cál ceannann“, „weißköpfiger Kohl“. Der irische Historiker Patrick Weston Joyce beschrieb es als Kartoffeln, mit Butter und Milch gestampft, mit gehacktem Kohl und Kräutern. Nach altem Brauch versteckte man an Halloween einen Ring oder eine Münze darin, und das Lied „Colcannon“, zuerst 1913 aufgenommen, wird in Irland bis heute gesungen.",
   "urrezept": "Mehlige Kartoffeln werden gekocht und mit Butter und warmer Milch gestampft, dazu kommt gehackter, gegarter Kohl oder Grünkohl, manchmal Lauch oder Frühlingszwiebel. Serviert wird es mit einer Mulde, in der ein Stück Butter schmilzt.",
   "heute": "Beilage zu gekochtem Schinken, Speck oder Würstchen und am St. Patrick's Day fast Pflicht; Restaurants nehmen gern Wirsing oder Grünkohl. Eng verwandt ist Champ, ein Püree nur mit Frühlingszwiebeln.",
   "echt_tipps": ["Mehlige Kartoffeln, in der Schale gekocht und dann gepellt", "Die Milch mit den Frühlingszwiebeln aufwärmen", "Kohl kurz garen und sehr gut abtropfen lassen", "Butter in einer Mulde obenauf schmelzen lassen"],
   "beruehmte_versionen": [],
   "zutaten": [Z(1, "kg", "mehligkochende Kartoffeln"), Z(300, "g", "Weißkohl oder Grünkohl"), Z(4, "Stk", "Frühlingszwiebeln"), Z(200, "ml", "Milch"), Z(80, "g", "Butter"), Z(40, "g", "Butter zum Servieren"), Z(1, "TL", "Salz"), Z(1, "Prise", "schwarzer Pfeffer")],
   "portionen": 4,
   "schritte": [
    "Kartoffeln in der Schale in Salzwasser 20–25 Minuten weich kochen, abgießen, kurz ausdampfen lassen und pellen.",
    "Inzwischen den Kohl in feine Streifen schneiden und in wenig Salzwasser 5–8 Minuten weich garen, dann sehr gut abtropfen lassen.",
    "Frühlingszwiebeln in Ringe schneiden und in der Milch erwärmen, nicht kochen.",
    "Kartoffeln mit 80 g Butter stampfen und die warme Milch mit den Zwiebeln nach und nach einarbeiten, bis das Püree cremig ist.",
    "Den Kohl unterheben und mit Salz und Pfeffer abschmecken.",
    "In eine vorgewärmte Schüssel geben, eine Mulde hineindrücken, die restliche Butter hineinlegen und sofort servieren."],
   "zeit_min": 40, "schwierigkeit": "leicht",
   "quellen": [Q("Colcannon – Wikipedia (englisch)", "https://en.wikipedia.org/wiki/Colcannon"), Q("Colcannon – Wikipedia (deutsch)", "https://de.wikipedia.org/wiki/Colcannon")]}]}
]}
ziel = os.path.join(os.path.dirname(__file__), '..', 'daten', 'nachtrag_gb_ie.json')
with open(ziel, 'w', encoding='utf-8') as f:
    json.dump(daten, f, ensure_ascii=False, separators=(',', ':'))
print('geschrieben', os.path.abspath(ziel))
