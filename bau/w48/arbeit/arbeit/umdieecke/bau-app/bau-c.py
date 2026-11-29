#!/usr/bin/env python3
"""Schritt C „Buchlook“ zusammenbauen (idempotent, immer von der Sicherung ude-3 aus):
Quelle  scratchpad/.sicherung/umdieecke-vor-buchlook/app/
Bausteine bau-app/c/: schritt.js (neu), stil-c.css (angehängt), index-c.html (ersetzt index.html)
app.js und motive.js: Ersetzungen hier unten (jede muss genau einmal passen). sw.js: VERSION ude-4 + schritt.js."""
import os, shutil
B = os.path.dirname(os.path.abspath(__file__)); C = os.path.join(B, 'c')
Q = os.path.normpath(os.path.join(B, '..', '..', '..', '.sicherung', 'umdieecke-vor-buchlook', 'app'))
A = os.path.normpath(os.path.join(B, '..', 'app'))
VERSION = 'ude-4'
def lies(p): return open(p, encoding='utf-8').read()
def schreib(p, s): open(p, 'w', encoding='utf-8').write(s)
def ers(s, alt, neu, n=1):
    assert s.count(alt) == n, (s.count(alt), alt[:80])
    return s.replace(alt, neu)

# ---------- app.js ----------
a = lies(os.path.join(Q, 'app.js'))
a = ers(a, "  function stil(km) { return '--c:' + km.f + ';--ct:' + km.ti; }",
"""  // Buchlook: Kapitel-Töne wie Register-Reiter – Signalgelb, Orange, Schwarz im Wechsel; dazu die Kapitelnummer
  var TON = [['#FFC400', '#1A1A1A'], ['#FF7A00', '#1A1A1A'], ['#1A1A1A', '#FFC400']];
  function stil(km) { var t = TON[((km.nr || 1) - 1) % TON.length]; return '--c:' + t[0] + ';--ct:' + t[1]; }
  function nr2(km) { return (km.nr < 10 ? '0' : '') + (km.nr || ''); }
  function schrittBild(t, ic, i, n, titel, extra) { return window.SCHRITTBILD ? window.SCHRITTBILD(t, ic, i, n, titel, extra) : ''; }""")
a = ers(a, "S.start = d; d.kap.forEach(function (km) { S.km[km.id] = km; });",
           "S.start = d; d.kap.forEach(function (km, i) { km.nr = i + 1; S.km[km.id] = km; });")
# Warnschilder statt Strich-Symbole
a = ers(a, """  function warn() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 22 20H2z"/><path d="M12 10v4M12 17.2v.1"/></svg>'; }
  function halt() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m6 6 12 12"/></svg>'; }""",
"""  function warn() { return '<svg class="schild" viewBox="0 0 48 44" aria-hidden="true"><path d="M24 3 45 40H3z" fill="#FFC400" stroke="#1A1A1A" stroke-width="3.5" stroke-linejoin="round"/><path d="M24 16v11" stroke="#1A1A1A" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="33.5" r="2.8" fill="#1A1A1A"/></svg>'; }
  function halt() { return '<svg class="schild" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="19.5" fill="#fff" stroke="#D7261E" stroke-width="6"/><path d="M10.5 10.5l27 27" stroke="#D7261E" stroke-width="6"/></svg>'; }
  function stern() { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.7 6.1 6.6.6-5 4.4 1.5 6.5L12 16.7l-5.8 3.4 1.5-6.5-5-4.4 6.6-.6z" fill="currentColor"/></svg>'; }""")
# Kniff des Kapitels: Kapitelnummer + Stern-Stempel
a = ers(a, "'<span class=\"band\">' + MOTIV(km.ic) + esc(km.t) + '<em>Kniff des Kapitels</em></span>'",
           "'<span class=\"band\"><i class=\"nr\">' + nr2(km) + '</i>' + esc(km.t) + '<em>' + stern() + 'Kniff des Kapitels</em></span>'")
# Reiter: Kapitelnummer statt Bildchen
a = ers(a, """'" style="' + stil(km) + '">' + MOTIV(km.ic) + esc(km.t) + '</a>';""",
           """'" style="' + stil(km) + '"><i>' + nr2(km) + '</i>' + esc(km.t) + '</a>';""")
