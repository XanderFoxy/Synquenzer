#!/usr/bin/env python3
"""Baut daten/neu/afrika.json aus den Bausteinen in daten/neu/bau-afrika.json/XX.json.
Kompaktformat in den Bausteinen:
  z  = ["menge|einheit|zutat", ...]   -> zutaten
  q  = ["titel|url", ...]             -> quellen
  bv = ["wer|was", ...]               -> beruehmte_versionen
  wb / wbg                            -> weltberuehmt / weltberuehmt_grund
  referenz.q = ["titel|url"]          -> referenz.quelle
  korrekturen[].quelle darf String sein.
"""
import json, os, sys, glob

BASIS = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # daten/neu
BAU = os.path.join(BASIS, 'bau-afrika.json')
ZIEL = os.path.join(BASIS, 'afrika.json')

REIHENFOLGE = ["AO", "GQ", "ET", "BJ", "BW", "BF", "BI", "CV", "CD", "DJ", "CI", "ER", "SZ", "GA", "GM", "GH", "GN", "GW", "CM", "KE", "KM", "LS", "LR", "MG", "MW", "ML", "MR", "MU", "MZ", "NA", "NE", "NG", "CG", "RW", "ZM", "ST", "SN", "SC", "SL", "ZW", "SO", "ZA", "SS", "TZ", "TG", "TD", "UG", "CF"]
EINHEITEN = {"Zehe","g","kg","ml","l","EL","TL","Stk","Zehen","Bund","Prise","Blatt","Scheiben","Zweige","Dose","Stange","Handvoll","Pck"}
SCHWIER = {"leicht","mittel","anspruchsvoll"}
MASSSTAB = ("weltberuehmt = true nur, wenn das Gericht unter seinem Namen (oder direkter Übersetzung) auf mehreren Kontinenten "
            "bekannt und außerhalb des Herkunftslandes verbreitet erhältlich ist (Restaurants, Bäckereien, Supermärkte), "
            "nicht nur in Lokalen mit Landesküche.")

fehler = []

def zahl(s):
    s = s.strip().replace(',', '.')
    try:
        f = float(s)
    except ValueError:
        fehler.append('menge keine Zahl: ' + s); return 0
    return int(f) if f == int(f) else f

def quellen(lst, wo):
    out = []
    for e in lst:
        if isinstance(e, dict):
            out.append(e); continue
        t, _, u = e.rpartition('|')
        if not u.startswith('http'):
            fehler.append(f'{wo}: Quelle ohne URL: {e}')
        out.append({"titel": t.strip(), "url": u.strip()})
    return out

def gericht(g, wo):
    o = {}
    for k in ["name","original","kurz","herkunft","urrezept","heute"]:
        if not g.get(k):
            fehler.append(f'{wo}: Feld {k} fehlt')
        o[k] = g.get(k, "")
    o["echt_tipps"] = g.get("echt_tipps", [])
    bv = []
    for e in g.get("bv", []):
        w, _, was = e.partition('|')
        bv.append({"wer": w.strip(), "was": was.strip()})
    o["beruehmte_versionen"] = bv
    zt = []
    for e in g.get("z", []):
        teile = e.split('|')
        if len(teile) != 3:
            fehler.append(f'{wo}: Zutat falsch: {e}'); continue
        m, ei, zu = teile
        if ei.strip() not in EINHEITEN:
            fehler.append(f'{wo}: Einheit unbekannt: {ei}')
        zt.append({"menge": zahl(m), "einheit": ei.strip(), "zutat": zu.strip()})
    o["zutaten"] = zt
    o["portionen"] = g.get("portionen", 4)
    o["schritte"] = g.get("schritte", [])
    o["zeit_min"] = g.get("zeit_min", 0)
    o["schwierigkeit"] = g.get("schwierigkeit", "mittel")
    if o["schwierigkeit"] not in SCHWIER:
        fehler.append(f'{wo}: schwierigkeit {o["schwierigkeit"]}')
    o["quellen"] = quellen(g.get("q", []), wo)
    o["weltberuehmt"] = bool(g.get("wb", False))
    o["weltberuehmt_grund"] = g.get("wbg", "")
    if not o["weltberuehmt_grund"]:
        fehler.append(f'{wo}: weltberuehmt_grund fehlt')
    if len(zt) < 3 or len(o["schritte"]) < 3 or not o["quellen"] or not o["zeit_min"]:
        fehler.append(f'{wo}: Rezept unvollständig')
    return o

laender = []
gefunden = {os.path.basename(p)[:-5]: p for p in glob.glob(os.path.join(BAU, '*.json'))}
for iso in REIHENFOLGE:
    if iso not in gefunden:
        fehler.append(f'FEHLT Land {iso}'); continue
    d = json.load(open(gefunden[iso], encoding='utf-8'))
    r = d["referenz"]
    ref = {"name_des_gerichts": r["name_des_gerichts"], "schon_vorhanden": bool(r["schon_vorhanden"]),
           "warum": r["warum"], "quelle": quellen(r.get("q", r.get("quelle", [])), iso + ' referenz')}
    kor = []
    for k in d.get("korrekturen", []):
        k2 = dict(k)
        if isinstance(k2.get("quelle"), list):
            k2["quelle"] = " ".join(x.rpartition('|')[2] if isinstance(x, str) else x.get('url', '') for x in k2["quelle"])
        kor.append(k2)
    neue = [gericht(g, f'{iso}/{g.get("name","?")}') for g in d.get("neue_gerichte", [])]
    if r.get("verweis"):
        ref["verweis"] = r["verweis"]
    if not ref["schon_vorhanden"] and not ref.get("verweis") and not any(n["name"] == ref["name_des_gerichts"] for n in neue):
        fehler.append(f'{iso}: Referenz {ref["name_des_gerichts"]} weder vorhanden noch unter neuen Gerichten (Name exakt gleich)')
    laender.append({"land": d["land"], "iso2": iso, "referenz": ref, "korrekturen": kor,
                    "neue_gerichte": neue, "weltberuehmt_vorhandene": d.get("weltberuehmt_vorhandene", [])})

ges = {"region": "Afrika südlich der Sahara – Ergänzung (Referenzgerichte, neue Gerichte, Korrekturen)",
       "stand": "2026-11-29", "weltberuehmt_massstab": MASSSTAB, "laender": laender}
json.dump(ges, open(ZIEL, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.load(open(ZIEL, encoding='utf-8'))
n = sum(len(l["neue_gerichte"]) for l in laender)
k = sum(len(l["korrekturen"]) for l in laender)
wb = sum(1 for l in laender for g in l["neue_gerichte"] if g["weltberuehmt"])
print(f'Länder {len(laender)}, neue Gerichte {n}, Korrekturen {k}, weltberühmt neu {wb}, Datei {os.path.getsize(ZIEL)} B')
for f in fehler:
    print('FEHLER', f)
