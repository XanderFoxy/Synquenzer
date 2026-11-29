# Teil 3: Reparieren, Rechte, Finger weg
from h import K, Q, such, speichern

Q_VZ_RC = Q('Verbraucherzentrale: Repair-Cafés – reparieren statt wegwerfen', 'https://www.verbraucherzentrale.de/wissen/umwelt-haushalt/nachhaltigkeit/repaircafes-reparieren-statt-wegwerfen-8208')
Q_VZNRW_LOHNT = Q('Verbraucherzentrale NRW: Lohnt es sich, Elektrogeräte zu reparieren?', 'https://www.verbraucherzentrale.nrw/wissen/umwelt-haushalt/nachhaltigkeit/lohnt-es-sich-elektrogeraete-zu-reparieren-8197')
Q_RI = Q('Netzwerk Reparatur-Initiativen: Karte der Reparatur-Treffs', 'https://www.reparatur-initiativen.de/')
Q_RCORG = Q('Repair Café International: Repair-Café in der Nähe finden', 'https://www.repaircafe.org/de/')
Q_IFIXIT = Q('iFixit: kostenlose Reparaturanleitungen (deutsch)', 'https://www.ifixit.com/de-de')
Q_SAB = Q('Freistaat Sachsen: Förderrichtlinie Reparaturbonus/2025 (REVOSax)', 'https://revosax.sachsen.de/vorschrift/21483')
Q_HWB_SN = Q('Handwerksblatt: Reparaturbonus in Sachsen ist zurück', 'https://www.handwerksblatt.de/themen-specials/reparieren-statt-wegwerfen/reparaturbonus-in-sachsen-ist-zurueck')
Q_EUWID_TH = Q('EUWID: Reparaturbonus wird in Thüringen eingestellt', 'https://www.euwid-recycling.de/news/politik/reparaturbonus-wird-in-thueringen-eingestellt-190925/')
Q_BZ_TH = Q('Berliner Zeitung: Thüringen scheitert mit Reparaturbonus im Bundesrat', 'https://www.berliner-zeitung.de/article/thueringen-scheitert-mit-reparaturbonus-im-bundesrat-10035258')
Q_BDST_BE = Q('Bund der Steuerzahler: Berliner Reparaturbonus (Stand Mai 2026)', 'https://www.steuerzahler.de/aktuelles/detail/berliner-reparaturbonus/')
Q_TZ_BE = Q('techzeitgeist: Berliner Reparaturbonus – Reparatur ohne Zuschuss (Stand September 2026)', 'https://www.techzeitgeist.de/berliner-reparaturbonus-reparatur-ohne-zuschuss/')
Q_DHZ_LAENDER = Q('Deutsche Handwerks-Zeitung: Bundesweiter Reparaturbonus gescheitert – das tut sich in den Ländern', 'https://www.deutsche-handwerks-zeitung.de/bundesweiter-reparaturbonus-gescheitert-das-tut-sich-in-den-laendern-378638/')
Q_HWB_BY = Q('Handwerksblatt: Reparaturbonus für Bayern beantragt (Kommunen fördern bereits)', 'https://www.handwerksblatt.de/themen-specials/reparieren-statt-wegwerfen/gruene-beantragen-reparaturbonus-fuer-bayern')
Q_WKO_AT = Q('WKO: Geräte-Retter-Prämie startet im Jänner 2026 neu (Österreich)', 'https://www.wko.at/ktn/handel/elektro-einrichtungsfachhandel/geraete-retter-praemie-startet-im-jaenner-2026-neu-durch')
Q_VZ_RAR = Q('Verbraucherzentrale: Recht auf Reparatur – mehr Rechte seit 31. Juli 2026', 'https://www.verbraucherzentrale.de/wissen/vertraege-reklamation/kundenrechte/recht-auf-reparatur-mehr-rechte-seit-31-juli-2026-124253')
Q_EVZ_RAR = Q('Europäisches Verbraucherzentrum: Recht auf Reparatur', 'https://www.evz.de/aktuelles/pressemitteilungen/recht-reparatur/')
Q_EU_RAR = Q('EU-Kommission: Recht auf Reparatur – neue Verbraucherrechte ab 31.07.2026', 'https://commission.europa.eu/news-and-media/news/right-repair-new-consumer-rights-easy-and-attractive-repairs-2026-07-31_de')
Q_DIHK_RAR = Q('DIHK: Recht auf Reparatur – reparieren statt wegwerfen', 'https://www.dihk.de/de/serviceportal/fuer-gewerbetreibende-unternehmer/recht-regeln-und-sicherheit/gesetzliche-neuregelungen/recht-auf-reparatur-reparieren-statt-wegwerfen-141686')
Q_EVZ_ET = Q('Europäisches Verbraucherzentrum: Ersatzteile – so lange müssen sie verfügbar sein', 'https://www.evz.de/einkaufen-internet/nachhaltig-einkaufen/ersatzteile-so-lange-muessen-sie-verfuegbar-sein.html')
Q_VZ_ET = Q('Verbraucherzentrale: Ersatzteile und Reparatur bei Haushaltsgeräten', 'https://www.verbraucherzentrale.de/node/19974')
Q_EU_PHONE = Q('EU-Kommission: Neue Regeln für langlebige und reparierbare Smartphones und Tablets (ab 20.06.2025)', 'https://single-market-economy.ec.europa.eu/news/new-eu-rules-durable-energy-efficient-and-repairable-smartphones-and-tablets-start-applying-2025-06-20_en')
Q_VZHH_LABEL = Q('Verbraucherzentrale Hamburg: Neues Energielabel für Smartphones und Tablets – das bedeuten die Zeichen', 'https://www.vzhh.de/themen/bauen-immobilien-energie/energiesparen-im-haushalt/neues-energielabel-fuer-smartphones-tablets-das-bedeuten-die-zeichen')
Q_HWB_HANDY = Q('Handwerksblatt: Handys werden besser reparierbar', 'https://www.handwerksblatt.de/themen-specials/reparieren-statt-wegwerfen/handys-werden-besser-reparierbar')
Q_CHAMBERS = Q('Chambers: Austauschpflicht für Batterien nach Art. 11 EU-Batterieverordnung', 'https://chambers.com/articles/austauschpflicht-für-batterien-2')
Q_TEST_BATT = Q('Stiftung Warentest: EU-Batterieverordnung – austauschbare Akkus sind bald Pflicht', 'https://www.test.de/EU-Batterieverordnung-Austauschbare-Akkus-sind-bald-Pflicht-6321797-0/')
Q_ZDF_AKKU = Q('ZDFheute: Akku richtig laden und schonen', 'https://www.zdfheute.de/ratgeber/akku-richtig-laden-schonen-handy-lithium-ionen-akku-tipps-100.html')
Q_UBA_LI = Q('Umweltbundesamt: Lithium-Batterien und Lithium-Ionen-Akkus', 'https://www.umweltbundesamt.de/umwelttipps-fuer-den-alltag/elektrogeraete/lithium-batterien-lithium-ionen-akkus')
Q_NABU_BATT = Q('NABU: Batterien richtig entsorgen', 'https://www.nabu.de/aktiv-werden/tipps-und-anleitungen/muelltrennung/batterien-richtig-entsorgen')
Q_BDE_LI = Q('BDE: Häufige Fragen zu Lithium-Ionen-Akkus', 'https://www.bde.de/presse/faq-lithium-ionen-akkus/')
Q_BGETEM = Q('BG ETEM: Aus Unfällen lernen – Körperdurchströmung durch Kondensatoraufladung (PDF)', 'https://www.bgetem.de/redaktion/arbeitssicherheit-gesundheitsschutz/dokumente-und-dateien/aus-unfaellen-lernen/pdf-elektrotechnischen-industrie/aus-unfaellen-lernen-koerperdurchstroemung-durch-kondensatoraufladung/@@download/file/BG_Infoblatt_Unfall_Wechselrichter%2011_2014%20www_X.pdf')
Q_BAUA = Q('BAuA: Elektrische Gefährdungen', 'https://www.baua.de/DE/Themen/Arbeitsgestaltung/Gefaehrdungsbeurteilung/Handbuch-Gefaehrdungsbeurteilung/Expertenwissen/Elektrische-Gefaehrdungen')
Q_PS_EINSPEISEN = Q('Hersteller-Ratgeber: Kann eine Powerstation ins Hausnetz einspeisen?', 'https://www.ankersolix.com/de/blogs/portable-power/powerstation-nachteinspeisung')
Q_HOMESMART = Q('homeandsmart: Balkonkraftwerk bei Stromausfall – warum es abschaltet', 'https://www.homeandsmart.de/balkonkraftwerk-bei-stromausfall')
Q_MIMIKAMA = Q('Mimikama: Eine Reise in die Welt der „freien Energie“', 'https://www.mimikama.org/allgemein/eine-reise-in-die-welt-der-freien-energie-wie-spart-man-jhrlich-mehr-als-38741-eur-an-seiner-stromrechnung/')

