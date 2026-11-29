# Zusammenbau naehen.json – python3 bau.py (im Ordner _bau_naehen ausführen)
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from k1 import KNIFFE_1
from k2 import KNIFFE_2
from extra import STICH_ZEICHNUNGEN, ZEICHEN_REGELN, NADEL_GARN_TABELLE

ZIEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "daten", "naehen.json")

kniffe = KNIFFE_1 + KNIFFE_2

unterthemen = [
    {"id": "unsichtbar", "titel": "Unsichtbare Nähte",
     "beschreibung": "Leiterstich, Blindstich und Rückstich – die drei Handstiche, mit denen man fast alles repariert.",
     "kniffe": ["nae01", "nae02", "nae03"], "beste_wahl": "nae01"},
    {"id": "hose", "titel": "Hose reparieren",
     "beschreibung": "Aufgeplatzte Naht, Loch im Schritt oder am Knie, Saum kürzen – mit Nadel, Bügeleisen oder beidem.",
     "kniffe": ["nae04", "nae05", "nae06", "nae07", "nae08"], "beste_wahl": "nae04"},
    {"id": "knopf_rv", "titel": "Knopf und Reißverschluss",
     "beschreibung": "Ein Knopf, der hält, und ein Reißverschluss, der wieder läuft.",
     "kniffe": ["nae09", "nae10", "nae11"], "beste_wahl": "nae09"},
    {"id": "stopfen", "titel": "Stopfen und Strick",
     "beschreibung": "Löcher in Socken und Pullis neu weben, Fadenzieher retten.",
     "kniffe": ["nae12", "nae13"], "beste_wahl": "nae12"},
    {"id": "grundlagen", "titel": "Nadel, Garn, Knoten",
     "beschreibung": "Welche Nadel, welches Garn, wie man schnell einfädelt und sicher vernäht.",
     "kniffe": ["nae14", "nae15", "nae16", "nae17"], "beste_wahl": "nae14"},
    {"id": "notfall", "titel": "Notfall ohne Nadel",
     "beschreibung": "Sicherheitsnadel, Textilkleber, Klebeband – Brücken bis zur richtigen Naht. Und was man lassen sollte.",
     "kniffe": ["nae18", "nae19", "nae20", "nae21"], "beste_wahl": "nae18"},
]

denkweise = [
    {"id": "d1", "titel": "Erst die dünne Stelle, dann das Loch",
     "text": "Ein Loch ist meist nur die Mitte einer großen, dünn geriebenen Fläche. Wer nur das Loch zunäht, reißt daneben wieder auf – verstärkt wird die ganze dünne Stelle, mit Flicken oder Stopfgewebe."},
    {"id": "d2", "titel": "Im Heilen anfangen, im Heilen aufhören",
     "text": "Jede Reparaturnaht beginnt und endet 1–2 cm im noch festen Stoff oder in der heilen Naht. Dort hat sie Halt; am Übergang würde sie sonst als Erstes wieder aufgehen."},
    {"id": "d3", "titel": "Innen lang, außen winzig",
     "text": "Was durch den Oberstoff geht, sieht man. Darum laufen unsichtbare Stiche lange Wege in Falten und auf der Innenseite und fassen außen nur ein, zwei Fäden."},
    {"id": "d4", "titel": "Locker gewinnt",
     "text": "Zu fest gezogene Stiche kräuseln den Stoff, machen Grübchen und reißen beim Dehnen. Faden so spannen, dass der Stoff glatt liegt – nicht straffer."},
    {"id": "d5", "titel": "Kleben und Stecken sind Brücken",
     "text": "Sicherheitsnadel, Klebeband und Kleber retten den Moment. An Stellen, die sich dehnen oder reiben (Knie, Schritt, Knopf), hält auf Dauer nur eine Naht – oder Kleber plus Naht."},
]

