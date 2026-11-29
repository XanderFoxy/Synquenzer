# Fanseiten-Baukasten: baut aus daten/<thema>.json + themen/<thema>.json + kern/ einen fertigen Ordner <thema>/.
# Aufruf: python3 -I bau-werkzeug/baue.py <fanseiten-ordner> [thema ...]   (ohne Thema: alle in themen/)
KURZ = {'garfield': 'https://garfield-lexikon.pages.dev/', 'alf': 'https://alf-lexikon.pages.dev/', 'achtziger': 'https://80er-serien.pages.dev/', 'bimbambino': 'https://bim-bam-bino.pages.dev/',
        'bohlen': 'https://bohlen-archiv.pages.dev/', 'alphaville': 'https://alphaville-archiv.pages.dev/'}
import json, os, sys, shutil, hashlib, subprocess, re, html
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HIER)
from normalisiere import normalisiere
from fs_hilfe import wusstest_aufbereiten

KERN_VERSION = '1.0'
# Paare, die sich bewusst nicht gegenseitig verlinken (Wunsch 29.11.2026: Bohlen und Alphaville sind zwei eigenständige Seiten)
KEINE_GESCHWISTER = {frozenset(('bohlen', 'alphaville'))}

def walk_refs(x, qs, bs):
    if isinstance(x, dict):
        for k, v in x.items():
            if k == 'q' and isinstance(v, list):
                qs.update(i for i in v if isinstance(i, int))
            elif k == 'bilder' and isinstance(v, list):
                bs.update(v)
            else:
                walk_refs(v, qs, bs)
    elif isinstance(x, list):
        for v in x:
            walk_refs(v, qs, bs)

def anzahl(b):
    n = 0
    for k in b['bloecke']:
        n += len(k.get('karten', [])) + len(k.get('zeilen', [])) + len(k.get('schritte', [])) + len(k.get('punkte', [])) + len(k.get('serien', [])) + len(k.get('posten', []))  # posten = Katalog (29.11.)
    return n

