#!/usr/bin/env python3
"""Führt Wahl + Fotos + Texte (Teil 1/2) zu arbeit/gral/daten/_essenz.json zusammen und prüft alles.
Aufruf: python3 -I essenz-zusammen.py   (beliebig oft wiederholbar)"""
import json, os, runpy, sys
HIER = os.path.dirname(os.path.abspath(__file__))
GRAL = os.path.join(os.path.dirname(HIER), 'arbeit', 'gral')
DATEN = os.path.join(GRAL, 'daten')
ZIEL = os.path.join(DATEN, '_essenz.json')

wahl = json.load(open(os.path.join(HIER, 'gral-essenz-wahl.json'), encoding='utf-8'))
fotos = json.load(open(os.path.join(HIER, 'gral-essenz-fotos.json'), encoding='utf-8'))
E = {}
E.update(runpy.run_path(os.path.join(HIER, 'essenz-teil1.py'))['E1'])
E.update(runpy.run_path(os.path.join(HIER, 'essenz-teil2.py'))['E2'])

REIHENFOLGE = ['technik', 'musik-hardware', 'musik-software', 'foto-video', 'vr-ar', 'apps', 'kueche', 'alltag-werkzeug',
               'gesundheit', 'ernaehrung-fitness', 'genuss', 'mode-individuell', 'besondere-instrumente', 'filme-doku',
               'buecher-deutsch', 'buecher-weltliteratur', 'buecher-natur-technik', 'umdenker-technik', 'umdenker-musik',
               'spartipps']
ids = sorted(wahl, key=lambda b: (REIHENFOLGE.index(b) if b in REIHENFOLGE else 99, b))

fehler = []
aus = []
for bid in ids:
    d = json.load(open(os.path.join(DATEN, bid + '.json'), encoding='utf-8'))
    if d.get('ab18') is True or bid.startswith('ab18') or 'erotik' in bid:
        fehler.append(f'{bid}: Ab-18-Bereich darf nicht in die Essenz'); continue
    kat = next((k for k in d['kategorien'] if k.get('id') == wahl[bid]), None)
    if not kat:
        fehler.append(f'{bid}: Kategorie {wahl[bid]} fehlt'); continue
    g = kat['gral']
    e = E.get(bid)
    if not e:
        fehler.append(f'{bid}: Texte fehlen'); continue
    foto = fotos.get(bid)
    if foto:
        foto = {k: foto[k] for k in ('url', 'urheber', 'lizenz', 'lizenz_url', 'quelle_seite', 'zeigt', 'geprueft')}
    hfl = e.get('hersteller_foto_link')
    if not hfl:  # Bücher/Filme: kein Hersteller – erster Nicht-Shop-Link aus den Daten oder null
        hfl = None
    eintrag = {
        'bereich': d.get('bereich') or bid,
        'bereich_id': bid,
        'produkt': {
            'name': g.get('produkt'),
            'hersteller': g.get('hersteller'),
            'kategorie_id': kat['id'],
            'kategorie': kat.get('name'),
            'begruendung': e['begruendung'],
        },
        'foto': foto or None,
        'hersteller_foto_link': hfl,
        'guenstigste_quelle': e['guenstigste_quelle'],
        'spar_umweg': e['spar_umweg'],
        'wie_es_dazu_kam': e['wie_es_dazu_kam'],
        'aehnliche_konzepte': e['aehnliche_konzepte'],
    }
    # Prüfungen
    n = len(eintrag['aehnliche_konzepte'])
    if not 3 <= n <= 6:
        fehler.append(f'{bid}: {n} ähnliche Konzepte (3–6 verlangt)')
    saetze = eintrag['wie_es_dazu_kam'].count('. ') + 1
    if not 2 <= saetze <= 5:
        fehler.append(f'{bid}: wie_es_dazu_kam hat ca. {saetze} Sätze')
    if eintrag['begruendung' if False else 'produkt']['begruendung'].count('. ') > 0:
        fehler.append(f'{bid}: Begründung soll 1 Satz sein')
    for k in ('wo', 'preis_ca_eur', 'stand', 'link'):
        if k not in eintrag['guenstigste_quelle']:
            fehler.append(f'{bid}: guenstigste_quelle.{k} fehlt')
    for k in ('text', 'ersparnis', 'quelle', 'belegt'):
        if not eintrag['spar_umweg'].get(k):
            fehler.append(f'{bid}: spar_umweg.{k} fehlt')
    alle_links = [eintrag['guenstigste_quelle']['link'], eintrag['spar_umweg']['quelle'], hfl or '', (foto or {}).get('url', '')]
    for u in alle_links:
        if u and (not u.startswith('https://') or any(x in u.lower() for x in ('tag=', 'affid', 'utm_', 'ref='))):
            fehler.append(f'{bid}: Link verdächtig {u}')
    if not foto and not hfl and bid not in ('buecher-deutsch', 'buecher-geist-gesellschaft', 'buecher-natur-technik',
                                             'buecher-praxis', 'buecher-sachbuch-bestseller', 'buecher-weltliteratur', 'filme-doku'):
        fehler.append(f'{bid}: weder Foto noch Herstellerlink')
    if 'xander' in json.dumps(eintrag, ensure_ascii=False).lower():
        fehler.append(f'{bid}: Name in der Oberfläche')
    aus.append(eintrag)

# fehlende Nicht-Ab-18-Bereiche?
alle = sorted(os.path.splitext(f)[0] for f in os.listdir(DATEN) if f.endswith('.json') and not f.startswith('_'))
for bid in alle:
    if bid.startswith('ab18') or 'erotik' in bid or bid in ('buecher-index', 'filme-horror'):  # filme-horror wird beim Bau an filme-doku angehängt
        continue
    if bid not in wahl:
        fehler.append(f'{bid}: Bereich ohne Essenz')

doc = {
    'v': 1,
    'stand': '2026-11-29',
    'art': 'essenz',
    'beschreibung': 'Je Bereich das eine Allround-Produkt, das für die meisten Menschen am meisten kann – mit freiem Foto (falls vorhanden), günstigster Quelle, legalem Spar-Umweg, Entstehung und ähnlichen Konzepten.',
    'hinweise': [
        'Preise sind ca.-Werte mit Stand-Angabe; „Gral-Daten“ heißt: aus den vorhandenen Bereichsdateien übernommen, nicht neu live geprüft.',
        'Fotos nur mit freier Lizenz, geprüft über en.wikipedia.org/w/api.php (imageinfo + extmetadata); Urheber und Lizenz müssen beim Anzeigen genannt werden. Sonst foto = null und Link zur offiziellen Seite.',
        'spar_umweg.belegt sagt ehrlich, wie gut die Ersparnis belegt ist; „aus Wissen“ markiert Angaben ohne eigens geprüfte Quelle.',
        'Links sind Suchlinks ohne Partner-/Affiliate-Parameter.',
        'Ab-18-Bereiche sind bewusst nicht enthalten.',
    ],
    'bereiche': aus,
}
if fehler:
    print('FEHLER:'); print('\n'.join(fehler)); sys.exit(1)
text = json.dumps(doc, ensure_ascii=False, indent=1)
json.loads(text)
open(ZIEL, 'w', encoding='utf-8').write(text + '\n')
print('ok', ZIEL, len(aus), 'Bereiche,', sum(1 for x in aus if x['foto']), 'mit Foto,', len(text.encode()) // 1024, 'KB')
