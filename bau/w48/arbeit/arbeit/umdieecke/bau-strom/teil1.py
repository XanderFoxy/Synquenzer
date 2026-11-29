# Teil 1: USB-C als Universal-Strom
from h import K, Q, such, speichern

Q_PCW_LAPTOP = Q('PC-Welt: Laptop per Powerbank laden – Voraussetzungen', 'https://www.pcwelt.de/?p=2815125')
Q_GAMESTAR = Q('GameStar: Was ist eigentlich Power Delivery? (3 A, 5 A, E-Marker)', 'https://www.gamestar.de/artikel/was-ist-eigentlich-power-delivery,3434479.html')
Q_TOMS = Q("Tom's Hardware: The USB Power Delivery Specification (PPS, EPR)", 'https://www.tomshardware.com/peripherals/usb/the-usb-power-delivery-pd-specification-everything-you-need-to-know-about-usb-pd')
Q_RENESAS = Q('Renesas Engineer School: USB Power Delivery – Programmable Power Supply', 'https://www.renesas.com/en/support/engineer-school/usb-power-delivery-02')
Q_HACKADAY_PD = Q('Hackaday: All About USB-C – Power Delivery (12 V optional)', 'https://hackaday.com/2023/01/09/all-about-usb-c-power-delivery')
Q_FRAMEWORK = Q('Framework-Community: 60-W-Netzteil und 12-V-Ausgang (Erfahrungen mit Trigger-Platinen)', 'https://community.frame.work/t/60w-charger-12v-output/81007')
Q_CAMPER = Q('camper.help: Router per USB-C mit 12 V betreiben (Anleitung)', 'https://camper.help/fritzbox-auf-usb-c/')
Q_GLINET = Q('Router-Hersteller: USB-C-auf-Hohlstecker-Kabel (12 V, Mindestleistung des Netzteils)', 'https://www.gl-inet.com/de/products/power-adapter-cable')
Q_BERRY = Q('Händler-Datenblatt: USB-C-PD-auf-Hohlstecker 5,5 × 2,1 mm, 9 V, 3 A', 'https://www.berrybase.de/adafruit-usb-type-c-zu-pd-adapter-dc-hohlstecker-5.5mm-2.1mm-3a-9v-dc')
Q_PLUGABLE = Q('Plugable: Why some devices won’t charge with USB-C to USB-C cables', 'https://plugable.com/blogs/news/understanding-usb-c-charging-issues')
Q_HACKADAY_SINS = Q('Hackaday: All About USB-C – Manufacturer Sins (fehlende 5,1-kΩ-Widerstände)', 'https://hackaday.com/2023/02/07/all-about-usb-c-manufacturer-sins')
Q_PCW_LAEDT = Q('PC-Welt: USB-C lädt nicht? Probieren Sie diese Tricks', 'https://www.pcwelt.de/article/2370892/usb-c-laedt-nicht-probieren-sie-diese-tricks.html')
Q_KIRSTEIN = Q('Musikhändler: 9-V-Netzteil für Effektpedale (Polarität außen +, innen −)', 'https://www.kirstein.de/MyVolts-Netzteil-9-Volt-fuer-Effektpedale.html')
Q_PCW_UNBUNDLE = Q('PC-Welt: Warum Laptops seit April 2026 ohne Netzteil verkauft werden', 'https://www.pcwelt.de/article/3112708/neue-regel-ab-april-warum-laptops-ploetzlich-ohne-netzteil-verkauft-werden.html')
Q_MOBIFLIP_USB = Q('mobiFlip: USB-C-Pflicht gilt jetzt auch für Laptops (28.04.2026)', 'https://www.mobiflip.de/ab-heute-gilt-es-neue-usb-c-pflicht-betrifft-jetzt-auch-laptops/')

L = []

