#!/usr/bin/env python3
"""Schritt A: Artikel auflösen (Weiterleitung, Leitbild, Gegenstück en<->de). Ergebnis: artikel.json"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from api import api, STAT, W

SPERRE = {'National dish', 'Nationalgericht', 'Lucien Olivier', 'Elena Molokhovets', 'Lucyna Ćwierczakiewiczowa',
          'Crimean Karaites', 'Kvass', 'Paradise Food Court', 'Vidyarthi Bhavan', 'Okryu-gwan', 'Ding Baozhen',
          'Narrow-barred Spanish mackerel', 'Dungan people', 'Kampot pepper'}


def aufloesen(lang, titel):
    res = {}
    titel = list(titel)
    for i in range(0, len(titel), 50):
        teil = titel[i:i + 50]
        other = 'de' if lang == 'en' else 'en'
        d = api(lang, {'action': 'query', 'titles': '|'.join(teil), 'redirects': '1', 'prop': 'pageimages|langlinks',
                       'piprop': 'name|original', 'pilimit': '50', 'lllang': other, 'lllimit': 'max'})
        q = d.get('query', {})
        weiter = {}
        for n in q.get('normalized', []):
            weiter[n['from']] = n['to']
        red = {r['from']: r['to'] for r in q.get('redirects', [])}
        seiten = {p['title']: p for p in q.get('pages', [])}
        for t in teil:
            t2 = weiter.get(t, t)
            t3 = red.get(t2, t2)
            p = seiten.get(t3, {})
            res[t] = {'titel': t3, 'fehlt': bool(p.get('missing')) or not p,
                      'leitbild': p.get('pageimage'),
                      'gegen': (p.get('langlinks') or [{}])[0].get('title')}
        # langlinks können bei vielen Seiten weitergehen -> fehlende einzeln nachholen ist unnötig (lllimit=max)
    return res


def main():
    G = json.load(open(os.path.join(W, 'gerichte.json')))
    art = {'en': {}, 'de': {}}
    wunsch = {'en': set(), 'de': set()}
    for g in G:
        for lang, t in g['wiki']:
            if t not in SPERRE:
                wunsch[lang].add(t)
    for lang in ('en', 'de'):
        art[lang].update(aufloesen(lang, sorted(wunsch[lang])))
        print(lang, len(art[lang]), 'Artikel; Netz', STAT, flush=True)
    # Gegenstücke
    for lang, other in (('en', 'de'), ('de', 'en')):
        neu = set()
        for t, a in art[lang].items():
            g = a.get('gegen')
            if g and g not in art[other] and g not in SPERRE:
                neu.add(g)
        art[other].update(aufloesen(other, sorted(neu)))
        print('Gegenstücke', other, len(neu), STAT, flush=True)
    json.dump(art, open(os.path.join(W, 'artikel.json'), 'w'), ensure_ascii=False, indent=1)
    print('fehlend:', [(l, t) for l in art for t, a in art[l].items() if a['fehlt']])


main()
