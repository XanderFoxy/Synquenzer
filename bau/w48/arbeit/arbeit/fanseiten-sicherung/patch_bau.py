# Baukasten-Erweiterung: (1) normalisiere.py: Adapter darf bewusst weggelassene Bau-Notizen benennen (auslassen(pfad, text)).
# (2) baue.py: Thema darf eigene Dateien mitbringen ("dateien": {ziel: quelle in themen/}) und einen Vorlade-Link ("vorladen");
#     Reihenfolge der Geschwister um bimbambino ergänzt.
# Aufruf: python3 -I patch_bau.py <fanseiten-ordner>
import sys, os
F = sys.argv[1]

def patch(p, paare, marke):
    s = open(p).read()
    if marke in s:
        print(p, 'schon gepatcht'); return
    for alt, neu in paare:
        assert s.count(alt) == 1, (p, alt[:60], s.count(alt))
        s = s.replace(alt, neu)
    open(p, 'w').write(s)
    print(p, 'gepatcht')

patch(os.path.join(F, 'bau-werkzeug', 'normalisiere.py'), [
    ("""    S = mod.baue(roh, info)""", """    S = mod.baue(roh, info)
    auslassen = getattr(mod, 'auslassen', None)  # bewusst nicht gezeigte Bau-Notizen (z. B. interne Hinweise)"""),
    ("""        if t.startswith('http') or pfad.startswith('/meta/') or pfad.endswith('/passt_zu') or len(t) < 3:
            continue""", """        if t.startswith('http') or pfad.startswith('/meta/') or pfad.endswith('/passt_zu') or len(t) < 3:
            continue
        if auslassen and auslassen(pfad, t):
            continue"""),
], 'auslassen')

patch(os.path.join(F, 'bau-werkzeug', 'baue.py'), [
    ("""    reihe = ['garfield', 'alf', 'achtziger']""", """    reihe = ['garfield', 'alf', 'achtziger', 'bimbambino']"""),
    ("""    shutil.copy(os.path.join(F, 'kern', 'kern.js'), os.path.join(out, 'app.js'))""",
     """    shutil.copy(os.path.join(F, 'kern', 'kern.js'), os.path.join(out, 'app.js'))
    extra = []  # eigene Dateien des Themas (z. B. freie Schrift + Lizenz)
    for ziel, quelle in sorted(T.get('dateien', {}).items()):
        os.makedirs(os.path.dirname(os.path.join(out, ziel)) or out, exist_ok=True)
        shutil.copy(os.path.join(F, 'themen', quelle), os.path.join(out, ziel))
        extra.append(ziel)"""),
    ("""                '%s<link rel="stylesheet" href="stil.css?v=%s">\\n</head>\\n<body>\\n'""",
     """                '%s%s<link rel="stylesheet" href="stil.css?v=%s">\\n</head>\\n<body>\\n'"""),
    ("""            '<link rel="preconnect" href="https://upload.wikimedia.org">\\n' if hat_bilder else '', version,""",
     """            '<link rel="preconnect" href="https://upload.wikimedia.org">\\n' if hat_bilder else '',
            ''.join('<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>\\n' % html.escape(v) for v in T.get('vorladen', [])), version,"""),
    ("""    for p in sorted(dateien) + ['stil.css', 'app.js', 'manifest.webmanifest', 'icon.svg']:""",
     """    for p in sorted(dateien) + ['stil.css', 'app.js', 'manifest.webmanifest', 'icon.svg'] + extra:"""),
    ("""            'icon-180.png', 'icon-192.png', 'icon-512.png'] + sorted(dateien)""",
     """            'icon-180.png', 'icon-192.png', 'icon-512.png'] + sorted(dateien) + [e for e in extra if not e.endswith('.txt')]"""),
], "T.get('dateien'")
