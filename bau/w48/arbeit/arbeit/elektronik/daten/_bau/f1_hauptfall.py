# Baustein f1: Hauptfall – Arranger-Keyboard der 90er, großes Display durch Stoß zerbrochen
# Oberflächentexte ohne Marken-/Produktnamen; Modellnamen nur in "suchbegriffe".
# status-Werte siehe meta.status in f9.
import json, os

def F(text, status, quellen=(), **kw):
    d = {"text": text, "status": status, "quellen": list(quellen)}
    d.update(kw)
    return d

FALL = {
 "id": "arranger-display-bruch",
 "umfang": "ausfuehrlich",
 "titel": "Arranger-Keyboard der 90er: großes Display durch Stoß zerbrochen",
 "kurz": "Ein Stiel ist durch das große Grafik-Display gestoßen. Das Gerät ist von 1997, Ersatzteile sind rar. Der Weg: sicher öffnen, Schaden genau einordnen, Typnummer finden, Ersatz suchen, einbauen, testen.",
 "geraet": {
  "art": "Arranger-Keyboard mit Begleitautomatik, 61 Tasten, Sampling, Diskettenlaufwerk",
  "zeit": "späte 90er",
  "suchbegriffe": {
   "_hinweis": "Nur für Suche und Teilebestellung, nicht als Oberflächentext anzeigen.",
   "modell": "Yamaha PSR-8000",
   "vorgaenger": "Yamaha PSR-7000",
   "nachfolger": "Yamaha PSR-9000",
   "teile": ["WK480900", "EDMMUG2BNF", "WQ352000", "VF83410R"],
   "emulator": ["Gotek SFR1M44-U100K", "FlashFloppy", "N-Drive 1000"]
  },
  "baujahr": F("1997. Zwei Geräte-Datenbanken nennen 1997, eine Fan-Seite datiert das Gerät auf 1998.", "belegt-widerspruechlich", ["sp-psr8000", "poly-psr8000", "fan-psr8000"], wert="1997"),
  "eckdaten": [
   F("61 Tasten, 64 Stimmen gleichzeitig.", "belegt", ["sp-psr8000", "poly-psr8000"]),
   F("Weiterentwicklung des Vorgängers von 1995; gleiches Gehäuse, gleiche Farbgebung, laut Fan-Seite auch der gleiche Bildschirm. Neu: mehr Taster am Bedienfeld, eingebaute Hochtöner, mehr Anschlüsse hinten, ein Klangchip statt zwei.", "teilweise", ["fan-psr8000", "fan-psr7000", "sp-psr7000"]),
   F("Diskettenlaufwerk 3,5 Zoll für 2DD- und 2HD-Disketten.", "belegt", ["om-psr8000-fdd"]),
   F("Optional eine interne 2,5-Zoll-IDE-Festplatte (ab 815 MB, davon höchstens etwa 780 MB nutzbar).", "belegt", ["om-psr8000-fdd"], hinweis="Angabe aus Handbuch-Auszug im Suchergebnis; Seite nicht geprüft."),
   F("Sampling-Speicher 1 MB, erweiterbar bis 33 MB.", "belegt", ["om-psr8000-fdd"], hinweis="Angabe aus Handbuch-Auszug im Suchergebnis; Seite nicht geprüft."),
   F("Speicherpufferung über vier Babyzellen (1,5 V, Größe C / LR14) im Bodenfach.", "belegt", ["om-psr8000-batt"]),
   F("Der Nachfolger ist laut Hersteller das letzte Gerät der Reihe unter dem alten Reihennamen; für ihn wird ein anderes Display-Ersatzteil geführt.", "belegt", ["ym-ir-9000", "fc-wq352000"])
  ]
 },
 "schadensbild": {
  "text": "Ein Besenstiel hat das große Display durchstoßen. Möglich sind Schäden an der Abdeckung, an der vorderen Folie, am Glas des LCD, am Folienleiter und an der Platine dahinter sowie an den Tastern und Drehreglern rund um das Display.",
  "erste_hilfe": [
   "Nicht weiter einschalten, solange lose Splitter im Gehäuse sein können.",
   "Splitter nur mit Handschuhen anfassen, kleine Reste mit Klebeband aufnehmen.",
   "Gerät nicht kippen, damit keine Splitter tiefer ins Gehäuse rutschen."
  ]
 },
 "display": {
  "aufloesung": F("320 x 240 Punkte; das Handbuch schreibt 240 x 320 Punkte (gleiche Zahl, andere Lesart).", "belegt", ["sp-psr8000", "om-psr8000-spec"]),
  "art": F("Großes Grafik-LCD mit Hintergrundlicht, Kontrastregler am Bedienfeld.", "belegt", ["om-psr8000-mo", "sp-psr8000"]),
  "farbe": F("Wahrscheinlich einfarbig (bei Geräten dieser Zeit üblich), für dieses Modell aber nicht ausdrücklich belegt.", "unbelegt-typisch", []),
  "bedienelemente": F("Zehn Display-Taster (A bis J, je fünf links und rechts) und acht Drehregler unter dem Display. Sie können beim Stoß mitbeschädigt sein.", "belegt", ["om-psr8000-mo"]),
  "groesse": F("Diagonale und Einbaumaße nicht gefunden. Selbst messen: sichtbare Fläche, Außenmaß des Moduls, Lage der Schraublöcher.", "offen", []),
  "controller": F("Nicht belegt, ob das Modul einen eigenen Controller hat oder direkt von der Hauptplatine angesteuert wird. Das entscheidet, ob ein heutiges Modul passen kann.", "offen", ["eda-lcd", "vishay-320240", "dm-lcd320240"],
     erkennen=["Typnummer auf dem Aufkleber oder Aufdruck auf der Modulrückseite abschreiben und danach suchen.",
               "Beschriftung am Stecker lesen: Signale wie FLM, CL1, CL2, M, D0 bis D3 und VEE deuten auf ein Modul ohne eigenen Controller; Signale wie D0 bis D7, WR, RD, CS, A0 und RES deuten auf ein Modul mit Controller.",
               "Großer quadratischer Chip auf der Modulplatine kann ein Controller sein; nur schmale Treiberchips am Glasrand sprechen eher dagegen."],
     hinweis="Erkennungsregeln sind allgemeines Wissen zu Grafik-LCDs, nicht für dieses Gerät geprüft."),
  "hintergrundlicht": F("Art des Lichts für dieses Modell nicht belegt. Bei anderen Keyboards desselben Herstellers aus den 90ern und 2000ern ist eine Kaltkathodenröhre mit Inverter (Hochspannung) belegt; dort fiel oft der Inverter aus.", "offen", ["eto-6000", "ymf-cvp-ccfl", "ymf-s700"],
     erkennen=["Röhre: dünnes Glasröhrchen an einer Kante des Moduls, zwei Drähte zu einer kleinen Inverter-Platine mit Spule oder Übertrager.",
               "Leuchtfolie: flache Folie hinter dem Glas mit zwei dünnen Anschlüssen, ebenfalls über einen Inverter versorgt.",
               "LED: Leiste kleiner Leuchtdioden am Rand, meist zwei Anschlüsse mit niedriger Spannung."],
     gefahr="hochspannung"),
  "anschluss": F("Kabel und Stecker für dieses Modell nicht belegt. Üblich ist ein Flachbandkabel oder Folienleiter vom Modul zur Platine und ein getrenntes Kabel für das Licht.", "unbelegt-typisch", [],
     tun=["Vor dem Lösen fotografieren: Lage, Richtung, Markierung (rote Ader oder Pin 1).", "Zahl der Adern zählen und Steckertyp notieren.", "Prüfen, ob der Stecker eine Verriegelung hat, bevor gezogen wird."]),
  "teilenummer": F("Eine Teilenummer für das Display dieses Modells wurde nicht gefunden.", "nicht-gefunden", ["ymf-sm", "psrt-problems"],
     wege=["Typnummer direkt am Modul ablesen.",
           "Service-Handbuch: In einem Musiker-Forum als Anhang vorhanden, nur für Mitglieder; ein anderes Forum hat es nicht.",
           "Mit Seriennummer des Geräts beim Servicepartner des Herstellers nach Teilenummer und Lieferbarkeit fragen (Forenerfahrung: Telefon klappt besser als Webseite)."])
 },
 "ersatz": [
  F("Neu vom Hersteller: Lieferbarkeit unklar. Ein Besitzer schreibt, Teile für dieses Modell, besonders Displays, seien schwer zu finden.", "teilweise", ["psrt-problems", "ym-de-service"], id="hersteller"),
  F("Nachbau-Displays: Für viele spätere Modelle und für den Nachfolger werden Nachbauten angeboten, für dieses Modell wurde keiner gefunden.", "nicht-gefunden", ["ebay-9000-lcd"], id="nachbau"),
  F("Gebraucht aus einem Schlachtgerät: defekte Geräte gleichen Typs mit heilem Display suchen; vorher Typnummer des Moduls vergleichen.", "unbelegt-typisch", [], id="schlachtgeraet", verweis="beschaffen:schlachtgeraet"),
  F("Vorgängermodell als Spender: Laut Fan-Seite ist der Bildschirm gleich. Ein US-Händler führt für den Vorgänger das LCD mit der Teilenummer WK480900 (Typ EDMMUG2BNF, zum Suchzeitpunkt etwa 266 US-Dollar, ohne Blenden). Auch der Vorgänger hat laut Datenblatt ein Grafik-LCD mit 240 x 320 Punkten. Für dieses Modell ist die Passung nicht bestätigt.", "unbestaetigt", ["fan-psr8000", "fc-wk480900", "afz-psr7000", "ym-ir-7000"], id="vorgaenger"),
  F("Nachfolger-Display (Teilenummer WQ352000, zum Suchzeitpunkt etwa 302 US-Dollar; auch Nachbauten werden angeboten): eigene Teilenummer, Passung nicht belegt. Nicht ohne Vergleich der Typnummern kaufen.", "unbestaetigt", ["fc-wq352000", "ebay-9000-lcd"], id="nachfolger"),
  F("Kleinanzeigen und Musikerforen: gezielt nach der Typnummer des Moduls fragen.", "unbelegt-typisch", ["psrt-forum", "ymf-forum"], id="foren", verweis="beschaffen:foren")
 ],
 "modernes_ersatzdisplay": {
  "status": "offen",
  "text": "Für dieses Modell ist kein Umbau auf ein heutiges Display belegt. Bei anderen Geräten der Zeit gibt es das: fertige LCDs mit LED-Licht und Kabelsatz für Synthesizer der frühen 90er, eine Adapterplatine für das Display eines Synthesizers der späten 80er und Bastelprojekte mit neuen Displays.",
  "belegt_bei_anderen": ["reverb-01w-led", "pcbway-k1000", "had-display", "nhd-ws"],
  "voraussetzungen": [
   "Typnummer und Datenblatt des alten Moduls oder Messung aller Signale am Stecker.",
   "Gleiche Auflösung (320 x 240) und gleiche Schnittstellenart; heutige 320x240-Module haben oft einen eigenen Controller und passen dann nicht direkt an ein Modul ohne Controller.",
   "Passende Kontrastspannung: alte Module brauchen oft eine negative Spannung (VEE); falscher Anschluss kann das neue Modul zerstören.",
   "Lichtversorgung anpassen: Ein LED-Licht darf nicht an einen Röhren- oder Folien-Inverter."
  ],
  "verweis": "nachbau:display-nachruestung",
  "quellen": ["dm-lcd320240", "vishay-320240", "eda-lcd", "mc-lcd-ersatz", "ti-ccfl-led", "afz-tled"],
  "offene_fragen": [
   "Hat das Original-Modul einen eigenen Controller?",
   "Welche Signale und Spannungen liegen am Display-Stecker an?",
   "Gibt es ein heutiges 320x240-Modul ohne Controller mit passender Ansteuerung, oder bräuchte es einen Umsetzer (Mikrocontroller oder FPGA)?"
  ]
 },
 "weitere_fehler": [
  {"id": "display-flackert", "titel": "Display leuchtet und flackert, zeigt aber nichts",
   "text": "Bei diesem Modell berichtet: Licht an, Flackern, kein Bild. Rat aus dem Forum: zuerst den eingebauten Testmodus laufen lassen (im Service-Handbuch beschrieben), dann alle inneren Kabel und Steckverbindungen prüfen.",
   "status": "belegt", "quellen": ["psrt-problems"], "verweise": ["baum:display", "fehler:flachband"]},
  {"id": "diskette", "titel": "Diskettenlaufwerk liest nicht mehr",
   "text": "Das Laufwerk nimmt 3,5-Zoll-Disketten (2DD/2HD). Forenmitglieder halten es für ein handelsübliches PC-Laufwerk; der Hersteller nutzte denselben Laufwerks-Controller in vielen Geräten. Besitzer ersetzen es durch einen USB-Diskettenemulator; einer berichtet, dass es funktioniert, der Dateizugriff aber langsam ist. Fertige Emulator-Sätze für dieses Modell werden angeboten. Vor dem Kauf Stecker und Pinbelegung prüfen: Bei einem anderen Modell desselben Herstellers hatte das Laufwerk ein 24-poliges Flachbandkabel ohne eigenen Stromstecker.",
   "status": "teilweise", "quellen": ["om-psr8000-fdd", "psrt-fdd", "ymf-fdc", "psrt-gotek", "ebay-fdd-kit", "ymf-620-fdd"], "verweise": ["fehler:floppy-emulator", "baum:laufwerk"]},
  {"id": "pufferung", "titel": "Einstellungen weg oder Batteriewarnung",
   "text": "Der Speicher wird über vier Babyzellen im Bodenfach gepuffert. Ohne Zellen gehen die Daten verloren, sobald der Netzstecker gezogen wird. Vor dem Wechsel Daten auf Diskette sichern. Laut einem Forenmoderator zeigt das Service-Handbuch keine zusätzliche Batterie auf der Platine; ein anderer Beitrag vermutete eine Knopfzelle. Bei einer Batteriewarnung mit toten Tasten riet das Forum, zuerst die Zellen zu tauschen.",
   "status": "belegt-widerspruechlich", "quellen": ["om-psr8000-batt", "ymf-batt", "ymf-8000"], "verweise": ["fehler:pufferbatterie", "baum:einstellungen"]},
  {"id": "ausgelaufen", "titel": "Ausgelaufene Zellen, Korrosion, Gerät startet nicht",
   "text": "Im Forum berichtet: ausgelaufene Zelle bei einem Gerät, dessen Taster nach etwa einer Minute einfrieren; bei einem anderen waren Hauptplatine und ROM-Platine stark korrodiert und das Gerät startete nicht. Ein sicherer Zusammenhang wird dort nicht belegt. Beim Öffnen das Bodenfach und die Platinen darüber auf weiße oder grüne Ablagerungen prüfen.",
   "status": "teilweise", "quellen": ["ymf-korr", "ymf-8000"], "verweise": ["fehler:auslaufende-batterie", "baum:geht-nicht-an"]},
  {"id": "tasten", "titel": "Einzelne Tasten tot oder ungleich laut",
   "text": "Die Kontaktleiste der Tastatur (Teilenummer VF83410R, passt laut Händler auch für zwei andere Geräte des Herstellers) wird von einem US-Händler geführt. Zuerst die Kontakte reinigen, dann die Leiste tauschen.",
   "status": "belegt", "quellen": ["fc-vf83410r"], "verweise": ["fehler:leitgummi", "baum:tasten"]},
  {"id": "taster", "titel": "Taster am Bedienfeld reagieren nicht oder frieren ein",
   "text": "Im Forum berichtet; gefragt wurde dort nach gereinigten Kontakten und nach der Pufferung. Kontakte und Leitgummis der Bedienplatinen prüfen, auf Korrosion achten.",
   "status": "teilweise", "quellen": ["ymf-korr"], "verweise": ["baum:tasten", "fehler:leitgummi", "fehler:folientastatur"]},
  {"id": "festplatte", "titel": "Interne Festplatte (falls nachgerüstet) fällt aus",
   "text": "Die optionale interne Platte ist eine 2,5-Zoll-IDE-Platte von Ende der 90er. Ein Besitzer berichtet von einem Umbau mit CF-Karte; Einzelheiten sind nicht belegt.",
   "status": "teilweise", "quellen": ["om-psr8000-fdd", "psrt-gotek"], "verweise": ["baum:laufwerk"]},
  {"id": "display-elkos", "titel": "Elkos an der Display-Platine",
   "text": "Bei verwandten Geräten desselben Herstellers fanden Besitzer nach Display-Problemen ausgelaufene oder defekte Elkos an der Display-Platine. Wenn das Gerät ohnehin offen ist, diese Elkos mitprüfen.",
   "status": "teilweise", "quellen": ["ymf-7000-lcd"], "verweise": ["fehler:elkos"]}
 ],
 "plan": [
  {"nr": 0, "titel": "Vorbereiten", "ziel": "Alles griffbereit, nichts geht verloren.",
   "tun": ["Seriennummer vom Typenschild abschreiben (für die Teileanfrage).",
           "Bedienungsanleitung des Herstellers herunterladen; Service-Handbuch über ein Musikerforum suchen.",
           "Platz mit weicher Decke, Schälchen für Schrauben, Handy für Fotos, Erdungsband.",
           "Wenn es noch geht: Mit Kopfhörern prüfen, ob das Gerät noch klingt. Das zeigt, ob nur das Display betroffen ist."],
   "achtung": ["Splitter: nur mit Handschuhen arbeiten."],
   "verweise": ["sicherheit:dokumentieren"], "quellen": ["om-psr8000-pdf", "ym-manuals", "ymf-sm"]},
  {"nr": 1, "titel": "Gerät sicher öffnen", "ziel": "Stromlos und ohne Schaden an Gehäuse oder Kabeln öffnen.",
   "tun": ["Netzstecker ziehen und alle Kabel abziehen.",
           "Die vier Babyzellen aus dem Bodenfach nehmen und dabei auf ausgelaufene Zellen achten.",
           "Einige Minuten warten, damit sich Netzteil-Elkos entladen.",
           "Gerät auf die weiche Decke legen. Jede Schraube fotografieren und nach Ort sortieren.",
           "Gehäuse langsam öffnen: Kabel zwischen Ober- und Unterteil sind kurz."],
   "achtung": ["Die Reihenfolge der Schrauben für dieses Modell ist nicht öffentlich belegt; das Service-Handbuch hilft.",
               "Netzteil-Bereich nicht berühren."],
   "gefahr": "netz",
   "verweise": ["sicherheit:netz-aus", "sicherheit:elkos-entladen", "sicherheit:esd", "sicherheit:dokumentieren"], "quellen": ["om-psr8000-batt", "sam-safety"]},
  {"nr": 2, "titel": "Display-Einheit finden", "ziel": "Modul, Kabel und Licht-Versorgung erkennen.",
   "tun": ["Das Display sitzt in der Mitte des Bedienfelds, umgeben von zehn Tastern und acht Drehreglern.",
           "Vom Modul aus den Kabeln folgen: Datenkabel zur Platine und, falls vorhanden, zwei Drähte zum Inverter.",
           "Alles fotografieren, bevor etwas gelöst wird. Typnummer des Moduls abschreiben."],
   "achtung": ["Lage der Platinen für dieses Modell nicht belegt.", "Einen Inverter nie im eingeschalteten Zustand berühren."],
   "gefahr": "hochspannung",
   "verweise": ["sicherheit:hochspannung-licht"], "quellen": ["om-psr8000-mo"]},
  {"nr": 3, "titel": "Schaden einschätzen", "ziel": "Wissen, was wirklich kaputt ist, bevor etwas gekauft wird.",
   "faelle": [
    {"id": "abdeckung", "wenn": "Nur eine Kunststoff-Abdeckung vor dem Display ist gebrochen, das LCD darunter ist heil.",
     "dann": "Abdeckung aus klarem Acryl nach Maß zuschneiden lassen.", "hinweis": "Ob das Gerät eine eigene Abdeckung vor dem LCD hat, ist nicht belegt.", "status": "offen"},
    {"id": "folie", "wenn": "Das Glas ist heil und zeigt ein Bild, nur die oberste Folie (Polfilter) hat Kratzer, Risse oder Blasen.",
     "dann": "Polfilter lässt sich erneuern: alte Folie vorsichtig lösen, Reste entfernen, neue Folie in gleicher Ausrichtung aufkleben. Ausrichtung vorher markieren.",
     "quellen": ["ifixit-pol", "had-stackup"], "status": "unbelegt-typisch", "schwierigkeit": 2},
    {"id": "glas", "wenn": "Risse im Glas, dunkle Flecken, die sich ausbreiten, fehlende Zeilen oder Spalten.",
     "dann": "Gebrochenes LCD-Glas lässt sich nicht reparieren. Das ganze Modul ersetzen.",
     "verweise": ["baum:display"], "status": "unbelegt-typisch", "schwierigkeit": 2},
    {"id": "platine", "wenn": "Folienleiter eingerissen, Stecker ausgebrochen, Bauteile auf der Modulrückseite abgerissen, Platine gebrochen oder Licht bleibt dunkel.",
     "dann": "Kabel, Stecker, Lötstellen und Inverter einzeln prüfen und ersetzen; dabei Elkos an der Display-Platine mitprüfen.",
     "verweise": ["fehler:flachband", "fehler:hintergrundlicht", "fehler:kalte-loetstelle", "fehler:elkos"], "status": "unbelegt-typisch", "schwierigkeit": 3},
    {"id": "bedienteile", "wenn": "Taster oder Drehregler neben dem Display sind eingedrückt oder abgebrochen.",
     "dann": "Mechanisch prüfen; Knöpfe lassen sich oft nachdrucken, Taster und Drehgeber einzeln ersetzen.",
     "verweise": ["baum:tasten", "nachbau:druck-knoepfe", "fehler:potis-schalter"], "status": "unbelegt-typisch", "schwierigkeit": 2}
   ],
   "verweise": ["baum:display"], "quellen": ["psrt-problems"]},
  {"nr": 4, "titel": "Ersatz suchen", "ziel": "Ein Display mit passender Typnummer finden.",
   "tun": ["Typnummer des Moduls und Seriennummer des Geräts bereithalten.",
           "Servicepartner des Herstellers fragen: Teilenummer, Lieferbarkeit, Preis.",
           "Nach der Typnummer bei Händlern und in Kleinanzeigen suchen.",
           "Defekte Geräte gleichen Typs mit heilem Display als Spender suchen.",
           "Vorgängermodell nur dann als Spender nehmen, wenn die Typnummer gleich ist.",
           "Erst wenn nichts zu finden ist: heutiges Modul mit Adapter planen (eigenes Projekt)."],
   "verweise": ["beschaffen:hersteller", "beschaffen:haendler", "beschaffen:kleinanzeigen", "beschaffen:schlachtgeraet", "beschaffen:foren", "nachbau:display-nachruestung"],
   "quellen": ["ym-de-service", "fc-wk480900", "fan-psr8000"]},
  {"nr": 5, "titel": "Einbauen", "ziel": "Neues Modul sitzt fest, Kabel richtig herum.",
   "tun": ["Erdungsband anlegen.",
           "Kabel genau wie auf den Fotos anschließen; Stecker-Verriegelung schließen.",
           "Licht-Kabel anschließen; ein LED-Licht nie an einen alten Inverter.",
           "Modul ohne Druck einsetzen, Schrauben nur leicht anziehen, Abstandshalter und Schaumstoff wieder einlegen."],
   "verweise": ["sicherheit:esd", "fehler:flachband"], "quellen": ["afz-tled"]},
  {"nr": 6, "titel": "Testen", "ziel": "Alles funktioniert, bevor das Gehäuse ganz zu ist.",
   "tun": ["Nur einschalten, wenn nichts lose liegt und der Netzteil-Bereich abgedeckt ist.",
           "Bild prüfen, Kontrastregler drehen, Licht auf gleichmäßige Helligkeit prüfen.",
           "Alle zehn Display-Taster und acht Drehregler einmal betätigen.",
           "Tastatur spielen, eine Diskette laden und speichern.",
           "Nach etwa einer halben Stunde nochmal prüfen (Wärme).",
           "Erst dann Gehäuse schließen und die Babyzellen wieder einsetzen."],
   "achtung": ["Bleibt das Bild aus: Kabel und Kontrast prüfen, dann Fehlersuche Display."],
   "gefahr": "netz",
   "verweise": ["baum:display", "sicherheit:eine-hand"], "quellen": ["psrt-problems"]}
 ],
 "gemeinschaften": [
  {"name": "Forum für Arranger-Keyboards", "sprache": "en", "wofuer": "Arranger-Keyboards dieser Reihe, Erfahrungen mit Laufwerk, Display, Testmodus.", "quellen": ["psrt-forum", "psrt-problems"]},
  {"name": "Musiker-Forum zu Instrumenten des Herstellers", "sprache": "en", "wofuer": "Service-Handbuch für Mitglieder, Teilenummern, Reparaturberichte.", "quellen": ["ymf-forum", "ymf-sm"]},
  {"name": "Fan-Seite zu Flaggschiff-Arrangern", "sprache": "en", "wofuer": "Geschichte und Unterschiede der Modelle (Vorgänger, Nachfolger).", "quellen": ["fan-psr8000", "fan-psr7000"]},
  {"name": "mikrocontroller.net", "sprache": "de", "wofuer": "Deutschsprachige Hilfe zu LCDs, Ansteuerung, Messen.", "quellen": ["mc-forum", "mc-lcd-ersatz"]},
  {"name": "Forum electronicwerkstatt.de", "sprache": "de", "wofuer": "Deutschsprachige Reparaturhilfe, auch zu alten Keyboards.", "quellen": ["ew-forum"]},
  {"name": "Repair-Cafés", "sprache": "de", "wofuer": "Hilfe vor Ort beim Öffnen und Messen; keine Fachwerkstatt.", "quellen": ["rep-ini", "rc-int", "vz-rc"]}
 ],
 "dienste_de": {
  "hinweis": "Stand aus Suchtreffern, nicht angerufen. Vorher fragen: Wird dieses Gerät angenommen, gibt es das Teil, was kostet ein Kostenvoranschlag?",
  "eintraege": [
   {"name": "Service-Center-Suche des Herstellers (Deutschland)", "text": "Liste der Servicepartner, filterbar nach Keyboards.", "status": "belegt", "quellen": ["ym-de-service"]},
   {"name": "Synth Parts, Wuppertal", "text": "Laut einem Fachartikel vor allem Servicepartner für zwei Instrumentenhersteller, darunter den Hersteller dieses Geräts.", "status": "teilweise", "quellen": ["bonedo-rep", "synthparts"]},
   {"name": "Werkstätten-Übersicht (Fachartikel)", "text": "Nennt Werkstätten in Berlin, Neuss und Oberbayern; Schwerpunkt Synthesizer. Artikel undatiert.", "status": "teilweise", "quellen": ["bonedo-rep", "seq-service"]},
   {"name": "Repair-Cafés", "text": "Ehrenamtliche Hilfe zum Selbermachen; rund 1.750 Einträge in Deutschland laut Verbraucherzentrale (2024).", "status": "belegt", "quellen": ["rep-ini", "vz-rc"]}
  ]
 },
 "offene_fragen": [
  "Typnummer und Ersatzteilnummer des LCD-Moduls.",
  "Hat das Modul einen eigenen Controller, und welche Signale liegen am Stecker an?",
  "Art des Hintergrundlichts (Röhre, Leuchtfolie oder LED) und Lage des Inverters.",
  "Ist das Display wirklich baugleich mit dem des Vorgängers, und passt dessen Ersatzteil?",
  "Gibt es vor dem LCD eine eigene Abdeckscheibe?",
  "Tastenkombination für den Testmodus (laut Forum im Service-Handbuch beschrieben).",
  "Diagonale und Einbaumaße des Moduls.",
  "Lässt sich ein heutiges 320x240-Modul mit Adapter betreiben?"
 ],
 "verweise": ["baum:display", "fehler:hintergrundlicht", "fehler:flachband", "nachbau:display-nachruestung", "beschaffen:schlachtgeraet"]
}

if __name__ == "__main__":
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "_f1_hauptfall.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump(FALL, f, ensure_ascii=False, indent=1)
    print("hauptfall ok ->", os.path.normpath(out))
