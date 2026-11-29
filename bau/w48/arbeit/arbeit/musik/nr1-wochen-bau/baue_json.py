import json, re, datetime, calendar, sys, os
sys.path.insert(0, '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/nr1-wochen-bau')
from parse_us import song, songs, clean as en_clean
B = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/nr1-wochen-bau/'
ZIEL = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/nr1-wochen-1950-1979.json'
D = datetime.date; T = datetime.timedelta
def iso(d): return d.isoformat()
# ---------- gemeinsame Song-Erkennung ----------
STOP = set('the und and mit with his her their seinem seinen sein seiner ihrem ihr orchestra orchester orchestre den der die das & and his orchestra band singers chor'.split())
def tnorm(t):
    t = t.lower().replace('’', "'").replace('`', "'")
    t = re.sub(r'\(.*?\)', ' ', t); t = re.sub(r"[^a-z0-9äöüßéèáàíóúñç' ]+", ' ', t)
    return re.sub(r'\s+', ' ', t).strip()
def itok(i):
    i = i.lower().replace('’', "'"); i = re.sub(r"[^a-z0-9äöüßéèáàíóúñç ]+", ' ', i)
    return set(x for x in i.split() if x not in STOP and len(x) > 1)
class Gedaechtnis:
    def __init__(self): self.s = []
    def neu(self, titel, interpret):
        tn = tnorm(titel); it = itok(interpret)
        for t2, i2 in self.s:
            if t2 == tn and (it & i2 or not it or not i2): return False
        self.s.append((tn, it)); return True
# ---------- DE ----------
laeufe = json.load(open(B + 'de_laeufe.json', encoding='utf-8'))
korr = json.load(open(B + 'de_korrekturen.json', encoding='utf-8')) if os.path.exists(B + 'de_korrekturen.json') else []
hinweis_lauf = {}
for k in korr:
    for r in laeufe:
        if r['listjahr'] == k['listjahr'] and r['ein'] == k['alt_ein'] and r['titel'] == k['titel']:
            r['ein'], r['aus'] = k['neu_ein'], k['neu_aus']; hinweis_lauf[(r['ein'], r['titel'])] = k['hinweis']
# Dubletten (gleicher Lauf in zwei Jahreslisten) entfernen
uniq = {}
for r in laeufe:
    m = re.match(r'^(.*?)\s*\(/\s*(.*?)\)$', r['interpret'])
    if m: r['interpret'] = m.group(1); r['weitere'] = r['weitere'] + [m.group(2)]
    k = (r['ein'], r['aus'], tnorm(r['titel']))
    if k in uniq:
        a = uniq[k]
        if len(r['interpret']) > len(a['interpret']) and itok(r['interpret']) >= itok(a['interpret']): a['interpret'] = r['interpret']
        a.setdefault('quellen', [a['quelle']]).append(r['quelle'])
        a['weitere'] = a['weitere'] or r['weitere']
    else: uniq[k] = r
laeufe = sorted(uniq.values(), key=lambda r: r['ein'])
def ausgaben():
    # (ab, bis, rhythmus)
    j, m = 1954, 3
    while (j, m) <= (1964, 12):
        yield D(j, m, 1), D(j, m, calendar.monthrange(j, m)[1]), 'monatlich'
        m += 1
        if m == 13: j, m = j + 1, 1
    for j in range(1965, 1971):
        for m in range(1, 13):
            yield D(j, m, 1), D(j, m, 14), 'halbmonatlich'
            yield D(j, m, 15), D(j, m, calendar.monthrange(j, m)[1]), 'halbmonatlich'
    d = D(1971, 1, 4)
    while d <= D(1979, 12, 31):
        yield d, d + T(6), 'wöchentlich'; d += T(7)
def liste_fuer(ab):
    if ab < D(1959, 6, 1): return 'Der Automatenmarkt (Boxen-Parade, Musikbox-Einsätze)'
    if ab < D(1977, 8, 29): return 'Musikmarkt (Hitparade)'
    return 'Media Control'
