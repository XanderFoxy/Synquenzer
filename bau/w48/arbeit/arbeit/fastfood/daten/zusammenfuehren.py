#!/usr/bin/env python3
"""Fügt die Bausteine zu dessert-getraenke.json zusammen und prüft Schema, Quellen-IDs und Markennamen in der Oberfläche."""
import json, os, re, sys
D = os.path.dirname(os.path.abspath(__file__)); B = os.path.join(D, 'bausteine')
lade = lambda n: json.load(open(os.path.join(B, n), encoding='utf-8'))
m = lade('00-meta-quellen.json'); g = lade('01-grundlagen.json')
teile = [lade(n) for n in ['10-eis.json', '20-shakes.json', '30-gebaeck.json', '40-kaffee.json', '50-limo.json']]
quellen = list(m['quellen'])
for t in teile:
    quellen += t.get('quellen_zusatz', [])
qids = [q['id'] for q in quellen]
dup = {i for i in qids if qids.count(i) > 1}
assert not dup, f'doppelte Quellen-IDs: {dup}'
produkte = [p for t in teile for p in t['produkte']]
out = {
  'meta': m['meta'],
  'grundlagen': g['grundlagen'],
  'gemeinsam': {'kaffee': teile[3]['gemeinsam'], 'limo': teile[4]['gemeinsam_limo']},
  'kategorien': [
    {'id': 'eis', 'name': 'Softeis & Becher'}, {'id': 'shake', 'name': 'Milchshakes'},
    {'id': 'gebaeck', 'name': 'Gebäck'}, {'id': 'kaffee', 'name': 'Kaffee & Café'}, {'id': 'limo', 'name': 'Limos & Erfrischer'}],
  'produkte': produkte,
  'quellen': quellen,
}
fehler = []
pflicht = ['id', 'kategorie', 'generischer_name', 'vorbild', 'was_es_ausmacht', 'offizielle_zutaten_hinweise', 'rezept', 'geheimtipps', 'quellen', 'sicherheit']
rpflicht = ['portionen', 'zutaten', 'schritte', 'zeit_min', 'kosten_ca_eur', 'geraete', 'variante_ohne_eismaschine']
marken = r"McDonald|Mc[A-Z]|Oreo|OREO|Smarties|Daim|Twix|Snickers|Magnum|KitKat|Kit ?Kat|Lotus|Biscoff|M&M|Red ?Bull|Sprite|Coca|Fanta|Lipton|hitschies|Katjes|Chocjes|Segafredo|Nesquik|Ninja|Creami|Thermomix|Big Mac|Top Secret|Rainforest|Dragonfruit|Cherry Kiss|Refresher|Energizer|Fizzer|Premium Waffel"
ids = set()
def refs(x):
    if isinstance(x, dict):
        for k, v in x.items():
            if k in ('quelle', 'quelle_test') and isinstance(v, str): yield v
            elif k == 'quellen' and isinstance(v, list):
                for i in v:
                    if isinstance(i, str): yield i
            else: yield from refs(v)
    elif isinstance(x, list):
        for v in x: yield from refs(v)
for p in produkte:
    for k in pflicht:
        if k not in p: fehler.append(f"{p.get('id')}: fehlt {k}")
    for k in rpflicht:
        if k not in p['rezept']: fehler.append(f"{p['id']}: rezept fehlt {k}")
    if p['id'] in ids: fehler.append(f"doppelte ID {p['id']}")
    ids.add(p['id'])
    for t in p['geheimtipps']:
        if not t.get('quellen'): t['konsens'] = 'eigener_tipp'
    # Oberflächen-Texte (alles außer vorbild/quellen/offizielle Fakten) auf Marken prüfen
    ui = [p['generischer_name'], p['was_es_ausmacht']] + p['rezept']['schritte'] + [z['zutat'] + ' ' + z.get('hinweis', '') for z in p['rezept']['zutaten']] + [t['tipp'] + ' ' + t.get('gegenstimme', '') for t in p['geheimtipps']] + p['sicherheit'] + [h['fakt'] for h in p['offizielle_zutaten_hinweise']]
    for s in p.get('sorten', []): ui += [s['generischer_name'], s['einruehren']]
    for txt in ui:
        if re.search(marken, txt): fehler.append(f"{p['id']}: Marke in Oberflächentext: {txt[:80]}")
    for z in p['rezept']['zutaten']:
        if not isinstance(z.get('menge'), (int, float)): fehler.append(f"{p['id']}: Menge keine Zahl: {z}")
for r in set(refs(out['produkte'])) | set(refs(out['grundlagen'])) | set(refs(out['gemeinsam'])):
    if r not in qids: fehler.append(f'unbekannte Quelle {r}')
for h in out['gemeinsam']['kaffee']['offizielle_zutaten_hinweise'] + out['gemeinsam']['limo']['offizielle_zutaten_hinweise']:
    if re.search(marken, h['fakt']): fehler.append('gemeinsam: Marke: ' + h['fakt'][:80])
for g1 in out['grundlagen']:
    for txt in json.dumps({k: v for k, v in g1.items() if k != 'offizielle_bezuege'}, ensure_ascii=False).split('"'):
        if re.search(marken, txt): fehler.append(f"{g1['id']}: Marke: {txt[:80]}")
genutzt = set(refs(out))
out['meta']['anzahl'] = {'produkte': len(produkte), 'sorten_eisbecher': sum(len(p.get('sorten', [])) for p in produkte), 'quellen': len(quellen), 'grundlagen': len(out['grundlagen'])}
out['meta']['ungenutzte_quellen'] = sorted(set(qids) - genutzt)
json.dump(out, open(os.path.join(D, 'dessert-getraenke.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(json.dumps(out['meta']['anzahl'], ensure_ascii=False), 'ungenutzt:', out['meta']['ungenutzte_quellen'])
print('FEHLER:' if fehler else 'OK – keine Fehler', *fehler, sep='\n')
sys.exit(1 if fehler else 0)
