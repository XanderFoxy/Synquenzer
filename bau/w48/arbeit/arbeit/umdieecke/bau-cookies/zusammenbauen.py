# Fuegt teil1-3.json zu daten/cookies-kleingedrucktes.json zusammen und prueft.
import json, os, re, sys

H = os.path.dirname(os.path.abspath(__file__))
ZIEL = os.path.join(H, "..", "daten", "cookies-kleingedrucktes.json")

kniffe = []
for t in ("teil1.json", "teil2.json", "teil3.json"):
    kniffe += json.load(open(os.path.join(H, t)))

# Reihenfolge der Felder wie in den anderen Dateien
ORD = ["id", "unterthema", "titel", "ziel", "ueblicher_weg", "kniff", "schritte", "warum", "was_stimmt",
       "kosten", "zeit", "kaufen", "grenzen", "gefahr", "sicherheitshinweis", "sichere_alternative",
       "mythos", "bild", "quellen", "beleg", "beleg_hinweis", "beste_wahl"]
def ordne(k):
    extra = [x for x in k if x not in ORD]
    assert not extra, (k["id"], extra)
    return {x: k[x] for x in ORD if x in k}
kniffe = [ordne(k) for k in kniffe]

unterthemen = [
 {"id": "regeln", "titel": "Was erlaubt ist", "beschreibung": "Nein muss so leicht sein wie Ja – und Ja lässt sich zurücknehmen."},
 {"id": "schnell", "titel": "In Sekunden ablehnen", "beschreibung": "Die Nein-Wörter, die Tricks und der versteckte zweite Reiter."},
 {"id": "automatisch", "titel": "Automatisch ablehnen", "beschreibung": "Erweiterungen und Browser, die Banner für einen erledigen."},
 {"id": "zustimmen", "titel": "Wann Ja sinnvoll ist", "beschreibung": "Cashback braucht Zustimmung – so geht es richtig, ohne sich den Alltag zu verbauen."},
 {"id": "bestellen", "titel": "Häkchen und Knöpfe", "beschreibung": "Was beim Bestellen im Kleingedruckten steckt – und was nicht gilt."},
 {"id": "abo", "titel": "Abos im Griff", "beschreibung": "Probeabos, Kündigungsknopf und Handy-Abofallen."},
 {"id": "app", "titel": "App-Rechte", "beschreibung": "Tracking abschalten und nur nötigen Zugriff geben."},
 {"id": "mythen", "titel": "Cookie-Mythen", "beschreibung": "Was viele glauben – und was wirklich stimmt."},
 {"id": "sicherheit", "titel": "Finger weg", "beschreibung": "Abkürzungen, die mehr kosten als sie sparen."},
]
for u in unterthemen:
    ids = [k["id"] for k in kniffe if k["unterthema"] == u["id"]]
    u["kniffe"] = ids
    bw = [k["id"] for k in kniffe if k["unterthema"] == u["id"] and k["beste_wahl"]]
    assert len(bw) <= 1, (u["id"], bw)
    u["beste_wahl"] = bw[0] if bw else None

finger_weg_ids = [k["id"] for k in kniffe if k["gefahr"] == "finger_weg"]

d = {
 "bereich": "Nicht in die Falle tappen: Cookies und Kleingedrucktes",
 "stand": "Nov 2026",
 "hinweis": "Rechtsstand Deutschland/EU, November 2026 – allgemeine Hinweise, keine Rechtsberatung im Einzelfall. Urteile sind mit Gericht, Datum und Aktenzeichen in beleg_hinweis genannt; manche sind laut den Berichten nicht rechtskräftig. Die Aussagen wurden vor allem über Verbands-, Gerichts- und Fachmeldungen abgeglichen; Gesetzestexte und Urteile bitte im Original prüfen. beleg \"geprüft\" = Kernaussage mit Quelle abgeglichen; \"aus_wissen\" = allgemeines Fachwissen ohne eigene Quellenprüfung; beleg_hinweis nennt Teile, die nur aus einer Quelle oder aus allgemeinem Wissen stammen. Menüpfade auf dem iPhone können je nach iOS-Version leicht abweichen. Dienst- und Produktnamen (z. B. Shoop, TopCashback, Firefox) stehen nur in Texten und Quellen als Beispiel, die Titel sind markenfrei; keine Werbung, keine Bezahl-Links. Texte sind eigene Formulierungen. Bilder: bild = null, die App zeichnet eigene Illustrationen.",
 "felder": {
  "gefahr": ["keine", "vorsicht", "finger_weg"],
  "beleg": ["geprüft", "aus_wissen"],
  "was_stimmt": "nur bei mythos=true",
  "sichere_alternative": "nur bei gefahr=finger_weg (dann schritte leer)",
  "beleg_hinweis": "optional",
  "kosten": "ueblich_eur / kniff_eur meist nicht sinnvoll bezifferbar (null); kosten.hinweis erklärt, worin die Ersparnis besteht und je welche Einheit",
  "zeit": "grob geschätzte aktive Zeit in Minuten; null = nicht sinnvoll anzugeben",
  "denkweise": "kurze Grundregeln für das ganze Kapitel",
  "finger_weg_ids": "alle Kniffe mit gefahr=finger_weg, zum Sammeln in einer eigenen Ansicht"
 },
 "zaehlung": {
  "kniffe": len(kniffe),
  "geprueft": sum(k["beleg"] == "geprüft" for k in kniffe),
  "aus_wissen": sum(k["beleg"] == "aus_wissen" for k in kniffe),
  "vorsicht": sum(k["gefahr"] == "vorsicht" for k in kniffe),
  "finger_weg": len(finger_weg_ids),
  "mythen": sum(k["mythos"] is True for k in kniffe),
  "mit_bild": sum(k["bild"] is not None for k in kniffe)
 },
 "denkweise": [
  {"id": "d1", "titel": "Erst das Nein suchen", "text": "Im Banner zuerst an den Rändern und in der kleinsten Schrift nach „Ablehnen“ oder „Nur notwendige“ schauen – nicht auf den bunten Knopf."},
  {"id": "d2", "titel": "Ja ist ein Werkzeug", "text": "Zustimmen ist kein Fehler, wenn es einem nützt – etwa für Cashback. Dann gezielt, in einem eigenen Profil, und danach wieder aufräumen."},
  {"id": "d3", "titel": "Vor dem letzten Knopf alle Häkchen", "text": "Vorangekreuztes zählt nicht als Zustimmung, kostet aber Ärger. Die letzte Seite vor „zahlungspflichtig bestellen“ einmal ganz durchsehen."},
  {"id": "d4", "titel": "Die Erinnerung schlägt das Kleingedruckte", "text": "Probeabo, Widerrufsfrist, Kündigung: Wer beim Abschluss sofort eine Erinnerung stellt, muss das Kleingedruckte später nicht fürchten."}
 ],
 "siehe_auch": [
  {"datei": "sparen-digital.json", "id": "d06", "titel": "Preis gefallen? Widerrufen", "warum": "Den Widerruf als Spar-Kniff bei Preissenkungen beschreibt die andere Datei; hier geht es um Frist, Widerrufs-Knopf und das Verzichts-Häkchen."},
  {"datei": "sparen-digital.json", "id": "d14", "titel": "Kündigen mit einem Klick", "warum": "Die Grundanleitung zum Kündigungsknopf steht dort; hier geht es darum, was gilt, wenn er fehlt oder mit Halte-Angeboten verbaut ist."},
  {"datei": "sparen-digital.json", "id": "d27", "titel": "Mythos: Zurückbuchen ist Kündigen", "warum": "Warum eine Rückbuchung kein Abo beendet, steht dort und wird hier nicht wiederholt."}
 ],
 "finger_weg_ids": finger_weg_ids,
 "kniffe": kniffe,
 "unterthemen": unterthemen
}