L.append(K('su-ein-netzteil', 'usb_strom', 'Ein USB-C-Netzteil statt Kabelsalat',
  'Handy, Tablet, Kopfhörer, Kamera und oft auch den Laptop mit einem einzigen Ladegerät versorgen.',
  'Für jedes Gerät das eigene Netzteil aufheben, mitschleppen oder neu kaufen.',
  'Ein USB-C-Netzteil mit Power Delivery (PD) und mehreren Anschlüssen ersetzt die meisten Einzelnetzteile. Die Wattzahl richtet sich nach dem größten Verbraucher: 20–30 W für Handy und Tablet, 65 W für die meisten Laptops, 100 W für große Laptops.',
  ['Auf den alten Netzteilen nachsehen, wie viel Watt jedes Gerät braucht (steht als „Output“ oder „Ausgang“ auf dem Etikett: Volt × Ampere = Watt).',
   'Das größte Gerät bestimmt die Leistung des neuen Netzteils (Laptop meist 45–65 W).',
   'Beim Kauf auf „USB PD“ achten und im Datenblatt nachsehen, wie sich die Leistung aufteilt, wenn mehrere Anschlüsse belegt sind.',
   'Alte Netzteile, die übrig bleiben, im Elektro-Sammelcontainer oder beim Händler abgeben.'],
  'USB-C mit Power Delivery ist ein Aushandlungsverfahren: Gerät und Netzteil einigen sich, bevor Strom fließt, auf Spannung und Stromstärke. Deshalb bekommt ein Kopfhörer nur 5 V und wenig Strom, ein Laptop am selben Netzteil 20 V. Seit Ende 2024 müssen Handys, Tablets, Kameras, Kopfhörer und weitere Geräte in der EU über USB-C laden, seit dem 28. April 2026 auch Laptops – das eine Netzteil passt also immer öfter.',
  'Mehrport-Netzteile verteilen ihre Gesamtleistung: Ein 65-W-Netzteil liefert oft nur an einem Anschluss die vollen 65 W; sind zwei Geräte angesteckt, bekommt der Laptop weniger. Geräte mit Hohlstecker-Buchse brauchen einen Adapter (siehe Etikett-Kniff).',
  [Q_PCW_UNBUNDLE, Q_MOBIFLIP_USB, Q_PCW_LAPTOP],
  kosten={'ueblich_eur': None, 'kniff_eur': None, 'hinweis': 'Keine Preisprüfung; Ersparnis entsteht, weil künftige Geräte ohne Netzteil gekauft werden können.'},
  kaufen=[{'was': 'USB-C-Netzteil mit Power Delivery, 65 W, mehrere Anschlüsse', 'wo': 'Elektronikhandel oder Preisvergleich', 'link': such('usb c netzteil 65w pd')}],
  beleg='geprüft', beleg_hinweis='EU-Pflicht und Laptop-Wattzahlen geprüft; die Aufteilung der Leistung bei Mehrport-Netzteilen ist allgemeines Fachwissen.',
  beste_wahl=True))

L.append(K('su-laptop-powerbank', 'usb_strom', 'Laptop an der Powerbank',
  'Den Laptop unterwegs oder bei Stromausfall ohne Steckdose weiter betreiben und laden.',
  'Steckdose im Café oder Zug suchen oder einen zweiten Laptop-Akku kaufen.',
  'Lädt der Laptop über USB-C, reicht eine Powerbank mit USB-C-PD-Ausgang, die mindestens so viel Watt liefert wie das Original-Netzteil – dazu ein passendes USB-C-auf-USB-C-Kabel.',
  ['Prüfen, ob der Laptop über USB-C lädt (Blitz- oder Stecker-Symbol an der Buchse, Datenblatt oder Original-Netzteil mit USB-C-Stecker).',
   'Wattzahl des Original-Netzteils ablesen (typisch 45, 65, 100 oder 140 W).',
   'Powerbank wählen, deren USB-C-Ausgang diese Wattzahl erreicht; mindestens 30 W, besser gleich viel wie das Netzteil.',
   'Kabel passend wählen: bis 60 W genügt jedes ordentliche USB-C-Kabel, für 100 W braucht es ein 5-A-Kabel, über 100 W ein 240-W-Kabel.',
   'Weniger Watt geht auch: Der Laptop lädt dann langsamer oder hält nur seinen Ladestand – im Energiesparmodus reicht das oft.'],
  'Power Delivery handelt die Leistung zwischen Laptop und Powerbank aus. Ein normaler USB-A-Anschluss kann das nicht und liefert für einen Laptop viel zu wenig. Liefert die Powerbank weniger als das Original-Netzteil, nimmt der Laptop einfach, was er bekommt.',
  'Laptops mit runder Hohlstecker-Buchse oder Magnet-Ladestecker laden in der Regel nicht über USB-C (Ausnahme: passende PD-Adapterkabel für genau dieses Modell). Gaming-Laptops brauchen oft mehr Leistung, als eine Powerbank liefern kann.',
  [Q_PCW_LAPTOP, Q_GAMESTAR],
  kaufen=[{'was': 'Powerbank mit USB-C-PD-Ausgang 65–100 W', 'wo': 'Elektronikhandel oder Preisvergleich', 'link': such('powerbank 100w usb c pd')},
          {'was': 'USB-C-auf-USB-C-Kabel, 100 W (5 A, mit E-Marker)', 'wo': 'Elektronikhandel', 'link': such('usb c kabel 100w 5a')}],
  zeit={'ueblich_min': None, 'kniff_min': None}))

