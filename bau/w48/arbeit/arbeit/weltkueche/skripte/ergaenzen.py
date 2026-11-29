# Weltküche – Ergänzungen ab Fassung 7 (wird von bau_app.py aufgerufen).
#
# Liest daten/neu/*.json (eine Datei je Recherche-Region) und wendet sie auf die zusammengeführten Rohdaten an:
#   1. Korrekturen an vorhandenen Gerichten (Name, Originalname, Kurztext-Beinoten, Herkunft, Quellen)
#   2. weltberühmt-Kennzeichen für vorhandene Gerichte (mit Begründung)
#   3. neue Gerichte je Land
#   4. das Referenzgericht („Das Gericht des Landes“): Feld referenz=True, steht in der Liste ZUERST.
#      Steht es schon bei einem Nachbarland (z. B. Mauretanien → Senegal), bekommt das Land einen Verweis.
# Die Rohdaten selbst bleiben unverändert.
import glob
import json
import os
import re
from urllib.parse import unquote, urlparse

NEU = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'daten', 'neu'))

# Korrekturen, deren alt/neu nur Bruchstücke („…“) oder Arbeitsanweisungen sind: hier von Hand ausformuliert.
# Schlüssel: (ISO, Anfang des Gericht-Namens, Feld) → Liste von (alt, neu) oder ('weglassen', Grund).
FEST = {
    ('DE', 'Currywurst', 'herkunft'): [
        ('die am 4. September 1949 an ihrem Imbissstand', 'die der Überlieferung nach am 4. September 1949 an ihrem Imbissstand'),
        ('weiteren Gewürzen verkaufte.', 'weiteren Gewürzen verkaufte; das genaue Datum ist nicht dokumentiert.'),
    ],
    ('AT', 'Sachertorte', 'herkunft'): ('weglassen', 'steht in der vereinten Fassung schon so (Aussage des Sohnes, keine Belege; „Demels Sachertorte“)'),
    ('LI', 'Käsknöpfle', 'herkunft'): ('weglassen', 'die vereinte Fassung sagt schon, dass die Regierungsbroschüre den Ribel nennt; Referenz-Text erklärt den Streit'),
    ('BE', 'Flämischer Bierschmortopf', 'kurz'): [
        ('tief und wärmend.', 'tief und wärmend. International meist unter dem französischen Namen Carbonade flamande bekannt.'),
    ],
    ('FR', 'Pot-au-feu', 'herkunft'): [
        ('als eine Art Nationalgericht bezeichnet; einen Erfinder oder ein Entstehungsjahr gibt es nicht.',
         'als eine Art Nationalgericht bezeichnet; als Aushängeschild Frankreichs in der Welt nennen die Franzosen in Umfragen aber häufiger den Bœuf bourguignon. Einen Erfinder oder ein Entstehungsjahr gibt es nicht.'),
    ],
    ('AD', 'Kohl-Kartoffel-Pfanne', 'herkunft'): [
        ('In Andorra wird es oft als Nationalgericht bezeichnet, eine offizielle Festlegung gibt es aber nicht;',
         'In Andorra wird es oft als Nationalgericht bezeichnet – ebenso häufig wie die Escudella; eine offizielle Festlegung gibt es nicht;'),
    ],
    ('ES', 'Gebrannter Käsekuchen', 'herkunft'): [
        ('und die New York Times nannte ihn den „Geschmack des Jahres“.',
         'und die New York Times nahm ihn in ihre Trendvorschau für 2021 auf („Geschmack des Jahres“).'),
    ],
    ('AE', 'Tharid', 'herkunft'): [
        ('den die UNESCO 2023 auf gemeinsamen Antrag der Emirate, Omans und Saudi-Arabiens als immaterielles Kulturerbe anerkannte.',
         'den die UNESCO 2023 als gemeinsames Kulturerbe mehrerer Länder der Arabischen Halbinsel anerkannte, darunter die Emirate.'),
    ],
}

