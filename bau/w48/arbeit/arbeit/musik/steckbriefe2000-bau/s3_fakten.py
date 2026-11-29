import json, os, re, sys, unicodedata
# s3_fakten.py -> fakten.json : je Interpret die aus Wikipedia (de/en Wikitext) gezogenen Rohfakten
HIER = os.path.dirname(os.path.abspath(__file__)); os.chdir(HIER); sys.path.insert(0, HIER)
from hole import seite
from infobox import finde_vorlage, felder, klar
from auswerten_hilfe import alle_vorlagen
import de_charts
from s2_titel import LIED_DE, LIED_EN, DISKO

I = json.load(open('interpreten.json'))
T = json.load(open('titel.json'))
NUR_CACHE = '--cache' in sys.argv

def n(s):
    s = (s or '').replace('’', "'").replace('&', ' and ')
    s = unicodedata.normalize('NFKD', s.lower()).encode('ascii', 'ignore').decode()
    s = re.sub(r'\(.*?\)', '', s); s = re.sub(r"'", '', s); s = re.sub(r'[^a-z0-9]+', ' ', s).strip()
    return re.sub(r'^the ', '', s)

def hol(lang, t):
    if not t: return None
    if lang == 'de' and t in DISKO:
        v = DISKO[t]
        if v.get('wikitext'): return {'titel': v.get('titel') or t, 'url': v.get('url'), 'wikitext': v['wikitext'], 'fehlt': False}
        if v.get('fehlt'): return None
    r = seite(lang, t, nur_cache=NUR_CACHE)
    return r if r and r.get('wikitext') else None

def ohne_refs(s):
    s = re.sub(r'<ref[^>]*/>', '', s); s = re.sub(r'(?s)<ref.*?</ref>', '', s); s = re.sub(r'(?s)<!--.*?-->', '', s)
    return s

def einleitung(w):
    w = ohne_refs(w)
    w = re.sub(r'\{\{\s*efn[^{}]*\}\}', '', w, flags=re.I)
    m = re.search(r"(?m)^(?![{|}!\[*#:=<])[^\n]{0,200}?'{3}", w)
    if not m: return ''
    rest = w[m.start():]
    absatz = re.split(r'\n\s*\n|\n==', rest, 1)[0]
    absatz = re.sub(r'\[\[(?:Datei|File|Bild|Image):[^\n]*?\]\](?=\s|$)', '', absatz)
    return klar(absatz)[:1800]

def personendaten(w):
    w = re.sub(r'(?s)<!--.*?-->', '', w)
    v = finde_vorlage(w, ['Personendaten'])
    f = felder(v) if v else {}
    return {k: klar(f.get(k, '')) for k in ['name', 'alternativnamen', 'kurzbeschreibung', 'geburtsdatum', 'geburtsort', 'sterbedatum', 'sterbeort']} if f else {}

def de_band(w):
    w = re.sub(r'(?s)<!--.*?-->', '', w)
    v = finde_vorlage(w, ['Infobox Band', 'Infobox Musiker', 'Infobox Künstler', 'Infobox Musikgruppe'])
    f = felder(v) if v else {}
    return {k: klar(f.get(k, '')) for k in f} if f else {}

def en_artist(w):
    out = {}
    namen = ['Infobox person', 'Infobox musical artist', 'Infobox Musical artist', 'Infobox band', 'Infobox musician', 'Infobox Musical Artist',
             'Infobox comedian', 'Infobox actor', 'Infobox YouTube personality', 'Infobox Twitch streamer', 'Infobox record label', 'Infobox character']
    w = re.sub(r'(?s)<!--.*?-->', '', w[:90000])
    vs = alle_vorlagen(w, [re.escape(x) for x in namen])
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

