#!/usr/bin/env python3
"""Baut aus daten/noten/original/deutsch.json + international.json die schlanke App-Datei daten/noten-fassungen.json
(Notenblatt „Original / Heute üblich“ mit OSMD). Aufruf: python3 _bau/originalnoten/fassungen-bauen.py"""
import json, os, re

HIER = os.path.dirname(os.path.abspath(__file__))
APP = os.path.normpath(os.path.join(HIER, '..', '..'))


def lies(p):
    return json.load(open(os.path.join(APP, p), encoding='utf-8'))


roh = lies('daten/noten/original/deutsch.json') + lies('daten/noten/original/international.json')
frei = {x['id']: x for x in lies('daten/noten-frei.json')['lieder']}

# Jahr auf dem Umschalter, wo es vom Liedjahr abweicht (aus den Rohdaten: Tochter Zion = Rankes Lied, Erstdruck 1826)
KNOPF_JAHR = {'tochter-zion': '1826'}
# Knopf-Text je Art der „Original“-Datei – ehrlich: nur belegte Erstfassungen heißen „Original“
KNOPF = {
    'originalmelodie': 'Original', 'originalsatz': 'Original', 'erstdruck': 'Original',
    'fruehe_fassung': 'Frühe Fassung', 'urtext_mit_ueberlieferter_melodie': 'Urtext',
    'keine_erstfassung': 'Schlichter Satz', 'nicht_gesetzt': 'Original',
}


def schwierigkeit(datei):
    if not datei:
        return None
    try:
        t = open(os.path.join(APP, datei), encoding='utf-8').read()
    except OSError:
        return None
    m = re.search(r'<miscellaneous-field name="schwierigkeit">([^<]+)<', t)
    return m.group(1).strip() if m else None


def rel(datei):
    return datei[len('daten/'):] if datei and datei.startswith('daten/') else datei


# Interne Arbeits-Wörter („aus dieser Umgebung“) in nutzerfreundliche, weiter ehrliche Sätze übersetzen
ERSETZEN = [
    ('und der Scan-Server war aus dieser Umgebung nicht erreichbar', 'und der Scan ließ sich beim Erstellen der App nicht Note für Note auswerten'),
    ('Scan-Server hier nicht erreichbar.', 'Der Scan ließ sich beim Erstellen der App nicht Note für Note auswerten.'),
    ('die Bildserver waren aus dieser Umgebung nicht erreichbar.', 'sie ließen sich beim Erstellen der App nicht Note für Note auswerten.'),
    ('aus dem Gedächtnis gesetzt (keine Notenvorlage abrufbar)', 'ohne gedruckte Notenvorlage gesetzt (nicht gegen einen Druck geprüft)'),
    ('Älteste hier erreichbare Notenfassung', 'Älteste für die App verfügbare Notenfassung'),
]


def text(v):
    if isinstance(v, str):
        for alt, neu in ERSETZEN:
            v = v.replace(alt, neu)
    return v


def sauber(d):
    return {k: text(v) for k, v in d.items() if v not in (None, '', [], {})}


aus = []
for x in roh:
    o, s = x.get('original') or {}, x.get('standard') or {}
    if not o.get('datei') and not s.get('datei'):
        continue  # z. B. O Holy Night: keine Noten gesetzt – bleibt in der freien Liste mit Links
    art = o.get('art') or 'nicht_gesetzt'
    jahr = KNOPF_JAHR.get(x['id']) or (str(x['jahr']) if art not in ('keine_erstfassung',) and x.get('jahr') else None)
    if art == 'fruehe_fassung':
        m = re.search(r'\b(1[5-9]\d\d)\b', o.get('etikett') or '')
        jahr = m.group(1) if m else jahr
    fr = frei.get(x['id']) or {}
    e = {
        'id': x['id'], 'titel': x['titel'], 'von': x.get('komponist'), 'text': x.get('texter'), 'jahr': x.get('jahr'),
        'frei': x['id'] if fr.get('datei') else None,
        'original': sauber({
            'datei': rel(o.get('datei')), 'knopf': KNOPF.get(art, 'Original'), 'jahr': jahr, 'art': art,
            'echt': bool(o.get('als_erstfassung_belegt')), 'etikett': o.get('etikett'), 'fassung': o.get('fassung'),
            'tonart': o.get('tonart'), 'takt': o.get('takt'), 'begleitung': o.get('begleitung'), 'quelle': o.get('quelle'),
            'anders': o.get('was_anders_als_heute'), 'grund': o.get('grund'), 'stufe': schwierigkeit(o.get('datei')),
        }),
        'heute': sauber({
            'datei': rel(s.get('datei')), 'etikett': s.get('etikett') or 'Heute übliche Fassung', 'fassung': s.get('fassung'),
            'tonart': s.get('tonart'), 'takt': s.get('takt'), 'begleitung': s.get('begleitung'), 'quelle': s.get('quelle'),
            'grund': s.get('grund'), 'stufe': schwierigkeit(s.get('datei')),
        }),
        'lizenz': x.get('lizenz_hinweise'), 'unsicher': x.get('unsicher'), 'weiter': x.get('weiterlesen') or [],
    }
    aus.append(sauber(e))

# Reihenfolge: zuerst die belegten Originale, dann nach Jahr
aus.sort(key=lambda e: (0 if e['original'].get('echt') else 1 if e['original'].get('datei') else 2, e.get('jahr') or 9999))
ziel = os.path.join(APP, 'daten', 'noten-fassungen.json')
with open(ziel, 'w', encoding='utf-8') as f:
    json.dump({'stand': '2026-11-29', 'lieder': aus}, f, ensure_ascii=False, separators=(',', ':'))
for e in aus:
    o = e['original']
    print(f"{e['id']:32} {o.get('knopf')} {o.get('jahr') or '':5} echt={o.get('echt', False)!s:5} O={'ja' if o.get('datei') else '--'} H={'ja' if e['heute'].get('datei') else '--'} stufe={o.get('stufe')}/{e['heute'].get('stufe')}")
print('noten-fassungen.json', os.path.getsize(ziel), 'Bytes,', len(aus), 'Lieder')
