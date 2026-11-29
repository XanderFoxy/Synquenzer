# Patch 1: Kranz-Mitte, Türtexte, Tabs quer, Bild-Ersatz offline
import os
APP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def ersetze(datei, paare):
    p = os.path.join(APP, datei); s = open(p, encoding='utf-8').read()
    for a, b in paare:
        if a not in s:
            if b in s: continue
            raise SystemExit('nicht gefunden in ' + datei + ': ' + a[:70])
        s = s.replace(a, b)
    open(p, 'w', encoding='utf-8').write(s)

ersetze('app.js', [
    ("      var rot = aus + (R() - 0.5) * 120;\n",
     "      var rot = u < -0.55 ? aus + 180 + (R() - 0.5) * 90 : aus + (R() - 0.5) * 120;\n"),
    ("'<radialGradient id=\"schatten\"><stop offset=\"0\" stop-color=\"#000\" stop-opacity=\".6\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\"0\"/></radialGradient>'",
     "'<radialGradient id=\"schatten\"><stop offset=\"0\" stop-color=\"#000\" stop-opacity=\".12\"/><stop offset=\".5\" stop-color=\"#000\" stop-opacity=\".22\"/><stop offset=\".72\" stop-color=\"#000\" stop-opacity=\".5\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\"0\"/></radialGradient>' +\n      '<radialGradient id=\"tisch\" cy=\".4\"><stop offset=\"0\" stop-color=\"#ffcf7a\" stop-opacity=\".16\"/><stop offset=\"1\" stop-color=\"#ffcf7a\" stop-opacity=\"0\"/></radialGradient>'"),
    ("    var grund = '<ellipse cx=\"300\" cy=\"356\" rx=\"290\" ry=\"104\" fill=\"url(#schatten)\"/>' +",
     "    var grund = '<ellipse cx=\"300\" cy=\"356\" rx=\"290\" ry=\"104\" fill=\"url(#schatten)\"/>' + (L.kerzen ? '<ellipse cx=\"300\" cy=\"318\" rx=\"150\" ry=\"50\" fill=\"url(#tisch)\"/>' : '') +"),
    ("    $$('[data-noten]', ziel).forEach(function (k) { k.addEventListener('click', function () { spieleMelodie(k); }); });",
     "    $$('[data-noten]', ziel).forEach(function (k) { k.addEventListener('click', function () { spieleMelodie(k); }); });\n"
     "    $$('.bilder img', ziel).forEach(function (im) {\n"
     "      im.addEventListener('error', function () { var a = im.parentNode, d = document.createElement('div'); d.className = 'bild-fehlt'; d.textContent = 'Bild nur mit Internet'; a.parentNode.replaceChild(d, a); });\n"
     "    });"),
])
ersetze('style.css', [
    (".tuer-innen .ti-titel { font-size: 12px; line-height: 1.2; font-weight: 700; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }",
     ".tuer-innen .ti-titel { font-size: 11.5px; line-height: 1.2; font-weight: 700; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; -webkit-hyphens: auto; hyphens: auto; overflow-wrap: anywhere; max-width: 100%; }"),
    (".tuer-innen { display: grid; place-items: center; align-content: center; gap: 4px; padding: 8px 8px 8px 24%;",
     ".tuer-innen { display: grid; place-items: center; align-content: center; gap: 4px; padding: 6px 5px 6px 27%;"),
    ("  .tabs a { min-height: 46px; grid-auto-flow: column; gap: 6px; font-size: 12.5px; }",
     "  .tabs a { min-height: 46px; display: flex; justify-content: center; align-items: center; gap: 7px; font-size: 12.5px; }\n  .tabs a.aktiv::after { bottom: 1px; left: calc(50% - 2.5px); }\n  .kranz-info .karte-knopf { min-height: 52px; }\n  .kranz-info { padding-bottom: 6px; }"),
    (".melodie { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }",
     ".melodie { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }\n.bild-fehlt { aspect-ratio: 4/3; border-radius: 12px; display: grid; place-items: center; font-size: 12.5px; color: var(--text-leise); background: rgba(255,255,255,.05); border: 1px dashed var(--karte-rand); }"),
])
print('patch1 ok')
