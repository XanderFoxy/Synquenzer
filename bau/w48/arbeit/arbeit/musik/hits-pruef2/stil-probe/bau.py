# Fügt teil1..teil4 zu daten/stile.json zusammen, prüft Kanten und gleicht mit den Chart-Dateien ab.
import json, os, re, sys, unicodedata
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HIER)
import teil1, teil2, teil3, teil4

DATEN = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/daten'
ZIEL = '/tmp/claude-0/-home-user-Deutsch-Mit-Xander/9f6e2ea9-5438-5564-bb39-64bc754f0143/scratchpad/arbeit/musik/hits-pruef2/stil-probe/stile-probe.json'
CHARTS = ['charts-1960er-1970er.json', 'charts-1980er.json', 'charts-1990er.json', 'charts-2000er-2020er.json', 'charts-andere.json']

stile = teil1.STILE + teil2.STILE + teil3.STILE + teil4.STILE
fehler, warn = [], []

# --- ids eindeutig, Kanten vorhanden ---
ids = [s['id'] for s in stile]
dop = {i for i in ids if ids.count(i) > 1}
if dop: fehler.append('doppelte ids: %s' % sorted(dop))
nach_id = {s['id']: s for s in stile}
for s in stile:
    if not re.fullmatch(r'[a-z0-9_]+', s['id']): fehler.append('id-Format: ' + s['id'])
    for w in s['wurzeln']:
        if w not in nach_id: fehler.append('%s: unbekannte Wurzel %s' % (s['id'], w))
        elif w == s['id']: fehler.append('%s: Wurzel auf sich selbst' % s['id'])
        elif nach_id[w]['entstanden']['jahr_von'] > s['entstanden']['jahr_von']:
            warn.append('Chronologie: %s (%d) hat jüngere Wurzel %s (%d)' % (s['id'], s['entstanden']['jahr_von'], w, nach_id[w]['entstanden']['jahr_von']))
    if len(set(s['wurzeln'])) != len(s['wurzeln']): fehler.append('%s: doppelte Wurzel' % s['id'])
    for feld in ('was_neu_war', 'name'):
        if not s[feld].strip(): fehler.append('%s: %s leer' % (s['id'], feld))
    if not s['technik']: fehler.append('%s: technik leer' % s['id'])
    if not s['wegbereiter']: fehler.append('%s: wegbereiter leer' % s['id'])
    if not s['typische_hits']: fehler.append('%s: typische_hits leer' % s['id'])
    if not s['quellen']: fehler.append('%s: quellen leer' % s['id'])
    saetze = len(re.findall(r'[.!?](\s|$)', s['was_neu_war']))
    if saetze > 2: warn.append('%s: was_neu_war hat %d Sätze' % (s['id'], saetze))

# --- Weiterentwicklung = Umkehrung der Wurzeln (nach Jahr sortiert) ---
for s in stile: s['weiterentwicklung'] = []
for s in sorted(stile, key=lambda x: (x['entstanden']['jahr_von'], x['id'])):
    for w in s['wurzeln']:
        if w in nach_id: nach_id[w]['weiterentwicklung'].append(s['id'])

# Zyklusprüfung
def zyklus():
    farbe = {}
    def besuch(n, pfad):
        farbe[n] = 1
        for k in nach_id[n]['weiterentwicklung']:
            if farbe.get(k) == 1: return pfad + [k]
            if not farbe.get(k):
                r = besuch(k, pfad + [k])
                if r: return r
        farbe[n] = 2
    for n in nach_id:
        if not farbe.get(n):
            r = besuch(n, [n])
            if r: return r
z = zyklus()
if z: fehler.append('Zyklus: ' + ' -> '.join(z))

# --- Abgleich mit den Chart-Dateien ---
def norm(t):
    t = unicodedata.normalize('NFKD', t)
    t = ''.join(c for c in t if not unicodedata.combining(c)).lower()
    t = t.replace('&', ' and ').replace('’', "'").replace('´', "'")
    t = re.sub(r"[^a-z0-9 ]+", ' ', t)
    return re.sub(r'\s+', ' ', t).strip()
def titel_kern(t):
    t = re.sub(r'\([^)]*\)', ' ', t)
    return norm(t)
def titel_schluessel(t):
    out = set()
    for teil in [t] + t.split('/'):
        for k in (norm(teil), titel_kern(teil)):
            k = re.sub(r'\bpart\b', 'pt', k)
            k = re.sub(r'^the ', '', k)
            if k: out.add(k)
    return out
STOP = {'the', 'and', 'feat', 'featuring', 'with', 'vs', 'x', 'und', 'de', 'la', 'le', 'los', 'das', 'die', 'der', 'mit', 'of', 'a', 'mc', 'dj'}
def worte(i):
    w = {w for w in norm(i).split() if w not in STOP and len(w) > 1}
    return w or {norm(i)}

korpus = []
for f in CHARTS:
    for l in json.load(open(os.path.join(DATEN, f)))['lieder']:
        korpus.append({'id': l.get('id') or ('%s#%s' % (f, l.get('nr'))), 'titel': l['titel'], 'interpret': l['interpret'],
                       'jahr': l.get('jahr'), 'land': (l.get('chart') or {}).get('land'),
                       'erst': (l.get('erstveroeffentlichung') or {}).get('jahr'), 'datei': f})
index = {}
for k in korpus:
    for key in titel_schluessel(k['titel']):
        index.setdefault(key, []).append(k)

