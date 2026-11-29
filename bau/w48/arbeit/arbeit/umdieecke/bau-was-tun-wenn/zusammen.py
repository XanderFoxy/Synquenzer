# Fügt teil1–3 und nummern.json zu daten/was-tun-wenn.json zusammen und prüft alles.
import json, os, re, sys
from gemeinsam import HIER, DATEN, _lade

def lies(n):
    with open(os.path.join(HIER, n), encoding='utf-8') as f:
        return json.load(f)

kniffe = lies('teil1.json') + lies('teil2.json') + lies('teil3.json')
nummern = lies('nummern.json')

UT = [
  ('handy_strom', 'Handy & Strom', 'Akku fast leer, kein Netz, ins Wasser gefallen, Kabel zu kurz – so bleibt das Handy einsatzbereit.'),
  ('zuhause', 'Zu Hause', 'Stromausfall, klemmende Gläser, Dosen und Flaschen ohne Öffner, Kleber, Wachs, Kaugummi und ausgesperrt – Kniffe mit dem, was in jeder Wohnung liegt.'),
  ('kleidung_unterwegs', 'Kleidung & unterwegs', 'Reißverschluss, Fleck, Brille, Blasen, Kälte und Hitze – Hilfe, wenn man nicht zu Hause ist.'),
  ('fahrrad', 'Fahrrad', 'Kette ab oder Platten – in wenigen Minuten wieder fahrbereit.'),
  ('erste_hilfe', 'Kleine Erste Hilfe', 'Stich, Verbrennung, Schnitt, Nasenbluten und der Ernstfall Herzstillstand – kurz und nach allgemeiner Erste-Hilfe-Lehre. Ersetzt keinen Erste-Hilfe-Kurs und keine ärztliche Beratung.'),
  ('notruf', 'Notruf & Hilfe-Nummern', 'Wen man wann anruft, was man sagt – und was man vorher im Handy einrichtet.'),
]

unterthemen = []
for uid, titel, beschr in UT:
    ids = [k['id'] for k in kniffe if k['unterthema'] == uid]
    beste = [k['id'] for k in kniffe if k['unterthema'] == uid and k['beste_wahl']]
    assert len(beste) == 1, (uid, beste)
    unterthemen.append({"id": uid, "titel": titel, "beschreibung": beschr, "kniffe": ids, "beste_wahl": beste[0]})

SA = [
  ('zweckentfremden.json', 'z17', 'Die ausführliche Fassung des Reis-Mythos; hier gekürzt als Situation.'),
  ('zweckentfremden.json', 'z06', 'Abgebrochener Griff am Reißverschluss steht dort.'),
  ('zweckentfremden.json', 'z23', 'Bleistift, Kerze und Seife als Gleitmittel ausführlich – auch für Schubladen und Schlösser.'),
  ('zweckentfremden.json', 'z38', 'Gehört zum Kniff „Nur bei mir ist der Strom weg“: Sicherungen nie überbrücken.'),
  ('weihnachten.json', 'w-wachsfleck-buegeleisen', 'Wachs mit Bügeleisen und Küchenpapier Schritt für Schritt.'),
  ('strom-usb-reparieren.json', 'su-radio-licht', 'Vorsorge für den Stromausfall: Radio, Licht und Powerbanks.'),
  ('strom-usb-reparieren.json', 'su-powerstation', 'Strom ohne Steckdose, wenn ein Ausfall länger dauert.'),
  ('strom-usb-reparieren.json', 'su-fw-aggregat', 'Stromerzeuger und Kohlenmonoxid – die Begründung zum Finger-weg-Kniff mit Grill und Gaskocher.'),
  ('kueche.json', 'k39', 'Fettbrand in der Küche: Deckel drauf, nie Wasser.'),
  ('handy-privat.json', 'h04', 'Günstige SIM-Karte ohne Grundgebühr, etwa für ein Notfall-Handy.'),
  ('dasselbe-billiger.json', 'db05', 'Gallseife für Flecken, wenn man wieder zu Hause ist.'),
]
siehe_auch = []
for datei, kid, warum in SA:
    t = [k for k in _lade(datei)['kniffe'] if k['id'] == kid]
    assert t, (datei, kid)
    siehe_auch.append({"datei": datei, "id": kid, "titel": t[0]['titel'], "warum": warum})

