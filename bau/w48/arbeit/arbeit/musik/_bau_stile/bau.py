# Fügt teil1..teil4 zu daten/stile.json zusammen, prüft Kanten und gleicht mit den Chart-Dateien ab.
import json, os, re, sys, unicodedata
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HIER)
import teil1, teil2, teil3, teil4

DATEN = os.path.join(HIER, '..', 'daten')
ZIEL = os.path.join(DATEN, 'stile.json')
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
STOP = {'the', 'and', 'feat', 'featuring', 'with', 'vs', 'x', 'und', 'de', 'la', 'le', 'los', 'das', 'die', 'der', 'mit', 'of', 'a', 'mc', 'dj'}
def worte(i):
    return {w for w in norm(i).split() if w not in STOP and len(w) > 1}

korpus = []
for f in CHARTS:
    for l in json.load(open(os.path.join(DATEN, f)))['lieder']:
        korpus.append({'id': l.get('id') or ('%s#%s' % (f, l.get('nr'))), 'titel': l['titel'], 'interpret': l['interpret'],
                       'jahr': l.get('jahr'), 'land': (l.get('chart') or {}).get('land'),
                       'erst': (l.get('erstveroeffentlichung') or {}).get('jahr'), 'datei': f})
index = {}
for k in korpus:
    for key in {norm(k['titel']), titel_kern(k['titel'])}:
        index.setdefault(key, []).append(k)

def finde(lied, interpret):
    kand = index.get(norm(lied), []) + index.get(titel_kern(lied), [])
    wi = worte(interpret)
    best = None
    for k in kand:
        if wi & worte(k['interpret']):
            if best is None or (k['land'] == 'DE' and best['land'] != 'DE'):
                best = k
    return best

treffer, jahrabw, gesamt = 0, [], 0
for s in stile:
    for liste in ('wegbereiter', 'typische_hits'):
        for h in s[liste]:
            gesamt += 1
            k = finde(h['lied'], h['interpret'])
            if k:
                treffer += 1
                h['chart_id'] = k['id']
                h['chart_jahr'] = k['jahr']
                h['chart_land'] = k['land']
                h['chart_datei'] = k['datei']
                if k['erst'] and abs(k['erst'] - h['jahr']) >= 1:
                    jahrabw.append('%s/%s: %s – %s: hier %s, Chart-Datei Erstveröffentlichung %s (Chart-Jahr %s)' % (s['id'], liste, h['interpret'], h['lied'], h['jahr'], k['erst'], k['jahr']))

# --- Ausgabe ---
kanten = sum(len(s['wurzeln']) for s in stile)
ausgabe = {
    'bereich': 'Stammbaum der Popmusik-Stile (etwa 1895 bis 2026)',
    'stand': '2026-11-29',
    'hinweise': [
        'Eigene Kurzbeschreibungen; keine Texte von anderen Seiten übernommen. Die Quellen sind Wikipedia-Artikel zum Weiterlesen.',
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
