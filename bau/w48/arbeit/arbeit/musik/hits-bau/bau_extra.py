#!/usr/bin/env python3
"""Hit-Archiv 2: Erweiterungen (Wochen-Kalender, Jahrbuch, Künstler-Steckbriefe,
Stil-Stammbaum, Chartgeschichte). Wird von bau.py aufgerufen:

  vorbereiten(alle, reihen)  -> setzt je Lied 'ki' (Interpreten) und 'st' (Stile)
  schreiben(alle, reihen)    -> schreibt hits/daten/nr1-<jz>.json, jahre.json,
                                register.json, kuenstler-<n>.json, stile.json, geschichte.json

Alles wird erst bei Bedarf von der App geladen. Nur Nummer eins je Ausgabe,
keine Wochenlisten, keine Songtexte.
"""
import datetime as dt
import json, os, re
from zoneinfo import ZoneInfo

import bau

Q = bau.QUELLE
Z = bau.ZIEL
BERLIN = ZoneInfo('Europe/Berlin')
ARCHIV_AB = '1977-01-03'  # ab hier ist das Adressformat des offiziellen Wochenarchivs belegt

EXTRA_MARKE = [
    (r'Wikipedia \(de\)', 'deutsche Quelle'),
    (r'Wikipedia \(en\)', 'englische Quelle'),
    (r'de-Wiki-Diskografie', 'deutsche Diskografie (Quelle)'),
    (r'de-Wiki-Liste', 'deutsche Liste (Quelle)'),
    (r'en-Wiki-Liedartikel', 'englischer Liedartikel (Quelle)'),
    (r'de-Wiki\b', 'deutsche Quelle'),
    (r'en-Wiki\b', 'englische Quelle'),
    (r'en-Infobox', 'englische Quelle (Infobox)'),
    (r'de-Infobox', 'deutsche Quelle (Infobox)'),
    (r'\b(der|die|den|des) Billboard[ -]Hot[ -]100\b', r'\1 US-Charts'),
    (r'Billboard[ -]Hot[ -]100', 'US-Charts'),
    (r'Billboard-Charts', 'US-Charts'),
    (r'\bBillboard\b', 'US-Charts'),
    (r'mit Hilfe von MTV', 'mit Hilfe des Musikfernsehens'),
    (r'\bMTV\b', 'Musikfernsehen'),
    (r'YouTube', 'Videoplattform'),
]


def t(s):
    """Text für die Oberfläche: Markennamen ersetzen, Leerraum glätten."""
    s = bau.text(s)
    if not s:
        return None
    for pat, neu in EXTRA_MARKE:
        s = re.sub(pat, neu, s)
    return s


def lade(name):
    with open(os.path.join(Q, name), encoding='utf-8') as fh:
        return json.load(fh)


def schreibe(name, obj):
    pfad = os.path.join(Z, name)
    with open(pfad, 'w', encoding='utf-8') as fh:
        json.dump(obj, fh, ensure_ascii=False, separators=(',', ':'))
    return os.path.getsize(pfad)


def slug(name):
    s = bau.norm(name)
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    return s or 'x'


# ---------------------------------------------------------------- Zuordnung Quelle -> App
class Zuordnung:
    def __init__(self, alle):
        self.alle = alle                      # key -> Lied (App)
        self.quell = {}                       # (datei, id) -> key
        self.nr80 = {}                        # nr in charts-1980er -> key
        self.titel_key = {}                   # norm(titel) -> [key]
        for f in bau.DATEIEN:
            for s in lade(f)['lieder']:
                k = bau.schluessel(s['titel'], s['interpret'])
                if s.get('id'):
                    self.quell[(f, s['id'])] = k
                if f == 'charts-1980er.json' and s.get('nr') is not None:
                    self.nr80[int(s['nr'])] = k
        for k in alle:
            self.titel_key.setdefault(k.split('|')[0], []).append(k)

    def app_id(self, key):
        d = self.alle.get(key)
        return d['id'] if d else None

    def per_quelle(self, datei, qid, titel=None, interpret=None):
        k = None
        if qid:
            m = re.match(r'^(?:charts-1980er\.json#|80er-)(\d+)$', str(qid))
            if m:
                k = self.nr80.get(int(m.group(1)))
            elif datei:
                k = self.quell.get((datei, qid))
            else:
                for f in bau.DATEIEN:
                    kk = self.quell.get((f, qid))
                    if kk and (not titel or kk.split('|')[0] == bau.schluessel(titel, 'x').split('|')[0]):
                        k = kk
                        break
        if (not k or k not in self.alle) and titel and interpret:
            k = bau.schluessel(titel, interpret)
        return k if k in self.alle else None

    def per_titel(self, titel, interpret):
        k = bau.schluessel(titel, interpret)
        if k in self.alle:
            return k
        # gleicher Titel, Interpret beginnt gleich (z. B. „Anton feat. DJ Ötzi“ / „Anton aus Tirol“)
        tk = k.split('|')[0]
        kand = self.titel_key.get(tk) or []
        a = k.split('|')[1]
        for kk in kand:
            b = kk.split('|')[1]
            if a and b and (a.startswith(b) or b.startswith(a)):
                return kk
        return None


