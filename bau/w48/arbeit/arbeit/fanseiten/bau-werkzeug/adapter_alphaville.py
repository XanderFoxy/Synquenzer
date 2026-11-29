# Rohdaten daten/alphaville.json -> Normformat fanseite-1 (Alphaville & Marian Gold)
# Große Listen als Blocktyp „katalog“ (Suche, Filter, Aufklappen, Karte); Kauf-/Video-/Songtext-Links baut kern.js aus Interpret + Titel.
import re
from fs_hilfe import Seite
from musik_hilfe import (SUCH, SORTIERUNG, JAHRZEHNTE, CHARTS, datum, jahr_aus, jahrzehnt, chart_tags, charts_text, zeilen, posten, sortkey,
                         MARKE, marken_raus, fuer_leser, ohne_marken)
from musik_orte import orte_aus, karte_fuer

BOHLEN_SEITE = 'https://bohlen-archiv.pages.dev/'
_AUS = set()
_AUS_PRAEFIX = ['/hinweise/apple_music', '/hinweise/youtube',        # Bau-Hinweise zu den Suchlinks; die Regeln stehen in eigenen Worten unter „Quellen“
                '/marian_gold/privates_bewusst_weggelassen',            # Privates bleibt draußen
                '/konzerte/setlist_fm_beleg', '/format', '/stand', '/titel']

def auslassen(pfad, text):
    if pfad in _AUS or any(pfad == p or pfad.startswith(p + '/') for p in _AUS_PRAEFIX):
        return True
    if MARKE.search(text):
        return True          # Markennamen werden in Fließtexten umschrieben (marken_raus); der übrige Text steht unverändert da
    if re.search(r'/quellen\[\d+\]/name$', pfad):
        return True          # Quellen-Namen stehen als Titel in der Quellenliste (mit Adresse)
    if re.search(r'/(kuenstler|art|status|wer)$', pfad) and len(text) < 40:
        return True          # kurze Schlüssel -> Filter, Etikett oder Zeile im Eintrag
    if re.search(r'/titelliste\[\d+\]/anmerkung$', pfad) and text.startswith('Text: '):
        return True          # doppelt: steht schon als Zeile „Text“ beim Titel
    if re.match(r'^\d{4}-\d\d$', text):
        return True          # Monatsangabe -> „Dezember 1981“
    return False

def namen(x):
    if not x:
        return None
    return ', '.join(x) if isinstance(x, list) else x

