import json, os, re, sys, unicodedata
# s3_fakten.py -> fakten.json : je Interpret die aus Wikipedia (de/en Wikitext) gezogenen Rohfakten
HIER = os.path.dirname(os.path.abspath(__file__)); os.chdir(HIER); sys.path.insert(0, HIER)
B = '../charts-1960er-1970er.json-bau/'
sys.path.insert(0, B)
from hole import seite
from infobox import finde_vorlage, felder, klar
from auswerten_hilfe import alle_vorlagen

I = json.load(open('interpreten.json'))
T = json.load(open('titel.json'))
DISKO = json.load(open(B + 'art/disko.json'))
NUR_CACHE = '--cache' in sys.argv
LIED_DE = {}
for _f in ['de', 'de2', 'de3', 'de4', 'erg_de', 'erg_de2']:
    try: LIED_DE.update(json.load(open(B + f'art/{_f}.json')))
    except Exception: pass
LIED_EN = {}
for _f in ['en', 'en2', 'en3', 'en4', 'erg_en']:
    try: LIED_EN.update(json.load(open(B + f'art/{_f}.json')))
    except Exception: pass

def n(s):
    s = (s or '').replace('’', "'").replace('&', ' and ')
    s = unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode()
    s = re.sub(r'\(.*?\)', '', s); s = re.sub(r"'", '', s); s = re.sub(r'[^a-z0-9]+', ' ', s).strip()
    return re.sub(r'^the ', '', s)

def hol(lang, t):
    if not t: return None
    if lang == 'de' and t in DISKO and DISKO[t].get('wikitext'):
        v = DISKO[t]; return {'titel': v.get('titel') or t, 'url': v.get('url'), 'wikitext': v['wikitext'], 'fehlt': False}
    r = seite(lang, t, nur_cache=NUR_CACHE)
    return r if r and r.get('wikitext') else None

def ohne_refs(s):
    s = re.sub(r'<ref[^>]*/>', '', s); s = re.sub(r'(?s)<ref.*?</ref>', '', s); s = re.sub(r'(?s)<!--.*?-->', '', s)
    return s

def einleitung(w):
    """erster Fließtext-Absatz: erste Zeile, die mit Text und fettem Namen beginnt"""
    w = ohne_refs(w)
    w = re.sub(r'\{\{\s*efn[^{}]*\}\}', '', w, flags=re.I)
    m = re.search(r"(?m)^(?![{|}!\[*#:=<])[^\n]{0,200}?'{3}", w)
    if not m: return ''
    rest = w[m.start():]
    absatz = re.split(r'\n\s*\n|\n==', rest, 1)[0]
    absatz = re.sub(r'\[\[(?:Datei|File|Bild|Image):[^\n]*?\]\](?=\s|$)', '', absatz)
    return klar(absatz)[:1500]

def personendaten(w):
    w = re.sub(r'(?s)<!--.*?-->', '', w)
    v = finde_vorlage(w, ['Personendaten'])
    f = felder(v) if v else {}
    return {k: klar(f.get(k, '')) for k in ['name', 'alternativnamen', 'kurzbeschreibung', 'geburtsdatum', 'geburtsort', 'sterbedatum', 'sterbeort']} if f else {}

def de_band(w):
    w = re.sub(r'(?s)<!--.*?-->', '', w)
    v = finde_vorlage(w, ['Infobox Band', 'Infobox Musiker', 'Infobox Künstler'])
    f = felder(v) if v else {}
    return {k: klar(f.get(k, '')) for k in f} if f else {}

def en_artist(w):
    from auswerten_hilfe import alle_vorlagen as av
    out = {}
    namen = ['Infobox person', 'Infobox musical artist', 'Infobox Musical artist', 'Infobox band', 'Infobox musician', 'Infobox Musical Artist', 'Infobox comedian', 'Infobox actor']
    w = re.sub(r'(?s)<!--.*?-->', '', w[:80000])
    vs = av(w, [re.escape(x) for x in namen])
    for v in vs:
        f = felder(v)
        for k, val in f.items():
            k2 = k.replace(' ', '_')
            if k2 == 'yearsactive': k2 = 'years_active'
            c = klar(val)
            if c and not out.get(k2): out[k2] = c
        if '_vorlage' not in out: out['_vorlage'] = re.match(r'\{\{\s*([^|\n]+)', v).group(1).strip()
    return out

