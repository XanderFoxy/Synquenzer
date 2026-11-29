#!/usr/bin/env python3
"""Bauskript Hit-Archiv: liest die Chart-Rohdaten (nur lesen) und schreibt
hits/daten/<jahrzehnt>.json, hits/daten/suche.json und hits/daten/meta.json.

- Dubletten ueber Titel + (erster) Interpret zusammengefuehrt.
- Primaer: die Jahrzehnt-Dateien; charts-andere.json ergaenzt nur.
- Ein Lied steht in jedem Jahrzehnt, in dem es in den Charts war.
- Feste IDs (Hash aus dem Schluessel), damit die Merkliste ueber Fassungen hinweg haelt.
"""
import hashlib, json, os, re, sys, unicodedata, urllib.parse

HIER = os.path.dirname(os.path.abspath(__file__))
QUELLE = os.path.normpath(os.path.join(HIER, '..', 'daten'))
ZIEL = os.path.normpath(os.path.join(HIER, '..', 'hits', 'daten'))

DATEIEN = [  # Reihenfolge = Vorrang
    'charts-1960er-1970er.json',
    'charts-1980er.json',
    'charts-1990er.json',
    'charts-2000er-2020er.json',
    'charts-andere.json',
]

# ---------- Text-Aufbereitung ----------
DISCLAIMER = [
    r'(Hinweis: )?Suchlink – ob die Originalausgabe digital angeboten wird, (wurde nicht geprüft|konnte von hier aus nicht geprüft werden) \(Shop-Schnittstelle in der Recherche gesperrt\)\.?',
    r'Ob der Titel digital erhältlich ist, konnte von hier aus nicht geprüft werden \(Shop nicht erreichbar\) – deshalb Suchlinks\.?',
]
MARKE = [
    (r'de-Wikipedia', 'die deutsche Quelle'),
    (r'en-Wikipedia', 'die englische Quelle'),
    (r'In der Wikipedia-Diskografie', 'In der Diskografie (Quelle)'),
    (r'der Wikipedia-Diskografie', 'der Diskografie (Quelle)'),
    (r'Wikipedia-Diskografie', 'Diskografie (Quelle)'),
    (r'des Wikipedia-Artikels', 'des Quellartikels'),
    (r'im Wikipedia-Artikel', 'im Quellartikel'),
    (r'der Wikipedia-Artikel', 'der Quellartikel'),
    (r'dem Wikipedia-Artikel', 'dem Quellartikel'),
    (r'laut Wikipedia-Artikel', 'laut Quellartikel'),
    (r'Wikipedia-Artikel', 'Quellartikel'),
    (r'laut englischem Wikipedia', 'laut englischer Quelle'),
    (r'laut Wikipedia', 'laut Quelle'),
    (r'Wikipedia nennt', 'Die Quelle nennt'),
    (r'Wikipedia', 'Quelle'),
    (r'iTunes/Apple Music', 'Musik-Shop'),
    (r'Apple-Music-Webshop', 'Musik-Shop'),
    (r'YouTube', 'Videoplattform'),
    (r'über TikTok', 'über eine Kurzvideo-Plattform'),
    (r'auf TikTok', 'auf einer Kurzvideo-Plattform'),
    (r'TikTok', 'Kurzvideo-Plattform'),
]


def text(s):
    if not s:
        return None
    s = str(s)
    for pat, neu in MARKE:
        s = re.sub(pat, neu, s)
    return re.sub(r'\s+', ' ', s).strip() or None


def kauf_text(s):
    s = s or ''
    for pat in DISCLAIMER:
        s = re.sub(pat, '', s)
    s = re.sub(r'Suchlink – ([a-zäöü])', lambda m: m.group(1).upper(), s)
    s = re.sub(r'Suchlink – ', '', s)
    return text(s)