# Nauru: Der „Kokosfisch“ ist laut Quellen roher Fisch in Kokosmilch; die gebratene Fassung nur noch unter „heute“.
NAURU = {
    'name': 'Kokosfisch (roher Fisch in Kokosmilch)',
    'kurz': 'Frischer Thunfisch, kurz in Limettensaft gezogen und mit Kokosmilch angemacht – auf Nauru die Verbindung von Meer und Palme.',
    'herkunft': 'Nauru ist eine einzelne kleine Koralleninsel; Fisch, Kokosnüsse und Pandanus sind seit jeher die Grundlage der Küche. '
                'Als Nationalgericht wird „Coconut fish“ genannt: roher Fisch, oft Thun, in Kokosmilch – eng verwandt mit dem Kokoda Fidschis '
                'und dem ʻOta ʻika Tongas. Rezept- und Reiseseiten beschreiben als nauruisch oft auch eine gebratene Fassung mit Kokoskruste; '
                'sie ist eher Restaurantküche als ein altes Gericht, belastbare Quellen dazu fehlen. Naurus heutige Küche ist stark von '
                'chinesischen Restaurants und australischen Importwaren geprägt.',
    'heute': 'Meist wird der Fisch kurz in Limettensaft gezogen, bis er außen weißlich ist, und dann mit Kokosmilch, Zwiebel und etwas Chili '
             'angemacht; dazu gibt es Reis. Restaurants bieten daneben eine gebratene Fassung mit Kokoskruste an. Zu besonderen Anlässen '
             'gibt es Kokosmousse, zu Weihnachten Kuchen aus Bananen und Kokos.',
    'echt_tipps': ['Nur ganz frischen, durchgehend gekühlten Fisch nehmen – er wird nicht erhitzt',
                   'Limettensaft statt Essig – er „gart“ den Fisch in wenigen Minuten',
                   'Ungesüßte Kokosmilch statt gesüßter Kokoscreme',
                   'Kalt servieren, dazu Reis'],
    'zutaten': [{'menge': 600, 'einheit': 'g', 'zutat': 'sehr frischer Thunfisch (Sushi-Qualität)'},
                {'menge': 4, 'einheit': 'Stk', 'zutat': 'Limetten'},
                {'menge': 1, 'einheit': 'TL', 'zutat': 'Salz'},
                {'menge': 200, 'einheit': 'ml', 'zutat': 'Kokosmilch'},
                {'menge': 1, 'einheit': 'Stk', 'zutat': 'rote Zwiebel'},
                {'menge': 1, 'einheit': 'Stk', 'zutat': 'Tomate'},
                {'menge': 1, 'einheit': 'Stk', 'zutat': 'kleine Chilischote'},
                {'menge': 300, 'einheit': 'g', 'zutat': 'Reis'}],
    'portionen': 4,
    'schritte': ['Reis kochen und warm halten oder abkühlen lassen.',
                 'Thunfisch in Würfel von etwa 1,5 cm schneiden und in eine Glas- oder Keramikschüssel geben.',
                 'Den Saft von drei Limetten und das Salz darübergeben, mischen und gekühlt 10 Minuten ziehen lassen, bis die Würfel außen weißlich sind.',
                 'Inzwischen Zwiebel fein würfeln, Tomate würfeln, Chili entkernen und fein hacken.',
                 'Den Großteil des Limettensafts abgießen und den Fisch mit Zwiebel, Tomate, Chili und Kokosmilch mischen.',
                 'Abschmecken und sofort kalt servieren, mit Limettenspalten und dem Reis.'],
    'zeit_min': 30,
    'schwierigkeit': 'leicht',
    'quellen': [{'titel': 'Nauruan cuisine – Wikipedia (englisch)', 'url': 'https://en.wikipedia.org/wiki/Nauruan_cuisine'},
                {'titel': 'International Cuisine: Nauru Coconut Crusted Fish (Rezeptseite, gebratene Fassung)',
                 'url': 'https://www.internationalcuisine.com/nauru-coconut-crusted-fish'}],
}

# Referenzgericht unter anderem Namen in der Sammlung
REF_FEST = {'TH': 'Tom Yum Goong', 'MX': 'Tacos al pastor'}

SCHWIERIGKEIT = {'leicht': 'leicht', 'mittel': 'mittel', 'anspruchsvoll': 'anspruchsvoll', 'schwer': 'anspruchsvoll'}


