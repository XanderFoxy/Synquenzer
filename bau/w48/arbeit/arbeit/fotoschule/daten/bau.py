import json, re, sys, os, unicodedata
os.chdir(os.path.dirname(os.path.abspath(__file__)))
kapitel = [
  {"id":"grundlagen","titel":"Grundlagen","kurz":"Sauber, ruhig, richtig belichtet"},
  {"id":"bildaufbau","titel":"Bildaufbau","kurz":"Wohin das Auge schaut"},
  {"id":"licht","titel":"Licht","kurz":"Mit Licht zeichnen"},
  {"id":"kamera","titel":"Kamera ausreizen","kurz":"Was die Handykamera kann – und wo sie trickst"},
  {"id":"genres","titel":"Motive","kurz":"Porträt bis Haustier"},
  {"id":"bearbeitung","titel":"Bearbeitung","kurz":"Feste Reihenfolge, klare Grenzen"},
  {"id":"ausruestung","titel":"Ausrüstung für wenig Geld","kurz":"Stativ, Auslöser, Licht"},
  {"id":"abschluss","titel":"Abschluss","kurz":"Auswählen und eigene Serie"}
]
BAUSTEINE = {
  "vergleich": {"beschreibung": "Zwei oder mehr gezeichnete Zustände, per Trennschieber, Wischen oder Umschalter verglichen (Opacity/transform).", "typen": ["vorher-nachher","wisch-vergleich","overlay-vergleich"]},
  "regler": {"beschreibung": "Gezeichnete Szene mit Reglern oder Schaltern; vorbereitete Ebenen blenden ein und aus, Warnmarkierungen an Grenzen.", "typen": ["regler-sim","zeit-regler","perspektiv-regler","skalier-spiel","farb-spiel","ebenen-spiel","checkliste-szene"]},
  "ziehen": {"beschreibung": "Elemente per Finger verschieben oder drehen, mit Einrasten und Rückmeldung.", "typen": ["raster-spiel","spiegel-spiel","aufstell-spiel","draufsicht-planer","aufbau-baukasten"]},
  "tippen": {"beschreibung": "Antippen oder Auswählen in gezeichneten Szenen, als Quiz, Fehlersuche oder Auswahl.", "typen": ["tipp-spiel","fehlersuche","licht-quiz","auswahl-spiel","winkel-wahl","material-wahl"]},
  "timing": {"beschreibung": "Bewegte Szene (nur transform) oder Countdown; Treffer im richtigen Moment bzw. ruhiges Halten.", "typen": ["timing-spiel","ruhig-halten"]},
  "zeichnen": {"beschreibung": "Mit dem Finger auf einer gezeichneten Szene malen: Linie nachziehen, Maske legen, Licht und Schatten auftragen.", "typen": ["linien-zeichnen","masken-spiel","mal-uebung"]},
  "sortieren": {"beschreibung": "Karten in die richtige Reihenfolge ziehen.", "typen": ["schritt-sortieren"]},
  "assistent": {"beschreibung": "Kurzer Frage-Antwort-Ablauf mit Empfehlung am Ende.", "typen": ["export-assistent"]}
}
BAU_VON = {t: b for b, v in BAUSTEINE.items() for t in v["typen"]}
lek = []
for i in range(1,8):
    lek += json.load(open(f'teile/teil{i}.json', encoding='utf-8'))