# ---------------------------------------------------------------- Stile
SPUREN = [  # Reihenfolge = Zeilen im Stammbaum (oben nach unten)
    ('jazz', 'Blues, Jazz & Gospel', '#e9b44c'),
    ('folk', 'Country, Folk & Songwriter', '#9bd36b'),
    ('rock', 'Rock', '#ff7a3d'),
    ('soul', 'Soul, Funk & R&B', '#c792ff'),
    ('pop', 'Pop & Schlager', '#ff6fae'),
    ('dance', 'Disco & Elektronik', '#3fd5f0'),
    ('hiphop', 'Hip-Hop', '#c6ff3d'),
    ('welt', 'Karibik, Latin & Afrika', '#2fd39a'),
]
SPUR = {
    'jazz': 'ragtime blues jazz gospel swing chicago_blues bossa_nova',
    'folk': 'country folk singer_songwriter folk_rock skiffle',
    'rock': ('rock_and_roll rockabilly beat surf blues_rock garage_rock psychedelic progressive_rock hard_rock '
             'krautrock deutschrock heavy_metal soft_rock glam_rock punk new_wave post_punk gothic_rock '
             'neue_deutsche_welle alternative_rock grunge britpop nu_metal pop_punk neue_deutsche_haerte'),
    'soul': 'rhythm_and_blues doo_wop soul motown funk philly_soul r_n_b neo_soul retro_soul',
    'pop': 'schlager crooner easy_listening bubblegum teen_pop dance_pop partyschlager k_pop deutschpop',
    'dance': ('disco eurodisco italo_disco hi_nrg synthpop darkwave ebm electro house techno deep_house acid_house '
              'eurodance rave trance drum_and_bass big_beat french_house uk_garage electroclash dubstep synthwave '
              'electropop edm tropical_house hyperpop ambient industrial techno_rap'),
    'hiphop': 'hip_hop gangsta_rap deutschrap trip_hop grime strassenrap trap',
    'welt': 'ska rocksteady reggae dub two_tone dancehall reggaeton latin_pop afrobeat afrobeats amapiano',
}
STIL_ALIAS = {  # Stil-Angaben aus den Steckbriefen -> Stil-id
    'r&b': 'r_n_b', 'contemporary r&b': 'r_n_b', 'synthiepop': 'synthpop', 'synth-pop': 'synthpop',
    'folk': 'folk', 'folk-pop': 'folk', 'deutscher hip-hop': 'deutschrap', 'deutschrap': 'deutschrap',
    'edm': 'edm', 'indie-rock': 'alternative_rock', 'indie rock': 'alternative_rock', 'alternative rock': 'alternative_rock',
    'elektropop': 'electropop', 'electropop': 'electropop', 'latin pop': 'latin_pop', 'latin-pop': 'latin_pop',
    'bluesrock': 'blues_rock', 'blues-rock': 'blues_rock', 'electro': 'electro', 'punkrock': 'punk', 'punk rock': 'punk',
    'psychedelic rock': 'psychedelic', 'psychedelic pop': 'psychedelic', 'southern hip-hop': 'hip_hop',
    'east-coast-hip-hop': 'hip_hop', 'west-coast-hip-hop': 'hip_hop', 'alternative hip-hop': 'hip_hop', 'hip-hop': 'hip_hop',
    'rap': 'hip_hop', 'gangsta-rap': 'gangsta_rap', 'trap': 'trap', 'eurodance': 'eurodance', 'disco': 'disco',
    'soul': 'soul', 'funk': 'funk', 'house': 'house', 'techno': 'techno', 'trance': 'trance', 'schlager': 'schlager',
    'country': 'country', 'country-pop': 'country', 'country-rock': 'country', 'reggae': 'reggae', 'ska': 'ska',
    'dancehall': 'dancehall', 'reggaeton': 'reggaeton', 'grunge': 'grunge', 'britpop': 'britpop', 'heavy metal': 'heavy_metal',
    'hard rock': 'hard_rock', 'hardrock': 'hard_rock', 'glam rock': 'glam_rock', 'glam-rock': 'glam_rock',
    'progressive rock': 'progressive_rock', 'new wave': 'new_wave', 'post-punk': 'post_punk', 'gothic rock': 'gothic_rock',
    'neue deutsche welle': 'neue_deutsche_welle', 'neue deutsche härte': 'neue_deutsche_haerte', 'krautrock': 'krautrock',
    'deutschrock': 'deutschrock', 'soft rock': 'soft_rock', 'rock ’n’ roll': 'rock_and_roll', "rock 'n' roll": 'rock_and_roll',
    'rock and roll': 'rock_and_roll', 'rock’n’roll': 'rock_and_roll', 'rockabilly': 'rockabilly', 'doo-wop': 'doo_wop',
    'motown': 'motown', 'gospel': 'gospel', 'blues': 'blues', 'jazz': 'jazz', 'swing': 'swing', 'beat': 'beat',
    'merseybeat': 'beat', 'surf': 'surf', 'surf rock': 'surf', 'garage rock': 'garage_rock', 'folk-rock': 'folk_rock',
    'folk rock': 'folk_rock', 'bubblegum': 'bubblegum', 'bubblegum-pop': 'bubblegum', 'teen-pop': 'teen_pop', 'teen pop': 'teen_pop',
    'dance-pop': 'dance_pop', 'dance pop': 'dance_pop', 'k-pop': 'k_pop', 'deutschpop': 'deutschpop', 'singer-songwriter': 'singer_songwriter',
    'easy listening': 'easy_listening', 'italo disco': 'italo_disco', 'italo-disco': 'italo_disco', 'eurodisco': 'eurodisco',
    'euro-disco': 'eurodisco', 'hi-nrg': 'hi_nrg', 'synthwave': 'synthwave', 'ambient': 'ambient', 'new age': 'ambient',
    'industrial': 'industrial', 'ebm': 'ebm', 'electronic body music': 'ebm', 'deep house': 'deep_house', 'acid house': 'acid_house',
    'drum and bass': 'drum_and_bass', 'jungle': 'drum_and_bass', 'big beat': 'big_beat', 'french house': 'french_house',
    'uk garage': 'uk_garage', 'dubstep': 'dubstep', 'tropical house': 'tropical_house', 'hyperpop': 'hyperpop', 'grime': 'grime',
    'trip-hop': 'trip_hop', 'trip hop': 'trip_hop', 'neo-soul': 'neo_soul', 'neo soul': 'neo_soul', 'retro-soul': 'retro_soul',
    'afrobeats': 'afrobeats', 'afrobeat': 'afrobeat', 'amapiano': 'amapiano', 'philly soul': 'philly_soul',
    'philadelphia soul': 'philly_soul', 'nu metal': 'nu_metal', 'nu-metal': 'nu_metal', 'pop-punk': 'pop_punk', 'pop punk': 'pop_punk',
    'rhythm and blues': 'rhythm_and_blues', 'bossa nova': 'bossa_nova', 'dub': 'dub', 'rocksteady': 'rocksteady',
    'electroclash': 'electroclash', 'darkwave': 'darkwave', 'dark wave': 'darkwave', 'crooner': 'crooner', 'ragtime': 'ragtime',
    'skiffle': 'skiffle', 'partyschlager': 'partyschlager', 'discofox': 'partyschlager', 'rave': 'rave', 'breakbeat': 'rave',
    'straßenrap': 'strassenrap', 'gangsta rap': 'gangsta_rap', 'mumble rap': 'trap', 'techno-rap': 'techno_rap',
}