L.append(K('su-etikett-lesen', 'usb_strom', 'Das Netzteil-Etikett lesen: Volt, Ampere, Polung, Stecker',
  'Herausfinden, mit welchem Ersatz-Strom ein Gerät läuft – bevor man einen Adapter kauft.',
  'Das verlorene Original-Netzteil teuer beim Hersteller nachkaufen.',
  'Vier Angaben entscheiden alles: Spannung (V) muss genau passen, Stromstärke (A) darf beim Ersatz gleich oder höher sein, die Polung des Hohlsteckers muss stimmen, und der Stecker muss exakt passen (z. B. 5,5 × 2,1 mm). Mit diesen vier Werten findet man das passende USB-C-Adapterkabel.',
  ['Auf dem Original-Netzteil oder am Gerät (Buchse, Boden, Anleitung) „Output“ suchen, z. B. „12 V ⎓ 1,5 A“.',
   'Polungs-Symbol suchen: Kreis mit Punkt in der Mitte – zeigt der Plus-Pfeil zum Punkt, ist innen Plus (bei den meisten Geräten so), bei Gitarren-Effektgeräten ist innen meist Minus.',
   'Stecker messen oder vom Etikett ablesen: Außendurchmesser × Innendurchmesser, häufig 5,5 × 2,1 mm oder 5,5 × 2,5 mm. Sitzt der Stecker locker, ist es das falsche Maß.',
   'Watt ausrechnen: Volt × Ampere. 12 V × 1,5 A = 18 W – das muss das USB-C-Netzteil oder die Powerbank mindestens liefern.',
   'Alle vier Werte notieren und ein Adapterkabel genau mit dieser Spannung, Polung und Steckergröße suchen.'],
  'Ein Gerät nimmt sich nur so viel Strom, wie es braucht – deshalb darf ein Netzteil mehr Ampere können. Die Spannung dagegen drückt das Netzteil hinein: Zu viel Spannung kann das Gerät zerstören, zu wenig lässt es nicht starten. Eine falsche Polung kann Geräte ohne Schutzschaltung sofort beschädigen.',
  'Etiketten können sich irren: Selbst bei gekauften Adapterkabeln gibt es Berichte über vertauschte Polung. Bei wertvollen Geräten vorher mit einem Multimeter nachmessen (oder im Fachgeschäft messen lassen).',
  [Q_KIRSTEIN, Q_GLINET, Q_BERRY],
  gefahr='vorsicht',
  sicherheitshinweis='Spannung nie höher wählen als auf dem Etikett steht, und Polung vor dem ersten Einstecken prüfen.',
  beleg='geprüft', beleg_hinweis='Polungs-Konvention bei Effektgeräten und Steckermaße aus Händlerangaben; die Regel „Spannung exakt, Ampere gleich oder höher“ ist allgemeines Elektronik-Grundwissen.',
  zeit={'ueblich_min': None, 'kniff_min': 5}))

