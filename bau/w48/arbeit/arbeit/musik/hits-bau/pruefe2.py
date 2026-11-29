#!/usr/bin/env python3
"""Prüft die Entdecken-Daten des Hit-Archivs: Verweise, Marken, Partner-Kennungen, Auftraggeber-Name."""
import glob, json, os, re, sys
Z = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'hits')
D = os.path.join(Z, 'daten')
fehler = []
lieder = set()
for f in glob.glob(os.path.join(D, '[12][0-9][0-9]0.json')):
    for d in json.load(open(f))['lieder']:
        lieder.add(d['id'])
reg = json.load(open(os.path.join(D, 'register.json')))
kids = {k[0]: k for k in reg['k']}
sids = {s[0] for s in reg['s']}
# Lieder: ki/st
for f in glob.glob(os.path.join(D, '[12][0-9][0-9]0.json')):
    for d in json.load(open(f))['lieder']:
        for k in d.get('ki', []):
            if k[0] not in kids: fehler.append(('ki fehlt', d['id'], k))
        for s in d.get('st', []):
            if s[0] not in sids: fehler.append(('st fehlt', d['id'], s))
# Wochen
wochen = 0
for f in sorted(glob.glob(os.path.join(D, 'nr1-*.json'))):
    n = json.load(open(f))
    for l in n['l']:
        if len(l) > 2 and l[2] not in lieder: fehler.append(('lied fehlt', f, l[:3]))
        if len(l) > 5 and l[5]:
            for k in l[5]:
                if k[0] not in kids: fehler.append(('ki fehlt (nr1)', f, k))
    for land in ('de', 'us', 'uk'):
        L = n.get(land) or []
        wochen += len(L)
        for i in range(1, len(L)):
            if L[i][0] <= L[i - 1][0]: fehler.append(('Reihenfolge', f, land, L[i][0]))
    for j, e in n['j'].items():
        if e.get('jn') and e['jn'][2] and e['jn'][2] not in lieder: fehler.append(('jn fehlt', j))
        for x in e.get('neu', []):
            if x[0] not in kids: fehler.append(('neu fehlt', j, x[0]))
# Künstler-Teile
gesehen = set()
for f in glob.glob(os.path.join(D, 'kuenstler-*.json')):
    for k in json.load(open(f))['k']:
        gesehen.add(k['id'])
        teil = int(re.search(r'kuenstler-(\d+)', f).group(1))
        if kids[k['id']][3] != teil: fehler.append(('Teil falsch', k['id']))
        for h in k.get('h', []):
            if h[0] not in lieder: fehler.append(('Hit fehlt', k['id'], h))
        for s in k.get('st', []):
            if len(s) > 1 and s[1] not in sids: fehler.append(('Stil fehlt', k['id'], s))
if gesehen != set(kids): fehler.append(('Register/Teile ungleich', len(gesehen), len(kids)))
st = json.load(open(os.path.join(D, 'stile.json')))
for s in st['s']:
    for x in s['w'] + s['e']:
        if x not in sids: fehler.append(('Kante fehlt', s['id'], x))
    for x in s['wb'] + s['th']:
        if len(x) > 3 and x[3] not in lieder: fehler.append(('Stil-Lied fehlt', s['id'], x))
    for k in s['k']:
        if k[0] not in kids: fehler.append(('Stil-Interpret fehlt', s['id'], k))
# Oberflächentexte: Marken, Partner-Kennungen, Name des Auftraggebers
def texte(o):
    if isinstance(o, dict):
        for v in o.values(): yield from texte(v)
    elif isinstance(o, list):
        for v in o: yield from texte(v)
    elif isinstance(o, str): yield o
neu = [os.path.join(D, x) for x in ('register.json', 'jahre.json', 'stile.json', 'geschichte.json')] + glob.glob(os.path.join(D, 'nr1-*.json')) + glob.glob(os.path.join(D, 'kuenstler-*.json'))
marken = re.compile(r'Wikipedia|\bWiki\b|-Wiki|YouTube|Billboard|Spotify|iTunes|Apple Music|TikTok|Instagram|\bMTV\b|Amazon')
for f in neu:
    for s in texte(json.load(open(f))):
        if s.startswith('http'):
            if re.search(r'[?&](at|ct|tag|affiliate|aff|ref)=', s): fehler.append(('Partner-Kennung?', f, s))
            continue
        if marken.search(s) and not re.search(r'„[^“]*(Wiki|MTV)[^“]*“', s):
            fehler.append(('Marke im Text', os.path.basename(f), s[:120]))
for f in glob.glob(os.path.join(Z, '*.js')) + glob.glob(os.path.join(Z, '*.html')) + glob.glob(os.path.join(Z, '*.css')) + glob.glob(os.path.join(D, '*.json')):
    if 'Xander' in open(f, encoding='utf-8').read(): fehler.append(('Name des Auftraggebers', f))
print('Wochen-Einträge:', wochen, '| Interpreten:', len(kids), '| Stile:', len(sids), '| Lieder:', len(lieder))
print('Fehler:', len(fehler))
for x in fehler[:40]: print(' ', x)
sys.exit(1 if fehler else 0)
