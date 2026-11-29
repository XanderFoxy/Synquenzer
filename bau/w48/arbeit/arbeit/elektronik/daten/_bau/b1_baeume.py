#!/usr/bin/env python3
# Baustein 1: Entscheidungsbäume für die systematische Fehlersuche an alten Geräten.
# Knotenarten: "pruefung" (Prüfschritt + Messwert + Frage + Antworten->weiter) und "ergebnis" (Diagnose + Tun + Verweis).
# Messwerte: "soll" aus Quellen oder als Richtwert markiert ("richtwert": true). Maßgeblich ist immer der Schaltplan/das Datenblatt.
import json, os

def P(titel, pruefen, frage, antworten, messen=None, gefahr=None, quellen=None, tipp=None):
    k = {"art": "pruefung", "titel": titel, "pruefen": pruefen}
    if messen: k["messen"] = messen
    k["frage"] = frage
    k["antworten"] = [{"text": t, "weiter": w} for t, w in antworten]
    if gefahr: k["gefahr"] = gefahr
    if tipp: k["tipp"] = tipp
    k["quellen"] = quellen or []
    return k

def M(geraet, wo, soll, richtwert=False):
    m = {"geraet": geraet, "wo": wo, "soll": soll}
    if richtwert: m["richtwert"] = True
    return m

def E(titel, diagnose, tun, verweis=None, profi=False, gefahr=None, quellen=None):
    k = {"art": "ergebnis", "titel": titel, "diagnose": diagnose, "tun": tun}
    if verweis: k["verweis"] = verweis
    k["profi_empfohlen"] = profi
    if gefahr: k["gefahr"] = gefahr
    k["quellen"] = quellen or []
    return k

NETZ = "netz"   # Netzspannung oder geladene Netzteil-Elkos möglich
HV = "hochspannung"  # Wandler für Hintergrundlicht

baeume = []

