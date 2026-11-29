# Berichtigt Steckbriefe nach der adversarialen Prüfung (29.11.2026).
# Quelle der Korrekturen: deutsche Wikipedia (Artikel/Diskografie: Charttabellen bzw. Infobox Chartplatzierungen),
# geprüft mit pruef_k.py / vollscan_k2.py. Idempotent: mehrfaches Ausführen ändert nichts weiter.
import json, os, re, sys

D = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten/'
P = os.path.dirname(os.path.abspath(__file__))
BELEG = 'Wikipedia (de), Chartplatzierungen im Artikel bzw. in der Diskografie (Prüfung 29.11.2026)'
JA = 'Jahr des deutschen Charteinstiegs'

# name -> (neue Felder für erster_hit_de, neuer Durchbruch-Satz oder None, Extras)
M = {
    'Billy Preston': ({'titel': 'Get Back', 'jahr': 1969, 'hoechster_platz': 1, 'datum_platz_1': '1969-06-01',
                       'hinweis': 'Erschien als „The Beatles with Billy Preston“.'},
                      'Weltbekannt wurde der Keyboarder als Gast der Beatles: „Get Back“ (1969, als „The Beatles with Billy Preston“) stand in Deutschland auf Platz 1.', {}),
    'Kylie Minogue': ({'titel': 'I Should Be So Lucky', 'jahr': 1988, 'hoechster_platz': 1, 'erstmals_platz_1': '1988-04-11',
                       'hinweis': '„The Loco-Motion“ erschien 1987 zuerst nur in Australien; die in Deutschland erfolgreiche Neuaufnahme kam erst 1988.'}, None, {}),
    'Richard Sanderson': ({'jahr': 1982, 'datum_einstieg': '1982-03-15', 'hoechster_platz': 1,
                           'hinweis': 'Zuerst 1982 in den Charts (damals bis Platz 20); Platz 1 erst 1987 nach der Wiederveröffentlichung.'},
                          '„Reality“ aus dem Film „La Boum – Die Fete“ kam 1982 in die deutschen Charts und stand nach der Wiederveröffentlichung 1987 auf Platz 1.', {}),
    'Matt Simons': ({'titel': 'Catch & Release (Deepend Remix)', 'jahr': 2015, 'datum_einstieg': '2015-10-23', 'hoechster_platz': 1,
                     'erstmals_platz_1': '2016-01-15'}, None, {}),
    'Christian Anders': ({'titel': 'Geh nicht vorbei', 'jahr': 1969, 'datum_einstieg': '1969-07-19', 'hoechster_platz': 2},
                         'Sein erster deutscher Chart-Hit „Geh nicht vorbei“ (1969) kam bis auf Platz 2; Platz 1 erreichte er 1972 mit „Es fährt ein Zug nach Nirgendwo“.', {}),
    'Demis Roussos': ({'titel': 'We Shall Dance', 'jahr': 1971, 'datum_einstieg': '1971-11-08', 'hoechster_platz': 29},
                      'Solo kam er 1971 mit „We Shall Dance“ erstmals in die deutschen Charts (Platz 29); Platz 1 folgte 1973 mit „Goodbye, My Love, Goodbye“.', {}),
    'Dorthe': ({'titel': 'Junger Mann mit roten Rosen', 'jahr': 1964, 'datum_einstieg': '1964-07-01', 'hoechster_platz': 19},
               'Schon 1964 kam sie mit „Junger Mann mit roten Rosen“ in die deutschen Charts (Platz 19); der große Erfolg folgte 1968 mit „Sind Sie der Graf von Luxemburg?“ (Platz 9 der Jahreshitparade).',
               {'aktiv_seit': None, 'aktiv_spaetestens': 1964}),
    'Elvis Presley': ({'titel': 'Heartbreak Hotel', 'jahr': 1956, 'hoechster_platz': 10,
                       'hinweis': '„It’s Now or Never“ (1960) kam in Deutschland bis Platz 2; die erste deutsche Nummer eins war 1969 „In the Ghetto“.'},
                      'Schon 1956 kam „Heartbreak Hotel“ in die deutschen Charts (Platz 10); Platz 1 erreichte er hier erst 1969 mit „In the Ghetto“.', {}),
    'Freddy Breck': ({'titel': 'Überall auf der Welt', 'jahr': 1972, 'datum_einstieg': '1972-07-10', 'hoechster_platz': 7},
                     'Sein erster deutscher Chart-Hit war 1972 „Überall auf der Welt“ (Platz 7); 1973 folgte mit „Bianca“ der größte Erfolg (Platz 8 der Jahreshitparade).', {}),
    'Gebrüder Blattschuss': ({'titel': 'Kreuzberger Nächte', 'jahr': 1978, 'datum_einstieg': '1978-10-23', 'hoechster_platz': 2},
                             '„Kreuzberger Nächte“ (1978) kam bis auf Platz 2 der deutschen Charts und wurde ihr bekanntestes Lied.', {}),
    'Gerhard Wendland': ({'titel': 'Lebewohl, du schwarze Rose', 'jahr': 1954, 'datum_einstieg': '1954-04-01', 'hoechster_platz': 13},
                         'Schon 1954 stand er mit „Lebewohl, du schwarze Rose“ in einer der ersten deutschen Hitlisten (Platz 13); Platz 1 erreichte er 1962 mit „Tanze mit mir in den Morgen“.', {}),
    'Ivo Robić': ({'titel': 'Morgen', 'jahr': 1959, 'datum_einstieg': '1959-09-15', 'hoechster_platz': 2},
                  '„Morgen“ kam 1959 in Deutschland bis auf Platz 2; 1961 folgte „Mit 17 fängt das Leben erst an“ (Platz 10 der Jahreshitparade).', {}),
    'Jan & Kjeld': ({'titel': 'Tiger Rag', 'jahr': 1959, 'datum_einstieg': '1959-11-01', 'hoechster_platz': 28},
                    'Das dänische Brüderpaar kam 1959 mit „Tiger Rag“ erstmals in die deutschen Charts (Platz 28); 1960 folgte mit „Banjo Boy“ Platz 1.', {}),
    'Joy Fleming': ({'titel': 'Halbblut', 'jahr': 1974, 'datum_einstieg': '1974-02-18', 'hoechster_platz': 38},
                    'Ihr erster deutscher Chart-Eintrag war 1974 „Halbblut“ (Platz 38); bekannt wurde sie 1975 mit dem Grand-Prix-Lied „Ein Lied kann eine Brücke sein“ (Platz 32).', {}),
    'Jürgen Marcus': ({'titel': 'Nur Du (El cóndor pasa)', 'jahr': 1970, 'datum_einstieg': '1970-07-15', 'hoechster_platz': 32},
                      'Sein erster Chart-Eintrag war 1970 „Nur Du (El cóndor pasa)“ (Platz 32); den Durchbruch brachte 1972 „Eine neue Liebe ist wie ein neues Leben“ (Platz 2).', {}),
    'Lale Andersen': ({'titel': 'Wo sind die Rosen', 'jahr': 1955, 'datum_einstieg': '1955-02-01', 'hoechster_platz': 28},
                      'Bekannt war sie längst durch „Lili Marleen“; in den deutschen Hitlisten stand sie ab 1955 („Wo sind die Rosen“, Platz 28), Platz 1 erreichte sie 1960 mit „Ein Schiff wird kommen“.', {}),
    'Lolita': ({'titel': 'Ananas', 'jahr': 1957, 'datum_einstieg': '1957-03-01', 'hoechster_platz': 13},
               'Ihr erster deutscher Chart-Eintrag war 1957 „Ananas“ (Platz 13); der große Erfolg kam 1960 mit „Seemann (deine Heimat ist das Meer)“ (Platz 5 der Jahreshitparade).', {}),
    'Maurice Jarre': ({'jahr': 1966, 'datum_einstieg': '1966-11-15', 'hoechster_platz': 4},
                      'Die „Schiwago-Melodie“ (Lara’s Theme) kam Ende 1966 in die deutschen Charts (bis Platz 4) und war 1967 Platz 1 der Jahreshitparade.', {}),
    'Peter Lauch': ({'titel': 'Der rote Tango', 'jahr': 1961, 'datum_einstieg': '1961-05-13', 'hoechster_platz': 29,
                     'hinweis': 'Erschien unter dem Gruppennamen „Die Regenpfeifer“.'},
                    'Mit seiner Gruppe, den Regenpfeifern, kam er 1961 mit „Der rote Tango“ erstmals in die Charts (Platz 29); Platz 1 folgte 1964 mit „Das kommt vom Rudern, das kommt vom Segeln“.', {}),
    'Phil Cordell': ({'titel': 'I Will Return', 'jahr': 1971, 'datum_einstieg': '1971-12-20', 'hoechster_platz': 3,
                      'hinweis': 'Erschien unter dem Namen „Springwater“.'},
                     'Schon 1971 kam er unter dem Namen Springwater mit „I Will Return“ bis auf Platz 3; 1974 folgte als „Dan the Banjo Man“ Platz 1.', {}),
    'Redbone': ({'titel': 'The Witch Queen of New Orleans', 'jahr': 1971, 'datum_einstieg': '1971-11-22', 'hoechster_platz': 13},
                'Ihr erster deutscher Hit war 1971 „The Witch Queen of New Orleans“ (Platz 13); „Come and Get Your Love“ (1974) wurde später ihr bekanntestes Lied.', {}),
    'Renate und Werner Leismann': ({'titel': 'Fern, so fern', 'jahr': 1962, 'datum_einstieg': '1962-08-01', 'hoechster_platz': 47},
                                   'Das Duo kam 1962 mit „Fern, so fern“ erstmals in die Charts (Platz 47); der große Erfolg folgte 1963 mit „Gaucho Mexicano“ (Platz 6 der Jahreshitparade).', {}),
    'Robert John': ({'titel': 'The Lion Sleeps Tonight', 'jahr': 1972, 'datum_einstieg': '1972-04-17', 'hoechster_platz': 40},
                    'In Deutschland kam er 1972 mit seiner Fassung von „The Lion Sleeps Tonight“ in die Charts (Platz 40); seinen größten Erfolg hatte er 1979 in den USA mit „Sad Eyes“ (Platz 1).', {}),
    'Donna Summer': ({'jahr': 1975, 'hinweis': 'In den Niederlanden erschien die Single schon 1974, in Deutschland am 10.03.1975.'},
                     'Der erste deutsche Chart-Eintrag war 1975 „Lady of the Night“ (Platz 40); im selben Jahr brachte „Love to Love You Baby“ den Sprung in die Top 10 (Platz 6).', {}),
}
# Frühere Chartauftritte unter anderem Namen / als Gast (zusätzlich zur automatischen Gast-Liste)
EXTRA_FRUEHER = {
    'AK Ausserkontrolle': '„Gift“ (2017, Platz 59) – als Gast bei Kontra K (feat. BTNG & AK Ausserkontrolle), einige Wochen vor „Jim Beam & Voddi“',
    'Fred Sonnenschein und seine Freunde': '„Der Ur-Ur-Enkel von Frankenstein“ (1974/75, Platz 32) – Frank Zander, der hinter dem Namen steht, unter eigenem Namen',
    'Alex C.': '„Smile on Your Face“ (1994, Platz 35) – mit Frank Peterson als PeCh',
    'Pras Michel': '„Avenues“ (1997, Platz 51) – mit Ky-Mani Marley und den Refugee Camp All-Stars',
}

