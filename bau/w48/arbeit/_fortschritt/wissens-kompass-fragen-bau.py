# Baut arbeit/kompass/fragen.json aus den hier gepflegten Daten.
# Wissen-Fragen: Optionen in Original-Reihenfolge (a, b, c = wie in der Quelldatei), "w" = weiß ich nicht.
# Beim Bau werden a-c deterministisch gemischt, damit die richtige Antwort nicht immer a ist;
# "richtig" und "stufen" werden mit umgeschlüsselt. Selbst-Fragen bleiben in ihrer Reihenfolge (Skalen).
import json, random, sys, collections

AUS = sys.argv[1]
W = "weiß ich nicht"

def wi(nr, text, opts, richtig, erkl, stufen, quelle):
    return dict(nr=nr, art="wissen", text=text, opts=opts, richtig=richtig, erkl=erkl, stufen=stufen, quelle=quelle)

def se(nr, text, opts, stufen, quelle):
    return dict(nr=nr, art="selbst", text=text, opts=opts, stufen=stufen, quelle=quelle)

def of(nr, text, stufen, quelle):
    return dict(nr=nr, art="offen", text=text, opts=[], stufen=stufen, quelle=quelle)

B = []

B.append(("mastering", "Mastering", [
    wi("1", "Was ist der Unterschied zwischen Mix und Master?",
       [("a", "Mix: die Spuren passen zueinander. Master: der fertige Song klingt überall gut und ist so laut wie andere Songs"),
        ("b", "Das ist dasselbe"), ("c", "Master heißt nur: lauter machen")],
       "a", "Im Mix stimmst du die einzelnen Spuren aufeinander ab. Beim Mastering wird der fertige Mix für alle Abspielgeräte vorbereitet und auf eine übliche Lautheit gebracht.",
       {"a": "2", "c": "1", "b": "0–1", "w": "0–1"}, "1.1"),
    wi("2", "LUFS ist das Maß für die gefühlte Lautheit eines Songs. Welcher Song ist lauter: einer mit −8 LUFS oder einer mit −12 LUFS?",
       [("a", "Der mit −8 LUFS"), ("b", "Der mit −12 LUFS"), ("c", "Beide gleich laut")],
       "a", "LUFS-Werte sind bei Musik fast immer negativ: Je näher an null, desto lauter. −8 LUFS ist also rund 4 dB lauter als −12 LUFS.",
       {"a": "2", "b": "1", "c": "1", "w": "1"}, "1.2"),
    wi("3", "Was macht ein Limiter am Ende der Kette?",
       [("a", "Er fängt Spitzen ab, so kann der Song lauter werden"), ("b", "Er macht den Klang breiter"), ("c", "Er macht den Klang wärmer")],
       "a", "Ein Limiter lässt nichts über eine eingestellte Obergrenze. Weil die Spitzen abgefangen werden, kann man den ganzen Song lauter machen, ohne dass er übersteuert.",
       {"a": "2–3"}, "1.3"),
    wi("4", "Warum vergleicht man den eigenen Song und die Referenz gleich laut?",
       [("a", "Weil das Ohr Lauteres fast immer „besser“ findet"), ("b", "Wegen der Rechte am Song"), ("c", "Damit der Limiter nicht anspringt")],
       "a", "Das Ohr hält die lautere Fassung fast immer für die bessere. Nur bei gleicher Lautheit hörst du die echten Unterschiede im Klang.",
       {"a": "3"}, "1.4"),
    wi("5", "Dein Master pumpt im Refrain. Was prüfst du zuerst?",
       [("a", "Wie stark Kompressor und Limiter auf der Summe drücken (Anzeige „GR“)"), ("b", "Den Hall"), ("c", "Das Panorama")],
       "a", "Pumpen entsteht meist, wenn Kompressor oder Limiter auf der Summe zu stark arbeiten. Die Anzeige „GR“ (Gain Reduction) zeigt, um wie viele dB gerade abgesenkt wird.",
       {"a": "3–4"}, "1.5"),
    wi("6", "Warum lässt man beim True Peak meist −1 dBTP Luft statt 0?",
       [("a", "Beim Umwandeln für Streaming können Spitzen über 0 entstehen und verzerren"),
        ("b", "Streaming-Dienste lehnen Songs mit 0 dBTP ab"), ("c", "Damit der Song leiser klingt")],
       "a", "Beim Umrechnen in Streaming-Formate und zurück können zwischen den Abtastwerten Spitzen über 0 entstehen. Mit −1 dBTP Abstand bleibt der Song auch danach sauber.",
       {"a": "4"}, "1.6"),
]))

