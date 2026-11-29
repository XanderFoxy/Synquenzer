# Teil 2: Strom ohne Steckdose + Balkonkraftwerk
from h import K, Q, such, speichern

Q_SMARTZONE_NETTO = Q('smartzone: Brutto vs. netto – tatsächlich nutzbare Kapazität von Powerstations', 'https://www.smartzone.de/brutto-vs-netto-tatsaechlich-nutzbare-kapazitaet-von-powerstations/')
Q_NEXTPIT = Q('nextpit: Powerstation – Ladezyklen, Kapazität und Haltbarkeit erklärt', 'https://www.nextpit.de/ratgeber/powerstation-ladezyklen-kapazitaet-haltbarkeit-erklaert')
Q_LH = Q('Lufthansa Group: Powerbanks an Bord – neue Regeln ab Januar 2026', 'https://business.lufthansagroup.com/de/de/program/experts/news/power-banks-on-board--updated-regulations-from-january-2026.html')
Q_BBK_STROM = Q('BBK: Vorsorge für einen Stromausfall', 'https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/Stromausfall/stromausfall_node.html')
Q_BBK_CHECK = Q('BBK: Ratgeber und Checkliste für Notfallvorsorge', 'https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/Ratgeber-Checkliste/ratgeber-checkliste_node.html')
Q_BBK_INFO = Q('BBK: In der Krise informiert sein (Radio, DAB+)', 'https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/In-der-Krise-informiert-sein/in-der-krise-informiert-sein_node.html')
Q_TEST_DYN = Q('Stiftung Warentest: Fahrradladegeräte – Aufladen beim Abstrampeln', 'https://www.test.de/Fahrradladegeraet-Aufladen-beim-Abstrampeln-wie-gut-funktioniert-das-5020340-0/')
Q_GPS_STROM = Q('gpsradler: Die beste Stromversorgung für Smartphones am Fahrrad', 'https://gpsradler.de/ratgeber/gesucht-die-beste-stromversorgung-fuer-smartphones-am-fahrrad/')
Q_GPS_C2C = Q('gpsradler: Praxistest USB-Lader am Nabendynamo', 'https://gpsradler.de/praxistest/cycle2charge-test/')
Q_SMARTZONE_SOLAR = Q('smartzone: Test eines faltbaren 20-W-Solarpanels (gemessene Leistung)', 'https://www.smartzone.de/kroak-sp-01-20w-solarpanel-test/')
Q_MACWELT_SOLAR = Q('Macwelt: Solarladegeräte – Strom aus der Sonne fürs Handy', 'https://www.macwelt.de/article/988397/solarladegeraete-strom-aus-der-sonne-aufs-iphone.html')
Q_ADAC_BATT = Q('ADAC: Autobatterie leer – Ursachen und was hilft', 'https://www.adac.de/rund-ums-fahrzeug/reparatur-pflege-wartung/wartung-inspektion/autobatterie-leer/')
Q_BONN_CO = Q('Stadt Bonn: Gefahr durch Kohlenmonoxid', 'https://www.bonn.de/kohlenmonoxid')
Q_OOE_CO = Q('Land Oberösterreich: CO-Gefahr durch Stromerzeuger und Geräte mit Verbrennungsmotor (PDF)', 'https://www.land-oberoesterreich.gv.at/Mediendateien/Formulare/Dokumente_BH_KI/CO-Gefahr.pdf')
Q_BRANDWACHT = Q('Brandwacht Bayern: Tückisches Gift Kohlenmonoxid (PDF)', 'https://prod.brandwacht.bayern.de/mam/archiv/beitraege_pdf/bw_artikel_64_tueckisches_gift.pdf')
Q_ADAC_BALKON = Q('ADAC: Balkonkraftwerk anmelden – so geht es', 'https://www.adac.de/rund-ums-haus/energie/versorgung/balkonkraftwerk-anmelden/')
Q_BMV = Q('Berliner Mieterverein: Musterschreiben Balkonsolarkraftwerk', 'https://www.berliner-mieterverein.de/musterschreiben/balkonsolarkraftwerk/')
Q_HAUFE = Q('Haufe: Balkonkraftwerke im Mietrecht', 'https://www.haufe.de/id/beitrag/balkonkraftwerke-miete-HI15782642.html')
Q_IMMOWELT = Q('immowelt: Balkonkraftwerk 2026 – was bei Vermieter, Schuko-Stecker und 800 Watt gilt', 'https://www.immowelt.de/ratgeber/news/balkonkraftwerk-2026-was-bei-vermieter-schuko-stecker-und-800-watt-gilt')
Q_HOMESMART = Q('homeandsmart: Balkonkraftwerk bei Stromausfall – warum es abschaltet', 'https://www.homeandsmart.de/balkonkraftwerk-bei-stromausfall')
Q_PCW_LAPTOP = Q('PC-Welt: Laptop per Powerbank laden – Voraussetzungen', 'https://www.pcwelt.de/?p=2815125')

