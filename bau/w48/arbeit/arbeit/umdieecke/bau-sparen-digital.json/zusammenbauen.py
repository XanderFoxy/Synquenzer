import json, re, os, sys
B = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.path.dirname(B), "daten", "sparen-digital.json")
kniffe = []
for i in range(1, 4):
    kniffe += json.load(open(os.path.join(B, f"teil{i}.json"), encoding="utf-8"))
UT = [
 ("app_web", "App oder Browser", "Dasselbe Digitale, nur an einer anderen Kasse gekauft."),
 ("kasse", "Schlau bezahlen", "Guthaben mit Bonus, Preiswecker und das Recht auf Rückgabe."),
 ("teilen", "Teilen, aber legal", "Familien- und Zusatzplätze statt doppelter Abos."),
 ("laufzeit", "Abos schlau takten", "Jahrespreis, Wechsel-Streaming und Kündigen mit einem Klick."),
 ("gleichwertig", "Gleiches Ergebnis, kleiner Preis", "Gleiches Netz, gleiche Dateien, gleiche Filme – ohne teures Abo."),
 ("bibliothek", "Bibliotheksausweis", "Bücher, Filme und Zeitungen digital – im Ausweis enthalten."),
 ("ermaessigung", "Ermäßigung mit Bescheid", "Was Bürgergeld, Studium oder kleines Einkommen öffnen."),
 ("mythen", "Spar-Mythen", "Was alle glauben – und was wirklich stimmt."),
 ("sicherheit", "Finger weg", "Verlockende Abkürzungen: warum nicht – und was stattdessen."),
]
fehler = []
ids = set()
req = ["id","unterthema","titel","ziel","ueblicher_weg","kniff","schritte","warum","kosten","zeit","kaufen","grenzen","gefahr","sicherheitshinweis","mythos","bild","quellen","beleg","beste_wahl"]
ut_ids = [u[0] for u in UT]
for k in kniffe:
    for r in req:
        if r not in k: fehler.append(f"{k.get('id')}: fehlt {r}")
    if k["id"] in ids: fehler.append(f"doppelte id {k['id']}")
    ids.add(k["id"])
    if k["unterthema"] not in ut_ids: fehler.append(f"{k['id']}: unbekanntes unterthema")
    if k["gefahr"] not in ("keine","vorsicht","finger_weg"): fehler.append(f"{k['id']}: gefahr")
    if k["gefahr"] in ("vorsicht","finger_weg") and not k.get("sicherheitshinweis"): fehler.append(f"{k['id']}: sicherheitshinweis fehlt")
    if k["gefahr"] == "finger_weg" and k["schritte"]: fehler.append(f"{k['id']}: finger_weg mit Schritten")
    if k["gefahr"] == "finger_weg" and k["beste_wahl"]: fehler.append(f"{k['id']}: finger_weg als beste_wahl")
    if k["gefahr"] != "finger_weg" and not k["schritte"]: fehler.append(f"{k['id']}: keine Schritte")
    if k["mythos"] and not k.get("was_stimmt"): fehler.append(f"{k['id']}: mythos ohne was_stimmt")
    if not k["mythos"] and "was_stimmt" in k: fehler.append(f"{k['id']}: was_stimmt ohne mythos")
    if k["beleg"] not in ("geprüft","aus_wissen"): fehler.append(f"{k['id']}: beleg")
    if not k["quellen"]: fehler.append(f"{k['id']}: keine quellen")
    for q in k["quellen"]:
        if set(q) != {"titel","url"}: fehler.append(f"{k['id']}: quellen-felder")
        if not q["url"].startswith("https://"): fehler.append(f"{k['id']}: url {q['url']}")
    for c in k["kaufen"]:
        if set(c) != {"was","wo","link"}: fehler.append(f"{k['id']}: kaufen-felder")
        if re.search(r"[?&](tag|ref|aff|affiliate|partner)=", c["link"]): fehler.append(f"{k['id']}: affiliate? {c['link']}")
    if k["bild"] is not None and set(k["bild"]) != {"commons_datei","lizenz","urheber"}: fehler.append(f"{k['id']}: bild-felder")
    if set(k["kosten"]) != {"ueblich_eur","kniff_eur","hinweis"}: fehler.append(f"{k['id']}: kosten-felder")
    if set(k["zeit"]) != {"ueblich_min","kniff_min"}: fehler.append(f"{k['id']}: zeit-felder")
    for f in ("ueblich_eur","kniff_eur"):
        v = k["kosten"].get(f)
        if v is not None and not isinstance(v,(int,float)): fehler.append(f"{k['id']}: kosten {f}")
    for f in ("ueblich_min","kniff_min"):
        v = k["zeit"].get(f)
        if v is not None and not isinstance(v,(int,float)): fehler.append(f"{k['id']}: zeit {f}")
    if len(k["titel"]) > 42: fehler.append(f"{k['id']}: titel zu lang ({len(k['titel'])})")
    txt = json.dumps(k, ensure_ascii=False)
    if '\\"' in txt: fehler.append(f"{k['id']}: gerade Anführungszeichen im Text")
    for ch in txt:
        if 0x1F300 <= ord(ch) <= 0x1FAFF or 0x2600 <= ord(ch) <= 0x27BF: fehler.append(f"{k['id']}: Emoji {ch!r}")
