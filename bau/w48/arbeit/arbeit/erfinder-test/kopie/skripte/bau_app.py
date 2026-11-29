#!/usr/bin/env python3
"""Erfinder-Check – baut die App-Daten.

Liest ALLE Recherche-Dateien daten/*.json, führt sie zusammen (doppelte ids werden
vereinigt), umschreibt die letzten Firmennamen, repariert kaputte Links, trägt den
Link-Prüfstand ein und schreibt:

  daten/app/register.json        kleines Verzeichnis für Startseite, Suche, Personen
  daten/app/akten-<bereich>.json volle Akten je Bereich (werden erst bei Bedarf geladen)

Danach werden in sw.js die Version (Fassung + Prüfsumme aller App-Dateien) und die
Dateiliste eingetragen, damit ein Update sicher auf dem iPhone ankommt.

Aufruf:  python3 skripte/bau_app.py          (nach JEDER Änderung an Daten oder App)
Neue Fassung: FASSUNG unten hochzählen.
"""
import glob
import hashlib
import json
import os
import re
import sys
import unicodedata

FASSUNG = 1
STAND = '2026-11-28'

WURZEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATEN = os.path.join(WURZEL, 'daten')
AUS = os.path.join(DATEN, 'app')

BEREICHE = [
    {'k': 'licht', 'name': 'Licht & Energie', 'unter': 'Lampen, Strom, Batterien, Kraftwerke'},
    {'k': 'kommunikation', 'name': 'Kommunikation', 'unter': 'Telegraf, Telefon, Funk, Netz'},
    {'k': 'verkehr', 'name': 'Verkehr', 'unter': 'Rad, Auto, Bahn, Schiff, Flug'},
    {'k': 'computer', 'name': 'Computer', 'unter': 'Rechnen, Chips, Programme'},
    {'k': 'medizin', 'name': 'Medizin', 'unter': 'Impfung, Narkose, Röntgen, Insulin'},
    {'k': 'alltag', 'name': 'Alltag', 'unter': 'Papier, Druck, Kunststoff, Küche'},
    {'k': 'wissenschaft', 'name': 'Wissenschaft', 'unter': 'Große Prioritätsstreits'},
]
DATEI_BEREICH = {
    'licht_strom_energie.json': 'licht',
    'kommunikation.json': 'kommunikation',
    'verkehr.json': 'verkehr',
    'rechnen_computer.json': 'computer',
    'medizin.json': 'medizin',
    'alltag_chemie.json': 'alltag',
    'wissenschaft_streit.json': 'wissenschaft',
}
# Prüfstand, wenn ein Eintrag kein Feld "pruefung" hat (aus dem "hinweis" der jeweiligen Datei)
PRUEF_STANDARD = {'licht': 'teilweise', 'verkehr': 'fachwissen', 'medizin': 'fachwissen'}

# Doppelte Themen: hier wird festgelegt, welcher Bereich führt (Rest kommt als Zweitbereich dazu)
HAUPTBEREICH = {'smartphone': 'computer'}

# Firmen- und Produktnamen in Fließtexten umschreiben (Designregel: keine Markennamen in der Oberfläche)
ERSETZEN = [
    ('zur Firma „Ediswan“ zusammen', 'zu einer gemeinsamen Firma zusammen'),
    ('mit einem Siemens-Wechselstromgenerator', 'mit einem Wechselstromgenerator'),
    ('Bell Labs stellte 1954', 'Ein Forschungslabor eines US-Telefonkonzerns stellte 1954'),
    ('Bell Labs gebührt', 'Dem Forschungsteam eines US-Telefonkonzerns gebührt'),
    (' (Bell Labs)', ' (Forschungslabor eines US-Telefonkonzerns)'),
    ('laut PBS', 'laut einer US-Fernsehdokumentation (siehe Quellen)'),
]
PERSON_ERSETZEN = {'Sony': 'Entwicklerteam eines japanischen Elektronikkonzerns'}
VERBOTEN = re.compile(r'\b(Sony|Bell Labs|Ediswan|PBS|iPhone|Android|Apple|Microsoft|Google|Nokia|IBM)\b')

# Kaputte oder von hier nicht erreichbare Links (am 28.11.2026 geprüft) ersetzen
URL_ERSATZ = {
    'https://en.wikipedia.org/wiki/Daniel_Colladon': 'https://en.wikipedia.org/wiki/Jean-Daniel_Colladon',
    'https://en.wikipedia.org/wiki/Penydarren_locomotive': 'https://en.wikipedia.org/wiki/Penydarren_(locomotive)',
    'https://simple.wikipedia.org/wiki/Lightning_rod': 'https://en.wikipedia.org/wiki/Lightning_rod',
}

