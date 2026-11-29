#!/usr/bin/env python3
"""Nur das Beste – Daten zusammenführen und App-Ausgabe bauen.

Liest daten/*.json (nur oberste Ebene), prüft jeden Eintrag defensiv, überspringt
fehlerhafte Dateien/Kategorien statt abzubrechen und schreibt:
  app/daten/index.json        Bereiche (sichtbar), „neu geprüft“, VR-Frage
  app/daten/suche.json        schlanker Suchindex (ohne Ab-18-Bereiche)
  app/daten/b/<id>.json       je Bereich die vollen Karten (erst bei Bedarf geladen)
  app/daten/ab18-index.json   nur die versteckten Ab-18-Bereiche (eigener Index)
  app/daten/a/<id>.json       Ab-18-Bereiche (ohne Bilder)
  app/daten/buecher-frei.json gemeinfreie Bücher zum Kostenlos-Lesen (erst bei Bedarf geladen)
Die Essenz je Bereich (daten/_essenz.json) kommt kurz in index.json und voll in b/<id>.json.
und setzt die Version in app/sw.js und app/index.html.
Aufruf: python3 bau_app.py   (beliebig oft wiederholbar)
"""
import datetime
import glob
import hashlib
import json
import os
import re
import sys
import unicodedata
from urllib.parse import urlsplit, urlunsplit, parse_qsl, urlencode

HIER = os.path.dirname(os.path.abspath(__file__))
QUELLE = os.path.join(HIER, 'daten')
APP = os.path.join(HIER, 'app')
AUS = os.path.join(APP, 'daten')
VERLAUF = os.path.join(HIER, '_verlauf.json')
HEUTE = datetime.date.today().isoformat()

warnungen = []


def warn(t):
    warnungen.append(t)


# ---------- kleine Helfer ----------

# Der frühere Name „Gral“ als Rollenwort wird in sichtbaren Texten zu „Beste Wahl“
# (Redewendungen in Zitaten wie „der heilige Gral der Komödie“ bleiben).
NEUTRAL = [
    (r'Gral-Daten', 'Bereichsdaten'), (r'das Gral-Buch', 'das Buch auf Platz 1'),
    (r'echte Gral-Kandidaten', 'echte Kandidaten für die Beste Wahl'), (r'zwei Grale', 'zwei erste Plätze'),
    (r'keiner der Grale', 'keines der Bücher auf Platz 1'), (r'Der ‚Gral‘', 'Die ‚Beste Wahl‘'),
    (r'‚[Gg]ral‘', '‚Beste Wahl‘'), (r'„Gral“ =', '„Beste Wahl“ ='), (r'\bGral im Bereich', 'Beste Wahl im Bereich'),
    (r'\(Gral ', '(Beste Wahl '), (r'\(Gral,', '(Beste Wahl,'), (r'Hauptplatz \(Gral,', 'Hauptplatz (Beste Wahl,'),
    (r'und nicht Gral\b', 'und nicht Beste Wahl'), (r'wie der Gral der', 'wie die Beste Wahl der'),
    (r'Heiliger Gral:', 'Beste Wahl:'), (r'Wie der Gral,', 'Wie die Beste Wahl,'), (r'Der Gral der', 'Die Beste Wahl der'),
    (r'^Gral, Preis-Leistung', 'Beste Wahl, Preis-Leistung'), (r'Siehe Gral\.', 'Siehe Beste Wahl.'), (r'\bals Gral\b', 'als Beste Wahl'),
]
NEUTRAL = [(re.compile(a), b) for a, b in NEUTRAL]


def neutral(t):
    if 'ral' not in t:
        return t
    for m, e in NEUTRAL:
        t = m.sub(e, t)
    return t


def s(v, maxlen=4000):
    """Text oder '' – Zahlen werden zu Text, alles andere verworfen."""
    if isinstance(v, bool):
        return ''
    if isinstance(v, (int, float)):
        return str(v)
    if isinstance(v, str):
        t = neutral(re.sub(r'\s+', ' ', v).strip().replace('aus_wissen', 'aus Wissen'))
        return t[:maxlen]
    return ''


def zahl(v):
    if isinstance(v, bool):
        return None
    if isinstance(v, (int, float)) and v == v and abs(v) < 1e9:
        return round(float(v), 2) if isinstance(v, float) else v
    return None


def textliste(v, maxn=40):
    if isinstance(v, str):
        v = [v]
    if not isinstance(v, list):
        return []
    aus = []
    for x in v:
        t = s(x)
        if t:
            aus.append(t)
    return aus[:maxn]


def slug(t):
    t = unicodedata.normalize('NFKD', str(t).replace('ß', 'ss').replace('ä', 'ae').replace('ö', 'oe').replace('ü', 'ue')
                              .replace('Ä', 'ae').replace('Ö', 'oe').replace('Ü', 'ue'))
    t = t.encode('ascii', 'ignore').decode().lower()
    t = re.sub(r'[^a-z0-9]+', '-', t).strip('-')
    return t[:60] or 'x'


AFF_PARAM = re.compile(r'^(tag|ref|ref_|aff|affid|affiliate|partner|linkcode|camp|creative|ascsubtag|utm_.*)$', re.I)


def url_ok(u):
    """Nur http(s)-Links mit Host; Affiliate-Parameter werden entfernt."""
    if not isinstance(u, str):
        return ''
    u = u.strip()
    if not u or any(c in u for c in ' "\'<>\\') or len(u) > 1500:
        return ''
    try:
        p = urlsplit(u)
    except ValueError:
        return ''
    if p.scheme not in ('https', 'http') or not p.netloc:
        return ''
    q = parse_qsl(p.query, keep_blank_values=True)
    q2 = [(k, v) for k, v in q if not AFF_PARAM.match(k)]
    if len(q2) != len(q):
        u = urlunsplit((p.scheme, p.netloc, p.path, urlencode(q2), p.fragment))
    return u


def link_titel(shop):
    t = s(shop, 120)
    if not t:
        return 'Link'
    if t.lower().startswith('amazon'):
        return 'Amazon'
    kurz = re.split(r'\s+\(', t, 1)[0].strip()
    return kurz[:40] or t[:40]


