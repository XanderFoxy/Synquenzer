#!/usr/bin/env python3
"""Liest alle Kniff-Dateien aus daten/*.json, verschlankt sie und schreibt app/daten/.
Kaputte Einträge (ohne id/titel/Kerntext) werden übersprungen und gemeldet.
Aufruf: python3 bau-app/verschlanken.py  (aus .../arbeit/umdieecke/)"""
import json, glob, os, re, hashlib, sys, unicodedata

BASIS = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
QUELLE = os.path.join(BASIS, 'daten')
ZIEL = os.path.join(BASIS, 'app', 'daten')
os.makedirs(ZIEL, exist_ok=True)

# Reihenfolge, Kurz-Titel (ohne Marken), Farbe, Textfarbe auf der Farbe, Kapitel-Zeichnung
KAPITEL = [
    ('kueche',      'kueche.json',                 'Küche & Getränke',        'Café, Eis und Soßen – zu Hause, für einen Bruchteil.', '#b9472a', '#fff', 'tasse'),
    ('weihnachten', 'weihnachten.json',            'Weihnachten',             'Plätzchen, Glühwein, Deko – schnell und günstig.',      '#a3253b', '#fff', 'stern'),
    ('billiger',    'dasselbe-billiger.json',      'Dasselbe, nur billiger',  'Gleicher Stoff, gleiche Wirkung – ohne Markenaufpreis.', '#1d7266', '#fff', 'waage'),
    ('lieblinge',   'lieblinge.json',              'Lieblinge in Minuten',    'Imbiss- und Café-Lieblinge selbst gemacht.',           '#c7801c', '#241a0c', 'burger'),
    ('daheim',      'macgyver-kombinator.json',    'Aus dem, was da ist',     'Kochen und helfen mit dem, was im Schrank steht.',      '#7d5f22', '#fff', 'loeffel'),
    ('zweck',       'zweckentfremden.json',        'Zweckentfremden',         'Dinge können mehr, als draufsteht.',                    '#3553a0', '#fff', 'klammer'),
    ('eingeraet',   'nur-ein-geraet.json',         'Nur ein Gerät da',        'Satt werden mit Wasserkocher, Toaster & Co.',          '#83418f', '#fff', 'kocher'),
    ('strom',       'strom-usb-reparieren.json',   'Strom, USB & Reparieren', 'Unabhängig werden – und Kaputtes retten.',             '#c99a12', '#241a0c', 'blitz'),
    ('experimente', 'experimente.json',            'Experimente',             'Große Effekte mit Hausmitteln.',                        '#1f7fa8', '#fff', 'kolben'),
    ('digital',     'sparen-digital.json',         'Digital günstiger',       'Abos, Münzen, Tarife – derselbe Dienst für weniger.',   '#557424', '#fff', 'muenze'),
    ('handy',       'handy-privat.json',           'Handy: günstig & privat', 'Weniger zahlen, weniger preisgeben.',                   '#454c9a', '#fff', 'schloss'),
    ('cookies',     'cookies-kleingedrucktes.json','Cookies & Kleingedrucktes','Nicht in die Falle tappen.',                           '#b33d70', '#fff', 'lupe'),
    ('not',         'not-und-vorbilder.json',      'Aus der Not eine Tugend', 'Wahre Geschichten genialer Improvisation – und die Bücher, die es vorgemacht haben.', '#33585d', '#fff', 'kompass'),
]

# Feste Wahl „Kniff des Kapitels“ aus den Rechercheberichten; sonst wird berechnet
KNIFF_DES_KAPITELS = {
    'kueche': 'k01', 'weihnachten': 'w-gluehwein-teebeutel', 'billiger': 'db17', 'zweck': 'z15',
    'experimente': 'ex01', 'digital': 'd21', 'not': 'ne01',
}

