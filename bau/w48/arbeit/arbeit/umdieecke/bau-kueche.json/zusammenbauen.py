import json, sys, re, os
B = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.path.dirname(B), "daten", "kueche.json")
kniffe = []
for i in range(1, 5):
    kniffe += json.load(open(os.path.join(B, f"teil{i}.json"), encoding="utf-8"))
UT = [
 ("kaffee", "Kaffee & Milchschaum", "Café-Getränke zu Hause – ohne teure Maschine."),
 ("getraenke", "Getränke", "Wasser, Eistee und schnell kalte Flaschen."),
 ("eis", "Eis ohne Maschine", "Cremiges Eis aus dem Gefrierfach – ganz ohne Rühren."),
 ("bruehe", "Brühe & Fond", "Kräftige Brühe ohne stundenlanges Köcheln."),
 ("saucen", "Saucen", "Emulsionen, die gelingen – und Soßen ohne Klumpen."),
 ("brot_pizza", "Brot & Pizza schnell", "Teig ohne Hefe, Brot und Pizza von gestern wie frisch."),
 ("suesses", "Tassenkuchen & Süßes", "Kuchen, Mousse und Kekse aus wenigen Zutaten."),
 ("geraete", "Airfryer, Mikrowelle & Herd", "Die Geräte schlauer nutzen – und Energie sparen."),
 ("cent", "Essen für Cent-Beträge", "Satt werden für wenige Cent pro Portion."),
 ("reste", "Reste retten", "Aus dem, was übrig ist, etwas Besseres machen."),
 ("frisch", "Länger frisch", "Richtig lagern, schneller reifen, weniger wegwerfen."),
 ("mythen", "Küchen-Mythen", "Was alle glauben – und was wirklich stimmt."),
 ("sicherheit", "Finger weg", "Gefährliche Abkürzungen: warum nicht – und was stattdessen."),
]
fehler = []
ids = set()
req = ["id","unterthema","titel","ziel","ueblicher_weg","kniff","schritte","warum","kosten","zeit","kaufen","grenzen","gefahr","sicherheitshinweis","mythos","bild","quellen","beleg","beste_wahl"]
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
    if k["gefahr"] == "finger_weg" and k["beste_wahl"]: fehler.append(f"{k['id']}: finger_weg als beste_wahl")
    if k["mythos"] and not k.get("was_stimmt"): fehler.append(f"{k['id']}: mythos ohne was_stimmt")
    if k["beleg"] not in ("geprüft","aus_wissen"): fehler.append(f"{k['id']}: beleg")
    if not k["quellen"]: fehler.append(f"{k['id']}: keine quellen")
    for q in k["quellen"]:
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
    txt = json.dumps(k, ensure_ascii=False)
    for ch in txt:
        if 0x1F300 <= ord(ch) <= 0x1FAFF or 0x2600 <= ord(ch) <= 0x27BF: fehler.append(f"{k['id']}: Emoji {ch!r}")
unterthemen = []
for uid, titel, beschr in UT:
    ks = [k["id"] for k in kniffe if k["unterthema"] == uid]
    bw = [k["id"] for k in kniffe if k["unterthema"] == uid and k["beste_wahl"]]
    if uid != "sicherheit" and len(bw) != 1: fehler.append(f"unterthema {uid}: beste_wahl {bw}")
    if uid == "sicherheit" and bw: fehler.append("sicherheit hat beste_wahl")
    unterthemen.append({"id": uid, "titel": titel, "beschreibung": beschr, "kniffe": ks, "beste_wahl": bw[0] if bw else None})
gepr = sum(1 for k in kniffe if k["beleg"] == "geprüft")
doc = {
 "bereich": "Küche und Getränke",
 "stand": "Nov 2026",
 "hinweis": "Preise sind Momentaufnahmen deutscher Händler (Stand Nov 2026) und schwanken je Laden und Region; geschätzte Werte sind im Feld kosten.hinweis als Schätzung markiert. beleg \"geprüft\" = Kernaussage mit Quelle abgeglichen; \"aus_wissen\" = allgemeines Fachwissen ohne eigene Quellenprüfung. beleg_hinweis nennt, welche Teile geschätzt sind. Die Texte sind eigene Formulierungen; Rezepte wurden nicht abgeschrieben. Bilder: nur Dateinamen von Wikimedia Commons mit Lizenz und Urheber – beim Einbinden Lizenz und Urheber nennen.",
 "felder": {"gefahr": ["keine","vorsicht","finger_weg"], "beleg": ["geprüft","aus_wissen"], "was_stimmt": "nur bei mythos=true", "beleg_hinweis": "optional", "zeit.hinweis": "optional"},
 "zaehlung": {"kniffe": len(kniffe), "geprueft": gepr, "aus_wissen": len(kniffe)-gepr, "vorsicht": sum(1 for k in kniffe if k["gefahr"]=="vorsicht"), "finger_weg": sum(1 for k in kniffe if k["gefahr"]=="finger_weg"), "mythen": sum(1 for k in kniffe if k["mythos"]), "mit_bild": sum(1 for k in kniffe if k["bild"])},
 "kniffe": kniffe,
 "unterthemen": unterthemen,
}
if fehler:
    print("FEHLER:"); print("\n".join(fehler)); sys.exit(1)
json.dump(doc, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("ok", OUT, doc["zaehlung"])