def links_von(v):
    aus = []
    gesehen = set()
    for l in v if isinstance(v, list) else []:
        if not isinstance(l, dict):
            continue
        u = url_ok(l.get('url') or l.get('link'))
        if not u or u in gesehen:
            continue
        gesehen.add(u)
        voll = s(l.get('shop') or l.get('was') or l.get('titel'), 160)
        aus.append({'t': link_titel(voll), 'v': voll, 'u': u})
    # Hersteller zuerst, Amazon danach, Rest in Originalreihenfolge

    def rang(l):
        t = l['t'].lower()
        if t.startswith('hersteller') or 'hersteller' in l['v'].lower() or l['v'].lower().startswith('offizielle'):
            return 0
        if t == 'amazon':
            return 1
        return 2
    aus.sort(key=rang)
    return aus[:8]


# thumb.wikimedia.org: Vorschaubild-Host, den die Wikipedia-API (imageinfo, iiurlwidth) selbst nennt
FREIE_BILDHOSTS = ('upload.wikimedia.org', 'commons.wikimedia.org', 'thumb.wikimedia.org')


def bild_von(b):
    if not isinstance(b, dict):
        return None
    u = url_ok(b.get('url'))
    lizenz = s(b.get('lizenz'), 200)
    if not u or not lizenz:
        return None
    if urlsplit(u).netloc.lower() not in FREIE_BILDHOSTS:
        return None
    return {'u': u, 'seite': url_ok(b.get('seite')), 'lizenz': lizenz, 'urheber': s(b.get('urheber'), 200)}


LABEL = {
    'jahr': 'Jahr', 'deutsche_ausgabe': 'Deutsche Ausgabe', 'sprache_original': 'Originalsprache', 'laenge': 'Länge',
    'fsk': 'FSK', 'wo_sehen_de': 'Wo sehen', 'horrorfrei': 'Ohne Horror', 'inhalt_hinweis': 'Inhalt',
    'erhaeltlich': 'Noch erhältlich', 'gemeinfrei': 'Gemeinfrei', 'art': 'Art', 'quelle_konsens': 'Konsens laut',
    'db_angabe_oder_hinweis': 'Lautstärke', 'nachteile': 'Nachteile', 'achtung': 'Achtung', 'hinweis': 'Hinweis',
    'hersteller_hinweis': 'Zum Hersteller', 'jahr_hinweis': 'Zum Jahr', 'gemeinfrei_hinweis': 'Gemeinfrei?',
    'kostenlos_hinweis': 'Kostenlos', 'fov_h_grad': 'Sichtfeld horizontal', 'fov_v_grad': 'Sichtfeld vertikal',
    'aufloesung_pro_auge': 'Auflösung pro Auge', 'ppd': 'Schärfe (PPD)', 'gewicht_g': 'Gewicht', 'fov_hinweis': 'Zum Sichtfeld',
    'gewicht_hinweis': 'Zum Gewicht', 'optik': 'Optik', 'besonderheit': 'Besonderheit', 'ppd_hinweis': 'Zur Schärfe',
    'fuer_wen': 'Für wen', 'lesezeit_ca_h': 'Lesezeit', 'lesezeit_hinweis': 'Zur Lesezeit',
    'altes_konzept': 'Altes Konzept', 'neuer_ansatz': 'Neuer Ansatz', 'ausschlaggebendes_argument': 'Ausschlaggebend',
    'was_daraus_wurde': 'Was daraus wurde', 'ergebnis': 'Ergebnis', 'erbe_heute': 'Erbe heute',
    'was': 'Was', 'gesucht': 'Gesucht', 'wahrscheinlich': 'Wahrscheinlich', 'sicherheit_der_zuordnung': 'Wie sicher',
    'was_es_ist': 'Was es ist', 'stufe': 'Stufe', 'warum': 'Warum', 'neu_pruefen': 'Neu prüfen',
    'merkmal': 'Merkmal', 'tpe': 'TPE', 'silikon': 'Silikon', 'kcal': 'kcal', 'protein_g': 'Eiweiß (g)',
    'preis_pro_mahlzeit_eur': 'Preis je Mahlzeit (€)', 'geschmack_community': 'Geschmack laut Leuten', 'quelle': 'Quelle',
    'produkt': 'Produkt', 'db': 'dB', 'methodik': 'So wurde recherchiert',
    'login_noetig': 'Konto nötig', 'kostenlos_umfang': 'Kostenlos-Umfang', 'datenschutz_hinweis': 'Datenschutz',
    'zuletzt_geprueft': 'Zuletzt geprüft', 'wasserzeichen': 'Wasserzeichen', 'werbung': 'Werbung', 'plattform': 'Plattform',
    'niveau': 'Niveau', 'sprache': 'Sprache', 'sicherheit': 'Wie gut belegt',
    'gral': 'Beste Wahl', 'preis_leistung': 'Preis-Leistung', 'geheimtipp': 'Geheimtipp',
}
EINHEIT = {'fov_h_grad': ' °', 'fov_v_grad': ' °', 'gewicht_g': ' g', 'lesezeit_ca_h': ' Std. (ca.)'}
WORT = {'aufloesung': 'Auflösung', 'laenge': 'Länge', 'fuer': 'für', 'groesse': 'Größe', 'hoehe': 'Höhe', 'staerke': 'Stärke',
        'erhaeltlich': 'erhältlich', 'kapazitaet': 'Kapazität', 'lautstaerke': 'Lautstärke', 'pruefen': 'prüfen',
        'ueber': 'über', 'koerper': 'Körper', 'schluessel': 'Schlüssel', 'eur': '€', 'g': '(g)', 'h': '(Std.)',
        'noetig': 'nötig', 'geprueft': 'geprüft'}


def label(k):
    if k in LABEL:
        return LABEL[k]
    teile = [WORT.get(w, w) for w in str(k).split('_') if w]
    t = ' '.join(teile)
    return (t[:1].upper() + t[1:])[:60] or '–'


def wert_text(k, v):
    if isinstance(v, bool):
        return 'ja' if v else 'nein'
    if isinstance(v, (int, float)):
        z = zahl(v)
        if z is None:
            return ''
        t = (f'{z:,}'.replace(',', '.') if isinstance(z, int) and abs(z) >= 10000 else str(z).replace('.', ','))
        return t + EINHEIT.get(k, '')
    if isinstance(v, list):
        return '; '.join(textliste(v, 12))
    return s(v, 1500)


def paare_von(d, ohne=()):
    aus = []
    if not isinstance(d, dict):
        return aus
    for k, v in d.items():
        if k in ohne or v is None:
            continue
        if isinstance(v, dict):
            for k2, v2 in v.items():
                t = wert_text(k2, v2) if not isinstance(v2, dict) else ''
                if t:
                    aus.append([label(k) + ' – ' + label(k2), t])
            continue
        t = wert_text(k, v)
        if t:
            aus.append([label(k), t])
    return aus[:30]