def kurzbeschr(w):
    m = re.search(r'\{\{\s*short description\s*\|([^}]*)\}\}', w, re.I)
    return m.group(1).strip() if m else ''

def charteintraege(w):
    """Single-Charteinträge DE aus {{Charttabelle ... Art = Singles}}"""
    out = []
    for tab in alle_vorlagen(w, ['Charttabelle']):
        kopf = tab[:600]
        art = re.search(r'\|\s*Art\s*=\s*([^\n|]*)', kopf)
        art = art.group(1).strip() if art else ''
        if not re.search(r'(?i)single|lied|song', art): continue
        for e in alle_vorlagen(tab, ['Charteintrag']):
            f = felder(e)
            jahr = re.search(r'\d{4}', f.get('jahr', '') or '')
            for suf in [''] + [str(i) for i in range(2, 13)]:
                t = f.get('titel' + suf)
                if not t: continue
                pos = re.search(r'\d+', klar(f.get('pos_de' + suf, '') or ''))
                jde = re.search(r'\d{4}', f.get('jahr_de' + suf, '') or '')
                jj = re.search(r'\d{4}', f.get('jahr' + suf, '') or '') if suf else None
                out.append({'titel': klar(t), 'jahr': int((jj or jahr).group(0)) if (jj or jahr) else None,
                            'jahr_de': int(jde.group(0)) if jde else None,
                            'pos_de': int(pos.group(0)) if pos else None,
                            'anmerkung': klar(f.get('anmerkung' + suf, '') or '')[:200]})
    return out

def single_liste(w):
    """frühe Singles aus Aufzählungen (* 1965: ''Titel'') in Abschnitten 'Singles'"""
    out = []
    teile = re.split(r'(?m)^(=+[^=\n]+=+)\s*$', w)
    aktiv = False
    for t in teile:
        if re.match(r'^=+', t):
            aktiv = bool(re.search(r'(?i)single|lieder', t)) and not re.search(r'(?i)album', t); continue
        if not aktiv: continue
        for m in re.finditer(r"(?m)^\*+\s*(\d{4})\s*[:–-]?\s*(?:'')?\[*([^'\]\n|]+)", t):
            out.append({'jahr': int(m.group(1)), 'titel': m.group(2).strip()})
    return out

ZAHLW = r'(\d{4})'
def de_gruendung(lead):
    m = re.search(r'(\d{4}) (?:in [^ ]+ )?gegründete', lead) or re.search(r'gegründet (?:im Jahr |\w+ )?(\d{4})', lead)
    return int(m.group(1)) if m else None

Q = r"(?:„([^“\n]{2,40})“|\"([^\"\n]{2,40})\"|''([^'\n]{2,40})'')"
def frueher_name(texte):
    out = []
    pats = [r"(?:originally|initially|formerly|first) (?:called|named|known as|performing as|billed as) " + Q,
            r"(?:originally|initially|formerly|first) (?:called|named|known as|performing as|billed as) (?:the )?([A-Z][\w'&.\-]*(?:\s+(?:[A-Z&][\w'&.\-]*|and|of))*)",
            r"(?:zunächst|ursprünglich|anfangs|zuerst|früher|vorher) (?:unter dem Namen|namens|als) " + Q,
            r"(?:zunächst|ursprünglich|anfangs|zuerst|früher|vorher) unter dem Namen ([A-ZÄÖÜ][\w'&.\-]*(?:\s+(?:[A-ZÄÖÜ&][\w'&.\-]*|and|of|und))*)"]
    for t in texte:
        for p in pats:
            for m in re.finditer(p, t or ''):
                g = [x for x in m.groups() if x]
                if not g: continue
                s = klar(g[0]).strip(' “”"\',.')
                if s and len(s) > 1 and s not in out and len(out) < 4: out.append(s)
    return out

def textstellen(w, n_zeichen=60000):
    return klar(ohne_refs(w[:n_zeichen]))

