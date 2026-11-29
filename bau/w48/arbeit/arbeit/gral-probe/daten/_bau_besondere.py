#!/usr/bin/env python3
import json, runpy, os
H = os.path.dirname(os.path.abspath(__file__))
t1 = runpy.run_path(os.path.join(H, '_bau_besondere_teil1.py'))['TEIL1']
t2 = runpy.run_path(os.path.join(H, '_bau_besondere_teil2.py'))['TEIL2']
d = {
  "bereich": "Besondere Instrumente & Gadgets mit Alleinstellung",
  "stand": "Nov 2026",
  "hinweise": [
    "Preise: ca., Stand Nov 2026, Händlerpreise schwanken; US-Preise ohne Zoll/MwSt.",
    "Links ohne Affiliate: Herstellerseite und Amazon.de-Suche; bei Neotone und Mood Pan Thomann als Händlerseite.",
    "Recherche-Grenze: Nach ca. 28 Websuchen war das Suchbudget erschöpft und viele Seiten (Thomann, Sound On Sound, Gearnews) waren nicht direkt abrufbar. MIDI-Gitarre, Taschen-Synths und Gesten-Instrumente stammen daher überwiegend aus Wissen (sicherheit: aus_wissen) und sollten nachgeprüft werden.",
    "Keine Bilder aufgenommen, weil Lizenz und Urheber nicht geprüft werden konnten."
  ],
  "kategorien": t1 + t2
}
p = os.path.join(H, 'besondere-instrumente.json')
with open(p, 'w', encoding='utf-8') as f:
    json.dump(d, f, ensure_ascii=False, indent=1)
# Prüfung
d = json.load(open(p, encoding='utf-8'))
fehler = []
ids = set()
for k in d['kategorien']:
    for f_ in ['id','name','warum_wichtig','gral','preis_leistung','geheimtipp','alternativen','worauf_achten','vermeiden','quellen','sicherheit','neu_pruefen']:
        if f_ not in k: fehler.append((k.get('id'), 'fehlt', f_))
    if k['id'] in ids: fehler.append((k['id'],'doppelt'))
    ids.add(k['id'])
    for f_ in ['produkt','hersteller','preis_ca_eur','warum','einzigartig','links']:
        if f_ not in k['gral']: fehler.append((k['id'],'gral',f_))
    for f_ in ['produkt','preis_ca_eur','warum','links']:
        if f_ not in k['preis_leistung']: fehler.append((k['id'],'pl',f_))
    for f_ in ['produkt','preis_ca_eur','warum','worauf_die_leute_schwoeren','links','einzigartig']:
        if f_ not in k['geheimtipp']: fehler.append((k['id'],'gt',f_))
    for t in ['gral','geheimtipp']:
        e = k[t]['einzigartig']
        for f_ in ['was_nur_er_kann','gegenueber','beleg']:
            if not e.get(f_): fehler.append((k['id'],t,'einzigartig',f_))
    if not (3 <= len(k['worauf_achten']) <= 5): fehler.append((k['id'],'worauf_achten',len(k['worauf_achten'])))
    if k['sicherheit'] not in ('belegt','teilweise','aus_wissen'): fehler.append((k['id'],'sicherheit'))
    for q in k['quellen']:
        if q['art'] not in ('test','reddit','hersteller','presse'): fehler.append((k['id'],'quellenart',q['art']))
    for t in ['gral','preis_leistung','geheimtipp']:
        ls = k[t]['links']
        if not any('amazon.de' in l['url'] for l in ls): fehler.append((k['id'],t,'kein amazon'))
        for l in ls:
            if 'tag=' in l['url']: fehler.append((k['id'],t,'affiliate'))
        if not isinstance(k[t]['preis_ca_eur'], (int,float)): fehler.append((k['id'],t,'preis'))
print('Kategorien:', len(d['kategorien']), '| Fehler:', fehler or 'keine')
print('Größe:', os.path.getsize(p), 'Bytes')
for k in d['kategorien']:
    print(f"- {k['id']}: Gral {k['gral']['produkt']} | P/L {k['preis_leistung']['produkt']} | Tipp {k['geheimtipp']['produkt']} | {k['sicherheit']}")
