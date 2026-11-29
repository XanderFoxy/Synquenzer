import json, os, re, sys, unicodedata
# s2_titel.py -> titel.json : de-/en-Artikel je Interpret (Links aus Nr.-1-Liste, Liedartikel-Infobox, sonst Raten + Prüfen)
HIER = os.path.dirname(os.path.abspath(__file__)); os.chdir(HIER); sys.path.insert(0, HIER)
from hole import seite, suche
M = '../'
B = M + 'charts-2000er-2020er.json-bau/'; A = M + 'charts-andere-bau/'
I = json.load(open('interpreten.json'))
HAND = json.load(open('titel_hand.json')) if os.path.exists('titel_hand.json') else {}

def n(s):
    s = (s or '').replace('’', "'").replace('&', ' and ')
    s = unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode()
    s = re.sub(r'\(.*?\)', '', s); s = re.sub(r"'", '', s); s = re.sub(r'[^a-z0-9]+', ' ', s).strip()
    return re.sub(r'^the ', '', s)

def passt(name, link):
    a, b = n(name), n(link)
    return bool(a) and (a == b or (len(a) > 3 and (a in b or b in a)))

def ladecache():
    de, en, disko = {}, {}, {}
    de.update(json.load(open(B + 'de_art.json'))); en.update(json.load(open(B + 'en_art.json')))
    for f in os.listdir(A + 'art'):
        if f.endswith('.json'):
            d = json.load(open(A + 'art/' + f))
            (de if f.startswith('de') else en).update(d)
    for f in ['disko_de.json', 'disko_de2.json']:
        disko.update(json.load(open(B + f)))
    return de, en, disko
LIED_DE, LIED_EN, DISKO = ladecache()

def hol(lang, t):
    if not t: return None
    if lang == 'de' and t in DISKO and DISKO[t].get('wikitext'):
        v = DISKO[t]; return {'titel': v.get('titel') or t, 'url': v.get('url'), 'wikitext': v['wikitext'], 'fehlt': False}
    return seite(lang, t)

def infobox_links(wt, feld):
    m = re.search(r'\|\s*(?:%s)\s*=\s*([^\n]*)' % feld, wt or '', re.I)
    if not m: return []
    return [x.split('|')[0].strip() for x in re.findall(r'\[\[([^\]]+)\]\]', m.group(1))]

def ist_bkl(wt):
    return bool(re.search(r'\{\{\s*(Begriffsklärung|disambiguation|dab|hndis|geodis|surname|given name)\s*(\||\}\})', wt or '', re.I)) or 'may refer to' in (wt or '')[:3000]

MUSIK = re.compile(r'(?i)sänger|band|musik|gruppe|duo|interpret|komponist|rapper|produzent|dj\b|singer|musician|group|songwriter|record producer|album|single')
def prueft(lang, t, x, locker=False):
    r = hol(lang, t)
    if not r or not r.get('wikitext') or ist_bkl(r['wikitext']): return None
    w = r['wikitext']; wn = n(w[:300000])
    if re.search(r'(?i)\{\{\s*infobox (song|single|album|film|television)', w[:3000]): return None
    kopf = n(w[:5000])
    namen = [x['name']] + x.get('auch_als', [])
    if not any(n(nm) and (n(nm) in kopf or n(nm) in n(r['titel'])) for nm in namen): return None
    treffer = any(len(n(l['titel'])) > 3 and n(l['titel'])[:18] in wn for l in x['lieder'])
    if treffer: return r['titel']
    if locker and MUSIK.search(w[:8000]): return r['titel']
    return None

def kandidaten(x, lang):
    name = x['name']; out = []
    solo = all(l['gutschrift'] == name for l in x['lieder'])
    if lang == 'de':
        for L in x['links_de']:
            if passt(name, L) or (solo and len(x['links_de']) == 1): out.append(L)
    for l in x['lieder']:
        if lang == 'de' and l.get('de_t') in LIED_DE:
            for L in infobox_links(LIED_DE[l['de_t']].get('wikitext'), 'Interpret'):
                if passt(name, L) or solo: out.append(L)
        if lang == 'en' and l.get('en_t') in LIED_EN:
            for L in infobox_links(LIED_EN[l['en_t']].get('wikitext'), 'artist'):
                if passt(name, L) or solo: out.append(L)
    zus = ['', ' (Band)', ' (Sänger)', ' (Sängerin)', ' (Musiker)', ' (Rapper)', ' (DJ)', ' (Musikerin)'] if lang == 'de' else ['', ' (band)', ' (singer)', ' (musician)', ' (rapper)', ' (DJ)', ' (group)', ' (duo)']
    out += [name + z for z in zus]
    seen = []
    for o in out:
        if o and o not in seen: seen.append(o)
    return seen

if __name__ == '__main__':
    res = json.load(open('titel.json')) if os.path.exists('titel.json') else {}
    for x in I:
        name = x['name']
        if name in res and res[name].get('fertig'): continue
        r = {'fertig': True}
        for lang in ('de', 'en'):
            h = HAND.get(name, {}).get(lang, 'AUTO')
            if h != 'AUTO':
                r[lang] = h; continue
            gef = None
            kand = kandidaten(x, lang)
            for k in kand[:9]:
                gef = prueft(lang, k, x)
                if gef: break
            if not gef:
                for k in kand[:9]:
                    if passt(name, k):
                        gef = prueft(lang, k, x, locker=True)
                        if gef: break
            if not gef:
                for k in suche(lang, name + ' ' + x['lieder'][0]['titel'])[:4] + suche(lang, name)[:3]:
                    if n(k) == n(x['lieder'][0]['titel']): continue
                    if re.match(r'(?i)(list|liste|discography|diskografie|timeline|chronologie)\b', k) or '/' in k: continue
                    if not passt(name, k): continue
                    g = prueft(lang, k, x)
                    if g: gef = g; break
            r[lang] = gef
        res[name] = r
        print(name, '|', r.get('de'), '|', r.get('en'), flush=True)
        json.dump(res, open('titel.json', 'w'), ensure_ascii=False, indent=0)
    print('fertig', len(res), sum(1 for v in res.values() if v.get('de')), sum(1 for v in res.values() if v.get('en')))