L = []

# ---------- ohne_steckdose ----------
L.append(K('su-laufzeit', 'ohne_steckdose', 'Laufzeit in 10 Sekunden ausrechnen',
  'Vorher wissen, wie lange Powerbank oder Powerstation ein Gerät versorgt – statt im Dunkeln überrascht zu werden.',
  'Auf die große mAh-Zahl auf der Powerbank vertrauen und hoffen, dass es reicht.',
  'Wattstunden (Wh) statt mAh rechnen: Bei Powerbanks gilt mAh × 3,7 ÷ 1000 = Wh. Dann Wh × 0,85 ÷ Watt des Geräts = Stunden. Eine 20.000-mAh-Powerbank hat rund 74 Wh und versorgt einen 12-W-Router damit gut 5 Stunden.',
  ['Kapazität ablesen: Steht nur mAh drauf, mal 3,7 und durch 1000 teilen (20.000 mAh → 74 Wh). Viele Geräte nennen die Wh direkt auf der Rückseite.',
   'Verbrauch des Geräts ablesen (Watt auf dem Etikett) oder mit einem USB-Messstecker messen. Bei Volt- und Ampere-Angaben: V × A = W (das ist der Höchstwert; im Betrieb oft weniger).',
   'Rechnen: Wh × 0,85 ÷ W = Stunden. Beispiel: 74 Wh × 0,85 ÷ 12 W ≈ 5,2 Stunden.',
   'Bei einer Powerstation mit 230-V-Steckdose eher × 0,8 rechnen, über USB oder 12 V eher × 0,85–0,9.',
   'Ergebnis als Richtwert auf einen Zettel an die Powerbank kleben (z. B. „Router ca. 5 h, Handy ca. 4 Ladungen“).'],
  'Die mAh-Angabe bezieht sich auf die Spannung der Akkuzellen (rund 3,7 V), nicht auf die 5–20 V am Ausgang. Deshalb führt mAh in die Irre, Wh dagegen nicht. Beim Umwandeln der Spannung geht immer etwas Energie als Wärme verloren; die Wechselrichter für 230 V verbrauchen zusätzlich selbst Strom, auch im Leerlauf.',
  'Die Faktoren 0,8–0,9 sind Richtwerte; alte Akkus, Kälte und hohe Ströme verringern die nutzbare Energie weiter. Geräte mit wechselndem Verbrauch (Laptop, Kühlschrank) lassen sich nur grob schätzen.',
  [Q_SMARTZONE_NETTO, Q_NEXTPIT, Q_LH],
  zeit={'ueblich_min': None, 'kniff_min': 1},
  beleg='geprüft', beleg_hinweis='Umrechnung mAh → Wh und Wirkungsgrade aus den Quellen; das Router-Beispiel ist eine eigene Rechnung mit angenommenen 12 W.',
  beste_wahl=True))

