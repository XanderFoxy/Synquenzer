#!/usr/bin/env python3
"""Kopiert die Daten aus ../daten/ minifiziert nach ../app/daten/ und ergänzt Felder,
die die App braucht (Ports der Powerbanks, Volt/Polarität der Kabeltypen).
Aufruf: python3 bau/daten.py"""
import json, re, os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
QUELLE = os.path.join(HIER, '..', 'daten')
ZIEL = os.path.join(HIER, '..', 'app', 'daten')
os.makedirs(ZIEL, exist_ok=True)

def lade(n):
    with open(os.path.join(QUELLE, n + '.json'), encoding='utf-8') as f:
        return json.load(f)

def schreibe(n, d):
    t = json.dumps(d, ensure_ascii=False, separators=(',', ':'))
    with open(os.path.join(ZIEL, n + '.json'), 'w', encoding='utf-8') as f:
        f.write(t)
    print(f'{n}.json  {len(t.encode()) / 1024:.1f} KB')

def stufe(s):
    m = re.match(r'\s*(\d+(?:,\d+)?)V\s+(\d+(?:,\d+)?)A', s)
    if not m:
        raise ValueError('Stufe unlesbar: ' + s)
    return {'v': float(m.group(1).replace(',', '.')), 'a': float(m.group(2).replace(',', '.'))}

# ---------- Geräte ----------
g = lade('geraete')
ids = set()
for x in g['geraete']:
    assert x['id'] not in ids, x['id']
    ids.add(x['id'])
    assert re.fullmatch(r'[a-z0-9-]+', x['id']), x['id']
schreibe('geraete', g)

# ---------- Produkte ----------
p = lade('produkte')
for t in p['typen']:
    typ = t['typ']
    if t['art'] == 'pd_trigger':
        m = re.search(r'(\d+) V', typ); t['v'] = int(m.group(1))
    elif t['art'] == 'step_up_usb_a':
        m = re.search(r'→ (\d+) V', typ); t['v'] = int(m.group(1))
    else:
        t['v'] = None
    t['pol'] = 'mitte_plus' if 'Mitte +' in typ else ('mitte_minus' if 'Mitte −' in typ else None)
asins = set()
for x in p['produkte']:
    assert re.fullmatch(r'[A-Z0-9]{10}', x['asin']), x['asin']
    assert x['link'] == 'https://www.amazon.de/dp/' + x['asin'], x['link']
    asins.add(x['asin'])
    for q in x['passt_zu'] + x['passt_nicht']:
        assert q['geraet'] in ids, ('unbekanntes Gerät', q['geraet'])
schreibe('produkte', p)

# ---------- Powerbanks: Ports ausdrücklich je Modell (aus pd_stufen/ports abgelesen) ----------
pb = lade('powerbanks')
PORTS = {
    'ugreen-130w-20k': [('USB-C1', 'C', 'USB-C1'), ('USB-C2', 'C', 'USB-C2'), ('USB-A', 'A', 'USB-A')],
    'anker-165w-25k': [('USB-C-Kabel 1', 'C', 'USB-C (Kabel 1, Kabel 2, Buchse)'), ('USB-C-Kabel 2', 'C', 'USB-C (Kabel 1, Kabel 2, Buchse)'),
                       ('USB-C-Buchse', 'C', 'USB-C (Kabel 1, Kabel 2, Buchse)'), ('USB-A', 'A', 'USB-A')],
    'anker-prime-26k-300w': [('USB-C1', 'C', 'USB-C1 / USB-C2'), ('USB-C2', 'C', 'USB-C1 / USB-C2'), ('USB-A', 'A', 'USB-A')],
    'cuktech-20': [('USB-C1', 'C', 'USB-C1'), ('USB-C2', 'C', 'USB-C2'), ('USB-A', 'A', None)],
    'iniu-p63': [('USB-C1', 'C', 'USB-C1'), ('USB-C2', 'C', 'USB-C2'), ('USB-A', 'A', None)],
    'ecoflow-rapid-pro-27k': [('USB-C-Kabel', 'C', 'alle'), ('USB-C-Buchse', 'C', 'alle')],
    'anker-737-24k': [('USB-C1', 'C', 'USB-C1 / USB-C2'), ('USB-C2', 'C', 'USB-C1 / USB-C2'), ('USB-A', 'A', 'USB-A')],
    'anker-prime-20k-220w': [('USB-C1', 'C', 'USB-C1 / USB-C2'), ('USB-C2', 'C', 'USB-C1 / USB-C2'), ('USB-A', 'A', 'USB-A')],
    'anker-solix-c300-dc': [('USB-C 1', 'C', 'USB-C'), ('USB-C 2', 'C', 'USB-C'), ('USB-A', 'A', None), ('Kfz-Buchse 12 V', 'KFZ', 'Kfz-Buchse')],
    # Steckdose zuletzt: Die Zuordnung nimmt zuerst die sparsameren Gleichstrom-Ausgänge.
    'ecoflow-river-3': [('USB-C', 'C', 'USB-C'), ('USB-A 1', 'A', None), ('USB-A 2', 'A', None), ('Kfz-Buchse 12,6 V', 'KFZ', 'Kfz-Buchse'), ('Steckdose 230 V', 'AC', None)],
}
AC_W = {'ecoflow-river-3': 300}
alle = pb['modelle'] + pb['alternative_powerstation']['modelle']
for m in alle:
    liste = []
    for name, typ, schl in PORTS[m['id']]:
        info = m['pd_stufen'].get(schl, {}) if schl else {}
        st = [stufe(s) for s in info.get('fest', [])]
        port = {'name': name, 'typ': typ, 'stufen': st, 'max_w': info.get('max_w'), 'belegt': bool(st)}
        if typ == 'AC':
            port['max_w'] = AC_W[m['id']]
        if typ == 'KFZ':
            port['mehrfach'] = True  # über Verteiler mehrere 12-V-Geräte
            port['max_w'] = 120 if m['id'] == 'anker-solix-c300-dc' else 126
        if info.get('hinweis'):
            port['hinweis'] = info['hinweis']
        liste.append(port)
    m['ports_app'] = liste
    m['powerstation'] = m in pb['alternative_powerstation']['modelle']
schreibe('powerbanks', pb)

# ---------- Boxen, Wissen: unverändert ----------
b = lade('boxen')
schreibe('boxen', b)
w = lade('wissen')
schreibe('wissen', w)

# Pflichtgeräte und Einkaufskorb vorhanden?
for i in ['rodecaster-pro-2', 'yamaha-ag06-mk1', 'tc-helicon-perform-vk', 'korg-microkorg-2002', 'kodamo-essencefm',
          'yamaha-reface-dx', 'roland-gaia-sh01', 'korg-microarranger']:
    assert i in ids, i
korb = [x['asin'] for x in p['produkte'] if x['herkunft'] == 'einkaufskorb']
assert len(korb) == 7, korb
print('OK  Geräte', len(ids), ' Produkte', len(asins), ' Einkaufskorb', len(korb))