siehe_auch = [
    {"datei": "zweckentfremden.json", "id": "z23", "titel": "Bleistift und Kerze als Trockenschmiermittel",
     "warum": "Dort steht derselbe Graphit- und Wachs-Kniff aus Sicht von Haushaltsdingen (auch Schubladen); hier geht es nur um den Reißverschluss an Kleidung."},
    {"datei": "zweckentfremden.json", "id": "z06", "titel": "Zipper ab? Büroklammer oder Schlüsselring",
     "warum": "Fehlt nur der Griff am Schieber, steht der Ersatz dort."},
    {"datei": "strom-usb-reparieren.json", "id": "su-repair-cafe", "titel": "Repair-Café: gemeinsam reparieren, fast kostenlos",
     "warum": "Wer sich an einen Reißverschluss oder einen großen Flicken nicht allein heranwagt: In vielen Repair-Cafés hilft jemand mit Nähmaschine."},
]

finger_weg_ids = [k["id"] for k in kniffe if k["gefahr"] == "finger_weg"]

zaehlung = {
    "kniffe": len(kniffe),
    "geprueft": sum(1 for k in kniffe if k["beleg"] == "geprüft"),
    "aus_wissen": sum(1 for k in kniffe if k["beleg"] == "aus_wissen"),
    "vorsicht": sum(1 for k in kniffe if k["gefahr"] == "vorsicht"),
    "finger_weg": len(finger_weg_ids),
    "mythen": sum(1 for k in kniffe if k["mythos"]),
    "mit_bild": sum(1 for k in kniffe if k["bild"]),
    "stich_zeichnungen": len(STICH_ZEICHNUNGEN),
}

daten = {
    "bereich": "Nähen und Flicken per Hand",
    "stand": "Nov 2026",
    "hinweis": "Kleidung von Hand reparieren statt wegwerfen: unsichtbare Nähte, Hosen, Knöpfe, Reißverschluss, Stopfen und Notfall-Kniffe ohne Nadel. Alle Anleitungen sind eigene Texte, die Quellen sind verlinkt. beleg „geprüft“ = Kernaussage mit Quelle abgeglichen; „aus_wissen“ = allgemeines Handarbeitswissen ohne eigene Quellenprüfung – beleg_hinweis nennt, welche Teile Richtwerte oder eigene Ergänzungen sind. Stichlängen, Abstände und Zeiten sind Richtwerte; bei Bügelflicken, Saumband und Klebern gilt immer die Packungsangabe. Keine Preisprüfung: kosten bleibt null, kaufen verlinkt nur eine Preisvergleich-Suche ohne Affiliate. Herstellerseiten sind als Quelle ohne Markennamen betitelt; Oberflächentexte sind markenfrei. Bilder: bild = null – die App zeichnet die Stiche selbst als SVG aus stich_zeichnungen (Zeichenregeln in zeichen_regeln). gefahr „finger_weg“ = bewusst ohne Schritte, nur Grund und sichere Alternative.",
    "felder": {
        "gefahr": ["keine", "vorsicht", "finger_weg"],
        "beleg": ["geprüft", "aus_wissen"],
        "was_stimmt": "nur bei mythos=true (hier keine Mythen)",
        "sichere_alternative": "nur bei gefahr=finger_weg (dann schritte leer)",
        "beleg_hinweis": "optional",
        "kosten": "ueblich_eur / kniff_eur hier nicht belegt (null); kosten.hinweis erklärt, woher die Ersparnis kommt",
        "zeit": "grob geschätzte aktive Arbeitszeit in Minuten; null = nicht sinnvoll anzugeben",
        "siehe": "IDs verwandter Kniffe in dieser Datei (zum Verlinken in der App)",
        "denkweise": "kurze Grundregeln für das ganze Kapitel",
        "finger_weg_ids": "alle Kniffe mit gefahr=finger_weg, zum Sammeln in einer eigenen Ansicht",
        "stich_zeichnungen": "je Stich: stich, kniffe (wo er vorkommt), ansicht, beschreibung_fuer_svg (Klartext: Linien, Punkte, Einstich-Reihenfolge, Ansicht), svg_vorschlag (Koordinaten im viewBox: flaechen, kanten, linien in Stichreihenfolge, punkte nummeriert; optional zustand_2 bzw. bild_links/bild_rechts), schritte (kurze Bildunterschriften)",
        "zeichen_regeln": "gemeinsame Legende für alle Stich-Zeichnungen (Linienarten, Punktarten, Rollen der Flächen, Animation nur über opacity)",
        "nadel_garn_tabelle": "Tabelle Stoffart → Nadel, Nummer-Richtwert, Garn, Faden einfach/doppelt; dazu Garnvergleich (garne)"
    },
    "zaehlung": zaehlung,
    "denkweise": denkweise,
    "siehe_auch": siehe_auch,
    "unterthemen": unterthemen,
    "finger_weg_ids": finger_weg_ids,
    "kniffe": kniffe,
    "nadel_garn_tabelle": NADEL_GARN_TABELLE,
    "zeichen_regeln": ZEICHEN_REGELN,
    "stich_zeichnungen": STICH_ZEICHNUNGEN,
}