L.append(K('su-powerstation', 'ohne_steckdose', 'Powerstation: über USB und 12 V statt über 230 V',
  'Mit einer tragbaren Powerstation bei Stromausfall, im Garten oder beim Camping möglichst lange Strom haben.',
  'Alles über die eingebaute 230-V-Steckdose betreiben und die Powerstation dauernd eingeschaltet lassen.',
  'Geräte möglichst direkt an die USB-C- oder 12-V-Ausgänge stecken und den 230-V-Ausgang nur einschalten, wenn er wirklich gebraucht wird. So hält dieselbe Ladung spürbar länger.',
  ['Vor dem Kauf ausrechnen, was laufen soll (siehe Laufzeit-Kniff), und die Größe in Wh danach wählen – nicht nach der Spitzenleistung in Watt.',
   'Handy, Laptop, Router, Lampen über USB-C oder Trigger-Kabel versorgen; den 230-V-Ausgang ausschalten, sobald er nicht gebraucht wird.',
   'Für Geräte mit Energielabel (z. B. Kühlschrank) den Jahresverbrauch in kWh durch 365 teilen: So viel braucht das Gerät ungefähr pro Tag.',
   'Die Powerstation voll geladen lagern und alle paar Monate nachladen; viele Hersteller nennen dafür einen Rhythmus in der Anleitung.',
   'Nur einzelne Geräte direkt anschließen – nie über eine Steckdose ins Hausnetz einspeisen (siehe Finger weg).'],
  'Der Akku liefert Gleichstrom. Für die 230-V-Steckdose wandelt ein Wechselrichter ihn erst in Wechselstrom um, und das Netzteil des Geräts wandelt ihn danach wieder zurück. Bei jedem Umweg geht Energie verloren, und der Wechselrichter braucht selbst im Leerlauf mehrere Watt.',
  'Geräte, die heizen (Wasserkocher, Heizlüfter, Föhn), leeren auch große Powerstations in kurzer Zeit. Eine Powerstation ersetzt keine Hausversorgung.',
  [Q_SMARTZONE_NETTO, Q_NEXTPIT, Q_BBK_STROM],
  kaufen=[{'was': 'Tragbare Powerstation mit USB-C-PD- und 12-V-Ausgang', 'wo': 'Elektronikhandel oder Preisvergleich', 'link': such('powerstation usb c pd 12v')}],
  gefahr='vorsicht',
  sicherheitshinweis='Powerstation nicht abdecken, nicht neben Wärmequellen betreiben und nie per Stecker-Stecker-Kabel mit dem Hausnetz verbinden.',
  beleg='geprüft', beleg_hinweis='Wandlungsverluste und Leerlaufverbrauch aus den Quellen; die Rechnung über das Energielabel ist eine eigene Faustregel.'))

L.append(K('su-solar-panel', 'ohne_steckdose', 'Solarpanel: erst die Powerbank, dann das Handy',
  'Unterwegs oder bei längerem Stromausfall mit Sonnenstrom nachladen – ohne Frust.',
  'Das Handy direkt an ein kleines Solarpanel hängen und sich wundern, warum es ständig abbricht.',
  'Das Solarpanel tagsüber eine Powerbank laden lassen und das Handy abends an der Powerbank aufladen. Das Panel direkt zur Sonne ausrichten, nicht hinter eine Fensterscheibe legen und mit deutlich weniger Leistung rechnen, als draufsteht.',
  ['Panel mit USB-Ausgang wählen; für ein Handy pro Tag eher 20 W oder mehr Nennleistung nehmen.',
   'Panel schräg zur Sonne stellen und alle ein bis zwei Stunden nachdrehen.',
   'Erst eine Powerbank als Puffer laden – sie verträgt die schwankende Leistung besser als das Handy.',
   'Das Handy abends an der Powerbank laden.',
   'Panel nicht hinter Glas, nicht im Schatten und nicht flach auf heißem Boden betreiben.'],
  'Die Nennleistung gilt für Laborbedingungen mit voller, senkrechter Sonne. In der Praxis lieferte ein 20-W-Panel im Test nur rund 5 W in der Spitze und bei Dunst gut 2 W. Fällt die Leistung kurz ab, etwa durch eine Wolke, brechen Handys das Laden oft ab und starten nicht von selbst neu – eine Powerbank überbrückt das.',
  'In Deutschland liefern kleine Panels im Winter und bei Bewölkung sehr wenig. Für den Stromausfall ist eine vorher geladene Powerbank verlässlicher; das Panel ist eine Ergänzung.',
  [Q_SMARTZONE_SOLAR, Q_MACWELT_SOLAR],
  kaufen=[{'was': 'Faltbares Solarpanel mit USB-Ausgang, 20 W oder mehr', 'wo': 'Outdoor- oder Elektronikhandel', 'link': such('faltbares solarpanel usb 20w')}],
  beleg='geprüft', beleg_hinweis='Messwerte aus einem Einzeltest; die Empfehlung zur Nennleistung ist eine eigene Ableitung daraus.'))