L.append(K('su-router-12v', 'usb_strom', 'Router und Kleingeräte mit 12 V aus USB-C',
  'Router, Modem, Lautsprecher, LED-Leiste oder Kamera mit Hohlstecker an einer Powerbank oder am USB-C-Netzteil betreiben.',
  'Ohne Steckdose ist der Router aus; zusätzlich Netzteile für jedes Gerät mitnehmen.',
  'Ein „PD-Trigger-“ oder „Decoy“-Kabel fragt beim USB-C-Netzteil oder bei der Powerbank eine feste Spannung an (z. B. 12 V) und gibt sie über einen Hohlstecker an das Gerät weiter. So läuft der Router auch an der Powerbank.',
  ['Etikett lesen: Spannung (z. B. 12 V), Stromstärke (z. B. 2 A), Polung und Steckermaß notieren (siehe Etikett-Kniff).',
   'Ein Trigger-Kabel mit genau dieser festen Spannung, Polung und Steckergröße kaufen; die Stromangabe des Kabels (oft max. 3 A) muss reichen.',
   'Prüfen, ob die Powerbank oder das Netzteil die Spannung wirklich anbietet: In den technischen Daten muss „12 V“ beim USB-C-Ausgang stehen.',
   'Erst das Kabel an die Powerbank, dann an das Gerät. Startet das Gerät nicht oder startet es immer wieder neu, reicht die Leistung nicht oder die Spannung wird nicht angeboten.',
   'Für Stromausfälle: Powerbank voll geladen bereitlegen und die Laufzeit vorher ausrechnen (siehe Laufzeit-Kniff).'],
  'Bei USB-C PD liegt anfangs nur 5 V an. Erst wenn ein Gerät mehr verlangt, schaltet das Netzteil um. Das Trigger-Kabel enthält einen kleinen Chip, der diese Anfrage stellt – das Gerät am Hohlstecker merkt davon nichts und bekommt einfach seine 12 V.',
  'Nicht jedes Netzteil und jede Powerbank kann 12 V (siehe nächster Kniff). Manche Router haben keinen Hohlstecker oder werden über das Netzwerkkabel (PoE) versorgt. Bei einem echten Stromausfall kann auch das Internet draußen ausfallen, wenn Verteiler in der Straße keinen Strom haben – der Router hilft dann nur im Heimnetz.',
  [Q_CAMPER, Q_GLINET, Q_BERRY],
  gefahr='vorsicht',
  sicherheitshinweis='Nur Kabel mit fest eingestellter, zum Gerät passender Spannung verwenden; einstellbare Trigger-Platinen vor dem Anschließen mit einem Messgerät prüfen.',
  kaufen=[{'was': 'USB-C-PD-Trigger-Kabel auf Hohlstecker 5,5 × 2,1 mm, 12 V', 'wo': 'Elektronikhandel oder Preisvergleich', 'link': such('usb c pd trigger kabel 12v 5,5x2,1')}],
  kosten={'ueblich_eur': None, 'kniff_eur': None, 'hinweis': 'Keine Preisprüfung.'},
  zeit={'ueblich_min': None, 'kniff_min': 5},
  beste_wahl=True))

L.append(K('su-12v-optional', 'usb_strom', '12 V ist bei USB-C nur „Kür“',
  'Vor dem Kauf erkennen, ob ein Netzteil oder eine Powerbank ein 12-V-Gerät wirklich versorgen kann.',
  'Trigger-Kabel kaufen und wundern, warum das Gerät nicht startet.',
  'Pflicht sind bei USB-C PD nur die Stufen 5, 9, 15 und 20 V. 12 V ist freiwillig und fehlt bei vielen Netzteilen und Powerbanks. Darum vor dem Kauf in den technischen Daten nach „12 V“ suchen.',
  ['In Datenblatt oder Etikett die Liste der USB-C-Ausgänge suchen, z. B. „5 V ⎓ 3 A, 9 V ⎓ 3 A, 12 V ⎓ 3 A, 15 V ⎓ 3 A, 20 V ⎓ 3,25 A“.',
   'Steht 12 V nicht dabei, ist ein 12-V-Trigger-Kabel an diesem Gerät ein Glücksspiel.',
   'Am sichersten: Netzteil oder Powerbank kaufen, die 12 V ausdrücklich nennt – oder ein Gerät wählen, das mit 9 V oder 5 V auskommt.',
   'Mit einem USB-C-Messstecker kann man sehen, welche Stufen ein Netzteil anbietet (siehe Messstecker-Kniff).'],
  'Die USB-Spezifikation schreibt 5, 9, 15 und 20 V als feste Stufen vor; 12 V gilt als alte, freiwillige Stufe. Fehlt sie, bekommt das Trigger-Kabel je nach Chip nur 9 V oder bleibt bei 5 V – ein 12-V-Gerät startet dann nicht. Mehr Spannung als angefragt liefert ein PD-Netzteil nicht.',
  'Wie ein Trigger-Kabel reagiert, wenn 12 V fehlt, hängt vom Chip ab; die Beobachtungen dazu stammen aus Entwickler-Foren, nicht aus der Spezifikation selbst.',
  [Q_HACKADAY_PD, Q_FRAMEWORK, Q_TOMS],
  beleg='geprüft', beleg_hinweis='Dass 12 V optional ist, belegen Fachartikel; das Verhalten beim Fehlen von 12 V stammt aus Foren-Erfahrungen.'))