PRODUKT_BEKANNT = {'produkt', 'warum', 'preis_ca_eur', 'preis_eur', 'preis_hinweis', 'links', 'einzigartig', 'hersteller',
                   'worauf_die_leute_schwoeren', 'xanders_wahl', 'bild', 'kostenlos_url', 'kostenlos_lesen_url',
                   'kostenlos_legal_url', 'messwerte', 'empfehlung', 'link'}


def einzig_von(v):
    if isinstance(v, str):
        t = s(v)
        return {'kann': t} if t else None
    if isinstance(v, dict):
        kann = s(v.get('was_nur_er_kann') or v.get('was_nur_es_kann') or v.get('was_nur_sie_kann') or v.get('kann'))
        if not kann:
            return None
        e = {'kann': kann}
        g = s(v.get('gegenueber'))
        b = s(v.get('beleg'), 600)
        if g:
            e['gegen'] = g
        if b:
            e['beleg'] = b
        return e
    return None


XW_NAMEN = re.compile(r'\bOP-(?:Z|XY)\b')


def produkt_von(v, ab18, rolle):
    if not isinstance(v, dict):
        return None
    name = s(v.get('produkt'), 300)
    if not name:
        return None
    p = {'r': rolle, 'produkt': name}
    h = s(v.get('hersteller'), 300)
    if h:
        p['hersteller'] = h
    preis = zahl(v.get('preis_ca_eur'))
    if preis is None:
        preis = zahl(v.get('preis_eur'))
    if preis is not None and preis >= 0:
        p['preis'] = preis
    for quell, ziel in (('preis_hinweis', 'preis_hinweis'), ('warum', 'warum'), ('empfehlung', 'warum'),
                        ('worauf_die_leute_schwoeren', 'schwoeren')):
        t = s(v.get(quell))
        if t and ziel not in p:
            p[ziel] = t
    e = einzig_von(v.get('einzigartig'))
    if e:
        p['einzig'] = e
    links = links_von(v.get('links'))
    u = url_ok(v.get('link'))
    if u and all(l['u'] != u for l in links):
        links.insert(0, {'t': 'Offizielle Seite', 'v': 'Offizielle Seite', 'u': u})
    for key, titel in (('kostenlos_lesen_url', 'Kostenlos lesen'), ('kostenlos_url', 'Kostenlos lesen'),
                       ('kostenlos_legal_url', 'Kostenlos und legal')):
        u = url_ok(v.get(key))
        if u and all(l['u'] != u for l in links):
            links.append({'t': titel, 'v': titel, 'u': u})
    if links:
        p['links'] = links
    fakten = []
    for k, w in v.items():
        if k in PRODUKT_BEKANNT or w is None:
            continue
        if isinstance(w, dict):
            continue
        t = wert_text(k, w)
        if t:
            fakten.append([label(k), t])
    if isinstance(v.get('messwerte'), dict):
        fakten += paare_von(v['messwerte'])
    if fakten:
        p['fakten'] = fakten[:24]
    if not ab18:
        b = bild_von(v.get('bild'))
        if b:
            p['bild'] = b
    return p


def alternativen_von(v):
    aus = []
    for a in v if isinstance(v, list) else []:
        if isinstance(a, str):
            t = s(a, 600)
            if not t:
                continue
            teil = re.split(r'\s+[–—-]\s+', t, 1)
            if len(teil) == 2 and len(teil[0]) < 90:
                aus.append({'produkt': teil[0], 'wofuer': teil[1]})
            else:
                aus.append({'produkt': t})
            continue
        if not isinstance(a, dict):
            continue
        name = s(a.get('produkt') or a.get('titel') or a.get('name'), 300)
        if not name:
            continue
        x = {'produkt': name}
        w = s(a.get('wofuer') or a.get('warum') or a.get('fuer_wen') or a.get('hinweis'), 800)
        if w:
            x['wofuer'] = w
        h = s(a.get('hersteller'), 200)
        if h:
            x['hersteller'] = h
        preis = zahl(a.get('preis_ca_eur'))
        if preis is None:
            preis = zahl(a.get('preis_eur'))
        if preis is not None and preis >= 0:
            x['preis'] = preis
        j = s(a.get('jahr'), 20)
        if j:
            x['jahr'] = j
        f = s(a.get('fsk'), 20)
        if f:
            x['fsk'] = f
        links = links_von(a.get('links'))
        u = url_ok(a.get('link'))
        if u and all(l['u'] != u for l in links):
            links.insert(0, {'t': 'Offizielle Seite', 'v': 'Offizielle Seite', 'u': u})
        if links:
            x['links'] = links[:3]
        si = a.get('siehe')
        if isinstance(si, dict) and s(si.get('kategorie')):
            x['siehe'] = {'b': slug(os.path.splitext(s(si.get('datei'), 120))[0]) if s(si.get('datei')) else '',
                          'k': slug(si.get('kategorie')), 'n': s(si.get('kategorie_name'), 200) or s(si.get('kategorie'), 200),
                          'bn': s(si.get('bereich'), 120)}
        aus.append(x)
    return aus[:30]


def quellen_von(v):
    aus = []
    for q in v if isinstance(v, list) else []:
        if isinstance(q, str):
            u = url_ok(q)
            if u:
                aus.append({'t': urlsplit(u).netloc, 'u': u, 'a': quell_art('', u)})
            continue
        if not isinstance(q, dict):
            continue
        u = url_ok(q.get('url') or q.get('link'))
        t = s(q.get('titel') or q.get('name'), 300)
        if not u and not t:
            continue
        x = {'t': t or urlsplit(u).netloc, 'a': quell_art(s(q.get('art')), u)}
        if u:
            x['u'] = u
        aus.append(x)
    return aus[:40]


def quell_art(art, u):
    a = (art or '').lower()
    host = urlsplit(u).netloc.lower() if u else ''
    if 'reddit' in host or a in ('reddit', 'community', 'forum'):
        return 'reddit'
    if a in ('test', 'testmagazin', 'testlabor', 'prüfinstitut', 'rezension', 'kritik', 'bewertungsportal', 'studie') \
            or any(x in host for x in ('test.de', 'rtings', 'testberichte', 'chip.de')):
        return 'test'
    if a in ('hersteller', 'verlag') or a.startswith('hersteller'):
        return 'hersteller'
    if a in ('presse', 'fachpresse', 'nachricht', 'wirtschaftspresse', 'blog', 'testmagazin'):
        return 'presse'
    return 'info'


GRADE = re.compile(r'^(teilweise|belegt|aus_wissen|aus wissen|hoch|mittel|niedrig|gering|unsicher|geprüft)\b', re.I)


