# Baustein 2 + Zusammenbau: bohlen-leben-diskografie.json
# Aufruf (aus recherche-bohlen/):  python3 -I werkzeug/ld_bau.py
import json, re, sys, os, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ld_parse import strip_refs, clean
from ld_leben import LEBEN, W_DE, W_EN, W_DISKO, W_LISTE, W_MT_DISKO, W_BS_DISKO, W_LUIS
import ld_pseudo

EN = {}
for f in ['roh/en_seiten_mt_bs.json', 'roh/en_seiten_bs2.json']:
    EN.update(json.load(open(f, encoding='utf-8')))
MT = json.load(open('ld-teil-mt-de.json', encoding='utf-8'))
BS = json.load(open('ld-teil-bs-de.json', encoding='utf-8'))
SOLO = json.load(open('ld-teil-bohlen-solo-de.json', encoding='utf-8'))

def enlink(t): return 'https://en.wikipedia.org/wiki/' + urllib.parse.quote(t.replace(' ', '_'), safe="()'_,")
def am(kuenstler, titel): return 'https://music.apple.com/de/search?term=' + urllib.parse.quote(f'{kuenstler} {titel}')
def yts(kuenstler, titel): return 'https://www.youtube.com/results?search_query=' + urllib.parse.quote_plus(f'{kuenstler} {titel}')

MONATE = {m: i+1 for i, m in enumerate(['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'])}
def datum_de(anm):
    if not anm: return None
    m = re.search(r'Erstveröffentlichung:\s*(\d{1,2})\.\s*([A-Za-zä]+)\s+(\d{4})', anm)
    if m and m.group(2) in MONATE: return f'{m.group(3)}-{MONATE[m.group(2)]:02d}-{int(m.group(1)):02d}'
    m = re.search(r'Erstveröffentlichung:\s*([A-Za-zä]+)\s+(\d{4})', anm)
    if m and m.group(1) in MONATE: return f'{m.group(2)}-{MONATE[m.group(1)]:02d}'
    return None
def verkauf(anm):
    m = re.search(r'Verkäufe:\s*\+\s*([\d.]+)', anm or '')
    return ('über ' + m.group(1)) if m else None
def feat(anm):
    m = re.search(r'(feat\.|mit)\s+([^/;]+)$', (anm or '').split(' / ')[-1])
    return m.group(0).strip() if m and 'Verkäufe' not in m.group(0) else None
def pos(v):
    try: return int(v)
    except: return None

# --- Wikipedia (en) Infobox und Formate --------------------------------------------
def infobox(txt):
    s = strip_refs(txt); info = {}
    for key in ['released','label','writer','producer','B-side','album']:
        m = re.search(r'\n\s*\|\s*' + re.escape(key) + r'\s*=\s*(.*?)(?=\n\s*\|\s*[A-Za-z_ -]+\s*=|\n\}\})', s, re.S)
        if not m: continue
        v = m.group(1)
        v = re.sub(r'\{\{(?:hlist|flatlist|plainlist|ubl|unbulleted list)\s*\|', '', v, flags=re.I)
        v = re.sub(r'\{\{start date\|(\d+)\|?(\d*)\|?(\d*)[^}]*\}\}', lambda x: '-'.join(p for p in x.groups() if p), v, flags=re.I)
        v = v.replace('}}', '').replace('{{', '')
        v = re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]', r'\1', v)
        parts = [clean(p).strip(' *;"') for p in re.split(r'\n\s*\*|\||<br\s*/?>|;', v)]
        parts = [p for p in parts if p and '=' not in p]
        if parts: info[key] = parts
    return info

def formate(txt):
    s = strip_refs(txt)
    m = re.search(r'==+\s*(Track listings?|Formats and track listings?|Track list)\s*==+(.*?)(?=\n==[^=]|\Z)', s, re.S | re.I)
    if not m: return []
    out = []; cur = None
    for line in m.group(2).split('\n'):
        l = line.strip()
        if not l: continue
        if l.startswith(('*', ';')) and not l.startswith('*:'):
            name = clean(re.sub(r"^[*;]\s*", '', l)).strip(" '")
            kat = None
            km = re.search(r'((?:Hansa|BMG)\s*)?\b((?:74321|82876)\s?\d{5}(?:\s\d|-\d)|\d{3}\s\d{3}(?:\s\d(?!\d))?)(?!\d)', name)
            if km: kat = ((km.group(1) or '').strip() + ' ' + km.group(2)).strip()
            cur = {'format': name, 'katalognummer': kat, 'titel': []}; out.append(cur)
        elif l.startswith('#') and not l.startswith('#:') and cur is not None:
            t = clean(re.sub(r'^#\s*', '', l))
            t = re.sub(r'\s+', ' ', t.replace('"', '')).strip()
            cur['titel'].append(t)
        elif l.startswith('{{') or l.startswith('==='):
            if l.startswith('==='): cur = None
    return [f for f in out if f['titel']]

