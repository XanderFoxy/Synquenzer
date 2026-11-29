# Baut die App-Daten aus arbeit/elektronik/daten/*.json + bau/cfg_*.py.  Aufruf: python3 -I bau/daten_bauen.py  (aus arbeit/elektronik)
import json, os, re, sys
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HIER)
from cfg_a import CFG_A
from cfg_b import CFG_B
from cfg_c import CFG_C
from cfg_de import CFG_D, CFG_E
import korrekturen  # Prüfungs-Korrekturen (idempotent), siehe bau/korrekturen.py

BASIS = os.path.dirname(HIER)
QUELLE = os.path.join(BASIS, 'daten')
ZIEL = os.path.join(BASIS, 'app', 'daten')
os.makedirs(ZIEL, exist_ok=True)

ENGINES = {'labor', 'farbcode', 'multimeter', 'platine', 'messen', 'karten', 'sortieren', 'paare', 'rechnen', 'loeten', 'chip', 'baum', 'fall', 'netz'}
PRESETS = {'kreis', 'strom', 'draht', 'ohm', 'leistung', 'reihe', 'parallel', 'teiler', 'acdc', 'rc', 'elko', 'led', 'transistor', 'linreg',
           'quarz', 'spule', 'trafo', 'relais', 'taste', 'labornetzteil'}
MARKEN = re.compile(r'\b(Yamaha|Korg|Roland|Casio|Kawai|Technics|Nintendo|Sega|Atari|Commodore|Sony|Philips|Grundig|Gotek|FlashFloppy|Fluke|Weller|Ersa|Wera|Knipex|Xander|PSR)\b', re.I)
EMOJI = re.compile('[\U0001F300-\U0001FAFF☀-➿️]')

def lade(n):
    with open(os.path.join(QUELLE, n), encoding='utf-8') as f:
        return json.load(f)

def schreibe(n, obj):
    p = os.path.join(ZIEL, n)
    with open(p, 'w', encoding='utf-8') as f:
        json.dump(obj, f, ensure_ascii=False, separators=(',', ':'))
    return os.path.getsize(p)

def texte(o, pfad=''):
    if isinstance(o, str):
        yield pfad, o
    elif isinstance(o, dict):
        for k, v in o.items():
            if k in ('url', 'quellen'):
                continue
            yield from texte(v, pfad + '.' + k)
    elif isinstance(o, list):
        for i, v in enumerate(o):
            yield from texte(v, pfad + f'[{i}]')

fehler = []
lp = korrekturen.lehrplan(lade('lehrplan.json'))[0]
CFG = {**CFG_A, **CFG_B, **CFG_C, **CFG_D, **CFG_E}
ids = [l['id'] for l in lp['lektionen']]
for k in CFG:
    if k not in ids:
        fehler.append('cfg ohne Lektion: ' + k)

index = {k: lp[k] for k in ('titel', 'untertitel', 'version', 'stand', 'zielgruppe', 'aufbau', 'module', 'sicherheitsgrundsatz', 'interaktiv_typen')}
index['lektionen'] = []
module = {m['id']: [] for m in lp['module']}
for l in lp['lektionen']:
    cfg = CFG.get(l['id'])
    if not cfg:
        fehler.append('keine Übung: ' + l['id']); continue
    teile = []
    for t in cfg:
        t = dict(t)
        if t['e'] not in ENGINES:
            fehler.append(f"{l['id']}: Engine {t['e']} unbekannt")
        if t['e'] == 'labor' and t.get('preset') not in PRESETS:
            fehler.append(f"{l['id']}: Preset {t.get('preset')} unbekannt")
        d = (l['interaktiv'] or {}).get('daten') or {}
        if t['e'] == 'sortieren' and t.get('nach') == 'volt':
            ks = sorted(d['karten'], key=lambda x: x['volt'])
            t['karten'] = [f"{k['name']} ({str(k['volt']).replace('.', ',')} V)" for k in ks]
        if t['e'] == 'farbcode':
            t['farben'] = d['farben']; t['e12'] = d['e12']
        if t['e'] == 'loeten':
            t['lotstellen'] = d['lotstellen']
        if t['e'] == 'karten':
            for k in t['karten']:
                if not (0 <= k['richtig'] < len(k['optionen'])):
                    fehler.append(f"{l['id']}: richtig außerhalb")
        teile.append(t)
    for q in l['quiz']:
        if len(q['antworten']) != 4 or not (0 <= q['richtig'] < 4):
            fehler.append(f"{l['id']}: Quiz-Format")
    voll = {k: l[k] for k in ('id', 'nr', 'modul', 'titel', 'ziel', 'erklaerung', 'merksatz', 'quiz', 'sicherheit', 'quellen', 'dauer_min', 'stufe')}
    voll['interaktiv'] = {'typ': l['interaktiv']['typ'], 'titel': l['interaktiv']['titel'], 'ablauf': l['interaktiv']['ablauf']}
    voll['uebung'] = teile
    module[l['modul']].append(voll)
    index['lektionen'].append({'id': l['id'], 'nr': l['nr'], 'modul': l['modul'], 'titel': l['titel'], 'ziel': l['ziel'],
                               'dauer_min': l['dauer_min'], 'stufe': l['stufe'],
                               'gefahr': (l['sicherheit'] or {}).get('stufe'), 'teile': len(teile)})