L = []
SA = {}  # sichere_alternative je finger_weg-Kniff

# ---------- reparieren ----------
L.append(K('su-repair-cafe', 'reparieren', 'Repair-Café: gemeinsam reparieren, fast kostenlos',
  'Ein kaputtes Gerät, Kleidungsstück oder Spielzeug wieder in Gang bringen, ohne Werkstattpreise.',
  'Gerät wegwerfen und neu kaufen, weil eine Werkstatt zu teuer scheint.',
  'Ins nächste Repair-Café gehen: Ehrenamtliche helfen beim Reparieren, Werkzeug ist da, man zahlt meist nur eine Spende und die Ersatzteile. In Deutschland gibt es weit über tausend solcher Treffs.',
  ['Auf den Karten der Reparatur-Netzwerke den nächsten Treff und seinen Termin suchen – nicht jeder Treff steht in beiden Karten.',
   'Vorher nachlesen oder anrufen, ob es dort Helfer für die Geräteart gibt (Elektro, Fahrrad, Textil, Computer).',
   'Gerät mit Netzteil, Fernbedienung oder Zubehör mitbringen und den Fehler aufschreiben: Was geht nicht mehr, seit wann, was wurde schon versucht?',
   'Selbst mitschrauben: Man lernt dabei, wie das Gerät aufgebaut ist.',
   'Braucht es ein Ersatzteil, die genaue Typenbezeichnung notieren und beim nächsten Termin wiederkommen.'],
  'Viele Geräte haben einfache Defekte: lose Kontakte, verschmutzte Schalter, gerissene Riemen, eine durchgebrannte Sicherung. Für eine Werkstatt lohnt sich der Aufwand oft nicht, für erfahrene Ehrenamtliche ist es eine Sache von Minuten. Die Verbraucherzentralen zählen allein im deutschen Netzwerk rund 1.750 Initiativen.',
  'Termine sind meist nur einmal im Monat, und es gibt keine Garantie auf Erfolg. Arbeiten an Geräten mit Netzspannung übernehmen die Helfer vor Ort, nicht man selbst zu Hause (siehe Finger weg).',
  [Q_VZ_RC, Q_RI, Q_RCORG, Q_VZNRW_LOHNT],
  kosten={'ueblich_eur': None, 'kniff_eur': None, 'hinweis': 'Meist freiwillige Spende plus Ersatzteile; keine Preisprüfung.'},
  beste_wahl=True))