def abschnitt(txt, kopf):
    i = txt.find(kopf)
    if i < 0: return None
    j = re.search(r'\n==[^=]', txt[i+len(kopf):])
    return txt[i: i+len(kopf)+(j.start() if j else len(txt))]

YT = {}
for z in open('roh/ld_youtube_wiki.txt', encoding='utf-8'):
    a, vid, lab = [p.strip() for p in z.split(' | ', 2)]
    YT.setdefault(a, []).append((vid, lab.strip('"')))

def yt_eintrag(artikel, label_wunsch, kuenstler, titel):
    e = {'offiziell_url': None, 'suchlink': yts(kuenstler, titel)}
    for vid, lab in YT.get(artikel, []):
        norm = lambda x: re.sub(r'[^a-z0-9]', '', x.lower().replace('’', "'"))
        if norm(lab).startswith(norm(label_wunsch)):
            e['offiziell_url'] = 'https://www.youtube.com/watch?v=' + vid
            e['beleg'] = f'Musikvideo-Verweis in der Infobox des en-Wikipedia-Artikels „{artikel}“ ({lab})'
            if 'ZDF' in lab: e['hinweis'] = 'TV-Auftritt (ZDF), kein Studio-Video'
            break
    return e

# --- Singles -----------------------------------------------------------------------
MT_EN = {
 'You’re My Heart, You’re My Soul': ("You're My Heart, You're My Soul", None, "You're My Heart, You're My Soul"),
 'You Can Win If You Want': ("You Can Win If You Want", None, None),
 'Cheri, Cheri Lady': ("Cheri, Cheri Lady", None, "Cheri, Cheri Lady"),
 'Brother Louie': ("Brother Louie (Modern Talking song)", None, "Brother Louie"),
 'Atlantis Is Calling (S.O.S. for Love)': ("Atlantis Is Calling (S.O.S. for Love)", None, "Atlantis Is Calling"),
 'Geronimo’s Cadillac': ("Geronimo's Cadillac (Modern Talking song)", None, "Geronimo's Cadillac"),
 'Give Me Peace on Earth': ("Give Me Peace on Earth", None, None),
 'Jet Airliner': ("Jet Airliner (Modern Talking song)", None, "Jet Airliner"),
 'In 100 Years …': ("In 100 Years...", None, "In 100 Years"),
 'You’re My Heart, You’re My Soul ’98': ("You're My Heart, You're My Soul", "==\"You're My Heart, You're My Soul '98\"==", "You're My Heart, You're My Soul '98"),
 'Brother Louie ’98': ("Brother Louie (Modern Talking song)", "==\"Brother Louie '98\"==", "Brother Louie '98"),
 'We Take the Chance / Space Mix': ("Space Mix '98", None, None),
 'You Are Not Alone': ("You Are Not Alone (Modern Talking song)", None, "You Are Not Alone"),
 'Sexy Sexy Lover': ("Sexy, Sexy Lover", None, "Sexy, Sexy Lover"),
 'China in Her Eyes': ("China in Her Eyes", None, "China in Her Eyes"),
 'Don’t Take Away My Heart': ("Don't Take Away My Heart", None, "Don't Take Away My Heart"),
 'Win the Race': ("Win the Race", None, "Win the Race"),
 'Last Exit to Brooklyn': ("Last Exit to Brooklyn (song)", None, "Last Exit to Brooklyn"),
 'Ready for the Victory': ("Ready for the Victory", None, "Ready for the Victory"),
 'Juliet': ("Juliet (Modern Talking song)", None, "Juliet"),
 'TV Makes the Superstar': ("TV Makes the Superstar", None, "TV Makes the Superstar"),
 'Lonely Tears in Chinatown': ("Lonely Tears in Chinatown", None, "Lonely Tears in Chinatown"),
 'Don’t Worry': ("Don't Worry (Modern Talking song)", None, "Don't Worry"),
}
BS_EN = {
 'Sorry Little Sarah': ("Sorry Little Sarah", "Sorry, Little Sarah"), 'My Bed Is Too Big': ("My Bed Is Too Big", "My Bed Is Too Big"),
 'Under My Skin': ("Under My Skin (Blue System song)", "Under My Skin"), 'Silent Water': ("Silent Water", "Silent Water"),
 'Love Suite': ("Love Suite", "Love Suite"), 'Magic Symphony': ("Magic Symphony", "Magic Symphony"),
 '48 Hours': ("48 Hours (Blue System song)", "48 Hours"), 'Love Is Such a Lonely Sword': ("Love Is Such a Lonely Sword", "Love Is Such a Lonely Sword"),
 'Lucifer': ("Lucifer (Blue System song)", "Lucifer"), 'Déjà vu': ("Déjà vu (Blue System song)", "Déjà vu"),
 'It’s All Over': ("It's All Over (Blue System & Dionne Warwick song)", None), 'Romeo and Juliet': ("Romeo and Juliet (Blue System song)", "Romeo and Juliet"),
 'History': ("History (Blue System song)", "History"), '6 Years – 6 Nights': ("6 Years – 6 Nights", "6 Years"),
 'Laila': ("Laila (Blue System song)", "Laila"), 'Only with You': ("Only with You (Blue System song)", None),
}
# Produzenten je Blue-System-Album laut en-Wikipedia-Infobox (Fallback, wenn der Single-Artikel fehlt)
BS_ALBUM_EN = {'Walking on a Rainbow': 'Walking on a Rainbow', 'Body Heat': 'Body Heat (Blue System album)', 'Twilight': 'Twilight (Blue System album)',
  'Obsession': 'Obsession (Blue System album)', 'Seeds of Heaven': 'Seeds of Heaven', 'Déjà vu': 'Déjà Vu (Blue System album)', 'Hello America': 'Hello America (album)',
  'Backstreet Dreams': 'Backstreet Dreams (album)', '21st Century': '21st Century (Blue System album)', 'X-Ten': 'X-Ten', 'Forever Blue': 'Forever Blue (Blue System album)',
  'Body to Body': 'Body to Body (Blue System album)', 'Here I Am': 'Here I Am (Blue System album)'}
