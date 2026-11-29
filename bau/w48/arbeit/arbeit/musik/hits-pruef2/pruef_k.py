# Holt de-Wiki-Artikel + Diskografie frisch und listet DE-Chartplatzierungen (Charteintrag-Vorlagen) nach DE-Chartjahr
import json, re, os, sys, time, urllib.parse, subprocess
P = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(P, 'roh-k')
UA = 'Mozilla/5.0 (compatible; pruef-skript/1.0)'
def hole(titel):
    fn = os.path.join(R, re.sub(r'[^\w.-]+', '_', titel) + '.txt')
    if not os.path.exists(fn):
        url = 'https://de.wikipedia.org/w/index.php?title=' + urllib.parse.quote(titel.replace(' ', '_')) + '&action=raw'
        subprocess.run(['curl', '-s', '-L', '-A', UA, url, '-o', fn]); time.sleep(0.4)
    t = open(fn, errors='replace').read()
    m = re.match(r'#(?:WEITERLEITUNG|REDIRECT)\s*\[\[([^\]|#]+)', t, flags=re.I)
    if m: return hole(m.group(1))
    return titel, t
def entl(s):
    s = re.sub(r'<ref[^>]*/>|<ref.*?</ref>', '', s, flags=re.S)
    s = re.sub(r'\[\[(?:Datei|File|Bild):[^\]]*\]\]', '', s)
    s = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]', r'\1', s); s = re.sub(r'<[^>]+>', ' ', s)
    return re.sub(r"'''?", '', s).strip()
FNZ = {}
def eintraege(t):
    FNZ.clear(); FNZ.update({m.group(1): entl(m.group(2)) for m in re.finditer(r'\{\{FNZ\|(\w+)\|([^\n]*)\}\}', t)})
    out = []
    # Charttabellen nach Art trennen (nur Singles)
    stuecke = re.split(r'\{\{Charttabelle', t)
    for st in stuecke[1:]:
        art = re.search(r'\|\s*Art\s*=\s*([^\n|]*)', st)
        if art and 'Single' not in art.group(1) and 'Lied' not in art.group(1): continue
        out += _eintraege(st)
    return out
def infobox(t):
    # {{Infobox Chartplatzierungen ... | Singles = ... |Titel  |{{Charts|DE|Platz|Jahr=..|TT.MM.JJJJ|Wochen}}
    out = []
    t = re.sub(r'<ref[^>]*/>|<ref.*?</ref>', '', t, flags=re.S)
    m = re.search(r'\|\s*Singles\s*=(.*?)(?:\n\|\s*(?:Alben|Quellen[^=]*|EPs|Videoalben|Boxsets|Kompilationen|Livealben|Soundtracks)\s*=|\n\}\})', t, flags=re.S)
    if not m: return out
    titel = None
    for z in m.group(1).split('\n'):
        z = z.strip()
        if not z.startswith('|'): continue
        if '{{Charts|' in z:
            c = re.search(r'\{\{Charts\|DE\|([^|}]*)\|(?:Jahr=(\d{4})\|)?(\d{2})\.(\d{2})\.(\d{4})', z)
            if c and titel:
                out.append(('%s-%s-%s' % (c.group(5), c.group(4), c.group(3)), titel, c.group(1).strip(), 'Einstieg', 'Platz-1/Höchstjahr ' + (c.group(2) or '')))
        else:
            titel = entl(z[1:])
    return out
def _eintraege(t):
    out = []
    for blk in re.findall(r'\{\{Charteintrag(.*?)\n\}\}', t, flags=re.S):
        f = {}
        for m in re.finditer(r'\|\s*([A-Za-z_]+\d*)\s*=\s*((?:\[\[[^\]]*\]\]|\{\{[^}]*\}\}|[^|\n])*)', blk):
            f[m.group(1)] = m.group(2).strip()
        for n in [''] + [str(i) for i in range(2, 9)]:
            if 'Titel' + n not in f: continue
            jahr = f.get('Jahr' + n) or f.get('Jahr', '')
            jde = f.get('Jahr_DE' + n) or jahr
            pos = f.get('POS_DE' + n)
            fn = re.search(r'\{\{FN\|(\w+)\}\}', pos or '')
            anm = entl(f.get('Anmerkung' + n, ''))
            if fn and FNZ.get(fn.group(1)): anm = anm + ' FN: ' + FNZ[fn.group(1)]
            out.append((jde, entl(f['Titel' + n]), pos, jahr, anm[:400]))
    return out
if __name__ == '__main__':
    st = json.load(open(os.path.join(P, 'steckbrief-stichproben.json')))
    erg = {}
    for a in st:
        de = [q for q in a['quellen'] if 'de.wikipedia' in q]
        if not de: print('##', a['name'], 'keine de-Quelle'); continue
        titel = urllib.parse.unquote(de[0].split('/wiki/')[1]).replace('_', ' ')
        tt, t = hole(titel)
        e = eintraege(t)
        if 'Diskografie' in t:
            _, t2 = hole(tt + '/Diskografie')
            if len(t2) > 200: e += eintraege(t2)
        e += infobox(t)
        mitde = sorted(set(x for x in e if x[2]), key=lambda x: (x[0], x[3]))
        erg[a['name']] = mitde
        print('##', a['name'], '| Daten:', a['erster_hit'], a['jahr'], a['platz'], '| erste DE laut Wiki:', mitde[:3])
    json.dump(erg, open(os.path.join(P, 'steckbrief-wiki.json'), 'w'), ensure_ascii=False, indent=1)