def such_url(u):
    """Suchlinks einheitlich und vollständig kodieren (rohes &, ?, Leerzeichen, Umlaute)."""
    if not u:
        return u
    for vor in ('https://music.apple.com/de/search?term=', 'https://www.youtube.com/results?search_query='):
        if u.startswith(vor):
            roh = u[len(vor):]
            begriff = urllib.parse.unquote_plus(roh) if 'youtube' in vor or ('+' in roh and '%20' not in roh) else urllib.parse.unquote(roh)
            return vor + urllib.parse.quote(begriff.strip(), safe='')
    return u


def quelle_url(u):
    if u.startswith('http://') and re.match(r'http://(www\.)?(offiziellecharts\.de|[a-z]{2}\.wikipedia\.org)/', u):
        return 'https://' + u[len('http://'):]
    return u


def norm(s):
    s = unicodedata.normalize('NFKD', s or '')
    s = ''.join(c for c in s if not unicodedata.combining(c)).lower()
    s = s.replace('ß', 'ss')
    s = re.sub(r'[’‘`´\']', '', s)
    return s


def schluessel(titel, interpret):
    t = norm(titel)
    t = re.sub(r'\(.*?\)|\[.*?\]', ' ', t)
    t = re.sub(r'[^a-z0-9]+', '', t)
    a = norm(interpret)
    a = re.split(r'\s+(?:feat\.?|ft\.?|featuring|with|vs\.?|x|&|und|and|mit)\s+|,|/', a)[0]
    a = re.sub(r'^(the|die|les|los)\s+', '', a.strip())
    a = re.sub(r'[^a-z0-9]+', '', a)
    return t + '|' + a


def neue_id(key):
    return 'h' + hashlib.sha1(key.encode('utf-8')).hexdigest()[:8]


# ---------- Charts normalisieren ----------
def eintrag(l, p=None, w1=None, wc=None, jp=None, jj=None, ab=None, n=None):
    e = {'l': l}
    for k, v in (('p', p), ('w1', w1), ('wc', wc), ('jp', jp), ('jj', jj), ('ab', ab), ('n', text(n))):
        if v not in (None, '', []):
            e[k] = v
    return e


def charts_alt(s):
    """60er/70er-Datei und charts-andere (gleiche Struktur)."""
    c = s['chart']
    bed = (c.get('wochen_bedeutung') or c.get('wochen_art') or '')
    w1 = c.get('wochen_platz_1')
    wc = c.get('chartwochen_gesamt')
    if c.get('wochen') is not None:
        if bed.startswith('Wochen auf Platz 1'):
            w1 = w1 or c['wochen']
        elif bed:
            wc = wc or c['wochen']
    liste = c.get('liste') or ''
    out = []
    jahrliste = 'Jahres' in liste or 'Jahresliste' in liste
    out.append(eintrag(c['land'], c.get('platz'), w1, wc,
                       c.get('jahresplatz') if jahrliste or c.get('jahresplatz') else None,
                       c.get('jahr') if c.get('jahresplatz') else None,
                       c.get('erstmals_platz_1'), c.get('hinweis')))
    for w in s.get('weitere_charts') or []:
        out.append(eintrag(w.get('land'), w.get('platz'), w.get('wochen_platz_1'),
                           w.get('wochen') if not (w.get('wochen_art') or '').startswith('Wochen auf Platz 1') else None,
                           w.get('jahresplatz'), w.get('jahr') if w.get('jahresplatz') else None,
                           w.get('erstmals_platz_1')))
        if (w.get('wochen_art') or '').startswith('Wochen auf Platz 1') and w.get('wochen'):
            out[-1]['w1'] = w['wochen']
    return out


def charts_neu(s):
    """80er, 90er, 2000er-2020er."""
    c = s['chart']
    w1 = c.get('wochen_platz_1') or c.get('wochen_platz1')
    ab = c.get('erstmals_platz_1') or c.get('nr1_ab')
    jc = c.get('jahrescharts') or []
    out = [eintrag(c['land'], c.get('platz'), w1, c.get('wochen'), None, None, ab, c.get('hinweis'))]
    for j in jc:
        if j.get('platz'):
            out.append(eintrag(c['land'], None, None, None, j.get('platz'), j.get('jahr')))
    for w in (c.get('auch') or []) + (c.get('weitere') or []):
        out.append(eintrag(w.get('land'), w.get('platz')))
    return out