B.append(("stems", "Stem-Mastering und Referenz", [
    wi("1", "Was sind Stems?",
       [("a", "Gruppen-Spuren, z. B. Gesang, Drums, Bass, Musik"), ("b", "Einzelne Effekte"), ("c", "Die fertige Master-Datei")],
       "a", "Stems sind Gruppen von Spuren, die zusammen ausgespielt werden, etwa alle Drums auf einer Spur. Zusammen ergeben sie wieder den ganzen Mix.",
       {"a": "1–2"}, "2.1"),
    wi("2", "Wann lohnt sich Stem-Mastering?",
       [("a", "Wenn ein Teil, z. B. der Gesang, im Master stört oder pumpt und man ihn getrennt regeln will"), ("b", "Immer"), ("c", "Nie")],
       "a", "Mit Stems kann man beim Mastering einen einzelnen Teil getrennt anpassen. Das lohnt sich, wenn genau dieser Teil das Ergebnis stört; sonst reicht der Stereo-Mix.",
       {"a": "3"}, "2.2"),
    se("3", "Hast du schon selbst Stems aus deinem Musikprogramm exportiert?",
       [("a", "Ja, allein"), ("b", "Ja, mit Anleitung"), ("c", "Nein"), ("d", "Ich weiß nicht, wie das geht")],
       {"a": "3–4", "b": "3", "c": "0–2", "d": "0–2"}, "2.3"),
    wi("4", "Was ist das Risiko beim Stem-Mastering?",
       [("a", "Man mischt eigentlich neu, und der Mix verliert seinen Zusammenhalt"), ("b", "Der Song wird zu leise"), ("c", "Es gibt keins")],
       "a", "Wer jede Gruppe einzeln bearbeitet, mischt im Grunde noch einmal. Dabei kann verloren gehen, was im Mix gut zusammenklang.",
       {"a": "4"}, "2.4"),
    wi("5", "Dein Song klingt in den Höhen matter als die Referenz. Was tust du?",
       [("a", "Erst gleich laut stellen, dann sanft mit dem EQ oben anheben und wieder vergleichen"),
        ("b", "Den Limiter stärker stellen"), ("c", "Mehr Hall")],
       "a", "Erst bei gleicher Lautheit hörst du, ob die Höhen wirklich fehlen. Dann hilft eine sanfte Anhebung mit dem EQ, die du gleich wieder mit der Referenz vergleichst.",
       {"a": "3–4"}, "2.5"),
    of("l1", "Welche drei Songs klingen am meisten so, wie du klingen willst?", {}, "2.L"),
    of("l2", "Soll einer deiner eigenen Songs als Klang-Referenz für alle anderen gelten? Wenn ja, welcher?", {}, "2.L"),
]))

B.append(("bass", "Bass und Frequenzen", [
    wi("1", "Warum hört man auf dem Handy-Lautsprecher den Sub-Bass kaum?",
       [("a", "Der Lautsprecher ist zu klein für sehr tiefe Töne"), ("b", "Handys schalten den Bass ab, um Strom zu sparen"), ("c", "Der Bass ist zu leise gemischt")],
       "a", "Ein so kleiner Lautsprecher kann kaum genug Luft bewegen, um sehr tiefe Töne abzustrahlen. Den Sub-Bass hört man deshalb erst mit Kopfhörern oder größeren Boxen.",
       {"a": "2"}, "3.1"),
    wi("2", "Wo liegt der Sub-Bass ungefähr?",
       [("a", "Unter etwa 60 Hz"), ("b", "Um 1 kHz"), ("c", "Über 10 kHz")],
       "a", "Als Sub-Bass gilt der tiefste hörbare Bereich, etwa 20 bis 60 Hz. Man spürt ihn oft mehr, als man ihn hört.",
       {"a": "2–3"}, "3.2"),
    wi("3", "Kick und Bass kämpfen um denselben Platz. Was hilft?",
       [("a", "Einer bekommt das ganz Tiefe, der andere macht dort per EQ Platz, oder Sidechain"), ("b", "Beide lauter machen"), ("c", "Mehr Hall auf den Bass")],
       "a", "Füllen beide denselben tiefen Bereich, verschwimmen sie. Teilt man den Bereich per EQ auf oder duckt den Bass per Sidechain kurz bei jedem Kick, bleiben beide klar.",
       {"a": "3–4"}, "3.3"),
    wi("4", "Warum mischt man den Bass meist in Mono?",
       [("a", "Ganz tiefe Töne kann man kaum orten, und Mono bleibt auf Club-Anlage und Handy stabil"), ("b", "Es spart Speicher"), ("c", "Es klingt breiter")],
       "a", "Sehr tiefe Töne kann das Ohr kaum einer Richtung zuordnen, Stereo bringt dort also wenig. In Mono klingt der Bass auf jeder Anlage gleich kräftig und löscht sich nicht teilweise aus.",
       {"a": "4"}, "3.4"),
    of("l1", "Womit hörst du beim Mischen ab: Kopfhörer (welche?), Handy-Lautsprecher, Box?", {}, "3.L"),
]))

