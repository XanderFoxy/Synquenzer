#!/usr/bin/env python3
"""Schritt B: ergänzt die von verschlanken.py erzeugten Dateien in app/daten/ (idempotent).
- werkzeug.json: Formfaktor-Finder (Paare + Suchtext mit Synonymen) und Spar-Rechner (kuratierte Liste)
- start.json: tag (Pool „Kniff des Tages“), ix (Kniff-id -> Kapitel, für Links #kniff-id), rid (Rechner-ids)
- k-not.json: vb (Vorbild-Bücher) und vbn (gesucht, nicht gefunden)
Aufruf: python3 bau-app/werkzeuge.py (läuft auch automatisch am Ende von verschlanken.py)."""
import json, os, re, unicodedata, glob

BASIS = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
QUELLE = os.path.join(BASIS, 'daten')
ZIEL = os.path.join(BASIS, 'app', 'daten')


def lies(p):
    with open(p, encoding='utf-8') as f:
        return json.load(f)


def schreib(p, d):
    with open(p, 'w', encoding='utf-8') as f:
        json.dump(d, f, ensure_ascii=False, separators=(',', ':'))


def norm(s):
    # wie norm() in app.js
    s = str(s or '').lower().replace('ß', 'ss').replace('ä', 'ae').replace('ö', 'oe').replace('ü', 'ue')
    s = unicodedata.normalize('NFKD', s)
    s = ''.join(c for c in s if not unicodedata.combining(c))
    return re.sub(r'\s+', ' ', re.sub(r'[^a-z0-9 %€]', ' ', s)).strip()


def kurz(s, n=130):
    s = re.sub(r'\s+', ' ', str(s or '')).strip()
    if len(s) <= n:
        return s
    cut = s[:n].rsplit(' ', 1)[0].rstrip(',;:–- ')
    return cut + ' …'


# ---------- Formfaktor-Finder: Synonyme, damit z. B. „Draht biegen“ die Büroklammer findet ----------
SYN = [
    ('bueroklammer', 'draht biegen biegsam duenn stift pin nadel stochern loch haken'),
    ('zahnstocher', 'spitz stochern holz duenn stift'),
    ('foldback', 'klemme klemmen halten clip klammer zange'),
    ('waescheklammer', 'klemme klemmen halten clip zange'),
    ('zahnseide', 'faden schnur schneiden teilen draht'),
    ('faden', 'schnur schneiden'),
    ('pet flasche', 'flasche plastik giessen umfuellen'),
    ('trinkhalm', 'strohhalm roehrchen rohr schlauch'),
    ('klopapierrolle', 'pappe papprolle rolle roehre'),
    ('pappbecher', 'becher pappe trichter'),
    ('gummiband', 'gummi griff rutschfest haftung'),
    ('gummihandschuh', 'gummi griff rutschfest'),
    ('tennisbaell', 'ball baelle'),
    ('kerzenstummel', 'wachs gleiten schmieren klemmt'),
    ('bleistiftmine', 'graphit grafit schmieren gleiten klemmt'),
    ('feder', 'spirale knickschutz'),
    ('handy', 'app smartphone telefon messen kamera'),
    ('eierkarton', 'sortieren faecher ordnung'),
    ('alufolie', 'folie aluminium'),
    ('essig', 'saeure entkalken reinigen'),
    ('zitronensaft', 'saeure reinigen'),
    ('walnuss', 'nuss kratzer holz'),
    ('buegeleisen', 'dampf hitze delle'),
    ('silica', 'trocken feuchtigkeit trocknen'),
    ('zeitungspapier', 'zeitung papier trocknen feucht nass'),
    ('schluesselring', 'ring oese'),
    ('nadel', 'spitz stechen'),
    ('holzrest', 'holz brett staender'),
    ('zahnbuerste', 'motor vibration'),
    ('3d druck', 'drucken drucker halterung'),
    ('adapterhuelse', 'batterie adapter'),
]
STOPP_FF = set('ich brauche brauch brauchst ein eine einen einem einer etwas was zum zur fuer um zu der die das den dem mit und oder mir mal so wie bitte'.split())


def finder(kapitel_ids):
    roh = lies(os.path.join(QUELLE, 'zweckentfremden.json'))
    k = lies(os.path.join(ZIEL, 'k-zweck.json'))
    ids = {o['id'] for o in k['kn']}
    titel = {o['id']: o['t'] for o in k['kn']}
    aus = []
    for x in roh.get('formfaktor_finder') or []:
        if not (isinstance(x, dict) and x.get('ich_brauche') and x.get('nimm')):
            continue
        a, b, c = x['ich_brauche'], x['nimm'], re.sub(r'\s+', ' ', x.get('weil') or '').strip()
        alles = norm(a + ' ' + b + ' ' + c)
        tags = []
        for schl, worte in SYN:
            if schl in alles:
                tags += [w for w in worte.split() if w not in tags]
        kid = x.get('kniff') if x.get('kniff') in ids else None
        gef = 'v' if x.get('gefahr') in ('vorsicht', 'finger_weg') else ''
        # Suchtext rechnet app.js selbst aus (norm); hier nur die Zusatzwörter
        aus.append([a, b, c, 'zweck', kid, gef, ' '.join(tags), titel.get(kid, '')])
    return aus


