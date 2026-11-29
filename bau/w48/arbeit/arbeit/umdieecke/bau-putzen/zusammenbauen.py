import json, sys, re, os
B = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.path.dirname(B), "daten", "putzen-physik.json")
kniffe = []
for i in range(1, 5):
    kniffe += json.load(open(os.path.join(B, f"teil{i}.json"), encoding="utf-8"))
grund = json.load(open(os.path.join(B, "grundprinzip.json"), encoding="utf-8"))
UT = [
 ("kalk", "Kalk lösen", "Wasserkocher, Kaffeemaschine, Duschkopf, Armaturen: kalt und mit Geduld statt mit Kraft."),
 ("herd_ofen", "Herd, Ofen & Mikrowelle", "Einweichen, Dampf und das richtige Werkzeug statt Schrubben."),
 ("toepfe", "Töpfe, Silber & Grill", "Angebranntes, Anlauffarben und Krusten mit Chemie und Wärme lösen."),
 ("bad", "Bad & Abfluss", "Fugen, Schimmel, Duschwand und Abfluss: Vorbeugen spart am meisten."),
 ("schall_magnet", "Schall & Magnete", "Ultraschall, tiefe Töne und Magnete: Physik, die putzt – und was nur Werbung ist."),
 ("kaelte_dampf", "Kälte & Dampf", "Einfrieren, schmelzen, dampfen: die Temperatur als Werkzeug."),
 ("sicherheit", "Finger weg", "Gefährliche Mischungen und Säure am falschen Ort: warum nicht – und was stattdessen."),
]
WICHTIGSTE = {"sicherheit": "p31"}
SIEHE_AUCH = [
 {"datei": "dasselbe-billiger.json", "id": "db01", "titel": "Zitronensäure statt Entkalker", "warum": "Preisvergleich zum Entkalken (hier p01–p04)."},
 {"datei": "nur-ein-geraet.json", "id": "n05", "titel": "Wasserkocher entkalken mit Zitronensäure – ohne Kochen", "warum": "Derselbe Kniff aus Geräte-Sicht (hier p01)."},
 {"datei": "dasselbe-billiger.json", "id": "db02", "titel": "Natron statt Backofenspray", "warum": "Preisvergleich zur Natronpaste (hier p08)."},
 {"datei": "nur-ein-geraet.json", "id": "n12", "titel": "Wasser aus der Mikrowelle – ohne Siedeverzug", "warum": "Ausführlich zum Siedeverzug (hier p10)."},
 {"datei": "zweckentfremden.json", "id": "z15", "titel": "Silber putzen mit Alufolie, Salz und Natron", "warum": "Derselbe Redox-Trick (hier p15)."},
 {"datei": "dasselbe-billiger.json", "id": "db30", "titel": "Natron und Essig zusammen?", "warum": "Dieselbe Neutralisation als Putzmittel-Mythos (hier p20)."},
 {"datei": "zweckentfremden.json", "id": "z17", "titel": "Mythos: Nasses Handy in den Reis", "warum": "Ergänzt den Lautsprecher-Ton (hier p23)."},
 {"datei": "weihnachten.json", "id": "w-wachsfleck-buegeleisen", "titel": "Wachsfleck weg mit Bügeleisen und Küchenpapier", "warum": "Derselbe Wachs-Kniff zur Kerzenzeit (hier p27)."},
 {"datei": "dasselbe-billiger.json", "id": "db07", "titel": "Zwei Reiniger mischen für mehr Kraft", "warum": "Dieselbe Chlorgas-Warnung (hier p31)."},
 {"datei": "experimente.json", "id": "fw06", "titel": "Finger weg: Gas aus Abflussreiniger und Alufolie", "warum": "Warum Rohrreiniger mit Aluminium gefährlich reagiert (hier p33)."},
]
SINNER = {"chemie", "temperatur", "mechanik", "zeit"}
fehler = []
ids = set()
req = ["id","unterthema","titel","ziel","ueblicher_weg","kniff","schritte","warum","kosten","zeit","kaufen","grenzen","gefahr","sicherheitshinweis","mythos","bild","quellen","beleg","beste_wahl","sinner"]
ut_ids = [u[0] for u in UT]
for k in kniffe:
    for r in req:
        if r not in k: fehler.append(f"{k.get('id')}: fehlt {r}")
    if k["id"] in ids: fehler.append(f"doppelte id {k['id']}")
    ids.add(k["id"])
    if k["unterthema"] not in ut_ids: fehler.append(f"{k['id']}: unbekanntes unterthema")
    if k["gefahr"] not in ("keine","vorsicht","finger_weg"): fehler.append(f"{k['id']}: gefahr")
    if k["gefahr"] in ("vorsicht","finger_weg") and not k.get("sicherheitshinweis"): fehler.append(f"{k['id']}: sicherheitshinweis fehlt")
    if k["gefahr"] == "finger_weg" and k["schritte"]: fehler.append(f"{k['id']}: finger_weg mit Schritten")
    if k["gefahr"] == "finger_weg" and not k.get("sichere_alternative"): fehler.append(f"{k['id']}: finger_weg ohne sichere_alternative")
    if k["gefahr"] != "finger_weg" and "sichere_alternative" in k: fehler.append(f"{k['id']}: sichere_alternative ohne finger_weg")
    if k["gefahr"] == "finger_weg" and k["beste_wahl"]: fehler.append(f"{k['id']}: finger_weg als beste_wahl")
    if k["gefahr"] != "finger_weg" and not k["schritte"]: fehler.append(f"{k['id']}: keine schritte")
    if k["mythos"] and not k.get("was_stimmt"): fehler.append(f"{k['id']}: mythos ohne was_stimmt")
    if not k["mythos"] and "was_stimmt" in k: fehler.append(f"{k['id']}: was_stimmt ohne mythos")
    if k["beleg"] not in ("geprüft","aus_wissen"): fehler.append(f"{k['id']}: beleg")
    if not set(k["sinner"]) <= SINNER: fehler.append(f"{k['id']}: sinner {k['sinner']}")
    if k["unterthema"] != "sicherheit" and not k["sinner"]: fehler.append(f"{k['id']}: sinner leer")
    if not k["quellen"]: fehler.append(f"{k['id']}: keine quellen")
    for q in k["quellen"]:
        if set(q) != {"titel","url"}: fehler.append(f"{k['id']}: quellen-felder")
        if not q["url"].startswith("https://"): fehler.append(f"{k['id']}: url {q['url']}")
    for c in k["kaufen"]:
        if set(c) != {"was","wo","link"}: fehler.append(f"{k['id']}: kaufen-felder")
        if re.search(r"[?&](tag|ref|aff|affiliate|partner)=", c["link"]): fehler.append(f"{k['id']}: affiliate? {c['link']}")
    if k["bild"] is not None and set(k["bild"]) != {"commons_datei","lizenz","urheber"}: fehler.append(f"{k['id']}: bild-felder")
    for f in ("ueblich_eur","kniff_eur"):
        v = k["kosten"].get(f)
        if v is not None and not isinstance(v,(int,float)): fehler.append(f"{k['id']}: kosten {f}")
    for f in ("ueblich_min","kniff_min"):
        v = k["zeit"].get(f)
        if v is not None and not isinstance(v,(int,float)): fehler.append(f"{k['id']}: zeit {f}")
    # Oberflächentexte markenfrei (Marken nur in Quellen-URLs/Titeln erlaubt)
    ober = json.dumps({x: k[x] for x in k if x not in ("quellen","kaufen")}, ensure_ascii=False)
    for marke in ("Bosch","Neff","Miele","Kärcher","Apple","iPhone","Samsung","Henkel","Calgon","Somat","Finish","Domestos","Cillit","Frosch","dm ","Rossmann","Lidl","Aldi","Amazon","WD-40","Ceran"):
        if marke in ober: fehler.append(f"{k['id']}: Marke im Text: {marke}")
    txt = json.dumps(k, ensure_ascii=False)
    for ch in txt:
        if 0x1F300 <= ord(ch) <= 0x1FAFF or 0x2600 <= ord(ch) <= 0x27BF: fehler.append(f"{k['id']}: Emoji {ch!r}")
