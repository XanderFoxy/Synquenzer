# Daten zum SB2-Umbau Teil Ich/Wissen/Alltag/Gesundheit/Geld/Beziehungen. Nur lokal.
B = "20-bereiche/"
I = B + "ich/"
W = "30-wissen/"
G = B + "gesundheit-und-psyche/"
GA = B + "geld-und-amt/"
BZ = B + "beziehungen/"
AL = B + "alltag/"
AP = B + "apps/"
E = B + "entwicklung/"
M = B + "musik/"

DATEIEN = {}

# ---------------- ich/ ----------------
DATEIEN["ich/denkweise.md"] = dict(
    neu=I + "denkweise.md", title="Denkweise", type="notiz", bereich="ich",
    tags=["denkweise", "logik", "hinterfragen", "bilder", "umdenken"],
    summary="Wie er denkt: in Bildern, Abläufen und Vorbildern, in Mustern mit Ausnahmen, kritisch hinterfragend, vom Ziel her, "
            "groß und viel auf einmal, pragmatisch, musikalisch und um die Ecke (Abkürzungen, Zweckentfremden).",
    verwandt=[(I + "kommunikation.md", "wie er spricht und Antworten haben will"),
              (I + "mindset-und-reflexion.md", "Haltung und Selbstbild"),
              (I + "staerken-und-werte.md", None),
              (W + "religion-und-philosophie.md", "sein Hinterfragen am Beispiel Koran"),
              (W + "psychologie-menschenkenntnis.md", None)])

DATEIEN["ich/kommunikation.md"] = dict(
    neu=I + "kommunikation.md", title="Kommunikation", type="notiz", bereich="ich",
    tags=["kommunikation", "diktat", "kurz-und-knapp", "signale"],
    summary="Wie er schreibt (Diktat, lange Nachrichten, verhörte Wörter mit Deutung), wie er Antworten will (kurz, Ergebnis zuerst, "
            "Kurzlinks, Texte zum Kopieren), wie er prüft, was seine Signale bedeuten und wann Rückfragen passen.",
    verwandt=[(I + "wie-man-ihm-hilft.md", "feste Regeln"), (I + "arbeitsweise.md", "Kanäle und Ablauf"),
              (I + "denkweise.md", None), ("AGENTS.md", "Ton und Kürze für jede KI")])

DATEIEN["ich/arbeitsweise.md"] = dict(
    neu=I + "arbeitsweise.md", title="Arbeitsweise", type="notiz", bereich="ich",
    tags=["arbeitsweise", "iphone", "rhythmus", "lernen", "gestaltung"],
    summary="Wie er arbeitet: nur iPhone, lange Sitzungen bis in die Nacht, viele Aufträge per Diktat, schnell bauen und kurz prüfen, "
            "selbst am Gerät testen; Werkzeuge, Ablauf mit der KI, Sichern, wie er lernt und welche Gestaltung er festgelegt hat.",
    sonder=[("RE:## 7\\. Teilen und Verdienen\n.*\\Z",
             "## 7. Teilen und Verdienen\n"
             "Steht jetzt vollständig in {{L:" + AP + "ideen-und-geschaeft.md}}: Seiten in Facebook-Gruppen teilen, unauffälliger\n"
             "Spendenknopf bei Rom und Weltküche, Mehrwert zuerst, seine Frage nach den Regeln (Impressum) und die persönliche\n"
             "Rom-Route „so ähnlich wie bei TripAdvisor“ (29.11. 02:16, 02:23). **sicher**\n")],
    verwandt=[(I + "kommunikation.md", None), (I + "zusammenarbeit-mit-ki.md", None),
              (I + "wie-man-ihm-hilft.md", "Regeln B (Arbeiten)"), (AP + "ideen-und-geschaeft.md", "Teilen und Verdienen"),
              (M + "geraete.md", "seine Geräte")])

