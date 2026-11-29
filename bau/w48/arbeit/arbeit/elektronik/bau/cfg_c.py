# Übungs-Konfiguration Modul C (eigene Texte).
CFG_C = {
 "schaltplan-lesen": [
  {"e": "paare", "titel": "Symbol und Name", "aufgabe": "Tippe ein Schaltzeichen und dann den passenden Namen.",
   "paare": [
    {"a": {"symbol": "widerstand"}, "b": {"text": "Widerstand (Kasten)"}},
    {"a": {"symbol": "widerstand-us"}, "b": {"text": "Widerstand (Zickzack)"}},
    {"a": {"symbol": "elko"}, "b": {"text": "Elko (gepolt)"}},
    {"a": {"symbol": "diode"}, "b": {"text": "Diode"}},
    {"a": {"symbol": "led"}, "b": {"text": "Leuchtdiode"}},
    {"a": {"symbol": "transistor"}, "b": {"text": "Transistor (NPN)"}},
    {"a": {"symbol": "masse"}, "b": {"text": "Masse"}},
    {"a": {"symbol": "sicherung"}, "b": {"text": "Sicherung"}}
   ]},
  {"e": "paare", "titel": "Symbol und Bauteil", "aufgabe": "Welches echte Bauteil gehört zu welchem Schaltzeichen?",
   "paare": [
    {"a": {"symbol": "widerstand"}, "b": {"bauteil": "widerstand"}},
    {"a": {"symbol": "elko"}, "b": {"bauteil": "elko"}},
    {"a": {"symbol": "diode"}, "b": {"bauteil": "diode"}},
    {"a": {"symbol": "led"}, "b": {"bauteil": "led"}},
    {"a": {"symbol": "transistor"}, "b": {"bauteil": "transistor"}},
    {"a": {"symbol": "relais"}, "b": {"bauteil": "relais"}}
   ]},
  {"e": "netz", "titel": "Leitungsjagd", "aufgabe": "Tippe alle Punkte an, die mit dem markierten Pin verbunden sind. Achtung: Gleich beschriftete Netze sind auch ohne Strich verbunden."}
 ],
 "serviceunterlagen-datenblatt": [
  {"e": "karten", "titel": "Datenblatt-Schnitzeljagd", "aufgabe": "Ein ausgedachtes, vereinfachtes Datenblatt eines Spannungsreglers. Finde die Angaben.",
   "karten": [
    {"bild": {"typ": "datenblatt"}, "text": "Wie hoch darf die Eingangsspannung höchstens sein?", "optionen": ["5 V", "35 V", "1 A", "2 V"], "richtig": 1, "warum": "Unter Grenzwerte steht die maximale Eingangsspannung: 35 V."},
    {"bild": {"typ": "datenblatt"}, "text": "Welcher Pin ist der Ausgang?", "optionen": ["Pin 1", "Pin 2", "Pin 3"], "richtig": 2, "warum": "Die Pinbelegung zeigt: 1 Eingang, 2 Masse, 3 Ausgang."},
    {"bild": {"typ": "datenblatt"}, "text": "Welche Kondensatoren sieht die Beispielschaltung vor?", "optionen": ["330 nF am Eingang, 100 nF am Ausgang", "Keine", "1000 µF am Ausgang", "Nur einen Elko am Eingang"], "richtig": 0, "warum": "Die Beispielschaltung zeigt 330 nF am Eingang und 100 nF am Ausgang, nah am Regler."}
   ]},
  {"e": "paare", "titel": "Symptom und Block", "aufgabe": "Welcher Block im Blockschaltbild ist für das Symptom zuständig?",
   "paare": [
    {"a": {"text": "Kein Ton, Display geht"}, "b": {"text": "Verstärker und Ausgang"}},
    {"a": {"text": "Display dunkel, Ton geht"}, "b": {"text": "Display und Hintergrundlicht"}},
    {"a": {"text": "Tasten tot, Rest geht"}, "b": {"text": "Tastatur-Abfrage"}},
    {"a": {"text": "Gar nichts geht"}, "b": {"text": "Netzteil"}}
   ]}
 ],
 "multimeter-kennenlernen": [
  {"e": "multimeter", "titel": "Multimeter-Cockpit", "aufgaben": [
    {"text": "Miss die Spannung der Batterie.", "obj": {"typ": "batterie", "name": "Mignon-Batterie", "leer": 1.58}, "ziel": "V="},
    {"text": "Miss den Widerstand (ausgebaut, stromlos).", "obj": {"typ": "widerstand", "ohm": 4700}, "ziel": "Ω"},
    {"text": "Prüfe, ob das Kabel Durchgang hat.", "obj": {"typ": "durchgang", "ok": True}, "ziel": "diode"},
    {"text": "Miss den Strom einer LED-Schaltung. Trenne dafür den Kreis auf und setze das Messgerät in die Lücke.", "obj": {"typ": "strom", "ma": 7.3}, "ziel": "mA"}
  ]}
 ],
 "spannung-messen": [
  {"e": "multimeter", "titel": "Batterie-Labor", "aufgaben": [
    {"text": "Frische Batterie: ohne Last und mit Last messen (Lampe an).", "obj": {"typ": "batterie", "name": "Batterie A", "leer": 1.59, "last": 1.52, "lastschalter": True}, "ziel": "V=", "mitlast": True},
    {"text": "Batterie B: ohne und mit Last messen.", "obj": {"typ": "batterie", "name": "Batterie B", "leer": 1.46, "last": 1.08, "lastschalter": True}, "ziel": "V=", "mitlast": True,
     "frage": {"text": "Wie steht es um Batterie B?", "optionen": ["Frisch", "Halb leer: bricht unter Last ein", "Ganz leer"], "richtig": 1, "warum": "Ohne Last fast normal, mit Last deutlich weniger: Sie hat kaum noch Kraft."}},
    {"text": "Batterie C: ohne und mit Last messen.", "obj": {"typ": "batterie", "name": "Batterie C", "leer": 0.92, "last": 0.41, "lastschalter": True}, "ziel": "V=", "mitlast": True,
     "frage": {"text": "Wie steht es um Batterie C?", "optionen": ["Frisch", "Halb leer", "Leer: austauschen"], "richtig": 2, "warum": "Unter 1 V ohne Last ist eine 1,5-V-Zelle verbraucht."}},
    {"text": "Platine mit Steckernetzteil: Miss an den Messpunkten und finde, wo die Versorgung fehlt.", "obj": {"typ": "punkte", "punkte": [{"name": "Netzteil-Buchse", "v": 9.1}, {"name": "Regler Eingang", "v": 9.0}, {"name": "Regler Ausgang", "v": 0.0}, {"name": "Prozessor", "v": 0.0}]}, "ziel": "V=",
     "frage": {"text": "Wo fehlt die Versorgung?", "optionen": ["Am Netzteil", "Hinter dem Spannungsregler", "Nur am Prozessor"], "richtig": 1, "warum": "Am Eingang des Reglers liegen 9 V, am Ausgang 0 V. Der Regler oder etwas dahinter (Kurzschluss) ist das Problem."}}
  ]}
 ],
 "widerstand-durchgang-diodentest": [
  {"e": "messen", "titel": "Durchgangs-Detektiv", "variante": "flachband",
   "aufgabe": "Eine Leiterbahn läuft über ein Flachbandkabel zur Tastenplatine. Irgendwo ist sie unterbrochen. Miss vom Anfang (P1) aus und halbiere den Suchbereich.",
   "legende": "Piepton und fast 0 Ω: verbunden. OL: unterbrochen. Tipp: Miss immer von P1 zur Mitte des noch offenen Bereichs.",
   "punkte": ["P1 Prozessor", "P2", "P3 Stecker", "P4 Kabel", "P5 Kabel", "P6 Stecker", "P7", "P8", "P9 Taste"],
   "segmente": [
     {"name": "Bahn P1–P2", "ohm": 0.1, "fehler": {"art": "offen", "text": "Haarriss in der Leiterbahn."}},
     {"name": "Bahn P2–P3", "ohm": 0.1, "fehler": {"art": "offen", "text": "Haarriss neben dem Stecker."}},
     {"name": "Stecker P3–P4", "ohm": 0.1, "fehler": {"art": "offen", "text": "Kontakt im Stecker korrodiert."}},
     {"name": "Kabel P4–P5", "ohm": 0.1, "fehler": {"art": "offen", "text": "Ader im Flachbandkabel gebrochen."}},
     {"name": "Stecker P5–P6", "ohm": 0.1, "fehler": {"art": "offen", "text": "Kabel nicht ganz eingesteckt."}},
     {"name": "Bahn P6–P7", "ohm": 0.1, "fehler": {"art": "offen", "text": "Riss an einer Lötstelle."}},
     {"name": "Bahn P7–P8", "ohm": 0.1, "fehler": {"art": "offen", "text": "Leiterbahn durch Korrosion zerfressen."}},
     {"name": "Bahn P8–P9", "ohm": 0.1, "fehler": {"art": "offen", "text": "Haarriss am Tastenkontakt."}}
   ],
   "runden": 3},
  {"e": "karten", "titel": "Eingelöteter Widerstand", "aufgabe": "Auf dem Widerstand steht 10 kΩ. Eingelötet misst du 3,2 kΩ.",
   "karten": [
    {"text": "Ist der Widerstand defekt?", "optionen": ["Ja, sofort tauschen", "Nicht sicher: Parallelpfade verfälschen die Messung", "Das Multimeter ist kaputt"], "richtig": 1, "warum": "Eingebaut misst du alle Wege, die parallel liegen. Der Wert ist dann kleiner. Für eine sichere Aussage ein Bein auslöten und erneut messen."},
    {"text": "Ausgelötet zeigt er 9,9 kΩ. Und jetzt?", "optionen": ["In Ordnung, wieder einlöten", "Defekt", "Zu groß"], "richtig": 0, "warum": "9,9 kΩ liegt in der Toleranz von 10 kΩ. Der Widerstand ist gut."}
   ]}
 ],
 "strom-messen": [
  {"e": "multimeter", "titel": "Lücke im Kreis", "aufgaben": [
    {"text": "Miss den Strom der LED-Schaltung an der 9-V-Batterie. Kreis auftrennen, Messgerät in die Lücke.", "obj": {"typ": "strom", "ma": 7.3}, "ziel": "mA", "fehlerdemo": True,
     "frage": {"text": "Bonus: Am 1-kΩ-Vorwiderstand liegen 7,3 V. Wie groß ist der Strom?", "optionen": ["7,3 mA", "73 mA", "0,73 mA"], "richtig": 0, "warum": "I = U ÷ R = 7,3 V ÷ 1000 Ω = 7,3 mA. So misst man Strom ganz ohne Auftrennen."}}
  ]}
 ]
}
