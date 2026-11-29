# Analyse: lassen sich Referenz, Korrekturen, weltberuehmt_vorhandene den Gerichten zuordnen?
import json, glob, os, re, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'skripte'))
import bau_app as B
W = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
def lade_roh():
    laender = {}
    for f in sorted(glob.glob(os.path.join(W, 'daten', '*.json'))):
        for l in json.load(open(f))['laender']:
            iso = l['iso2'].upper()
            if iso not in laender: laender[iso] = json.loads(json.dumps(l)); continue
            alt = laender[iso]
            for g in l['gerichte']:
                k = B.schluessel(g)
                t = next((i for i, a in enumerate(alt['gerichte']) if B.schluessel(a) == k or B.falten(a['name']) == B.falten(g['name'])), None)
                if t is None: alt['gerichte'].append(g)
                else: alt['gerichte'][t] = B.vereinen(alt['gerichte'][t], g)
    return laender
def norm(s):
    s = re.sub(r'\((?:europa_[a-z_]+\.json|beide Dateien)\)', '', s)
    return B.falten(s).strip()
def finde(name, gerichte):
    n = norm(name)
    kand = []
    for i, g in enumerate(gerichte):
        voll = B.falten(g['name']); kurz = B.falten(re.split(r'\s*\(', g['name'])[0]); orig = B.falten(re.split(r'[(/]', g['original'])[0]).strip()
        nk = re.split(r'\s*\(', n)[0].strip()
        if n == voll: return i, 'exakt'
        if nk == kurz or n == kurz or nk == voll: kand.append((i, 'kurz'))
        elif nk == orig or n == orig: kand.append((i, 'orig'))
        else:
            inner = re.findall(r'\(([^)]*)\)', n)
            if any(B.falten(x).strip() in (kurz, orig) for x in inner): kand.append((i, 'klammer'))
    if len(kand) == 1: return kand[0]
    if kand: return kand[0][0], 'mehrdeutig'
    return None, None
if __name__ == '__main__':
    roh = lade_roh()
    for f in sorted(glob.glob(os.path.join(W, 'daten', 'neu', '*.json'))):
        if os.path.isdir(f): continue
        for l in json.load(open(f))['laender']:
            iso = l['iso2'].upper(); alt = roh[iso]['gerichte']
            neu = l.get('neue_gerichte', [])
            r = l['referenz']
            i, art = finde(r['name_des_gerichts'], alt)
            j, art2 = finde(r['name_des_gerichts'], neu)
            if r['schon_vorhanden'] and i is None: print('REF?', f, iso, r['name_des_gerichts'], '| alt:', [g['name'] for g in alt])
            if not r['schon_vorhanden'] and j is None: print('REF-NEU?', f, iso, r['name_des_gerichts'], '| neu:', [g['name'] for g in neu])
            if not r['schon_vorhanden'] and j not in (None, 0): print('REF-NEU nicht zuerst', iso, j)
            if art in ('mehrdeutig',) or art2 == 'mehrdeutig': print('MEHRDEUTIG', iso, r['name_des_gerichts'])
            if r['schon_vorhanden'] and i is not None and art != 'exakt': print('  ref', iso, art, r['name_des_gerichts'], '->', alt[i]['name'])
            for k in l.get('korrekturen', []):
                i, art = finde(k['gericht'], alt)
                if i is None: print('KORR?', iso, k['gericht'], k['feld'])
                elif art != 'exakt': print('  korr', iso, art, k['gericht'], '->', alt[i]['name'])
            for w in l.get('weltberuehmt_vorhandene', []):
                i, art = finde(w['gericht'], alt)
                if i is None: print('WELT?', iso, w['gericht'])
                elif art != 'exakt': print('  welt', iso, art, w['gericht'], '->', alt[i]['name'])
            # neue Gerichte, die es schon gibt?
            for g in neu:
                i, art = finde(g['name'], alt)
                o = B.falten(re.split(r'[(/]', g['original'])[0]).strip()
                dop = [a['name'] for a in alt if B.falten(re.split(r'[(/]', a['original'])[0]).strip() == o]
                if i is not None or dop: print('NEU-SCHON-DA?', iso, g['name'], '|', art, dop)