# ---------------------------------------------------------------- 1 Geht gar nicht an
baeume.append({
 "id": "geht-nicht-an", "titel": "Geht gar nicht an",
 "symptom": "Kein Licht, kein Ton, keine Reaktion nach dem Einschalten.",
 "vorab": "Zuerst ohne Öffnen prüfen. Vor dem Öffnen Netzstecker ziehen und einige Minuten warten. Im Netzteil können Kondensatoren auch ausgesteckt noch gefährlich geladen sein.",
 "start": "g1",
 "knoten": {
  "g1": P("Strom von außen", "Andere Steckdose bzw. ein anderes Gerät an derselben Steckdose testen. Bei externem Netzteil die Ausgangsspannung am Stecker messen und mit dem Aufdruck vergleichen (Spannung, Gleich- oder Wechselspannung, Polarität).",
          "Kommt Strom am Gerät an?", [("Ja", "g2"), ("Nein, Steckdose oder Netzkabel fehlerhaft", "e-g-aussen"), ("Externes Netzteil liefert nichts oder viel zu wenig", "e-g-netzteil-extern")],
          messen=M("Multimeter, Bereich Gleichspannung (DC) oder Wechselspannung (AC) laut Aufdruck", "Hohlstecker des externen Netzteils, innen und außen", "Leerlauf etwa gleich oder etwas über dem Aufdruck; bei ungeregelten Netzteilen ohne Last oft deutlich darüber", richtwert=True),
          quellen=["sam-tshoot"]),
  "g2": P("Sicherung", "Netzstecker ziehen. Gerätesicherung suchen (Halter an der Rückseite oder innen am Netzteil). Sicherung herausnehmen und durchmessen.",
          "Ist die Sicherung in Ordnung?", [("Ja, Durchgang", "g4"), ("Nein, unterbrochen oder innen schwarz", "g3")],
          messen=M("Multimeter, Durchgang oder Widerstand", "Beide Kappen der ausgebauten Sicherung", "Nahe 0 Ω (Piepton). Offen = durchgebrannt. Schwarz verrußtes Glas deutet auf einen harten Kurzschluss."),
          gefahr=NETZ, quellen=["sam-tshoot", "sam-safety"]),
  "g3": P("Neue Sicherung", "Einmal durch eine Sicherung mit genau gleichen Werten ersetzen: Nennstrom, Auslösecharakteristik (flink/träge), Spannung und Bauform. Nie überbrücken, nie einen höheren Wert einsetzen.",
          "Was passiert beim Einschalten?", [("Gerät läuft dauerhaft", "e-g-sicherung"), ("Neue Sicherung brennt sofort wieder durch", "e-g-kurzschluss-primaer"), ("Sicherung hält, Gerät bleibt trotzdem tot", "g4")],
          gefahr=NETZ, quellen=["sam-tshoot", "sam-safety"]),
  "g4": P("Betriebsspannungen", "Gerät öffnen (Sicherheitsregeln beachten). Nur auf der Niederspannungsseite messen: an den Ausgängen des Netzteils bzw. am Stecker zur Hauptplatine, Minusleitung an Masse. Sollwerte stehen im Schaltplan des Service-Handbuchs.",
          "Sind alle Betriebsspannungen da?", [("Ja, alle im Sollbereich", "g6"), ("Eine fehlt oder ist deutlich zu niedrig", "g5"), ("Alle fehlen", "g5")],
          messen=M("Multimeter, DC", "Ausgänge des Netzteils / Versorgungsstecker der Hauptplatine", "Logik meist +5 V (übliche Toleranz etwa ±5 %, also ca. 4,75–5,25 V); Analog- und Audioteil oft ±12 V oder ±15 V. Maßgeblich ist der Schaltplan.", richtwert=True),
          gefahr=NETZ, quellen=["sam-tshoot", "sam-smps"]),
  "g5": P("Last abtrennen", "Gerät aus. Den Stecker vom Netzteil zur Hauptplatine abziehen und die fehlende Spannung erneut messen. Manche Schaltnetzteile brauchen eine Mindestlast; dann eine passende Prüflast (Lastwiderstand) anschließen.",
          "Ist die Spannung ohne Hauptplatine da?", [("Ja, ohne Last ist sie da", "e-g-kurzschluss-platine"), ("Nein, auch ohne Last nicht", "e-g-netzteil-intern")],
          messen=M("Multimeter, DC", "Netzteilausgang ohne Hauptplatine", "Sollspannung laut Schaltplan"),
          gefahr=NETZ, quellen=["sam-smps", "sam-tshoot"]),
  "g6": P("Brummspannung", "Spannungen sind da. Jetzt prüfen, ob sie sauber sind: Multimeter auf Wechselspannung (AC) stellen und an denselben Gleichspannungsausgängen messen, oder mit dem Oszilloskop ansehen.",
          "Wie groß ist der Wechselanteil?", [("Klein (wenige 10 mV)", "g7"), ("Deutlich über etwa 100 mV oder sichtbares Brummen/Pulsieren", "e-g-elkos")],
          messen=M("Multimeter AC-Bereich oder Oszilloskop (AC-Kopplung)", "Gleichspannungsausgänge des Netzteils", "Wenige 10 mV sind unauffällig; deutlich über ca. 100 mV ist verdächtig. Grober Richtwert, Datenblatt/Schaltplan geht vor.", richtwert=True),
          gefahr=NETZ, quellen=["sam-smps", "we-sn008"]),
  "g7": P("Stecker und Kabel", "Gerät aus. Alle Steckverbindungen zwischen Netzteil, Hauptplatine, Bedienfeld und Display einmal lösen, Kontakte auf Grünspan oder Verfärbung prüfen, mit Isopropanol reinigen und fest wieder stecken. Flachbandkabel auf Knicke prüfen.",
          "Läuft das Gerät danach?", [("Ja", "e-g-stecker"), ("Nein", "g8")],
          quellen=["sam-tshoot"]),
  "g8": P("Reset und Takt", "Für Fortgeschrittene mit Oszilloskop oder Logiktester: Am Hauptprozessor die Reset-Leitung und den Takt (Quarz) prüfen. Die Pins stehen im Datenblatt des Prozessors bzw. im Schaltplan.",
          "Was zeigt die Messung?", [("Reset bleibt dauerhaft aktiv oder kein Takt", "e-g-reset"), ("Reset und Takt in Ordnung", "e-g-firmware")],
          messen=M("Oszilloskop oder Logiktester", "Reset-Pin und Quarz-/Taktpin des Hauptprozessors", "Reset wechselt kurz nach dem Einschalten in den inaktiven Zustand und bleibt dort; am Takt ist eine stabile Schwingung zu sehen."),
          quellen=["sam-tshoot"]),
  "e-g-aussen": E("Fehler außerhalb des Geräts", "Steckdose, Mehrfachstecker oder Netzkabel liefern keinen Strom.", ["Netzkabel tauschen (gleicher Steckertyp).", "Andere Steckdose ohne Verteiler testen."], quellen=["sam-tshoot"]),
  "e-g-netzteil-extern": E("Externes Netzteil defekt", "Das Steckernetzteil liefert keine oder zu wenig Spannung.", ["Ersatz mit gleicher Spannung, gleicher Stromart (AC/DC), gleicher Polarität und mindestens gleichem Strom besorgen.", "Polarität am Hohlstecker vor dem ersten Einstecken nachmessen."], quellen=["sam-tshoot"]),
  "e-g-sicherung": E("Sicherung war die Ursache", "Die Sicherung ist gealtert oder durch eine einmalige Spannungsspitze ausgelöst worden.", ["Gerät eine Weile beobachten.", "Brennt sie später wieder durch: weiter wie bei einem Kurzschluss im Netzteil."], quellen=["sam-tshoot"]),
  "e-g-kurzschluss-primaer": E("Kurzschluss im Netzteil", "Typisch sind ein durchgeschlagener Gleichrichter, ein defekter Schalttransistor oder ein Kurzschluss am Netzfilter.", ["Nicht weiter Sicherungen verbrauchen.", "Nur mit Erfahrung, Trenntransformator und entladenen Elkos am Netzteil arbeiten.", "Sonst an eine Fachwerkstatt oder ein Repair-Café geben."], profi=True, gefahr=NETZ, quellen=["sam-safety", "sam-smps"]),
  "e-g-kurzschluss-platine": E("Kurzschluss auf der Hauptplatine", "Ein Verbraucher zieht die Spannung herunter. Häufig: durchgeschlagener Tantal- oder Keramikkondensator an der Versorgung oder ein defekter Chip.", ["Widerstand der betroffenen Versorgung gegen Masse messen (Gerät aus).", "Mit einem Labornetzteil mit Strombegrenzung niedrige Spannung einspeisen und das warm werdende Bauteil suchen (Finger, Wärmebildkamera oder Isopropanol, das dort schneller verdunstet).", "Betroffenes Bauteil auslöten und ersetzen."], verweis="elkos", quellen=["sam-tshoot"]),
  "e-g-netzteil-intern": E("Internes Netzteil defekt", "Häufig ausgetrocknete Elkos, ein defekter Spannungsregler oder Gleichrichter, kalte Lötstellen an Trafo und Regler.", ["Sichtprüfung: gewölbte oder ausgelaufene Elkos, braune Stellen, Risse um Lötstellen.", "Spannungsregler: Eingang und Ausgang messen. Liegt am Eingang genug an und am Ausgang nichts, ist der Regler verdächtig.", "Arbeiten auf der Netzseite nur mit Sicherheitsausrüstung."], verweis="elkos", gefahr=NETZ, quellen=["sam-smps", "sam-safety", "ada-solder"]),
  "e-g-elkos": E("Siebelkos am Ende", "Ausgetrocknete Elektrolytkondensatoren glätten nicht mehr. Das verursacht Abstürze, Brummen und Aussetzer.", ["Elkos im Netzteil tauschen (gleiche Kapazität, gleiche oder höhere Spannung, 105-°C-Typen).", "Polung beachten."], verweis="elkos", gefahr=NETZ, quellen=["we-sn008", "rohm-elko"]),
  "e-g-stecker": E("Steckverbindung war die Ursache", "Oxidierte oder lockere Steckkontakte unterbrechen die Versorgung.", ["Kontakte sauber halten, beim Zusammenbau fest einrasten lassen.", "Bei wiederkehrendem Fehler die Lötstellen der Stiftleisten nachlöten."], verweis="kalte-loetstelle", quellen=["sam-tshoot"]),
  "e-g-reset": E("Reset- oder Taktschaltung", "Ein Reset-Baustein, sein Elko oder der Quarz hält den Prozessor an.", ["Elko an der Reset-Schaltung tauschen.", "Quarz und Lastkondensatoren prüfen, Lötstellen nachlöten."], profi=True, quellen=["sam-tshoot"]),
  "e-g-firmware": E("Firmware oder Prozessor", "Der Programmspeicher (EPROM) hat Kontaktprobleme im Sockel oder Datenverlust, oder der Prozessor ist defekt.", ["EPROM vorsichtig aus dem Sockel nehmen, Beinchen und Sockel reinigen, wieder einsetzen.", "Inhalt mit einem Programmiergerät auslesen und mit einer bekannten, legal erhaltenen Fassung vergleichen."], verweis="eprom", profi=True, quellen=["llama-eprom", "had-rom"])
 }
})

