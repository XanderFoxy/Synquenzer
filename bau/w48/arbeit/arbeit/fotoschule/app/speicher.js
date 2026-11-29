/* Fotoschule – kleine Speicher-Hülle. Vorerst localStorage (nur auf diesem Gerät), jeder Zugriff in try/catch.
   Schlüssel nur unter 'fotoschule.v1.'; nie localStorage.clear(). Später austauschbar (z. B. Konto/Sync), Aufrufer bleiben gleich. */
(function () {
  'use strict';
  var P = 'fotoschule.v1.';
  var fluechtig = {}; // Ersatz, falls der Browser keinen Speicher erlaubt (privates Fenster)
  function lies(k, std) {
    try { var v = localStorage.getItem(P + k); return v == null ? (k in fluechtig ? fluechtig[k] : std) : JSON.parse(v); }
    catch (e) { return k in fluechtig ? fluechtig[k] : std; }
  }
  function schreib(k, v) {
    fluechtig[k] = v;
    try { localStorage.setItem(P + k, JSON.stringify(v)); return true; } catch (e) { return false; }
  }
  var S = {
    lies: lies, schreib: schreib,
    // Lektionen: { id: { geuebt: Zeit, fertig: Zeit } }
    lektionen: function () { return lies('lektionen', {}); },
    lektion: function (id) { return S.lektionen()[id] || {}; },
    markiere: function (id, teil) {
      var l = S.lektionen(), e = l[id] || {};
      for (var k in teil) e[k] = teil[k];
      l[id] = e; schreib('lektionen', l); return e;
    },
    // Foto-Aufgaben: { a01: Zeit }
    aufgaben: function () { return lies('aufgaben', {}); },
    setzeAufgabe: function (id, an) {
      var a = S.aufgaben(); if (an) a[id] = Date.now(); else delete a[id]; schreib('aufgaben', a); return a;
    },
    einst: function () {
      var e = lies('einst', {}), std = { geraet: null, ruhig: false };
      for (var k in std) if (!(k in e)) e[k] = std[k];
      return e;
    },
    setzeEinst: function (teil) { var e = S.einst(); for (var k in teil) e[k] = teil[k]; schreib('einst', e); return e; },
    start: function () { var s = lies('start', 0); if (!s) { s = Date.now(); schreib('start', s); } return s; },
    allesLoeschen: function () {
      fluechtig = {};
      try {
        var weg = [];
        for (var i = 0; i < localStorage.length; i++) { var n = localStorage.key(i); if (n && n.indexOf(P) === 0) weg.push(n); }
        weg.forEach(function (n) { localStorage.removeItem(n); });
      } catch (e) {}
    }
  };
  window.FS = window.FS || {};
  window.FS.speicher = S;
})();