B.append(("mixing", "Mixing und Effekte", [
    wi("1", "Deine Stimme klingt dumpf. Wo drehst du zuerst?",
       [("a", "Bei etwa 200–400 Hz etwas wegnehmen"), ("b", "Bei 10 kHz viel anheben"), ("c", "Mehr Hall")],
       "a", "Dumpf klingt eine Stimme meist durch zu viel Anteil in den unteren Mitten um 200–400 Hz. Dort etwas absenken macht sie klarer; viel Höhen anheben macht sie eher scharf.",
       {"a": "3", "b": "2"}, "4.1"),
    wi("2", "Was passiert, wenn der Release beim Kompressor viel zu lang ist?",
       [("a", "Er lässt zwischen den Silben nicht los, die Stimme klingt platt"), ("b", "Es zischt"), ("c", "Nichts")],
       "a", "Der Release bestimmt, wie schnell der Kompressor nach dem Absenken wieder loslässt. Ist er zu lang, bleibt die Stimme dauernd gedrückt und verliert ihre Lebendigkeit.",
       {"a": "3–4"}, "4.2"),
    wi("3", "Was ist ein Hall-Bus?",
       [("a", "Eine eigene Spur mit einem Hall, an die mehrere Spuren etwas schicken"), ("b", "Ein Hall direkt in jeder Spur"), ("c", "Ein Preset")],
       "a", "Auf einem Hall-Bus liegt ein einziger Hall auf einer eigenen Spur, und mehrere Spuren schicken unterschiedlich viel dorthin. Das klingt wie ein gemeinsamer Raum und spart Rechenleistung.",
       {"a": "3"}, "4.3"),
    wi("4", "Wofür ist die Vorverzögerung (Pre-Delay) beim Hall?",
       [("a", "Die Konsonanten bleiben klar, der Hall setzt kurz dahinter ein"), ("b", "Der Hall wird länger"), ("c", "Der Hall wird lauter")],
       "a", "Mit Pre-Delay beginnt der Hall erst einige Millisekunden nach dem Originalton. So bleiben Anfang und Konsonanten trocken und deutlich.",
       {"a": "4"}, "4.4"),
    wi("5", "Warum nimmt man auf dem Gesang oft zwei sanfte Kompressoren statt einem starken?",
       [("a", "Jeder macht wenig, das klingt natürlicher und pumpt weniger"), ("b", "Es wird lauter"), ("c", "Das Musikprogramm verlangt das")],
       "a", "Jeder Kompressor senkt nur ein paar dB ab, statt dass einer allein sehr viel macht. Weil keiner hart arbeiten muss, klingt es natürlicher und pumpt weniger.",
       {"a": "4–5"}, "4.5"),
    of("l1", "Welche Effekte nutzt du live an deinem Effektgerät für die Stimme (Hall, Doppeln, Harmonien, Tonhöhe)?", {}, "4.L"),
]))

B.append(("komposition", "Komposition, Arrangement, Stil", [
    wi("1", "Ein Bass spielt immer auf dem „und“ zwischen den Schlägen. Wie nennt man das?",
       [("a", "Offbeat-Bass"), ("b", "Viertel-Bass"), ("c", "Pad")],
       "a", "Töne auf dem „und“ zwischen den Zählzeiten liegen auf dem Offbeat. Ein Offbeat-Bass wechselt sich so mit der Kick ab, die auf den Schlägen liegt.",
       {"a": "2–3"}, "5.1"),
    wi("2", "Was ist ein Arpeggio?",
       [("a", "Die Töne eines Akkords nacheinander gespielt"), ("b", "Ein Akkord, alle Töne zugleich"), ("c", "Ein Effekt")],
       "a", "Bei einem Arpeggio erklingen die Töne eines Akkords einzeln nacheinander statt gleichzeitig. Ein Arpeggiator spielt das automatisch.",
       {"a": "2–3"}, "5.2"),
    wi("3", "Was macht man im Zwischenteil (Bridge) meist mit dem Arrangement?",
       [("a", "Ausdünnen, damit der letzte Refrain wieder groß wirkt"), ("b", "Alles noch voller machen"), ("c", "Genau wie im Refrain")],
       "a", "Die Bridge sorgt für Abwechslung. Wird sie ruhiger und leerer, wirkt der letzte Refrain danach umso größer.",
       {"a": "3–4"}, "5.3"),
    wi("4", "Ein Song steht in es-dorisch. Welcher Ton unterscheidet es-dorisch vom natürlichen es-Moll?",
       [("a", "Die große Sexte (hier C statt Ces)"), ("b", "Die kleine Terz"), ("c", "Die Septime")],
       "a", "Dorisch ist Moll mit großer Sexte. In es-Moll heißt die sechste Stufe Ces, in es-dorisch C; alle anderen Töne sind gleich.",
       {"a": "4–5"}, "5.4"),
    of("l1", "Spielst du deine Linien von Hand ein, setzt du sie Schritt für Schritt oder nutzt du den Arpeggiator?", {}, "5.L"),
    of("l2", "Kennst und magst du die Berliner Schule (elektronische Musik der 70er mit langen, wandernden Sequenzer-Linien)?", {}, "5.L"),
    of("l3", "Bleibt Slap House Teil deines Stils?", {}, "5.L"),
]))