L.append(K('su-anleitungen', 'reparieren', 'Erst die Anleitung suchen, dann schrauben',
  'Herausfinden, ob ein Defekt einfach zu beheben ist und welches Teil fehlt – bevor man Geld ausgibt.',
  'Ohne Plan aufschrauben, Teile verlieren oder gleich das ganze Gerät ersetzen.',
  'Für sehr viele Geräte gibt es kostenlose Schritt-für-Schritt-Anleitungen mit Fotos, Werkzeugliste und Schwierigkeitsgrad. Mit der genauen Typenbezeichnung und dem Fehlerbild findet man sie schnell – und sieht, ob man es selbst schafft oder lieber eine Werkstatt fragt.',
  ['Typenbezeichnung vom Typenschild abschreiben (Boden, Rückseite, Akkufach, Tür-Innenseite).',
   'In einem freien Reparatur-Portal oder mit „Typenbezeichnung + Fehler“ suchen; auch die Bedienungsanleitung hat oft eine Fehlertabelle.',
   'Schwierigkeitsgrad und Werkzeugliste ansehen. Ist ein Akku verklebt oder muss an Netzspannung gearbeitet werden: nicht selbst machen, Werkstatt oder Repair-Café fragen.',
   'Beim Zerlegen Fotos machen und Schrauben in einer Eierschachtel oder auf Klebeband in der richtigen Reihenfolge ablegen.',
   'Ersatzteile mit genau dieser Typen- oder Teilenummer bestellen.'],
  'Die meisten Ausfälle betreffen wenige typische Teile: Display, Akku, Ladebuchse, Tasten, Lüfter, Riemen, Dichtungen. Wenn andere denselben Fehler schon gelöst und dokumentiert haben, spart das Zeit und vermeidet, dass beim Öffnen etwas zerbricht.',
  'Anleitungen sind von Freiwilligen geschrieben und nicht für jedes Modell vorhanden. Bei laufender Garantie oder Gewährleistung kann eigenes Öffnen Ansprüche gefährden – dann zuerst den Händler fragen.',
  [Q_IFIXIT, Q_VZNRW_LOHNT],
  zeit={'ueblich_min': None, 'kniff_min': 10},
  beleg='aus_wissen', beleg_hinweis='Allgemeines Reparatur-Praxiswissen; das Anleitungsportal ist als Quelle verlinkt, die Ablage-Tipps sind eigene Praxistipps.'))

