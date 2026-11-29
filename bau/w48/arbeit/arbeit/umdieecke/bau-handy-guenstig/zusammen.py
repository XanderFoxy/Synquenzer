# Fügt teil1–3 zu daten/handy-privat.json zusammen, setzt beste_wahl und zaehlung, prüft das Format.
import json, os, re, sys
H = os.path.dirname(os.path.abspath(__file__))
ZIEL = os.path.join(H, "..", "daten", "handy-privat.json")

K = []
for t in ("teil1.json", "teil2.json", "teil3.json"):
    K += json.load(open(os.path.join(H, t)))

# kleine Ergänzung: Quelle zur Standard-Einstellung der Nummernsuche
for x in K:
    if x["id"] == "h21":
        x["quellen"].append(dict(titel="ifun: Suche über die Telefonnummer standardmäßig aktiviert", url="https://www.ifun.de/facebook-nutzer-suche-mithilfe-von-telefonnummer-standardmaessig-aktiviert-134455/"))

UT = [
    dict(id="nummer", titel="Nummer behalten für fast nichts", beschreibung="Ohne Grundgebühr, mit Aktiv-Frist im Blick und als zweite eSIM.", beste_wahl="h01"),
    dict(id="tarif", titel="Tarif ehrlich wählen", beschreibung="Wenig- oder Vielnutzer, 4 Wochen oder ein Jahr – und die Falle an Bord.", beste_wahl="h04"),
    dict(id="guthaben", titel="Guthaben legal dazu", beschreibung="Wechselbonus, Aktionspreise, Rückzahlung und eine Sperre gegen Abo-Fallen.", beste_wahl="h07"),
    dict(id="zweitnummer", titel="Zweite Nummer, ruhige Leitung", beschreibung="Nummer per App, Nummer verbergen, Unbekannte vorfiltern.", beste_wahl="h13"),
    dict(id="mail", titel="E-Mail mit Tarnkappe", beschreibung="Weiterleitungsadressen statt der echten Adresse.", beste_wahl="h15"),
    dict(id="werbung", titel="Werbung abbestellen", beschreibung="Anrufe melden, Einwilligung widerrufen, Briefkasten und Ämter dichtmachen.", beste_wahl="h17"),
    dict(id="sozial", titel="Sparsam mit der Nummer", beschreibung="Soziale Netze und Sicherheitscodes ohne Handynummer.", beste_wahl="h21"),
    dict(id="mythen", titel="Handy-Mythen", beschreibung="Was alle glauben – und was wirklich stimmt.", beste_wahl="h23"),
    dict(id="sicherheit", titel="Finger weg", beschreibung="Verlockende Abkürzungen: warum nicht – und was stattdessen.", beste_wahl=None),
]
for u in UT:
    u["kniffe"] = [x["id"] for x in K if x["unterthema"] == u["id"]]
UT = [dict(id=u["id"], titel=u["titel"], beschreibung=u["beschreibung"], kniffe=u["kniffe"], beste_wahl=u["beste_wahl"]) for u in UT]
beste = {u["beste_wahl"] for u in UT if u["beste_wahl"]}

ORDNUNG = ["id", "unterthema", "titel", "ziel", "ueblicher_weg", "kniff", "schritte", "warum", "was_stimmt", "kosten", "zeit",
           "kaufen", "grenzen", "gefahr", "sicherheitshinweis", "mythos", "bild", "quellen", "beleg", "beleg_hinweis", "beste_wahl"]
neu = []
for x in K:
    x["beste_wahl"] = x["id"] in beste
    neu.append({f: x[f] for f in ORDNUNG if f in x})
K = neu

# ---- Prüfungen ----
fehler = []
ids = [x["id"] for x in K]
if len(ids) != len(set(ids)): fehler.append("doppelte ids")
pflicht = [f for f in ORDNUNG if f not in ("was_stimmt", "beleg_hinweis")]
utids = {u["id"] for u in UT}
MARKEN = re.compile(r"(Aldi|Lidl|Penny|congstar|Lebara|netzclub|fraenk|Vodafone|Telekom|o2|Apple|iCloud|iPhone|sipgate|satellite|Facebook|Instagram|Meta|DuckDuckGo|Firefox|Google|WhatsApp)", re.I)
EMOJI = re.compile("[\U0001F300-\U0001FAFF☀-➿]")
alltext = json.dumps(K, ensure_ascii=False) + json.dumps(UT, ensure_ascii=False)
if "Xander" in alltext: fehler.append("Xander im Text")
if EMOJI.search(alltext): fehler.append("Emoji im Text")
for x in K:
    for f in pflicht:
        if f not in x: fehler.append(f"{x['id']}: Feld {f} fehlt")
    if x["unterthema"] not in utids: fehler.append(f"{x['id']}: unbekanntes unterthema")
    if x["gefahr"] not in ("keine", "vorsicht", "finger_weg"): fehler.append(f"{x['id']}: gefahr")
    if x["beleg"] not in ("geprüft", "aus_wissen"): fehler.append(f"{x['id']}: beleg")
    if x["mythos"] and not x.get("was_stimmt"): fehler.append(f"{x['id']}: was_stimmt fehlt")
    if not x["mythos"] and "was_stimmt" in x: fehler.append(f"{x['id']}: was_stimmt ohne mythos")
    if x["gefahr"] == "finger_weg" and x["schritte"]: fehler.append(f"{x['id']}: finger_weg mit Schritten")
    if x["gefahr"] != "finger_weg" and not (3 <= len(x["schritte"]) <= 5): fehler.append(f"{x['id']}: Schrittzahl {len(x['schritte'])}")
    if MARKEN.search(x["titel"]): fehler.append(f"{x['id']}: Marke im Titel: {x['titel']}")
    if not x["quellen"]: fehler.append(f"{x['id']}: keine Quellen")
    for q in x["quellen"]:
        if not q["url"].startswith("https://"): fehler.append(f"{x['id']}: url {q['url']}")
    for kf in ("ueblich_eur", "kniff_eur", "hinweis"):
        if kf not in x["kosten"]: fehler.append(f"{x['id']}: kosten.{kf}")
    for zf in ("ueblich_min", "kniff_min"):
        if zf not in x["zeit"]: fehler.append(f"{x['id']}: zeit.{zf}")
    for kk in x["kaufen"]:
        if set(kk) != {"was", "wo", "link"}: fehler.append(f"{x['id']}: kaufen-Format")
