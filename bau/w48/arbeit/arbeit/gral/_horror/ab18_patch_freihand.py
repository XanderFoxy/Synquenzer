# Teil B (3): Kategorie „Freihand-Halterung“ in ab18-maenner-geraete.json (ersetzt die alte Kategorie freihaendig-halterungen). Idempotent.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ab18_hilfe import lade, speichere

EIGENBAU = ('Vom Eigenbau mit Motoren wird ausdrücklich abgeraten: Selbstgebaute motorisierte Halter oder Umbauten anderer Motoren '
            'haben keine Kraftbegrenzung und keinen sicheren Not-Aus. Es drohen Quetschungen sowie Reib- und Brandwunden an '
            'empfindlicher Haut; mit Netzteil oder Netzstrom in Dusche oder Bett kommen Stromschlag- und Brandgefahr dazu. Deshalb '
            'gibt es hier keine Bauanleitung. Wer eine Maschine möchte, nimmt ein fertiges, dafür gebautes Gerät (siehe Automatische Stroker).')

NEU = {
    'id': 'freihand-halterung',
    'name': 'Freihand-Halterung: Halterungen und Ständer für Masturbatoren',
    'erklaerung': 'Eine Halterung hält eine Hand-Hülle fest – an der Duschwand, auf dem Bett oder am Tisch –, damit beide Hände frei '
                  'bleiben. Das ist bequem und für Menschen mit eingeschränkter Hand- oder Armfunktion oft die einzige Möglichkeit; '
                  'die Technologie-Datenbank DokkX der Stadt Aarhus (Dänemark) führt den Fleshlight Shower Mount als Hilfsmittel '
                  '(laut Suchergebnis). Käufliche Halterungen ohne Motor genügen fast immer. Vom Eigenbau mit Motoren wird '
                  'ausdrücklich abgeraten (Verletzungs- und Stromgefahr).',
    'gral': {
        'produkt': 'Fleshlight Shower Mount',
        'hersteller': 'Fleshlight (USA)',
        'preis_eur': 30,
        'preis_hinweis': 'ca. 29,49–34,95 € (aio.lv 29,49 €, eBay.de 34,95 €; Fundstellen Nov 2026, nicht live geprüft). Flight-Adapter extra.',
        'warum': 'Saugnapf-Halterung mit Drehgelenk für die klassischen Fleshlight-Gehäuse. Hält auf glatten, nicht porösen Flächen wie '
                 'Glas, fugenlosen Fliesen oder Spiegeln, der Winkel ist einstellbar. Laut Presse (Vergleichsseite Testix UK) das beste '
                 'Freihand-Zubehör mit 8,7 von 10 Punkten; der Saugnapf hielt dort 42 Minuten auf Glas.',
        'einzigartig': 'Die verbreitetste und am häufigsten getestete Halterung – günstig, ohne Strom und lautlos.',
        'quelle': 'Preis: aio.lv und eBay.de (Suchergebnisse); Test: Testix UK (laut Presse); Passform: Händlerangaben (Galaxus).',
    },
    'preis_leistung': {
        'produkt': 'Fleshlight Flight Adapter (für den Shower Mount)',
        'hersteller': 'Fleshlight (USA)',
        'preis_eur': 17,
        'preis_hinweis': 'ca. 17 € (16,95 € bei einem eBay.de-Angebot laut Suchergebnis, Datum unklar)',
        'warum': 'Der Shower Mount passt laut Händlern nicht zu den schlankeren Flight-Modellen. Der Adapter für rund 17 € macht ihn '
                 'passend – günstiger als eine zweite Halterung.',
        'einzigartig': 'Kleines Zwischenstück statt neuer Halterung.',
        'quelle': 'Preis: eBay.de (Suchergebnis); Passform: Händlerangaben.',
    },
    'geheimtipp': {
        'produkt': 'Liberator Fleshlight Mount „On a Mission“ (Schaumstoff-Keil)',
        'hersteller': 'Liberator (USA)',
        'preis_eur': 200,
        'preis_hinweis': 'grob ca. 200 € (198,17 € bei varle.lt, Litauen); bei Galaxus Deutschland gelistet, Preis dort nicht ermittelt',
        'warum': 'Ein fester Schaumstoff-Keil mit Aussparung, der eine Fleshlight-Hülle im Bett im passenden Winkel hält – ohne Saugnapf, '
                 'ohne Wand, ohne Strom. Deutlich teurer als der Shower Mount, dafür bequem im Liegen und auch bei eingeschränkter '
                 'Beweglichkeit nutzbar. Kaum bekannt; ein unabhängiger Test wurde nicht gefunden.',
        'quelle_konsens': 'Händlerbeschreibungen (Galaxus, varle.lt). Kein unabhängiger Test.',
    },
    'leiseste': {'produkt': 'alle Halterungen ohne Motor', 'db_angabe_oder_hinweis': 'lautlos'},
    'weitere': [
        {
            'produkt': 'Tischklemme eines automatischen Strokers (z. B. Lovense Solace Pro)',
            'preis_eur': 185,
            'preis_hinweis': 'Klemme im Lieferumfang des Solace Pro (Gerät ca. 185 € bei aio.lv; laut Händlerangaben um 180° verstellbar). '
                             'Das Lovense Pro Grip Kit ist als Zubehör bei Galaxus gelistet, Preis nicht ermittelt.',
            'fuer_wen': 'Preis = ganzes Gerät, die Klemme liegt bei. Wer ohnehin einen motorisierten Stroker möchte: Die Halterung ist schon dabei, und der Motor stammt aus einem '
                        'fertigen, für diesen Zweck gebauten Gerät – siehe Automatische Stroker.',
        },
    ],
    'worauf_achten': [
        'Passform: Der Shower Mount passt laut Händlern nicht zu Flight, Blade, Sword und Sex in a Can. Für Flight gibt es den Adapter, '
        'für die kleinen Quickshot-Modelle einen eigenen Adapter (bei Shop Apotheke gelistet, bei der Recherche nicht lieferbar, kein Preis).',
        'Saugnäpfe halten nur auf glatten, nicht porösen Flächen; vor jeder Nutzung fest andrücken.',
        'Kostenlos ausprobieren: eine Hülle zwischen zwei festen Kissen einklemmen – verbreiteter Tipp ohne Test, lautlos und ohne Risiko.',
        'Höhe und Winkel: lieber verstellbar als fest.',
    ],
    'regeln': [EIGENBAU],
    'sicherheit': [
        'Kein Eigenbau mit Motoren (Verletzungs- und Stromgefahr) – nur fertige, dafür gebaute Halterungen oder Geräte.',
        'Saugnapf vor Gebrauch fest andrücken und prüfen, in der Dusche rutschfest stehen.',
        'Nicht das volle Körpergewicht auf eine Halterung legen.',
        'Nach Gebrauch die Hülle herausnehmen, reinigen und Hülle und Halterung vollständig trocknen lassen.',
    ],
    'vermeiden': [
        'Selbst gebaute motorisierte Halter und Motor-Umbauten (Verletzungs-, Stromschlag- und Brandgefahr).',
        'Billige Saugnapf-Halter ohne Hersteller- und Materialangabe vom Marktplatz.',
    ],
    'kaufen': [
        {'was': 'Preisvergleich Fleshlight Shower Mount',
         'link': 'https://www.idealo.de/preisvergleich/MainSearchProductCategory.html?q=fleshlight+shower+mount'},
        {'was': 'eBay.de-Suche: Fleshlight Flight Adapter', 'link': 'https://www.ebay.de/sch/i.html?_nkw=fleshlight+flight+adapter'},
        {'was': 'Galaxus Deutschland: Liberator Fleshlight Mount On a Mission',
         'link': 'https://www.galaxus.de/en/s17/product/liberator-fleshlight-mount-on-a-mission-sex-furniture-6322409'},
    ],
    'quellen': [
        {'titel': 'Testix UK: Best sex toy accessories (Shower Mount 8,7/10, Saugnapf 42 Min.)', 'url': 'https://testix.co.uk/test/best-sex-toy-accessories', 'art': 'presse'},
        {'titel': 'aio.lv: Fleshlight Shower Mount (29,49 €)', 'url': 'https://aio.lv/en/product--fleshlight-05791060000--3636963', 'art': 'haendler'},
        {'titel': 'Galaxus: Fleshlight Shower Mount (Passform laut Händler)', 'url': 'https://www.galaxus.ch/en/s17/product/fleshlight-shower-mount-masturbators-10301656', 'art': 'haendler'},
        {'titel': 'Erotic Trade Only: Fleshlight Shower Mount wieder lieferbar', 'url': 'https://www.erotictradeonly.com/shower-power-fleshlight-shower-mount-back-in-stock/', 'art': 'presse'},
        {'titel': 'Galaxus Deutschland: Liberator Fleshlight Mount On a Mission', 'url': 'https://www.galaxus.de/en/s17/product/liberator-fleshlight-mount-on-a-mission-sex-furniture-6322409', 'art': 'haendler'},
        {'titel': 'varle.lt: Liberator Mission Fleshlight-Halterung (198,17 €)', 'url': 'https://www.varle.lt/erotiniai-suvenyrai-zaidimai/liberator-mission-fleshlight-kalnas-misijoje--33537176.html', 'art': 'haendler'},
        {'titel': 'Shop Apotheke: Fleshlight Quickshot Shower Mount Adapter', 'url': 'https://www.shop-apotheke.com/beauty/upmPEEPF2/fleshlight-quickshot-shower-mount-adapter.htm', 'art': 'haendler'},
        {'titel': 'aio.lv: Lovense Solace Pro (Preis)', 'url': 'https://aio.lv/en/product--lovense-54063740000--11551571.md', 'art': 'haendler'},
        {'titel': 'Galaxus: Lovense Pro Grip Kit (Zubehör)', 'url': 'https://www.galaxus.fr/en/s17/product/lovense-pro-grip-kit-sex-toy-accessories-67459594', 'art': 'haendler'},
        {'titel': 'Aarhus Kommune, DokkX: Fleshlight Shower Mount (Hilfsmittel-Technologie)', 'url': 'https://dokkx.aarhus.dk/teknologierne/alle-teknologier/produkter-dokkx/fleshlight-shower-mount', 'art': 'nachschlagewerk'},
    ],
    'beleg': 'teilweise – Preise aus Suchergebnissen (Nov 2026), Shops nicht direkt geöffnet',
}

d, e = lade('ab18-maenner-geraete.json')
ks = d['kategorien']
pos = next((i for i, k in enumerate(ks) if k['id'] in ('freihaendig-halterungen', 'freihand-halterung')), None)
if pos is None:
    ks.append(NEU)
else:
    ks[pos] = NEU
# Verweis in den automatischen Strokern auf die neue Kategorie-ID nachziehen
for k in ks:
    for feld in ('verweis', 'erklaerung'):
        if isinstance(k.get(feld), str):
            k[feld] = k[feld].replace('freihaendig-halterungen', 'freihand-halterung')
speichere('ab18-maenner-geraete.json', d, e)
print('Freihand-Halterung an Position', pos)