DATEIEN["ich/mindset-und-reflexion.md"] = dict(
    neu=I + "mindset-und-reflexion.md", title="Mindset und Reflexion", type="notiz", bereich="ich",
    tags=["mindset", "reflexion", "selbstbild", "zweifel", "anspruch"],
    summary="Seine Haltung: Macher mit Profi-Anspruch, ehrlich auch zu sich, sieht sich ohne Wertung, zweifelt offen und will "
            "verstehen; Reflexion zu Musikproduktion, Glauben, Moral, Lernen und ehrliche Lücken.",
    verwandt=[(G + "belastung-und-grenzen.md", "Zweifel und was ihn stresst (sensibel)"), (I + "denkweise.md", None),
              (I + "staerken-und-werte.md", None), (AP + "wie-ich-ticke.md", "seine App zur Selbstreflexion")])

DATEIEN["ich/staerken-und-werte.md"] = dict(
    neu=I + "staerken-und-werte.md", title="Stärken und Werte", type="notiz", bereich="ich",
    tags=["staerken", "werte", "interessen", "geschmack"],
    summary="Stärken (Ideen, genaues Hören und Sehen, Logik, Ausdauer, Produktchef), Werte (Ehrlichkeit, Belege, Fairness, "
            "Selbstbestimmung, Echtheit, kein Druck) und Interessen von Synth-Pop bis Bitcoin, mit Belegen.",
    verwandt=[(I + "denkweise.md", None), (I + "mindset-und-reflexion.md", None),
              (E + "kompetenz-landkarte.md", "Stufen je Gebiet"), (W + "_moc.md", "seine Wissensthemen")])

DATEIEN["ich/wie-man-ihm-hilft.md"] = dict(
    neu=I + "wie-man-ihm-hilft.md", title="Wie man ihm hilft", type="regeln", bereich="ich",
    tags=["regeln", "hilfe", "antworten", "privatsphaere"],
    summary="Die 10 wichtigsten Regeln und die Abschnitte A–G (Antworten, Arbeiten, Inhalte, wenn es ihm schlecht geht, Fragen an ihn, "
            "Privatsphäre, Pflege) mit Belegen; Langfassung zu AGENTS.md, bei Widerspruch gilt AGENTS.md.",
    kopf="Langfassung mit Belegen zu {{L:AGENTS.md}}. Bei Widerspruch gilt AGENTS.md (und der Fall kommt in `log.md`).",
    sonder=[
        ("Er hat offen über seine Belastung gesprochen (Einzelheiten nur in [aengste-und-grenzen.md](aengste-und-grenzen.md), Abschnitt 1).",
         "Er hat offen über seine Belastung gesprochen (Einzelheiten in {{L:" + G + "belastung-und-grenzen.md}}, Abschnitt 1, und\n"
         "{{L:" + G + "gesundheit-und-ruhe.md}}; beides sensibel)."),
        ("(`../wissen/`, `../musik/`, `../alltag/` oder hier im Ordner `ich/`)",
         "(Bereiche {{L:" + W + "_moc.md|Wissen}}, {{L:" + M + "_moc.md|Musik}}, {{L:" + AL + "_moc.md|Alltag}},\n"
         "  {{L:" + G + "_moc.md|Gesundheit und Psyche}}, {{L:" + GA + "_moc.md|Geld, Amt und Recht}} oder hier im Bereich Ich)"),
        ("  Akten- und Kundennummern, Namen von Dritten (Rollen statt Namen, z. B. „eine Freundin aus Ägypten“).",
         "  Akten- und Kundennummern, Namen von Dritten (Rollen statt Namen, z. B. „eine Freundin aus Ägypten“).\n"
         "- **F2a Gehört hinein** (seine Regel vom 29.11.: „Es soll ja mich widerspiegeln“): Gesundheit, Psyche und Geld, in seinen\n"
         "  eigenen Worten oder belegt, immer mit Datum, ohne erfundene Diagnosen. Gilt wie {{L:AGENTS.md}}, Abschnitt 10."),
        ("- **F4 Amtliches** (Bescheide, Termine, Gutachten) gehört nicht ins Zweite Gehirn, nur die Arbeitsregel „Überblick, Fristen, Texte zum\n  Kopieren“.",
         "- **F4 Amtliches** (geändert 29.11.): Was er selbst über seine Lage beim Amt gesagt hat, steht mit Datum in\n"
         "  {{L:" + GA + "amt-und-schriftverkehr.md}} (sensibel). Nie hinein: Inhalte von Bescheiden, Aktenzeichen, Kunden- und BG-Nummern,\n"
         "  Namen von Sachbearbeitern, Adressen. Bis 29.11. galt: Amtliches „gehört nicht ins Zweite Gehirn, nur die Arbeitsregel\n"
         "  ‚Überblick, Fristen, Texte zum Kopieren‘“."),
    ],
    verwandt=[("AGENTS.md", "Kurzfassung, verbindlich"), (I + "kommunikation.md", None), (I + "arbeitsweise.md", None),
              (G + "_moc.md", "Abschnitt D gehört dazu (sensibel)"), (E + "einstufungsfragen.md", "Abschnitt E")])