MT_ALBUM_EN = {'The 1st Album': 'The 1st Album (Modern Talking album)', 'Let’s Talk About Love': "Let's Talk About Love (Modern Talking album)", 'Ready for Romance': 'Ready for Romance',
  'In the Middle of Nowhere': 'In the Middle of Nowhere', 'Romantic Warriors': 'Romantic Warriors', 'In the Garden of Venus': 'In the Garden of Venus', 'Back for Good': 'Back for Good (album)',
  'Alone': 'Alone (Modern Talking album)', '2000: Year of the Dragon': 'Year of the Dragon (Modern Talking album)', 'America': 'America (Modern Talking album)',
  'Victory': 'Victory (Modern Talking album)', 'Universe': 'Universe (Modern Talking album)', 'The Final Album – The Ultimate Best of': 'The Final Album'}

def namen(lst):
    out = []
    for p in lst or []:
        for q in re.split(r'\s*/\s*|\s*,\s*', p):
            q = q.strip(' *')
            if q and q not in out: out.append(q)
    return out

def single(e, kuenstler, art, en_map, bs=False):
    titel = e['titel']
    rec = {'titel': titel, 'art': art, 'jahr': int(e['jahr']) if e.get('jahr') else None, 'datum': datum_de(e.get('anm')),
           'album': e.get('album'), 'label': None, 'katalognummer': None, 'chart_de': pos(e.get('pos_de')),
           'chart_de_wochen': pos(e.get('wo_de')), 'chart_de_jahr': pos(e.get('jahr_de')), 'verkaeufe_laut_wikipedia': verkauf(e.get('anm')), 'mitwirkende': feat(e.get('anm')),
           'autoren': None, 'produzenten': None, 'b_seite': None, 'formate_und_versionen': [],
           'apple_music_suchlink': am(kuenstler, titel.split(' / ')[0]), 'youtube': None, 'songtext_link': None, 'quelle': [W_MT_DISKO if not bs else W_BS_DISKO]}
    m = en_map.get(titel)
    artikel = m[0] if m else None
    txt = EN.get(artikel) if artikel else None
    if txt:
        teil = txt
        if not bs and m[1]:
            teil = abschnitt(txt, m[1]) or txt
        ib = infobox(teil)
        rec['label'] = ' / '.join(namen(ib.get('label'))) or None
        w = namen(ib.get('writer'))
        w = ['Dieter Bohlen (im Credit als Steve Benson)' if x == 'Steve Benson' else x for x in w]
        if 'Dieter Bohlen' in w and 'Dieter Bohlen (im Credit als Steve Benson)' in w: w.remove('Dieter Bohlen')
        rec['autoren'] = w or None
        rec['produzenten'] = ['Dieter Bohlen (im Credit als Steve Benson)' if x == 'Steve Benson' else x for x in namen(ib.get('producer'))] or None
        if ib.get('B-side'): rec['b_seite'] = ib['B-side'][0]
        rec['formate_und_versionen'] = formate(teil)
        kats = [f['katalognummer'] for f in rec['formate_und_versionen'] if f['katalognummer']]
        if kats: rec['katalognummer'] = kats
        rec['quelle'].append(enlink(artikel))
        yt_lab = m[2] if not bs else m[1]
        rec['youtube'] = yt_eintrag(artikel, yt_lab, kuenstler, titel) if yt_lab else {'offiziell_url': None, 'suchlink': yts(kuenstler, titel)}
    else:
        rec['youtube'] = {'offiziell_url': None, 'suchlink': yts(kuenstler, titel)}
    if not rec['label']:
        alb_label = {a['titel']: a['label'] for a in (BS if bs else MT)['Studioalben']}
        rec['label'] = alb_label.get(rec['album'] or '') or alb_label.get('2000: ' + (rec['album'] or '')) or 'Hansa Records'
        rec['label_hinweis'] = 'Label des zugehörigen Albums laut de-Wikipedia-Diskografie'
    if not rec['autoren']:
        rec['autoren'] = ['Dieter Bohlen']; rec['autoren_hinweis'] = 'laut en-Wikipedia-Albumartikel („All tracks written by Dieter Bohlen“) bzw. de-Wikipedia-Autorenliste'
    if not rec['produzenten']:
        alb = (BS_ALBUM_EN if bs else MT_ALBUM_EN).get(rec['album'] or '')
        ib = infobox(EN.get(alb) or '') if alb else {}
        rec['produzenten'] = namen(ib.get('producer')) or ['Dieter Bohlen']
        rec['produzenten_hinweis'] = 'Produzenten laut Infobox des zugehörigen Albums (en-Wikipedia)' if ib.get('producer') else 'Bohlen als Produzent laut de-Wikipedia-Autorenliste; Ko-Produzent nicht einzeln belegt'
        if alb and ib.get('producer'): rec['quelle'].append(enlink(alb))
        if not ib.get('producer'): rec['quelle'].append(W_LISTE)
    rec['songtext_link'] = {'dienst': 'Apple Music (Songtexte im Player, lizenziert)', 'url': rec['apple_music_suchlink']}
    return rec