denkweise = [
  {"id": "d1", "titel": "Erst Sicherheit, dann Kniff", "text": "Bei Gefahr für Leib und Leben zuerst 112 – erst danach wird gebastelt. Kein Kniff ist es wert, sich dabei zu verletzen."},
  {"id": "d2", "titel": "Hebel statt Kraft", "text": "Ein kleiner Druck am langen Ende wird am kurzen zur großen Kraft: Löffel unter dem Glasdeckel, Feuerzeug unter dem Kronkorken."},
  {"id": "d3", "titel": "Kälte macht spröde, Wärme macht weich", "text": "Kaugummi und Wachs erst einfrieren und abbrechen; Etikettenkleber und klebrige Deckel erst anwärmen."},
  {"id": "d4", "titel": "Gleiten statt reißen", "text": "Graphit, Wachs, Seife und Öl trennen Flächen: Reißverschluss, Türscharnier und Kaugummi im Haar geben dann nach."},
  {"id": "d5", "titel": "Vorher einrichten", "text": "Notruf-App registrieren, Notfallpass im Handy ausfüllen, Zweitschlüssel bei Nachbarn, Powerbank geladen, Taschenlampe an einem festen Platz."},
]

fw = [k['id'] for k in kniffe if k['gefahr'] == 'finger_weg']

zaehlung = {
  "kniffe": len(kniffe),
  "geprueft": sum(k['beleg'] == 'geprüft' for k in kniffe),
  "aus_wissen": sum(k['beleg'] == 'aus_wissen' for k in kniffe),
  "vorsicht": sum(k['gefahr'] == 'vorsicht' for k in kniffe),
  "finger_weg": len(fw),
  "mythen": sum(bool(k['mythos']) for k in kniffe),
  "mit_bild": sum(k['bild'] is not None for k in kniffe),
  "nummern": len(nummern),
  "nummern_vor_veroeffentlichung_pruefen": sum(n['vor_veroeffentlichung_pruefen'] for n in nummern),
}

doc = {
  "bereich": "Was tun, wenn …? – MacGyver im Alltag",
  "stand": "Nov 2026",
  "hinweis": "Rund 40 Alltagspannen mit dem besten Kniff aus dem, was meist da ist – jeweils mit Begründung, Grenzen und Sicherheit; Mythen sind mit mythos=true gekennzeichnet. Erste Hilfe und Notrufe sind kurz nach allgemeiner Erste-Hilfe-Lehre beschrieben und ersetzen weder einen Kurs noch ärztliche Beratung – im Zweifel 112. Recherche-Stand 29.11.2026: Die Websuche war in dieser Runde nicht verfügbar; geprüft wurde über Wikipedia-Artikel und über Quellen, die in anderen Kapiteln dieser App schon geprüft sind. beleg „geprüft“ = Kernaussage mit Quelle abgeglichen; „aus_wissen“ = allgemeines Fach- oder Praxiswissen ohne eigene Quellenprüfung; beleg_hinweis sagt jeweils, was offen ist. Telefonnummern mit vor_veroeffentlichung_pruefen=true (deutsche Giftnotrufe) sind nicht gegengeprüft. Gefahr „finger_weg“ = bewusst ohne Schritte, nur mit Grund und sicherer Alternative. Keine Preisprüfung: kosten bleibt null, kaufen verlinkt nur eine Preisvergleich-Suche ohne Affiliate. Rechts-Hinweise sind allgemeine Information, keine Rechtsberatung. Eigene Texte, Quellen verlinkt; Oberflächentexte markenfrei, Marken höchstens in Quellentiteln. Bilder: bild = null, die App zeichnet eigene Illustrationen.",
  "felder": {
    "gefahr": ["keine", "vorsicht", "finger_weg"],
    "beleg": ["geprüft", "aus_wissen"],
    "wenn": "Situation als Satzende zu „Was tun, wenn …?“",
    "was_stimmt": "nur bei mythos=true",
    "sichere_alternative": "nur bei gefahr=finger_weg (dann schritte leer)",
    "beleg_hinweis": "optional; sagt, was geprüft ist und was nicht",
    "kosten": "ueblich_eur / kniff_eur nicht belegt (null)",
    "zeit": "grob geschätzte aktive Zeit in Minuten; null = nicht sinnvoll anzugeben",
    "denkweise": "kurze Grundregeln für das ganze Kapitel",
    "finger_weg_ids": "alle Kniffe mit gefahr=finger_weg",
    "nummern": "Hilfe-Nummern für eine Notfall-Karte; wahl = Ziffern für tel:-Links; kosten null = normale Telefonkosten bzw. nicht geprüft; vor_veroeffentlichung_pruefen = Nummer in dieser Runde nicht gegengeprüft"
  },
  "zaehlung": zaehlung,
  "denkweise": denkweise,
  "siehe_auch": siehe_auch,
  "kniffe": kniffe,
  "unterthemen": unterthemen,
  "finger_weg_ids": fw,
  "nummern": nummern,
}