# ---------------------------------------------------------------- 2 Display
baeume.append({
 "id": "display", "titel": "Display dunkel oder kaputt",
 "symptom": "Anzeige bleibt schwarz oder leer, ist zu dunkel, hat Streifen oder ist gebrochen.",
 "vorab": "Wandler für alte Hintergrundbeleuchtungen erzeugen Hochspannung. Bei Leuchtstoffröhren-Beleuchtung im Betrieb nicht in die Nähe des Wandlers greifen.",
 "start": "d1",
 "knoten": {
  "d1": P("Sichtprüfung", "Display von vorn bei gutem Licht ansehen.", "Ist das Glas gebrochen, ist Flüssigkeit ausgetreten oder breiten sich schwarze Flecken aus?",
          [("Ja", "e-d-glas"), ("Nein", "d2")], quellen=["dm-lcd", "mc-lcd-ersatz"]),
  "d2": P("Hintergrundlicht", "Gerät einschalten und im abgedunkelten Raum auf das Display schauen.", "Leuchtet die Hintergrundbeleuchtung?",
          [("Ja", "d4"), ("Nein oder nur sehr schwach / flackernd", "d3")], quellen=["mc-backlight"]),
  "d3": P("Taschenlampen-Test", "Mit einer Taschenlampe schräg von vorn auf das Display leuchten.", "Sind Zeichen oder Pixel zu erkennen?",
          [("Ja, Inhalt ist da, nur unbeleuchtet", "e-d-licht"), ("Nein, auch so nichts", "d4")], gefahr=HV, quellen=["mc-backlight", "ti-ccfl-led"]),
  "d4": P("Kontrast", "Kontrastregler (falls vorhanden) über den ganzen Weg drehen. Danach die Kontrastspannung am Displaystecker messen. Welcher Pin das ist, steht im Datenblatt des Moduls (Typnummer auf der Rückseite) oder im Schaltplan.",
          "Ist die Kontrastspannung vorhanden und lässt sie sich verstellen?", [("Fehlt oder viel zu niedrig", "e-d-kontrast"), ("Vorhanden und verstellbar", "d5")],
          messen=M("Multimeter, DC", "Kontrast-Pin (oft V0 oder VEE genannt) gegen Masse", "Wert laut Datenblatt. Viele Zeichen-Displays nutzen 0 bis etwa −5 V, größere Grafik-Displays oft deutlich negativere Werte (zweistellig negativ).", richtwert=True),
          quellen=["midibox-lcd", "qy20-vee"]),
  "d5": P("Fehlerbild", "Display genau ansehen und leicht auf den Rahmen drücken (Gerät an, nur mit isoliertem Werkzeug).", "Welches Bild zeigt sich?",
          [("Fehlende Zeilen/Spalten, Streifen, ändert sich bei Druck auf den Rahmen", "e-d-verbindung"), ("Nur Blöcke oder gleichmäßig leer, Gerät reagiert aber (z. B. Ton auf Tastendruck)", "d6"), ("Gerät reagiert auch sonst nicht", "e-d-zum-anfang")],
          quellen=["mc-lcd-ersatz", "had-flex"]),
  "d6": P("Ansteuerung", "Gerät aus. Kabel zwischen Hauptplatine und Display abziehen, Kontakte prüfen. Jede Ader von Stecker zu Stecker durchmessen und Nachbaradern auf Kurzschluss prüfen.",
          "Ist das Kabel in Ordnung?", [("Eine Ader unterbrochen oder Kurzschluss", "e-d-kabel"), ("Kabel in Ordnung", "e-d-controller")],
          messen=M("Multimeter, Durchgang", "Jede Ader des Display-Kabels von Ende zu Ende; benachbarte Adern gegeneinander", "Jede Ader nahe 0 Ω; zwischen Nachbaradern kein Durchgang."),
          quellen=["had-flex", "had-ribbon"]),
  "e-d-glas": E("Glas zerstört", "Ein gebrochenes Flüssigkristall-Glas lässt sich nicht reparieren.", ["Typnummer auf der Rückseite des Moduls notieren.", "Gleiches Modul suchen (Schlachtgerät, Ersatzteilhändler, Kleinanzeigen).", "Gibt es keins: Nachrüstung mit modernem Modul prüfen (nur bei passendem Controller oder mit Adapter)."], verweis="display-nachruestung", quellen=["dm-lcd", "mc-lcd-ersatz", "eda-lcd"]),
  "e-d-licht": E("Hintergrundbeleuchtung defekt", "Das Display funktioniert, nur das Licht nicht. Bei alten Geräten: Leuchtstoffröhre mit Hochspannungswandler, Leuchtfolie (EL-Folie) mit Wandler oder LEDs.", ["Versorgungsspannung des Lichts am Stecker messen.", "Bei LEDs: Vorwiderstand und Lötstellen prüfen.", "Bei Röhre oder Leuchtfolie: zuerst den Wandler prüfen lassen; Umbau auf LED ist oft die dauerhafte Lösung."], verweis="hintergrundlicht", gefahr=HV, quellen=["ti-ccfl-led", "mc-backlight", "adi-dn1004"]),
  "e-d-kontrast": E("Kontrastspannung fehlt", "Die Schaltung, die die (oft negative) Kontrastspannung erzeugt, ist ausgefallen: Ladungspumpe, Elkos, Diode, Regler oder der Kontrastregler selbst.", ["Elkos und Dioden in der Kontrastschaltung prüfen und tauschen.", "Kontrastregler reinigen oder ersetzen.", "Nach der Reparatur Spannung nachmessen."], verweis="elkos", quellen=["midibox-lcd", "qy20-vee"]),
  "e-d-verbindung": E("Verbindung zum Glas", "Leitgummi-Streifen (Zebra) oder das Flexkabel zwischen Glas und Platine hat schlechten Kontakt.", ["Display ausbauen, Kontaktstreifen und Glasränder mit Isopropanol reinigen.", "Rahmen gleichmäßig wieder anziehen.", "Angeklebte Flexkabel nur mit viel Erfahrung nachkleben."], verweis="flachband", quellen=["had-flex", "mc-lcd-ersatz"]),
  "e-d-kabel": E("Display-Kabel defekt", "Eine gebrochene Ader oder ein oxidierter Stecker trennt die Ansteuerung.", ["Kabel ersetzen (gleiche Polzahl und Rastermaß) oder Bruchstelle überbrücken."], verweis="flachband", quellen=["had-ribbon", "softsolder-flex"]),
  "e-d-controller": E("Display-Modul oder Controller", "Der Controller auf dem Display-Modul oder die Ansteuerung auf der Hauptplatine ist defekt.", ["Display gegen ein gleiches testen (Gegentest).", "Ohne Ersatzmodul: Nachrüstung prüfen."], verweis="display-nachruestung", profi=True, quellen=["mc-backlight", "focus-lcd"]),
  "e-d-zum-anfang": E("Kein Display-Fehler allein", "Wenn das ganze Gerät nicht reagiert, liegt der Fehler meist in Versorgung oder Prozessor.", ["Weiter mit dem Baum „Geht gar nicht an“ ab Schritt Betriebsspannungen."], verweis="baum:geht-nicht-an", quellen=["sam-tshoot"])
 }
})