def charts_mischen(alt, neu):
    """Eintraege vereinigen: gleicher Land+Art -> fehlende Felder fuellen."""
    def art(e):
        return (e['l'], 'jahr' if 'jp' in e and 'p' not in e else 'lauf', e.get('jj'))
    res = [dict(e) for e in alt]
    for e in neu:
        hit = None
        for r in res:
            if art(r) == art(e) or (r['l'] == e['l'] and 'p' in r and 'p' in e):
                hit = r
                break
        if hit is None:
            res.append(dict(e))
        else:
            for k, v in e.items():
                if k not in hit:
                    hit[k] = v
    # Jahresplatz-Eintraege, die schon in einem Laufeintrag stehen, nicht doppeln
    final = []
    for e in res:
        if 'p' not in e and 'jp' in e:
            if any(r is not e and r['l'] == e['l'] and r.get('jp') == e['jp'] and r.get('jj') == e.get('jj') for r in res if 'p' in r):
                continue
        final.append(e)
    return final


# ---------- Ein Lied normalisieren ----------
def vorlage_text(s):
    v = s.get('vorlage')
    if isinstance(v, str):
        return text(v)
    if isinstance(v, dict):
        teile = []
        if v.get('interpret'):
            teile.append(v['interpret'])
        if v.get('titel') and norm(v['titel']) != norm(s['titel']):
            teile.append('„' + v['titel'] + '“')
        z = ' – '.join(teile)
        extra = [str(v['jahr'])] if v.get('jahr') else []
        if v.get('album'):
            extra.append('Album „' + v['album'] + '“')
        if extra:
            z += ' (' + ', '.join(extra) + ')'
        return text(z)
    o = s.get('original_aufnahme')
    if isinstance(o, dict):
        z = o.get('interpret') or ''
        if o.get('jahr'):
            z += ' (' + str(o['jahr']) + ')'
        if o.get('hinweis'):
            z += ', ' + o['hinweis']
        return text(z)
    return None


def kauf_leiter(kaufen):
    stufen = []
    erste = True
    for k in kaufen or []:
        if k.get('art') == 'compilation':
            st = 3
        elif erste:
            st = 1
        else:
            st = 2
        erste = False
        if not k.get('link'):
            continue
        stufen.append({'s': st, 'u': such_url(k['link']), 'h': kauf_text(k.get('hinweis'))})
    # Sicherheit: Original immer zuerst, Compilation immer zuletzt
    stufen.sort(key=lambda x: x['s'])
    return stufen


