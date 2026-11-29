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
    if re.match(r'^\d{4}$', s):
        s += '-99'      # nur Jahr bekannt -> ans Ende des Jahres (nicht vor die genau datierten)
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

# Marken-/Produktnamen in Fließtexten umschreiben (Werktitel, Hallen, Quellen und Adressen bleiben unverändert).
MARKEN = [(r'\bTikTok Billboard Top 50\b', 'Kurzvideo-Charts'), (r'\büber TikTok\b', 'über eine Kurzvideo-Plattform'), (r'\bTikTok\b', 'Kurzvideo-Plattform'),
          (r'\bApple Music\b', 'Musikdienst'), (r'\bYouTube\b', 'Videoplattform'), (r'\bMusixmatch\b', 'Songtext-Anbieter'),
          (r'\bDiscogs\b', 'Diskografie-Datenbank'), (r'\bMusicBrainz\b', 'Musikdatenbank'), (r'\bsetlist\.fm\b', 'Setlisten-Archiv'),
          (r'\bconcertarchives(\.org)?\b', 'Konzertarchiv'), (r'\beventim\b', 'Ticketportal'), (r'\(TIDAL\)', '(Musikdienst)'), (r'\bTIDAL\b', 'Musikdienst'),
          (r'im Online-Spiel „Dark Age of Camelot“', 'in einem Online-Spiel')]

# Notizen über die Recherche-Umgebung („aus dieser Umgebung nicht erreichbar“, „Schwester-Recherche“ …) in Lesersprache (29.11.).
# Inhaltlich bleibt es ehrlich: Was nicht direkt geprüft werden konnte, steht weiter da.
LESER = [
    (r'Nur Wikipedia \(de/en\) und eine Websuche waren erreichbar\. Offizielle Seite \(alphaville\.earth\), setlist\.fm, Discogs, MusicBrainz, Apple Music und YouTube ließen sich nicht direkt öffnen',
     'Grundlage sind die deutsche und englische Wikipedia samt ihren Belegen und eine Websuche. Die offizielle Website, das Setlisten-Archiv, '
     'Musikdatenbanken, der Musikdienst und die Videoplattform konnten nicht direkt geöffnet werden'),
    (r'Widersprüche zwischen Quellen sind im Feld „hinweis“ vermerkt\.', 'Widersprüche zwischen Quellen stehen beim Eintrag unter „Hinweis“.'),
    (r'Die offizielle Seite alphaville\.earth, setlist\.fm und Ticketseiten ließen sich aus dieser Umgebung nicht direkt öffnen\. Termine stammen aus dem Suchindex der offiziellen Startseite sowie aus',
     'Die Termine stammen aus der Terminliste der offiziellen Website (gelesen über Suchergebnisse, die Seite selbst ließ sich nicht direkt öffnen) sowie aus'),
    (r'Discogs-IDs stammen aus den Weblinks der de-Wikipedia; Discogs, offiziellecharts\.de, hitparade\.ch, YouTube und Apple waren in dieser Recherche-Umgebung nicht erreichbar\.',
     'Die Links zur Diskografie-Datenbank stammen aus den Weblinks der deutschen Wikipedia; diese Seiten und die Chart-Archive wurden nicht direkt gegengeprüft.'),
    (r'Discogs und MusicBrainz waren aus dieser Umgebung nicht erreichbar \(Netzwerksperre\); ein Abgleich mit Discogs-Credits steht noch aus\.',
     'Ein Abgleich mit den Credits in Musikdatenbanken steht noch aus.'),
    (r'setlist\.fm, concertarchives\.org, eventim, Fanseiten waren aus der Arbeitsumgebung nicht abrufbar; deren Angaben stammen aus Suchmaschinen-Auszügen und sind vor Veröffentlichung auf der Originalseite zu prüfen\.',
     'Setlisten-Archiv, Konzertarchiv, Ticketportal und Fanseiten ließen sich nicht direkt öffnen; Angaben daraus stammen aus Suchergebnis-Auszügen – bitte auf der Originalseite nachsehen.'),
    (r' \(über Suchmaschinen-Auszug gelesen\)', ' (gelesen über Suchergebnisse)'),
    (r'1313 Zeilen, rund 1000 Werke; Schwester-Recherche recherche-bohlen/bohlen-produktionen\.json', 'rund 1000 Werke'),
    (r' \(laut Schwester-Recherche\)', ''),
    (r' Apple-ID laut en-Wikipedia: id\d+\.', ''),
    (r'„songtext_link“ führt zur Suche bei Musixmatch \(Anbieter mit Verlagslizenzen\)', 'Der Knopf „Songtext“ führt zur Suche bei einem Anbieter mit Lizenz der Musikverlage'),
]
_LESER_RX = [(re.compile(a), b) for a, b in LESER]
LESER_TEXT = re.compile('|'.join(a for a, _ in LESER))

def fuer_leser(text):
    for rx, neu in _LESER_RX:
        text = rx.sub(neu, text)
    return text
import re as _re
_MARKEN_RX = [(_re.compile(a), b) for a, b in MARKEN]
MARKE = _re.compile('|'.join(a for a, _ in MARKEN + LESER))  # auch Lesersprache-Umschreibungen (auslassen)
_NICHT = {'t', 'i', 'u', 'id', 'q', 'svg', 'land', 'grenzen', 'orte', 'such', 's', 'v', 'z', 'f', 'lk', 'symbol', 'ziel', 'ausschnitte', 'vb'}

def ohne_marken(text):
    text = fuer_leser(text)
    for rx, neu in _MARKEN_RX:
        text = rx.sub(neu, text)
    return text

def marken_raus(x, schluessel=None):
    """Geht durch die fertigen Bereiche und schreibt Markennamen in Fließtexten um (nicht in Titeln, Adressen, Quellen)."""
    if isinstance(x, str):
        return x if x.startswith(('http', '#')) else ohne_marken(x)
    if isinstance(x, list):
        return [marken_raus(v, schluessel) for v in x]
    if isinstance(x, dict):
        return {k: (v if k in _NICHT else marken_raus(v, k)) for k, v in x.items()}
    return x