B.append(("sounddesign", "Sounddesign", [
    wi("1", "Was macht die Resonanz am Filter?",
       [("a", "Sie hebt die Töne an der Filtergrenze hervor, der Klang „singt“ oder pfeift"), ("b", "Sie macht lauter"), ("c", "Sie macht Hall")],
       "a", "Die Resonanz verstärkt die Frequenzen genau an der Grenzfrequenz des Filters. Bei hohen Werten entsteht dort ein deutlicher Ton, der singt oder pfeift.",
       {"a": "3"}, "6.1"),
    wi("2", "Worin unterscheidet sich FM-Synthese von subtraktiver Synthese?",
       [("a", "FM: ein Oszillator verändert die Frequenz eines anderen, so entstehen Obertöne. Subtraktiv: eine obertonreiche Welle wird gefiltert"),
        ("b", "Kein Unterschied"), ("c", "FM ist ein digitaler Hall")],
       "a", "Bei FM moduliert ein Oszillator die Frequenz eines anderen, dadurch entstehen neue Obertöne. Subtraktiv startet man mit einer obertonreichen Welle und filtert Teile weg.",
       {"a": "4"}, "6.2"),
    wi("3", "Ein Pad nimmt der Stimme den Platz. Was änderst du am Klang?",
       [("a", "Hochpass und etwas weniger im Bereich 1–4 kHz"), ("b", "Lauter machen"), ("c", "Mehr Resonanz")],
       "a", "Ein Hochpass nimmt dem Pad unnötige Tiefen. Wird es zwischen 1 und 4 kHz etwas leiser, wo die Stimme verständlich klingt, hat der Gesang wieder Platz.",
       {"a": "4"}, "6.3"),
    se("4", "Kannst du den Bass eines Vorbild-Songs an deinem Synthesizer nachbauen?",
       [("a", "Ja, allein"), ("b", "Mit Hilfe"), ("c", "Noch nicht")],
       {"a": "4–5", "b": "3–4"}, "6.4"),
]))

B.append(("gesang", "Gesang", [
    se("1", "Wie fühlt sich der Ton Des4 (das Des direkt über dem mittleren C) beim Singen für dich an?",
       [("a", "Leicht"), ("b", "Okay"), ("c", "Schwer"), ("d", "Geht nicht")],
       {}, "7.1"),
    wi("2", "Was ist Atemstütze?",
       [("a", "Die Ausatmung gleichmäßig mit Bauch und Flanken führen, damit der Ton ruhig bleibt"), ("b", "Die Luft anhalten"), ("c", "Laut einatmen")],
       "a", "Bei der Stütze bremsen Bauch- und Flankenmuskeln die Ausatmung, sodass die Luft gleichmäßig fließt. So bleibt der Ton ruhig und trägt länger.",
       {"a": "3"}, "7.2"),
    se("3", "Merkst du, wann du von der Brust- in die Kopfstimme wechselst?",
       [("a", "Ja, genau"), ("b", "Manchmal"), ("c", "Nein"), ("d", "Ich weiß nicht, was das ist")],
       {"a": "3–4", "b": "2–3", "c": "1–2", "d": "1–2"}, "7.3"),
    se("4", "Wärmst du dich vor dem Singen ein?",
       [("a", "Immer"), ("b", "Manchmal"), ("c", "Nie")],
       {}, "7.4"),
    se("5", "Kannst du zu einer neuen Melodie spontan eine zweite Stimme singen?",
       [("a", "Ja"), ("b", "Mit Übung"), ("c", "Nein")],
       {"a": "4", "b": "3"}, "7.5"),
]))

B.append(("klavier", "Klavier und Noten", [
    wi("1", "Welcher Ton liegt im Bassschlüssel auf der zweiten Linie von unten?",
       [("a", "H"), ("b", "C"), ("c", "A")],
       "a", "Die Linien im Bassschlüssel heißen von unten nach oben G, H, D, F, A. Auf der zweiten Linie liegt also das H.",
       {"a": "2"}, "8.1"),
    wi("2", "Welche Töne hat der C-Dur-Dreiklang in der 1. Umkehrung, von unten nach oben?",
       [("a", "E-G-C"), ("b", "C-E-G"), ("c", "G-C-E")],
       "a", "In der 1. Umkehrung wandert der Grundton C nach oben, die Terz E liegt unten: E-G-C. C-E-G ist die Grundstellung, G-C-E die 2. Umkehrung.",
       {"a": "3", "b": "2", "c": "2–3"}, "8.2"),
    wi("3", "Welches Intervall ist C bis Fis?",
       [("a", "Tritonus (übermäßige Quarte)"), ("b", "Quinte"), ("c", "Terz")],
       "a", "Von C bis Fis sind es sechs Halbtöne, also drei Ganztöne. Das ist eine übermäßige Quarte, darum heißt sie auch Tritonus.",
       {"a": "3–4"}, "8.3"),
    se("4", "Spielst du Lieder eher nach Gehör oder nach Noten?",
       [("a", "Nach Gehör"), ("b", "Nach Noten"), ("c", "Beides")],
       {}, "8.4"),
    se("5", "Kannst du im Violinschlüssel eine einfache Melodie vom Blatt spielen?",
       [("a", "Ja"), ("b", "Langsam"), ("c", "Nein")],
       {"a": "4", "b": "3", "c": "1–2"}, "8.5"),
]))

