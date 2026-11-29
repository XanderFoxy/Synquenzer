
  // ---------- Start ----------
  FS.uebungen = {
    starte: function (platz, L, api) {
      var fn = U[L.id];
      if (!fn) { platz.innerHTML = '<p class="leise">Für diese Lektion gibt es noch keine Übung im Browser. Nutze die Aufgabe „Draußen üben“ unten.</p>'; return {}; }
      try { return fn(platz, api, L) || {}; }
      catch (e) { platz.innerHTML = '<p class="leise">Die Übung konnte nicht starten. Bitte die Seite neu laden.</p>'; return {}; }
    },
    anzahl: function () { return Object.keys(U).length; },
    hat: function (id) { return !!U[id]; }
  };
})();