L.append(K('su-pps', 'usb_strom', 'PPS: die feine Stufe fürs Schnellladen',
  'Verstehen, wofür „PPS“ auf Netzteil und Powerbank steht – und ob man es braucht.',
  'Teure Original-Schnellladegeräte kaufen, weil das Handy mit fremden Netzteilen langsamer lädt.',
  'PPS (Programmable Power Supply) ist ein Teil von USB-C PD: Das Netzteil liefert jede Spannung zwischen 3,3 und 21 V in 20-Millivolt-Schritten. Manche Handys erreichen ihre höchste Ladegeschwindigkeit nur mit PPS. Wer so ein Handy hat, kauft ein Netzteil mit „PPS“ im Datenblatt – das muss nicht das Original sein.',
  ['Im Datenblatt des Handys nachsehen, ob „PPS“ fürs Schnellladen genannt wird.',
   'Beim Netzteil oder bei der Powerbank „PD 3.0 PPS“ oder „PPS 3,3–21 V“ suchen.',
   'Für Router, Laptops und Hohlstecker-Geräte ist PPS egal – dort zählen die festen Stufen.'],
  'Beim Schnellladen wird viel Energie im Handy in Wärme umgewandelt, wenn das Netzteil eine feste Spannung liefert und das Handy sie herunterregeln muss. Mit PPS stellt das Netzteil die Spannung passend zum Akku ein; das Handy muss weniger regeln und bleibt kühler.',
  'Ohne PPS lädt das Handy trotzdem, nur langsamer. Die Spannweite ist bei PPS-Netzteilen unterschiedlich (nicht jedes deckt 3,3–21 V ganz ab). Für mehr als 100 W gibt es eine eigene Stufe (EPR, bis 48 V und 240 W), die ein passendes 240-W-Kabel braucht.',
  [Q_TOMS, Q_RENESAS],
  beleg='geprüft', beleg_hinweis='PPS-Bereich und Schrittweite geprüft; die Begründung mit der Wärme ist allgemeines Fachwissen.'))

L.append(K('su-e-marker', 'usb_strom', 'Welches USB-C-Kabel für wie viel Watt',
  'Mit dem richtigen Kabel die volle Ladeleistung bekommen – ohne unnötig teure Kabel.',
  'Wahllos irgendein USB-C-Kabel nehmen und sich wundern, warum der Laptop langsam lädt.',
  'Bis 3 A (60 W) reicht jedes ordentliche USB-C-auf-USB-C-Kabel. Für 100 W braucht man ein 5-A-Kabel mit eingebautem Erkennungs-Chip („E-Marker“), über 100 W ein 240-W-Kabel. Steht auf der Verpackung „60 W“, ist es für Handy, Tablet und kleine Laptops genug.',
  ['Wattbedarf des größten Geräts nachsehen.',
   'Bis 60 W: normales USB-C-Kabel. 61–100 W: Kabel mit „100 W“ oder „5 A“. Über 100 W: Kabel mit „240 W“.',
   'Lange Kabel (über 2 m) sind fürs Laden unpraktischer; für den Schreibtisch reichen 1–2 m.',
   'Kabel beschriften (z. B. farbiges Klebeband für „100 W“), damit man sie später auseinanderhält.'],
  'Ohne Chip im Kabel erlaubt die Norm höchstens 3 A. Erst wenn das Kabel per E-Marker meldet, dass es 5 A aushält, gibt ein 100-W-Netzteil die volle Leistung frei. Fehlt der Chip, fällt es auf 60 W zurück – sicher, aber langsamer.',
  'Die Watt-Angabe sagt nichts über die Datengeschwindigkeit: Viele Ladekabel übertragen Daten nur langsam (USB 2.0) – für externe Festplatten oder Monitore braucht man andere Kabel.',
  [Q_GAMESTAR, Q_TOMS, Q_PCW_LAPTOP],
  kaufen=[{'was': 'USB-C-Kabel 100 W (5 A, E-Marker)', 'wo': 'Elektronikhandel', 'link': such('usb c kabel 100w e-marker')}],
  beleg='geprüft', beleg_hinweis='Grenzen 60/100/240 W geprüft; die Beschriftungs-Idee ist ein eigener Praxistipp.'))