def baue(F, thema, alle_themen):
    T = json.load(open(os.path.join(F, 'themen', thema + '.json')))
    norm, fehlt = normalisiere(F, thema)
    if fehlt:
        raise SystemExit('%s: %d Texte gingen verloren, z. B. %s' % (thema, len(fehlt), fehlt[:3]))
    wusstest_aufbereiten(norm)  # jede Wusstest-du-Karte: Überschrift + ganzer Text + Quelle (29.11.)
    out = os.path.join(F, thema)
    if os.path.isdir(out):
        shutil.rmtree(out)
    os.makedirs(os.path.join(out, 'daten'))
    lokal = os.path.join(F, 'bilder-lokal')
    # Bilder: lokale Datei bevorzugen, sonst Commons-Vorschau
    for bid, b in norm['bilder'].items():
        for ext in ('jpg', 'png', 'webp'):
            p = os.path.join(lokal, thema, bid + '.' + ext)
            if os.path.isfile(p):
                os.makedirs(os.path.join(out, 'bilder'), exist_ok=True)
                shutil.copy(p, os.path.join(out, 'bilder', bid + '.' + ext))
                b['src'] = 'bilder/' + bid + '.' + ext
                b.pop('alt_src', None)
    dateien = []
    bereiche_meta = []
    gesamt = 0
    for b in norm['bereiche']:
        qs, bs = set(), set()
        walk_refs(b, qs, bs)
        if any(k['typ'] == 'quellen' for k in b['bloecke']):
            qs = set(range(len(norm['quellen'])))
        d = dict(b)
        d['q'] = {str(i): norm['quellen'][i] for i in sorted(qs)}
        d['bilder'] = {i: norm['bilder'][i] for i in sorted(bs) if i in norm['bilder']}
        pfad = 'daten/%s.json' % b['id']
        open(os.path.join(out, pfad), 'w').write(json.dumps(d, ensure_ascii=False, separators=(',', ':')))
        dateien.append(pfad)
        n = anzahl(b)
        if b['id'] != 'quellen':
            gesamt += n
        bereiche_meta.append({'id': b['id'], 'titel': b['titel'], 'kurz': b['kurz'], 'symbol': b['symbol'], 'anzahl': n})
    kacheln = norm.get('kacheln') or [{'titel': m['titel'], 'kurz': m['kurz'], 'symbol': m['symbol'], 'ziel': m['id'],
                                       'anzahl': m['anzahl'] if m['id'] != 'quellen' else len(norm['quellen'])} for m in bereiche_meta]
    geschwister = []
    for t in alle_themen:
        if frozenset((thema, t)) in KEINE_GESCHWISTER:
            continue   # eigenständige Seiten ohne gegenseitigen Verweis
        tt = json.load(open(os.path.join(F, 'themen', t + '.json')))
        geschwister.append({'id': t, 'titel': tt['kurzname'], 'url': KURZ.get(t, '../%s/' % t), 'icon': KURZ.get(t, '../%s/' % t) + 'icon-192.png'})
    start = {'id': thema, 'titel': norm['titel'], 'untertitel': norm['untertitel'], 'stand': norm['stand'], 'hinweis': norm['hinweis'],
             'anzahl': gesamt, 'bereiche': bereiche_meta, 'kacheln': kacheln, 'wusstest': norm['wusstest'], 'geschwister': geschwister,
             'kachelfarben': T['kachelfarben'], 'genrefarben': T.get('genrefarben'), 'genresymbole': T.get('genresymbole'),
             'symbole': T.get('symbole'), 'strip': norm.get('strip'), 'vorschlaege': T.get('vorschlaege', []), 'anzahl_wort': T.get('anzahl_wort'), 'ueber': T.get('ueber', []), 'version': ''}
    # CSS
    vars_ = ''.join('--%s:%s;' % (k, v) for k, v in T['farben'].items())
    css = ':root{%scolor-scheme:%s}\n' % (vars_, T['color_scheme']) + open(os.path.join(F, 'kern', 'kern.css')).read() + '\n' + T.get('extra_css', '') + '\n'
    open(os.path.join(out, 'stil.css'), 'w').write(css)
    # app.js = kaufen.js (Kauf-Knopf, eigenständig) + kern.js – eine Datei, eine Anfrage
    open(os.path.join(out, 'app.js'), 'w').write(open(os.path.join(F, 'kern', 'kaufen.js')).read() + '\n' + open(os.path.join(F, 'kern', 'kern.js')).read())
    extra = []  # eigene Dateien des Themas (z. B. freie Schrift + Lizenz)
    for ziel, quelle in sorted(T.get('dateien', {}).items()):
        os.makedirs(os.path.dirname(os.path.join(out, ziel)) or out, exist_ok=True)
        shutil.copy(os.path.join(F, 'themen', quelle), os.path.join(out, ziel))
        extra.append(ziel)
    shutil.copy(os.path.join(F, 'themen', thema + '-icon.svg'), os.path.join(out, 'icon.svg'))
    subprocess.run(['node', os.path.join(HIER, 'icons.js'), os.path.join(F, 'themen', thema + '-icon.svg'), out], check=True)
    for n in (180, 192, 512):  # auf 256 Farben verkleinern (ImageMagick), Fehler egal
        p = os.path.join(out, 'icon-%d.png' % n)
        subprocess.run(['convert', p, '-strip', '-colors', '256', 'PNG8:' + p], check=False)
    manifest = {'name': T['name'], 'short_name': T['kurzname'], 'description': T['beschreibung'], 'lang': 'de', 'start_url': './', 'scope': './',
                'display': 'standalone', 'background_color': T['hintergrund'], 'theme_color': T['theme_color'],
                'icons': [{'src': 'icon-192.png', 'sizes': '192x192', 'type': 'image/png'},
                          {'src': 'icon-512.png', 'sizes': '512x512', 'type': 'image/png'},
                          {'src': 'icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'}]}
    open(os.path.join(out, 'manifest.webmanifest'), 'w').write(json.dumps(manifest, ensure_ascii=False, indent=1))
    hero = open(os.path.join(F, 'themen', thema + '-buehne.svg')).read()
    def seite(version):
        start['version'] = version
        sj = json.dumps(start, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
        hat_bilder = bool(norm['bilder'])
        sb = 'default' if T['color_scheme'] == 'light' else 'black-translucent'
        S = lambda d: '<svg class="sym" viewBox="0 0 24 24" aria-hidden="true">%s</svg>' % d
        return ('<!doctype html>\n<html lang="de">\n<head>\n<meta charset="utf-8">\n'
                '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
                '<title>%s</title>\n<meta name="description" content="%s">\n<meta name="theme-color" content="%s">\n'
                '<meta name="color-scheme" content="%s">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n'
                '<meta name="apple-mobile-web-app-title" content="%s">\n<meta name="apple-mobile-web-app-status-bar-style" content="%s">\n'
                '<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="icon.svg" type="image/svg+xml">\n<link rel="apple-touch-icon" href="icon-180.png">\n'
                '%s%s<link rel="stylesheet" href="stil.css?v=%s">\n</head>\n<body>\n'
                '<header class="kopf"><button class="knopf-rund" id="zurueck" hidden aria-label="Zurück">%s</button>'
                '<div class="kopf-titel" id="kopf-titel">%s</div></header>\n'
                '<main id="ansicht" tabindex="-1"><noscript><p>Diese Fanseite braucht JavaScript.</p></noscript></main>\n'
                '<nav class="leiste" aria-label="Hauptmenü"><a href="#/start" data-nav="start">%sStart</a><a href="#/suche" data-nav="suche">%sSuche</a>'
                '<a href="#/merken" data-nav="merken">%sGemerkt<span class="zaehler" id="merk-zahl"></span></a></nav>\n'
                '<div class="toast" id="toast" role="status"></div>\n<template id="hero">%s</template>\n'
                '<script type="application/json" id="start">%s</script>\n<script src="app.js?v=%s" defer></script>\n</body>\n</html>\n') % (
            html.escape(T['name']), html.escape(T['beschreibung']), T['theme_color'], T['color_scheme'], html.escape(T['kurzname']), sb,
            '<link rel="preconnect" href="https://upload.wikimedia.org">\n<link rel="preconnect" href="https://thumb.wikimedia.org">\n' if hat_bilder else '',
            ''.join('<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>\n' % html.escape(v) for v in T.get('vorladen', [])), version,
            S('<path d="M15 5l-7 7 7 7"/>'), html.escape(norm['titel']),
            S('<path d="M3 11l9-7 9 7"/><path d="M5 9.8V20h14V9.8"/><path d="M10 20v-5h4v5"/>'),
            S('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>'),
            S('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),
            hero, sj, version)
    # Version = Prüfsumme über alle Inhalte (ändert sich bei jeder Änderung)
    h = hashlib.sha256()
    for p in sorted(dateien) + ['stil.css', 'app.js', 'manifest.webmanifest', 'icon.svg'] + extra:
        h.update(open(os.path.join(out, p), 'rb').read())
    h.update(seite('x').encode())
    version = '%s-%s' % (KERN_VERSION, h.hexdigest()[:8])
    open(os.path.join(out, 'index.html'), 'w').write(seite(version))
    alle = ['./', 'index.html', 'stil.css?v=' + version, 'app.js?v=' + version, 'manifest.webmanifest', 'icon.svg',
            'icon-180.png', 'icon-192.png', 'icon-512.png'] + sorted(dateien) + [e for e in extra if not e.endswith('.txt')]
    if os.path.isdir(os.path.join(out, 'bilder')):
        alle += ['bilder/' + n for n in sorted(os.listdir(os.path.join(out, 'bilder')))]
    sw = open(os.path.join(F, 'kern', 'sw-vorlage.js')).read()
    sw = sw.replace('__VERSION__', version).replace('__ID__', 'fanseite-' + thema).replace('__DATEIEN__', json.dumps(alle, ensure_ascii=False))
    open(os.path.join(out, 'sw.js'), 'w').write(sw)
    groesse = sum(os.path.getsize(os.path.join(dp, f)) for dp, _, fs in os.walk(out) for f in fs)
    print('%s: Fassung %s, %d Bereiche, %d Einträge, %d Quellen, %d Fotos, %d KB' % (
        thema, version, len(bereiche_meta), gesamt, len(norm['quellen']), len(norm['bilder']), groesse // 1024))
    return version

if __name__ == '__main__':
    F = os.path.abspath(sys.argv[1])
    alle = sorted(f[:-5] for f in os.listdir(os.path.join(F, 'themen')) if f.endswith('.json'))
    reihe = ['garfield', 'alf', 'achtziger', 'bimbambino', 'bohlen', 'alphaville']
    alle = [t for t in reihe if t in alle] + [t for t in alle if t not in reihe]
    for t in (sys.argv[2:] or alle):
        baue(F, t, alle)