def lied(s, datei):
    charts = charts_alt(s) if datei in ('charts-1960er-1970er.json', 'charts-andere.json') else charts_neu(s)
    e = s.get('erstveroeffentlichung') or {}
    alb = s.get('original_album') or None
    v = s.get('video') or {}
    such = such_url(v.get('suchlink') or ('https://www.youtube.com/results?search_query=' +
                                          urllib.parse.quote((s['interpret'] + ' ' + s['titel']).strip(), safe='')))
    notizen = [text(x) for x in (s.get('album_hinweis'), s.get('hinweis'), e.get('hinweis')) if x]
    d = {
        't': s['titel'], 'a': s['interpret'], 'j': s['jahr'], 'jj': [s['jahr']],
        'c': charts,
        'e': {k2: v2 for k2, v2 in (('a', e.get('art')), ('t', e.get('titel')), ('j', e.get('jahr')),
                                   ('lb', e.get('label')), ('d', e.get('datum')), ('bs', e.get('b_seite'))) if v2},
        'k': kauf_leiter(s.get('kaufen')),
        'v': {'o': v.get('offiziell_url') or None, 's': such},
        'hg': text(s.get('hintergrund')),
        'q': [quelle_url(q) for q in (s.get('quellen') or []) if isinstance(q, str) and q.startswith('http')],
        'si': 'g' if s.get('sicherheit') == 'geprüft' else 'w',
    }
    if re.search(r'(?i)\b(remix|re-edit|mix|edit)\b', s['titel']):
        et = e.get('titel')
        for k in d['k']:
            h = k.get('h') or ''
            if k['s'] == 3 and '(keine Neuaufnahme, kein Remix)' in h:
                k['h'] = h.replace('(keine Neuaufnahme, kein Remix)', '(genau die Hit-Fassung „%s“, keine Neuaufnahme)' % s['titel'])
            elif k['s'] == 2 and et and norm(et) != norm(s['titel']):
                k['h'] = re.sub(r'^Urfassung als Single \(([^)]*)\)\.\s*Im Shop die Single des Hit-Interpreten aus dem Erscheinungsjahr wählen, keine Sampler\.',
                                lambda m: 'Urfassung „%s“ als Single (%s) – nicht die Hit-Fassung, sie klingt anders.' % (et, m.group(1)), h)
    if alb and alb.get('titel'):
        d['alb'] = {'t': alb['titel']}
        if alb.get('jahr'):
            d['alb']['j'] = alb['jahr']
    vt = vorlage_text(s)
    if vt:
        d['vo'] = vt
    aus = s.get('auswahl') or ('Ergänzung (UK/US Nr. 1)' if s.get('ergaenzung') else None)
    if aus:
        d['aus'] = text(aus)
    if notizen:
        d['nt'] = [n for n in notizen if n]
    if s.get('nicht_belegt'):
        d['nb'] = s['nicht_belegt']
    return d


def mischen(a, b):
    """b (spaetere Quelle) in a (Vorrang) einarbeiten."""
    a['jj'] = sorted(set(a['jj']) | set(b['jj']))
    a['c'] = charts_mischen(a['c'], b['c'])
    if not a['v'].get('o') and b['v'].get('o'):
        a['v']['o'] = b['v']['o']
    if not any(k['s'] == 3 for k in a['k']):
        a['k'] += [k for k in b['k'] if k['s'] == 3 and k['u'] not in {x['u'] for x in a['k']}]
    # Eine Hit-Sammlung aus der Nebenquelle wird nie zum „Ursprünglichen Album“
    ohne_album = bool(b.get('alb') and re.search(r'(?i)\b(hits|best|greatest|collection|vol\.?|sammlung|anthology|essential|gold|singles)\b', b['alb']['t']))
    schon = {k['u'] for k in a['k'] if k['s'] == 3}  # was die Hauptquelle als Sammlung führt, wird nicht Stufe 2
    if not any(k['s'] == 2 for k in a['k']) and not ohne_album:
        zwei = [k for k in b['k'] if k['s'] == 2 and k['u'] not in schon]
        a['k'] = [k for k in a['k'] if k['s'] == 1] + zwei + [k for k in a['k'] if k['s'] == 3]
    for f in ('vo', 'alb', 'hg'):
        if f == 'alb' and ohne_album:
            continue
        if f not in a and f in b:
            a[f] = b[f]
    if b.get('aus') and b['aus'] != a.get('aus') and b['aus'] not in (a.get('aus') or ''):
        a['aus'] = (a['aus'] + ' · ' + b['aus']) if a.get('aus') else b['aus']
    for q in b['q']:
        if q not in a['q']:
            a['q'].append(q)
    if a['si'] == 'w' and b['si'] == 'g' and a['e'].get('j') == b['e'].get('j'):
        a['si'] = 'g'
    return a


def jahrzehnt(j):
    return j // 10 * 10


def bester_platz(d):
    ps = [e['p'] for e in d['c'] if e.get('p')]
    return min(ps) if ps else None


