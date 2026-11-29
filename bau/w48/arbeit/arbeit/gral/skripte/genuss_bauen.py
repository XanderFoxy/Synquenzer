# Baut daten/genuss.json aus genuss_teil1.py + genuss_teil2.py und prüft die Pflichtfelder.
import json, os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HIER)
from genuss_teil1 import K1
from genuss_teil2 import K2

d = {
 "bereich": "Genuss",
 "stand": "Nov 2026",
 "hinweise": [
  "Geschmack ist subjektiv: Jede Kategorie hat das Feld 'konsens_staerke' (hoch/mittel/niedrig) – es sagt, wie einig sich Tests, Umfragen und Foren sind, nicht wie gut das Produkt objektiv ist.",
  "Alle Preise ca., Stand Nov 2026, in Euro; Kakao- und Kaffeepreise sind seit 2024 stark gestiegen, Packungsgrößen ändern sich häufig – immer den Grundpreis pro 100 g bzw. Liter vergleichen.",
  "Amazon-Links sind reine Suchlinks ohne Affiliate. Hersteller-Links sind Startseiten; sie waren in dieser Recherche-Sitzung wegen Netzsperre nicht abrufbar und sind daher nicht einzeln geprüft.",
  "Die Websuche war in dieser Recherche-Runde nicht mehr verfügbar (Suchkontingent aufgebraucht). Belegt sind daher vor allem die Fakten aus direkt abgerufenen Wikipedia-Artikeln (als 'presse' eingeordnet); Testnoten von Stiftung Warentest/Öko-Test und Reddit-Konsens sind aus Wissen sinngemäß wiedergegeben und mit 'aus_wissen' gekennzeichnet.",
  "Reddit-Quellen verweisen auf die jeweilige Community, nicht auf einzelne geprüfte Threads.",
  "Keine Bilder: Es wurden keine frei lizenzierten Fotos mit gesicherter Lizenz geprüft."
 ],
 "kategorien": K1 + K2,
}

PFLICHT = ["id","name","warum_wichtig","gral","preis_leistung","geheimtipp","alternativen","worauf_achten","vermeiden","quellen","sicherheit","neu_pruefen","konsens_staerke"]
fehler = []
ids = set()
for k in d["kategorien"]:
    for f in PFLICHT:
        if f not in k: fehler.append(f"{k.get('id')}: {f} fehlt")
    if k["id"] in ids: fehler.append("doppelte id " + k["id"])
    ids.add(k["id"])
    for t in ("gral","geheimtipp"):
        e = k[t].get("einzigartig", {})
        for f in ("was_nur_er_kann","gegenueber","beleg"):
            if not e.get(f): fehler.append(f"{k['id']}.{t}.einzigartig.{f} fehlt")
    for t in ("gral","preis_leistung","geheimtipp"):
        for f in ("produkt","preis_ca_eur","warum","links"):
            if f not in k[t]: fehler.append(f"{k['id']}.{t}.{f} fehlt")
        for l in k[t]["links"]:
            if "tag=" in l["url"] or "affiliate" in l["url"].lower(): fehler.append("Affiliate-Link " + l["url"])
    if "hersteller" not in k["gral"]: fehler.append(k["id"] + ".gral.hersteller fehlt")
    if "worauf_die_leute_schwoeren" not in k["geheimtipp"]: fehler.append(k["id"] + ".geheimtipp.worauf_die_leute_schwoeren fehlt")
    if not 3 <= len(k["worauf_achten"]) <= 5: fehler.append(k["id"] + ": worauf_achten nicht 3–5")
    if k["sicherheit"] not in ("belegt","teilweise","aus_wissen"): fehler.append(k["id"] + ": sicherheit ungültig")
    for q in k["quellen"]:
        if q["art"] not in ("test","reddit","hersteller","presse"): fehler.append(k["id"] + ": quellen.art ungültig")
if len(d["kategorien"]) < 8: fehler.append("weniger als 8 Kategorien")
if fehler:
    print("\n".join(fehler)); sys.exit(1)
ziel = os.path.join(HIER, "..", "daten", "genuss.json")
with open(ziel, "w", encoding="utf-8") as f:
    json.dump(d, f, ensure_ascii=False, indent=1)
json.load(open(ziel, encoding="utf-8"))
print("ok", len(d["kategorien"]), "Kategorien ->", os.path.abspath(ziel))
