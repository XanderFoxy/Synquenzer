#!/usr/bin/env python3
"""Baut gerichte.json: alle Europa-Gerichte (App + neue) mit Wiki-Titeln aus den Quellen."""
import json, re, sys, unicodedata, urllib.parse, os

W = os.path.dirname(os.path.abspath(__file__))
D = os.path.join(W, '..', 'daten')


def falten(s):
    s = unicodedata.normalize('NFD', s.lower())
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    for a, b in (('ß', 'ss'), ('ø', 'o'), ('æ', 'ae'), ('œ', 'oe'), ('đ', 'd'), ('ł', 'l'), ('ı', 'i'), ('ð', 'd'),
                 ('þ', 'th'), ('’', "'"), ('ʼ', "'"), ('ʻ', "'")):
        s = s.replace(a, b)
    return s


def slug(s, n=26):
    s = re.sub(r'[^a-z0-9]+', '-', falten(s)).strip('-')
    return s[:n].rstrip('-')


def wiki_titel(quellen):
    out = []
    for q in quellen or []:
        u = q.get('url', '')
        m = re.match(r'https?://(en|de)\.(?:m\.)?wikipedia\.org/wiki/([^#?]+)', u)
        if m:
            t = urllib.parse.unquote(m.group(2)).replace('_', ' ')
            if (m.group(1), t) not in out:
                out.append((m.group(1), t))
    return out


def main():
    idx = json.load(open(os.path.join(D, 'app', 'index.json')))
    keu = json.load(open(os.path.join(D, 'app', 'k-europa.json')))
    ids = set()
    rows = []
    for l in idx['laender']:
        if l['k'] != 'europa':
            continue
        for g in l['g']:
            v = keu[g['id']]
            ids.add(g['id'])
            rows.append({'iso': l['i'], 'land': l['l'], 'gericht': g['n'], 'original': g['o'], 'gericht_id': g['id'],
                         'neu': False, 'kurz': v['kurz'], 'urrezept': v.get('urrezept', ''),
                         'wiki': wiki_titel(v.get('quellen'))})
    for f in ['dach-west.json', 'nord-ost.json', 'sued-gb.json']:
        d = json.load(open(os.path.join(D, 'neu', f)))
        for l in d['laender']:
            for g in l.get('neue_gerichte', []):
                basis = l['iso2'].lower() + '-' + slug(re.split(r'[(/]', g['original'])[0])
                gid, n = basis, 2
                while gid in ids:
                    gid, n = f'{basis}-{n}', n + 1
                ids.add(gid)
                rows.append({'iso': l['iso2'], 'land': l['land'], 'gericht': g['name'], 'original': g['original'],
                             'gericht_id': gid, 'neu': True, 'datei_neu': f, 'kurz': g['kurz'],
                             'urrezept': g.get('urrezept', ''), 'wiki': wiki_titel(g.get('quellen'))})
    json.dump(rows, open(os.path.join(W, 'gerichte.json'), 'w'), ensure_ascii=False, indent=1)
    print(len(rows), 'Gerichte;', sum(1 for r in rows if not r['wiki']), 'ohne Wiki-Quelle')
    for r in rows:
        if not r['wiki']:
            print('  ohne:', r['gericht_id'], r['original'])


main()