# „Warum dieses Gericht?“ – die Recherche-Texte enthalten Arbeitsnotizen über die Sammlung („jetzt ergänzt“, „vorhanden“,
# „Die App sollte …“). Für die Anzeige werden sie in Lesetext umgeschrieben; reine Arbeitsnotizen fallen weg.
WARUM_WEG = [   # ganze Sätze, die nur über den Datenbestand sprechen
    r'^In der Sammlung (?:war|stand|steht|fehlte)\b.*', r'^Im Bestand\b.*', r'^Die App sollte\b.*', r'^Alle vier sind nun in der Sammlung\.',
    r'^Beide (?:sind|stehen) (?:bereits )?(?:vorhanden|in der Sammlung)\.$', r'^Der Eintrag ist vorhanden\b.*', r'^Deshalb kommt .* neu dazu\.$',
    r'^Pilau kommt deshalb neu dazu\.$', r'^Ugali mit Sukuma wiki .* neu dazu\.$', r'^Nshima kommt deshalb .* neu dazu\.$',
    r'^Dolma und Quzi werden hier ergänzt\.$', r'^Imbakbaka wird hier ergänzt\.$', r'^Die Küstenküche wird hier mit .* ergänzt\.$',
    r'^Für das Erlebnis der togoischen Küche\b.*',
]
WARUM_ERSETZEN = [
    (r'Damit dasselbe Rezept nicht doppelt steht, verweist Mauretanien auf den Eintrag bei Senegal \(Ceebu jën\)\.',
     'Das Rezept steht deshalb bei Senegal (Ceebu jën).'),
    (r'und steht in der Sammlung bereits bei Sudan \(‚Kisra mit Okra-Eintopf‘, Datei [a-z_]+\.json\) – deshalb Verweis statt doppeltem Rezept\.',
     'und das Rezept steht deshalb bei Sudan (‚Kisra mit Okra-Eintopf‘).'),
    (r'Das Fufu-Grundrezept steht in der Sammlung bei Ghana \(dort aus Maniok und Kochbanane\) – Verweis statt Doppelung; der Unterschied \(Yams statt Maniok\) sollte in der App beim Verweis genannt werden\.',
     'Das Fufu-Grundrezept steht deshalb bei Ghana; dort wird es aus Maniok und Kochbanane gestampft, in Togo aus Yams.'),
    (r'Damit nicht dreimal dasselbe Rezept in der Sammlung steht, kommt hier diese Erdnuss-Fassung dazu; ',
     'Hier steht die Fassung mit Erdnusspaste; '),
    (r'In der Sammlung fehlte es bei Tunesien \(vorhanden sind Shakshuka und Brik\), darum wird die tunesische Fassung ergänzt: feiner Grieß',
     'Die tunesische Fassung hat feinen Grieß'),
    (r'; in der Sammlung stand es bisher nur bei Angola', ''),
    (r'; bisher stand es nur bei Bahrain \(mit Hähnchen\), darum fehlte bei Katar das Referenzgericht', '; bei Bahrain steht die Fassung mit Hähnchen'),
    (r'Beide sind vorhanden; die Paella steht im Fokus,', 'Beide stehen hier; die Paella steht vorn,'),
    (r'Jareesh ist bereits vorhanden, Maqshush wird ergänzt; als Referenz bleibt', 'Beide stehen hier ebenfalls; als Gericht des Landes bleibt'),
    (r'\(es ist unten als eigenes Gericht aufgenommen\)', '(es steht unten als eigenes Gericht)'),
    (r'Als Referenzgericht wird hier', 'Als Gericht des Landes steht hier'),
    (r' geführt, weil', ', weil'),
    (r'fürs Hochland stehen jetzt (.*?) in der Sammlung, für die Küste', r'fürs Hochland stehen hier \1, für die Küste'),
    (r'Darum wird sie hier als eigenes Gericht ergänzt\.', 'Darum steht sie hier als eigenes Gericht.'),
    (r'(?:^|(?<=\. ))Ergänzt wird ', 'Hier steht '), (r'(?:^|(?<=\. ))Ergänzt werden ', 'Hier stehen außerdem '),
    (r'Beide werden hier ergänzt; ', ''),
    (r'und ist deshalb hier als eigenes Gericht ergänzt', 'und steht hier als eigenes Gericht'),
    (r' – deshalb kommt Injera als eigenes Grundrezept neu dazu', ' – deshalb steht Injera hier auch als eigenes Grundrezept'),
    (r'; der Schinken ist als typische Vorspeisenplatte ergänzt', '; der Schinken steht hier als typische Vorspeisenplatte'),
    (r'; beide werden hier ergänzt', '; beide stehen hier ebenfalls'), (r' und wird hier ergänzt', ' und steht hier ebenfalls'),
    (r', die beide schon in der App stehen \(Mămăligă bei Moldau\)', ' (Mămăligă steht bei Moldau)'),
    (r'; alle drei werden in den Übersichten genannt und stehen nun in der Sammlung', '; alle drei werden in den Übersichten genannt'),
    (r'\(dort mit roten Bohnen, jetzt bei Nicaragua ergänzt\)', '(dort mit roten Bohnen, siehe Nicaragua)'),
    (r'Beide stehen bereits in der Sammlung; ', ''), (r' und stehen bereits in der Sammlung', ''),
    (r'\s*\((?:jetzt |hier )?(?:ergänzt|vorhanden)\)', ''), (r', (?:jetzt |hier )?(?:ergänzt|vorhanden)\)', ')'), (r', vorhanden;', ';'),
    (r'\b(der|die|das|den|dem|Der|Die|Das) vorhandene[nm]? ', r'\1 '),
    (r', die hier ergänzt (?:ist|wird)', ''), (r', das deshalb (?:hier ergänzt ist|neu dazukommt)', ''),
    (r' – (?:beide|drei davon) sind hier ergänzt', ''), (r' – (?:sie|er) (?:ist|wird) hier (?:als zweites Gericht )?ergänzt', ''),
    (r'; die ersten beiden sind hier ergänzt', ''), (r'; Dhido wird deshalb hier ergänzt', ''), (r'; Hühnercurry mit Roti ist jetzt ergänzt', ''),
    (r'; beide sind jetzt ergänzt', ''), (r'; es kommt deshalb als zweites Gericht neu dazu', ''), (r' und kommt deshalb neu dazu', ''),
    (r' und (?:hier|jetzt) ergänzt', ''), (r'; sie ist bereits vorhanden', ''), (r'; er ist schon in der App', ''),
    (r'\s*\(Verweis dort\)', ''),
    (r'\bsteht als Referenz\b', 'steht hier als Gericht des Landes'), (r'\bals Referenz\b', 'als Gericht des Landes'),
    (r'\bdas Referenzgericht\b', 'das Gericht des Landes'),
    (r'\b[Ii]n (?:dieser|der) Sammlung ', 'hier '),
    (r'\s*\(im Bestand(?: erwähnt)?\)', ''), (r', wie im Bestand', ''),
    (r'darum ist das Gericht im Bestand mit Warnhinweis versehen', 'darum steht beim Rezept ein Warnhinweis'),
    (r'\bein allgemein anerkanntes Referenzgericht\b', 'ein allgemein anerkanntes Gericht des Landes'),
]


