import json, re, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from musik_teil1 import K
from musik_teil2 import K2
ziel = sys.argv[1]
daten = {
    "bereich": "Musik-Software",
    "stand": "Nov 2026",
    "hinweis": "Preise ca., Stand Nov 2026, ohne Gewähr; Links ohne Affiliate. iOS-Apps werden über den App Store verkauft, nicht über Amazon.",
    "kategorien": K + K2,
}
fehler = []
ids = set()
for k in daten["kategorien"]:
    for f in ["id","name","warum_wichtig","gral","preis_leistung","geheimtipp","alternativen","worauf_achten","vermeiden","quellen","sicherheit","neu_pruefen"]:
        if f not in k: fehler.append(f"{k.get('id')}: fehlt {f}")
    if k["id"] in ids: fehler.append("doppelte id "+k["id"])
    ids.add(k["id"])
    if k["sicherheit"] not in ("belegt","teilweise","aus_wissen"): fehler.append(k["id"]+": sicherheit")
    if not 3 <= len(k["worauf_achten"]) <= 5: fehler.append(k["id"]+": worauf_achten Anzahl")
    for rolle in ["gral","preis_leistung","geheimtipp"]:
        e = k[rolle]
        for f in ["produkt","preis_ca_eur","warum","links"]:
            if f not in e: fehler.append(f"{k['id']}.{rolle}: fehlt {f}")
        if not isinstance(e["preis_ca_eur"], (int,float)): fehler.append(f"{k['id']}.{rolle}: preis kein Zahl")
        n = len([x for x in re.split(r'(?<=[.!?])\s+', e["warum"].strip()) if x])
        if not 2 <= n <= 4: fehler.append(f"{k['id']}.{rolle}: warum {n} Saetze")
        for l in e["links"]:
            if "tag=" in l["url"] or "affiliate" in l["url"] or "a_aid" in l["url"]: fehler.append("Affiliate-Link "+l["url"])
        if rolle in ("gral","geheimtipp"):
            ez = e.get("einzigartig", {})
            for f in ["was_nur_er_kann","gegenueber","beleg"]:
                if not ez.get(f): fehler.append(f"{k['id']}.{rolle}: einzigartig.{f}")
    if "hersteller" not in k["gral"]: fehler.append(k["id"]+": gral.hersteller")
    if "worauf_die_leute_schwoeren" not in k["geheimtipp"]: fehler.append(k["id"]+": geheimtipp.worauf_die_leute_schwoeren")
    for qq in k["quellen"]:
        if qq["art"] not in ("test","reddit","hersteller","presse"): fehler.append(k["id"]+": quellen.art "+qq["art"])
if fehler:
    print("\n".join(fehler)); sys.exit(1)
with open(ziel, "w", encoding="utf-8") as fh:
    json.dump(daten, fh, ensure_ascii=False, indent=2)
print("ok", len(daten["kategorien"]), "Kategorien")