# Laut Bericht der Licht-Recherche in jener Sitzung nicht belegt → offen markieren
ZUSATZ_ZU_PRUEFEN = {
    'batterie': ['Jahr von Galvanis Froschschenkel-Veröffentlichung (1791)'],
    'blitzableiter': ['Franklins erster Vorschlag (um 1750)'],
    'dynamo': ['Jahr von Grammes Ringanker-Maschine (1871)'],
    'transformator': ['Faradays Eisenring-Versuch (1831)'],
    'kernspaltung': ['Ida Noddacks Vermutung (1934)'],
}

ROLLEN = {'vorlaeufer', 'parallel', 'patent', 'durchbruch', 'verbesserer'}
AMPEL = {'mythos', 'teils', 'stimmt'}

# Namen, die keine einzelne Person sind (Teams, Gruppen, Orte, Anlagen)
GRUPPEN_ANFANG = ('Unbekannte', 'unbekannte', 'Verfasser', 'Entwicklerteam', 'Team ', 'Bedienungsteam',
                  'Forschungsteams', 'Babylonische', 'Bronzezeitliche', 'Chinesische', 'Europäische',
                  'Niederländische', 'Völker', 'Mönche', 'Papiermacher', 'Internationale', 'Kernkraftwerk',
                  'Calder Hall', 'EBR-I', 'X-10-Reaktor')
# Gleiche Person, verschiedene Schreibweisen
ALIAS = {
    'Thomas Edison': 'Thomas Alva Edison',
    'Werner Siemens': 'Werner von Siemens',
    'Pythagoras': 'Pythagoras von Samos',
    'László Bíró': 'László József Bíró',
}


def fehler(t):
    print('FEHLER:', t)
    sys.exit(1)


def ersetze_text(s):
    for a, b in ERSETZEN:
        s = s.replace(a, b)
    return s


def tief_ersetzen(o):
    if isinstance(o, str):
        return ersetze_text(o)
    if isinstance(o, list):
        return [tief_ersetzen(x) for x in o]
    if isinstance(o, dict):
        return {k: tief_ersetzen(v) for k, v in o.items()}
    return o


def schaetze_jahr(jahr, text):
    """Jahr für die Sortierung: (wert, ungefaehr). Ohne Angabe: (None, False)."""
    if isinstance(jahr, int):
        return jahr, False
    t = (text or '').replace('–', '-')
    vc = 'v. Chr' in t or 'v.Chr' in t
    m = re.search(r'(\d{1,2})\.\s*(?:(?:und|bis|-)\s*\d{1,2}\.\s*)?Jahrhundert', t)
    if m:
        n = int(m.group(1))
        return (-(n * 100) if vc else (n - 1) * 100), True
    m = re.search(r'(\d{2,4})', t)
    if m and ('Jahren' not in t):
        n = int(m.group(1))
        return (-n if vc else n), True
    return None, False


def jahr_anzeige(jahr, text):
    if text:
        return text
    if isinstance(jahr, int):
        return f'{-jahr} v. Chr.' if jahr < 0 else str(jahr)
    return 'Jahr unsicher'


def ascii_schluessel(s):
    s = s.replace('ß', 'ss')
    s = unicodedata.normalize('NFKD', s)
    s = ''.join(c for c in s if not unicodedata.combining(c))
    s = re.sub(r'[^a-zA-Z0-9]+', '-', s).strip('-').lower()
    return s


def ist_gruppe(name):
    return name.startswith(GRUPPEN_ANFANG) or name in PERSON_ERSETZEN.values()


def personen_aus(name):
    """'Orville und Wilbur Wright' -> ['Orville Wright', 'Wilbur Wright']. Gruppen bleiben ganz."""
    ohne = re.sub(r'\s*\([^)]*\)', '', name).strip()
    if ist_gruppe(ohne):
        return [(ohne, True)]
    teile = [t.strip() for t in re.split(r',\s*|\s+und\s+|\s*&\s*|\s+mit\s+', ohne) if t.strip()]
    teile = [t for t in teile if t[0].isupper() and t not in ('Team',)]
    aus = []
    for i, t in enumerate(teile):
        if ' ' not in t and i + 1 < len(teile):
            nach = next((x for x in teile[i + 1:] if ' ' in x), None)
            if nach:
                t = t + ' ' + nach.split(' ')[-1]
        aus.append(ALIAS.get(t, t))
    return [(a, False) for a in aus] or [(ohne, False)]