def warum_text(t):
    saetze = re.split(r'(?<=[.!?])\s+(?=[A-ZÄÖÜ„])', (t or '').strip())
    saetze = [x for x in saetze if not any(re.search(rx, x) for rx in WARUM_WEG)]
    t = ' '.join(saetze)
    for rx, neu in WARUM_ERSETZEN:
        t = re.sub(rx, neu, t)
    return re.sub(r'\s{2,}', ' ', t).strip()


def _titel_aus_url(u):
    p = urlparse(u)
    host = p.netloc.replace('www.', '')
    m = re.match(r'^([a-z]+)\.wikipedia\.org$', host)
    if m and p.path.startswith('/wiki/'):
        t = unquote(p.path[6:]).replace('_', ' ')
        if p.fragment:
            t += ', Abschnitt ' + unquote(p.fragment).replace('_', ' ')
        return f"{t} – Wikipedia ({ {'en': 'englisch', 'de': 'deutsch', 'fr': 'französisch', 'es': 'spanisch'}.get(m.group(1), m.group(1)) })"
    return host


def quellen(q):
    """Quelle(n) einheitlich als Liste [{titel, url}] (Recherche lieferte teils Text 'url ; url')."""
    if not q:
        return []
    if isinstance(q, str):
        return [{'titel': _titel_aus_url(u.strip()), 'url': u.strip()} for u in re.split(r'\s*;\s*', q) if u.strip().startswith('https://')]
    out = []
    for x in q:
        if isinstance(x, str):
            out += quellen(x)
        elif isinstance(x, dict) and str(x.get('url', '')).startswith('https://'):
            out.append({'titel': x.get('titel') or _titel_aus_url(x['url']), 'url': x['url']})
    return out


