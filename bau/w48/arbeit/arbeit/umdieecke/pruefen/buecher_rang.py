# Bücher-Reihenfolge nach Runde 2 (idempotent): Survival-Buch vorn, Tick-Trick-Track-Reihe raus.
import json, sys, os
D = os.path.join(os.path.dirname(__file__), '..', 'daten')
p = os.path.join(D, 'not-und-vorbilder.json')
n = json.load(open(p)); vb = json.load(open(os.path.join(D, 'vorbild-buecher.json')))
alt = sorted(n['vorbilder'], key=lambda b: b.get('rang', 99))
alt = [b for b in alt if 'Tick, Trick' not in b['titel']]
surv = [b for b in alt if b['titel'].startswith('Das Survival-Buch')]
rest = [b for b in alt if b not in surv]
neu = surv + rest
t0 = vb['top'][0]
if surv:
    s = surv[0]
    s['jahre'] = t0.get('jahre') or s.get('jahre')
    isbn = [x.split(': ')[-1] for x in t0.get('baende_isbn') or [] if ': ' in x]
    if isbn: s['isbn'] = isbn
    gl = t0.get('gebraucht_suchlinks') or []
    if isinstance(gl, list) and gl and isinstance(gl[0], dict) and gl[0].get('url'):
        s['gebraucht_kaufen_link'] = gl[0]['url']
for i, b in enumerate(neu, 1):
    b['rang'] = i
    b.pop('warum_er_es_liebte_vermutung', None)
n['vorbilder'] = neu
json.dump(n, open(p, 'w'), ensure_ascii=False, indent=1)
print(len(neu), [b['titel'][:40] for b in neu[:3]])