B.append(("foto", "Fotografie und Bildbearbeitung", [
    wi("1", "Was zeigt das Histogramm?",
       [("a", "Wie viele Bildpunkte wie hell sind, links Schwarz, rechts Weiß"), ("b", "Die Farben"), ("c", "Die Schärfe")],
       "a", "Das Histogramm zählt, wie viele Bildpunkte auf jede Helligkeitsstufe fallen. Links liegen die dunklen, rechts die hellen Töne.",
       {"a": "3"}, "9.1"),
    wi("2", "Was bedeutet es, wenn das Histogramm rechts an den Rand stößt?",
       [("a", "Lichter brennen aus, dort ist keine Zeichnung mehr"), ("b", "Das Bild ist zu dunkel"), ("c", "Das Bild ist unscharf")],
       "a", "Stößt das Histogramm rechts an, sind viele Bildpunkte reines Weiß. In diesen Stellen sind keine Details mehr gespeichert, auch die Bearbeitung holt sie nicht zurück.",
       {"a": "3–4"}, "9.2"),
    wi("3", "Was macht Frequenztrennung?",
       [("a", "Grobe Formen und Farben getrennt von der feinen Struktur bearbeiten"), ("b", "Farben trennen"), ("c", "Rauschen entfernen")],
       "a", "Frequenztrennung teilt ein Bild in zwei Ebenen: eine mit groben Helligkeits- und Farbverläufen, eine mit der feinen Struktur. So kann man zum Beispiel Flecken glätten, ohne die Hautstruktur zu verlieren.",
       {"a": "4"}, "9.3"),
    of("4", "Mit welchen Apps bearbeitest du heute Fotos? Fotografierst du selbst, und was am liebsten?", {}, "9.4"),
]))

B.append(("rhetorik", "Rhetorik", [
    wi("1", "Was ist ein Strohmann-Argument?",
       [("a", "Man widerlegt eine verzerrte, schwächere Fassung der anderen Meinung"), ("b", "Ein besonders starkes Argument"), ("c", "Eine Quelle")],
       "a", "Beim Strohmann greift man nicht die echte Meinung an, sondern eine verzerrte, leichter angreifbare Fassung davon. Das wirkt wie ein Sieg, trifft aber den Punkt der anderen Seite nicht.",
       {"a": "2–3"}, "10.1"),
    wi("2", "Ethos, Pathos, Logos: Was ist Logos?",
       [("a", "Überzeugen durch Gründe und Belege"), ("b", "Überzeugen durch Gefühl"), ("c", "Überzeugen durch die Glaubwürdigkeit der Person")],
       "a", "Logos überzeugt mit Gründen und Belegen. Pathos wirkt über Gefühle, Ethos über die Glaubwürdigkeit der Person, die spricht.",
       {"a": "2–3"}, "10.2"),
    se("3", "Kannst du deine wichtigste These zu einem Thema in einem Satz mit weniger als 15 Wörtern sagen?",
       [("a", "Ja, sofort"), ("b", "Mit Nachdenken"), ("c", "Eher nicht")],
       {"a": "4", "b": "3"}, "10.3"),
    wi("4", "Was ist ein „Steelman“?",
       [("a", "Die stärkste Form der Gegenmeinung zuerst wiedergeben, bevor man widerspricht"), ("b", "Ein Angriff auf die Person"), ("c", "Ein Zitat")],
       "a", "Beim Steelman gibst du die Gegenmeinung in ihrer stärksten, fairsten Form wieder. Erst danach widersprichst du; das wirkt ehrlich und überzeugt mehr.",
       {"a": "4"}, "10.4"),
    se("5", "Sprichst du live eher kurz, oder holst du weit aus?",
       [("a", "Kurz"), ("b", "Je nachdem"), ("c", "Weit")],
       {}, "10.5"),
]))

B.append(("schlagfertigkeit", "Schlagfertigkeit", [
    se("1", "Wenn dich jemand im Gespräch angreift: Wann fällt dir die Antwort ein?",
       [("a", "Sofort"), ("b", "Manchmal sofort"), ("c", "Meist erst später")],
       {"a": "3–4", "b": "2–3", "c": "1–2"}, "11.1"),
    se("2", "Kennst du Techniken wie Gegenfrage, Umdeuten oder Übertreiben ins Absurde?",
       [("a", "Ja, und ich nutze sie"), ("b", "Kenne ich, nutze ich selten"), ("c", "Nein")],
       {"a": "3–4", "b": "2", "c": "1"}, "11.2"),
    of("3", "Mini-Übung: Jemand sagt „Du baust doch nur Spielzeug-Apps.“ Was antwortest du in 5 Sekunden?",
       {"kurz, mit Humor oder Umdeuten": "3–4", "lange Erklärung": "2", "keine Antwort": "1"}, "11.3"),
    se("4", "Möchtest du eine tägliche 5-Minuten-Übung für Schlagfertigkeit?",
       [("a", "Ja"), ("b", "Später"), ("c", "Nein")],
       {}, "11.4"),
]))

