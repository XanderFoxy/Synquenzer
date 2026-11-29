#!/usr/bin/env python3
"""Kandidaten je Gericht als kompakte Textliste (zum Bewerten). Aufruf: uebersicht.py [von] [bis] [max_kand]"""
import html, json, os, re, sys, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kandidaten import *

FREI = re.compile(r'^(cc0|public domain|pd|cc[- ]by(-sa)?[- ]\d\.\d( [a-z]{2})?|cc-by(-sa)?-\d\.\d)$', re.I)
KAT_WEG = re.compile(r'(flickr|upload|reviewed|license|cc-by|self-published|pd-|media missing|files by|taken with|'
                     r'uploaded|quality|valued|featured|wikimedia|wiki loves|photographs by|images by|supported by|'
                     r'pages with|translated|unidentified|location|ready for|commons|transferred|bot|lossy|'
                     r'scans|nikon|canon|sony|iphone|samsung|panasonic|olympus|fujifilm|lumix|google pixel|huawei|'
                     r'xiaomi|apple|pentax|leica|motorola|lg |nokia|lenses|with exif|in the |taken on)', re.I)


def text(v):
    if not v:
        return ''
    s = re.sub(r'<[^>]+>', ' ', v)
    s = html.unescape(s)
    return re.sub(r'\s+', ' ', s).strip()


def meta(ii, k):
    return text((ii.get('extmetadata') or {}).get(k, {}).get('value'))


def frei(ii):
    em = ii.get('extmetadata') or {}
    lic = meta(ii, 'LicenseShortName')
    nonfree = meta(ii, 'NonFree')
    if nonfree and nonfree.lower() not in ('false', '0', ''):
        return False
    return bool(FREI.match(lic.strip()))


def kandidaten(g, art, AB, I, extra=()):
    sw = stichwoerter(g)
    arts = artikel_je_gericht(g, art)
    k = {}
    for lang, t, gen in arts:
        lead = art[lang].get(t, {}).get('leitbild')
        if not lead:
            for a in art[lang].values():
                if a['titel'] == t:
                    lead = a.get('leitbild') or lead
        for f in AB[lang].get(t, []):
            if f not in I or SCHLECHT.search(f) or (gen and not file_passt_stichwort(f, sw)):
                continue
            v = I[f]
            if v['fehlt'] or not v['ii'] or not frei(v['ii']):
                continue
            name = v['ii']['descriptionurl'].rsplit('/File:', 1)[-1]
            e = k.setdefault(name, {'f': f, 'name': name, 'arts': [], 'lead': False, 'ii': v['ii']})
            e['arts'].append(lang + ':' + t + (' (allg.)' if gen else ''))
            if lead and name.replace('_', ' ') == lead.replace('_', ' '):
                e['lead'] = True
    for f in extra:
        v = I.get(f)
        if v and not v['fehlt'] and v['ii'] and frei(v['ii']):
            name = v['ii']['descriptionurl'].rsplit('/File:', 1)[-1]
            k.setdefault(name, {'f': f, 'name': name, 'arts': ['suche'], 'lead': False, 'ii': v['ii']})
    for e in k.values():
        ii = e['ii']
        hay = falten(e['name'] + ' ' + meta(ii, 'ImageDescription') + ' ' + meta(ii, 'Categories'))
        e['treffer'] = sum(1 for s in sw if s[:6] in hay)
        e['score'] = (3 if e['lead'] else 0) + e['treffer'] * 2 - (2 if all('(allg.)' in a for a in e['arts']) else 0)
    return sorted(k.values(), key=lambda e: -e['score'])


def kats(ii):
    c = [x for x in meta(ii, 'Categories').split('|') if x and not KAT_WEG.search(x)]
    return '; '.join(c[:5])[:160]


def main():
    G = json.load(open(os.path.join(W, 'gerichte.json')))
    art = json.load(open(os.path.join(W, 'artikel.json')))
    AB = json.load(open(os.path.join(W, 'artikel_bilder.json')))
    I = json.load(open(os.path.join(W, 'bildinfo.json')))
    ex = json.load(open(os.path.join(W, 'extra.json'))) if os.path.exists(os.path.join(W, 'extra.json')) else {}
    U = json.load(open(os.path.join(W, 'unterschriften.json'))) if os.path.exists(os.path.join(W, 'unterschriften.json')) else {}
    nur = set(os.environ.get('NUR', '').split()) if os.environ.get('NUR') else None
    a = int(sys.argv[1]) if len(sys.argv) > 1 else 0
    b = int(sys.argv[2]) if len(sys.argv) > 2 else len(G)
    mx = int(sys.argv[3]) if len(sys.argv) > 3 else 6
    for i, g in enumerate(G[a:b], a):
        if nur and g['gericht_id'] not in nur:
            continue
        ks = kandidaten(g, art, AB, I, ex.get(g['gericht_id'], []))
        print(f'## {i} {g["gericht_id"]} | {g["gericht"]} | {g["original"]} | {g["kurz"][:110]}')
        for j, e in enumerate(ks[:mx]):
            ii = e['ii']
            print(f'  {j}{"*" if e["lead"] else ""} {e["name"][:70]} [{meta(ii,"LicenseShortName")}, {ii["width"]}x{ii["height"]}]'
                  f' D: {meta(ii,"ImageDescription")[:150]} | K: {kats(ii)}')
            u = U.get(urllib.parse.unquote(e['name']).replace('_', ' '))
            if u:
                print('      U: ' + ' || '.join(x[:110] for x in u[:2]))
        if len(ks) > mx:
            print(f'  (+{len(ks)-mx} weitere)')


if __name__ == '__main__':
    main()
