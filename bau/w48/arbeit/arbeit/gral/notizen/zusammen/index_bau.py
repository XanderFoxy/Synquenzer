# Baut daten/buecher-index.json aus den sechs Bücher-Dateien.
import json, os
HIER = os.path.dirname(os.path.abspath(__file__))
DATEN = os.path.normpath(os.path.join(HIER, '..', '..', 'daten'))

BEREICHE = [  # Reihenfolge in der App
    ('buecher-weltliteratur.json', 'Weltliteratur'),
    ('buecher-deutsch.json', 'Deutschsprachige Literatur'),
    ('buecher-sachbuch-bestseller.json', 'Sachbuch-Bestseller auf Deutsch'),
    ('buecher-geist-gesellschaft.json', 'Geist und Gesellschaft'),
    ('buecher-natur-technik.json', 'Naturwissenschaft und Technik'),
    ('buecher-praxis.json', 'Praxis fürs Leben und Können'),
]

# Essenz: 12 Werke über alle Bereiche, nach allgemeiner Bedeutung und Nutzen (Abwägung, kein Konsens)
START = [
    ('buecher-weltliteratur.json', 'epos-antike', "Die Urform aller Reise- und Heimkehrgeschichten – seit fast 2.700 Jahren gelesen."),
    ('buecher-geist-gesellschaft.json', 'philosophie-grundwerke', "Gerechtigkeit, Staat und Höhlengleichnis: der Anfangstext der westlichen Philosophie."),
    ('buecher-weltliteratur.json', 'drama', "Shakespeares bekanntestes Stück – ‚Sein oder Nichtsein‘ und die Frage, wann man handeln muss."),
    ('buecher-weltliteratur.json', 'roman-anfaenge', "2002 von 100 Schriftstellern aus 54 Ländern zum besten Werk der Weltliteratur gewählt (Bokklubben World Library)."),
    ('buecher-deutsch.json', 'klassik-goethezeit', "Das Hauptwerk der deutschen Literatur: der Pakt mit dem Teufel und die Frage, was den Menschen antreibt."),
    ('buecher-natur-technik.json', 'biologie-evolution', "Die Grundlage der gesamten modernen Biologie – und gut lesbar."),
    ('buecher-weltliteratur.json', 'arabische-welt', "Scheherazades Erzählkunst hat das Erzählen weltweit geprägt; Stoffe wie Aladdin kamen erst später dazu."),
    ('buecher-deutsch.json', 'moderne-kafka', "Ein Mann wird verhaftet und erfährt nie, warum – daher das Wort ‚kafkaesk‘."),
    ('buecher-weltliteratur.json', 'dystopie-science-fiction', "Großer Bruder, Neusprech, Gedankenpolizei: Orwells Begriffe gehören zur Alltagssprache."),
    ('buecher-geist-gesellschaft.json', 'wirtschaft-klassiker', "Das Gründungsdokument der Volkswirtschaftslehre – Arbeitsteilung, Märkte, ‚unsichtbare Hand‘."),
    ('buecher-sachbuch-bestseller.json', 'lebenssinn-krise', "Ein Psychiater überlebt das Konzentrationslager und fragt, was dem Leben Sinn gibt – millionenfach gelesen."),
    ('buecher-praxis.json', 'geld-finanzen', "Das gründlichste deutschsprachige Buch zur einfachen, günstigen Geldanlage; für den Anfang gibt es eine Einsteigerfassung."),
]