def promo_mt():
    # Promo-Singles laut de-Wikipedia-Diskografie (Wikitabelle), nur regionale Veröffentlichung
    s = open('roh/de_Modern_Talking_Diskografie.wiki', encoding='utf-8').read()
    teil = s[s.find('== Promoveröffentlichungen =='): s.find('== Sonderveröffentlichungen ==')]
    out = []; jahr = None
    for zeile in teil.split('\n|-'):
        jm = re.search(r'style="background:#F0F0FF;"\|\s*(\d{4})', zeile)
        if jm: jahr = int(jm.group(1))
        tm = re.search(r'\n\|\s*([^\n<|][^\n<]*)<br /><small>\'\'([^<]*)\'\'</small>\n\|[^|]*\|\s*([^\n]*)', zeile)
        if tm:
            t, alb, anm = tm.group(1).strip(), tm.group(2).strip(), clean(tm.group(3))
            land = re.search(r'Veröffentlichung in ([^/]+)$', anm)
            e = {'titel': t, 'jahr': jahr, 'album': alb, 'anm': anm, 'pos_de': None, 'wo_de': None}
            r = single(e, 'Modern Talking', 'Promo-Single (regional)', MT_EN)
            r['land'] = land.group(1).strip() if land else None
            if r.get('label_hinweis'): r['label_hinweis'] = 'Label des zugehörigen Albums; die regionale Ausgabe kann ein Lizenzlabel haben'
            out.append(r)
    return out

def tabelle(datei, kopf, art):
    # einfache Wikitabellen (Kompilationen, Remixalben, EPs, Videoalben) aus der de-Diskografie
    s = open(datei, encoding='utf-8').read()
    i = s.find(kopf)
    if i < 0: return []
    j = s.find('|}', i); teil = s[i:j]
    out = []; jahr = None
    for zeile in teil.split('\n|-'):
        jm = re.search(r'style="background:#F0F0FF;"\|\s*(\d{4})', zeile)
        if jm: jahr = int(jm.group(1))
        tm = re.search(r'\n\|\s*([^\n<|][^\n<]*)<br /><small>\'\'(.*?)\'\'</small>\n\|[^|]*\|\s*([^\n]*)', zeile)
        if tm:
            anm = clean(strip_refs(tm.group(3)))
            out.append({'titel': clean(tm.group(1)), 'art': art, 'jahr': jahr, 'datum': datum_de(anm), 'label': clean(tm.group(2)), 'anmerkung': anm})
    return out