def url_jahr(j): return f'https://de.wikipedia.org/wiki/Liste_der_Nummer-eins-Hits_in_Deutschland_({j})'
de = []; de_luecken = []; konflikte = []
g = Gedaechtnis()
for ab, bis, rh in ausgaben():
    kand = []
    for r in laeufe:
        e, a = D.fromisoformat(r['ein']), D.fromisoformat(r['aus'])
        ov = (min(a, bis) - max(e, ab)).days + 1
        if ov > 0: kand.append((ov, r))
    if not kand:
        de_luecken.append(dict(von=iso(ab), bis=iso(bis), rhythmus=rh)); continue
    kand.sort(key=lambda x: -x[0])
    if len(kand) > 1 and kand[0][0] == kand[1][0]: konflikte.append((iso(ab), [x[1]['titel'] for x in kand]))
    ov, r = kand[0]
    eintrag = dict(woche_ab=iso(ab), bis=iso(bis), rhythmus=rh, titel=r['titel'], interpret=r['interpret'])
    if r['weitere']: eintrag['weitere_fassungen'] = r['weitere']
    eintrag['erste_woche_auf_1'] = g.neu(r['titel'], r['interpret'])
    eintrag['liste'] = liste_fuer(ab)
    eintrag['quelle'] = url_jahr(ab.year)
    h = hinweis_lauf.get((r['ein'], r['titel']))
    if h: eintrag['hinweis'] = h
    if ov < (bis - ab).days + 1 and rh != 'monatlich' and len(kand) == 1: eintrag['hinweis_datum'] = f"In der Quelle steht der Lauf als {r['ein']} bis {r['aus']}; der fehlende Tag zur Nachbar-Ausgabe ist offenbar ein Tippfehler, kein anderer Titel kommt infrage."
    de.append(eintrag)
# ---------- US ----------
U = json.load(open(B + 'us_roh.json', encoding='utf-8'))
WEITERE = ['Best Sellers in Stores', 'Most Played by Jockeys', 'Most Played in Jukeboxes', 'Honor Roll of Hits', 'Top 100']
us = []; gu = Gedaechtnis(); us_fehler = []
vorher = {}
for dt in sorted(U):
    if dt > '1959-12-31': continue
    e = U[dt]; d = D.fromisoformat(dt)
    if d <= D(1958, 7, 28):
        titel, artist = song(e['Best Sellers in Stores']); liste = 'Billboard Best Sellers in Stores'; url = e['_url_alt']
        if not artist:
            for k in WEITERE:
                if k in e:
                    t2, a2 = song(e[k])
                    if tnorm(t2) == tnorm(titel) and a2: artist = a2; break
            if not artist: artist = vorher.get(tnorm(titel), '')
    else:
        tz = e.get('hot:Title') or e.get('hot:Song') or e.get('alt:Song'); az = e.get('hot:Artist(s)') or e.get('alt:Artist(s)')
        titel = en_clean(tz).strip('"“” '); titel = re.sub(r'"\s*/\s*"', ' / ', titel); artist = en_clean(az); liste = 'Billboard Hot 100'
        url = e.get('_url_hot') or e['_url_alt']
    if not artist: us_fehler.append(dt)
    vorher[tnorm(titel)] = artist
    eintrag = dict(woche_ab=dt, titel=titel, interpret=artist, erste_woche_auf_1=(None if dt == '1950-01-07' else gu.neu(titel, artist)), liste=liste, quelle=url)
    if dt == '1950-01-07': gu.neu(titel, artist); eintrag['hinweis'] = 'Erste Woche der Liste; ob das Lied schon 1949 auf Platz 1 stand, ist hier nicht erfasst.'
    if d <= D(1958, 7, 28):
        s_all = songs(e['Best Sellers in Stores'])
        if len(s_all) > 1:
            t2, a2 = s_all[1]
            eintrag['geteilt_mit'] = dict(titel=t2, interpret=a2, erste_woche_auf_1=gu.neu(t2, a2))
    andere = {}
    for k in WEITERE:
        if k == 'Best Sellers in Stores' and liste.endswith('Best Sellers in Stores'): continue
        v = e.get(k)
        if not v or 'discontinued' in v or v.strip().startswith('<ref'): continue
        s_all = songs(v)
        if not s_all or not s_all[0][0]: continue
        andere[k] = ' | gleichauf mit: '.join(t2 + (' – ' + a2 if a2 else '') for t2, a2 in s_all)
    if andere: eintrag['weitere_listen'] = andere
    us.append(eintrag)