# ---------------------------------------------------------------- 3 Tasten
baeume.append({
 "id": "tasten", "titel": "Tasten reagieren nicht oder doppelt",
 "symptom": "Tasten (Klaviatur oder Bedientasten) lösen nicht aus, nur bei starkem Druck, doppelt, immer mit voller Lautstärke oder falsche Tasten.",
 "vorab": "Vor dem Öffnen Netzstecker ziehen. Vorher alle eigenen Klänge und Einstellungen sichern.",
 "start": "t1",
 "knoten": {
  "t1": P("Umfang", "Alle Tasten nacheinander durchspielen und notieren, welche betroffen sind.", "Wie viele Tasten sind betroffen?",
          [("Eine oder wenige einzelne", "t2"), ("Eine Gruppe (z. B. ein Block oder jede achte Taste)", "t5"), ("Alle", "t6")], quellen=["syntaur-vel"]),
  "t2": P("Art der Taste", "Unterscheiden: Klaviaturtaste mit Anschlagdynamik oder Bedientaste (Gummi- oder Folientaste).", "Welche Taste ist es?",
          [("Klaviaturtaste", "t3"), ("Bedientaste mit Gummikappe", "t4"), ("Folientastatur (flache Folie)", "e-t-folie")], quellen=["syntaur-vel", "sandman-rubber"]),
  "t3": P("Kontaktleiste tauschen", "Unter jeder Klaviaturtaste sitzen meist zwei Kontakte, die nacheinander schließen; aus der Zeitdifferenz entsteht die Lautstärke. Kontaktleiste und Platinen-Pads mit Isopropanol reinigen. Hilft das nicht: die betroffene Gummileiste mit einer Nachbarleiste tauschen.",
          "Wandert der Fehler mit der Leiste?", [("Ja, Fehler wandert mit", "e-t-leiste"), ("Nein, bleibt auf derselben Taste", "e-t-pads"), ("Taste spielt seit dem Zusammenbau immer mit voller Lautstärke", "e-t-falsch-eingesetzt")],
          quellen=["syntaur-vel", "crumar-key", "d50-key"]),
  "t4": P("Kontakt messen", "Gerät aus. Kontaktpads der Taste auf der Platine suchen und Widerstand messen, während die Gummikappe gedrückt wird.",
          "Wie hoch ist der Widerstand beim Drücken?", [("Niedrig, wie bei funktionierenden Tasten", "t5"), ("Deutlich höher als bei guten Tasten oder offen", "e-t-gummi")],
          messen=M("Multimeter, Widerstand", "Über die beiden Kontaktflächen der Taste, Kappe gedrückt", "Mit einer funktionierenden Taste desselben Geräts vergleichen. Intakte Kohle-Kontakte liegen meist im Bereich von einigen zehn bis einigen hundert Ohm, verschlissene deutlich höher.", richtwert=True),
          quellen=["sandman-rubber", "had-graphite"]),
  "t5": P("Matrix prüfen", "Tasten sind in einer Matrix aus Zeilen und Spalten verschaltet. Fällt eine ganze Gruppe aus, fehlt eine Zeile oder Spalte: Flachbandkabel und Stecker der Tastenplatine prüfen, jede Ader durchmessen. Bei Geistertasten oder Doppelauslösungen die Dioden der Matrix im Diodentest prüfen.",
          "Was findest du?", [("Ader unterbrochen oder Stecker oxidiert", "e-t-kabel"), ("Diode in Sperrrichtung leitend oder kurzgeschlossen", "e-t-diode"), ("Alles in Ordnung", "e-t-platine")],
          messen=M("Multimeter, Durchgang und Diodentest", "Adern des Tastaturkabels; Matrix-Dioden", "Ader nahe 0 Ω. Siliziumdiode in Durchlassrichtung typisch etwa 0,5–0,7 V, in Sperrrichtung keine Anzeige (OL).", richtwert=True),
          quellen=["had-ribbon", "had-flex"]),
  "t6": P("Gegenprobe von außen", "Klangerzeugung von außen ansteuern: anderes Gerät oder Computer per MIDI anschließen und Noten senden.", "Spielt das Gerät von außen?",
          [("Ja", "e-t-scan"), ("Nein", "e-t-zum-ton")], quellen=["sam-tshoot"]),
  "e-t-leiste": E("Gummi-Kontaktleiste verschlissen", "Die Kohle-Kontakte der Leiste sind verglast, verschmutzt oder abgenutzt.", ["Leiste in warmem Wasser mit Spülmittel oder mit Isopropanol reinigen, gut trocknen lassen.", "Verglaste Kontakte ersetzen: neue Leiste oder Kontakt-Pads."], verweis="leitgummi", quellen=["syntaur-vel", "crumar-key"]),
  "e-t-pads": E("Platinen-Pads oder Lötstelle", "Die Kohle- oder Goldflächen auf der Platine sind verschmutzt oder abgenutzt, oder eine Lötstelle/Diode unter der Taste ist defekt.", ["Pads reinigen, nicht scheuern.", "Lötstellen an der Stelle nachlöten.", "Diode der Taste prüfen."], verweis="kalte-loetstelle", quellen=["syntaur-vel"]),
  "e-t-falsch-eingesetzt": E("Leiste falsch eingesetzt", "Eine verkehrt herum oder nicht ganz eingedrückte Leiste lässt beide Kontakte gleichzeitig schließen; das Gerät meldet dann volle Lautstärke.", ["Leiste ausbauen, Richtung prüfen, alle Noppen vollständig einsetzen."], quellen=["syntaur-vel"]),
  "e-t-gummi": E("Leitgummi abgenutzt", "Die leitende Beschichtung unter der Gummikappe ist abgerieben.", ["Pads und Platine reinigen.", "Leitlack, Reparatursatz oder aufgeklebte Kontakt-Pads verwenden.", "Bleistift-Graphit hilft nur kurz."], verweis="leitgummi", quellen=["sandman-rubber", "had-graphite", "kit-keypad"]),
  "e-t-folie": E("Folientastatur", "Leiterbahnen auf der Folie sind gebrochen, oxidiert oder der Anschluss-Schwanz ist eingerissen.", ["Anschlussstecker reinigen und neu stecken.", "Unterbrochene Bahnen mit Leitsilber-Stift nachziehen und versiegeln.", "Oft dauerhafter: neue Folie oder Nachbau mit Einzeltastern."], verweis="folientastatur", quellen=["mc-folie", "had-flex"]),
  "e-t-kabel": E("Tastatur-Kabel", "Eine Ader im Kabel zur Tastenplatine ist unterbrochen oder der Stecker ist oxidiert.", ["Stecker reinigen, Kabel ersetzen oder Ader überbrücken."], verweis="flachband", quellen=["had-ribbon", "softsolder-flex"]),
  "e-t-diode": E("Matrix-Diode defekt", "Eine kurzgeschlossene Diode erzeugt Geistertasten oder Doppelauslösungen.", ["Diode auslöten und durch gleichen Typ ersetzen."], quellen=["sam-tshoot"]),
  "e-t-platine": E("Leiterbahn oder Scan-Elektronik", "Eine feine Leiterbahn ist gebrochen oder ein Baustein der Tastaturabfrage ist defekt.", ["Leiterbahn mit Lupe absuchen, mit Draht überbrücken.", "Sonst Fachwerkstatt."], profi=True, quellen=["sam-tshoot"]),
  "e-t-scan": E("Fehler auf der Tastaturseite", "Klangerzeugung ist in Ordnung, die Tastaturabfrage nicht.", ["Kabel und Stecker zur Tastatur prüfen.", "Versorgung der Tastaturplatine messen."], verweis="flachband", quellen=["sam-tshoot"]),
  "e-t-zum-ton": E("Klangerzeugung betroffen", "Auch von außen kommt kein Ton: Fehler liegt hinter der Tastatur.", ["Weiter mit dem Baum „Ton verzerrt oder fehlt“."], verweis="baum:ton", quellen=["sam-audio"])
 }
})

