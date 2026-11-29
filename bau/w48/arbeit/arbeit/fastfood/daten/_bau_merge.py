#!/usr/bin/env python3
"""Fügt die Bausteine zu fastfood_teil1.json zusammen und prüft sie."""
import json, os, re, sys

HIER = os.path.dirname(os.path.abspath(__file__))
B = os.path.join(HIER, "_bausteine")
ZIEL = os.path.join(HIER, "fastfood_teil1.json")

meta = json.load(open(os.path.join(B, "00_meta.json")))
produkte = []
for f in ["01_rind.json", "02_huhn_fisch_veg.json", "03_beilagen_saucen.json", "04_fruehstueck.json"]:
    produkte += json.load(open(os.path.join(B, f)))

# Reihenfolge nach allgemeinem Nutzen (Beliebtheit laut Kette, dann Grundbausteine)
ORDNUNG = [
    "cheeseburger", "chickenburger", "doppeldecker_spezialsauce", "doppel_cheeseburger",
    "mcchicken_classic", "pommes", "nuggets", "hamburger", "viertelpfuender_kaese",
    "fisch_burger", "wrap_huhn", "veggie_burger", "big_tasty_bacon",
    "spezialsauce", "suess_sauer", "barbecue_sauce", "sweet_chili_sauce", "cocktail_dip", "curry_sauce",
    "muffin_bacon_ei", "muffin_wurst_ei", "hash_brown", "mini_pancakes",
]

# Lieferantennamen nicht in Oberflächentexte: neutral umschreiben, Namen separat merken
LIEFERANT = {
    "Develey": "ein großer bayerischer Saucenhersteller",
    "Hochland": "ein Allgäuer Käsehersteller",
    "Agrarfrost": "ein niedersächsischer Kartoffelverarbeiter",
    "Espersen": "ein dänischer Fischverarbeiter",
    "Valess (FrieslandCampina)": "eine niederländische Molkereimarke",
    "Valess": "eine niederländische Molkereimarke",
}

def neutral(text, p):
    for name, ersatz in LIEFERANT.items():
        if name in text:
            p.setdefault("lieferanten_namen_nur_intern", [])
            n = name.split(" (")[0]
            if n not in p["lieferanten_namen_nur_intern"]:
                p["lieferanten_namen_nur_intern"].append(n)
            text = text.replace("vom dänischen Lieferanten " + name, "von " + ersatz)
            text = text.replace("vom Allgäuer Hersteller " + name, "von " + ersatz)
            text = text.replace("die Molkereimarke " + name, ersatz)
            text = text.replace("der Hersteller " + name, ersatz)
            text = text.replace("Lieferant " + name, "Lieferant: " + ersatz)
            text = text.replace("Der Saucenlieferant " + name, "Der Saucenlieferant")
            text = text.replace(name, ersatz)
    text = text.replace("von ein Allgäuer Käsehersteller", "von einem Allgäuer Käsehersteller")
    text = text.replace("von ein dänischer Fischverarbeiter", "von einem dänischen Fischverarbeiter")
    return text

for p in produkte:
    p.pop("beliebtheit_rang", None)
    for h in p["offizielle_zutaten_hinweise"]:
        h["fakt"] = neutral(h["fakt"], p)
    p["sicherheit_hinweis"] = neutral(p["sicherheit_hinweis"], p)
    if p["id"] == "muffin_wurst_ei":
        p["offizielle_zutaten_hinweise"][0] = {"fakt": "Deutsche Produktseite vorhanden.", "quelle": "https://www.mcdonalds.com/de/de-de/product/mcmuffin-sausage-egg.html"}
        p["offizielle_zutaten_hinweise"].insert(1, {"fakt": "Die Frühstücks-Pressemitteilung nennt den Muffin u. a. mit einem herzhaften Wurst-Patty.", "quelle": "https://www.mcdonalds.com/de/de-de/GermanyNewsroom/article/fruestueck-ist-fertig.html"})

ids = [p["id"] for p in produkte]
assert sorted(ids) == sorted(ORDNUNG), (set(ids) ^ set(ORDNUNG))
produkte.sort(key=lambda p: ORDNUNG.index(p["id"]))
for i, p in enumerate(produkte, 1):
    p["reihenfolge"] = i

meta["beliebteste_burger_de"] = {
    "reihenfolge": ["cheeseburger", "chickenburger", "doppeldecker_spezialsauce", "doppel_cheeseburger", "mcchicken_classic"],
    "quelle": "https://www.mcdonalds.com/de/de-de/produkte/neuheiten.html",
}
meta["offene_punkte"] = [
    "Deutsche Allergen-/Zutaten-PDFs der Kette waren nicht erreichbar. Mit Zugang zu mcdonalds.com/de lassen sich die Hinweise auf 'geprüft' für Deutschland heben.",
    "Curry-Dip in Deutschland aktuell nicht bestätigt (status 'unsicher').",
    "Weitere deutsche Dips mit Produktseite, aber ohne Zutaten im Suchauszug: zwei Fertigsaucen-Sorten (Mambo, Golden) und ein scharfer Pfeffer-Dip. Nicht aufgenommen.",
    "Frühstück: Big-Morning-Burger, Wrap mit Rührei, Toast mit Bacon und Käse und das Butter-Croissant sind im Sortiment, aber nicht als Rezept aufgenommen (Aufbau nicht belegt).",
    "Frühstücks-Muffin mit Hähnchen nicht aufgenommen (Aufbau nicht belegt).",
    "Der große Rauch-Burger mit Bacon gehört zur wechselnden Plattform für große Burger (status 'wechselnd').",
    "Reddit-Diskussionen konnten nicht direkt gelesen werden (siehe recherche_grenzen).",
]

