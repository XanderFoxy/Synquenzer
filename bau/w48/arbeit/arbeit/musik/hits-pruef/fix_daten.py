#!/usr/bin/env python3
"""Berichtigungen aus der adversarialen Prüfung (29.11.2026) in die Chart-Rohdaten schreiben.
Idempotent: mehrfach ausführbar. Sicherung der Originale beim ersten Lauf in hits-pruef/sicherung/.
Belege: hits-pruef/de_fassung.txt, us_peak_pruef.txt, wiki/ (zwischengespeicherte Quellartikel).
"""
import json, os, re, shutil, sys

HIER = os.path.dirname(os.path.abspath(__file__))
DATEN = os.path.normpath(os.path.join(HIER, '..', 'daten'))
SICH = os.path.join(HIER, 'sicherung')
sys.path.insert(0, os.path.normpath(os.path.join(HIER, '..', 'hits-bau')))
import bau  # nur für schluessel()

os.makedirs(SICH, exist_ok=True)
DAT = {}
for f in bau.DATEIEN:
    p = os.path.join(DATEN, f)
    if not os.path.exists(os.path.join(SICH, f)):
        shutil.copy2(p, os.path.join(SICH, f))
    DAT[f] = json.load(open(p, encoding='utf-8'))

LOG = []


def finde(f, titel, interpret_anfang):
    tr = [s for s in DAT[f]['lieder'] if s['titel'] == titel and s['interpret'].startswith(interpret_anfang)]
    assert len(tr) == 1, (f, titel, interpret_anfang, len(tr))
    return tr[0]


def weg_weitere(s, land, platz=None):
    vor = len(s.get('weitere_charts') or [])
    s['weitere_charts'] = [w for w in (s.get('weitere_charts') or [])
                           if not (w.get('land') == land and w.get('platz') and (platz is None or w.get('platz') == platz))]
    if len(s['weitere_charts']) != vor:
        LOG.append('%s – %s: %s-Platz entfernt' % (s['titel'], s['interpret'], land))


def setze_weitere(s, land, alt, neu):
    for w in s.get('weitere_charts') or []:
        if w.get('land') == land and w.get('platz') == alt:
            w['platz'] = neu
            LOG.append('%s – %s: %s %s -> %s' % (s['titel'], s['interpret'], land, alt, neu))


def hg_weg(s, muster):
    alt = s.get('hintergrund') or ''
    neu = re.sub(r'\s*' + muster, '', alt).strip()
    if neu != alt:
        s['hintergrund'] = neu
        LOG.append('%s: Hintergrund berichtigt' % s['titel'])


def hg_ersetze(s, a, b):
    alt = s.get('hintergrund') or ''
    if a in alt:
        s['hintergrund'] = alt.replace(a, b)
        LOG.append('%s: Hintergrund „%s“ -> „%s“' % (s['titel'], a, b))


def vorlage(s, wert):
    if s.get('vorlage') != wert:
        s['vorlage'] = wert
        LOG.append('%s – %s: Ur-Fassung ergänzt' % (s['titel'], s['interpret']))


A, S67 = 'charts-andere.json', 'charts-1960er-1970er.json'
DE_SATZ = r'In Deutschland (erreichte es|höchstens) Platz %d\.'

# 1) DE-Höchstplatz stammte aus einer anderen Fassung im selben Quellartikel (erste "Germany"-Zeile)
for f, t, a, p in [
    (A, "Surfin' U.S.A.", 'The Beach Boys', 6),          # 6 = Leif Garrett
    (A, 'Blue Velvet', 'Bobby Vinton', 49),               # 49 = Lana Del Rey
    (A, 'Light My Fire', 'The Doors', 44),                # 44 = Will Young
    (A, 'American Woman', 'The Guess Who', 78),           # 78 = Lenny Kravitz
    (A, 'My Love', 'Paul McCartney', 43),                 # im Quellartikel keine DE-Zeile
    (A, 'Come and Get Your Love', 'Redbone', 53),         # 53 = Real McCoy
    (A, 'The Loco-Motion', 'Grand Funk', 3),              # 3 = Kylie Minogue 1988
    (A, 'How Deep Is Your Love', 'Bee Gees', 7),          # 7 = Take That
    (A, 'Glad You Came', 'The Wanted', 44),               # 44 = Vize
    (S67, 'Wooden Heart', 'Joe Dowell', 1),               # 1 = Elvis Presley
    (S67, 'Lean on Me', 'Bill Withers', 9),               # 9 = Club Nouveau
]:
    s = finde(f, t, a)
    weg_weitere(s, 'DE', p)
    hg_weg(s, DE_SATZ % p)
