# Baustein B3d: Suche schneller (788 Gerichte): Sortierung ohne localeCompare, Rest-Zeilen erst beim Einfügen bauen, Untertitel zwischenspeichern
import os, sys
W = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
p = os.path.join(W, 'app.js'); s = open(p, encoding='utf-8').read()
if 'land.idx' in s: print('schon gepatcht'); sys.exit(0)
def rep(a, b):
    global s
    assert s.count(a) == 1, a[:80]; s = s.replace(a, b)
rep("""    for (const l of d.laender) {
      l.lf = falten(l.l); S.byIso[l.i] = l;""", """    d.laender.forEach((l, i) => { l.idx = i; });   // Länder kommen schon alphabetisch – die Suche sortiert danach ohne localeCompare
    for (const l of d.laender) {
      l.lf = falten(l.l); S.byIso[l.i] = l;""")
rep("""  function zeile(g, zusatz = '', kl = 'merk-zeile', beinote = '') {
    const [t, u] = teile(g.n);
    const unter = [g.land.l, u || (falten(g.o) !== falten(t) ? g.o : ''), beinote ? `auch „${beinote}“` : ''].filter(Boolean).join(' · ');""",
"""  function zeile(g, zusatz = '', kl = 'merk-zeile', beinote = '') {
    const [t, u] = teile(g.n);
    if (g.ou == null) g.ou = u || (falten(g.o) !== falten(t) ? g.o : '');   // einmal rechnen, nicht bei jedem Tastendruck
    const unter = [g.land.l, g.ou, beinote ? `auch „${beinote}“` : ''].filter(Boolean).join(' · ');""")
rep("""    drin.sort((a, b) => b[0] - a[0] || a[1].land.lf.localeCompare(b[1].land.lf) || a[1].nr - b[1].nr);
    // Traf nur""", """    drin.sort((a, b) => b[0] - a[0] || a[1].land.idx - b[1].land.idx || a[1].nr - b[1].nr);
    // Traf nur""")
rep("""    if (drin.length) { h += `<ul class="zeilen">${drin.slice(0, 24).map(z).join('')}</ul>`; S.suchRest = drin.slice(24, 120).map(z); }""",
"""    if (drin.length) { h += `<ul class="zeilen">${drin.slice(0, 24).map(z).join('')}</ul>`; S.suchRest = drin.slice(24, 120); S.suchZeile = z; }""")
rep("""      ul.insertAdjacentHTML('beforeend', S.suchRest.splice(0, 24).join(''));""",
"""      ul.insertAdjacentHTML('beforeend', S.suchRest.splice(0, 24).map(S.suchZeile).join(''));""")
open(p, 'w', encoding='utf-8').write(s); print('B3d ok')
