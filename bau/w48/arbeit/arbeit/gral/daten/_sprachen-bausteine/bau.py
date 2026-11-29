#!/usr/bin/env python3
"""Baut sprachen-gratis.json aus den Bausteinen kNN_<id>.json (je Datei eine Kategorie)."""
import glob, json, os, sys
HIER = os.path.dirname(os.path.abspath(__file__))
ZIEL = os.path.join(os.path.dirname(HIER), 'sprachen-gratis.json')
PFLICHT = ['produkt', 'login_noetig', 'kostenlos_umfang', 'werbung', 'plattform', 'link', 'sicherheit']
HAUPT = ['hersteller', 'preis_hinweis', 'niveau', 'warum', 'zuletzt_geprueft', 'links']
KAT_FELDER = ['id', 'name', 'gruppe', 'sprache', 'niveau', 'warum_wichtig', 'gral', 'preis_leistung', 'geheimtipp',
              'alternativen', 'worauf_achten', 'vermeiden', 'quellen', 'sicherheit', 'neu_pruefen']
LOGIN = {'ja', 'nein', 'optional'}
SICHER = {'belegt', 'teilweise', 'aus_wissen'}
GRUPPEN = {'deutsch', 'weitere-sprachen'}
VERBOTEN = ['xander', 'lieblings', 'favorit']

def lade():
    kats = []
    for p in sorted(glob.glob(os.path.join(HIER, 'k[0-9][0-9]_*.json'))):
        with open(p, encoding='utf-8') as f:
            k = json.load(f)
        # Die App liest bei Alternativen nur produkt/wofuer/hersteller/preis/links -> Link als klickbaren Eintrag mitgeben
        for a in k.get('alternativen', []):
            if a.get('link') and not a.get('links'):
                a['links'] = [{'shop': 'Offizielle Seite' if 'youtube.com/results' not in a['link'] else 'YouTube-Suche', 'url': a['link']}]
        kats.append(k)
    return kats

def pruefe(kats):
    fehler, ids = [], set()
    for k in kats:
        kid = k.get('id')
        for f in KAT_FELDER:
            if f not in k: fehler.append(f"{kid}: Feld {f} fehlt")
        if kid in ids: fehler.append(f"doppelte id {kid}")
        ids.add(kid)
        if k.get('gruppe') not in GRUPPEN: fehler.append(f"{kid}: gruppe {k.get('gruppe')}")
        if k.get('sicherheit') not in SICHER: fehler.append(f"{kid}: sicherheit {k.get('sicherheit')}")
        liste = [('gral', k.get('gral', {})), ('preis_leistung', k.get('preis_leistung', {})), ('geheimtipp', k.get('geheimtipp', {}))]
        liste += [(f'alt{i}', a) for i, a in enumerate(k.get('alternativen', []))]
        for name, w in liste:
            for f in PFLICHT:
                if w.get(f) in (None, ''): fehler.append(f"{kid}/{name}: Pflichtfeld {f} fehlt")
            if w.get('login_noetig') not in LOGIN: fehler.append(f"{kid}/{name}: login_noetig={w.get('login_noetig')}")
            if not str(w.get('link', '')).startswith('https://'): fehler.append(f"{kid}/{name}: link {w.get('link')}")
            if w.get('sicherheit') not in SICHER: fehler.append(f"{kid}/{name}: sicherheit {w.get('sicherheit')}")
            if name in ('gral', 'preis_leistung', 'geheimtipp'):
                for f in HAUPT:
                    if not w.get(f): fehler.append(f"{kid}/{name}: {f} fehlt")
                for l in w.get('links', []):
                    if not str(l.get('url', '')).startswith('https://'): fehler.append(f"{kid}/{name}: links-url {l}")
            elif not w.get('wofuer'):
                fehler.append(f"{kid}/{name}: wofuer fehlt")
        for q in k.get('quellen', []):
            if not q.get('url', '').startswith('https://'): fehler.append(f"{kid}: Quelle ohne https {q}")
        text = json.dumps(k, ensure_ascii=False).lower()
        for v in VERBOTEN:
            if v in text: fehler.append(f"{kid}: verbotenes Wort '{v}'")
    return fehler

if __name__ == '__main__':
    kats = lade()
    fehler = pruefe(kats)
    daten = {
        'bereich': 'Sprachen kostenlos lernen',
        'stand': 'Nov 2026',
        'schwerpunkt': 'Deutsch lernen ohne Geld – für Zugewanderte und alle Niveaus A1–C2; dazu je drei Gratis-Wege für Englisch, Italienisch, Arabisch und Spanisch.',
        'hinweise': [
            'Alle Angaben wurden am 29.11.2026 per Websuche geprüft (Herstellerseiten, App-Store-Einträge, Behörden, Fachpresse), nicht durch eigenes Ausprobieren. Direkte Seitenabrufe waren in dieser Umgebung gesperrt. „belegt“ = mehrere oder offizielle Quellen; „teilweise“ = nur Suchauszüge, ältere Quellen oder widersprüchliche Angaben; „aus_wissen“ = nicht frisch belegt, bitte selbst prüfen.',
            'login_noetig: „nein“ = sofort ohne Konto nutzbar; „optional“ = geht ohne, mit Gratis-Konto gibt es mehr (z. B. Fortschritt speichern, Zertifikat); „ja“ = ohne Konto geht es nicht.',
            'Gratis heißt hier: dauerhaft kostenlos nutzbar, nicht nur eine Probewoche. Wo eine Gratis-Stufe künstlich gebremst wird (Energie, Tageslimit, Werbung), steht das offen dabei.',
            'Reihenfolge nach allgemeinem Nutzen: „Gral“ = am meisten Lernwert für 0 €; „Preis-Leistung“ = großer Gewinn mit wenig Aufwand oder sehr kleinem Preis; „Geheimtipp“ = wenig bekannt, aber stark für eine bestimmte Lücke.',
            'Apps allein reichen selten für eine Prüfung: Hören, Lesen, Schreiben und vor allem Sprechen mit echten Menschen gehören dazu. Für Zugewanderte in Deutschland lohnt sich zusätzlich die Frage nach einem geförderten Integrations- oder Berufssprachkurs (Kostenbeitrag, Befreiung auf Antrag möglich – Regeln haben sich 2026 geändert, bei Ausländerbehörde, Jobcenter oder Kursträger nachfragen).',
            'Keine Affiliate-Links. Links führen auf die offizielle Seite, den offiziellen App-Store-Eintrag oder eine YouTube-Suche (statt geratener Kanaladressen).',
        ],
        'kategorien': kats,
    }
    with open(ZIEL, 'w', encoding='utf-8') as f:
        json.dump(daten, f, ensure_ascii=False, indent=1)
    n = sum(3 + len(k.get('alternativen', [])) for k in kats)
    print(f"{len(kats)} Kategorien, {n} Angebote -> {ZIEL}")
    if fehler:
        print('FEHLER:'); print('\n'.join(fehler)); sys.exit(1)
    print('Prüfung ok')
