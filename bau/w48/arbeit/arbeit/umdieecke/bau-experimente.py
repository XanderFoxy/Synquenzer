import json, glob, os, sys, re
from collections import Counter
H = os.path.dirname(os.path.abspath(__file__))
B = os.path.join(H, "bau-experimente.json")
kniffe, unter = [], []
for f in sorted(glob.glob(B + "/e*.json")):
    d = json.load(open(f))
    u = dict(d["unterthema"]); u["kniffe"] = [k["id"] for k in d["kniffe"]]
    bw = [k["id"] for k in d["kniffe"] if k["beste_wahl"]]
    if u["id"] == "finger_weg":
        assert not bw, (f, bw); u["beste_wahl"] = None
        assert u.get("wichtigste") in u["kniffe"]
    else:
        assert len(bw) == 1, (f, bw); u["beste_wahl"] = bw[0]
    unter.append(u); kniffe += d["kniffe"]
fehler = []
ids = [k["id"] for k in kniffe]
if len(ids) != len(set(ids)): fehler.append("doppelte ids")
PFL = ["id","unterthema","titel","ziel","ueblicher_weg","kniff","schritte","warum","kosten","zeit","kaufen","grenzen","gefahr","sicherheitshinweis","mythos","bild","quellen","beleg","beste_wahl","mit_erwachsenen"]
uids = {u["id"] for u in unter}
MARKEN = re.compile(r"Mentos|Coca|Pepsi|iPhone|Android|Samsung|Apple|Kaiser|Knixs|Cyalume|Thermit®|Diet Coke|Lego|Kosmos", re.I)
VERBOTEN_IN_FW = re.compile(r"\d+\s?(g|ml|Gramm|Prozent|%)\b", re.I)
for k in kniffe:
    for p in PFL:
        if p not in k: fehler.append(f"{k['id']}: fehlt {p}")
    if k["unterthema"] not in uids: fehler.append(k["id"]+" unterthema")
    if k["gefahr"] not in ("keine","vorsicht","finger_weg"): fehler.append(k["id"]+" gefahr")
    if k["gefahr"] in ("vorsicht","finger_weg") and not (k["sicherheitshinweis"] or "").strip(): fehler.append(k["id"]+" sicherheitshinweis fehlt")
    if k["gefahr"] == "finger_weg":
        if k["schritte"] or not k.get("sichere_alternative"): fehler.append(k["id"]+" finger_weg mit Schritten/ohne Alternative")
        if k["unterthema"] != "finger_weg": fehler.append(k["id"]+" finger_weg ausserhalb der Liste")
        if VERBOTEN_IN_FW.search(k["warum"] + k["kniff"]): fehler.append(k["id"]+" Mengenangabe in finger_weg?")
    else:
        if not k["schritte"]: fehler.append(k["id"]+" ohne Schritte")
        if k.get("sichere_alternative"): fehler.append(k["id"]+" sichere_alternative ohne finger_weg")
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
        if c["wo"] not in ("Drogerie","Baumarkt","Apotheke","Supermarkt","online"): fehler.append(k["id"]+" wo "+c["wo"])
        if re.search(r"[?&](tag|ref|affid|aff)=", c["link"]): fehler.append(k["id"]+" affiliate?")
    if k["bild"] is not None and set(k["bild"]) != {"commons_datei","lizenz","urheber"}: fehler.append(k["id"]+" bild")
    if len(k["titel"]) > 60: fehler.append(k["id"]+" titel lang")
    if not isinstance(k["beste_wahl"], bool) or not isinstance(k["mythos"], bool) or not isinstance(k["mit_erwachsenen"], bool): fehler.append(k["id"]+" bool")
    ui = json.dumps({x: v for x, v in k.items() if x not in ("quellen", "kaufen")}, ensure_ascii=False) + " ".join(c["was"] for c in k["kaufen"])
    m = MARKEN.search(ui)
    if m: fehler.append(k["id"]+" Marke in Oberfläche: "+m.group(0))
