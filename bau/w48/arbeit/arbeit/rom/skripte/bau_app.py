#!/usr/bin/env python3
"""Roma – baut die App-Daten.

Liest die beiden Recherche-Dateien
  daten/geschichte.json   Epochen, Ereignisse, Personen, Quiz, Eselsbrücken
  daten/orte.json         Orte, Geheimtipps, Erleben, Praktisch
führt sie zusammen, gleicht die Ortskennungen ab (jede Kennung muss es geben),
ergänzt naheliegende Verknüpfungen Ereignis <-> Ort, baut die drei Spaziergänge
und schreibt (kompakt):
  daten/app/geschichte.json
  daten/app/orte.json
Danach trägt es in sw.js die Version (Fassung + Prüfsumme aller App-Dateien) und die
Dateiliste ein, damit ein Update sicher auf dem iPhone ankommt.

Aufruf:  python3 skripte/bau_app.py   (nach JEDER Änderung an Daten oder App)
Neue Fassung: FASSUNG unten hochzählen.
"""
import hashlib
import json
import math
import os
import re
import sys
import unicodedata

FASSUNG = 1
WURZEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATEN = os.path.join(WURZEL, 'daten')
AUS = os.path.join(DATEN, 'app')

# --- Zusätzliche Verknüpfungen Ereignis -> Ort (der Text des Ereignisses oder Orts nennt den Zusammenhang) ---
ERGAENZE_ORTE = {
    'Romulus und Remus – die Gründungssage': ['kapitolinische-museen'],      # die Wölfin steht dort
    'Caligula und der Obelisk': ['petersplatz'],
    'Der Obelisk zieht um': ['petersplatz'],
    'Berninis Kolonnaden': ['petersplatz'],
    'Die Vatikanstadt entsteht': ['petersplatz', 'lateran'],                 # Lateranverträge
    'Rom brennt': ['domus-aurea'],
    'Das Goldene Haus': ['domus-aurea'],
    'Schlacht an der Milvischen Brücke': ['konstantinsbogen'],             # der Bogen feiert diesen Sieg
    'Der Konstantinsbogen': ['konstantinsbogen'],
    'Berninis Vierströmebrunnen': ['vierstroemebrunnen'],
    'Die Kapitolinischen Museen': ['kapitolinische-museen'],
    'Mark Aurel – der Philosoph auf dem Thron': ['kapitolinische-museen'],  # Original des Reiterstandbilds
    'Michelangelos Kapitolsplatz': ['kapitolinische-museen'],
    'Garibaldi verteidigt die Römische Republik': ['gianicolo'],
    'Italien wird ein Königreich': ['vittoriano'],                          # Denkmal für den ersten König
    'Rom wird Hauptstadt Italiens': ['vittoriano'],
    'Freiheit für die Christen': ['lateran'],                               # Konstantins erste Bischofskirche
    'Die erste Peterskirche': ['lateran'],
    'Die Päpste in Avignon': ['lateran'],                                   # bis 1309 im Lateranpalast
    'Petrus und Paulus in Rom': ['san-paolo', 'san-pietro-in-vincoli'],
    'Das erste Heilige Jahr': ['san-paolo'],                                # Apostelgräber
    'Die Aurelianische Mauer': ['cestius-pyramide'],                        # in die Mauer eingebaut
    'Belagert und ohne Wasser': ['parco-acquedotti'],                       # Wasserleitungen gekappt
}

# Ort-Epoche (orte.json) -> Epoche im Zeitstrahl (geschichte.json), für Farbe und Sprung
ORT_EPOCHE = {
    'Königszeit': 'koenige', 'Republik': 'republik-frueh', 'Kaiserzeit': 'kaiserzeit',
    'Spätantike': 'spaetantike', 'Mittelalter': 'byzanz-papst', 'Renaissance': 'renaissance',
    'Barock': 'renaissance', 'Neuzeit': 'hauptstadt',
}

