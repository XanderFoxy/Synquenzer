# Berichtigungen aus der Faktenprüfung (29.11.2026). Idempotent: mehrfach ausführbar.
# Patcht die Recherche-Quellen UND daten/*.json, damit ein Neubau der Recherche die Fixes nicht verliert.
# Aufruf: python3 -I pruefung/berichtigungen.py <fanseiten-ordner>
import json, os, sys

F = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..'))

TEXT = [
    # Garfield: Atari-2600-Grund (en.wiki Garfield merchandise: Tramiel fand Lizenzgebühren zu teuer)
    ('Das erste Garfield-Spiel – wurde nie verkauft, weil Atari seine Heimkonsolen-Sparte verkaufte. Später tauchte ein Prototyp auf, laut Wikipedia mit Davis’ Segen veröffentlicht.',
     'Das erste Garfield-Spiel – stand schon im Atari-Katalog von 1984, kam aber nie in den Handel: Nach dem Verkauf der Heimcomputer- und Konsolensparte fand der neue Besitzer Jack Tramiel die Lizenzgebühren in der damaligen Videospielkrise zu teuer. Das ROM des Prototyps wurde später laut Wikipedia mit Davis’ Segen veröffentlicht.'),
    # Garfield Kart 2: Entwickler laut en.wiki Eden Games
    ('"entwickler": "Microids (Verlag)"', '"entwickler": "Eden Games (Verlag Microids)"'),
    # ALF: Freevee gibt es nicht mehr
    ('Peacock (seit Juni 2023), außerdem Tubi und Freevee;',
     'Peacock (seit Juni 2023), außerdem Tubi (die englische Wikipedia nennt noch Freevee – den Dienst hat Amazon ab Ende 2024 in Prime Video aufgehen lassen);'),
    ('"quellen": ["w_en"]}, {"land": "Kanada"', '"quellen": ["w_en", "freevee_ende"]}, {"land": "Kanada"'),
    # ALF: falscher Wikipedia-Link (Project: ist ein Namensraum -> landete auf Wikipedia:ALF)
    ('https://en.wikipedia.org/wiki/Project:_ALF', 'https://en.wikipedia.org/wiki/Project_ALF'),
]
DATEIEN = ['daten/garfield.json', 'recherche-garfield/teil-1.json', 'recherche-garfield/teil-2.json',
           'recherche-garfield/teil-3.json', 'recherche-garfield/teil-4.json',
           'daten/alf.json', 'notizen-alf/teil1.py', 'notizen-alf/teil2.py',
           'daten/achtziger.json', 'daten/achtziger-teile/a2.json']

FREEVEE_Q = {'id': 'freevee_ende', 'titel': 'TechRadar: Amazon Freevee wird eingestellt (Nov. 2024)',
             'url': 'https://www.techradar.com/streaming/amazon-prime-video/amazon-freevee-is-being-shut-down-and-its-all-thanks-to-prime-videos-increasingly-popular-ad-supported-tier'}
BAYWATCH_S = {'dienst': 'Prime Video', 'stand': 'laut Berichten zur Neuauflage (Aug. 2026) kommt auch die Originalserie dazu – ob schon abrufbar, unklar'}
BAYWATCH_Q = 'https://www.fernsehserien.de/news/baywatch-hier-wird-die-neuauflage-in-deutschland-zu-sehen-sein'

def patch_text(p):
    t = open(p, encoding='utf-8').read(); alt = t
    for a, b in TEXT:
        if b not in t:
            t = t.replace(a, b)
        # die Python-Bausteine nutzen dieselben Texte, aber eigene Anführungen
        if p.endswith('.py'):
            t = t.replace(a.replace('"', "'"), b.replace('"', "'")) if b.replace('"', "'") not in t else t
    if p.endswith('teil2.py') and '"freevee_ende"' not in t:
        t = t.replace('Film.", "quellen": ["w_en"]},', 'Film.", "quellen": ["w_en", "freevee_ende"]},', 1)
    if p.endswith('teil1.py') and 'freevee_ende' not in t:
        t = t.replace('  "w_project":', '  "freevee_ende": {"titel": "%s", "url": "%s"},\n  "w_project":' % (FREEVEE_Q['titel'], FREEVEE_Q['url']), 1)
    if t != alt:
        open(p, 'w', encoding='utf-8').write(t)
    return t != alt

def patch_json(p):
    d = json.load(open(p, encoding='utf-8')); n = 0
    if p.endswith('daten/alf.json'):
        if not any(q['id'] == 'freevee_ende' for q in d['quellen']):
            d['quellen'].append(FREEVEE_Q); n += 1
        for x in d['wo_heute_sehen_kaufen']['ausland_zum_vergleich']:
            if x['land'] == 'USA' and 'freevee_ende' not in x['quellen']:
                x['quellen'].append('freevee_ende'); n += 1
    serien = d['serien'] if isinstance(d, dict) and 'serien' in d else (d if isinstance(d, list) else [])
    for s in serien:
        if isinstance(s, dict) and s.get('id') == 'baywatch':
            if not any(x['dienst'] == 'Prime Video' for x in s['streaming_de']):
                s['streaming_de'].append(BAYWATCH_S); n += 1
            if BAYWATCH_Q not in s['quellen']:
                s['quellen'].append(BAYWATCH_Q); n += 1
    if n:
        if p.endswith('a2.json'):  # Teil-Datei: ein Eintrag je Zeile wie im Original
            t = '[\n' + ',\n'.join(json.dumps(x, ensure_ascii=False, separators=(',', ':')) for x in d) + '\n]\n'
        else:
            t = json.dumps(d, ensure_ascii=False, indent=1) + '\n'
        open(p, 'w', encoding='utf-8').write(t)
    return n

for rel in DATEIEN:
    p = os.path.join(F, rel)
    if not os.path.exists(p):
        print('fehlt', rel); continue
    a = patch_text(p)
    b = patch_json(p) if p.endswith('.json') else 0
    print(rel, 'Text' if a else '-', 'JSON+%d' % b if b else '')
