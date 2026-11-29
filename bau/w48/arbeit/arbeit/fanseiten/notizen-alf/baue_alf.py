# Baut daten/alf.json aus teil1.py + teil2.py und prüft alle Quellen-Kürzel.
import json, hashlib, urllib.parse, os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
ZIEL = os.path.join(HIER, '..', 'daten', 'alf.json')
ns = {}
exec(open(os.path.join(HIER, 'teil1.py'), encoding='utf-8').read(), ns)
exec(open(os.path.join(HIER, 'teil2.py'), encoding='utf-8').read(), ns)
Q = ns['Q']

def commons(datei, breite):
    name = datei.replace(' ', '_')
    h = hashlib.md5(name.encode('utf-8')).hexdigest()
    enc = urllib.parse.quote(name)
    orig = f"https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{enc}"
    if breite and breite > 640:
        vorschau = f"https://upload.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{enc}/640px-{enc}"
    else:
        vorschau = orig
    return orig, vorschau, "https://commons.wikimedia.org/wiki/File:" + enc

bilder = []
for b in ns['bilder_roh']:
    orig, vorschau, seite = commons(b['datei'], b['breite'])
    e = dict(b); e.update({"datei_url": orig, "vorschau_640": vorschau, "commons_seite": seite})
    bilder.append(e)

daten = {
  "meta": {
    "thema": "ALF",
    "stand": "2026-11-29",
    "sprache": "de",
    "hinweis": "Recherche für ein Fan-Lexikon im selben Aufbau wie Garfield. Eigene Texte; jede Angabe verweist über 'quellen' auf Kürzel in der Liste 'quellen'. Unbelegtes wurde weggelassen oder ausdrücklich als unsicher markiert.",
    "grenzen_der_recherche": [
      "Aus dieser Sitzung waren nur de/en.wikipedia.org direkt lesbar. Presse, JustWatch, fernsehserien.de, Reddit und Commons-Bildserver waren gesperrt; Angaben daraus stammen aus Suchergebnissen (Titel, Ausschnitt, URL).",
      "Reddit-Threads konnten nicht direkt gelesen werden; die Fan-Theorie stammt aus einem Bericht von CBR über einen Reddit-Beitrag.",
      "Streaming-Stand Deutschland nicht live geprüft – in der App als 'bitte selbst prüfen' kennzeichnen.",
    ],
  },
  "steckbrief": ns['steckbrief'],
  "zeitleiste": ns['zeitleiste'],
  "macher": ns['macher'],
  "set_stimmung": ns['set_stimmung'],
  "besetzung": ns['besetzung'],
  "deutschland": ns['deutschland'],
  "folgen_staffeln": ns['folgen_staffeln'],
  "film_spinoffs": ns['film_spinoffs'],
  "spiele_merch": ns['spiele_merch'],
  "fan_theorien_easter_eggs": ns['fan_theorien_easter_eggs'],
  "kurioses": ns['kurioses'],
  "zukunft": ns['zukunft'],
  "wo_heute_sehen_kaufen": ns['wo_heute_sehen_kaufen'],
  "bilder": bilder,
  "bilder_hinweise": ns['bilder_hinweise'],
  "quellen": [dict(id=k, **v) for k, v in Q.items()],
}

# Prüfen: alle verwendeten Kürzel existieren, keine leeren Quellenlisten
fehler = []; benutzt = set()
def lauf(o, pfad):
    if isinstance(o, dict):
        if 'quellen' in o and pfad != '':
            if not o['quellen']: fehler.append('leer: ' + pfad)
            for k in o['quellen']:
                if isinstance(k, str):
                    benutzt.add(k)
                    if k not in Q: fehler.append(f'unbekannt {k} in {pfad}')
        for k, v in o.items():
            if k != 'quellen': lauf(v, pfad + '/' + k)
    elif isinstance(o, list):
        for i, v in enumerate(o): lauf(v, f'{pfad}[{i}]')
lauf({k: v for k, v in daten.items() if k != 'quellen'}, 'root')
ungenutzt = sorted(set(Q) - benutzt)
if fehler:
    print('FEHLER', fehler); sys.exit(1)
os.makedirs(os.path.dirname(ZIEL), exist_ok=True)
with open(ZIEL, 'w', encoding='utf-8') as f:
    json.dump(daten, f, ensure_ascii=False, indent=1)
json.load(open(ZIEL, encoding='utf-8'))
print('geschrieben', os.path.abspath(ZIEL), os.path.getsize(ZIEL), 'Bytes')
print('Quellen:', len(Q), 'ungenutzt:', ungenutzt)
print('Einträge:', {k: (len(v) if isinstance(v, (list, dict)) else 1) for k, v in daten.items()})
