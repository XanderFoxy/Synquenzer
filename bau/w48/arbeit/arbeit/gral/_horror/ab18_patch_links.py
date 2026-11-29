# Teil B (2): Bildregel. Es gibt keine Bilder in ab18-*.json (geprüft). Statt Bild: Knopf „Foto beim Hersteller“ nur dort,
# wo die offizielle Herstellerseite belegt ist. Puppen: bewusst keine Hersteller-, Kategorie- oder Suchlinks. Idempotent.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ab18_hilfe import lade, speichere

PRODUKTSEITE = 'Foto beim Hersteller (offizielle Produktseite)'
STARTSEITE = 'Foto beim Hersteller (offizielle Seite, Produkt dort wählen)'
# Belege für die Domains: lelo -> offizielle LELO-Produktseite (bereits Quelle); arcwave/we-vibe/satisfyer -> Herstellerlinks in
# erotik-ab18.json; lovense/kiiroo/electrastim/thehandy -> Firmen-Domains der Trustpilot-Firmenseiten in den Quellen/Notizen.
HERSTELLER = [
    ('Lelo Hugo 2', PRODUKTSEITE, 'https://sites.google.com/lelo.com/leloassets/for-men/hugo-2'),
    ('Arcwave', STARTSEITE, 'https://www.arcwave.com/'),
    ('We-Vibe', STARTSEITE, 'https://www.we-vibe.com/'),
    ('Satisfyer', STARTSEITE, 'https://www.satisfyer.com/'),
    ('Lovense', STARTSEITE, 'https://lovense.com/'),
    ('Kiiroo', STARTSEITE, 'https://kiiroo.com/'),
    ('ElectraStim', STARTSEITE, 'https://www.electrastim.com/'),
    ('The Handy', STARTSEITE, 'https://thehandy.com/'),
]
GERAETE_HINWEIS = ('Bilder: keine in der App. Wo die offizielle Herstellerseite belegt ist, führt der Knopf „Foto beim Hersteller“ '
                   'dorthin (Produktseite bei LELO Hugo 2, sonst die Startseite des Herstellers). Für die übrigen Geräte war die '
                   'Herstellerseite in der Recherche nicht erreichbar und wird nicht geraten; Produktfotos zeigen die Händler- und '
                   'Preisvergleichslinks.')
PUPPEN_HINWEIS = ('Bilder: keine. Bewusst keine Links zu Hersteller-, Kategorie- oder Suchseiten für Puppen: Diese Seiten konnten '
                  'nicht geprüft werden und zeigen teils auch Modelle, die nach § 184l StGB verboten sein können. Verlinkt sind nur '
                  'einzelne Produktseiten eindeutig erwachsener Modelle und neutrales Zubehör.')
ROLLEN = ('gral', 'einsteiger', 'profi', 'preis_leistung', 'geheimtipp')
zaehler = {'knoepfe': 0, 'entfernt': 0}


def knopf(p):
    if not isinstance(p, dict) or not p.get('produkt'):
        return
    name = p['produkt']
    for muster, titel, url in HERSTELLER:
        if muster.lower() in name.lower():
            if 'Grip-Kit' in name:
                return
            links = p.setdefault('links', [])
            if not any(l.get('url') == url for l in links):
                links.insert(0, {'shop': titel, 'url': url})
                zaehler['knoepfe'] += 1
            return


def haenge_hinweis(d, text):
    if text not in d['hinweis']:
        d['hinweis'] = d['hinweis'].replace('Keine Bilder, keine', 'Keine').rstrip() + ' ' + text


for name in ('ab18-maenner-geraete.json', 'ab18-reizstrom-vibration.json'):
    d, e = lade(name)
    for k in d['kategorien']:
        for r in ROLLEN:
            knopf(k.get(r))
        for w in k.get('weitere', []):
            knopf(w)
    haenge_hinweis(d, GERAETE_HINWEIS)
    speichere(name, d, e)

# Puppen: Such- und Kategorie-Links zu Puppen entfernen, neutrales Zubehör behalten
NEUTRAL = ('heizstab', 'heizdecke', 'maisst', 'reparaturset', 'intimdusche')
d, e = lade('ab18-puppen.json')
for k in d['kategorien']:
    neu = []
    for x in k.get('kaufen', []):
        u = (x.get('link') or x.get('url') or '').lower()
        ist_suche = '?q=' in u or 'producttype' in u
        if ist_suche and not any(n in u for n in NEUTRAL):
            zaehler['entfernt'] += 1
            continue
        neu.append(x)
    if 'kaufen' in k:
        k['kaufen'] = neu
    qs = []
    for q in k.get('quellen', []):
        if 'producttype' in (q.get('url') or ''):
            zaehler['entfernt'] += 1
            continue
        qs.append(q)
    if 'quellen' in k:
        k['quellen'] = qs
haenge_hinweis(d, PUPPEN_HINWEIS)
speichere('ab18-puppen.json', d, e)
print(zaehler)
