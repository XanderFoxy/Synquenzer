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
        self.d['bilder'][id] = dict(id=id, **{k: v for k, v in kw.items() if v not in (None, '')})

    def wusst(self, text, ziel, titel=None, eigen=False):
        """Wusstest-du-Karte. titel = Überschrift (Thema/Frage); fehlt er, setzt wusstest_aufbereiten() den Titel des Ziel-Eintrags ein.
        eigen=True: der Text ist bewusst so geschrieben und wird nicht aus dem Eintrag neu gekürzt."""
        w = {'text': text, 'ziel': ziel}
        if titel:
            w['titel'] = titel
        if eigen:
            w['eigen'] = True
        self.d['wusstest'].append(w)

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

ABKUERZUNGEN = {'bzw', 'ca', 'dt', 'engl', 'evtl', 'ggf', 'inkl', 'jh', 'jr', 'mio', 'mrd', 'nr', 'st', 'dr', 'prof', 'vgl', 'z', 'b', 'u', 'a',
                'usw', 'etc', 'bros', 'co', 'inc', 'ltd', 'mr', 'mrs', 'vs', 'jan', 'feb', 'febr', 'apr', 'aug', 'sept', 'sep', 'okt', 'nov', 'dez',
                'abb', 's', 'bd', 'hg', 'orig', 'sog', 'tlw', 'ehem', 'gest', 'geb', 'max', 'min', 'std'}

def saetze(text):
    """Zerlegt Text in Sätze. Trennt NICHT nach Ordnungszahlen („27. Juni“), Initialen („James M. Jaffee“),
    bekannten Abkürzungen („Warner Bros.“, „u. a.“) und nicht innerhalb von Klammern oder Anführungszeichen."""
    t = re.sub(r'\s+', ' ', text.strip())
    out, start, tiefe = [], 0, 0
    for i, ch in enumerate(t):
        if ch in '(„“«':
            tiefe += 1 if ch in '(„«' else 0
        if ch in ')“»' and tiefe > 0:
            tiefe -= 1
        if ch not in '.!?' or tiefe > 0:
            continue
        rest = t[i + 1:]
        if not re.match(r'\s+[A-ZÄÖÜ„"\'(]', rest):
            continue
        wort = re.search(r'([\wÄÖÜäöüß]+)$', t[start:i])
        w = wort.group(1) if wort else ''
        if ch == '.' and ((w.isdigit() and len(w) <= 2) or (len(w) == 1 and w.isalpha()) or w.lower() in ABKUERZUNGEN):
            continue
        out.append(t[start:i + 1].strip())
        start = i + 1
    if t[start:].strip():
        out.append(t[start:].strip())
    return out

def kurz_text(text, ziel=280, hart=340):
    """Ganze Sätze bis etwa `ziel` Zeichen (mindestens ein Satz); nur ein überlanger Einzelsatz wird hart gekürzt."""
    t = re.sub(r'\s+', ' ', (text or '').strip())
    if len(t) <= hart:
        return t
    s = saetze(t)
    out = s[0]
    for x in s[1:]:
        if len(out) + 1 + len(x) > ziel:
            break
        out += ' ' + x
    if len(out) > hart:
        out = out[:ziel].rsplit(' ', 1)[0].rstrip(',;:–- ') + ' …'
    return out

def satz(text, minimum=50, maximum=190):
    """Erster Satz (für Wusstest-du-Karten); seit 29.11. mit sauberer Satzgrenze (keine Schnitte nach „27.“ oder „Bros.“)."""
    s = saetze(text)
    if not s:
        return ''
    out = s[0]
    for x in s[1:]:
        if len(out) >= minimum:
            break
        out += ' ' + x
    return out if len(out) <= maximum + 40 else kurz_text(out, maximum, maximum + 40)

