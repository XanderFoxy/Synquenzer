# Rohdaten daten/bimbambino.json -> Normformat fanseite-1 (Blöcke u. a. liste, programm, motiv)
import os, re
from fs_hilfe import Seite, satz, commons_bild

HIER = os.path.dirname(os.path.abspath(__file__))
MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']
# Stufen aus meta.vertrauen_stufen -> Plakette (Text, Ton)
STUFE = {'hoch': ('gut belegt', 'gruen'), 'mittel': ('Datenbank-Angabe', 'grau'), 'fan': ('Fan-Erinnerung', 'gelb'), 'unsicher': ('unsicher', 'gelb')}
QUELLEN_ART = {'hoch': 'Nachschlagewerke (direkt gelesen)', 'mittel': 'Datenbanken und Fachseiten (über Suchauszug)',
               'fan': 'Fanseiten und Foren (Erinnerungen)', 'unsicher': 'Unsichere Übersichten'}
# Gesamtliste -> Serienkarte
KARTE = {'Die Abenteuer der Familie Metzger': 'adolar', 'Die Abenteuer des Teddy Ruxpin': 'teddyruxpin', 'Archibald der Weltraumtrotter': 'adolar',
         'Die Bluffers': 'bluffers', 'Die Bobobobs': 'bobobobs', 'Bravestarr': 'bravestarr', 'Defenders – Die Retter der Erde': 'defenders',
         'Familie Robinson': 'robinson', 'Fantastic Max': 'fantasticmax', 'Galaxy Rangers': 'galaxyrangers', 'Ghostbusters': 'ghostbusters',
         'Grimms Märchen (Grimm Meisaku Gekijou)': 'grimm', 'He-Man (Masters of the Universe)': 'heman', 'Inhumanoids': 'inhumanoids',
         'Kickers': 'kickers', 'Die Königin der tausend Jahre (Queen Millennia)': 'koenigin', 'Lucy in Australien': 'lucy', 'Mikrobi': 'mikrobi',
         'Miyuki': 'miyuki', 'Odysseus 31': 'odysseus31', 'Die Raccoons': 'raccoons', 'Saber Rider und die Starsheriffs': 'saberrider',
         'Die Schlümpfe': 'schluempfe', 'Space Baby': 'fantasticmax', 'Um die Welt mit Willy Fog': 'willyfog', 'Anne mit den roten Haaren': 'anne',
         'Captain Future': 'captainfuture', 'Volldampf voraus! (BimBamBino)': 'volldampf'}
# Erinnerungshilfe: Links zum Vergleichen (Index der Frage -> interne Ziele)
VERGLEICH = {0: [('Zur Serie: Die Bobobobs', 'bobobobs'), ('Zum Vergleich: David, der Kabauter', 'david')],
             1: [('Zur Serie: David, der Kabauter', 'david'), ('Zum Vergleich: Die Bobobobs', 'bobobobs')],
             2: [('Die Bobobobs', 'bobobobs'), ('David, der Kabauter', 'david')],
             3: [('Teddy Ruxpin', 'teddyruxpin'), ('Odysseus 31', 'odysseus31'), ('Archibald / Adolar', 'adolar'), ('Saber Rider', 'saberrider'),
                 ('Volldampf voraus!', 'volldampf')],
             4: [('Zur Serie: Lucy in Australien', 'lucy')],
             6: [('Zur Zeitleiste', None)],
             7: [('Zur Serie: Die Raccoons', 'raccoons')]}

# Bewusst nicht wörtlich gezeigt (Bau-Notizen, interne Schlüssel, Markenhinweise) – wird beim Bau gefüllt
_AUS_PFAD = set()
_AUS_PRAEFIX = ['/stil/farben', '/stil/schrift_logo', '/stil/gestaltungs_ideen_eigen', '/videos_hinweis', '/serien_gesamtliste/hinweis']