def titelliste(txt):
    s = strip_refs(txt)
    tracks = []
    # Vorlage {{Track listing}}
    for blk in re.findall(r'\{\{\s*Track ?list(?:ing)?(.*?)\n\}\}', s, re.S | re.I):
        felder = {}
        for m in re.finditer(r'\|\s*([a-z_]+?)(\d+)\s*=\s*([^\n]*)', blk):
            felder.setdefault(int(m.group(2)), {})[m.group(1)] = m.group(3)
        for n in sorted(felder):
            f = felder[n]
            if 'title' not in f: continue
            t = {'nr': n, 'titel': clean(f['title'])}
            if f.get('note'):
                h = clean(re.sub(r'\{\{[^}]*\}\}', '', f['note'])).strip('() ')
                h = h.replace('lyrics:', 'Text:').replace('featuring', 'mit').replace('feat.', 'mit').replace(') (', '; ')
                t['hinweis'] = h
            for k, lab in (('writer', 'autor'), ('lyrics', 'text'), ('music', 'musik')):
                if f.get(k): t[lab] = clean(f[k])
            tracks.append(t)
    if tracks:
        seen = set(); uniq = []
        for t in tracks:
            if t['nr'] in seen: continue
            seen.add(t['nr']); uniq.append(t)
        return uniq
    # nummerierte Liste
    def zerlege(nr, roh):
        roh = clean(roh).replace('"', '').strip()
        mm = re.match(r'^(.*?)\s*\(([^()]*)\)\s*$', roh)
        if mm and re.search(r'version|mix|feat|bonus', mm.group(2), re.I):
            return {'nr': nr, 'titel': mm.group(1).strip(), 'hinweis': mm.group(2).replace('feat.', 'mit').strip()}
        return {'nr': nr, 'titel': roh}
    for m in re.finditer(r'^#\s*(.*?)\s*[–-]\s*\d+:\d+', s, re.M):
        tracks.append(zerlege(len(tracks)+1, m.group(1)))
    if tracks: return tracks
    for m in re.finditer(r'\|\s*(\d+)\.\s*\|\|\s*(.*?)\s*\|\|', s):
        tracks.append(zerlege(int(m.group(1)), m.group(2)))
    return tracks

def autoren_hinweis(txt):
    s = strip_refs(txt)
    m = re.search(r'\|\s*all_writing\s*=\s*([^\n]*)', s) or re.search(r'\|\s*all_lyrics\s*=\s*([^\n]*)', s) or re.search(r'(All (?:songs|tracks)[^\n]*)', s)
    if not m: return None
    h = clean(m.group(1))
    h = re.sub(r'^All songs written and arranged by Dieter Bohlen\.?', 'Alle Titel geschrieben und arrangiert von Dieter Bohlen', h)
    h = re.sub(r'^All tracks (?:are )?(?:written )?by Dieter Bohlen\.?', 'Alle Titel von Dieter Bohlen', h)
    h = h.replace('Credits are adapted from the album\'s liner notes.', '(laut Albumhülle)')
    h = h.replace(', except where noted', ' (Ausnahmen beim jeweiligen Titel vermerkt)')
    h = re.sub(r', except "([^"]+)" by (.+)$', r'; Ausnahme: „\1“ von \2', h)
    h = h.replace('. All tracks are produced by Bohlen (Ausnahmen beim jeweiligen Titel vermerkt)', '; alle Titel produziert von Bohlen (Ausnahmen vermerkt)')
    h = h.replace('. All tracks are produced by Bohlen', '; alle Titel produziert von Bohlen')
    return h.strip()

def credits_produzenten(txt):
    s = strip_refs(txt); out = []
    m = re.search(r'==+\s*(Personnel|Credits)\s*==+(.*?)(?=\n==[^=]|\Z)', s, re.S)
    if not m: return []
    for l in m.group(2).split('\n'):
        c = clean(l).strip('* ')
        mm = re.match(r'(.+?)\s*[–-]\s*(.*)$', c)
        if mm and re.search(r'produc', mm.group(2), re.I):
            name = mm.group(1).strip()
            if re.search(r'co-produc', mm.group(2), re.I): name += ' (Ko-Produzent)'
            out.append(name)
    return out

