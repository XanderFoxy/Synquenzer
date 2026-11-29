# Berichtigungen aus der adversarialen Prüfung 29.11.2026 (idempotent). Aufruf: python3 -I berichtige.py <F>
import json, re, sys
F = sys.argv[1]
RB = F + '/recherche-bohlen/'
def lade(p): return json.load(open(p))
def speichere(p, d): open(p, 'w').write(json.dumps(d, ensure_ascii=False, indent=1))
n = 0
# 1) Produktionen: Single-Jahr nach de-WP-Diskografie (Liste nennt Aufnahme-/Albumjahr)
JAHR = {'l0195': (1989, '13.03.1989', 1988), 'l0266': (1992, '21.01.1992', 1991), 'l0284': (1992, '23.03.1992', 1991),
        'l0293': (1993, '15.02.1993', 1992), 'l0301': (1993, '31.05.1993', 1992), 'l0384': (1998, '02.02.1998', 1997),
        'l0403': (1999, '19.04.1999', 1998), 'l0814': (2014, '14.03.2014', 2013)}
DISKO = 'https://de.wikipedia.org/wiki/Dieter_Bohlen/Diskografie'
p = RB + 'bohlen-produktionen.json'; d = lade(p)
for l in d['lieder']:
    if l['id'] in JAHR:
        neu, dat, alt = JAHR[l['id']]
        satz = 'Single erschienen am %s (in der Wikipedia-Liste unter %d geführt)' % (dat, alt)
        if l['jahr'] != neu or satz not in (l.get('hinweis') or ''):
            l['jahr'] = neu
            alt_h = [t for t in (l.get('hinweis') or '').split('; ') if t and 'Single erschienen am' not in t]
            l['hinweis'] = '; '.join([satz] + alt_h)
            if DISKO not in l['quelle']: l['quelle'].append(DISKO)
            n += 1
    if l['id'] == 'l0403':
        s = ('Unsicher: Kim Wilde hatte 1981 einen gleichnamigen Hit (geschrieben von Ricky und Marty Wilde). Ob Touchés Fassung '
             'eine Coverversion ist, ließ sich hier nicht mit Platten-Credits prüfen; Bohlen als Autor nur laut Wikipedia-Liste.')
        if s not in (l.get('hinweis') or ''):
            l['hinweis'] = '; '.join(t for t in [l.get('hinweis'), s] if t); l['sicherheit'] = 'unsicher'; n += 1
        if l.get('typ') == 'Original': l['typ'] = 'unklar: laut Wikipedia-Liste Original, vielleicht Coverversion'; n += 1
# 2) Hinweis „Wikipedia-Liste: N Titel JJJJ, davon …“ klarer: zählt alle Titel des Interpreten im Jahr, nicht nur dieses Album
RX = re.compile(r'Wikipedia-Liste: (\d+) Titel (\d{4}), davon (\d+) mit Bohlen als Autor, (\d+) als Produzent')
for a in d['alben']:
    h = a.get('hinweis') or ''
    if RX.search(h):
        a['hinweis'] = RX.sub(lambda m: 'Wikipedia-Liste für %s im Jahr %s (alle Titel, nicht nur dieses Album): %s Titel, davon %s mit Bohlen als Autor, %s als Produzent'
                              % (a['interpret'], m.group(2), m.group(1), m.group(3), m.group(4)), h); n += 1
speichere(p, d)
# 3) Zeitleiste: Bühnencomeback am 31.08.2019 (Presse), nicht „im September“
p = RB + 'bohlen-leben-diskografie.json'; d = lade(p)
MP = 'https://www.morgenpost.de/kultur/article226949005/Dieter-Bohlen-live-in-der-Zitadelle-Spandau-Berlin-Duenn-gehaucht-bis-gekraechzt.html'
for z in d['leben']['zeitleiste']:
    if 'Zitadelle Spandau' in z['ereignis'] and 'im September 2019' in z['ereignis']:
        z['ereignis'] = z['ereignis'].replace('im September 2019', 'am 31. August 2019')
        if MP not in z['quelle']: z['quelle'].append(MP)
        n += 1
# 4) Videoalbum „30“: Wiki-Rest „* siehe Kompilation“ in Lesersprache
for v in d['modern_talking']['videoalben']:
    if v['titel'] == '30' and '* siehe Kompilation' in (v.get('anmerkung') or ''):
        v['anmerkung'] = v['anmerkung'].replace('* siehe Kompilation', 'in Deutschland zusammen mit der gleichnamigen Kompilation gezählt (Platz 12)'); n += 1
speichere(p, d)
print('Änderungen:', n)
