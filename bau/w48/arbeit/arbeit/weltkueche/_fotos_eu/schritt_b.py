#!/usr/bin/env python3
"""Schritt B: Bildlisten aller Artikel (en+de). Ergebnis: artikel_bilder.json {lang: {titel: [File:...]}}"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from api import api_alle, STAT, W


def main():
    art = json.load(open(os.path.join(W, 'artikel.json')))
    out = {'en': {}, 'de': {}}
    for lang in ('en', 'de'):
        titel = sorted({a['titel'] for a in art[lang].values() if not a['fehlt']})
        for i in range(0, len(titel), 50):
            teil = titel[i:i + 50]
            for d in api_alle(lang, {'action': 'query', 'titles': '|'.join(teil), 'prop': 'images', 'imlimit': 'max'}):
                for p in d.get('query', {}).get('pages', []):
                    out[lang].setdefault(p['title'], [])
                    for im in p.get('images', []):
                        if im['title'] not in out[lang][p['title']]:
                            out[lang][p['title']].append(im['title'])
            print(lang, i, STAT, flush=True)
    json.dump(out, open(os.path.join(W, 'artikel_bilder.json'), 'w'), ensure_ascii=False, indent=1)
    alle = {f for l in out for v in out[l].values() for f in v}
    print('Dateien gesamt', len(alle))


main()
