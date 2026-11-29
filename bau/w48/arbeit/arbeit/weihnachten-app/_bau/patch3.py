# Schritt B: Bereichs-Gerüste aus app.js herausnehmen (sie leben jetzt in bereiche.js, nachgeladen) und Lader + Helfer-API einsetzen.
# Aufruf: python3 _bau/patch3.py   (läuft nur einmal; erkennt, wenn schon gepatcht)
import re, sys, pathlib
p = pathlib.Path(__file__).resolve().parent.parent / 'app.js'
s = p.read_text(encoding='utf-8')
if 'bereicheLaden' in s:
    print('schon gepatcht'); sys.exit(0)

a = s.index('  // ---------- Gerüste: Welt, Lieder, Rezepte, Gedichte ----------')
b = s.index('  // ---------- Router ----------')
NEU = r'''  // ---------- Bereiche (Welt, Lieder, Rezepte, Gedichte, Suche) ----------
  // Ihr Code (bereiche.js) und Stil (bereiche.css) laden erst, wenn einer davon zum ersten Mal geöffnet wird.
  var filter = speicherLesen('wz-filter', {});
  if (!filter || typeof filter !== 'object') filter = {};
  function filterSetzen(k, v) { filter[k] = v; speicherSchreiben('wz-filter', filter); }
  // Liederliste (daten/lieder.json): { lieder: [...] } oder Liste
  function liederListe(roh) {
    if (!roh) return [];
    var l = Array.isArray(roh) ? roh : (roh.lieder || []);
    return (Array.isArray(l) ? l : []).filter(function (x) { return x && x.titel; }).map(function (x, i) {
      return { id: x.id || ('lied-' + i), titel: x.titel, jahr: x.jahr || null, interpret: x.interpret || null };
    });
  }
  var bereicheVersprechen = null;
  function bereicheLaden() {
    if (window.WZB) return Promise.resolve(window.WZB);
    if (!bereicheVersprechen) {
      bereicheVersprechen = new Promise(function (ok, nein) {
        var offen = 2, css = document.createElement('link'), js = document.createElement('script');
        function eins() { if (--offen === 0) { if (window.WZB) ok(window.WZB); else { bereicheVersprechen = null; nein(new Error('bereiche')); } } }
        css.rel = 'stylesheet'; css.href = 'bereiche.css?v=' + VERSION; css.onload = eins; css.onerror = eins; // ohne Stil geht es trotzdem weiter
        js.src = 'bereiche.js?v=' + VERSION; js.async = true; js.onload = eins;
        js.onerror = function () { bereicheVersprechen = null; js.remove(); nein(new Error('bereiche.js')); };
        document.head.appendChild(css); document.head.appendChild(js);
      });
    }
    return bereicheVersprechen;
  }
  function bereich(name) {
    return function zeige(rest) {
      if (window.WZB) return window.WZB[name](rest);
      var ziel = $('#' + name + '-inhalt'), hash = location.hash;
      ziel.innerHTML = '<div class="laden">Einen Moment …</div>';
      bereicheLaden().then(function (B) { if (location.hash === hash) B[name](rest); })
        .catch(function () { ladeFehler(ziel, function () { zeige(rest); }); });
    };
  }
  window.WZ = {
    $: $, $$: $$, esc: esc, ico: ico, host: host, quellenHtml: quellenHtml, hinweis: hinweis, lade: lade, ladeFehler: ladeFehler,
    filter: filter, filterSetzen: filterSetzen, speicherLesen: speicherLesen, speicherSchreiben: speicherSchreiben,
    oeffneBlatt: oeffneBlatt, schliesseBlatt: schliesseBlatt, heute: heute, ausTn: ausTn, datumLang: datumLang, version: VERSION
  };

'''
s = s[:a] + NEU + s[b:]

ersatz = [
    ("var VERSION = '1';", "var VERSION = '2';"),
    ("var ANSICHTEN = { kranz: function () { zeigeStart(); }, kalender: zeigeKalender, welt: zeigeWelt, lieder: zeigeLieder, rezepte: zeigeRezepte, gedichte: zeigeGedichte };",
     "var ANSICHTEN = { kranz: function () { zeigeStart(); }, kalender: zeigeKalender, welt: bereich('welt'), lieder: bereich('lieder'), rezepte: bereich('rezepte'), gedichte: bereich('gedichte'), suche: bereich('suche') };"),
    ("    if (name !== 'lieder') stoppeMelodie();\n", "    if (window.WZB) window.WZB.stoppe();\n"),
]
for alt, neu in ersatz:
    if alt not in s:
        print('NICHT GEFUNDEN:', alt[:70]); sys.exit(1)
    s = s.replace(alt, neu, 1)
p.write_text(s, encoding='utf-8')
print('app.js gepatcht,', len(s), 'Zeichen')