# ---------------------------------------------------------------- 4 Ton
baeume.append({
 "id": "ton", "titel": "Ton verzerrt oder fehlt",
 "symptom": "Kein Ton, leiser Ton, Kratzen, Brummen, Verzerrung oder Aussetzer.",
 "vorab": "Lautstärke beim Testen niedrig halten. Geräte mit Endstufe nie ohne Lautsprecher oder mit Kurzschluss am Ausgang betreiben.",
 "start": "s1",
 "knoten": {
  "s1": P("Kopfhörer-Test", "Kopfhörer anschließen und spielen.", "Ist der Ton im Kopfhörer sauber?",
          [("Ja, nur die Lautsprecher schweigen oder klingen schlecht", "s2"), ("Nein, auch im Kopfhörer schlecht oder stumm", "s3")], quellen=["sam-audio"]),
  "s2": P("Kopfhörerbuchse", "Viele Geräte schalten die Lautsprecher über einen Schaltkontakt in der Kopfhörerbuchse ab. Ist dieser oxidiert, bleiben die Lautsprecher stumm. Stecker mehrmals ein- und ausstecken, Kontakt mit Kontaktspray behandeln. Danach die Lautsprecher messen (Gerät aus, Kabel ab).",
          "Was ergibt sich?", [("Lautsprecher wieder da", "e-s-buchse"), ("Lautsprecher misst offen", "e-s-lautsprecher"), ("Lautsprecher in Ordnung, trotzdem stumm/verzerrt", "e-s-endstufe")],
          messen=M("Multimeter, Widerstand", "Anschlüsse des abgeklemmten Lautsprechers", "Gleichstromwiderstand etwas unter der Nennimpedanz, z. B. bei einem 8-Ω-Lautsprecher etwa 6–7 Ω. Offen = Schwingspule unterbrochen.", richtwert=True),
          quellen=["sam-audio", "mr-pots"]),
  "s3": P("Ausgänge vergleichen", "Line-Ausgang (falls vorhanden) an Verstärker oder Aktivboxen anschließen.", "Ist der Line-Ausgang sauber?",
          [("Ja", "e-s-kopfhoererteil"), ("Nein", "s4")], quellen=["sam-audio"]),
  "s4": P("Regler testen", "Lautstärke- und andere Regler langsam bewegen.", "Kratzt, knackt oder setzt der Ton beim Bewegen aus?",
          [("Ja", "e-s-poti"), ("Nein", "s5")], quellen=["mr-pots", "had-pots"]),
  "s5": P("Analoge Versorgung", "Gerät öffnen. Versorgung des Audioteils messen (oft ±12 V oder ±15 V, im Schaltplan nachsehen) und auf Brummanteil prüfen.",
          "Was zeigt die Messung?", [("Eine Seite fehlt oder ist zu niedrig", "e-s-versorgung"), ("Starker Wechselanteil (Brummen)", "e-s-elkos"), ("Alles in Ordnung", "e-s-audio-kette")],
          messen=M("Multimeter DC und AC", "Versorgungspins der Operationsverstärker bzw. Ausgänge des Netzteils", "Beide Spannungen symmetrisch im Sollbereich laut Schaltplan; Wechselanteil klein (wenige 10 mV).", richtwert=True),
          gefahr=NETZ, quellen=["sam-audio", "sam-smps"]),
  "e-s-buchse": E("Schaltkontakt der Kopfhörerbuchse", "Oxidation am Schaltkontakt.", ["Buchse reinigen; hilft es nur kurz, Buchse ersetzen.", "Lötstellen der Buchse nachlöten (mechanisch belastet)."], verweis="potis-schalter", quellen=["sam-audio", "mr-pots"]),
  "e-s-lautsprecher": E("Lautsprecher defekt", "Schwingspule unterbrochen.", ["Lautsprecher mit gleicher Impedanz, ähnlicher Leistung und passendem Maß ersetzen."], quellen=["sam-audio"]),
  "e-s-endstufe": E("Endstufe", "Endstufen-Chip, Elkos oder Lötstellen an den heißen Bauteilen.", ["Lötstellen an Endstufe und Kühlkörper prüfen und nachlöten.", "Koppel- und Siebelkos tauschen.", "Endstufen-Chip nur nach Messung tauschen."], verweis="kalte-loetstelle", profi=True, quellen=["sam-audio", "ada-solder"]),
  "e-s-kopfhoererteil": E("Kopfhörerverstärker oder Buchse", "Nur der Kopfhörerweg ist betroffen.", ["Buchse reinigen oder tauschen, Lötstellen prüfen.", "Kopfhörerverstärker-Stufe messen."], verweis="potis-schalter", quellen=["sam-audio"]),
  "e-s-poti": E("Verschmutzter Regler", "Staub und Oxidation auf der Widerstandsbahn.", ["Kontaktspray, Regler mehrfach durchbewegen, wiederholen.", "Danach schmieren; verschlissene Regler ersetzen."], verweis="potis-schalter", quellen=["mr-pots", "had-pots", "sos-pots"]),
  "e-s-versorgung": E("Analogversorgung fehlt", "Fehlt eine Seite der symmetrischen Versorgung, verzerrt der Ton stark oder fällt aus.", ["Spannungsregler und Elkos dieser Seite prüfen.", "Weiter im Baum „Geht gar nicht an“ ab Last abtrennen."], verweis="baum:geht-nicht-an", gefahr=NETZ, quellen=["sam-smps"]),
  "e-s-elkos": E("Siebelkos", "Ausgetrocknete Elkos lassen Netzbrummen durch.", ["Elkos im Netzteil und an der Audio-Versorgung tauschen."], verweis="elkos", gefahr=NETZ, quellen=["we-sn008", "adi-elko"]),
  "e-s-audio-kette": E("Audio-Signalweg", "Fehler im Signalweg: Wandler-Chip, Filter, Stummschaltung (Mute) oder Koppelelkos.", ["Signal mit Oszilloskop vom Wandler-Ausgang bis zur Buchse verfolgen.", "Koppelelkos im Signalweg tauschen."], verweis="elkos", profi=True, quellen=["sam-audio"])
 }
})