# ---------- Spar-Rechner: nur Kniffe, deren Ersparnis sich wiederholt ----------
# id: (wofür der Preis gilt, Takt w=Woche/m=Monat/j=Jahr, Vorschlag wie oft)
RECHNER = [
    ('k01', 'Tasse', 'w', 5), ('latte-kaffeepresse', 'großer Latte', 'w', 3), ('k05', 'Liter Wasser', 'w', 10),
    ('k08', 'Kugel Eis', 'w', 2), ('milchshake-dick', 'großer Shake', 'w', 1), ('bubble-tea', 'großer Becher', 'w', 1),
    ('cookies-gefrierfach', 'Cookie', 'w', 3), ('donuts-dosenteig', 'Donut', 'w', 2), ('eis-mit-keksstuecken', 'Portion', 'w', 1),
    ('smash-burger', 'Person', 'w', 1), ('gyros-pfanne', 'Person', 'w', 1), ('currywurst-sosse', 'Person', 'w', 1),
    ('pommes-heissluft', 'Portion', 'w', 1), ('mg-ofen-pommes', 'große Portion', 'w', 1), ('nuggets-cornflakes', 'Portion (etwa 9 Stück)', 'w', 1),
    ('tortilla-pizza', 'Pizza', 'w', 1), ('k22', 'Durchgang statt Backofen', 'w', 3), ('k11', 'Liter Brühe', 'w', 1),
    ('mg-buttermilch', 'Becher', 'w', 1), ('db22', 'Waschgang', 'w', 4), ('db23', 'gedruckte Textseite', 'w', 20),
    ('w-gluehwein-teebeutel', 'Flasche (etwa 5 Tassen)', 'w', 1), ('w-trinkschokolade-schokofigur', '2 Tassen', 'w', 1),
    ('w-kinderpunsch-fruechtetee', 'Liter', 'w', 1),
    ('db01', 'Mal Entkalken', 'm', 1), ('db02', 'Ofenreinigung', 'm', 1),
    ('d16', 'Monat Handytarif', 'm', 1), ('d13', 'Monat', 'm', 1), ('d08', 'Monat und Person', 'm', 1), ('d11', 'Monat', 'm', 1),
    ('d02', 'Monat', 'm', 1), ('d24', 'Monat', 'm', 1), ('d22', 'Monat', 'm', 1), ('d15', 'Monat', 'm', 1), ('d19', 'Monat', 'm', 1),
    ('d21', 'Jahr', 'j', 1), ('d17', 'Jahr', 'j', 1), ('d12', 'Jahr', 'j', 1), ('d10', 'Jahr und Person', 'j', 1),
    ('h01', 'Jahr', 'j', 1), ('h05', 'Jahr', 'j', 1),
]


