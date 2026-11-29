#!/usr/bin/env python3
"""Baut aus daten-roh/noten-*.json die schlanken App-Daten daten/noten-frei.json und daten/noten-original.json
und die kleine Verweis-Tabelle (Lied-ID -> Klaviernoten-Route) für _bau/b-teile/03-lieder.js.
Aufruf: python3 _bau/noten/daten-bauen.py   (aus dem App-Ordner oder von überall)"""
import json, os, re
HIER = os.path.dirname(os.path.abspath(__file__))
APP = os.path.dirname(os.path.dirname(HIER))
def lies(p): return json.load(open(os.path.join(APP, p), encoding='utf-8'))
# Interne Recherche-Notizen in Nutzer-Sprache bringen
ERSETZEN = [
    ('(siehe freie Noten der App)', '(siehe „Frei zum Spielen“)'),
    ('Achtung, Sonderfall: In Deutschland seit 1.1.2015 frei – die App dürfte das Original also selbst setzen.', 'Sonderfall: In Deutschland seit 1.1.2015 frei, in den USA noch geschützt.'),
    ('Die Melodie dürfte die App selbst frei setzen; Wilhouskys Text und Satz nicht.', 'Die ukrainische Melodie ist frei; Wilhouskys englischer Text und sein Satz sind geschützt.'),
    (' in der Recherche nicht belegt', ' nicht belegt'), (' in der Recherche gefunden', ' gefunden'),
]
def saeubern(x):
    if isinstance(x, str):
        for a, b in ERSETZEN: x = x.replace(a, b)
        return x
    if isinstance(x, list): return [saeubern(y) for y in x]
    if isinstance(x, dict): return {k: saeubern(v) for k, v in x.items()}
    return x
def schreib(p, d):
    d = saeubern(d)
    with open(os.path.join(APP, p), 'w', encoding='utf-8') as f:
        json.dump(d, f, ensure_ascii=False, separators=(',', ':'))
    return os.path.getsize(os.path.join(APP, p))

frei_roh = lies('daten-roh/noten-gemeinfrei.json')
gesch_roh = lies('daten-roh/noten-geschuetzt.json')
gesch_l = gesch_roh['lieder']

STUFEN = {'sehr leicht': 'leicht', 'leicht': 'leicht', 'mittel': 'mittel', 'schwer': 'schwer'}
frei = []
for x in frei_roh:
    hinweis = x.get('hinweis') or ''
    extra = None
    m = re.search(r'Zusätzlich vorhanden: (daten/noten/[\w\-]+\.musicxml) \(([^)]*)\)\.?\s*', hinweis)
    if m:
        extra = {'datei': m.group(1).replace('daten/', '', 1), 'was': m.group(2)}
        hinweis = (hinweis[:m.start()] + hinweis[m.end():]).strip()
        if not os.path.exists(os.path.join(APP, 'daten', extra['datei'])): extra = None
    datei = x.get('eigene_datei')
    if datei:
        assert os.path.exists(os.path.join(APP, datei)), datei
        datei = datei.replace('daten/', '', 1)
    e = {
        'id': x['id'], 'titel': x['titel'], 'von': x.get('komponist'), 'jahr': x.get('jahr'),
        'grund': x.get('gemeinfrei_grund'), 'stufe': x.get('schwierigkeit'),
        'filter': STUFEN.get(x.get('schwierigkeit'), 'mittel'), 'bezug': x.get('schwierigkeit_bezug'),
        'datei': datei, 'extra': extra, 'hinweis': hinweis or None,
        'drucke': [{'titel': q['titel'], 'url': q['url'], 'lizenz': q.get('lizenz'), 'beleg': q.get('beleg')} for q in x.get('freie_quellen', [])],
        'quellen': x.get('quellen', [])
    }
    frei.append({k: v for k, v in e.items() if v not in (None, [], '')})
frei_ids = {x['id'] for x in frei}