# Erleben: Art und passende Orte / Ereignisse
ERLEBEN = {
    'Carbonara': ('essen', [], None),
    'Cacio e Pepe': ('essen', [], None),
    'Amatriciana und Gricia': ('essen', [], None),
    'Supplì': ('essen', [], None),
    'Maritozzo': ('essen', [], None),
    'Gelato richtig wählen': ('essen', [], None),
    'Pizza al taglio und Pizza bianca': ('essen', [], None),
    'Artischocken auf jüdisch-römische Art': ('essen', ['ghetto'], None),
    'Espresso am Tresen': ('essen', [], None),
    'Aperitivo': ('abend', [], None),
    'Münze in den Trevi-Brunnen': ('erlebnis', ['trevi-brunnen'], None),
    'Hand in den Mund der Wahrheit': ('erlebnis', ['bocca-della-verita'], 'Der Mund der Wahrheit'),
    'Papst erleben': ('erlebnis', ['petersplatz'], None),
    'Abend in Trastevere': ('abend', ['trastevere', 'santa-maria-in-trastevere'], None),
    'Abend in Monti': ('abend', ['monti'], None),
    'Sonnenuntergang über den Kuppeln': ('abend', ['pincio', 'gianicolo', 'orangengarten'], None),
    'Märkte': ('erlebnis', ['campo-de-fiori', 'testaccio'], None),
    'Rosenregen im Pantheon': ('fest', ['pantheon'], None),
    'Via Appia mit dem Rad': ('erlebnis', ['via-appia'], 'Die Via Appia – Königin der Straßen'),
    'Weihnachtsmarkt auf der Piazza Navona': ('fest', ['piazza-navona'], None),
    'Oper in den Caracalla-Thermen': ('fest', ['caracalla-thermen'], None),
    'Geburtstag Roms': ('fest', [], 'Romulus und Remus – die Gründungssage'),
}

PRAKTISCH_IKON = [
    ('Roma Pass', 'ticket'), ('Kleidung', 'kleidung'), ('Trinkwasser', 'tropfen'), ('Taschendiebe', 'schloss'),
    ('Bus', 'bus'), ('Erster Sonntag', 'kalender'), ('Gebühren', 'muenze'), ('Reservieren', 'ticket'),
    ('Mittagspause', 'uhr'), ('Verbote', 'achtung'), ('Hitze', 'sonne'), ('Essen', 'besteck'),
    ('Flughafen', 'flugzeug'), ('Notruf', 'telefon'), ('Kurtaxe', 'muenze'),
]

# Quellen-Titel ohne Firmennamen
SEITEN_TITEL = {'ATAC – Bus, Tram, Metro': 'Verkehrsbetrieb Rom – Bus, Tram, Metro'}