# ---------------------------------------------------------------- 5 Laufwerk
baeume.append({
 "id": "laufwerk", "titel": "Laufwerk liest nicht",
 "symptom": "Disketten werden nicht erkannt, Fehlermeldung beim Laden oder Speichern, Laufwerk dreht nicht.",
 "vorab": "Wichtige Disketten erst testen, wenn das Laufwerk mit einer unwichtigen Diskette sicher funktioniert.",
 "start": "f1",
 "knoten": {
  "f1": P("Andere Diskette", "Eine neue oder unwichtige Diskette im Gerät selbst formatieren und testen. Diskettentyp laut Bedienungsanleitung beachten (doppelte oder hohe Dichte).",
          "Funktioniert die frisch formatierte Diskette?", [("Ja", "e-f-diskette"), ("Nein", "f2")], quellen=["ibm-fdd", "ch-fdd"]),
  "f2": P("Mechanik hören", "Diskette einlegen und Ladevorgang starten.", "Dreht der Motor hörbar und bewegt sich der Kopf (Klacken/Surren)?",
          [("Motor dreht nicht", "f3"), ("Motor dreht, Kopf bewegt sich", "f4")], quellen=["ym-fdd"]),
  "f3": P("Antrieb und Versorgung", "Gerät aus. Laufwerk ausbauen. Antriebsriemen (bei älteren Laufwerken) auf Ausleiern oder Zerfall prüfen. Spannung am Versorgungsstecker des Laufwerks messen.",
          "Was findest du?", [("Riemen ausgeleiert, klebrig oder gerissen", "e-f-riemen"), ("Versorgung fehlt", "e-f-versorgung"), ("Beides in Ordnung", "f5")],
          messen=M("Multimeter, DC", "Versorgungsstecker am Laufwerk", "Meist +5 V, ältere Laufwerke zusätzlich +12 V; Belegung laut Schaltplan.", richtwert=True),
          quellen=["ym-fdd", "ch-fdd"]),
  "f4": P("Reinigen", "Leseköpfe vorsichtig mit Isopropanol auf einem fusselfreien Stäbchen reinigen oder eine Reinigungsdiskette verwenden. Führungsschienen von altem Fett befreien und sparsam neu fetten. Kopf nicht verbiegen.",
          "Liest das Laufwerk danach?", [("Ja", "e-f-gereinigt"), ("Nein", "f5")], quellen=["ibm-fdd", "ym-fdd"]),
  "f5": P("Kabel und Tausch", "Datenkabel neu stecken oder ersetzen. Danach ein baugleiches Laufwerk testen (Steckbrücken und Pinbelegung beachten, manche Geräte nutzen Sonderbelegungen).",
          "Was hilft?", [("Neues Kabel", "e-f-kabel"), ("Baugleiches Laufwerk funktioniert", "e-f-tausch"), ("Kein Ersatzlaufwerk zu bekommen", "e-f-emulator")], quellen=["ch-fdd", "ff-github"]),
  "e-f-diskette": E("Diskette war das Problem", "Alte Disketten verlieren mit der Zeit Daten oder haben den falschen Typ.", ["Wichtige Daten sofort auf neue Disketten oder als Abbild auf den Computer sichern."], quellen=["ibm-fdd"]),
  "e-f-riemen": E("Riemen ersetzen", "Gummiriemen altern und rutschen. Manche Laufwerke reagieren empfindlich auf die Riemenspannung.", ["Exakt passenden Ersatzriemen besorgen (Maße/Teilenummer).", "Rollen und Antriebsachse reinigen."], quellen=["ym-fdd"]),
  "e-f-versorgung": E("Versorgung des Laufwerks", "Stecker, Kabel oder Netzteil liefern keine Spannung.", ["Stecker reinigen, Lötstellen am Stecker prüfen.", "Weiter im Baum „Geht gar nicht an“."], verweis="baum:geht-nicht-an", quellen=["ch-fdd"]),
  "e-f-gereinigt": E("Verschmutzung", "Abrieb auf den Köpfen oder verharztes Fett.", ["Regelmäßig nur mit sauberen Disketten arbeiten."], quellen=["ibm-fdd"]),
  "e-f-kabel": E("Datenkabel", "Ader unterbrochen oder Stecker oxidiert.", ["Kabel gleicher Bauart einsetzen."], verweis="flachband", quellen=["ch-fdd"]),
  "e-f-tausch": E("Laufwerk ersetzen", "Laufwerk mechanisch oder elektronisch defekt (z. B. Kopf beschädigt).", ["Baugleiches Laufwerk einbauen.", "Langfristig über einen Floppy-Emulator nachdenken."], verweis="floppy-emulator", quellen=["ym-fdd", "ff-github"]),
  "e-f-emulator": E("Floppy-Emulator", "Ein USB-Floppy-Emulator ersetzt das Laufwerk; Diskettenabbilder liegen dann auf einem USB-Stick.", ["Prüfen, ob das Gerät von der offenen Emulator-Firmware unterstützt wird.", "Einbau, Konfiguration und Abbild-Format laut Projektseite."], verweis="floppy-emulator", quellen=["ff-github", "ff-qd"])
 }
})

