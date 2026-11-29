# Unabhängige Gegenprüfung: frisch geholte de-/en-Wikipedia-Listen (roh/) gegen die GEBAUTEN App-Daten
import re, json, datetime, difflib, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from app_nr1 import finde
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'roh')
MON = {m: i + 1 for i, m in enumerate(['januar','februar','märz','april','mai','juni','juli','august','september','oktober','november','dezember'])}
MON_EN = {m: i + 1 for i, m in enumerate(['january','february','march','april','may','june','july','august','september','october','november','december'])}
def entlinke(s):
    s = re.sub(r'<ref[^>]*/>|<ref.*?</ref>', '', s, flags=re.S)
    s = re.sub(r'\{\{[Dd]agger[^}]*\}\}', '', s)
    s = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]', r'\1', s)
    s = re.sub(r"'''?", '', s); s = re.sub(r'<[^>]+>', '', s)
    return s.strip().strip('"').strip()
def de_vorlage(txt):
    out = []
    for blk in re.findall(r'\{\{Nummer-eins-Hits Zeile(.*?)\n\s*\}\}', txt, flags=re.S):
        f = dict((m.group(1).strip(), m.group(2).strip()) for m in re.finditer(r'\|\s*(\w+)\s*=([^\n]*)', blk))
        if f.get('Chartein'):
            a, b = f['Chartein'], f.get('Chartaus', '')
            if len(a) == 7: a += '-01'
            if len(b) == 7:
                y, m = int(b[:4]), int(b[5:7]); n = datetime.date(y + (m == 12), m % 12 + 1, 1) - datetime.timedelta(days=1); b = n.isoformat()
            out.append((a, b, entlinke(f.get('Titel', '')), entlinke(f.get('Interpret', ''))))
    return out
def dt_de(s, jahr):
    m = re.match(r'\s*(\d+)\.\s*([A-Za-zäÄ]+)\s*(\d{4})?', s)
    if not m: return None
    return datetime.date(int(m.group(3) or jahr), MON[m.group(2).lower()], int(m.group(1)))
def de_liste(txt, jahr):
    zl = txt.split('\n'); idx = [i for i, l in enumerate(zl) if re.match(r'\|\s*width\s*=', l)]
    ende = len(zl)
    for i in range(idx[0] + 1, len(zl)):
        if re.match(r'\|\s*width\s*=', zl[i]) or zl[i].startswith('==') or zl[i].startswith('{|'): ende = i; break
    sing = '\n'.join(zl[idx[0]:ende])
    out = []; cur = None
    for z in sing.split('\n'):
        if z.startswith('* '):
            m = re.match(r"\*\s*(.*?):\s*(''.*)$", z)
            cur = (entlinke(m.group(2)) if m else entlinke(z[2:]), entlinke(m.group(1)) if m else '')
        elif z.startswith('**') and cur:
            m = re.search(r'\(([^,)]*?)\s*[–-]\s*([^,)]*)', z)
            if not m: continue
            a = dt_de(m.group(1), jahr); b = dt_de(m.group(2), jahr)
            if a and b and b < a: a = a.replace(year=a.year - 1)
            out.append((a.isoformat(), b.isoformat(), cur[0], cur[1])); cur = None
    return out
def de_eintraege(jahr):
    p = os.path.join(R, 'de-%d.txt' % jahr)
    if not os.path.exists(p): return []
    t = open(p).read()
    return de_vorlage(t) if 'Nummer-eins-Hits Zeile' in t else de_liste(t, jahr)
def en_grid(jahr):
    p = os.path.join(R, 'en-%d.txt' % jahr)
    if not os.path.exists(p): return []
    t = open(p).read()
    tabs = re.findall(r'\{\|[^\n]*sortable.*?\n\|\}', t, flags=re.S) or re.findall(r'\{\|.*?\n\|\}', t, flags=re.S)
    rows = []
    for tab in tabs:
        if 'Issue date' not in tab and 'Date' not in tab: continue
        aktiv = {}  # spalte -> [rest, inhalt]
        for roh in re.split(r'\n\|-[^\n]*', tab)[1:]:
            z = [l for l in roh.strip().split('\n') if l.startswith('|') and not l.startswith('|}') and not l.startswith('|+')]
            if not z: continue
            zelle = []
            for l in z: zelle += l[1:].split('||')
            reihe = {}; ci = 0; q = list(zelle)
            for c in range(12):
                if c in aktiv and aktiv[c][0] > 0:
                    reihe[c] = aktiv[c][1]; aktiv[c][0] -= 1
                    if aktiv[c][0] == 0: del aktiv[c]
                    continue
                if not q: break
                cell = q.pop(0)
                rs = 1; m = re.search(r'rowspan\s*=\s*"?(\d+)', cell)
                if m: rs = int(m.group(1))
                if re.match(r'\s*(?:[\w-]+\s*=\s*("[^"]*"|#?\w+)\s*)+\|(?!\|)', cell) and '[[' not in cell.split('|')[0]:
                    cell = cell.split('|', 1)[1]
                reihe[c] = entlinke(cell)
                if rs > 1: aktiv[c] = [rs - 1, reihe[c]]
            m = re.match(r'\s*(\d+)\s+([A-Za-z]+)', reihe.get(0, ''))
            if m and m.group(2).lower() in MON_EN:
                rows.append((datetime.date(jahr, MON_EN[m.group(2).lower()], int(m.group(1))).isoformat(), reihe.get(1, ''), reihe.get(2, '')))
        if rows: break
    return rows
def norm(s):
    s = s.lower().replace('’', "'").replace('`', "'")
    s = re.sub(r'\(.*?\)', ' ', s)
    s = re.sub(r'[^a-z0-9äöüß ]+', ' ', s)
    return ' '.join(s.split())
def aehn(a, b):
    a, b = norm(a), norm(b)
    if not a or not b: return 0
    if a in b or b in a: return 1.0
    return difflib.SequenceMatcher(None, a, b).ratio()
def de_wiki(ds):
    j = int(ds[:4])
    for jj in (j, j + 1, j - 1):
        for a, b, t, i in de_eintraege(jj):
            if a <= ds <= (b or a): return (a, b, t, i, jj)
    return None
def en_wiki(ds):
    j = int(ds[:4])
    r = [x for x in en_grid(j) + en_grid(j - 1) if x[0] <= ds]
    if not r: return None
    r.sort(); return r[-1]
if __name__ == '__main__':
    daten = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'stichproben-daten.json')))
    erg = []
    for ds in daten:
        app = finde(ds); dw = de_wiki(ds); ew = en_wiki(ds) if ds >= '1970' else None
        z = {'datum': ds, 'app': app and [app['ab'], app['bis'], app['titel'], app['interpret'], app['flags']],
             'de_wiki': dw and list(dw[:4]), 'en_wiki': ew and list(ew)}
        st = []
        if not app: st.append('APP_LEER')
        if dw and app:
            s = aehn(app['titel'], dw[2]); st.append('de=%.2f' % s)
        elif not dw: st.append('de_fehlt')
        if ew and app:
            s = aehn(app['titel'], ew[1]); st.append('en=%.2f' % s)
        z['status'] = ' '.join(st); erg.append(z)
        print(ds, '|', app and (app['titel'] + ' – ' + app['interpret']), '|', dw and dw[2], '|', ew and ew[1], '|', z['status'])
    json.dump(erg, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'wochen-ergebnis.json'), 'w'), ensure_ascii=False, indent=1)
