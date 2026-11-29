# Formfaktor-Finder: "Ich brauche … → nimm …" – Dinge, die schon die richtige Form haben.
# Felder: id, ich_brauche, nimm, weil (Formfaktor/Prinzip in einem Satz), kniff (ID im Kapitel oder None),
#         gefahr (keine|vorsicht), beleg (geprüft = über den verlinkten Kniff belegt; sonst aus_wissen)

def F(i, ich_brauche, nimm, weil, kniff=None, gefahr="keine"):
    return {"id": f"f{i:02d}", "ich_brauche": ich_brauche, "nimm": nimm, "weil": weil,
            "kniff": kniff, "gefahr": gefahr}

FINDER = [
    # Stechen, Drücken, Führen
    F(1, "einen SIM-Auswurfstift", "eine aufgebogene Büroklammer", "Der Draht hat fast die Dicke des Original-Stifts.", "z01", "vorsicht"),
    F(2, "einen Reset-Knopf in einem winzigen Loch drücken", "eine aufgebogene Büroklammer oder einen Zahnstocher", "Dünn, steif und lang genug, um durch das Loch zu reichen."),
    F(3, "einen Zipper-Griff", "eine Büroklammer, einen Schlüsselring oder eine Schnur", "Alles, was durch die Öse passt und Zug aushält, ist ein Hebel zum Ziehen.", "z06"),
    F(4, "einen Kabelbinder wieder öffnen", "eine Nadel oder einen Uhrmacher-Schraubendreher", "Damit hebt man die Sperrzunge aus der Zahnung.", "z05"),
    F(5, "eine Achse für ein Windrad", "eine gerade gebogene Büroklammer", "Glatter, steifer Stahldraht.", "z34"),
    F(6, "ein Lager für die Achse", "ein Stück Trinkhalm", "Glatte Kunststoffhülse mit kleiner Berührungsfläche.", "z34"),
    # Klemmen, Halten
    F(7, "einen Kabelhalter am Schreibtisch", "eine Foldback-Klammer an der Tischkante", "Klemme plus Öse, die enger ist als der Stecker.", "z03"),
    F(8, "eine Hilfe, um einen Nagel zu halten", "eine Holz-Wäscheklammer", "Eine Federzange, die die Finger verlängert.", "z04"),
    F(9, "einen Tütenclip", "eine Wäscheklammer oder Foldback-Klammer", "Federkraft drückt die Tüte flach zusammen."),
    F(10, "einen Handyständer für zwischendurch", "eine große Büroklammer", "Zwei Schlaufen ergeben Stütze und Auflage.", "z02"),
    F(11, "einen stabilen Handyständer", "einen Holzrest mit schrägem Sägeschnitt", "Schwerer Klotz, Schlitz stützt unten und hinten.", "z35", "vorsicht"),
    F(12, "einen Kabelsortierer für die Schublade", "leere Klopapierrollen in einem Schuhkarton", "Jede Rolle ist ein Fach, das ein aufgewickeltes Kabel zusammenhält."),
    F(13, "einen Ordner für Ketten auf Reisen", "einen Trinkhalm", "Im engen Rohr kann die Kette keine Schlaufen bilden.", "z11"),
    F(14, "einen Tubenquetscher", "eine Foldback-Klammer am Tubenende", "Die Klemme drückt die leere Tube flach und hält sie so."),
    # Schneiden, Teilen
    F(15, "einen Tortendraht", "Zahnseide ohne Aroma", "Dünner, reißfester Faden, der teilt statt drückt.", "z08"),
    F(16, "einen Käseschneider für Weichkäse", "Zahnseide oder einen Nähfaden", "Ein Faden quetscht weiche Masse nicht zur Seite.", "z08"),
    F(17, "einen Eierschneider-Ersatz", "einen straff gespannten Faden", "Dasselbe Prinzip wie die Drähte im Eierschneider."),
    # Leiten, Füllen, Gießen
    F(18, "einen Trichter", "den oberen Teil einer PET-Flasche", "Die Schulter ist ein Kegel, der Hals ein glattes Auslaufrohr.", "z09", "vorsicht"),
    F(19, "eine Gießhilfe für den Urlaub", "eine PET-Flasche mit Löchern im Deckel", "Wasser fließt erst nach, wenn die Erde trocknet und Luft hineinlässt.", "z10"),
    F(20, "eine Pipette", "einen Trinkhalm, oben mit dem Finger zugehalten", "Der Luftdruck hält die Flüssigkeit im Halm, bis man loslässt."),
    F(21, "einen Schallverstärker fürs Handy", "eine Klopapierrolle mit Schlitz", "Das Rohr bündelt den Schall nach vorne.", "z12"),
    F(22, "einen größeren Schalltrichter", "zwei Pappbecher an den Rollenenden", "Trichter koppeln Schall besser an die Luft.", "z12"),
    # Trocknen, Aufsaugen
    F(23, "ein Trockenmittel für die Werkzeugkiste", "gesammelte Silica-Tütchen", "Kieselgel bindet Wasserdampf an seiner riesigen inneren Oberfläche.", "z14", "vorsicht"),
    F(24, "eine Schuhtrocknung über Nacht", "zusammengeknülltes Zeitungspapier", "Papier saugt Feuchte auf und wird bei Bedarf gewechselt."),
    F(25, "Trocknerbälle für Daunen", "zwei bis drei saubere Tennisbälle", "Sie klopfen die nassen Daunenklumpen auseinander.", "z13"),
    # Gleiten, Haften
    F(26, "ein Schmiermittel für Reißverschlüsse", "eine weiche Bleistiftmine", "Graphitschichten gleiten aufeinander ab.", "z23"),
    F(27, "ein Gleitmittel für Holzschubladen", "einen Kerzenstummel", "Wachs bildet eine glatte, trockene Schicht.", "z23"),
    F(28, "mehr Griff auf einer rundgedrehten Schraube", "ein breites Gummiband", "Gummi füllt die Lücken und erhöht die Reibung.", "z07"),
    F(29, "einen rutschfesten Griff für ein festes Schraubglas", "ein Gummiband um den Deckel oder einen Gummihandschuh", "Gummi vergrößert die Reibung zwischen Hand und glattem Deckel."),
    F(30, "einen Knickschutz am Ladekabel", "die Feder aus einem Kugelschreiber", "Sie verteilt die Biegung auf ein längeres Stück.", "z24", "vorsicht"),
    F(31, "Füllmaterial für ein ausgeleiertes Schraubloch", "Zahnstocher und Holzleim", "Bringt neue Holzfasern in das Loch.", "z20"),
    # Reinigen, Reparieren
    F(32, "einen Silberreiniger", "Alufolie, Salz und Natron in heißem Wasser", "Aluminium wandelt das Silbersulfid chemisch zurück.", "z15", "vorsicht"),
    F(33, "einen Batteriekontakt-Reiniger", "Essig oder Zitronensaft auf einem Wattestäbchen", "Die Säure neutralisiert die Lauge aus Alkalibatterien.", "z25", "vorsicht"),
    F(34, "einen Holz-Retuschierstift für dunkles Holz", "eine Walnusshälfte", "Öl und Farbstoffe der Nuss dunkeln helle Kratzer ab.", "z22", "vorsicht"),
    F(35, "einen Dellen-Entferner für Massivholz", "ein feuchtes Tuch und das Bügeleisen", "Dampf lässt die gequetschten Holzfasern wieder quellen.", "z21", "vorsicht"),
    F(36, "einen Sortierkasten für Schrauben", "einen Eierkarton", "Jede Mulde ist ein Arbeitsschritt.", "z26"),
    F(37, "ein Reparaturprotokoll", "Handyfotos vor jedem Schritt", "Ein kostenloses Bildgedächtnis für den Zusammenbau.", "z26"),
    # Messen
    F(38, "eine Wasserwaage", "die Mess-App im Handy", "Der Beschleunigungssensor misst die Richtung der Schwerkraft.", "z27"),
    F(39, "ein Maßband für eine grobe Messung", "das Kamera-Maßband im Handy", "Die Kamera schätzt Abstände aus Bild und Bewegung.", "z27"),
    F(40, "eine Lupe für ein Typenschild hinter dem Gerät", "Handyfoto mit Taschenlampe, dann hineinzoomen", "Das Foto hat mehr Bildpunkte, als der Bildschirm zeigt.", "z28"),
    F(41, "ein Schallpegelmessgerät für eine Alltagsschätzung", "eine gute Schallpegel-App", "Die besten Apps lagen in einer Prüfung im Mittel bei etwa ±2 dB.", "z29"),
    F(42, "einen Infrarot-Tester für die Fernbedienung", "die Selfie-Kamera des Handys", "Viele Kamerasensoren sehen nahes Infrarot.", "z30"),
    F(43, "eine Stoppuhr oder einen Taktgeber", "die Uhr-App des Handys", "Sie zeigt Sekunden und Rundenzeiten und hat einen Wecker mit Ton."),
    # Basteln & Bewegen
    F(44, "einen Vibrationsmotor", "den Motor einer alten Batterie-Zahnbürste", "Er dreht schon ein Unwuchtgewicht.", "z31", "vorsicht"),
    F(45, "einen kleinen Roboter", "Zahnbürstenkopf, Vibrationsmotor und Knopfzelle", "Schräge Borsten machen aus Rütteln Vorwärtslaufen.", "z33", "vorsicht"),
    F(46, "eine Zeichenmaschine", "Pappbecher, drei Filzstifte und einen Spielzeugmotor", "Die Unwucht schüttelt den Becher, die Stifte zeichnen mit.", "z32"),
    F(47, "einen Batterie-Schalter für Bastelprojekte", "eine Büroklammer, die auf den Pol gedrückt wird", "Metall schließt den Stromkreis, Wegklappen öffnet ihn.", "z33", "vorsicht"),
    F(48, "eine Halterung, die es nicht zu kaufen gibt", "eine 3D-Druck-Vorlage und den Drucker der Stadtbibliothek", "Andere haben das Teil schon gezeichnet und getestet.", "z36"),
    F(49, "einen Adapter von AAA auf AA", "eine Adapterhülse statt Alufolie", "Die Hülse leitet nur über die vorgesehenen Kontakte.", "z19", "vorsicht"),
    F(50, "Bodenschutz unter Stuhlbeinen", "aufgeschlitzte Tennisbälle", "Der weiche Filz gleitet leise und schont den Boden."),
]