# Inhaltsverzeichnis mit Nummer
a = ers(a, """'<a class="kap" style="' + stil(km) + '" href="#/k/' + km.id + '">' + MOTIV(km.ic) + '<span><b>'""",
           """'<a class="kap" style="' + stil(km) + '" href="#/k/' + km.id + '"><i class="nr">' + nr2(km) + '</i>' + MOTIV(km.ic) + '<span><b>'""")
a = ers(a, "'<header class=\"kapkopf\"><div><h1>' + esc(km.t)",
           "'<header class=\"kapkopf\"><div><span class=\"kapnr\">Kapitel ' + nr2(km) + '</span><h1>' + esc(km.t)")
# Werkzeug-Farbe Spar-Rechner: Schwarz mit Signalgelb
a = ers(a, "--c:#2c6e47;--ct:#fff", "--c:#1A1A1A;--ct:#FFC400", 2)
# Kniff-Karte: eigenes Kopfbild (Figur + Gerät + Handgriff) bzw. Warnschild
a = ers(a, "'</div>' + MOTIV(k.ic || km.ic, '', 'Zeichnung') + '</header>'",
           "'</div>' + (fw ? window.WARNSCHILD ? window.WARNSCHILD(k.ic || km.ic, 'kopfbild') : '' : schrittBild(k.k || k.z || k.t, k.ic || km.ic, -1, 0, 'Zeichnung zum Kniff', 'kopfbild')) + '</header>'")
# Schritte mit nummeriertem Schrittbild
a = ers(a, "'<ol class=\"schritte\">' + k.s.map(function (x) { return '<li><span>' + esc(x) + '</span></li>'; }).join('')",
           "'<ol class=\"schritte\">' + k.s.map(function (x, i) { return '<li>' + schrittBild(x, k.ic || km.ic, i, k.s.length) + '<span>' + esc(x) + '</span></li>'; }).join('')")
# Neue Werkzeug-Seite: Was ist da? (Kombinator) als eigene Seite
a = ers(a, "  function seiteMerk() {",
"""  function seiteKombinator() {
    var km = S.km.daheim;
    if (!km) return seiteFehlt();
    main.innerHTML = '<div class="seite werkzeug">' + lade('Kombinator wird geholt …') + '</div>';
    kapitel('daheim').then(function (d) {
      if (aktuell() !== 'kombinator') return;
      if (!d.kb) return seiteFehlt();
      main.innerHTML = '<div class="seite werkzeug"><header class="wzkopf" style="' + stil(km) + '">' + MOTIV('kuehl') +
        '<div><h1>Was ist da?</h1><p>Ein Werkzeug aus dem Kapitel „' + esc(km.t) + '“.</p></div></header>' +
        kombinatorHTML(d, km) + '<p class="mehr"><a class="pv" href="#/k/daheim">Zum Kapitel' + pfeilR() + '</a></p></div>';
      kombinatorZeig(d, km);
      zurueckScroll();
    }).catch(function () { if (aktuell() === 'kombinator') seiteNetzfehler(); });
  }
  function seiteMerk() {""")
a = ers(a, "var kp = aktuell().split('/')[1]; if (S.kap[kp])",
           "var kp = aktuell() === 'kombinator' ? 'daheim' : aktuell().split('/')[1]; if (S.kap[kp])")
# Router: #/heute führt zum Kniff des Tages, #/kombinator; Werkzeugleiste markiert das offene Werkzeug
a = ers(a, """    var h = aktuell(), p = h.split('/').map(function (x) { try { return decodeURIComponent(x); } catch (e) { return x; } });
""", """    var h = aktuell(), p = h.split('/').map(function (x) { try { return decodeURIComponent(x); } catch (e) { return x; } });
    if (p[0] === 'heute') { var hd = kniffDesTages(); history.replaceState(null, '', hd ? kniffLink(hd.km.id, hd.k.id) : '#/'); return route(); }
""")
a = ers(a, "    else if (p[0] === 'rechner') { reiterAn(null); seiteRechner(p[1]); }\n",
           "    else if (p[0] === 'rechner') { reiterAn(null); seiteRechner(p[1]); }\n    else if (p[0] === 'kombinator') { reiterAn(null); seiteKombinator(); window.scrollTo(0, 0); }\n")