# ---------- UK ----------
K = json.load(open(B + 'uk_wochen.json', encoding='utf-8'))
uk = []; gk = Gedaechtnis()
for dt, v in K['wochen'].items():
    if dt > '1959-12-31': continue
    a = v[0]
    eintrag = dict(woche_ab=dt, titel=a['titel'], interpret=a['interpret'], erste_woche_auf_1=gk.neu(a['titel'], a['interpret']),
                   liste='NME-Chart (offizielle UK-Single-Chart der 1950er)', quelle=K['url'])
    if len(v) > 1:
        b = v[1]; eintrag['geteilt_mit'] = dict(titel=b['titel'], interpret=b['interpret'], erste_woche_auf_1=gk.neu(b['titel'], b['interpret']))
    uk.append(eintrag)
# ---------- Ausgabe ----------
geschichte = json.load(open(B + 'geschichte.json', encoding='utf-8'))
wochen_de = sum(((D.fromisoformat(x['bis']) - D.fromisoformat(x['woche_ab'])).days + 1) for x in de) / 7
out = dict(
    bereich='Nummer-eins-Hits je Chartausgabe: Deutschland von der ersten Hitliste (März 1954) bis Ende 1979; dazu für die 1950er die USA (Billboard, ab 4. August 1958 Hot 100) und Großbritannien (ab 14. November 1952).',
    stand='Nov 2026',
    hinweise=[
        'Nur die Nummer eins je Ausgabe – keine kompletten Wochenlisten (Datenbankrecht der Chart-Ersteller).',
        'Deutschland: Vor 1971 gab es keine Wochencharts. Bis Ende 1964 erschien eine Liste pro Monat, 1965–1970 zwei pro Monat (1. und 15.), erst ab 4. Januar 1971 jede Woche (montags). Darum steht in „de“ ein Eintrag pro Ausgabe: „woche_ab“ ist der Beginn des Zeitraums, „bis“ das Ende, „rhythmus“ sagt monatlich/halbmonatlich/wöchentlich. Für ein beliebiges Datum gilt der Eintrag mit woche_ab ≤ Datum ≤ bis.',
        'Früher wurden oft mehrere Fassungen desselben Liedes gemeinsam gezählt; die Hauptfassung steht in „interpret“, die übrigen in „weitere_fassungen“.',
        '„erste_woche_auf_1“: true = erste Ausgabe, in der dieses Lied in dieser Fassung auf Platz 1 stand; false = es war schon vorher Nummer eins (Rückkehr oder Fortsetzung).',
        'USA vor dem 4. August 1958: Billboard hatte mehrere gleichrangige Listen. Hauptliste hier ist „Best Sellers in Stores“ (Plattenverkauf im Handel); die Nummer eins der anderen Listen steht in „weitere_listen“. Ab 4. August 1958 gilt die Hot 100. Am 29. April 1957 wechselte Billboard den Erscheinungstag von Samstag auf Montag (daher 9 statt 7 Tage Abstand, keine Lücke).',
        'USA: Steht „geteilt_mit“ dabei, meldete Billboard in dieser Woche einen Gleichstand auf Platz 1 der Hauptliste.',
        'Großbritannien: Die erste Liste erschien am 14. November 1952 im New Musical Express. In vier Wochen teilten sich zwei Titel Platz 1 (Feld „geteilt_mit“). Wochendaten wie in der Wikipedia-Liste; ältere Quellen nennen teils um einen Tag verschobene Wochentage.',
        'Quellen: Wikipedia-Jahreslisten (de.wikipedia.org für Deutschland, en.wikipedia.org für USA/UK); diese stützen sich auf die Musikmarkt-/Media-Control-Daten, Billboard-Ausgaben bzw. die Official Charts Company. Das offizielle deutsche Chart-Archiv (offiziellecharts.de) war aus der Recherche-Umgebung nicht erreichbar und wurde nicht live geprüft.',
        'Gegenprüfung Deutschland 1971–1979: alle 470 Wochen mit den en-Wiki-Listen „List of number-one hits of … (Germany)“ verglichen – 445 gleich, 19 nur andere Schreibweise (z. B. „Block Buster!“/„Blockbuster“, „SOS“/„S.O.S.“), 6 Wochen dort ohne Datum, keine inhaltliche Abweichung. Ein Datumsfehler der de-Liste 1978 wurde danach korrigiert (Feld „hinweis“).',
        'Vorsicht bei Wochenlisten vor 1971 (z. B. en-Wiki oder Bücher wie „Hit Bilanz“): Sie sind aus den Monats-/Halbmonatslisten hochgerechnet und nennen teils andere Titel. Diese Datei folgt den tatsächlich erschienenen Ausgaben.'],
    geschichte=geschichte,
    vorlage_archiv_link=dict(
        muster='https://www.offiziellecharts.de/charts/single/for-date-{ms}',
        ms='Unix-Zeit in Millisekunden für 0:00 Uhr deutscher Zeit am ersten Tag der Chartwoche (in den 1970ern ein Montag), z. B. 221094000000 = 3. Januar 1977',
        gilt_ab='1977-01-03',
        vor_1977=None,
        beleg='Weblinks der de-Wiki-Listen 1977 („Offizielle deutsche Charts: Singles … ab Januar 1977“, for-date-221094000000) und 1978 (for-date-252543600000 = 2. Januar 1978); dasselbe Muster verwenden tausende Wikipedia-Einzelnachweise für spätere Wochen.',
        beleg_links=['https://de.wikipedia.org/wiki/Liste_der_Nummer-eins-Hits_in_Deutschland_(1977)', 'https://de.wikipedia.org/wiki/Liste_der_Nummer-eins-Hits_in_Deutschland_(1978)'],
        hinweis='Nur ab Januar 1977 belegt; für ältere Ausgaben ist kein Archiv-Link belegt (null). Seite selbst aus der Recherche-Umgebung nicht abrufbar, daher nicht live getestet.'),
    de=de, de_luecken=[dict(von='1971-01-01', bis='1971-01-03', rhythmus='keine Ausgabe', grund='Übergang zu Wochencharts: die erste Wochenliste gilt ab Montag, 4. Januar 1971; für den 1. bis 3. Januar 1971 gibt es keine Ausgabe.')] + [dict(l, grund='Keine Ausgabe: Laut de-Wiki-Liste 1960 trugen die Listen bis Dezember 1960 den Namen des Vormonats, ab Januar 1961 den des laufenden Monats; eine Liste für Dezember 1960 gibt es darum nicht.' if l['von'].startswith('1960-12') else 'Keine Nummer eins in der Quelle') for l in de_luecken],
    us=us, uk=uk)