# ---------- Prüfungen ----------
fehler = []
ids = [k['id'] for k in kniffe]
if len(ids) != len(set(ids)): fehler.append('doppelte IDs')
for u in unterthemen:
    for i in u['kniffe']:
        if i not in ids: fehler.append('unbekannte ID ' + i)
alle_ut = sum((u['kniffe'] for u in unterthemen), [])
if sorted(alle_ut) != sorted(ids): fehler.append('Kniff ohne Unterthema')
pflicht = ['id','unterthema','titel','wenn','ziel','ueblicher_weg','kniff','schritte','warum','kosten','zeit','kaufen','grenzen','gefahr','sicherheitshinweis','mythos','bild','quellen','beleg','beleg_hinweis','beste_wahl']
for k in kniffe:
    for p in pflicht:
        if p not in k: fehler.append(f"{k['id']}: Feld {p} fehlt")
    if k['gefahr'] != 'keine' and not k['sicherheitshinweis']: fehler.append(k['id'] + ': vorsicht ohne sicherheitshinweis')
    for q in k['quellen']:
        if not re.match(r'^https://', q['url']): fehler.append(k['id'] + ': URL ' + q['url'])
    for x in k['kaufen']:
        if not x['link'].startswith('https://'): fehler.append(k['id'] + ': kaufen-Link')

# Oberflächentexte: keine Emoji, keine Marken
ui_felder = ['titel','wenn','ziel','ueblicher_weg','kniff','schritte','warum','grenzen','sicherheitshinweis','was_stimmt','sichere_alternative']
def texte():
    for k in kniffe:
        for f in ui_felder:
            v = k.get(f)
            if isinstance(v, list):
                for s in v: yield k['id'], f, s
            elif isinstance(v, str): yield k['id'], f, v
    for u in unterthemen: yield u['id'], 'titel', u['titel']; yield u['id'], 'beschreibung', u['beschreibung']
    for d in denkweise: yield d['id'], 'text', d['titel'] + ' ' + d['text']
    for n in nummern: yield n['id'], 'wer', n['wer'] + ' ' + n['wann'] + ' ' + (n['region'] or '')
emoji = re.compile('[\U0001F000-\U0001FAFF☀-➿️]')
marken = re.compile(r'\b(Apple|iPhone|iOS|Android|Samsung|Google|Pixel|Xiaomi|WD-?40|POSTIDENT|Post\s?Ident|Tesa|Dunlop|Hansaplast|Compeed|Fenistil|idealo|Telekom|Vodafone|Duden|Leatherman|Victorinox|Uhu|Pril|Fairy|Nivea|Vaseline|Tox Info)\b', re.I)
for kid, f, s in texte():
    if emoji.search(s): fehler.append(f'{kid}.{f}: Emoji')
    m = marken.search(s)
    if m: fehler.append(f'{kid}.{f}: Marke {m.group(0)}')

if fehler:
    print('FEHLER:'); [print(' -', x) for x in fehler]; sys.exit(1)

ziel = os.path.join(DATEN, 'was-tun-wenn.json')
with open(ziel, 'w', encoding='utf-8') as f:
    json.dump(doc, f, ensure_ascii=False, indent=1)
    f.write('\n')
with open(ziel, encoding='utf-8') as f: json.load(f)
print('OK', ziel, os.path.getsize(ziel), 'Bytes')
print(json.dumps(zaehlung, ensure_ascii=False))
for u in unterthemen: print(u['id'], len(u['kniffe']), 'beste:', u['beste_wahl'])