DATEIEN["zusammenarbeit-mit-ki.md"] = dict(
    neu=I + "zusammenarbeit-mit-ki.md", title="Zusammenarbeit mit KI", type="notiz", bereich="ich",
    tags=["ki", "zusammenarbeit", "lehren", "datenverlust"],
    summary="Was in der Arbeit mit KI gut lief (Pakete mit Prüfung, eigene Kanäle, viele Agenten, Messen statt Behaupten), was ihn "
            "frustriert hat (immer noch, ungefragte Änderungen, Datenverlust) und die festen Lehren daraus.",
    verwandt=[(I + "wie-man-ihm-hilft.md", "die Regeln, die daraus folgen"), (I + "kommunikation.md", "seine Signale"),
              (I + "arbeitsweise.md", None), (W + "technik-und-ki.md", "Apps mit KI bauen")])

# ---------------- 30-wissen/ ----------------
def wissen(name, title, tags, summary, verwandt, sonder=None):
    DATEIEN["wissen/" + name] = dict(neu=W + name, title=title, type="thema", bereich="wissen", tags=tags,
                                     summary=summary, verwandt=verwandt, sonder=sonder or [])

wissen("religion-und-philosophie.md", "Religion und Philosophie", ["religion", "koran", "religionskritik", "philosophie"],
       "Sein großes Wissensthema: den Koran kritisch prüfen (vergleichen statt glauben), seine Thesen und wie belegt sie sind, was ihm "
       "am 25.11. zu sicher gesagt wurde, Denker, offene Fragen, Lernschritte und Fragen zum Einordnen.",
       [(AP + "koran-faktencheck.md", "die öffentliche App"), (W + "psychologie-menschenkenntnis.md", None),
        (W + "rhetorik-und-schlagfertigkeit.md", None), (I + "denkweise.md", "Abschnitt 4: kritisch hinterfragen")])
wissen("psychologie-menschenkenntnis.md", "Psychologie und Menschenkenntnis", ["psychologie", "menschenkenntnis", "profiling", "forschung"],
       "Sein Interesse an Menschen und Mustern (Selbstbild ohne Wertung, Profiling für den Livestream, Massenpsychologie, Wunder und "
       "Nahtod, Atem und Vagus), was er kann, ehrliche Antworten nach Stand der Forschung, Lernschritte.",
       [(W + "religion-und-philosophie.md", None), (W + "rhetorik-und-schlagfertigkeit.md", None),
        (G + "gesundheit-und-ruhe.md", "Atem und Ruhe (sensibel)"), (AP + "wie-ich-ticke.md", None)])