unterthemen = []
for uid, titel, beschr in UT:
    ks = [k["id"] for k in kniffe if k["unterthema"] == uid]
    bw = [k["id"] for k in kniffe if k["unterthema"] == uid and k["beste_wahl"]]
    if not ks: fehler.append(f"unterthema {uid}: leer")
    if uid != "sicherheit" and len(bw) != 1: fehler.append(f"unterthema {uid}: beste_wahl {bw}")
    if uid == "sicherheit" and bw: fehler.append("sicherheit hat beste_wahl")
    unterthemen.append({"id": uid, "titel": titel, "beschreibung": beschr, "kniffe": ks, "beste_wahl": bw[0] if bw else None})
if fehler:
    print("FEHLER:"); print("\n".join(fehler)); sys.exit(1)
z = {
 "kniffe": len(kniffe),
 "geprueft": sum(k["beleg"] == "geprüft" for k in kniffe),
 "aus_wissen": sum(k["beleg"] == "aus_wissen" for k in kniffe),
 "vorsicht": sum(k["gefahr"] == "vorsicht" for k in kniffe),
 "finger_weg": sum(k["gefahr"] == "finger_weg" for k in kniffe),
 "mythen": sum(bool(k["mythos"]) for k in kniffe),
 "mit_bild": sum(k["bild"] is not None for k in kniffe),
}
daten = {
 "bereich": "Digitales günstiger",
 "stand": "Nov 2026",
 "hinweis": "Preise sind Momentaufnahmen für Deutschland (Stand Nov 2026) und ändern sich bei Digital-Diensten oft; vor einem Abschluss den Preis auf der offiziellen Seite prüfen. Überschläge und Rechenbeispiele sind in kosten.hinweis als solche markiert. beleg \"geprüft\" = Kernaussage mit Quelle abgeglichen; \"aus_wissen\" = allgemeines Fachwissen ohne eigene Quellenprüfung; beleg_hinweis nennt Teile, die nur aus einer Quelle oder aus allgemeinem Wissen stammen. Nur legale Wege: Länder-/VPN-Tricks, Graumarkt-Codes und Generatoren stehen ausschließlich als finger_weg ohne Schritte darin. Dienstnamen (z. B. TikTok, Spotify) stehen nur in Texten und Quellen als Beispiel, die Titel sind markenfrei. Texte sind eigene Formulierungen. Bilder: keine passende frei lizenzierte Commons-Datei gewählt (bild = null), die App zeichnet eigene Illustrationen.",
 "felder": {
  "gefahr": ["keine", "vorsicht", "finger_weg"],
  "beleg": ["geprüft", "aus_wissen"],
  "was_stimmt": "nur bei mythos=true",
  "beleg_hinweis": "optional",
  "kosten": "ueblich_eur / kniff_eur je Einheit, die in kosten.hinweis steht (pro Monat, pro Jahr, pro Kauf)"
 },
 "zaehlung": z,
 "kniffe": kniffe,
 "unterthemen": unterthemen,
}
os.makedirs(os.path.dirname(OUT), exist_ok=True)
json.dump(daten, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.load(open(OUT, encoding="utf-8"))
print("OK", OUT, os.path.getsize(OUT), "Bytes", z)