def main():
    start = lies(os.path.join(ZIEL, 'start.json'))
    kaps = {km['id']: lies(os.path.join(ZIEL, f"k-{km['id']}.json")) for km in start['kap']}
    alle = {}
    for kid, d in kaps.items():
        for o in d['kn']:
            alle[o['id']] = (kid, o)
    meldung = []

    # Rechner
    re_liste = []
    for kid, einheit, takt, vor in RECHNER:
        if kid not in alle:
            meldung.append(f'Rechner: {kid} fehlt')
            continue
        kap, o = alle[kid]
        if o.get('ea') is None or o.get('eb') is None or o['ea'] <= o['eb'] or o['gf'] == 'finger_weg':
            meldung.append(f'Rechner: {kid} ohne Ersparnis')
            continue
        zeit = [o.get('ma'), o.get('mb')] if o.get('ma') is not None and o.get('mb') is not None and o['ma'] > o['mb'] else [None, None]
        re_liste.append([kap, kid, o['t'], o['ea'], o['eb'], zeit[0], zeit[1], einheit, takt, vor, o.get('ic') or ''])

    ff = finder(set(kaps))
    schreib(os.path.join(ZIEL, 'werkzeug.json'), {'ff': ff, 're': re_liste})

    # Kniff des Tages: starke, geprüfte Kniffe, abwechselnd aus allen Kapiteln (ohne Geschichten, Mythen, Finger weg)
    def punkte(o):
        e = (o['ea'] - o['eb']) if o.get('ea') is not None and o.get('eb') is not None and o['ea'] > o['eb'] else 0
        m = (o['ma'] - o['mb']) if o.get('ma') is not None and o.get('mb') is not None and o['ma'] > o['mb'] else 0
        return e + 0.15 * m + (1 if o.get('bw') else 0)
    stapel = []
    for km in start['kap']:
        if km['id'] == 'not':
            continue
        kand = [o for o in kaps[km['id']]['kn'] if o['gf'] != 'finger_weg' and not o.get('my') and o.get('be') == 'g'
                and o.get('z') and o.get('gfo') != 'hoch' and punkte(o) > 0]
        kand.sort(key=lambda o: -punkte(o))
        stapel.append([km['id'], kand[:8]])
    tag = []
    for runde in range(8):
        for kap, kand in stapel:
            if runde < len(kand):
                o = kand[runde]
                tag.append([kap, o['id'], o['t'], o.get('ic') or '', o.get('ea'), o.get('eb'), o.get('ma'), o.get('mb'), o['gf'], o['be']])
    start['tag'] = tag
    start.pop('ix', None)
    # Link-Verzeichnis (#kniff-id) nur laden, wenn so ein Link geöffnet wird
    schreib(os.path.join(ZIEL, 'ix.json'), {kid: ' '.join(o['id'] for o in d['kn']) for kid, d in kaps.items()})
    start['rid'] = [x[1] for x in re_liste]
    schreib(os.path.join(ZIEL, 'start.json'), start)

    # Vorbild-Bücher ins Kapitel „Aus der Not eine Tugend“
    v = lies(os.path.join(QUELLE, 'not-und-vorbilder.json'))

    def ohne_privat(s):
        # Sätze/Teilsätze mit dem Vornamen des Betreibers gehören nicht in die öffentliche App
        teile = re.split(r'(?<=[.;])\s+', str(s or ''))
        return ' '.join(t for t in teile if 'Xander' not in t).strip().rstrip(';')

    def neutral_verlag(s):
        s = re.sub(r'\s*\(Disney-Lizenz\)', '', s or '')
        return s.replace('Disney-Geschichten', 'Geschichten')

    SHOP = [(r'^Amazon\.de:\s*', 'Händlerseite: '), (r'^AbeBooks:\s*', 'Antiquariatsseite: '), (r'^eBay-Produktseite:\s*', 'Händlerseite: '),
            (r'^LovelyBooks:\s*', 'Leserportal: '), (r'^Penguin Random House:\s*', 'Verlagsseite: ')]

    def quelle_titel(t):
        for muster, ersatz in SHOP:
            t = re.sub(muster, ersatz, t)
        return t
    SUCHE = {'ZVAB': 'Antiquariate', 'eBay': 'Auktionen'}
    vb = []
    for b in sorted(v.get('vorbilder') or [], key=lambda b: b.get('rang', 99)):
        if not b.get('titel'):
            continue
        links = []
        if b.get('gebraucht_kaufen_link'):
            links.append(['Gebraucht kaufen', b['gebraucht_kaufen_link']])
        for s in b.get('weitere_suchlinks') or []:
            if s.get('url'):
                links.append([SUCHE.get(s.get('seite'), 'Weitere Suche'), s['url']])
        vb.append({'r': b.get('rang'), 't': b['titel'], 'v': neutral_verlag(b.get('verlag')), 'j': b.get('jahre') or '',
                   'i': b.get('isbn') or [], 'w': ohne_privat(b.get('was_drin_war')), 'p': b.get('passt_zu') or [],
                   's': b.get('sicherheit') or '', 'sh': ohne_privat(b.get('sicherheit_hinweis')),
                   'l': links, 'q': [[quelle_titel(q['titel']), q['url']] for q in b.get('quellen') or [] if q.get('url')]})
    vbn = [[x.get('gesucht'), x.get('ergebnis')] for x in v.get('vorbilder_nicht_gefunden') or [] if x.get('gesucht')]
    knot = kaps['not']
    for u in knot['ut']:
        if u.get('b'):
            u['b'] = u['b'].replace('das MacGyver-Denken', 'das Bastler-Denken')
    knot['vb'] = vb
    knot['vbn'] = vbn
    schreib(os.path.join(ZIEL, 'k-not.json'), knot)

    # Prüfung
    assert all('Xander' not in json.dumps(b, ensure_ascii=False) for b in vb), 'Privater Name in Vorbildern'
    assert any('bueroklammer' in norm(x[1]) and 'draht' in x[6] and 'biegen' in x[6] for x in ff), 'Finder: Draht biegen -> Büroklammer fehlt'
    for x in tag:
        assert x[1] in alle
    groesse = {n: os.path.getsize(os.path.join(ZIEL, n)) for n in ('start.json', 'werkzeug.json', 'k-not.json', 'ix.json')}
    print(json.dumps({'ff': len(ff), 'rechner': len(re_liste), 'tag': len(tag), 'vorbilder': len(vb), 'vbn': len(vbn), 'bytes': groesse}, ensure_ascii=False))
    for m in meldung:
        print('HINWEIS', m)


if __name__ == '__main__':
    main()
