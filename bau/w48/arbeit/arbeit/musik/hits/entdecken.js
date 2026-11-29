/* Hit-Archiv – Entdecken: Wochen-Kalender, Jahrbuch, Künstler-Steckbriefe, Stil-Stammbaum, Chartgeschichte.
 * Wird von app.js erst geladen, wenn einer dieser Bereiche geöffnet wird. Ohne Bibliotheken.
 * Daten (alle erst bei Bedarf): daten/nr1-<jahrzehnt>.json, jahre.json, register.json,
 * kuenstler-<teil>.json, stile.json, geschichte.json.
 */
(function () {
  'use strict';
  var H = window.HA;
  if (!H) return;
  var esc = H.esc, icon = H.icon, main = H.main, norm = H.norm, sicher = H.sicher;

  var WOCHENTAG = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  var MONAT = H.MONATE;
  var ERSTES = '1950-01-01';
  var ART = { s: 'Solo', b: 'Band', p: 'Projekt' };
  var LISTE_NAME = {
    'Der Automatenmarkt (Boxen-Parade, Musikbox-Einsätze)': 'Boxen-Parade des „Automatenmarkts“ – gezählt wurden Einsätze in Musikboxen',
    'Musikmarkt (Hitparade)': 'Hitparade des „Musikmarkts“',
    'Media Control': 'Offizielle Single-Charts, ermittelt von Media Control',
    'GfK': 'Offizielle Deutsche Charts, ermittelt mit der GfK',
    'Best Sellers in Stores': 'US-Liste „Best Sellers in Stores“ (Verkäufe im Handel)',
    'Hot 100': 'US-Liste „Hot 100“',
    'NME-Chart (offizielle UK-Single-Chart der 1950er)': 'Britische Single-Charts (damals im „New Musical Express“)'
  };
  var LAND_LANG = { de: 'Deutschland', us: 'USA', uk: 'Großbritannien' };

  /* ---------- Datum ---------- */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function heute() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function utc(ds) { var p = ds.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function tagPlus(ds, n) { var d = utc(ds); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function gueltig(ds) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(ds || '')) return false;
    var d = utc(ds);
    return !isNaN(d) && d.toISOString().slice(0, 10) === ds;
  }
  function lang(ds) { var d = utc(ds); return WOCHENTAG[d.getUTCDay()] + ', ' + d.getUTCDate() + '. ' + MONAT[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); }
  function kurz(ds) { var p = ds.split('-'); return (+p[2]) + '.' + (+p[1]) + '.' + p[0]; }
  function kurzOhneJahr(ds) { var p = ds.split('-'); return (+p[2]) + '.' + (+p[1]) + '.'; }
  function spanne(ab, bis) {
    if (ab.slice(0, 4) === bis.slice(0, 4)) return kurzOhneJahr(ab) + ' – ' + kurz(bis);
    return kurz(ab) + ' – ' + kurz(bis);
  }
  function jzVon(j) { return Math.floor(j / 10) * 10; }
  function lookJz(j) { var z = jzVon(j); return z >= 1960 && z <= 2020 ? z : 0; }

  /* ---------- Laden ---------- */
  function ladeNr1(jz) {
    return H.json('daten/nr1-' + jz + '.json');
  }
  function nr1Jz(ds) { return Math.max(1950, Math.min(2020, jzVon(+ds.slice(0, 4)))); }
  var JAHRE = null;
  function ladeJahre() { return H.json('daten/jahre.json').then(function (j) { JAHRE = j; return j; }); }
  function ladeTeil(n) { return H.json('daten/kuenstler-' + n + '.json'); }
  function ladeStile() {
    return H.json('daten/stile.json').then(function (d) {
      if (!d._id) {
        d._id = {};
        d.s.forEach(function (s) { d._id[s.id] = s; });
        d._spur = {};
        d.spuren.forEach(function (sp, i) { d._spur[sp[0]] = { name: sp[1], farbe: sp[2], i: i }; });
      }
      return d;
    });
  }

  /* ---------- Bausteine ---------- */
  function seite(titel, zurueck, inhalt, klug) {
    return H.leiste(esc(titel), zurueck, klug !== false) + inhalt;
  }
  function fehler(titel, zurueck, satz) {
    main.innerHTML = seite(titel, zurueck, '<div class="wrap">' + H.offlineHtml(satz) + '</div>');
  }
  function laden(titel, zurueck) {
    main.innerHTML = seite(titel, zurueck, '<div class="wrap">' + H.ladeHtml() + '</div>');
  }
  function suchShop(t, a) { return 'https://music.apple.com/de/search?term=' + encodeURIComponent((a + ' ' + t).trim()); }
  function suchVideo(t, a) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent((a + ' ' + t).trim()); }
  function aussen(url, inhalt, klasse) {
    var u = sicher(url);
    if (!u) return '';
    return '<a class="' + (klasse || '') + '" href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + inhalt + '</a>';
  }
  function quelleName(u) {
    try {
      var url = new URL(u);
      var seg = decodeURIComponent(url.pathname.split('/').filter(Boolean).pop() || url.hostname).replace(/_/g, ' ');
      var sp = url.hostname.split('.')[0];
      return { t: seg, s: /^(de|en|fr|it|es|nl)$/.test(sp) ? sp : url.hostname.replace(/^www\./, '') };
    } catch (e) { return { t: u, s: '' }; }
  }
  function quellenHtml(qs) {
    qs = (qs || []).filter(function (q) { return sicher(Array.isArray(q) ? q[1] : q); });
    if (!qs.length) return '';
    return '<ul class="quellen">' + qs.map(function (q) {
      var u = Array.isArray(q) ? q[1] : q;
      var n = quelleName(u);
      var titel = Array.isArray(q) && q[0] ? q[0].replace(/^Quelle \((de|en)\):\s*/, '') : n.t;
      return '<li><a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + esc(titel) + '</a><small>' + esc(n.s) + '</small></li>';
    }).join('') + '</ul>';
  }
  function plakSi(si) {
    return si === 'g'
      ? '<span class="plak-si g">' + icon('pruef') + 'geprüft</span>'
      : '<span class="plak-si w">' + icon('wissen') + 'aus Wissen</span>';
  }
  // Zeile mit Liedverweis: ins Archiv (Liedkarte) oder – wenn nicht im Archiv – Videosuche
  function liedZeile(t, a, j, id, rechts) {
    if (id) {
      return '<a class="treffer-z" href="#/lied/' + esc(id) + '"><span class="farbe f' + Math.max(1960, Math.min(2020, jzVon(j || 1960))) + '"></span>' +
        '<span><b>' + esc(t) + '</b><span>' + esc(a) + '</span></span><span class="rechts"><strong>' + esc(j || '') + '</strong>' + (rechts || 'im Archiv') + '</span></a>';
    }
    return '<a class="treffer-z aussen" href="' + esc(suchVideo(t, a)) + '" target="_blank" rel="noopener noreferrer"><span class="farbe f-leer"></span>' +
      '<span><b>' + esc(t) + '</b><span>' + esc(a) + '</span></span><span class="rechts"><strong>' + esc(j || '') + '</strong>' + (rechts || 'Video suchen') + '</span></a>';
  }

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
    if (x.G > x.L) p.push('<span class="pille">insgesamt ' + x.G + ' ' + einh[1] + ' auf Platz 1</span>');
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

  /* ================= Künstler A–Z und Steckbriefe ================= */
  var AZ = { b: 'A', q: '' };
  var BUCHST = '#ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  function buchstabe(x) { var c = (x.s || '').charAt(0).toUpperCase(); return /[A-Z]/.test(c) ? c : '#'; }

  function zeigeAZ(such) {
    H.setzeLook(0);
    var p = null;
    try { p = new URLSearchParams(such || ''); } catch (e) { p = null; }
    var b = p && p.get('b');
    if (b && BUCHST.indexOf(b) >= 0) AZ.b = b;
    AZ.q = (p && p.get('q')) || '';
    laden('Künstler A–Z', '#/');
    H.ladeRegister().then(function (R) {
      if (H.basis() !== '/kuenstler') return;
      var zahl = {};
      R.k.forEach(function (x) { var c = buchstabe(x); zahl[c] = (zahl[c] || 0) + 1; });
      var h = '<section class="wrap jb-hero"><h2 class="kopf-schrift">Künstler A–Z</h2><p>' + R.k.length + ' Steckbriefe: erster Hit, was vorher war, Stil und alle Lieder im Archiv.</p>' +
        '<label class="suchfeld">' + icon('suche') + '<span class="vh">Interpreten filtern</span><input id="az-q" type="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Name filtern" value="' + esc(AZ.q) + '"></label></section>' +
        '<div class="filter"><div class="chips" role="group" aria-label="Anfangsbuchstabe">' + BUCHST.map(function (c) {
          return '<button type="button" class="chip" data-az="' + c + '" aria-pressed="' + (!AZ.q && AZ.b === c) + '"' + (zahl[c] ? '' : ' disabled') + '>' + (c === '#' ? '0–9' : c) + '</button>';
        }).join('') + '</div></div><div class="wrap"><div class="ergebnis-zeile" id="az-zahl"></div><div class="treffer" id="az-liste"></div></div>';
      main.innerHTML = seite('Künstler A–Z', '#/', h, true);
      azListe();
      var inp = document.getElementById('az-q');
      inp.addEventListener('input', function () { AZ.q = inp.value; azListe(); });
      var akt = main.querySelector('.chips [aria-pressed="true"]');
      if (akt) { var c = akt.parentNode; c.scrollLeft = akt.offsetLeft - c.clientWidth / 2; }
    }).catch(function () { fehler('Künstler A–Z', '#/', 'Das Künstler-Register ist'); });
  }
  function azListe() {
    var R = H.reg();
    var liste = document.getElementById('az-liste');
    if (!R || !liste) return;
    var toks = norm(AZ.q).split(' ').filter(Boolean);
    var L = R.k.filter(function (x) {
      if (toks.length) { for (var i = 0; i < toks.length; i++) { if (x.h.indexOf(toks[i]) < 0) return false; } return true; }
      return buchstabe(x) === AZ.b;
    }).sort(function (a, b) { return a.s < b.s ? -1 : a.s > b.s ? 1 : 0; });
    Array.prototype.forEach.call(document.querySelectorAll('[data-az]'), function (c) { c.setAttribute('aria-pressed', String(!toks.length && c.getAttribute('data-az') === AZ.b)); });
    document.getElementById('az-zahl').innerHTML = '<span>' + L.length + (L.length === 1 ? ' Interpret' : ' Interpreten') + (toks.length ? ' zu „' + esc(AZ.q) + '“' : ' unter ' + (AZ.b === '#' ? '0–9' : AZ.b)) + '</span>';
    liste.innerHTML = L.length ? L.slice(0, 400).map(function (x) {
      return '<a class="treffer-z" href="#/k/' + x.id + '"><span class="farbe f' + Math.max(1960, Math.min(2020, jzVon(x.j || 1960))) + '"></span><span><b>' + esc(x.n) + '</b><span>' +
        esc([ART[x.art], x.j ? 'erster Hit ' + x.j : ''].filter(Boolean).join(' · ')) + '</span></span><span class="rechts"><strong>' + x.z + '</strong>' + (x.z === 1 ? 'Lied' : 'Lieder') + '</span></a>';
    }).join('') : '<div class="leer"><b>Niemand gefunden</b>Andere Schreibweise oder nur einen Teil des Namens versuchen.</div>';
  }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-az]');
    if (!b) return;
    AZ.b = b.getAttribute('data-az'); AZ.q = '';
    var inp = document.getElementById('az-q');
    if (inp) inp.value = '';
    try { history.replaceState(null, '', '#/kuenstler?b=' + encodeURIComponent(AZ.b)); } catch (e) { /* egal */ }
    azListe();
  });

  function zeigeSteckbrief(kid) {
    laden('Steckbrief', '#/kuenstler', true);
    H.ladeRegister().then(function (R) {
      var x = R.kId[kid];
      if (!x) throw new Error('fehlt');
      return ladeTeil(x.teil).then(function (T) {
        if (H.basis() !== '/k/' + kid) return;
        var k = null;
        for (var i = 0; i < T.k.length; i++) { if (T.k[i].id === kid) { k = T.k[i]; break; } }
        if (!k) throw new Error('fehlt');
        steckbrief(k);
      });
    }).catch(function (e) {
      if (H.basis() !== '/k/' + kid) return;
      if (e && e.message === 'fehlt') {
        main.innerHTML = seite('Steckbrief', '#/kuenstler', '<div class="wrap"><div class="leer"><b>Steckbrief nicht gefunden</b>Vielleicht ist der Link veraltet.<br><a class="voll-knopf" href="#/kuenstler">Künstler A–Z</a></div></div>', true);
      } else fehler('Steckbrief', '#/kuenstler', 'Dieser Steckbrief ist');
    });
  }
  function steckbrief(k) {
    H.setzeLook(lookJz(k.j1 || (k.h[0] && k.h[0][2]) || 1960));
    var hs = k.h || [];
    var I = H.idx();
    var p = [];
    if (k.art) p.push('<span class="pille jahr">' + esc(k.artg || k.art) + '</span>');
    if (k.as) p.push('<span class="pille">' + (k.asx ? 'aktiv seit etwa ' : 'aktiv seit ') + k.as + '</span>');
    if (k.geb) p.push('<span class="pille">geboren ' + esc(k.geb) + '</span>');
    if (k.gest) p.push('<span class="pille">gestorben ' + esc(k.gest) + '</span>');
    p.push('<span class="pille">' + hs.length + (hs.length === 1 ? ' Lied' : ' Lieder') + ' im Archiv</span>');
    var h = '<section class="wrap sb-kopf"><h2 class="kopf-schrift sb-name">' + esc(k.n) + '</h2>' + (k.hk ? '<p class="sb-herkunft">' + icon('ort') + esc(k.hk) + '</p>' : '') +
      '<div class="zahlen">' + p.join('') + '</div></section><div class="wrap sb-raster">';
    // Erster Hit
    var e = k.eh;
    var passend = e ? hs.filter(function (x) { return norm(x[1]) === norm(e.t); })[0] : null;
    h += '<article class="karte sb-karte"><h3 class="sb-h">' + icon('platte') + 'Erster Hit in Deutschland</h3>';
    if (e) {
      var z = [];
      if (e.j) z.push(e.j);
      if (e.p) z.push('Platz ' + e.p);
      if (e.d) z.push('Einstieg ' + kurz(e.d));
      if (e.d1) z.push('Platz 1 ab ' + kurz(e.d1));
      h += '<p class="sb-hit kopf-schrift">„' + esc(e.t) + '“</p><p class="sb-meta">' + esc(z.join(' · ')) + (e.u ? ' <span class="plak-si w">' + icon('wissen') + 'unsicher</span>' : '') + '</p>' +
        (e.h ? '<p class="hinweis-klein">' + esc(e.h) + '</p>' : '') +
        (e.b ? '<p class="hinweis-klein">Beleg: ' + esc(e.b) + (e.ja ? ' · Jahr: ' + esc(e.ja) : '') + '</p>' : '');
      if (passend) h += '<a class="zweit-knopf" href="#/lied/' + passend[0] + '">' + icon('korb') + 'Liedkarte mit Kaufweg</a>';
    } else {
      h += '<p class="sb-hit kopf-schrift">Kein deutscher Chartplatz belegt</p>' + (hs[0] ? '<p class="sb-meta">Erster Hit im Archiv: „' + esc(hs[0][1]) + '“ (' + hs[0][2] + ')</p>' : '');
    }
    h += '</article>';
    // Vorher
    h += '<article class="karte sb-karte"><h3 class="sb-h">' + icon('zurueck') + 'Gab es sie schon vorher?</h3><p class="sb-antwort">' + esc(k.va || 'Nicht belegt.') + '</p>' +
      (k.vh && k.vh.length ? '<ul class="sb-liste">' + k.vh.map(function (v) { return '<li>' + esc(v) + '</li>'; }).join('') + '</ul>' : '') + '</article>';
    if (k.db) h += '<article class="karte sb-karte"><h3 class="sb-h">' + icon('pfeil') + 'Durchbruch</h3><p>' + esc(k.db) + '</p></article>';
    if (k.st && k.st.length) {
      h += '<article class="karte sb-karte"><h3 class="sb-h">' + icon('baum') + 'Stil</h3><div class="sb-stile">' + k.st.map(function (s) {
        return s[1] ? '<a class="stil-chip" href="#/stil/' + esc(s[1]) + '">' + esc(s[0]) + icon('pfeil') + '</a>' : '<span class="stil-chip aus">' + esc(s[0]) + '</span>';
      }).join('') + '</div><p class="hinweis-klein">Pfeil = im Stil-Stammbaum erklärt.</p></article>';
    }
    h += '</div><div class="wrap">';
    var v = k.v || {};
    var vurl = v.o || v.s;
    if (sicher(vurl)) h += aussen(vurl, icon('play') + (v.o ? 'Offizielles Video' : 'Video suchen') + (v.zt ? ': „' + esc(v.zt) + '“' : ''), 'voll-knopf sb-video');
    // Lieder
    h += '<h3 class="jb-titel">' + icon('korb') + 'Alle Lieder im Archiv</h3><div class="treffer">' + hs.map(function (x) {
      var r = I && I[x[0]];
      var rechts = r && r.bp ? 'Platz ' + r.bp + ' · ' + esc(r.ld.join('/')) : 'im Archiv';
      return liedZeile(x[1], k.n, x[2], x[0], rechts);
    }).join('') + '</div>';
    h += '<h3 class="jb-titel">' + icon('pruef') + 'Wie sicher?</h3><p>' + plakSi(k.si) + ' ' + (k.si === 'g' ? 'Angaben aus den verlinkten Quellen.' : 'Mindestens eine Angabe stammt nur aus allgemeinem Wissen – bitte als unsicher behandeln.') + '</p>' +
      (k.nb && k.nb.length ? '<p class="hinweis-klein">Nicht belegt: ' + esc(k.nb.join(', ')) + '.</p>' : '') +
      (k.hw ? '<p class="hinweis-klein">' + esc(k.hw) + '</p>' : '') +
      '<p class="hinweis-klein">Die Texte sind eigene kurze Zusammenfassungen. Fotos gibt es hier bewusst nicht (Bildrechte).</p>';
    if (k.q && k.q.length) h += '<h3 class="jb-titel">Quellen</h3>' + quellenHtml(k.q);
    h += '</div>';
    main.innerHTML = seite(k.n, '#/kuenstler', h, true);
    if (!I) H.ladeIndex().then(function () {
      if (H.basis() !== '/k/' + k.id) return;
      var J = H.idx();
      Array.prototype.forEach.call(main.querySelectorAll('.treffer a[href^="#/lied/"]'), function (a) {
        var r = J[a.getAttribute('href').slice(7)];
        var re = a.querySelector('.rechts');
        if (r && r.bp && re) re.innerHTML = '<strong>' + esc(r.j) + '</strong>Platz ' + r.bp + ' · ' + esc(r.ld.join('/'));
      });
    }).catch(function () { /* ohne Platz weiter */ });
  }

  /* ================= Stil-Stammbaum (gezeichnet als SVG, antippbar) ================= */
  var MESS = null;
  function textBreite(t, px, gew) {
    if (MESS === null) { try { MESS = document.createElement('canvas').getContext('2d') || false; } catch (e) { MESS = false; } }
    if (!MESS) return t.length * px * 0.58;
    MESS.font = (gew || 600) + ' ' + px + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif';
    return MESS.measureText(t).width;
  }
  function kurzName(s) { return s.n.replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+/g, ' ').trim(); }
  function xJahr(j) { return j < 1950 ? 16 + (j - 1890) * 5 : 316 + (j - 1950) * 21; }
  var PITCH = 46, PH = 30, ACHSE = 34;

  function baumLayout(D) {
    var K = {};
    D.s.forEach(function (s) {
      var n = kurzName(s);
      K[s.id] = { s: s, name: n, x: xJahr(s.j), w: Math.max(48, Math.ceil(textBreite(n, 12.5, 650)) + 24) };
    });
    var y = ACHSE, spuren = [];
    D.spuren.forEach(function (sp) {
      var lane = D.s.filter(function (s) { return s.sp === sp[0]; }).map(function (s) { return K[s.id]; })
        .sort(function (a, b) { return a.s.j - b.s.j || (a.name < b.name ? -1 : 1); });
      var reihen = [];
      lane.forEach(function (n) {
        var r = 0;
        while (r < reihen.length && reihen[r] + 10 > n.x) r++;
        reihen[r] = n.x + n.w;
        n.r = r;
      });
      var top = y + 24;
      lane.forEach(function (n) { n.y = top + n.r * PITCH + 7; });
      var hoehe = 24 + Math.max(1, reihen.length) * PITCH + 6;
      spuren.push({ id: sp[0], name: sp[1], farbe: sp[2], top: y, h: hoehe });
      y += hoehe;
    });
    var W = 0;
    Object.keys(K).forEach(function (id) { W = Math.max(W, K[id].x + K[id].w); });
    return { K: K, spuren: spuren, W: W + 24, H: y + 8 };
  }
  function kante(P, C) {
    var x1 = P.x + P.w, y1 = P.y + PH / 2, x2 = C.x, y2 = C.y + PH / 2;
    if (x2 < x1 + 14) {
      x1 = P.x + Math.min(P.w / 2, 40); y1 = C.y > P.y ? P.y + PH : P.y;
      return 'M' + x1 + ' ' + y1 + 'C' + x1 + ' ' + ((y1 + y2) / 2) + ' ' + (x2 - 24) + ' ' + y2 + ' ' + x2 + ' ' + y2;
    }
    var dx = Math.min(120, (x2 - x1) / 2);
    return 'M' + x1 + ' ' + y1 + 'C' + (x1 + dx) + ' ' + y1 + ' ' + (x2 - dx) + ' ' + y2 + ' ' + x2 + ' ' + y2;
  }
  function baumSvg(D, L) {
    var h = '<svg class="baum" width="' + L.W + '" height="' + L.H + '" style="width:' + L.W + 'px;height:' + L.H + 'px" viewBox="0 0 ' + L.W + ' ' + L.H + '" role="group" aria-label="Stammbaum der Stile, von links (alt) nach rechts (neu)">';
    L.spuren.forEach(function (sp, i) {
      h += '<rect x="0" y="' + sp.top + '" width="' + L.W + '" height="' + sp.h + '" fill="' + sp.farbe + '" opacity="' + (i % 2 ? '.05' : '.09') + '"/>';
      for (var x = 8; x < L.W - 200; x += 420) h += '<text class="b-spur" x="' + x + '" y="' + (sp.top + 17) + '" fill="' + sp.farbe + '">' + esc(sp.name) + '</text>';
    });
    for (var j = 1890; j <= 2020; j += 10) {
      if (j < 1950 && j % 20) continue;
      var x0 = xJahr(j);
      h += '<line class="b-linie" x1="' + x0 + '" y1="' + (ACHSE - 8) + '" x2="' + x0 + '" y2="' + L.H + '"/><text class="b-jahr" x="' + (x0 + 4) + '" y="20">' + j + '</text>';
    }
    h += '<g class="b-kanten">';
    D.s.forEach(function (s) {
      var C = L.K[s.id];
      s.w.forEach(function (r) {
        var P = L.K[r];
        if (!P) return;
        h += '<path d="' + kante(P, C) + '" stroke="' + D._spur[s.sp].farbe + '" data-a="' + r + '" data-b="' + s.id + '"/>';
      });
    });
    h += '</g><g class="b-knoten">';
    D.s.forEach(function (s) {
      var n = L.K[s.id], f = D._spur[s.sp].farbe;
      h += '<a href="#/stil/' + s.id + '" class="b-k" data-id="' + s.id + '" aria-label="' + esc(s.n + ', um ' + s.j) + '">' +
        '<rect class="b-hit" x="' + n.x + '" y="' + (n.y - 7) + '" width="' + n.w + '" height="44" fill="transparent"/>' +
        '<rect class="b-pille" x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + PH + '" rx="15" fill="' + f + '" stroke="' + f + '"/>' +
        '<text x="' + (n.x + 12) + '" y="' + (n.y + 19.5) + '">' + esc(n.name) + '</text></a>';
    });
    return h + '</g></svg>';
  }

  function zeigeStile(such) {
    H.setzeLook(0);
    var fokus = null;
    try { fokus = new URLSearchParams(such || '').get('s'); } catch (e) { fokus = null; }
    laden('Stil-Stammbaum', '#/');
    ladeStile().then(function (D) {
      if (H.basis() !== '/stile') return;
      var L = baumLayout(D);
      var h = '<section class="wrap jb-hero"><h2 class="kopf-schrift">Stil-Stammbaum</h2><p>' + D.s.length + ' Stile von ' + D.s[0].j + ' bis heute: Links liegen die Wurzeln, nach rechts geht die Zeit. Linien zeigen, woraus ein Stil entstand. Tippe auf einen Stil für Erklärung, Technik und Hits.</p>' +
        '<div class="b-legende">' + D.spuren.map(function (sp) { return '<span><i style="background:' + sp[2] + '"></i>' + esc(sp[1]) + '</span>'; }).join('') + '</div></section>' +
        '<div class="baum-rahmen" id="baum-rahmen" tabindex="0" aria-label="Stammbaum, seitlich verschiebbar">' + baumSvg(D, L) + '</div>' +
        '<p class="wrap hinweis-klein baum-tipp">Seitlich wischen, um durch die Zeit zu gehen. Stile haben fließende Grenzen – die Jahre sind Näherungen.</p>' +
        '<div class="wrap"><h3 class="jb-titel">Alle Stile nach Familie</h3>' + D.spuren.map(function (sp) {
          var l = D.s.filter(function (s) { return s.sp === sp[0]; }).sort(function (a, b) { return a.j - b.j; });
          return '<h4 class="b-fam"><i style="background:' + sp[2] + '"></i>' + esc(sp[1]) + '</h4><div class="sb-stile">' + l.map(function (s) {
            return '<a class="stil-chip" href="#/stil/' + s.id + '">' + esc(kurzName(s)) + '<small>' + s.j + '</small></a>';
          }).join('') + '</div>';
        }).join('') + '</div>';
      main.innerHTML = seite('Stil-Stammbaum', '#/', h, true);
      var rahmen = document.getElementById('baum-rahmen');
      if (fokus && L.K[fokus]) {
        baumFokus(fokus);
        var n = L.K[fokus];
        rahmen.scrollLeft = Math.max(0, n.x - rahmen.clientWidth / 2 + n.w / 2);
        var oben = rahmen.getBoundingClientRect().top + window.pageYOffset + n.y - window.innerHeight / 2;
        window.scrollTo(0, Math.max(0, oben));
      }
    }).catch(function () { fehler('Stil-Stammbaum', '#/', 'Der Stammbaum ist'); });
  }
  function baumFokus(id) {
    var svg = main.querySelector('svg.baum');
    if (!svg) return;
    svg.classList.add('fokus');
    Array.prototype.forEach.call(svg.querySelectorAll('.an'), function (e) { e.classList.remove('an'); });
    var k = svg.querySelector('.b-k[data-id="' + id + '"]');
    if (k) k.classList.add('an');
    Array.prototype.forEach.call(svg.querySelectorAll('path[data-a="' + id + '"], path[data-b="' + id + '"]'), function (p) {
      p.classList.add('an');
      var other = p.getAttribute('data-a') === id ? p.getAttribute('data-b') : p.getAttribute('data-a');
      var o = svg.querySelector('.b-k[data-id="' + other + '"]');
      if (o) o.classList.add('an', 'nah');
    });
  }

  /* ----- Ein Stil: Mini-Stammbaum (Wurzeln oben, Weiterentwicklung unten) ----- */
  var STIL_AKT = null;
  function chipBreite(s) { return Math.max(56, Math.ceil(textBreite(kurzName(s) + '  ' + s.j, 13, 650)) + 28); }
  function packe(liste, breite) {
    var reihen = [], akt = [], b = 0;
    liste.forEach(function (s) {
      var w = Math.min(chipBreite(s), breite);
      if (akt.length && b + 8 + w > breite) { reihen.push({ l: akt, b: b }); akt = []; b = 0; }
      akt.push({ s: s, w: w });
      b += (akt.length > 1 ? 8 : 0) + w;
    });
    if (akt.length) reihen.push({ l: akt, b: b });
    return reihen;
  }
  function miniBaum(D, s, breite) {
    breite = Math.max(260, breite);
    var oben = s.w.map(function (id) { return D._id[id]; }).filter(Boolean).sort(function (a, b) { return a.j - b.j; });
    var unten = s.e.map(function (id) { return D._id[id]; }).filter(Boolean).sort(function (a, b) { return a.j - b.j; });
    var RO = packe(oben, breite), RU = packe(unten, breite);
    var HIT = 44, VIS = 36, RG = 8, TITEL = 22, LUFT = 46;
    var y = 0, chips = [], linien = [];
    var h = '';
    function reihe(R, y0, wo) {
      R.forEach(function (r, ri) {
        var x = (breite - r.b) / 2;
        r.l.forEach(function (c) {
          chips.push({ s: c.s, x: x, y: y0 + ri * (HIT + RG), w: c.w, wo: wo });
          x += c.w + 8;
        });
      });
      return y0 + R.length * (HIT + RG) - RG;
    }
    y = TITEL;
    var obenEnde = oben.length ? reihe(RO, y, 'o') : y + 30;
    var mw = Math.min(breite, Math.ceil(textBreite(kurzName(s), 16, 800)) + 40);
    var mx = (breite - mw) / 2, my = obenEnde + LUFT;
    var mitteEnde = my + 48;
    var untenStart = mitteEnde + LUFT + TITEL;
    var untenEnde = unten.length ? reihe(RU, untenStart, 'u') : untenStart + 30;
    var H2 = untenEnde + 6;
    var farbe = D._spur[s.sp].farbe;
    h += '<svg class="mini-baum" width="' + breite + '" height="' + H2 + '" style="width:' + breite + 'px;height:' + H2 + 'px" viewBox="0 0 ' + breite + ' ' + H2 + '" role="group" aria-label="Wurzeln und Weiterentwicklung von ' + esc(s.n) + '">';
    h += '<text class="mb-titel" x="0" y="15">Wurzeln</text><text class="mb-titel" x="0" y="' + (mitteEnde + LUFT + 15) + '">Daraus entstand</text>';
    chips.forEach(function (c) {
      var cx = c.x + c.w / 2;
      if (c.wo === 'o') linien.push('<path d="M' + cx + ' ' + (c.y + HIT - 4) + 'C' + cx + ' ' + (my - 10) + ' ' + (breite / 2) + ' ' + (c.y + HIT + 10) + ' ' + (breite / 2) + ' ' + my + '" stroke="' + D._spur[c.s.sp].farbe + '"/>');
      else linien.push('<path d="M' + (breite / 2) + ' ' + mitteEnde + 'C' + (breite / 2) + ' ' + (c.y - 10) + ' ' + cx + ' ' + (mitteEnde + 10) + ' ' + cx + ' ' + (c.y + 4) + '" stroke="' + D._spur[c.s.sp].farbe + '"/>');
    });
    h += '<g class="mb-linien">' + linien.join('') + '</g>';
    if (!oben.length) h += '<text class="mb-leer" x="' + (breite / 2) + '" y="' + (TITEL + 20) + '" text-anchor="middle">Keine Vorstufe im Stammbaum</text>';
    if (!unten.length) h += '<text class="mb-leer" x="' + (breite / 2) + '" y="' + (untenStart + 20) + '" text-anchor="middle">Noch keine Weiterentwicklung im Stammbaum</text>';
    chips.forEach(function (c) {
      var f = D._spur[c.s.sp].farbe;
      h += '<a href="#/stil/' + c.s.id + '" class="mb-k" aria-label="' + esc(c.s.n + ', um ' + c.s.j) + '"><rect x="' + c.x + '" y="' + c.y + '" width="' + c.w + '" height="' + HIT + '" fill="transparent"/>' +
        '<rect class="b-pille" x="' + c.x + '" y="' + (c.y + 4) + '" width="' + c.w + '" height="' + VIS + '" rx="18" fill="' + f + '" stroke="' + f + '"/>' +
        '<text x="' + (c.x + c.w / 2) + '" y="' + (c.y + 27) + '" text-anchor="middle">' + esc(kurzName(c.s)) + '<tspan class="mb-j" dx="6">' + c.s.j + '</tspan></text></a>';
    });
    h += '<rect class="mb-mitte" x="' + mx + '" y="' + my + '" width="' + mw + '" height="48" rx="24" fill="' + farbe + '"/>' +
      '<text class="mb-mitte-t" x="' + (breite / 2) + '" y="' + (my + 30) + '" text-anchor="middle">' + esc(kurzName(s)) + '</text>';
    return h + '</svg>';
  }
  function zeigeStil(id) {
    H.setzeLook(0);
    laden('Stil', '#/stile');
    ladeStile().then(function (D) {
      if (H.basis() !== '/stil/' + id) return;
      var s = D._id[id];
      if (!s) {
        main.innerHTML = seite('Stil', '#/stile', '<div class="wrap"><div class="leer"><b>Stil nicht gefunden</b><a class="voll-knopf" href="#/stile">Zum Stammbaum</a></div></div>');
        return;
      }
      STIL_AKT = s.id;
      var sp = D._spur[s.sp];
      var h = '<section class="wrap sb-kopf"><span class="pille b-pill"><i style="background:' + sp.farbe + '"></i>' + esc(sp.name) + '</span><h2 class="kopf-schrift sb-name">' + esc(s.n) + '</h2>' +
        '<p class="sb-herkunft">' + icon('ort') + 'entstanden um ' + s.j + (s.o ? ' · ' + esc(s.o) : '') + '</p></section>' +
        '<div class="wrap"><div class="mini-rahmen" id="mini-baum"></div>' +
        '<a class="zweit-knopf" href="#/stile?s=' + s.id + '">' + icon('baum') + 'Im ganzen Stammbaum zeigen</a></div><div class="wrap sb-raster">';
      h += '<article class="karte sb-karte"><h3 class="sb-h">' + icon('info') + 'Was war neu?</h3><p>' + esc(s.nw) + '</p>' + (s.h ? '<p class="hinweis-klein">' + esc(s.h) + '</p>' : '') + '</article>';
      if (s.te && s.te.length) h += '<article class="karte sb-karte"><h3 class="sb-h">' + icon('platte') + 'Technik</h3><ul class="sb-liste">' + s.te.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></article>';
      h += '</div><div class="wrap">';
      function lieder(titel, L) {
        if (!L || !L.length) return '';
        return '<h3 class="jb-titel">' + icon('play') + titel + '</h3><div class="treffer">' + L.map(function (x) { return liedZeile(x[0], x[1], x[2], x[3] || null); }).join('') + '</div>';
      }
      h += lieder('Wegbereiter', s.wb) + lieder('Typische Hits', s.th);
      h += '<p class="hinweis-klein">Mit „im Archiv“ markierte Lieder führen zur Liedkarte mit Kaufweg; die übrigen öffnen eine Videosuche.</p>';
      if (s.k && s.k.length) {
        h += '<h3 class="jb-titel">' + icon('person') + 'Interpreten im Archiv</h3><div class="sb-stile">' + s.k.map(function (k) {
          return '<a class="stil-chip" href="#/k/' + esc(k[0]) + '">' + esc(k[1]) + '</a>';
        }).join('') + '</div>' + (s.kn > s.k.length ? '<p class="hinweis-klein">und ' + (s.kn - s.k.length) + ' weitere – in der Suche den Stil eingeben oder die Steckbriefe öffnen.</p>' : '');
      }
      if (s.q && s.q.length) h += '<h3 class="jb-titel">Zum Weiterlesen</h3>' + quellenHtml(s.q);
      h += '<p class="hinweis-klein">Eigene Kurzbeschreibung. Stile haben fließende Grenzen; Jahr und Ort sind Näherungen.</p></div>';
      main.innerHTML = seite(s.n, '#/stile', h);
      miniZeichnen(D);
    }).catch(function () { fehler('Stil', '#/stile', 'Der Stammbaum ist'); });
  }
  function miniZeichnen(D) {
    var el = document.getElementById('mini-baum');
    if (!el || !STIL_AKT) return;
    el.innerHTML = miniBaum(D, D._id[STIL_AKT], el.clientWidth || 360);
  }
  var miniTimer = 0;
  window.addEventListener('resize', function () {
    clearTimeout(miniTimer);
    miniTimer = setTimeout(function () {
      if (/^\/stil\//.test(H.basis() || '')) ladeStile().then(miniZeichnen).catch(function () { /* egal */ });
    }, 150);
  });

  /* ================= Chartgeschichte kurz erklärt ================= */
  function zeigeGeschichte() {
    H.setzeLook(0);
    laden('Chartgeschichte', '#/');
    H.json('daten/geschichte.json').then(function (G) {
      if (H.basis() !== '/charts') return;
      var h = '<section class="wrap jb-hero"><h2 class="kopf-schrift">Chartgeschichte kurz erklärt</h2><p>Seit wann es die Hitparade gibt, wer zählt – und warum es eine Nummer eins der Woche gibt, aber keine des Tages.</p></section>' +
        '<div class="wrap"><div class="g-fakten">' +
        '<div class="g-fakt"><b class="kopf-schrift">1954</b><span>Im März erscheint die erste bundesweite Hitliste.</span></div>' +
        '<div class="g-fakt"><b class="kopf-schrift">1971</b><span>Ab 4. Januar gibt es jede Woche eine neue Liste.</span></div>' +
        '<div class="g-fakt"><b class="kopf-schrift">100</b><span>Plätze hat die Single-Liste seit August 1989.</span></div></div>' +
        '<h3 class="jb-titel">' + icon('kalender') + 'Seit wann?</h3>' +
        '<p>Die erste bundesweite deutsche Hitliste gilt für März 1954. Sie zählte, wie oft Platten in Musikboxen in Gaststätten liefen – Radio-Hitparaden und Verkaufszahlen spielten damals noch keine Rolle. Erste Nummer eins: „Wir, wir, wir haben ein Klavier“.</p>' +
        '<h3 class="jb-titel">' + icon('person') + 'Wer zählt?</h3><ol class="g-weg">' +
        '<li><b>1954 – Musikboxen</b><span>Die Fachzeitschrift „Der Automatenmarkt“ wertet die Einsätze in Musikboxen aus.</span></li>' +
        '<li><b>1959 – „Musikmarkt“</b><span>Die neue Zeitschrift übernimmt; gezählt werden Musikboxen, Platten- und Notenverkauf, Radio und Live-Kapellen. Ab 1965 nur noch Plattenverkäufe.</span></li>' +
        '<li><b>1977 – Media Control</b><span>Ab der Liste vom 29. August 1977 ermittelt die Firma Media Control die Charts im Auftrag des Verbands der Plattenfirmen (heute Bundesverband Musikindustrie).</span></li>' +
        '<li><b>2003 bis heute – mit der GfK</b><span>2003 steigt die Gesellschaft für Konsumforschung ein, 2013 übernimmt sie ganz; seit 2014 heißt die Firma GfK Entertainment.</span></li>' +
        '<li><b>2014 – Streams zählen mit</b><span>Ab 3. Januar 2014 fließen bezahlte Streams in die Single-Charts ein.</span></li></ol>' +
        '<h3 class="jb-titel">' + icon('zufall') + 'Wöchentlich – nicht täglich</h3>' +
        '<p>Gezählt wird immer über einen ganzen Zeitraum. Deshalb gibt es keine offizielle Nummer eins eines einzelnen Tages: Für jeden Tag gilt die Liste der Woche, in die er fällt. Vor 1971 war der Zeitraum länger – bis 1964 ein Monat, 1965 bis 1970 ein halber Monat. Seit 2005 beginnt die Chartwoche am Freitag (vorher am Montag).</p>' +
        '<p class="hinweis-klein">Vorsicht bei Listen mit „Wochencharts seit 1956“: Vor 1971 gab es keine Wochenlisten – solche Werte sind aus den Monats- und Halbmonatslisten hochgerechnet.</p>' +
        '<h3 class="jb-titel">' + icon('platte') + 'Und in den USA und Großbritannien?</h3>' +
        '<p>In den USA gab es bis August 1958 mehrere gleichrangige Listen (Verkäufe im Handel, Radio-Einsätze, Musikboxen). Der Kalender zeigt für diese Zeit die Verkaufsliste, ab 4. August 1958 die „Hot 100“. Die erste britische Single-Liste erschien am 14. November 1952 im „New Musical Express“.</p>' +
        '<h3 class="jb-titel">' + icon('pruef') + 'Was dieses Archiv zeigt</h3><ul class="sb-liste">' +
        '<li>Nur die Nummer eins je Ausgabe – keine kompletten Wochenlisten, denn die gehören den Chart-Erstellern.</li>' +
        '<li>Ab 1977 führt ein Knopf zur offiziellen Wochenliste. Die Adresse folgt dem dort belegten Muster; die Seite war bei der Recherche nicht erreichbar und ist nicht live geprüft.</li>' +
        '<li>Grundlage sind die Nummer-eins-Listen der deutschen und englischen Wikipedia, Woche für Woche miteinander abgeglichen. Wo sie sich widersprechen, steht ein Hinweis.</li></ul>' +
        '<h3 class="jb-titel">' + icon('buch') + 'Zeitleiste</h3><ol class="g-zeit">' + G.g.map(function (g) {
          return '<li><b>' + (g[0] || '–') + '</b><span>' + esc(g[1]) + (sicher(g[2]) ? ' ' + aussen(g[2], 'Quelle', 'quelle-link') : '') + '</span></li>';
        }).join('') + '</ol>' +
        '<div class="kal-mehr"><a class="voll-knopf" href="#/kalender">' + icon('kalender') + 'Nummer eins an deinem Tag</a><a class="zweit-knopf" href="#/jahrbuch">' + icon('buch') + 'Jahrbuch</a></div></div>';
      main.innerHTML = seite('Chartgeschichte', '#/', h);
    }).catch(function () { fehler('Chartgeschichte', '#/', 'Die Chartgeschichte ist'); });
  }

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