for f in grund["faktoren"]:
    for b in f["beispiele"]:
        if b not in ids: fehler.append(f"grundprinzip {f['id']}: unbekanntes Beispiel {b}")
gober = json.dumps({x: grund[x] for x in grund if x != "quellen"}, ensure_ascii=False)
for marke in ("Henkel","Miele","Kärcher","Persil","Ceran"):
    if marke in gober: fehler.append(f"grundprinzip: Marke {marke}")
# Querverweise prüfen
D = os.path.join(os.path.dirname(B), "daten")
for s in SIEHE_AUCH:
    p = os.path.join(D, s["datei"])
    if not os.path.exists(p): fehler.append(f"siehe_auch: Datei fehlt {s['datei']}"); continue
    dd = json.load(open(p, encoding="utf-8"))
    tt = {k["id"]: k["titel"] for k in dd.get("kniffe", [])}
    if s["id"] not in tt: fehler.append(f"siehe_auch: id fehlt {s['datei']}:{s['id']}")
    elif tt[s["id"]] != s["titel"]: fehler.append(f"siehe_auch: Titel weicht ab {s['id']}: {tt[s['id']]}")
unterthemen = []
for uid, titel, beschr in UT:
    ks = [k["id"] for k in kniffe if k["unterthema"] == uid]
    bw = [k["id"] for k in kniffe if k["unterthema"] == uid and k["beste_wahl"]]
    if not ks: fehler.append(f"unterthema {uid} leer")
    if uid != "sicherheit" and len(bw) != 1: fehler.append(f"unterthema {uid}: beste_wahl {bw}")
    if uid == "sicherheit" and bw: fehler.append("sicherheit hat beste_wahl")
    u = {"id": uid, "titel": titel, "beschreibung": beschr, "kniffe": ks, "beste_wahl": bw[0] if bw else None}
    if uid in WICHTIGSTE: u["wichtigste"] = WICHTIGSTE[uid]
    unterthemen.append(u)