# ---------- Prüfungen ----------
fehler = []
ids = [k["id"] for k in kniffe]
if len(ids) != len(set(ids)):
    fehler.append("doppelte IDs")
idset = set(ids)
ut_ids = {u["id"] for u in unterthemen}
alle_in_ut = [i for u in unterthemen for i in u["kniffe"]]
if sorted(alle_in_ut) != sorted(ids):
    fehler.append("Unterthemen decken Kniffe nicht genau ab")
for u in unterthemen:
    if u["beste_wahl"] not in u["kniffe"]:
        fehler.append("beste_wahl nicht im Unterthema " + u["id"])
    bw = [k["id"] for k in kniffe if k["unterthema"] == u["id"] and k["beste_wahl"]]
    if bw != [u["beste_wahl"]]:
        fehler.append("beste_wahl-Flag passt nicht in " + u["id"] + ": " + str(bw))
for k in kniffe:
    if k["unterthema"] not in ut_ids:
        fehler.append("unbekanntes Unterthema " + k["id"])
    for s in k["siehe"]:
        if s not in idset or s == k["id"]:
            fehler.append("siehe falsch " + k["id"] + " -> " + s)
    if k["gefahr"] == "finger_weg":
        if k["schritte"] or not k.get("sichere_alternative"):
            fehler.append("finger_weg-Regel verletzt " + k["id"])
    elif not k["schritte"]:
        fehler.append("keine Schritte " + k["id"])
    if k["gefahr"] != "keine" and not k["sicherheitshinweis"]:
        fehler.append("Sicherheitshinweis fehlt " + k["id"])
    if not k["quellen"]:
        fehler.append("keine Quellen " + k["id"])
    for q in k["quellen"] + k["kaufen"]:
        u = q.get("url") or q.get("link")
        if not u or not u.startswith("https://"):
            fehler.append("URL fehlt/unsicher " + k["id"])
for z in STICH_ZEICHNUNGEN:
    for kid in z["kniffe"]:
        if kid not in idset:
            fehler.append("stich_zeichnung verweist ins Leere " + z["id"] + " -> " + kid)
    for f in ("stich", "beschreibung_fuer_svg", "schritte"):
        if not z.get(f):
            fehler.append("Pflichtfeld fehlt " + z["id"] + "." + f)

# Oberflächentexte ohne Marken und ohne Namen
def oberflaeche(obj, pfad=""):
    if isinstance(obj, dict):
        for kk, v in obj.items():
            if kk in ("url", "link"):
                continue
            yield from oberflaeche(v, pfad + "." + kk)
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            yield from oberflaeche(v, pfad + "[" + str(i) + "]")
    elif isinstance(obj, str):
        yield pfad, obj

VERBOTEN = re.compile(r"Xander|Gütermann|Guetermann|Prym|Amann|tesa|Hornbach|Payback|C&A|Bernina|Vlieseline|Pattex|UHU|Ikea", re.I)
for pfad, text in oberflaeche(daten):
    if VERBOTEN.search(text):
        fehler.append("Marke/Name in Text: " + pfad + ": " + VERBOTEN.search(text).group(0))

if fehler:
    print("FEHLER:")
    for f in fehler:
        print(" -", f)
    sys.exit(1)

with open(ZIEL, "w", encoding="utf-8") as f:
    json.dump(daten, f, ensure_ascii=False, indent=1)
    f.write("\n")
print("geschrieben:", os.path.abspath(ZIEL), os.path.getsize(ZIEL), "Bytes")
print(json.dumps(zaehlung, ensure_ascii=False))
