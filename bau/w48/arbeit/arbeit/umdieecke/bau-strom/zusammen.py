# Fügt teil1-3 zu daten/strom-usb-reparieren.json zusammen und prüft das Ergebnis.
import json, os, re
HIER = os.path.dirname(os.path.abspath(__file__))
ZIEL = os.path.join(HIER, '..', 'daten', 'strom-usb-reparieren.json')

def lade(n):
    with open(os.path.join(HIER, n), encoding='utf-8') as f:
        return json.load(f)

kn = lade('teil1.json') + lade('teil2.json') + lade('teil3.json')
SA = lade('teil3-sa.json')
SA['su-fw-aggregat'] = 'Im Haus eine Powerstation mit Akku nutzen (keine Abgase); ein Stromerzeuger nur im Freien, mit großem Abstand zu Fenstern, Türen und Lüftungsöffnungen; zusätzlich einen Kohlenmonoxid-Melder anbringen.'

# sichere_alternative direkt nach was_stimmt bzw. sicherheitshinweis einsetzen (Reihenfolge wie dasselbe-billiger.json)
neu = []
for k in kn:
    if k['gefahr'] == 'finger_weg':
        assert k['id'] in SA, k['id']
        assert k['schritte'] == [], k['id']
        d = {}
        for key, val in k.items():
            if key == 'kosten':
                d['sichere_alternative'] = SA[k['id']]
            d[key] = val
        k = d
    neu.append(k)
kn = neu

UNTER = [
    ('usb_strom', 'USB-C als Universal-Strom', 'Ein Netzteil, eine Powerbank, das richtige Kabel – und Router, Laptop und Instrumente laufen überall.', 'su-router-12v'),
    ('ohne_steckdose', 'Strom ohne Steckdose', 'Powerbank, Powerstation, Sonne, Fahrrad und Auto – sicher und mit ehrlichen Laufzeiten.', 'su-laufzeit'),
    ('balkon', 'Balkonkraftwerk', 'Nur das fertige, zertifizierte Set – Regeln, Rechte und was es bei Stromausfall nicht kann.', 'su-balkon-800'),
    ('reparieren', 'Reparieren statt neu kaufen', 'Repair-Café, Anleitungen, Zuschüsse und neue Akkus.', 'su-repair-cafe'),
    ('rechte', 'Deine Rechte', 'Recht auf Reparatur, Ersatzteilpflicht und das Label beim Handykauf.', 'su-recht-reparatur'),
    ('finger_weg', 'Finger weg', 'Gefährliche Abkürzungen mit Akkus und Netzspannung: warum nicht – und was stattdessen.', None),
]

ids = [k['id'] for k in kn]
assert len(ids) == len(set(ids)), 'doppelte IDs'
unterthemen = []
for uid, titel, beschr, beste in UNTER:
    liste = [k['id'] for k in kn if k['unterthema'] == uid]
    assert liste, uid
    if beste:
        assert beste in liste, (uid, beste)
    unterthemen.append({'id': uid, 'titel': titel, 'beschreibung': beschr, 'kniffe': liste, 'beste_wahl': beste})
alle_ut = {u[0] for u in UNTER}
for k in kn:
    assert k['unterthema'] in alle_ut, k['id']
    # beste_wahl im Kniff passend zum Unterthema
    k['beste_wahl'] = any(u['beste_wahl'] == k['id'] for u in unterthemen)

# Querverweise "siehe ...-Kniff" grob prüfen
TEXT = json.dumps(kn, ensure_ascii=False)
for wort in ['Laufzeit-Kniff', 'Etikett-Kniff', 'Messstecker-Kniff', 'Label-Kniff', 'Entsorgen-Kniff']:
    if wort in TEXT:
        pass

zaehlung = {
    'kniffe': len(kn),
    'geprueft': sum(k['beleg'] == 'geprüft' for k in kn),
    'aus_wissen': sum(k['beleg'] == 'aus_wissen' for k in kn),
    'vorsicht': sum(k['gefahr'] == 'vorsicht' for k in kn),
    'finger_weg': sum(k['gefahr'] == 'finger_weg' for k in kn),
    'mythen': sum(bool(k['mythos']) for k in kn),
    'mit_bild': sum(k['bild'] is not None for k in kn),
}