# --- Spaziergänge (Reihenfolge = Gehrichtung) ---
ROUTEN = [
    {
        'id': 'antikes-rom', 'name': 'Antikes Rom', 'farbe': '#A84B29',
        'kurz': 'Vom Kapitol hinunter zu Tempeln, Rennbahn und Kaiserpalästen – zum Schluss das Kolosseum.',
        'beste_zeit': 'Früh starten. Für das Kolosseum ein Zeitfenster am Mittag oder Nachmittag reservieren; Palatin und Forum davor.',
        'tipps': ['Ein Ticket gilt für Kolosseum, Forum und Palatin – vorher online reservieren',
                  'Wenig Schatten: Hut, Sonnencreme und Wasserflasche mitnehmen, an Trinkbrunnen auffüllen',
                  'Feste Schuhe – im Forum ist antikes Pflaster'],
        'stopps': ['largo-argentina', 'kapitol', 'marcellustheater', 'bocca-della-verita', 'circus-maximus',
                   'palatin', 'forum-romanum', 'kolosseum', 'konstantinsbogen'],
    },
    {
        'id': 'barockes-zentrum', 'name': 'Barockes Zentrum', 'farbe': '#B8862A',
        'kurz': 'Brunnen, Kuppeln und Plätze: das Rom von Bernini und Borromini, von der Spanischen Treppe bis zum Campo de’ Fiori.',
        'beste_zeit': 'Früh am Morgen (Trevi-Brunnen noch leer) oder ab dem späten Nachmittag. Viele Kirchen machen Mittagspause.',
        'tipps': ['Für Kirchen Schultern und Knie bedecken – ein Tuch im Rucksack hilft',
                  'Kleine Münzen mitnehmen: In manchen Kirchen schaltet man damit das Licht für Gemälde ein',
                  'Auf der Spanischen Treppe nicht sitzen oder essen – Bußgeld'],
        'stopps': ['spanische-treppe', 'trevi-brunnen', 'sant-ignazio', 'santa-maria-sopra-minerva', 'pantheon',
                   'san-luigi-dei-francesi', 'piazza-navona', 'vierstroemebrunnen', 'campo-de-fiori', 'palazzo-spada'],
    },
    {
        'id': 'vatikan-trastevere', 'name': 'Vatikan & Trastevere', 'farbe': '#2C5F8A',
        'kurz': 'Vom Vatikan über die Engelsburg hinauf auf den Gianicolo und hinunter in die Gassen von Trastevere.',
        'beste_zeit': 'Ein langer Tag: Vatikan am Vormittag, Gianicolo zum Sonnenuntergang, Trastevere am Abend.',
        'tipps': ['Vatikanische Museen unbedingt mit Zeitfenster online reservieren, sonntags meist geschlossen',
                  'Ob man von der Sixtinischen Kapelle direkt in den Petersdom gehen kann, wechselt – sonst außen herum',
                  'Wer müde ist, fährt von der Engelsburg mit dem Bus Richtung Trastevere'],
        'stopps': ['vatikanische-museen', 'sixtinische-kapelle', 'petersdom', 'petersplatz', 'engelsburg',
                   'gianicolo', 'acqua-paola', 'santa-maria-in-trastevere', 'trastevere', 'tiberinsel'],
    },
]
GEH_FAKTOR = 1.3      # Gehweg statt Luftlinie (grobe Schätzung)
GEH_KMH = 4.5

VERBOTEN = re.compile(r'\b(iPhone|Android|Apple|Google|Microsoft|Amazon|Uber|FreeNow|Airbnb|Booking\.com|Tripadvisor|GetYourGuide|Starbucks|McDonald)', re.I)


def fehler(t):
    print('FEHLER:', t)
    sys.exit(1)


def slug(s):
    s = s.lower().replace('ä', 'ae').replace('ö', 'oe').replace('ü', 'ue').replace('ß', 'ss')
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode()
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    return s[:44].rstrip('-')


def abstand_m(a, b):
    r = 6371000
    p1, p2 = math.radians(a['lat']), math.radians(b['lat'])
    dp = p2 - p1
    dl = math.radians(b['lon'] - a['lon'])
    x = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * r * math.asin(math.sqrt(x))