# Unterthemen für Dateien ohne eigene Gliederung
LIEBLINGE_UT = [
    ('waffeln', 'Waffeln', ['eierwaffel-blaseneisen', 'eierwaffel-ohne-spezialeisen', 'waffeln-knusprig-4-zutaten', 'waffeln-vorrat-toaster', 'croissant-waffel']),
    ('imbiss', 'Imbiss & Burger', ['burgersosse', 'smash-burger', 'pommes-heissluft', 'nuggets-cornflakes', 'wings-backpulver', 'mozzarella-sticks', 'wrap-falttrick', 'doener-sossen', 'gyros-pfanne', 'currywurst-sosse', 'fruehstuecks-muffin', 'nachos-kaesesosse']),
    ('ofen', 'Pizza, Nudeln, Brot', ['pizza-blech-umgedreht', 'tortilla-pizza', 'instant-nudeln-aufwerten', 'mac-cheese-ein-topf', 'knoblauchbrot']),
    ('suess', 'Süßes', ['eis-mit-keksstuecken', 'churros', 'donuts-dosenteig', 'pancakes-schuettelflasche', 'cookies-gefrierfach', 'kino-popcorn']),
    ('getraenke', 'Getränke', ['milchshake-dick', 'bubble-tea', 'eiskaffee-kaffeewuerfel', 'latte-kaffeepresse', 'frappe-geschuettelt', 'chai-latte', 'heisse-schokolade-dick']),
]
RUBRIK_TITEL = {'lieblinge': 'Lieblinge aus dem Vorrat', 'selbst_statt_kaufen': 'Selbst statt kaufen', 'alltag': 'Alltag'}

# Marken nur aus Titeln/Überschriften entfernen (in Anleitungen bleiben nötige Namen stehen)
TITEL_ERSATZ = [('Das MacGyver-Prinzip', 'Das Prinzip „aus dem, was da ist“'), ('MacGyver', 'Bastel-Held')]

# Zeichnungen: Schlüsselwörter -> Motiv (Reihenfolge = Vorrang)
MOTIVE = [
    ('pille', r'tablette|ibuprofen|paracetamol|medikament|generik|wirkstoff|apothek|schmerzmittel'), ('drucker', r'drucker|tinte|toner'),
    ('silber', r'silber|alufolie|glanz'), ('kolben', r'experiment|chemie|zahnpasta|reaktion|vulkan'),
    ('stern', r'stern|plätzchen|platzchen|lebkuchen|advent'), ('kerze', r'kerze|kranz|lichterkette'),
    ('geschenk', r'geschenk|verpack|schleife'), ('baum', r'tanne|weihnachtsbaum|christbaum'),
    ('burger', r'burger|muffin'), ('waffel', r'waffel'), ('pommes', r'pommes|kartoffel|hash'),
    ('pizza', r'pizza|tortilla|fladen|wrap'), ('popcorn', r'popcorn'), ('keks', r'cookie|keks'),
    ('eis', r'\beis\b|eiscreme|milcheis|frozen|speiseeis|eiskugel'),
    ('tasse', r'kaffee|latte|espresso|cappuccino|frapp|chai|\btee\b|kakao|schokolade|glühwein|gluehwein|punsch'),
    ('ei', r'\bei\b|eier|eischnee'), ('zitrone', r'zitron|limo'),
    ('glas', r'wasser|mineral|sprudel|flasche|shake|sirup|glas|mayo'), ('topf', r'topf|suppe|brühe|nudel|\breis\b|kochen'),
    ('pfanne', r'pfanne|pancake|pfannkuchen|toast|gyros'),
    ('tropfen', r'reinig|putz|spül|kalk|entkalk|seife|waschmittel|fleck'), ('schere', r'schere|messer|schneid|schärf'),
    ('klammer', r'klammer|klemme|kabelhalter|büro'),
    ('kabel', r'kabel|usb|ladegerät|netzteil|stecker'), ('akku', r'akku|batterie|powerbank'),
    ('sonne', r'balkon|solar|sonne'), ('blitz', r'strom|watt|stromausfall|steckdose'),
    ('werkzeug', r'reparatur|reparier|schraub|kleber|kleben|flick'),
    ('kristall', r'kristall|salz'),
    ('magnet', r'magnet|kompass'), ('licht', r'licht|leucht|lampe|glüh'),
    ('handy', r'handy|sim|tarif|\bapp\b|apps|smartphone|nummer|anruf'), ('schloss', r'privat|daten|passwort|tracking|vpn|sperr'),
    ('muenze', r'abo|münze|guthaben|geld|preis|rabatt|gutschein|spiel'), ('lupe', r'cookie|kleingedruck|vertrag|kündig|kundig|banner'),
    ('kocher', r'wasserkocher|thermos|mikrowelle|toaster|heißluft|heissluft|bügeleisen|reiskocher|spülmaschine|grill'),
    ('rakete', r'apollo|raumfahrt|weltraum|mond'), ('kompass', r'\bnot\b|gefängnis|krieg|mangel|ersatz'),
]
MOTIVE = [(m, re.compile(rx, re.I)) for m, rx in MOTIVE]


