#!/usr/bin/env python3
"""Schritt C: Bildinfos (Lizenz, Urheber, Beschreibung, Kategorien, 640er-Vorschau) für Kandidatendateien.
Aufruf: schritt_c.py [weitere_dateien.json]  -> ergänzt bildinfo.json"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from api import api, STAT, W
from kandidaten import *

FILTER = ('ImageDescription|Artist|Credit|LicenseShortName|LicenseUrl|License|UsageTerms|Categories|'
          'AttributionRequired|Copyrighted|Restrictions|DateTimeOriginal|ObjectName|NonFree')


def hole(dateien, lang):
    out = {}
    dateien = sorted(dateien)
    for i in range(0, len(dateien), 50):
        teil = dateien[i:i + 50]
        d = api(lang, {'action': 'query', 'titles': '|'.join(teil), 'prop': 'imageinfo',
                       'iiprop': 'url|extmetadata|size|mime', 'iiurlwidth': '640', 'iiextmetadatafilter': FILTER,
                       'iiextmetadatalanguage': 'en'})
        q = d.get('query', {})
        norm = {n['from']: n['to'] for n in q.get('normalized', [])}
        seiten = {p['title']: p for p in q.get('pages', [])}
        for f in teil:
            p = seiten.get(norm.get(f, f), {})
            ii = (p.get('imageinfo') or [None])[0]
            out[f] = {'repo': p.get('imagerepository'), 'fehlt': ii is None, 'ii': ii}
        print(lang, i, len(dateien), STAT, flush=True)
    return out


def main():
    fn = os.path.join(W, 'bildinfo.json')
    info = json.load(open(fn)) if os.path.exists(fn) else {}
    if len(sys.argv) > 1:
        wunsch = set(json.load(open(sys.argv[1])))
    else:
        G = json.load(open(os.path.join(W, 'gerichte.json')))
        art = json.load(open(os.path.join(W, 'artikel.json')))
        AB = json.load(open(os.path.join(W, 'artikel_bilder.json')))
        wunsch = set()
        for g in G:
            sw = stichwoerter(g)
            for lang, t, gen in artikel_je_gericht(g, art):
                for f in AB[lang].get(t, []):
                    if SCHLECHT.search(f) or (gen and not file_passt_stichwort(f, sw)):
                        continue
                    wunsch.add(f)
    offen = [f for f in wunsch if f not in info]
    info.update(hole(offen, 'de'))
    json.dump(info, open(fn, 'w'), ensure_ascii=False)
    lokal = [f for f in wunsch if info[f]['fehlt']]
    if lokal:
        r = hole(lokal, 'en')
        for f, v in r.items():
            v['lokal_en'] = True
            info[f] = v
    json.dump(info, open(fn, 'w'), ensure_ascii=False)
    print('fertig', len(info), 'fehlt', sum(1 for v in info.values() if v['fehlt']))


main()