res = {}
for x in I:
    name = x['name']; t = T.get(name, {})
    de = hol('de', t.get('de')); en = hol('en', t.get('en'))
    dd = None
    if de:
        dd = hol('de', de['titel'] + '/Diskografie')
    f = {'name': name, 'de_titel': de['titel'] if de else None, 'de_url': de.get('url') if de else None,
         'en_titel': en['titel'] if en else None, 'en_url': en.get('url') if en else None,
         'disko_url': dd.get('url') if dd else None}
    if de:
        w = de['wikitext']
        f['de_lead'] = einleitung(w)
        f['de_person'] = personendaten(w)
        f['de_band'] = de_band(w)
        f['de_charts'] = charteintraege(w) + (charteintraege(dd['wikitext']) if dd else [])
        f['de_singles'] = single_liste(w) + (single_liste(dd['wikitext']) if dd else [])
        f['de_gruendung'] = de_gruendung(f['de_lead'])
        f['de_bkl'] = bool(re.search(r'\{\{\s*Begriffsklärung', w))
    if en:
        w = en['wikitext']
        f['en_kurz'] = kurzbeschr(w)
        f['en_lead'] = einleitung(w)
        f['en_info'] = en_artist(w)
    texte = []
    if en: texte.append(ohne_refs(en['wikitext'][:25000]))
    if de: texte.append(ohne_refs(de['wikitext'][:25000]))
    # deutsche Chartplätze aus en-Liedartikeln (Chart-Tabellen)
    eld = []
    for l in x['lieder']:
        v = LIED_EN.get(l.get('en_t') or '')
        if not v: continue
        m = re.findall(r'(?i)\{\{\s*single ?chart\s*\|\s*(?:West )?Germany\d?\s*\|\s*(\d+)', v.get('wikitext') or '')
        if m: eld.append({'id': l['id'], 'titel': l['titel'], 'jahr': l['jahr'], 'platz': min(int(z) for z in m), 'url': v.get('url')})
    f['en_lied_de'] = eld
    # Kontext des Liedes aus der Einleitung des de-Liedartikels (ESC, Film)
    kx = {}
    for l in x['lieder']:
        v = LIED_DE.get(l.get('de_t') or '')
        if not v or not v.get('wikitext'): continue
        le = einleitung(v['wikitext'])
        zwei = ' '.join(re.split(r'(?<=[.!?])\s+', le)[:3])
        if re.search(r'Eurovision[^.]{0,120}(gewann|gewonnen|Sieger)|(gewann|gewonnen|Sieger)[^.]{0,120}(Eurovision|Grand Prix)', le): kx[l['id']] = 'esc_sieg'
        elif re.search(r'Eurovision|Grand Prix', zwei): kx[l['id']] = 'esc'
        elif re.search(r'(Titellied|Titelsong|Filmmusik|Soundtrack|Titelmelodie|Titelmusik)[^.]{0,40}\bFilm', zwei): kx[l['id']] = 'film'
    f['lied_kontext'] = kx
    f['frueher_namen'] = frueher_name(texte)
    if de:
        voll = klar(ohne_refs(de['wikitext']))
        f['de_genre_zahl'] = {g: len(re.findall(m, voll)) for g, m in [('Schlager', r'Schlager'), ('Rock ’n’ Roll', r'Rock ’n’ Roll|Rock ’n’ Roll|Rock-’n’-Roll|Rock’n’Roll|Rock and Roll'),
            ('Chanson', r'Chanson'), ('Jazz', r'Jazz'), ('Country', r'Country'), ('Soul', r'\bSoul'), ('Disco', r'Disco'), ('Beat', r'\bBeat(?:musik|band|gruppe)?\b'),
            ('Volkstümliche Musik', r'[Vv]olkstümlich|Volksmusik'), ('Operette', r'Operette'), ('Folk', r'\bFolk'), ('Pop', r'\bPop(?:musik|song|sänger|gruppe)?\b')]}
    res[name] = f
json.dump(res, open('fakten.json', 'w'), ensure_ascii=False, indent=0)
print(len(res), 'de', sum(1 for v in res.values() if v.get('de_titel')), 'en', sum(1 for v in res.values() if v.get('en_titel')),
      'charts', sum(1 for v in res.values() if any(c['pos_de'] for c in v.get('de_charts', []))))