L.append(K('su-radio-licht', 'ohne_steckdose', 'Radio und Licht für den Stromausfall',
  'Bei einem Stromausfall informiert bleiben und nicht im Dunkeln sitzen.',
  'Sich auf das Handy verlassen – das bei Stromausfall bald leer ist und oft auch kein Netz mehr hat.',
  'Ein Radio, das mit Batterien, Kurbel oder Solar läuft, eine Taschenlampe, Ersatzbatterien und geladene Powerbanks bereithalten. Beim Neukauf ein Radio mit DAB+ wählen, weil UKW in den nächsten Jahren schrittweise abgeschaltet wird.',
  ['Radio mit Batteriebetrieb und möglichst zusätzlich Kurbel oder Solarzelle anschaffen, beim Neukauf mit DAB+ und UKW.',
   'Sender der eigenen Region einspeichern und ausprobieren, solange alles funktioniert.',
   'Taschenlampe oder Stirnlampe und passende Batterien oder Akkus an einem festen Platz lagern.',
   'Ein bis zwei Powerbanks geladen halten und alle paar Monate nachladen.',
   'Die BBK-Checkliste einmal durchgehen: Sie nennt auch Wasser, Vorräte und Medikamente.'],
  'Bei einem großflächigen Stromausfall fallen Mobilfunk und Internet oft nach kurzer Zeit aus, Radiosender senden mit Notstrom weiter. Das Bundesamt für Bevölkerungsschutz (BBK) rät deshalb zu einem batteriebetriebenen oder Kurbelradio. Weil UKW zwischen 2031 und 2037 durch DAB+ ersetzt werden soll, ist ein DAB+-Gerät zukunftssicher.',
  'Mit einer Kurbel lässt sich ein Handy nur mühsam laden – die Kurbel ist für Radio und Licht gedacht, nicht als Hauptstromquelle. Die Abschaltdaten für UKW können sich noch ändern.',
  [Q_BBK_STROM, Q_BBK_CHECK, Q_BBK_INFO],
  kaufen=[{'was': 'Notfallradio mit DAB+, UKW, Kurbel und Batteriefach', 'wo': 'Elektronikhandel oder Preisvergleich', 'link': such('notfallradio dab+ kurbel')}],
  beleg='geprüft', beleg_hinweis='Empfehlungen vom BBK; die Einschätzung zum Handy-Laden per Kurbel ist allgemeines Praxiswissen.',
  beste_wahl=False))

L.append(K('su-dynamo', 'ohne_steckdose', 'Handy laden beim Radfahren',
  'Auf längeren Radtouren Navi und Handy ohne Steckdose geladen halten.',
  'Mehrere Powerbanks mitschleppen oder abends eine Steckdose suchen.',
  'Ein USB-Lader am Nabendynamo liefert während der Fahrt Strom. Am besten lädt er tagsüber eine kleine Pufferbatterie (eingebaut oder als Powerbank), aus der das Handy dann gleichmäßig lädt.',
  ['Prüfen, ob das Rad einen Nabendynamo hat (verdickte Vorderradnabe mit Kabel); Seitenläufer-Dynamos sind dafür kaum geeignet.',
   'USB-Lader für Nabendynamo wählen, am besten mit eingebautem Pufferakku oder mit Powerbank dahinter.',
   'Den Lader vom Fachhändler oder nach Anleitung anschließen; die Lichtanlage muss weiter funktionieren.',
   'Handy im Flugmodus oder mit gedimmtem Bildschirm navigieren lassen, dann reicht die Ladung deutlich weiter.'],
  'Ein Nabendynamo liefert nach Norm rund 3 Watt – ab etwa 11 bis 20 km/h, je nach Lader, genug, um ein Handy zu laden. Im Test kam ein Lader bei 18 km/h auf etwa 500 mA, was ein Handy mit eingeschaltetem Navi-Display gerade so hält. Bei Ampeln und Bergauffahrten bricht der Strom ab; ein Puffer glättet das.',
  'Langsame Fahrt, häufige Stopps und Licht an teilen sich die wenigen Watt. Für schnelle Ladung oder große Geräte reicht es nicht.',
  [Q_TEST_DYN, Q_GPS_STROM, Q_GPS_C2C],
  kaufen=[{'was': 'USB-Lader für Nabendynamo mit Pufferakku', 'wo': 'Fahrradhandel', 'link': such('usb lader nabendynamo pufferakku')}],
  beleg='geprüft'))

