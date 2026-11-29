# Rohdaten daten/garfield.json -> Normformat fanseite-1
import json, re
from fs_hilfe import Seite, satz, commons_bild

def qs(x):
    return [x.get('quelle'), x.get('weitere_quellen'), x.get('quellen')]

def datum(d):
    m = re.match(r'^(\d{4})-(\d\d)-(\d\d)$', d or '')
    return '%s.%s.%s' % (m.group(3), m.group(2), m.group(1)) if m else d

def spiel_plakette(st):
    s = st.lower()
    if s.startswith('entfernt'):
        return {'t': 'aus dem Store entfernt', 'ton': 'rot'}
    if s.startswith('keine updates'):
        return {'t': 'keine Updates mehr', 'ton': 'gelb'}
    if s.startswith('nie erschienen'):
        return {'t': 'nie erschienen', 'ton': 'grau'}
    if s.startswith('nur'):
        return {'t': 'nur noch gebraucht', 'ton': 'gelb'}
    if s.startswith('erhältlich') or 'ist erhältlich' in s:
        return {'t': 'erhältlich', 'ton': 'gruen'}
    return {'t': 'unbekannt', 'ton': 'grau'}

def baue(roh, info):
    g = roh
    m = g['meta']
    S = Seite('garfield', 'Garfield', 'Das große Fan-Lexikon', 'Nov 2026', m['hinweis'])
    for q in g['quellen']:
        S.quelle_meta(q['url'], art=q['art'])
    # Bilder
    bild_zu = {}
    for b in g['bilder']:
        name = b['datei_url'].split('/')[-1]
        import urllib.parse
        i = info.get(urllib.parse.unquote(name), {})
        src, alt, w, h = commons_bild(b['datei_url'], i)
        S.bild(b['id'], src=src, alt_src=alt, w=w, h=h, titel=b['titel'], urheber=b['urheber'], lizenz=b['lizenz'],
               lizenz_url=b.get('lizenz_url'), seite=b['seite_url'])
        bild_zu.setdefault(b['passt_zu'], []).append(b['id'])
    def bilder_fuer(schluessel):
        return bild_zu.pop(schluessel, None)

    sb = g['steckbrief']
    B = S.bereich('steckbrief', 'Steckbrief', 'Wer ist der Kater?', 'ausweis')
    B.block('fakten', stil='ausweis', zeilen=[
        {'k': 'Name', 'v': sb['name']}, {'k': 'Was', 'v': sb['was']},
        {'k': 'Geburtstag', 'v': sb['geburtstag_in_der_geschichte']}, {'k': 'Besitzer', 'v': sb['besitzer']},
        {'k': 'Spricht er?', 'v': sb['sprechen']}], q=S.q(sb['quellen']), bilder=bilder_fuer('steckbrief'))
    B.block('fakten', stil='mag', zeilen=[{'k': 'Mag', 'chips': sb['mag']}, {'k': 'Hasst', 'chips': sb['hasst']}])
    B.block('fakten', titel='Wie alles anfing', zeilen=[
        {'k': 'Schöpfer', 'v': sb['schoepfer']}, {'k': 'Erster Strip', 'v': sb['erster_strip']},
        {'k': 'Vorläufer', 'v': sb['vorlaeufer']}, {'k': 'Namensgeber', 'v': sb['namensgeber']},
        {'k': 'Davis’ erster Versuch', 'v': sb['jim_davis_erster_versuch']}])
    B.block('fakten', titel='Garfield heute', zeilen=[
        {'k': 'Rechte', 'v': sb['rechte_heute']}, {'k': 'Vertrieb an Zeitungen', 'v': sb['vertrieb_zeitungen']},
        {'k': 'Rekord', 'v': sb['rekord']}, {'k': 'Fanartikel', 'v': sb['merchandise']}])
    B.block('fakten', titel='Stimmen', zeilen=[
        {'k': 'Original', 'liste': sb['stimmen_original']}, {'k': 'Deutsch', 'liste': sb['stimmen_deutsch']},
        {'k': 'Deutsche Namen', 'v': sb['deutsche_namen']}])

    B = S.bereich('zeitleiste', 'Zeitleiste', '1945 bis heute', 'uhr')
    karten = []
    for z in g['zeitleiste']:
        karten.append(B.karte(z['titel'], z['text'], jahr=z['jahr'], q=qs(z), bilder=bilder_fuer('zeitleiste:' + z['jahr'])))
    B.karten(karten, typ='zeitleiste')

    B = S.bereich('macher', 'Macher & Werkstatt', 'Wer zeichnet Garfield?', 'stift')
    es = g['entstehung_strip']
    B.text(es['kurz'], titel='Zeichnet Jim Davis alles allein?', ton='frage', q=es['quellen'])
    karten = [B.karte(x['name'], x['text'], unter=x['rolle'], q=qs(x), bilder=bilder_fuer('macher:' + x['name']))
              for x in g['macher']]
    B.karten(karten, titel='Das Team')
    B.block('schritte', titel='So entsteht ein Strip', schritte=[{'titel': s['schritt'], 'text': s['text']} for s in es['schritte']],
            bilder=bilder_fuer('entstehung_strip'))
    B.text(es['politik'], titel='Keine Politik')
    B.text(es['hinweis'], ton='unsicher')

    B = S.bereich('figuren', 'Figuren', 'Jon, Odie, Nermal & Co.', 'figuren')
    karten = []
    for f in g['figuren']:
        chips = [{'t': 'erster Auftritt ' + datum(f['erster_auftritt'])}] if f.get('erster_auftritt') else []
        unter = f['art']
        if f.get('deutsch') and f['deutsch'] != f['name']:
            unter += ' · deutsch: ' + f['deutsch']
        karten.append(B.karte(f['name'], f['text'], unter=unter, chips=chips, q=qs(f)))
    B.karten(karten)

    c = g['comics']
    B = S.bereich('comics', 'Comics & Strips', 'Erster Strip, Bände, Archive', 'heft')
    e = c['erster_strip']
    B.karten([B.karte('Der allererste Strip', e['text'], unter=datum(e['datum']), links=[{'t': 'Im offiziellen Archiv ansehen', 'u': e['link']}],
                      mehr=e['hinweis'], q=[e['link']])], titel='Wie alles begann')
    B.text(c['syndikation']['text'], titel='Wie kommt der Strip in die Zeitung?', q=c['syndikation']['quellen'])
    zeilen = []
    for z in c['zeitungen_weltweit']:
        n = re.search(r'(\d[\d.]*)', z['anzahl'])
        zeilen.append({'k': z['jahr'], 'v': z['anzahl'], 'zahl': int(n.group(1).replace('.', '')) if n else 0})
    B.block('balken', titel='In wie vielen Zeitungen?', zeilen=zeilen, q=S.q(c['zeitungen_quelle']))
    B.text(c['format'], titel='Das Format')
    B.karten([B.karte(x['titel'], x['text'], q=qs(x)) for x in c['sammelbaende']], titel='Sammelbände')
    B.block('links', titel='Offizielle Archive', links=[{'t': x['titel'], 'u': x['url']} for x in c['offizielle_archive']])
    B.text(c['archiv_hinweis'], ton='unsicher')

    d = g['deutschland']
    B = S.bereich('deutschland', 'Deutschland & Hefte', 'Das Monatsheft 1986–1994', 'flagge')
    B.text(d['kurz'])
    B.karten([B.karte(x['reihe'], x['text'], unter=x['verlag'] + ' · ' + x['zeitraum'], q=qs(x)) for x in d['hefte']],
             titel='Die Hefte')
    w = d['warum_eingestellt']
    B.text(w['text'], titel='Warum gibt es das Heft nicht mehr?', ton='frage', plakette={'t': w['status'], 'ton': 'grau'})
    B.karten([B.karte(x['reihe'], x['text'], unter=x['verlag'] + ' · ' + x['zeitraum'], q=qs(x),
                      einordnung={'t': x['status'], 'ton': 'gelb'} if x.get('status') else None) for x in d['buecher']],
             titel='Die Bücher')
    B.text(d['heute'], titel='Und heute?')
    B.karten([B.karte(x['titel'], x['text'], q=qs(x)) for x in d['hoerspiele_tv']], titel='Hörspiele, Fernsehen & mehr')
    stimmen_bilder = bilder_fuer('deutschland:deutsche_stimmen') or []
    karten = []
    for x in d['deutsche_stimmen']:
        nach = x['wer'].split()[-1].lower()
        bb = [b for b in stimmen_bilder if b.startswith(nach)]
        karten.append(B.karte(x['wer'], x['wofuer'], bilder=bb, q=[d.get('deutsche_stimmen_quelle')]))
    B.karten(karten, titel='Deutsche Stimmen')

    B = S.bereich('tv', 'TV & Film', 'Serien, Specials, Kino', 'tv')
    karten = []
    for x in g['tv_film']:
        chips = [{'t': 'deutsch: ' + x['deutsch']}] if x.get('deutsch') else []
        karten.append(B.karte(x['titel'], x['text'], unter=x['jahr'] + ' · ' + x['art'], chips=chips, q=qs(x),
                              bilder=bilder_fuer('tv_film:' + x['titel'])))
    B.karten(karten)

    B = S.bereich('spiele', 'Spiele', 'Was es gab und was es noch gibt', 'spiel')
    B.text(g['spiele_hinweis']['warum_spiele_verschwinden'], titel='Warum gute Spiele verschwinden', ton='frage',
           q=g['spiele_hinweis']['quellen'])
    karten = []
    for x in g['spiele']:
        unter = ' · '.join(v for v in [x['jahr'], x['plattform'], x.get('entwickler')] if v)
        pl = spiel_plakette(x['status'])
        mehr = x['status'] if len(x['status']) > 30 else None
        gruppe = pl['t']
        if not mehr:
            pl = {'t': x['status'], 'ton': pl['ton']}
        chips = []
        if 'Fattest' in x['titel']:
            chips.append({'t': 'das Urlaubs-Fressspiel', 'ton': 'akzent'})
        karten.append(B.karte(x['titel'], x['warum_besonders'], unter=unter, plakette=pl, mehr=mehr, chips=chips, f=gruppe, q=qs(x)))
    B.karten(karten, titel='Alle Spiele', filter='plakette')
    bl = g['spiele_bestenliste']
    B.block('punkte', titel='Die Fan-Lieblinge', punkte=bl['fuer_fans'], stil='rang')
    B.block('punkte', titel='Kurioses aus der Spielegeschichte', punkte=bl['kurios'])
    B.text(bl['hinweis'], ton='unsicher')

    B = S.bereich('buecher', 'Bücher & Kochbücher', 'Bände, Romane, Küche', 'buch')
    B.karten([B.karte(x['titel'], x['text'], unter=x['jahr'] + ' · ' + x['art'], q=qs(x)) for x in g['buecher_kochbuecher']])

    B = S.bereich('theorien', 'Theorien & Easter Eggs', 'Was nicht jeder Fan weiß', 'lupe')
    karten = []
    for x in g['fan_theorien_easter_eggs']:
        ein = x.get('einordnung')
        ton = 'gruen' if ein and ein.lower().startswith('belegt') else 'gelb'
        karten.append(B.karte(x['titel'], x['text'], chips=[{'t': x['art']}],
                              einordnung={'t': ein, 'ton': ton} if ein else None, q=qs(x)))
    B.karten(karten, filter='chips')

    B = S.bereich('kurioses', 'Kurioses', 'Telefone am Strand & mehr', 'stern')
    karten = [B.karte(x['titel'], x['text'], q=qs(x), bilder=bilder_fuer('kurioses:' + x['titel'])) for x in g['kurioses']]
    B.karten(karten)

    sm = g['sammeln']
    B = S.bereich('sammeln', 'Sammeln & Original erkennen', 'Lizenz prüfen, Schätze finden', 'siegel')
    le = sm['lizenz_erkennen']
    B.text(le['text'], titel='Woran erkenne ich echte Lizenzware?', ton='frage', q=le['quellen'])
    B.text(le['einordnung'], ton='unsicher')
    B.block('punkte', titel='Prüfliste vor dem Kauf', punkte=sm['pruefliste'], stil='haken', q=S.q(sm['pruefliste_quellen']))
    B.text(sm['pruefliste_hinweis'], ton='unsicher')
    B.karten([B.karte(x['name'], x['text'], q=qs(x)) for x in sm['bekannte_sammelobjekte']], titel='Begehrte Sammelstücke')
    B.text(sm['preise_hinweis'], titel='Was ist das wert?')
    B.karten([B.karte(x['wo'], x['text'], links=[{'t': 'Zur Seite', 'u': x['url']}] if x.get('url') else None)
              for x in sm['sichere_bezugsquellen']], titel='Wo kaufe ich sicher?')
    if sm.get('kein_affiliate'):
        B.text('Diese Seite enthält keine Partner- oder Werbelinks. Niemand verdient an einem Klick.', ton='hinweis')

    B = S.bereich('zukunft', 'Zukunft', 'Was kommt als Nächstes?', 'rakete')
    B.karten([B.karte(x['titel'], x['text'], unter=x['datum'], q=qs(x), bilder=bilder_fuer('tv_film:' + x['titel']) if False else None)
              for x in g['zukunft']])

    B = S.bereich('quellen', 'Quellen', 'Alles nachprüfen', 'kette')
    B.block('punkte', titel='Was noch nicht sicher ist', punkte=g['unsicher'], ton='unsicher')
    B.text(g['bilder_hinweis'], titel='Zu den Fotos')
    B.block('quellen', titel='Alle Quellen')

    # übrige Bilder nicht verlieren
    rest = [i for ids in bild_zu.values() for i in ids]
    if rest:
        S.d['bereiche'][0]['bloecke'].append({'typ': 'bilder', 'id': 'steckbrief-bilder', 'titel': 'Fotos', 'bilder': rest})

    # Wusstest du?
    for b in S.d['bereiche']:
        if b['id'] in ('kurioses', 'theorien'):
            for blk in b['bloecke']:
                for k in blk.get('karten', []):
                    S.wusst(satz(k['text']), b['id'] + '/' + k['id'])
    for b in S.d['bereiche']:
        if b['id'] == 'zeitleiste':
            for k in b['bloecke'][0]['karten'][:31:3]:
                S.wusst(k['jahr'] + ': ' + satz(k['text']), 'zeitleiste/' + k['id'])
    return S