# Tonart des Originals – nur wo die Rohdaten sie nennen (original_noten.was, Arrangements, offen); sonst bleibt das Feld leer
TONART = {
    'white-christmas': 'C-Dur (heutige Verlagsausgabe); Erstausgabe 1942 nicht geprüft',
    'christmas-time-is-here': 'F-Dur (Klavier solo nach Guaraldi)',
    'linus-and-lucy': 'As-Dur (offizielle Einzelausgabe); Händlerangaben uneinheitlich',
    'winter-wonderland': 'Es-Dur (Notenblatt 1934), Bridge-Anfang in G-Dur',
    'rockin-around-the-christmas-tree': 'C-Dur (laut Händler)',
}
orig = []
for x in gesch_l:
    if x['id'] in frei_ids: continue  # z. B. Leise rieselt: steht schon in der freien Liste
    on = x.get('original_noten') or {}
    oa = on.get('offizielle_ausgabe') or {}
    e = {
        'id': x['id'], 'titel': x['titel'], 'von': x.get('komponist'), 'text': x.get('texter'), 'jahr': x.get('jahr'),
        'schutz': bool(x.get('geschuetzt_de')), 'bis': x.get('schutz_bis'), 'usa': x.get('schutz_usa_bis'),
        'rechnung': x.get('schutz_rechnung'), 'verlag': x.get('rechteinhaber_verlag'), 'heute': x.get('verlag_heute'),
        'original': {k: v for k, v in {'was': on.get('was'), 'verlag': oa.get('verlag'), 'titel': oa.get('titel'), 'nr': oa.get('bestellnummer'),
                     'url': (on.get('link') or {}).get('url'), 'art': (on.get('link') or {}).get('art')}.items() if v},
        'arr': [{'name': a['name'], 'stufe': a.get('fuer_wen'), 'url': (a.get('link') or {}).get('url'), 'art': (a.get('link') or {}).get('art')} for a in x.get('beruehmteste_arrangements', [])],
        'stufe': x.get('schwierigkeit_original'), 'tonart': TONART.get(x['id']), 'hinweis': x.get('hinweis'), 'quellen': x.get('quellen', []), 'offen': x.get('offen', [])
    }
    orig.append({k: v for k, v in e.items() if v not in (None, [], '', {})})

meta = gesch_roh.get('meta', {})
g1 = schreib('daten/noten-frei.json', {'stand': meta.get('stand'), 'lieder': frei})
g2 = schreib('daten/noten-original.json', {'stand': meta.get('stand'), 'regel': meta.get('schutz_hinweis'), 'lieder': orig})

# Verweise: Lied-IDs der App (Geschichten + große Liste) -> Klaviernoten
ids = [a['id'] for a in lies('daten/lieder-artikel.json')]
l = lies('daten/lieder.json'); l = l['lieder'] if isinstance(l, dict) else l
ids += [x['id'] for x in l]
orig_ids = {x['id'] for x in orig}
SONDER = {'rudolph': 'original/rudolph-the-red-nosed-reindeer', 'suesser-die-glocken': 'frei/suesser-die-glocken-nie-klingen'}
spielbar = {x['id'] for x in frei if x.get('datei')}
def art(r): return 'o' if r.startswith('original/') else ('s' if r.split('/', 1)[1] in spielbar else 'f')
verweis = {}
for i in ids:
    r = SONDER.get(i) or ('frei/' + i if i in frei_ids else ('original/' + i if i in orig_ids else None))
    if r: verweis[i] = r + '|' + art(r)  # Route|Art: s = Notenblatt zum Spielen, f = nur freie Erstdrucke, o = Original (geschützt)
with open(os.path.join(HIER, 'verweise.json'), 'w', encoding='utf-8') as f: json.dump(verweis, f, ensure_ascii=False, separators=(',', ':'))
print('noten-frei.json', g1, 'Bytes,', len(frei), 'Lieder,', sum(1 for x in frei if x.get('datei')), 'mit eigener Datei')
print('noten-original.json', g2, 'Bytes,', len(orig), 'Lieder')
print('Verweise', len(verweis), 'nicht zugeordnet:', [x['id'] for x in orig if not any(v.startswith('original/' + x['id'] + '|') for v in verweis.values())])
