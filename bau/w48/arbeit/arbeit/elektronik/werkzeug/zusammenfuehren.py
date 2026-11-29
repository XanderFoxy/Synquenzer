#!/usr/bin/env python3
"""Fuehrt daten/teile/teil1..5.json mit den Meta-Angaben zu daten/lehrplan.json zusammen und prueft Schema + Inhalte.
Aufruf: python3 -I zusammenfuehren.py <daten-ordner> [--urls]   (--urls prueft jede Quelle online; nur Wikipedia ist hier erreichbar)
"""
import json, sys, os, re, urllib.request, urllib.parse

DATEN = sys.argv[1]
URLS = "--urls" in sys.argv

META = {
    "titel": "Elektronik-Werkstatt",
    "untertitel": "Schritt für Schritt vom ersten Stromkreis bis zur Reparatur alter Geräte",
    "version": "1.0",
    "stand": "2026-11-29",
    "sprache": "de",
    "zielgruppe": "Laien ohne Vorwissen, die alte Geräte (Unterhaltungselektronik, Musikinstrumente, Spielkonsolen, Haushaltskleingeräte) verstehen und Kleinspannungs-Fehler selbst beheben wollen.",
    "aufbau": "47 Lektionen in 5 Modulen, aufeinander aufbauend. Jede Lektion: kurze Erklärung in eigenen Worten, Merksatz, eine Übung im Browser, 3 Quizfragen mit Erklärung, Sicherheitshinweis (falls nötig) und Quellen zum Weiterlesen.",
    "module": [
        {"id": "A", "titel": "Grundlagen der Elektrizität", "kurz": "Strom, Spannung, Widerstand, Leistung, Schaltungen"},
        {"id": "B", "titel": "Bauteile erkennen", "kurz": "Was steckt auf der Platine und wie liest man es"},
        {"id": "C", "titel": "Pläne lesen und messen", "kurz": "Schaltplan, Datenblatt, Multimeter"},
        {"id": "D", "titel": "Werkstatt-Praxis", "kurz": "ESD, Werkzeug, Löten, Platinen, Kabel, Netzteile"},
        {"id": "E", "titel": "Reparieren", "kurz": "Fehlersuche, Alterung, Displays, Ersatzteile, Abschluss"}
    ],
    "sicherheitsgrundsatz": [
        "Gearbeitet wird nur an ausgesteckten Geräten bzw. ohne eingelegte Batterien.",
        "Netzteil-Bereich, Netzanschluss und Wechselrichter für Hintergrundbeleuchtungen (Leuchtfolie, Kaltkathodenröhre) werden nicht geöffnet und nicht angefasst – dort können auch nach dem Ausstecken gefährliche Spannungen anliegen.",
        "Elkos im Netzteil werden nicht selbst entladen oder kurzgeschlossen; Warten allein ist keine Garantie. Netzseitige Fehler gehören in eine Fachwerkstatt oder zu einer Elektrofachkraft.",
        "Spannung und Strom werden nur an Batterien und an Geräten mit externer Kleinspannungsversorgung gemessen.",
        "Nach Eingriffen an netzbetriebenen Geräten: Sicherheitsprüfung durch eine Elektrofachkraft.",
        "Die App beschreibt keine Arbeiten unter Netzspannung oder Hochspannung."
    ],
    "orientierung_an_profis": [
        "Berufsausbildung (Elektroniker/in): erst Grundgrößen und Gesetze, dann Bauteile, dann Messtechnik, dann Praxis – Sicherheit von Anfang an. Diese Reihenfolge übernimmt der Lehrplan.",
        "Reparatur-Treffs (Repair-Cafés): gemeinsam reparieren, Sicherheit vor Ehrgeiz, einfache Ursachen zuerst, Grenzen kennen und an Fachleute abgeben. Daraus stammen die Lektionen Fehlersuche, Alterungsfehler und Abschluss.",
        "Reparaturanleitungen im Netz: Schritt für Schritt mit Bildern, Werkzeugliste, Schwierigkeitsgrad und Zeitangabe. Daraus stammen die Felder stufe und dauer_min sowie die Dokumentationsregel (Foto vor jedem Schritt)."
    ],
    "interaktiv_typen": {
        "regler": "Schieberegler/Drehknöpfe verändern Werte, das Ergebnis reagiert live (Zahl, Helligkeit, Farbe, Kurve).",
        "farbcode-spiel": "Farbringe lesen und selbst setzen, mit Zeit- und Serienwertung.",
        "schaltplan-puzzle": "Bauteile und Drähte per Ziehen verbinden, Verbindungen nachverfolgen.",
        "messgeraet-simulator": "Gezeichnetes Multimeter mit Drehschalter, Buchsen und Messspitzen; realistische Anzeigen und Warnungen bei falscher Bedienung.",
        "loet-quiz": "Gezeichnete Lötstellen beurteilen, Timing-Spiel für den Lötablauf.",
        "fehler-finden": "Szene oder Platine mit verstecktem Fehler; mit wenigen, logischen Schritten finden.",
        "zuordnen": "Paare bilden oder Karten den richtigen Feldern zuordnen (Memory, Typenschild, Ersatzteil).",
        "sortieren": "Karten in die richtige Reihenfolge bringen (Arbeitsschritte, Werte).",
        "entscheidungsbaum": "Wischkarten mit Ja/Nein-Fragen, am Ende ein Weg mit Aufwandsanzeige."
    },
    "hinweise_fuer_den_bau": [
        "Alle Grafiken (Bauteile, Platinen, Messgerät, Displays) als eigene SVG-Zeichnungen, keine Fotos fremder Quellen und keine Emoji.",
        "Animationen nur über transform und opacity (z. B. Strompunkte, aufblähender Elko, umklappender Relais-Anker).",
        "Keine Marken- oder Produktnamen in der Oberfläche; Bauteilreihen wie 78xx sind allgemeine Typbezeichnungen.",
        "Lektionen nacheinander freischalten; Lektion 1 (Sicherheit) ist Pflicht und wird vor Modul D und E kurz wiederholt.",
        "Quizfragen eignen sich für Wiederholung in Abständen; Antworten in der App mischen, richtig ist 0-basiert.",
        "Daten erst laden, wenn ein Modul geöffnet wird (z. B. je Modul eine Datei), damit die App schnell startet.",
        "Was im Browser nicht geht (echtes Messen, echtes Löten), offen sagen: Die Übungen sind Simulationen, sie ersetzen keine Praxis mit echtem Werkzeug."
    ],
    "schema_lektion": {
        "id": "eindeutiger Kurzname (a-z, 0-9, Bindestrich)",
        "nr": "laufende Nummer 1..n in Lernreihenfolge",
        "modul": "A..E",
        "titel": "kurzer Titel",
        "ziel": "ein Satz: was man danach kann",
        "erklaerung": "eigene, einfache Worte",
        "merksatz": "ein Satz zum Merken",
        "interaktiv": "{typ, titel, ablauf, daten?}",
        "quiz": "genau 3 × {frage, antworten[4], richtig (0-basiert), erklaerung}",
        "sicherheit": "null oder {stufe: hinweis|achtung|gefahr, text}",
        "quellen": "[{titel, url}] – nur geprüfte, erreichbare Seiten",
        "dauer_min": "geschätzte Minuten",
        "stufe": "1 leicht, 2 mittel, 3 fortgeschritten"
    },
    "quellen_allgemein": [
        {"titel": "Wikipedia: Elektronik", "url": "https://de.wikipedia.org/wiki/Elektronik", "geprueft": True},
        {"titel": "Wikipedia: Elektroniker (Ausbildungsberuf)", "url": "https://de.wikipedia.org/wiki/Elektroniker", "geprueft": True},
        {"titel": "Wikipedia: Repair-Café", "url": "https://de.wikipedia.org/wiki/Repair-Café", "geprueft": True},
        {"titel": "Wikipedia: Fünf Sicherheitsregeln", "url": "https://de.wikipedia.org/wiki/Fünf_Sicherheitsregeln", "geprueft": True},
        {"titel": "Netzwerk Reparatur-Initiativen (Startseite)", "url": "https://www.reparatur-initiativen.de/", "geprueft": False},
        {"titel": "Repair Café International (Startseite)", "url": "https://www.repaircafe.org/", "geprueft": False},
        {"titel": "Freie Reparaturanleitungen (Startseite)", "url": "https://www.ifixit.com/", "geprueft": False}
    ],
    "offene_punkte": [
        "Aus der Recherche-Umgebung waren nur Wikipedia-Seiten erreichbar. Die drei Startseiten mit geprueft=false bitte vor Veröffentlichung einmal öffnen; tiefere Links zu Lernseiten anderer Anbieter wurden bewusst weggelassen.",
        "Zahlenangaben sind typische Richtwerte (z. B. LED-Spannungen, Löttemperaturen); die App sollte jeweils auf das Datenblatt verweisen."
    ]
}

