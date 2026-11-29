# Setzt den Katalog-Baustein in kern/kern.js ein (einmalig; erkennt, ob er schon drin ist).
import os, sys
F = os.path.dirname(os.path.abspath(__file__))
p = os.path.join(F, 'kern', 'kern.js')
js = open(p).read()
if 'function katHtml' in js:
    print('Katalog schon drin'); sys.exit(0)
bau = open(os.path.join(F, '_baustein-katalog.js')).read()

def ersetze(alt, neu, n=1):
    global js
    if js.count(alt) != n:
        raise SystemExit('Stelle nicht eindeutig (%d×): %r' % (js.count(alt), alt[:80]))
    js = js.replace(alt, neu)

# 1) Baustein vor der Liste einsetzen
ersetze('  // ---------- Liste: viele kurze Eintraege mit Suche und Filter ----------\n',
        bau + '  // ---------- Liste: viele kurze Eintraege mit Suche und Filter ----------\n')
# 2) Blocktyp
ersetze("      case 'liste':\n        return listeHtml(b);\n",
        "      case 'liste':\n        return listeHtml(b);\n      case 'katalog':\n        return katHtml(b);\n")
# 3) Start nach dem Einfügen
ersetze("    if ($('.serie')) {\n      sf = {",
        "    katInit(r);\n    if ($('.serie')) {\n      sf = {")
# 4) Ansprung (Suche, Gemerkt): Eintrag ggf. erst einblenden und aufklappen
ersetze("    var el = document.getElementById('a-' + anker);\n    if (!el) return;\n",
        "    var el = document.getElementById('a-' + anker);\n    if (!el) el = katZeige(anker);\n    if (!el) return;\n"
        "    if (el.parentNode && el.parentNode.classList && el.parentNode.classList.contains('kat-liste')) katAuf(el, true);\n")
# 5) Suchindex
ersetze("          else if (k.eintraege) k.eintraege.forEach(function (e) {",
        "          else if (k.typ === 'katalog') k.posten.forEach(function (e) {\n"
        "            eintrag(L, b, e.id, e.t + (e.i ? ' – ' + e.i : ''), [k.titel || tt, e.j, e.a, e.al, e.ot].concat((e.d || []).map(function (z) { return z[0] + ': ' + (Array.isArray(z[1]) ? z[1].join(', ') : z[1]); })).filter(Boolean).join(' · '));\n"
        "          });\n"
        "          else if (k.eintraege) k.eintraege.forEach(function (e) {")
# 6) Bedienung
ersetze("    var act = b.dataset.act;\n    if (act === 'auf') {",
        "    var act = b.dataset.act;\n    if (/^k(z|f|sort|mehr|reset|ortweg|ort|zoom|ansicht)$/.test(act)) { katKlick(b, act); return; }\n    if (act === 'auf') {")
ersetze("    else if (t.dataset.act === 'lsuche') listeFiltern(t.closest('[data-liste]'));\n",
        "    else if (t.dataset.act === 'lsuche') listeFiltern(t.closest('[data-liste]'));\n"
        "    else if (t.dataset.act === 'ksuche') {\n"
        "      var kel = t.closest('[data-kat]'), kst = kel && KAT[kel.dataset.kat];\n"
        "      if (kst) { clearTimeout(kst.timer); kst.timer = setTimeout(function () { kst.q = norm(t.value).split(/\\s+/).filter(Boolean); katRender(kel, true); }, 120); }\n"
        "    }\n")
# 7) Symbole (allgemein, für Kataloge)
ersetze("    warnung: '<path d=\"M12 3.5L2.5 20h19z\"/><path d=\"M12 10v4.5M12 17.3v.1\"/>'\n  };",
        "    warnung: '<path d=\"M12 3.5L2.5 20h19z\"/><path d=\"M12 10v4.5M12 17.3v.1\"/>',\n"
        "    liste: '<path d=\"M9 6h11M9 12h11M9 18h11\"/><circle cx=\"4.5\" cy=\"6\" r=\"1.2\"/><circle cx=\"4.5\" cy=\"12\" r=\"1.2\"/><circle cx=\"4.5\" cy=\"18\" r=\"1.2\"/>',\n"
        "    karte: '<path d=\"M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z\"/><path d=\"M9 4v13.5M15 6.5V20\"/>',\n"
        "    tasche: '<path d=\"M5 8h14l-1.2 12H6.2z\"/><path d=\"M9 10V7a3 3 0 0 1 6 0v3\"/>',\n"
        "    notiz: '<path d=\"M6 3h9l4 4v14H6z\"/><path d=\"M15 3v4h4M9 11h7M9 14.5h7M9 18h4\"/>',\n"
        "    note: '<path d=\"M9 18V5l11-2v13\"/><circle cx=\"6.5\" cy=\"18\" r=\"2.5\"/><circle cx=\"17.5\" cy=\"16\" r=\"2.5\"/>',\n"
        "    mikro: '<rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7\"/>'\n  };")
open(p, 'w').write(js)
print('Katalog eingesetzt:', len(js), 'Zeichen')
