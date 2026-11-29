"""Gemeinsame Logik: Artikel je Gericht, Dateifilter, Stichwörter."""
import json, os, re, unicodedata

W = os.path.dirname(os.path.abspath(__file__))

STOP = set('''mit und der die das den dem des ein eine with and the of in a nach art aus vom von zum zur im am auf
fur fuer de la le les el los las del al a la au aux en et y i e na ze z po u s od do od sa se
gebratener gebackene gebackener gebackenes gefullte gefuellte gefullter gefullt gegrillte gegrillt
kalte kalter heisse heisser rote rotem roter graue grune grune grosser kleine klein''' .split())

SCHLECHT = re.compile(r'(\.svg$|\.gif$|\.ogg$|\.oga$|\.ogv$|\.webm$|\.mp3$|\.wav$|\.mid$|\.pdf$|\.djvu$|flag[_ ]of|'
                      r'\bflag\b|flagge|wappen|coat[_ ]of[_ ]arms|\bmap\b|karte|locator|location|logo|icon|symbol|emblem|'
                      r'commons-logo|wiki|question[_ ]book|edit-clear|ambox|portal|nuvola|crystal|disambig|'
                      r'stub|padlock|lock-|red[_ ]pencil|sound-icon|speaker|folder|information|text[_ ]document|'
                      r'stamp|briefmarke|banknote|coin|munze|portrait|signature|unterschrift|statue|grave|grab\b|'
                      r'church|kirche|castle|burg\b|schloss|skyline|panorama|book[_ ]cover|title[_ ]page|titelblatt|'
                      r'\bsign\b|schild|poster|plakat|cookbook|kochbuch|1[5-8]\d\d|ingredients?\b)', re.I)


def falten(s):
    s = unicodedata.normalize('NFD', s.lower())
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    for a, b in (('ß', 'ss'), ('ø', 'o'), ('æ', 'ae'), ('œ', 'oe'), ('đ', 'd'), ('ł', 'l'), ('ı', 'i'), ('ð', 'd'),
                 ('þ', 'th'), ('’', "'"), ('ʼ', "'"), ('ʻ', "'")):
        s = s.replace(a, b)
    return s


def stichwoerter(g):
    txt = falten(g['original'] + ' ' + g['gericht'])
    toks = [t for t in re.split(r'[^a-z0-9]+', txt) if len(t) >= 4 and t not in STOP]
    out = []
    for t in toks:
        if t not in out:
            out.append(t)
    return out


ALLG = {'Tsagaan Sar', 'Kimjang', 'Ilish', 'Dim sum', 'Korean barbecue', 'Thai curry', 'Sweet and sour', 'Pilaf',
        'Chorba', 'Qutab', 'Boodog', 'Gundruk', 'Paneer', 'Chole bhature', 'Jjigae', 'Hot pot', 'Kimjang',
        'Dosa (food)', 'Dosa', 'Manti (food)', 'Manti', 'Samsa (food)', 'Samsa', 'Dal', 'Dal (Gericht)', 'Laksa',
        'Lumpia', 'Satay', 'Soto (food)', 'Beef noodle soup', 'Green papaya salad', 'Biryani', 'Appam', 'Adobo'}


def generisch(titel):
    if titel in ALLG:
        return True
    t = falten(re.sub(r'\s*\((food|dish|gericht|speise)\)', '', titel, flags=re.I))
    return any(w in t for w in ('cuisine', 'kuche', 'cookery', 'food', 'gastronomy', 'list of', 'liste ', 'dish',
                                'national', 'meze', 'sausages of', 'christmas', 'weihnacht', 'breakfast', 'fruhstuck'))


def artikel_je_gericht(g, art):
    """Liste (lang, titel, generisch) – Quell-Artikel plus Gegenstück, ohne Doppelte."""
    out = []
    for lang, t in g['wiki']:
        a = art[lang].get(t)
        if not a or a['fehlt']:
            continue
        e = (lang, a['titel'])
        if e not in [(x[0], x[1]) for x in out]:
            out.append((lang, a['titel'], generisch(a['titel'])))
        geg = a.get('gegen')
        other = 'de' if lang == 'en' else 'en'
        if geg and geg in art[other] and not art[other][geg]['fehlt']:
            e2 = (other, art[other][geg]['titel'])
            if e2 not in [(x[0], x[1]) for x in out]:
                out.append((other, e2[1], generisch(e2[1])))
    return out


def file_passt_stichwort(f, sw):
    ff = falten(f)
    return any(s[:6] in ff for s in sw)