B.append(("rom", "Rom und Geschichte", [
    se("1", "Warst du schon in Rom?",
       [("a", "Ja"), ("b", "Nein"), ("c", "Noch nicht, möchte aber hin")],
       {}, "12.1"),
    wi("2", "Wann wurde Caesar ermordet?",
       [("a", "44 v. Chr."), ("b", "476 n. Chr."), ("c", "753 v. Chr.")],
       "a", "Caesar wurde an den Iden des März 44 v. Chr. im Senat erstochen. 753 v. Chr. ist das sagenhafte Gründungsjahr Roms, 476 n. Chr. das Ende Westroms.",
       {"a": "1–2"}, "12.2"),
    wi("3", "Wer war der erste römische Kaiser?",
       [("a", "Augustus"), ("b", "Caesar"), ("c", "Nero")],
       "a", "Augustus (vorher Octavian) wurde 27 v. Chr. der erste Kaiser. Caesar war Diktator, aber nie Kaiser; das Wort „Kaiser“ kommt allerdings von seinem Namen.",
       {"a": "2", "b": "1"}, "12.3"),
    wi("4", "Was unterscheidet die Republik von der Kaiserzeit?",
       [("a", "Republik: gewählte Ämter, Senat, zwei Konsuln. Kaiserzeit: ein Herrscher an der Spitze"), ("b", "Nichts"), ("c", "Die Republik hatte einen König")],
       "a", "In der Republik regierten jährlich gewählte Beamte mit dem Senat, an der Spitze zwei Konsuln. In der Kaiserzeit lag die eigentliche Macht bei einem Mann, auch wenn der Senat weiter bestand.",
       {"a": "3"}, "12.4"),
    wi("5", "Warum ging Westrom unter?",
       [("a", "Viele Ursachen zusammen, die Forschung streitet bis heute"), ("b", "Nur wegen der Germanen"), ("c", "Nur wegen Dekadenz")],
       "a", "Historiker nennen viele Ursachen zugleich, etwa Bürgerkriege, Geldnot, Druck an den Grenzen und eine geschwächte Verwaltung. Welche am meisten zählte, ist bis heute umstritten.",
       {"a": "4"}, "12.5"),
    of("l1", "Woher kommt der Name deiner Band?", {}, "12.L"),
]))

B.append(("religion", "Religion und Philosophie", [
    wi("1", "Was bedeutet die Angabe „32:13“ beim Koran?",
       [("a", "Sure 32, Vers 13"), ("b", "Seite 32, Zeile 13"), ("c", "Kapitel 13")],
       "a", "Die Zahl vor dem Doppelpunkt nennt die Sure, die Zahl danach den Vers. „32:13“ ist also Sure 32, Vers 13, unabhängig von der Seitenzahl einer Ausgabe.",
       {"a": "2"}, "13.1"),
    se("2", "Kannst du Arabisch so lesen, dass du einen Vers im Original verstehst?",
       [("a", "Gar nicht"), ("b", "Mit Hilfe"), ("c", "Gut")],
       {"a": "0–1", "b": "2–3", "c": "4"}, "13.2"),
    wi("3", "Was ist ein Zirkelschluss?",
       [("a", "Etwas wird mit sich selbst bewiesen"), ("b", "Ein Argument mit Bild"), ("c", "Ein Gegenbeispiel")],
       "a", "Beim Zirkelschluss steckt das, was bewiesen werden soll, schon in der Begründung. Beispiel: „Die Zeitung lügt nie, denn sie schreibt selbst, dass sie nie lügt.“",
       {"a": "3"}, "13.3"),
    wi("4", "Was meinte Nietzsche mit „Gott ist tot“?",
       [("a", "Der Glaube verliert in der modernen Welt seine tragende Kraft, und es fragt sich, was dann Werte begründet"),
        ("b", "Er meinte es wörtlich"), ("c", "Einen Aufruf zur Gewalt")],
       "a", "Nietzsche beschrieb damit, dass der Glaube an Gott in der modernen Welt seine prägende Kraft verliert. Seine Frage war, was danach Werte und Sinn begründen kann.",
       {"a": "3"}, "13.4"),
    wi("5", "Wie sahen Freud und Jung die Religion?",
       [("a", "Freud: nahe an Zwangshandlungen, eine Illusion. Jung: seelisch hilfreiche Symbole"),
        ("b", "Beide gleich positiv"), ("c", "Beide gleich negativ")],
       "a", "Freud verglich religiöse Rituale mit Zwangshandlungen und nannte Religion eine Illusion. Jung sah in religiösen Bildern Symbole, die der Seele Halt und Richtung geben können.",
       {"a": "4"}, "13.5"),
    of("l1", "Mit wem diskutierst du meistens über solche Themen: mit Freunden, im Livestream oder mit Fremden im Netz?", {}, "13.L"),
]))