daten = {"meta": meta, "produkte": produkte}

# ---------- Prüfungen ----------
fehler = []
PFLICHT = ["id", "generischer_name", "vorbild", "kategorie", "status", "was_es_ausmacht",
           "offizielle_zutaten_hinweise", "rezept", "geheimtipps", "quellen", "sicherheit"]
REZ = ["portionen", "zutaten", "schritte", "zeit_min", "kosten_ca_eur", "geraete"]
KAT = {k["id"] for k in meta["kategorien"]}
MARKEN = re.compile(r"McDonald|Big Mac|McChicken|McMuffin|McNugget|McWrap|Filet-o-Fish|Filet-O-Fish|Royal|McVeggie|McPlant|McRib|Big Tasty|Hellmann|Kraft|Heinz|Develey|Hochland|Agrarfrost|Espersen|Valess|Sweet Baby", re.I)
url_re = re.compile(r"^https://[^\s]+$")

def texte_ui(p):
    yield p["generischer_name"]; yield p["was_es_ausmacht"]; yield p.get("sicherheit_hinweis", "")
    for h in p["offizielle_zutaten_hinweise"]: yield h["fakt"]
    for s in p["rezept"]["schritte"]: yield s
    for z in p["rezept"]["zutaten"]: yield z["name"]; yield z.get("hinweis", "")
    for g in p["geheimtipps"]: yield g["tipp"]; yield g["gegenstimmen"]
    for q in p["quellen"]: yield q["titel"]

def zutaten_alle(p):
    r = p["rezept"]
    yield from r["zutaten"]
    for u in r.get("unterrezepte", []): yield from u["zutaten"]
    for v in r.get("varianten", []): yield from v["zutaten"]

for p in produkte:
    pid = p["id"]
    for k in PFLICHT:
        if k not in p: fehler.append(f"{pid}: fehlt {k}")
    for k in REZ:
        if k not in p["rezept"]: fehler.append(f"{pid}: rezept fehlt {k}")
    if p["kategorie"] not in KAT: fehler.append(f"{pid}: kategorie {p['kategorie']}")
    if p["sicherheit"] not in ("geprüft", "aus_wissen"): fehler.append(f"{pid}: sicherheit {p['sicherheit']}")
    if p["status"] not in ("dauerhaft", "wechselnd", "unsicher"): fehler.append(f"{pid}: status")
    for z in zutaten_alle(p):
        if z["einheit"] not in ("g", "ml"): fehler.append(f"{pid}: einheit {z}")
        if not isinstance(z["menge"], (int, float)) or z["menge"] <= 0: fehler.append(f"{pid}: menge {z}")
    for g in p["geheimtipps"]:
        if g["konsens"] not in ("hoch", "mittel", "umstritten"): fehler.append(f"{pid}: konsens {g}")
    urls = [h["quelle"] for h in p["offizielle_zutaten_hinweise"]] + [q["url"] for q in p["quellen"]]
    for u in urls:
        if not url_re.match(u): fehler.append(f"{pid}: url {u}")
    for t in texte_ui(p):
        m = MARKEN.search(t or "")
        if m: fehler.append(f"{pid}: Markenname '{m.group(0)}' in: {t[:90]}")
    if not isinstance(p["rezept"]["kosten_ca_eur"], (int, float)): fehler.append(f"{pid}: kosten")

for g in meta["grundtechniken"]:
    for t in (g["name"], g["warum"], g["so_gehts"]):
        m = MARKEN.search(t)
        if m: fehler.append(f"meta/{g['id']}: Markenname {m.group(0)}")

if len(set(ids)) != len(ids): fehler.append("doppelte ids")

json.dump(daten, open(ZIEL, "w"), ensure_ascii=False, indent=2)
json.load(open(ZIEL))  # Rücklese-Prüfung
print("Produkte:", len(produkte), "| geprüft:", sum(p["sicherheit"] == "geprüft" for p in produkte),
      "| aus_wissen:", sum(p["sicherheit"] == "aus_wissen" for p in produkte))
print("Kategorien:", {k: sum(p["kategorie"] == k for p in produkte) for k in sorted(KAT)})
print("Quellen-URLs gesamt:", len({u for p in produkte for u in [q['url'] for q in p['quellen']] + [h['quelle'] for h in p['offizielle_zutaten_hinweise']]}))
print("Größe:", os.path.getsize(ZIEL), "Bytes")
print("FEHLER:" if fehler else "Keine Fehler.")
for f in fehler: print("  -", f)
sys.exit(1 if fehler else 0)