L.append(K('su-auto-12v', 'ohne_steckdose', 'Im Auto: USB-C-Adapter statt Wechselrichter',
  'Laptop, Handy und Kleingeräte im Auto laden, ohne die Batterie leer zu ziehen.',
  'Einen 230-V-Wechselrichter in die 12-V-Buchse stecken und darüber das Laptop-Netzteil betreiben – auch bei ausgeschaltetem Motor.',
  'Ein USB-C-PD-Adapter für die 12-V-Buchse lädt Handy und viele Laptops direkt, ohne den Umweg über 230 V. Größere Mengen nur laden, während der Motor läuft.',
  ['USB-C-PD-Adapter für die 12-V-Buchse mit genug Watt für das größte Gerät wählen (Laptop meist 45–65 W).',
   'Bei laufendem Motor laden; bei stehendem Motor nur kurz und wenig.',
   'Die Buchse nicht mit Heizgeräten oder anderen großen Verbrauchern belasten.',
   'Für viele Stunden Strom am Rastplatz oder Campingplatz lieber eine Powerbank oder Powerstation mitnehmen und während der Fahrt laden.'],
  'Der Umweg 12 V → 230 V → Laptop-Netzteil verliert zweimal Energie; der USB-C-Adapter wandelt nur einmal. Der ADAC warnt, dass Verbraucher wie Radio, Licht oder Lüftung bei ausgeschaltetem Motor die Starterbatterie schnell entladen, und dass die 12-V-Buchse nicht für hohe Ströme gedacht ist.',
  'Manche Autos schalten die 12-V-Buchse mit der Zündung ab. Ältere oder kalte Batterien sind schneller leer. Den Motor nie in einer geschlossenen Garage laufen lassen, um zu laden – Abgase sind lebensgefährlich.',
  [Q_ADAC_BATT, Q_PCW_LAPTOP],
  gefahr='vorsicht',
  sicherheitshinweis='Motor zum Laden nie in geschlossenen Räumen laufen lassen (Kohlenmonoxid).',
  kaufen=[{'was': 'USB-C-PD-Adapter für die 12-V-Buchse, 65 W', 'wo': 'Elektronik- oder Autozubehörhandel', 'link': such('kfz usb c pd 65w adapter')}],
  beleg='geprüft', beleg_hinweis='ADAC-Hinweise geprüft; der Vergleich der Wandlungsverluste ist allgemeines Fachwissen.'))

L.append(K('su-flugzeug', 'ohne_steckdose', 'Powerbank im Flugzeug: Wh auf dem Etikett zählt',
  'Mit Powerbank fliegen, ohne sie an der Kontrolle abgeben zu müssen.',
  'Die Powerbank in den Koffer packen oder eine große Powerstation mitnehmen.',
  'Powerbanks gehören immer ins Handgepäck. Die Grenze liegt in Wattstunden: Bis 100 Wh ist meist erlaubt, 100–160 Wh nur mit Genehmigung der Fluggesellschaft, darüber gar nicht. Manche Fluggesellschaften erlauben seit 2026 höchstens zwei Powerbanks und verbieten Benutzen und Laden an Bord.',
  ['Wh auf dem Etikett suchen oder ausrechnen: mAh × 3,7 ÷ 1000 (20.000 mAh ≈ 74 Wh, 27.000 mAh ≈ 100 Wh).',
   'Vor dem Flug die Regeln der eigenen Fluggesellschaft nachlesen – sie unterscheiden sich in Anzahl und Nutzung an Bord.',
   'Powerbank ins Handgepäck, nie in den aufgegebenen Koffer; Anschlüsse vor Kurzschluss schützen.',
   'An Bord nicht benutzen, wenn die Airline es verbietet; das Handy vorher voll laden.'],
  'Lithium-Akkus können bei einem Defekt in Brand geraten. In der Kabine wird ein Brand schnell bemerkt und gelöscht, im Frachtraum nicht. Deshalb gelten feste Wattstunden-Grenzen; einige Fluggesellschaften haben die Regeln 2026 zusätzlich verschärft.',
  'Die Regeln ändern sich häufig und sind je Fluggesellschaft verschieden; die Angaben hier sind ein Stand von Ende 2026. Powerbanks ohne erkennbare Wh- oder mAh-Angabe können abgelehnt werden.',
  [Q_LH],
  beleg='geprüft', beleg_hinweis='Geprüft an den Regeln einer großen deutschen Airline-Gruppe (Januar 2026); andere Fluggesellschaften können abweichen.'))