def motiv(text, fallback):
    for m, rx in MOTIVE:
        if rx.search(text):
            return m
    return fallback


def sauber(s):
    if s is None:
        return None
    if not isinstance(s, str):
        return None
    s = s.strip()
    return s or None


def url_ok(u):
    return isinstance(u, str) and re.match(r'^https?://[^\s"<>]+$', u.strip()) is not None


def neutral_link(u, was):
    # Shop-Suchen (ein einzelner Händler) durch eine Preisvergleich-Suche ersetzen
    if re.match(r'^https?://(www\.)?amazon\.', u):
        from urllib.parse import urlparse, parse_qs, quote_plus
        q = (parse_qs(urlparse(u).query).get('k') or [was])[0]
        return 'https://www.idealo.de/preisvergleich/MainSearchProductCategory.html?q=' + quote_plus(q)
    return u


def zahl(v):
    if isinstance(v, bool) or v is None:
        return None
    if isinstance(v, (int, float)):
        return round(float(v), 2) if v >= 0 else None
    return None


def commons(bild):
    if not isinstance(bild, dict) or not bild.get('commons_datei'):
        return None
    name = bild['commons_datei'].strip().replace(' ', '_')
    if name.lower().startswith('file:'):
        name = name[5:]
    h = hashlib.md5(name.encode('utf-8')).hexdigest()
    from urllib.parse import quote
    q = quote(name)
    thumb = f'https://upload.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{q}/500px-{q}'
    if name.lower().endswith('.svg'):
        thumb += '.png'
    return {'th': thumb, 'p': 'https://commons.wikimedia.org/wiki/File:' + q,
            'u': sauber(bild.get('urheber')) or 'unbekannt', 'l': sauber(bild.get('lizenz')) or 'siehe Bildseite'}


def norm_suche(s):
    s = s.lower().replace('ß', 'ss').replace('ä', 'ae').replace('ö', 'oe').replace('ü', 'ue')
    s = unicodedata.normalize('NFKD', s)
    s = ''.join(c for c in s if not unicodedata.combining(c))
    return re.sub(r'\s+', ' ', re.sub(r'[^a-z0-9 %€-]', ' ', s)).strip()


STOPP = set('und oder der die das den dem des ein eine einen einem einer eines mit ohne fuer von vom zum zur auf aus bei nach statt als wie auch noch nur nicht kein keine ist sind wird werden hat haben man sich sie ihr wir ich du er es was wer wenn dann dass so sehr mehr viel etwa bis ins im in an am um zu ab je pro mal schon aber denn weil damit hier dort da'.split())


BELEG_ART = {'geprüft': 'mit Quelle geprüft', 'praxis': 'Praxisquelle', 'fachquelle': 'Fachquelle',
             'ratgeber': 'Ratgeber', 'studie': 'Studie', 'aus_wissen': 'aus allgemeinem Wissen'}


