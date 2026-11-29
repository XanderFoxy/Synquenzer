
  /* ================= Verteiler ================= */
  function zeige(pfad, such) {
    var m;
    if (pfad === '/kalender') zeigeKalender(such);
    else if (pfad === '/jahrbuch') zeigeJahrbuch();
    else if ((m = pfad.match(/^\/jahr\/(\d{4})$/))) zeigeJahr(+m[1]);
    else if (pfad === '/kuenstler') zeigeAZ(such);
    else if ((m = pfad.match(/^\/k\/([a-z0-9-]+)$/))) zeigeSteckbrief(m[1]);
    else if (pfad === '/stile') zeigeStile(such);
    else if ((m = pfad.match(/^\/stil\/([a-z0-9_]+)$/))) zeigeStil(m[1]);
    else if (pfad === '/charts') zeigeGeschichte();
  }
  // Gleiche Seite, anderer Zusatz (z. B. Link „Woche auf Platz 1“ aus einer Liedkarte, während der Kalender offen ist)
  function gleicheBasis(pfad, such) {
    if (pfad === '/kalender') {
      var d = kalDatum(such);
      if (d && d !== KAL.d) kalSetze(d);
    } else if (pfad === '/kuenstler') {
      var q = null;
      try { q = new URLSearchParams(such || '').get('q'); } catch (e) { q = null; }
      if (q) zeigeAZ(such);
    } else if (pfad === '/stile') {
      var s = null;
      try { s = new URLSearchParams(such || '').get('s'); } catch (e) { s = null; }
      if (s) baumFokus(s);
    }
  }
  window.HA_EXT = { zeige: zeige, gleicheBasis: gleicheBasis };
})();