L.append(K('su-fw-aggregat', 'ohne_steckdose', 'Stromerzeuger in Garage, Keller oder Wohnung',
  'Bei einem Stromausfall mit einem Benzin-Stromerzeuger (Aggregat) Strom haben.',
  'Den Stromerzeuger bei schlechtem Wetter in die Garage, den Keller oder auf den überdachten Balkon stellen – „Tor bleibt ja offen“.',
  'Finger weg: Stromerzeuger mit Verbrennungsmotor nie in Garage, Keller, Werkstatt, Wohnung oder Zelt betreiben, auch nicht bei offenem Tor oder Fenster. Sichere Alternative: eine Powerstation mit Akku (ohne Abgase) im Haus, das Aggregat nur im Freien mit großem Abstand zu Fenstern, Türen und Lüftungsöffnungen – und ein Kohlenmonoxid-Melder im Haus.',
  [],
  'Verbrennungsmotoren erzeugen Kohlenmonoxid (CO). Das Gas ist farb- und geruchlos, man bemerkt es nicht. Schon nach kurzer Zeit in einem schlecht belüfteten Raum können Kopfschmerz, Übelkeit, Bewusstlosigkeit und Tod folgen. Ein offenes Tor reicht nicht, um das Gas sicher abzuführen.',
  'Auch im Freien können Abgase durch Fenster und Lüftungsöffnungen ins Haus ziehen. Bei Kopfschmerz, Schwindel oder Übelkeit sofort an die frische Luft und den Notruf 112 wählen.',
  [Q_BONN_CO, Q_OOE_CO, Q_BRANDWACHT],
  gefahr='finger_weg',
  sicherheitshinweis='Lebensgefahr durch Kohlenmonoxid: Geräte mit Verbrennungsmotor nur im Freien betreiben.',
  beleg='geprüft'))

# ---------- balkon ----------
L.append(K('su-balkon-800', 'balkon', 'Balkonkraftwerk: 800 W, ein Formular, fertig',
  'Mit Solarmodulen am Balkon oder auf der Terrasse eigenen Strom erzeugen und die Stromrechnung senken.',
  'Glauben, man brauche einen Elektriker, eine Genehmigung vom Netzbetreiber und viel Papierkram.',
  'Ein fertiges Steckersolar-Set mit bis zu 800 W Wechselrichter-Leistung kaufen und es online im Marktstammdatenregister eintragen – kostenlos und mit wenigen Angaben. Eine eigene Anmeldung beim Netzbetreiber ist seit Mai 2024 nicht mehr nötig.',
  ['Ein komplettes Set kaufen: Module (zusammen höchstens 2000 Wp), Wechselrichter mit höchstens 800 W und Zertifikat nach VDE-AR-N 4105.',
   'Module sicher befestigen (Sturm!), nach Süden, Osten oder Westen ausrichten, ohne Schatten.',
   'Einstecken nach Anleitung des Herstellers – an eine geeignete Steckdose oder eine spezielle Einspeisesteckdose.',
   'Innerhalb eines Monats nach Inbetriebnahme im Marktstammdatenregister (online bei der Bundesnetzagentur) eintragen.',
   'Der Netzbetreiber tauscht bei Bedarf den Stromzähler; bis dahin darf der alte Zähler weiterlaufen.'],
  'Das Solarpaket I hat 2024 die Regeln vereinfacht: höhere Grenze von 800 W am Wechselrichter, bis zu 2000 Wp Modulleistung, und nur noch eine Eintragung im Register statt zwei Anmeldungen. Der Strom fließt direkt in die Geräte der Wohnung, die gerade laufen – Kühlschrank, Router, Standby-Geräte.',
  'Wie viel man spart, hängt davon ab, wie viel Strom tagsüber gerade verbraucht wird; überschüssiger Strom geht ohne Vergütung ins Netz. Das Set darf nicht selbst umgebaut oder mit eigenen Wechselrichtern kombiniert werden. Mieter und Eigentümergemeinschaften müssen zustimmen lassen (siehe nächster Kniff).',
  [Q_ADAC_BALKON, Q_IMMOWELT],
  kaufen=[{'was': 'Steckersolar-Komplettset, 800 W Wechselrichter', 'wo': 'Fachhandel oder Preisvergleich', 'link': such('balkonkraftwerk komplettset 800w')}],
  gefahr='vorsicht',
  sicherheitshinweis='Nur fertige, zertifizierte Sets nach Anleitung anschließen; nichts am Wechselrichter oder an der Hausinstallation selbst verändern.',
  beleg='geprüft',
  beste_wahl=True))

