import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from infobox import finde_vorlage, felder, klar
# auswerten.py -> fakten.json : je Lied die aus Wikipedia gelesenen Fakten (Infobox, Charts, Video, Album-Links)
def lade(*fs):
    d = {}
    for f in fs:
        if os.path.exists(f): d.update(json.load(open(f)))
    return d
DE = lade('art/de.json', 'art/de2.json', 'art/de3.json', 'art/de4.json', 'art/erg_de.json', 'art/erg_de2.json'); EN = lade('art/en.json', 'art/en2.json', 'art/en3.json', 'art/en4.json', 'art/erg_en.json')
ALB_EN = lade('art/alb_en.json'); ALB_DE = lade('art/alb_de.json')
L = json.load(open('lieder_verkn.json'))
def art(db, t):
    if not t: return None
    for k in (t, t.split('#')[0]):
        if k in db and db[k]['wikitext'] and not db[k]['fehlt']: return db[k]
    return None
def jahr(s):
    m = re.search(r'\b(19[4-9]\d)\b', s or ''); return int(m.group(1)) if m else None
def link_ziel(raw):
    m = re.search(r'\[\[([^|\]#]+)', raw or ''); return m.group(1).strip() if m else None
import unicodedata
STOP = {'the', 'and', 'his', 'her', 'orchestra', 'band', 'singers', 'with', 'feat', 'featuring', 'und', 'die', 'der', 'orchester', 'chor', 'group', 'their', 'starring', 'von', 'los', 'les'}
def toks(s):
    s = unicodedata.normalize('NFKD', (s or '').lower()).encode('ascii', 'ignore').decode()
    return {t for t in re.split(r'[^a-z0-9]+', s) if len(t) >= 3 and t not in STOP}
def passt(a, b):
    na = re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFKD', (a or '').lower()).encode('ascii', 'ignore').decode())
    nb = re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFKD', (b or '').lower()).encode('ascii', 'ignore').decode())
    if na and na == nb: return True
    return bool(toks(a) & toks(b))
LEAD = ''
def alle_vorlagen(w, namen):
    out = []
    for m in re.finditer(r'\{\{\s*(?:' + '|'.join(namen) + r')\s*[|\n]', w or '', re.I):
        i = m.start(); tiefe = 0; j = i
        while j < len(w):
            if w.startswith('{{', j): tiefe += 1; j += 2; continue
            if w.startswith('}}', j):
                tiefe -= 1; j += 2
                if tiefe == 0: out.append(w[i:j]); break
                continue
            j += 1
    return out
INTERPRET = ''
def en_box(w):
    boxen = [felder(v) for v in alle_vorlagen(w, ['Infobox song', 'Infobox single'])]
    boxen = [b for b in boxen if b]
    if not boxen: return None
    f = next((b for b in boxen if passt(klar(b.get('artist', '')), INTERPRET)), None)
    erste = boxen[0]
    if f is None:
        return {'passt': False, 'vorlage': {k: klar(erste.get(k, '')) for k in ['name', 'artist', 'released', 'album', 'label']}}
    r = {k: klar(f.get(k, '')) for k in ['name', 'type', 'artist', 'album', 'from album', 'ep', 'released', 'label', 'b-side', 'format', 'a-side', 'writer', 'genre']}
    raw_alb = f.get('album') or f.get('from album') or ''
    r['album_link'] = link_ziel(raw_alb)
    r['misc_raw'] = f.get('misc', '')
    r['passt'] = True; r['boxnr'] = boxen.index(f)
    if f is not erste: r['vorlage'] = {k: klar(erste.get(k, '')) for k in ['name', 'artist', 'released', 'album', 'label']}
    return r