PFLICHT = ["id", "modul", "titel", "ziel", "erklaerung", "merksatz", "interaktiv", "quiz", "sicherheit", "quellen", "dauer_min", "stufe"]
VERBOTEN = ["xander", "yamaha", "psr", "ifixit", "apple", "fluke", "weller", "ersa", "hakko", "wd-40", "wd40", "kontakt 60", "casio", "roland", "korg", "hitachi", "sony", "samsung", "iphone"]

def pruefe(lekt):
    fehler = []
    ids = set()
    for l in lekt:
        for k in PFLICHT:
            if k not in l:
                fehler.append(f"{l.get('id')}: Feld {k} fehlt")
        if not re.fullmatch(r"[a-z0-9-]+", l["id"]): fehler.append(f"{l['id']}: id-Format")
        if l["id"] in ids: fehler.append(f"{l['id']}: doppelt")
        ids.add(l["id"])
        if l["modul"] not in "ABCDE": fehler.append(f"{l['id']}: modul")
        if len(l["quiz"]) != 3: fehler.append(f"{l['id']}: quiz != 3")
        for q in l["quiz"]:
            if len(q["antworten"]) != 4: fehler.append(f"{l['id']}: antworten != 4")
            if not (0 <= q["richtig"] < len(q["antworten"])): fehler.append(f"{l['id']}: richtig-Index")
            if len(set(q["antworten"])) != len(q["antworten"]): fehler.append(f"{l['id']}: doppelte Antwort")
            for k in ("frage", "erklaerung"):
                if not q.get(k): fehler.append(f"{l['id']}: quiz.{k} leer")
        i = l["interaktiv"]
        if i.get("typ") not in META["interaktiv_typen"]: fehler.append(f"{l['id']}: interaktiv.typ {i.get('typ')}")
        for k in ("titel", "ablauf"):
            if not i.get(k): fehler.append(f"{l['id']}: interaktiv.{k}")
        s = l["sicherheit"]
        if s is not None and (s.get("stufe") not in ("hinweis", "achtung", "gefahr") or not s.get("text")):
            fehler.append(f"{l['id']}: sicherheit")
        if not l["quellen"]: fehler.append(f"{l['id']}: keine quellen")
        for q in l["quellen"]:
            if not q["url"].startswith("https://"): fehler.append(f"{l['id']}: url {q['url']}")
        # Oberflaechentexte ohne Quellen auf Marken/Namen pruefen
        txt = json.dumps({k: v for k, v in l.items() if k != "quellen"}, ensure_ascii=False).lower()
        for w in VERBOTEN:
            if re.search(r"(?<![a-zäöüß])" + re.escape(w) + r"(?![a-zäöüß])", txt):
                fehler.append(f"{l['id']}: verbotenes Wort '{w}'")
        if '"' in "".join([l["erklaerung"], l["merksatz"], l["ziel"]]): fehler.append(f"{l['id']}: ASCII-Anfuehrungszeichen im Text")
    return fehler

