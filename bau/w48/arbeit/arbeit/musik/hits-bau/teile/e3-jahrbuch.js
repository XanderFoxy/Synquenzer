
  /* ================= Jahrbuch: ein Kapitel je Jahr ================= */
  var JZ_NAME = { 1950: 'Die 50er', 1960: 'Die 60er', 1970: 'Die 70er', 1980: 'Die 80er', 1990: 'Die 90er', 2000: 'Die 2000er', 2010: 'Die 2010er', 2020: 'Die 2020er' };

  function zeigeJahrbuch() {
    H.setzeLook(0);
    laden('Jahrbuch', '#/');
    ladeJahre().then(function (J) {
      if (H.basis() !== '/jahrbuch') return;
      var jahre = Object.keys(J.j).map(Number).sort(function (a, b) { return a - b; });
      var jzs = [];
      jahre.forEach(function (j) { if (jzs.indexOf(jzVon(j)) < 0) jzs.push(jzVon(j)); });
      var h = '<section class="wrap jb-hero"><h2 class="kopf-schrift">Jahrbuch</h2><p>Ein Kapitel je Jahr: die neuen Nummer-eins-Hits, der Jahreshit und die Interpreten, die in diesem Jahr ihren ersten Hit hatten.</p></section>' +
        '<div class="filter"><div class="chips" role="group" aria-label="Jahrzehnt">' + jzs.map(function (z) {
          return '<button type="button" class="chip" data-sprung="jb-' + z + '">' + (z === 1950 ? '50er' : String(z).slice(2) + 'er') + '</button>';
        }).join('') + '</div></div><div class="wrap jb-liste">';
      jzs.forEach(function (z) {
        h += '<h3 class="jb-jz kopf-schrift" id="jb-' + z + '"><span class="farbe f' + Math.max(1960, z) + '"></span>' + JZ_NAME[z] + '</h3>';
        jahre.filter(function (j) { return jzVon(j) === z; }).forEach(function (j) {
          var x = J.j[j];
          var zeile2 = x[0] ? esc(x[1]) + ' · Jahreshit' : (j < 1954 ? 'vor der ersten deutschen Hitparade' : (j >= 2026 ? 'Jahreswertung noch nicht erschienen' : 'Jahreshit nicht erfasst'));
          var zahlen = [];
          if (x[2]) zahlen.push(x[2] + '× neu auf Platz 1');
          if (x[3]) zahlen.push(x[3] === 1 ? '1 neuer Interpret' : x[3] + ' neue Interpreten');
          if (x[4]) zahlen.push(x[4] + ' Lieder im Archiv');
          if (j < 1954) zahlen.push('Nummer eins in USA und Großbritannien');
          h += '<a class="jb-zeile" href="#/jahr/' + j + '"><b class="jb-jahr kopf-schrift">' + j + '</b><span class="jb-mitte"><b>' + (x[0] ? '„' + esc(x[0]) + '“' : '') + '</b><span>' + zeile2 + '</span><small>' + esc(zahlen.join(' · ')) + '</small></span>' + icon('pfeil') + '</a>';
        });
      });
      h += '</div>';
      main.innerHTML = seite('Jahrbuch', '#/', h, true);
    }).catch(function () { fehler('Jahrbuch', '#/', 'Das Jahrbuch ist'); });
  }

  // Läufe (aufeinanderfolgende Ausgaben mit demselben Lied), die in Jahr j liegen
  function laeufe(dat, land, j) {
    var L = dat[land] || [];
    var von = j + '-01-01', bis = j + '-12-31';
    var out = [];
    L.forEach(function (r, i) {
      var ex = r[6] || {};
      var ende = ex.b || (L[i + 1] ? tagPlus(L[i + 1][0], -1) : r[0]);
      if (ende < von || r[0] > bis) return;
      var letzte = out[out.length - 1];
      if (letzte && letzte.li === r[1]) { letzte.z++; return; }
      out.push({ ab: r[0], li: r[1], lied: dat.l[r[1]], f: r[2], z: 1, rh: ex.r || 'w', vorjahr: r[0] < von || (!out.length && r[3] > 1) });
    });
    return out;
  }
  function laufZeile(x, land) {
    var t = x.lied[0], a = x.lied[1], id = x.lied[2];
    var einh = x.rh === 'w' ? (x.z === 1 ? 'Woche' : 'Wochen') : (x.z === 1 ? 'Ausgabe' : 'Ausgaben');
    var marke = x.vorjahr ? '<em class="jb-m alt">aus dem Vorjahr</em>' : (x.f & 1 ? '<em class="jb-m neu">neu</em>' : (x.f & 2 ? '<em class="jb-m">zurück</em>' : ''));
    var ziel = id ? '#/lied/' + id : '#/kalender?d=' + x.ab;
    return '<div class="jb-lauf"><a class="jb-lauf-haupt" href="' + ziel + '"><span class="jb-datum">' + kurzOhneJahr(x.ab) + '</span>' +
      '<span class="jb-mitte"><b>' + esc(t) + '</b><span>' + esc(a) + '</span></span><span class="jb-wo">' + marke + '<b>' + x.z + '</b> ' + einh + '</span></a>' +
      '<a class="rund klein" href="#/kalender?d=' + x.ab + '" aria-label="Woche im Kalender: ' + esc(t) + '">' + icon('kalender') + '</a></div>';
  }
  function zusammenfassung(j, runs, E) {
    if (!runs.length) return j < 1954 ? 'Noch keine deutsche Hitparade – hier stehen die Nummer-eins-Hits aus den USA und Großbritannien.' : '';
    var neu = runs.filter(function (r) { return r.f & 1 && !r.vorjahr; }).length;
    var proLied = {};
    runs.forEach(function (r) { proLied[r.li] = (proLied[r.li] || 0) + r.z; });
    var best = Object.keys(proLied).sort(function (a, b) { return proLied[b] - proLied[a]; })[0];
    var bl = runs.filter(function (r) { return String(r.li) === best; })[0];
    var einh = bl.rh === 'w' ? 'Wochen' : 'Ausgaben';
    var s = j + ' kamen ' + neu + (neu === 1 ? ' Lied' : ' Lieder') + ' neu auf Platz 1. Am längsten vorn: „' + bl.lied[0] + '“ von ' + bl.lied[1] + ' (' + proLied[best] + ' ' + (proLied[best] === 1 ? einh.replace(/n$/, '') : einh) + ').';
    if (E.neu && E.neu.length) s += ' ' + E.neu.length + ' Interpreten hatten ihren ersten Hit.';
    return s;
  }

  function zeigeJahr(j) {
    var max = +heute().slice(0, 4);
    if (j < 1950 || j > max) { location.replace('#/jahrbuch'); return; }
    H.setzeLook(lookJz(j));
    laden('Jahrbuch ' + j, '#/jahrbuch');
    var jz = nr1Jz(j + '-01-01');
    Promise.all([ladeNr1(jz), ladeJahre()]).then(function (r) {
      if (H.basis() !== '/jahr/' + j) return;
      jahrSeite(j, r[0], r[1]);
    }).catch(function () { fehler('Jahrbuch ' + j, '#/jahrbuch', 'Dieses Kapitel ist'); });
  }
  function jahrSeite(j, dat, J) {
    var E = dat.j[String(j)] || {};
    var max = +heute().slice(0, 4);
    var runs = laeufe(dat, 'de', j);
    var h = '<section class="wrap jb-kopf"><div class="jb-gross kopf-schrift">' + j + '</div><p>' + esc(zusammenfassung(j, runs, E)) + '</p>' +
      '<div class="jb-blaettern">' + (j > 1950 ? '<a class="zweit-knopf" href="#/jahr/' + (j - 1) + '">' + icon('zurueck') + (j - 1) + '</a>' : '<span></span>') +
      '<a class="zweit-knopf" href="#/jahrbuch">Alle Kapitel</a>' +
      (j < max ? '<a class="zweit-knopf dreh-r" href="#/jahr/' + (j + 1) + '">' + (j + 1) + icon('pfeil') + '</a>' : '<span></span>') + '</div></section>';
    var jz = jzVon(j);
    h += '<div class="filter"><div class="chips" role="group" aria-label="Jahre">';
    for (var y = jz; y < jz + 10 && y <= max; y++) h += '<a class="chip" href="#/jahr/' + y + '"' + (y === j ? ' aria-current="page"' : '') + '>' + y + '</a>';
    h += '</div></div><div class="wrap jb-inhalt">';
    // Jahreshit
    if (E.jn) {
      h += '<h3 class="jb-titel">' + icon('platte') + 'Jahreshit ' + j + '</h3>' +
        '<a class="karte jb-jahreshit" href="' + (E.jn[2] ? '#/lied/' + E.jn[2] : '#/kalender?d=' + j + '-06-30') + '"><span class="pille jahr">Platz 1 der Jahreswertung</span>' +
        '<b class="k-titel kopf-schrift">' + esc(E.jn[0]) + '</b><span class="k-int">' + esc(E.jn[1]) + '</span></a>';
    } else if (j >= 1954) {
      h += '<p class="hinweis-klein">' + (j >= 2026 ? 'Die Jahreswertung ' + j + ' ist noch nicht erschienen.' : 'Für ' + j + ' ist keine Jahreswertung erfasst.') + '</p>';
    }
    // Nummer-eins-Hits
    if (runs.length) {
      h += '<h3 class="jb-titel">' + icon('kalender') + 'Nummer eins in Deutschland</h3>' +
        (j < 1971 ? '<p class="hinweis-klein">Vor 1971 gab es Monats- bzw. Halbmonatslisten – darum „Ausgaben“ statt Wochen.</p>' : '') +
        '<div class="jb-laeufe">' + runs.map(function (x) { return laufZeile(x, 'de'); }).join('') + '</div>';
    }
    ['us', 'uk'].forEach(function (land) {
      if (!dat[land]) return;
      var rs = laeufe(dat, land, j);
      if (!rs.length) return;
      h += '<h3 class="jb-titel">' + icon('kalender') + 'Nummer eins in ' + (land === 'us' ? 'den USA' : 'Großbritannien') + '</h3><div class="jb-laeufe">' +
        rs.map(function (x) { return laufZeile(x, land); }).join('') + '</div>';
    });
    // Neue Interpreten
    if (E.neu && E.neu.length) {
      h += '<h3 class="jb-titel">' + icon('person') + 'Neu dabei: ' + (E.neu.length === 1 ? '1 Interpret' : E.neu.length + ' Interpreten') + '</h3><p class="hinweis-klein">Ihr erster Hit in den deutschen Charts' +
        (E.neu.some(function (x) { return !x[3]; }) ? ' (mit Stern: erster Hit im Archiv, ein deutscher Chartplatz ist nicht belegt)' : '') + '.</p><div class="jb-neu">' +
        E.neu.map(function (x) {
          return '<a class="jb-neu-k" href="#/k/' + esc(x[0]) + '"><b>' + esc(x[1]) + (x[3] ? '' : ' *') + '</b><small>' + (x[2] ? '„' + esc(x[2]) + '“' : '') + '</small></a>';
        }).join('') + '</div>';
    }
    // Archiv
    if (E.n && j >= 1960) {
      h += '<h3 class="jb-titel">' + icon('korb') + 'Im Hit-Archiv</h3><a class="voll-knopf jb-archiv" href="#/jz/' + jz + '?jahr=' + j + '">Alle ' + E.n + ' Lieder aus ' + j + ' mit Kaufweg</a>';
    }
    if (E.g && E.g.length) {
      h += '<h3 class="jb-titel">' + icon('info') + 'Chartgeschichte ' + j + '</h3>' + E.g.map(function (s) { return '<p class="jb-g">' + esc(s) + '</p>'; }).join('') +
        '<a class="zweit-knopf" href="#/charts">Mehr zur Chartgeschichte</a>';
    }
    h += '</div>';
    main.innerHTML = seite('Jahrbuch ' + j, '#/jahrbuch', h, true);
    var akt = main.querySelector('.chips [aria-current]');
    if (akt && akt.scrollIntoView) { var c = akt.parentNode; c.scrollLeft = akt.offsetLeft - c.clientWidth / 2 + akt.offsetWidth / 2; }
  }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-sprung]');
    if (!b) return;
    var z = document.getElementById(b.getAttribute('data-sprung'));
    if (!z) return;
    var lei = document.querySelector('.leiste'), fi = document.querySelector('.filter');
    var oben = z.getBoundingClientRect().top + window.pageYOffset - (lei ? lei.offsetHeight : 0) - (fi ? fi.offsetHeight : 0) - 6;
    window.scrollTo(0, Math.max(0, oben));
  });