def gefahr(g):
    g = (g or 'keine').strip().lower()
    if g in ('keine', 'gering'):
        return 'keine', None
    if g == 'finger_weg':
        return 'finger_weg', None
    if g == 'hoch':
        return 'vorsicht', 'hoch'
    return 'vorsicht', None  # vorsicht, mittel und Unbekanntes


def verschlanke(k, kap, ut_von, fallback_motiv, gesehen, fehler):
    kid = sauber(k.get('id'))
    titel = sauber(k.get('titel'))
    kern = sauber(k.get('kniff')) or sauber(k.get('warum'))
    if not kid or not titel or not kern:
        fehler.append(f'{kap}: Eintrag ohne id/titel/kniff übersprungen ({kid or titel or "?"})')
        return None
    if kid in gesehen:
        neu = f'{kap}-{kid}'
        fehler.append(f'{kap}: doppelte id {kid} -> {neu}')
        kid = neu
    gesehen.add(kid)
    for alt, neu in TITEL_ERSATZ:
        titel = titel.replace(alt, neu)
    gf, gfo = gefahr(k.get('gefahr'))
    o = {'id': kid, 'ut': ut_von(k), 't': titel}
    for key, src in [('z', 'ziel'), ('u', 'ueblicher_weg'), ('k', 'kniff'), ('w', 'warum'), ('g', 'grenzen'),
                     ('sh', 'sicherheitshinweis'), ('alt', 'sichere_alternative'), ('ws', 'was_stimmt'),
                     ('wd', 'wusstest_du'), ('bh', 'beleg_hinweis')]:
        v = sauber(k.get(src))
        if v:
            o[key] = v
    if gf != 'finger_weg':
        s = [sauber(x) for x in (k.get('schritte') or []) if isinstance(x, str)]
        s = [x for x in s if x]
        if s:
            o['s'] = s
    ko = k.get('kosten') if isinstance(k.get('kosten'), dict) else {}
    ze = k.get('zeit') if isinstance(k.get('zeit'), dict) else {}
    for key, v in [('ea', zahl(ko.get('ueblich_eur'))), ('eb', zahl(ko.get('kniff_eur'))), ('eh', sauber(ko.get('hinweis'))),
                   ('ma', zahl(ze.get('ueblich_min'))), ('mb', zahl(ze.get('kniff_min'))), ('mh', sauber(ze.get('hinweis')))]:
        if v is not None:
            o[key] = v
    ka = []
    for x in (k.get('kaufen') or []):
        if isinstance(x, dict) and sauber(x.get('was')):
            e = [x['was'].strip(), sauber(x.get('wo')) or '']
            if url_ok(x.get('link')):
                e.append(neutral_link(x['link'].strip(), e[0]))
            ka.append(e)
    if ka:
        o['ka'] = ka
    o['gf'] = gf
    if gfo:
        o['gfo'] = gfo
    my = k.get('mythos')
    if my is True:
        o['my'] = 1
    elif isinstance(my, str) and my.strip():
        o['mt'] = my.strip()
    bi = commons(k.get('bild'))
    if bi:
        o['bi'] = bi
    o['ic'] = motiv(titel + ' ' + (o.get('z') or '') + ' ' + (k.get('bild') if isinstance(k.get('bild'), str) else ''), fallback_motiv)
    q = []
    for x in (k.get('quellen') or []):
        if isinstance(x, dict) and url_ok(x.get('url')):
            q.append([sauber(x.get('titel')) or x['url'], x['url'].strip()])
    if q:
        o['q'] = q
    be = (k.get('beleg') or 'aus_wissen').strip()
    o['be'] = 'w' if be == 'aus_wissen' or not q else 'g'
    if be not in ('geprüft', 'aus_wissen') and be in BELEG_ART:
        o['bk'] = BELEG_ART[be]
    if k.get('beste_wahl') is True:
        o['bw'] = 1
    if k.get('mit_erwachsenen') is True:
        o['me'] = 1
    ex = {x: sauber(k.get(x)) for x in ('art', 'jahr', 'ort', 'heute') if sauber(k.get(x))}
    if ex:
        o['ex'] = ex
    sa = [x for x in (k.get('siehe_auch') or []) if isinstance(x, str)]
    if sa:
        o['sa'] = sa
    return o