def de_box(w):
    boxen = [felder(v) for v in alle_vorlagen(w, ['Infobox Song', 'Infobox Single'])]
    boxen = [b for b in boxen if b]
    if not boxen: return None
    f = next((b for b in boxen if passt(klar(b.get('interpret', '')), INTERPRET) or (not klar(b.get('interpret', '')) and passt(LEAD, INTERPRET))), None)
    if f is None:
        b0 = boxen[0]
        r = {'passt': False, 'vorlage': {k: klar(b0.get(k, '')) for k in ['titel', 'interpret', 'veröffentlichung', 'album', 'label']}}
        for n in range(1, 30):
            cv = klar(b0.get(f'coverversion{n}', ''))
            if cv and passt(cv, INTERPRET): r['cover_jahr'] = jahr(b0.get(f'jahr{n}', '')); r['cover_name'] = cv
        return r
    r = {k: klar(f.get(k, '')) for k in ['titel', 'interpret', 'veröffentlichung', 'label', 'album', 'autor', 'musik', 'text']}
    r['album_link'] = link_ziel(f.get('album', '')); r['passt'] = True
    return r
def video(w):
    for m in re.finditer(r'External music video', w or '', re.I):
        seg = w[m.start(): m.start() + 600]
        y = re.search(r'\{\{\s*YouTube\s*\|\s*(?:id\s*=\s*)?([A-Za-z0-9_-]{11})\b', seg, re.I)
        if y: return y.group(1)
    return None
def charts_de_art(w, land='DEU-S'):
    # erster {{Charts|DEU-S|...}} = Singlecharts (Jahrescharts kommen danach)
    for m in re.finditer(r'\{\{\s*Charts\s*\|\s*' + land + r'\s*\|([^{}\n]*?)(?:\|\s*Q\s*=|\}\})', w or ''):
        teile = [t.strip() for t in m.group(1).split('|') if t.strip()]
        jahr_ = None; rest = []
        for t in teile:
            if t.lower().startswith('jahr='): jahr_ = t.split('=')[1]
            elif '=' in t: continue
            else: rest.append(t)
        if rest and re.fullmatch(r'\d+', rest[0]):
            return {'platz': int(rest[0]), 'dauer': rest[1] if len(rest) > 1 else None, 'jahr': jahr_}
    return None
def charts_en_art(w):
    out = {}
    w = w or ''
    cut = re.search(r'(?im)^=+\s*(?:year-end|end-of-year|decade-end|all-time)|(?i:\|\+\s*year-end)|(?i:!.*year-end)', w)
    wk = w[:cut.start()] if cut else w
    for land, muster in [('DE', r'(?:West ?Germany|Germany|GfK)'), ('US', r'Billboard ?(?:hot ?100|100)'), ('UK', r'UK(?:singles)?')]:
        m = re.search(r'\{\{\s*single chart\s*\|\s*' + muster + r'\s*\|\s*(\d+)', wk, re.I)
        if m: out[land] = int(m.group(1)); continue
        for row in re.split(r'\n\|-[^\n]*', wk):
            r0 = re.sub(r'<ref[^>]*/>', '', row); r0 = re.sub(r'<ref.*?</ref>', '', r0, flags=re.S)
            r0 = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]', r'\1', r0); r0 = re.sub(r"''+", '', r0)
            zellen = [z.strip() for z in re.split(r'\|\||\n[|!]', r0) if z.strip()]
            if len(zellen) < 2: continue
            kopf = ' '.join(zellen[:-1]); letzte = re.sub(r'^[^|]*\|', '', zellen[-1]).strip() if '=' in zellen[-1].split('|')[0] else zellen[-1]
            if not re.fullmatch(r'\d{1,3}', letzte): continue
            if land == 'US' and re.search(r'\bUS\b', kopf) and 'Hot 100' in kopf and not re.search(r'(?i)year|cash box|record world|adult|easy|r&b|soul|country|dance|bubbling', kopf): out['US'] = int(letzte); break
            if land == 'DE' and re.search(r'(?i)west germany|^germany|\bgermany\b', kopf) and not re.search(r'(?i)year', kopf): out['DE'] = int(letzte); break
    return out