def album(e, kuenstler, art, alb_map, quelle):
    titel = e['titel'].split(' / ')[0]
    rec = {'titel': e['titel'], 'art': art, 'jahr': int(e['jahr']) if e.get('jahr') else None, 'datum': datum_de(e.get('anm')), 'label': e.get('label'),
           'katalognummer': None, 'chart_de': pos(e.get('pos_de')), 'chart_de_wochen': pos(e.get('wo_de')), 'verkaeufe_laut_wikipedia': verkauf(e.get('anm')),
           'autoren': None, 'produzenten': None, 'titelliste': [], 'apple_music_suchlink': am(kuenstler, titel), 'youtube': {'offiziell_url': None, 'suchlink': yts(kuenstler, titel + ' album')},
           'songtext_link': {'dienst': 'Apple Music (Songtexte im Player, lizenziert)', 'url': am(kuenstler, titel)}, 'quelle': [quelle]}
    a = alb_map.get(e['titel'])
    txt = EN.get(a) if a else None
    if txt:
        ib = infobox(txt)
        rec['produzenten'] = namen(ib.get('producer')) or credits_produzenten(txt) or None
        for c in credits_produzenten(txt):
            if rec['produzenten'] and c.replace(' (Ko-Produzent)', '').replace('Rodriguez', 'Rodríguez') not in rec['produzenten'] and c not in rec['produzenten']:
                rec['produzenten'].append(c.replace('Rodriguez', 'Rodríguez'))
        h = autoren_hinweis(txt)
        rec['autoren'] = h or None
        rec['titelliste'] = titelliste(txt)
        rec['quelle'].append(enlink(a))
    if not rec['autoren']:
        rec['autoren'] = 'Dieter Bohlen (laut de-Wikipedia-Autorenliste; Einzelnachweis je Titel dort)'
        if W_LISTE not in rec['quelle']: rec['quelle'].append(W_LISTE)
    if not rec['produzenten']:
        rec['produzenten'] = ['Dieter Bohlen']; rec['produzenten_hinweis'] = 'Ko-Produzenten für dieses Album nicht einzeln belegt'
    return rec

def kompi(e, kuenstler, art, quelle):
    t = e['titel'].split(' / ')[0]
    return {'titel': e['titel'], 'art': art, 'jahr': int(e['jahr']) if e.get('jahr') else None, 'datum': e.get('datum') or datum_de(e.get('anm')),
            'label': e.get('label'), 'katalognummer': None, 'chart_de': pos(e.get('pos_de')), 'anmerkung': e.get('anmerkung') or e.get('anm'),
            'apple_music_suchlink': am(kuenstler, t), 'youtube': {'offiziell_url': None, 'suchlink': yts(kuenstler, t)}, 'quelle': [quelle]}

# --- Modern Talking ----------------------------------------------------------------
mt_singles = [single(e, 'Modern Talking', 'Single', MT_EN) for e in MT['Singles']]
for r in mt_singles:
    if r['titel'] == 'We Take the Chance / Space Mix':
        r['hinweis'] = 'Doppel-A-Seite; in en-Wikipedia als „Space Mix ’98 / We Take the Chance“ geführt'
        wt = EN.get('We Take the Chance')
        if wt: r['quelle'].append(enlink('We Take the Chance'))
        r['youtube'] = yt_eintrag('We Take the Chance', 'We Take the Chance', 'Modern Talking', 'We Take the Chance')
mt_promo = promo_mt()
mt_alben = [album(e, 'Modern Talking', 'Studioalbum', MT_ALBUM_EN, W_MT_DISKO) for e in MT['Studioalben']]
mt_kompi = [kompi(e, 'Modern Talking', 'Kompilation', W_MT_DISKO) for e in MT['Kompilationen']]
final = next((r for r in mt_kompi if r['titel'].startswith('The Final Album')), None)
if final and EN.get('The Final Album'):
    final['titelliste'] = titelliste(EN['The Final Album']); final['quelle'].append(enlink('The Final Album'))
mt_remix = [kompi(e, 'Modern Talking', 'Remixalbum', W_MT_DISKO) for e in tabelle('roh/de_Modern_Talking_Diskografie.wiki', '=== Remixalben ===', 'Remixalbum')]
mt_ep = [kompi(e, 'Modern Talking', 'EP', W_MT_DISKO) for e in tabelle('roh/de_Modern_Talking_Diskografie.wiki', '=== EPs ===', 'EP')]
mt_ddr = [kompi(e, 'Modern Talking', 'EP (Lizenzausgabe DDR)', W_MT_DISKO) for e in tabelle('roh/de_Modern_Talking_Diskografie.wiki', '== Sonderveröffentlichungen ==', 'EP')]
mt_video = [kompi(e, 'Modern Talking', 'Videoalbum', W_MT_DISKO) for e in MT.get('Videoalben und Musikvideos', [])]

# Neuaufnahmen / offizielle Versionen (New Version ’98 usw.)
bfg = next(r for r in mt_alben if r['titel'] == 'Back for Good')
neu98 = [t for t in bfg['titelliste'] if 'New Version' in (t.get('hinweis') or '') or 'Mix' in (t.get('hinweis') or '')]
spaeter = []
for e in SOLO['Singles'] + SOLO['Als Gastmusiker']:
    if e['jahr'] and int(e['jahr']) >= 2007 and e['titel'] in ('Brother Louie', 'You’re My Heart, You’re My Soul', 'Cheri Cheri Lady'):
        spaeter.append({'titel': e['titel'], 'jahr': int(e['jahr']), 'datum': datum_de(e['anm']), 'interpret': (e['anm'] or '').split(' / ')[-1].replace('Verkäufe: + 50.000; ', ''),
                        'chart_de': pos(e['pos_de']), 'art': 'offizielle Neufassung mit anderen Künstlern (nicht als Modern Talking)', 'quelle': [W_DISKO]})