wissen("rhetorik-und-schlagfertigkeit.md", "Rhetorik und Schlagfertigkeit", ["rhetorik", "schlagfertigkeit", "diskutieren", "livestream"],
       "Er will Rhetorik und Schlagfertigkeit lernen; er argumentiert schon stark mit Logik und Bildern, es fehlt eher die kurze Form "
       "(Kernsatz, Quelle parat). Anlässe, Stand, Lernschritte, Fragen.",
       [(W + "psychologie-menschenkenntnis.md", None), (W + "religion-und-philosophie.md", None), (W + "lesen.md", None),
        (I + "kommunikation.md", None)])
wissen("rom-und-antike.md", "Rom und Antike", ["rom", "antike", "geschichte", "reisen"],
       "Rom als Herzensthema (Band „One Day in Rome“), römische Geschichte spielerisch mit fundierten Eckdaten und Orten; daraus die "
       "App Rom. Was er weiß, ist offen: erst fragen, dann einordnen.",
       [(AP + "rom.md", "die App"), (W + "kochen-und-reisen.md", "Rom-Route"), (W + "rhetorik-und-schlagfertigkeit.md", None),
        (AP + "ideen-und-geschaeft.md", "Spendenknopf")])
wissen("fotografie-und-bild.md", "Fotografie und Bild", ["fotografie", "bildbearbeitung", "lightroom", "video"],
       "Sein genauer Blick für Bilder, Vorbild Calvin Hollywood, Lightroom-Techniken (Teilbereiche, Masken, Dodge & Burn, Schärfen), "
       "Profi-Ergebnis auf Knopfdruck ohne Bearbeitungs-Look; Stand, Fragen, Lernschritte.",
       [(AP + "bildwerk.md", "die App"), (E + "ziele.md", "Bild und Video als Nebenverdienst"), (I + "denkweise.md", None)])
wissen("kochen-und-reisen.md", "Kochen und Reisen", ["kochen", "nationalgerichte", "rezepte", "reisen"],
       "Von jedem Land das echte Nationalgericht mit Herkunft und Ur-Rezept, seine Lieblingsrezepte, Misstrauen gegen erfundene "
       "Rezepte; Reisen als Wissen und Planen (Rom-Route).",
       [(AP + "weltkueche.md", "die App"), (W + "rom-und-antike.md", None), (GA + "sparen-und-angebote.md", "Essen günstig (sensibel)")])
wissen("filme-und-serien.md", "Filme und Serien", ["filme", "serien", "sammlung", "achtziger"],
       "Er sammelt bei Apple TV und kauft gezielt im Angebot (3,99 € Film, 4,99 € Staffel); sein Geschmack (Komödie, Action, Sci-Fi, "
       "80er-Kult, kein Horror), Star Trek als Bild-Fundus, vollständige Reihen.",
       [(GA + "sparen-und-angebote.md", "Kaufregeln und Most Wanted (sensibel)"), (AP + "mein-vorteil.md", None),
        (M + "stil.md", "Musik-Alben und Geschmack")])
wissen("lesen.md", "Lesen", ["lesen", "buecher", "quellen", "leseliste"],
       "Bücher, die er zu einer aktuellen Frage sucht (Koran, Ehrlichkeit, religiöses Trauma), liest am iPhone, will die Quelle selbst "
       "lesen; was in seinen Apps angelegt ist, Leseliste je Frage.",
       [(W + "religion-und-philosophie.md", None), (W + "rhetorik-und-schlagfertigkeit.md", None), (M + "lernpfad.md", None)])