def dateien():
    return [f for f in sorted(glob.glob(os.path.join(NEU, '*.json'))) if os.path.isfile(f)]


def ergaenzen(laender, falten):
    """laender: {ISO: {'land', 'kontinent', 'gerichte': [...]}} – wird an Ort und Stelle ergänzt. Gibt (bericht, fehler) zurück."""
    bericht = {'korrigiert': 0, 'weggelassen': [], 'neu': 0, 'welt': 0, 'referenz': 0, 'verweis': 0}
    fehler = []

    def norm(s):
        s = re.sub(r'\((?:europa_[a-z_]+\.json|beide Dateien)\)', '', s)
        return falten(s).strip()

    def finde(name, gerichte):
        n = norm(name)
        nk = re.split(r'\s*\(', n)[0].strip()
        kand = []
        for i, g in enumerate(gerichte):
            orig = falten(re.split(r'[(/]', g['original'])[0]).strip()
            for nm in filter(None, (g['name'], g.get('_alt_name'))):
                voll = falten(nm)
                kurz = falten(re.split(r'\s*\(', nm)[0]).strip()
                if n == voll:
                    return i
                if nk in (kurz, voll) or n == kurz or nk == orig or n == orig:
                    kand.append(i)
                elif any(falten(x).strip() in (kurz, orig) for x in re.findall(r'\(([^)]*)\)', n)):
                    kand.append(i)
        kand = sorted(set(kand))
        return kand[0] if len(kand) == 1 else None

    for f in dateien():
        roh = json.load(open(f, encoding='utf-8'))
        for l in roh['laender']:
            iso = l['iso2'].upper()
            if iso not in laender:
                fehler.append(f'{os.path.basename(f)}: Land {iso} gibt es nicht')
                continue
            ziel = laender[iso]
            gerichte = ziel['gerichte']
            # 1. Korrekturen
            for k in l.get('korrekturen', []):
                feld = k['feld']
                if feld == 'dublette':
                    bericht['weggelassen'].append(f"{iso} {k['gericht']}: Dublette – vereint bau_app.py schon")
                    continue
                i = finde(k['gericht'], gerichte)
                if i is None:
                    fehler.append(f"{iso}: Korrektur für unbekanntes Gericht {k['gericht']}")
                    continue
                g = gerichte[i]
                if iso == 'NR' and feld.startswith('name /'):
                    g['_alt_name'] = g['name']
                    g.update(json.loads(json.dumps(NAURU)))
                    bericht['korrigiert'] += 1
                    continue
                fest = next((v for (fi, fn, ff), v in FEST.items() if fi == iso and ff == feld and g.get('_alt_name', g['name']).startswith(fn)), None)
                if fest is not None:
                    if isinstance(fest, tuple):
                        bericht['weggelassen'].append(f"{iso} {g['name']} {feld}: {fest[1]}")
                        continue
                    for alt, neu in fest:
                        if neu in g[feld]:
                            continue          # schon angewendet (zweite Korrektur desselben Felds)
                        if alt not in g[feld]:
                            fehler.append(f"{iso} {g['name']} {feld}: Stelle nicht gefunden: {alt[:60]}")
                        g[feld] = g[feld].replace(alt, neu, 1)
                    bericht['korrigiert'] += 1
                    continue
                alt, neu = str(k.get('alt', '')), str(k.get('neu', ''))
                m = re.match(r'^(?:Satz ergänzen|Hinweis in \w+ ergänzen):\s*„(.*)“\s*$', neu, re.S)
                if feld == 'quellen':
                    treffer = [q for q in g['quellen'] if q['url'] == alt]
                    if not treffer:
                        fehler.append(f"{iso} {g['name']}: Quelle {alt} nicht gefunden")
                        continue
                    for q in treffer:
                        q['url'] = neu
                        q['titel'] = _titel_aus_url(neu)
                elif m:
                    satz = m.group(1).strip()
                    if satz not in g[feld]:
                        g[feld] = g[feld].rstrip() + ' ' + satz
                elif g[feld] == alt:
                    if feld == 'name':
                        g['_alt_name'] = g['name']
                    g[feld] = neu
                elif '…' not in alt and alt and alt in g[feld]:
                    g[feld] = g[feld].replace(alt, neu, 1)
                elif neu and neu in g[feld]:
                    pass                      # steht schon so drin
                else:
                    fehler.append(f"{iso} {g['name']} {feld}: Korrektur nicht anwendbar – in ergaenzen.FEST ausformulieren")
                    continue
                bericht['korrigiert'] += 1
            # 2. weltberühmt (vorhandene Gerichte)
            for w in l.get('weltberuehmt_vorhandene', []):
                i = finde(w['gericht'], gerichte)
                if i is None:
                    fehler.append(f"{iso}: weltberühmt für unbekanntes Gericht {w['gericht']}")
                    continue
                gerichte[i]['weltberuehmt'] = True
                gerichte[i]['weltberuehmt_grund'] = w.get('grund', '')
            for g in gerichte:   # das frühere Extra „Weltberühmt“ (Käsekuchen) ist jetzt ein normales Kennzeichen
                if g.get('extra'):
                    g['weltberuehmt'] = True
                    g.pop('extra')
            # 3. neue Gerichte
            for g in l.get('neue_gerichte', []):
                g = json.loads(json.dumps(g))
                g['schwierigkeit'] = SCHWIERIGKEIT.get(g.get('schwierigkeit'), 'mittel')
                g['quellen'] = quellen(g.get('quellen'))
                if not g.get('weltberuehmt'):
                    g.pop('weltberuehmt', None)
                    g.pop('weltberuehmt_grund', None)
                gerichte.append(g)
                bericht['neu'] += 1
            # 4. Referenzgericht
            r = l['referenz']
            ziel['ref'] = {'name': r['name_des_gerichts'], 'warum': warum_text(r.get('warum', '')), 'quelle': quellen(r.get('quelle'))}
            if r.get('verweis'):
                ziel['verweis'] = {'iso': r['verweis']['iso2'].upper(), 'gericht': r['verweis']['gericht']}
                bericht['verweis'] += 1
                continue
            name = REF_FEST.get(iso, r['name_des_gerichts'])
            name = re.split(r'\s*[–-]\s*(?:in der Sammlung )?vertreten durch\s*', name)[-1]
            i = finde(name, gerichte)
            if i is None:
                fehler.append(f"{iso}: Referenzgericht {r['name_des_gerichts']} nicht gefunden")
                continue
            g = gerichte.pop(i)
            g['referenz'] = True
            gerichte.insert(0, g)
            bericht['referenz'] += 1
    for g in (g for l in laender.values() for g in l['gerichte']):
        if g.get('weltberuehmt'):
            bericht['welt'] += 1
    # Verweise auflösen: das Zielgericht muss es geben
    for iso, l in laender.items():
        v = l.get('verweis')
        if v:
            z = laender.get(v['iso'])
            i = finde(v['gericht'], z['gerichte']) if z else None
            if i is None:
                fehler.append(f"{iso}: Verweis auf {v} geht ins Leere")
            else:
                v['ziel'] = z['gerichte'][i]
        elif not any(g.get('referenz') for g in l['gerichte']):
            fehler.append(f'{iso}: kein Referenzgericht')
    return bericht, fehler