def lade():
    dateien = sorted(glob.glob(os.path.join(DATEN, '*.json')))
    if not dateien:
        fehler('keine Recherche-Dateien in daten/')
    akten, reihenfolge, hinweise = {}, [], {}
    for pfad in dateien:
        name = os.path.basename(pfad)
        if name not in DATEI_BEREICH:
            fehler(f'{name}: unbekannte Datei – bitte in DATEI_BEREICH eintragen')
        bereich = DATEI_BEREICH[name]
        roh = json.load(open(pfad, encoding='utf-8'))
        hinweise[bereich] = {'bereich': roh.get('bereich'), 'hinweis': roh.get('hinweis', ''), 'datei': name}
        for e in roh['eintraege']:
            e = tief_ersetzen(e)
            e['_bereich'] = bereich
            e.setdefault('pruefung', PRUEF_STANDARD.get(bereich, 'fachwissen'))
            for b in e['beteiligte']:
                b['person'] = PERSON_ERSETZEN.get(b['person'], b['person'])
            if e['id'] in akten:
                akten[e['id']] = vereine(akten[e['id']], e)
            else:
                akten[e['id']] = e
                reihenfolge.append(e['id'])
    return [akten[i] for i in reihenfolge], hinweise


def vereine(a, b):
    """Gleiche id aus zwei Dateien: reichere Fassung führt, Beteiligte und Quellen werden ergänzt."""
    haupt, neben = (a, b) if len(a['beteiligte']) >= len(b['beteiligte']) else (b, a)
    soll = HAUPTBEREICH.get(a['id'])
    if soll and neben['_bereich'] == soll:
        haupt, neben = neben, haupt
    namen = {ascii_schluessel(x['person']) for x in haupt['beteiligte']}
    for x in neben['beteiligte']:
        if ascii_schluessel(x['person']) not in namen:
            haupt['beteiligte'].append(x)
    urls = {q['url'] for q in haupt['quellen']}
    haupt['quellen'] += [q for q in neben['quellen'] if q['url'] not in urls]
    haupt['_zweit'] = neben['_bereich']
    haupt['zu_pruefen'] = list(dict.fromkeys((haupt.get('zu_pruefen') or []) + (neben.get('zu_pruefen') or [])))
    print(f'  vereint: {a["id"]} ({haupt["_bereich"]} führt, {neben["_bereich"]} als Zweitbereich)')
    return haupt


def link_stand():
    stand = {}
    pfad = os.path.join(WURZEL, 'skripte', 'quellen_status.txt')
    if os.path.exists(pfad):
        for z in open(pfad, encoding='utf-8'):
            teile = z.split(' ', 1)
            if len(teile) == 2:
                stand[teile[1].strip()] = teile[0]
    for alt, neu in URL_ERSATZ.items():
        stand[neu] = '200'
    return stand


def patent_stand():
    pfad = os.path.join(WURZEL, 'skripte', 'patent_pruefung.json')
    return json.load(open(pfad, encoding='utf-8')) if os.path.exists(pfad) else {}


def pruefe(e):
    for f in ('id', 'name', 'bekannt_als', 'wirklich_zuerst', 'beteiligte', 'konzept_seit', 'verbreitung',
              'credits', 'ampel', 'quellen'):
        if f not in e:
            fehler(f'{e.get("id")}: Feld {f} fehlt')
    if e['ampel'] not in AMPEL:
        fehler(f'{e["id"]}: Ampel {e["ampel"]}')
    for b in e['beteiligte']:
        if b['rolle'] not in ROLLEN:
            fehler(f'{e["id"]}: Rolle {b["rolle"]}')
    for q in e['quellen']:
        if not q['url'].startswith('https://'):
            fehler(f'{e["id"]}: Link ohne https {q["url"]}')
    s = json.dumps({k: v for k, v in e.items() if k != 'quellen'}, ensure_ascii=False)
    m = VERBOTEN.search(s)
    if m:
        fehler(f'{e["id"]}: Firmen-/Produktname „{m.group(0)}“ im Text')


