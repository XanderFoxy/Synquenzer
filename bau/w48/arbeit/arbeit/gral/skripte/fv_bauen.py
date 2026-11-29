# Baut arbeit/gral/daten/foto-video.json aus fv_teil1.py + fv_teil2.py und prüft die Struktur.
import json, os

HIER = os.path.dirname(os.path.abspath(__file__))
ZIEL = os.path.join(HIER, "..", "daten", "foto-video.json")
for teil in ("fv_teil1.py", "fv_teil2.py"):
    exec(open(os.path.join(HIER, teil), encoding="utf-8").read())

daten = {
 "bereich": "Foto und Video",
 "stand": "Nov 2026",
 "erstellt": "2026-11-29",
 "hinweise_allgemein": [
  "Alle Preise sind ca.-Preise, Stand Nov 2026 (UVP bzw. typischer Händlerpreis); Black-Friday- und Aktionspreise schwanken stark.",
  "Links: Herstellerseite bzw. Händler und eine Amazon.de-Suche – ohne Affiliate-Kennung.",
  "Drohnen in der EU: C0 (unter 250 g) ohne Kompetenznachweis, aber mit Betreiber-Registrierung beim LBA (sobald eine Kamera an Bord ist) und Haftpflicht; C1 (unter 900 g) braucht den Online-Nachweis A1/A3; C2 (unter 4 kg) zusätzlich das A2-Fernpilotenzeugnis. Remote ID ist ab C1 Pflicht.",
  "DJI: In den USA bekommen neue DJI-Modelle keine Zulassung – in der EU sind sie normal erhältlich. US-Testberichte zur Verfügbarkeit gelten hier nicht.",
  "Ehrlichkeit: Wo kein Test oder keine Quelle gefunden wurde, steht „aus Wissen“; Reddit-Threads ließen sich über die Suche nicht direkt abrufen, die Gemeinschafts-Meinung ist sinngemäß aus Fachpresse, Händler-Bewertungen und Wissen zusammengefasst.",
  "Recherche-Grenzen: fstoppers.com war aus dieser Umgebung nicht abrufbar (nur Suchtreffer), und das Suchbudget war gegen Ende erschöpft – Licht, Ringlicht und Handy-Zubehör beruhen daher stärker auf Wissen und sollten zuerst nachgeprüft werden.",
  "Bilder: keine eingebunden, weil sich Wikimedia-Commons-Lizenzen ohne Seitenabruf nicht prüfen ließen."
 ],
 "kategorien": K,
}

# Kurzliste „das eine Ding“ (Xanders Denkweise) automatisch aus den Daten
daten["das_eine_ding"] = [
 {"kategorie": k["name"], "gral": k["gral"]["produkt"], "was_nur_er_kann": k["gral"]["einzigartig"]["was_nur_er_kann"],
  "geheimtipp": k["geheimtipp"]["produkt"], "geheimtipp_kann": k["geheimtipp"]["einzigartig"]["was_nur_er_kann"]}
 for k in K
]

# ---- Prüfung -----------------------------------------------------------------
fehler = []
ids = [k["id"] for k in K]
if len(ids) != len(set(ids)): fehler.append("doppelte id")
if len(K) < 8: fehler.append("weniger als 8 Kategorien")
for k in K:
    for f in ("id", "name", "warum_wichtig", "gral", "preis_leistung", "geheimtipp", "alternativen", "worauf_achten", "vermeiden", "quellen", "sicherheit", "neu_pruefen"):
        if f not in k: fehler.append(f"{k['id']}: {f} fehlt")
    for f in ("produkt", "hersteller", "preis_ca_eur", "warum", "einzigartig", "links"):
        if f not in k["gral"]: fehler.append(f"{k['id']}.gral: {f} fehlt")
    for f in ("produkt", "preis_ca_eur", "warum", "links"):
        if f not in k["preis_leistung"]: fehler.append(f"{k['id']}.preis_leistung: {f} fehlt")
    for f in ("produkt", "preis_ca_eur", "warum", "worauf_die_leute_schwoeren", "einzigartig", "links"):
        if f not in k["geheimtipp"]: fehler.append(f"{k['id']}.geheimtipp: {f} fehlt")
    for teil in ("gral", "geheimtipp"):
        e = k[teil]["einzigartig"]
        for f in ("was_nur_er_kann", "gegenueber", "beleg"):
            if not e.get(f): fehler.append(f"{k['id']}.{teil}.einzigartig.{f} leer")
    if not (3 <= len(k["worauf_achten"]) <= 5): fehler.append(f"{k['id']}: worauf_achten {len(k['worauf_achten'])}")
    if k["sicherheit"] not in ("belegt", "teilweise", "aus_wissen"): fehler.append(f"{k['id']}: sicherheit")
    for q in k["quellen"]:
        if q["art"] not in ("test", "reddit", "hersteller", "presse"): fehler.append(f"{k['id']}: quelle art {q['art']}")
        if not q["url"].startswith("https://"): fehler.append(f"{k['id']}: url {q['url']}")
    for teil in ("gral", "preis_leistung", "geheimtipp"):
        for l in k[teil]["links"]:
            if "tag=" in l["url"] or "affiliate" in l["url"].lower(): fehler.append(f"{k['id']}: Affiliate-Link?")
            if not l["url"].startswith("https://"): fehler.append(f"{k['id']}: link {l['url']}")
        p = k[teil]["preis_ca_eur"]
        if p is not None and not isinstance(p, (int, float)): fehler.append(f"{k['id']}.{teil}: preis kein Zahlwert")
if fehler:
    raise SystemExit("FEHLER:\n" + "\n".join(fehler))

with open(ZIEL, "w", encoding="utf-8") as f:
    json.dump(daten, f, ensure_ascii=False, indent=1)
json.load(open(ZIEL, encoding="utf-8"))  # Rücklese-Prüfung
print("ok", os.path.normpath(ZIEL), len(K), "Kategorien,", os.path.getsize(ZIEL), "Bytes")