def main():
    alle = {}
    reihen = []
    roh = 0
    for f in DATEIEN:
        L = json.load(open(os.path.join(QUELLE, f), encoding='utf-8'))['lieder']
        for s in L:
            roh += 1
            key = schluessel(s['titel'], s['interpret'])
            d = lied(s, f)
            if key in alle:
                mischen(alle[key], d)
            else:
                d['id'] = neue_id(key)
                alle[key] = d
                reihen.append(key)
    ids = {}
    for key in reihen:
        d = alle[key]
        assert d['id'] not in ids, ('ID-Kollision', key, ids.get(d['id']))
        ids[d['id']] = key
        d['j'] = min(d['jj'])
        d['cov'] = 1 if d.get('vo') else 0
        laender = []
        for e in d['c']:
            if e['l'] and e['l'] not in laender:
                laender.append(e['l'])
        d['ld'] = laender
        d['bp'] = bester_platz(d)

    import bau_extra  # Hit-Archiv 2: Interpreten/Stile an die Lieder hängen
    bau_extra.vorbereiten(alle, reihen)

    os.makedirs(ZIEL, exist_ok=True)
    meta = {'stand': 'Nov 2026', 'gesamt': len(reihen), 'roh': roh, 'jahrzehnte': {}}
    jz_listen = {}
    for key in reihen:
        d = alle[key]
        for jz in sorted({jahrzehnt(j) for j in d['jj']}):
            jz_listen.setdefault(jz, []).append(d)

    def sortkey(d, jz):
        jahr = min(j for j in d['jj'] if jahrzehnt(j) == jz)
        nr1 = next((e.get('ab') for e in d['c'] if e.get('ab')), None)
        return (jahr, 0 if d['bp'] == 1 else 1, nr1 or '9999', d['bp'] or 999, d['t'].lower())

    for jz in sorted(jz_listen):
        L = sorted(jz_listen[jz], key=lambda d: sortkey(d, jz))
        out = []
        for d in L:
            x = {k: v for k, v in d.items() if k not in ('bp',)}
            out.append(x)
        pfad = os.path.join(ZIEL, '%d.json' % jz)
        with open(pfad, 'w', encoding='utf-8') as fh:
            json.dump({'jz': jz, 'stand': 'Nov 2026', 'lieder': out}, fh, ensure_ascii=False, separators=(',', ':'))
        jahre = sorted({j for d in L for j in d['jj'] if jahrzehnt(j) == jz})
        laender = sorted({l for d in L for l in d['ld']})
        meta['jahrzehnte'][str(jz)] = {
            'n': len(L), 'jahre': jahre, 'laender': laender,
            'nr1': sum(1 for d in L if d['bp'] == 1),
            'gepr': sum(1 for d in L if d['si'] == 'g'),
            'bytes': os.path.getsize(pfad),
        }

    # Suchindex: [id, titel, interpret, jahr, [jahrzehnte], laender, bester platz, cover]
    idx = []
    for key in reihen:
        d = alle[key]
        jzs = sorted({jahrzehnt(j) for j in d['jj']})
        idx.append([d['id'], d['t'], d['a'], d['j'], jzs, ','.join(d['ld']), d['bp'] or 0, d['cov']])
    with open(os.path.join(ZIEL, 'suche.json'), 'w', encoding='utf-8') as fh:
        json.dump(idx, fh, ensure_ascii=False, separators=(',', ':'))
    meta['suche_bytes'] = os.path.getsize(os.path.join(ZIEL, 'suche.json'))
    with open(os.path.join(ZIEL, 'meta.json'), 'w', encoding='utf-8') as fh:
        json.dump(meta, fh, ensure_ascii=False, separators=(',', ':'))
    extra = bau_extra.schreiben(alle, reihen)
    meta['extra'] = {k: v for k, v in extra.items() if isinstance(v, int)}
    with open(os.path.join(ZIEL, 'meta.json'), 'w', encoding='utf-8') as fh:
        json.dump(meta, fh, ensure_ascii=False, separators=(',', ':'))
    print(json.dumps(meta, ensure_ascii=False, indent=1))
    if extra.get('jahres_nr1_abweichungen'):
        print('Jahres-Nr.1 Abweichungen Archiv/Wochen-Datei:', extra['jahres_nr1_abweichungen'])


if __name__ == '__main__':
    main()