def baue(a, info):
    _AUS.clear()
    S = Seite('alphaville', 'Alphaville', 'Die Band aus Münster & Marian Gold – seit 1982', 'Nov 2026',
              'Eine Fanseite mit eigenen Texten, kein offizielles Angebot. Nur offizielle Veröffentlichungen; jede Angabe mit Quelle.')
    S.quelle_meta('https://www.naturalearthdata.com/', titel='Natural Earth – gemeinfreie Kartendaten', art='Karte')
    def U(qs):
        """Quellen [{name,url}] -> Adressen (Titel werden einmal hinterlegt)."""
        out = []
        for q in qs or []:
            u = q.get('url') if isinstance(q, dict) else q
            if not u or not u.startswith('http'):
                continue
            if isinstance(q, dict) and u not in S.qmeta:
                n = re.sub(r' \(über Suchindex\)| \(Startseite laut Suchindex\)|; Seite selbst hier nicht abrufbar| laut Suchindex', '', q.get('name') or '')
                art = 'Offizielle Website' if 'alphaville.earth' in u or 'alphaville.info' in u else 'Fan-Archiv (nicht offiziell)' if 'Fan-Archiv' in n or 'michaelowencarroll' in u else 'Wikipedia' if 'wikipedia.org' in u else 'Veranstalter, Tickets & Presse'
                S.quelle_meta(u, titel=n or None, art=art)
            out.append(u)
        return out
    def Q(qs):
        return S.q(U(qs))

    E, G, D, K = a['entstehung'], a['marian_gold'], a['diskografie'], a['konzerte']

    # =================== Steckbrief ===================
    B = S.bereich('steckbrief', 'Steckbrief', 'Wer ist Alphaville?', 'ausweis')
    gruender = [m for m in E['mitglieder'] if 'Gründer' in m['rolle']]
    B.block('fakten', stil='ausweis', zeilen=[
        {'k': 'Gegründet', 'v': '1982 als Trio „Forever Young“, seit 1983 Alphaville'},
        {'k': 'Herkunft', 'v': E['herkunft']['text']},
        {'k': 'Gründer', 'v': ', '.join(m['name'] for m in gruender)},
        {'k': 'Heute', 'v': 'Marian Gold ist seit 2003 das letzte verbliebene Gründungsmitglied'},
        {'k': 'Bekannt für', 'v': '„Big in Japan“ (1984, Platz 1 in Deutschland), „Forever Young“, „Sounds Like a Melody“'},
    ], q=Q(E['herkunft']['quellen'] + E['bandname']['quellen']))
    B.karten([B.karte('Woher der Name kommt', E['bandname']['text'], q=U(E['bandname']['quellen']))], titel='Der Name')
    karten = []
    for i, m in enumerate(E['mitglieder']):
        det = zeilen(('Bürgerlicher Name', m.get('buergerlicher_name')), ('Geboren', m.get('geboren')))
        karten.append(B.karte(m['name'], m.get('hinweis'), unter=m['rolle'], chips=[{'t': '%s – %s' % (m['von'], m['bis'])}],
                              details=[{'k': k, 'v': v} for k, v in det] or None, q=U(m['quellen'])))
    B.karten(karten, titel='Mitglieder', intro='Feste Mitglieder und langjährige Musiker – mit Zeitraum. „heute“ = Stand November 2026.')
    B.block('punkte', titel='Frühere Tourmusiker', punkte=E['ehemalige_tourmusiker'], q=S.q(['https://en.wikipedia.org/wiki/Alphaville_(band)']))
    B.text('Diese Seite zeigt nur offizielle Veröffentlichungen und Remixe laut Wikipedia und Album-Credits: keine Fan-Remixe, keine KI-Versionen, keine Bootlegs. '
           'Songtexte stehen hier nicht – der Knopf „Songtext“ führt zu einem Anbieter mit Lizenz der Musikverlage. Fotos gibt es keine, weil kein freies Bild '
           'geprüft werden konnte; Albumcover sind geschützt.', titel='Nur Offizielles', ton='hinweis')
    v = a['verbindung_dieter_bohlen']
    gep = '; '.join(fuer_leser(g['was']) for g in v['geprueft'])
    B.text('%s Geprüft: %s. %s' % (v['aussage'], gep, fuer_leser(v['verwechslungsgefahr'])),
           titel='Und Dieter Bohlen?', ton='frage', q=U([q for g in v['geprueft'] for q in g['quellen']]))
    _AUS.update({'/verbindung_dieter_bohlen/aussage', '/verbindung_dieter_bohlen/verwechslungsgefahr', '/verbindung_dieter_bohlen/ergebnis'})
    _AUS.update('/verbindung_dieter_bohlen/geprueft[%d]/was' % i for i in range(len(v['geprueft'])))
    B.block('punkte', titel='Nur Berührungspunkte', punkte=[x['text'] for x in v['nur_beruehrungspunkte']],
            q=Q([q for x in v['nur_beruehrungspunkte'] for q in x['quellen']]))
    B.block('links', titel='Zur Bohlen-Fanseite', links=[{'t': 'Dieter Bohlen, Modern Talking & Blue System – Fan-Archiv', 'u': BOHLEN_SEITE}])
    WEB = {'https://www.alphaville.earth/': 'Offizielle Website der Band', 'https://www.alphaville.info/': 'Band-Neuigkeiten („Moonbase“)',
           'https://www.alphaville.org/': 'Fan-Forum', 'https://music.apple.com/de/artist/alphaville/4157274': 'Alphaville beim Musikdienst (Künstlerseite)'}
    B.block('links', titel='Weblinks', links=[{'t': WEB.get(w['url'], ohne_marken(w['name'])), 'u': w['url']} for w in a['weblinks']])
    _AUS.update('/weblinks[%d]/name' % i for i, w in enumerate(a['weblinks']))

    # =================== Zeitleiste ===================
    B = S.bereich('zeitleiste', 'Zeitleiste', 'Von Herford bis heute', 'uhr')
    zl = []
    for z in E['zeitleiste']:
        zl.append(B.karte(None, z['ereignis'] + (' – ' + z['hinweis'] if z.get('hinweis') else ''), jahr=datum(z['datum']),
                          plakette={'t': 'Angaben widersprüchlich', 'ton': 'gelb'} if z.get('hinweis') else None, q=U(z['quellen'])))
    B.karten(zl, typ='zeitleiste')
    def zl_ziel(anfang):
        for k in zl:
            if k['text'].startswith(anfang):
                return 'zeitleiste/' + k['id']
        raise SystemExit('Zeitleiste: nicht gefunden ' + anfang)

    # =================== Marian Gold ===================
    B = S.bereich('gold', 'Marian Gold', 'Stimme und Texter der Band', 'mikro')
    gb = G['geburt']
    B.block('fakten', titel='Marian Gold', zeilen=[{'k': 'Geboren', 'v': '%s in %s' % (datum(gb['datum']), gb['ort'])},
                                                    {'k': 'Bürgerlicher Name', 'v': G['buergerlicher_name']},
                                                    {'k': 'Bei Alphaville', 'v': 'Gesang und Texte, seit 1982'}], q=Q(gb['quellen']))
    _AUS.update({'/marian_gold/name'})
    B.karten([B.karte('Die Stimme', G['stimme'], q=U(G['quellen']))])
    B.block('punkte', titel='Werdegang', punkte=G['werdegang'], q=Q(G['quellen']))
    B.text('Golds Soloalben und -singles stehen in der Diskografie unter „Marian Gold solo“, seine Gastauftritte unter „Mitwirkungen“.', ton='hinweis')
    B.block('links', titel='Weiter', links=[{'t': 'Diskografie: Marian Gold solo', 'u': '#/b/diskografie?p=gold'}, {'t': 'Mitwirkungen', 'u': '#/b/mitwirkungen'}])

    # =================== Diskografie ===================
    B = S.bereich('diskografie', 'Diskografie', 'Singles, Alben, jeder Titel, Remixe', 'disc')
    P = []
    def art_key(art):
        a_ = art.lower()
        if 'remix-single' in a_ or 'promo' in a_:
            return 'promo'
        if a_.startswith('single'):
            return 'single'
        if 'studio' in a_ or 'solo' in a_:
            return 'album'
        if 'live' in a_ or 'video' in a_:
            return 'live'
        if 'remix' in a_:
            return 'remix'
        return 'kompi'
    def yt(x):
        return (x.get('youtube') or {}).get('offiziell_url')
    for i, x in enumerate(D['singles']):
        pf = '/diskografie/singles[%d]' % i
        y_ = x.get('youtube') or {}
        if y_.get('beleg'):
            _AUS.add(pf + '/youtube/beleg')
        P.append(posten(id='s%d' % (i + 1), t=x['titel'], i=x.get('kuenstler') or 'Alphaville', j=x['jahr'], z=sortkey(x.get('datum'), x['jahr']), a=x['art'],
                        al=x.get('album'), c=x.get('chart_de'), f=['p:av', 'a:' + art_key(x['art'])] + jahrzehnt(x['jahr']) + chart_tags(x.get('chart_de')),
                        d=zeilen(('Autoren', namen(x.get('autoren'))), ('Produzenten', namen(x.get('produzenten'))), ('Erschienen', datum(x.get('datum')) or str(x['jahr'])),
                                 ('Album', x.get('album')), ('Label', x.get('label')), ('Charts DE', charts_text(x.get('chart_de'))), ('B-Seite', x.get('b_seite')),
                                 ('Video-Regie', x.get('video_regie')), ('Video', y_.get('beleg') and 'Offizieller Link laut ' + y_['beleg']), ('Hinweis', x.get('hinweis'))),
                        v=yt(x), lk='kvt', s=('Alphaville ' if 'Alphaville' not in (x.get('kuenstler') or '') else (x.get('kuenstler') or '').replace(',', '') + ' ') + x['titel'] if False else None,
                        q=Q(x['quellen'])))
    def album(x, pf, aid, proj, interpret, plak_tl=None):
        tl = x.get('titelliste') or []
        def tl_zeile(n, t):
            wer = [t.get('autoren') and 'Autoren: ' + t['autoren'], t.get('musik') and 'Musik: ' + t['musik'], t.get('text') and 'Text: ' + t['text'],
                   t.get('herkunft') and 'Ursprung: ' + t['herkunft'], t.get('anmerkung')]
            wer = [w for w in wer if w]
            if t.get('anmerkung') and t.get('text') and t['anmerkung'] == 'Text: ' + t['text']:
                wer = [w for w in wer if w != t['anmerkung']]
            return '%d. %s%s%s' % (n, t['titel'], ' (%s)' % t['laenge'] if t.get('laenge') else '', ' – ' + '; '.join(wer) if wer else '')
        y_ = x.get('youtube') or {}
        if y_.get('beleg'):
            _AUS.add(pf + '/youtube/beleg')
        P.append(posten(id=aid, t=x['titel'], i=interpret, j=x['jahr'], z=sortkey(x.get('datum'), x['jahr']), a=x['art'], c=x.get('chart_de'),
                        f=['p:' + proj, 'a:' + art_key(x['art'])] + jahrzehnt(x['jahr']) + chart_tags(x.get('chart_de')),
                        d=zeilen(('Erschienen', datum(x.get('datum')) or str(x['jahr'])), ('Label', x.get('label')), ('Autoren', namen(x.get('autoren'))),
                                 ('Produzenten', namen(x.get('produzenten'))), ('Charts DE', charts_text(x.get('chart_de'))), ('Hinweis', x.get('hinweis')),
                                 ('Titelliste', [tl_zeile(n + 1, t) for n, t in enumerate(tl)]), ('Beleg der Titelliste', x.get('titelliste_beleg'))),
                        v=yt(x), lk='kv', s=interpret + ' ' + x['titel'], q=Q(x['quellen'])))
        if art_key(x['art']) not in ('album', 'live') or not tl:
            return
        for n, t in enumerate(tl):
            wer = zeilen(('Autoren', t.get('autoren')), ('Musik', t.get('musik')), ('Text', t.get('text')),
                         ('Autoren (Album)', None if (t.get('autoren') or t.get('musik') or t.get('text')) else (x.get('autoren') if isinstance(x.get('autoren'), str) and not x['autoren'].startswith('Musik/Text je Titel') else None)))
            P.append(posten(id='%s-t%d' % (aid, n + 1), t=t['titel'], i=interpret, j=x['jahr'], z=sortkey(x.get('datum'), x['jahr'], n + 1), a='Albumtitel',
                            al=x['titel'], f=['p:' + proj, 'a:titel'] + jahrzehnt(x['jahr']), p=plak_tl,
                            d=zeilen(('Album', '%s (%s), Titel %d' % (x['titel'], x['jahr'], n + 1)), ('Länge', t.get('laenge'))) + wer +
                              zeilen(('Ursprung', t.get('herkunft')), ('Anmerkung', t.get('anmerkung') if t.get('anmerkung') != 'Text: ' + (t.get('text') or '') else None),
                                     ('Produzenten', namen(x.get('produzenten')))),
                            lk='kvt', q=Q(x['quellen'])))
    for i, x in enumerate(D['alben']):
        album(x, '/diskografie/alben[%d]' % i, 'a%d' % (i + 1), 'av', x.get('kuenstler') or 'Alphaville')
    for i, x in enumerate(D['offizielle_remixe']):
        pf = '/diskografie/offizielle_remixe[%d]' % i
        j = x.get('jahr')
        P.append(posten(id='r%d' % (i + 1), t=x['titel'], i='Alphaville', j=j, z=sortkey(None, j) if j else '9999', a='Offizieller Remix',
                        f=['p:av', 'a:remix'] + jahrzehnt(j),
                        d=zeilen(('Remix von', x.get('remixer')), ('Erschienen auf', x.get('erschienen_auf')), ('Jahr', None if j else 'nicht angegeben'), ('Hinweis', x.get('hinweis'))),
                        v=yt(x), lk='kv', q=Q(x['quellen'])))
    gs = D['marian_gold_solo']
    for i, x in enumerate(gs['alben']):
        fan = 'Fan-Archiv' in (x.get('titelliste_beleg') or '')
        album(x, '/diskografie/marian_gold_solo/alben[%d]' % i, 'g-a%d' % (i + 1), 'gold', 'Marian Gold',
              plak_tl={'t': 'Titelliste laut Fan-Archiv', 'ton': 'gelb'} if fan else None)
    for i, x in enumerate(gs['singles']):
        such = 'Wolf Maahn ' + x['titel'] if x['titel'].startswith('Tschernobyl') else None
        P.append(posten(id='g-s%d' % (i + 1), t=x['titel'], i='Marian Gold', j=x['jahr'], z=sortkey(None, x['jahr']), a='Single (solo)', c=x.get('chart_de'),
                        f=['p:gold', 'a:single'] + jahrzehnt(x['jahr']) + chart_tags(x.get('chart_de')),
                        d=zeilen(('Hinweis', x.get('hinweis')), ('Charts DE', charts_text(x.get('chart_de')))), v=yt(x), lk='kvt', s=such, q=Q(x['quellen'])))
    B.block('katalog', titel='Alle Veröffentlichungen', intro='Singles, Alben, jeder Albumtitel mit Musik- und Text-Autoren, offizielle Remixe – dazu Marian Gold solo. '
            'Antippen zeigt alle Angaben und die Links: Original kaufen, Video, Songtext.', platzhalter='Lied, Album oder Jahr suchen', wort='Einträge', wort1='Eintrag',
            gruppen=[{'k': 'p', 't': 'Projekt', 'w': [['av', 'Alphaville'], ['gold', 'Marian Gold solo']]},
                     {'k': 'a', 't': 'Art', 'w': [['single', 'Singles'], ['promo', 'Promo- & Remix-Singles'], ['album', 'Studioalben'], ['titel', 'Albumtitel'],
                                                  ['live', 'Live & Video'], ['kompi', 'Best-of & Boxen'], ['remix', 'Offizielle Remixe']]},
                     {'k': 'j', 't': 'Jahrzehnt', 'w': JAHRZEHNTE[1:]}, {'k': 'h', 't': 'Charts', 'w': CHARTS}],
            sortierung=SORTIERUNG, such=SUCH, posten=P)
    B.text(a['hinweise']['urheberrecht'], titel='Songtexte', ton='hinweis')

    # =================== Mitwirkungen ===================
    B = S.bereich('mitwirkungen', 'Mitwirkungen', 'Gastauftritte, Benefiz, Film, Oper', 'figuren')
    P = []
    for i, x in enumerate(a['mitwirkungen']['eintraege']):
        j = jahr_aus(x['jahr'])
        wer = x['wer']
        fk = ['w:av'] if wer.startswith('Alphaville') else ['w:gold'] if wer.startswith('Marian Gold') else ['w:andere']
        titel = x.get('titel')
        P.append(posten(id='m%d' % (i + 1), t=titel or x['projekt'], i=wer, j=j, z=sortkey(None, j), a=x['rolle'] if len(x['rolle']) < 40 else 'Mitwirkung',
                        ot=x['projekt'] if titel else None, c=x.get('chart_de'), f=fk + jahrzehnt(j) + chart_tags(x.get('chart_de')),
                        d=zeilen(('Wann', str(x['jahr'])), ('Wer', wer), ('Projekt', x['projekt']), ('Rolle', x['rolle']), ('Charts DE', charts_text(x.get('chart_de'))),
                                 ('Hinweis', x.get('hinweis'))),
                        v=yt(x), lk='kv' if titel else '', s=(x['projekt'].split(' (')[0].split(' – ')[0] + ' ' + titel) if titel else None, q=Q(x['quellen'])))
    B.block('katalog', titel='Wo Alphaville und Marian Gold mitwirkten', intro='Benefiz-Projekte, Filmmusik, Duette, Oper, Fernsehen – chronologisch.',
            platzhalter='Projekt oder Titel suchen', wort='Mitwirkungen', wort1='Mitwirkung',
            gruppen=[{'k': 'w', 't': 'Wer', 'w': [['av', 'Alphaville'], ['gold', 'Marian Gold'], ['andere', 'Andere Mitglieder']]}, {'k': 'j', 't': 'Jahrzehnt', 'w': JAHRZEHNTE[1:]}],
            sortierung=[['zeit', 'Älteste zuerst'], ['neu', 'Neueste zuerst']], such=SUCH, posten=P)
    cv = a['mitwirkungen']['coverversionen_anderer']
    B.text(cv['hinweis'], titel='Coverversionen anderer', q=U(cv['quellen']))

    # =================== Konzerte ===================
    B = S.bereich('konzerte', 'Konzerte & Termine', 'Chronik, Karte, nächste Termine', 'kalender')
    karten = []
    for i, x in enumerate(K['kommende_termine']):
        txt = x['anlass'] + ('. ' + x['uhrzeit'] if x.get('uhrzeit') else '') + ('. ' + x['hinweis'] if x.get('hinweis') else '')
        tick = [q['url'] for q in x['quellen'] if 'alphaville.earth' not in q['url']]
        links = [{'t': 'Termin & Tickets prüfen', 'u': tick[0]}] if tick else []
        links.append({'t': 'Offizielle Terminliste', 'u': K['offizielle_seite']})
        karten.append(B.karte('%s · %s' % (datum(x['datum']), x['ort']), txt, unter=x.get('halle'), chips=[{'t': 'Stand ' + datum(K['stand'])}, {'t': x['beleg_art']}],
                              links=links, q=U(x['quellen'])))
    B.karten(karten, titel='Nächste Termine', intro='Stand 29.11.2026 – Termine können sich ändern. Vor dem Kauf immer auf der offiziellen Seite prüfen.')
    B.text(K['hinweis'], titel='Woher die Termine stammen', ton='unsicher')
    P, alle_orte = [], []
    ST = {'stattgefunden': 'live', 'TV-Auftritt': 'tv', 'Gastauftritt': 'gast', 'abgesagt': 'ab', 'nicht gespielt': 'ab'}
    for i, x in enumerate(K['chronologie']):
        pf = '/konzerte/chronologie[%d]' % i
        j = jahr_aus(x['datum'])
        o = orte_aus(x['ort'])
        alle_orte += o
        st = x['status']
        fs = ST.get(st, 'offen')
        if st.startswith('gestern'):
            st = 'angekündigt für den 28.11.2026 (Durchführung nicht geprüft)'
        plak = {'t': 'abgesagt', 'ton': 'rot'} if fs == 'ab' else {'t': 'Durchführung nicht geprüft', 'ton': 'gelb'} if fs == 'offen' else \
            {'t': 'Ort unsicher', 'ton': 'gelb'} if x.get('hinweis') and 'nicht eindeutig' in x['hinweis'] else None
        P.append(posten(id='k%d' % (i + 1), t=x['anlass'], i='Marian Gold' if x['anlass'].startswith('Marian Gold') else 'Alphaville', j=j, z=sortkey(x['datum'], j),
                        a=st, ot=x['ort'], o=o, f=['s:' + fs] + jahrzehnt(j), p=plak,
                        d=zeilen(('Wann', datum(x['datum'])), ('Wo', x['ort']), ('Status', st), ('Hinweis', x.get('hinweis'))),
                        l=[['Setlisten suchen', x['setlist_fm']]] if x.get('setlist_fm') else None, q=Q(x['quellen'])))
    B.block('katalog', titel='Chronik der Konzerte', intro='Vom ersten Auftritt 1981 bis heute. Mit „Karte“ siehst du, wo – Punkt antippen zeigt die Konzerte dort.',
            platzhalter='Ort, Tour oder Jahr suchen', wort='Einträge', wort1='Eintrag',
            gruppen=[{'k': 's', 't': 'Status', 'w': [['live', 'Gespielt'], ['tv', 'Fernsehen'], ['gast', 'Gastauftritt'], ['ab', 'Abgesagt'], ['offen', 'Angekündigt']]},
                     {'k': 'j', 't': 'Jahrzehnt', 'w': JAHRZEHNTE[1:]}],
            sortierung=[['zeit', 'Älteste zuerst'], ['neu', 'Neueste zuerst']], karte=karte_fuer(alle_orte), posten=P)
    ng = K['nie_in_grossbritannien']
    B.karten([B.karte('Nie in Großbritannien', ng['text'], q=U(ng['quellen']))], titel='Kurios')
    B.block('links', titel='Selbst nachsehen', links=[{'t': 'Offizielle Website (Termine)', 'u': K['offizielle_seite']},
                                                       {'t': 'Setlisten-Archiv: Alphaville', 'u': K['setlist_fm_kuenstlerseite']}])
    _AUS.update({'/konzerte/offizielle_seite', '/konzerte/setlist_fm_kuenstlerseite'})

    # =================== Quellen ===================
    B = S.bereich('quellen', 'Quellen', 'Alles nachprüfen', 'kette')
    h = a['hinweise']
    B.block('punkte', titel='Wie die Angaben entstanden', punkte=[h['quellenlage'], h['fan_quellen']])
    B.block('punkte', titel='Regeln dieser Seite', punkte=[
        'Nur offizielle Veröffentlichungen und Remixe – keine Fan-Remixe, keine KI-Versionen, keine Bootlegs.',
        'Keine Songtexte: Der Songtext-Knopf führt zur Suche bei einem Anbieter mit Lizenz der Musikverlage.',
        '„Offizielles Video“ nur, wenn Wikipedia das Musikvideo verlinkt; sonst ein Suchlink.',
        'Alle Kauf-, Video- und Songtext-Knöpfe sind Suchlinks, keine Partner- oder Werbelinks. Niemand verdient an einem Klick.',
        'Angaben aus Fan-Archiven sind als „nicht offiziell“ markiert.'], stil='haken')
    B.text('Die Karte der Konzerte ist selbst gezeichnet aus den gemeinfreien Natural-Earth-Daten; die Lage der Orte stammt aus den Wikipedia-Artikeln der Städte.',
           titel='Zur Karte', ton='hinweis', q=['https://www.naturalearthdata.com/'])
    B.block('quellen', titel='Alle Quellen')

    # =================== Wusstest du? ===================
    def p_ziel(bereich, titel):
        for b in S.d['bereiche']:
            if b['id'] == bereich:
                for blk in b['bloecke']:
                    for e in blk.get('posten', []) + blk.get('karten', []):
                        if e.get('t', e.get('titel')) == titel:
                            return bereich + '/' + e['id']
        raise SystemExit('nicht gefunden: %s %s' % (bereich, titel))
    W = [
        ('Benannt nach einem Science-Fiction-Film', 'Der Bandname stammt von Jean-Luc Godards Film „Alphaville“ (1965). Vorher hieß das Trio „Forever Young“.', p_ziel('steckbrief', 'Woher der Name kommt')),
        ('„Big in Japan“ ist älter als die Band', 'Marian Gold schrieb „Big in Japan“ nach eigener Aussage schon 1979 – Jahre bevor es Alphaville gab.', zl_ziel('Gold schreibt nach eigener Aussage')),
        ('Zehn Jahre ohne Konzert', 'Nach dem ersten Auftritt Silvester 1982 im Forum Enger spielte die Band zehn Jahre lang kein Konzert.', zl_ziel('Erster und für zehn Jahre')),
        ('Comeback auf der Bühne in Beirut', 'Das erste Konzert nach zehn Jahren gab Alphaville 1993 in Beirut – auf Einladung der deutschen Botschaft.', zl_ziel('Erstes Konzert seit zehn Jahren')),
        ('Nie in Großbritannien', 'Trotz der Erfolge in Großbritannien ist Alphaville laut Wikipedia dort nie aufgetreten.', p_ziel('konzerte', 'Nie in Großbritannien')),
        ('Nummer 1 in zwei Welten', '„Big in Japan“ kam 1984 in Deutschland auf Platz 1 – und auch auf Platz 1 der US-Dance-Charts.', p_ziel('diskografie', 'Big in Japan')),
        ('Streicher aus der Oper', 'Die Streicher am Ende von „Sounds Like a Melody“ spielte laut Wikipedia ein Ensemble der Deutschen Oper Berlin unter Wolfgang Loos.', p_ziel('diskografie', 'Sounds Like a Melody')),
        ('Eine Box mit nur 5000 Stück', 'Die Box „Dreamscapes“ (1999) hat 8 CDs und war auf 5000 Stück limitiert.', zl_ziel('Box „Dreamscapes“')),
        ('Mit großem Orchester', 'Für „Eternally Yours“ (2022) nahm die Band ihre Lieder mit dem Deutschen Filmorchester Babelsberg neu auf – Platz 2 in Deutschland.', zl_ziel('Achtes Studioalbum')),
        ('Ein Hit wird neu entdeckt', '2024 wurde „Forever Young“ von einer neuen Generation im Netz wiederentdeckt; im selben Jahr kam die Fassung mit David Guetta & Ava Max auf Platz 10.', zl_ziel('„Forever Young“ wird über')),
        ('Hartwig wird Marian', 'Marian Gold heißt mit bürgerlichem Namen Hartwig Schierbaum; geboren 1954 in Herford.', zl_ziel('Marian Gold wird als Hartwig')),
        ('Ohne Gage gegen die WAA', 'Beim Anti-WAAhnsinns-Festival 1986 in Burglengenfeld trat Marian Gold ohne Gage auf – vor rund 100.000 Menschen.', p_ziel('konzerte', K['chronologie'][3]['anlass'])),
        ('Erste US-Konzerte in Utah', 'Ihre ersten Konzerte in den USA gab die Band 1999 in Salt Lake City; der Mitschnitt erschien als DVD „Little America“.', zl_ziel('Erste US-Konzerte')),
    ]
    for titel, text, ziel in W:
        S.wusst(text, ziel, titel=titel, eigen=True)

    # =================== Kacheln ===================
    def posten_von(bereich):
        for b in S.d['bereiche']:
            if b['id'] == bereich:
                return [e for blk in b['bloecke'] for e in blk.get('posten', [])]
        return []
    disk = posten_von('diskografie')
    zahl = lambda tag: sum(1 for e in disk if tag in e['f'])
    S.d['kacheln'] = [
        {'titel': 'Diskografie', 'kurz': 'Alle Lieder, Alben, Remixe', 'symbol': 'disc', 'ziel': 'diskografie', 'anzahl': len(disk)},
        {'titel': 'Singles', 'kurz': 'Von „Big in Japan“ bis heute', 'symbol': 'note', 'ziel': 'diskografie?a=single', 'anzahl': zahl('a:single')},
        {'titel': 'Studioalben', 'kurz': 'Mit allen Titeln & Autoren', 'symbol': 'buch', 'ziel': 'diskografie?a=album', 'anzahl': zahl('a:album')},
        {'titel': 'Offizielle Remixe', 'kurz': 'Maxi-Versionen & Remixer', 'symbol': 'mischen', 'ziel': 'diskografie?a=remix', 'anzahl': zahl('a:remix')},
        {'titel': 'Konzerte & Termine', 'kurz': 'Chronik, Karte, Termine', 'symbol': 'kalender', 'ziel': 'konzerte', 'anzahl': len(posten_von('konzerte')) + len(K['kommende_termine'])},
        {'titel': 'Marian Gold', 'kurz': 'Stimme, Texte, Solo', 'symbol': 'mikro', 'ziel': 'gold'},
        {'titel': 'Zeitleiste', 'kurz': 'Von Herford bis heute', 'symbol': 'uhr', 'ziel': 'zeitleiste', 'anzahl': len(E['zeitleiste'])},
        {'titel': 'Steckbrief & Mitglieder', 'kurz': 'Name, Gründer, Besetzung', 'symbol': 'ausweis', 'ziel': 'steckbrief', 'anzahl': len(E['mitglieder'])},
        {'titel': 'Mitwirkungen', 'kurz': 'Benefiz, Film, Duette', 'symbol': 'figuren', 'ziel': 'mitwirkungen', 'anzahl': len(posten_von('mitwirkungen'))},
        {'titel': 'Quellen', 'kurz': 'Alles nachprüfen', 'symbol': 'kette', 'ziel': 'quellen'}]
    S.d['bereiche'] = marken_raus(S.d['bereiche'])
    S.d['wusstest'] = marken_raus(S.d['wusstest'])
    return S