for k, v in texte(CFG):
    if MARKEN.search(v): fehler.append('Marke in cfg ' + k + ': ' + v[:60])
    if EMOJI.search(v): fehler.append('Emoji in cfg ' + k)

groessen = {}
groessen['index.json'] = schreibe('index.json', index)
for m, ls in module.items():
    groessen[f'modul-{m.lower()}.json'] = schreibe(f'modul-{m.lower()}.json', {'modul': m, 'lektionen': ls})

NEUTRAL = [(r'PSR-Tutorial-Forum', 'Arranger-Forum'), (r'Korg-Forum', 'Hersteller-Forum'), (r'der Portatone-Reihe', 'der Modellreihe'),
           (r'FlashFloppy Wiki', 'Wiki einer freien Emulator-Firmware'), (r'FlashFloppy', 'Freie Firmware'),
           (r'Werkstatt Synth Parts \(Wuppertal\)', 'Fachwerkstatt für Instrumententeile (Wuppertal)'), (r'Synth Parts,? ?', 'Fachwerkstatt für Instrumententeile, ')]
def neutral(q):
    for k, v in q.items():
        for a, b in NEUTRAL:
            v['titel'] = re.sub(a, b, v['titel'])
    return q
rep = korrekturen.reparatur(lade('reparatur.json'))[0]
neutral(rep['quellen'])
groessen['reparatur.json'] = schreibe('reparatur.json', rep)
fb = korrekturen.faelle(lade('fallbeispiele.json'))[0]
neutral(fb['quellen'])
for f in fb['faelle']:
    (f.get('geraet') or {}).pop('suchbegriffe', None)
    for e in (f.get('dienste_de') or {}).get('eintraege', []):
        for a, b in NEUTRAL: e['name'] = re.sub(a, b, e['name']).rstrip(', ')
fb['meta'] = {k: fb['meta'][k] for k in ('titel', 'status', 'hinweise')}
for k, v in texte(fb['faelle']):
    if MARKEN.search(v): fehler.append('Marke in faelle ' + k + ': ' + MARKEN.search(v).group(0))
groessen['faelle.json'] = schreibe('faelle.json', fb)

# Verweise prüfen
rep_ids = {'baum': {b['id'] for b in rep['baeume']}, 'fehler': {f['id'] for f in rep['fehler']},
           'sicherheit': {s['id'] for s in rep['sicherheit']}, 'beschaffen': {b['id'] for b in rep['ersatzteile']['beschaffen']},
           'nachbau': {b['id'] for b in rep['ersatzteile']['nachbau']}}
for k, v in texte(fb['faelle']):
    m = re.fullmatch(r'(baum|fehler|sicherheit|beschaffen|nachbau):([a-z0-9-]+)', v)
    if m and m.group(2) not in rep_ids[m.group(1)]:
        fehler.append('Verweis unbekannt: ' + v)
for b in rep['baeume']:
    for kid, n in b['knoten'].items():
        v = n.get('verweis')
        if v and v.startswith('baum:') and v[5:] not in rep_ids['baum']:
            fehler.append('Baumverweis ' + v)

print(json.dumps(groessen, indent=1))
if fehler:
    print('FEHLER:'); [print(' -', f) for f in fehler]; sys.exit(1)
print('OK', len(index['lektionen']), 'Lektionen')