for f in (A, S67):
    s = finde(f, 'Love is Blue', 'Paul Mauriat')
    setze_weitere(s, 'DE', 27, 32)                        # 27 = Vicky Leandros, 32 = Paul Mauriat
    hg_ersetze(s, 'In Deutschland erreichte es Platz 27.', 'In Deutschland erreichte es Platz 32.')

# 2) US-Platz der Ur-Fassung hing an einer (meist deutschen) Coverfassung
for f, t, a in [
    (S67, 'Hundert Mann und ein Befehl', 'Freddy Quinn'), (A, 'Hundert Mann und ein Befehl', 'Freddy Quinn'),
    (S67, 'Delilah', 'Peter Alexander'),
    (S67, 'Mendocino', 'Michael Holm'),
    (S67, 'Chirpy Chirpy Cheep Cheep', 'Middle of the Road'),   # 92 = Lally Stott
    (S67, 'Ein Bett im Kornfeld', 'Jürgen Drews'), (A, 'Ein Bett im Kornfeld', 'Jürgen Drews'),
    (A, 'Sunny', 'Boney M.'),                                   # US 27 nicht belegt
]:
    weg_weitere(finde(f, t, a), 'US')
setze_weitere(finde(S67, 'I Can’t Stand the Rain', 'Eruption'), 'US', 38, 18)   # 38 = Ann Peebles

# 3) charts-andere 1960–1978: US-Höchstplätze aus der Jahresliste kaputt (z. B. 469, 596) ->
#    Wert der Jahrzehnt-Datei übernehmen (dort je Lied aus der Nummer-1-/Liedliste belegt)
ref = {}
for f in bau.DATEIEN[:4]:
    for s in DAT[f]['lieder']:
        c = s['chart']
        if c.get('land') == 'US' and c.get('platz'):
            ref.setdefault(bau.schluessel(s['titel'], s['interpret']), c['platz'])
        for w in s.get('weitere_charts') or []:
            if w.get('land') == 'US' and w.get('platz'):
                ref.setdefault(bau.schluessel(s['titel'], s['interpret']), w['platz'])
for s in DAT[A]['lieder']:
    k = bau.schluessel(s['titel'], s['interpret'])
    c = s['chart']
    if c.get('land') == 'US' and c.get('platz') and k in ref and ref[k] != c['platz']:
        alt = c['platz']
        c['platz'] = ref[k]
        hg_ersetze(s, 'Höchstplatz %d der Hot 100' % alt, 'Höchstplatz %d der Hot 100' % ref[k])
        LOG.append('%s – %s: US %s -> %s (Jahrzehnt-Datei)' % (s['titel'], s['interpret'], alt, ref[k]))
    for w in s.get('weitere_charts') or []:
        if w.get('land') == 'US' and w.get('platz') and k in ref and ref[k] != w['platz']:
            LOG.append('%s – %s: US %s -> %s (Jahrzehnt-Datei)' % (s['titel'], s['interpret'], w['platz'], ref[k]))
            w['platz'] = ref[k]