def de_label_text(w):
    # Label aus dem Fließtext: "(Polydor #52 475)" o. ä. – nur wenn eindeutig
    labs = ['Polydor', 'Ariola', 'Electrola', 'Philips', 'Decca', 'DECCA', 'Columbia', 'RCA', 'CBS', 'Metronome', 'Telefunken', 'Hansa', 'Bellaphon', 'Teldec', 'Vogue', 'Brunswick', 'Parlophone', 'Odeon', 'Amiga', 'Cornet', 'Hit-Ton', 'Jupiter', 'Barclay', 'Fontana', 'United Artists', 'Atlantic', 'Capitol', 'Reprise', 'Liberty', 'London', 'Imperial', 'Warner']
    gef = set()
    for lab in labs:
        if re.search(r'\(\s*\[?\[?' + re.escape(lab) + r'[^)\n]{0,25}?(?:#|Nr\.|\d{3})', w or ''): gef.add(lab)
    return sorted(gef)[0] if len(gef) == 1 else None
alben = {'en': set(), 'de': set()}
res = {}
for l in L:
    k = str(l['nr']); d = art(DE, l['de_t']); e = art(EN, l['en_t']); INTERPRET = l['interpret']; LEAD = (d['wikitext'][:700] if d else '')
    r = {'de_titel': d['titel'] if d else None, 'de_url': d['url'] if d else None, 'en_titel': e['titel'] if e else None, 'en_url': e['url'] if e else None}
    if e:
        b = en_box(e['wikitext']); r['en_box'] = b
        ew = e['wikitext']; vs = alle_vorlagen(ew, ['Infobox song', 'Infobox single']); pos = [ew.find(v) for v in vs]
        nr = b.get('boxnr', 0) if b and b.get('passt') else None
        if nr is not None and len(pos) > 1:
            teil = ew[pos[nr]: pos[nr + 1] if nr + 1 < len(pos) else len(ew)] if nr > 0 else ew[:pos[1]]
        elif nr is None and len(pos) >= 1:
            teil = ''  # Artikel beschreibt eine andere Fassung -> keine Chart-/Videowerte übernehmen
        else:
            teil = ew
        r['video'] = video(teil); r['en_charts'] = charts_en_art(teil)
        if l['quelle_liste'] == 'us_jahr' and r['en_charts'].get('US', 0) > 30: r['en_charts'].pop('US')
        if b and b.get('passt') and b.get('album_link'): alben['en'].add(b['album_link'])
    if d:
        b = de_box(d['wikitext']); r['de_box'] = b; r['de_charts'] = charts_de_art(d['wikitext']); r['de_charts_us'] = charts_de_art(d['wikitext'], 'USA-S')
        r['de_label_text'] = de_label_text(d['wikitext'])
        r['de_lead'] = re.sub(r'\s+', ' ', klar(d['wikitext'][d['wikitext'].find("'''"):][:900]))[:500] if "'''" in d['wikitext'] else ''
        if b and b.get('passt') and b.get('album_link'): alben['de'].add(b['album_link'])
    if e: r['en_lead'] = re.sub(r'\s+', ' ', klar(e['wikitext'][e['wikitext'].find("'''"):][:900]))[:500] if "'''" in e['wikitext'] else ''
    res[k] = r
json.dump(res, open('fakten.json', 'w'), ensure_ascii=False, indent=1)
open('listen/alb_en.txt', 'w').write('\n'.join(sorted(alben['en']))); open('listen/alb_de.txt', 'w').write('\n'.join(sorted(alben['de'])))
print('Lieder', len(res), 'mit en', sum(1 for r in res.values() if r['en_titel']), 'mit de', sum(1 for r in res.values() if r['de_titel']),
      'en_box', sum(1 for r in res.values() if r.get('en_box')), 'de_box', sum(1 for r in res.values() if r.get('de_box')), 'video', sum(1 for r in res.values() if r.get('video')),
      'alben en/de', len(alben['en']), len(alben['de']))
