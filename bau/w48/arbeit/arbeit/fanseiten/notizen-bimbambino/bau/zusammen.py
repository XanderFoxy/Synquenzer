# zusammen.py: fuegt die Bausteine zu daten/bimbambino.json zusammen und prueft alle Quellen-IDs
import json, os, sys
B = os.path.dirname(os.path.abspath(__file__))
ZIEL = "/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/fanseiten/daten/bimbambino.json"
lade = lambda n: json.load(open(os.path.join(B, n), encoding="utf-8"))
t1, t3, q, li = lade("teil1.json"), lade("teil3.json"), lade("quellen.json"), lade("listen.json")
serien = lade("teil2a.json") + lade("teil2b.json")
detail = {s["titel_de"].split(" (")[0].lower() for s in serien} | {"he-man", "die abenteuer der familie metzger", "space baby"}
def kurz(liste, sender):
    out = []
    for x in liste:
        out.append({"titel": x, "sender": sender, "ausfuehrlich_oben": x.split(" (")[0].lower() in detail})
    return out
doc = {"meta": t1["meta"], "steckbrief": t1["steckbrief"], "zeitleiste": t1["zeitleiste"], "macher": t1["macher"],
       "sendeplatz": t1["sendeplatz"], "serien": serien,
       "serien_gesamtliste": {
           "hinweis": "Alle Serien, die laut deutscher Wikipedia im Rahmen von Bim Bam Bino liefen (Tele 5: 61, Kabelkanal/Kabel 1: 139 Einträge; manche Serien in beiden Listen). Ausführlich beschrieben sind oben nur die bekanntesten bzw. für Xander wichtigen.",
           "quelle": ["wp_bbb"], "tele5": kurz(li["tele5"], "Tele 5"), "kabel1": kurz(li["kabel1"], "Kabelkanal/Kabel 1")},
       "programmplan": t3["programmplan"], "erinnerungs_hilfe": t3["erinnerungs_hilfe"], "stil": t3["stil"],
       "kurioses": t3["kurioses"], "bilder": t3["bilder"], "bilder_hinweis": t3["bilder_hinweis"],
       "videos": t3["videos"], "videos_hinweis": t3["videos_hinweis"],
       "quellen": [{"id": k, "titel": v[0], "url": v[1], "vertrauen": v[2], "notiz": v[3]} for k, v in q.items()]}
# alle verwendeten IDs sammeln
used = set()
def walk(o):
    if isinstance(o, dict):
        for k, v in o.items():
            if k in ("quelle", "quellen") and isinstance(v, list) and all(isinstance(x, str) for x in v): used.update(v)
            else: walk(v)
    elif isinstance(o, list):
        for x in o: walk(x)
walk({k: v for k, v in doc.items() if k != "quellen"})
fehlt = sorted(used - set(q)); ungenutzt = sorted(set(q) - used)
print("Quellen verwendet:", len(used), "| fehlend:", fehlt, "| ungenutzt:", ungenutzt)
if fehlt: sys.exit(1)
os.makedirs(os.path.dirname(ZIEL), exist_ok=True)
json.dump(doc, open(ZIEL, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
d = json.load(open(ZIEL, encoding="utf-8"))
print("OK", ZIEL, os.path.getsize(ZIEL), "Bytes | Serien ausfuehrlich:", len(d["serien"]), "| Zeitleiste:", len(d["zeitleiste"]),
      "| Gesamtliste:", len(d["serien_gesamtliste"]["tele5"]), "+", len(d["serien_gesamtliste"]["kabel1"]), "| Quellen:", len(d["quellen"]))