B.append(("psychologie", "Psychologie", [
    wi("1", "Was zeigte das Asch-Experiment?",
       [("a", "Viele passen ihr Urteil der Gruppe an, auch wenn es offensichtlich falsch ist"), ("b", "Gehorsam gegenüber Autorität"), ("c", "Dass Menschen nie lügen")],
       "a", "Bei Asch sollten Menschen Linienlängen vergleichen, und viele schlossen sich einer offensichtlich falschen Gruppenmeinung an. Gehorsam gegenüber Autorität war dagegen das Thema von Milgram.",
       {"a": "2", "b": "1–2"}, "14.1"),
    wi("2", "Was ist der Bestätigungsfehler?",
       [("a", "Man sucht und glaubt eher, was die eigene Meinung stützt"), ("b", "Ein Gedächtnisfehler"), ("c", "Eine Krankheit")],
       "a", "Beim Bestätigungsfehler achtet man vor allem auf das, was zur eigenen Meinung passt, und übersieht Gegenbelege. Das passiert fast allen Menschen.",
       {"a": "2"}, "14.2"),
    wi("3", "Kann ein kurzer Test mit ein paar Fragen zuverlässig erkennen, ob jemand ein Psychopath ist?",
       [("a", "Nein"), ("b", "Ja")],
       "a", "Fachleute schätzen Psychopathie nur mit ausführlichen Gesprächen, Akten und langen Checklisten ein. Kurze Fragebögen aus dem Netz sind dafür nicht zuverlässig.",
       {"a": "3"}, "14.3"),
    wi("4", "Was ist kognitive Dissonanz?",
       [("a", "Die unangenehme Spannung, wenn Tun und Glauben nicht zusammenpassen; oft biegt man dann die Erklärung zurecht"),
        ("b", "Lampenfieber"), ("c", "Eine Störung")],
       "a", "Kognitive Dissonanz ist das unangenehme Gefühl, wenn eigenes Handeln und eigene Überzeugung nicht zusammenpassen. Um es loszuwerden, ändert man oft lieber die Begründung als das Verhalten.",
       {"a": "3–4"}, "14.4"),
]))

B.append(("krypto", "Krypto", [
    wi("1", "Was unterscheidet Bitcoin und Ethereum?",
       [("a", "Bitcoin ist vor allem digitales Geld; Ethereum ist eine Plattform für Programme mit der Währung Ether"),
        ("b", "Kein Unterschied"), ("c", "Ethereum ist eine Börse")],
       "a", "Bitcoin wurde als digitales Geld zum Bezahlen und Aufbewahren gebaut. Auf Ethereum laufen außerdem Programme (Smart Contracts); Ether ist die Währung dieser Plattform.",
       {"a": "2–3"}, "15.1"),
    wi("2", "Wer darf deine Wiederherstellungs-Wörter (Seed) sehen?",
       [("a", "Niemand, sie liegen nur offline"), ("b", "Der Support der Börse"), ("c", "Eine KI, die hilft")],
       "a", "Wer die Wiederherstellungs-Wörter kennt, kann über das ganze Guthaben verfügen. Kein Support und keine KI braucht sie je; wer danach fragt, will fast immer betrügen.",
       {"a": "3"}, "15.2"),
]))

B.append(("trading", "Chartanalyse und Trading", [
    wi("1", "Was zeigt eine Kerze im Tages-Chart?",
       [("a", "Eröffnung, Hoch, Tief und Schluss des Tages"), ("b", "Nur den Schlusskurs"), ("c", "Nur das Volumen")],
       "a", "Der Körper der Kerze reicht vom Eröffnungs- bis zum Schlusskurs, die Dochte zeigen Hoch und Tief des Tages. Die Farbe verrät, ob der Kurs gestiegen oder gefallen ist.",
       {"a": "2"}, "16.1"),
    wi("2", "Was ist eine Unterstützung?",
       [("a", "Ein Preisbereich, an dem der Kurs früher öfter nach oben abgeprallt ist"), ("b", "Ein Kursziel"), ("c", "Eine Gebühr")],
       "a", "An einer Unterstützung haben früher viele gekauft, deshalb drehte der Kurs dort mehrmals nach oben. Bricht sie, wird sie später oft zum Widerstand.",
       {"a": "2–3"}, "16.2"),
    wi("3", "Was ist ein Stop-Loss?",
       [("a", "Ein Auftrag, der automatisch verkauft, wenn der Kurs eine Grenze erreicht"), ("b", "Eine Gebühr"), ("c", "Ein Kursziel nach oben")],
       "a", "Ein Stop-Loss begrenzt den Verlust: Erreicht der Kurs die gesetzte Grenze, wird automatisch verkauft. Bei schnellen Kurssprüngen kann der Verkauf auch etwas tiefer ausgeführt werden.",
       {"a": "3"}, "16.3"),
    wi("4", "Ein RSI über 70 heißt …",
       [("a", "Der Kurs ist stark gestiegen, „heiß gelaufen“, fällt aber nicht sicher"), ("b", "Der Kurs fällt sicher bald"), ("c", "Es wird zu wenig gehandelt")],
       "a", "Über 70 gilt der RSI als „überkauft“: Der Kurs ist zuletzt schnell gestiegen. Das ist ein Warnzeichen, keine Vorhersage; in starken Aufwärtstrends bleibt der RSI oft lange über 70.",
       {"a": "3", "b": "2"}, "16.4"),
]))

