/* Merkliste – kleine Speicher-Hülle.
 * Die App spricht nur mit Merk.laden() und Merk.speichern(stand).
 * Heute: localStorage (mit try/catch). Später kann hier ein Cloud-Speicher
 * eingesetzt werden, ohne dass app.js umgebaut werden muss:
 *   - laden()      -> Promise<Stand>
 *   - speichern(s) -> Promise<boolean>
 *   - beobachten(fn): fn(stand) wird gerufen, wenn sich der Stand anderswo ändert
 *   - art / dauerhaft: Auskunft für die Oberfläche
 * Stand: { v:1, will:{id:{t,a,j,jz,z}}, habe:{id:{t,a,j,jz,z}}, z:Zeitstempel }
 */
(function () {
  'use strict';
  var SCHLUESSEL = 'hit-archiv.merk.v1';

  function leer() { return { v: 1, will: {}, habe: {}, z: 0 }; }

  function pruefen(s) {
    if (!s || typeof s !== 'object') return leer();
    var out = leer();
    ['will', 'habe'].forEach(function (k) {
      var q = s[k];
      if (q && typeof q === 'object') {
        Object.keys(q).forEach(function (id) {
          if (/^h[0-9a-f]{8}$/.test(id)) {
            var e = q[id] || {};
            out[k][id] = {
              t: String(e.t || '').slice(0, 200), a: String(e.a || '').slice(0, 200),
              j: +e.j || 0, jz: +e.jz || 0, z: +e.z || 0
            };
          }
        });
      }
    });
    out.z = +s.z || 0;
    return out;
  }

  var dauerhaft = true;
  var ersatz = null; // falls localStorage gesperrt ist: nur für diese Sitzung

  function test() {
    try {
      var k = SCHLUESSEL + '.test';
      localStorage.setItem(k, '1');
      localStorage.removeItem(k);
      return true;
    } catch (e) { return false; }
  }
  dauerhaft = test();

  var Merk = {
    art: 'lokal',
    get dauerhaft() { return dauerhaft; },
    laden: function () {
      return new Promise(function (ok) {
        if (!dauerhaft) { ok(pruefen(ersatz)); return; }
        try {
          var roh = localStorage.getItem(SCHLUESSEL);
          ok(pruefen(roh ? JSON.parse(roh) : null));
        } catch (e) { ok(pruefen(ersatz)); }
      });
    },
    speichern: function (stand) {
      return new Promise(function (ok) {
        var s = pruefen(stand);
        s.z = Date.now();
        ersatz = s;
        if (!dauerhaft) { ok(false); return; }
        try { localStorage.setItem(SCHLUESSEL, JSON.stringify(s)); ok(true); }
        catch (e) { dauerhaft = false; ok(false); }
      });
    },
    beobachten: function (fn) {
      try {
        window.addEventListener('storage', function (ev) {
          if (ev.key === SCHLUESSEL) Merk.laden().then(fn);
        });
      } catch (e) { /* ohne Beobachtung weiter */ }
    }
  };

  window.Merk = Merk;
})();