L.append(K('su-reparaturbonus', 'reparieren', 'Reparaturbonus: Wo der Staat mitzahlt (Stand Ende 2026)',
  'Bei der Reparatur eines Elektrogeräts einen Zuschuss bekommen.',
  'Die volle Rechnung zahlen oder – wegen der Kosten – das Gerät wegwerfen.',
  'Vor der Reparatur nachsehen, ob das eigene Bundesland oder die eigene Stadt einen Reparaturbonus zahlt. Am verlässlichsten läuft er derzeit in Sachsen: 50 % der Kosten, höchstens 200 € je Reparatur, bis zu zweimal im Jahr.',
  ['Sachsen: Antrag nach der Reparatur online über das Förderportal der Sächsischen Aufbaubank; Hauptwohnsitz in Sachsen, volljährig, Reparatur bei einem Fachbetrieb.',
   'Berlin: Der Bonus (50 %, bis 200 €) war 2024 gestartet; im September 2026 waren laut Bericht keine neuen Anträge möglich. Vorher auf der Seite der Förderbank nachsehen.',
   'Thüringen: Der Bonus wurde ab 2026 eingestellt; ein Vorstoß für einen bundesweiten Bonus ist im Mai 2026 im Bundesrat gescheitert.',
   'Andere Länder: Kein Landesprogramm bekannt, aber einzelne Städte (zum Beispiel einige in Bayern) fördern Reparaturen. Bei der eigenen Stadt oder dem Abfallbetrieb nachfragen.',
   'Immer: Rechnung aufheben, unbar bezahlen (in Berlin waren Barzahlungen ausgeschlossen) und die Bedingungen vor dem Auftrag lesen.'],
  'Mehrere Länder haben Reparaturen bezuschusst, um Elektroschrott zu vermeiden. Die Programme hängen aber an jährlichen Haushaltsmitteln: Ist das Geld ausgeschöpft, werden keine Anträge mehr angenommen. Darum ändert sich der Stand häufig. In Österreich gibt es seit Januar 2026 eine ähnliche „Geräte-Retter-Prämie“.',
  'Dieser Kniff ist eine Momentaufnahme von Ende November 2026; die Lage in Berlin und Bayern war unklar. Vor jeder Reparatur den aktuellen Stand beim Land prüfen. Zuschüsse gibt es nur bei teilnehmenden oder gewerblichen Betrieben, nicht für Selbstreparatur.',
  [Q_SAB, Q_HWB_SN, Q_TZ_BE, Q_BDST_BE, Q_EUWID_TH, Q_BZ_TH, Q_DHZ_LAENDER, Q_HWB_BY, Q_WKO_AT],
  kosten={'ueblich_eur': None, 'kniff_eur': None, 'hinweis': 'Sachsen: Zuschuss 50 % der Reparaturkosten, höchstens 200 € je Reparatur (laut Förderrichtlinie und Fachpresse).'},
  beleg='geprüft', beleg_hinweis='Sachsen, Thüringen und Berlin mit Quellen geprüft; der Stand in Berlin stammt aus einem Bericht vom September 2026, Bayern nur aus Fachpresse.'))

L.append(K('su-akku-tausch', 'reparieren', 'Akku tauschen statt Gerät ersetzen',
  'Handy, Laptop, Kopfhörer, Akku-Werkzeug oder E-Bike weiter nutzen, wenn der Akku nachlässt.',
  'Das ganze Gerät ersetzen, weil der Akku nicht mehr lange hält.',
  'Nur den Akku ersetzen: Bei Geräten mit Wechselakku einfach einen passenden neuen kaufen, bei verbauten Akkus beim Hersteller-Service oder in einer Fachwerkstatt tauschen lassen. Ab Februar 2027 müssen Akkus in vielen neuen Geräten vom Nutzer selbst austauschbar sein.',
  ['In den Einstellungen nachsehen, wie gut der Akku noch ist (viele Handys zeigen den „Akkuzustand“ in Prozent).',
   'Wechselakku (Werkzeug, Kamera, E-Bike): Original oder vom Hersteller freigegebenen Ersatz kaufen – mit gleicher Spannung und passendem Anschluss.',
   'Verbauter Akku (Handy, Laptop, Kopfhörer): Preis beim Hersteller-Service und bei einer Fachwerkstatt erfragen und mit einem Neugerät vergleichen.',
   'Den alten Akku zum Händler oder Wertstoffhof bringen (siehe Entsorgen-Kniff).',
   'Beim nächsten Kauf auf das Label achten: Es nennt bei Handys und Tablets die Ladezyklen und die Reparierbarkeit (siehe Label-Kniff).'],
  'Akkus altern schneller als der Rest des Geräts: Mit jedem Ladezyklus und durch Hitze verlieren sie Kapazität. Seit Juni 2025 müssen neue Handy- und Tablet-Akkus in der EU nach 800 Ladezyklen noch mindestens 80 % schaffen, und Ersatzteile müssen jahrelang lieferbar sein. Die EU-Batterieverordnung verlangt ab 18. Februar 2027, dass Gerätebatterien vom Endnutzer leicht entnommen und ersetzt werden können – mit Ausnahmen.',
  'Welche Geräte von der Austauschpflicht ausgenommen sind (etwa wasserdichte Geräte oder Handys mit besonders langlebigem Akku), ist im Detail noch umstritten. Verklebte Akkus nicht selbst heraushebeln (siehe Finger weg).',
  [Q_CHAMBERS, Q_TEST_BATT, Q_EU_PHONE, Q_IFIXIT],
  gefahr='vorsicht',
  sicherheitshinweis='Nur fertige, passende Ersatzakkus verwenden; verklebte Lithium-Akkus von einer Fachwerkstatt tauschen lassen.',
  beleg='geprüft', beleg_hinweis='Fristen und 800-Zyklen-Regel geprüft; die Reichweite der Ausnahmen in der Batterieverordnung ist nicht abschließend geklärt.'))

