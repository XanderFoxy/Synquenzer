# Rohdaten daten/bohlen.json -> Normformat fanseite-1 (Dieter Bohlen, Modern Talking, Blue System, Produktionen, Auftritte)
# Große Listen als Blocktyp „katalog“ (Suche, Filter, Aufklappen, Karte); Kauf-/Video-/Songtext-Links baut kern.js aus Interpret + Titel.
import re
from fs_hilfe import Seite
from musik_hilfe import (SUCH, SORTIERUNG, JAHRZEHNTE, CHARTS, datum, jahr_aus, jahrzehnt, chart_tags, charts_text, zeilen, posten,
                         sortkey, beleg, BELEG, MARKE, marken_raus)
from musik_orte import orte_aus, karte_fuer

ALPHAVILLE_SEITE = 'https://alphaville-archiv.pages.dev/'

# ---- bewusst nicht gezeigt (wird beim Bau gefüllt; jede Regel mit Grund) ----
_AUS = set()
_AUS_PRAEFIX = [
    '/leben_diskografie/meta/',                    # Bau-Notizen der Recherche (Zählung, Regeln stehen in eigenen Worten unter „Quellen“)
    '/produktionen/meta/felder/',                  # Feldbeschreibungen für den Bau
    '/produktionen/meta/statistik/',               # Zahlen werden als Balken gezeigt (Text ist dort neu gesetzt)
    '/produktionen/meta/ausgeschlossen_eigene_acts/',  # Zählung der eigenen Acts (stehen in der Diskografie)
    '/auftritte/kandidaten_staubelsbad',           # persönliche Suchanfrage eines Einzelnen, nicht für alle: nur im Bericht
    '/auftritte/staubelsbad_fazit',
    '/auftritte/belegstufen/',                     # als eigene Erklärung „So sind die Angaben markiert“ gezeigt
    '/leben_diskografie/leben/familie/eltern',     # Namen von Privatpersonen bleiben draußen
    '/leben_diskografie/leben/familie/ehen',       # Privatleben (kein Boulevard)
    '/leben_diskografie/leben/familie/hinweis',
]
def auslassen(pfad, text):
    if pfad in _AUS or any(pfad.startswith(p) for p in _AUS_PRAEFIX):
        return True
    if re.match(r'^\d{4}-\d\d$', text):
        return True          # Monatsangabe -> als „Mai 1980“ gezeigt
    if pfad.endswith('/format') and ('"' in text or '\t' in text):
        return True          # Zoll-Zeichen/Tabulator werden im JSON maskiert; der Text steht unter „Formate & Versionen“
    if re.match(r'^/produktionen/meta/quellen\[\d\]/stand$', pfad) or pfad == '/auftritte/titel':
        return True          # Fassungsdatum steht als Datum im Quellentitel; Titel der Recherche-Datei
    if MARKE.search(text):
        return True          # Markennamen werden in Fließtexten umschrieben (marken_raus); der übrige Text steht unverändert da
    if pfad.endswith('/songtext_link/dienst'):
        return True          # Songtext-Link wird einheitlich als Suche beim lizenzierten Anbieter gebaut (ohne Markennamen in der Oberfläche)
    if re.search(r'/(sicherheit|art|typ|albumtyp|umfang|beleg|kuenstler_kurz)$', pfad) and len(text) < 40:
        return True          # kurze Schlüssel -> als Filter, Plakette oder Etikett gezeigt
    if re.search(r'/rolle\[\d+\]$', pfad):
        return True          # Rollen -> Filter „Autor/Produzent“ und Detailzeile (zusammengesetzt)
    return False

def U(urls):
    """nur echte Adressen (für Karten/Texte; die wandeln selbst in Quellen-Nummern um)"""
    return [u for u in (urls or []) if isinstance(u, str) and u.startswith('http')]

def Q(S, urls):
    """Quellen-Nummern (für Blöcke und Katalog-Einträge)"""
    return S.q(U(urls))

def namen(x):
    if not x:
        return None
    return ', '.join(x) if isinstance(x, list) else x

def kat(n):
    if n == 1:
        return 'Interpret'
    return n

def norm_titel(t):
    return re.sub(r'[^a-z0-9]', '', t.lower().replace('’', "'").replace('…', ''))

PROJEKT = {'mt': 'Modern Talking', 'bs': 'Blue System', 'solo': 'Solo, Duette & Pseudonyme'}
ART = [['single', 'Singles'], ['promo', 'Promo-Singles'], ['album', 'Alben & Soundtracks'], ['titel', 'Albumtitel'],
       ['kompi', 'Best-of & Boxen'], ['remix', 'Remixe & Neufassungen'], ['video', 'Videos']]