# ---------- Pruefungen ----------
fehler = []
ids = [k["id"] for k in kniffe]
if len(ids) != len(set(ids)): fehler.append("doppelte ids")
uids = {u["id"] for u in unterthemen}
for k in kniffe:
    for f in ["id","unterthema","titel","ziel","ueblicher_weg","kniff","schritte","warum","kosten","zeit","kaufen","grenzen","gefahr","sicherheitshinweis","mythos","bild","quellen","beleg","beste_wahl"]:
        if f not in k: fehler.append(f"{k['id']}: Feld {f} fehlt")
    if k["unterthema"] not in uids: fehler.append(f"{k['id']}: unterthema unbekannt")
    if k["gefahr"] not in d["felder"]["gefahr"]: fehler.append(f"{k['id']}: gefahr")
    if k["beleg"] not in d["felder"]["beleg"]: fehler.append(f"{k['id']}: beleg")
    if k["mythos"] and not k.get("was_stimmt"): fehler.append(f"{k['id']}: was_stimmt fehlt")
    if not k["mythos"] and "was_stimmt" in k: fehler.append(f"{k['id']}: was_stimmt ohne mythos")
    if k["gefahr"] == "finger_weg" and (k["schritte"] or not k.get("sichere_alternative")): fehler.append(f"{k['id']}: finger_weg-Regel")
    if k["gefahr"] != "finger_weg" and not k["schritte"]: fehler.append(f"{k['id']}: schritte leer")
    if not k["quellen"]: fehler.append(f"{k['id']}: keine quellen")
    for q in k["quellen"]:
        if not re.match(r"^https://[^\s]+$", q["url"]): fehler.append(f"{k['id']}: url {q['url']}")
    for z in ("ueblich_min", "kniff_min"):
        v = k["zeit"][z]
        if v is not None and not isinstance(v, int): fehler.append(f"{k['id']}: zeit {z}")
    for z in ("ueblich_eur", "kniff_eur"):
        v = k["kosten"][z]
        if v is not None and not isinstance(v, (int, float)): fehler.append(f"{k['id']}: kosten {z}")
    if "hinweis" not in k["kosten"]: fehler.append(f"{k['id']}: kosten.hinweis")
    txt = json.dumps(k, ensure_ascii=False)
    if "Xander" in txt: fehler.append(f"{k['id']}: Xander im Text")
    if re.search("[\U0001F300-\U0001FAFF☀-➿]", txt): fehler.append(f"{k['id']}: Emoji")
# Titel markenfrei (einfache Liste)
MARKEN = ["Shoop","TopCashback","Firefox","Safari","Brave","DuckDuckGo","Apple","iPhone","Consent-O-Matic","uBlock","Chrome","Google"]
for k in kniffe:
    for m in MARKEN:
        if m.lower() in k["titel"].lower(): fehler.append(f"{k['id']}: Marke im Titel ({m})")
for u in unterthemen:
    if not u["kniffe"]: fehler.append(f"Unterthema {u['id']} leer")

if fehler:
    print("FEHLER:\n" + "\n".join(fehler)); sys.exit(1)

json.dump(d, open(ZIEL, "w"), ensure_ascii=False, indent=1)
json.load(open(ZIEL))
print("OK", os.path.abspath(ZIEL), os.path.getsize(ZIEL), "Bytes")
print(json.dumps(d["zaehlung"], ensure_ascii=False))
print([(u["id"], len(u["kniffe"]), u["beste_wahl"]) for u in unterthemen])