def wusstest_aufbereiten(norm, warn=print):
    """Jede Wusstest-du-Karte bekommt eine Überschrift, einen vollständigen Text, ihren Bereich und bis zu 2 Quellen.
    Titel: aus den Daten (wusst(titel=…)), sonst Titel des Ziel-Eintrags, sonst Bereich + Jahr/Anfang des Textes (mit Warnung).
    Text: ganze Sätze aus dem Ziel-Eintrag (nicht mehr mitten im Satz abgeschnitten); doppelte Titel-/Jahr-Präfixe entfallen."""
    eintrag = {}
    btitel = {}
    for b in norm['bereiche']:
        btitel[b['id']] = b['titel']
        for blk in b['bloecke']:
            for k in blk.get('karten', []) + blk.get('serien', []):
                eintrag[b['id'] + '/' + str(k.get('id'))] = k
            for k in blk.get('posten', []):  # Katalog-Einträge (29.11.): t/j -> titel/jahr
                eintrag[b['id'] + '/' + str(k.get('id'))] = {'titel': k.get('t'), 'jahr': str(k['j']) if k.get('j') else None, 'q': k.get('q'), 'text': k.get('x')}
    ersatz = []
    neu = []
    for w in norm.get('wusstest', []):
        bid = w['ziel'].split('/')[0]
        k = eintrag.get(w['ziel'], {})
        titel = (w.get('titel') or k.get('titel') or '').strip()
        text = w['text'].strip()
        if not w.get('eigen'):
            # Präfixe „Titel: “ und „Jahr: “ entfernen – beides steht jetzt in der Überschrift
            for p in (k.get('titel'), k.get('jahr')):
                if p and text.startswith(p + ': '):
                    text = text[len(p) + 2:]
            # Quelle des Textes im Eintrag suchen und daraus ganze Sätze nehmen
            kern_ = text.rstrip(' …').rstrip('.')[:60]
            for feld in ('text', 'kult', 'mehr'):
                v = k.get(feld)
                if isinstance(v, str) and kern_ and kern_ in v:
                    text = kurz_text(v)
                    break
        if not titel:
            if k.get('jahr'):
                titel = '%s · %s' % (btitel.get(bid, ''), k['jahr'])
            else:
                titel = btitel.get(bid, 'Wusstest du?') + ': ' + ' '.join(text.split()[:5]) + ' …'
            ersatz.append(w['ziel'])
        x = {'titel': titel, 'text': text, 'ziel': w['ziel'], 'bereich': btitel.get(bid, '')}
        if k.get('jahr') and k['jahr'] not in titel:
            x['jahr'] = k['jahr']
        qs = [norm['quellen'][i] for i in (k.get('q') or []) if isinstance(i, int) and i < len(norm['quellen'])][:2]
        if qs:
            x['q'] = [{'t': q['t'], 'u': q['u']} for q in qs]
        neu.append(x)
    norm['wusstest'] = neu
    if ersatz:
        warn('%s: %d Wusstest-du-Karten ohne eigenen Titel – Ersatztitel aus Bereich gesetzt: %s' % (norm.get('id'), len(ersatz), ', '.join(ersatz[:6])))
    return ersatz

def commons_bild(datei_url, info):
    """Bild-Adressen für ein Commons-Bild (500 px; kleinere Bilder unverändert).
    1. Wahl: genau die Vorschau-Adresse, die die Wikipedia-API meldet (seit 2026 thumb.wikimedia.org),
    2. Wahl: der klassische Vorschau-Pfad auf upload.wikimedia.org, 3. Wahl (nur wenn klein genug): das Original.
    Gibt (src, alt_src, w, h, alt2) zurück."""
    m = re.match(r'https://upload\.wikimedia\.org/wikipedia/commons/(\w)/(\w\w)/(.+)$', datei_url)
    breite = info.get('breite') or 0
    hoehe = info.get('hoehe') or 0
    api = (info.get('thumb') or '').split('?')[0] or None
    if not m or breite <= 500:
        return datei_url, (api if api and api != datei_url else None), breite, hoehe, None
    a, ab, nm = m.groups()
    klassisch = 'https://upload.wikimedia.org/wikipedia/commons/thumb/%s/%s/%s/500px-%s' % (a, ab, nm, nm)
    w, h = info.get('tb') or 500, info.get('th') or round(500 * hoehe / max(breite, 1))
    if api and api != klassisch:
        return api, klassisch, w, h, (datei_url if breite <= 1700 else None)
    return klassisch, None, w, h, (datei_url if breite <= 1700 else None)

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
