# Hilfen für die Ab-18-Patches (idempotent): JSON laden/speichern mit Original-Einrückung, Text ersetzen per Pfad
import json, os
DATEN = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'daten')


def lade(name):
    p = os.path.join(DATEN, name)
    roh = open(p, encoding='utf-8').read()
    einr = 1 if roh.startswith('{\n "') else 2
    return json.loads(roh), einr


def speichere(name, d, einr):
    p = os.path.join(DATEN, name)
    with open(p, 'w', encoding='utf-8') as fh:
        json.dump(d, fh, ensure_ascii=False, indent=einr)
        fh.write('\n')


def kat(d, kid):
    for k in d['kategorien']:
        if k['id'] == kid:
            return k
    raise KeyError(kid)


def hole(obj, pfad):
    for p in pfad:
        obj = obj[p]
    return obj


def ersetze(obj, pfad, alt, neu, log):
    """Ersetzt alt durch neu im String unter pfad (letztes Element = Schlüssel/Index). Idempotent."""
    eltern = hole(obj, pfad[:-1])
    s = eltern[pfad[-1]]
    if neu in s and alt not in s:
        return
    if alt not in s:
        log.append('NICHT GEFUNDEN: ' + '/'.join(map(str, pfad)) + ' :: ' + alt[:60])
        return
    eltern[pfad[-1]] = s.replace(alt, neu, 1)
    log.append('ok ' + '/'.join(map(str, pfad)))


def art_fuer(url, titel=''):
    u = (url or '').lower()
    t = (titel or '').lower()
    if 'trustpilot' in u or 'reddit' in u or 'stackexchange' in u or 'collapsed-stacks' in u:
        return 'community'
    if 'test.de' in u or 'test-achats' in u or 'oekotest' in u or 'vki' in u:
        return 'test'
    if 'wikipedia' in u or 'gesetze-im-internet' in u or 'bundesverfassungsgericht' in u or 'legislation.gov' in u \
            or 'springer' in u or 'ncbi' in u or 'fda' in u or 'who.int' in u or 'uiowa' in u:
        return 'nachschlagewerk'
    if 'hersteller' in t or 'sites.google.com/lelo' in u or 'cdn.shopify' in u or 'manuals.plus' in u or 'github.com' in u \
            or 'medtronic' in u or 'beurer' in u or 'arcwave.com' in u or 'we-vibe.com' in u or 'satisfyer.com' in u:
        return 'hersteller'
    if any(h in u for h in ('galaxus', 'idealo', 'geizhals', 'aio.lv', 'shop-apotheke', 'ebay', 'saturn', 'mediamarkt', 'dm.de',
                            'rossmann', 'superdrug', 'mydrxm', 'pricerunner', 'kaufland', 'varle', 'preisvergleich', 'pisceshealth',
                            'helpscoutdocs', 'zendesk', 'testberichte.de')):
        return 'haendler'
    return 'presse'
