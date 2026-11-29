#!/usr/bin/env python3
"""Baut den Klaviernoten-Einstieg in _bau/b-teile/03-lieder.js und 06-suche.js ein.
Läuft beliebig oft: ist der Einbau schon drin, wird nur die Verweis-Tabelle (aus verweise.json) erneuert."""
import json, os, re
HIER = os.path.dirname(os.path.abspath(__file__)); APP = os.path.dirname(os.path.dirname(HIER))
p = os.path.join(APP, '_bau/b-teile/03-lieder.js'); s = open(p, encoding='utf-8').read()
verweis = json.load(open(os.path.join(HIER, 'verweise.json'), encoding='utf-8'))
TABELLE = json.dumps(verweis, ensure_ascii=False, separators=(',', ':'))
BLOCK = open(os.path.join(HIER, 'einbau-block.js'), encoding='utf-8').read().replace('__TABELLE__', TABELLE)

def ersetze(s, alt, neu):
    assert alt in s, 'Stelle nicht gefunden: ' + alt[:70]
    return s.replace(alt, neu, 1)

if 'var KLAVIER =' not in s:
    a = "  function notenName(datei) { return String(datei).split('/').pop(); }\n"
    s = ersetze(s, a, a + BLOCK)
    s = ersetze(s, "    var seg = rest[0] === 'alle' ? 'alle' : 'geschichten';\n",
                "    var seg = rest[0] === 'alle' ? 'alle' : rest[0] === 'noten' ? 'noten' : 'geschichten';\n")
    a = "    $$('#v-lieder .segmente a').forEach(function (a) { var an = a.dataset.seg === seg; a.classList.toggle('aktiv', an); a.setAttribute('aria-selected', an); });\n"
    s = ersetze(s, a, a + "    if (seg === 'noten') { var nsub = $('#lieder-sub'); if (nsub) nsub.textContent = 'Klaviernoten: frei zum Spielen und die Originale'; return klaviernoten(ziel, rest.slice(1)); }\n")
    a = "          : '<p class=\"hinweis-klein\">Die große Liederliste wird gerade zusammengestellt.</p>');\n"
    s = ersetze(s, a, "          : '<p class=\"hinweis-klein\">Die große Liederliste wird gerade zusammengestellt.</p>') +\n"
                "        '<a class=\"karte-knopf breit\" href=\"#lieder/noten\"><span class=\"kk-symbol\">' + ico('i-lied') + '</span><span class=\"kk-text\"><strong>Klaviernoten</strong><span>Freie Lieder zum Mitspielen · Originale der Klassiker</span></span>' + ico('i-pfeil', 'kk-pfeil') + '</a>';\n")
    s = ersetze(s, "      noten + kaufKnoepfe(g) +\n", "      noten + klavierKnopf(a.id) + kaufKnoepfe(g) +\n")
    s = ersetze(s, "      kaufKnoepfe(g) + fakten(g) +\n", "      kaufKnoepfe(g) + fakten(g) + klavierKnopf(g.id) +\n")
    print('03-lieder.js: Klaviernoten eingebaut')
else:
    s = re.sub(r'  var KLAVIER = \{.*?\};\n', lambda m: '  var KLAVIER = ' + TABELLE + ';\n', s, count=1)
    print('03-lieder.js: Verweise erneuert')
open(p, 'w', encoding='utf-8').write(s)

p = os.path.join(APP, '_bau/b-teile/06-suche.js'); s = open(p, encoding='utf-8').read()
if 'WZN' not in s:
    s = ersetze(s, "    stoppe: function () { stoppeMelodie(); ", "    stoppe: function () { if (window.WZN) window.WZN.stoppe(); stoppeMelodie(); ")
    open(p, 'w', encoding='utf-8').write(s); print('06-suche.js: Stopp für Klaviernoten eingebaut')