def wiki_pruefen(urls):
    """Prueft Wikipedia-URLs gebuendelt (max. 40 Titel je Anfrage) per API. Rueckgabe: {url: (status, kanonischer Titel)}."""
    import time
    erg, gruppen = {}, {}
    for u in urls:
        m = re.match(r"https://(de|en)\.wikipedia\.org/wiki/(.+)", u)
        if not m:
            erg[u] = ("nicht-wikipedia", None); continue
        gruppen.setdefault(m.group(1), []).append((u, urllib.parse.unquote(m.group(2)).replace("_", " ")))
    for lang, liste in gruppen.items():
        for i in range(0, len(liste), 40):
            teil = liste[i:i+40]
            api = f"https://{lang}.wikipedia.org/w/api.php?action=query&format=json&redirects=1&titles=" + urllib.parse.quote("|".join(t for _, t in teil))
            for versuch in range(5):
                try:
                    req = urllib.request.Request(api, headers={"User-Agent": "lehrplan-pruefung/1.0"})
                    with urllib.request.urlopen(req, timeout=30) as r:
                        d = json.load(r)
                    break
                except Exception as e:
                    if versuch == 4: raise
                    time.sleep(5 * (versuch + 1))
            q = d["query"]
            norm = {x["from"]: x["to"] for x in q.get("normalized", [])}
            redir = {x["from"]: x["to"] for x in q.get("redirects", [])}
            vorhanden = {p["title"] for pid, p in q["pages"].items() if pid != "-1" and "missing" not in p}
            for u, t in teil:
                t1 = norm.get(t, t); t2 = redir.get(t1, t1)
                erg[u] = ("ok", t2) if t2 in vorhanden else ("fehlt", None)
            time.sleep(2)
    return erg