# ---------- rechte ----------
L.append(K('su-recht-reparatur', 'rechte', 'Recht auf Reparatur: auch nach der Gewährleistung',
  'Ein Haushalts- oder Elektrogerät reparieren lassen, auch wenn die Gewährleistung vorbei ist.',
  'Nach zwei Jahren denken, man habe keine Ansprüche mehr, und ein Neugerät kaufen.',
  'Seit dem 31. Juli 2026 müssen Hersteller bestimmte Geräte auch nach Ablauf der Gewährleistung reparieren – gegen ein angemessenes Entgelt und in angemessener Zeit. Das gilt für die Gerätearten, für die es EU-Reparaturvorgaben gibt, etwa Waschmaschinen, Geschirrspüler, Kühlgeräte, Bildschirme, Staubsauger, Handys und Tablets.',
  ['Prüfen, ob das Gerät zu den erfassten Gerätearten gehört (Liste bei der Verbraucherzentrale).',
   'Den Hersteller direkt anschreiben und eine Reparatur samt Kostenangabe verlangen.',
   'Noch in der Gewährleistung? Reparatur statt Austausch wählen: Dann verlängert sich die Gewährleistung einmalig um 12 Monate.',
   'Schriftverkehr und Rechnungen aufheben.'],
  'Die EU-Richtlinie 2024/1799 („Recht auf Reparatur“) wurde in Deutschland im Sommer 2026 ins Bürgerliche Gesetzbuch übernommen. Sie soll Reparieren attraktiver machen als Wegwerfen: durch längere Gewährleistung bei Reparatur und eine Reparaturpflicht der Hersteller für Geräte, deren Bauweise ohnehin schon reparierbar sein muss.',
  'Die Reparatur ist nach der Gewährleistung nicht kostenlos. Für Geräte außerhalb der Liste gibt es keinen eigenen Reparaturanspruch gegen den Hersteller. Neue Regeln gelten für Verträge ab dem 31. Juli 2026. Keine Rechtsberatung.',
  [Q_VZ_RAR, Q_EVZ_RAR, Q_EU_RAR, Q_DIHK_RAR],
  beleg='geprüft',
  beste_wahl=True))

L.append(K('su-ersatzteile', 'rechte', 'Ersatzteile: Hersteller müssen jahrelang liefern',
  'Für ein älteres Haushaltsgerät noch das passende Ersatzteil bekommen.',
  'Annehmen, dass es für ein fünf Jahre altes Gerät nichts mehr gibt.',
  'Für viele große Haushaltsgeräte schreibt die EU vor, wie lange Ersatzteile lieferbar sein müssen – bei Waschmaschinen zum Beispiel 10 Jahre nach dem Verkauf des letzten Geräts dieses Modells. Bestellte Teile müssen innerhalb von 15 Arbeitstagen kommen.',
  ['Modell- und Seriennummer vom Typenschild notieren.',
   'Beim Hersteller-Kundendienst oder einem Fachhändler das Teil mit dieser Nummer anfragen.',
   'Bei Ablehnung höflich auf die Ersatzteilpflicht aus der Ökodesign-Verordnung hinweisen und bei Bedarf die Verbraucherzentrale fragen.',
   'Manche Teile gibt es nur für Fachbetriebe – dann eine Werkstatt beauftragen.'],
  'Seit März 2021 gelten EU-Ökodesign-Vorgaben für Waschmaschinen, Geschirrspüler, Kühlgeräte und Bildschirme: Je nach Teil müssen Ersatzteile 7 bis 10 Jahre lang lieferbar sein, für Waschmaschinen 10 Jahre, und Reparaturinformationen müssen für Fachbetriebe zugänglich sein. Seit Juni 2025 gilt Ähnliches für Handys und Tablets (Ersatzteile 7 Jahre).',
  'Die Fristen gelten für Geräte, die nach Inkrafttreten der Regeln auf den Markt kamen. Einige Teile dürfen Hersteller nur an Fachbetriebe abgeben. Der Preis des Ersatzteils ist nicht vorgeschrieben.',
  [Q_EVZ_ET, Q_VZ_ET, Q_EU_PHONE],
  beleg='geprüft'))