if fehler: print("FEHLER:", *fehler, sep="\n  "); sys.exit(1)
g = sum(k["beleg"] == "geprüft" for k in kniffe)
gz = Counter(k["gefahr"] for k in kniffe)
out = {
 "bereich": "Effekte mit Hausmitteln statt Chemiebaukasten",
 "stand": "Nov 2026",
 "hinweis": "Sichere Experimente aus Küche, Bad und Bastelkiste, die denselben Aha-Effekt bringen wie Sets aus dem Spielwarenhandel – mit Erklärung, warum es funktioniert, und ehrlichen Grenzen. Dazu ein sicherer Feuerwerk-Ersatz und eine Finger-weg-Liste: Dort stehen bewusst keine Schritte, nur warum etwas gefährlich oder verboten ist und eine sichere Alternative. Keine Netzstrom-Basteleien, keine Pyrotechnik, keine giftigen Gase. Preise sind Momentaufnahmen deutscher Händler (Stand Nov 2026); wo kein Beleg vorlag, steht in kosten.hinweis „Richtwert“ oder der Wert ist null. Preise für fertige Experimentiersets haben wir nicht erhoben (ueblich_eur meist null). beleg „geprüft“ = Kernaussage mit Quelle abgeglichen; beleg_hinweis nennt Teile aus allgemeinem Wissen. Eigene Texte, Quellen verlinkt, keine Affiliate-Links. Titel und Oberflächentexte sind markenfrei; Marken stehen höchstens in Quellentiteln. Bilder: bild = null (Wikimedia Commons war aus der Recherche-Umgebung nicht erreichbar), die App zeichnet eigene Illustrationen.",
 "felder": {
  "gefahr": ["keine", "vorsicht", "finger_weg"],
  "beleg": ["geprüft", "aus_wissen"],
  "was_stimmt": "nur bei mythos=true",
  "sichere_alternative": "nur bei gefahr=finger_weg (dann schritte leer)",
  "beleg_hinweis": "optional",
  "mit_erwachsenen": "true = nur zusammen mit Erwachsenen (Hitze, Flamme, Peroxid, Magnete, Druck)",
  "kosten": "ueblich_eur / kniff_eur je Durchgang laut kosten.hinweis; null = nicht belegt oder nicht sinnvoll",
  "zeit": "grob geschätzte aktive Arbeitszeit in Minuten, Warte- und Wachstumszeit nicht mitgerechnet; null = nicht sinnvoll",
  "unterthemen.beste_wahl": "pro Unterthema der Kniff mit dem größten Aha-Effekt; in der Finger-weg-Liste null, dort nennt unterthemen.wichtigste die wichtigste Warnung"
 },
 "zaehlung": {"kniffe": len(kniffe), "experimente": len(kniffe) - gz["finger_weg"], "geprueft": g, "aus_wissen": len(kniffe) - g,
   "keine": gz["keine"], "vorsicht": gz["vorsicht"], "finger_weg": gz["finger_weg"], "mythen": sum(k["mythos"] for k in kniffe),
   "mit_erwachsenen": sum(k["mit_erwachsenen"] for k in kniffe), "mit_bild": sum(k["bild"] is not None for k in kniffe)},
 "siehe_auch": [
  {"datei": "dasselbe-billiger.json", "id": "db10", "titel": "Seifenblasen-Lauge selbst mischen", "warum": "Grundrezept der Lauge für die Riesen- und Frost-Seifenblasen (ex27, ex28)."},
  {"datei": "dasselbe-billiger.json", "id": "db07", "titel": "Zwei Reiniger mischen für mehr Kraft", "warum": "Dieselbe Chlorgas-Warnung aus Putz-Sicht (hier fw03 aus Experimentier-Sicht)."},
  {"datei": "strom-usb-reparieren.json", "id": "su-fw-akku-oeffnen", "titel": "Lithium-Akkus öffnen, Zellen tauschen, aufgeblähte Akkus zusammendrücken", "warum": "Ausführlichere Akku-Warnung (hier fw04)."},
  {"datei": "zweckentfremden.json", "id": "z39", "titel": "Finger weg: Netzgeräte und Akkus ausschlachten", "warum": "Verwandte Warnung zu Netzgeräten."},
  {"datei": "strom-usb-reparieren.json", "id": "su-akku-entsorgen", "titel": "Alte Akkus sicher abgeben", "warum": "Wohin mit alten Akkus (Alternative zu fw04)."}
 ],
 "kniffe": kniffe,
 "unterthemen": unter}
ziel = os.path.join(H, "daten", "experimente.json")
json.dump(out, open(ziel, "w"), ensure_ascii=False, indent=1)
json.load(open(ziel))
print(f"OK {len(kniffe)} Kniffe, {len(unter)} Unterthemen, geprüft {g}/{len(kniffe)}, Größe {os.path.getsize(ziel)} B")
print(dict(gz), "mythen:", out["zaehlung"]["mythen"], "beste:", [u["beste_wahl"] for u in unter])
