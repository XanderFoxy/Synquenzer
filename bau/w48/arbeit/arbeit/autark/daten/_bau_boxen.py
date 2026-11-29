# Baut boxen.json aus _boxen_geraete.py + _boxen_geraete2.py + Einordnung. Aufruf: python3 -I _bau_boxen.py
import importlib.util, json, os, sys

HIER = os.path.dirname(os.path.abspath(__file__))


def lade(n):
    s = importlib.util.spec_from_file_location(n, os.path.join(HIER, n + ".py"))
    m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m.G


GER = lade("_boxen_geraete") + lade("_boxen_geraete2")

# Gebraucht: wo kein Beleg, Faustregel 55–75 % vom Neupreis (als Schätzung markiert)
for g in GER:
    if "gebraucht_ca_eur" not in g:
        p = g.get("preis_neu_ca_eur")
        if p:
            g["gebraucht_ca_eur"] = [round(p[0] * 0.55 / 10) * 10, round(p[1] * 0.75 / 10) * 10]
            g["gebraucht_hinweis"] = "Schätzung nach Faustregel (55–75 % vom Neupreis), keine Marktdaten"
        else:
            g["gebraucht_ca_eur"] = None
            g["gebraucht_hinweis"] = "keine Daten – Kleinanzeigen/Reverb ansehen"

GRUPPEN = [
    dict(id="klein_usb", titel="Klein & per USB-C ladbar", text="Unter 2,5 kg, laden an jeder Powerbank. Für Üben, Picknick, kleinen Kreis."),
    dict(id="strasse_batterie", titel="Straßenverstärker mit Batterien", text="Mikrofon- und Instrumenteneingänge, Effekte; laufen mit AA-Zellen statt Netzteil."),
    dict(id="akku_pa", titel="Akku-PA für Platz und Straßenzug", text="Eingebauter Akku, 100–120 dB Klasse, 6–10 kg."),
    dict(id="netz_studio", titel="Nur mit Netz / Studio", text="Kein Akku – unterwegs nur mit Powerstation."),
]

LAUT_RTINGS = [
    dict(id="soundboks_go", db=106.6), dict(id="bose_s1_pro_plus", db=105.3), dict(id="ue_hyperboom", db=98.3),
    dict(id="minirig4", db=93.5), dict(id="soundcore_boom2", db=90.9), dict(id="marshall_middleton2", db=86.9),
]