def main():
    g = json.load(open(os.path.join(DATEN, 'geschichte.json'), encoding='utf-8'))
    o = json.load(open(os.path.join(DATEN, 'orte.json'), encoding='utf-8'))

    orte = {x['id']: x for x in o['orte']}
    epochen = {e['id']: e for e in g['epochen']}
    personen = {p['id']: p for p in g['personen']}
    titel_zu_ev = {}

    # Ereignisse: Kennung vergeben, Verknüpfungen prüfen und ergänzen
    ids = set()
    for e in g['ereignisse']:
        i = slug(e['titel'])
        n = 2
        while i in ids:
            i = f'{slug(e["titel"])}-{n}'
            n += 1
        ids.add(i)
        e['id'] = i
        titel_zu_ev[e['titel']] = e
        if e['epoche'] not in epochen:
            fehler(f'Epoche {e["epoche"]} fehlt ({e["titel"]})')
        for p in e.get('personen', []):
            if p not in personen:
                fehler(f'Person {p} fehlt ({e["titel"]})')
    for t, extra in ERGAENZE_ORTE.items():
        if t not in titel_zu_ev:
            fehler(f'Ergänzung: Ereignis „{t}“ gibt es nicht')
        ev = titel_zu_ev[t]
        for oid in extra:
            if oid not in ev['orte']:
                ev['orte'].append(oid)
    fehlende = sorted({oid for e in g['ereignisse'] for oid in e['orte'] if oid not in orte})
    if fehlende:
        fehler('Ortskennungen aus der Geschichte fehlen in orte.json: ' + ', '.join(fehlende))
    g['ereignisse'].sort(key=lambda e: e['jahr'])   # stabil: gleiche Jahre behalten ihre Reihenfolge

    # Quiz prüfen
    for q in g['quiz']:
        if not (0 <= q['richtig'] < len(q['antworten'])) or q['stufe'] not in (1, 2, 3):
            fehler('Quizfrage kaputt: ' + q['frage'])
        if q.get('epoche') and q['epoche'] not in epochen:
            fehler('Quiz-Epoche fehlt: ' + q['epoche'])

    # Personen chronologisch nach erstem Auftreten
    erstes = {}
    for e in g['ereignisse']:
        for p in e.get('personen', []):
            erstes.setdefault(p, e['jahr'])
    g['personen'].sort(key=lambda p: erstes.get(p['id'], 9999))

    # Merkhilfen und Karten bekommen Kennungen
    for m in g['merkhilfen']:
        m['id'] = slug(m['thema'])

    # Orte: Epoche zuordnen
    for x in o['orte']:
        if x['epoche'] not in ORT_EPOCHE:
            fehler(f'Ort-Epoche unbekannt: {x["epoche"]}')
        x['ep'] = ORT_EPOCHE[x['epoche']]

    # Geheimtipps
    for i, t in enumerate(o['geheimtipps']):
        t['id'] = slug(t['titel'])
        if t.get('ort_id') and t['ort_id'] not in orte:
            fehler('Geheimtipp-Ort fehlt: ' + t['ort_id'])

    # Erleben
    for x in o['erleben']:
        if x['titel'] not in ERLEBEN:
            fehler('Erleben ohne Zuordnung: ' + x['titel'])
        typ, oids, ev = ERLEBEN[x['titel']]
        x['typ'] = typ
        for oid in oids:
            if oid not in orte:
                fehler('Erleben-Ort fehlt: ' + oid)
        x['orte'] = oids
        if ev:
            if ev not in titel_zu_ev:
                fehler('Erleben-Ereignis fehlt: ' + ev)
            x['ereignis'] = titel_zu_ev[ev]['id']
        x['id'] = slug(x['titel'])

    # Praktisch
    for x in o['praktisch']:
        x['ikon'] = next((ik for wort, ik in PRAKTISCH_IKON if wort.lower() in x['thema'].lower()), 'info')
        x['id'] = slug(x['thema'])

    # Offizielle Seiten
    for s in o['meta'].get('offizielle_seiten', []):
        s['titel'] = SEITEN_TITEL.get(s['titel'], s['titel'])

    # Spaziergänge
    routen = []
    for r in ROUTEN:
        for oid in r['stopps']:
            if oid not in orte:
                fehler(f'Route {r["id"]}: Ort {oid} fehlt')
        schritte = []
        gesamt = 0
        for a, b in zip(r['stopps'], r['stopps'][1:]):
            m = abstand_m(orte[a], orte[b]) * GEH_FAKTOR
            gesamt += m
            schritte.append(int(round(m / 10.0) * 10))
        besuch = sum(orte[oid]['dauer_min'] for oid in r['stopps'])
        gehen = gesamt / 1000 / GEH_KMH * 60
        routen.append({**r, 'abschnitte_m': schritte, 'km': round(gesamt / 1000, 1),
                       'geh_min': int(round(gehen / 5.0) * 5), 'besuch_min': besuch})
    o['routen'] = routen
    o['meta']['routen_hinweis'] = (f'Entfernungen geschätzt: Luftlinie × {str(GEH_FAKTOR).replace(".", ",")}, '
                                   f'Gehzeit bei {str(GEH_KMH).replace(".", ",")} km/h ohne Pausen.')

    # Markennamen-Kontrolle (Oberflächentexte)
    alles = json.dumps([g, {k: v for k, v in o.items() if k != 'meta'}], ensure_ascii=False)
    alles = re.sub(r'https?://[^"\s]+', '', alles)
    treffer = sorted(set(m.group(0) for m in VERBOTEN.finditer(alles)))
    if treffer:
        fehler('Marken-/Produktnamen in Texten: ' + ', '.join(treffer))

    os.makedirs(AUS, exist_ok=True)
    gm = {'stand': g['meta'].get('stand'), 'hinweis': g['meta'].get('hinweis')}
    aus_g = {'meta': gm, 'epochen': g['epochen'], 'ereignisse': g['ereignisse'], 'personen': g['personen'],
             'quiz': g['quiz'], 'merkhilfen': g['merkhilfen']}
    aus_o = {'meta': o['meta'], 'orte': o['orte'], 'geheimtipps': o['geheimtipps'], 'erleben': o['erleben'],
             'praktisch': o['praktisch'], 'routen': o['routen']}
    for name, d in (('geschichte', aus_g), ('orte', aus_o)):
        with open(os.path.join(AUS, name + '.json'), 'w', encoding='utf-8') as f:
            json.dump(d, f, ensure_ascii=False, separators=(',', ':'))

    # Service Worker: Version + Dateiliste
    dateien = ['index.html', 'stil.css', 'app.js', 'manifest.webmanifest', 'icon.svg', 'icon-180.png',
               'icon-192.png', 'icon-512.png', 'daten/app/geschichte.json', 'daten/app/orte.json']
    h = hashlib.sha256()
    for d in dateien:
        p = os.path.join(WURZEL, d)
        if not os.path.exists(p):
            fehler('App-Datei fehlt: ' + d)
        h.update(d.encode())
        h.update(open(p, 'rb').read())
    version = f'rom-{FASSUNG}-{h.hexdigest()[:8]}'
    sw_pfad = os.path.join(WURZEL, 'sw.js')
    sw = open(sw_pfad, encoding='utf-8').read()
    liste = ', '.join("'./" + d + "'" for d in [''] + dateien).replace("'./'", "'./'", 1)
    sw = re.sub(r"const VERSION = '[^']*';", f"const VERSION = '{version}';", sw)
    sw = re.sub(r'const DATEIEN = \[[^\]]*\];', f'const DATEIEN = [{liste}];', sw)
    open(sw_pfad, 'w', encoding='utf-8').write(sw)

    kb = {n: os.path.getsize(os.path.join(AUS, n + '.json')) // 1024 for n in ('geschichte', 'orte')}
    nach_ort = sum(1 for x in o['orte'] if any(x['id'] in e['orte'] for e in g['ereignisse']))
    print(f'ok: {len(g["epochen"])} Epochen, {len(g["ereignisse"])} Ereignisse, {len(g["personen"])} Personen, '
          f'{len(g["quiz"])} Quizfragen, {len(g["merkhilfen"])} Eselsbrücken')
    print(f'ok: {len(o["orte"])} Orte ({nach_ort} mit Ereignissen), {len(o["geheimtipps"])} Geheimtipps, '
          f'{len(o["erleben"])} Erleben, {len(o["praktisch"])} Praktisch')
    for r in routen:
        print(f'ok: Route {r["name"]}: {len(r["stopps"])} Stopps, ca. {r["km"]} km, {r["geh_min"]} Min. Gehzeit, '
              f'{r["besuch_min"]} Min. Besichtigung')
    print(f'ok: geschichte.json {kb["geschichte"]} KB, orte.json {kb["orte"]} KB, SW-Version {version}')


if __name__ == '__main__':
    main()
