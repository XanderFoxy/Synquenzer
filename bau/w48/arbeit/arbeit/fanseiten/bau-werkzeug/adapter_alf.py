# Rohdaten daten/alf.json -> Normformat fanseite-1
from fs_hilfe import Seite, satz, commons_bild

BILD_ZU = {  # Commons-Datei -> (Bereich, Schlüssel: Kartentitel oder Block)
    'Tommi_Piper_im_Juni_2016.jpg': ('deutschland', 'tommi_piper'),
    'Anne_Schedeen_(2019_crop).jpg': ('besetzung', 'Anne Schedeen'),
    'Max_Wright_"Buffalo_Bill"_(1983_NBC_press_photo)_(cropped).jpg': ('besetzung', 'Max Wright'),
    'Josh_Blake.jpg': ('besetzung', 'Josh Blake'),
    'Anne_Meara_1975.JPG': ('besetzung', 'Anne Meara'),
    'Major_Healy_Bill_Daily_(5844956128).jpg': ('besetzung', 'Bill Daily'),
    'Paul_Dooley.png': ('besetzung', 'Paul Dooley'),
    'Martin_sheen.jpg': ('tv', 'Project: ALF'),
    'Ed_mcmahon_1990.jpg': ('tv', "ALF's Hit Talk Show"),
    'Moviepark-Tor.jpg': ('deutschland', 'freizeitpark'),
    'ALF_mit_schwimmbad.jpg': ('kurioses', 'Moselort Alf'),
}

def ton_zukunft(s):
    return {'eingeschlafen': 'grau', 'abgesagt': 'rot', 'unbestätigt': 'gelb', 'offen': 'gelb',
            'umgesetzt': 'gruen', 'läuft': 'gruen'}.get(s, 'grau')

def ton_sicher(s):
    s = s.lower()
    if s.startswith('belegt'):
        return 'gruen'
    if s.startswith('wahrscheinlich'):
        return 'gelb'
    if s.startswith('nicht mehr'):
        return 'rot'
    if s.startswith('unsicher'):
        return 'gelb'
    return 'grau'

