# Gemeinsame Hilfen für die Musik-Fanseiten (Bohlen, Alphaville): Datum, Jahrzehnte, Katalog-Bausteine.
import re

MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']
# Suchlinks: werden im Browser aus „Interpret Titel“ gebaut (kern.js, Block „katalog“). Linktexte ohne Markennamen.
SUCH = {'k': 'https://music.apple.com/de/search?term=', 'kt': 'Original kaufen & hören',
        'v': 'https://www.youtube.com/results?search_query=',
        't': 'https://www.musixmatch.com/search?query=', 'tt': 'Songtext (lizenzierte Seite)'}
SORTIERUNG = [['zeit', 'Älteste zuerst'], ['neu', 'Neueste zuerst'], ['chart', 'Beste Charts'], ['abc', 'A–Z']]
JAHRZEHNTE = [['1970', '70er'], ['1980', '80er'], ['1990', '90er'], ['2000', '2000er'], ['2010', '2010er'], ['2020', '2020er']]
CHARTS = [['chart', 'In den Charts'], ['top10', 'Top 10'], ['eins', 'Nr. 1']]

def datum(d):
    """'1984-09-24' -> '24.09.1984', '1986-01' -> 'Januar 1986', sonst unverändert."""
    if not d:
        return ''
    d = str(d)
    if re.match(r'^\d{4}-\d\d-\d\d$', d):
        return '%s.%s.%s' % (d[8:], d[5:7], d[:4])
    if re.match(r'^\d{4}-\d\d$', d):
        return '%s %s' % (MONATE[int(d[5:7]) - 1], d[:4])
    return d

def jahr_aus(*texte):
    for t in texte:
        m = re.search(r'(1[89]\d\d|20\d\d)', str(t or ''))
        if m:
            return int(m.group(1))
    return None

def jahrzehnt(j):
    if not j:
        return []
    return ['j:%d' % (int(j) // 10 * 10)]

def chart_tags(c):
    if not c:
        return []
    t = ['h:chart']
    if c <= 10:
        t.append('h:top10')
    if c == 1:
        t.append('h:eins')
    return t

def charts_text(platz, wochen=None, jahr=None):
    if not platz:
        return None
    t = 'Platz %s' % platz
    if wochen:
        t += ' · %s %s' % (wochen, 'Woche' if str(wochen) == '1' else 'Wochen')
    if jahr:
        t += ' (Höchststand %s)' % jahr
    return t

def zeilen(*paare):
    """Details-Liste ohne leere Werte."""
    out = []
    for k, v in paare:
        if v in (None, '', [], '–'):
            continue
        out.append([k, v])
    return out

def posten(**kw):
    """Katalog-Eintrag ohne leere Felder."""
    return {k: v for k, v in kw.items() if v not in (None, '', [])}

def sortkey(datum_text, jahr, nr=None):
    s = datum_text if datum_text and re.match(r'^\d{4}', str(datum_text)) else str(jahr or '')
    if nr is not None:
        s += '~%03d' % nr
    return s

BELEG = {'A': ('Beleg A: Wikipedia, Veranstalter oder Ticketseite', 'gruen'), 'B': ('Beleg B: Pressebericht', 'grau'),
         'C': ('Beleg C: Fan-Quelle, unbestätigt', 'gelb'), 'D': ('Beleg D: widersprüchlich oder unbelegt', 'rot')}

def beleg(stufe):
    if stufe not in BELEG:
        return None
    t, ton = BELEG[stufe]
    return {'t': t, 'ton': ton}