# 4) Ur-Fassung (Vorlage) fehlte bei Coverversionen
vorlage(finde(S67, 'Wooden Heart', 'Joe Dowell'), {'interpret': 'Elvis Presley', 'jahr': 1960, 'album': 'G.I. Blues'})
for f in (S67, A):
    vorlage(finde(f, 'The Loco-Motion', 'Grand Funk'), {'interpret': 'Little Eva', 'jahr': 1962})
    vorlage(finde(f, 'How Do You Do?', 'Windows'), {'interpret': 'Mouth & MacNeal', 'jahr': 1971})
    vorlage(finde(f, 'Aquarius/Let the Sunshine In', 'The 5th Dimension'), 'Lieder aus dem Musical „Hair“ (Uraufführung 1967)')
Z = 'charts-2000er-2020er.json'
vorlage(finde(Z, 'American Pie', 'Madonna'), 'Don McLean (1971)')
vorlage(finde(Z, 'Lady Marmalade', 'Christina Aguilera'), 'Labelle (1974)')
vorlage(finde(Z, 'Dragostea din tei', 'Haiducii'), 'O-Zone (2003)')
vorlage(finde(Z, 'Do They Know It’s Christmas? (Deutsche Version)', 'Band Aid 30'), 'Band Aid (1984)')
vorlage(finde('charts-1990er.json', 'Cotton Eye Joe', 'Rednex'), 'Traditionelles amerikanisches Volkslied („Cotton-Eyed Joe“, überliefert seit dem 19. Jahrhundert)')
s = finde(A, 'The Loco-Motion', 'Grand Funk')
hg_ersetze(s, 'Höchstplatz 3 der Hot 100', 'Höchstplatz 1 der Hot 100')

# 5) Einzelfehler aus der Stichprobe
s = finde('charts-1980er.json', 'Careless Whisper', 'George Michael')
if not any(x.get('land') == 'DE' for x in s['chart'].get('auch') or []):
    s['chart'].setdefault('auch', []).append({'land': 'DE', 'platz': 3})
    s['chart']['hinweis'] = 'Ergänzung: in Deutschland Platz 3 (Jahreswertung 1984: Platz 31); Wochenzahl nicht erfasst.'
    LOG.append('Careless Whisper: DE Platz 3 ergänzt')
for k in s['kaufen']:
    if 'Make%20It%20Big' in k['link'] and 'George%20Michael' in k['link']:
        k['link'] = 'https://music.apple.com/de/search?term=Wham%21%20Make%20It%20Big'
        k['hinweis'] = 'Ursprüngliches Album „Make It Big“ (1984) – erschien unter dem Namen Wham!. Die Ausgabe aus dem Erscheinungsjahr wählen, nicht Best-of oder Sampler.'
        LOG.append('Careless Whisper: Album-Suchlink auf Wham! berichtigt')

s = finde('charts-1990er.json', 'Boombastic', 'Shaggy')
if not any(x.get('land') == 'DE' for x in s['chart'].get('auch') or []):
    s['chart'].setdefault('auch', []).append({'land': 'DE', 'platz': 2})
    s['chart']['hinweis'] = 'Ergänzung: Nummer 1 in Großbritannien; in Deutschland Platz 2.'
    LOG.append('Boombastic: DE Platz 2 ergänzt')

s = finde(Z, 'Living in a Ghost Town', 'The Rolling Stones')
if s.get('original_album'):
    s['original_album'] = None
    s['kaufen'] = [k for k in s['kaufen'] if 'Hackney' not in k['link']]
    s['album_hinweis'] = 'Erschien als eigenständige Single; auf einem Album nur als Bonustitel der japanischen Ausgabe von „Hackney Diamonds“ (2023).'
    LOG.append('Living in a Ghost Town: Album-Stufe entfernt (nur jap. Bonustitel)')

