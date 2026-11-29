# Übungs-Konfiguration Module D und E (eigene Texte).
CFG_D = {
 "esd-schutz": [
  {"e": "platine", "modus": "finden", "titel": "Funken-Jagd am Arbeitsplatz", "szene": "werkbank",
   "aufgabe": "Finde alle Risiken für empfindliche Chips. Jedes gefundene Risiko wird durch die sichere Variante ersetzt.",
   "zonen": [
    {"name": "Teppich unter dem Stuhl", "motiv": "teppich", "sicher_motiv": "esd-matte", "fehler": True, "warum": "Auf Teppich lädt man sich beim Gehen auf. Besser: leitfähige Arbeitsmatte und glatter Boden."},
    {"name": "Wollpullover", "motiv": "pullover", "sicher_motiv": "baumwolle", "fehler": True, "warum": "Wolle und Kunstfaser laden sich stark auf. Baumwolle ist besser."},
    {"name": "Platine in Plastiktüte", "motiv": "tuete", "sicher_motiv": "esd-beutel", "fehler": True, "warum": "Normale Tüten laden sich auf. Platinen gehören in einen Antistatik-Beutel."},
    {"name": "Finger auf den Chip-Beinchen", "motiv": "finger-pins", "sicher_motiv": "griff-kante", "fehler": True, "warum": "Eine Entladung über die Beinchen kann den Chip zerstören. Platinen nur am Rand anfassen."},
    {"name": "Kein Erdungsarmband", "motiv": "ohne-band", "sicher_motiv": "armband", "fehler": True, "warum": "Das Armband leitet Ladung langsam ab, bevor sie Schaden anrichtet."},
    {"name": "Arbeitslampe", "motiv": "lampe", "fehler": False, "warum": "Gutes Licht ist wichtig und kein ESD-Risiko."},
    {"name": "Schraubenschale", "motiv": "schale", "fehler": False, "warum": "Ordnung bei den Schrauben: kein Risiko, sondern eine gute Idee."}
   ]}
 ],
 "arbeitsplatz-werkzeug": [
  {"e": "paare", "titel": "Werkzeug-Kiste", "aufgabe": "Welches Werkzeug gehört zu welcher Aufgabe?",
   "paare": [
    {"a": {"werkzeug": "hebel"}, "b": {"text": "Gehäuse aufhebeln"}},
    {"a": {"werkzeug": "pinzette"}, "b": {"text": "SMD-Teil greifen"}},
    {"a": {"werkzeug": "litze"}, "b": {"text": "Lot entfernen"}},
    {"a": {"werkzeug": "multimeter"}, "b": {"text": "Durchgang prüfen"}},
    {"a": {"werkzeug": "zange"}, "b": {"text": "Draht kürzen"}}
   ]},
  {"e": "sortieren", "titel": "Zerlegen mit Fotos", "aufgabe": "Bring die Schritte zum Öffnen in die richtige Reihenfolge.",
   "karten": ["Netzstecker ziehen, Batterien heraus", "Foto vom geschlossenen Gerät", "Schrauben lösen und nach Ort sortieren", "Foto vor dem Abheben des Deckels", "Deckel langsam abheben, auf kurze Kabel achten", "Foto der Stecker, dann Stecker lösen"],
   "warum": "Vor jedem Schritt ein Foto: So weißt du beim Zusammenbau, wo jede Schraube und jedes Kabel hingehört."}
 ],
 "loeten": [
  {"e": "loeten", "titel": "Lötstellen-Richter"}
 ],
 "entloeten": [
  {"e": "sortieren", "titel": "Entlöt-Reihenfolge", "aufgabe": "Bring die Schritte mit Entlötlitze in die richtige Reihenfolge.",
   "karten": ["Gerät ausstecken", "Foto machen", "Etwas frisches Lot zugeben", "Litze auflegen", "Kolben auf die Litze drücken", "Litze und Kolben zusammen abheben", "Flussmittel reinigen", "Bauteil prüfen"],
   "warum": "Frisches Lot hilft dem alten zu fließen. Litze und Kolben immer gemeinsam abheben, sonst klebt die Litze fest und reißt das Pad ab."},
  {"e": "karten", "titel": "Fehler-Szene", "aufgabe": "Was ist hier schiefgelaufen?",
   "karten": [
    {"text": "Beim Herausziehen des Bauteils ist das Kupfer-Pad mit abgerissen.", "optionen": ["Das Bein wurde gezogen, bevor das Lot ganz flüssig oder entfernt war", "Zu wenig Licht", "Falsche Lötzinnfarbe"], "richtig": 0, "warum": "Erst wenn das Lot ganz weg oder flüssig ist, ziehen. Lieber noch einmal Litze nehmen und nicht zu lange heizen."},
    {"text": "Die Litze klebt nach dem Abheben des Kolbens fest.", "optionen": ["Der Kolben wurde zuerst abgehoben", "Die Litze war zu breit", "Das Bauteil war zu klein"], "richtig": 0, "warum": "Kolben und Litze zusammen abheben. Sonst erstarrt das Lot und hält die Litze fest."}
   ]}
 ],
 "platinen-leiterbahnen": [
  {"e": "messen", "titel": "Leiterbahn-Verfolgung", "variante": "via",
   "aufgabe": "Die Bahn läuft von einem Chip-Pin über eine Durchkontaktierung auf die Rückseite und dann zum Stecker. Nach einem Stoß ist sie irgendwo gerissen. Schalte zwischen Vorder- und Rückseite um und finde den Haarriss.",
   "legende": "V = Vorderseite, R = Rückseite. Die Durchkontaktierung (Via) verbindet beide Seiten.",
   "punkte": ["Chip-Pin (V)", "Bahn (V)", "Via (V+R)", "Bahn (R)", "Bahn (R)", "Stecker (R)"],
   "seiten": ["v", "v", "vr", "r", "r", "r"],
   "segmente": [
     {"name": "Bahn am Chip", "ohm": 0.1, "fehler": {"art": "offen", "text": "Haarriss direkt am Chip-Pin."}},
     {"name": "Bahn zur Via", "ohm": 0.1, "fehler": {"art": "offen", "text": "Haarriss vor der Durchkontaktierung."}},
     {"name": "Via zur Rückseite", "ohm": 0.1, "fehler": {"art": "offen", "text": "Die Durchkontaktierung ist gerissen."}},
     {"name": "Bahn hinten", "ohm": 0.1, "fehler": {"art": "offen", "text": "Haarriss auf der Rückseite."}},
     {"name": "Bahn zum Stecker", "ohm": 0.1, "fehler": {"art": "offen", "text": "Riss an der Steckerlötstelle."}}
   ],
   "runden": 2},
  {"e": "sortieren", "titel": "Haarriss reparieren", "aufgabe": "Bring die Reparaturschritte in die richtige Reihenfolge.",
   "karten": ["Riss mit Lupe und Durchgangsprüfer genau finden", "Lötstopplack an beiden Seiten vorsichtig abschaben", "Kupfer verzinnen", "Dünnen Draht über den Riss löten", "Durchgang erneut prüfen", "Stelle mit Lack sichern"],
   "warum": "Erst blankes Kupfer, dann verzinnen, dann überbrücken. Zum Schluss nachmessen und schützen."}
 ],
 "flachbandkabel-folienleiter": [
  {"e": "sortieren", "titel": "Klemmstecker-Trainer", "aufgabe": "Ein Folienkabel steckt in einem Klemmstecker mit Klappe. Bring die Schritte in die richtige Reihenfolge.",
   "karten": ["Foto: Lage und Kontaktseite merken", "Klappe vorsichtig hochklappen (entriegeln)", "Kabel gerade herausziehen", "Kabel richtig herum gerade einschieben", "Klappe schließen (verriegeln)", "Sitz prüfen: Kabel gerade, Kontakte nicht sichtbar"],
   "warum": "Ziehen ohne Entriegeln beschädigt Kabel und Stecker. Schief eingesetzt verbinden nur einige Kontakte."},
  {"e": "karten", "titel": "Ersatzteil-Runde", "aufgabe": "Für ein neues Folienkabel brauchst du drei Angaben.",
   "karten": [
    {"bild": {"typ": "folie", "pole": 12}, "text": "Wie viele Pole hat das Kabel?", "optionen": ["10", "12", "14"], "richtig": 1, "warum": "Zähle die Leiterbahnen am Ende: 12 Stück."},
    {"bild": {"typ": "folie", "pole": 12}, "text": "Der Abstand von Mitte zu Mitte der Bahnen ist ...", "optionen": ["Das Rastermaß", "Die Polzahl", "Die Länge"], "richtig": 0, "warum": "Das Rastermaß (zum Beispiel 1 mm oder 1,25 mm) muss genau passen."},
    {"bild": {"typ": "folie", "pole": 12}, "text": "Die Kontakte liegen an beiden Enden auf derselben Seite. Das heißt ...", "optionen": ["Gleichseitige Ausführung", "Gegenseitige Ausführung", "Egal"], "richtig": 0, "warum": "Es gibt Kabel mit Kontakten auf derselben Seite und auf gegenüberliegenden Seiten. Das muss stimmen."}
   ]}
 ],
 "steckverbinder-kontakte": [
  {"e": "paare", "titel": "Stecker-Memory", "aufgabe": "Welcher Steckverbinder ist das?",
   "paare": [
    {"a": {"stecker": "stiftleiste"}, "b": {"text": "Stiftleiste: Platine zu Platine"}},
    {"a": {"stecker": "zif"}, "b": {"text": "Klemmstecker für Folienkabel"}},
    {"a": {"stecker": "hohl"}, "b": {"text": "Hohlstecker: Steckernetzteil"}},
    {"a": {"stecker": "klinke"}, "b": {"text": "Klinke: Kopfhörer und Audio"}},
    {"a": {"stecker": "flachband"}, "b": {"text": "Flachbandstecker: viele Adern"}}
   ]},
  {"e": "sortieren", "titel": "Wackelkontakt-Szene", "aufgabe": "Der Ton setzt aus, wenn man am Kabel wackelt. Bring die Maßnahmen in eine sinnvolle Reihenfolge.",
   "karten": ["Foto machen", "Stecker ab- und wieder anstecken", "Lötstellen der Buchse mit Lupe prüfen", "Buchse nachlöten oder tauschen"],
   "warum": "Erst das Einfache: Oft reicht Ab- und Anstecken. Danach die Lötstellen, zuletzt der Tausch."}
 ],
 "netzteile-verstehen": [
  {"e": "karten", "titel": "Typenschild-Leser", "aufgabe": "Auf dem Gerät steht: 12 V Gleichspannung, 1 A, Mitte Plus. Welches Steckernetzteil passt?",
   "karten": [
    {"bild": {"typ": "netzteil", "v": "12 V", "art": "DC", "a": "1,5 A", "pol": "plus"}, "text": "Netzteil A: 12 V DC, 1,5 A, Mitte Plus", "optionen": ["Passt", "Passt nicht"], "richtig": 0, "warum": "Spannung, Art und Polung stimmen. Mehr Strom als nötig ist erlaubt, das Gerät nimmt sich nur, was es braucht."},
    {"bild": {"typ": "netzteil", "v": "12 V", "art": "AC", "a": "1 A", "pol": "plus"}, "text": "Netzteil B: 12 V AC, 1 A", "optionen": ["Passt", "Passt nicht"], "richtig": 1, "warum": "Wechselspannung statt Gleichspannung. Das kann das Gerät beschädigen."},
    {"bild": {"typ": "netzteil", "v": "12 V", "art": "DC", "a": "1 A", "pol": "minus"}, "text": "Netzteil C: 12 V DC, 1 A, Mitte Minus", "optionen": ["Passt", "Passt nicht"], "richtig": 1, "warum": "Falsche Polung. Plus und Minus vertauscht kann die Elektronik zerstören."},
    {"bild": {"typ": "netzteil", "v": "12 V", "art": "DC", "a": "0,3 A", "pol": "plus"}, "text": "Netzteil D: 12 V DC, 0,3 A, Mitte Plus", "optionen": ["Passt", "Passt nicht"], "richtig": 1, "warum": "Zu wenig Strom. Das Netzteil wird überlastet, die Spannung bricht ein."}
   ]},
  {"e": "platine", "modus": "einstufen", "titel": "Gefahrenzonen im Netzteil", "aufgabe": "Blockbild eines Netzteils: Welche Blöcke sind tabu?",
   "zonen": [
    {"name": "Netzbuchse und Sicherung", "motiv": "netzbuchse", "tabu": True, "warum": "Direkt 230 V aus der Steckdose."},
    {"name": "Gleichrichter und Ladeelko", "motiv": "netzteil", "tabu": True, "warum": "Im Schaltnetzteil wird die Netzspannung gleichgerichtet: über 300 V, gespeichert im großen Elko."},
    {"name": "Trafo Primärseite", "motiv": "trafo", "tabu": True, "warum": "Die Primärwicklung hängt am Netz."},
    {"name": "Ausgang nach dem Trafo", "motiv": "ausgang", "tabu": False, "warum": "Hinter der Trennung liegt Kleinspannung. Messen nur am ausgebauten Stecker oder bei externer Versorgung."},
    {"name": "Ausgangsstecker 12 V", "motiv": "stecker", "tabu": False, "warum": "Am Stecker eines Steckernetzteils kannst du sicher messen."}
   ]}
 ]
}