EINORDNUNG = dict(
    lautstaerke_lesen=dict(
        titel="So liest man die dB-Werte",
        punkte=[
            "Nur Werte mit gleicher Messart vergleichen: Die RTINGS-Werte sind untereinander vergleichbar, Datenblatt-Spitzenwerte (peak) liegen meist deutlich höher als Dauerwerte.",
            "+10 dB wirkt etwa doppelt so laut; +3 dB = doppelte Leistung (z. B. zwei gleiche Boxen).",
            "Im Freien fällt der Pegel je Abstandsverdopplung um ca. 6 dB (Punktquelle): 94 dB in 1 m → ca. 80 dB in 5 m → ca. 74 dB in 10 m (reine Rechnung).",
        ],
        rtings_rangliste=LAUT_RTINGS,
        quellen=["https://www.rtings.com/speaker/tests/sound/dynamics"],
    ),
    minirig_vs_iloud=dict(
        titel="Mini-Rig-Box gegen Mini-Studiomonitore",
        klang="Die Studiomonitore sind Stereo (2 Boxen) und auf neutralen Klang abgestimmt; die Mini-Rig-Box ist eine einzelne Mono-Box mit einem 70-mm-Treiber.",
        bass="Monitore reichen tiefer: 55 Hz (−3 dB, Standard) bzw. 50 Hz ±2 dB bis 42 Hz (Pro). Mini Rig 4: ab 60 Hz; mehr Bass nur mit Zusatz-Subwoofer (38–150 Hz).",
        lautstaerke="Ähnliche Klasse: Mini Rig 4 gemessen 93,5 dB (RTINGS), Monitor Pro 94 dB Dauer je Box laut Hersteller (anderes Verfahren). Ein Paar bringt rechnerisch ca. 3 dB mehr. Keine der beiden beschallt eine Straße.",
        unterwegs="Hier gewinnt die Mini-Rig-Box klar: Akku, USB-C, 0,6 kg. Beide Monitor-Modelle haben KEINEN Akku (Standard: externes Netzteil, Pro: 230-V-Netzkabel und kein Bluetooth).",
        fazit="Als Ersatz für die Monitore unterwegs taugt die Mini-Rig-Box zum Üben und für wenige Zuhörer. Zwei verkettete Boxen geben etwas mehr Pegel; für Tiefbass braucht es den Subwoofer – dann kostet es fast so viel wie eine Akku-PA.",
    ),
    minirig_vs_cubes=dict(
        titel="Mini-Rig-Box gegen die Straßenverstärker (Cubes)",
        eingaenge="Mini Rig: nur 3,5-mm-Klinke. Cubes: Mikrofon (XLR bei EX und MINI), Instrument/Gitarre, Line – man braucht kein Mischpult.",
        effekte="Mini Rig: keine. Cubes: Hall, Delay, Chorus, Verstärkerklänge; CUBE Street II zusätzlich Looper.",
        strom="Mini Rig: Li-Ion per USB-C. CUBE Street MINI: eingebauter NiMH-Akku per USB-C (5 V, 2 A). CUBE Street II/EX, MOBILE CUBE, MICRO CUBE GX: AA-Zellen – NiMH-AA kann man mit einem USB-Ladegerät aus der Powerbank nachladen und einen Ersatzsatz mitnehmen.",
        welcher_mini_cube="Mit „Mini-Cube“ ist wahrscheinlich der neue CUBE Street MINI gemeint (10 W, USB-C, XLR-Mic + Instrument + Bluetooth). Ältere kleine Modelle: MOBILE CUBE (5 W Stereo, AA) und MICRO CUBE GX (3-W-Gitarrenverstärker, eingestellt).",
        fazit="Wer singt oder ein Instrument direkt anschließt, ist mit einem Cube besser bedient. Wer schon Mischpult und Effektgerät hat, braucht nur eine Box mit Line-Eingang – dann zählt Lautstärke pro Kilo.",
    ),
    strassenzug=dict(
        titel="Was reicht für einen kleinen Straßenzug?",
        reicht=["mackie_thump_go", "jbl_eon_one_compact", "bose_s1_pro_plus", "soundboks_go", "roland_cube_street_ex"],
        reicht_aber=[dict(id="marshall_bromley750", warum="laut genug, aber 24 kg – nur mit Rollen/zu zweit"),
                     dict(id="yamaha_stagepas_1k_mk2", warum="sehr laut, aber kein Akku – nur mit Powerstation (230 V)")],
        knapp=["ue_hyperboom", "boss_cube_street2"],
        nicht=["minirig4", "minirig_sub4", "cube_street_mini", "marshall_middleton2", "soundcore_boom2", "soundcore_motion_x600",
               "soundcore_motion_boom_plus", "roland_mobile_cube", "roland_micro_cube_gx", "iloud_micro_monitor", "iloud_micro_monitor_pro"],
        text="Für Straße und Platz braucht es die 105–115-dB-Klasse (Akku-PA) oder den 50-W-CUBE Street EX. Mini-Boxen reichen für wenige Meter. Achtung: In vielen Städten sind Verstärker bei Straßenmusik ohnehin verboten (siehe Regeln).",
        hinweis="Für den CUBE Street EX gibt es keinen dB-Wert im Datenblatt; Einstufung nach Leistung (50 W, 2× 8 Zoll) und Bauzweck.",
    ),
    setup_effekt_mischpult_box=dict(
        titel="Effektgerät → Mischpult → Box: was passt?",
        regel="Die Box braucht einen Line-Eingang (6,3-mm-Klinke oder XLR). Effekte und Mikrofon macht dann das Mischpult.",
        empfehlungen=[
            dict(rang=1, id="jbl_eon_one_compact", warum="2 Kombi-Eingänge mit Phantomspeisung + Hi-Z + Aux, Effekte, 12 h Wechselakku, USB-Ladebuchsen; ersetzt notfalls das Mischpult."),
            dict(rang=2, id="mackie_thump_go", warum="Am günstigsten laut (115 dB Spitze, ca. 330–380 €), 2 Kombi-Eingänge, Wechselakku."),
            dict(rang=3, id="roland_cube_street_ex", warum="Stereo-Line-Eingang, 4 Kanäle, läuft mit AA-Zellen, für Straße gebaut; 7,4 kg."),
            dict(rang=4, id="bose_s1_pro_plus", warum="Leicht für die Lautstärke (6,5 kg, gemessen 105 dB), Funksender; teurer."),
            dict(rang="klein", id="cube_street_mini", warum="Budget/klein: lädt per USB, Line über 6,3 mm L/R – aber nur 10 W."),
            dict(rang="klein", id="minirig4", warum="Kleinste Lösung: Mischpult-Kopfhörer-/Line-Ausgang per Kabel 6,3 mm → 3,5 mm; Pegel am Pult niedrig beginnen."),
        ],
        kabel=["Mischpult Main Out (6,3 mm oder XLR) → Box Line In: symmetrisches Kabel gleicher Stecker", "zur Mini-Box: Kabel 6,3 mm Klinke → 3,5 mm Klinke (bzw. 2× 6,3 mm mono → 3,5 mm stereo)", "Soundboks Go: nur 3,5 mm – dafür ebenfalls 6,3 → 3,5 mm"],
    ),
    warum_teuer=dict(
        titel="Warum sind solche Boxen teuer?",
        hinweis="Allgemeine Einordnung, keine Kostenaufstellung eines Herstellers.",
        punkte=[
            "Akku: Zellen, Schutzelektronik und Transport-Prüfung kosten; Wechselakkus kommen extra (z. B. Ersatzakku ca. 159 $).",
            "Treiber: Neodym-Magnete, Hochtöner mit Druckkammer bei PA-Boxen.",
            "Klasse-D-Verstärker mit Klangprozessor und Begrenzer, damit nichts kaputt geht.",
            "Robustes, wetterfestes Gehäuse (IP-Schutz), Griffe, Gitter.",
            "Kleine Stückzahlen im Musikerbereich statt Millionen wie bei Wohnzimmer-Boxen; dazu Händlerspanne und Service.",
        ],
    ),
    wo_guenstig=dict(
        titel="Wo man sie günstiger bekommt",
        punkte=[
            dict(text="B-Ware/Retouren der Musikhändler (z. B. Retoure „sehr gut“, B-Stock) – volle Garantie.", quellen=["https://www.kirstein.de/en/Bargains-Accessories-Guitar-Bass/Roland-Cube-Street-EX-Battery-Powered-Stereo-Amplifier-Return-Condition-Very-Good.html", "https://www.thomann.co.uk/roland_cube_street_mini_b_stock.htm"]),
            dict(text="Generalüberholt direkt vom Hersteller.", quellen=["https://soundboks.com/products/soundboks-go-refurbished", "https://www.soundcore.com/eu/products/a3138011-f0"]),
            dict(text="Auslaufmodell, wenn der Nachfolger kommt (Soundboks Go → Mix seit März 2026).", quellen=["https://hifi.de/news/soundboks-mix-bald-im-handel-beliebter-festival-lautsprecher-wird-kompakter-265588"]),
            dict(text="Aktionen und Cashback: Black Friday (z. B. Monitore 198 € bis 30.11.2026), Hersteller-Cashback bis 13.01.2027, Prime Day.", quellen=["https://www.mydealz.de/deals/ik-multimedia-iloud-micro-aktive-zweiweg-monitore-limitierte-weisse-sonderserie-50w-rms-56-bit-dsp-tisch-o-monitorstanderaufstellung-2865449", "https://www.thomann.de/be/yamaha_stagepas_1k_mk2.htm"]),
            dict(text="Preisverlauf beobachten und Wecker stellen.", quellen=["https://geizhals.de", "https://www.billiger.de", "https://preisvergleich.heise.de"]),
            dict(text="Gebraucht (Kleinanzeigen, Reverb): Akkuzustand und Ladegerät prüfen, vor Ort laut anspielen.", quellen=["https://reverb.com"]),
        ],
    ),
    strassenmusik_regeln=dict(
        titel="Straßenmusik: vorher Regeln prüfen",
        text="Jede Stadt regelt das selbst. Häufig: Genehmigung, feste Zeiten, Standortwechsel – und oft Verbot von Verstärkern und Lautsprechern.",
        beispiele=[
            dict(ort="München", regel="Genehmigung für Fußgängerzone/Innenstadt, sichtbar tragen; Verstärker nicht genehmigungsfähig", quelle="https://stadt.muenchen.de/service/info/1063644/"),
            dict(ort="Berlin (Friedrichshain-Kreuzberg)", regel="verstärkte Straßenmusik nicht genehmigungsfähig; abgestellte Verstärker gelten als Sondernutzung", quelle="https://www.berlin.de/ba-friedrichshain-kreuzberg/politik-und-verwaltung/aemter/umwelt-und-naturschutzamt/verwaltung/artikel.1532755.php"),
            dict(ort="Nürnberg", regel="Verstärker und verstärkte Instrumente nicht erlaubt", quelle="https://www.nuernberg.de/imperia/md/liegenschaftsamt/dokumente/la_4/merkblattstrassenmusikdeutsch.pdf"),
            dict(ort="Augsburg", regel="Lautsprecher/Verstärker verboten, feste Spielzeiten", quelle="https://Augsburg.de/fileadmin/user_upload/buergerservice_rathaus/buergerservice/bittedanke/181112_Strassenmusiker_screen.pdf"),
            dict(ort="Konstanz", regel="nach spätestens 1 Stunde mindestens 150 m weiterziehen", quelle="https://konstanz.de/site/Konstanz/get/params_E466756442_Dattachment/137161/Flyer%20Stra%C3%9Fenmusik%20Deutsch.pdf"),
        ],
        tipp="Beim Ordnungsamt der eigenen Stadt nachfragen; Ratgeber:",
        ratgeber="https://www.bonedo.de/artikel/strassenmusik-was-muss-man-beachten/",
    ),
)