def stil_namen(s):
    """Alle Schreibweisen eines Stils (Name, Teile vor/nach „und“, Klammern)."""
    n = s['name']
    teile = {n}
    ohne = re.sub(r'\s*\(.*?\)', '', n)
    teile.add(ohne)
    for x in re.split(r'\s+und\s+|\s*/\s*', ohne):
        teile.add(x)
    for x in re.findall(r'\((.*?)\)', n):
        teile.add(x)
    return {bau.norm(x).strip() for x in teile if x.strip()}


# ---------------------------------------------------------------- Interpreten
def lade_kuenstler():
    """Drei Steckbrief-Dateien in eine Form bringen."""
    out = []
    for a in lade('kuenstler-bis-1979.json')['kuenstler']:
        out.append(('alt', a))
    for name in ('kuenstler-1980-1999.json', 'kuenstler-ab-2000.json'):
        for a in lade(name)['interpreten']:
            out.append(('neu', a))
    return out


def vorher_zeilen(art, a):
    v = a.get('vorher') or {}
    z = []
    if art == 'alt':
        if v.get('fruehere_namen'):
            z.append('Frühere Namen: ' + ', '.join(v['fruehere_namen']) + '.')
        if v.get('andere_namen'):
            z.append('Auch bekannt als: ' + ', '.join(v['andere_namen']) + '.')
        ev = v.get('erste_veroeffentlichung')
        if isinstance(ev, dict) and ev.get('titel'):
            z.append('Früheste Single in der Diskografie: „%s“%s.' % (ev['titel'], ' (%s)' % ev['jahr'] if ev.get('jahr') else ''))
        if v.get('jahre_bis_erster_hit') not in (None, 0) and (a.get('aktiv_seit') or a.get('aktiv_spaetestens')):
            n = v['jahre_bis_erster_hit']
            z.append('Vom Karrierebeginn bis zum ersten deutschen Hit: %d %s.' % (n, 'Jahr' if n == 1 else 'Jahre'))
    else:
        if v.get('frueherer_name'):
            z.append('Früherer Name: ' + v['frueherer_name'] + '.')
        if v.get('erste_veroeffentlichung'):
            z.append('Erste Veröffentlichung: ' + v['erste_veroeffentlichung'].rstrip('.') + '.')
        if v.get('notiz'):
            z.append(v['notiz'])
        if a.get('schon_vor_1980_erfolgreich'):
            z.append('Schon vor 1980 erfolgreich – der erste Hit im Archiv ist nicht der Karrierebeginn.')
        if a.get('schon_vor_2000_erfolgreich'):
            z.append('Schon vor 2000 erfolgreich – der erste Hit im Archiv ist nicht der Karrierebeginn.')
    for x in v.get('frueher_in_charts') or []:
        z.append('Schon vorher in den deutschen Charts: ' + x.rstrip('.') + '.')
    return [t(x) for x in z if x]


