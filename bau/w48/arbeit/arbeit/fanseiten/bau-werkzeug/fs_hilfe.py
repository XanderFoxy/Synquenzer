# Fanseiten-Baukasten: Hilfen, um Rohdaten in das Normformat "fanseite-1" zu bringen.
# Normformat (eine Datei je Thema):
#   {format, id, titel, untertitel, stand, hinweis, bereiche:[{id,titel,kurz,symbol,bloecke:[...]}],
#    wusstest:[{text, ziel}], bilder:{id:{...}}, quellen:[{t,u,art}]}
# Blocktypen: text, fakten, karten, zeitleiste, schritte, punkte, links, balken, bilder, quellen, serien
import json, os, re, urllib.parse

def wiki_titel(url):
    m = re.match(r'https?://(\w+)\.wikipedia\.org/wiki/(.+)$', url)
    if m:
        return 'Wikipedia (%s): %s' % (m.group(1), urllib.parse.unquote(m.group(2)).replace('_', ' '))
    p = urllib.parse.urlparse(url)
    host = p.netloc.replace('www.', '')
    return host

class Seite:
    def __init__(self, id, titel, untertitel, stand, hinweis=''):
        self.d = {'format': 'fanseite-1', 'id': id, 'titel': titel, 'untertitel': untertitel,
                  'stand': stand, 'hinweis': hinweis, 'bereiche': [], 'wusstest': [], 'bilder': {}, 'quellen': []}
        self.qidx = {}
        self.qmeta = {}

    def quelle_meta(self, url, titel=None, art=None):
        self.qmeta[url] = {'t': titel, 'art': art}

    def q(self, *werte):
        out = []
        for w in werte:
            if w is None:
                continue
            if isinstance(w, (list, tuple)):
                out += self.q(*w)
                continue
            url = w
            if url not in self.qidx:
                m = self.qmeta.get(url, {})
                self.qidx[url] = len(self.d['quellen'])
                self.d['quellen'].append({'t': m.get('t') or wiki_titel(url), 'u': url, 'art': m.get('art') or ''})
            i = self.qidx[url]
            if i not in out:
                out.append(i)
        return out

    def bereich(self, id, titel, kurz, symbol):
        b = Bereich(self, id, titel, kurz, symbol)
        self.d['bereiche'].append(b.d)
        return b

    def bild(self, id, **kw):
        self.d['bilder'][id] = dict(id=id, **kw)

    def wusst(self, text, ziel):
        self.d['wusstest'].append({'text': text, 'ziel': ziel})

    def speichern(self, pfad):
        json.dump(self.d, open(pfad, 'w'), ensure_ascii=False, indent=0)

class Bereich:
    def __init__(self, seite, id, titel, kurz, symbol):
        self.s = seite
        self.d = {'id': id, 'titel': titel, 'kurz': kurz, 'symbol': symbol, 'bloecke': []}
        self.n = 0

    def nid(self):
        self.n += 1
        return '%s-%d' % (self.d['id'], self.n)

    def block(self, typ, **kw):
        b = {'typ': typ, 'id': self.nid()}
        b.update({k: v for k, v in kw.items() if v not in (None, '', [])})
        self.d['bloecke'].append(b)
        return b

    def text(self, text, titel=None, ton=None, q=None, **kw):
        return self.block('text', titel=titel, text=text, ton=ton, q=self.s.q(q), **kw)

    def karte(self, titel, text=None, **kw):
        c = {'id': self.nid(), 'titel': titel}
        if text:
            c['text'] = text
        for k, v in kw.items():
            if v in (None, '', []):
                continue
            if k == 'q':
                v = self.s.q(v)
                if not v:
                    continue
            c[k] = v
        return c

    def karten(self, karten, titel=None, intro=None, filter=False, typ='karten'):
        return self.block(typ, titel=titel, intro=intro, filter=filter or None, karten=karten)

def satz(text, minimum=50, maximum=190):
    """Erster Satz (für Wusstest-du-Karten)."""
    t = text.strip()
    for m in re.finditer(r'[.!?](?=\s+[A-ZÄÖÜ„])', t):
        if m.end() >= minimum:
            s = t[:m.end()]
            return s if len(s) <= maximum + 40 else s[:maximum].rsplit(' ', 1)[0] + ' …'
    return t if len(t) <= maximum + 40 else t[:maximum].rsplit(' ', 1)[0] + ' …'

def commons_bild(datei_url, info):
    """Vorschau-Adressen für ein Commons-Bild (500 px, kleiner Bilder unverändert)."""
    name = datei_url.rstrip('/').split('/')[-1]
    m = re.match(r'https://upload\.wikimedia\.org/wikipedia/commons/(\w)/(\w\w)/(.+)$', datei_url)
    breite = info.get('breite') or 0
    hoehe = info.get('hoehe') or 0
    if not m or breite <= 500:
        src = datei_url
        alt = None
        w, h = breite, hoehe
    else:
        a, ab, nm = m.groups()
        src = 'https://upload.wikimedia.org/wikipedia/commons/thumb/%s/%s/%s/500px-%s' % (a, ab, nm, nm)
        alt = (info.get('thumb') or '').split('?')[0] or None
        w, h = info.get('tb') or 500, info.get('th') or round(500 * hoehe / max(breite, 1))
    return src, alt, w, h

def alle_texte(x, pfad=''):
    """Alle Text-Blätter (für die Prüfung „nichts ausgelassen“)."""
    if isinstance(x, str):
        yield pfad, x
    elif isinstance(x, dict):
        for k, v in x.items():
            yield from alle_texte(v, pfad + '/' + k)
    elif isinstance(x, list):
        for i, v in enumerate(x):
            yield from alle_texte(v, pfad + '[%d]' % i)