wissen("technik-und-ki.md", "Technik und KI", ["technik", "ki", "erfindungen", "iphone", "strom"],
       "Nur iPhone 12 Pro Max, er ist Produktchef statt Programmierer; Geräte und Strom, Apps mit KI bauen, Erfindungen und wer es "
       "wirklich war; Geld mit Seiten und Krypto nur kurz mit Links auf die Hauptdateien.",
       [(M + "geraete.md", None), (I + "zusammenarbeit-mit-ki.md", None), (AP + "erfinder-check.md", "Erfindungen"),
        (AP + "ideen-und-geschaeft.md", "Geld mit seinen Seiten"), (GA + "krypto-und-trading.md", "Krypto (sensibel)")],
       sonder=[("RE:## 4\\. Geld mit seinen Seiten\n.*?(?=\n## 5\\.)",
                "## 4. Geld mit seinen Seiten\n\n"
                "**Hauptdatei:** {{L:" + AP + "ideen-und-geschaeft.md}} (am 29.11. dorthin verschoben, dort vollständig). Kurz:\n"
                "- Rom und Weltküche in Facebook-Gruppen teilen, mit **unauffälligem Spendenknopf** (PayPal), Mehrwert zuerst (29.11. 02:16). **sicher**\n"
                "- Seine Frage, ob ein Spendenknopf **ohne Impressum** geht (29.11. 02:23): vermutlich nein (Impressumspflicht, § 5 DDG);\n"
                "  Einzelheiten und was vor dem Start zu klären ist, dort. **vermutlich**\n"
                "- Nebenverdienst mit „KI und Apps“ ist eines seiner Ziele ({{L:" + E + "ziele.md}}). **sicher**\n")])

# ---------------- Gesundheit und Psyche ----------------
NEU_BELASTUNG = """
### Ergänzt am 29.11. aus seinen Nachrichten (Regel „Es soll ja mich widerspiegeln“)
Nur seine Worte mit Datum, Dritte nur als Rolle. Vorgeschichte und Arzt: {{L:%sgesundheit-und-ruhe.md}}. Amt: {{L:%samt-und-schriftverkehr.md}}.
- **Scham und Rückzug:** „Ich war damals in der Tagesklinik und mein Vater hat mich irgendwie angeschwärzt beim Jobcenter und deswegen
  habe ich mich dann nicht mehr zu den Terminen getraut, weil mir das extrem unangenehm war.“ (23.11. 14:44) **sicher**
- **Warum er nicht zum Arzt geht:** „immer dann, wenn ich in der Konsequenz deswegen zum Arzt gehen musste, hat mir die Ärztin noch erzählt,
  dass ich ja meine Termine wahrnehmen müsste … Und deswegen, wegen diesen unangenehmen Situationen, gehe ich nicht mal mehr zum Arzt“
  (23.11. 14:44). **sicher**
- **Therapie:** „ich fühle auch nicht, dass das sinnvoll für mich wäre, das zu machen“ (23.11. 14:44). **sicher**
- **Psyche als Grund beim Amt:** Einen Termin sagte er ab mit den Worten, „ich kann das nicht aufgrund meiner Psyche“ (23.11. 14:37). **sicher**
- **Überforderung durch das Amt:** „weil mich das psychisch total überfordert und sie mich total in die Enge drängen“, „weil ich diesem
  Druck nicht standhalten kann“, „ich keine Kraft habe“ (23.11. 18:09). **sicher**
- **Mit seinen Worten zur Krankheit:** „auf der Basis von meiner Depression und Zwangsstörung, gar nicht die Kraft habe, das zu stemmen“
  (23.11. 18:09). **sicher**
- **Angst ums Geld:** „ich habe Angst, weil sie von einer Versäumnisfeststellung geredet haben, dass sie jetzt den nächsten Monat irgendwie
  kürzen“ (23.11. 14:37); die Schreiben des Amts bringen ihn „in existenzgefährdende Situationen“ (23.11. 18:09). **sicher**
- **Labil:** „Dafür bin ich zu labil, sage ich mal, um ständig das Haus zu verlassen“ (23.11. 14:44, steht oben schon kurz). **sicher**
- **Hilfe, die er erwägt:** Er fragte, ob der sozialpsychiatrische Dienst nur am Telefon oder per Mail helfen kann und ob er „die
  Kommunikation mit dem Jobcenter“ für ihn übernimmt (23.11. 18:19), und was „gegen deinen Willen nur bei akuter Gefahr“ bedeutet
  (23.11. 18:23). Er fühlt sich dazu „wahrscheinlich genötigt“, ihn einzuschalten (23.11. 18:09). **sicher**
""" % (G, GA)