# Kostenlose Angebote, die nicht gemeinfreie Bücher sind -> nicht in die Gemeinfrei-Liste
NICHT_GEMEINFREI = ('rechtschreibrat.com', 'gesetze-im-internet.de', 'finanztip.de')
SPRACHE = {
    'https://www.gutenberg.org/ebooks/3300': 'Englisch',
    'https://www.gutenberg.org/ebooks/19116': 'Englisch',
    'https://www.gutenberg.org/ebooks/author/359': 'Englisch',
    'https://en.wikisource.org/wiki/A_Tramp_Abroad/Appendix_D': 'Englisch',
    'https://www.gutenberg.org/ebooks/4300': 'Englisch',
    'https://www.gutenberg.org/ebooks/25332': 'Chinesisch (Original)',
    'https://sacred-texts.com/hin/maha/': 'Englisch',
    'https://www.gutenberg.org/ebooks/16659': 'Englisch',
    'https://gutenberg.net.au/ebooks01/0100021.txt': 'Englisch',
    'https://imslp.org/wiki/Category:Beyer,_Ferdinand': 'Noten',
}
HINWEIS_STATT = {  # ersetzt den automatisch gebildeten Hinweis
    'https://projekt-gutenberg.org/authors/charles-darwin/books/die-entstehung-der-arten-durch-naturauslese/':
        "Deutsche Fassung von Richard Böhme; dessen Lebensdaten sind nicht geprüft. Sicher gemeinfrei ist die Carus-Übersetzung (url_alternativ).",
    'https://gutenberg.net.au/ebooks01/0100021.txt': "Englisches Original. In der EU seit 2021 gemeinfrei, in den USA noch geschützt.",
    'https://www.gutenberg.org/ebooks/4300': "Englisches Original; deutsche Übersetzungen sind geschützt.",
    'https://www.gutenberg.org/ebooks/3300': "Englisches Original; die deutsche Recktenwald-Übersetzung ist geschützt.",
    'https://www.gutenberg.org/ebooks/39816': "Alte Übersetzung von A. W. Rehberg (‚Macchiavellis Buch vom Fürsten‘).",
    'https://projekt-gutenberg.org/authors/pedro-caldern-de-la-barca/books/pedro-caldern-de-la-barca-das-leben-ein-traum': "Übersetzung von Johann Diederich Gries (19. Jahrhundert).",
    'https://www.gutenberg.org/ebooks/25332': "Chinesisches Original.",
    'https://www.gutenberg.org/ebooks/16659': "Englische Übersetzung von Arthur W. Ryder.",
    'https://www.gutenberg.org/ebooks/19116': "Englische Übersetzung von Richard Aldrich (1902).",
    'https://archive.org/details/von-der-kuerze-des-lebens-seneca': "Übersetzung von Otto Apelt (1923).",
    'https://www.ssoar.info/ssoar/handle/document/59864': "Enthalten in den Gesammelten Aufsätzen zur Religionssoziologie, Band 1 (1920).",
}
URL_ALTERNATIV = {
    'https://projekt-gutenberg.org/authors/charles-darwin/books/die-entstehung-der-arten-durch-naturauslese/':
        "https://darwin-online.org.uk/converted/pdf/1872_OriginGerman_F676.pdf",
}
EXTRA_HINWEIS = {
    'https://www.projekt-gutenberg.org/schopenh/eristik/index.html': "Alter Link der Gutenberg-DE-Seite; kann umgeleitet werden.",
}


def lade():
    return {f: json.load(open(os.path.join(DATEN, f), encoding='utf-8')) for f, _ in BEREICHE}


def kat(D, f, kid):
    return [k for k in D[f]['kategorien'] if k['id'] == kid][0]


