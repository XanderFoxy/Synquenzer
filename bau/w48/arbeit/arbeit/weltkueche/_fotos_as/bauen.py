#!/usr/bin/env python3
"""Baut daten/fotos/europa.json aus wahl.tsv + wahl2.tsv (überschreibt) und bildinfo.json."""
import html, json, os, re, sys, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kandidaten import W

FREI = re.compile(r'^(cc0|public domain|pd|cc[- ]by(-sa)?[- ]\d\.\d( [a-z]{2})?|cc-by(-sa)?-\d\.\d)$', re.I)
KI = re.compile(r'AI[- ]generated|artificial intelligence|generative AI', re.I)
HEUTE = '2026-11-29'


def text(v):
    if not v:
        return ''
    s = re.sub(r'<[^>]+>', ' ', v)
    s = html.unescape(s)
    return re.sub(r'\s+', ' ', s).strip()


def ohne_utm(u):
    return re.sub(r'\?utm_[^#]*$', '', u or '') or None


def lies(fn):
    out = {}
    if not os.path.exists(fn):
        return out
    for z in open(fn, encoding='utf-8'):
        t = z.rstrip('\n').split('\t')
        if len(t) >= 3 and t[0]:
            out[t[0]] = {'datei': t[1], 'passt': t[2], 'abw': t[3] if len(t) > 3 else ''}
    return out


def main():
    G = json.load(open(os.path.join(W, 'gerichte.json')))
    I = json.load(open(os.path.join(W, 'bildinfo.json')))
    wahl = lies(os.path.join(W, 'wahl.tsv'))
    wahl.update(lies(os.path.join(W, 'wahl2.tsv')))
    # Index: dekodierter Name (Unterstriche) -> Info
    idx = {}
    for f, v in I.items():
        if v.get('fehlt') or not v.get('ii'):
            continue
        name = urllib.parse.unquote(v['ii']['descriptionurl'].rsplit('/File:', 1)[-1])
        idx.setdefault(name, v['ii'])
    out, fehler = [], []
    for g in G:
        w = wahl.get(g['gericht_id'])
        e = {'land': g['land'], 'iso2': g['iso'], 'gericht': g['gericht'], 'original': g['original'],
             'gericht_id': g['gericht_id'], 'neu': g['neu']}
        if not w or w['datei'] == 'SUCHE':
            fehler.append(('offen', g['gericht_id']))
            continue
        if w['datei'] == 'KEINS':
            q = re.split(r'[(/]', g['original'])[0].strip()
            e.update({'passt': 'keins', 'datei': None,
                      'such_link': 'https://commons.wikimedia.org/w/index.php?title=Special:MediaSearch&type=image&search='
                                   + urllib.parse.quote(q),
                      'geprueft_am': HEUTE})
            out.append(e)
            continue
        ziel = w['datei']
        ii = idx.get(ziel)
        if ii is None:
            treffer = [n for n in idx if n.startswith(ziel)]
            if len(treffer) != 1:
                fehler.append(('datei', g['gericht_id'], ziel, treffer[:3]))
                continue
            ii = idx[treffer[0]]
        em = ii.get('extmetadata') or {}
        m = lambda k: text((em.get(k) or {}).get('value'))
        lic = m('LicenseShortName')
        if not FREI.match(lic) or (m('NonFree') and m('NonFree').lower() not in ('false', '0')):
            fehler.append(('lizenz', g['gericht_id'], lic))
            continue
        if KI.search(m('Categories')):
            fehler.append(('ki', g['gericht_id'], ziel))
            continue
        name = urllib.parse.unquote(ii['descriptionurl'].rsplit('/File:', 1)[-1])
        lic_url = m('LicenseUrl') or None
        if not lic_url and lic.upper() == 'CC0':
            lic_url = 'https://creativecommons.org/publicdomain/zero/1.0/'
        urheber = m('Artist') or m('Credit') or 'unbekannt (siehe Beschreibungsseite)'
        e.update({'datei': 'File:' + name.replace('_', ' '),
                  'bild_url': ohne_utm(ii.get('url')),
                  'vorschau_url': ohne_utm(ii.get('thumburl')) or ohne_utm(ii.get('url')),
                  'vorschau_breite': ii.get('thumbwidth'), 'vorschau_hoehe': ii.get('thumbheight'),
                  'original_breite': ii.get('width'), 'original_hoehe': ii.get('height'),
                  'seite': ii.get('descriptionurl'),
                  'urheber': urheber[:300],
                  'lizenz': lic, 'lizenz_url': lic_url,
                  'passt': w['passt']})
        if w['passt'] == 'aehnlich':
            e['abweichung'] = w['abw'] or None
        if (ii.get('width') or 0) < 640:
            e['hinweis'] = f'Original nur {ii.get("width")}×{ii.get("height")} Pixel'
        e['geprueft_am'] = HEUTE
        out.append(e)
    if fehler:
        for f in fehler:
            print('FEHLER', f)
    ziel = os.path.join(W, '..', 'daten', 'fotos', 'europa.json')
    os.makedirs(os.path.dirname(ziel), exist_ok=True)
    meta = {'bereich': 'Europa', 'stand': HEUTE,
            'quelle': 'Wikimedia Commons (gefunden über die Bilder der Wikipedia-Artikel de/en und die Dateisuche)',
            'regeln': 'Nur CC0, CC BY, CC BY-SA oder gemeinfrei. passt: genau = zeigt das Gericht in der beschriebenen Form; '
                      'aehnlich = Gericht erkennbar, aber Abweichung (siehe abweichung); keins = kein passendes freies Foto gefunden. '
                      'Bewertung anhand von Dateibeschreibung und Kategorien, die Bilder selbst wurden nicht angesehen.',
            'anzahl': len(out),
            'zaehlung': {k: sum(1 for x in out if x['passt'] == k) for k in ('genau', 'aehnlich', 'keins')},
            'fotos': out}
    json.dump(meta, open(ziel, 'w'), ensure_ascii=False, indent=1)
    print('geschrieben', ziel, meta['anzahl'], meta['zaehlung'], 'Fehler', len(fehler))


main()
