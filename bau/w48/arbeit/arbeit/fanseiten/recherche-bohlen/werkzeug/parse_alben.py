#!/usr/bin/env python3
"""Albumartikel (Wikipedia, verlinken Dieter Bohlen) -> teil-alben.json"""
import re, json, sys
d = json.load(open(sys.argv[1], encoding='utf-8'))
def clean(s):
    s = re.sub(r'<ref[^>]*/>', '', s); s = re.sub(r'<ref[^>]*>.*?</ref>', '', s, flags=re.S)
    s = re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]', r'\1', s); s = re.sub(r"'''?", '', s)
    s = re.sub(r'<br\s*/?>', ', ', s); s = re.sub(r'<[^>]+>', '', s); s = re.sub(r'\{\{[^}]*\}\}', '', s)
    return re.sub(r'\s+', ' ', s).strip(' ,')
def field(t, name):
    m = re.search(r'\|\s*' + name + r'\s*=\s*(.*)', t)
    return clean(m.group(1)) if m else ''
out = []
for title, t in sorted(d.items()):
    if not t.lstrip().startswith('{{Infobox Musikalbum') and 'Infobox Musikalbum' not in t[:3000]:
        continue
    typ = field(t, 'Typ'); interp = field(t, 'Interpret'); vo = field(t, 'Veröffentlichung'); prod = field(t, 'Produzent')
    jahr = re.search(r'(19|20)\d\d', vo); jahr = int(jahr.group(0)) if jahr else None
    de = re.search(r'\{\{Charts\|DEU-A\|(\d+)', t)
    # Sätze mit Bohlen
    body = t.split('}}', 1)[1] if '}}' in t else t
    saetze = [clean(s) for s in re.split(r'(?<=[.!?])\s+', body) if 'Bohlen' in s][:3]
    out.append(dict(wp_artikel=title, titel=field(t, 'Titel') or title, interpret=interp, typ=typ, jahr=jahr,
                    produzent_feld=prod, bohlen_produzent='Bohlen' in prod, chart_de_album=int(de.group(1)) if de else None,
                    bohlen_saetze=saetze))
json.dump(out, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for x in out:
    print(x['jahr'], '|', x['interpret'], '|', x['titel'], '|', x['typ'], '| DE', x['chart_de_album'], '| P:', x['produzent_feld'][:70])