SKIP_H = re.compile(r'(?i)Autor|Produktion|Produzent|Kompos|Gast|Beteilig|Remix|Songwriter|andere|Coverversion|Mitwirk|Kooperation|Benefiz|Features?\b|Als Gast')
def charteintraege(w, seite_url):
    """Single-Charteinträge DE: Charttabelle (Art = Singles) + Infobox Chartplatzierungen (mit Einstiegsdatum)"""
    out = []
    for tab in alle_vorlagen(w, ['Charttabelle']):
        pos = w.find(tab)
        hs = re.findall(r'\n=+\s*([^=\n]+?)\s*=+', w[:pos]); hd = hs[-1] if hs else ''
        kopf = tab[:800]
        art = re.search(r'\|\s*Art\s*=\s*([^\n|]*)', kopf); art = art.group(1).strip() if art else ''
        if not re.search(r'(?i)single|lied|song', art): continue
        if re.search(r'(?i)gast|beitr|promo|als (feature|gast)', art) or SKIP_H.search(hd): continue
        for e in alle_vorlagen(tab, ['Charteintrag']):
            f = felder(e)
            jahr = re.search(r'\d{4}', f.get('jahr', '') or '')
            for suf in [''] + [str(i) for i in range(1, 13)]:
                t = f.get('titel' + suf)
                if not t: continue
                pos_ = re.search(r'\d+', klar(f.get('pos_de' + suf, '') or ''))
                wo = re.search(r'\d+', klar(f.get('wo_de' + suf, '') or ''))
                jde = re.search(r'\d{4}', f.get('jahr_de' + suf, '') or '')
                jj = re.search(r'\d{4}', f.get('jahr' + suf, '') or '') if suf else None
                an = f.get('anmerkung' + suf, '') or ''
                ev = re.search(r'Erstveröffentlichung:\s*([^\n<]*)', an)
                out.append({'titel': klar(t), 'jahr': int((jj or jahr).group(0)) if (jj or jahr) else None,
                            'jahr_de': int(jde.group(0)) if jde else None,
                            'pos_de': int(pos_.group(0)) if pos_ else None, 'wo_de': int(wo.group(0)) if wo else None,
                            'erstveroeff': de_charts.ev_datum(klar(ev.group(1))) if ev else None,
                            'anmerkung': klar(an)[:200], 'q': 'charttabelle', 'url': seite_url})
    for s in de_charts.infobox_singles(w):
        out.append({'titel': s['titel'], 'jahr': s['jahr'], 'jahr_de': s['jahr'], 'pos_de': s['platz'], 'wo_de': s['wochen'],
                    'einstieg': s['einstieg'], 'erstveroeff': None, 'anmerkung': '', 'q': 'infobox', 'url': seite_url})
    return out

def single_liste(w):
    out = []
    teile = re.split(r'(?m)^(=+[^=\n]+=+)\s*$', w)
    aktiv = False
    for t in teile:
        if re.match(r'^=+', t):
            aktiv = bool(re.search(r'(?i)single|lieder', t)) and not re.search(r'(?i)album|gast', t); continue
        if not aktiv: continue
        for m in re.finditer(r"(?m)^\*+\s*(\d{4})\s*[:–-]?\s*(?:'')?\[*([^'\]\n|]+)", t):
            out.append({'jahr': int(m.group(1)), 'titel': m.group(2).strip()})
    return out

def de_gruendung(lead):
    m = re.search(r'(\d{4}) (?:in [^ ]+ )?gegründete', lead) or re.search(r'gegründet (?:im Jahr |\w+ )?(\d{4})', lead)
    return int(m.group(1)) if m else None

