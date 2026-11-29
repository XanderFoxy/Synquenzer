import json, os, sys
N = os.path.dirname(os.path.abspath(__file__))
ZIEL = os.path.join(os.path.dirname(N), "kueche.json")
a = json.load(open(os.path.join(N, "teil_a.json"), encoding="utf-8"))
b = json.load(open(os.path.join(N, "teil_b.json"), encoding="utf-8"))
d = {
 "bereich": "Küche",
 "stand": "Nov 2026",
 "hinweise": [
  "Alle Preise ca., Stand Nov 2026, in Euro; sie schwanken je nach Händler und Aktion (Black-Friday-Zeit).",
  "Amazon-Links sind reine Suchlinks ohne Affiliate.",
  "Viele Noten der Stiftung Warentest stehen hinter der Bezahlschranke; sie stammen hier aus Presseberichten über die Tests und sind so gekennzeichnet.",
  "test.de, rtings.com und Reddit waren bei der Recherche nicht direkt abrufbar (nur über Suchergebnisse); Community-Konsens ist sinngemäß wiedergegeben und gekennzeichnet.",
  "'xanders_wahl': Xanders Beispiele (Ninja Foodi 15-in-1, VOLTRX-Shaker) sind markiert und ehrlich mit Kontrahenten verglichen.",
  "Keine Bilder: Es wurden keine frei lizenzierten Fotos mit gesicherter Lizenz geprüft."
 ],
 "kategorien": a + b
}
PFLICHT = ["id","name","warum_wichtig","gral","preis_leistung","geheimtipp","alternativen","worauf_achten","vermeiden","quellen","sicherheit","neu_pruefen"]
fehler = []
ids = set()
for k in d["kategorien"]:
    for f in PFLICHT:
        if f not in k: fehler.append((k.get("id"), "fehlt", f))
    if k["id"] in ids: fehler.append((k["id"], "doppelt"))
    ids.add(k["id"])
    for t in ("gral","geheimtipp"):
        e = k[t].get("einzigartig", {})
        for f in ("was_nur_er_kann","gegenueber","beleg"):
            if not e.get(f): fehler.append((k["id"], t, "einzigartig", f))
    for f in ("produkt","hersteller","preis_ca_eur","warum","links"):
        if f not in k["gral"]: fehler.append((k["id"], "gral", f))
    for f in ("produkt","preis_ca_eur","warum","links"):
        if f not in k["preis_leistung"]: fehler.append((k["id"], "preis_leistung", f))
    for f in ("produkt","preis_ca_eur","warum","worauf_die_leute_schwoeren","links"):
        if f not in k["geheimtipp"]: fehler.append((k["id"], "geheimtipp", f))
    if not (3 <= len(k["worauf_achten"]) <= 5): fehler.append((k["id"], "worauf_achten", len(k["worauf_achten"])))
    if k["sicherheit"] not in ("belegt","teilweise","aus_wissen"): fehler.append((k["id"], "sicherheit"))
    for q in k["quellen"]:
        if q["art"] not in ("test","reddit","hersteller","presse"): fehler.append((k["id"], "art", q["art"]))
    for t in ("gral","preis_leistung","geheimtipp"):
        for l in k[t]["links"]:
            if not l["url"].startswith("https://"): fehler.append((k["id"], t, l["url"]))
            if "tag=" in l["url"] or "affiliate" in l["url"]: fehler.append((k["id"], "affiliate", l["url"]))
if fehler:
    print("FEHLER", fehler); sys.exit(1)
json.dump(d, open(ZIEL, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.load(open(ZIEL, encoding="utf-8"))
print("ok", ZIEL, len(d["kategorien"]), [k["id"] for k in d["kategorien"]], os.path.getsize(ZIEL))