def credit(anm):
    a = re.sub(r'(Erstveröffentlichung|Charteinstieg|Videoauskopplung):\s*(\d{1,2}\.\s*)?([A-Za-zä]+\s*)?\d{4}(\s*\([^)]*\))?', '', anm)
    a = re.sub(r'Verkäufe:\s*\+\s*[\d.,]+;?', '', a)
    a = re.sub(r'\{\{.*$|Original:.*$|FN:.*$|B-Seite:.*$', '', a)
    a = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]', r'\1', a).replace('[[', '').replace(']]', '')
    a = ' '.join(a.replace(';', ' ').split()).strip(' ;,.')
    return a

def main():
    scan = json.load(open(os.path.join(P, 'vollscan2-ergebnis.json')))
    gast = {}
    for x in scan['B_gast_frueher']:
        g = x['gast'][0]
        c = credit(g['anm'])
        s = '„%s“ (%d, Platz %s)' % (g['t'].strip(), g['j'], g['p'])
        if c:
            if re.search(r'feat\.|intro\.|&', c) and not c.startswith('mit '): s += ' – als Gast: ' + c
            elif c.startswith('mit '): s += ' – zusammen ' + c
            else: s += ' – ' + c
        gast[x['name']] = s
    gast.update(EXTRA_FRUEHER)
    log = []
    for f, k in (('kuenstler-bis-1979.json', 'kuenstler'), ('kuenstler-1980-1999.json', 'interpreten'), ('kuenstler-ab-2000.json', 'interpreten')):
        pfad = D + f
        daten = json.load(open(pfad))
        n_aend = 0
        for a in daten[k]:
            nm = a['name']
            if nm in M:
                neu, db, extra = M[nm]
                eh = dict(a.get('erster_hit_de') or {})
                alt = (eh.get('titel'), eh.get('jahr'), eh.get('hoechster_platz'))
                if 'pruefung' not in eh:
                    for key in ('datum_einstieg', 'datum_platz_1', 'erstmals_platz_1', 'hinweis', 'unsicher'):
                        if key not in neu and 'titel' in neu: eh.pop(key, None)
                    eh.update(neu)
                    eh['jahr_art'] = JA
                    eh['beleg'] = BELEG
                    eh['pruefung'] = 'berichtigt 29.11.2026 (vorher: „%s“, %s, Platz %s)' % alt
                    a['erster_hit_de'] = eh
                    if db: a['durchbruch'] = db
                    for kk, vv in extra.items():
                        if vv is None: a.pop(kk, None)
                        else: a[kk] = vv
                    nb = [x for x in (a.get('nicht_belegt') or []) if x != 'erster_hit_de']
                    if 'nicht_belegt' in a: a['nicht_belegt'] = nb
                    v = a.setdefault('vorher', {})
                    if 'jahre_bis_erster_hit' in v:
                        seit = a.get('aktiv_seit')
                        v['jahre_bis_erster_hit'] = (eh['jahr'] - seit) if seit else None
                    n_aend += 1; log.append('%s: %s -> %s' % (nm, alt, (eh.get('titel'), eh.get('jahr'), eh.get('hoechster_platz'))))
            if nm in gast:
                v = a.setdefault('vorher', {})
                if v.get('frueher_in_charts') != [gast[nm]]:
                    v['frueher_in_charts'] = [gast[nm]]
                    v['schon_vorher_aktiv'] = True
                    n_aend += 1; log.append('%s: früher in den Charts: %s' % (nm, gast[nm]))
        json.dump(daten, open(pfad, 'w'), ensure_ascii=False, indent=1)
        print(f, 'Änderungen:', n_aend)
    open(os.path.join(P, 'fix_k-log.txt'), 'w').write('\n'.join(log) + '\n')
    print(len(log), 'Einträge -> fix_k-log.txt')

if __name__ == '__main__':
    main()