DATEIEN["ich/aengste-und-grenzen.md"] = dict(
    neu=G + "belastung-und-grenzen.md", title="Belastung und Grenzen", type="notiz", bereich="gesundheit-und-psyche",
    h1="Belastung und Grenzen: Ängste, Zweifel, was ihn stresst und was hilft",
    tags=["psyche", "belastung", "stress", "zweifel", "grenzen"], sensibel=True,
    summary="Seine eigenen Worte zu psychischer Belastung (Depression und Zwangsstörung nach seinen Worten, Rückzug, Überforderung durch "
            "Druck und Amt), was ihn stresst, seine Zweifel, sachliche Grenzen und was ihm hilft; keine Diagnosen.",
    sonder=[("## 1. Was er selbst über seine Belastung gesagt hat (sehr privat)", "## 1. Was er selbst über seine Belastung gesagt hat"),
            ("RE:\n(?=## 2\\. Was ihn stresst)", NEU_BELASTUNG + "\n")],
    verwandt=[(G + "gesundheit-und-ruhe.md", "was ihm Ruhe gibt, Hilfe"), (I + "wie-man-ihm-hilft.md", "Abschnitt D"),
              (GA + "amt-und-schriftverkehr.md", "der Druck vom Amt"), (I + "mindset-und-reflexion.md", "Selbstzweifel"),
              (I + "kommunikation.md", None)])

NEU_GESUNDHEIT = """
### Ergänzt am 29.11. aus seinen Nachrichten (Regel „Es soll ja mich widerspiegeln“)
| Aussage | Beleg | Sicherheit |
|---|---|---|
| Er war Ende 2021 in einer Tagesklinik | „Ich war damals in der Tagesklinik“; „das war Ende 2021“ (23.11. 14:44) | sicher |
| Seitdem keine Behandlung; aus seiner Sicht hat sich nichts geändert | „wenn seit damals 2021 bei mir nichts passiert ist hinsichtlich Therapie oder irgendwelchen Psychiaterbesuchen oder sonst welchen Termin beim Arzt, dass sich in meinem Krankheitsbild nichts geändert hat“ (23.11. 14:44) | sicher (seine Sicht) |
| Aus der Tagesklinik gibt es ein ärztliches Schreiben; nach seinen Worten steht darin, dass er nicht arbeiten kann | „das von 2021, wo ich in der Tagesklinik war, das besagt klar und deutlich, dass ich nicht in der Lage bin zu arbeiten“ (23.11. 14:44). Den Streit darum mit dem Amt: {{L:%samt-und-schriftverkehr.md}} | sicher (seine Aussage), Inhalt hier nicht geprüft |
| Warum er nicht mehr zum Arzt geht | Die Ärztin mahnte die Amtstermine an; „wegen diesen unangenehmen Situationen, gehe ich nicht mal mehr zum Arzt“ (23.11. 14:44) | sicher |
| Er will nicht noch einmal in eine Tagesklinik gedrängt werden; Therapie fühlt sich für ihn gerade nicht sinnvoll an | „ich möchte deswegen nicht nochmal in die Tagesklinik gezwungen werden“; „ich fühle auch nicht, dass das sinnvoll für mich wäre“ (23.11. 14:44) | sicher |
| Kurze Krankschreibungen schafft er nicht | „ob die mir das nur für 2 Wochen gibt, weil das ist mir zu wenig … Ich brauche das dann schon für ein halbes Jahr oder für ein Jahr, damit ich wirklich Ruhe habe“ (23.11. 14:44) | sicher |
| Psyche und Kraft | „auf der Basis von meiner Depression und Zwangsstörung, gar nicht die Kraft habe, das zu stemmen“ (23.11. 18:09); mehr in {{L:%sbelastung-und-grenzen.md}} | sicher |
""" % (GA, G)