def vorher_antwort(art, a, erstes_jahr):
    v = a.get('vorher') or {}
    vor = bool(v.get('schon_vorher_aktiv')) or bool(a.get('schon_vor_1980_erfolgreich')) or bool(a.get('schon_vor_2000_erfolgreich'))
    seit = a.get('aktiv_seit') or a.get('aktiv_spaetestens')
    if vor:
        if seit and erstes_jahr and seit < erstes_jahr:
            return 'Ja – aktiv seit %d, %d %s vor dem ersten Hit.' % (seit, erstes_jahr - seit, 'Jahr' if erstes_jahr - seit == 1 else 'Jahre')
        return 'Ja – schon vor dem ersten Hit aktiv.'
    if seit and erstes_jahr and seit >= erstes_jahr - 1:
        return 'Nein – der Erfolg kam gleich zu Beginn.'
    return 'Nicht belegt.'


def kuenstler_bauen(Zu, stil_index):
    roh = lade_kuenstler()
    nach_name = {}
    liste = []
    benutzt = set()
    for art, a in roh:
        nn = bau.norm(a['name'])
        # Hits -> App-Schlüssel
        keys = []
        for h in a.get('hits_im_archiv') or []:
            if art == 'alt':
                k = Zu.per_quelle(None, h.get('id'), h.get('titel'), h.get('als') or a['name'])
            else:
                k = Zu.per_titel(h['titel'], h.get('credit') or a['name'])
            if k and k not in keys:
                keys.append(k)
        if nn in nach_name:  # doppelt (zwei Dateien): Hits zusammenlegen
            alt = nach_name[nn]
            for k in keys:
                if k not in alt['_keys']:
                    alt['_keys'].append(k)
            continue
        kid = a.get('id') or slug(a['name'])
        basis, i = kid, 2
        while kid in benutzt:
            kid = '%s-%d' % (basis, i)
            i += 1
        benutzt.add(kid)
        eh = a.get('erster_hit_de') or {}
        stile = []
        for s in a.get('stil') or []:
            sid = stil_index.get(bau.norm(s).strip()) or STIL_ALIAS.get(s.lower().strip())
            stile.append([s, sid] if sid else [s])
        v = a.get('video') or {}
        r = {
            'id': kid, 'n': a['name'], 'art': a.get('art'),
            '_art': art, '_roh': a, '_keys': keys,
            'hk': t(a.get('herkunft')),
            'geb': a.get('geboren'), 'gest': a.get('gestorben'),
            'as': a.get('aktiv_seit') or None,
            'asx': 1 if (a.get('aktiv_seit_geschaetzt') or (not a.get('aktiv_seit') and a.get('aktiv_spaetestens'))) else 0,
            'db': t(a.get('durchbruch')),
            'st': stile,
            'v': {k2: v2 for k2, v2 in (('o', v.get('offiziell_url')), ('s', bau.such_url(v.get('suchlink'))), ('zt', v.get('zu_titel'))) if v2},
            'q': [bau.quelle_url(q) for q in (a.get('quellen') or []) if isinstance(q, str) and q.startswith('https://')],
            'si': 'g' if a.get('sicherheit') == 'geprüft' else 'w',
        }
        if not r['as'] and a.get('aktiv_spaetestens'):
            r['as'] = a['aktiv_spaetestens']
        if eh.get('titel'):
            e = {'t': eh['titel'], 'j': eh.get('jahr')}
            if eh.get('hoechster_platz'):
                e['p'] = eh['hoechster_platz']
            d1 = eh.get('datum_einstieg')
            if d1:
                e['d'] = d1
            if eh.get('datum_platz_1') or eh.get('erstmals_platz_1'):
                e['d1'] = eh.get('datum_platz_1') or eh.get('erstmals_platz_1')
            if eh.get('jahr_art'):
                e['ja'] = t(eh['jahr_art'])
            if eh.get('beleg'):
                e['b'] = t(eh['beleg'])
            if eh.get('hinweis'):
                e['h'] = t(eh['hinweis'])
            if eh.get('unsicher') or eh.get('in_de_charts_belegt') is False:
                e['u'] = 1
            r['eh'] = e
        if a.get('nicht_belegt'):
            r['nb'] = [t(x) for x in a['nicht_belegt']]
        if a.get('hinweis'):
            r['hw'] = t(a['hinweis'])
        if a.get('art_genauer'):
            r['artg'] = t(a['art_genauer'])
        nach_name[nn] = r
        liste.append(r)
    # Abschluss: Hits sortieren, erstes Jahr, Vorher-Antwort
    for r in liste:
        hs = []
        for k in r['_keys']:
            d = Zu.alle[k]
            hs.append([d['id'], d['t'], d['j']])
        hs.sort(key=lambda x: (x[2], x[1].lower()))
        r['h'] = hs
        jahre = [x[2] for x in hs]
        ej = (r.get('eh') or {}).get('j')
        r['j1'] = ej or (min(jahre) if jahre else None)
        r['j1q'] = 'de' if ej else 'archiv'
        r['vh'] = vorher_zeilen(r['_art'], r['_roh'])
        r['va'] = vorher_antwort(r['_art'], r['_roh'], r['j1'])
    return liste