def spar(o):
    e = (o['ea'] - o['eb']) if ('ea' in o and 'eb' in o and o['ea'] > o['eb']) else 0
    m = (o['ma'] - o['mb']) if ('ma' in o and 'mb' in o and o['ma'] > o['mb']) else 0
    return round(e, 2), round(m)


def punkte(o):
    e, m = spar(o)
    return e + 0.15 * m + (0.5 if o['be'] == 'g' else 0)


def main():
    fehler, gesehen = [], set()
    start, suche, zaehl = [], [], {'kniffe': 0, 'geprueft': 0, 'vorsicht': 0, 'finger_weg': 0, 'mythen': 0, 'fotos': 0}
    for kap, datei, titel, kurz, farbe, tinte, ic in KAPITEL:
        pfad = os.path.join(QUELLE, datei)
        try:
            d = json.load(open(pfad, encoding='utf-8'))
        except Exception as ex:
            fehler.append(f'{datei}: nicht lesbar ({ex}) – Kapitel fehlt')
            continue
        roh = [k for k in (d.get('kniffe') or []) if isinstance(k, dict)]
        # Unterthemen
        uts = []
        if d.get('unterthemen'):
            for u in d['unterthemen']:
                if isinstance(u, dict) and u.get('id') and u.get('titel'):
                    uts.append({'id': u['id'], 't': u['titel'], 'b': sauber(u.get('beschreibung')) or sauber(u.get('kurz')),
                                'bw': u.get('beste_wahl')})
            ut_von = lambda k: k.get('unterthema') or 'weitere'
        elif datei == 'lieblinge.json':
            zu = {i: uid for uid, _, ids in LIEBLINGE_UT for i in ids}
            uts = [{'id': uid, 't': t} for uid, t, _ in LIEBLINGE_UT]
            ut_von = lambda k: zu.get(k.get('id'), 'weitere')
        else:
            rub = []
            for k in roh:
                r = k.get('rubrik') or 'weitere'
                if r not in rub:
                    rub.append(r)
            uts = [{'id': r, 't': RUBRIK_TITEL.get(r, r.replace('_', ' ').capitalize())} for r in rub]
            ut_von = lambda k: k.get('rubrik') or 'weitere'
        kn = [o for o in (verschlanke(k, kap, ut_von, ic, gesehen, fehler) for k in roh) if o]
        ids = {o['id'] for o in kn}
        utids = {u['id'] for u in uts}
        if any(o['ut'] not in utids for o in kn):
            uts.append({'id': 'weitere', 't': 'Weitere'})
            for o in kn:
                if o['ut'] not in utids:
                    o['ut'] = 'weitere'
        # Reihenfolge je Unterthema: beste Wahl zuerst, dann nach Ersparnis; Finger weg und Mythen ans Ende
        for u in uts:
            mitglieder = [o for o in kn if o['ut'] == u['id']]
            mitglieder.sort(key=lambda o: (o['gf'] == 'finger_weg', -(o.get('bw', 0)), -punkte(o)))
            u['ids'] = [o['id'] for o in mitglieder]
            if not u.get('bw') or u['bw'] not in ids:
                u.pop('bw', None)
        uts = [u for u in uts if u['ids']]
        for u in uts:
            u = {k: v for k, v in u.items() if v is not None}
        # Kniff des Kapitels
        kandidaten = [o for o in kn if o.get('bw') and o['gf'] != 'finger_weg' and not o.get('my')] or \
                     [o for o in kn if o['gf'] != 'finger_weg']
        top = next((o for o in kn if o['id'] == KNIFF_DES_KAPITELS.get(kap)), None) or max(kandidaten, key=punkte)
        extra = {}
        if isinstance(d.get('denkweise'), list):
            extra['dw'] = [[x.get('titel'), x.get('text')] for x in d['denkweise'] if isinstance(x, dict) and x.get('titel') and x.get('text')]
        if isinstance(d.get('formfaktor_finder'), list):
            extra['ff'] = [[x['ich_brauche'], x['nimm'], sauber(x.get('weil')) or '', x.get('kniff') if x.get('kniff') in ids else None,
                            'v' if x.get('gefahr') in ('vorsicht', 'finger_weg') else '']
                           for x in d['formfaktor_finder'] if isinstance(x, dict) and x.get('ich_brauche') and x.get('nimm')]
        if isinstance(d.get('kombinator'), list):
            extra['kb'] = [[x['habe'], x['ergibt'], sauber(x.get('kurz')) or '', x.get('kniff_id') if x.get('kniff_id') in ids else None]
                           for x in d['kombinator'] if isinstance(x, dict) and isinstance(x.get('habe'), list) and x.get('ergibt')]
        hinweis = sauber(d.get('hinweis'))
        kapdaten = {'id': kap, 't': titel, 'kurz': kurz, 'stand': sauber(d.get('stand')), 'ut': uts, 'kn': kn, 'top': top['id']}
        if hinweis:
            kapdaten['hw'] = hinweis
        kapdaten.update(extra)
        with open(os.path.join(ZIEL, f'k-{kap}.json'), 'w', encoding='utf-8') as f:
            json.dump(kapdaten, f, ensure_ascii=False, separators=(',', ':'))
        e, m = spar(top)
        start.append({'id': kap, 't': titel, 'kurz': kurz, 'f': farbe, 'ti': tinte, 'ic': ic, 'n': len(kn),
                      'ut': [[u['id'], u['t'], len(u['ids'])] for u in uts],
                      'top': {k2: top[k2] for k2 in ('id', 't', 'z', 'k', 'ea', 'eb', 'ma', 'mb', 'gf', 'be', 'ic', 'my') if k2 in top}})
        for o in kn:
            e, m = spar(o)
            blob = ' '.join([o['t'], o.get('z', ''), o.get('k', ''), ' '.join(x[0] for x in o.get('ka', [])), titel])
            woerter = []
            for w in norm_suche(blob).replace('-', ' ').split():
                if len(w) >= 3 and w not in STOPP and w not in woerter:
                    woerter.append(w)
            suche.append([o['id'], kap, o['t'], ' '.join(woerter), e, o.get('mb'), m, 1 if o.get('ka') else 0,
                          {'keine': 0, 'vorsicht': 1, 'finger_weg': 2}[o['gf']], 1 if o.get('my') else 0, o.get('ic')])
            zaehl['kniffe'] += 1
            zaehl['geprueft'] += o['be'] == 'g'
            zaehl['vorsicht'] += o['gf'] == 'vorsicht'
            zaehl['finger_weg'] += o['gf'] == 'finger_weg'
            zaehl['mythen'] += 1 if o.get('my') else 0
            zaehl['fotos'] += 1 if o.get('bi') else 0
    with open(os.path.join(ZIEL, 'start.json'), 'w', encoding='utf-8') as f:
        json.dump({'kap': start, 'z': zaehl}, f, ensure_ascii=False, separators=(',', ':'))
    with open(os.path.join(ZIEL, 'suche.json'), 'w', encoding='utf-8') as f:
        json.dump(suche, f, ensure_ascii=False, separators=(',', ':'))
    print(json.dumps(zaehl, ensure_ascii=False))
    for x in fehler:
        print('HINWEIS', x)
    for k in start:
        print(k['id'], k['n'], '| Kniff des Kapitels:', k['top']['id'], k['top']['t'])


if __name__ == '__main__':
    main()
    # Schritt B: Werkzeuge (Finder, Spar-Rechner), Kniff des Tages, Link-Verzeichnis, Vorbild-Bücher
    import runpy
    runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'werkzeuge.py'), run_name='__main__')