def datenlage_text(t):
    t = t.replace('aus_wissen', 'aus Wissen')
    return t[:1].upper() + t[1:]


def tabelle_von(titel, zeilen):
    if not isinstance(zeilen, list):
        return None
    dicts = [z for z in zeilen if isinstance(z, dict)]
    if not dicts:
        return None
    kopf = []
    for z in dicts:
        for k in z:
            if k not in kopf:
                kopf.append(k)
    kopf = kopf[:7]
    rows = [[wert_text(k, z.get(k)) for k in kopf] for z in dicts[:40]]
    return {'titel': titel, 'kopf': [label(k) for k in kopf], 'zeilen': rows}


def kategorie_von(k, ab18, art, bid):
    if not isinstance(k, dict):
        raise ValueError('kein Objekt')
    name = s(k.get('name'), 200)
    if not name:
        raise ValueError('ohne Namen')
    kid = slug(k.get('id') or name)
    typ = s(k.get('typ'), 30).lower()
    rolle_gral = {'pflicht': 'pflicht', 'wissen': 'wissen'}.get(typ, 'umdenker' if art == 'umdenker' else 'gral')
    plak = []
    g = produkt_von(k.get('gral'), ab18, rolle_gral)
    if not g:
        raise ValueError('ohne Gral-Produkt')
    plak.append(g)
    for key, rolle in (('preis_leistung', 'pl'), ('geheimtipp', 'gt'), ('fach_standardwerk', 'fach'),
                       ('einsteiger', 'einsteiger'), ('profi', 'profi')):
        p = produkt_von(k.get(key), ab18, rolle)
        if p:
            plak.append(p)
    lei = k.get('leiseste')
    if isinstance(lei, dict):
        p = produkt_von(dict(lei, produkt=lei.get('produkt') if s(lei.get('produkt')) != 'alle' else 'Alle Geräte dieser Art'), ab18, 'leise')
        if p:
            plak.append(p)
    um = k.get('umdenken')
    kat = {'id': kid, 'name': name}
    w = s(k.get('warum_wichtig') or k.get('erklaerung'), 2000)
    if w:
        kat['warum'] = w
    if isinstance(um, dict):
        erbe = um.get('erbe_kauf')
        if isinstance(erbe, dict):
            p = produkt_von(erbe, ab18, 'erbe')
            if p:
                plak.append(p)
        paare = paare_von(um, ohne=('erbe_kauf',))
        if paare:
            kat['umdenken'] = paare
        erg = s(um.get('ergebnis'), 30).lower()
        if erg:
            kat['ergebnis'] = erg
    kat['plaketten'] = plak
    xw = k.get('im_vergleich')
    if isinstance(xw, dict):
        x = {'produkte': textliste(xw.get('produkte'), 6), 'vergleich': s(xw.get('ehrlicher_vergleich'), 3000)}
        if x['produkte'] or x['vergleich']:
            kat['xw'] = x
    alt = alternativen_von(k.get('alternativen'))
    alt += alternativen_von(k.get('weitere'))
    if alt:
        kat['alternativen'] = alt[:30]
    for quell, ziel in (('worauf_achten', 'achten'), ('vermeiden', 'vermeiden'), ('regeln', 'regeln'), ('unsicher', 'unsicher')):
        l = textliste(k.get(quell))
        if l:
            kat[ziel] = l
    sich = k.get('sicherheit')
    if isinstance(sich, list):
        l = textliste(sich)
        if l:
            kat['tipps'] = l
    elif isinstance(sich, str) and s(sich):
        t = s(sich, 600)
        if GRADE.match(t):
            kat['datenlage'] = datenlage_text(t)
        else:
            kat['tipps'] = [t]
    hin = s(k.get('sicherheit_hinweis'), 800)
    if hin:
        kat['datenlage'] = (kat.get('datenlage', '') + (' – ' if kat.get('datenlage') else '') + hin)[:900]
    beleg = s(k.get('beleg'), 300)
    if beleg and 'datenlage' not in kat:
        kat['datenlage'] = datenlage_text(beleg)
    tabs = []
    for key, titel in (('vergleich', 'Vergleich'), ('rangliste', 'Rangliste')):
        t = tabelle_von(titel, k.get(key))
        if t:
            tabs.append(t)
    if tabs:
        kat['tabellen'] = tabs
    listen = []
    ent = k.get('entwicklung')
    if isinstance(ent, list):
        pkt = [(s(e.get('jahr'), 30) + ': ' if s(e.get('jahr'), 30) else '') + s(e.get('schritt')) for e in ent if isinstance(e, dict) and s(e.get('schritt'))]
        if pkt:
            listen.append({'titel': 'Entwicklung', 'punkte': pkt[:20]})
    bon = k.get('belegt_oder_nicht')
    if isinstance(bon, list):
        pkt = [s(e.get('aussage')) + (' – ' + s(e.get('status'), 200) if s(e.get('status'), 200) else '') for e in bon if isinstance(e, dict) and s(e.get('aussage'))]
        if pkt:
            listen.append({'titel': 'Belegt oder nicht?', 'punkte': pkt[:20]})
    if listen:
        kat['listen'] = listen
    ks = k.get('konsens_staerke')
    if isinstance(ks, dict) and s(ks.get('stufe')):
        kat['konsens'] = 'Einigkeit: ' + s(ks.get('stufe'), 40) + (' – ' + s(ks.get('warum'), 600) if s(ks.get('warum')) else '')
    rk = s(k.get('reddit_konsens'), 1500)
    if rk:
        kat['reddit'] = rk
    sp = s(k.get('streitpunkt'), 1500)
    if sp:
        kat['streit'] = sp
    fakten = []
    for key in ('sprache', 'niveau', 'fuer_wen', 'lesezeit_ca_h', 'lesezeit_hinweis', 'gemeinfrei', 'gemeinfrei_hinweis'):
        if k.get(key) is not None:
            t = wert_text(key, k.get(key))
            if t:
                fakten.append([label(key), t])
    if fakten:
        kat['fakten'] = fakten
    links = links_von(k.get('kaufen'))
    u = url_ok(k.get('kostenlos_lesen_url'))
    if u:
        links.append({'t': 'Kostenlos lesen', 'v': 'Kostenlos lesen (gemeinfrei)', 'u': u})
    if links:
        kat['links'] = links
    q = quellen_von(k.get('quellen'))
    if q:
        kat['quellen'] = q
    np = s(k.get('neu_pruefen'), 500)
    if np:
        kat['neu'] = np
        m = re.match(r'^(\d{4})-(\d{2})', np)
        if m:
            kat['neu_ab'] = m.group(1) + '-' + m.group(2)
    vw = s(k.get('verweis'), 500)
    if vw:
        kat['verweis'] = re.sub(r'\b[\w-]+\.json\b', 'dem Erotik-Bereich', vw)
    if not ab18:
        bilder = [b for b in (bild_von(x) for x in (k.get('bilder') if isinstance(k.get('bilder'), list) else [])) if b]
        if bilder:
            kat['bilder'] = bilder[:4]
    return kat