# ---------------------------------------------------------------- Nummer-eins-Wochen
def tag(s):
    return dt.date.fromisoformat(s)


def sommerzeit(datum):
    """True, wenn um 0:00 Uhr deutscher Zeit Sommerzeit galt (UTC+2)."""
    x = dt.datetime(datum.year, datum.month, datum.day, 0, 0, tzinfo=BERLIN)
    return x.utcoffset() == dt.timedelta(hours=2)


def wochen_bauen(Zu, kmap):
    a = lade('nr1-wochen-1950-1979.json')
    b = lade('nr1-wochen-1980-1999.json')
    c = lade('nr1-wochen-2000-2026.json')
    de = []
    for w in a['de']:
        de.append({'ab': w['woche_ab'], 'bis': w['bis'], 'r': {'monatlich': 'm', 'halbmonatlich': 'h'}.get(w['rhythmus'], 'w'),
                   't': w['titel'], 'a': w['interpret'], 'neu': bool(w.get('erste_woche_auf_1')),
                   'h': w.get('hinweis'), 'liste': w.get('liste'), 'ff': w.get('weitere_fassungen'), 'q': w.get('quelle')})
    for src in (b, c):
        for w in src['wochen']:
            de.append({'ab': w['woche_ab'], 'bis': None, 'r': 'w', 't': w['titel'], 'a': w['interpret'],
                       'neu': bool(w.get('erste_woche_auf_1')), 'wd': bool(w.get('wieder_auf_1')),
                       'kna': bool(w.get('keine_neue_ausgabe')), 'u': bool(w.get('unsicher')),
                       'h': w.get('hinweis'), 'qw': w.get('quelle_woche'), 'q': w.get('quelle'),
                       'liste': 'Media Control' if w['woche_ab'] < '2003' else 'GfK'})  # ab 2003 mit der GfK (2003 Gemeinschaftsfirma, seit 2014 GfK Entertainment)
    de.sort(key=lambda x: x['ab'])
    for i, w in enumerate(de):
        if not w['bis']:
            if i + 1 < len(de):
                w['bis'] = (tag(de[i + 1]['ab']) - dt.timedelta(days=1)).isoformat()
            else:
                w['bis'] = (tag(w['ab']) + dt.timedelta(days=6)).isoformat()
    luecken = [[l['von'], l['bis'], t(l['grund'])] for l in a['de_luecken']]

    def us_uk(lst):
        out = []
        for i, w in enumerate(lst):
            bis = (tag(lst[i + 1]['woche_ab']) - dt.timedelta(days=1)).isoformat() if i + 1 < len(lst) else (tag(w['woche_ab']) + dt.timedelta(days=6)).isoformat()
            h = w.get('hinweis')
            if w.get('geteilt_mit'):
                g = w['geteilt_mit']
                if isinstance(g, dict):
                    g = '„%s“ (%s)' % (g.get('titel'), g.get('interpret'))
                elif isinstance(g, list):
                    g = ', '.join('„%s“ (%s)' % (x.get('titel'), x.get('interpret')) if isinstance(x, dict) else str(x) for x in g)
                h = ((h + ' ') if h else '') + 'Gleichstand auf Platz 1 mit ' + str(g) + '.'
            out.append({'ab': w['woche_ab'], 'bis': bis, 'r': 'w', 't': re.sub(r'\s*[†‡]+$', '', w['titel']), 'a': w['interpret'],
                        'neu': w.get('erste_woche_auf_1'), 'h': h, 'liste': re.sub(r'^Billboard ', '', w.get('liste') or ''), 'q': w.get('quelle')})
        return out
    us = us_uk(a['us'])
    uk = us_uk(a['uk'])
    # Serien (Woche n von L) und Gesamtzahl je Lied
    for lst in (de, us, uk):
        i = 0
        while i < len(lst):
            j = i
            ki = bau.schluessel(lst[i]['t'], lst[i]['a'])
            # aufeinanderfolgende Ausgaben mit demselben Lied = eine Serie (die Lücke Dez. 1960 unterbricht nicht)
            while j + 1 < len(lst) and bau.schluessel(lst[j + 1]['t'], lst[j + 1]['a']) == ki:
                j += 1
            for n, x in enumerate(lst[i:j + 1]):
                x['n'] = n + 1
                x['L'] = j - i + 1
            i = j + 1
        gesamt = {}
        erst = {}
        rhy = {}  # Ausgaben je Rhythmus (m/h/w) – für Lieder über eine Umstellung hinweg (z. B. 1970/71)
        for x in lst:
            k = bau.schluessel(x['t'], x['a'])
            gesamt[k] = gesamt.get(k, 0) + 1
            erst.setdefault(k, x['ab'])
            rhy.setdefault(k, {}).setdefault(x['r'], 0)
            rhy[k][x['r']] += 1
            x['_k'] = k
        RN = {'m': ('Monats', 'liste', 'listen'), 'h': ('Halbmonats', 'liste', 'listen'), 'w': ('Wochen', 'liste', 'listen')}
        for i, x in enumerate(lst):
            x['G'] = gesamt[x['_k']]
            rr = rhy[x['_k']]
            if len(rr) > 1:
                teile = [(str(rr[r]) + ' ' + RN[r][0] + (RN[r][1] if rr[r] == 1 else RN[r][2])) for r in ('m', 'h', 'w') if r in rr]
                x['gm'] = ' und '.join([', '.join(teile[:-1]), teile[-1]]) if len(teile) > 1 else teile[0]
            x['E'] = erst[x['_k']]
            if x['neu'] is None:
                x['neu'] = (x['E'] == x['ab'])
            if not x['neu'] and not x.get('wd') and (i == 0 or lst[i - 1]['_k'] != x['_k']) and x['E'] != x['ab']:
                x['wd'] = True
    jn = {}
    for src in (b, c):
        for j in src['jahre']:
            if j.get('jahres_nr1'):
                jn[j['jahr']] = (j['jahres_nr1']['titel'], j['jahres_nr1']['interpret'])
    return de, us, uk, luecken, jn, a['geschichte']