# ---------------------------------------------------------------- 6 Einstellungen
baeume.append({
 "id": "einstellungen", "titel": "Einstellungen gehen verloren",
 "symptom": "Nach dem Ausschalten sind eigene Klänge, Einstellungen oder die Uhrzeit weg; Meldung über schwache Batterie.",
 "vorab": "Wenn noch etwas im Speicher ist: zuerst sichern (per MIDI-Datenübertragung, Diskette oder Speicherkarte). Beim Batteriewechsel gehen gespeicherte Daten oft verloren.",
 "start": "b1",
 "knoten": {
  "b1": P("Batterie finden und messen", "Gerät aus und vom Netz. Pufferbatterie auf der Hauptplatine suchen. Bauform notieren: Lithium-Knopfzelle (oft 3 V, z. B. CR2032) oder wiederaufladbarer Akku in Tonnenform (NiCd/NiMH). Spannung messen.",
          "Was zeigt die Messung?", [("Spannung zu niedrig", "b2"), ("Spannung in Ordnung", "b3"), ("Batterie ausgelaufen oder Kristalle/Grünspan sichtbar", "e-b-ausgelaufen")],
          messen=M("Multimeter, DC", "Plus- und Minuspol der Pufferbatterie", "3-V-Lithium-Knopfzelle: neu etwa 3,0–3,3 V. Unter etwa 2,5 V bald tauschen. Gerätewarnung und Handbuch gehen vor.", richtwert=True),
          quellen=["sos-batt", "attack-batt", "k2600-batt"]),
  "b2": P("Auslaufspuren", "Umgebung der Batterie genau ansehen, auch unter der Batterie.", "Gibt es Korrosion, Verfärbung oder Kristalle?",
          [("Nein, sauber", "e-b-tausch"), ("Ja", "e-b-ausgelaufen")], quellen=["wiki-leak", "eev-nicd"]),
  "b3": P("Pufferweg", "Gerät aus. Spannung direkt am Versorgungspin des Speicherchips messen (Pin laut Datenblatt/Schaltplan). Zwischen Batterie und Speicher sitzen meist eine Diode und ein Widerstand.",
          "Kommt die Batteriespannung am Speicher an?", [("Nein", "e-b-pufferweg"), ("Ja", "b4")],
          messen=M("Multimeter, DC", "Versorgungspin des batteriegepufferten Speichers, Gerät ausgeschaltet", "Batteriespannung abzüglich eines kleinen Abfalls an der Diode (je nach Diodentyp einige zehn bis einige hundert Millivolt).", richtwert=True),
          quellen=["sam-tshoot"]),
  "b4": P("Werksreset", "Laut Bedienungsanleitung einen Werksreset (Initialisierung) ausführen, danach Testeinstellung speichern, Gerät aus- und wieder einschalten.",
          "Bleibt die Einstellung jetzt erhalten?", [("Ja", "e-b-reset"), ("Nein", "e-b-speicher")], quellen=["k2600-batt"]),
  "e-b-tausch": E("Pufferbatterie tauschen", "Die Batterie ist leer. Viele Geräte warnen nicht vorher.", ["Daten sichern (soweit noch möglich).", "Gleiche Bauform und Spannung einsetzen; Polung beachten.", "Statt Einlöten eine Halterung einbauen, damit der nächste Wechsel leicht wird.", "Alte Batterie zur Sammelstelle."], verweis="pufferbatterie", quellen=["sos-batt", "attack-batt", "uba-batt"]),
  "e-b-ausgelaufen": E("Ausgelaufene Batterie", "Der Elektrolyt (bei NiCd-Akkus alkalische Kalilauge) frisst Leiterbahnen und Bauteile an, auch weit um die Batterie herum.", ["Batterie sofort entfernen.", "Rückstände entfernen, betroffene Bahnen prüfen und reparieren.", "Neue Batterie möglichst abgesetzt mit Halter montieren."], verweis="auslaufende-batterie", quellen=["eev-nicd", "wiki-leak"]),
  "e-b-pufferweg": E("Pufferschaltung unterbrochen", "Diode, Widerstand oder eine korrodierte Leiterbahn zwischen Batterie und Speicher.", ["Bauteile im Pufferweg messen, Bahn mit Draht überbrücken."], quellen=["sam-tshoot"]),
  "e-b-reset": E("Speicherinhalt war beschädigt", "Durch eine leere Batterie entstand ungültiger Speicherinhalt; der Werksreset hat ihn neu angelegt.", ["Eigene Daten zurückspielen."], quellen=["k2600-batt"]),
  "e-b-speicher": E("Speicherchip oder Steuerung", "Der batteriegepufferte Speicher oder seine Schreibschutzschaltung ist defekt.", ["Speicherchip durch gleichen Typ ersetzen.", "Fachwerkstatt, wenn kein Schaltplan vorliegt."], profi=True, quellen=["sam-tshoot"])
 }
})