SYMBOLE = [
    (r'ab18|erotik', 'herz'), (r'umdenker', 'birne'), (r'musik-hard', 'musik'), (r'musik-soft', 'regler'),
    (r'foto|video|kamera', 'kamera'), (r'vr|ar\b', 'brille'), (r'^apps?\b|apps', 'app'), (r'kueche', 'topf'),
    (r'werkzeug|alltag', 'werkzeug'), (r'gesund', 'kreuz'), (r'ernaehr|fitness', 'hantel'), (r'genuss', 'tasse'),
    (r'mode', 'buegel'), (r'buech|buch', 'buch'), (r'film|serie|doku', 'film'), (r'instrument|besonder', 'stern'),
    (r'spar', 'muenze'), (r'technik', 'stecker'),
]
# Gruppen auf der Startseite – Reihenfolge nach allgemeinem Nutzen (Alltag zuerst, Spezielles später)
GRUPPEN = [
    ('Technik und Medien', ['technik', 'foto-video', 'vr-ar', 'apps']),
    ('Kostenlos', ['gratis-werkzeuge', 'sprachen-gratis']),
    ('Zuhause und Alltag', ['kueche', 'alltag-werkzeug', 'spartipps', 'mode-individuell']),
    ('Gesundheit und Genuss', ['gesundheit', 'ernaehrung-fitness', 'genuss']),
    ('Filme und Bücher', ['filme-doku', 'buecher-weltliteratur', 'buecher-deutsch', 'buecher-sachbuch-bestseller',
                          'buecher-natur-technik', 'buecher-geist-gesellschaft', 'buecher-praxis']),
    ('Musik', ['musik-hardware', 'musik-software', 'besondere-instrumente']),
    ('Umdenker', ['umdenker-technik', 'umdenker-musik']),
]
REIHENFOLGE = [i for _, ids in GRUPPEN for i in ids]
EINZIG_LABEL = [
    (r'buech|buch', 'Das hat nur dieses Buch'), (r'film|serie|doku', 'Das hat nur dieser Titel'),
    (r'^apps|musik-soft', 'Das kann nur dieses Programm'),
    (r'umdenker', 'Das konnte nur er'), (r'spar', 'Das gibt es nur hier'),
    (r'musik-hard|technik|foto|vr|werkzeug|kueche|instrument', 'Das kann nur dieses Gerät'),
]


def symbol_fuer(bid):
    for muster, sym in SYMBOLE:
        if re.search(muster, bid):
            return sym
    return 'kelch'


def einzig_label(bid):
    for muster, t in EINZIG_LABEL:
        if re.search(muster, bid):
            return t
    return 'Das kann nur er'


EXTRA_OHNE = {'bereich', 'stand', 'ab18', 'kategorien', 'erstellt', 'art', 'felder_hinweis', 'antwort_auf_xanders_frage', 'sichtfeld_frage', 'im_vergleich',
              'das_eine_ding', 'siehe_auch', 'nicht_in_dieser_datei', 'hinweise', 'hinweis', 'hinweise_allgemein',
              'beschreibung'}
EXTRA_TITEL = {'methodik': 'So wurde recherchiert', 'warentest_kurz': 'Stiftung Warentest kurz',
               'orktan_raetsel': 'Das „Orktan“-Rätsel', 'allgemein_sicherheit_hygiene_material': 'Sicherheit, Hygiene, Material',
               'pflicht_kurz': 'Pflicht in Kürze', 'sicherheit_pflicht_kurz': 'Sicherheit in Kürze', 'neu_pruefen': 'Was neu zu prüfen ist'}


def extras_von(d):
    aus = []
    for k, v in d.items():
        if k in EXTRA_OHNE:
            continue
        titel = EXTRA_TITEL.get(k, label(k))
        if isinstance(v, list):
            pkt = textliste(v)
            if pkt:
                aus.append({'titel': titel, 'punkte': pkt})
        elif isinstance(v, dict):
            paare = paare_von(v)
            if paare:
                aus.append({'titel': titel, 'paare': paare})
        else:
            t = s(v, 3000)
            if t:
                aus.append({'titel': titel, 'text': t})
    ded = d.get('das_eine_ding')
    if isinstance(ded, list):
        t = tabelle_von('Das eine Ding je Kategorie', ded)
        if t:
            aus.append({'titel': 'Das eine Ding je Kategorie', 'tabelle': t})
    return aus[:12]


def vr_frage_von(v):
    if not isinstance(v, dict):
        return None
    f = s(v.get('frage'), 600)
    if not f:
        return None
    x = {'frage': f, 'kurz': textliste(v.get('kurzantwort'), 8)}
    for k in ('vermutetes_geraet', 'sicherheit_der_vermutung', 'konzept_erklaert', 'heute_kaufbar_am_naechsten_dran', 'das_eine_ding'):
        t = s(v.get(k), 3000)
        if t:
            x[k] = t
    q = quellen_von(v.get('quellen'))
    if q:
        x['quellen'] = q
    return x


