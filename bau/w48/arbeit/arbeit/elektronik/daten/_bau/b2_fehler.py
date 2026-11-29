#!/usr/bin/env python3
# Baustein 2: Typische Fehler und Lösungen bei Geräten der 80er/90er.
# schwierigkeit: 1 = Einsteiger, 2 = mit Lötübung, 3 = Fortgeschrittene / mit Messgeräten.
# "unsicher": Aussagen, die in den verlinkten Quellen nicht belegt sind, sind dort ausdrücklich markiert.
import json, os

def F(id, titel, kurz, warum, erkennen, loesung, vorsicht, schwierigkeit, material, quellen, messen=None, unsicher=None, recht=None):
    e = {"id": id, "titel": titel, "kurz": kurz, "warum": warum, "erkennen": erkennen}
    if messen: e["messen"] = messen
    e["loesung"] = loesung
    e["vorsicht"] = vorsicht
    if unsicher: e["unsicher"] = unsicher
    if recht: e["recht"] = recht
    e["schwierigkeit"] = schwierigkeit
    e["material"] = material
    e["quellen"] = quellen
    return e

fehler = [
 F("kalte-loetstelle", "Kalte und gerissene Lötstellen",
   "Häufigster Grund für Wackelkontakte in alten Geräten.",
   "Lötstellen an schweren, warmen oder mechanisch belasteten Bauteilen (Buchsen, Spannungsregler, Trafo, Stiftleisten) reißen durch jahrelange Temperaturwechsel und Erschütterung. Manche Stellen waren nie richtig geschmolzen.",
   ["Matte, körnige oder klumpige Oberfläche", "Feiner Ringriss rund um ein Bauteilbeinchen", "Fehler kommt beim Klopfen, Bewegen oder Aufwärmen"],
   ["Altes Lot mit Entlötpumpe oder Entlötlitze entfernen.", "Etwas Flussmittel auftragen.", "Mit temperaturgeregeltem Lötkolben frisch löten, bis das Lot glänzend um Beinchen und Lötauge fließt.", "Bauteil beim Erstarren nicht bewegen.", "Zu viel Lot mit der Spitze abziehen, Flussmittelreste mit Isopropanol reinigen.", "Bei Reihen (Stiftleisten, Buchsen) alle Lötstellen der Reihe erneuern."],
   ["Alte Geräte sind meist mit bleihaltigem Lot gelötet: lüften oder absaugen, nicht beim Löten essen, danach Hände waschen.", "Zu lange Hitze löst Lötaugen und Leiterbahnen von der Platine."],
   2, ["Lötstation", "Lötzinn mit Flussmittelseele", "Flussmittel", "Entlötpumpe oder -litze", "Isopropanol"],
   ["ada-solder", "sam-tshoot"]),

 F("elkos", "Ausgetrocknete Elektrolytkondensatoren (Elkos)",
   "Nach 30 Jahren und mehr ein Hauptverdächtiger, vor allem im Netzteil.",
   "Elkos mit flüssigem Elektrolyt trocknen mit der Zeit aus. Wärme beschleunigt das stark: Als Faustregel verdoppelt sich die erwartete Lebensdauer je etwa 10 °C weniger Temperatur, umgekehrt halbiert sie sich. Elkos neben warmen Bauteilen altern deshalb zuerst.",
   ["Gewölbte oder aufgeplatzte Oberseite", "Braune Kruste oder Flecken am Fuß (ausgetretener Elektrolyt)", "Brummen, Abstürze, Gerät startet erst nach dem Aufwärmen", "Zu hoher Wechselanteil auf Gleichspannungen"],
   ["Gerät vom Netz, Netzteil-Elkos über Widerstand entladen und nachmessen.", "Elko auslöten und messen oder direkt ersetzen.", "Ersatz: gleiche Kapazität, gleiche oder höhere Spannungsfestigkeit, möglichst 105-°C-Typ, passendes Rastermaß und Höhe. Im Schaltnetzteil wieder Low-ESR-Typen verwenden, wenn dort welche saßen.", "Polung beachten (Minus-Streifen am Gehäuse, Markierung auf der Platine).", "Einzeln tauschen, nicht alle auf einmal ausbauen, dann gibt es keine Verwechslungen."],
   ["Netzteil-Elkos können auch nach dem Ausstecken gefährlich geladen sein.", "Falsch gepolte Elkos können platzen."],
   2, ["Ersatz-Elkos", "Lötstation", "Entlötpumpe", "Bauteiltester oder ESR-Messgerät (optional)"],
   ["we-sn008", "rohm-elko", "adi-elko", "wiki-esr", "mc-esr", "sam-safety"],
   messen={"geraet": "Bauteiltester / ESR-Messgerät, zusätzlich Multimeter", "soll": "Kapazität nahe Aufdruck; ESR mit einem Neuteil oder einer Tabelle typischer Werte vergleichen. Ein ESR-Messgerät zeigt einen kurzgeschlossenen Elko fälschlich als gut an, daher zusätzlich mit dem Ohmmeter auf Kurzschluss prüfen.", "richtwert": True}),

 F("pufferbatterie", "Leere Pufferbatterie",
   "Wenn eigene Klänge und Einstellungen nach dem Ausschalten weg sind.",
   "Eine Lithium-Knopfzelle (oft 3 V) hält den Speicher im ausgeschalteten Gerät. Quellen nennen typische Laufzeiten von etwa fünf bis sieben Jahren. Nur wenige Geräte warnen vorher.",
   ["Meldung über schwache Batterie beim Einschalten", "Einstellungen fehlen nach dem Ausschalten", "Gerät startet mit Werkseinstellungen"],
   ["Vorher alle eigenen Daten sichern (MIDI-Datenübertragung, Diskette, Karte).", "Batterie messen; unter etwa 2,5 V bei 3-V-Zellen tauschen (Richtwert).", "Gleiche Bauform und Spannung einsetzen, Polung beachten.", "Eingelötete Zellen: eine Zelle mit Lötfahnen verwenden oder einen Batteriehalter einlöten, damit der nächste Wechsel einfach wird.", "Falls nötig Werksreset laut Anleitung, dann Daten zurückspielen."],
   ["Nur gleichen oder gleichwertigen Typ verwenden; bei falschem Typ oder Kurzschluss besteht Explosions- und Brandgefahr.", "Knopfzellen ohne Lötfahnen nicht direkt anlöten (Hitze).", "Altbatterien gehören zur Sammelstelle im Handel oder Wertstoffhof."],
   1, ["Ersatzzelle mit Lötfahnen oder Halter", "Lötstation", "Multimeter"],
   ["sos-batt", "attack-batt", "k2600-batt", "uba-batt"]),

 F("auslaufende-batterie", "Ausgelaufener Puffer-Akku",
   "Notfall: Schäden wachsen weiter, solange der Akku drin ist.",
   "Manche Geräte nutzen wiederaufladbare NiCd- oder NiMH-Akkus in Tonnenform. Nach Jahren laufen sie aus. Der Elektrolyt ist alkalische Kalilauge; er bildet mit der Luft Kristalle (Kaliumcarbonat) und kriecht in Leiterbahnen, Durchkontaktierungen, Sockel und Bauteilbeinchen.",
   ["Weiße oder bläuliche Kristalle am Akku", "Grüner oder schwarzer Belag auf Kupfer und Beinchen", "Angefressene, unterbrochene Leiterbahnen", "Ausfälle von Tasten oder Funktionen in der Nähe"],
   ["Akku sofort entfernen (auslöten; im Notfall abkneifen).", "Rückstände mechanisch mit Bürste und Isopropanol entfernen, bis blankes Kupfer sichtbar ist.", "Alle Bahnen in der Umgebung durchmessen; Unterbrechungen mit dünnem Draht überbrücken.", "Korrodierte Bauteile, Sockel und Stecker ersetzen.", "Danach die Stellen schützen (z. B. mit Schutzlack).", "Neuen Speicher abgesetzt montieren (Halter, kurzes Kabel), damit ein späteres Auslaufen die Platine nicht trifft."],
   ["Eine Lithium-Primärzelle darf nie geladen werden. Wird ein Akku durch eine Lithiumzelle ersetzt, muss die Ladeschaltung angepasst werden (Schaltplan, Fachwissen).", "Rückstände nicht mit bloßen Händen anfassen, danach Hände waschen."],
   3, ["Isopropanol", "Glasfaser- oder feste Bürste", "dünner Draht", "Schutzlack", "Ersatzzelle mit Halter"],
   ["eev-nicd", "wiki-leak"],
   unsicher="Das Neutralisieren alkalischer Rückstände mit einer mild sauren Lösung und gründliches Nachspülen wird in Restauratoren-Kreisen verbreitet empfohlen, ist aber durch die hier verlinkten Quellen nicht belegt."),

 F("leitgummi", "Leitgummi-Tasten und Klaviatur-Kontaktleisten",
   "Tasten lösen schlecht aus, doppelt oder mit falscher Lautstärke.",
   "Unter Gummitasten sitzen Kohle-Pillen oder eine Kohlebeschichtung. Sie nutzen sich ab, verglasen und verschmutzen; auch die Gegenflächen auf der Platine verschmutzen. Klaviaturen mit Anschlagdynamik haben meist zwei Kontakte je Taste: Aus der Zeit zwischen beiden errechnet das Gerät die Lautstärke.",
   ["Taste geht nur bei starkem Druck", "Aussetzer oder Doppelauslösungen", "Einzelne Taste spielt immer mit voller Lautstärke oder zu leise"],
   ["Gerät öffnen, Gummimatte bzw. Kontaktleiste abnehmen.", "Gummikontakte und Platinen-Pads mit Isopropanol reinigen; Klaviatur-Leisten lassen sich auch in warmem Wasser mit Spülmittel waschen, danach vollständig trocknen.", "Test: Leiste mit der Nachbarleiste tauschen. Wandert der Fehler mit, ist die Leiste schuld.", "Abgenutzte Kontakte erneuern: aufklebbare leitfähige Kontakt-Pads, Reparatursatz mit leitfähiger Beschichtung oder neue Leiste.", "Beim Zusammenbau Richtung der Leiste beachten und jede Noppe ganz eindrücken."],
   ["Leitlacke und Bleistift-Graphit halten oft nur Wochen bis Monate und können abblättern.", "Klebstoff von Folien-Pads kann auf die Kontaktseite kriechen."],
   1, ["Isopropanol", "Wattestäbchen", "Kontakt-Pads oder Reparatursatz"],
   ["sandman-rubber", "had-graphite", "kit-keypad", "syntaur-vel", "crumar-key", "d50-key"],
   messen={"geraet": "Multimeter, Widerstand", "soll": "Mit einer guten Taste desselben Geräts vergleichen; intakte Kohlekontakte meist einige zehn bis einige hundert Ohm, verschlissene deutlich mehr.", "richtwert": True}),

 F("folientastatur", "Folientastatur",
   "Flache Tastenfelder, bei denen Leiterbahnen auf Folie gedruckt sind.",
   "Die gedruckten Silberbahnen brechen an Knickstellen, oxidieren oder lösen sich am Anschluss-Schwanz.",
   ["Ganze Tastenreihen fallen aus", "Fehler beim Biegen des Anschlusses"],
   ["Anschluss reinigen und neu einstecken.", "Bahnen mit dem Durchgangsprüfer abfahren, Unterbrechung suchen.", "Kleine Unterbrechungen mit Leitsilber-Stift nachziehen und versiegeln.", "Ist die Folie zerstört: Matrix (welche Taste verbindet welche Leitungen) mit dem Multimeter aufnehmen und mit Kurzhubtastern auf einer Lochrasterplatine nachbauen."],
   ["Folie nicht knicken; Anschluss nur gerade ziehen."],
   2, ["Leitsilber-Stift", "Schutzlack", "Kurzhubtaster und Lochrasterplatine (Nachbau)"],
   ["mc-folie", "had-flex"]),

 F("potis-schalter", "Oxidierte Regler, Schalter und Buchsen",
   "Kratzen, Knacken und Aussetzer beim Drehen oder Schieben.",
   "Staub und Oxidation auf der Widerstandsbahn oder an Schaltkontakten unterbrechen den Schleifer.",
   ["Kratzen beim Drehen", "Ton setzt an bestimmten Stellungen aus", "Schalter oder Kopfhörerbuchse schaltet nur manchmal"],
   ["Gerät aus. Einen kurzen Sprühstoß Kontaktreiniger in die Öffnung des Reglers geben.", "Regler viele Male über den ganzen Weg bewegen, Vorgang einmal wiederholen, ablüften lassen.", "Danach ein Gleitmittel für Regler verwenden; ein trocken gereinigter Regler wird schwergängig und verschleißt schneller.", "Bestes Ergebnis laut einem Vergleichstest: Regler zerlegen und reinigen oder in Isopropanol baden.", "Verschlissene Regler ersetzen: gleicher Wert, gleiche Kennlinie (linear oder logarithmisch), Bauform und Achse."],
   ["Nicht jeder Reiniger passt zu jeder Bahn und jedem Kunststoff; Herstellerangaben beachten.", "Sprays sind meist brennbar: ablüften lassen, bevor das Gerät eingeschaltet wird."],
   1, ["Kontaktreiniger", "Gleitmittel für Regler", "Isopropanol"],
   ["mr-pots", "had-pots", "sos-pots"]),

 F("flachband", "Gebrochene Flachband- und Flexkabel",
   "Ausfälle ganzer Gruppen (Tastenreihen, Display-Zeilen) oder beim Bewegen.",
   "Beim Öffnen geknickte Kabel, alternde Isolierung und oxidierte Steckkontakte unterbrechen einzelne Adern.",
   ["Gruppen-Ausfälle", "Fehler ändert sich beim Bewegen des Kabels"],
   ["Gerät aus. Verriegelung des Steckers öffnen, Kabel gerade herausziehen, Kontakte reinigen, gerade und vollständig wieder einsetzen, Verriegelung schließen.", "Jede Ader von Ende zu Ende durchmessen, Nachbaradern auf Kurzschluss prüfen.", "Ersatz: gleiche Polzahl, gleiches Rastermaß, gleiche Länge und bei Flexkabeln gleiche Kontaktseite (oben/unten).", "Bruch reparieren: Bruchstelle mit Durchgangsprüfer eingrenzen, Isolierung vorsichtig abschaben, mit Lot oder Leitsilber überbrücken und mit hitzebeständigem Isolierband sichern. Hält gut bei ruhenden Kabeln, schlecht bei bewegten."],
   ["Kabel nie unter Spannung stecken oder biegen.", "Verriegelungen sind spröde; vorsichtig öffnen."],
   2, ["Ersatzkabel", "Leitsilber", "hitzebeständiges Isolierband", "Multimeter"],
   ["had-flex", "had-ribbon", "softsolder-flex"],
   messen={"geraet": "Multimeter, Durchgang", "soll": "Jede Ader nahe 0 Ω; zwischen Nachbaradern kein Durchgang."}),

 F("hintergrundlicht", "Hintergrundlicht: Leuchtstoffröhre oder Leuchtfolie auf LED umbauen",
   "Display nur noch mit Taschenlampe lesbar.",
   "Alte Displays werden oft von einer kleinen Leuchtstoffröhre oder einer Leuchtfolie beleuchtet. Beide brauchen einen Wandler, der eine hohe Wechselspannung erzeugt, und beide werden mit dem Alter schwach. LEDs arbeiten mit wenigen Volt und halten sehr lange.",
   ["Display dunkel, Inhalt mit Taschenlampe sichtbar", "Licht flackert, ist rötlich oder ungleichmäßig", "Pfeifen vom Wandler"],
   ["Lichtart bestimmen: Röhre (dünnes Glasrohr am Rand), Leuchtfolie (dünne Folie hinter dem Display) oder LEDs.", "Gerät aus und vom Netz; Wandler-Versorgung abtrennen.", "Display-Modul ausbauen, Folienstapel (Diffusor, Reflektor) in der Reihenfolge merken.", "Röhre oder Folie durch ein LED-Leuchtpanel bzw. LED-Streifen in passender Größe ersetzen.", "LEDs aus einer vorhandenen Niederspannung versorgen, mit Vorwiderstand oder kleinem Konstantstrom-Treiber; Strom so wählen, dass die LEDs nicht heiß werden.", "Hochspannungswandler stilllegen oder ausbauen."],
   ["SICHERHEIT: Wandler für Röhren und Leuchtfolien erzeugen im Betrieb hohe Wechselspannungen; eine Herstellerschaltung nennt im Leerlauf bis etwa 700 Veff. Nie bei eingeschaltetem Gerät am Wandler arbeiten.", "Wandler sitzen oft nahe am Netzteil: vorher Netzstecker ziehen und Elkos entladen.", "Leuchtstoffröhren enthalten Quecksilber: nicht zerbrechen, als Elektroschrott entsorgen.", "Polarisationsfolien und Glas nicht zerkratzen."],
   3, ["LED-Panel oder LED-Streifen", "Vorwiderstand oder LED-Treiber", "Lötstation", "Multimeter"],
   ["ti-ccfl-led", "adi-dn1004", "mc-backlight", "sam-safety", "uba-elektro"]),

 F("floppy-emulator", "Diskettenlaufwerk durch USB-Floppy-Emulator ersetzen",
   "Dauerhafte Lösung, wenn Laufwerk oder Disketten nicht mehr zuverlässig sind.",
   "Laufwerke verschleißen, Riemen und Köpfe altern, Disketten verlieren Daten. Ein Floppy-Emulator verhält sich für das Gerät wie ein Laufwerk, liest die Daten aber als Abbilddateien von einem USB-Stick.",
   ["Laufwerk liest nicht mehr zuverlässig", "Ersatzlaufwerk nicht zu bekommen"],
   ["Prüfen, ob das Gerät von der offenen Emulator-Firmware unterstützt wird (Liste und Wiki der Projektseite).", "Emulator-Platine im Format des Laufwerks besorgen; Anschluss, Stromstecker und Pinbelegung vergleichen. Manche Geräte nutzen Sonderbelegungen oder brauchen ein Adapterkabel.", "Steckbrücken bzw. Konfigurationsdatei laut Anleitung einstellen.", "Eigene Disketten vorher am Computer als Abbild sichern; leere Abbilder lassen sich oft im Gerät selbst formatieren.", "Firmware-Updates erfolgen per USB-Stick.", "Ältere Geräte mit 2,8-Zoll-Quick-Disk: eigene Firmware-Variante; Sampler mit SCSI-Anschluss: SCSI-Emulation statt Floppy."],
   ["Originallaufwerk aufbewahren (Rückbau, Wiederverkauf).", "Kopiergeschützte Disketten lassen sich nicht immer als Abbild nutzen."],
   2, ["USB-Floppy-Emulator", "USB-Stick", "ggf. Adapterkabel"],
   ["ff-github", "ff-qd", "piscsi-sampler"]),

 F("eprom", "EPROM- und Flash-Inhalte sichern",
   "Vorsorge: Betriebssystem des Geräts sichern, bevor es Bitfehler bekommt.",
   "Viele Geräte der 80er und 90er tragen ihr Betriebssystem auf EPROMs. Ein Firmware-Archiv nennt eine Mindest-Haltbarkeit von 10 bis 20 Jahren; danach können Bits kippen. Masken-ROMs behalten ihre Daten dauerhaft. Eine Sicherung erlaubt später, einen neuen Chip zu brennen.",
   ["Gerät startet nicht mehr oder stürzt an derselben Stelle ab", "EPROM mit Glasfenster (meist abgeklebt) im Sockel"],
   ["Vorher Klangdaten sichern.", "Gerät aus, Erdungsarmband anlegen.", "Typnummer des Chips notieren.", "Chip mit einem Ausheber gleichmäßig aus dem Sockel lösen; Einbaurichtung (Kerbe) merken.", "Mit einem Universal-Programmiergerät und freier Software auslesen; exakt den richtigen Chiptyp wählen.", "Zweimal auslesen und vergleichen (Prüfsumme gleich?), Datei mehrfach sicher ablegen.", "Aufkleber über dem Glasfenster lassen: UV-Licht löscht den Inhalt.", "Aufgelötete Chips nur mit Prüfclip oder durch Auslöten lesen (Fortgeschrittene)."],
   ["Falscher Chiptyp oder falsche Einbaurichtung kann den Chip zerstören.", "Statische Entladung schadet MOS-Chips."],
   3, ["Universal-Programmiergerät", "Chip-Ausheber", "Erdungsarmband"],
   ["llama-eprom", "llama-bin", "had-rom", "minipro", "urhg-69d"],
   recht="Firmware ist urheberrechtlich geschützt. Eine Sicherungskopie des eigenen Geräts für die künftige Benutzung ist erlaubt (§ 69d Abs. 2 UrhG). Weitergeben oder fremde Firmware herunterladen nur mit Erlaubnis des Rechteinhabers."),
]

d = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
json.dump(fehler, open(os.path.join(d, "_teil2_fehler.json"), "w"), ensure_ascii=False, indent=1)
print(len(fehler), "Fehlerbilder")
