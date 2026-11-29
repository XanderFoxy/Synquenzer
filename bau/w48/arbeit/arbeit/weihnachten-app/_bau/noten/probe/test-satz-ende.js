  window.SATZ_LESEN = lesen; window.SATZ_SETZEN = setzen;
  window.SATZ_TEST = function (dateien, breite) {
    return Promise.all(dateien.map(function (d) { return fetch('../../../daten/noten/' + d).then(function (r) { return r.text(); }); })).then(function (xs) {
      return xs.map(function (x, i) {
        var st = lesen(x), s = setzen(st, breite);
        return '<h3>' + dateien[i] + ' – Tempo ' + st.tempo + ', ' + st.takte.length + ' Takte</h3><div class="blatt-nb">' + s.svg + '</div>';
      }).join('');
    });
  };
})();