def main():
    lekt = []
    for n in range(1, 6):
        with open(os.path.join(DATEN, "teile", f"teil{n}.json"), encoding="utf-8") as f:
            lekt += json.load(f)
    out = []
    for nr, l in enumerate(lekt, 1):
        neu = {"id": l["id"], "nr": nr}
        neu.update({k: v for k, v in l.items() if k != "id"})
        # richtige Antwort deterministisch auf Position 0..3 verteilen (sonst steht sie fast immer an Stelle 2)
        import hashlib
        for q in neu["quiz"]:
            richtig = q["antworten"][q["richtig"]]
            rest = [a for j, a in enumerate(q["antworten"]) if j != q["richtig"]]
            ziel = hashlib.md5(q["frage"].encode("utf-8")).digest()[0] % len(q["antworten"])
            q["antworten"] = rest[:ziel] + [richtig] + rest[ziel:]
            q["richtig"] = ziel
        out.append(neu)
    fehler = pruefe(out)
    if URLS:
        alle = sorted({q["url"] for l in out for q in l["quellen"]} | {q["url"] for q in META["quellen_allgemein"] if q["geprueft"]})
        bericht = wiki_pruefen(alle)
        for u, (st, tt) in bericht.items():
            if st != "ok":
                fehler.append(f"URL {st}: {u}")
            else:
                soll = urllib.parse.unquote(u.split("/wiki/")[1]).replace("_", " ")
                if soll != tt:
                    fehler.append(f"URL leitet um: {u} -> {tt}")
        with open(os.path.join(os.path.dirname(__file__), "url-bericht.json"), "w", encoding="utf-8") as f:
            json.dump(bericht, f, ensure_ascii=False, indent=1)
    plan = dict(META)
    plan["anzahl_lektionen"] = len(out)
    plan["dauer_gesamt_min"] = sum(l["dauer_min"] for l in out)
    plan["lektionen"] = out
    ziel = os.path.join(DATEN, "lehrplan.json")
    with open(ziel, "w", encoding="utf-8") as f:
        json.dump(plan, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print(f"{len(out)} Lektionen, {plan['dauer_gesamt_min']} min, {os.path.getsize(ziel)} Bytes -> {ziel}")
    for m in META["module"]:
        print(" ", m["id"], m["titel"], sum(1 for l in out if l["modul"] == m["id"]))
    print("FEHLER:" if fehler else "keine Fehler")
    for x in fehler:
        print("  ", x)

main()