# 6) Kauf-Stufen: Sammlungen nicht als „Ursprüngliches Album“, kaputte Album-Namen, Remix ohne Urfassung
s = finde(S67, 'Pretty Belinda', 'Chris Andrews')
if s.get('original_album'):
    s['original_album'] = None
    for k in s['kaufen']:
        if 'Heart%20to%20Heart' in k['link']:
            k['art'] = 'compilation'
            k['hinweis'] = '„Heart to Heart – All the Hits and More“ ist eine Hit-Sammlung des Interpreten – nur als letzter Ausweg.'
        elif k['art'] == 'original':
            k['hinweis'] = k['hinweis'].replace('Liegt die Original-Single digital nicht vor, ist das Album der nächste Original-Weg.', 'Ein reguläres Album mit dem Lied ist hier nicht belegt.')
    LOG.append('Pretty Belinda: Hit-Sammlung von Stufe 2 auf Stufe 3')
for f, t, a, alb_alt in [(A, 'Jumpin’ Jack Flash', 'The Rolling Stones', 'Through the Past, Darkly (Big Hits Vol. 2)'),
                         (A, 'Wig-Wam Bam', 'The Sweet', 'The Sweet’s Biggest Hits')]:
    s = finde(f, t, a)
    if s.get('original_album') and s['original_album'].get('titel') == alb_alt:
        s['original_album'] = None
        for k in s['kaufen']:
            if k['art'] == 'naechstes_original':
                k['art'] = 'compilation'
                k['hinweis'] = '„%s“ ist eine Hit-Sammlung der Band – nur als letzter Ausweg.' % alb_alt
        LOG.append('%s: Hit-Sammlung nicht mehr als Ursprüngliches Album' % t)

s = finde(Z, 'Faded', 'Alan Walker')
if (s.get('original_album') or {}).get('titel') == 'NCS: Uplifting':
    s['original_album'] = {'titel': 'Different World', 'jahr': 2018, 'typ': 'studio'}
    for k in s['kaufen']:
        if 'NCS' in k['link']:
            k['link'] = 'https://music.apple.com/de/search?term=Alan%20Walker%20Different%20World'
            k['hinweis'] = 'Album „Different World“ (2018), auf dem das Lied später erschien: nächster Original-Weg, falls die Single digital fehlt. („NCS: Uplifting“ ist eine Label-Sammlung mit der Vorstufe „Fade“.)'
    LOG.append('Faded: Label-Sammlung NCS durch Album Different World (2018) ersetzt')

s = finde(Z, 'I Like', 'Keri Hilson')
if (s.get('original_album') or {}).get('titel', '').startswith('Zweiohrküken'):
    s['original_album'] = {'titel': 'In a Perfect World…', 'jahr': 2009}
    for k in s['kaufen']:
        if 'Zweiohrk' in k['link']:
            k['link'] = 'https://music.apple.com/de/search?term=Keri%20Hilson%20In%20a%20Perfect%20World'
            k['hinweis'] = 'Neuauflage des Albums „In a Perfect World…“ (2009); zuerst lief das Lied im Film „Zweiohrküken“. Nächster Original-Weg, falls die Single digital fehlt.'
    LOG.append('I Like: verstümmelten Album-Namen berichtigt')

s = finde(Z, 'Cold Heart (Pnau Remix)', 'Elton John')
if any(k['link'].endswith('term=Elton%20John%20Cold%20Heart') for k in s['kaufen']):
    s['kaufen'] = [k for k in s['kaufen'] if not k['link'].endswith('term=Elton%20John%20Cold%20Heart')]
    s['kaufen'][0]['hinweis'] = 'Hit-Fassung: „Cold Heart (Pnau Remix)“ – so erschien das Lied 2021 von Anfang an (eine Collage aus älteren Elton-John-Liedern); im Shop genau diese Fassung wählen.'
    s['erstveroeffentlichung']['titel'] = 'Cold Heart (Pnau Remix)'
    LOG.append('Cold Heart: erfundene „Urfassung“ entfernt')

for f, d in DAT.items():
    with open(os.path.join(DATEN, f), 'w', encoding='utf-8') as fh:
        json.dump(d, fh, ensure_ascii=False, indent=1)
print('\n'.join(LOG))
print(len(LOG), 'Änderungen')