pflicht = ["id","kapitel","titel","ziel","erklaerung","so_gehts","profi_trick","typischer_fehler","uebung","interaktiv","geraete_hinweise","quellen"]
geprueft = set(l.strip() for l in open('urls_geprueft.txt') if l.strip())
kids = [k["id"] for k in kapitel]
fehler = []
ids = set()
marken = re.compile(r'\b(iPhone|iPad|Apple|Samsung|Galaxy|Google|Huawei|Xiaomi|Lightroom|Snapseed|Photoshop|Instagram|WhatsApp|TikTok|Facebook|ProRAW|Styropor|Tesa|Xander)\b', re.I)
reihen_kap = []
for n, L in enumerate(lek, 1):
    for f in pflicht:
        if f not in L or L[f] in ("", [], {}): fehler.append(f"{L.get('id')}: fehlt {f}")
    if L["id"] in ids: fehler.append(f"doppelte id {L['id']}")
    ids.add(L["id"])
    if L["kapitel"] not in kids: fehler.append(f"{L['id']}: unbekanntes kapitel")
    if not isinstance(L["so_gehts"], list) or len(L["so_gehts"]) < 3: fehler.append(f"{L['id']}: so_gehts < 3")
    if set(L["geraete_hinweise"]) != {"ios","android"}: fehler.append(f"{L['id']}: geraete_hinweise")
    if set(L["interaktiv"]) != {"typ","beschreibung"}: fehler.append(f"{L['id']}: interaktiv")
    t = L["interaktiv"]["typ"]
    if t not in BAU_VON: fehler.append(f"{L['id']}: typ ohne baustein {t}")
    else: L["interaktiv"] = {"typ": t, "baustein": BAU_VON[t], "beschreibung": L["interaktiv"]["beschreibung"]}
    for q in L["quellen"]:
        if q["url"] not in geprueft: fehler.append(f"{L['id']}: URL ungeprueft {q['url']}")
    text = json.dumps(L, ensure_ascii=False)
    m = marken.findall(text)
    if m: fehler.append(f"{L['id']}: Marken/Name {set(m)}")
    for ch in text:
        if unicodedata.category(ch) == 'So' or ord(ch) > 0x1F000: fehler.append(f"{L['id']}: Symbolzeichen {ch!r}"); break
    L["nr"] = n
    if not reihen_kap or reihen_kap[-1] != L["kapitel"]: reihen_kap.append(L["kapitel"])
if reihen_kap != kids: fehler.append(f"Kapitel-Reihenfolge {reihen_kap}")
# Felder in fester Reihenfolge
ordnung = ["id","nr","kapitel"] + pflicht[2:]
lek = [{k: L[k] for k in ordnung} for L in lek]
for k in kapitel:
    k["lektionen"] = [L["id"] for L in lek if L["kapitel"] == k["id"]]
out = {
  "format": "fotoschule-lektionen",
  "version": 1,
  "stand": "2026-11-29",
  "sprache": "de",
  "beschreibung": "Lektionen, wie man mit jedem Smartphone professionelle Fotos macht – ohne teure Technik, nur durch Können. Reihenfolge: Grundlagen, Bildaufbau, Licht, Kamera ausreizen, Motive, Bearbeitung, Ausrüstung, Abschluss.",
  "hinweise": {
    "texte": "Alle Texte sind eigene Formulierungen; keine Inhalte aus Büchern oder Kursen kopiert.",
    "geraete": "Menüs und Bezeichnungen unterscheiden sich je nach Gerät, Hersteller und Systemversion. Die Hinweise sind allgemein gehalten; Zahlen wie Belichtungswerte sind Richtwerte.",
    "quellen": "Alle Quellen-Links wurden am 29.11.2026 automatisch auf Erreichbarkeit und Seitentitel geprüft (Wikipedia). Hersteller-Handbücher waren aus der Prüfumgebung nicht erreichbar und stehen deshalb nur unten als allgemeiner, ungeprüfter Verweis.",
    "interaktiv": "Die Felder interaktiv sind Vorschläge für Übungen in der App: gezeichnete Szenen (SVG), Animationen nur mit transform und opacity, keine Foto-Uploads nötig.",
    "recht": "Die Lektion Straßenfotografie gibt nur einen allgemeinen Hinweis zum Recht am eigenen Bild, keine Rechtsberatung."
  },
  "hersteller_handbuecher_ungeprueft": [
    {"titel": "Benutzerhandbuch des Herstellers (iOS-Geräte)", "url": "https://support.apple.com/de-de/guide/iphone/welcome/ios"},
    {"titel": "Hilfe-Seiten für Android", "url": "https://support.google.com/android"}
  ],
  "kapitel": kapitel,
  "interaktiv_bausteine": BAUSTEINE,
  "lektionen": lek
}
if fehler:
    print("FEHLER:"); print("\n".join(fehler)); sys.exit(1)
json.dump(out, open('lektionen.json','w',encoding='utf-8'), ensure_ascii=False, indent=2)
print("OK", len(lek), "Lektionen,", len(kapitel), "Kapitel,", len(set(L["interaktiv"]["typ"] for L in lek)), "Uebungstypen in", len(BAUSTEINE), "Bausteinen")
unbenutzt = [t for t in BAU_VON if t not in set(L["interaktiv"]["typ"] for L in lek)]
print("unbenutzte Typen:", unbenutzt)