L.append(K('su-a-auf-c', 'usb_strom', 'Billig-Gerät lädt nicht am USB-C-Netzteil',
  'Ein günstiges Gerät mit USB-C-Buchse (Taschenlampe, Ventilator, Kopfhörer) laden, das am modernen Netzteil keinen Mucks macht.',
  'Gerät für kaputt halten und neu kaufen.',
  'Ein Kabel von USB-A auf USB-C nehmen und an einen USB-A-Anschluss (alter Stecker, Powerbank, Laptop) stecken. Dann lädt das Gerät meist sofort.',
  ['Erst Kabel umdrehen und ein anderes USB-C-auf-USB-C-Kabel probieren.',
   'Lädt es immer noch nicht: USB-A-auf-USB-C-Kabel an einen USB-A-Anschluss stecken.',
   'Lädt es jetzt, ist das Gerät in Ordnung – es fehlt ihm nur eine Kleinigkeit in der Buchse. Das USB-A-Kabel einfach beim Gerät aufbewahren.'],
  'Ein USB-C-Netzteil schaltet erst Strom ein, wenn es am Gerät zwei kleine Widerstände (je 5,1 Kiloohm) erkennt. Manche Billig-Hersteller sparen sie ein. Ein USB-A-auf-C-Kabel hat dagegen schon im Stecker einen Widerstand, und USB-A liefert ohnehin immer 5 V – deshalb funktioniert es dort.',
  'Lädt das Gerät auch am USB-A-Kabel nicht, ist wirklich etwas defekt (Akku, Buchse). Fussel in der Buchse können ebenfalls stören.',
  [Q_PLUGABLE, Q_HACKADAY_SINS, Q_PCW_LAEDT],
  zeit={'ueblich_min': None, 'kniff_min': 1},
  beleg='geprüft', beleg_hinweis='Ursache (fehlende CC-Widerstände) in Fachartikeln beschrieben; dass ein A-auf-C-Kabel dann hilft, ist bekanntes Praxiswissen.'))

L.append(K('su-messstecker', 'usb_strom', 'USB-Messstecker: sehen, was wirklich fließt',
  'Schlechte Kabel, schwache Netzteile und leere Powerbanks auf einen Blick erkennen.',
  'Raten, ob Kabel, Netzteil oder Gerät schuld ist, und auf Verdacht neu kaufen.',
  'Ein kleiner USB-C-Messstecker kommt zwischen Netzteil und Kabel und zeigt Spannung, Stromstärke und Watt an. Viele zeigen auch, welche PD-Stufen (5/9/12/15/20 V) ein Netzteil anbietet.',
  ['Messstecker an das Netzteil oder die Powerbank stecken, Kabel und Gerät dahinter.',
   'Watt ablesen: Weit unter dem erwarteten Wert? Anderes Kabel probieren – liegt es am Kabel, steigt der Wert.',
   'Bei Geräten mit Stufen-Anzeige nachsehen, ob 12 V angeboten wird, bevor man ein 12-V-Trigger-Kabel kauft.',
   'Bei Powerbanks über mehrere Ladungen messen, wie viel Energie wirklich herauskommt.'],
  'Ladeprobleme haben drei mögliche Ursachen: Netzteil, Kabel oder Gerät. Mit dem Messwert kann man jeweils ein Teil tauschen und sieht sofort, welches schuld ist.',
  'Billige Messstecker messen nicht laborgenau, für den Vergleich „gut oder schlecht“ reichen sie aber.',
  [],
  kaufen=[{'was': 'USB-C-Messstecker (USB-Tester) mit Anzeige', 'wo': 'Elektronikhandel oder Preisvergleich', 'link': such('usb c tester messgeraet pd')}],
  beleg='aus_wissen', beleg_hinweis='Allgemeines Elektronik-Praxiswissen ohne eigene Quellenprüfung.'))

