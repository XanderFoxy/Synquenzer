# Übungs-Konfiguration Modul A (eigene Texte). Jede Lektion: Liste von Teilen {e: engine, ...}.
CFG_A = {
 "sicherheit-zuerst": [
  {"e": "platine", "modus": "einstufen", "titel": "Gefahrenzonen-Karte",
   "aufgabe": "Tippe jede Baugruppe an und entscheide: sicher zum Üben oder tabu.",
   "zonen": [
    {"name": "Netzkabel und Netzbuchse", "motiv": "netzbuchse", "tabu": True, "warum": "Hier kommen 230 V aus der Steckdose an. Berühren kann tödlich sein."},
    {"name": "Netzteil mit großem Elko", "motiv": "netzteil", "tabu": True, "warum": "Große Elkos halten ihre Ladung oft noch lange nach dem Ausstecken."},
    {"name": "Inverter fürs Hintergrundlicht", "motiv": "inverter", "tabu": True, "warum": "Der kleine Wandler erzeugt mehrere hundert Volt für die Beleuchtung."},
    {"name": "Logik-Platine (Kleinspannung)", "motiv": "logik", "tabu": False, "warum": "Hier arbeiten meist 5 V. Im ausgesteckten Gerät gut zum Lernen."},
    {"name": "Tastenplatine", "motiv": "tasten", "tabu": False, "warum": "Tasten führen nur kleine Spannungen. Reinigen und Prüfen ist hier sicher."},
    {"name": "Batteriefach", "motiv": "batteriefach", "tabu": False, "warum": "Batterien liefern Kleinspannung. Ideal zum Üben, aber auf Auslaufen achten."}
   ]}
 ],
 "stromkreis": [
  {"e": "labor", "preset": "kreis", "titel": "Kreis schließen"}
 ],
 "spannung": [
  {"e": "sortieren", "titel": "Spannungs-Leiter", "aufgabe": "Tippe die Quellen von der kleinsten zur größten Spannung an.", "nach": "volt"},
  {"e": "karten", "titel": "Stufen einfärben", "aufgabe": "Ordne jede Quelle einer Stufe zu.",
   "karten": [
    {"bild": {"typ": "quelle", "art": "mignon"}, "text": "Mignon-Batterie, 1,5 V", "optionen": ["Übungsbereich", "Vorsicht", "Tabu"], "richtig": 0, "warum": "Kleine Batterien sind ideal zum Üben und Messen."},
    {"bild": {"typ": "quelle", "art": "block"}, "text": "Batterieblock, 9 V", "optionen": ["Übungsbereich", "Vorsicht", "Tabu"], "richtig": 0, "warum": "9 V sind ungefährlich für den Körper. Nicht kurzschließen, sonst wird der Block heiß."},
    {"bild": {"typ": "quelle", "art": "auto"}, "text": "Autobatterie, 12 V", "optionen": ["Übungsbereich", "Vorsicht", "Tabu"], "richtig": 1, "warum": "Die Spannung ist klein, aber sie liefert riesige Ströme. Ein Kurzschluss mit Werkzeug kann Funken, Brand und Verbrennungen auslösen."},
    {"bild": {"typ": "quelle", "art": "steckdose"}, "text": "Steckdose, 230 V Wechselspannung", "optionen": ["Übungsbereich", "Vorsicht", "Tabu"], "richtig": 2, "warum": "Netzspannung kann tödlich sein. In diesem Kurs wird hier nie gemessen oder gearbeitet."}
   ]}
 ],
 "strom": [
  {"e": "labor", "preset": "strom", "titel": "Strom sichtbar machen"}
 ],
 "widerstand": [
  {"e": "labor", "preset": "draht", "titel": "Draht-Labor"}
 ],
 "ohmsches-gesetz": [
  {"e": "labor", "preset": "ohm", "titel": "Ohm-Regler mit Glühlampe"},
  {"e": "rechnen", "titel": "Fünf Rechenaufgaben", "aufgaben": [
    {"gegeben": "U = 12 V, R = 4 Ω", "gesucht": "I", "einheit": "A", "wert": 3, "weg": "I = U ÷ R = 12 V ÷ 4 Ω = 3 A"},
    {"gegeben": "U = 5 V, I = 20 mA", "gesucht": "R", "einheit": "Ω", "wert": 250, "weg": "20 mA = 0,02 A. R = U ÷ I = 5 V ÷ 0,02 A = 250 Ω"},
    {"gegeben": "R = 1 kΩ, I = 10 mA", "gesucht": "U", "einheit": "V", "wert": 10, "weg": "1 kΩ = 1000 Ω, 10 mA = 0,01 A. U = R × I = 1000 Ω × 0,01 A = 10 V"},
    {"gegeben": "U = 9 V, R = 450 Ω", "gesucht": "I", "einheit": "mA", "wert": 20, "weg": "I = U ÷ R = 9 V ÷ 450 Ω = 0,02 A = 20 mA"},
    {"gegeben": "U = 3,3 V, I = 1 mA", "gesucht": "R", "einheit": "kΩ", "wert": 3.3, "weg": "1 mA = 0,001 A. R = 3,3 V ÷ 0,001 A = 3300 Ω = 3,3 kΩ"}
  ]}
 ],
 "leistung": [
  {"e": "labor", "preset": "leistung", "titel": "Hitze-Ampel"}
 ],
 "reihenschaltung": [
  {"e": "labor", "preset": "reihe", "titel": "Perlenkette"}
 ],
 "parallelschaltung": [
  {"e": "labor", "preset": "parallel", "titel": "Autobahn-Spuren"}
 ],
 "spannungsteiler": [
  {"e": "labor", "preset": "teiler", "titel": "Kontrast-Drehknopf"},
  {"e": "rechnen", "titel": "Mittenspannung vorhersagen", "aufgaben": [
    {"gegeben": "9 V, R1 = 10 kΩ oben, R2 = 10 kΩ unten", "gesucht": "U Mitte", "einheit": "V", "wert": 4.5, "weg": "Gleich große Widerstände teilen die Spannung in zwei Hälften: 9 V × 10 ÷ (10 + 10) = 4,5 V"},
    {"gegeben": "5 V, R1 = 1 kΩ oben, R2 = 4 kΩ unten", "gesucht": "U Mitte", "einheit": "V", "wert": 4, "weg": "U = 5 V × R2 ÷ (R1 + R2) = 5 V × 4 ÷ 5 = 4 V"},
    {"gegeben": "12 V, R1 = 2 kΩ oben, R2 = 1 kΩ unten", "gesucht": "U Mitte", "einheit": "V", "wert": 4, "weg": "U = 12 V × 1 ÷ (2 + 1) = 4 V"}
  ]}
 ],
 "kurzschluss-unterbrechung": [
  {"e": "messen", "titel": "Lampen-Detektiv", "variante": "lampe",
   "aufgabe": "Die Lampe leuchtet nicht. Tippe zwei Messpunkte an, um den Widerstand dazwischen zu messen. Finde den Fehler mit möglichst wenigen Messungen.",
   "legende": "Drähte, Leiterbahn, Sicherung und Schalter (an): fast 0 Ω. Die Lampe: etwa 12 Ω. OL heißt: keine Verbindung.",
   "punkte": ["Batterie +", "Sicherung", "Leiterbahn", "Schalter", "Lampe", "Batterie −"],
   "segmente": [
     {"name": "Zuleitungsdraht", "ohm": 0.1, "fehler": {"art": "offen", "text": "Kabelbruch im Zuleitungsdraht: innen gerissen, außen heil."}},
     {"name": "Sicherung", "ohm": 0.1, "fehler": {"art": "offen", "text": "Durchgebrannte Sicherung: Der feine Draht ist geschmolzen."}},
     {"name": "Leiterbahn", "ohm": 0.1, "fehler": {"art": "offen", "text": "Gerissene Leiterbahn: ein feiner Haarriss in der Kupferbahn."}},
     {"name": "Schalter", "ohm": 0.1},
     {"name": "Lampe", "ohm": 12, "fehler": {"art": "kurz", "text": "Lötbrücke zwischen zwei Pads: Ein Tropfen Lot überbrückt die Lampe, der Strom fließt an ihr vorbei."}}
   ],
   "runden": 3}
 ],
 "gleich-wechselstrom": [
  {"e": "labor", "preset": "acdc", "titel": "Linie oder Welle"},
  {"e": "karten", "titel": "Gleich oder Wechsel?", "aufgabe": "Liefert die Quelle Gleichspannung (DC) oder Wechselspannung (AC)?",
   "karten": [
    {"bild": {"typ": "quelle", "art": "mignon"}, "text": "Batterie", "optionen": ["DC", "AC"], "richtig": 0, "warum": "Batterien liefern immer Gleichspannung: Plus bleibt Plus."},
    {"bild": {"typ": "quelle", "art": "steckdose"}, "text": "Steckdose", "optionen": ["DC", "AC"], "richtig": 1, "warum": "Das Stromnetz liefert Wechselspannung mit 50 Hz. Tabu!"},
    {"bild": {"typ": "quelle", "art": "usb"}, "text": "USB-Anschluss", "optionen": ["DC", "AC"], "richtig": 0, "warum": "USB liefert 5 V Gleichspannung."},
    {"bild": {"typ": "quelle", "art": "trafo"}, "text": "Ausgang eines einfachen Trafos", "optionen": ["DC", "AC"], "richtig": 1, "warum": "Ein Trafo überträgt nur Wechselspannung. Erst ein Gleichrichter macht daraus Gleichspannung."}
   ]}
 ]
}