versionen = {
  'back_for_good_1998_new_versions': {'text': 'Auf „Back for Good“ (30. März 1998) erschienen die alten Hits als neu eingespielte „New Version“ bzw. „Mix ’98“ – offizielle Neuaufnahmen, produziert von Dieter Bohlen mit Luis Rodríguez.',
      'titel': neu98, 'quelle': [enlink('Back for Good (album)'), W_MT_DISKO]},
  'remixalben': mt_remix,
  'spaetere_neufassungen': spaeter,
  'hinweis': 'Weitere Mixe und Versionen je Single stehen bei der jeweiligen Single unter „formate_und_versionen“ (laut Trackliste der Single im en-Wikipedia-Artikel).'
}

# --- Blue System -------------------------------------------------------------------
bs_singles = [single(e, 'Blue System', 'Single', BS_EN, bs=True) for e in BS['Singles']]
for r in bs_singles:
    if r['titel'] == 'It’s All Over': r['hinweis'] = 'Duett mit Dionne Warwick; in der Bohlen-Diskografie auch als „Dieter Bohlen feat. Dionne Warwick“ geführt'
bs_alben = [album(e, 'Blue System', 'Studioalbum', BS_ALBUM_EN, W_BS_DISKO) for e in BS['Studioalben']]
bs_kompi = [kompi(e, 'Blue System', 'Kompilation', W_BS_DISKO) for e in tabelle('roh/de_Blue_System_Diskografie.wiki', '=== Kompilationen ===', 'Kompilation')]
bs_video = [kompi(e, 'Blue System', 'Videoalbum', W_BS_DISKO) for e in tabelle('roh/de_Blue_System_Diskografie.wiki', '=== Videoalben ===', 'Videoalbum')]
bs_box = [kompi(e, 'Blue System', 'Boxset/Sonderausgabe', W_BS_DISKO) for e in tabelle('roh/de_Blue_System_Diskografie.wiki', '== Sonderveröffentlichungen ==', 'Boxset')]
bs_box += [kompi(e, 'Blue System', 'Kompilation (Reihe)', W_BS_DISKO) for e in tabelle('roh/de_Blue_System_Diskografie.wiki', '|+ Kompilationen', 'Kompilation')]

# Abweichungen zwischen den Wikipedia-Diskografien (Band-Seite vs. Bohlen-Seite) markieren
solo_idx = {(e['titel'], (e.get('label') or e.get('album') or '')): e for e in SOLO['Autorenbeteiligungen und Produktionen']}
for lst, band in ((mt_singles, 'Modern Talking'), (bs_singles, 'Blue System')):
    for r in lst:
        for (t, interp), e in solo_idx.items():
            if t.replace(' ', '') == r['titel'].replace(' ', '') and interp.startswith(band):
                ab = []
                if pos(e['pos_de']) != r['chart_de']: ab.append(f"Chart DE dort {e['pos_de']}")
                d2 = datum_de(e['anm'])
                if d2 and r['datum'] and d2 != r['datum']: ab.append(f'Datum dort {d2}')
                if ab: r['abweichung_bohlen_diskografie'] = '; '.join(ab) + ' (de-Wikipedia „Dieter Bohlen/Diskografie“) – hier gilt die Band-Diskografie'
                break

pseud, projekte = ld_pseudo.pseudonyme('roh/ld_pseudonym_zeilen.txt', open('roh/de-liste.wiki', encoding='utf-8').read())

