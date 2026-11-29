import json, sys, re
sys.path.insert(0, '.')
from umdenker_musik_teil1 import K1
from umdenker_musik_teil2 import K2
from umdenker_musik_teil3 import K3
kat = K1 + K2 + K3
from umdenker_musik_extra import EXTRA
for k in kat:
    erh, erg, ek, hin = EXTRA[k["id"]]
    g = k["gral"]
    neu = {}
    for kk, vv in g.items():
        neu[kk] = vv
        if kk == "preis_hinweis": neu["erhaeltlich"] = erh
    if "erhaeltlich" not in neu: neu["erhaeltlich"] = erh
    k["gral"] = neu
    u = k["umdenken"]
    k["umdenken"] = {"altes_konzept": u["altes_konzept"], "neuer_ansatz": u["neuer_ansatz"], "ausschlaggebendes_argument": u["ausschlaggebendes_argument"], "was_daraus_wurde": u["was_daraus_wurde"], "ergebnis": erg, "erbe_heute": u["erbe_heute"], "erbe_kauf": ek}
    if hin:
        neu2 = {}
        for kk, vv in k.items():
            neu2[kk] = vv
            if kk == "sicherheit": neu2["sicherheit_hinweis"] = hin
        k.clear(); k.update(neu2)
assert set(EXTRA) == {k["id"] for k in kat}
daten = {
  "bereich": "Umdenker – Musik und Klang",
  "art": "umdenker",
  "stand": "Nov 2026",
  "beschreibung": "Produkte, die ein Konzept, das längst funktionierte, aus einer ganz neuen Richtung bedienbar gemacht haben – und genau damit gegen ihre Konkurrenz gewonnen (oder ehrlich: verloren) haben. Je Eintrag: das Umdenken, das ausschlaggebende Argument, was daraus wurde und wer es heute am besten umsetzt.",
  "erstellt": "2026-11-29",
  "felder_hinweis": "preis_ca_eur = heutiger Euro-Preis, null wenn nicht belegt (dann preis_hinweis lesen). ergebnis: erfolg | teilerfolg | misserfolg. erbe_kauf = konkrete Kauf-Empfehlung zum heutigen Erben. xanders_wahl markiert Xanders eigene Geräte (OP-Z/OP-XY).",
  "methodik": "WebSearch in Fachpresse (Sound On Sound, MusicRadar, MusicTech, CDM, Engadget), Wikipedia/Britannica, Herstellerseiten, Behörden-Meldungen (FDA via Presse), Testseiten (rtings) und Musiker-Foren (Elektronauts). Reddit nicht direkt abrufbar. Keine Affiliate-Links. Eigene Formulierungen.",
  "hinweise": ["Ergebnis ehrlich bewertet: Der Erfinder gewinnt nicht immer (ROLI, TR-808 als Produkt, OP-Z ohne Display).", "Euro-Preise nur, wo belegt; sonst null mit preis_hinweis.", "Wo ein ‚Erster‘-Anspruch nicht eindeutig ist (EssenceFM, djay Neural Mix, Melodyne DNA), steht das in sicherheit_hinweis."],
  "kategorien": kat,
}
fehler = []
ids = set()
for k in kat:
    for f in ["id","name","warum_wichtig","gral","umdenken","alternativen","quellen","sicherheit"]:
        if f not in k: fehler.append(f"{k.get('id')}: fehlt {f}")
    if k["id"] in ids: fehler.append("doppelt " + k["id"])
    ids.add(k["id"])
    g = k["gral"]
    for f in ["produkt","hersteller","jahr","preis_ca_eur","warum","einzigartig","links"]:
        if f not in g: fehler.append(f"{k['id']}: gral fehlt {f}")
    for f in ["was_nur_er_kann","gegenueber","beleg"]:
        if f not in g["einzigartig"]: fehler.append(f"{k['id']}: einzigartig fehlt {f}")
    for f in ["altes_konzept","neuer_ansatz","ausschlaggebendes_argument","was_daraus_wurde","erbe_heute"]:
        if f not in k["umdenken"]: fehler.append(f"{k['id']}: umdenken fehlt {f}")
    if k["sicherheit"] not in ("belegt","teilweise","aus_wissen"): fehler.append(k["id"]+": sicherheit")
    if len(k["quellen"]) < 2: fehler.append(k["id"]+": <2 Quellen")
    for q in k["quellen"]:
        if q["art"] not in ("test","reddit","hersteller","presse"): fehler.append(k["id"]+": art "+q["art"])
    urls = [l["url"] for l in g["links"]] + [q["url"] for q in k["quellen"]]
    for u in urls:
        if not u.startswith("https://"): fehler.append(k["id"]+": url "+u)
        if re.search(r"[?&](tag|ref|aff|affiliate|partner)=", u, re.I): fehler.append(k["id"]+": affiliate? "+u)
print("Kategorien:", len(kat))
print("Fehler:", fehler or "keine")
ziel = sys.argv[1]
with open(ziel, "w", encoding="utf-8") as fh:
    json.dump(daten, fh, ensure_ascii=False, indent=1)
