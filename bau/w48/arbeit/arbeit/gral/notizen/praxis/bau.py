# Baut daten/buecher-praxis.json aus teil1-4 und prueft die Struktur
import json, os, sys, re
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HIER)
import teil1, teil2, teil3, teil4

ZIEL = os.path.normpath(os.path.join(HIER, "..", "..", "daten", "buecher-praxis.json"))

HINWEISE = [
 "Auswahl nach Bedeutung und Konsens, nicht nach Geschmack: Grundlage sind Verkaufszahlen und Auflagen, Preise (James Beard Award, IACP, Deutscher Finanzbuchpreis, Goldene Feder der Gastronomischen Akademie, Deutscher Fotobuchpreis), Bestsellerlisten (Spiegel, New York Times), der Einsatz in Schulen, Hochschulen und Hilfsorganisationen sowie Urteile anerkannter Fachleute.",
 "Je Kategorie: ‚gral‘ ist das Buch, auf das sich Fachleute und Leser am ehesten einigen; ‚fach_standardwerk‘ (wo vorhanden) das Lehr- oder Nachschlagewerk für Profis; ‚preis_leistung‘ der günstigste gute Weg ins Gebiet (kostenlos online, gemeinfrei, gebraucht, Taschenbuch); ‚geheimtipp‘ ein hervorragendes, aber weniger bekanntes Buch.",
 "Alle Preise sind grobe Schätzungen in Euro (Stand Nov 2026) und nicht einzeln geprüft; in Deutschland gilt für neue Bücher die Buchpreisbindung. Gebrauchte und ältere Auflagen sind oft viel günstiger.",
 "Kauf-Links sind reine Suchlinks (Amazon.de, booklooker) ohne Affiliate.",
 "Gemeinfrei (frei lesbar und kopierbar) sind in diesem Bereich: Henriette Davidis (1845), Escoffier (1903), Mrs Beeton (1861), Seneca in der Übersetzung von Otto Apelt (1923), Schönbergs Harmonielehre im deutschen Original (in der EU seit 2022), Ferdinand Beyers Klavierschule (1851), Lilli Lehmann (1902), Manuel García (1840/47), John Ruskin (1857) und die historische Erste-Hilfe-Schrift von Esmarch (1882). Kostenlos, aber nicht gemeinfrei sind DGE, DRK, BBK, Finanztip, iFixit, Plötzblog, Serious Eats und Hesperian – sie stehen unter ‚kostenlos_legal_url‘.",
 "Viele der besten Praxisbücher gibt es nur auf Englisch oder ihre deutsche Ausgabe wurde nicht geprüft; das ist jeweils angegeben.",
 "Lesezeit ist eine grobe Schätzung für das Gral-Buch; Nachschlagewerke und Kochbücher liest man abschnittsweise.",
 "‚worauf_die_leute_schwoeren‘ gibt verbreitete Lesermeinungen sinngemäß wieder und ist so gekennzeichnet; es sind keine Zitate.",
 "Angaben mit dem Zusatz ‚aus Wissen‘ wurden bei der Recherche nicht mit einer Quelle belegt und sollten vor dem Einbau geprüft werden (Feld ‚neu_pruefen‘).",
 "Bei der Recherche war die Websuche nicht verfügbar; belegt wurde über Wikipedia-Artikel (deutsch und englisch), deren Quellenangaben und Vorlagen. Seiten wie Project Gutenberg, IMSLP, Wikisource, Internet Archive und Verlagsseiten waren nicht direkt abrufbar – diese Links stammen aus Wikipedia und sollten beim Einbau einmal angeklickt werden.",
 "Bilder nur von Wikimedia Commons; die Lizenz wurde über die Wikipedia-Schnittstelle abgefragt (Public domain, CC BY, CC BY-SA, ‚Copyrighted free use‘). Bei CC BY und CC BY-SA muss der Urheber in der App genannt werden.",
 "Gesundheit, Erste Hilfe und Geld: Bücher ersetzen keine ärztliche Beratung, keinen Erste-Hilfe-Kurs und keine unabhängige Finanzberatung."
]

d = {
 "bereich": "Bücher – Praxis-Standardwerke fürs Leben und Können",
 "stand": "Nov 2026",
 "hinweise": HINWEISE,
 "kategorien": teil1.K + teil2.K + teil3.K + teil4.K,
}

# ---- Pruefung
fehler = []
ids = [k["id"] for k in d["kategorien"]]
if len(ids) != len(set(ids)): fehler.append("doppelte id")
PFLICHT = ["id", "name", "warum_wichtig", "gral", "preis_leistung", "geheimtipp", "alternativen", "fuer_wen", "lesezeit_ca_h", "gemeinfrei", "quellen", "sicherheit"]
for k in d["kategorien"]:
    for f in PFLICHT:
        if f not in k: fehler.append(k["id"] + ": fehlt " + f)
    if k.get("sicherheit") not in ("belegt", "teilweise", "aus_wissen"): fehler.append(k["id"] + ": sicherheit")
    g = k["gral"]
    for f in ["produkt", "hersteller", "jahr", "sprache_original", "deutsche_ausgabe", "preis_ca_eur", "warum", "einzigartig", "links"]:
        if f not in g: fehler.append(k["id"] + ": gral fehlt " + f)
    for teil in ["gral", "fach_standardwerk", "preis_leistung", "geheimtipp"]:
        x = k.get(teil)
        if not x: continue
        e = x.get("einzigartig", {})
        for f in ["was_nur_er_kann", "gegenueber", "beleg"]:
            if f not in e: fehler.append(k["id"] + "/" + teil + ": einzigartig fehlt " + f)
        for l in x.get("links", []):
            if not l["url"].startswith("http"): fehler.append(k["id"] + ": url " + l["url"])
            if re.search(r"(tag=|affiliate|ref=)", l["url"]): fehler.append(k["id"] + ": affiliate? " + l["url"])
        if x.get("kostenlos_lesen_url") and not x.get("gemeinfrei"): fehler.append(k["id"] + "/" + teil + ": kostenlos_lesen_url ohne gemeinfrei")
        if "bild" in x:
            b = x["bild"]
            if "wikimedia.org" not in b["url"] or not b.get("lizenz"): fehler.append(k["id"] + ": bild")
    if k["gemeinfrei"] and not k.get("kostenlos_lesen_url"): fehler.append(k["id"] + ": gemeinfrei ohne url")
    if "geheimtipp" in k and "worauf_die_leute_schwoeren" not in k["geheimtipp"]: fehler.append(k["id"] + ": schwoeren fehlt")
    text = json.dumps(k, ensure_ascii=False)
    if "Xander" in text: fehler.append(k["id"] + ": Name in Daten")

if fehler:
    print("FEHLER:", *fehler, sep="\n  ")
    sys.exit(1)

with open(ZIEL, "w", encoding="utf-8") as f:
    json.dump(d, f, ensure_ascii=False, indent=1)
# Rueck-Pruefung
d2 = json.load(open(ZIEL, encoding="utf-8"))
bilder = sum(1 for k in d2["kategorien"] for t in ("gral", "fach_standardwerk", "preis_leistung", "geheimtipp") if k.get(t, {}).get("bild"))
gf = sum(1 for k in d2["kategorien"] for t in ("gral", "fach_standardwerk", "preis_leistung", "geheimtipp") if k.get(t, {}).get("gemeinfrei"))
print(ZIEL, len(d2["kategorien"]), "Kategorien,", os.path.getsize(ZIEL), "Bytes,", bilder, "Bilder,", gf, "gemeinfreie Einträge")
print([k["id"] for k in d2["kategorien"]])
