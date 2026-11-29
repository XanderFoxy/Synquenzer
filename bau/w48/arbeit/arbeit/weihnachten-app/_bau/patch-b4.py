# Schritt B: Noten-Schutzhinweis klarer formulieren (03-lieder.js)
import re
p='_bau/b-teile/03-lieder.js'; s=open(p, encoding='utf-8').read()
alt = "(g.noten.frei ? '<span class=\"pille belegt\">gemeinfrei</span> ' : '<span class=\"pille umstritten\">geschützt</span> ') + esc(g.noten.hinweis || '')"
neu = "(g.noten.frei ? '<span class=\"pille belegt\">gemeinfrei</span> ' + esc(g.noten.hinweis || '') : esc(notenSchutz(g.noten.hinweis)))"
if 'function notenSchutz' not in s:
    assert alt in s, 'alt fehlt'
    s = s.replace(alt, neu)
    a = "  function notenName(datei) {"
    s = s.replace(a, """  function notenSchutz(h) {
    h = String(h || '').trim();
    if (!h || /^Geschützt\\.?$/.test(h)) return 'Noten und Text sind noch urheberrechtlich geschützt – deshalb gibt es hier keine Notendatei.';
    return h.replace(/^Geschützt/, 'Noch urheberrechtlich geschützt');
  }
""" + a, 1)
    open(p, 'w', encoding='utf-8').write(s)
print('ok')