a = ers(a, "    document.title = titelFuer(p);\n  }",
"""    document.title = titelFuer(p);
    messerAn(p[0]);
  }
  var messer = document.getElementById('messer');
  function messerAn(wz) {
    if (!messer) return;
    Array.prototype.forEach.call(messer.querySelectorAll('a[data-wz]'), function (x) {
      var ja = x.getAttribute('data-wz') === wz; x.classList.toggle('an', ja);
      if (ja) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current');
    });
  }""")
a = ers(a, "    if (p[0] === 'rechner') return 'Spar-Rechner – Um die Ecke';",
           "    if (p[0] === 'rechner') return 'Spar-Rechner – Um die Ecke';\n    if (p[0] === 'kombinator') return 'Was ist da? – Um die Ecke';")
schreib(os.path.join(A, 'app.js'), a)

# ---------- motive.js ----------
m = lies(os.path.join(Q, 'motive.js'))
m = ers(m, "    rechner: F('M17 8h30v48H17z')",
"""    // Geräte für die Schrittbilder (eigene Zeichnungen)
    flasche: F('M25 24h14v28a4 4 0 0 1-4 4h-6a4 4 0 0 1-4-4z') + S('M27 5h10v9l5 7v33a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4V21l5-7zM27 10h10M22 32h20'),
    schuessel: F('M9 30h46a23 21 0 0 1-46 0z') + S('M6 30h52M9 30a23 22 0 0 0 46 0M25 51l-2 5h18l-2-5') + S('M40 22l10-14'),
    ofen: F('M14 26h36v22H14z') + S('M9 8h46a2 2 0 0 1 2 2v44a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2zM7 19h50M14 26h36v22H14zM20 31h24') + K(15, 13.5, 2) + K(23, 13.5, 2) + S('M42 13.5h9'),
    kuehl: F('M15 7h34v16H15z') + S('M17 4h30a4 4 0 0 1 4 4v48a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4zM13 24h38M19 11v7M19 30v12M22 60v3M42 60v3'),
    laptop: F('M16 13h32v23H16z') + S('M15 11h34a2 2 0 0 1 2 2v26H13V13a2 2 0 0 1 2-2zM5 43h54l-4 7H9zM21 20h14M21 26h20M21 32h10'),
    brief: F('M18 8h20l10 10v38H18z') + S('M17 7h21l11 11v39H17zM38 7v11h11M23 28h20M23 35h20M23 42h13') + S('M23 50l3 3 6-6'),
    messer: F('M13 46 46 13c4-2 7 2 5 5L19 50z') + S('M12 47 46 13c4-2 7 2 5 5L19 51zM19 51l-9 9-5-5 7-8'),
    rechner: F('M17 8h30v48H17z')""")
m = ers(m, "  window.MOTIV_ECKE = ECKE;", "  window.MOTIV_ECKE = ECKE;\n  window.MOTIV_ROH = function (key) { return M[key] || M.pfeil; };")
# Startbild: eine Piktogramm-Figur nimmt die Abkürzung
m = ers(m, """    '<path class="strich" d="M66 124v-10M58 114a8 10 0 0 1 16 0zM60 104a6 8 0 0 1 12 0" opacity=".55"/>' +""",
"""    '<path class="strich" d="M66 124v-10M58 114a8 10 0 0 1 16 0zM60 104a6 8 0 0 1 12 0" opacity=".55"/>' +
    '<g class="geher"><circle cx="93" cy="62" r="6"/><path d="M92 70l-3 15M89 85l-8 11M89 85l6 11M92 73l-8 7M92 73l9 4"/></g>' +""")
schreib(os.path.join(A, 'motive.js'), m)

# ---------- schritt.js, stil.css, index.html ----------
shutil.copyfile(os.path.join(C, 'schritt.js'), os.path.join(A, 'schritt.js'))
schreib(os.path.join(A, 'stil.css'), lies(os.path.join(Q, 'stil.css')).rstrip('\n') + '\n' + lies(os.path.join(C, 'stil-c.css')))
shutil.copyfile(os.path.join(C, 'index-c.html'), os.path.join(A, 'index.html'))

# ---------- sw.js ----------
w = lies(os.path.join(Q, 'sw.js'))
w = ers(w, "var VERSION = 'ude-3';", "var VERSION = '" + VERSION + "';")
w = ers(w, "'motive.js', 'app.js'", "'motive.js', 'schritt.js', 'app.js'")
schreib(os.path.join(A, 'sw.js'), w)
print('Schritt C (Buchlook) gebaut, SW', VERSION)
