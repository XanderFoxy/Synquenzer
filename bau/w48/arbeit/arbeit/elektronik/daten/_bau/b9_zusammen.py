#!/usr/bin/env python3
# Baustein 9: Teile zusammenführen, prüfen, reparatur.json schreiben.
import json, os, re, sys
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L = lambda n: json.load(open(os.path.join(D, n)))
quellen = L("_quellen.json")
baeume = L("_teil1_baeume.json")
fehler = L("_teil2_fehler.json")
t3 = L("_teil3_ersatz.json")
t45 = L("_teil45.json")

fehler_ids = {f["id"] for f in fehler}
ersatz_ids = {e["id"] for e in t3["beschaffen"] + t3["nachbau"]}
baum_ids = {b["id"] for b in baeume}
probleme = []
benutzt = set()

def qcheck(obj, wo):
    q = obj.get("quellen")
    if not q: probleme.append(f"keine Quellen: {wo}")
    for i in q or []:
        if i not in quellen: probleme.append(f"unbekannte Quelle {i}: {wo}")
        benutzt.add(i)

for b in baeume:
    kn = b["knoten"]
    if b["start"] not in kn: probleme.append(f"Start fehlt: {b['id']}")
    seen, stack = set(), [b["start"]]
    while stack:
        k = stack.pop()
        if k in seen: continue
        seen.add(k)
        for a in kn[k].get("antworten", []): stack.append(a["weiter"])
    for kid, k in kn.items():
        qcheck(k, f"{b['id']}/{kid}")
        if kid not in seen: probleme.append(f"unerreichbar: {b['id']}/{kid}")
        if k["art"] == "pruefung":
            if len(k["antworten"]) < 2: probleme.append(f"zu wenige Antworten: {b['id']}/{kid}")
            for a in k["antworten"]:
                if a["weiter"] not in kn: probleme.append(f"Ziel fehlt {a['weiter']}: {b['id']}/{kid}")
        else:
            if "antworten" in k: probleme.append(f"Ergebnis mit Antworten: {b['id']}/{kid}")
            v = k.get("verweis")
            if v:
                if v.startswith("baum:"):
                    if v[5:] not in baum_ids: probleme.append(f"Baum-Verweis fehlt {v}")
                elif v not in fehler_ids | ersatz_ids: probleme.append(f"Verweis fehlt {v}: {b['id']}/{kid}")
for f in fehler: qcheck(f, "fehler/" + f["id"])
qcheck(t3["ablauf"], "ersatz/ablauf")
for e in t3["beschaffen"] + t3["nachbau"]: qcheck(e, "ersatz/" + e["id"])
for s in t45["sicherheit"]: qcheck(s, "sicherheit/" + s["id"])
qcheck(t45["werkzeug"], "werkzeug")
for st in t45["werkzeug"]["stufen"]:
    for w in st["teile"]:
        qcheck(w, "werkzeug/" + w["id"])
        p = w["preis_eur"]
        if not (0 < p["von"] <= p["bis"]): probleme.append("Preis unplausibel " + w["id"])
for r in t45["recht"]: qcheck(r, "recht/" + r["id"])

# Nicht benutzte Quellen weglassen (schlank halten)
unbenutzt = sorted(set(quellen) - benutzt)
quellen_out = {k: v for k, v in quellen.items() if k in benutzt}

