# Baustein B4: index.html Fassung 7
import os
W = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
p = os.path.join(W, 'index.html'); s = open(p, encoding='utf-8').read()
if 'i-herz' in s: print('schon gepatcht'); raise SystemExit
def rep(a, b):
    global s
    assert s.count(a) == 1, a[:80]; s = s.replace(a, b)
rep('''  <symbol id="i-welt" viewBox="0 0 24 24">''', '''  <symbol id="i-herz" viewBox="0 0 24 24"><path d="M12 20.2c-.5 0-7.6-4.5-8.8-9.3-.8-3.2 1.2-6.2 4.3-6.2 2 0 3.5 1.1 4.5 2.7 1-1.6 2.5-2.7 4.5-2.7 3.1 0 5.1 3 4.3 6.2-1.2 4.8-8.3 9.3-8.8 9.3z"/></symbol>
  <symbol id="i-plakette" viewBox="0 0 24 24"><circle cx="12" cy="9.6" r="6.4"/><path d="M8.7 14.9l-1.9 6.3 5.2-2.5 5.2 2.5-1.9-6.3"/><path d="M12 6.3l1.05 2.15 2.35.33-1.7 1.66.4 2.35L12 11.68l-2.1 1.1.4-2.34-1.7-1.66 2.35-.33z" class="voll"/></symbol>
  <symbol id="i-raster" viewBox="0 0 24 24"><rect x="4" y="4" width="6.6" height="6.6" rx="1.6"/><rect x="13.4" y="4" width="6.6" height="6.6" rx="1.6"/><rect x="4" y="13.4" width="6.6" height="6.6" rx="1.6"/><rect x="13.4" y="13.4" width="6.6" height="6.6" rx="1.6"/></symbol>
  <symbol id="i-welt" viewBox="0 0 24 24">''')
rep('''  <a class="kopf-knopf merk-knopf" id="merkliste-knopf" href="#/merkliste" aria-label="Merkliste"><svg><use href="#i-merken"/></svg><span class="zaehler" id="merk-zahl" hidden>0</span></a>''',
    '''  <a class="kopf-knopf merk-knopf" id="merkliste-knopf" href="#/favoriten" aria-label="Meine Favoriten"><svg aria-hidden="true"><use href="#i-herz"/></svg><span class="merk-wort" aria-hidden="true">Favoriten</span><span class="zaehler" id="merk-zahl" hidden>0</span></a>''')
rep('''<header class="kopf" id="kopf">''', '''<header class="kopf auf-start" id="kopf">''')
rep('''  <section id="merk" class="ansicht-merk" hidden></section>''', '''  <section id="land" class="ansicht-land" hidden></section>
  <section id="merk" class="ansicht-merk" hidden></section>''')
rep('''<button type="button" class="aktion-merken" id="aktion-merken" aria-pressed="false"><svg aria-hidden="true"><use href="#i-merken"/></svg><span>Merken</span></button>''',
    '''<button type="button" class="aktion-merken" id="aktion-merken" aria-pressed="false"><svg aria-hidden="true"><use href="#i-herz"/></svg><span>Zu Favoriten</span></button>''')
rep('''<p class="held-text">Von jedem Land das typische Nationalgericht: woher es kommt, wer es berühmt machte, das Ur-Rezept und was heute daraus wurde.</p>''',
    '''<p class="held-text">Von jedem Land das Gericht des Landes und was man dort sonst gern isst: woher es kommt, wer es berühmt machte, das Ur-Rezept und was heute daraus wurde.</p>''')
rep('''<meta name="description" content="Von jedem Land das typische Nationalgericht: woher es kommt''', '''<meta name="description" content="Von jedem Land das Gericht des Landes und mehr: woher es kommt''')
open(p, 'w', encoding='utf-8').write(s); print('B4 ok')
