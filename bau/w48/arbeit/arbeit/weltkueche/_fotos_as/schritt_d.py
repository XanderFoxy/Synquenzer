#!/usr/bin/env python3
"""Schritt D: Bildunterschriften aus dem Wikitext der Gericht-Artikel (en+de) -> unterschriften.json {Dateiname_normal: [lang:titel: text]}"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from api import api, STAT, W
from kandidaten import generisch

PRE = r'(?:File|Image|Datei|Bild)'


def norm(n):
    n = n.strip().replace('_', ' ')
    n = re.sub(r'^' + PRE + r'\s*:\s*', '', n, flags=re.I)
    return n[:1].upper() + n[1:]


def saeubern(t):
    t = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]', r'\1', t)
    t = re.sub(r"'{2,}", '', t)
    t = re.sub(r'\{\{[^{}]*\}\}', '', t)
    t = re.sub(r'<[^>]+>', '', t)
    return re.sub(r'\s+', ' ', t).strip()


def links(text):
    """[[File:X|...|caption]] mit verschachtelten Links."""
    out = []
    for m in re.finditer(r'\[\[\s*' + PRE + r'\s*:', text, re.I):
        i, tiefe = m.start() + 2, 1
        j = i
        while j < len(text) - 1 and tiefe:
            if text[j:j + 2] == '[[':
                tiefe += 1; j += 2; continue
            if text[j:j + 2] == ']]':
                tiefe -= 1; j += 2; continue
            j += 1
        inhalt = text[i:j - 2]
        teile, tief, cur = [], 0, ''
        for k, c in enumerate(inhalt):
            if inhalt[k:k + 2] == '[[': tief += 1
            if inhalt[k:k + 2] == ']]': tief -= 1
            if c == '|' and tief == 0:
                teile.append(cur); cur = ''
            else:
                cur += c
        teile.append(cur)
        name = teile[0]
        cap = ''
        for t in reversed(teile[1:]):
            tt = t.strip()
            if tt and not re.match(r'^(thumb|mini|miniatur|right|left|rechts|links|center|zentriert|upright[=\d.]*|hochkant[=\d.]*|\d+px|x?\d+x\d+px|frameless|frame|rahmenlos|alt=.*|class=.*|link=.*)$', tt, re.I):
                cap = tt
                break
        out.append((norm(name), saeubern(cap)))
    return out


def gallery(text):
    out = []
    for g in re.findall(r'<gallery[^>]*>(.*?)</gallery>', text, re.S | re.I):
        for z in g.split('\n'):
            z = z.strip()
            if not z:
                continue
            p = z.split('|')
            name = p[0]
            if not re.search(r'\.(jpe?g|png|webp|tiff?)$', name.strip(), re.I):
                continue
            out.append((norm(name), saeubern(p[-1]) if len(p) > 1 else ''))
    return out


def infobox(text):
    out = []
    for m in re.finditer(r'\|\s*(image\d?|bild\d?|photo)\s*=\s*([^\n|]+\.(?:jpe?g|png|webp|tiff?))', text, re.I):
        key = m.group(1).lower()
        num = re.sub(r'\D', '', key)
        cap = re.search(r'\|\s*(caption' + num + r'|bildbeschreibung' + num + r'|bildunterschrift' + num + r')\s*=\s*([^\n]*)', text, re.I)
        out.append((norm(m.group(2)), saeubern(cap.group(2)) if cap else '(Infobox)'))
    return out


def main():
    art = json.load(open(os.path.join(W, 'artikel.json')))
    res = {}
    for lang in ('en', 'de'):
        titel = sorted({a['titel'] for a in art[lang].values() if not a['fehlt'] and not generisch(a['titel'])})
        for i in range(0, len(titel), 20):
            teil = titel[i:i + 20]
            d = api(lang, {'action': 'query', 'titles': '|'.join(teil), 'prop': 'revisions', 'rvprop': 'content',
                           'rvslots': 'main'})
            for p in d.get('query', {}).get('pages', []):
                rv = (p.get('revisions') or [{}])[0]
                txt = ((rv.get('slots') or {}).get('main') or {}).get('content') or ''
                for name, cap in infobox(txt) + links(txt) + gallery(txt):
                    res.setdefault(name, [])
                    e = f'{lang}:{p["title"]}: {cap}'
                    if e not in res[name]:
                        res[name].append(e)
            print(lang, i, len(titel), STAT, flush=True)
    json.dump(res, open(os.path.join(W, 'unterschriften.json'), 'w'), ensure_ascii=False, indent=0)
    print('Dateien mit Unterschrift', len(res))


main()
