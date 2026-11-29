import json, sys, os
D = os.path.dirname(os.path.abspath(__file__))
ns = {}
exec(open(os.path.join(D, "_bau_apps_teil1.py"), encoding="utf-8").read(), ns)
exec(open(os.path.join(D, "_bau_apps_teil2.py"), encoding="utf-8").read(), ns)
kat = ns["KAT1"] + ns["KAT2"]
daten = {
 "bereich": "Apps und Software für den Alltag",
 "stand": "Nov 2026",
 "hinweise": [
  "Alle Preise ca., Stand Nov 2026; Dollar-Preise grob in Euro umgerechnet (1 $ ≈ 0,86 €), Abos als Jahrespreis. App-Store-Preise schwanken je nach Land.",
  "Bei Krypto-Themen geht es nur um Werkzeuge (Aufbewahrung, Übersicht, Steuer-Export) – keine Anlage- oder Steuerberatung.",
  "Für reine Apps gibt es keinen sinnvollen Amazon-Link (Amazon hat seinen Android-App-Store im August 2025 eingestellt, aus_wissen); dort stehen Hersteller- und offizielle App-Store-Links. Amazon-Suchlinks (ohne Affiliate) nur bei Geräten und Software-Lizenzen.",
  "Recherche über Websuche (Testlabore, Fachpresse, Hersteller, Reddit-Auswertungen); direkte Seitenabrufe waren in dieser Umgebung gesperrt, deshalb ist Unbelegtes mit (aus_wissen) markiert.",
  "Bilder bewusst weggelassen: Wikimedia-Lizenzen konnten ohne Seitenabruf nicht geprüft werden."
 ],
 "kategorien": kat
}
# Pruefungen
fehler = []
ids = set()
for k in kat:
    for f in ["id","name","warum_wichtig","gral","preis_leistung","geheimtipp","alternativen","worauf_achten","vermeiden","quellen","sicherheit","neu_pruefen"]:
        if f not in k: fehler.append(f"{k.get('id')}: fehlt {f}")
    if k["id"] in ids: fehler.append("doppelte id " + k["id"])
    ids.add(k["id"])
    for t in ["gral","geheimtipp"]:
        e = k[t].get("einzigartig", {})
        for f in ["was_nur_er_kann","gegenueber","beleg"]:
            if not e.get(f): fehler.append(f"{k['id']}.{t}: einzigartig.{f} fehlt")
    for t in ["gral","preis_leistung","geheimtipp"]:
        for f in ["produkt","preis_ca_eur","warum","links"]:
            if f not in k[t]: fehler.append(f"{k['id']}.{t}: fehlt {f}")
        if not isinstance(k[t]["preis_ca_eur"], (int, float)): fehler.append(f"{k['id']}.{t}: preis keine Zahl")
        for l in k[t]["links"]:
            if not l["url"].startswith("https://") or "tag=" in l["url"]: fehler.append(f"{k['id']}.{t}: Link {l['url']}")
    if "worauf_die_leute_schwoeren" not in k["geheimtipp"]: fehler.append(k["id"] + ": schwoeren fehlt")
    if not 3 <= len(k["worauf_achten"]) <= 5: fehler.append(k["id"] + ": worauf_achten Anzahl")
    if k["sicherheit"] not in ("belegt","teilweise","aus_wissen"): fehler.append(k["id"] + ": sicherheit")
    for q in k["quellen"]:
        if q["art"] not in ("test","reddit","hersteller","presse"): fehler.append(k["id"] + ": art " + q["art"])
if len(kat) < 8: fehler.append("zu wenige Kategorien")
if fehler:
    print("\n".join(fehler)); sys.exit(1)
ziel = os.path.join(D, "apps.json")
with open(ziel, "w", encoding="utf-8") as f:
    json.dump(daten, f, ensure_ascii=False, indent=1)
print("ok", len(kat), "Kategorien", os.path.getsize(ziel), "Bytes")
