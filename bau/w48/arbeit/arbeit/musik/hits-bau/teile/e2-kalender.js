
  /* ================= Wochen-Kalender: Nummer eins an deinem Tag ================= */
  var KAL = { d: null, prev: null, next: null, token: 0 };

  function finde(dat, land, ds) {
    var L = dat[land];
    if (!L || !L.length) return null;
    var lo = 0, hi = L.length - 1, i = -1;
    while (lo <= hi) { var m = (lo + hi) >> 1; if (L[m][0] <= ds) { i = m; lo = m + 1; } else hi = m - 1; }
    if (i < 0) return null;
    var r = L[i], ex = r[6] || {};
    var bis = ex.b || (L[i + 1] ? tagPlus(L[i + 1][0], -1) : null);
    if (!bis || ds > bis) return null;
    return { ab: r[0], bis: bis, lied: dat.l[r[1]], f: r[2], n: r[3], L: r[4], G: r[5], ex: ex, land: land, rh: ex.r || 'w' };
  }
  function luecke(dat, ds) {
    return (dat.lu || []).filter(function (l) { return l[0] <= ds && ds <= l[1]; })[0] || null;
  }
  function listeVon(dat, land, ab) {
    var ls = (dat.ls || {})[land] || [];
    for (var i = 0; i < ls.length; i++) { if (ls[i][1] <= ab && ab <= ls[i][2]) return ls[i][0]; }
    return ls.length ? (ab < ls[0][1] ? ls[0][0] : ls[ls.length - 1][0]) : null;
  }
  function quelleVon(dat, land, x) {
    return x.ex.q || ((dat.qs || {})[land] || {})[x.ab.slice(0, 4)] || null;
  }
  function archivUrl(x) {
    if (!(x.f & 16)) return null;
    var p = x.ab.split('-');
    var ms = Date.UTC(+p[0], +p[1] - 1, +p[2]) - ((x.f & 32) ? 2 : 1) * 3600000; // 0:00 Uhr deutscher Zeit
    return 'https://www.offiziellecharts.de/charts/single/for-date-' + ms;
  }
  function zeitText(x) {
    if (x.rh === 'm') { var d = utc(x.ab); return 'Monatsliste ' + MONAT[d.getUTCMonth()] + ' ' + d.getUTCFullYear() + ' (' + spanne(x.ab, x.bis) + ')'; }
    if (x.rh === 'h') return 'Halbmonatsliste ' + spanne(x.ab, x.bis);
    return 'Chartwoche ' + spanne(x.ab, x.bis);
  }
  function kalEins() {
    return '<svg class="kal-eins" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="#0d0b12"/>' +
      '<circle cx="32" cy="32" r="25" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="1.2"/><circle cx="32" cy="32" r="20" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="1.2"/>' +
      '<circle cx="32" cy="32" r="14" fill="var(--acc)"/><text x="32" y="38" text-anchor="middle" font-size="17" font-weight="800" fill="var(--acc-ink)" font-family="var(--kopf)">1</text></svg>';
  }

  function kalKarte(dat, land, x) {
    var lied = x.lied, t = lied[0], a = lied[1], id = lied[2] || '', k = lied[3] || 0, vo = lied[4] || 0, ki = lied[5] || [];
    var einh = x.rh === 'w' ? ['Woche', 'Wochen'] : ['Ausgabe', 'Ausgaben'];
    var h = '<article class="karte kal-karte" data-land="' + land + '">';
    h += '<div class="kal-zeile"><span class="land-kz">' + land.toUpperCase() + '</span><b>' + LAND_LANG[land] + '</b><span class="kal-zeit">' + esc(zeitText(x)) + '</span></div>';
    h += '<div class="kal-platz">' + kalEins() + '<div class="kal-name"><h3 class="k-titel kopf-schrift">' + esc(t) + '</h3><p class="k-int">' + esc(a) + '</p></div></div>';
    var p = [];
    if (x.f & 1) p.push('<span class="pille jahr">neu auf Platz 1</span>');
    else if (x.f & 2) p.push('<span class="pille jahr">zurück auf Platz 1</span>');
    if (x.L > 1) p.push('<span class="pille">' + einh[0] + ' ' + x.n + ' von ' + x.L + ' in Folge</span>');
    if (x.G > x.L) p.push('<span class="pille">insgesamt ' + x.G + ' ' + (x.ex.gm ? 'Ausgaben auf Platz 1 (' + esc(x.ex.gm) + ')' : einh[1] + ' auf Platz 1') + '</span>');
    else if (x.L === 1) p.push('<span class="pille">1 ' + einh[0] + ' auf Platz 1</span>');
    if (x.ex.e && !(x.f & 1)) p.push('<span class="pille">erstmals vorn: ' + kurz(x.ex.e) + '</span>');
    if (x.f & 8) p.push('<span class="plak-si w">' + icon('wissen') + 'Quellen uneinig</span>');
    h += '<div class="k-oben">' + p.join('') + '</div>';
    // Kaufen: vorhandene Stufe aus dem Archiv, sonst Suche im Musik-Shop
    if (k && sicher(k[1])) {
      h += '<a class="kauf-gross" href="' + esc(k[1]) + '" target="_blank" rel="noopener noreferrer">' + H.plakette(k[0]) +
        '<span class="kauf-txt"><b>' + (k[0] === 3 ? 'Compilation suchen' : 'Original kaufen') + '</b><small>Kaufweg aus dem Hit-Archiv – Details in der Liedkarte</small></span>' + icon('pfeil') + '</a>';
    } else {
      h += '<a class="kauf-gross kauf-suche" href="' + esc(suchShop(t, a)) + '" target="_blank" rel="noopener noreferrer"><span class="stufe s0"><i>?</i>Suche</span>' +
        '<span class="kauf-txt"><b>Original im Shop suchen</b><small>Nicht im Archiv geprüft – auf Interpret und Erscheinungsjahr achten, keine Neuaufnahme</small></span>' + icon('pfeil') + '</a>';
    }
    var kn = [];
    kn.push(aussen(vo || suchVideo(t, a), icon('play') + '<span>' + (vo ? 'Video<small>offiziell</small>' : 'Video<small>suchen</small>') + '</span>', 'knopf video'));
    if (id) kn.push('<a class="knopf" href="#/lied/' + esc(id) + '">' + icon('platte') + '<span>Liedkarte<small>Kaufweg</small></span></a>');
    ki.slice(0, 2).forEach(function (kk) {
      kn.push('<a class="knopf" href="#/k/' + esc(kk[0]) + '">' + icon('person') + '<span>Steckbrief<small>' + esc(kk[1]) + '</small></span></a>');
    });
    h += '<div class="kal-knoepfe n' + Math.min(kn.length, 4) + '">' + kn.join('') + '</div>';
    var arch = archivUrl(x);
    if (arch) {
      h += aussen(arch, icon('kalender') + '<span><b>Offizielle Wochenliste</b><small>im Chart-Archiv – Adresse nach belegtem Muster, nicht live geprüft</small></span>' + icon('pfeil'), 'archiv-knopf');
    }
    var notiz = [];
    if (x.f & 4) notiz.push('In dieser Woche erschien keine neue Liste – es galt die der Vorwoche.');
    if (x.ex.h) notiz.push(x.ex.h);
    if (x.ex.ff) notiz.push('Damals wurden mehrere Fassungen zusammen gezählt, auch: ' + x.ex.ff + '.');
    var li = listeVon(dat, land, x.ab);
    var q = quelleVon(dat, land, x);
    h += '<div class="kal-fuss">' + notiz.map(function (n) { return '<p class="hinweis-klein">' + esc(n) + '</p>'; }).join('') +
      '<p class="hinweis-klein">' + (li ? esc(LISTE_NAME[li] || li) + '. ' : '') + (land === 'de' && !arch ? 'Für Listen vor 1977 ist kein Link zum offiziellen Archiv belegt.' : '') + '</p>' +
      (q ? aussen(q, 'Quelle: Nummer-eins-Liste ' + icon('pfeil'), 'quelle-link') : '') + '</div>';
    return h + '</article>';
  }
  function kalLeer(land, titel, satz, knopf) {
    return '<article class="karte kal-karte leer-karte"><div class="kal-zeile"><span class="land-kz">' + land.toUpperCase() + '</span><b>' + LAND_LANG[land] + '</b></div>' +
      '<h3 class="k-titel kopf-schrift">' + esc(titel) + '</h3><p class="hinweis-klein">' + esc(satz) + '</p>' + (knopf || '') + '</article>';
  }

  function zeigeKalender(such) {
    var d = kalDatum(such) || KAL.d || heute();
    main.innerHTML = seite('Nummer eins an deinem Tag', '#/', '<div class="wrap kal-seite">' + kalKopf(d) + '<section class="kal-erg" id="kal-erg" aria-live="polite">' + H.ladeHtml() + '</section></div>', true);
    kalZeichnen(d);
  }
  function kalDatum(such) {
    var d = null;
    try { d = new URLSearchParams(such || '').get('d'); } catch (e) { d = null; }
    return gueltig(d) ? d : null;
  }
  function kalKopf(d) {
    var max = heute();
    var jahre = '';
    for (var j = +max.slice(0, 4); j >= 1950; j--) jahre += '<option value="' + j + '"' + (j === +d.slice(0, 4) ? ' selected' : '') + '>' + j + '</option>';
    return '<section class="kal-kopf"><p class="kal-frage">Welcher Hit stand an diesem Tag auf Platz 1?</p>' +
      '<div class="kal-wahl"><button type="button" class="rund" data-kal="zurueck" aria-label="Vorige Ausgabe">' + icon('zurueck') + '</button>' +
      '<label class="kal-feld"><span class="vh">Datum wählen</span>' + icon('kalender') + '<input id="kal-d" type="date" min="' + ERSTES + '" max="' + max + '" value="' + d + '"></label>' +
      '<button type="button" class="rund dreh" data-kal="weiter" aria-label="Nächste Ausgabe">' + icon('zurueck') + '</button></div>' +
      '<p class="kal-lang" id="kal-lang">' + esc(lang(d)) + '</p>' +
      '<div class="kal-schnell"><button type="button" class="zweit-knopf" data-kal="heute">Heute</button>' +
      '<button type="button" class="zweit-knopf" data-kal="zufall">' + icon('zufall') + 'Zufall</button>' +
      '<label class="kal-jahr zweit-knopf"><span>Jahr</span><select id="kal-jahr" aria-label="Jahr wählen">' + jahre + '</select></label></div></section>';
  }
  function kalSetze(d) {
    if (!gueltig(d)) return;
    if (d < ERSTES) d = ERSTES;
    if (d > heute()) d = heute();
    try { history.replaceState(null, '', '#/kalender?d=' + d); } catch (e) { /* egal */ }
    var inp = document.getElementById('kal-d');
    if (inp && inp.value !== d) inp.value = d;
    var sel = document.getElementById('kal-jahr');
    if (sel) sel.value = d.slice(0, 4);
    kalZeichnen(d);
  }
  function kalZeichnen(d) {
    if (d < ERSTES) d = ERSTES;
    KAL.d = d;
    var tok = ++KAL.token;
    var el = document.getElementById('kal-lang');
    if (el) el.textContent = lang(d);
    H.setzeLook(lookJz(+d.slice(0, 4)));
    var erg = document.getElementById('kal-erg');
    var jz = nr1Jz(d);
    Promise.all([ladeNr1(jz), ladeJahre()]).then(function (r) {
      if (tok !== KAL.token || !document.getElementById('kal-erg')) return;
      kalErgebnis(r[0], r[1], d);
    }).catch(function () {
      if (tok !== KAL.token) return;
      if (erg) erg.innerHTML = H.offlineHtml('Diese Jahrzehnt-Liste ist');
    });
  }
  function kalErgebnis(dat, J, d) {
    var erg = document.getElementById('kal-erg');
    var h = '';
    var de = finde(dat, 'de', d);
    var lu = de ? null : luecke(dat, d);
    KAL.prev = null; KAL.next = null;
    if (de) {
      h += kalKarte(dat, 'de', de);
      KAL.prev = tagPlus(de.ab, -1); KAL.next = tagPlus(de.bis, 1);
    } else if (lu) {
      h += kalLeer('de', 'Keine Ausgabe', lu[2]);
      KAL.prev = tagPlus(lu[0], -1); KAL.next = tagPlus(lu[1], 1);
    } else if (d < J.de_ab) {
      h += kalLeer('de', 'Noch keine deutsche Hitparade', 'Die erste bundesweite Hitliste erschien für März 1954 – sie zählte, wie oft Platten in Musikboxen liefen.',
        '<a class="zweit-knopf" href="#/charts">Chartgeschichte lesen</a>');
    } else if (d > J.de_bis) {
      h += kalLeer('de', 'Noch nicht erschienen', 'Die Liste für diese Woche gibt es noch nicht. Stand des Archivs: Woche ab ' + kurz(tagPlus(J.de_bis, -6)) + '.',
        '<button type="button" class="zweit-knopf" data-kal-geh="' + J.de_bis + '">Neueste Ausgabe zeigen</button>');
      KAL.prev = J.de_bis;
    }
    if (dat.us || dat.uk) {
      var aus = [];
      ['us', 'uk'].forEach(function (land) {
        var x = finde(dat, land, d);
        if (x) {
          aus.push(kalKarte(dat, land, x));
          if (!KAL.prev) { KAL.prev = tagPlus(x.ab, -1); KAL.next = tagPlus(x.bis, 1); } // vor 1954: nach der US-Woche blättern
        } else if (land === 'uk' && d < J.uk_ab) {
          aus.push(kalLeer('uk', 'Noch keine britische Liste', 'Die erste britische Single-Liste erschien am 14. November 1952.'));
        } else if (land === 'us' && d < J.us_ab) {
          aus.push(kalLeer('us', 'Noch keine Ausgabe', 'Die erste Liste in diesem Archiv gilt ab ' + kurz(J.us_ab) + '.'));
          KAL.next = KAL.next || J.us_ab;
        }
      });
      if (aus.length) h += '<h3 class="kal-vergleich">Zum Vergleich: USA und Großbritannien</h3>' + aus.join('');
    }
    if (KAL.next && KAL.next > heute()) KAL.next = null;
    var j = +d.slice(0, 4);
    h += '<div class="kal-mehr"><a class="zweit-knopf" href="#/jahr/' + j + '">' + icon('buch') + 'Jahrbuch ' + j + '</a>' +
      '<a class="zweit-knopf" href="#/charts">' + icon('info') + 'Wie wird gezählt?</a></div>' +
      '<p class="hinweis-klein kal-hinweis">Gezählt wird pro Ausgabe, nicht pro Tag: Für jeden Tag gilt die Liste der Woche' + (j < 1971 ? ' (vor 1971: des Monats oder halben Monats)' : '') + ', in die er fällt. Nur die Nummer eins – keine kompletten Listen.</p>';
    erg.innerHTML = h;
    var b1 = document.querySelector('[data-kal="zurueck"]'), b2 = document.querySelector('[data-kal="weiter"]');
    if (b1) b1.disabled = !KAL.prev || KAL.prev < ERSTES;
    if (b2) b2.disabled = !KAL.next;
  }
  function kalZufall() {
    var a = utc('1954-03-01').getTime(), b = utc(heute()).getTime();
    var d = new Date(a + Math.floor(Math.random() * (b - a)));
    kalSetze(d.toISOString().slice(0, 10));
  }
  document.addEventListener('change', function (ev) {
    var t = ev.target;
    if (t.id === 'kal-d' && gueltig(t.value)) kalSetze(t.value);
    else if (t.id === 'kal-jahr') {
      var d = KAL.d || heute();
      var neu = t.value + d.slice(4);
      if (!gueltig(neu)) neu = t.value + '-02-28';
      kalSetze(neu);
    }
  });
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-kal], [data-kal-geh]');
    if (!b || H.basis() !== '/kalender') return;
    var w = b.getAttribute('data-kal');
    if (b.hasAttribute('data-kal-geh')) kalSetze(b.getAttribute('data-kal-geh'));
    else if (w === 'zurueck' && KAL.prev) kalSetze(KAL.prev);
    else if (w === 'weiter' && KAL.next) kalSetze(KAL.next);
    else if (w === 'heute') kalSetze(heute());
    else if (w === 'zufall') kalZufall();
  });