def baue():
    akten, hinweise = lade()
    links = link_stand()
    patente = patent_stand()
    register = {'fassung': FASSUNG, 'stand': STAND, 'bereiche': [], 'akten': [], 'personen': []}
    stuecke = {b['k']: {} for b in BEREICHE}
    personen = {}   # schluessel -> {n, g, la:set}
    link_zahl = {'ok': 0, 'fehlt': 0, 'offen': 0}
    patent_zahl = {'gesamt': 0, 'gefunden': 0}

    for e in akten:
        pruefe(e)
        ba = e['bekannt_als']
        bk_j, bk_ca = schaetze_jahr(ba.get('jahr'), ba.get('jahr_text'))
        bt = []
        for b in e['beteiligte']:
            js, ca = schaetze_jahr(b.get('jahr'), b.get('jahr_text'))
            pk = []
            for name, gruppe in personen_aus(b['person']):
                k = ascii_schluessel(name)
                p = personen.setdefault(k, {'n': name, 'g': gruppe, 'la': []})
                land = re.sub(r'\s*\(.*?\)', '', b.get('land') or '').strip()
                if land and land not in p['la']:
                    p['la'].append(land)
                pk.append(k)
            bt.append({'p': b['person'], 'pk': pk, 'l': b.get('land', ''), 'j': jahr_anzeige(b.get('jahr'), b.get('jahr_text')),
                       'js': js, 'ca': ca, 'r': b['rolle'], 't': b['beitrag']})
        # Bekannte Person(en) ebenfalls als Schlüssel (für „gilt als“ in der Personen-Ansicht)
        bk_keys = []
        for name, gruppe in personen_aus(ba['person']):
            k = ascii_schluessel(name)
            personen.setdefault(k, {'n': name, 'g': gruppe, 'la': []})
            bk_keys.append(k)
        bt.sort(key=lambda x: (x['js'] is not None, x['js'] if x['js'] is not None else 0))
        datiert = [x for x in bt if x['js'] is not None]
        frueh = datiert[0] if datiert else None
        vl, vlx = None, ''
        if frueh and bk_j is not None:
            vl = max(0, bk_j - frueh['js'])
            if len(datiert) < len(bt):
                vlx = 'mind'
            elif frueh['ca'] or bk_ca:
                vlx = 'rund'
        quellen = []
        for q in e['quellen']:
            u = URL_ERSATZ.get(q['url'], q['url'])
            code = links.get(u)
            s = 'ok' if code == '200' else ('fehlt' if code and code.startswith('4') else 'offen')
            if s == 'fehlt':
                fehler(f'{e["id"]}: Link nicht erreichbar {u}')
            link_zahl[s] += 1
            quellen.append({'t': q['titel'], 'u': u, 's': s})
        zp = list(e.get('zu_pruefen') or []) + ZUSATZ_ZU_PRUEFEN.get(e['id'], [])
        # Gegenprobe der Patentnummern (skripte/pruefe_patente.py): bestätigte Nummern aus „offen“ nehmen,
        # nicht gefundene als offen markieren
        bestaetigt, zp_ok = [], []
        for schl, erg in patente.items():
            if schl == e['id'] or schl.startswith(e['id'] + '@'):
                patent_zahl['gesamt'] += 1
                if erg['gefunden']:
                    patent_zahl['gefunden'] += 1
                    bestaetigt.append(re.sub(r'\D', '', erg['nummer']))
                elif '@' in schl:
                    zp.append(f'Patentnummer {erg["nummer"]} ({schl.split("@", 1)[1]}): bei der Gegenprobe in Wikipedia nicht gefunden')
                else:
                    zp.append(f'Patentnummer {erg["nummer"]}: bei der Gegenprobe in Wikipedia nicht gefunden')
        for z in list(zp):
            ziffern = re.sub(r'(?<=\d)[,.](?=\d)', '', z)
            if any(re.search(rf'(?<!\d){n}(?!\d)', ziffern) for n in bestaetigt) and 'nicht gefunden' not in z:
                zp.remove(z)
                zp_ok.append(z)
        bereiche = [e['_bereich']] + ([e['_zweit']] if e.get('_zweit') else [])
        pat = patente.get(e['id'])
        voll = {
            'id': e['id'], 'n': e['name'], 'b': bereiche,
            'ba': {'p': ba['person'], 'pk': bk_keys, 'j': jahr_anzeige(ba.get('jahr'), ba.get('jahr_text')),
                   'js': bk_j, 'w': ba['was'], 'pat': ba.get('patent', '')},
            'wz': e['wirklich_zuerst'], 'bt': bt, 'ks': e['konzept_seit'], 'vb': e['verbreitung'],
            'cr': e['credits'], 'a': e['ampel'], 'q': quellen, 'pr': e['pruefung'], 'zp': zp, 'zpok': zp_ok,
            'vl': vl, 'vlx': vlx,
        }
        if pat:
            voll['patp'] = pat
        stuecke[bereiche[0]][e['id']] = voll
        register['akten'].append({
            'id': e['id'], 'n': e['name'], 'b': bereiche, 'p': ba['person'], 'pk': bk_keys,
            'j': voll['ba']['j'], 'js': bk_j, 'a': e['ampel'], 'pat': 1 if ba.get('patent') else 0,
            'vl': vl, 'vlx': vlx, 'e': [frueh['p'], frueh['j']] if frueh else None,
            't': [[list(x['pk']), x['r'], x['j'], x['js']] for x in bt], 'pr': e['pruefung'],
        })

    for b in BEREICHE:
        liste = [a for a in register['akten'] if b['k'] in a['b']]
        amp = {k: sum(1 for a in liste if a['a'] == k) for k in ('mythos', 'teils', 'stimmt')}
        register['bereiche'].append({**b, 'n': len(liste), 'amp': amp,
                                     'quelle': hinweise.get(b['k'], {}).get('bereich', '')})
    sortiert = sorted(personen.items(), key=lambda kv: kv[1]['n'])
    register['personen'] = [{'k': k, 'n': v['n'], 'g': 1 if v['g'] else 0, 'la': v['la']} for k, v in sortiert]
    # Personen in den Akten nur als Nummer (Index in register.personen) – hält das Register klein
    nummer = {k: i for i, (k, _) in enumerate(sortiert)}
    for a in register['akten']:
        a['pk'] = [nummer[k] for k in a['pk']]
        for t in a['t']:
            t[0] = [nummer[k] for k in t[0]]
    for st in stuecke.values():
        for v in st.values():
            v['ba']['pk'] = [nummer[k] for k in v['ba']['pk']]
            for b in v['bt']:
                b['pk'] = [nummer[k] for k in b['pk']]
    register['links'] = link_zahl
    register['patente'] = patent_zahl
    register['hinweise'] = {k: v['hinweis'] for k, v in hinweise.items()}

    os.makedirs(AUS, exist_ok=True)
    for f in glob.glob(os.path.join(AUS, '*.json')):
        os.remove(f)
    def schreibe(name, obj):
        with open(os.path.join(AUS, name), 'w', encoding='utf-8') as fh:
            json.dump(obj, fh, ensure_ascii=False, separators=(',', ':'))
    schreibe('register.json', register)
    for k, v in stuecke.items():
        schreibe(f'akten-{k}.json', v)

    n_akten = len(register['akten'])
    n_pers = sum(1 for p in register['personen'] if not p['g'])
    print(f'  {n_akten} Akten, {n_pers} Personen, {len(register["personen"]) - n_pers} Gruppen/Teams, Links {link_zahl}')
    amp = {k: sum(1 for a in register['akten'] if a['a'] == k) for k in AMPEL}
    print(f'  Ampel {amp}')
    print(f'  Patentnummern gegen Wikipedia: {patent_zahl}')
    sw_eintragen()