L.append(K('su-balkon-miete', 'balkon', 'Als Mieter: Anspruch auf Erlaubnis',
  'Auch in einer Mietwohnung oder Eigentumswohnung ein Balkonkraftwerk aufstellen.',
  'Den Vermieter fragen, ein „Nein“ hinnehmen oder es heimlich aufbauen.',
  'Seit Oktober 2024 gelten Steckersolargeräte als „privilegierte Maßnahme“: Mieter haben grundsätzlich Anspruch auf die Erlaubnis, Wohnungseigentümer ebenso gegenüber der Gemeinschaft. Der Vermieter darf mitreden, wie und wo es angebracht wird – ablehnen darf er nur, wenn es ihm nicht zuzumuten ist.',
  ['Schriftlich um Erlaubnis bitten und kurz beschreiben: welches Set, wo und wie befestigt (Musterschreiben gibt es bei Mietervereinen).',
   'Vorschläge des Vermieters zur Befestigung oder zum Ort ernst nehmen – darüber darf er mitbestimmen.',
   'Erst nach der Zustimmung montieren und im Marktstammdatenregister eintragen.',
   'Seit Dezember 2025 erlaubt eine Norm unter Bedingungen auch den normalen Schutzkontaktstecker – das nimmt vielen Vermietern die Sorge vor Spezialsteckdosen.'],
  'Der Gesetzgeber hat Balkonsolar in § 554 BGB (Miete) und § 20 WEG (Eigentum) aufgenommen. Damit liegt die Hürde beim Vermieter: Er muss begründen, warum es nicht zumutbar ist, nicht der Mieter, warum er es will.',
  'Denkmalschutz, Statik oder eine unsichere Befestigung können Gründe für Auflagen sein. Die Rechtslage ist neu; im Streitfall berät ein Mieterverein. Keine Rechtsberatung.',
  [Q_BMV, Q_HAUFE, Q_IMMOWELT],
  beleg='geprüft'))

L.append(K('su-balkon-stromausfall', 'balkon', '„Mit Balkonkraftwerk habe ich bei Stromausfall Strom“',
  'Wissen, ob die Solaranlage am Balkon bei einem Stromausfall hilft.',
  'Sich darauf verlassen, dass die eigenen Module bei einem Blackout die Wohnung versorgen.',
  'Stimmt nicht: Ein normales Balkonkraftwerk schaltet bei Stromausfall sofort ab – auch bei Sonnenschein. Für Notstrom braucht es einen Speicher mit eigener Notstrom-Steckdose, an die man Geräte direkt ansteckt, oder eine Powerstation.',
  ['Datenblatt prüfen: Nur Speicher mit ausdrücklicher „Notstrom“- oder „Inselbetrieb“-Funktion liefern bei Netzausfall Strom – und dann nur an ihrer eigenen Steckdose.',
   'Für den Notfall eine Powerstation einplanen, die das Balkonkraftwerk oder ein Solarpanel tagsüber laden kann, wenn sie dafür einen Solareingang hat.',
   'Wichtige Geräte (Router, Licht, Handy) für den Notfall auf USB oder 12 V umstellen (siehe USB-Kniffe).'],
  'Der Wechselrichter muss sich nach Norm (VDE-AR-N 4105) vom Netz trennen, sobald das Netz ausfällt. Sonst stünden Leitungen unter Spannung, an denen Techniker gerade arbeiten. Ohne Netz als Taktgeber arbeitet der Wechselrichter gar nicht.',
  'Auch mit Notstrom-Speicher werden nur die Geräte an dieser Steckdose versorgt, nicht die ganze Wohnung.',
  [Q_HOMESMART, Q_ADAC_BALKON],
  mythos=True,
  was_stimmt='Bei Stromausfall liefert ein Balkonkraftwerk keinen Strom. Nur ein Speicher mit Notstromfunktion oder eine Powerstation versorgt dann einzelne Geräte.',
  beleg='geprüft'))

speichern('teil2.json', L)