def baue(a, info):
    m = a['meta']
    S = Seite('alf', 'ALF', 'Das Fan-Lexikon vom Planeten Melmac', 'Nov 2026', m['hinweis'])
    qurl = {}
    for q in a['quellen']:
        S.quelle_meta(q['url'], titel=q['titel'])
        qurl[q['id']] = q['url']
    def Q(ids):
        return [qurl[i] for i in (ids or []) if i in qurl]
    zu = {}
    for b in a['bilder']:
        i = info.get(b['datei'], {})
        src, alt, w, h = commons_bild(b['datei_url'], i)
        bid = b['datei'].rsplit('.', 1)[0].lower().replace('"', '').replace('(', '').replace(')', '')[:40]
        S.bild(bid, src=src, alt_src=alt, w=w, h=h, titel=b['motiv'], urheber=b['urheber'], lizenz=b['lizenz'],
               lizenz_url=b.get('lizenz_url'), seite=b['commons_seite'])
        zu.setdefault(BILD_ZU.get(b['datei'], (b['bereich'], '?')), []).append(bid)
    def bilder(bereich, schluessel):
        return zu.pop((bereich, schluessel), None)

    sb = a['steckbrief']
    B = S.bereich('steckbrief', 'Steckbrief', 'Wer ist ALF?', 'ausweis')
    B.block('fakten', stil='ausweis', zeilen=[
        {'k': 'Titel', 'v': sb['titel']}, {'k': 'Bedeutung', 'v': sb['bedeutung']}, {'k': 'Echter Name', 'v': sb['echter_name']},
        {'k': 'Heimat', 'v': sb['heimat']}, {'k': 'Geburtstag', 'v': sb['geburtstag_laut_serie']},
        {'k': 'Größe', 'v': sb['groesse_laut_serie']}, {'k': 'Lieblingsessen', 'v': sb['lieblingsessen']}], q=S.q(Q(sb['quellen'])))
    B.block('fakten', titel='Die Serie', zeilen=[
        {'k': 'Genre', 'v': sb['genre']}, {'k': 'Land', 'v': sb['land']}, {'k': 'USA', 'v': sb['sender_usa']},
        {'k': 'Deutschland', 'v': sb['sender_de']}, {'k': 'Staffeln', 'v': str(sb['staffeln'])}, {'k': 'Folgen', 'v': sb['folgen']},
        {'k': 'Beste Quote', 'v': sb['beste_quote']}, {'k': 'Gedreht', 'v': sb['gedreht']}, {'k': 'Das Ende', 'v': sb['ende']}])
    B.block('fakten', titel='Dahinter', zeilen=[
        {'k': 'Erfinder', 'v': sb['erfinder']}, {'k': 'Produktion', 'v': sb['produktion']},
        {'k': 'Originalstimme', 'v': sb['originalstimme']}, {'k': 'Deutsche Stimme', 'v': sb['deutsche_stimme']}])

    B = S.bereich('zeitleiste', 'Zeitleiste', '1984 bis heute', 'uhr')
    B.karten([B.karte(None, z['ereignis'], jahr=z['datum'], q=Q(z['quellen'])) for z in a['zeitleiste']], typ='zeitleiste')

    B = S.bereich('macher', 'Macher & Puppenspiel', 'Wer steckt in ALF?', 'hand')
    B.karten([B.karte(x['name'], x['text'], unter=x['rolle'], q=Q(x['quellen'])) for x in a['macher']], titel='Die Macher')
    st = a['set_stimmung']
    B.text(st['text'], titel=st['titel'], ton='frage', q=Q(st['quellen']))

    B = S.bereich('besetzung', 'Darsteller', 'Die Tanners, die Ochmoneks & Co.', 'figuren')
    karten = []
    for x in a['besetzung']:
        text = x.get('was_wurde_aus_ihm') or x.get('was_wurde_aus_ihr')
        karten.append(B.karte(x['name'], text, unter=x['rolle'], chips=[{'t': x['lebensdaten']}] if x.get('lebensdaten') else None,
                              q=Q(x['quellen']), bilder=bilder('besetzung', x['name'])))
    B.karten(karten, intro='Und was wurde aus ihnen?')

    f = a['folgen_staffeln']
    B = S.bereich('folgen', 'Folgen & Staffeln', '4 Staffeln, besondere Folgen', 'film')
    B.block('tabelle', titel='Die vier Staffeln', kopf=['Staffel', 'Folgen', 'Lief in den USA', 'US-Rang'],
            zeilen=[[str(u['staffel']), str(u['folgen']), u['us_zeitraum'], str(u['us_rang'])] for u in f['ueberblick']],
            q=S.q(Q(f['quellen'])))
    B.text(f['hinweis'], ton='hinweis')
    karten = []
    for x in f['besondere_folgen']:
        unter = 'Staffel %s' % x['staffel'] + (' · deutsch: ' + x['deutsch'] if x.get('deutsch') else '')
        karten.append(B.karte(x['original'], x['warum'], unter=unter))
    B.karten(karten, titel='Besondere Folgen')

    d = a['deutschland']
    B = S.bereich('deutschland', 'Deutschland', 'Tommi Piper & „Null Problemo“', 'flagge')
    B.text(d['einleitung'])
    B.karten([B.karte(None, x['text'], q=Q(x['quellen'])) for x in d['ausstrahlung']], titel='Im ZDF')
    tp = d['tommi_piper']
    B.block('punkte', titel='Tommi Piper – die deutsche Stimme', intro=tp['kurz'], punkte=tp['punkte'], q=S.q(Q(tp['quellen'])),
            bilder=bilder('deutschland', 'tommi_piper'))
    for k, t in [('null_problemo', '„Null Problemo!“'), ('freie_uebersetzung', 'Die freie Übersetzung'),
                 ('hoerspiele_buecher', 'Hörspiele & Bücher'), ('film_in_deutschland', 'Der Film'), ('freizeitpark', 'Im Freizeitpark')]:
        B.text(d[k]['text'], titel=t, q=Q(d[k]['quellen']), bilder=bilder('deutschland', k))

    B = S.bereich('tv', 'Filme & Ableger', 'Zeichentrick, Film, Talkshow', 'tv')
    karten = []
    for x in a['film_spinoffs']:
        chips = [{'t': 'deutsch: ' + x['deutsch']}] if x.get('deutsch') else None
        karten.append(B.karte(x['titel'], x['text'], unter=x['jahre'], chips=chips, q=Q(x['quellen']), bilder=bilder('tv', x['titel'])))
    B.karten(karten)

    sp = a['spiele_merch']
    B = S.bereich('spiele', 'Spiele', 'Computer- und Konsolenspiele', 'spiel')
    B.karten([B.karte(x['titel'], x['text'], unter=x['jahr'] + ' · ' + x['system'], plakette={'t': 'nur noch gebraucht', 'ton': 'gelb'},
                      q=Q(x['quellen'])) for x in sp['spiele']])
    B.text('Für die alten Spiele ist kein Verkauf mehr belegt; sie tauchen nur noch gebraucht oder in Archiven auf.', ton='unsicher')

    B = S.bereich('sammeln', 'Sammeln & Fanartikel', 'Plüsch, Karten, Kult', 'siegel')
    B.karten([B.karte(x['titel'], x['text'], q=Q(x['quellen'])) for x in sp['merch']], titel='Bekannte Fanartikel')
    B.text(sp['hinweis_echtheit'], titel='Original erkennen?', ton='unsicher')
    B.text('Diese Seite enthält keine Partner- oder Werbelinks. Niemand verdient an einem Klick.', ton='hinweis')

    B = S.bereich('theorien', 'Theorien & Easter Eggs', 'Melmac, Katzen, Geheimnisse', 'lupe')
    B.karten([B.karte(x['titel'], x['text'], chips=[{'t': x['art']}], q=Q(x['quellen'])) for x in a['fan_theorien_easter_eggs']],
             filter='chips')

    B = S.bereich('kurioses', 'Kurioses', 'Geklaute Ortsschilder & mehr', 'stern')
    karten = []
    for x in a['kurioses']:
        bb = bilder('kurioses', 'Moselort Alf') if 'Moselort Alf' in x['text'] else None
        karten.append(B.karte(None, x['text'], q=Q(x['quellen']), bilder=bb))
    B.karten(karten)

    w = a['wo_heute_sehen_kaufen']
    B = S.bereich('sehen', 'Heute sehen & kaufen', 'Stream, DVD, Hörspiel', 'play')
    B.text(w['stand'], ton='hinweis')
    B.karten([B.karte(x['anbieter'], x['text'], unter=x['art'], plakette={'t': x['sicherheit'], 'ton': ton_sicher(x['sicherheit'])},
                      q=Q(x['quellen'])) for x in w['deutschland']], titel='In Deutschland')
    B.karten([B.karte(x['land'], x['text'], q=Q(x['quellen'])) for x in w['ausland_zum_vergleich']], titel='Zum Vergleich im Ausland')

    z = a['zukunft']
    B = S.bereich('zukunft', 'Zukunft', 'Kommt ALF zurück?', 'rakete')
    B.text(z['stand'], titel='Stand heute', ton='frage')
    B.karten([B.karte(None, x['text'], jahr=x['jahr'], plakette={'t': x['status'], 'ton': ton_zukunft(x['status'])}, q=Q(x['quellen']))
              for x in z['verlauf']], titel='Was geplant war – und was daraus wurde', typ='zeitleiste')

    B = S.bereich('quellen', 'Quellen', 'Alles nachprüfen', 'kette')
    B.block('punkte', titel='Grenzen der Recherche', punkte=m['grenzen_der_recherche'], ton='unsicher')
    B.block('punkte', titel='Zu den Fotos', punkte=a['bilder_hinweise'])
    B.block('quellen', titel='Alle Quellen')
    # alle Quellen der Liste aufnehmen (auch wenn nur im Steckbrief)
    S.q(list(qurl.values()))

    rest = [i for ids in zu.values() for i in ids]
    if rest:
        S.d['bereiche'][0]['bloecke'].append({'typ': 'bilder', 'id': 'steckbrief-bilder', 'titel': 'Fotos', 'bilder': rest})

    for b in S.d['bereiche']:
        if b['id'] in ('kurioses', 'theorien'):
            for blk in b['bloecke']:
                for k in blk.get('karten', []):
                    S.wusst(satz(k['text']), b['id'] + '/' + k['id'])
        if b['id'] == 'zeitleiste':
            for k in b['bloecke'][0]['karten'][::3]:
                S.wusst(k['jahr'] + ': ' + satz(k['text']), 'zeitleiste/' + k['id'])
    return S