DATEIEN["alltag/gesundheit-und-ruhe.md"] = dict(
    neu=G + "gesundheit-und-ruhe.md", title="Gesundheit und Ruhe", type="notiz", bereich="gesundheit-und-psyche",
    tags=["gesundheit", "ruhe", "atem", "hilfe", "psyche"], sensibel=True,
    summary="Nur seine eigenen Aussagen zur Gesundheit (Depression und Zwangsstörung nach seinen Worten, Tagesklinik 2021, kein Arzt "
            "seitdem, Entscheidung über Hilfe bei ihm), was ihm Ruhe gibt, Atem-App mit Wissensstand, Hilfe-Nummern, Regeln für KIs.",
    sonder=[("RE:\n(?=## 2\\. Stress: was ihn belastet)", NEU_GESUNDHEIT + "\n")],
    verwandt=[(G + "belastung-und-grenzen.md", "Zitate, Stress, Zweifel"), (I + "wie-man-ihm-hilft.md", "Abschnitt D"),
              (AP + "atem.md", "die Ruhe-App"), (M + "lernpfad.md", "Atemstütze und Einsingen"),
              (GA + "amt-und-schriftverkehr.md", "Gutachten und Krankschreibung beim Amt")])

# ---------------- Geld, Amt und Recht ----------------
DATEIEN["alltag/krypto-und-trading.md"] = dict(
    neu=GA + "krypto-und-trading.md", title="Krypto und Trading", type="notiz", bereich="geld-und-amt",
    tags=["krypto", "bitcoin", "ethereum", "trading", "lernpfad"], sensibel=True,
    summary="Interesse an Bitcoin und Ethereum, Stand in seinen Worten (Chartanalyse teilweise, beim Trading noch nicht fit), Lernpfad "
            "in 5 Stufen, Risiken (auch Steuern und Sozialleistungen), Einstufungsfragen; nie Mengen, Beträge oder Kaufkurse.",
    sonder=[
        ("| Hat eigene Krypto-Angaben an die KI gegeben (vor dem 23.11.) und erwartet, dass sie genutzt werden | 28.11. 18:24 und 23:32 (Zitate oben) | sicher |",
         "| Hat eigene Krypto-Angaben an die KI gegeben (vor dem 23.11.) und erwartet, dass sie genutzt werden | 28.11. 18:24 und 23:32 (Zitate oben) | sicher |\n"
         "| Will, dass Mein Vorteil seine Werte fertig ausrechnet und die Summe zeigt, statt sie selbst einzutragen (die Werte selbst stehen nie hier) | „Das soll auf meiner Vorteilseite wirklich so schon angezeigt und ausgerechnet werden. Nicht erst für mich zum Eintragen.“ (28.11. 17:48) | sicher |"),
        ("- **Geld ist knapp** (siehe `lebensumstaende.md`).", "- **Geld ist knapp** (siehe {{L:" + GA + "geld-ueberblick.md}})."),
        ("   Gewinne. Im Zweifel vorher schriftlich klären.",
         "   Gewinne. Im Zweifel vorher schriftlich klären. Für ihn wichtig: Er bezieht Grundsicherung (23.11. 15:47, 16:32;\n"
         "   {{L:" + GA + "geld-ueberblick.md}})."),
    ],
    verwandt=[(GA + "geld-ueberblick.md", None), (AP + "mein-vorteil.md", "Krypto-Bereich auf seinem Gerät"),
              (W + "technik-und-ki.md", "Kurzfassung"), (E + "kompetenz-landkarte.md", "Stufen")])