for u in UT:
    if MARKEN.search(u["titel"] + u["beschreibung"]): fehler.append(f"Unterthema {u['id']}: Marke")
    if u["beste_wahl"] and u["beste_wahl"] not in u["kniffe"]: fehler.append(f"Unterthema {u['id']}: beste_wahl nicht im Thema")
if fehler:
    print("FEHLER:", *fehler, sep="\n  "); sys.exit(1)

z = dict(
    kniffe=len(K),
    geprueft=sum(x["beleg"] == "geprüft" for x in K),
    aus_wissen=sum(x["beleg"] == "aus_wissen" for x in K),
    vorsicht=sum(x["gefahr"] == "vorsicht" for x in K),
    finger_weg=sum(x["gefahr"] == "finger_weg" for x in K),
    mythen=sum(bool(x["mythos"]) for x in K),
    mit_bild=sum(x["bild"] is not None for x in K),
)

D = dict(
    bereich="Handy günstig und privat",
    stand="Nov 2026",
    hinweis=("Preise, Aktionen und Aktiv-Fristen sind Momentaufnahmen für Deutschland (Stand Nov 2026) und ändern sich bei Mobilfunk-Anbietern oft; "
             "vor einem Wechsel die Preisliste des Anbieters prüfen. Fristen, die nur aus Ratgebern oder Foren stammen, sind im Text und in beleg_hinweis so markiert. "
             "Rechenbeispiele stehen in kosten.hinweis mit Einheit. beleg \"geprüft\" = Kernaussage mit Quelle abgeglichen; \"aus_wissen\" = allgemeines Fachwissen ohne eigene Quellenprüfung; "
             "beleg_hinweis nennt Teile, die nur aus einer Quelle oder aus allgemeinem Wissen stammen. Nur legale Wege: Keine Umgehung der gesetzlichen Identitätsprüfung bei SIM-Karten; "
             "fremd registrierte Karten und Rückrufe auf Lockanrufe stehen ausschließlich als finger_weg ohne Schritte darin. Anbieter-, App- und Gerätenamen stehen nur in Texten und Quellen als Beispiel, "
             "die Titel sind markenfrei; Beispiele sind gleichrangig und keine Empfehlung eines einzelnen Anbieters. Keine Affiliate-Links. Texte sind eigene Formulierungen. "
             "Bilder: bild = null, die App zeichnet eigene Illustrationen. Hinweis zur Recherche: Offizielle Preislisten konnten nicht direkt abgerufen werden; Angaben stammen aus Verbraucherzentralen, "
             "Bundesnetzagentur, Gesetzestexten und Fachportalen (Suche)."),
    felder={
        "gefahr": ["keine", "vorsicht", "finger_weg"],
        "beleg": ["geprüft", "aus_wissen"],
        "was_stimmt": "nur bei mythos=true",
        "beleg_hinweis": "optional",
        "kosten": "ueblich_eur / kniff_eur je Einheit, die in kosten.hinweis steht (pro Monat, pro Jahr, pro Set, pro MB)",
    },
    zaehlung=z,
    siehe_auch=[
        dict(datei="sparen-digital.json", id="d16", titel="Selbes Netz, kleiner Preis", warum="Discounter-Tarife im gleichen Netz wie der Netzbetreiber stehen dort und werden hier nicht wiederholt."),
        dict(datei="sparen-digital.json", id="d14", titel="Kündigen mit einem Klick", warum="Wie man den alten Handyvertrag online kündigt, steht dort."),
    ],
    kniffe=K,
    unterthemen=UT,
)
json.dump(D, open(ZIEL, "w"), ensure_ascii=False, indent=1)
# Rücklesen als Prüfung
json.load(open(ZIEL))
print("ok", os.path.normpath(ZIEL), z)