L.append(K('su-label-handy', 'rechte', 'Beim Handykauf aufs Reparatur-Label schauen',
  'Ein Handy oder Tablet kaufen, das lange hält und sich günstig reparieren lässt.',
  'Nur nach Kamera, Speicher und Preis entscheiden.',
  'Seit Juni 2025 tragen neue Handys und Tablets in der EU ein Label mit einer Reparierbarkeitsklasse von A bis E, der Zahl der Akku-Ladezyklen, einer Sturz-Klasse und dem Schutz gegen Wasser und Staub. Bei sonst ähnlichen Geräten lohnt sich das mit der besseren Reparierbarkeitsklasse.',
  ['Im Laden oder im Onlineshop das Label oder das zugehörige Datenblatt öffnen.',
   'Reparierbarkeitsklasse (A ist am besten), Ladezyklen und Sturz-Klasse vergleichen.',
   'Zusätzlich auf die zugesagte Dauer der Software-Updates achten – Hersteller müssen sie mindestens 5 Jahre nach dem Ende des Verkaufs liefern.',
   'Beim Gebrauchtkauf nach dem Akkuzustand fragen.'],
  'Die Ökodesign-Verordnung für Handys und Tablets verlangt seit 20. Juni 2025 Akkus, die nach 800 Ladezyklen noch mindestens 80 % schaffen, Ersatzteile für 7 Jahre und mindestens 5 Jahre Software-Updates. Das Label macht diese Eigenschaften im Laden vergleichbar.',
  'Das Label sagt nichts über Reparaturpreise. Alte Geräte, die vor Juni 2025 in den Handel kamen, haben kein Label.',
  [Q_EU_PHONE, Q_VZHH_LABEL, Q_HWB_HANDY],
  beleg='geprüft'))

# ---------- finger_weg ----------
L.append(K('su-fw-akku-oeffnen', 'finger_weg', 'Lithium-Akkus öffnen, Zellen tauschen, aufgeblähte Akkus zusammendrücken',
  'Eine schwache Powerbank, einen E-Bike-Akku oder einen Werkzeug-Akku billig wieder fit machen.',
  'Im Internet gibt es Videos, wie man Akkupacks aufschneidet, einzelne Zellen tauscht oder neu verlötet – oder einen gewölbten Handy-Akku wieder flach drückt.',
  'Finger weg: Lithium-Akkus nicht öffnen, nicht aufschneiden, nicht löten, nicht anstechen, und aufgeblähte Akkus nicht zusammendrücken, nicht weiter laden und nicht weiter benutzen. Sichere Alternative: kompletter Ersatzakku vom Hersteller oder ein Fachbetrieb, der Akkus instand setzt; aufgeblähte Akkus sofort außer Betrieb nehmen und zur Sammelstelle bringen.',
  [],
  'Lithium-Akkus speichern viel Energie auf kleinem Raum. Wird eine Zelle beschädigt, kurzgeschlossen oder überhitzt, kann sie in Sekunden in Brand geraten oder explodieren; das Feuer lässt sich kaum löschen und setzt giftige Gase frei. Akkupacks haben außerdem eine Schutzelektronik, die beim Bastelumbau leicht falsch arbeitet. Eine Wölbung zeigt, dass sich im Inneren bereits Gas bildet.',
  'Auch beim Transport zur Sammelstelle: Pole abkleben, beschädigte Akkus einzeln in eine nicht brennbare Box legen und vorher bei der Sammelstelle anrufen.',
  [Q_UBA_LI, Q_BDE_LI, Q_NABU_BATT],
  gefahr='finger_weg',
  sicherheitshinweis='Brand- und Explosionsgefahr: Lithium-Akkus nie öffnen, beschädigen oder aufgebläht weiter benutzen. Bei Rauch oder Zischen Abstand halten und 112 wählen.',
  beleg='geprüft',
  beste_wahl=False))