def essenz_von(e, b):
    """Startkarte eines Bereichs aus daten/_essenz.json – defensiv, nur geprüfte Felder."""
    if not isinstance(e, dict):
        return None
    p = e.get('produkt') if isinstance(e.get('produkt'), dict) else {}
    name = s(p.get('name'), 300)
    if not name:
        return None
    x = {'produkt': name}
    h = s(p.get('hersteller'), 200)
    if h:
        x['hersteller'] = h
    kid = slug(p.get('kategorie_id')) if s(p.get('kategorie_id')) else ''
    kat = next((k for k in b['kategorien'] if k['id'] == kid), None)
    if kat:
        x['k'] = kid
        x['kn'] = kat['name']
    elif s(p.get('kategorie')):
        x['kn'] = s(p.get('kategorie'), 200)
    w = s(p.get('begruendung'), 900)
    if w:
        x['warum'] = w
    if kat:
        n = norm_such(name)
        pl = next((q for q in kat['plaketten'] if norm_such(q['produkt'])[:14] == n[:14]), None)
        if pl:
            if 'preis' in pl:
                x['preis'] = pl['preis']
            if pl.get('preis_hinweis'):
                x['preis_hinweis'] = pl['preis_hinweis']
            if pl.get('links'):
                x['links'] = pl['links'][:4]
    f = e.get('foto')
    if isinstance(f, dict):
        u = url_ok(f.get('url'))
        lizenz = s(f.get('lizenz'), 120)
        if u and lizenz and urlsplit(u).netloc.lower() in FREIE_BILDHOSTS:
            bild = {'u': u, 'lizenz': lizenz, 'urheber': s(f.get('urheber'), 200) or 'unbekannt',
                    'seite': url_ok(f.get('quelle_seite')), 'lizenz_u': url_ok(f.get('lizenz_url')), 'zeigt': s(f.get('zeigt'), 300)}
            x['bild'] = {k: v for k, v in bild.items() if v}
    fl = url_ok(e.get('hersteller_foto_link'))
    if fl:
        x['foto_link'] = fl
    g = e.get('guenstigste_quelle')
    if isinstance(g, dict) and s(g.get('wo')):
        q = {'wo': s(g.get('wo'), 300), 'stand': s(g.get('stand'), 300), 'u': url_ok(g.get('link'))}
        z = zahl(g.get('preis_ca_eur'))
        if z is not None and z >= 0:
            q['preis'] = z
        x['quelle'] = {k: v for k, v in q.items() if v not in ('', None)}
    su = e.get('spar_umweg')
    if isinstance(su, dict) and s(su.get('text')):
        q = {'text': s(su.get('text'), 1200), 'ersparnis': s(su.get('ersparnis'), 300), 'u': url_ok(su.get('quelle')),
             'belegt': s(su.get('belegt'), 300)}
        x['spar'] = {k: v for k, v in q.items() if v}
    wd = s(e.get('wie_es_dazu_kam'), 2500)
    if wd:
        x['herkunft'] = wd
    ak = []
    for a in e.get('aehnliche_konzepte') if isinstance(e.get('aehnliche_konzepte'), list) else []:
        if isinstance(a, dict) and s(a.get('name')):
            ak.append([s(a.get('name'), 200), s(a.get('satz'), 400)])
    if ak:
        x['aehnlich'] = ak[:10]
    return x


def essenz_kurz(x):
    """Kurzform für die Bestenliste auf der Startseite (klein halten, steht in index.json)."""
    k = {'p': x['produkt']}
    if x.get('k'):
        k['k'] = x['k']
    if x.get('warum'):
        w = x['warum']
        k['w'] = w if len(w) <= 200 else w[:197].rsplit(' ', 1)[0] + ' …'
    if 'preis' in x:
        k['pr'] = x['preis']
    sp = (x.get('spar') or {}).get('ersparnis', '')
    if sp:
        sp = re.split(r';\s*', sp, 1)[0]
        k['sp'] = sp if len(sp) <= 90 else sp[:87].rsplit(' ', 1)[0] + ' …'
    return k


def buecher_von(d, bereiche):
    """buecher-index.json: Start-Auswahl (Bücher-Essenz) und gemeinfreie Werke zum Kostenlos-Lesen."""
    def ziel(datei, kat):
        bid = slug(os.path.splitext(s(datei, 120))[0]) if s(datei) else ''
        b = bereiche.get(bid)
        if not b or b['ab18']:
            return '', '', ''
        kid = slug(kat) if s(kat) else ''
        k = next((x for x in b['kategorien'] if x['id'] == kid), None)
        return (bid, kid, k['name']) if k else (bid, '', '')
    auswahl = []
    for e in d.get('start_auswahl') if isinstance(d.get('start_auswahl'), list) else []:
        if not isinstance(e, dict) or not s(e.get('titel')):
            continue
        bid, kid, kn = ziel(e.get('datei'), e.get('kategorie'))
        x = {'r': zahl(e.get('rang')) or len(auswahl) + 1, 't': s(e.get('titel'), 200), 'a': s(e.get('autor'), 160),
             'j': s(e.get('jahr'), 80), 'w': s(e.get('warum_kurz'), 300), 'b': bid, 'k': kid,
             'u': url_ok(e.get('kostenlos_url')) if e.get('gemeinfrei') is True else ''}
        auswahl.append({k: v for k, v in x.items() if v not in ('', None)})
    auswahl.sort(key=lambda x: x['r'])
    frei = []
    for e in d.get('gemeinfrei_kostenlos') if isinstance(d.get('gemeinfrei_kostenlos'), list) else []:
        if not isinstance(e, dict) or not s(e.get('titel')):
            continue
        u = url_ok(e.get('url'))
        if not u:
            continue
        bid, kid, kn = ziel(e.get('datei'), e.get('kategorie'))
        x = {'t': s(e.get('titel'), 200), 'a': s(e.get('autor'), 160), 's': s(e.get('sprache'), 40), 'u': u,
             'h': s(e.get('hinweis'), 400), 'b': bid, 'k': kid, 'kn': kn, 'g': 1 if e.get('link_geprueft') is True else 0}
        frei.append({k: v for k, v in x.items() if v not in ('', None)})
    return auswahl[:20], frei


def norm_such(t):
    t = t.lower().replace('ä', 'ae').replace('ö', 'oe').replace('ü', 'ue').replace('ß', 'ss')
    t = unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-z0-9]+', ' ', t).strip()


def json_kompakt(o):
    return json.dumps(o, ensure_ascii=False, separators=(',', ':'))


def schreibe(pfad, inhalt):
    os.makedirs(os.path.dirname(pfad), exist_ok=True)
    tmp = pfad + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as fh:
        fh.write(inhalt)
    os.replace(tmp, pfad)


