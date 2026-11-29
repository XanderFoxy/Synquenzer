# Baut den Kauf-Knopf (kern/kaufen.js) in kern.js, kern.css und baue.py ein. Idempotent.
import os, sys
F = os.path.abspath(sys.argv[1])
def ers(p, alt, neu, merk):
    s = open(p).read()
    if merk in s: return print('schon drin:', p, merk[:40])
    assert alt in s, (p, alt[:60]); open(p, 'w').write(s.replace(alt, neu, 1)); print('ok:', p, merk[:40])
k = os.path.join(F, 'kern', 'kern.js')
ers(k, "    var L = [], q = encodeURIComponent(e.s || [e.i, e.t].filter(Boolean).join(' ')), lk = e.lk || '';\n    if (lk.indexOf('k') >= 0 && su.k) L.push([su.kt || 'Kaufen & hören', su.k + q, 'tasche']);\n",
    "    var L = [], q = encodeURIComponent(e.s || [e.i, e.t].filter(Boolean).join(' ')), lk = e.lk || '', kauf = '';\n"
    "    // Kauf-Knopf (kaufen.js): sucht die Kaufseite im Store und öffnet sie direkt; ohne kaufen.js bleibt der Suchlink\n"
    "    if (lk.indexOf('k') >= 0 && su.k) {\n"
    "      if (window.FsKaufen) kauf = window.FsKaufen.knopfHtml({ t: e.t, i: e.i, s: e.s, al: e.al, j: e.j, album: ALBUM_ART.test(e.a || '') }, sym('tasche'));\n"
    "      else L.push([su.kt || 'Im Store kaufen', su.k + q, 'tasche']);\n    }\n", 'kauf = window.FsKaufen.knopfHtml')
ers(k, "    if (L.length) h += '<div class=\"links kz-links\">' + L.map(function (x) {",
    "    if (L.length || kauf) h += '<div class=\"links kz-links\">' + kauf + L.map(function (x) {", "if (L.length || kauf)")
ers(k, "  var KAT = {}, KAT_SCHRITT = 40;\n",
    "  var KAT = {}, KAT_SCHRITT = 40;\n  // Album-Einträge (Kaufseite des ganzen Albums); „Albumtitel“ = Lied auf einem Album\n"
    "  var ALBUM_ART = /^(Studio|Remix|Live|Solo|Video)?album(?![a-zäöü])|^(Kompilation|Box|Soundtrack|EP\\b|Remix-\\/Kompilationsalbum)/i;\n", 'var ALBUM_ART')
ers(k, "    if (offen && !m) li.insertAdjacentHTML('beforeend', katDetail(st, e));\n",
    "    if (offen && !m) { li.insertAdjacentHTML('beforeend', katDetail(st, e)); if (window.FsKaufen) window.FsKaufen.vorbereiten(li); }\n", 'window.FsKaufen.vorbereiten(li)')
ers(k, "    var act = b.dataset.act;\n    if (/^k(z|f|sort",
    "    var act = b.dataset.act;\n    if (act === 'kauf') { if (window.FsKaufen) window.FsKaufen.klick(b, e); return; }\n    if (/^k(z|f|sort", "act === 'kauf'")
c = os.path.join(F, 'kern', 'kern.css')
ers(c, ".kz-links a{flex:1 1 auto;justify-content:center}\n",
    ".kz-links a{flex:1 1 auto;justify-content:center}\n"
    "/* Kauf-Knopf (kaufen.js): zweizeilig, Hauptknopf der Zeile */\n"
    ".kz-links a.kauf{flex:1 1 100%;min-height:52px;border-radius:16px;padding:6px 16px;background:var(--akzent-stark);color:var(--akzent-stark-text);justify-content:flex-start}\n"
    ".kauf .sym{width:22px;height:22px}\n.kauf-txt{display:flex;flex-direction:column;min-width:0;line-height:1.2}\n"
    ".kauf-t{font-weight:800}\n.kauf-i{font-size:12.5px;font-weight:600;opacity:.88;white-space:normal}\n"
    ".kauf[data-kz=\"sucht\"] .sym{animation:kauf-puls 1s ease-in-out infinite alternate}\n"
    ".kauf[data-kz=\"leer\"],.kauf[data-kz=\"offline\"]{background:var(--flaeche2);color:var(--akzent-stark)}\n"
    "@keyframes kauf-puls{from{opacity:.45;transform:scale(.9)}to{opacity:1;transform:none}}\n"
    "@media (prefers-reduced-motion:reduce){.kauf[data-kz=\"sucht\"] .sym{animation:none}}\n", '.kz-links a.kauf')
b = os.path.join(F, 'bau-werkzeug', 'baue.py')
ers(b, "    shutil.copy(os.path.join(F, 'kern', 'kern.js'), os.path.join(out, 'app.js'))\n",
    "    # app.js = kaufen.js (Kauf-Knopf, eigenständig) + kern.js – eine Datei, eine Anfrage\n"
    "    open(os.path.join(out, 'app.js'), 'w').write(open(os.path.join(F, 'kern', 'kaufen.js')).read() + '\\n' + open(os.path.join(F, 'kern', 'kern.js')).read())\n", "kaufen.js (Kauf-Knopf")
m = os.path.join(F, 'bau-werkzeug', 'musik_hilfe.py')
ers(m, "'kt': 'Original kaufen & hören',", "'kt': 'Im Store kaufen',", "'kt': 'Im Store kaufen'")