EHRLICH = [
    "Preise sind Richtwerte aus Händler- und Vergleichsseiten (Momentaufnahmen), keine Live-Preise.",
    "Gebrauchtpreise ohne Beleg sind als Schätzung markiert (Faustregel 55–75 % vom Neupreis).",
    "Datenblatt-dB (oft Spitze) und Messungen (RTINGS) sind verschiedene Verfahren – nur innerhalb einer Art vergleichen.",
    "Amazon-Links sind Suchen ohne Partner-Kennung; die genaue Artikelnummer wurde nicht geprüft.",
    "None/null heißt: nicht belegt – lieber leer als erfunden.",
]

PFLICHT = ["id", "gruppe", "name", "akku", "laden", "bluetooth", "eingaenge", "frequenzgang_hz", "max_spl_db",
           "leistung_w", "effekte_eingebaut", "gewicht_kg", "preis_neu_ca_eur", "gebraucht_ca_eur", "quellen", "sicherheit", "amazon_suche"]


def pruefe(d):
    fehler = []
    ids = [g["id"] for g in d["geraete"]]
    if len(ids) != len(set(ids)):
        fehler.append("doppelte id")
    gids = {x["id"] for x in d["gruppen"]}
    for g in d["geraete"]:
        for k in PFLICHT:
            if k not in g:
                fehler.append(f"{g['id']}: {k} fehlt")
        if g["gruppe"] not in gids:
            fehler.append(f"{g['id']}: gruppe unbekannt")
        if not g["quellen"] or not all(q.startswith("https://") for q in g["quellen"]):
            fehler.append(f"{g['id']}: quellen")
        if "tag=" in g["amazon_suche"] or not g["amazon_suche"].startswith("https://www.amazon.de/s?k="):
            fehler.append(f"{g['id']}: amazon")
        if "xander" in json.dumps(g, ensure_ascii=False).lower():
            fehler.append(f"{g['id']}: Name in Daten")
    e = d["einordnung"]
    sz = e["strassenzug"]
    eingeordnet = sz["reicht"] + sz["knapp"] + sz["nicht"] + [x["id"] for x in sz["reicht_aber"]]
    for i in eingeordnet:
        if i not in ids:
            fehler.append(f"einordnung strassenzug: {i} unbekannt")
    if sorted(eingeordnet) != sorted(ids):
        fehler.append("strassenzug: nicht jedes Gerät genau einmal eingeordnet: " + ", ".join(sorted(set(ids) ^ set(eingeordnet))))
    for r in e["setup_effekt_mischpult_box"]["empfehlungen"]:
        if r["id"] not in ids:
            fehler.append("empfehlung unbekannt " + r["id"])
    for r in e["lautstaerke_lesen"]["rtings_rangliste"]:
        if r["id"] not in ids:
            fehler.append("rtings unbekannt " + r["id"])
        g = next(x for x in d["geraete"] if x["id"] == r["id"])
        if g["max_spl_db"]["gemessen"] != r["db"]:
            fehler.append("rtings-Wert passt nicht " + r["id"])
    return fehler


DATEN = dict(
    stand="2026-11-29",
    thema="Tragbare Lautsprecher und Akku-Verstärker für Straßenmusik und kleine Auftritte",
    ehrlich=EHRLICH,
    gruppen=GRUPPEN,
    geraete=GER,
    einordnung=EINORDNUNG,
)

if __name__ == "__main__":
    f = pruefe(DATEN)
    if f:
        print("FEHLER:", *f, sep="\n "); sys.exit(1)
    ziel = os.path.join(HIER, "boxen.json")
    with open(ziel, "w", encoding="utf-8") as fh:
        json.dump(DATEN, fh, ensure_ascii=False, indent=1)
    print("ok", ziel, len(GER), "Geräte", os.path.getsize(ziel), "Bytes")