DATEIEN["alltag/sparen-und-angebote.md"] = dict(
    neu=GA + "sparen-und-angebote.md", title="Sparen und Angebote", type="notiz", bereich="geld-und-amt",
    tags=["sparen", "angebote", "mein-vorteil", "preisgrenzen", "dazuverdienen"], sensibel=True,
    summary="Wonach er in Mein Vorteil sucht (Supermarkt, Essen, Filme 3,99 €, Staffeln 4,99 €, Technik gut und günstig), seine "
            "Spar-Regeln, was eine KI daraus macht, größere Kaufwünsche (neues iPhone, Strom für Geräte) und Dazuverdienen.",
    sonder=[("Das Geld ist knapp (siehe `lebensumstaende.md`)", "Das Geld ist knapp (siehe {{L:" + GA + "geld-ueberblick.md}})"),
            ("Ausführlich in `../ziele.md`. Hier nur, was mit Geld im Alltag zu tun hat.",
             "Ausführlich in {{L:" + E + "ziele.md}} und {{L:" + AP + "ideen-und-geschaeft.md}}. Hier nur, was mit Geld im Alltag zu tun hat.")],
    verwandt=[(AP + "mein-vorteil.md", "die App"), (GA + "geld-ueberblick.md", None), (AP + "ideen-und-geschaeft.md", "Dazuverdienen"),
              (W + "filme-und-serien.md", "Geschmack und Sammlung"), (M + "geraete.md", "Strom und Kabel")])

# ---------------- Alltag ----------------
DATEIEN["alltag/lebensumstaende.md"] = dict(
    neu=AL + "lebensumstaende.md", title="Lebensumstände", type="notiz", bereich="alltag",
    tags=["alltag", "wohnen", "digital", "tagesrhythmus"], sensibel=True,
    summary="Nur das Nötigste: lebt in Sachsen, arbeitet von zu Hause nur am iPhone, verlässt das Haus kaum, regelt alles digital und "
            "schriftlich, Tagesrhythmus; Behörden, Geld und Menschen stehen seit 29.11. in eigenen Bereichen.",
    kopf="Seit 29.11. (SB2) stehen Behördenkram, Geld und Menschen in eigenen Dateien: {{L:" + GA + "amt-und-schriftverkehr.md}},\n"
         "{{L:" + GA + "geld-ueberblick.md}}, {{L:" + BZ + "menschen-als-rollen.md}}. Hier bleiben Wohnen, Alltag und die Regeln für KIs.",
    sonder=[("RE:## 2\\. Behördenkram\n.*?(?=\n## 5\\.)",
             "## 2. Behördenkram\n"
             "Steht jetzt in {{L:" + GA + "amt-und-schriftverkehr.md}}: wie er damit umgeht, was ihm hilft und seit 29.11. auch, was er selbst\n"
             "über seine Lage beim Amt gesagt hat (mit Datum, ohne Nummern und Namen). **sicher**\n\n"
             "## 3. Geld (ohne Zahlen)\n"
             "Steht jetzt in {{L:" + GA + "geld-ueberblick.md}} (knapp, Kosten zuerst, Ordnung schaffen, Gläubiger, Grundsicherung).\n"
             "Sparen: {{L:" + GA + "sparen-und-angebote.md}}. Krypto: {{L:" + GA + "krypto-und-trading.md}}.\n\n"
             "## 4. Menschen um ihn (nur Rollen)\n"
             "Stehen jetzt in {{L:" + BZ + "menschen-als-rollen.md}}.\n"),
            ("RE:## 6\\. Offene Fragen an ihn.*?(?=\n## Pflege)",
             "## 6. Offene Fragen an ihn\n"
             "Die beiden Fragen zu Behörden und Fristen stehen jetzt in {{L:" + GA + "amt-und-schriftverkehr.md}} (Offene Fragen).\n")],
    verwandt=[(GA + "amt-und-schriftverkehr.md", None), (GA + "geld-ueberblick.md", None), (BZ + "menschen-als-rollen.md", None),
              (G + "gesundheit-und-ruhe.md", None), (I + "arbeitsweise.md", "Werkzeuge und Rhythmus")])