L.append(K('su-instrumente', 'usb_strom', 'Effektgeräte und Keyboards an USB-Strom',
  'Effektpedale, kleine Keyboards oder Synthesizer ohne Steckdose betreiben – zum Üben im Park oder auf Reisen.',
  'Batterien kaufen oder nur dort spielen, wo eine Steckdose ist.',
  'Viele kleine Keyboards und Controller laufen direkt über USB. Effektpedale brauchen meist 9 V mit Minus innen: Dafür gibt es USB-C-Trigger-Kabel mit 9 V und umgekehrter Polung. 9 V liefert jedes USB-C-PD-Netzteil und fast jede PD-Powerbank.',
  ['Am Instrument oder Pedal Spannung, Polung und Strombedarf ablesen (z. B. „9 V ⎓ 100 mA, Minus innen“).',
   'Trigger-Kabel mit 9 V, passender Polung (für Pedale meist „center negative“) und Steckergröße wählen.',
   'Mehrere Pedale: lieber ein Mehrfach-Netzteil mit getrennten Ausgängen für Pedale als Verteilerkabel an einer Quelle.',
   'Brummt oder rauscht es, liegt das oft an der gemeinsamen Masse – dann jedes Gerät einzeln versorgen.'],
  'Für 9-V-Pedale hat sich bei den meisten Herstellern „Minus innen“ durchgesetzt – umgekehrt wie bei den meisten anderen Geräten. Mit einer festen 9-V-Stufe bekommt das Pedal genau das, was es braucht.',
  'Ausnahmen gibt es: Manche Pedale brauchen 12 oder 18 V oder Plus innen. Röhren-Geräte und Verstärker sind nichts für USB-Strom.',
  [Q_KIRSTEIN, Q_BERRY],
  gefahr='vorsicht',
  sicherheitshinweis='Polung vor dem Einstecken prüfen – falsche Polung kann Pedale ohne Schutzdiode beschädigen.',
  kaufen=[{'was': 'USB-C-PD-Trigger-Kabel 9 V, Hohlstecker 5,5 × 2,1 mm, Minus innen', 'wo': 'Musik- oder Elektronikhandel', 'link': such('usb c 9v kabel effektgeraet minus innen')}],
  beleg='geprüft', beleg_hinweis='Polungs-Konvention aus Händlerangaben; Hinweise zu Brummen und getrennten Ausgängen sind allgemeines Musiker-Praxiswissen.'))

L.append(K('su-usb-statt-230', 'usb_strom', 'Kleingeräte gleich in der USB-Version kaufen',
  'Lampe, Ventilator, Lichterkette oder Nachtlicht überall betreiben – an der Powerbank, im Auto, am Laptop.',
  'Geräte mit eigenem 230-V-Netzteil kaufen, die ohne Steckdose nutzlos sind.',
  'Viele kleine Alltagsgeräte gibt es in einer Version mit USB-Anschluss. Die laufen an jedem USB-Netzteil, an der Powerbank, im Auto und am Laptop – und bei einem Stromausfall weiter.',
  ['Bei Neuanschaffungen kleiner Geräte (unter ca. 15 W) nach „USB“ oder „USB-C“ als Stromversorgung suchen.',
   'Watt am Gerät ablesen; eine Powerbank mit 20.000 mAh (ca. 74 Wh) versorgt ein 5-W-Licht theoretisch rund 12 Stunden (siehe Laufzeit-Kniff).',
   'Ein langes USB-Kabel bereitlegen, damit die Powerbank nicht neben dem Gerät liegen muss.'],
  'USB liefert immer mindestens 5 V; kleine Geräte brauchen selten mehr. Wer bei der Anschaffung auf USB achtet, macht sich von der Steckdose unabhängig, ohne etwas umbauen zu müssen.',
  'Geräte, die heizen oder kühlen (Heizlüfter, Wasserkocher, Föhn), brauchen viel mehr Leistung, als USB liefert – das bleibt Steckdosen-Sache.',
  [Q_PCW_LAPTOP],
  beleg='aus_wissen', beleg_hinweis='Allgemeines Praxiswissen; die Laufzeit ist eine eigene Beispielrechnung (74 Wh × ca. 0,85 ÷ 5 W).'))

speichern('teil1.json', L)