def sw_eintragen():
    app_dateien = ['index.html', 'stil.css', 'app.js', 'manifest.webmanifest', 'icon.svg', 'icon-180.png',
                   'icon-192.png', 'icon-512.png']
    app_dateien = [d for d in app_dateien if os.path.exists(os.path.join(WURZEL, d))]
    daten = sorted('daten/app/' + os.path.basename(f) for f in glob.glob(os.path.join(AUS, '*.json')))
    h = hashlib.sha256()
    for d in app_dateien + daten:
        h.update(d.encode())
        h.update(open(os.path.join(WURZEL, d), 'rb').read())
    version = f'erfinder-{FASSUNG}-{h.hexdigest()[:8]}'
    pfad = os.path.join(WURZEL, 'sw.js')
    if not os.path.exists(pfad):
        print('  (sw.js fehlt noch)')
        return
    sw = open(pfad, encoding='utf-8').read()
    liste = ', '.join(f"'./{d}'" for d in ['./'][:0] + app_dateien + daten)
    sw = re.sub(r"const VERSION = '[^']*';", f"const VERSION = '{version}';", sw)
    sw = re.sub(r"const DATEIEN = \[[^\]]*\];", f"const DATEIEN = ['./', {liste}];", sw)
    open(pfad, 'w', encoding='utf-8').write(sw)
    print(f'  sw.js: {version}, {len(app_dateien) + len(daten) + 1} Dateien')


if __name__ == '__main__':
    baue()