SA['su-fw-akku-oeffnen'] = 'Ersatzakku vom Hersteller oder einen fertigen, passenden Akku kaufen; verbaute oder geklebte Akkus von einer Fachwerkstatt tauschen lassen; für Akkupacks (z. B. E-Bike) einen Fachbetrieb für Akku-Instandsetzung fragen. Aufgeblähte Akkus auf einer nicht brennbaren Unterlage ablegen und zur Sammelstelle bringen.'

L.append(K('su-fw-netzspannung', 'finger_weg', 'Netzteile und 230-V-Geräte selbst aufschrauben',
  'Ein kaputtes Netzteil, eine Mehrfachsteckdose oder ein Gerät mit Netzstecker selbst reparieren.',
  'Gehäuse aufschrauben, Bauteile tauschen, Netzkabel flicken – „ist ja ausgesteckt“.',
  'Finger weg: Geräte und Netzteile, die direkt an der Steckdose hängen, nicht selbst öffnen, und beschädigte Netzkabel nicht mit Klebeband flicken. Sichere Alternative: Repair-Café oder Fachwerkstatt; ein defektes Netzteil durch ein neues, geprüftes ersetzen – oft genügt ein USB-C-Netzteil mit passendem Kabel.',
  [],
  'Netzspannung (230 V) kann tödlich sein. Auch ausgesteckt bleiben Kondensatoren in Netzteilen und Wechselrichtern unter Umständen lange geladen – die Berufsgenossenschaft beschreibt Unfälle, bei denen genau das unterschätzt wurde. Arbeiten an Geräten mit Netzanschluss gehören in die Hand von Elektrofachkräften, die die Sicherheit nach der Reparatur prüfen.',
  'Akku- und USB-Geräte mit niedriger Spannung sind weniger gefährlich – aber auch dort gilt: nicht an Lithium-Akkus basteln.',
  [Q_BGETEM, Q_BAUA, Q_VZ_RC],
  gefahr='finger_weg',
  sicherheitshinweis='Lebensgefahr durch Stromschlag: Geräte mit Netzanschluss nur von Fachleuten öffnen und reparieren lassen.',
  beleg='geprüft'))
SA['su-fw-netzspannung'] = 'Im Repair-Café oder in einer Fachwerkstatt reparieren lassen; Netzteile komplett gegen ein neues, geprüftes Netzteil mit passender Spannung tauschen; beschädigte Kabel und Mehrfachsteckdosen ersetzen.'

L.append(K('su-fw-einspeisen', 'finger_weg', 'Powerstation oder Aggregat per Stecker-Stecker-Kabel ins Hausnetz',
  'Bei Stromausfall die ganze Wohnung aus der Powerstation oder einem Stromerzeuger versorgen.',
  'Ein Kabel mit Stecker an beiden Enden bauen oder kaufen und damit eine Wandsteckdose „rückwärts“ füttern.',
  'Finger weg: Nie Strom über eine Steckdose ins Hausnetz zurückspeisen. Sichere Alternative: Geräte direkt an die Powerstation stecken (am besten über USB oder 12 V), oder von einer Elektrofachkraft einen fest eingebauten Netzumschalter mit eigener Einspeisedose installieren lassen.',
  [],
  'Am Stecker eines solchen Kabels liegen frei berührbar 230 V an – ein Griff genügt für einen tödlichen Stromschlag. Ohne Trennung vom öffentlichen Netz kann der Strom außerdem in die Leitungen draußen fließen, an denen Techniker arbeiten, und kommt das Netz zurück, prallen zwei Stromquellen aufeinander. Solaranlagen haben deshalb eine Pflicht-Abschaltung bei Netzausfall.',
  'Auch mit Umschalter kann eine Powerstation nur wenige Geräte versorgen; geplant werden muss das vom Fachbetrieb.',
  [Q_PS_EINSPEISEN, Q_HOMESMART, Q_BAUA],
  gefahr='finger_weg',
  sicherheitshinweis='Lebensgefahr: Kabel mit Steckern an beiden Enden niemals verwenden.',
  beleg='geprüft', beleg_hinweis='Gefahr und Netztrennung aus Hersteller-Ratgeber und Norm-Hinweis (Abschaltung bei Netzausfall); Unfallgefahr an berührbaren Steckerstiften ist elektrotechnisches Grundwissen.'))
SA['su-fw-einspeisen'] = 'Wichtige Geräte direkt an die Powerstation anschließen, möglichst über USB-C oder 12 V; für eine Hausversorgung eine Elektrofachkraft einen Netzumschalter mit Einspeisedose einbauen lassen.'

