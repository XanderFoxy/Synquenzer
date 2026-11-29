#!/usr/bin/env python3
"""Baut gratis-werkzeuge.json aus den Bausteinen kNN_*.py (je Datei: K = {...})."""
import glob, importlib.util, json, os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
ZIEL = os.path.join(os.path.dirname(HIER), 'gratis-werkzeuge.json')
PFLICHT = ['login_noetig', 'kostenlos_umfang', 'wasserzeichen', 'werbung', 'datenschutz_hinweis', 'plattform', 'link', 'zuletzt_geprueft']
KAT_FELDER = ['id', 'name', 'warum_wichtig', 'gral', 'preis_leistung', 'geheimtipp', 'alternativen', 'worauf_achten', 'vermeiden', 'quellen', 'sicherheit', 'neu_pruefen']
LOGIN = {'ja', 'nein', 'optional'}
SICHER = {'belegt', 'teilweise', 'aus_wissen'}

def lade():
    kats = []
    for p in sorted(glob.glob(os.path.join(HIER, 'k[0-9][0-9]_*.py'))):
        spec = importlib.util.spec_from_file_location(os.path.basename(p)[:-3], p)
        m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
        kats.append(m.K)
    return kats

def pruefe(kats):
    fehler = []
    ids = set()
    for k in kats:
        for f in KAT_FELDER:
            if f not in k: fehler.append(f"{k.get('id')}: Feld {f} fehlt")
        if k['id'] in ids: fehler.append(f"doppelte id {k['id']}")
        ids.add(k['id'])
        if k.get('sicherheit') not in SICHER: fehler.append(f"{k['id']}: sicherheit {k.get('sicherheit')}")
        werkzeuge = [('gral', k['gral']), ('preis_leistung', k['preis_leistung']), ('geheimtipp', k['geheimtipp'])] + [(f'alt{i}', a) for i, a in enumerate(k['alternativen'])]
        for name, w in werkzeuge:
            for f in PFLICHT:
                if not w.get(f): fehler.append(f"{k['id']}/{name}: Pflichtfeld {f} fehlt")
            if w.get('login_noetig') not in LOGIN: fehler.append(f"{k['id']}/{name}: login_noetig={w.get('login_noetig')}")
            if not str(w.get('link', '')).startswith('https://'): fehler.append(f"{k['id']}/{name}: link {w.get('link')}")
            if w.get('sicherheit') not in SICHER: fehler.append(f"{k['id']}/{name}: sicherheit {w.get('sicherheit')}")
            if name in ('gral', 'preis_leistung', 'geheimtipp'):
                for f in ('produkt', 'hersteller', 'preis_hinweis', 'warum', 'links'):
                    if not w.get(f): fehler.append(f"{k['id']}/{name}: {f} fehlt")
        for q in k['quellen']:
            if not q.get('url', '').startswith('https://'): fehler.append(f"{k['id']}: Quelle ohne https {q}")
    return fehler

if __name__ == '__main__':
    kats = lade()
    fehler = pruefe(kats)
    daten = {
        'bereich': 'Kostenlos – sofort nutzbar',
        'stand': 'Nov 2026',
        'hinweise': [
            'Gratis-Angebote ändern sich schnell: Kontingente, Wasserzeichen und Login-Pflicht wurden am 29.11.2026 per Websuche geprüft, nicht durch eigenes Ausprobieren. Direkte Seitenabrufe waren in dieser Umgebung gesperrt; was nur aus Suchauszügen oder Herstellerblogs stammt, ist als „teilweise“ markiert, Unbelegtes als „aus_wissen“.',
            'login_noetig: „nein“ = sofort im Browser oder als App ohne Konto nutzbar; „optional“ = geht ohne, mit Konto gibt es mehr; „ja“ = ohne Konto geht es nicht.',
            'Datenschutz: Bei Online-Werkzeugen landen Uploads auf fremden Servern, oft außerhalb der EU. Keine privaten Fotos, Stimmen oder Dokumente anderer Personen hochladen. Wo es eine Variante gibt, die auf dem eigenen Gerät rechnet, ist sie genannt.',
            'Gesichter und Stimmen sind besonders heikel: Lippensynchron-Videos, Stimmklone und Foto-Animationen nur mit eigenen Aufnahmen oder ausdrücklicher Erlaubnis der gezeigten Person – sonst drohen Persönlichkeitsrechts-Verletzungen.',
            'Auswahl nach allgemeinem Nutzen: zuerst das, was sofort und ohne Anmeldung zuverlässig funktioniert; dann das großzügigste Gratis-Kontingent mit Anmeldung; dann ein Geheimtipp, oft Open Source oder lokal.',
            'Keine Affiliate-Links. Links führen auf die offizielle Seite oder den offiziellen App-Store-Eintrag.'
        ],
        'kategorien': kats,
    }
    with open(ZIEL, 'w', encoding='utf-8') as f:
        json.dump(daten, f, ensure_ascii=False, indent=1)
    print(f"{len(kats)} Kategorien, {sum(3+len(k['alternativen']) for k in kats)} Werkzeuge -> {ZIEL}")
    if fehler:
        print('FEHLER:'); print('\n'.join(fehler)); sys.exit(1)
    print('Prüfung ok')