def baue(r, info):
    _AUS.clear()
    ld, solo, pr, au = r['leben_diskografie'], r['solo'], r['produktionen'], r['auftritte']
    S = Seite('bohlen', 'Dieter Bohlen', 'Modern Talking, Blue System & über 1.000 Lieder für andere', 'Nov 2026',
              'Eine Fanseite mit eigenen Texten, kein offizielles Angebot. Nur offizielle Veröffentlichungen; jede Angabe mit Quelle.')
    S.quelle_meta('https://www.naturalearthdata.com/', titel='Natural Earth – gemeinfreie Kartendaten', art='Karte')
    for q in pr['meta']['quellen']:
        if q['url'].startswith('http'):
            S.quelle_meta(q['url'], titel='Wikipedia: ' + q['titel'] + ' (Fassung vom %s)' % datum(q['stand'][:10]), art='Wikipedia')
        else:
            _AUS.add('/produktionen/meta/quellen[3]/titel'); _AUS.add('/produktionen/meta/quellen[3]/url')
    L = ld['leben']
    mt, bs = ld['modern_talking'], ld['blue_system']

    # =================== Steckbrief ===================
    B = S.bereich('steckbrief', 'Steckbrief', 'Wer ist Dieter Bohlen?', 'ausweis')
    g, fa = L['geburt'], L['familie']
    au_ = L['ausbildung']
    B.block('fakten', stil='ausweis', zeilen=[
        {'k': 'Geboren', 'v': '%s in %s' % (datum(g['datum']), g['ort'])},
        {'k': 'Geburtsname', 'v': g['geburtsname']},
        {'k': 'Kindheit', 'v': fa['kindheit']},
        {'k': 'Schule', 'v': au_[0]['text']},
        {'k': 'Studium', 'v': au_[1]['text'] + ' · ' + au_[1]['zeit']},
        {'k': 'Abschluss', 'v': au_[2]['text'] + ' (' + au_[2]['zeit'] + ')'},
        {'k': 'Wohnort', 'v': fa['wohnort']},
        {'k': 'Bekannt als', 'v': 'Komponist, Texter, Produzent und Sänger; Modern Talking (1984–1987, 1998–2003), Blue System (1987–1998)'},
    ], q=Q(S, g['quelle'] + au_[0]['quelle'] + au_[1]['quelle'] + fa['quelle']))
    _AUS.update({'/leben_diskografie/leben/ausbildung[0]/zeit'})
    B.text('Ein jüngerer Bruder (%s); %s. Mehr Privates steht hier bewusst nicht – diese Seite ist über die Musik.' % (
        fa['geschwister'].replace('ein jüngerer Bruder (', '').rstrip(')'), fa['kinder'].split(';')[0]),
        titel='Familie, ganz knapp', q=U(fa['quelle']))
    _AUS.update({'/leben_diskografie/leben/familie/geschwister', '/leben_diskografie/leben/familie/kinder'})
    karten = [B.karte('Modern Talking', mt['kurz'], unter='Duo mit Thomas Anders · 1984–1987 und 1998–2003',
                      q=U(mt['quelle'] + mt['quelle_falsett']), links=[{'t': 'Alle Lieder von Modern Talking', 'u': '#/b/diskografie'}]),
              B.karte('Blue System', bs['kurz'], unter='Bohlens eigenes Projekt · 1987–1998', q=U(bs['quelle']),
                      links=[{'t': 'Alle Lieder von Blue System', 'u': '#/b/diskografie'}])]
    B.karten(karten, titel='Die zwei großen Projekte')
    B.karten([B.karte(v['name'], v['rolle'], unter=v['zeit'], q=U(v['quelle'])) for v in L['verlagsarbeit']], titel='Verlage & Firmen')
    tv = L['tv_juror_kurz']
    B.text(tv['text'], titel='Im Fernsehen: Juror', q=U(tv['quelle']))
    B.block('punkte', titel='Bücher', punkte=['%s: „%s“' % (b['jahr'], b['titel']) for b in L['buecher_kurz']], stil='haken',
            q=S.q(['https://de.wikipedia.org/wiki/Dieter_Bohlen']))
    B.text('Diese Seite zeigt nur offizielle Veröffentlichungen laut den Wikipedia-Diskografien: keine Fan-Remixe, keine KI-Versionen, keine Bootlegs. '
           'Songtexte stehen hier nicht – der Knopf „Songtext“ führt zu einem Anbieter mit Lizenz der Musikverlage. Fotos gibt es keine, weil kein freies Bild '
           'geprüft werden konnte; Albumcover sind geschützt.', titel='Nur Offizielles', ton='hinweis')
    alph = pr['alphaville_marian_gold']
    B.text('%s Geprüft wurden u. a. die Wikipedia-Liste seiner Autorenbeteiligungen und Produktionen (%s), die Artikel und Diskografien zu Alphaville und Marian Gold '
           'sowie eine Websuche – ohne Treffer. %s' % (alph['aussage'], alph['geprueft'][0]['quelle'].split('(')[-1].rstrip(')'), alph['zum_vergleich']),
           titel='Und Alphaville?', ton='frage', q=U([x.get('url') for x in alph['geprueft']]))
    _AUS.update({'/produktionen/alphaville_marian_gold/aussage', '/produktionen/alphaville_marian_gold/zum_vergleich'})
    B.block('links', titel='Zur Alphaville-Fanseite', links=[{'t': 'Alphaville & Marian Gold – Fan-Archiv', 'u': ALPHAVILLE_SEITE}])

    # =================== Zeitleiste ===================
    B = S.bereich('zeitleiste', 'Zeitleiste', 'Von Berne bis heute', 'uhr')
    zl = []
    for z in L['zeitleiste']:
        zl.append(B.karte(None, z['ereignis'], jahr=datum(z['datum']), q=U(z['quelle'])))
    B.karten(zl, typ='zeitleiste')
    zl_id = {z['text'][:40]: z['id'] for z in zl}

    # =================== Diskografie (eigene Werke) ===================
    B = S.bereich('diskografie', 'Diskografie', 'Modern Talking, Blue System, Solo', 'disc')
    P = []
    gesehen = set()

    def single(x, proj, interpret, pref, i, promo=False):
        yt = x.get('youtube') or {}
        a = 'Promo-Single' if promo else 'Single'
        d = zeilen(('Autoren', namen(x.get('autoren'))), ('Produzenten', namen(x.get('produzenten'))),
                   ('Erschienen', datum(x.get('datum')) or str(x.get('jahr'))), ('Album', x.get('album')), ('Label', x.get('label')),
                   ('Land', x.get('land')), ('Katalognummer', namen(x.get('katalognummer'))),
                   ('Charts DE', charts_text(x.get('chart_de'), x.get('chart_de_wochen'), x.get('chart_de_jahr'))),
                   ('Verkäufe (laut Wikipedia)', x.get('verkaeufe_laut_wikipedia')), ('Mit', x.get('mitwirkende')), ('B-Seite', x.get('b_seite')),
                   ('Formate & Versionen', ['%s: %s' % (f['format'], ' · '.join(f['titel'])) + (' (%s)' % namen(f['katalognummer']) if f.get('katalognummer') else '')
                                            for f in x.get('formate_und_versionen') or []]),
                   ('Video', '; '.join(t for t in [yt.get('beleg') and 'Offizieller Link laut ' + yt['beleg'], yt.get('hinweis')] if t)),
                   ('Hinweis', '; '.join(t for t in [x.get('hinweis'), x.get('abweichung_bohlen_diskografie')] if t)),
                   ('Zu den Angaben', '; '.join(t for t in [x.get('autoren_hinweis'), x.get('produzenten_hinweis'), x.get('label_hinweis')] if t)))
        if yt.get('beleg'):
            _AUS.add('%s/youtube/beleg' % pref)
        gesehen.add((norm_titel(x['titel']), x['jahr']))
        return posten(id='%s-%s%d' % (proj, 'p' if promo else 's', i), t=x['titel'], i=interpret, j=x['jahr'], z=sortkey(x.get('datum'), x['jahr']),
                      a=a, al=x.get('album'), c=x.get('chart_de'),
                      f=['p:' + proj, 'a:' + ('promo' if promo else 'single')] + jahrzehnt(x['jahr']) + chart_tags(x.get('chart_de')),
                      d=d, v=yt.get('offiziell_url'), lk='kvt', q=Q(S, x.get('quelle')))

    def album(x, proj, interpret, pref, i, art_key, tracks=True):
        yt = x.get('youtube') or {}
        tl = x.get('titelliste') or []
        def tl_text(t):
            extra = [t.get('hinweis'), t.get('autor') and 'Autor: ' + t['autor'], t.get('text') and 'Text: ' + t['text'], t.get('musik') and 'Musik: ' + t['musik']]
            return '%s. %s' % (t['nr'], t['titel']) + (' (%s)' % '; '.join(e for e in extra if e) if any(extra) else '')
        d = zeilen(('Art', x.get('art')), ('Erschienen', datum(x.get('datum')) or str(x.get('jahr'))), ('Label', x.get('label')),
                   ('Katalognummer', namen(x.get('katalognummer'))), ('Autoren', namen(x.get('autoren'))), ('Produzenten', namen(x.get('produzenten'))),
                   ('Charts DE', charts_text(x.get('chart_de'), x.get('chart_de_wochen'))), ('Verkäufe (laut Wikipedia)', x.get('verkaeufe_laut_wikipedia')),
                   ('Anmerkung', x.get('anmerkung')), ('Titel', [tl_text(t) for t in tl]))
        aid = '%s-%s%d' % (proj, art_key[0], i)
        P.append(posten(id=aid, t=x['titel'], i=interpret, j=x['jahr'], z=sortkey(x.get('datum'), x['jahr']), a=x.get('art'), c=x.get('chart_de'),
                        f=['p:' + proj, 'a:' + art_key] + jahrzehnt(x['jahr']) + chart_tags(x.get('chart_de')), d=d, v=yt.get('offiziell_url'),
                        lk='kv', s=interpret + ' ' + x['titel'], q=Q(S, x.get('quelle'))))
        if yt.get('beleg'):
            _AUS.add('%s/youtube/beleg' % pref)
        if not tracks:
            return
        standard = x.get('autoren') if isinstance(x.get('autoren'), str) else None
        for t in tl:
            wer = []
            if t.get('autor'):
                wer.append(t['autor'])
            if t.get('text'):
                wer.append('Text: ' + t['text'])
            if t.get('musik'):
                wer.append('Musik: ' + t['musik'])
            autoren = '; '.join(wer) if wer else ('Dieter Bohlen' if standard and standard.startswith('Dieter Bohlen') else standard)
            P.append(posten(id='%s-t%d' % (aid, t['nr']), t=t['titel'], i=interpret, j=x['jahr'], z=sortkey(x.get('datum'), x['jahr'], t['nr']),
                            a='Albumtitel', al=x['titel'], f=['p:' + proj, 'a:titel'] + jahrzehnt(x['jahr']),
                            d=zeilen(('Album', '%s (%s), Titel %s' % (x['titel'], x['jahr'], t['nr'])), ('Autoren', autoren),
                                     ('Produzenten', namen(x.get('produzenten'))), ('Hinweis', t.get('hinweis'))),
                            lk='kvt', q=Q(S, x.get('quelle'))))

    for i, x in enumerate(mt['singles']):
        P.append(single(x, 'mt', 'Modern Talking', '/leben_diskografie/modern_talking/singles[%d]' % i, i + 1))
    for i, x in enumerate(mt['promo_singles']):
        P.append(single(x, 'mt', 'Modern Talking', '/leben_diskografie/modern_talking/promo_singles[%d]' % i, i + 1, promo=True))
    for i, x in enumerate(mt['studioalben']):
        album(x, 'mt', 'Modern Talking', '/leben_diskografie/modern_talking/studioalben[%d]' % i, i + 1, 'album')
    for i, x in enumerate(mt['kompilationen']):
        album(x, 'mt', 'Modern Talking', '/leben_diskografie/modern_talking/kompilationen[%d]' % i, i + 1, 'kompi', tracks=False)
    for i, x in enumerate(mt['eps_und_sonderausgaben']):
        album(x, 'mt', 'Modern Talking', '/leben_diskografie/modern_talking/eps_und_sonderausgaben[%d]' % i, i + 1, 'remix', tracks=False)
        P[-1]['id'] = 'mt-e%d' % (i + 1)
    for i, x in enumerate(mt['videoalben']):
        album(x, 'mt', 'Modern Talking', '/leben_diskografie/modern_talking/videoalben[%d]' % i, i + 1, 'video', tracks=False)
    ov = mt['offizielle_versionen_und_remixe']
    for i, x in enumerate(ov['remixalben']):
        album(x, 'mt', 'Modern Talking', '/leben_diskografie/modern_talking/offizielle_versionen_und_remixe/remixalben[%d]' % i, i + 1, 'remix', tracks=False)
        P[-1]['id'] = 'mt-x%d' % (i + 1)
    _AUS.update('/leben_diskografie/modern_talking/offizielle_versionen_und_remixe/back_for_good_1998_new_versions/titel[%d]/hinweis' % i for i in range(30))
    for i, x in enumerate(ov['spaetere_neufassungen']):
        wer = x['interpret']
        interpret = ('Dieter Bohlen ' + wer) if wer.startswith('mit ') else wer
        such = re.sub(r'^mit ', '', wer).replace(' feat. ', ' ').replace(' & ', ' ')
        gesehen.add((norm_titel(x['titel']), x['jahr']))
        P.append(posten(id='solo-n%d' % (i + 1), t=x['titel'], i=interpret, j=x['jahr'], z=sortkey(x.get('datum'), x['jahr']), a='Neufassung', c=x.get('chart_de'),
                        f=['p:solo', 'a:remix'] + jahrzehnt(x['jahr']) + chart_tags(x.get('chart_de')),
                        d=zeilen(('Erschienen', datum(x.get('datum'))), ('Charts DE', charts_text(x.get('chart_de'))), ('Art', x['art'])),
                        lk='kvt', s=such + ' ' + x['titel'], q=Q(S, x['quelle'])))
    for i, x in enumerate(bs['singles']):
        P.append(single(x, 'bs', 'Blue System', '/leben_diskografie/blue_system/singles[%d]' % i, i + 1))
    for i, x in enumerate(bs['studioalben']):
        album(x, 'bs', 'Blue System', '/leben_diskografie/blue_system/studioalben[%d]' % i, i + 1, 'album')
    for teil, art_key in (('kompilationen', 'kompi'), ('videoalben', 'video'), ('sonderausgaben', 'kompi')):
        for i, x in enumerate(bs[teil]):
            album(x, 'bs', 'Blue System', '/leben_diskografie/blue_system/%s[%d]' % (teil, i), i + 1, art_key, tracks=False)
            P[-1]['id'] = 'bs-%s%d' % (teil[:2], i + 1)

    # Solo, Duette, Pseudonyme, Soundtracks (de-Wikipedia „Dieter Bohlen/Diskografie“)
    DISKO = 'https://de.wikipedia.org/wiki/Dieter_Bohlen/Diskografie'
    def anm_teile(anm):
        m = re.search(r"als '([^']+)'", anm or '')
        return m.group(1) if m else None
    for teil, a, art_key in (('Studioalben', 'Studioalbum', 'album'), ('Soundtracks', 'Soundtrack', 'album'), ('Singles', 'Single', 'single'),
                             ('Als Gastmusiker', 'Gastauftritt', 'single')):
        for i, x in enumerate(solo[teil]):
            pfad = '/solo/%s[%d]' % (teil, i)
            j = int(x['jahr'])
            if (norm_titel(x['titel']), j) in gesehen:
                _AUS.update('%s/%s' % (pfad, k) for k in x)   # steht schon bei Modern Talking/Blue System bzw. als Neufassung
                continue
            anm = x.get('anm') or ''
            pseud = anm_teile(anm)
            interpret = pseud or 'Dieter Bohlen'
            if 'Mark Medlock feat. Dieter Bohlen' in anm:
                interpret = 'Mark Medlock feat. Dieter Bohlen'
            elif 'mit Mark Medlock' in anm:
                interpret = 'Mark Medlock & Dieter Bohlen'
            c = int(x['pos_de']) if x.get('pos_de') else None
            P.append(posten(id='solo-%s%d' % (teil[:2].lower(), i + 1), t=x['titel'], i=interpret, j=j, z=str(j), a=a + (' (Pseudonym)' if pseud else ''),
                            al=x['album'] if x.get('album') and x['album'] != '–' else None, c=c,
                            f=['p:solo', 'a:' + art_key] + jahrzehnt(j) + chart_tags(c),
                            d=zeilen(('Laut Diskografie', anm), ('Label', x.get('label')), ('Album', x['album'] if x.get('album') and x['album'] != '–' else None),
                                     ('Charts DE', charts_text(c, x.get('wo_de')))),
                            lk='kv' if art_key == 'album' else 'kvt', s=(interpret.replace(' feat. ', ' ').replace(' & ', ' ') + ' ' + x['titel']),
                            q=S.q([DISKO])))
    B.block('katalog', titel='Alle Veröffentlichungen', intro='Singles, Alben, jeder Albumtitel, Best-of, Remixe und Videos – nur Offizielles. '
            'Antippen zeigt Autoren, Produzenten, Charts und die Links: Original kaufen, Video, Songtext.',
            platzhalter='Lied, Album oder Jahr suchen', wort='Einträge', wort1='Eintrag',
            gruppen=[{'k': 'p', 't': 'Projekt', 'w': [[k, v] for k, v in PROJEKT.items()]}, {'k': 'a', 't': 'Art', 'w': ART},
                     {'k': 'j', 't': 'Jahrzehnt', 'w': JAHRZEHNTE[:-1] + [['2020', '2020er']]}, {'k': 'h', 't': 'Charts', 'w': CHARTS}],
            sortierung=SORTIERUNG, such=SUCH, posten=P)
    B.text(ov['back_for_good_1998_new_versions']['text'], titel='1998: die alten Hits neu eingespielt', q=U(ov['back_for_good_1998_new_versions']['quelle']))
    B.text(ov['hinweis'] if not ov['hinweis'].startswith('Weitere Mixe und Versionen je Single stehen bei der jeweiligen Single unter') else
           'Weitere Mixe und Versionen stehen bei der jeweiligen Single unter „Formate & Versionen“.', ton='hinweis')
    _AUS.add('/leben_diskografie/modern_talking/offizielle_versionen_und_remixe/hinweis')

    # =================== Frühe Projekte & Pseudonyme ===================
    B = S.bereich('namen', 'Frühe Bands & Pseudonyme', 'Monza, Steve Benson, Howard Houston …', 'maske')
    karten = []
    for x in L['fruehe_bands_und_veroeffentlichungen']:
        karten.append(B.karte(x['name'], x.get('hinweis'), unter=x['art'], chips=[{'t': x['jahr']}] + ([{'t': x['erfolg']}] if x.get('erfolg') else []),
                              details=[{'k': 'Veröffentlichungen', 'v': ' · '.join(x['veroeffentlichungen'])}], knopf='Veröffentlichungen',
                              q=U(x['quelle'])))
    B.karten(karten, titel='Die frühen Jahre', intro='Bevor Modern Talking 1984 startete: Gruppen, Künstlernamen, erste Produktionen.')
    karten = []
    for x in ld['pseudonyme']:
        rz = x.get('credit_rollen_gezaehlt') or {}
        det = [{'k': 'Zeitraum laut Liste', 'v': x['zeitraum_laut_liste']}] if x.get('zeitraum_laut_liste') else []
        if rz:
            det.append({'k': 'Credits gezählt', 'v': ' · '.join('%s %s' % (k, v) for k, v in rz.items())})
        if x.get('beispiele'):
            det.append({'k': 'Beispiele', 'v': ' · '.join(x['beispiele'])})
        chips = [{'t': r_} for r_ in x['rolle']]
        if x.get('eintraege_in_de_liste'):
            chips.append({'t': '%d Einträge in der Liste' % x['eintraege_in_de_liste']})
        if x.get('als_interpret_in_de_liste'):
            det.append({'k': 'Als Interpret in der Liste', 'v': '%d Titel' % x['als_interpret_in_de_liste']})
        karten.append(B.karte(x['name'], x['kurz'], chips=chips, details=det or None, q=U(x['quelle'])))
    B.karten(karten, titel='Künstlernamen', intro='Unter diesen Namen tauchte Bohlen als Sänger, Autor oder Produzent in den Credits auf.')
    pn = ld['projektnamen']
    B.text(pn['text'], titel='Projekt- und Gruppennamen', q=U(pn['quelle']))

    # =================== Produktionen für andere ===================
    B = S.bereich('produktionen', 'Für andere', '%s Lieder & %d Alben von %d Interpreten' % (
        '{:,}'.format(len(pr['lieder'])).replace(',', '.'), len(pr['alben']), pr['meta']['statistik']['interpreten']), 'note')
    st = pr['meta']['statistik']
    B.text('Als Autor (Musik und/oder Text) und Produzent arbeitete Bohlen für Schlager-, Pop- und Castingstars. Die Liste folgt der Wikipedia-Liste seiner '
           'Autorenbeteiligungen und Produktionen plus den Chart-Singles seiner Diskografie: %d Titel kamen in die deutschen Charts, %d davon auf Platz 1. '
           'Bohlens eigene Gruppen stehen nicht hier, sondern in der Diskografie.' % (st['mit_chart_de'], st['nummer_eins_de']), titel='Über 1.000 Lieder für andere',
           q=U([q['url'] for q in pr['meta']['quellen']]))
    _AUS.update({'/produktionen/meta/titel', '/produktionen/meta/umfang', '/produktionen/meta/stand'})
    B.block('balken', titel='Für wen er am meisten schrieb', zeilen=[{'k': n, 'v': '%d Titel' % z, 'zahl': z} for n, z in st['top_interpreten'][:12]],
            q=S.q([pr['meta']['quellen'][0]['url']]))
    TYP = {'Original': 'original', 'Coverversion (Bohlen nur als Autor)': 'cover', 'Neufassung/Neuaufnahme, von Bohlen produziert': 'neu',
           'Fremdes Lied, von Bohlen produziert': 'fremd', 'Duett/Kollaboration mit Bohlen': 'duett'}
    P = []
    for i, x in enumerate(pr['alben'] + pr['lieder']):
        alb = x['id'].startswith('a')
        pfad = '/produktionen/%s[%d]' % ('alben' if alb else 'lieder', i if alb else i - len(pr['alben']))
        rollen = x.get('rolle') or []
        autor = any(rr in ('Autor', 'Komponist', 'Texter', 'Autor (der Originale)') for rr in rollen)
        prod = 'Produzent' in rollen
        f = []
        if autor and prod:
            f.append('r:beides')
        if autor:
            f.append('r:autor')
        if prod:
            f.append('r:prod')
        typ = x.get('typ')
        if typ in TYP:
            f.append('y:' + TYP[typ])
        if alb:
            f.append('y:album')
        cd = x.get('chart_de') or {}
        c = cd.get('platz')
        f += jahrzehnt(x['jahr']) + chart_tags(c)
        ma = x.get('mitautoren')
        mitautoren = (', '.join(ma) if ma else 'laut Quelle allein von Bohlen') if ma is not None else None
        plak = ({'t': 'nicht einzeln geprüft', 'ton': 'gelb'} if x.get('sicherheit') == 'aus_wissen' else
                {'t': 'unsicher', 'ton': 'gelb'} if x.get('sicherheit') == 'unsicher' else None)  # 29.11. Prüfung
        d = zeilen(('Bohlens Rolle', ', '.join(rollen)), ('Mitautoren', mitautoren), ('Art', typ if not alb else x.get('albumtyp')),
                   ('Album', x.get('album')), ('Umfang', x.get('umfang') and 'Bohlen-Anteil: ' + x['umfang']),
                   ('Charts DE', charts_text(c, cd.get('wochen'))), ('Hinweis', x.get('hinweis')))
        if alb:
            _AUS.update({pfad + '/albumtyp', pfad + '/umfang'})
        P.append(posten(id=x['id'], t=x['titel'], i=x['interpret'], j=x['jahr'], z=sortkey(None, x['jahr']),
                        a=('Album' if alb else ('Single' if x.get('art') == 'Single' else 'Lied')), c=c, f=f, d=d, p=plak,
                        lk='kv' + ('t' if x.get('songtext_link') else ''), q=Q(S, x.get('quelle'))))
    B.block('katalog', titel='Alle Lieder und Alben für andere', intro='Filter nach Rolle, Art und Jahrzehnt. „Coverversion“ heißt: Bohlen hat das Lied '
            'geschrieben, die Aufnahme stammt von anderen; „Fremdes Lied“: Bohlen hat nur produziert.',
            platzhalter='Interpret oder Titel suchen, z. B. Bonnie Tyler', wort='Titel', wort1='Titel',
            gruppen=[{'k': 'r', 't': 'Bohlens Rolle', 'w': [['autor', 'Autor'], ['prod', 'Produzent'], ['beides', 'Autor & Produzent']]},
                     {'k': 'y', 't': 'Art', 'w': [['original', 'Original'], ['cover', 'Coverversion'], ['neu', 'Neuaufnahme'], ['fremd', 'Fremdes Lied produziert'],
                                                  ['duett', 'Duett mit Bohlen'], ['album', 'Alben & Soundtracks']]},
                     {'k': 'j', 't': 'Jahrzehnt', 'w': JAHRZEHNTE}, {'k': 'h', 't': 'Charts', 'w': CHARTS}],
            sortierung=SORTIERUNG, such=SUCH, posten=P)
    B.block('punkte', titel='Grenzen dieser Liste', punkte=[re.sub(r'\s*Für den Abgleich: https?://\S+', '', g_).replace(': https://portal.gema.de/app/repertoiresuche/werksuche', '')
                                                             for g_ in pr['meta']['grenzen']], ton='unsicher')
    _AUS.update('/produktionen/meta/grenzen[%d]' % i for i in range(len(pr['meta']['grenzen'])))
    B.block('links', titel='Selbst nachschlagen', links=[{'t': 'Werkdatenbank der Verwertungsgesellschaft (Autoren je Lied)', 'u': 'https://portal.gema.de/app/repertoiresuche/werksuche'},
                                                          {'t': 'Wikipedia-Liste aller Autorenbeteiligungen und Produktionen', 'u': pr['meta']['quellen'][0]['url']}])
    B.block('punkte', titel='Pseudonyme in den Credits', punkte=pr['meta']['pseudonyme_als_autor_produzent'], intro='Diese Namen stehen in der Liste für Bohlen selbst:')
    _AUS.update({'/produktionen/alphaville_marian_gold/ergebnis', '/produktionen/alphaville_marian_gold/nicht_geprueft'})
    _AUS.update('/produktionen/alphaville_marian_gold/geprueft[%d]/%s' % (i, k) for i in range(10) for k in ('quelle', 'auch_alphaville_titel_gesucht'))

    # =================== Auftritte ===================
    B = S.bereich('auftritte', 'Auftritte', 'TV, Konzerte, Tourneen & nächste Termine', 'mikro')
    kt = au['aktuelle_und_kuenftige_termine']
    karten = []
    for i, x in enumerate(kt):
        o = orte_aus(x.get('stadt'))
        karten.append(B.karte('%s · %s' % (datum(x['datum']), x['stadt']), x['anlass'] + ('. ' + x['hinweis'] if x.get('hinweis') else ''),
                              unter=x.get('ort'), plakette=beleg(x['beleg']), chips=[{'t': 'Stand ' + datum(x['stand'])}],
                              links=[{'t': 'Termin & Tickets prüfen', 'u': x['quelle'][0]}], q=U(x['quelle'])))
        _AUS.update({'/auftritte/aktuelle_und_kuenftige_termine[%d]/%s' % (i, k) for k in ('kuenstler', 'land')})
    B.karten(karten, titel='Nächste Termine', intro='Stand 29.11.2026 – Termine können sich ändern. Vor dem Kauf immer beim Veranstalter prüfen.')
    P, alle_orte = [], []
    for teil, pre in (('tv_auftritte', 'tv'), ('konzerte_und_tourneen', 'ko')):
        for i, x in enumerate(au[teil]):
            j = jahr_aus(x.get('datum'), x.get('datum_text'))
            o = orte_aus(x.get('stadt')) or (orte_aus(x.get('ort')) if x.get('ort') and x['ort'] != 'ZDF-Hitparade' else [])
            alle_orte += o
            k = x['kuenstler']
            fk = []
            if 'Modern Talking' in k and 'Thomas Anders' not in k:
                fk.append('k:mt')
            if 'Blue System' in k:
                fk.append('k:bs')
            if k.startswith('Dieter Bohlen'):
                fk.append('k:db')
            if not fk:
                fk.append('k:andere')
            art = x['art']
            fa_ = 'tv' if art == 'TV' else 'absage' if art.startswith('Absage') else 'live'
            wo = ', '.join(w for w in [x.get('ort'), x.get('stadt'), x.get('land')] if w and w != 'None')
            tu = x.get('termine_unbelegt')
            # Video-Adressen im Hinweis (Nutzer-Uploads) nicht als Rohtext zeigen, sondern als Beleg in den Quellen (29.11.)
            hw, vq = x.get('hinweis'), []
            if hw and re.search(r'https?://', hw):
                vq = re.findall(r'https?://\S+', hw)
                for n_, u_ in enumerate(vq):
                    S.quelle_meta(u_, titel='Mitschnitt %d auf einer Videoplattform (Nutzer-Upload, nicht offiziell)' % (n_ + 1), art='Video (nicht offiziell)')
                hw = re.sub(r'\s*:?\s*https?://\S+\s*,?', '', hw)
                if hw.startswith('Mitschnitte: Kaunas'):
                    hw = 'Mitschnitte aus Kaunas und Kiew gibt es als Nutzer-Uploads (siehe Quellen)'
                hw = hw.replace('Video „Blue System Leipzig – 1990“', 'Video „Blue System Leipzig – 1990“ als Nutzer-Upload (siehe Quellen)')
                _AUS.add('/auftritte/%s[%d]/hinweis' % (teil, i))
            d = zeilen(('Wann', datum(x.get('datum')) or x.get('datum_text')), ('Genauer', x.get('datum_text') if x.get('datum') and x.get('datum_text') else None),
                       ('Wo', wo), ('Gesungen', x.get('titel')), ('Hinweis', hw), ('Beleg', BELEG.get(x['beleg'], ('',))[0]),
                       ('Termine (nur aus gelöschtem, unbelegtem Artikel)', ['%s %s' % (datum(t['datum']), t['stadt']) for t in tu] if tu else None))
            links = [['Setliste ansehen', x['setlist_link']]] if x.get('setlist_link') else None
            such = None
            if art == 'TV' and j:
                such = '%s %s %s %d' % (k.split(' (')[0].split(',')[0], x.get('titel') or '', x['anlass'].split(',')[0].split(' (')[0].split(' – ')[0], j)
            P.append(posten(id='%s%d' % (pre, i + 1), t=x['anlass'], i=k, j=j, z=sortkey(x.get('datum'), j) if j else '9999', a=art,
                            ot=x.get('stadt') or x.get('land'), o=o, f=['a:' + fa_] + fk + jahrzehnt(j) + ['b:' + x['beleg']], d=d,
                            p=beleg(x['beleg']), lk='v' if such else None, s=re.sub(r'\s+', ' ', such) if such else None, l=links, q=Q(S, list(x.get('quelle') or []) + vq)))
    B.block('katalog', titel='Chronik der Auftritte', intro='Fernsehen, Konzerte und Tourneen von Modern Talking, Blue System und Dieter Bohlen. '
            'Mit „Karte“ siehst du, wo – Punkt antippen zeigt die Auftritte dort.', platzhalter='Ort, Sendung oder Jahr suchen', wort='Auftritte', wort1='Auftritt',
            gruppen=[{'k': 'a', 't': 'Art', 'w': [['tv', 'Fernsehen'], ['live', 'Konzerte & Touren'], ['absage', 'Absagen']]},
                     {'k': 'k', 't': 'Wer', 'w': [['mt', 'Modern Talking'], ['bs', 'Blue System'], ['db', 'Dieter Bohlen'], ['andere', 'Sonstige']]},
                     {'k': 'j', 't': 'Jahrzehnt', 'w': JAHRZEHNTE[1:]}, {'k': 'b', 't': 'Wie sicher?', 'w': [['A', 'A'], ['B', 'B'], ['C', 'C'], ['D', 'D']]}],
            sortierung=[['zeit', 'Älteste zuerst'], ['neu', 'Neueste zuerst']], karte=karte_fuer(alle_orte), posten=P)
    B.block('punkte', titel='So sind die Angaben markiert', punkte=['%s – %s' % (k, v) for k, v in au['belegstufen'].items()])
    B.block('links', titel='Setlisten-Archiv', links=[{'t': 'Setlisten: %s' % k, 'u': u} for k, u in au['setlist_kuenstlerseiten'].items()])

    # =================== Quellen ===================
    B = S.bereich('quellen', 'Quellen', 'Alles nachprüfen', 'kette')
    B.block('punkte', titel='Regeln dieser Seite', punkte=[
        'Nur offizielle Veröffentlichungen laut Wikipedia-Diskografien – keine Fan-Remixe, keine KI-Versionen, keine Bootlegs.',
        'Keine Songtexte: Der Songtext-Knopf führt zur Suche bei einem Anbieter mit Lizenz der Musikverlage.',
        '„Offizielles Video“ nur, wenn Wikipedia das Musikvideo verlinkt; sonst ein Suchlink.',
        'Höchster Platz in Deutschland laut den Wikipedia-Diskografien der Bands; ohne Angabe = nicht in den Charts oder nicht belegt.',
        'Alle Kauf-, Video- und Songtext-Knöpfe sind Suchlinks, keine Partner- oder Werbelinks. Niemand verdient an einem Klick.'], stil='haken')
    B.block('punkte', titel='Wie die Auftritte recherchiert wurden', punkte=au['methode'])
    B.block('punkte', titel='Offene Punkte', punkte=au['offene_punkte'], ton='unsicher')
    wn = ld['meta']['weiterfuehrend_nicht_geprueft']
    B.block('links', titel='Zum Weitersuchen (nicht geprüft)', links=[
        {'t': 'Diskografie-Datenbank: Modern Talking', 'u': wn['discogs_modern_talking']}, {'t': 'Diskografie-Datenbank: Blue System', 'u': wn['discogs_blue_system']},
        {'t': 'Diskografie-Datenbank: Dieter Bohlen', 'u': wn['discogs_dieter_bohlen']}, {'t': 'Schweizer Hitparade: Dieter Bohlen', 'u': wn['hitparade_ch_bohlen']},
        {'t': 'Offizielle Deutsche Charts – Suche', 'u': wn['offizielle_charts_de']}])
    B.text('Die Karte der Auftritte ist selbst gezeichnet aus den gemeinfreien Natural-Earth-Daten; die Lage der Orte stammt aus den Wikipedia-Artikeln der Städte.',
           titel='Zur Karte', ton='hinweis', q=['https://www.naturalearthdata.com/'])
    B.block('quellen', titel='Alle Quellen')
    for u in ld['meta']['quellen_haupt']:
        S.q(u)

    # =================== Wusstest du? ===================
    def zl_ziel(anfang):
        for k, v in zl_id.items():
            if k.startswith(anfang[:40]) or anfang in k:
                return 'zeitleiste/' + v
        raise SystemExit('Zeitleiste: nicht gefunden ' + anfang)
    def p_ziel(bereich, titel, interpret=None, art=None):
        for b in S.d['bereiche']:
            if b['id'] != bereich:
                continue
            for blk in b['bloecke']:
                for e in blk.get('posten', []):
                    if e['t'] == titel and (not interpret or e.get('i') == interpret) and (not art or e.get('a') == art):
                        return bereich + '/' + e['id']
        raise SystemExit('Posten nicht gefunden: %s %s' % (bereich, titel))
    W = [
        ('Fünf Nummer-eins-Hits hintereinander', 'Modern Talking schaffte 1985/86 fünf Nummer-eins-Hits in Folge – von „You’re My Heart, You’re My Soul“ bis „Atlantis Is Calling“.', zl_ziel('Fünf Nummer-eins-Hits')),
        ('Erst Steve Benson, dann Modern Talking', 'Bevor Modern Talking startete, sang Bohlen 1980/81 unter dem Namen Steve Benson eigene Singles – keine kam in die Top 100.', zl_ziel('Erste Solo-Single als Steve Benson')),
        ('Ein Instrumental als frühes Erfolgserlebnis', 'Ricky King spielte 1981 Bohlens „Halé, Hey Louise“ als Instrumental ein – Platz 14 in Deutschland.', zl_ziel('Ricky King veröffentlicht')),
        ('Die Melodie der Sportschau', 'Bohlen komponierte 1987 die Titelmelodie der ARD-Sportschau.', zl_ziel('Komponiert die Titelmelodie')),
        ('Ein Tatort mit Blue-System-Lied', 'Blue Systems „Silent Water“ war 1988 der Titelsong des Tatort „Moltke“.', zl_ziel('„Silent Water“')),
        ('Grand Prix für zwei Länder', '1989 gewannen Bohlens Lieder die Vorentscheidungen in Deutschland („Flieger“) und Österreich („Nur ein Lied“).', zl_ziel('Soundtrack „Rivalen der Rennbahn“')),
        ('Bonnie Tyler unter falschem Namen', 'Für Bonnie Tylers Alben 1991–1993 stand Bohlen teils als „Howard Houston“ und „Jennifer Blake“ in den Credits.', zl_ziel('Alben mit Bonnie Tyler')),
        ('Ein Nummer-eins-Hit für Chris Norman', '„Midnight Lady“ schrieb Bohlen 1986 für Chris Norman – für den Tatort „Der Tausch“. Das Lied kam auf Platz 1.', zl_ziel('Schreibt „Midnight Lady“')),
        ('Comeback 1998', 'Elf Jahre nach der Trennung kam Modern Talking 1998 zurück: „You’re My Heart, You’re My Soul ’98“ erreichte Platz 2, das Album „Back for Good“ Platz 1.', zl_ziel('Comeback von Modern Talking')),
        ('Zurück auf der Bühne nach 16 Jahren', 'Am 31. August 2019 stand Bohlen in der Zitadelle Spandau wieder auf der Bühne – 16 Jahre nach dem letzten Modern-Talking-Konzert.', None),
        ('Die Trennung auf offener Bühne', 'Beim Tourauftakt in Rostock am 7. Juni 2003 verkündete Bohlen vor 25.000 Zuschauern das Ende von Modern Talking.', None),
        ('Wettpate auf Mallorca', '„Wetten, dass..?“ kam 2007 aus Palma – Bohlen war Wettpate und sang mit Mark Medlock „You Can Get It“.', None),
        ('Die hohen Stimmen im Refrain', 'Die typischen hohen Refrains von Modern Talking sangen Studiosänger mit – u. a. Rolf Köhler, Michael Scholz und Detlef Wiedeke.', 'steckbrief/' + karten_id(S, 'steckbrief', 'Modern Talking')),
    ]
    for titel, text, ziel in W:
        if ziel is None:
            for e in P:
                if titel.startswith('Die Trennung') and e.get('z') == '2003-06-07':
                    ziel = 'auftritte/' + e['id']
                if titel.startswith('Wettpate') and e.get('z') == '2007-06-23' and 'Musikauftritt' in e['t']:
                    ziel = 'auftritte/' + e['id']
                if titel.startswith('Zurück auf der Bühne') and e.get('z') == '2019-08-31':
                    ziel = 'auftritte/' + e['id']
        if ziel is None:
            raise SystemExit('Wusstest-du ohne Ziel: ' + titel)
        S.wusst(text, ziel, titel=titel, eigen=True)

    # =================== Kacheln auf der Startseite ===================
    def posten_von(bereich):
        for b in S.d['bereiche']:
            if b['id'] == bereich:
                return [e for blk in b['bloecke'] for e in blk.get('posten', [])]
        return []
    eigen = posten_von('diskografie')
    zahl = lambda tag: sum(1 for e in eigen if tag in e['f'])
    S.d['kacheln'] = [
        {'titel': 'Diskografie', 'kurz': 'Alle Lieder, Alben, Videos', 'symbol': 'disc', 'ziel': 'diskografie', 'anzahl': len(eigen)},
        {'titel': 'Modern Talking', 'kurz': 'Singles, Alben, jeder Titel', 'symbol': 'figuren', 'ziel': 'diskografie?p=mt', 'anzahl': zahl('p:mt')},
        {'titel': 'Blue System', 'kurz': 'Singles, Alben, jeder Titel', 'symbol': 'note', 'ziel': 'diskografie?p=bs', 'anzahl': zahl('p:bs')},
        {'titel': 'Nummer-eins-Hits', 'kurz': 'Platz 1 in Deutschland', 'symbol': 'stern', 'ziel': 'diskografie?h=eins', 'anzahl': zahl('h:eins')},
        {'titel': 'Für andere', 'kurz': 'Lieder & Produktionen', 'symbol': 'stift', 'ziel': 'produktionen', 'anzahl': len(posten_von('produktionen'))},
        {'titel': 'Auftritte & Termine', 'kurz': 'TV, Konzerte, Karte', 'symbol': 'mikro', 'ziel': 'auftritte', 'anzahl': len(posten_von('auftritte'))},
        {'titel': 'Zeitleiste', 'kurz': 'Von Berne bis heute', 'symbol': 'uhr', 'ziel': 'zeitleiste', 'anzahl': len(L['zeitleiste'])},
        {'titel': 'Steckbrief', 'kurz': 'Leben, Firmen, Jury', 'symbol': 'ausweis', 'ziel': 'steckbrief'},
        {'titel': 'Frühe Bands & Pseudonyme', 'kurz': 'Monza, Steve Benson …', 'symbol': 'maske', 'ziel': 'namen', 'anzahl': len(L['fruehe_bands_und_veroeffentlichungen']) + len(ld['pseudonyme'])},
        {'titel': 'Quellen', 'kurz': 'Alles nachprüfen', 'symbol': 'kette', 'ziel': 'quellen'}]
    S.d['bereiche'] = marken_raus(S.d['bereiche'])
    S.d['wusstest'] = marken_raus(S.d['wusstest'])
    return S

def karten_id(S, bereich, titel):
    for b in S.d['bereiche']:
        if b['id'] == bereich:
            for blk in b['bloecke']:
                for k in blk.get('karten', []):
                    if k.get('titel') == titel:
                        return k['id']
    raise SystemExit('Karte nicht gefunden: ' + titel)