gepr = sum(1 for k in kniffe if k["beleg"] == "geprüft")
hebel = {s: sum(1 for k in kniffe if s in k["sinner"]) for s in ("chemie","temperatur","mechanik","zeit")}
doc = {
 "bereich": "Sauber mit Köpfchen",
 "stand": "Nov 2026",
 "hinweis": "Putzen mit Physik und Chemie statt mit Muskelkraft. Grundidee ist der Sinnersche Kreis (Feld grundprinzip): Chemie, Temperatur, Mechanik und Zeit ersetzen einander – wer vorwärmt, einweicht oder das passende Mittel nimmt, muss weniger schrubben. Jeder Kniff nennt im Feld sinner, welche Hebel er hochdreht. Preise sind Momentaufnahmen deutscher Händler (Stand Nov 2026); Schätzungen sind in kosten.hinweis markiert, null = nicht erhoben oder nicht sinnvoll. beleg „geprüft“ = Kernaussage mit Quelle abgeglichen (überwiegend über Suchauszüge, einzelne Seiten waren aus der Recherche-Umgebung nicht abrufbar); „aus_wissen“ = allgemeines Fachwissen ohne eigene Quellenprüfung; beleg_hinweis nennt geschätzte oder unsichere Teile. Was nicht belegt ist, steht offen da (z. B. Ultraschall-Waschgeräte, Magnet-Kalkschutz). Eigene Texte, Quellen verlinkt, keine Affiliate-Links. Titel und Oberflächentexte sind markenfrei; Marken stehen höchstens in Quellentiteln und Links. Die Anleitung des eigenen Geräts geht jedem Kniff vor. Bilder: bild = null, die App zeichnet eigene Illustrationen.",
 "felder": {
  "gefahr": ["keine", "vorsicht", "finger_weg"],
  "beleg": ["geprüft", "aus_wissen"],
  "sinner": "Liste der Hebel aus [chemie, temperatur, mechanik, zeit], die der Kniff nutzt; in der Finger-weg-Liste leer",
  "was_stimmt": "nur bei mythos=true",
  "sichere_alternative": "nur bei gefahr=finger_weg (dann schritte leer)",
  "beleg_hinweis": "optional",
  "zeit": "ueblich_min / kniff_min grob geschätzt in Minuten; zeit.hinweis sagt, ob Wartezeit enthalten ist; null = nicht sinnvoll",
  "kosten": "ueblich_eur / kniff_eur pro Anwendung laut kosten.hinweis; null = nicht erhoben oder nicht sinnvoll",
  "unterthemen.beste_wahl": "pro Unterthema der Kniff mit dem größten Nutzen für die meisten; in der Finger-weg-Liste null, dort nennt unterthemen.wichtigste die wichtigste Warnung",
  "grundprinzip.faktoren.beispiele": "ids von Kniffen, die diesen Hebel besonders gut zeigen"
 },
 "zaehlung": {"kniffe": len(kniffe), "geprueft": gepr, "aus_wissen": len(kniffe)-gepr, "keine": sum(1 for k in kniffe if k["gefahr"]=="keine"), "vorsicht": sum(1 for k in kniffe if k["gefahr"]=="vorsicht"), "finger_weg": sum(1 for k in kniffe if k["gefahr"]=="finger_weg"), "mythen": sum(1 for k in kniffe if k["mythos"]), "mit_bild": sum(1 for k in kniffe if k["bild"]), "hebel": hebel},
 "grundprinzip": grund,
 "siehe_auch": SIEHE_AUCH,
 "kniffe": kniffe,
 "unterthemen": unterthemen,
}
if fehler:
    print("FEHLER:"); print("\n".join(fehler)); sys.exit(1)
json.dump(doc, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ok", OUT, json.dumps(doc["zaehlung"], ensure_ascii=False))
