import json, glob, os, sys, re
from collections import Counter
H = os.path.dirname(os.path.abspath(__file__))
B = os.path.join(H, "bau-dasselbe-billiger.json")
kniffe, unter = [], []
for f in sorted(glob.glob(B + "/b*.json")):
    d = json.load(open(f))
    u = dict(d["unterthema"]); u["kniffe"] = [k["id"] for k in d["kniffe"]]
    bw = [k["id"] for k in d["kniffe"] if k["beste_wahl"]]
    assert len(bw) == 1, (f, bw); u["beste_wahl"] = bw[0]
    unter.append(u); kniffe += d["kniffe"]
fehler = []
ids = [k["id"] for k in kniffe]
if len(ids) != len(set(ids)): fehler.append("doppelte ids")
PFL = ["id","unterthema","titel","ziel","ueblicher_weg","kniff","schritte","warum","kosten","zeit","kaufen","grenzen","gefahr","sicherheitshinweis","mythos","bild","quellen","beleg","beste_wahl"]
uids = {u["id"] for u in unter}
for k in kniffe:
    for p in PFL:
        if p not in k: fehler.append(f"{k['id']}: fehlt {p}")
    if k["unterthema"] not in uids: fehler.append(k["id"]+" unterthema")
    if k["gefahr"] not in ("keine","vorsicht","finger_weg"): fehler.append(k["id"]+" gefahr")
    if k["gefahr"] in ("vorsicht","finger_weg") and not (k["sicherheitshinweis"] or "").strip(): fehler.append(k["id"]+" sicherheitshinweis fehlt")
    if k["gefahr"] == "finger_weg" and (k["schritte"] or not k.get("sichere_alternative")): fehler.append(k["id"]+" finger_weg mit Schritten/ohne Alternative")
    if k["gefahr"] != "finger_weg" and not k["schritte"]: fehler.append(k["id"]+" ohne Schritte")
    if k["mythos"] and not k.get("was_stimmt"): fehler.append(k["id"]+" mythos ohne was_stimmt")
    if not k["mythos"] and k.get("was_stimmt"): fehler.append(k["id"]+" was_stimmt ohne mythos")
    if k["beleg"] not in ("geprüft","aus_wissen"): fehler.append(k["id"]+" beleg")
    if set(k["kosten"]) != {"ueblich_eur","kniff_eur","hinweis"}: fehler.append(k["id"]+" kosten-keys")
    for c in ("ueblich_eur","kniff_eur"):
        v = k["kosten"][c]
        if v is not None and not isinstance(v,(int,float)): fehler.append(k["id"]+" kosten typ")
    if set(k["zeit"]) != {"ueblich_min","kniff_min"}: fehler.append(k["id"]+" zeit-keys")
    if not k["quellen"]: fehler.append(k["id"]+" ohne quellen")
    for q in k["quellen"]:
        if set(q) != {"titel","url"} or not q["url"].startswith("https://"): fehler.append(k["id"]+" quelle "+q.get("url",""))
    for c in k["kaufen"]:
        if set(c) != {"was","wo","link"} or not c["link"].startswith("https://"): fehler.append(k["id"]+" kaufen")
        if re.search(r"[?&](tag|ref|affid|aff)=", c["link"]): fehler.append(k["id"]+" affiliate?")
    if k["bild"] is not None and set(k["bild"]) != {"commons_datei","lizenz","urheber"}: fehler.append(k["id"]+" bild")
    if len(k["titel"]) > 60: fehler.append(k["id"]+" titel lang")
    if not isinstance(k["beste_wahl"], bool) or not isinstance(k["mythos"], bool): fehler.append(k["id"]+" bool")
if fehler: print("FEHLER:", *fehler, sep="\n  "); sys.exit(1)
g = sum(k["beleg"] == "geprüft" for k in kniffe)
gz = Counter(k["gefahr"] for k in kniffe)
out = {
 "bereich": "Das ist dasselbe, nur billiger",
 "stand": "Nov 2026",
 "hinweis": "Grundstoff statt Markenprodukt: Für jedes Ziel der günstigere Weg zum selben Ergebnis – mit Erklärung, warum er dasselbe leistet, und ehrlichen Grenzen. Preise sind Momentaufnahmen deutscher Händler (Stand Nov 2026, teils österreichische Händlerseiten als Richtwert), in kosten.hinweis mit Einheit und Herkunft; Rechenbeispiele sind als solche markiert. beleg „geprüft“ = Kernaussage mit Quelle abgeglichen; beleg_hinweis nennt Teile, die nur aus allgemeinem Fachwissen stammen. Arznei-Kniffe sind allgemeine Information, kein medizinischer Rat. Keine Affiliate-Links, eigene Texte, Quellen verlinkt. Titel und Oberflächentexte sind markenfrei; Marken stehen höchstens in Quellentiteln. Bilder: bild = null, die App zeichnet eigene Illustrationen.",
 "felder": {
  "gefahr": ["keine","vorsicht","finger_weg"],
  "beleg": ["geprüft","aus_wissen"],
  "was_stimmt": "nur bei mythos=true",
  "sichere_alternative": "nur bei gefahr=finger_weg (dann schritte leer)",
  "beleg_hinweis": "optional",
  "kosten": "ueblich_eur / kniff_eur je Einheit aus kosten.hinweis (pro Anwendung, pro Kilo, pro 100 ml, pro Waschgang …); null = nicht belegt",
  "zeit": "grob geschätzte aktive Arbeitszeit in Minuten, Einwirk- und Wartezeit nicht mitgerechnet; null = nicht sinnvoll anzugeben"
 },
 "zaehlung": {"kniffe": len(kniffe), "geprueft": g, "aus_wissen": len(kniffe)-g,
   "vorsicht": gz["vorsicht"], "finger_weg": gz["finger_weg"], "mythen": sum(k["mythos"] for k in kniffe),
   "mit_bild": sum(k["bild"] is not None for k in kniffe)},
 "siehe_auch": [
  {"datei": "kueche.json", "id": "k01", "titel": "Café-Latte aus der Dose", "warum": "Xanders Beispiel Instant-Espresso + Milchschaum steht dort und wird hier nicht wiederholt."},
  {"datei": "kueche.json", "id": "k08", "titel": "Milcheis ohne Maschine", "warum": "Xanders Beispiel Eis aus Kondensmilch und Sahne steht dort."},
  {"datei": "kueche.json", "id": "k05", "titel": "Wasser für 0,4 Cent", "warum": "Leitungswasser statt Flaschenwasser – ebenfalls „dasselbe, nur billiger“."}
 ],
 "kniffe": kniffe,
 "unterthemen": unter}
ziel = os.path.join(H, "daten", "dasselbe-billiger.json")
json.dump(out, open(ziel, "w"), ensure_ascii=False, indent=1)
json.load(open(ziel))
print(f"OK {len(kniffe)} Kniffe, {len(unter)} Unterthemen, geprüft {g}/{len(kniffe)}, Größe {os.path.getsize(ziel)} B")
print(gz, "mythen:", out["zaehlung"]["mythen"], "beste:", [u["beste_wahl"] for u in unter])