CFG_E = {
 "fehlersuche-systematisch": [
  {"e": "fall", "titel": "Reparatur-Abenteuer", "aufgabe": "Wähle deine nächsten Schritte. Jeder Schritt kostet Zeit. Finde die Ursache mit wenigen, logischen Schritten.",
   "schritte": ["Netzteil prüfen", "Sichtprüfung", "Blockschaltbild lesen", "Durchgang am Flachbandkabel", "Hintergrundlicht ansehen", "Lötstellen der Buchse prüfen", "Bauteil auf Verdacht tauschen"],
   "kosten": [2, 1, 1, 2, 1, 2, 5],
   "faelle": [
    {"symptom": "Eine Tastengruppe reagiert nicht", "ursache": "Bruch im Folienleiter zur Tastenplatine",
     "befunde": {"Netzteil prüfen": "Alle Spannungen in Ordnung.", "Sichtprüfung": "Folienleiter hat einen Knick nahe dem Stecker.", "Blockschaltbild lesen": "Die Tastengruppe hängt an einer gemeinsamen Leitung über den Folienleiter.", "Durchgang am Flachbandkabel": "Eine Bahn zeigt OL. Gefunden!", "Hintergrundlicht ansehen": "Licht geht, hat nichts mit den Tasten zu tun.", "Lötstellen der Buchse prüfen": "Lötstellen sehen gut aus.", "Bauteil auf Verdacht tauschen": "Teuer und ohne Wirkung. Erst messen!"},
     "treffer": "Durchgang am Flachbandkabel"},
    {"symptom": "Gerät ist komplett tot", "ursache": "Steckernetzteil liefert keine Spannung",
     "befunde": {"Netzteil prüfen": "Am Hohlstecker 0 V. Gefunden!", "Sichtprüfung": "Nichts Auffälliges.", "Blockschaltbild lesen": "Alles hängt am Netzteil.", "Durchgang am Flachbandkabel": "In Ordnung, aber ohne Strom bringt das nichts.", "Hintergrundlicht ansehen": "Dunkel, weil gar nichts läuft.", "Lötstellen der Buchse prüfen": "In Ordnung.", "Bauteil auf Verdacht tauschen": "Ohne Wirkung. Erst die Versorgung prüfen!"},
     "treffer": "Netzteil prüfen"},
    {"symptom": "Ton auf einem Kanal knistert", "ursache": "Gerissene Lötstelle an der Ausgangsbuchse",
     "befunde": {"Netzteil prüfen": "Spannungen in Ordnung.", "Sichtprüfung": "Unter der Lupe: feiner Ring um ein Bein der Ausgangsbuchse.", "Blockschaltbild lesen": "Nur ein Kanal betroffen: Fehler eher hinten, nahe am Ausgang.", "Durchgang am Flachbandkabel": "In Ordnung.", "Hintergrundlicht ansehen": "Hat mit dem Ton nichts zu tun.", "Lötstellen der Buchse prüfen": "Ringriss an der Buchse. Gefunden!", "Bauteil auf Verdacht tauschen": "Teuer. Erst die einfachen Ursachen prüfen."},
     "treffer": "Lötstellen der Buchse prüfen"},
    {"symptom": "Display dunkel, Tasten piepen", "ursache": "Hintergrundbeleuchtung ausgefallen",
     "befunde": {"Netzteil prüfen": "Spannungen in Ordnung, das Gerät läuft ja.", "Sichtprüfung": "Nichts Auffälliges.", "Blockschaltbild lesen": "Display und Licht sind getrennte Blöcke.", "Durchgang am Flachbandkabel": "In Ordnung.", "Hintergrundlicht ansehen": "Mit Taschenlampe schräg: schwaches Bild sichtbar. Das Licht ist aus. Gefunden!", "Lötstellen der Buchse prüfen": "In Ordnung.", "Bauteil auf Verdacht tauschen": "Ohne Wirkung."},
     "treffer": "Hintergrundlicht ansehen"}
   ]}
 ],
 "alterungsfehler": [
  {"e": "platine", "modus": "finden", "titel": "Zeitreise-Lupe", "szene": "alt",
   "aufgabe": "Diese Platine ist über 30 Jahre alt. Finde alle typischen Alterungsfehler.",
   "zonen": [
    {"name": "Gewölbter Elko", "motiv": "elko-gewoelbt", "fehler": True, "warum": "Ausgetrocknet oder aufgebläht. Elkos altern als Erste. Abhilfe: gleichwertig ersetzen."},
    {"name": "Krustenrand am Elko", "motiv": "kruste", "fehler": True, "warum": "Elektrolyt ist ausgelaufen und greift Leiterbahnen an. Elko tauschen, Stelle reinigen."},
    {"name": "Ringriss an der Buchse", "motiv": "ringriss", "fehler": True, "warum": "Durch Steckkräfte und Wärme gerissen. Altes Lot entfernen, neu löten."},
    {"name": "Grüne Korrosion am Pufferakku", "motiv": "korrosion", "fehler": True, "warum": "Ausgelaufener Akku zerfrisst Kupfer. Akku entfernen, reinigen, Schäden prüfen."},
    {"name": "Krümeliger Schaumstoff", "motiv": "schaum", "fehler": True, "warum": "Alter Schaum zerfällt und verschmiert. Restlos entfernen, passend ersetzen."},
    {"name": "Matte Kontakte", "motiv": "kontakte-matt", "fehler": True, "warum": "Oxidschicht erhöht den Übergangswiderstand. Reinigen, bei Bedarf tauschen."},
    {"name": "Chip", "motiv": "chip", "fehler": False, "warum": "Chips altern kaum sichtbar. Hier ist alles in Ordnung."},
    {"name": "Widerstände", "motiv": "widerstaende", "fehler": False, "warum": "Widerstände sehen gut aus."}
   ]}
 ],
 "displays-verstehen": [
  {"e": "karten", "titel": "Display-Diagnose", "aufgabe": "Welche Ursache ist am wahrscheinlichsten, und was ist der nächste Schritt?",
   "karten": [
    {"bild": {"typ": "display", "symptom": "bruch"}, "text": "Glas gesprungen, ausgelaufene Flecken", "optionen": ["Modul ersetzen", "Kontrast einstellen", "Folienleiter prüfen"], "richtig": 0, "warum": "Ein gebrochenes LCD-Glas lässt sich nicht reparieren. Typnummer suchen und Ersatzmodul besorgen."},
    {"bild": {"typ": "display", "symptom": "zeilen"}, "text": "Einige Zeilen oder Spalten fehlen", "optionen": ["Folienleiter und Stecker prüfen", "Hintergrundlicht tauschen", "Kontrast höher"], "richtig": 0, "warum": "Fehlende Zeilen kommen oft von einem schlechten Kontakt im Folienleiter."},
    {"bild": {"typ": "display", "symptom": "dunkel"}, "text": "Display ganz dunkel. Tipp: Leuchte mit der Taschenlampe drauf.", "taschenlampe": True, "optionen": ["Hintergrundlicht in der Fachwerkstatt prüfen lassen", "Modul ersetzen", "Kontrast einstellen"], "richtig": 0, "warum": "Mit der Taschenlampe ist ein schwaches Bild zu sehen: Das LCD lebt, nur das Licht fehlt. Bei Röhre oder Leuchtfolie: Hochspannung im Inverter, Fachwerkstatt."},
    {"bild": {"typ": "display", "symptom": "blass"}, "text": "Bild sehr blass", "optionen": ["Kontrastregler prüfen", "Modul ersetzen", "Netzteil tauschen"], "richtig": 0, "warum": "Oft ist nur der Kontrast verstellt oder der Kontrastregler oxidiert."},
    {"bild": {"typ": "display", "symptom": "flackern"}, "text": "Bild flackert", "optionen": ["Stecker und Lötstellen prüfen", "Glas tauschen", "Nichts tun"], "richtig": 0, "warum": "Flackern deutet auf einen Wackelkontakt oder eine alternde Beleuchtung."},
    {"bild": {"typ": "display", "symptom": "rueckseite"}, "text": "Rückseite eines Moduls: Wo steht die Bezeichnung?", "optionen": ["Auf dem Aufkleber am Modul", "Auf dem Glas vorne", "Nirgends"], "richtig": 0, "warum": "Typnummer und oft die Auflösung stehen auf einem Aufkleber oder Aufdruck an der Rückseite. Damit suchst du Ersatz."}
   ]}
 ],
 "ersatzteile-finden": [
  {"e": "karten", "titel": "Ersatzteil-Detektiv", "aufgabe": "Welches Angebot passt zum Original? Bei falscher Wahl siehst du, welcher Kennwert nicht passt.",
   "karten": [
    {"text": "Original Elko: 1000 µF, 25 V, 105 °C, stehend", "optionen": ["1000 µF, 16 V, 105 °C, stehend", "1000 µF, 35 V, 105 °C, stehend", "1000 µF, 25 V, 105 °C, liegend (axial)", "100 µF, 25 V, 105 °C, stehend"], "richtig": 1, "warum": "Höhere Spannungsfestigkeit ist erlaubt. 16 V ist zu wenig, axial ist die falsche Bauform, 100 µF zu wenig Kapazität."},
    {"text": "Original Transistor: NPN, 40 V, 0,5 A, Beinfolge E-B-C", "optionen": ["NPN, 45 V, 0,8 A, Beinfolge E-B-C", "PNP, 40 V, 0,5 A, E-B-C", "NPN, 40 V, 0,5 A, Beinfolge C-B-E", "NPN, 20 V, 0,5 A, E-B-C"], "richtig": 0, "warum": "Gleicher Typ (NPN), Werte gleich oder höher, gleiche Beinfolge. PNP ist der falsche Typ, C-B-E die andere Beinfolge, 20 V zu wenig."},
    {"text": "Original Spannungsregler: 5 V Festspannung, 1 A, Gehäuse mit 3 Beinen und Kühlfahne", "optionen": ["5 V, 1,5 A, gleiche Bauform und Pinbelegung", "12 V, 1 A, gleiche Bauform", "5 V, 0,1 A, kleines Gehäuse", "Einstellbarer Regler ohne Beschaltung"], "richtig": 0, "warum": "5 V, gleiche oder höhere Belastbarkeit, gleiche Bauform und Pinbelegung. 12 V zerstört die Logik, 0,1 A ist zu wenig."},
    {"text": "Original Sicherung: T 1 A, 250 V, 5 × 20 mm", "optionen": ["T 1 A, 250 V, 5 × 20 mm", "F 1 A, 250 V, 5 × 20 mm", "T 2 A, 250 V, 5 × 20 mm", "T 1 A, 32 V, 5 × 20 mm"], "richtig": 0, "warum": "Exakt gleich: Strom, Charakteristik (T = träge), Spannung und Größe. Flink löst zu früh aus, 2 A schützt nicht mehr, 32 V ist für Netz zu wenig."}
   ]},
  {"e": "karten", "titel": "Spendergerät-Suche", "aufgabe": "Eine ausgedachte Ersatzteilliste: Platine X7 steckt in den Modellen A-100, A-200 und B-50. Platine X9 steckt in A-300.",
   "karten": [
    {"text": "Dein Gerät ist ein A-200 mit defekter Platine X7. Welches Spendergerät hilft?", "optionen": ["B-50", "A-300", "Keines"], "richtig": 0, "warum": "B-50 hat laut Liste dieselbe Platine X7. Vor dem Kauf trotzdem die Teilenummer am Spender vergleichen."}
   ]}
 ],
 "nachbauen-emulieren": [
  {"e": "baum", "titel": "Teil nicht lieferbar – was nun?", "start": "s",
   "beispiele": ["Displaymodul", "Spezialchip", "Abgebrochener Tastenhalter", "Abgenutzte Tastenkontakte"],
   "knoten": {
    "s": {"frage": "Ist es ein Standardteil (Widerstand, Elko, Transistor, gängiger Chip)?", "antworten": [{"text": "Ja", "weiter": "std"}, {"text": "Nein, Spezialteil", "weiter": "mech"}]},
    "std": {"frage": "Gibt es einen Vergleichstyp mit passenden Werten?", "antworten": [{"text": "Ja", "weiter": "bauform"}, {"text": "Nein", "weiter": "spender"}]},
    "bauform": {"frage": "Passt die Bauform (Größe, Beinfolge, Gehäuse)?", "antworten": [{"text": "Ja", "weiter": "e-vergleich"}, {"text": "Nein", "weiter": "e-adapter"}]},
    "mech": {"frage": "Ist es ein rein mechanisches Teil (Knopf, Halter, Kappe)?", "antworten": [{"text": "Ja", "weiter": "e-druck"}, {"text": "Nein", "weiter": "spender"}]},
    "spender": {"frage": "Gibt es Spendergeräte (gleiches Modell oder Schwestermodell)?", "antworten": [{"text": "Ja", "weiter": "e-spender"}, {"text": "Nein", "weiter": "doku"}]},
    "doku": {"frage": "Ist die Funktion dokumentiert (Datenblatt, Schaltplan, bekannte Signale)?", "antworten": [{"text": "Ja", "weiter": "e-nachbau"}, {"text": "Nein", "weiter": "e-gemeinschaft"}]},
    "e-vergleich": {"ergebnis": "Vergleichstyp einbauen", "text": "Datenblätter vergleichen, einlöten, testen.", "aufwand": {"stunden": "1–2", "werkzeug": "Lötstation, Multimeter", "wissen": "Grundlagen"}, "lektionen": ["ersatzteile-finden", "loeten", "entloeten"]},
    "e-adapter": {"ergebnis": "Vergleichstyp mit Adapter", "text": "Kleine Adapterplatine oder angepasste Beine. Beinfolge doppelt prüfen.", "aufwand": {"stunden": "2–4", "werkzeug": "Lötstation, Lupe", "wissen": "Fortgeschritten"}, "lektionen": ["ic", "loeten", "serviceunterlagen-datenblatt"]},
    "e-druck": {"ergebnis": "Nachdrucken oder abgießen", "text": "Vermessen, 3D-Druck oder Silikonform. Kein Strom im Spiel.", "aufwand": {"stunden": "2–6", "werkzeug": "Messschieber, Drucker oder Druckdienst", "wissen": "Grundlagen"}, "lektionen": ["arbeitsplatz-werkzeug"]},
    "e-spender": {"ergebnis": "Teil aus Spendergerät", "text": "Teilenummer am Spender vergleichen, vorsichtig ausbauen.", "aufwand": {"stunden": "1–3", "werkzeug": "Grundausstattung", "wissen": "Grundlagen"}, "lektionen": ["ersatzteile-finden", "flachbandkabel-folienleiter"]},
    "e-nachbau": {"ergebnis": "Nachbau oder Nachbildung", "text": "Moderne Schaltung, Mikrocontroller oder Adapter nach Datenblatt. Ehrlich: Das ist ein Projekt für Wochen, nicht für einen Abend.", "aufwand": {"stunden": "20+", "werkzeug": "Messgeräte, Programmierwerkzeug", "wissen": "Fortgeschritten bis Profi"}, "lektionen": ["schaltplan-lesen", "serviceunterlagen-datenblatt", "displays-verstehen"]},
    "e-gemeinschaft": {"ergebnis": "Gemeinschaft fragen", "text": "Foren, Repair-Café, Nutzergruppen. Oft hat jemand das Problem schon gelöst.", "aufwand": {"stunden": "offen", "werkzeug": "–", "wissen": "Geduld"}, "lektionen": ["reparatur-abschliessen"]}
   }}
 ],
 "reparatur-abschliessen": [
  {"e": "karten", "titel": "Abschluss-Checkliste", "aufgabe": "Vor dem Zuschrauben: Was siehst du auf dem Prüfbild?",
   "karten": [
    {"bild": {"typ": "check", "art": "schraube"}, "text": "Im Gehäuse liegt etwas Kleines, Glänzendes.", "optionen": ["Lose Schraube: entfernen", "Gehört so", "Lötzinn-Deko"], "richtig": 0, "warum": "Eine lose Schraube kann einen Kurzschluss auslösen. Gerät schütteln und lauschen."},
    {"bild": {"typ": "check", "art": "kabel"}, "text": "Ein Kabel liegt über dem Schraubloch des Deckels.", "optionen": ["Eingeklemmtes Kabel: neu verlegen", "Egal"], "richtig": 0, "warum": "Eingeklemmte Kabel scheuern durch. Vor dem Schließen alle Kabel in ihre Halter legen."},
    {"bild": {"typ": "check", "art": "folie"}, "text": "Eine Isolierfolie liegt lose neben der Platine.", "optionen": ["Zurück an ihren Platz", "Wegwerfen"], "richtig": 0, "warum": "Isolierfolien trennen Platine und Metallgehäuse. Ohne sie droht ein Kurzschluss."},
    {"bild": {"typ": "check", "art": "stecker"}, "text": "Ein Folienkabel steckt schief, die Klappe ist offen.", "optionen": ["Gerade einsetzen und verriegeln", "So lassen"], "richtig": 0, "warum": "Schief eingesetzt fehlen Kontakte. Klappe zu verriegelt das Kabel."}
   ]},
  {"e": "labor", "preset": "labornetzteil", "titel": "Einschalt-Simulation"}
 ]
}