def lied_tabelle():
    tab, pos = [], {}

    def ref(x, Zu, kmap):
        k = x['_k']
        if k not in pos:
            ak = Zu.per_titel(x['t'], x['a'])
            eintrag = [x['t'], x['a']]
            if ak:
                d = Zu.alle[ak]
                k1 = next((kk for kk in d['k'] if kk['s'] == 1), (d['k'] or [None])[0])
                eintrag.append(d['id'])
                eintrag.append([k1['s'], k1['u']] if k1 else 0)
                eintrag.append(d['v'].get('o') or 0)
                eintrag.append(d.get('ki') or 0)
            pos[k] = len(tab)
            tab.append(eintrag)
        return pos[k]
    return tab, ref


def flags(x):
    f = 0
    if x.get('neu'):
        f |= 1
    if x.get('wd'):
        f |= 2
    if x.get('kna'):
        f |= 4
    if x.get('u'):
        f |= 8
    if x['ab'] >= ARCHIV_AB and x['r'] == 'w':
        f |= 16
        if sommerzeit(tag(x['ab'])):
            f |= 32
    return f


# ---------------------------------------------------------------- Hauptteile
def vorbereiten(alle, reihen):
    """Interpreten- und Stil-Verweise an die Lieder hängen (vor dem Schreiben der Jahrzehnte)."""
    global ZU, KUENSTLER, STILE, STIL_INDEX
    ZU = Zuordnung(alle)
    STILE = lade('stile.json')
    STIL_INDEX = {}
    for s in STILE['stile']:
        for n in stil_namen(s):
            STIL_INDEX.setdefault(n, s['id'])
    KUENSTLER = kuenstler_bauen(ZU, STIL_INDEX)
    for r in KUENSTLER:
        for k in r['_keys']:
            d = alle[k]
            d.setdefault('ki', [])
            if r['id'] not in [x[0] for x in d['ki']]:
                d['ki'].append([r['id'], r['n']])
    # Stile an Lieder
    for s in STILE['stile']:
        for h in s['wegbereiter'] + s['typische_hits']:
            k = ZU.per_quelle(h.get('chart_datei'), h.get('chart_id'), h['lied'], h['interpret']) if h.get('chart_id') else ZU.per_titel(h['lied'], h['interpret'])
            h['_app'] = alle[k]['id'] if k else None
            if k:
                d = alle[k]
                d.setdefault('st', [])
                if s['id'] not in [x[0] for x in d['st']]:
                    d['st'].append([s['id'], s['name']])


