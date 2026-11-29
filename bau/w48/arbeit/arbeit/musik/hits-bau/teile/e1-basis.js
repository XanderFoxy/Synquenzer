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
    'Billboard Best Sellers in Stores': 'US-Liste „Best Sellers in Stores“ (Verkäufe im Handel)',
    'Billboard Hot 100': 'US-Liste „Hot 100“',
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