Q = r"(?:„([^“\n]{2,40})“|\"([^\"\n]{2,40})\"|''([^'\n]{2,40})'')"
def frueher_name(texte):
    out = []
    pats = [r"(?:originally|initially|formerly|first) (?:called|named|known as|performing as|billed as) " + Q,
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

KONTEXT = [('Deutschland sucht den Superstar', r'Deutschland sucht den Superstar|\bDSDS\b'), ('Popstars', r'\bPopstars\b'),
           ('The Voice of Germany', r'The Voice of Germany'), ('The Voice', r'\bThe Voice\b'), ('Big Brother', r'Big Brother'),
           ('Star Search', r'Star Search'), ('X Factor', r'X Factor'), ('American Idol', r'American Idol'), ('Pop Idol', r'Pop Idol'),
           ('Unser Star für Oslo', r'Unser Star für Oslo'), ('Germany’s Next Topmodel', r'Germany’s Next Topmodel|Germany\'s Next Topmodel'),
           ('Eurovision Song Contest', r'Eurovision Song Contest|Grand Prix Eurovision'), ('YouTube', r'YouTube'), ('TikTok', r'TikTok'),
           ('Fernsehen', r'TV total|Fernsehsendung|Comedy-Sendung'), ('Film', r'Filmmusik|Soundtrack|Titellied des Films')]
def kontext(lead):
    out = []
    for k, m in KONTEXT:
        if re.search(m, lead or '') and k not in out: out.append(k)
    return out

if __name__ == '__main__':
    res = {}
    for x in I:
        name = x['name']; t = T.get(name, {})
        de = hol('de', t.get('de')); en = hol('en', t.get('en'))
        dd = hol('de', de['titel'] + '/Diskografie') if de else None
        f = {'name': name, 'de_titel': de['titel'] if de else None, 'de_url': de.get('url') if de else None,
             'en_titel': en['titel'] if en else None, 'en_url': en.get('url') if en else None,
             'disko_url': dd.get('url') if dd else None}
        if de:
            w = de['wikitext']
            f['de_lead'] = einleitung(w)
            f['de_person'] = personendaten(w)
            f['de_band'] = de_band(w)
            f['de_charts'] = charteintraege(w, de.get('url')) + (charteintraege(dd['wikitext'], dd.get('url')) if dd else [])
            f['de_singles'] = single_liste(w) + (single_liste(dd['wikitext']) if dd else [])
            f['de_gruendung'] = de_gruendung(f['de_lead'])
            f['de_kontext'] = kontext(f['de_lead'])
        if en:
            w = en['wikitext']
            f['en_kurz'] = kurzbeschr(w)
            f['en_lead'] = einleitung(w)
            f['en_info'] = en_artist(w)
        texte = []
        if en: texte.append(ohne_refs(en['wikitext'][:25000]))
        if de: texte.append(ohne_refs(de['wikitext'][:25000]))
        # DE-Chartplätze und Einstiegsdaten aus den Liedartikeln der Archiv-Titel
        eld = []; lde = []
        for l in x['lieder']:
            v = LIED_EN.get(l.get('en_t') or '')
            if v and v.get('wikitext'):
                m = re.findall(r'(?i)\{\{\s*single ?chart\s*\|\s*(?:West )?Germany\d?\s*\|\s*(\d+)', v['wikitext'])
                if m: eld.append({'id': l['id'], 'titel': l['titel'], 'jahr': l['jahr'], 'platz': min(int(z) for z in m), 'url': v.get('url')})
            v = LIED_DE.get(l.get('de_t') or '')
            if v and v.get('wikitext'):
                for s in de_charts.infobox_singles(v['wikitext']):
                    lde.append(dict(s, id=l['id'], archiv_titel=l['titel'], url=v.get('url')))
                le = einleitung(v['wikitext'])
                if le: lde.append({'id': l['id'], 'archiv_titel': l['titel'], 'lead': le[:600], 'url': v.get('url'), 'kontext': kontext(le)})
        f['en_lied_de'] = eld; f['de_lied'] = lde
        f['frueher_namen'] = frueher_name(texte)
        res[name] = f
    json.dump(res, open('fakten.json', 'w'), ensure_ascii=False, indent=0)
    print(len(res), 'de', sum(1 for v in res.values() if v.get('de_titel')), 'en', sum(1 for v in res.values() if v.get('en_titel')),
          'charts', sum(1 for v in res.values() if any(c['pos_de'] for c in v.get('de_charts', []))),
          'mit Einstieg', sum(1 for v in res.values() if any(c.get('einstieg') for c in v.get('de_charts', []))))