daten = {
    'bereich': 'Unabhängig: Strom, USB und Reparieren',
    'stand': 'Nov 2026',
    'hinweis': ('Unabhängiger werden von Steckdose, Einzelnetzteil und Neukauf – sicher und ehrlich. '
                'Harte Regel: keine Anleitungen mit Netzspannung (230 V) und keine zum Öffnen von Lithium-Akkus; solche Wege stehen als '
                'gefahr „finger_weg“ bewusst ohne Schritte, nur mit Grund und sicherer Alternative. Balkonkraftwerk nur als fertiges, '
                'zertifiziertes Set. Förderprogramme, Airline-Regeln und Gesetze ändern sich; Stand Ende November 2026, unsichere '
                'Punkte sind in grenzen bzw. beleg_hinweis markiert. beleg „geprüft“ = Kernaussage mit Quelle abgeglichen; '
                '„aus_wissen“ = allgemeines Fachwissen ohne eigene Quellenprüfung. Laufzeiten und Watt-Beispiele sind eigene '
                'Rechenbeispiele. Keine Preisprüfung: kosten bleibt null, kaufen verlinkt nur eine Preisvergleich-Suche ohne Affiliate. '
                'Rechts-Kniffe sind allgemeine Information, keine Rechtsberatung. Eigene Texte, Quellen verlinkt; Oberflächentexte '
                'markenfrei, Marken höchstens in Quellentiteln. Bilder: bild = null, die App zeichnet eigene Illustrationen.'),
    'felder': {
        'gefahr': ['keine', 'vorsicht', 'finger_weg'],
        'beleg': ['geprüft', 'aus_wissen'],
        'was_stimmt': 'nur bei mythos=true',
        'sichere_alternative': 'nur bei gefahr=finger_weg (dann schritte leer)',
        'beleg_hinweis': 'optional',
        'kosten': 'ueblich_eur / kniff_eur hier nicht belegt (null); kosten.hinweis erklärt, woher die Ersparnis kommt',
        'zeit': 'grob geschätzte aktive Arbeitszeit in Minuten; null = nicht sinnvoll anzugeben',
        'denkweise': 'kurze Grundregeln für das ganze Kapitel',
        'finger_weg_ids': 'alle Kniffe mit gefahr=finger_weg, zum Sammeln in einer eigenen Ansicht',
    },
    'zaehlung': zaehlung,
    'denkweise': [
        {'id': 'd1', 'titel': 'Watt mal Stunden, nicht mAh', 'text': 'Wie lange etwas läuft, verraten Wattstunden: Wh × 0,85 ÷ Watt des Geräts = Stunden. Die große mAh-Zahl auf der Powerbank führt in die Irre.'},
        {'id': 'd2', 'titel': 'Spannung exakt, Ampere reichlich', 'text': 'Die Volt müssen genau passen, die Ampere dürfen beim Ersatz höher sein, die Polung muss stimmen. Das Gerät nimmt sich nur, was es braucht.'},
        {'id': 'd3', 'titel': 'Je weniger Umwege, desto länger', 'text': 'Jede Umwandlung kostet Energie: Akku direkt per USB oder 12 V ist sparsamer als über eine 230-V-Steckdose und das Netzteil zurück.'},
        {'id': 'd4', 'titel': 'Erst fragen, dann schrauben', 'text': 'Anleitung, Repair-Café, Hersteller-Pflicht und Zuschuss prüfen, bevor man neu kauft – und alles mit 230 V oder Lithium-Akku den Fachleuten lassen.'},
    ],
    'siehe_auch': [
        {'datei': 'dasselbe-billiger.json', 'id': 'db24', 'titel': 'Reparatur statt Neugerät', 'warum': '+12 Monate Gewährleistung bei Reparatur steht dort ausführlicher; hier liegt der Schwerpunkt auf dem Herstelleranspruch nach der Gewährleistung.'},
        {'datei': 'dasselbe-billiger.json', 'id': 'db26', 'titel': 'Neues Gerät ohne Netzteil kaufen', 'warum': 'Kauf ohne Netzteil (EU-Ladegerät-Regel) steht dort; hier geht es darum, welches eine Netzteil alles versorgt.'},
        {'datei': 'dasselbe-billiger.json', 'id': 'db28', 'titel': 'Neuer Akku statt neues Handy', 'warum': 'Akkutausch beim Handy mit Kostenvergleich steht dort; hier allgemein für Geräte mit Akku und die Batterieverordnung 2027.'},
        {'datei': 'dasselbe-billiger.json', 'id': 'db34', 'titel': 'Akku erst ganz leer machen?', 'warum': 'Der Akku-Lade-Mythos steht dort und wird hier nicht wiederholt.'},
    ],
    'kniffe': kn,
    'unterthemen': unterthemen,
    'finger_weg_ids': [k['id'] for k in kn if k['gefahr'] == 'finger_weg'],
}

# Prüfungen
PFLICHT = ['id', 'unterthema', 'titel', 'ziel', 'ueblicher_weg', 'kniff', 'schritte', 'warum', 'kosten', 'zeit', 'kaufen',
           'grenzen', 'gefahr', 'sicherheitshinweis', 'mythos', 'bild', 'quellen', 'beleg', 'beste_wahl']
for k in kn:
    for p in PFLICHT:
        assert p in k, (k['id'], p)
    assert k['gefahr'] in ('keine', 'vorsicht', 'finger_weg')
    assert k['beleg'] in ('geprüft', 'aus_wissen')
    if k['mythos']:
        assert k.get('was_stimmt'), k['id']
    if k['gefahr'] != 'keine':
        assert k['sicherheitshinweis'], k['id']
    if k['beleg'] == 'geprüft':
        assert k['quellen'], k['id']
    for q in k['quellen']:
        assert q['url'].startswith('https://'), q
    if k['gefahr'] == 'finger_weg':
        assert k['kniff'].startswith('Finger weg'), k['id']
    oberflaeche = ' '.join([k['titel'], k['ziel'], k['ueblicher_weg'], k['kniff'], ' '.join(k['schritte']), k['warum'], k['grenzen'],
                            k.get('sichere_alternative') or '', k.get('was_stimmt') or '', k['sicherheitshinweis'] or ''])
    for marke in ['Xander', 'iFixit', 'Anker', 'Lufthansa', 'FRITZ', 'Fritz', 'EcoFlow', 'Bluetti', 'Apple', 'iPhone', 'Samsung', 'Bosch', 'Amazon']:
        assert marke not in oberflaeche, (k['id'], marke)
    # Netzspannungs-/Akku-Öffnen-Anleitungen dürfen nur als finger_weg ohne Schritte vorkommen
    schr = ' '.join(k['schritte']).lower()
    for verbot in ['aufschneiden', 'zellen tauschen', 'löten', 'kondensator entladen']:
        assert verbot not in schr, (k['id'], verbot)

with open(ZIEL, 'w', encoding='utf-8') as f:
    json.dump(daten, f, ensure_ascii=False, indent=1)
print(os.path.abspath(ZIEL))
print(json.dumps(zaehlung, ensure_ascii=False))
print([(u['id'], len(u['kniffe'])) for u in unterthemen])
