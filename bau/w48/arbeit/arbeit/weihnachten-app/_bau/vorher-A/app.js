/* Weihnachtszeit – App-Logik (ohne Framework, ohne Build) */
(function () {
  'use strict';
  var VERSION = '1';

  // ---------- Kleine Helfer ----------
  var $ = function (s, w) { return (w || document).querySelector(s); };
  var $$ = function (s, w) { return Array.prototype.slice.call((w || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function speicherLesen(k, std) { try { var v = localStorage.getItem(k); return v == null ? std : JSON.parse(v); } catch (e) { return std; } }
  function speicherSchreiben(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* privat/voll: dann eben nur im Speicher */ } }
  function ico(id, cls) { return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function host(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return u; } }
  function quellenHtml(liste) {
    var q = (liste || []).filter(Boolean);
    if (!q.length) return '';
    return '<div class="quellen"><span>Quellen</span>' + q.map(function (x) {
      var url = typeof x === 'string' ? x : (x.url || x.beleg);
      if (!url) return '';
      var titel = typeof x === 'string' ? '' : String(x.titel || x.name || '').replace(/^Wikipedia \((de|en)\):\s*/, '');
      return '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + ico('i-link') + '<span>' + esc(titel ? titel + ' · ' + host(url) : host(url)) + '</span></a>';
    }).join('') + '</div>';
  }
  function rng(seed) { var s = seed >>> 0; return function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  var toastZeit = 0;
  function hinweis(text, ms) {
    var t = $('#toast'); t.textContent = text; t.classList.add('zeigen');
    clearTimeout(toastZeit); toastZeit = setTimeout(function () { t.classList.remove('zeigen'); }, ms || 3400);
  }

  // ---------- Datum (immer deutsche Zeit) ----------
  var MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  var TAGE = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  var ORDNUNG = ['Erster', 'Zweiter', 'Dritter', 'Vierter'];
  function tn(y, m, d) { return Math.round(Date.UTC(y, m - 1, d) / 864e5); }
  function ausTn(n) { var t = new Date(n * 864e5); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }; }
  function wtag(n) { return new Date(n * 864e5).getUTCDay(); }
  function datumLang(n, mitJahr) { var a = ausTn(n); return TAGE[wtag(n)] + ', ' + a.d + '. ' + MONATE[a.m - 1] + (mitJahr ? ' ' + a.y : ''); }
  function datumKurz(n) { var a = ausTn(n); return a.d + '.' + a.m + '.'; }
  var vorschauTag = null;
  (function () {
    try {
      var q = new URLSearchParams(location.search).get('datum');
      if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) { var p = q.split('-').map(Number); vorschauTag = tn(p[0], p[1], p[2]); }
    } catch (e) { /* ohne Vorschau */ }
  })();
  function heute() {
    if (vorschauTag != null) return vorschauTag;
    try {
      var teile = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
      var g = function (t) { for (var i = 0; i < teile.length; i++) if (teile[i].type === t) return +teile[i].value; return 0; };
      return tn(g('year'), g('month'), g('day'));
    } catch (e) { var d = new Date(); return tn(d.getFullYear(), d.getMonth() + 1, d.getDate()); }
  }
  // 4. Advent = letzter Sonntag vor dem 25.12. (also spätestens der 24.12.), 1. Advent drei Wochen davor
  function advente(jahr) { var h = tn(jahr, 12, 24); var a4 = h - wtag(h); return [a4 - 21, a4 - 14, a4 - 7, a4]; }
  function lage(T) {
    var a = ausTn(T);
    if ((a.m === 12 && a.d >= 24) || (a.m === 1 && a.d <= 6)) {
      var j = a.m === 12 ? a.y : a.y - 1;
      return { modus: 'weihnachten', jahr: j, A: advente(j), kerzen: 4, adventHeute: 0, T: T, a: a };
    }
    var A = advente(a.y);
    if (T >= A[0]) {
      var k = A.filter(function (x) { return x <= T; }).length;
      return { modus: 'advent', jahr: a.y, A: A, kerzen: k, adventHeute: A.indexOf(T) + 1, T: T, a: a };
    }
    return { modus: 'vor', jahr: a.y, A: A, kerzen: 0, adventHeute: 0, T: T, a: a };
  }
  // Kalenderjahr der Türchen: Juli–Dezember = dieses Jahr, Januar–Juni = letztes Jahr (dann ist alles offen)
  function kalJahr(T) { var a = ausTn(T); return a.m >= 7 ? a.y : a.y - 1; }
  function tuerTag(T, n) { return tn(kalJahr(T), 12, n); }
  function tuerOffenErlaubt(T, n) { return T >= tuerTag(T, n); }

  // ---------- Daten (erst laden, wenn gebraucht) ----------
  var ladeCache = {};
  function lade(name, optional) {
    if (!ladeCache[name]) {
      ladeCache[name] = fetch('daten/' + name + '.json').then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }).catch(function (e) {
        if (optional) return null;
        delete ladeCache[name]; throw e;
      });
    }
    return ladeCache[name];
  }
  function ladeFehler(ziel, nochmal) {
    ziel.innerHTML = '<div class="leer"><p>Das konnte gerade nicht geladen werden. Beim ersten Öffnen braucht die App einmal Internet – danach geht sie auch offline.</p><button class="knopf" type="button">Nochmal versuchen</button></div>';
    $('button', ziel).addEventListener('click', nochmal);
  }

  // ---------- Adventskranz (SVG) ----------
  var KERZEN_WINKEL = [120, 205, 290, 25]; // Reihenfolge: 1. vorne links, 2. hinten links, 3. hinten rechts, 4. vorne rechts
  function zweigPfad() {
    var d = 'M0 0Q32 -3 66 0';
    for (var k = 0; k < 12; k++) {
      var x = 3 + k * 5.2, l = 13.5 - k * 0.55;
      d += 'M' + x.toFixed(1) + ' -.6l' + (l * 0.5).toFixed(1) + ' ' + (-l * 0.82).toFixed(1);
      d += 'M' + x.toFixed(1) + ' .6l' + (l * 0.5).toFixed(1) + ' ' + (l * 0.82).toFixed(1);
    }
    return d + 'M64 0l7 -2M64 0l7 2';
  }
  function schleife(x, y, s, rot) {
    return '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + rot + ') scale(' + s.toFixed(2) + ')" class="schleife">' +
      '<path d="M-3 3C-9 22 -15 36 -22 50L-12 47L-7 56C0 38 2 22 2 4Z" fill="url(#band2)" stroke="#e6be6c" stroke-width=".8"/>' +
      '<path d="M3 3C10 21 18 33 25 46L15 45L12 54C4 37 1 21 -1 4Z" fill="url(#band2)" stroke="#e6be6c" stroke-width=".8"/>' +
      '<path d="M0 0C-24 -24 -48 -10 -42 6C-37 19 -14 11 0 0Z" fill="url(#band)" stroke="#e6be6c" stroke-width="1"/>' +
      '<path d="M0 0C24 -24 48 -10 42 6C37 19 14 11 0 0Z" fill="url(#band)" stroke="#e6be6c" stroke-width="1"/>' +
      '<path d="M-6 -4C-20 -14 -32 -8 -30 0" fill="none" stroke="rgba(255,190,180,.45)" stroke-width="2.2" stroke-linecap="round"/>' +
      '<ellipse rx="7.5" ry="8.5" fill="url(#band)" stroke="#e6be6c" stroke-width="1"/></g>';
  }
  function baueKranz(L) {
    var R = rng(20261129);
    var cx = 300, cy = 322, rx = 205, ry = 80;
    var teile = [];
    var FARBEN = ['#0b3022', '#10432f', '#16563b', '#1d6947', '#287a53', '#3a8c63'];
    var N = 176;
    for (var i = 0; i < N; i++) {
      var th = (i / N) * Math.PI * 2 + (R() - 0.5) * 0.1;
      var u = R() * 2 - 1;
      var rr = 1 + u * 0.25;
      var x = cx + rx * rr * Math.cos(th);
      var y = cy + ry * rr * Math.sin(th) - (1 - u * u) * 15;
      var aus = Math.atan2(ry * Math.sin(th), rx * Math.cos(th)) * 180 / Math.PI;
      var rot = u < -0.55 ? aus + 180 + (R() - 0.5) * 90 : aus + (R() - 0.5) * 120;
      var tiefe = (Math.sin(th) + 1) / 2;
      var s = (0.6 + R() * 0.45) * (0.82 + 0.2 * tiefe);
      var hell = Math.floor(R() * 3) + (u < 0.2 ? 1 : 0) + (tiefe > 0.5 ? 1 : 0) + (i % 9 === 0 ? 1 : 0);
      teile.push({ y: y, s: '<use href="#zw" transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + rot.toFixed(0) + ') scale(' + s.toFixed(2) + ' ' + (s * 0.8).toFixed(2) + ')" color="' + FARBEN[Math.min(5, hell)] + '"/>' });
      if (i % 7 === 3) teile.push({ y: y + 0.1, s: '<use href="#zw" transform="translate(' + x.toFixed(1) + ' ' + (y - 3).toFixed(1) + ') rotate(' + (rot + 25).toFixed(0) + ') scale(' + (s * 0.7).toFixed(2) + ' ' + (s * 0.55).toFixed(2) + ')" color="#9cc2b0" opacity=".55"/>' });
    }
    function aufRing(gradWinkel, uu) {
      var t = gradWinkel * Math.PI / 180; var r2 = 1 + uu * 0.25;
      return { x: cx + rx * r2 * Math.cos(t), y: cy + ry * r2 * Math.sin(t) - (1 - uu * uu) * 15 - 6, tiefe: (Math.sin(t) + 1) / 2 };
    }
    // Beeren, Kugeln, Zapfen
    [12, 52, 98, 142, 186, 228, 268, 318, 352].forEach(function (w, j) {
      var p = aufRing(w, (R() - 0.5) * 0.8), s = 0.8 + 0.3 * p.tiefe, g = '';
      [[-6, 2], [5, 3], [0, -5]].forEach(function (o) { g += '<circle cx="' + (p.x + o[0] * s).toFixed(1) + '" cy="' + (p.y + o[1] * s).toFixed(1) + '" r="' + (5.6 * s).toFixed(1) + '" fill="url(#beere)"/><circle cx="' + (p.x + o[0] * s - 1.8 * s).toFixed(1) + '" cy="' + (p.y + o[1] * s - 1.8 * s).toFixed(1) + '" r="' + (1.4 * s).toFixed(1) + '" fill="#fff" opacity=".75"/>'; });
      teile.push({ y: p.y + 4, s: g });
      if (j % 2 === 0) {
        var q = aufRing(w + 17, (R() - 0.5) * 0.6), ks = 0.85 + 0.3 * q.tiefe;
        teile.push({ y: q.y + 5, s: '<g transform="translate(' + q.x.toFixed(1) + ' ' + q.y.toFixed(1) + ') scale(' + ks.toFixed(2) + ')"><rect x="-3" y="-13" width="6" height="4" rx="1" fill="#c9a160"/><circle r="10" fill="url(#kugel)"/><ellipse cx="-3.5" cy="-3.5" rx="3" ry="2" fill="#fff" opacity=".7"/></g>' });
      }
    });
    [70, 176, 300].forEach(function (w) {
      var p = aufRing(w + 8, 0.35), s = 0.8 + 0.35 * p.tiefe, g = '<g transform="translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ') rotate(' + (w % 2 ? 60 : -50) + ') scale(' + s.toFixed(2) + ')"><ellipse rx="9" ry="15" fill="#4e2c12"/>';
      for (var k = -10; k <= 10; k += 5) g += '<path d="M-8 ' + k + 'Q0 ' + (k + 5) + ' 8 ' + k + '" fill="none" stroke="#9a6533" stroke-width="1.6"/>';
      teile.push({ y: p.y + 6, s: g + '</g>' });
    });
    // Schleifen zwischen den Kerzen
    [72, 162, 248, 337].forEach(function (w) {
      var p = aufRing(w, 0.55), s = 0.62 + 0.5 * p.tiefe;
      teile.push({ y: p.y + 30, s: schleife(p.x, p.y + 4, s, (w > 180 ? -8 : 6)) });
    });
    // Kerzen
    var hoehe0 = 150, licht = '', flammen = [];
    var ende = tn(L.jahr + 1, 1, 6);
    KERZEN_WINKEL.forEach(function (w, idx) {
      var t = w * Math.PI / 180;
      var x = cx + rx * Math.cos(t), yb = cy + ry * Math.sin(t) - 12;
      var s = 0.8 + 0.2 * ((Math.sin(t) + 1) / 2);
      var an = L.modus === 'weihnachten' || (L.modus === 'advent' && idx < L.kerzen);
      var gebrannt = 0;
      if (L.modus !== 'vor') gebrannt = Math.max(0, Math.min(L.T, ende) - L.A[idx]);
      var h = hoehe0 - Math.min(34, gebrannt * 1.3);
      var verz = (-idx * 0.83).toFixed(2) + 's';
      var g = '<g class="kerze' + (an ? ' brennt' : '') + '" data-i="' + idx + '" transform="translate(' + x.toFixed(1) + ' ' + yb.toFixed(1) + ') scale(' + s.toFixed(3) + ')" role="button" tabindex="0" aria-label="Kerze ' + (idx + 1) + (an ? ', brennt' : ', noch aus') + '">' +
        '<rect x="-40" y="' + (-h - 78) + '" width="80" height="' + (h + 92) + '" fill="transparent"/>' +
        '<rect x="-22" y="' + (-h) + '" width="44" height="' + (h + 6) + '" rx="3" fill="url(#wachs)"/>' +
        '<rect x="-22" y="' + (-h) + '" width="44" height="' + (h + 6) + '" rx="3" fill="url(#wachsLicht)"/>' +
        '<ellipse cy="' + (-h) + '" rx="22" ry="6" fill="#df5752"/>' +
        (an ? '<ellipse cy="' + (-h + 0.5) + '" rx="15" ry="3.6" fill="#ffc6a8" opacity=".75"/>' : '') +
        (gebrannt > 1 ? '<path d="M-15 ' + (-h + 2) + 'q2 9 .5 17q-2.2 4.5 -4.2 0q-.6 -9 .2 -17z" fill="#d8484a"/><path d="M12 ' + (-h + 3) + 'q1.6 6 .4 11q-1.8 3 -3.4 0q-.3 -6 .4 -11z" fill="#d8484a"/>' : '') +
        '<path d="M0 ' + (-h - 1) + 'q-1 -5 .6 -10" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linecap="round"/>' +
        '</g>';
      teile.push({ y: yb - 6, s: g });
      // Flammen liegen als eigene kleine Ebenen über dem (ruhenden) Kranz-Bild: so flackern sie auf der Grafikkarte,
      // ohne dass der ganze Kranz bei jedem Bild neu gezeichnet werden muss.
      flammen.push({ i: idx, x: x, y: yb + s * (-h - 9), s: s, an: an, verz: verz });
      if (an) licht += '<ellipse cx="' + x.toFixed(1) + '" cy="' + (yb + 4).toFixed(1) + '" rx="' + (86 * s).toFixed(0) + '" ry="' + (30 * s).toFixed(0) + '" fill="url(#bodenlicht)"/>';
    });
    teile.sort(function (a, b) { return a.y - b.y; });
    var defs = '<defs>' +
      '<g id="zw"><path d="' + zweigPfad() + '" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></g>' +
      '<radialGradient id="schatten"><stop offset="0" stop-color="#000" stop-opacity=".12"/><stop offset=".5" stop-color="#000" stop-opacity=".22"/><stop offset=".72" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="tisch" cy=".4"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".16"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="beere" cx=".35" cy=".35"><stop offset="0" stop-color="#ff7a6a"/><stop offset=".5" stop-color="#c0141f"/><stop offset="1" stop-color="#5a0610"/></radialGradient>' +
      '<radialGradient id="kugel" cx=".35" cy=".35"><stop offset="0" stop-color="#fff6d2"/><stop offset=".45" stop-color="#e6be6c"/><stop offset="1" stop-color="#7a4c16"/></radialGradient>' +
      '<linearGradient id="band" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8333a"/><stop offset=".55" stop-color="#9e1f27"/><stop offset="1" stop-color="#5e0d16"/></linearGradient>' +
      '<linearGradient id="band2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a121b"/><stop offset=".5" stop-color="#b8262e"/><stop offset="1" stop-color="#6a0f18"/></linearGradient>' +
      '<linearGradient id="wachs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5c0c12"/><stop offset=".22" stop-color="#a8252b"/><stop offset=".42" stop-color="#d84a4a"/><stop offset=".58" stop-color="#c23537"/><stop offset="1" stop-color="#560a11"/></linearGradient>' +
      '<linearGradient id="wachsLicht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".35"/><stop offset=".35" stop-color="#ffd9a0" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>' +
      '<radialGradient id="schein"><stop offset="0" stop-color="#ffd98a" stop-opacity=".7"/><stop offset=".35" stop-color="#ffb347" stop-opacity=".25"/><stop offset="1" stop-color="#ff9a2e" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="flammeG" cx=".5" cy=".85" r=".75"><stop offset="0" stop-color="#fffef5"/><stop offset=".3" stop-color="#ffe9a3"/><stop offset=".62" stop-color="#ffab3d"/><stop offset="1" stop-color="#ff6a1a" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="kernG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf0"/><stop offset=".75" stop-color="#fff2c8"/><stop offset="1" stop-color="#8fb6ff"/></linearGradient>' +
      '<radialGradient id="bodenlicht"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".42"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="sternSchein"><stop offset="0" stop-color="#fff2c0" stop-opacity=".8"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="sternG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8dc"/><stop offset="1" stop-color="#d9a648"/></linearGradient>' +
      '</defs>';
    var stern = '<g class="weihnachtsstern" transform="translate(300 52)"><circle r="58" fill="url(#sternSchein)"/>' +
      '<path d="M0 -30L6.5 -9L28 -9L10.5 4L17 25L0 12L-17 25L-10.5 4L-28 -9L-6.5 -9Z" fill="url(#sternG)" stroke="#fff3c4" stroke-width="1"/>' +
      '<path d="M0 -46V-34M0 30V44M-44 0H-32M32 0H44" stroke="#ffe7a0" stroke-width="1.6" stroke-linecap="round" opacity=".7"/></g>';
    var grund = '<ellipse cx="300" cy="356" rx="290" ry="104" fill="url(#schatten)"/>' + (L.kerzen ? '<ellipse cx="300" cy="318" rx="150" ry="50" fill="url(#tisch)"/>' : '') +
      '<path fill-rule="evenodd" fill="#08261b" d="M' + (cx - 252) + ' ' + cy + 'a252 108 0 1 0 504 0a252 108 0 1 0 -504 0ZM' + (cx - 148) + ' ' + (cy - 8) + 'a148 48 0 1 0 296 0a148 48 0 1 0 -296 0Z"/>';
    return '<svg viewBox="0 0 600 470" role="img" aria-label="Adventskranz mit ' + L.kerzen + ' brennenden Kerzen" class="' + (L.modus === 'weihnachten' ? 'weihnachten' : '') + '">' + defs + stern + grund +
      teile.map(function (t) { return t.s; }).join('') + '<g pointer-events="none">' + licht + '</g></svg>' + flammenEbene(flammen);
  }
  // Prozent-Lage im 600×470-Bild
  function lageProzent(x, y, b, h) { return 'left:' + (x / 6).toFixed(3) + '%;top:' + (y / 4.7).toFixed(3) + '%;width:' + (b / 6).toFixed(3) + '%;height:' + (h / 4.7).toFixed(3) + '%'; }
  function flammenEbene(fl) {
    var FLAMME = 'M0 -46C6 -30 10 -18 9 -9C8 -2 4 2 0 2C-4 2 -8 -2 -9 -9C-10 -18 -6 -30 0 -46Z';
    var HEISS = 'M0 -62C9 -40 14 -24 12 -12C10 -3 5 3 0 3C-5 3 -10 -3 -12 -12C-14 -24 -9 -40 0 -62Z';
    var KERN = 'M0 -21C3 -13 5 -7 4 -2.5C3 .8 1.5 2 0 2C-1.5 2 -3 .8 -4 -2.5C-5 -7 -3 -13 0 -21Z';
    var FUNKEN = [[-3, -40, 2.2, -14], [2, -44, 1.8, 10], [0, -36, 1.6, -4], [4, -38, 2, 18]];
    return '<div class="flammen" aria-hidden="true">' + fl.map(function (f) {
      var s = f.s, x = f.x, y = f.y, svg = function (cls, d, fill) {
        return '<svg class="fl-teil ' + cls + '" viewBox="-14 -64 28 68" style="' + lageProzent(x - 14 * s, y - 64 * s, 28 * s, 68 * s) + ';animation-delay:' + f.verz + '"><path d="' + d + '" fill="' + fill + '"/></svg>';
      };
      return '<div class="fl-k' + (f.an ? ' brennt' : '') + '" data-i="' + f.i + '">' +
        '<i class="fl-teil fl-schein" style="' + lageProzent(x - 66 * s, y - 82 * s, 132 * s, 132 * s) + ';animation-delay:' + f.verz + '"></i>' +
        svg('fl-heiss', HEISS, 'url(#flammeG)') + svg('fl-flamme', FLAMME, 'url(#flammeG)') + svg('fl-kern', KERN, 'url(#kernG)') +
        FUNKEN.map(function (k) { return '<i class="fl-teil fl-funke" style="' + lageProzent(x + (k[0] - k[2]) * s, y + (k[1] - k[2]) * s, 2 * k[2] * s, 2 * k[2] * s) + ';--fx:' + k[3] + 'px"></i>'; }).join('') +
        '</div>';
    }).join('') + '</div>';
  }
  function kerzeAntippen(g, L) {
    var i = +g.getAttribute('data-i');
    if (g.classList.contains('brennt')) {
      var f = document.querySelector('.fl-k[data-i="' + i + '"]');
      [g, f].forEach(function (el) { if (!el) return; el.classList.remove('glimmt'); el.getBoundingClientRect(); el.classList.add('glimmt'); });
      setTimeout(function () { g.classList.remove('glimmt'); if (f) f.classList.remove('glimmt'); }, 1400);
      return;
    }
    g.classList.remove('wackelt'); g.getBoundingClientRect(); g.classList.add('wackelt');
    setTimeout(function () { g.classList.remove('wackelt'); }, 500);
    var ziel = L.A[i];
    if (L.modus === 'vor' && ziel < L.T) ziel = advente(L.jahr + 1)[i];
    var rest = ziel - L.T;
    hinweis('Die ' + (i + 1) + '. Kerze wird am ' + (i + 1) + '. Advent angezündet – ' + datumLang(ziel, ausTn(ziel).y !== L.a.y) + (rest > 0 ? ' (in ' + rest + (rest === 1 ? ' Tag' : ' Tagen') + ')' : '') + '.');
  }

  // ---------- Startseite ----------
  var aktuelleLage = null;
  function kerzeKlein(an) {
    return '<svg class="punkt" viewBox="0 0 26 34" aria-hidden="true">' + (an ? '<circle cx="13" cy="8" r="8" fill="#ffcf7a" opacity=".35"/><path d="M13 1.5c3 3.5 4 6 3.5 8-.4 1.7-1.8 2.5-3.5 2.5s-3.1-.8-3.5-2.5c-.5-2 .5-4.5 3.5-8z" fill="#ffd98a"/>' : '<path d="M13 9v3" stroke="#6b6458" stroke-width="1.6"/>') +
      '<rect x="7.5" y="12" width="11" height="20" rx="1.6" fill="' + (an ? '#c23336' : '#5a3a3a') + '"/><ellipse cx="13" cy="12" rx="5.5" ry="1.6" fill="' + (an ? '#df5752' : '#6e4a4a') + '"/></svg>';
  }
  function kerzenText(k) { return ['', 'die erste Kerze brennt', 'zwei Kerzen brennen', 'drei Kerzen brennen', 'alle vier Kerzen brennen'][k]; }
  var EXTRAS = [
    { titel: 'Zum 1. Advent', sub: 'Wie der Adventskranz entstand', href: '#welt/ursprung/adventskranz' },
    { titel: 'Zum 2. Advent', sub: 'Wer war der Nikolaus wirklich?', href: '#welt/ursprung/nikolaus-santa' },
    { titel: 'Zum 3. Advent', sub: 'Wie der Adventskalender entstand', href: '#welt/ursprung/adventskalender' },
    { titel: 'Zum 4. Advent', sub: 'Seit wann es Weihnachtsmärkte gibt', href: '#welt/ursprung/weihnachtsmarkt' }
  ];
  function zeigeStart() {
    var T = heute(), L = lage(T); aktuelleLage = L;
    var kranz = $('#kranz');
    kranz.innerHTML = baueKranz(L);
    kranz.setAttribute('aria-label', 'Adventskranz: ' + (L.kerzen ? L.kerzen + (L.kerzen === 1 ? ' Kerze brennt' : ' Kerzen brennen') : 'noch keine Kerze brennt'));
    $$('.kerze', kranz).forEach(function (g) {
      g.addEventListener('click', function () { kerzeAntippen(g, L); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); kerzeAntippen(g, L); } });
    });
    $('#k-datum').textContent = datumLang(T, true);
    var titel = 'Adventszeit', status = '', a = L.a;
    var H = tn(L.jahr, 12, 24);
    if (L.modus === 'weihnachten') {
      titel = 'Frohe Weihnachten';
      if (a.m === 12 && a.d === 24) status = 'Heute ist Heiligabend – alle vier Kerzen brennen.';
      else if (a.m === 12 && a.d === 25) status = 'Erster Weihnachtsfeiertag – alle Kerzen brennen.';
      else if (a.m === 12 && a.d === 26) status = 'Zweiter Weihnachtsfeiertag.';
      else if (a.m === 12 && a.d === 31) status = 'Silvester – morgen beginnt das neue Jahr.';
      else if (a.m === 1 && a.d === 1) status = 'Neujahr – ein gutes neues Jahr!';
      else if (a.m === 1 && a.d === 6) status = 'Heilige Drei Könige – der letzte Tag der Weihnachtszeit.';
      else status = 'Zwischen den Jahren – die Weihnachtszeit dauert bis zum 6. Januar.';
    } else if (L.modus === 'advent') {
      if (L.adventHeute) { titel = ORDNUNG[L.adventHeute - 1] + ' Advent'; status = 'Heute ist der ' + L.adventHeute + '. Advent – ' + kerzenText(L.kerzen) + '.'; }
      else {
        status = L.kerzen + '. Adventswoche · ' + kerzenText(L.kerzen) + '.';
        if (L.kerzen < 4) status += ' Nächster Advent: ' + datumLang(L.A[L.kerzen]) + '.';
        else status += ' Bald ist Heiligabend.';
      }
    } else {
      var bis = L.A[0] - T;
      if (a.m <= 6) { titel = 'Ein neues Jahr'; status = 'Der Kranz ruht. Der nächste 1. Advent ist am ' + datumLang(L.A[0], true) + ' – noch ' + bis + ' Tage.'; }
      else { titel = 'Bald ist Advent'; status = 'Noch ' + bis + (bis === 1 ? ' Tag' : ' Tage') + ' bis zum 1. Advent (' + datumLang(L.A[0]) + ').'; }
    }
    $('#k-titel').textContent = titel;
    $('#k-status').textContent = status;
    // Countdown
    var zahl = $('#k-zahl'), zt = $('#k-zahl-text'), zs = $('#k-zahl-sub');
    if (L.modus === 'weihnachten') {
      var bisKoenige = tn(L.jahr + 1, 1, 6) - T;
      zahl.innerHTML = ico('i-stern'); zahl.classList.remove('lang'); zahl.firstChild.style.cssText = 'width:34px;height:34px';
      zt.textContent = (a.m === 12 && a.d === 24) ? 'Heute ist Heiligabend' : 'Weihnachtszeit';
      zs.textContent = bisKoenige > 0 ? 'bis zum 6. Januar · noch ' + bisKoenige + (bisKoenige === 1 ? ' Tag' : ' Tage') : 'heute ist der letzte Tag';
    } else {
      var n = H - T;
      zahl.textContent = n; zahl.classList.toggle('lang', n > 99);
      zt.textContent = n === 1 ? 'Tag bis Heiligabend' : 'Tage bis Heiligabend';
      zs.textContent = n === 1 ? 'Morgen ist Heiligabend!' : 'noch ' + n + '-mal schlafen';
    }
    // Die vier Adventssonntage
    $('#k-advente').innerHTML = L.A.map(function (d, i) {
      var an = L.modus === 'weihnachten' || (L.modus === 'advent' && i < L.kerzen);
      return '<li class="' + (an ? 'an' : '') + (d === T ? ' heute' : '') + '">' + kerzeKlein(an) + '<strong>' + (i + 1) + '. Advent</strong><span>' + datumKurz(d) + '</span></li>';
    }).join('');
    // Heutiges Türchen
    var kt = $('#k-heute-titel'), ks = $('#k-heute-sub'), kb = $('#k-heute');
    var kj = kalJahr(T), erst = tn(kj, 12, 1), letzt = tn(kj, 12, 24);
    if (T < erst) {
      var r = erst - T;
      kt.textContent = 'Heutiges Türchen';
      ks.textContent = 'Das erste Türchen öffnet sich am ' + datumLang(erst) + ' – ' + (r === 1 ? 'morgen' : r === 2 ? 'übermorgen' : 'in ' + r + ' Tagen') + '.';
      kb.dataset.ziel = '#kalender';
    } else if (T <= letzt) {
      var nr = ausTn(T).d;
      kt.textContent = 'Heutiges Türchen: Nr. ' + nr;
      ks.textContent = tuerIstOffen(nr) ? 'Schon offen – nochmal ansehen' : 'Tippe, um es zu öffnen';
      kb.dataset.ziel = '#kalender/heute';
      lade('kalender').then(function (k) { if (tuerIstOffen(nr)) ks.textContent = k.tuerchen[nr - 1].titel; }).catch(function () {});
    } else {
      kt.textContent = 'Adventskalender';
      ks.textContent = 'Alle 24 Türchen sind offen – zum Nachlesen.';
      kb.dataset.ziel = '#kalender';
    }
    // Extra-Karte an Adventssonntagen und zu Weihnachten
    var ex = $('#k-extra'), e = null;
    if (L.modus === 'advent' && L.adventHeute) e = EXTRAS[L.adventHeute - 1];
    else if (L.modus === 'weihnachten') e = { titel: 'Stille Nacht', sub: 'Wie das berühmteste Weihnachtslied entstand', href: '#lieder/stille-nacht' };
    if (e) { ex.hidden = false; ex.href = e.href; $('#k-extra-titel').textContent = e.titel; $('#k-extra-sub').textContent = e.sub; } else ex.hidden = true;
    var fuss = 'Kerzen und Türchen richten sich nach der deutschen Zeit. Version ' + VERSION;
    if (navigator.serviceWorker && navigator.serviceWorker.controller) fuss += ' · offline bereit';
    $('#k-fuss').textContent = fuss;
  }

  // ---------- Adventskalender ----------
  // Lückenlose, unregelmäßige Anordnungen (vorberechnet mit _bau/kalender-layout.js): [Spalte, Zeile, Breite, Höhe] für Tür 1–24
  var LAYOUT = {"4":[[4,2,1,2],[1,3,1,1],[4,8,1,1],[2,3,1,2],[2,6,1,1],[3,8,1,2],[1,9,1,1],[1,4,1,1],[2,1,2,1],[1,6,1,1],[2,9,1,1],[3,3,1,1],[3,6,1,2],[4,9,1,1],[1,1,1,1],[4,6,1,2],[3,2,1,1],[1,5,2,1],[1,2,1,1],[1,7,1,2],[2,2,1,1],[2,7,1,2],[4,1,1,1],[3,4,2,2]],"6":[[4,4,1,2],[5,1,1,1],[6,4,1,1],[3,4,1,2],[1,1,1,1],[5,2,1,2],[6,5,1,1],[1,6,1,1],[1,2,2,1],[5,5,1,1],[2,1,1,1],[6,3,1,1],[2,5,1,2],[4,3,1,1],[5,4,1,1],[3,2,2,1],[1,5,1,1],[6,1,1,2],[4,1,1,1],[5,6,2,1],[3,3,1,1],[3,6,2,1],[3,1,1,1],[1,3,2,2]],"12":[[6,1,1,2],[8,3,1,1],[9,3,1,1],[11,1,2,1],[2,2,1,1],[7,2,2,1],[4,1,1,1],[1,2,1,1],[9,1,2,1],[5,1,1,1],[2,3,1,1],[10,3,1,1],[3,3,2,1],[8,1,1,1],[1,1,1,1],[3,1,1,2],[7,3,1,1],[9,2,2,1],[1,3,1,1],[4,2,2,1],[7,1,1,1],[5,3,2,1],[2,1,1,1],[11,2,2,2]]};
  var ART = {
    wissen: { name: 'Wissen', ico: 'i-stern' }, gedicht: { name: 'Gedicht', ico: 'i-gedicht' }, rezept: { name: 'Backen & Kochen', ico: 'i-loeffel' },
    tradition: { name: 'Brauch', ico: 'i-kerze' }, lied: { name: 'Lied', ico: 'i-lied' }, basteln: { name: 'Basteln', ico: 'i-schere' }, raetsel: { name: 'Rätsel', ico: 'i-frage' }
  };
  var offeneImSpeicher = null;
  function offenSchluessel() { return 'wz-tueren-' + kalJahr(heute()); }
  function offeneListe() {
    if (!offeneImSpeicher) offeneImSpeicher = vorschauTag != null ? [] : speicherLesen(offenSchluessel(), []);
    if (!Array.isArray(offeneImSpeicher)) offeneImSpeicher = [];
    return offeneImSpeicher;
  }
  function tuerIstOffen(n) { return offeneListe().indexOf(n) >= 0; }
  function tuerMerken(n) { var l = offeneListe(); if (l.indexOf(n) < 0) { l.push(n); if (vorschauTag == null) speicherSchreiben(offenSchluessel(), l); } }
  var kalDaten = null;
  function zeigeKalender(rest) {
    var gitter = $('#kal-gitter');
    var T = heute(), kj = kalJahr(T), erst = tn(kj, 12, 1);
    var sub = $('#kal-sub');
    if (T < erst) { var r = erst - T; sub.textContent = 'Das erste Türchen öffnet sich ' + (r === 1 ? 'morgen' : r === 2 ? 'übermorgen' : 'in ' + r + ' Tagen') + '.'; }
    else if (T <= tn(kj, 12, 24)) sub.textContent = 'Heute ist Türchen ' + ausTn(T).d + ' dran.';
    else sub.textContent = 'Alle 24 Türchen sind offen.';
    $('#kal-hinweis').textContent = 'Jedes Türchen öffnet sich an seinem Tag (deutsche Zeit). Geöffnete Türchen merkt sich dieses Gerät.' + (vorschauTag != null ? ' Vorschau: nichts wird gespeichert.' : '');
    function fertig(k) {
      kalDaten = k;
      if (!gitter.dataset.gebaut || gitter.dataset.gebaut !== String(T)) baueTueren(gitter, k, T);
      ordneTueren();
      if (rest[0] === 'heute') {
        history.replaceState(null, '', '#kalender');
        var nr = ausTn(T).d;
        if (T >= erst && T <= tn(kj, 12, 24)) {
          var tuer = gitter.querySelector('[data-tag="' + nr + '"]');
          tuer.scrollIntoView({ block: 'center', behavior: 'smooth' });
          setTimeout(function () { tuerAntippen(tuer); }, 420);
        } else hinweis('Heute gibt es kein Türchen – der Kalender läuft vom 1. bis 24. Dezember.');
      } else if (/^\d+$/.test(rest[0] || '')) {
        history.replaceState(null, '', '#kalender');
        var t2 = gitter.querySelector('[data-tag="' + (+rest[0]) + '"]'); if (t2) setTimeout(function () { tuerAntippen(t2); }, 200);
      }
    }
    if (kalDaten) fertig(kalDaten);
    else {
      gitter.innerHTML = '<div class="laden">Türchen werden geholt …</div>';
      lade('kalender').then(fertig).catch(function () { ladeFehler(gitter, function () { zeigeKalender(rest); }); });
    }
  }
  function baueTueren(gitter, k, T) {
    gitter.dataset.gebaut = String(T);
    var html = '';
    for (var n = 1; n <= 24; n++) {
      var t = k.tuerchen[n - 1], art = ART[t.art] || ART.wissen;
      var erlaubt = tuerOffenErlaubt(T, n), offen = erlaubt && tuerIstOffen(n);
      var istHeute = T === tuerTag(T, n);
      var farbe = (n * 5 + (n % 3)) % 4;
      html += '<div class="tuer ' + (offen ? 'offen' : 'zu') + (istHeute ? ' heute' : '') + (n === 24 ? ' gross' : '') + '" data-tag="' + n + '" data-f="' + farbe + '" role="button" tabindex="0" aria-label="Türchen ' + n + (offen ? ', offen: ' + esc(t.titel) : erlaubt ? ', kann geöffnet werden' : ', noch zu') + '">' +
        '<div class="tuer-innen">' + ico(art.ico) + (offen ? '<span class="ti-titel">' + esc(t.titel) + '</span>' : '<span class="ti-titel"></span>') + '</div>' +
        '<div class="tuer-fluegel">' + ico(n % 2 ? 'i-flocke' : 'i-stern', 'tf-deko') + '<span class="tf-zahl">' + n + '</span><span class="tf-knauf"></span></div></div>';
    }
    gitter.innerHTML = html;
    $$('.tuer', gitter).forEach(function (el) {
      el.addEventListener('click', function () { tuerAntippen(el); });
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tuerAntippen(el); } });
    });
  }
  function ordneTueren() {
    var gitter = $('#kal-gitter'); if (!gitter || !gitter.firstElementChild || !gitter.querySelector('.tuer')) return;
    var sp = parseInt(getComputedStyle(gitter).getPropertyValue('--sp'), 10) || 4;
    var lay = LAYOUT[sp] || LAYOUT[4];
    var w = gitter.clientWidth, gap = parseFloat(getComputedStyle(gitter).columnGap) || 8;
    var zelle = (w - gap * (sp - 1)) / sp;
    var zeile = zelle * 1.14;
    if (sp === 12) zeile = Math.min(zelle * 1.3, Math.max(58, (window.innerHeight - 210) / 3));
    zeile = Math.max(58, Math.min(150, zeile));
    gitter.style.setProperty('--zeile', zeile.toFixed(0) + 'px');
    $$('.tuer', gitter).forEach(function (el) {
      var p = lay[+el.dataset.tag - 1];
      el.style.gridColumn = p[0] + ' / span ' + p[2];
      el.style.gridRow = p[1] + ' / span ' + p[3];
    });
  }
  function tuerAntippen(el) {
    var n = +el.dataset.tag, T = heute();
    if (!tuerOffenErlaubt(T, n)) {
      el.classList.remove('wackelt'); el.getBoundingClientRect(); el.classList.add('wackelt');
      setTimeout(function () { el.classList.remove('wackelt'); }, 520);
      var d = tuerTag(T, n), r = d - T;
      hinweis('Noch ein bisschen Geduld! Türchen ' + n + ' öffnet sich am ' + datumLang(d) + ' – ' + (r === 1 ? 'also morgen' : r === 2 ? 'also übermorgen' : 'in ' + r + ' Tagen') + '.');
      return;
    }
    if (!el.classList.contains('offen')) {
      tuerMerken(n);
      var t = kalDaten.tuerchen[n - 1];
      $('.ti-titel', el).textContent = t.titel;
      el.classList.add('oeffnet'); el.classList.remove('zu');
      el.getBoundingClientRect();
      el.classList.add('offen');
      el.setAttribute('aria-label', 'Türchen ' + n + ', offen: ' + t.titel);
      setTimeout(function () { el.classList.remove('oeffnet'); }, 1000);
      setTimeout(function () { zeigeTuerInhalt(n); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 50 : 760);
    } else zeigeTuerInhalt(n);
  }
  function liedFinden(titel) {
    var norm = function (s) { return String(s || '').toLowerCase().replace(/[^a-zäöüß0-9]+/g, ' ').trim(); };
    var z = norm(titel);
    return Promise.all([lade('lieder-artikel'), lade('lieder', true)]).then(function (r) {
      var alle = (r[0] || []).map(function (a) { return { id: a.id, titel: a.titel }; }).concat(liederListe(r[1]));
      for (var i = 0; i < alle.length; i++) if (norm(alle[i].titel) === z || norm(alle[i].titel).indexOf(z) === 0 || z.indexOf(norm(alle[i].titel)) === 0) return alle[i];
      return null;
    }).catch(function () { return null; });
  }
  function zeigeTuerInhalt(n) {
    var t = kalDaten.tuerchen[n - 1], art = ART[t.art] || ART.wissen;
    var html = '<div class="blatt-kopf"><span class="kk-symbol">' + ico(art.ico) + '</span><div><span class="marke">' + n + '. Dezember · ' + art.name + '</span>' +
      '<h2 id="blatt-titel">' + esc(t.titel) + '</h2></div></div>' + '<p>' + esc(t.inhalt) + '</p>';
    if (t.loesung) html += '<button class="knopf leise" type="button" id="loesung-knopf">' + ico('i-frage') + 'Lösung zeigen</button><div class="loesung" id="loesung" hidden><ol>' + t.loesung.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ol></div>';
    var knoepfe = [];
    [t.verweis, t.verweis_2].forEach(function (v, i) {
      if (!v) return;
      var g = v.indexOf('g-') === 0;
      knoepfe.push('<a class="knopf' + (i ? ' leise' : '') + '" data-verweis="' + esc(v) + '" href="#' + (g ? 'gedichte/' : 'rezepte/') + esc(v) + '">' + ico(g ? 'i-gedicht' : 'i-loeffel') + '<span>' + (g ? 'Zum Gedicht' : 'Zum Rezept') + '</span></a>');
    });
    if (t.lied) knoepfe.push('<a class="knopf' + (knoepfe.length ? ' leise' : '') + '" id="lied-knopf" href="#lieder/suche/' + encodeURIComponent(t.lied) + '">' + ico('i-lied') + '<span>Lied: ' + esc(t.lied) + '</span></a>');
    if (knoepfe.length) html += '<div class="knopf-reihe">' + knoepfe.join('') + '</div>';
    html += quellenHtml(t.quelle);
    oeffneBlatt(html);
    var lk = $('#loesung-knopf');
    if (lk) lk.addEventListener('click', function () { $('#loesung').hidden = false; lk.hidden = true; });
    // Beschriftungen der Verweise nachladen
    $$('[data-verweis]').forEach(function (a) {
      var v = a.dataset.verweis, g = v.indexOf('g-') === 0;
      lade(g ? 'gedichte' : 'rezepte').then(function (liste) {
        var x = liste.filter(function (e) { return e.id === v; })[0];
        if (x) $('span', a).textContent = g ? 'Gedicht: ' + x.titel.replace(/\s*\(.*\)$/, '') + ' (' + x.autor + ')' : 'Rezept: ' + x.name;
      }).catch(function () {});
    });
    if (t.lied) liedFinden(t.lied).then(function (l) { var k = $('#lied-knopf'); if (k && l) k.href = '#lieder/' + encodeURIComponent(l.id); });
  }

  // ---------- Blatt ----------
  var blattOffen = false;
  function oeffneBlatt(html) {
    var b = $('#blatt'); $('#blatt-inhalt').innerHTML = html; b.hidden = false; blattOffen = true;
    $('.blatt-karte', b).scrollTop = 0;
    setTimeout(function () { var z = $('.blatt-zu', b); if (z) z.focus({ preventScroll: true }); }, 30);
  }
  function schliesseBlatt() { if (!blattOffen) return; $('#blatt').hidden = true; blattOffen = false; }
  $$('[data-zu]').forEach(function (el) { el.addEventListener('click', schliesseBlatt); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') schliesseBlatt(); });

  // ---------- Gerüste: Welt, Lieder, Rezepte, Gedichte ----------
  var filter = speicherLesen('wz-filter', {});
  function filterSetzen(k, v) { filter[k] = v; speicherSchreiben('wz-filter', filter); }
  function zurueck(href, text) { return '<a class="rund-knopf" href="' + href + '" data-zurueck aria-label="' + esc(text || 'Zurück') + '">' + ico('i-zurueck') + '</a>'; }
  function liste(items, f) { return items.map(f).join(''); }
  function abschnitt(titel, innen) { return '<div class="karte"><div class="abschnitt-titel" style="margin-top:0">' + esc(titel) + '</div>' + innen + '</div>'; }
  function mitLaden(ziel, namen, f) {
    ziel.innerHTML = '<div class="laden">Einen Moment …</div>';
    Promise.all(namen.map(function (n) { return n.charAt(0) === '?' ? lade(n.slice(1), true) : lade(n); }))
      .then(function (d) { f.apply(null, d); })
      .catch(function () { ladeFehler(ziel, function () { mitLaden(ziel, namen, f); }); });
  }
  var SICHER = { belegt: 'belegt', umstritten: 'umstritten', legende: 'Legende' };

  function zeigeWelt(rest) {
    var ziel = $('#welt-inhalt');
    var seg = rest[0] === 'ursprung' ? 'ursprung' : rest[0] === 'dazu' ? 'dazu' : 'laender';
    $$('#v-welt .segmente a').forEach(function (a) { a.classList.toggle('aktiv', a.dataset.seg === seg); a.setAttribute('aria-selected', a.dataset.seg === seg); });
    mitLaden(ziel, ['welt'], function (w) {
      if (seg === 'laender' && rest[0] === 'land' && rest[1]) return landDetail(ziel, w, rest[1]);
      if (seg === 'laender') return laenderListe(ziel, w);
      if (seg === 'ursprung' && rest[1]) return ursprungDetail(ziel, w, rest[1]);
      if (seg === 'ursprung') {
        ziel.innerHTML = '<p class="hinweis-klein" style="margin-top:0">Woher die Bräuche kommen – ehrlich markiert: belegt, umstritten oder Legende.</p><div class="raster">' + liste(w.ursprung, function (u) {
          return '<a class="karte" href="#welt/ursprung/' + u.id + '"><h3>' + esc(u.thema) + '</h3><p>' + esc(u.jahr) + ' · ' + esc(u.ort) + '</p><div class="zeile-klein"><span class="pille ' + u.sicherheit + '">' + (SICHER[u.sicherheit] || u.sicherheit) + '</span></div></a>';
        }) + '</div>';
        return;
      }
      if (rest[1]) return dazuDetail(ziel, w, rest[1]);
      ziel.innerHTML = '<div class="raster">' + liste(w.dazu, function (d) {
        return '<a class="karte" href="#welt/dazu/' + d.id + '"><h3>' + esc(d.thema) + '</h3><p>' + esc(d.text.length > 120 ? d.text.slice(0, 117).replace(/\s+\S*$/, '') + ' …' : d.text) + '</p></a>';
      }) + '</div>';
    });
  }
  function laenderListe(ziel, w) {
    var regionen = [];
    w.laender.forEach(function (l) { if (regionen.indexOf(l.region) < 0) regionen.push(l.region); });
    var akt = filter.region && regionen.indexOf(filter.region) >= 0 ? filter.region : 'alle';
    function zeichne() {
      var l = w.laender.filter(function (x) { return akt === 'alle' || x.region === akt; });
      $('.raster', ziel).innerHTML = liste(l, function (x) {
        return '<a class="karte" href="#welt/land/' + x.iso2 + '"><span class="kuerzel">' + esc(x.iso2) + '</span><h3>' + esc(x.land) + '</h3><p class="gruss">' + esc(x.gruss) + '</p><div class="zeile-klein"><span>' + esc(x.datum) + '</span></div></a>';
      });
      $$('.chip', ziel).forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.r === akt); });
    }
    ziel.innerHTML = '<div class="chips">' + ['alle'].concat(regionen).map(function (r) { return '<button class="chip" type="button" data-r="' + esc(r) + '">' + (r === 'alle' ? 'Alle ' + w.laender.length : esc(r)) + '</button>'; }).join('') + '</div><div class="raster"></div>';
    $$('.chip', ziel).forEach(function (c) { c.addEventListener('click', function () { akt = c.dataset.r; filterSetzen('region', akt); zeichne(); }); });
    zeichne();
  }
  function landDetail(ziel, w, iso) {
    var x = w.laender.filter(function (l) { return l.iso2 === iso; })[0];
    if (!x) { ziel.innerHTML = '<div class="leer">Dieses Land gibt es hier nicht.</div>'; return; }
    ziel.innerHTML = '<article class="detail"><div class="detail-kopf">' + zurueck('#welt', 'Zurück zu den Ländern') + '<div><span class="marke">' + esc(x.region) + ' · ' + esc(x.datum) + '</span><h2>' + esc(x.land) + '</h2></div></div>' +
      '<div class="karte"><p class="gruss" style="font-size:20px;margin:0">' + esc(x.gruss) + '</p>' + (x.gruss_umschrift ? '<p style="margin:4px 0 0;color:var(--text-leise)">gesprochen etwa: ' + esc(x.gruss_umschrift) + '</p>' : '') + '</div>' +
      abschnitt('So wird gefeiert', '<p style="margin:0">' + esc(x.wie_man_feiert) + '</p>') +
      (x.besonderheiten && x.besonderheiten.length ? abschnitt('Besonderheiten', '<ul>' + liste(x.besonderheiten, function (b) { return '<li>' + esc(b) + '</li>'; }) + '</ul>') : '') +
      (x.typisches_essen && x.typisches_essen.length ? abschnitt('Typisches Essen', '<ul>' + liste(x.typisches_essen, function (b) { return '<li>' + esc(b) + '</li>'; }) + '</ul>') : '') +
      (x.mythos ? '<div class="box-mythos"><strong>Mythos</strong>' + esc(x.mythos) + '</div>' : '') +
      quellenHtml(x.quelle) + '</article>';
  }
  function ursprungDetail(ziel, w, id) {
    var u = w.ursprung.filter(function (x) { return x.id === id; })[0];
    if (!u) { ziel.innerHTML = '<div class="leer">Nicht gefunden.</div>'; return; }
    ziel.innerHTML = '<article class="detail"><div class="detail-kopf">' + zurueck('#welt/ursprung', 'Zurück zum Ursprung') + '<div><span class="marke">' + esc(u.jahr) + ' · ' + esc(u.ort) + '</span><h2>' + esc(u.thema) + '</h2></div></div>' +
      '<div class="karte"><div class="zeile-klein" style="margin:0 0 8px"><span class="pille ' + u.sicherheit + '">' + (SICHER[u.sicherheit] || esc(u.sicherheit)) + '</span></div><p style="margin:0">' + esc(u.text) + '</p></div>' +
      (u.hinweis ? '<div class="box-hinweis"><strong>Gut zu wissen</strong>' + esc(u.hinweis) + '</div>' : '') +
      (u.mythos ? '<div class="box-mythos"><strong>Mythos</strong>' + esc(u.mythos) + '</div>' : '') +
      quellenHtml(u.quelle) + '</article>';
  }
  function dazuDetail(ziel, w, id) {
    var d = w.dazu.filter(function (x) { return x.id === id; })[0];
    if (!d) { ziel.innerHTML = '<div class="leer">Nicht gefunden.</div>'; return; }
    var verweis = d.verweis && d.verweis.indexOf('ursprung:') === 0 ? d.verweis.slice(9) : null;
    ziel.innerHTML = '<article class="detail"><div class="detail-kopf">' + zurueck('#welt/dazu', 'Zurück') + '<div><span class="marke">Was dazugehört</span><h2>' + esc(d.thema) + '</h2></div></div>' +
      '<div class="karte"><p style="margin:0">' + esc(d.text) + '</p></div>' +
      (d.hinweis ? '<div class="box-hinweis"><strong>Gut zu wissen</strong>' + esc(d.hinweis) + '</div>' : '') +
      (d.mythos ? '<div class="box-mythos"><strong>Mythos</strong>' + esc(d.mythos) + '</div>' : '') +
      (verweis ? '<div class="knopf-reihe"><a class="knopf" href="#welt/ursprung/' + esc(verweis) + '">' + ico('i-stern') + 'Mehr zum Ursprung</a></div>' : '') +
      quellenHtml(d.quelle) + '</article>';
  }

  // Lieder: daten/lieder.json ist optional (große Liederliste folgt). Fehlt sie, zeigen wir die 10 Lied-Geschichten.
  function liederListe(roh) {
    if (!roh) return [];
    var l = Array.isArray(roh) ? roh : (roh.lieder || roh.titel_liste || []);
    return (Array.isArray(l) ? l : []).filter(function (x) { return x && (x.titel || x.title); }).map(function (x, i) {
      return { id: x.id || ('lied-' + i), titel: x.titel || x.title, jahr: x.jahr || null, interpret: x.interpret || x.original_interpret || null, roh: x };
    });
  }
  function zeigeLieder(rest) {
    var ziel = $('#lieder-inhalt');
    stoppeMelodie();
    mitLaden(ziel, ['lieder-artikel', '?lieder'], function (artikel, gross) {
      var alle = liederListe(gross);
      if (rest[0] === 'suche') return liederSuche(ziel, artikel, alle, rest.slice(1).join('/'));
      if (rest[0]) {
        var a = artikel.filter(function (x) { return x.id === rest[0]; })[0];
        if (a) return liedDetail(ziel, a);
        var g = alle.filter(function (x) { return x.id === rest[0]; })[0];
        if (g) return liedKurz(ziel, g);
        ziel.innerHTML = '<div class="leer">Dieses Lied gibt es hier noch nicht.</div>'; return;
      }
      $('#lieder-sub').textContent = alle.length ? alle.length + ' Lieder und 10 Lied-Geschichten' : 'Wie die bekanntesten Weihnachtslieder entstanden';
      var html = '';
      if (!alle.length) html += '<p class="hinweis-klein" style="margin-top:0">Die große Liederliste wird gerade zusammengestellt. Hier schon die Geschichten von zehn berühmten Liedern.</p>';
      html += '<div class="abschnitt-titel">Lied-Geschichten</div><div class="raster">' + liste(artikel, liedKarte) + '</div>';
      if (alle.length) html += '<div class="abschnitt-titel">Alle Lieder</div><div class="raster">' + liste(alle, function (x) {
        var hatArtikel = artikel.some(function (a) { return a.id === x.id; });
        return '<a class="karte" href="#lieder/' + encodeURIComponent(x.id) + '"><h3>' + esc(x.titel) + '</h3><p>' + esc([x.interpret, x.jahr].filter(Boolean).join(' · ')) + '</p>' + (hatArtikel ? '<div class="zeile-klein"><span class="pille belegt">Geschichte</span></div>' : '') + '</a>';
      }) + '</div>';
      ziel.innerHTML = html;
    });
  }
  function liedKarte(a) {
    var frei = /gemeinfrei/.test(a.rechte || '') && !/^Geschützt/.test(a.rechte || '');
    return '<a class="karte" href="#lieder/' + a.id + '"><h3>' + esc(a.titel) + '</h3><p>' + esc(a.kurz) + '</p><div class="zeile-klein">' +
      '<span class="pille ' + (frei ? 'belegt' : 'umstritten') + '">' + (frei ? 'gemeinfrei' : 'geschützt') + '</span>' + (a.noten && a.noten.length ? '<span>' + ico('i-lied') + 'Melodie zum Anhören</span>' : '') + '</div></a>';
  }
  function liederSuche(ziel, artikel, alle, q) {
    var norm = function (s) { return String(s || '').toLowerCase().replace(/[^a-zäöüß0-9]+/g, ' ').trim(); };
    var z = norm(q);
    var tA = artikel.filter(function (a) { return norm(a.titel).indexOf(z) >= 0 || z.indexOf(norm(a.titel)) >= 0; });
    var tG = alle.filter(function (a) { return norm(a.titel).indexOf(z) >= 0; });
    ziel.innerHTML = '<div class="detail"><div class="detail-kopf">' + zurueck('#lieder', 'Alle Lieder') + '<div><span class="marke">Lied gesucht</span><h2>' + esc(q) + '</h2></div></div>' +
      (tA.length || tG.length ? '<div class="raster">' + liste(tA, liedKarte) + liste(tG, function (x) { return '<a class="karte" href="#lieder/' + encodeURIComponent(x.id) + '"><h3>' + esc(x.titel) + '</h3></a>'; }) + '</div>'
        : '<div class="karte"><p style="margin:0">Zu „' + esc(q) + '“ gibt es hier noch keinen Eintrag. Das Lied kommt mit der großen Liederliste dazu.</p></div>') + '</div>';
  }
  function liedKurz(ziel, g) {
    var r = g.roh, extra = '';
    ['hinweis', 'kurz', 'info', 'text'].forEach(function (k) { if (typeof r[k] === 'string') extra += '<p style="margin:0 0 8px">' + esc(r[k]) + '</p>'; });
    ziel.innerHTML = '<article class="detail"><div class="detail-kopf">' + zurueck('#lieder', 'Alle Lieder') + '<div><span class="marke">' + esc([g.interpret, g.jahr].filter(Boolean).join(' · ') || 'Lied') + '</span><h2>' + esc(g.titel) + '</h2></div></div>' +
      (extra ? '<div class="karte">' + extra + '</div>' : '') + quellenHtml(r.quellen || r.quelle) + '</article>';
  }
  function liedDetail(ziel, a) {
    var b = a.bekannte_aufnahme;
    ziel.innerHTML = '<article class="detail"><div class="detail-kopf">' + zurueck('#lieder', 'Alle Lieder') + '<div><span class="marke">Lied-Geschichte</span><h2>' + esc(a.titel) + '</h2></div></div>' +
      '<div class="karte"><p style="margin:0;font-size:17px">' + esc(a.kurz) + '</p></div>' +
      (a.noten && a.noten.length ? '<div class="karte"><div class="abschnitt-titel" style="margin-top:0">Melodie</div>' + liste(a.noten, function (n, i) {
        return '<div class="melodie" style="margin-top:' + (i ? 12 : 4) + 'px"><button class="knopf" type="button" data-noten="' + esc(n.datei) + '">' + ico('i-spielen') + '<span>Anhören</span></button><span style="flex:1;min-width:180px;color:var(--text-leise);font-size:14px">' + esc(n.inhalt) + '</span></div>' +
          '<p class="vers liedtext" data-text-fuer="' + esc(n.datei) + '" style="font-size:16px" hidden></p>';
      }) + '<p class="hinweis-klein" style="text-align:left;margin:10px 0 0">Einfacher Spieluhr-Klang aus den Noten. Kein Ton? Am iPhone den Lautlos-Schalter prüfen.</p></div>' : '') +
      liste(a.text || [], function (t) { return abschnitt(t.abschnitt, '<p style="margin:0">' + esc(t.absatz) + '</p>'); }) +
      (a.zeitleiste && a.zeitleiste.length ? abschnitt('Zeitleiste', '<ol class="zeitleiste">' + liste(a.zeitleiste, function (z) { return '<li><span class="jahr">' + esc(z.jahr) + '</span><span>' + esc(z.ereignis) + '</span></li>'; }) + '</ol>') : '') +
      (b ? abschnitt('Berühmte Aufnahme', '<p style="margin:0">' + esc(b.interpret) + ' (' + esc(b.jahr) + ')' + (b.chart && b.chart.platz ? ' – Platz ' + esc(b.chart.platz) + ' in ' + esc(b.chart.land) : '') + '</p>' + (b.hinweis ? '<p style="margin:6px 0 0;color:var(--text-leise)">' + esc(b.hinweis) + '</p>' : '')) : '') +
      (a.bilder && a.bilder.length ? abschnitt('Bilder', '<div class="bilder">' + liste(a.bilder, function (bi) {
        return '<figure><a href="' + esc(bi.seite) + '" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="' + esc(bi.datei_url) + '" alt="' + esc(bi.titel) + '"></a><figcaption>' + esc(bi.titel) + ' · ' + esc(bi.urheber) + ' · ' + esc(bi.lizenz) + '</figcaption></figure>';
      }) + '</div>') : '') +
      (a.rechte ? '<div class="box-hinweis"><strong>Rechte</strong>' + esc(a.rechte) + '</div>' : '') +
      (a.offen && a.offen.length ? '<div class="box-mythos"><strong>Noch nicht ganz geklärt</strong><ul style="margin:4px 0 0">' + liste(a.offen, function (o) { return '<li>' + esc(o) + '</li>'; }) + '</ul></div>' : '') +
      quellenHtml(a.quellen) + '</article>';
    $$('[data-noten]', ziel).forEach(function (k) { k.addEventListener('click', function () { spieleMelodie(k); }); });
    $$('.bilder img', ziel).forEach(function (im) {
      im.addEventListener('error', function () { var a = im.parentNode, d = document.createElement('div'); d.className = 'bild-fehlt'; d.textContent = 'Bild nur mit Internet'; a.parentNode.replaceChild(d, a); });
    });
  }

  // Spieluhr: liest die MusicXML-Melodie und spielt sie mit Web Audio (erst beim Antippen geladen)
  var audio = null, melodie = null;
  function stoppeMelodie() {
    if (!melodie) return;
    try { melodie.quellen.forEach(function (o) { o.stop(); }); } catch (e) { /* schon zu Ende */ }
    clearTimeout(melodie.timer);
    if (melodie.knopf) { melodie.knopf.innerHTML = ico('i-spielen') + '<span>Anhören</span>'; }
    melodie = null;
  }
  function spieleMelodie(knopf) {
    var lief = melodie && melodie.knopf === knopf;
    stoppeMelodie();
    if (lief) return;
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) { hinweis('Dieser Browser kann keine Töne erzeugen.'); return; }
    if (!audio) audio = new Ctx();
    if (audio.state === 'suspended') audio.resume();
    var datei = knopf.dataset.noten;
    knopf.innerHTML = ico('i-halt') + '<span>Stopp</span>';
    var dieses = melodie = { knopf: knopf, quellen: [], timer: 0 };
    fetch('daten/' + datei).then(function (r) { if (!r.ok) throw new Error(); return r.text(); }).then(function (xml) {
      if (melodie !== dieses) return;
      var doc = new DOMParser().parseFromString(xml, 'application/xml');
      var tempo = 0, div = 1, t = audio.currentTime + 0.15, start = t, silben = [];
      var STUFE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
      var noten = doc.querySelectorAll('measure > note, measure > direction sound, measure > sound, measure > attributes divisions');
      Array.prototype.forEach.call(noten, function (el) {
        if (el.tagName === 'divisions') { div = +el.textContent || 1; return; }
        if (el.tagName === 'sound') { if (el.getAttribute('tempo')) tempo = +el.getAttribute('tempo'); return; }
        if (el.querySelector('chord') || el.querySelector('grace')) return;
        var dauer = (+((el.querySelector('duration') || {}).textContent || 0)) / div * 60 / (tempo || 96);
        var p = el.querySelector('pitch');
        var bindeEnde = !!el.querySelector('tie[type="stop"]');
        if (p && !bindeEnde) {
          var midi = 12 * (+p.querySelector('octave').textContent + 1) + STUFE[p.querySelector('step').textContent] + (+((p.querySelector('alter') || {}).textContent || 0));
          var f = 440 * Math.pow(2, (midi - 69) / 12);
          var halt = dauer;
          var nach = el.nextElementSibling;
          if (el.querySelector('tie[type="start"]') && nach && nach.querySelector && nach.querySelector('duration')) halt += (+nach.querySelector('duration').textContent) / div * 60 / (tempo || 96);
          [[1, 'triangle', 0.22], [2, 'sine', 0.05]].forEach(function (s) {
            var o = audio.createOscillator(), g = audio.createGain();
            o.type = s[1]; o.frequency.value = f * s[0];
            g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(s[2], t + 0.012);
            g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.25, halt * 1.1));
            o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + Math.max(0.3, halt * 1.1) + 0.05);
            dieses.quellen.push(o);
          });
        }
        var ly = el.querySelector('lyric[number="1"] text') || el.querySelector('lyric text');
        if (ly) { var sy = (el.querySelector('lyric syllabic') || {}).textContent || 'single'; silben.push({ t: ly.textContent, s: sy }); }
        t += dauer;
      });
      var tx = $('[data-text-fuer="' + datei.replace(/"/g, '') + '"]');
      if (tx && silben.length) {
        tx.textContent = silben.map(function (s) { return s.t + (s.s === 'begin' || s.s === 'middle' ? '-' : ' '); }).join('').replace(/- /g, '-').replace(/-(?=\S)/g, '').replace(/\s+/g, ' ').trim();
        tx.hidden = false;
      }
      dieses.timer = setTimeout(function () { if (melodie === dieses) stoppeMelodie(); }, (t - start + 0.6) * 1000);
    }).catch(function () { if (melodie === dieses) { stoppeMelodie(); hinweis('Die Noten konnten nicht geladen werden.'); } });
  }

  var KATEGORIEN = { plaetzchen: 'Plätzchen', gebaeck: 'Gebäck', kuchen: 'Kuchen', dessert: 'Desserts', getraenk: 'Getränke', hauptgericht: 'Festessen' };
  function zeigeRezepte(rest) {
    var ziel = $('#rezepte-inhalt');
    mitLaden(ziel, ['rezepte'], function (rz) {
      if (rest[0]) return rezeptDetail(ziel, rz, rest[0]);
      var kats = []; rz.forEach(function (r) { if (kats.indexOf(r.kategorie) < 0) kats.push(r.kategorie); });
      var akt = filter.kat && kats.indexOf(filter.kat) >= 0 ? filter.kat : 'alle';
      ziel.innerHTML = '<div class="chips">' + ['alle'].concat(kats).map(function (k) { return '<button class="chip" type="button" data-k="' + k + '">' + (k === 'alle' ? 'Alle ' + rz.length : (KATEGORIEN[k] || k)) + '</button>'; }).join('') + '</div><div class="raster"></div>';
      function zeichne() {
        $('.raster', ziel).innerHTML = liste(rz.filter(function (r) { return akt === 'alle' || r.kategorie === akt; }), function (r) {
          return '<a class="karte" href="#rezepte/' + r.id + '"><h3>' + esc(r.name) + '</h3><p>' + esc(r.kurz) + '</p><div class="zeile-klein"><span>' + ico('i-uhr') + esc(zeitText(r.zeit_min)) + '</span><span>' + esc(r.schwierigkeit) + '</span>' +
            (r.nur_erwachsene ? '<span class="pille alkohol">mit Alkohol</span>' : '') + '</div></a>';
        });
        $$('.chip', ziel).forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.k === akt); });
      }
      $$('.chip', ziel).forEach(function (c) { c.addEventListener('click', function () { akt = c.dataset.k; filterSetzen('kat', akt); zeichne(); }); });
      zeichne();
    });
  }
  function zeitText(min) { if (!min) return ''; if (min < 60) return min + ' Min.'; var h = Math.floor(min / 60), m = min % 60; return h + ' Std.' + (m ? ' ' + m + ' Min.' : ''); }
  function rezeptDetail(ziel, rz, id) {
    var r = rz.filter(function (x) { return x.id === id; })[0];
    if (!r) { ziel.innerHTML = '<div class="leer">Rezept nicht gefunden.</div>'; return; }
    ziel.innerHTML = '<article class="detail"><div class="detail-kopf">' + zurueck('#rezepte', 'Alle Rezepte') + '<div><span class="marke">' + esc(KATEGORIEN[r.kategorie] || r.kategorie) + ' · ' + esc(r.land) + '</span><h2>' + esc(r.name) + '</h2></div></div>' +
      '<div class="karte"><p style="margin:0;font-size:17px">' + esc(r.kurz) + '</p><div class="zeile-klein"><span>' + ico('i-uhr') + esc(zeitText(r.zeit_min)) + '</span><span>' + esc(r.portionen) + '</span><span>' + esc(r.schwierigkeit) + '</span>' + (r.nur_erwachsene ? '<span class="pille alkohol">mit Alkohol – nur für Erwachsene</span>' : '') + '</div></div>' +
      abschnitt('Zutaten', '<ul class="zutaten">' + liste(r.zutaten || [], function (z) { return '<li><span class="menge">' + esc([z.menge, z.einheit].filter(Boolean).join(' ')) + '</span><span>' + esc(z.zutat) + '</span></li>'; }) + '</ul>') +
      abschnitt('Zubereitung', '<ol class="schritte">' + liste(r.schritte || [], function (s) { return '<li>' + esc(s) + '</li>'; }) + '</ol>') +
      (r.hinweis ? '<div class="box-hinweis"><strong>Hinweis</strong>' + esc(r.hinweis) + '</div>' : '') +
      (r.herkunft ? abschnitt('Herkunft', '<p style="margin:0">' + esc(r.herkunft) + '</p>') : '') +
      quellenHtml(r.quellen) + '</article>';
  }

  function zeigeGedichte(rest) {
    var ziel = $('#gedichte-inhalt');
    mitLaden(ziel, ['gedichte'], function (gd) {
      if (rest[0]) return gedichtDetail(ziel, gd, rest[0]);
      var de = gd.filter(function (g) { return g.sprache === 'de'; }), en = gd.filter(function (g) { return g.sprache !== 'de'; });
      var karte = function (g) { return '<a class="karte" href="#gedichte/' + g.id + '"><h3>' + esc(g.titel) + '</h3><p>' + esc(g.autor) + (g.jahr ? ' · ' + esc(g.jahr) : '') + '</p></a>'; };
      ziel.innerHTML = '<div class="abschnitt-titel">Deutsch</div><div class="raster">' + liste(de, karte) + '</div>' + (en.length ? '<div class="abschnitt-titel">Englisch</div><div class="raster">' + liste(en, karte) + '</div>' : '') +
        '<p class="hinweis-klein">Alle Gedichte sind gemeinfrei – ihre Verfasser starben vor mehr als 70 Jahren.</p>';
    });
  }
  function gedichtDetail(ziel, gd, id) {
    var g = gd.filter(function (x) { return x.id === id; })[0];
    if (!g) { ziel.innerHTML = '<div class="leer">Gedicht nicht gefunden.</div>'; return; }
    var abgleich = g.abgleich === 'teil' ? 'Der Wortlaut wurde ganz oder teilweise mit einem Abdruck verglichen.' : 'Der Wortlaut folgt der gängigen gemeinfreien Fassung und wurde noch nicht Zeile für Zeile mit dem Original verglichen.';
    ziel.innerHTML = '<article class="detail"><div class="detail-kopf">' + zurueck('#gedichte', 'Alle Gedichte') + '<div><span class="marke">' + esc(g.autor) + (g.lebensdaten ? ' (' + esc(g.lebensdaten) + ')' : '') + (g.jahr ? ' · ' + esc(g.jahr) : '') + '</span><h2>' + esc(g.titel) + '</h2></div></div>' +
      (g.kurz ? '<p style="margin:4px 2px 2px;color:var(--text-leise);font-style:italic">' + esc(g.kurz) + '</p>' : '') +
      '<div class="karte"><p class="vers"' + (g.sprache !== 'de' ? ' lang="' + esc(g.sprache) + '"' : '') + '>' + esc(g.text) + '</p></div>' +
      '<div class="box-hinweis"><strong>Zum Text</strong>' + esc(abgleich) + (g.erstdruck ? ' Erstdruck: ' + esc(g.erstdruck) + '.' : '') + '</div>' +
      quellenHtml([g.beleg, g.wikisource ? { url: g.wikisource, titel: 'Zum Gegenlesen' } : null]) + '</article>';
  }

  // ---------- Router ----------
  var ANSICHTEN = { kranz: function () { zeigeStart(); }, kalender: zeigeKalender, welt: zeigeWelt, lieder: zeigeLieder, rezepte: zeigeRezepte, gedichte: zeigeGedichte };
  var scrollPos = {}, letzterHash = null, vorletzterHash = null;
  function route() {
    var h = location.hash.replace(/^#\/?/, '');
    var teile = h.split('/').map(function (x) { try { return decodeURIComponent(x); } catch (e) { return x; } });
    var name = ANSICHTEN[teile[0]] ? teile[0] : 'kranz';
    var rest = teile.slice(1);
    if (letzterHash != null) scrollPos[letzterHash] = window.scrollY;
    vorletzterHash = letzterHash; letzterHash = location.hash || '#kranz';
    schliesseBlatt();
    if (name !== 'lieder') stoppeMelodie();
    $$('.ansicht').forEach(function (s) { s.hidden = s.dataset.ansicht !== name; });
    $$('.tabs a').forEach(function (a) { var an = a.dataset.tab === name; a.classList.toggle('aktiv', an); if (an) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    ANSICHTEN[name](rest);
    var ziel = (!rest.length && scrollPos[letzterHash]) || 0;
    window.scrollTo(0, ziel);
    if (ziel) setTimeout(function () { window.scrollTo(0, ziel); }, 60);
  }
  window.addEventListener('hashchange', route);
  document.addEventListener('click', function (e) {
    var z = e.target.closest && e.target.closest('[data-zurueck]');
    if (z && vorletzterHash === z.getAttribute('href')) { e.preventDefault(); history.back(); }
  });
  $('#k-heute').addEventListener('click', function () { location.hash = this.dataset.ziel || '#kalender'; });
  // gleicher Tab nochmal angetippt: in der Ansicht nach oben bzw. zurück zur Liste
  $$('.tabs a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (location.hash === a.getAttribute('href') || (!location.hash && a.dataset.tab === 'kranz')) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    });
  });
  var resizeZeit = 0;
  window.addEventListener('resize', function () { clearTimeout(resizeZeit); resizeZeit = setTimeout(ordneTueren, 120); });

  // ---------- Schnee (nur transform, pausiert im Hintergrund, aus bei „Bewegung reduzieren“) ----------
  function schnee() {
    var box = $('#schnee');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { box.innerHTML = ''; return; }
    var R = rng(1224), n = window.innerWidth < 600 ? 18 : 26, html = '';
    for (var i = 0; i < n; i++) {
      var g = 2.5 + R() * 4.5;
      html += '<i class="flocke" style="left:' + (R() * 100).toFixed(1) + '%;width:' + g.toFixed(1) + 'px;height:' + g.toFixed(1) + 'px;opacity:' + (0.45 + R() * 0.5).toFixed(2) +
        ';animation-duration:' + (10 + R() * 12).toFixed(1) + 's;animation-delay:-' + (R() * 20).toFixed(1) + 's;--dx:' + ((R() - 0.5) * 70).toFixed(0) + 'px"></i>';
    }
    box.innerHTML = html;
  }
  document.addEventListener('visibilitychange', function () {
    document.body.classList.toggle('pausiert', document.hidden);
    if (!document.hidden) pruefeTag();
  });
  var angezeigterTag = null;
  function pruefeTag() {
    var T = heute();
    if (angezeigterTag !== null && T !== angezeigterTag) {
      offeneImSpeicher = null; kalDaten && ($('#kal-gitter').dataset.gebaut = '');
      angezeigterTag = T; route();
    }
    angezeigterTag = T;
  }
  setInterval(pruefeTag, 60000);

  // ---------- Start ----------
  if (vorschauTag != null) { var v = $('#vorschau'); v.hidden = false; v.textContent = 'Vorschau: ' + datumKurz(vorschauTag) + ausTn(vorschauTag).y; }
  schnee();
  route();
  angezeigterTag = heute();
  // Kalender-Daten im Leerlauf vorladen (klein), damit „Heutiges Türchen“ sofort aufgeht
  (window.requestIdleCallback || function (f) { return setTimeout(f, 800); })(function () { lade('kalender').catch(function () {}); });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* ohne Offline weiter */ });
    });
  }
})();