DATA = {
  'meta': {
    'titel': 'Dieter Bohlen – Leben, Modern Talking, Blue System, Pseudonyme',
    'stand': '2026-11-29',
    'sprache': 'de',
    'zweck': 'Datengrundlage für eine Fanseite (Recherche, kein fertiger Seitentext)',
    'regeln': [
      'Nur offizielle Veröffentlichungen laut Wikipedia-Diskografien; keine Fan-Remixe, keine KI-Versionen, keine Bootlegs.',
      'Keine Songtexte abgeschrieben: songtext_link führt nur zur Apple-Music-Suche (dort lizenzierte Songtexte im Player).',
      'youtube.offiziell_url nur, wenn der Musikvideo-Verweis in der Infobox des en-Wikipedia-Artikels steht; sonst null und nur Suchlink.',
      'Katalognummern nur, wo sie in den Tracklisten der en-Wikipedia-Artikel stehen; sonst null.',
      'Chartplatzierung chart_de = Höchstplatz in Deutschland laut de-Wikipedia-Diskografie der Band; null = nicht in den Charts oder nicht belegt.'
    ],
    'quellen_haupt': [W_DE, W_EN, W_DISKO, W_LISTE, W_MT_DISKO, W_BS_DISKO, 'https://en.wikipedia.org/wiki/Modern_Talking_discography', W_LUIS],
    'weiterfuehrend_nicht_geprueft': {
      'discogs_modern_talking': 'https://www.discogs.com/artist/103010', 'discogs_blue_system': 'https://www.discogs.com/artist/116790', 'discogs_dieter_bohlen': 'https://www.discogs.com/artist/181523',
      'hitparade_ch_bohlen': 'https://hitparade.ch/showperson.asp?name=Dieter+Bohlen', 'offizielle_charts_de': 'https://www.offiziellecharts.de/suche',
      'hinweis': 'Discogs-IDs stammen aus den Weblinks der de-Wikipedia; Discogs, offiziellecharts.de, hitparade.ch, YouTube und Apple waren in dieser Recherche-Umgebung nicht erreichbar.'
    },
    'zaehlung': {}
  },
  'leben': LEBEN,
  'modern_talking': {
    'kurz': 'Pop-Duo aus Dieter Bohlen (Komponist, Texter, Produzent) und Thomas Anders (Leadgesang); aktiv 1984–1987 und 1998–2003. Die typischen hohen Falsett-Refrains sangen zusammen mit Bohlen und Anders die Studiosänger Rolf Köhler, Michael Scholz, Detlef Wiedeke und auf frühen Alben Birger Corleis. Vorbild für die Falsett-Chöre war laut Bohlen „Precious Little Diamond“ (Fox the Fox). Ko-Produzent bis 2000: Luis Rodríguez; ab 2001 u. a. Axel Breitung und Thorsten Brötzmann.',
    'quelle_falsett': ['https://en.wikipedia.org/wiki/Modern_Talking', 'https://de.wikipedia.org/wiki/Modern_Talking'],
    'quelle': ['https://de.wikipedia.org/wiki/Modern_Talking', W_MT_DISKO, W_LUIS],
    'singles': mt_singles, 'promo_singles': mt_promo, 'studioalben': mt_alben, 'kompilationen': mt_kompi,
    'eps_und_sonderausgaben': mt_ep + mt_ddr, 'videoalben': mt_video, 'offizielle_versionen_und_remixe': versionen
  },
  'blue_system': {
    'kurz': 'Musikprojekt von Dieter Bohlen 1987–1998: Leadgesang, Komposition, Text und Produktion von Bohlen; Refrain- und Chorgesang laut en-Wikipedia-Albumcredits u. a. Rolf Köhler, Detlef Wiedeke, Michael Scholz. Ko-Produzent laut den Albumangaben meist Luis Rodríguez.',
    'quelle': ['https://de.wikipedia.org/wiki/Blue_System', 'https://en.wikipedia.org/wiki/Blue_System', W_BS_DISKO],
    'singles': bs_singles, 'studioalben': bs_alben, 'kompilationen': bs_kompi, 'videoalben': bs_video, 'sonderausgaben': bs_box
  },
  'pseudonyme': pseud,
  'projektnamen': projekte
}
z = DATA['meta']['zaehlung']
z['zeitleiste_eintraege'] = len(LEBEN['zeitleiste'])
z['mt_singles'] = len(mt_singles); z['mt_promo_singles'] = len(mt_promo); z['mt_studioalben'] = len(mt_alben); z['mt_kompilationen'] = len(mt_kompi)
z['mt_remixalben'] = len(mt_remix); z['mt_eps_sonder'] = len(mt_ep + mt_ddr); z['mt_videoalben'] = len(mt_video)
z['bs_singles'] = len(bs_singles); z['bs_studioalben'] = len(bs_alben); z['bs_kompilationen_box_video'] = len(bs_kompi) + len(bs_box) + len(bs_video)
z['album_titel_gesamt'] = sum(len(a['titelliste']) for a in mt_alben + bs_alben)
z['singles_mit_offiziellem_video_beleg'] = sum(1 for r in mt_singles + mt_promo + bs_singles if r['youtube'] and r['youtube'].get('offiziell_url'))
z['singles_mit_katalognummer'] = sum(1 for r in mt_singles + mt_promo + bs_singles if r['katalognummer'])
z['pseudonyme'] = len(pseud)
z['maxi_und_andere_formate'] = sum(len(r['formate_und_versionen']) for r in mt_singles + mt_promo + bs_singles)
for r in mt_singles + mt_promo + bs_singles:
    if r.get('chart_de_jahr') is None: r.pop('chart_de_jahr', None)
json.dump(DATA, open('bohlen-leben-diskografie.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(json.dumps(z, ensure_ascii=False))