out['zahlen'] = dict(de_ausgaben=len(de), de_monatlich=sum(1 for x in de if x['rhythmus'] == 'monatlich'), de_halbmonatlich=sum(1 for x in de if x['rhythmus'] == 'halbmonatlich'),
                     de_woechentlich=sum(1 for x in de if x['rhythmus'] == 'wöchentlich'), de_abgedeckte_wochen=round(wochen_de, 1), de_luecken=len(de_luecken) + 1,
                     de_verschiedene_nr1=sum(1 for x in de if x['erste_woche_auf_1']), us_wochen=len(us), us_verschiedene_nr1=sum(1 for x in us if x['erste_woche_auf_1']) + 1 + sum(1 for x in us if x.get('geteilt_mit', {}).get('erste_woche_auf_1')), us_geteilte_wochen=sum(1 for x in us if 'geteilt_mit' in x),
                     uk_wochen=len(uk), uk_geteilte_wochen=sum(1 for x in uk if 'geteilt_mit' in x),
                     uk_verschiedene_nr1=sum(1 for x in uk if x['erste_woche_auf_1']) + sum(1 for x in uk if x.get('geteilt_mit', {}).get('erste_woche_auf_1')))
out['de_luecken'].sort(key=lambda l: l['von'])
json.dump(out, open(ZIEL, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(json.dumps(out['zahlen'], ensure_ascii=False))
print('Konflikte', konflikte); print('Lücken', de_luecken); print('US ohne Interpret', us_fehler)