meta = {
 "titel": "Elektronik-Werkstatt: Reparatur-Methodik für alte Geräte",
 "version": 1,
 "stand": "2026-11-29",
 "sprache": "de",
 "zweck": "Datengrundlage für eine Lern- und Reparatur-App: systematische Fehlersuche, typische Fehler der 80er/90er, Ersatzteile und Nachbau, Werkzeug, Rechtliches.",
 "hinweise": [
  "Messwerte mit \"richtwert\": true sind grobe Orientierung. Maßgeblich sind Schaltplan, Service-Handbuch und Datenblatt des jeweiligen Geräts.",
  "Preise sind Schätzungen (\"schaetzung\": true), keine Angebote.",
  "Felder \"unsicher\" kennzeichnen Aussagen, die in den verlinkten Quellen nicht belegt sind.",
  "Rechtliche Abschnitte sind allgemeine Information, keine Rechtsberatung.",
  "Texte sind eigene Zusammenfassungen; Quellen werden verlinkt, nicht kopiert. Oberflächentexte enthalten keine Marken- oder Produktnamen; Quellentitel und Links können sie enthalten.",
  "Knoten mit \"gefahr\": \"netz\" oder \"hochspannung\" in der App sichtbar warnen."
 ],
 "schema": {
  "quellen": "Objekt id -> {titel, url, art, sprache}; überall wird per id verwiesen.",
  "sicherheit": "Liste {id, regel, warum, quellen}.",
  "baeume": "Liste {id, titel, symptom, vorab, start, knoten}. knoten: id -> Prüfknoten {art:'pruefung', titel, pruefen, messen?{geraet, wo, soll, richtwert?}, frage, antworten[{text, weiter}], gefahr?, tipp?, quellen} oder Ergebnisknoten {art:'ergebnis', titel, diagnose, tun[], verweis?, profi_empfohlen, gefahr?, quellen}. verweis = id aus fehler, ersatzteile.beschaffen/nachbau oder 'baum:<id>'.",
  "fehler": "Liste {id, titel, kurz, warum, erkennen[], messen?, loesung[], vorsicht[], unsicher?, recht?, schwierigkeit 1-3, material[], quellen}.",
  "ersatzteile": "{ablauf{titel, schritte[], quellen}, beschaffen[{id, titel, was, vorteile[], tipps[], quellen}], nachbau[{id, titel, wann_sinnvoll[], wann_nicht[], schritte[]|wege[], pruefliste?, hinweis?, quellen}]}.",
  "werkzeug": "{hinweis_preise, stufen[{id, titel, fuer, teile[{id, name, wofuer, worauf_achten[], preis_eur{von, bis, schaetzung}, quellen}]}], quellen}.",
  "recht": "Liste {id, titel, kern, legal?[], nicht?[], hinweis?, quellen}."
 },
 "zaehler": {}
}
out = {"meta": meta, "sicherheit": t45["sicherheit"], "baeume": baeume, "fehler": fehler,
       "ersatzteile": t3, "werkzeug": t45["werkzeug"], "recht": t45["recht"], "quellen": quellen_out}
meta["zaehler"] = {"baeume": len(baeume), "knoten": sum(len(b["knoten"]) for b in baeume),
                   "fehler": len(fehler), "beschaffen": len(t3["beschaffen"]), "nachbau": len(t3["nachbau"]),
                   "werkzeuge": sum(len(s["teile"]) for s in t45["werkzeug"]["stufen"]),
                   "sicherheitsregeln": len(t45["sicherheit"]), "recht": len(t45["recht"]), "quellen": len(quellen_out)}

# Oberflächen-Check: Marken/Produktnamen und Emoji außerhalb der Quellenliste
txt = json.dumps({k: v for k, v in out.items() if k != "quellen"}, ensure_ascii=False)
marken = ["Yamaha", "Roland", "Korg", "Akai", "Kurzweil", "Gotek", "FlashFloppy", "DeoxIT", "Deoxit", "Fluke", "Weller", "Ersa", "Chemtronics", "CAIG", "Kapton", "TL866", "Nord", "iFixit", "Teensy", "Arduino", "KiCad", "eBay", "Kleinanzeigen.de", "PSR", "Casio", "Ensoniq", "Raspberry"]
for m in marken:
    if re.search(r"\b" + re.escape(m) + r"\b", txt): probleme.append("Marke in Oberflächentext: " + m)
if re.search("[\U0001F300-\U0001FAFF☀-➿]", txt): probleme.append("Emoji gefunden")

ziel = os.path.join(D, "reparatur.json")
json.dump(out, open(ziel, "w"), ensure_ascii=False, indent=1)
json.load(open(ziel))  # Gegenprobe: gültiges JSON
print("unbenutzte Quellen (weggelassen):", unbenutzt)
print("Zähler:", meta["zaehler"])
print("Größe:", os.path.getsize(ziel), "Bytes")
if probleme:
    print("PROBLEME:"); [print(" -", p) for p in probleme]; sys.exit(1)
print("OK: alle Prüfungen bestanden")