def schreiben(alle, reihen):
    ber = {}
    de, us, uk, luecken, jn_quelle, geschichte = wochen_bauen(ZU, None)
    # Jahres-Nummer-eins: 1980+ aus den Wochen-Dateien, sonst aus dem Archiv (Jahreswertung Platz 1)
    jn = {}
    for d in alle.values():
        for e in d['c']:
            if e.get('l') == 'DE' and e.get('jp') == 1 and e.get('jj'):
                jn.setdefault(e['jj'], (d['t'], d['a']))
    abw = []
    for j, ta in jn_quelle.items():
        if j in jn and bau.schluessel(*jn[j]) != bau.schluessel(*ta):
            abw.append((j, jn[j], ta))
        jn[j] = ta
    ber['jahres_nr1_abweichungen'] = abw

    # Lieder im Archiv je Jahr
    proj = {}
    for d in alle.values():
        for j in d['jj']:
            proj[j] = proj.get(j, 0) + 1
    # neue Interpreten je Jahr
    neu = {}
    for r in KUENSTLER:
        if r['j1']:
            titel = (r.get('eh') or {}).get('t') or (r['h'][0][1] if r['h'] else '')
            neu.setdefault(r['j1'], []).append([r['id'], r['n'], titel, 1 if r['j1q'] == 'de' else 0])
    for j in neu:
        neu[j].sort(key=lambda x: bau.norm(x[1]))
    gesch = {}
    for g in geschichte:
        if g.get('jahr'):
            gesch.setdefault(g['jahr'], []).append(t(g['satz']))

    jahre_index = {}
    for jz in range(1950, 2030, 10):
        tab, ref = lied_tabelle()

        QS = {}  # Quelle je Liste und Jahr (häufigste); Abweichungen stehen im Eintrag

        def q_standard(land, lst):
            z = {}
            for x in lst:
                if jz - 1 <= int(x['ab'][:4]) < jz + 10 and x.get('q'):
                    z.setdefault(x['ab'][:4], {}).setdefault(x['q'], 0)
                    z[x['ab'][:4]][x['q']] += 1
            QS[land] = {j: max(v.items(), key=lambda kv: kv[1])[0] for j, v in z.items()}

        def rec(x, mit_bis=False, land='de'):
            r = [x['ab'], ref(x, ZU, None), flags(x), x['n'], x['L'], x['G']]
            extra = {}
            if x['r'] != 'w' or mit_bis:
                extra['b'] = x['bis']
            if x['r'] != 'w':
                extra['r'] = x['r']
            if x.get('h'):
                extra['h'] = t(x['h'])
            if x.get('ff'):
                extra['ff'] = x['ff'] if isinstance(x['ff'], str) else ', '.join(
                    (f.get('interpret') if isinstance(f, dict) else str(f)) for f in x['ff'])
            if x['E'] != x['ab']:
                extra['e'] = x['E']
            if x.get('gm'):
                extra['gm'] = x['gm']
            if x.get('q') and QS.get(land, {}).get(x['ab'][:4]) != x['q']:
                extra['q'] = x['q']
            if extra:
                r.append(extra)
            return r

        def teil(lst, land):
            idx = [i for i, x in enumerate(lst) if jz <= int(x['ab'][:4]) < jz + 10]
            if not idx:
                return []
            q_standard(land, lst)
            out = []
            if idx[0] > 0:  # letzte Ausgabe davor (für die ersten Tage des Jahrzehnts)
                out.append(rec(lst[idx[0] - 1], True, land))
            for i in idx:
                out.append(rec(lst[i], i == idx[-1] or lst[i]['r'] != 'w', land))
            return out

        def listen(lst):
            out = []
            for i, x in enumerate(lst):
                if jz - 1 <= int(x['ab'][:4]) < jz + 10 and x.get('liste'):
                    if out and out[-1][0] == x['liste']:
                        out[-1][2] = x['bis']
                    else:
                        out.append([x['liste'], x['ab'], x['bis']])
            return out
        datei = {'jz': jz, 'l': tab, 'de': teil(de, 'de')}
        ls = {'de': listen(de)}
        if jz == 1950:
            datei['us'] = teil(us, 'us')
            datei['uk'] = teil(uk, 'uk')
            ls['us'] = listen(us)
            ls['uk'] = listen(uk)
        datei['lu'] = [l for l in luecken if jz <= int(l[0][:4]) < jz + 10]
        datei['ls'] = ls
        datei['qs'] = QS
        jahre = {}
        for j in range(jz, jz + 10):
            if j > 2026:
                break
            eintrag = {}
            if j in jn:
                tt, aa = jn[j]
                k = ZU.per_titel(tt, aa)
                eintrag['jn'] = [tt, aa, ZU.alle[k]['id'] if k else 0]
            if neu.get(j):
                eintrag['neu'] = neu[j]
            if proj.get(j):
                eintrag['n'] = proj[j]
            if gesch.get(j):
                eintrag['g'] = gesch[j]
            jahre[str(j)] = eintrag
            nr1 = [x for x in de if x['ab'][:4] == str(j) and x.get('neu')]
            wochen_im_jahr = [x for x in de if x['ab'][:4] == str(j)]
            jahre_index[j] = [eintrag.get('jn', [None, None])[0], eintrag.get('jn', [None, None])[1],
                              len(nr1), len(neu.get(j, [])), proj.get(j, 0), len(wochen_im_jahr)]
        datei['j'] = jahre
        ber['nr1-%d.json' % jz] = schreibe('nr1-%d.json' % jz, datei)
    ber['jahre.json'] = schreibe('jahre.json', {'j': {str(k): v for k, v in sorted(jahre_index.items())},
                                                'de_ab': de[0]['ab'], 'de_bis': de[-1]['bis'], 'us_ab': us[0]['ab'], 'uk_ab': uk[0]['ab']})

    # Künstler: Teile nach Namen, Register
    KS = sorted(KUENSTLER, key=lambda r: bau.norm(r['n']))
    teile = []
    groesse, aktuell = 0, []
    for r in KS:
        x = {k: v for k, v in r.items() if not k.startswith('_') and v not in (None, [], {}, '')}
        roh = len(json.dumps(x, ensure_ascii=False))
        if aktuell and groesse + roh > 60000:
            teile.append(aktuell)
            aktuell, groesse = [], 0
        aktuell.append(x)
        groesse += roh
        r['_teil'] = len(teile)
    if aktuell:
        teile.append(aktuell)
    for i, tl in enumerate(teile):
        ber['kuenstler-%d.json' % i] = schreibe('kuenstler-%d.json' % i, {'k': tl})
    art_kz = {'Solo': 's', 'Band': 'b', 'Projekt': 'p'}
    reg_k = [[r['id'], r['n'], r['j1'] or 0, r['_teil'], art_kz.get(r['art'], ''), len(r['h'])] for r in KS]
    reg_s = []
    for s in STILE['stile']:
        reg_s.append([s['id'], s['name'], s['entstanden']['jahr_von'], ' '.join(sorted(stil_namen(s)))])
    ber['register.json'] = schreibe('register.json', {'k': reg_k, 's': reg_s})

    # Stile für den Stammbaum
    spur_von = {}
    for sp, ids in SPUR.items():
        for i in ids.split():
            assert i not in spur_von, ('doppelt in SPUR', i)
            spur_von[i] = sp
    fehlt = [s['id'] for s in STILE['stile'] if s['id'] not in spur_von]
    assert not fehlt, ('Stil ohne Spur', fehlt)
    k_je_stil = {}
    for r in KS:
        for st in r['st']:
            if len(st) > 1:
                k_je_stil.setdefault(st[1], []).append([r['id'], r['n'], len(r['h'])])
    st_out = []
    for s in STILE['stile']:
        def lied(h):
            z = [h['lied'], h['interpret'], h['jahr']]
            if h.get('_app'):
                z.append(h['_app'])
            return z
        ks = sorted(k_je_stil.get(s['id'], []), key=lambda x: (-x[2], bau.norm(x[1])))
        x = {'id': s['id'], 'n': s['name'], 'j': s['entstanden']['jahr_von'], 'o': t(s['entstanden'].get('ort')),
             'sp': spur_von[s['id']], 'w': s['wurzeln'], 'e': s['weiterentwicklung'],
             'nw': t(s['was_neu_war']), 'te': [t(x) for x in s['technik']],
             'wb': [lied(h) for h in s['wegbereiter']], 'th': [lied(h) for h in s['typische_hits']],
             'q': [[t(q['titel']), q['url']] for q in s['quellen'] if q.get('url', '').startswith('https://')],
             'k': [[a, b] for a, b, _ in ks[:36]], 'kn': len(ks)}
        if s.get('hinweis'):
            x['h'] = t(s['hinweis'])
        st_out.append(x)
    ber['stile.json'] = schreibe('stile.json', {'spuren': SPUREN, 's': st_out})
    ber['geschichte.json'] = schreibe('geschichte.json', {
        'g': [[g.get('jahr'), t(g['satz']), g.get('quelle')] for g in geschichte]})
    ber['kuenstler'] = len(KUENSTLER)
    ber['kuenstler_teile'] = len(teile)
    ber['lieder_mit_ki'] = sum(1 for d in alle.values() if d.get('ki'))
    ber['lieder_mit_st'] = sum(1 for d in alle.values() if d.get('st'))
    return ber