B.append(("apps", "Apps bauen mit KI", [
    wi("1", "Was ist ein Zweig (Branch)?",
       [("a", "Eine Parallel-Fassung, in der man arbeitet, ohne die Hauptfassung zu stören"), ("b", "Eine Sicherung auf dem Handy"), ("c", "Ein Kurzlink")],
       "a", "Ein Branch ist eine Parallel-Fassung des Codes. Man probiert dort Änderungen aus und übernimmt sie erst in die Hauptfassung, wenn sie funktionieren.",
       {"a": "2–3"}, "17.1"),
    wi("2", "Was heißt „bleibt nur auf deinem Gerät“?",
       [("a", "Die Daten liegen nur im Browser auf diesem Gerät; löscht man die Website-Daten oder wechselt das Gerät, sind sie weg, wenn man sie nicht sichert"),
        ("b", "Die Daten liegen sicher in der Cloud"), ("c", "Die Daten sind fest in die App eingebaut und gehen nie verloren")],
       "a", "Solche Daten speichert nur der Browser auf diesem einen Gerät. Löschst du die Website-Daten oder nimmst ein anderes Gerät, sind sie weg, außer du hast sie vorher gesichert.",
       {"a": "3"}, "17.2"),
    wi("3", "Was ist der Unterschied zwischen einer Webseite und einer Online-Datenbank?",
       [("a", "Die Seite ist das, was man sieht; die Datenbank ist ein Speicher im Netz, den mehrere teilen"), ("b", "Kein Unterschied"), ("c", "Die Datenbank ist ein Kurzlink")],
       "a", "Die Seite ist die Oberfläche, die dein Browser anzeigt. Eine Online-Datenbank speichert Daten auf einem Server, sodass mehrere Geräte und Menschen dieselben Daten sehen.",
       {"a": "3"}, "17.3"),
    se("4", "Möchtest du lernen, ein bisschen Code zu lesen, oder lieber nur Ergebnisse sehen?",
       [("a", "Code lesen lernen"), ("b", "Nur Ergebnisse sehen")],
       {}, "17.4"),
]))

B.append(("kochen", "Kochen", [
    se("1", "Kochst du regelmäßig selbst?",
       [("a", "Fast täglich"), ("b", "Ein paar Mal pro Woche"), ("c", "Selten")],
       {"a": "3–4", "b": "3", "c": "1–2"}, "18.1"),
    of("2", "Was kannst du ohne Rezept kochen?",
       {"mehrere Gerichte": "4", "ein oder zwei": "3", "keins": "2"}, "18.2"),
    se("3", "Wie prüfst du, ob ein Rezept „echt“ ist?",
       [("a", "Zwei unabhängige Quellen, eine davon aus dem Land selbst"), ("b", "Eine Webseite reicht"), ("c", "Nach Gefühl")],
       {"a": "4"}, "18.3"),
    of("4", "Was macht dein Koshari besonders?", {}, "18.4"),
]))

B.append(("sprachen", "Sprachen", [
    se("1", "Wie gut ist dein Englisch?",
       [("a", "Im Alltag gut"), ("b", "Fließend, auch bei Sachtexten"), ("c", "Eher Grundlagen")],
       {"a": "3", "b": "4–5", "c": "2"}, "19.1"),
    se("2", "Wie gut ist dein Arabisch im Alltag?",
       [("a", "Muttersprache oder fließend"), ("b", "Gut"), ("c", "Grundlagen"), ("d", "Möchte ich nicht sagen")],
       {"a": "5", "b": "3–4", "c": "1–2"}, "19.2"),
    se("3", "Sprichst du Italienisch?",
       [("a", "Ja"), ("b", "Ein bisschen"), ("c", "Nein")],
       {"a": "3–4", "b": "1–2", "c": "0"}, "19.3"),
    se("4", "Übst du selbst noch Deutsch auf C2-Niveau, oder sind die C2-Übungen vor allem für andere gedacht?",
       [("a", "Ich übe selbst"), ("b", "Vor allem für andere"), ("c", "Beides")],
       {}, "19.4"),
]))


def bauen():
    n = len(B)
    hues = [round((12 + i * 360 / n)) % 360 for i in range(n)]
    out = {"stand": "2026-11-29", "bereiche": []}
    for (bid, name, fragen), hue in zip(B, hues):
        fl = []
        for f in fragen:
            fid = f"{bid}-{f['nr']}"
            q = {"id": fid, "art": f["art"], "text": f["text"]}
            if f["art"] == "wissen":
                opts = list(f["opts"])
                rng = random.Random("kompass:" + fid)
                rng.shuffle(opts)
                neu = {}
                optionen = []
                for i, (alt, txt) in enumerate(opts):
                    k = "abcdefg"[i]
                    neu[alt] = k
                    optionen.append({"k": k, "text": txt})
                neu["w"] = "w"
                optionen.append({"k": "w", "text": W})
                q["optionen"] = optionen
                q["richtig"] = neu[f["richtig"]]
                q["erklaerung"] = f["erkl"]
                q["stufen"] = {neu[k]: v for k, v in sorted(f["stufen"].items(), key=lambda kv: neu[kv[0]])}
            else:
                q["optionen"] = [{"k": k, "text": t} for k, t in f["opts"]]
                q["stufen"] = dict(f["stufen"])
            q["quelle_nr"] = f["quelle"]
            fl.append(q)
        out["bereiche"].append({"id": bid, "name": name, "farbe_hue": hue, "fragen": fl})
    return out


if __name__ == "__main__":
    data = bauen()
    with open(AUS, "w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=1)
        fh.write("\n")
    print("geschrieben:", AUS)