# ---------------------------------------------------------------- 7 Wackelkontakt
baeume.append({
 "id": "wackelkontakt", "titel": "Wackelkontakt",
 "symptom": "Fehler kommen und gehen: beim Bewegen, Klopfen, nach Aufwärmen oder bei Kälte.",
 "vorab": "Klopftests nur mit isoliertem Werkzeug (z. B. Kunststoffstab) und nur im Niederspannungsteil. Netzteil-Bereich bei geöffnetem, eingeschaltetem Gerät nicht berühren.",
 "start": "w1",
 "knoten": {
  "w1": P("Auslöser finden", "Gerät von außen bewegen, Kabel und Stecker einzeln bewegen, vorsichtig auf das Gehäuse klopfen.", "Wann tritt der Fehler auf?",
          [("Beim Bewegen eines bestimmten Kabels oder Steckers", "e-w-buchse"), ("Beim Klopfen auf eine Stelle des Gehäuses", "w2"), ("Erst nach dem Warmwerden oder nur kalt", "w4")], quellen=["sam-tshoot"]),
  "w2": P("Eingrenzen", "Gerät öffnen. Im Betrieb mit dem Kunststoffstab einzelne Bereiche der Platine antippen (nicht im Netzteilbereich), bis die Stelle gefunden ist.",
          "Wo reagiert das Gerät?", [("An Steckern oder Flachbandkabeln", "e-w-flachband"), ("An einer Platinenstelle", "w3")], gefahr=NETZ, quellen=["sam-tshoot"]),
  "w3": P("Lötstellen prüfen", "Gerät aus. Lötstellen im Bereich mit Lupe und seitlichem Licht absuchen, besonders an schweren oder warmen Bauteilen: Buchsen, Stiftleisten, Spannungsregler, Kühlkörper, Trafo, große Elkos.",
          "Siehst du ringförmige Risse, matte oder körnige Lötstellen?", [("Ja", "e-w-loetstelle"), ("Nein", "w4")], quellen=["ada-solder", "sam-tshoot"]),
  "w4": P("Temperatur-Test", "Fehlerbereich gezielt erwärmen (Föhn, mit Abstand) oder mit Kältespray abkühlen, jeweils nur ein Bauteil, und beobachten.",
          "Lässt sich der Fehler an einem Bauteil auslösen?", [("Ja", "e-w-bauteil"), ("Nein", "e-w-profi")], quellen=["sam-tshoot"]),
  "e-w-buchse": E("Buchse oder Kabel", "Ausgeschlagene Buchse, gebrochene Lötstelle an der Buchse oder Kabelbruch.", ["Kabel tauschen.", "Lötstellen der Buchse nachlöten, oxidierte Buchse reinigen oder ersetzen."], verweis="kalte-loetstelle", quellen=["ada-solder", "sam-audio"]),
  "e-w-flachband": E("Steckverbinder oder Flachbandkabel", "Oxidierte Kontakte oder eine angebrochene Ader.", ["Stecker reinigen, Kabel durchmessen, ersetzen oder Bruch überbrücken."], verweis="flachband", quellen=["had-ribbon", "had-flex"]),
  "e-w-loetstelle": E("Kalte oder gerissene Lötstelle", "Wärme und mechanische Last lassen alte Lötstellen reißen.", ["Alte Lötstelle absaugen, mit Flussmittel und frischem Lot neu löten.", "Bei Gruppen (Stiftleisten) alle Lötstellen der Reihe erneuern."], verweis="kalte-loetstelle", quellen=["ada-solder"]),
  "e-w-bauteil": E("Temperaturempfindliches Bauteil", "Ein Bauteil (oft Elko, Halbleiter oder eine Lötstelle darunter) versagt bei Wärme oder Kälte.", ["Bauteil ersetzen, Lötstellen in der Umgebung erneuern."], verweis="elkos", quellen=["sam-tshoot", "we-sn008"]),
  "e-w-profi": E("Schwer zu finden", "Seltener Fehler, der sich nicht gezielt auslösen lässt.", ["Fehlerprotokoll führen (wann, wie lange, was davor).", "Repair-Café oder Fachwerkstatt mit Protokoll aufsuchen."], verweis="repair-cafe", profi=True, quellen=["rep-ini", "sam-tshoot"])
 }
})

d = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
json.dump(baeume, open(os.path.join(d, "_teil1_baeume.json"), "w"), ensure_ascii=False, indent=1)
print(len(baeume), "Bäume,", sum(len(b["knoten"]) for b in baeume), "Knoten")