def main():
    try:
        verlauf = json.load(open(VERLAUF, encoding='utf-8'))
        if not isinstance(verlauf, dict):
            verlauf = {}
    except Exception:
        verlauf = {}
    bereiche = {}
    sonder = {}  # Dateien ohne Kategorien, die eigens gelesen werden
    for pfad in sorted(glob.glob(os.path.join(QUELLE, '*.json'))):
        name = os.path.basename(pfad)
        try:
            with open(pfad, encoding='utf-8') as fh:
                d = json.load(fh)
        except Exception as e:
            warn(f'{name}: nicht lesbar ({e.__class__.__name__}) – übersprungen')
            continue
        if name in ('_essenz.json', 'buecher-index.json'):
            sonder[name] = d if isinstance(d, dict) else {}
            continue
        if not isinstance(d, dict) or not isinstance(d.get('kategorien'), list):
            warn(f'{name}: keine Liste „kategorien“ – übersprungen')
            continue
        bid = slug(os.path.splitext(name)[0])
        ab18 = d.get('ab18') is True or bid.startswith('ab18') or 'erotik' in bid
        bname = s(d.get('bereich'), 200) or bid
        art = s(d.get('art'), 30).lower()
        mtime = datetime.datetime.utcfromtimestamp(os.path.getmtime(pfad))
        erst = s(d.get('erstellt'), 20)
        geprueft = erst if re.match(r'^\d{4}-\d{2}-\d{2}$', erst) else mtime.date().isoformat()
        kats = []
        ids = set()
        for i, k in enumerate(d['kategorien']):
            try:
                kat = kategorie_von(k, ab18, art, bid)
            except Exception as e:
                warn(f'{name}: Kategorie {i + 1} übersprungen ({e})')
                continue
            base = kat['id']
            n = 2
            while kat['id'] in ids:
                kat['id'] = f'{base}-{n}'
                n += 1
            ids.add(kat['id'])
            kats.append(kat)
        if not kats:
            warn(f'{name}: keine gültige Kategorie – übersprungen')
            continue
        titel, _, unter = bname.partition(' – ')
        b = {
            'id': bid, 'name': bname, 'titel': titel.strip(), 'unter': unter.strip(), 'ab18': ab18,
            'stand': s(d.get('stand'), 40), 'art': art, 'symbol': symbol_fuer(bid), 'einzig': einzig_label(bid),
            'hinweise': textliste(d.get('hinweise') or d.get('hinweise_allgemein') or d.get('hinweis'), 20),
            'beschreibung': s(d.get('beschreibung'), 1500), 'extras': extras_von(d), 'kategorien': kats,
            'geprueft': geprueft, 'mtime': mtime.isoformat(timespec='seconds'),
        }
        if not ab18:
            vf = vr_frage_von(d.get('sichtfeld_frage') or d.get('antwort_auf_xanders_frage'))
            if vf:
                b['vr_frage'] = vf
        # gleiche Bereichsnamen zusammenführen
        schl = norm_such(bname)
        vorhanden = next((x for x in bereiche.values() if norm_such(x['name']) == schl and x['ab18'] == ab18), None)
        if vorhanden:
            alt_ids = {k['id'] for k in vorhanden['kategorien']}
            for k in kats:
                if k['id'] not in alt_ids:
                    vorhanden['kategorien'].append(k)
            neue_hinweise = [h for h in b['hinweise'] if h not in vorhanden['hinweise']]
            if neue_hinweise:
                vor = {k['name'].split(': ', 1)[0] for k in kats if ': ' in k['name']}
                titel_h = f'Hinweise zu {vor.pop()}' if len(vor) == 1 and all(': ' in k['name'] for k in kats) else 'Weitere Hinweise'
                vorhanden['extras'] = (vorhanden['extras'] + [{'titel': titel_h, 'punkte': neue_hinweise}])[:12]
            warn(f'{name}: mit gleichnamigem Bereich {vorhanden["id"]} zusammengeführt')
            continue
        bereiche[bid] = b

    def ordnung(b):
        if b['id'] in REIHENFOLGE:
            return (REIHENFOLGE.index(b['id']), b['name'].lower())
        # Neue Dateien neben verwandte Bereiche stellen (gleicher Anfang, z. B. „buecher-“)
        vorne = b['id'].split('-')[0]
        nachbarn = [i for i, x in enumerate(REIHENFOLGE) if x.split('-')[0] == vorne]
        return ((max(nachbarn) + 0.5) if nachbarn else 100, b['name'].lower())

    # Essenz je Bereich (nur sichtbare Bereiche; Ab 18 hat bewusst keine)
    ess = sonder.get('_essenz.json', {})
    for e in ess.get('bereiche') if isinstance(ess.get('bereiche'), list) else []:
        bid = slug(e.get('bereich_id')) if isinstance(e, dict) and s(e.get('bereich_id')) else ''
        b = bereiche.get(bid)
        if not b or b['ab18']:
            warn(f'_essenz.json: Bereich {bid or "?"} unbekannt – übersprungen')
            continue
        x = essenz_von(e, b)
        if x:
            b['essenz'] = x
        else:
            warn(f'_essenz.json: {bid} ohne Produkt – übersprungen')
    ohne = [b['id'] for b in bereiche.values() if not b['ab18'] and not b.get('essenz')]
    if ohne:
        warn('ohne Essenz-Karte: ' + ', '.join(ohne))
    buch_auswahl, buch_frei = buecher_von(sonder.get('buecher-index.json', {}), bereiche)

    sichtbar = sorted([b for b in bereiche.values() if not b['ab18']], key=ordnung)
    versteckt = sorted([b for b in bereiche.values() if b['ab18']], key=lambda b: b['name'].lower())

    # Ausgabe-Ordner leeren (nur unsere Datendateien)
    for unter in ('b', 'a'):
        for alt in glob.glob(os.path.join(AUS, unter, '*.json')):
            os.remove(alt)

    neuer_verlauf = {}
    neu_liste = []
    vr_frage = None

    def bereich_datei(b, ordner):
        nonlocal vr_frage
        aus = {k: b[k] for k in ('id', 'name', 'titel', 'unter', 'stand', 'art', 'symbol', 'einzig', 'hinweise', 'beschreibung', 'extras', 'essenz', 'kategorien') if b.get(k) not in (None, '', [])}
        if b['id'].startswith('buecher-') and buch_frei:
            aus['frei'] = True
        if b['ab18']:
            aus['ab18'] = True
        if b.get('vr_frage'):
            aus['vr_frage'] = True
            vr_frage = dict(b['vr_frage'], bereich=b['id'])
        text = json_kompakt(aus)
        h = hashlib.sha1(text.encode()).hexdigest()[:10]
        schreibe(os.path.join(AUS, ordner, b['id'] + '.json'), text)
        return h, len(text.encode())

    def preise(k):
        return [p.get('preis') for p in k['plaketten'][:3]]

    def eintrag(b, h, groesse):
        x = {'id': b['id'], 'name': b['name'], 'titel': b['titel'], 'unter': b['unter'], 'stand': b['stand'],
             'symbol': b['symbol'], 'anzahl': len(b['kategorien']), 'geprueft': b['geprueft'],
             'datei': f'daten/{"a" if b["ab18"] else "b"}/{b["id"]}.json?v={h}', 'kb': round(groesse / 1024)}
        if b.get('essenz'):
            x['e'] = essenz_kurz(b['essenz'])
        return x

    index_bereiche = []
    suche = []
    for b in sichtbar:
        h, g = bereich_datei(b, 'b')
        index_bereiche.append(eintrag(b, h, g))
        for k in b['kategorien']:
            schl = b['id'] + '/' + k['id']
            kh = hashlib.sha1(json_kompakt(k).encode()).hexdigest()[:12]
            alt = verlauf.get(schl) if isinstance(verlauf.get(schl), dict) else None
            if alt and alt.get('h') == kh:
                geaendert = alt.get('d') or b['geprueft']
            else:
                geaendert = max(HEUTE if alt else b['geprueft'], b['geprueft'])
            neuer_verlauf[schl] = {'h': kh, 'd': geaendert}
            pl = k['plaketten']
            namen = [p['produkt'] for p in pl]
            extra = ' '.join([p.get('hersteller', '') for p in pl] + [a['produkt'] for a in k.get('alternativen', [])])
            suche.append([b['id'], k['id'], k['name'], namen[0], namen[1] if len(namen) > 1 else '',
                          namen[2] if len(namen) > 2 else '', norm_such(extra)[:600], preise(k)])
            neu_liste.append({'b': b['id'], 'k': k['id'], 'n': k['name'], 'g': namen[0], 'd': geaendert, 'm': b['mtime']})
    neu_liste.sort(key=lambda x: (x['d'], x['m']), reverse=True)
    neu_liste = [{k: v for k, v in x.items() if k != 'm'} for x in neu_liste[:40]]

    ab18_bereiche = []
    ab18_suche = []
    for b in versteckt:
        h, g = bereich_datei(b, 'a')
        ab18_bereiche.append(eintrag(b, h, g))
        for k in b['kategorien']:
            pl = k['plaketten']
            ab18_suche.append([b['id'], k['id'], k['name'], pl[0]['produkt'], pl[1]['produkt'] if len(pl) > 1 else '',
                               pl[2]['produkt'] if len(pl) > 2 else '', norm_such(' '.join(a['produkt'] for a in k.get('alternativen', [])))[:400], preise(k)])

    stand = sorted({b['stand'] for b in sichtbar if b['stand']})
    such_text = json_kompakt({'v': 1, 'e': suche})
    such_h = hashlib.sha1(such_text.encode()).hexdigest()[:10]
    schreibe(os.path.join(AUS, 'suche.json'), such_text)
    frei_text = json_kompakt({'v': 1, 'e': buch_frei})
    frei_h = hashlib.sha1(frei_text.encode()).hexdigest()[:10]
    schreibe(os.path.join(AUS, 'buecher-frei.json'), frei_text)
    sicht_ids = {b['id'] for b in sichtbar}
    gruppen = []
    for titel_g, ids in GRUPPEN:
        da = [i for i in ids if i in sicht_ids]
        if da:
            gruppen.append({'t': titel_g, 'ids': da})
    rest = [b['id'] for b in sichtbar if b['id'] not in REIHENFOLGE]
    if rest:
        gruppen.append({'t': 'Weitere Bereiche', 'ids': rest})
    index = {'v': 2, 'gebaut': HEUTE, 'stand': ', '.join(stand), 'bereiche': index_bereiche, 'gruppen': gruppen, 'neu': neu_liste,
             'suche': f'daten/suche.json?v={such_h}', 'kategorien': sum(b['anzahl'] for b in index_bereiche)}
    if buch_auswahl:
        index['buecher'] = buch_auswahl
    if buch_frei:
        index['frei'] = f'daten/buecher-frei.json?v={frei_h}'
        index['frei_n'] = len(buch_frei)
    if vr_frage:
        index['vr_frage'] = vr_frage
    index_text = json_kompakt(index)
    schreibe(os.path.join(AUS, 'index.json'), index_text)
    ab_text = json_kompakt({'v': 1, 'bereiche': ab18_bereiche, 'suche': ab18_suche})
    schreibe(os.path.join(AUS, 'ab18-index.json'), ab_text)
    schreibe(VERLAUF, json.dumps(neuer_verlauf, ensure_ascii=False, indent=0, sort_keys=True))

    # Version: Hash über App-Dateien + Daten
    hs = hashlib.sha1()
    for datei in ('app.js', 'stil.css', 'manifest.webmanifest'):
        p = os.path.join(APP, datei)
        if os.path.exists(p):
            hs.update(open(p, 'rb').read())
    hs.update(index_text.encode())
    hs.update(ab_text.encode())
    hs.update(such_text.encode())
    hs.update(frei_text.encode())
    for p in sorted(glob.glob(os.path.join(AUS, '[ab]', '*.json'))):
        hs.update(open(p, 'rb').read())
    ver = HEUTE.replace('-', '') + '-' + hs.hexdigest()[:8]
    for datei, muster, ersatz in (
            ('sw.js', r"const VERSION = '[^']*';", f"const VERSION = '{ver}';"),
            ('index.html', r'data-v="[^"]*"', f'data-v="{ver}"'),
            ('index.html', r'stil\.css\?v=[\w-]+', f'stil.css?v={ver}'),
            ('index.html', r'app\.js\?v=[\w-]+', f'app.js?v={ver}')):
        p = os.path.join(APP, datei)
        if not os.path.exists(p):
            warn(f'{datei} fehlt – Version nicht gesetzt')
            continue
        t = open(p, encoding='utf-8').read()
        t2 = re.sub(muster, ersatz, t)
        if t2 != t:
            schreibe(p, t2)

    print(f'Version {ver}')
    print(f'Bereiche sichtbar: {len(sichtbar)} ({sum(len(b["kategorien"]) for b in sichtbar)} Kategorien), '
          f'Ab 18: {len(versteckt)} ({sum(len(b["kategorien"]) for b in versteckt)} Kategorien)')
    print(f'index.json {len(index_text.encode()) // 1024} KB, suche.json {len(such_text.encode()) // 1024} KB, '
          f'buecher-frei.json {len(frei_text.encode()) // 1024} KB ({len(buch_frei)} Werke), Bücher-Essenz {len(buch_auswahl)} Werke, '
          f'Essenz-Karten {sum(1 for b in sichtbar if b.get("essenz"))}/{len(sichtbar)}')
    for b in index_bereiche + ab18_bereiche:
        print(f'  {b["id"]:28} {b["anzahl"]:3} Kat. {b["kb"]:4} KB')
    if warnungen:
        print('Hinweise beim Einlesen:')
        for w in warnungen:
            print('  -', w)
    return 0


if __name__ == '__main__':
    sys.exit(main())