def bau():
    D = lade()
    bereiche = []
    zahlen = {'kategorien': 0, 'hauptplaetze': 0, 'alternativen': 0, 'verweise': 0, 'streitpunkte': 0}
    for f, name in BEREICHE:
        ks = D[f]['kategorien']
        bereiche.append({"datei": f, "name": name, "titel_lang": D[f]['bereich'], "kategorien_anzahl": len(ks),
                         "kategorien": [{"id": k['id'], "name": k['name']} for k in ks]})
        for k in ks:
            zahlen['kategorien'] += 1
            zahlen['hauptplaetze'] += sum(1 for s in ('gral', 'fach_standardwerk', 'preis_leistung', 'geheimtipp') if isinstance(k.get(s), dict))
            zahlen['alternativen'] += len(k['alternativen'])
            zahlen['verweise'] += sum(1 for a in k['alternativen'] if 'siehe' in a)
            zahlen['streitpunkte'] += 1 if 'streitpunkt' in k else 0

    start = []
    for i, (f, kid, warum) in enumerate(START, 1):
        k = kat(D, f, kid)
        g = k['gral']
        e = {"rang": i, "titel": g['produkt'], "autor": g['hersteller'], "jahr": g.get('jahr'),
             "datei": f, "kategorie": kid, "kategorie_name": k['name'], "platz": "gral",
             "warum_kurz": warum, "gemeinfrei": bool(k.get('gemeinfrei'))}
        if k.get('kostenlos_lesen_url'):
            e['kostenlos_url'] = k['kostenlos_lesen_url']
        start.append(e)

    frei, gesehen = [], set()
    for f, name in BEREICHE:
        for k in D[f]['kategorien']:
            kandidaten = []
            if k.get('kostenlos_lesen_url'):
                kandidaten.append(('gral', k['gral'], k['kostenlos_lesen_url']))
            for s in ('gral', 'fach_standardwerk', 'preis_leistung', 'geheimtipp'):
                b = k.get(s) or {}
                for key in ('kostenlos_url', 'kostenlos_lesen_url'):
                    if b.get(key):
                        kandidaten.append((s, b, b[key]))
            for s, b, url in kandidaten:
                if url in gesehen or any(x in url for x in NICHT_GEMEINFREI):
                    continue
                gesehen.add(url)
                # Bei Preis-Leistungs-Einträgen, die den Gral kostenlos anbieten, den Gral-Titel nennen
                titel, autor, platz = b['produkt'], b['hersteller'], s
                pl = k.get('preis_leistung') or {}
                hinweis = ''
                if s == 'preis_leistung' and k.get('kostenlos_lesen_url') == url:
                    titel, autor, platz = k['gral']['produkt'], k['gral']['hersteller'], 'gral'
                if pl.get('kostenlos_url') == url or pl.get('kostenlos_lesen_url') == url:
                    hinweis = pl['produkt'].split(' – ')[0]
                    if s == 'preis_leistung' and platz == 'preis_leistung':
                        hinweis = ''
                if hinweis and not any(w in hinweis for w in ('Übersetzung', 'Nachdichtung')):
                    hinweis = ''
                hinweis = ' '.join(x for x in (hinweis, EXTRA_HINWEIS.get(url, '')) if x)
                hinweis = HINWEIS_STATT.get(url, hinweis)
                titel = titel.split(' – kostenlos')[0]
                frei.append({"titel": titel, "autor": autor, "sprache": SPRACHE.get(url, 'Deutsch'), "url": url,
                             "datei": f, "kategorie": k['id'], "platz": platz, "hinweis": hinweis,
                             "link_geprueft": False})
                if url in URL_ALTERNATIV:
                    frei[-1]['url_alternativ'] = URL_ALTERNATIV[url]
    index = {
        "stand": "Nov 2026",
        "hinweise": [
            "Sechs Bereiche, zusammengeführt und geprüft: Jedes Buch hat nur einen Hauptplatz (Gral, Fach-Standardwerk, Preis-Leistung oder Geheimtipp). Steht es anderswo als Alternative, verweist das Feld ‚siehe‘ auf seinen Hauptplatz.",
            "‚start_auswahl‘ ist die Essenz für ganz oben: zwölf Werke über alle Bereiche, abgewogen nach allgemeiner Bedeutung und Nutzen. Das ist eine begründete Auswahl, kein Konsens.",
            "Wo es bei einer Kategorie keinen klaren Konsens gibt, steht sicherheit=‚teilweise‘ und ein kurzer ‚streitpunkt‘.",
            "‚gemeinfrei_kostenlos‘ listet nur Werke, deren Text bzw. verlinkte Übersetzung gemeinfrei ist (Autor und Übersetzer mehr als 70 Jahre tot; Ausnahmen wie 1984 in den USA sind vermerkt). Die Bibliotheksseiten waren bei der Prüfung nicht direkt erreichbar; die Links stammen aus Suchergebnissen und Wikipedia und sollten beim Einbau einmal angetippt werden (link_geprueft: false).",
            "Preise sind ca.-Angaben; null bedeutet: Preis nicht geprüft.",
        ],
        "zahlen": zahlen,
        "bereiche": bereiche,
        "start_auswahl": start,
        "gemeinfrei_kostenlos": frei,
    }
    with open(os.path.join(DATEN, 'buecher-index.json'), 'w', encoding='utf-8') as fh:
        json.dump(index, fh, ensure_ascii=False, indent=1)
        fh.write('\n')
    print(json.dumps(zahlen, ensure_ascii=False), 'start', len(start), 'frei', len(frei))


if __name__ == '__main__':
    bau()