L.append(K('su-akku-entsorgen', 'finger_weg', 'Alte Akkus sicher abgeben',
  'Alte Handys, Powerbanks, Akkus und Geräte mit eingebautem Akku loswerden, ohne einen Brand zu riskieren.',
  'Akkus in den Hausmüll oder die Gelbe Tonne werfen oder in einer Schublade sammeln.',
  'Akkus und Geräte mit Akku immer zur Sammelbox im Handel oder zum Wertstoffhof bringen. Vorher die Pole mit Klebeband abkleben. Beschädigte oder aufgeblähte Akkus einzeln, auf einer nicht brennbaren Unterlage, und vorher bei der Sammelstelle anmelden.',
  ['Pole oder Kontakte mit Klebeband abkleben, damit sich lose Akkus nicht gegenseitig kurzschließen.',
   'Kleine Akkus in die Sammelbox im Supermarkt, in der Drogerie oder im Elektrohandel werfen.',
   'Geräte mit fest eingebautem Akku zum Wertstoffhof oder zur Rücknahme im Elektrohandel bringen.',
   'Beschädigte oder aufgeblähte Akkus nicht mehr laden oder benutzen, einzeln in einer Metall- oder Keramikschale lagern und vorher bei der Sammelstelle anrufen.',
   'Bei Rauch, Zischen oder Hitze: Abstand halten, Fenster öffnen, Notruf 112.'],
  'Lithium-Akkus im Restmüll oder in der Gelben Tonne werden beim Pressen im Müllwagen oder in der Sortieranlage beschädigt und verursachen dort immer wieder Brände. In der Sammelbox landen sie dagegen im Recycling, wo Rohstoffe wie Kobalt, Nickel und Lithium zurückgewonnen werden.',
  'Händler, die Batterien verkaufen, müssen Gerätebatterien zurücknehmen; bei großen Akkus (E-Bike) den Fachhandel oder Wertstoffhof fragen.',
  [Q_UBA_LI, Q_NABU_BATT, Q_BDE_LI],
  gefahr='vorsicht',
  sicherheitshinweis='Beschädigte Lithium-Akkus nicht mehr laden und nicht in den Hausmüll geben.',
  beleg='geprüft'))

L.append(K('su-freie-energie', 'finger_weg', '„Freie-Energie-Generator“ und Stromspar-Stecker',
  'Die Stromrechnung mit einem kleinen Gerät oder Bausatz drastisch senken oder ganz loswerden.',
  'Online werden Magnetmotoren, „Freie-Energie-Generatoren“ und Stecker für die Steckdose angeboten, die angeblich Strom aus dem Nichts erzeugen oder den Zähler bremsen.',
  'Finger weg: Kein Gerät erzeugt Energie aus dem Nichts, und ein Stecker in der Steckdose senkt den Verbrauch der übrigen Geräte nicht. Sichere Alternative, die wirklich spart: Standby-Verbrauch mit schaltbaren Steckdosenleisten abschalten, Verbrauch mit einem Messgerät aufspüren und Strom mit einem zertifizierten Balkonkraftwerk selbst erzeugen.',
  [],
  'Energie kann man nur umwandeln, nicht aus dem Nichts erzeugen – das ist der Energieerhaltungssatz, eines der best geprüften Gesetze der Physik. Angebliche Wundergeräte sind Betrug; manche billigen Stecker-Geräte sind zudem schlecht verarbeitet und können an der Steckdose zur Brandgefahr werden. Faktenchecker warnen regelmäßig vor solchen Angeboten.',
  'Was als „Stromspar-Stecker“ verkauft wird, ist manchmal einfach eine Zeitschaltuhr oder eine Messsteckdose – die können helfen, aber nur, wenn man damit Geräte wirklich abschaltet.',
  [Q_MIMIKAMA],
  gefahr='finger_weg',
  sicherheitshinweis='Keine unbekannten Bausätze oder Billig-Stecker mit „Wunderwirkung“ in die Steckdose stecken.',
  mythos=True,
  was_stimmt='Falsch ist: „Dieses Gerät erzeugt kostenlos Strom oder bremst den Zähler.“ Richtig ist: Energie entsteht nicht aus dem Nichts. Sparen geht nur durch weniger Verbrauch oder echte eigene Erzeugung, etwa mit Solarmodulen.',
  beleg='geprüft', beleg_hinweis='Betrugswarnung aus einem Faktencheck; der Energieerhaltungssatz ist physikalisches Grundwissen.'))
SA['su-freie-energie'] = 'Standby-Geräte mit schaltbarer Steckdosenleiste ganz abschalten, Stromfresser mit einem Energiekosten-Messgerät finden und – wo möglich – ein zertifiziertes Balkonkraftwerk nutzen.'

speichern('teil3.json', L)
import json, os
with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'teil3-sa.json'), 'w', encoding='utf-8') as f:
    json.dump(SA, f, ensure_ascii=False, indent=1)
