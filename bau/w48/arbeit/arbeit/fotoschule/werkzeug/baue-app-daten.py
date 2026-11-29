#!/usr/bin/env python3
"""Baut aus arbeit/fotoschule/daten/ die schlanken App-Daten in app/daten/ (Index + je Kapitel eine Datei)."""
import json, os, re, sys
H = os.path.dirname(os.path.abspath(__file__))
D = os.path.join(H, '..', 'daten'); A = os.path.join(H, '..', 'app', 'daten')
os.makedirs(A, exist_ok=True)
L = json.load(open(os.path.join(D, 'lektionen.json')))
# Alte Vorschlags-IDs (aufgaben/kamera/ausruestung) -> echte Lektions-IDs
MAP = {
 'l01-kamera-kennen': 'linse-und-halten', 'l02-fokus-belichtung': 'fokus-belichtung-sperren',
 'l03-licht-lesen': 'lichtrichtung', 'l04-komposition-grundlagen': 'drittelregel',
 'l05-komposition-linien-rahmen': 'fuehrende-linien', 'l06-perspektive': 'perspektive-wechseln',
 'l07-brennweite': 'objektiv-statt-digitalzoom', 'l08-portraet': 'genre-portraet',
 'l09-nacht-wenig-licht': 'nachtmodus', 'l10-bewegung': 'genre-bewegung',
 'l11-makro-details': 'genre-produkt', 'l12-pro-modus-raw': 'raw-formate',
 'l13-bearbeitung': 'bearbeitung-reihenfolge', 'l14-bildgeschichte': 'abschluss-auswahl-serie'}
ids = {l['id'] for l in L['lektionen']}
def umschl(o):
    if isinstance(o, dict):
        return {k: (MAP.get(v, v) if k == 'lektion_id' and isinstance(v, str) else umschl(v)) for k, v in o.items()}
    if isinstance(o, list): return [umschl(x) for x in o]
    return o
def schreib(n, o):
    p = os.path.join(A, n)
    with open(p, 'w', encoding='utf-8') as f: json.dump(o, f, ensure_ascii=False, separators=(',', ':'))
    return os.path.getsize(p)
gr = {}
lk = {l['id']: l for l in L['lektionen']}
pfad = {'stand': L['stand'], 'hinweise': L['hinweise'], 'handbuecher': L['hersteller_handbuecher_ungeprueft'], 'kapitel': []}
for k in L['kapitel']:
    pfad['kapitel'].append({'id': k['id'], 'titel': k['titel'], 'kurz': k['kurz'],
        'lektionen': [{'id': i, 'nr': lk[i]['nr'], 'titel': lk[i]['titel'], 'ziel': lk[i]['ziel'], 'typ': lk[i]['interaktiv']['typ'], 'b': lk[i]['interaktiv']['baustein']} for i in k['lektionen']]})
    gr['l-' + k['id'] + '.json'] = schreib('l-' + k['id'] + '.json', {'kapitel': k['id'], 'lektionen': [lk[i] for i in k['lektionen']]})
gr['pfad.json'] = schreib('pfad.json', pfad)
for n in ['kamera-funktionen.json', 'aufgaben.json', 'ausruestung.json']:
    o = umschl(json.load(open(os.path.join(D, n))))
    s = json.dumps(o, ensure_ascii=False)
    for m in set(re.findall(r'"lektion_id": "([^"]+)"', s)):
        if m not in ids and not m.startswith('passende'): print('WARN unbekannte lektion_id', n, m); sys.exit(1)
    gr[n.replace('-funktionen', '')] = schreib(n.replace('-funktionen', ''), o)
print(json.dumps(gr, indent=1)); print('Summe', sum(gr.values()))
