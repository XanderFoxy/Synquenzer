
  // ---------- Klaviernoten: eigener Teil (noten.js + noten.css), lädt erst beim Öffnen ----------
  // Lied-ID → „Route|Art“ (s = Notenblatt zum Spielen, f = nur freie Erstdrucke, o = Original, geschützt); gebaut von _bau/noten/daten-bauen.py
  var KLAVIER = __TABELLE__;
  var KLAVIER_ZURUECK = {};
  Object.keys(KLAVIER).forEach(function (k) { var r = KLAVIER[k].split('|')[0]; if (!(r in KLAVIER_ZURUECK)) KLAVIER_ZURUECK[r] = k; });
  var notenVersprechen = null;
  function notenLaden() {
    if (window.WZN) return Promise.resolve(window.WZN);
    if (!notenVersprechen) {
      notenVersprechen = new Promise(function (ok, nein) {
        var offen = 2, css = document.createElement('link'), js = document.createElement('script');
        function eins() { if (--offen === 0) { if (window.WZN) ok(window.WZN); else { notenVersprechen = null; nein(new Error('noten')); } } }
        css.rel = 'stylesheet'; css.href = 'noten.css?v=' + W.version; css.onload = eins; css.onerror = eins;
        js.src = 'noten.js?v=' + W.version; js.async = true; js.onload = eins;
        js.onerror = function () { notenVersprechen = null; if (js.parentNode) js.parentNode.removeChild(js); nein(new Error('noten.js')); };
        document.head.appendChild(css); document.head.appendChild(js);
      });
    }
    return notenVersprechen;
  }
  var NOTEN_HILFEN = { zurueck: zurueck, suchFeld: suchFeld, chipReihe: chipReihe, norm: norm, mitLaden: mitLaden, nachbarn: nachbarn, FARBEN: FARBEN,
    liedFuer: function (route) { return KLAVIER_ZURUECK[route] || null; } };
  function klaviernoten(ziel, rest) {
    if (window.WZN) return window.WZN.zeige(ziel, rest, NOTEN_HILFEN);
    var hash = location.hash;
    ziel.innerHTML = '<div class="laden">Einen Moment …</div>';
    notenLaden().then(function (N) { if (location.hash === hash) N.zeige(ziel, rest, NOTEN_HILFEN); })
      .catch(function () { W.ladeFehler(ziel, function () { klaviernoten(ziel, rest); }); });
  }
  function klavierKnopf(id) {
    var v = KLAVIER[id];
    if (!v) return '';
    var t = v.split('|'), text = { s: 'Notenblatt zum Mitspielen und Anhören', f: 'Freie Original-Erstdrucke als Link', o: 'Original-Noten und berühmte Arrangements' }[t[1]] || '';
    return '<a class="karte-knopf breit klavier-knopf" href="#lieder/noten/' + esc(t[0]) + '"><span class="kk-symbol">' + ico('i-lied') + '</span><span class="kk-text"><strong>Klaviernoten</strong><span>' + text + '</span></span>' + ico('i-pfeil', 'kk-pfeil') + '</a>';
  }
