#!/usr/bin/env python3
"""Schritt B zusammenbauen (idempotent, immer vom Schnappschuss bau-app/vorher/ aus):
app.js (patch-b-app.py), stil.css (+ stil-b.css), motive.js (+ buch, rechner), index.html (+ Fuß), sw.js (VERSION)."""
import os, runpy
B = os.path.dirname(os.path.abspath(__file__)); V = os.path.join(B, 'vorher'); A = os.path.join(B, '..', 'app')
VERSION = 'ude-2'
def lies(p): return open(p, encoding='utf-8').read()
def schreib(p, s): open(p, 'w', encoding='utf-8').write(s)
def ers(s, alt, neu):
    assert s.count(alt) == 1, alt[:70]
    return s.replace(alt, neu)
runpy.run_path(os.path.join(B, 'patch-b-app.py'), run_name='__main__')
schreib(os.path.join(A, 'stil.css'), lies(os.path.join(V, 'stil.css')).rstrip('\n') + '\n' + lies(os.path.join(B, 'stil-b.css')))
m = lies(os.path.join(V, 'motive.js'))
m = ers(m, "    pfeil: S('M8 44c10-24 28-30 46-28M44 8l10 8-8 10')", """    pfeil: S('M8 44c10-24 28-30 46-28M44 8l10 8-8 10'),
    buch: F('M14 10h32a3 3 0 0 1 3 3v37H18a4 4 0 0 0-4 4z') + S('M14 54V14a4 4 0 0 1 4-4h31v40H18a4 4 0 0 0 0 8h31') + S('M24 20h17M24 27h12'),
    rechner: F('M17 8h30v48H17z') + S('M19 7h26a3 3 0 0 1 3 3v44a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3z') + S('M22 14h20v10H22z') + S('M23 33h3M31 33h3M39 33h2M23 41h3M31 41h3M39 41h2M23 49h3M31 49h3M39 49h2')""")
schreib(os.path.join(A, 'motive.js'), m)
i = lies(os.path.join(V, 'index.html'))
i = ers(i, '<noscript>', '''<footer class="appfuss">
  <a class="spende" href="https://paypal.me/XanderFox" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h13v4a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H16.5M8 3.5c-.8 1 .8 2 0 3.2M12 3.5c-.8 1 .8 2 0 3.2"/></svg><span>Hat dir ein Kniff Geld gespart? Gib einen Kaffee aus.</span></a>
</footer>
<noscript>''')
schreib(os.path.join(A, 'index.html'), i)
w = lies(os.path.join(V, 'sw.js'))
w = ers(w, "var VERSION = 'ude-1';", "var VERSION = '" + VERSION + "';")
schreib(os.path.join(A, 'sw.js'), w)
print('Schritt B gebaut, SW', VERSION)