def auslassen(pfad, text):
    if pfad.endswith('/vertrauen') and text in STUFE:
        return True                       # kurze Stufenschlüssel -> als Plakette gezeigt
    if re.search(r'quellen?\[\d+\]$', pfad) and ' ' not in text:
        return True                       # Quellen-Schlüssel (die Quellen selbst stehen mit Titel in der Liste)
    if re.match(r'^\d{4}-\d\d$', text):
        return True                       # Monatsangabe -> als „November 1988“ gezeigt
    if re.search(r'/zeiten_je_jahr\[\d+\]/jahr$', pfad):
        return True                       # gleicher Zeitraum steht als Titel des Programm-Rasters
    return pfad in _AUS_PFAD or any(pfad.startswith(p) for p in _AUS_PRAEFIX)

MARKE = re.compile(r'JustWatch|Amazon|Apple|Joyn|Crunchyroll|Kixi|YouTube')
ERSETZE = [(' auf YouTube ', ' auf einer Videoplattform '), (' – bitte nicht erfinden', ''), ('; nur verlinken, nicht einbetten', '')]

def T(pfad, text):
    """Text für die Oberfläche: Bau-Hinweise und Anbieter-/Plattformnamen umschreiben (Original bleibt in den Daten)."""
    neu = text
    for a, b in ERSETZE:
        neu = neu.replace(a, b)
    if neu != text:
        _AUS_PFAD.add(pfad)
    return neu

def datum(d):
    if re.match(r'^\d{4}-\d\d-\d\d$', d):
        return '%s.%s.%s' % (d[8:], d[5:7], d[:4])
    if re.match(r'^\d{4}-\d\d$', d):
        return '%s %s' % (MONATE[int(d[5:7]) - 1], d[:4])
    return d

def stufe(v):
    """Plakette aus einer Vertrauensangabe ('hoch', 'fan', 'mittel (…)')."""
    if not v:
        return None
    k = v.split(' ')[0].strip(',;')
    if k not in STUFE:
        return None
    t, ton = STUFE[k]
    return {'t': t, 'ton': ton}

def stufe_nicht_hoch(v):
    p = stufe(v)
    return p if p and p['ton'] != 'gruen' else None

def sortier(t):
    t = re.sub(r'^(Die|Der|Das|Ein|The)\s+', '', t)
    t = t.replace('Ä', 'A').replace('Ö', 'O').replace('Ü', 'U').replace('ä', 'a').replace('ö', 'o').replace('ü', 'u')
    return re.sub(r'[^0-9a-z ]', '', t.lower())

def heute_ton(neutral):
    n = neutral.lower()
    if 'nicht geprüft' in n:
        return 'grau'
    if 'nicht erhältlich' in n or n.startswith('keine'):
        return 'rot'
    if 'unsicher' in n or 'teilweise' in n or 'unvollständig' in n:
        return 'gelb'
    return 'gruen'

def bino_sender(s):
    if s.startswith('nicht'):
        return 'nicht bei Bino', 'rot'
    if s.startswith('Tele 5'):
        return 'Tele 5', 'akzent'
    return 'Kabel 1', 'akzent'