def finde(lied, interpret, jahr):
    kand = []
    for key in titel_schluessel(lied):
        kand += index.get(key, [])
    wi = worte(interpret)
    passend = [k for k in kand if wi & worte(k['interpret'])
               and not (k['erst'] and abs(k['erst'] - jahr) > 3)]   # andere Fassung (z. B. Neuaufnahme) ausschliessen
    if not passend: return None
    return min(passend, key=lambda k: (abs((k['jahr'] or jahr) - jahr), k['land'] != 'DE'))

# Jahre, bei denen die eigene Angabe bewusst von der Erstveröffentlichung in der Chart-Datei abweicht
EIGENES_JAHR = {
    ('One Kiss', 2018): 'Single erschien im April 2018',
    ('Butterfly', 2000): 'Single-Fassung 2000 (Album 1999)',
    ('Macarena (Bayside Boys Remix)', 1995): 'der Remix erschien 1995, das Original 1993',
    ('Waves (Robin Schulz Remix)', 2014): 'der Remix erschien 2014, das Original 2013',
    ('Missing (Todd Terry Remix)', 1995): 'der Remix erschien 1995, das Original 1994',
    ("Hips Don't Lie", 2006): 'Single erschien Anfang 2006',
}

treffer, jahrabw, gesamt = 0, [], 0
for s in stile:
    for liste in ('wegbereiter', 'typische_hits'):
        for h in s[liste]:
            gesamt += 1
            k = finde(h['lied'], h['interpret'], h['jahr'])
            if k:
                treffer += 1
                h['chart_id'] = k['id']
                h['chart_jahr'] = k['jahr']
                h['chart_land'] = k['land']
                h['chart_datei'] = k['datei']
                if k['erst'] and k['erst'] != h['jahr']:
                    if (h['lied'], h['jahr']) in EIGENES_JAHR:
                        jahrabw.append('BEHALTEN %s: %s – %s %s (Chart-Datei %s): %s' % (s['id'], h['interpret'], h['lied'], h['jahr'], k['erst'], EIGENES_JAHR[(h['lied'], h['jahr'])]))
                    else:
                        jahrabw.append('ANGEPASST %s: %s – %s %s -> %s' % (s['id'], h['interpret'], h['lied'], h['jahr'], k['erst']))
                        h['jahr'] = k['erst']

# --- Ausgabe ---
kanten = sum(len(s['wurzeln']) for s in stile)
ausgabe = {
    'bereich': 'Stammbaum der Popmusik-Stile (etwa 1895 bis 2026)',
    'stand': '2026-11-29',
    'hinweise': [
        'Eigene Kurzbeschreibungen; keine Texte von anderen Seiten übernommen. Die Quellen sind Wikipedia-Artikel zum Weiterlesen (Titel am 29.11.2026 über die Wikipedia-Schnittstelle auf Existenz geprüft).',
        'Stile haben fließende Grenzen. Jahr und Ort von „entstanden“ sind Näherungen für den Zeitpunkt, an dem der Stil als eigene Richtung erkennbar wurde; Vorläufer können älter sein.',
        'wurzeln = Stile, aus denen ein Stil hervorging; weiterentwicklung = Stile, die ihn als Wurzel nennen (automatisch als Umkehrung berechnet, daher immer konsistent).',
        'jahr bei wegbereiter und typische_hits = Erscheinungsjahr des Liedes. Steht das Lied auch in einer der Chart-Dateien, verweisen chart_id, chart_datei, chart_land und chart_jahr (Jahr des Chart-Eintrags) darauf.',
        'technik nennt Instrumente, Geräte und Arbeitsweisen allgemein, ohne Marken- oder Modellnamen.',
        'Die Auswahl der Lieder folgt Bekanntheit und Chart-Erfolg (Deutschland, USA, Großbritannien), nicht persönlichem Geschmack.',
    ],
    'felder': {
        'id': 'eindeutiger Schlüssel (Kleinbuchstaben)',
        'name': 'Anzeigename',
        'entstanden': '{jahr_von, ort}',
        'wurzeln': 'Liste von Stil-ids',
        'was_neu_war': '1–2 Sätze',
        'technik': 'Instrumente, Geräte und Arbeitsweisen, die den Stil möglich machten',
        'wegbereiter': '[{interpret, lied, jahr, chart_*?}]',
        'typische_hits': '[{lied, interpret, jahr, chart_*?}]',
        'weiterentwicklung': 'Liste von Stil-ids (Umkehrung von wurzeln)',
        'quellen': '[{titel, url}]',
        'hinweis': 'optional: Einordnung, weitere Wurzeln ohne eigenen Eintrag',
    },
    'zahlen': {
        'stile': len(stile),
        'kanten': kanten,
        'lieder': gesamt,
        'davon_in_chart_dateien': treffer,
        'aeltester_stil': min(s['entstanden']['jahr_von'] for s in stile),
        'juengster_stil': max(s['entstanden']['jahr_von'] for s in stile),
    },
    'stile': sorted(stile, key=lambda x: (x['entstanden']['jahr_von'], x['name'])),
}
if fehler:
    print('FEHLER:'); [print(' -', f) for f in fehler]; sys.exit(1)
with open(ZIEL, 'w', encoding='utf-8') as f:
    json.dump(ausgabe, f, ensure_ascii=False, indent=1)
with open(os.path.join(HIER, 'bericht_bau.txt'), 'w', encoding='utf-8') as f:
    f.write('WARNUNGEN\n' + '\n'.join(warn) + '\n\nJAHR-ABWEICHUNGEN\n' + '\n'.join(jahrabw) + '\n')
print('ok', ausgabe['zahlen'])
print('Warnungen:', len(warn)); [print(' -', w) for w in warn]
print('Jahr-Abweichungen:', len(jahrabw)); [print(' -', w) for w in jahrabw]