def baue(r, info):
    _AUS_PFAD.clear()
    S = Seite('bimbambino', 'Bim Bam Bino', 'Das Kinderprogramm von Tele 5 und Kabel 1 · 1988\u2060–\u20601998', 'Nov 2026',
              'Eine Fanseite mit eigenen Texten, kein offizielles Angebot. Angaben mit Quellen; Fan-Erinnerungen und Widersprüche sind markiert.')
    qurl = {}
    for q in r['quellen']:
        t = q['titel'] + (' – ' + q['notiz'] if q.get('notiz') else '')
        u = q['url']
        if u.startswith('http://'):     # Seite ohne gesicherte Verbindung: über das Internet-Archiv (https) verlinken
            u = 'https://web.archive.org/web/' + u
            t += ' (über das Internet-Archiv)'
        S.quelle_meta(u, titel=t, art=QUELLEN_ART.get(q['vertrauen'], 'Weitere Quellen'))
        qurl[q['id']] = u

    def Q(*listen):
        out = []
        for ids in listen:
            for i in (ids or []):
                if i in qurl and qurl[i] not in out:
                    out.append(qurl[i])
        return out

    # Fotos (nur Personen; das Senderlogo bleibt als Markenzeichen draußen)
    bild_von = {}
    for i, b in enumerate(r['bilder']):
        if 'Markenzeichen' in b.get('hinweis', ''):
            _AUS_PFAD.update('/bilder[%d]/%s' % (i, k) for k in b)
            continue
        src, alt, w, h, alt2 = commons_bild(b['url'], info.get(b['datei'], {}))
        bid = re.sub(r'[^a-z0-9]+', '-', b['datei'].rsplit('.', 1)[0].lower())[:40].strip('-')
        S.bild(bid, src=src, alt_src=alt, alt2=alt2, w=w, h=h, titel=b['was'], urheber=b['urheber'], lizenz=b['lizenz'], lizenz_url=b.get('lizenz_url'), seite=b['seite'])
        bild_von[b['was'].split(' (')[0]] = bid

    # ---------- Steckbrief ----------
    sb = r['steckbrief']
    B = S.bereich('steckbrief', 'Steckbrief', 'Was war Bim Bam Bino?', 'ausweis')
    at = sb['alternativtitel']
    B.block('fakten', stil='ausweis', zeilen=[
        {'k': 'Titel', 'v': sb['titel']},
        {'k': 'Auch geführt als', 'v': '„%s“ – %s' % (at['wert'], at['hinweis'])},
        {'k': 'Was', 'v': sb['art']},
        {'k': 'Land', 'v': sb['land']},
        {'k': 'Lief', 'v': '%s bis %s' % (datum(sb['laufzeit']['von']), datum(sb['laufzeit']['bis']))},
        {'k': 'Hauptfigur', 'v': '%s – %s' % (sb['hauptfigur']['name'], sb['hauptfigur']['was'])},
        {'k': 'Später dazu', 'v': '%s – %s' % (sb['weitere_figur']['name'], sb['weitere_figur']['was'])},
        {'k': 'Länge', 'v': 'anfangs %s, später %s' % (sb['laenge']['anfang'], sb['laenge']['spaeter'])},
    ], q=S.q(Q(at['quelle'], sb['laufzeit']['quelle'], sb['hauptfigur']['quelle'], sb['weitere_figur']['quelle'], sb['laenge']['quelle'])))
    B.block('fakten', titel='Die Sender', zeilen=[
        {'k': x['name'], 'v': '%s bis %s%s' % (datum(x['von']), datum(x['bis']), (' · ' + x['hinweis']) if x.get('hinweis') else '')}
        for x in sb['sender']], q=S.q(Q(*[x['quelle'] for x in sb['sender']])))
    te = r['stil']['typische_elemente']
    punkte = []
    for i, x in enumerate(te):
        e = x['element']
        if 'Markenzeichen' in e:      # Logo nur beschreiben, nicht nachbauen
            _AUS_PFAD.add('/stil/typische_elemente[%d]/element' % i)
            e = e.split(' (Markenzeichen')[0]
        punkte.append(e)
    B.block('punkte', titel='Typisch Bim Bam Bino', punkte=punkte, stil='haken', q=S.q(Q(*[x['quelle'] for x in te])))
    B.text(sb['nachleben'], titel='Ein spätes Wiedersehen', ton='hinweis', q=Q(sb['nachleben_quelle']))
    B.block('links', titel='In Fernseh-Datenbanken nachschlagen', links=[{'t': x['name'], 'u': x['url']} for x in sb['datenbanken']])

    # ---------- Zeitleiste ----------
    B = S.bereich('zeitleiste', 'Zeitleiste', 'Tele 5 1988–1992, Kabel 1 bis 1998', 'uhr')
    B.karten([B.karte(z['titel'], T('/zeitleiste[%d]/text' % i, z['text']), jahr=datum(z['datum']) if z.get('datum') else z['jahr'],
                      plakette=stufe_nicht_hoch(z.get('vertrauen')), q=Q(z['quelle'])) for i, z in enumerate(r['zeitleiste'])], typ='zeitleiste')

    # ---------- Macher & Moderation ----------
    m = r['macher']
    B = S.bereich('macher', 'Macher & Moderation', 'Puppenspieler, Moderatoren, Hörspiele', 'hand')
    sub = m['sender_und_besitzer']
    B.text(sub['text'], titel='Sender und Besitzer', q=Q(sub['quelle']))
    B.text(T('/macher/sender_und_besitzer/offen', sub['offen']), titel='Noch offen', ton='unsicher')
    B.karten([B.karte(x['name'], x.get('mehr') or x.get('hinweis'), unter='%s · %s' % (x['rolle'], x['zeit']),
                      plakette=stufe_nicht_hoch(x.get('vertrauen')), q=Q(x['quelle'])) for x in m['puppenspieler']], titel='Puppenspiel')
    B.karten([B.karte(x['name'], x['sender'] + ((' – ' + x['hinweis']) if x.get('hinweis') else ''), unter=x['zeit'],
                      plakette=stufe_nicht_hoch(x.get('vertrauen')), q=Q(x['quelle']), bilder=[bild_von[x['name']]] if x['name'] in bild_von else None)
              for x in m['moderation']], titel='Moderation', intro='Die Menschen neben Bino im Studio')
    B.karten([B.karte(x['name'], None, unter=x['rolle'], q=Q(x['quelle'])) for x in m['mitwirkende_frueh']], titel='Am Anfang dabei')
    hs = m['hoerspiele']
    B.block('punkte', titel='Die Bino-Hörspiele', intro=hs['text'], punkte=hs['titel'], stil='rang', q=S.q(Q(hs['quelle'])))
    B.text(m['danach']['text'], titel='Und danach?', q=Q(m['danach']['quelle']))

    # ---------- Sendeplatz & Tagesraster ----------
    sp, pp = r['sendeplatz'], r['programmplan']
    B = S.bereich('sendeplatz', 'Sendeplatz & Tagesraster', 'Wann Bino lief – so genau es geht', 'tv')
    B.block('fakten', zeilen=[{'k': 'Sender', 'v': sp['sender']}, {'k': 'Länge', 'v': sp['laenge']}], q=S.q(Q(sp['laenge_quelle'])))
    tage = []
    for i, t in enumerate(pp['tagesraster']):
        z = sp['zeiten_je_jahr'][i] if i < len(sp['zeiten_je_jahr']) else {}
        text = z.get('zeit', '') + ((' (' + z['hinweis'] + ')') if z.get('hinweis') else '')
        tage.append({'id': B.nid(), 'titel': t['zeitraum'], 'symbol': 'uhr', 'text': text, 'plakette': stufe(t.get('vertrauen')),
                     'zeilen': [{'uhr': p['uhrzeit'], 'was': p['was']} for p in t['plan']], 'q': S.q(Q(t['quelle'], z.get('quelle')))})
    B.block('programm', titel='Das Tagesraster', intro='Wie eine Seite aus der Programmzeitschrift – soweit belegt.', tage=tage)
    _AUS_PFAD.add('/programmplan/ehrlich_gesagt')
    B.text('Ein täglicher Folgenplan (welche Folge an welchem Tag um wie viel Uhr) ließ sich für Bim Bam Bino nicht belegen. '
           'fernsehserien.de führt zwar eine Chronik der Tele-5-Sendetermine, sie ließ sich bei der Recherche aber nicht abrufen. '
           'Belegt sind das Tagesraster 1989, die Starttermine vieler Serien und einige Zeiträume. Zum Weitersuchen stehen unten Links.',
           titel='Ehrlich gesagt', ton='unsicher')
    ab = sp['ablauf_einer_sendung']
    B.text(ab['text'], titel='So lief eine Sendung', q=Q(ab['quelle']))
    B.text(ab['fan_detail']['text'], titel='Ein Fan erinnert sich', ton='unsicher', q=Q(ab['fan_detail']['quelle']))
    # Serienstarts, nach Jahr und Sender gruppiert
    gruppen, reihe = {}, []
    for x in pp['serienstarts_chronologisch']:
        k = (x['datum'][:4], x['sender'])
        if k not in gruppen:
            gruppen[k] = []
            reihe.append(k)
        gruppen[k].append(x)
    tage = []
    for k in reihe:
        xs = gruppen[k]
        qq = []
        for x in xs:
            qq += Q(x['quelle'])
        tage.append({'id': B.nid(), 'titel': '%s · %s' % k, 'symbol': 'play',
                     'zeilen': [{'uhr': datum(x['datum']) if len(x['datum']) > 4 else 'im Jahr', 'was': x['serie'], 'p': stufe_nicht_hoch(x.get('vertrauen'))}
                                for x in xs], 'q': S.q(qq)})
    B.block('programm', titel='Serienstarts nach Jahren', intro='Wann welche Serie im Bino-Programm anfing (soweit belegt).', tage=tage)
    B.block('links', titel='Selbst weitersuchen', links=[{'t': x['was'], 'u': x['url']} for x in pp['weiter_suchen']])

    # ---------- Serien (ausführlich) ----------
    B = S.bereich('serien', 'Serien', '%d Serien ausführlich' % len(r['serien']), 'pinsel')
    karten = []
    nr = {x['id']: i for i, x in enumerate(r['serien'])}
    for x in sorted(r['serien'], key=lambda s: sortier(s['titel_de'])):
        wb, hs_, hg = x['wann_bei_bimbambino'], x['heute_sehen_kaufen'], x['hintergrund']
        name, ton = bino_sender(wb['sender'])
        det = []
        if x['titel_original'] != x['titel_de']:
            det.append({'k': 'Originaltitel', 'v': x['titel_original']})
        det.append({'k': 'Folgen', 'v': x['folgen_staffeln']})
        det.append({'k': 'Bei Bim Bam Bino', 'v': '%s – %s' % (wb['sender'], wb['zeitraum'])})
        if len(wb['wochentag_uhrzeit']) > 2:
            det.append({'k': 'Sendezeit', 'v': wb['wochentag_uhrzeit']})
        p = stufe(wb.get('vertrauen'))
        if p:
            det.append({'k': 'Wie sicher ist der Zeitraum?', 'v': p['t']})
        for k, t in (('studio', 'Studio'), ('macher', 'Macher'), ('deutsche_stimmen', 'Deutsche Stimmen'), ('musik', 'Musik')):
            if hg.get(k):
                det.append({'k': t, 'v': hg[k]})
        if x.get('besonderheit'):
            det.append({'k': 'Besonderheit', 'v': x['besonderheit']})
        det.append({'k': 'Heute auf DVD', 'v': hs_['dvd']})
        if MARKE.search(hs_['stream']):   # Anbieternamen nur in den Quellen, auf der Karte die neutrale Beschreibung
            _AUS_PFAD.add('/serien[%d]/heute_sehen_kaufen/stream' % nr[x['id']])
            det.append({'k': 'Heute als Stream', 'v': hs_['neutral'] + ' – die Anbieter mit Namen stehen in den Quellen dieser Karte.'})
        else:
            det.append({'k': 'Heute als Stream', 'v': hs_['stream']})
        det.append({'k': 'Stand', 'v': hs_['stand'] + (' · ' + STUFE[hs_['vertrauen']][0] if hs_.get('vertrauen') in STUFE else '')})
        c = B.karte(x['titel_de'], x['worum_es_geht'], unter='%s · %s' % (x['land'], x['jahre']),
                    chips=[{'t': name, 'ton': 'rot'} if ton == 'rot' else {'t': name}], einordnung={'t': 'Heute: ' + hs_['neutral'], 'ton': heute_ton(hs_['neutral'])},
                    details=det, knopf='Details', f=name, q=Q(x['quellen']))
        c['id'] = x['id']
        karten.append(c)
    B.karten(karten, intro='Bekannte Serien aus dem Bino-Programm, alphabetisch. Filter nach Sender; „Details“ zeigt Macher, Stimmen und wo es die Serie heute gibt.',
             filter='chips')

    # ---------- Alle Serien (Liste) ----------
    g = r['serien_gesamtliste']
    eintr, schl = {}, []
    for liste, key in (('tele5', 'tele5'), ('kabel1', 'kabel1')):
        for x in g[liste]:
            t = x['titel']
            if t not in eintr:
                eintr[t] = {'t': t, 'f': [], 'z': None}
                schl.append(t)
            if key not in eintr[t]['f']:
                eintr[t]['f'].append(key)
            if x['ausfuehrlich_oben'] and t in KARTE:
                eintr[t]['z'] = 'serien/' + KARTE[t]
    B = S.bereich('alle', 'Alle Serien', '%d Titel · Tele 5 und Kabel 1' % len(schl), 'heft')
    liste = []
    for t in sorted(schl, key=sortier):
        e = eintr[t]
        f = list(e['f']) + (['karte'] if e['z'] else [])
        anzeige = t
        if t.endswith(' (BimBamBino)'):            # Begriffsklärung der Wikipedia weglassen
            anzeige = t[:-len(' (BimBamBino)')]
            _AUS_PFAD.update('/serien_gesamtliste/%s[%d]/titel' % (l, i) for l in ('tele5', 'kabel1') for i, y in enumerate(g[l]) if y['titel'] == t)
        d = {'id': B.nid(), 't': anzeige, 'f': f}
        if e['z']:
            d['z'] = e['z']
        liste.append(d)
    n5 = len(g['tele5'])
    n1 = len(g['kabel1'])
    beide = sum(1 for e in eintr.values() if len(e['f']) == 2)
    B.block('liste', titel='Alle Serien im Bino-Programm',
            intro=('Laut der deutschen Wikipedia liefen im Rahmen von Bim Bam Bino %d Serien bei Tele 5 und %d beim Kabelkanal/Kabel 1; '
                   '%d davon bei beiden. Titel mit Pfeil haben eine ausführliche Serienkarte.') % (n5, n1, beide),
            platzhalter='Serie suchen, z. B. Biber', wort='Serien', wort1='Serie',
            filter=[['tele5', 'Tele 5', 'Tele 5'], ['kabel1', 'Kabel 1', 'Kabel 1'], ['karte', 'Mit Serienkarte', 'Karte']],
            eintraege=liste, q=S.q(Q(g['quelle'])))
    B.text('Die Liste folgt der deutschen Wikipedia; Schreibweisen sind von dort übernommen. Ob jede Serie wirklich innerhalb der Sendung lief '
           'oder nur davor oder danach, lässt sich nicht für jeden Titel einzeln prüfen.', ton='hinweis', q=Q(g['quelle']))

    # ---------- Weißt du noch? ----------
    B = S.bereich('weisstdu', 'Weißt du noch?', 'Erinnerungshilfe: das Schiff mit der Glaskuppel & mehr', 'frage')
    motiv = open(os.path.join(HIER, '..', 'themen', 'bimbambino-motiv.svg')).read()
    B.block('motiv', svg=motiv, text='Eigene Zeichnung, kein Originalbild: ein Holzschiff mit Segeln unter einer Glaskuppel – so beschreiben Quellen das Raumschiff der Bobobobs.')
    karten = []
    for i, x in enumerate(r['erinnerungs_hilfe']):
        links = []
        for t, ziel in VERGLEICH.get(i, []):
            links.append({'t': t, 'u': '#/b/serien/' + ziel if ziel else '#/b/zeitleiste'})
        if i == 0:
            v = [v for v in r['videos'] if 'Bobobobs' in v['titel']]
            if v:
                links.append({'t': 'Folgen zum Vergleich (englisch/spanisch)', 'u': v[0]['url']})
        det = [{'k': 'Wie sicher?', 'v': x['vertrauen']}] if x.get('vertrauen') and x['vertrauen'] not in STUFE else None
        karten.append(B.karte(x['frage'], x['antwort'], plakette=stufe(x.get('vertrauen')), details=det,
                              links=links or None, q=Q(x['quelle'])))
    B.karten(karten, intro='Fragen, die sich viele stellen – mit Antworten zum Nachprüfen.')

    # ---------- Kurioses ----------
    # Überschriften (29.11.): jede Karte – und damit jede „Wusstest du?“-Karte – sagt, worum es geht
    KURIOSES_TITEL = ['Woher hat Katze Lucy ihren Namen?', 'Benjamin Blümchen zu Besuch', '2009: Kommt Bino zurück?', 'Bino in Amerika',
                      'Binos erster Puppenspieler', 'Zu erfolgreich für Tele 5?', 'Ein sprechendes Pferd im Programm', 'Bony und Anja: Medien erklärt',
                      'Saber Rider kam zu spät', 'Kabauter oder Klabautermann?', 'Spätere Fernsehgesichter', 'Eine kleine Zirkus-Sendung']
    B = S.bereich('kurioses', 'Kurioses', 'Erstaunliches rund um Bino', 'stern')
    karten = []
    for i, x in enumerate(r['kurioses']):
        text = T('/kurioses[%d]/text' % i, x['text'])
        if 'Markennamen' in text:
            _AUS_PFAD.add('/kurioses[%d]/text' % i)
            text = 'Auf Tele 5 lief im Rahmen von Bim Bam Bino auch eine kleine Zirkus-Sendung, deren Titel einen Markennamen enthielt.'
        karten.append(B.karte(KURIOSES_TITEL[i] if i < len(KURIOSES_TITEL) else None, text, plakette=stufe_nicht_hoch(x.get('vertrauen')), q=Q(x['quelle'])))
    B.karten(karten)

    # ---------- Videos ----------
    B = S.bereich('videos', 'Videos', 'Vorspann, Ausschnitte, Erinnerungen', 'play')
    B.text('Die Videos liegen bei einer großen Videoplattform, meist als Uploads von Fans. Sie ließen sich bei der Recherche nicht abspielen – '
           'die Titel stammen aus Suchergebnissen und aus Belegen der Wikipedia. Manche sind vielleicht nicht mehr online. '
           'Diese Seite verlinkt nur; nichts ist eingebettet oder kopiert.', titel='Bevor du tippst', ton='unsicher')
    B.karten([B.karte(x['titel'], T('/videos[%d]/hinweis' % i, x['hinweis']), unter='Kanal: ' + x['kanal'],
                      links=[{'t': 'Kanal öffnen' if '/@' in x['url'] or '/user/' in x['url'] else 'Video öffnen', 'u': x['url']}])
              for i, x in enumerate(r['videos'])])

    # ---------- Quellen ----------
    B = S.bereich('quellen', 'Quellen', 'Alles nachprüfen', 'kette')
    B.text('Gelesen wurden vor allem Wikipedia-Artikel (deutsch und englisch). Fernseh-Datenbanken, Fanseiten und Foren ließen sich nicht direkt öffnen; '
           'ihre Angaben stammen aus Suchergebnis-Auszügen und sind entsprechend markiert.', titel='Wie die Angaben entstanden', ton='hinweis')
    B.block('punkte', titel='So sind die Angaben markiert', punkte=[
        'Gut belegt: steht so in einem direkt gelesenen Wikipedia-Artikel.',
        'Datenbank-Angabe: aus einer Fernseh-Datenbank, nur über einen Suchauszug gesehen.',
        'Fan-Erinnerung: aus Foren, Kommentaren oder Fanseiten – Erinnerung von Zuschauern, nicht amtlich.',
        'Unsicher: Quellen widersprechen sich oder die Angabe wurde nur einmal gefunden.'])
    B.text(r['bilder_hinweis'], titel='Zu den Fotos', ton='hinweis')
    B.block('quellen', titel='Alle Quellen')
    S.q(list(qurl.values()))

    # ---------- Wusstest du? ----------
    for b in S.d['bereiche']:
        if b['id'] == 'kurioses':
            for k in b['bloecke'][0]['karten']:
                if 'Markennamen' not in k['text']:
                    S.wusst(satz(k['text']), 'kurioses/' + k['id'])
        if b['id'] == 'zeitleiste':
            for k in b['bloecke'][0]['karten'][1::3]:
                S.wusst(satz(k['text']), 'zeitleiste/' + k['id'], titel=k.get('titel'))
    return S
