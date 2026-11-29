/* Weihnachtszeit – Bereiche: Welt (Länder, Ursprung, Was dazugehört), Lieder, Rezepte, Gedichte und Suche.
   Diese Datei lädt erst, wenn einer dieser Bereiche zum ersten Mal geöffnet wird (app.js → bereicheLaden).
   Gebaut aus _bau/b-teile/*.js mit _bau/bereiche-bauen.sh – dort bearbeiten. */
(function () {
  'use strict';
  var W = window.WZ;
  var $ = W.$, $$ = W.$$, esc = W.esc, ico = W.ico, lade = W.lade, hinweis = W.hinweis, filter = W.filter;
  var ruhig = function () { return matchMedia('(prefers-reduced-motion: reduce)').matches; };
  function liste(items, f) { return (items || []).map(f).join(''); }
  function zurueck(href, text) { return '<a class="rund-knopf" href="' + href + '" data-zurueck aria-label="' + esc(text || 'Zurück') + '">' + ico('i-zurueck') + '</a>'; }
  function mitLaden(ziel, namen, f) {
    var fertig = false;
    var t = setTimeout(function () { if (!fertig) ziel.innerHTML = '<div class="laden">Einen Moment …</div>'; }, 120);
    Promise.all(namen.map(function (n) { return n.charAt(0) === '?' ? lade(n.slice(1), true) : lade(n); }))
      .then(function (d) { fertig = true; clearTimeout(t); f.apply(null, d); })
      .catch(function () { fertig = true; clearTimeout(t); W.ladeFehler(ziel, function () { mitLaden(ziel, namen, f); }); });
  }
  // Vergleichsform für Suchen: klein, ohne Akzente, ß → ss (andere Schriften bleiben erhalten)
  function norm(s) {
    var t = String(s == null ? '' : s).toLowerCase();
    try { t = t.normalize('NFD').replace(/[̀-ͯ]/g, ''); } catch (e) { /* alter Browser */ }
    return t.replace(/ß/g, 'ss').replace(/[\s.,;:!?¡¿()[\]"'„“”‚‘’«»\-–—/·]+/g, ' ').trim();
  }
  function kuerzen(s, n) { s = String(s || ''); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + ' …' : s; }
  function jahrAus(s) { var m = String(s || '').match(/\d{4}/); return m ? +m[0] : null; }
  function nachbarn(arr, i, href, titel) {
    var a = arr[i - 1], b = arr[i + 1];
    if (!a && !b) return '';
    return '<nav class="nachbarn" aria-label="Weiterblättern">' +
      (a ? '<a class="nb-link" href="' + href(a) + '">' + ico('i-zurueck') + '<span>' + esc(titel(a)) + '</span></a>' : '<span></span>') +
      (b ? '<a class="nb-link rechts" href="' + href(b) + '"><span>' + esc(titel(b)) + '</span>' + ico('i-pfeil') + '</a>' : '<span></span>') + '</nav>';
  }
  function suchFeld(id, platzhalter, wert) {
    return '<label class="such-feld">' + ico('b-suche') + '<input type="search" id="' + id + '" placeholder="' + esc(platzhalter) + '" value="' + esc(wert || '') + '" enterkeyhint="search" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="' + esc(platzhalter) + '"></label>';
  }
  function chipReihe(name, werte, akt, label) {
    return '<div class="chips" role="group" aria-label="' + esc(label) + '">' + werte.map(function (w) {
      return '<button class="chip" type="button" data-' + name + '="' + esc(w[0]) + '" aria-pressed="' + (w[0] === akt) + '">' + esc(w[1]) + (w[2] != null ? ' <span class="chip-zahl">' + w[2] + '</span>' : '') + '</button>';
    }).join('') + '</div>';
  }
  var FARBEN = ['#c8393a', '#1f7a52', '#c99a3e', '#3d63b8', '#8e4fc0', '#c9682f', '#2f8f99', '#b5456e'];

  // ---------- Gezeichnete Symbole (32er-Raster, Strich in Textfarbe) ----------
  var SYM = {
    suche: '<circle cx="14" cy="14" r="8.5"/><path d="M20.5 20.5L27 27"/>',
    minus: '<path d="M8 16h16"/>',
    plus: '<path d="M8 16h16M16 8v16"/>',
    laut: '<path d="M5 12.5h5l7-6v19l-7-6H5z"/><path d="M21 11.5c2 2.4 2 6.6 0 9M24.5 8.5c4 4 4 11 0 15"/>',
    laden: '<path d="M16 4.5v15M9.5 13l6.5 6.5 6.5-6.5"/><path d="M6 26.5h20"/>',
    liste: '<path d="M12 9h14M12 16h14M12 23h14"/><circle cx="6.5" cy="9" r="1.5" fill="currentColor"/><circle cx="6.5" cy="16" r="1.5" fill="currentColor"/><circle cx="6.5" cy="23" r="1.5" fill="currentColor"/>',
    korb: '<path d="M6 12h20l-2.2 15H8.2z"/><path d="M11.5 12V9.5a4.5 4.5 0 0 1 9 0V12"/>',
    schritte: '<rect x="5" y="5" width="22" height="22" rx="4"/><path d="M13 11l6 5-6 5"/>',
    schrift: '<path d="M4 25l6-17h1.5l6 17M6.4 19h8.6"/><path d="M19 25l4-11h1l4 11M20.4 21.5h6.2"/>',
    baum: '<path d="M16 3.5l-6 8h3.2l-5.2 7h4l-6 7.5h20l-6-7.5h4l-5.2-7H22z"/><path d="M16 26v3.5"/>',
    krippe: '<path d="M5 17.5h22l-3.2 7H8.2z"/><path d="M8.5 24.5L6.5 29M23.5 24.5l2 4.5"/><path d="M10.5 17.5c1-2.8 3.2-4 5.5-4s4.5 1.2 5.5 4"/><path d="M16 3.2l1.1 2.4 2.5.3-1.9 1.7.6 2.5L16 8.8l-2.3 1.3.6-2.5-1.9-1.7 2.5-.3z" fill="currentColor" stroke="none"/>',
    markt: '<path d="M4.5 12.5l3-6.5h17l3 6.5"/><path d="M4.5 12.5c0 1.9 1.5 3 3 3s3-1.1 3-3c0 1.9 1.5 3 3 3s2.5-1.1 2.5-3c0 1.9 1.5 3 3 3s3-1.1 3-3c0 1.9 1.5 3 3 3s3-1.1 3-3"/><path d="M6.5 15.5V28M25.5 15.5V28M4 28h24"/><path d="M11.5 28v-6h9v6"/>',
    engel: '<circle cx="16" cy="8.6" r="3.2"/><ellipse cx="16" cy="3.6" rx="3.6" ry="1.1"/><path d="M16 12l-6.2 15.5h12.4z"/><path d="M13.2 15.2c-3.6-3-7.6-3.2-10-.2 2 3 5.8 4 9 3M18.8 15.2c3.6-3 7.6-3.2 10-.2-2 3-5.8 4-9 3"/>',
    muetze: '<path d="M6.5 23.5c1.8-9 7-15 14.5-15.5 3 0 5 2 5 5"/><circle cx="26" cy="15.6" r="2.4"/><rect x="4" y="23.5" width="21" height="4.5" rx="2.2"/>',
    datum: '<rect x="5" y="6" width="22" height="22" rx="3"/><path d="M5 12.5h22M11 3.5V8.5M21 3.5V8.5"/><path d="M10.5 18c0-1.5 1.1-2.5 2.5-2.5s2.5 1 2.5 2.3c0 2.2-5 3.8-5 6.7h5"/><path d="M22 15.5h-3.8l-.5 3.6c.6-.4 1.2-.6 1.9-.6 1.5 0 2.6 1.1 2.6 2.6s-1.2 2.5-2.7 2.5c-1 0-1.9-.5-2.3-1.2"/>',
    kugel: '<circle cx="16" cy="19" r="9"/><path d="M13 10V7h6v3"/><path d="M16 7V4"/><path d="M8 17.5c5 2 11 2 16 0M9.2 22.6c4.2 1.6 9.4 1.6 13.6 0"/>',
    lametta: '<path d="M4 6c8 3 16 3 24 0"/><path d="M8 8v17M12 9v20M16 9.4v15M20 9v19M24 8v14"/>',
    stollen: '<path d="M4 20.5c0-6 6-10 12-10s12 4 12 10v1.5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z"/><path d="M8.5 15.5c2.5 1.8 5 1.8 7.5 0s5-1.8 7.5 0"/><circle cx="11" cy="20.5" r=".9" fill="currentColor"/><circle cx="17" cy="19.5" r=".9" fill="currentColor"/><circle cx="22" cy="21" r=".9" fill="currentColor"/>',
    geschenk: '<rect x="5" y="13.5" width="22" height="14.5" rx="1.5"/><rect x="3.5" y="9" width="25" height="5" rx="1.5"/><path d="M16 9v19"/><path d="M16 9c-2-5-8-6-8-2.2 0 2 4 2.2 8 2.2zM16 9c2-5 8-6 8-2.2 0 2-4 2.2-8 2.2z"/>',
    zettel: '<path d="M8 4h13l5 5v19H8z"/><path d="M21 4v5h5"/><path d="M12 14h10M12 18h10M12 22h6"/>',
    mistel: '<path d="M16 3.5v8.5"/><path d="M16 12c-6 0-10 4-11 9 5 0 9-3 11-9zM16 12c6 0 10 4 11 9-5 0-9-3-11-9z"/><circle cx="13.6" cy="15.6" r="1.7"/><circle cx="18.4" cy="15.6" r="1.7"/><circle cx="16" cy="18.8" r="1.7"/><path d="M12.5 3.5h7"/>',
    blume: '<path d="M16 15c-2.2-4-2.2-8 0-11.5 2.2 3.5 2.2 7.5 0 11.5z"/><path d="M16 15c-2.2-4-2.2-8 0-11.5 2.2 3.5 2.2 7.5 0 11.5z" transform="rotate(72 16 16)"/><path d="M16 15c-2.2-4-2.2-8 0-11.5 2.2 3.5 2.2 7.5 0 11.5z" transform="rotate(144 16 16)"/><path d="M16 15c-2.2-4-2.2-8 0-11.5 2.2 3.5 2.2 7.5 0 11.5z" transform="rotate(216 16 16)"/><path d="M16 15c-2.2-4-2.2-8 0-11.5 2.2 3.5 2.2 7.5 0 11.5z" transform="rotate(288 16 16)"/><circle cx="16" cy="16" r="1.8" fill="currentColor"/>',
    brief: '<rect x="4" y="8" width="24" height="17" rx="2"/><path d="M4.5 9.5L16 18l11.5-8.5"/>',
    bogen: '<path d="M5 27v-7a11 11 0 0 1 22 0v7z"/><path d="M3.5 27h25"/><path d="M9 11.6V8.6M16 9V6M23 11.6V8.6"/><path d="M9 7c-.9-1-.4-2.1 0-2.8.4.7.9 1.8 0 2.8zM16 4.4c-.9-1-.4-2.1 0-2.8.4.7.9 1.8 0 2.8zM23 7c-.9-1-.4-2.1 0-2.8.4.7.9 1.8 0 2.8z" fill="currentColor"/><path d="M16 14.5l-3.4 4.6h1.8l-2.8 3.9h8.8l-2.8-3.9h1.8z"/>',
    strumpf: '<path d="M11 4h10v13l4.6 4.6a4 4 0 0 1-5.7 5.6L12 20.4A3.6 3.6 0 0 1 11 18z"/><path d="M11 8.5h10"/>',
    rentier: '<path d="M12.5 14c-1-3-4-4.5-6-8M9.5 10.2L5.6 9M19.5 14c1-3 4-4.5 6-8M22.5 10.2l3.9-1.2M13 8.5l-1.3-4.2M19 8.5l1.3-4.2"/><path d="M11 15.2c0-1.6 2.2-2.6 5-2.6s5 1 5 2.6c0 4-2 8.8-5 10.8-3-2-5-6.8-5-10.8z"/><circle cx="16" cy="26" r="1.7" fill="currentColor"/>',
    tasse: '<path d="M6 13h16v8a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7z"/><path d="M22 15h2a3 3 0 0 1 0 6h-2.4"/><path d="M11 9.5c0-1.6 1.5-1.6 1.5-3.2M16 9.5c0-1.6 1.5-1.6 1.5-3.2"/>',
    zweig: '<path d="M6 27C12 21 18 14 26 5"/><path d="M14 18.4L9 16.4M19.2 12.2l-1-4.8M21.4 9.6l4.8.9"/><circle cx="8" cy="15.6" r="2.2"/><circle cx="17.8" cy="5.8" r="2.2"/><circle cx="27.4" cy="11" r="2.2"/>',
    mond: '<path d="M21 4.5a11.5 11.5 0 1 0 6.8 16.6A9.5 9.5 0 0 1 21 4.5z"/><path d="M8.5 6.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z" fill="currentColor"/>',
    braten: '<ellipse cx="16" cy="23.5" rx="13" ry="4"/><path d="M7.5 21.5c0-6 3.8-10 8.5-10s8.5 4 8.5 10"/><path d="M21.5 13.4c1.5-2.2 3.6-2.8 5-1.8M23 16c2.4-1 4.4-.4 5 .9"/>',
    teller: '<circle cx="16.5" cy="17" r="8.5"/><circle cx="16.5" cy="17" r="5"/><path d="M3.5 5.5v6a2 2 0 0 0 2 2V28M7.5 5.5v6a2 2 0 0 1-2 2M29 5.5c-2 1-3 4-3 8h3V28"/>',
    kuchen: '<path d="M4 25.5V15.5l22-7v17z"/><path d="M4 20.5l22-4.5"/><path d="M3 25.5h24"/><circle cx="20" cy="6.6" r="1.6" fill="currentColor"/>',
    schnecke: '<path d="M9.5 9.5a3.5 3.5 0 1 1 1.5 6.7c3.2.2 6.8 1.4 9.6 3.8a3.5 3.5 0 1 1-2.4-.9"/><circle cx="9.5" cy="12.6" r="1" fill="currentColor"/><circle cx="21.6" cy="22.4" r="1" fill="currentColor"/>',
    pudding: '<path d="M5 22c0-7 5-12 11-12s11 5 11 12z"/><path d="M4 22h24v1.5A2.5 2.5 0 0 1 25.5 26h-19A2.5 2.5 0 0 1 4 23.5z"/><path d="M7.6 16.5c2.2 1.4 4.2 0 6.2 1.4s4.2 0 6.2 1.4 4-.2 4.6-.6"/><path d="M16 10c-2-2-5-2.2-6-1.2 1 2 4 2.2 6 1.2zM16 10c2-2 5-2.2 6-1.2-1 2-4 2.2-6 1.2z"/>',
    glocke: '<path d="M16 4a2 2 0 0 1 2 2v.7c4 1 6 4.4 6 8.4v5l3 4H5l3-4v-5c0-4 2-7.4 6-8.4V6a2 2 0 0 1 2-2z"/><path d="M13 26.5a3 3 0 0 0 6 0"/>',
    herz: '<path d="M16 27S4 19.5 4 11.5A6 6 0 0 1 16 8a6 6 0 0 1 12 3.5C28 19.5 16 27 16 27z"/>',
    schlittschuh: '<path d="M8 5h7v10l8 3a3 3 0 0 1 2 3v1H8z"/><path d="M5 26.5h20a3 3 0 0 0 3-3"/><path d="M11 22v4.5M21 22v4.5M11 9h4M11 12.5h4"/>',
    mythos: '<path d="M16 4l2.7 7.3H26l-6 4.6 2.3 7.6L16 19l-6.3 4.5 2.3-7.6-6-4.6h7.3z"/><path d="M4 28L28 4" stroke-width="1.6"/>',
    ornament: '<path d="M2 16h9M21 16h9"/><path d="M16 9l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>'
  };
  (function () {
    var d = document.createElement('div');
    d.innerHTML = '<svg class="sprite" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' + Object.keys(SYM).map(function (k) {
      return '<symbol id="b-' + k + '" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + SYM[k] + '</g></symbol>';
    }).join('') + '</svg>';
    document.body.appendChild(d.firstChild);
  })();

  // ---------- Gezeichnete Fahnen (vereinfacht, 3:2) ----------
  function str(f, senk) {
    var n = f.length;
    return f.map(function (c, i) {
      return senk ? '<rect x="' + (30 * i / n).toFixed(2) + '" width="' + (30 / n + 0.06).toFixed(2) + '" height="20" fill="' + c + '"/>'
        : '<rect y="' + (20 * i / n).toFixed(2) + '" width="30" height="' + (20 / n + 0.06).toFixed(2) + '" fill="' + c + '"/>';
    }).join('');
  }
  function nord(g, k, innen) {
    return '<rect width="30" height="20" fill="' + g + '"/><rect x="8" width="5" height="20" fill="' + k + '"/><rect y="7.5" width="30" height="5" fill="' + k + '"/>' +
      (innen ? '<rect x="9.4" width="2.2" height="20" fill="' + innen + '"/><rect y="8.9" width="30" height="2.2" fill="' + innen + '"/>' : '');
  }
  var UNION = '<rect width="30" height="20" fill="#012169"/><path d="M0 0l30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0l30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.3"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6"/><path d="M15 0v20M0 10h30" stroke="#c8102e" stroke-width="3.4"/>';
  function punkte(liste, r, farbe) { return liste.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="' + farbe + '"/>'; }).join(''); }
  var STERN5 = function (x, y, r, farbe) {
    var d = ''; for (var i = 0; i < 10; i++) { var w = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; d += (i ? 'L' : 'M') + (x + rr * Math.cos(w)).toFixed(2) + ' ' + (y + rr * Math.sin(w)).toFixed(2); }
    return '<path d="' + d + 'Z" fill="' + farbe + '"/>';
  };
  var FAHNE = {
    DE: str(['#111', '#dd0000', '#ffce00']), AT: str(['#c8102e', '#fff', '#c8102e']),
    CH: '<rect width="30" height="20" fill="#d52b1e"/><path d="M13 4.5h4v3.5h3.5v4H17v3.5h-4V12H9.5V8H13z" fill="#fff"/>',
    GB: UNION, IE: str(['#169b62', '#fff', '#ff883e'], 1), FR: str(['#0055a4', '#fff', '#ef4135'], 1), IT: str(['#009246', '#fff', '#ce2b37'], 1),
    ES: '<rect width="30" height="20" fill="#aa151b"/><rect y="5" width="30" height="10" fill="#f1bf00"/>',
    NL: str(['#ae1c28', '#fff', '#21468b']),
    PT: '<rect width="30" height="20" fill="#da291c"/><rect width="12" height="20" fill="#046a38"/><circle cx="12" cy="10" r="3.6" fill="none" stroke="#ffe900" stroke-width="1.2"/><rect x="10.6" y="8.3" width="2.8" height="3.4" rx=".8" fill="#fff" stroke="#da291c" stroke-width=".5"/>',
    DK: nord('#c8102e', '#fff'), SE: nord('#006aa7', '#fecc00'), NO: nord('#ba0c2f', '#fff', '#00205b'), FI: nord('#fff', '#002f6c'), IS: nord('#02529c', '#fff', '#dc1e35'),
    PL: str(['#fff', '#dc143c']),
    CZ: '<rect width="30" height="20" fill="#d7141a"/><rect width="30" height="10" fill="#fff"/><path d="M0 0l15 10L0 20z" fill="#11457e"/>',
    RU: str(['#fff', '#0039a6', '#d52b1e']), UA: str(['#0057b7', '#ffd700']),
    GR: (function () { var s = ''; for (var i = 0; i < 9; i++) s += '<rect y="' + (i * 20 / 9).toFixed(2) + '" width="30" height="' + (20 / 9 + 0.05).toFixed(2) + '" fill="' + (i % 2 ? '#fff' : '#0d5eaf') + '"/>'; return s + '<rect width="11.1" height="11.1" fill="#0d5eaf"/><rect x="4.44" width="2.22" height="11.1" fill="#fff"/><rect y="4.44" width="11.1" height="2.22" fill="#fff"/>'; })(),
    US: (function () {
      var s = ''; for (var i = 0; i < 13; i++) s += '<rect y="' + (i * 20 / 13).toFixed(2) + '" width="30" height="' + (20 / 13 + 0.05).toFixed(2) + '" fill="' + (i % 2 ? '#fff' : '#b22234') + '"/>';
      s += '<rect width="12" height="10.77" fill="#3c3b6e"/>';
      for (var y = 0; y < 4; y++) for (var x = 0; x < 5; x++) s += '<circle cx="' + (1.4 + x * 2.3 + (y % 2) * 1.1).toFixed(2) + '" cy="' + (1.5 + y * 2.6).toFixed(2) + '" r=".45" fill="#fff"/>';
      return s;
    })(),
    CA: '<rect width="30" height="20" fill="#fff"/><rect width="7.5" height="20" fill="#d80621"/><rect x="22.5" width="7.5" height="20" fill="#d80621"/><path d="M15 4l1.1 2.1 1.3-.6-.4 3.1 1.9-1.8.5 1.2 2-.4-.7 2 .9.4-3 2.4.3 1.1-3.1-.4.1 2.8h-.8l.1-2.8-3.1.4.3-1.1-3-2.4.9-.4-.7-2 2 .4.5-1.2 1.9 1.8-.4-3.1 1.3.6z" fill="#d80621"/>',
    MX: str(['#006847', '#fff', '#ce1126'], 1) + '<ellipse cx="15" cy="10.2" rx="2.4" ry="2.6" fill="#8c5a2b"/><path d="M12.6 12.6c1.5 1.2 3.3 1.2 4.8 0" stroke="#006847" stroke-width=".6" fill="none"/>',
    VE: str(['#ffcc00', '#00247d', '#cf142b']) + (function () { var s = ''; for (var i = 0; i < 8; i++) { var w = Math.PI * (1.12 + i * 0.109); s += '<circle cx="' + (15 + 5 * Math.cos(w)).toFixed(2) + '" cy="' + (12.6 + 5 * Math.sin(w)).toFixed(2) + '" r=".55" fill="#fff"/>'; } return s; })(),
    CO: '<rect width="30" height="20" fill="#ce1126"/><rect width="30" height="15" fill="#003893"/><rect width="30" height="10" fill="#fcd116"/>',
    BR: '<rect width="30" height="20" fill="#009c3b"/><path d="M15 2.6L27.4 10 15 17.4 2.6 10z" fill="#ffdf00"/><circle cx="15" cy="10" r="4.3" fill="#002776"/><path d="M10.9 9.1c2.9-.9 5.9-.6 8.3.9" stroke="#fff" stroke-width=".7" fill="none"/>',
    AR: str(['#74acdf', '#fff', '#74acdf']) + '<circle cx="15" cy="10" r="1.9" fill="#f6b40e"/>',
    ET: str(['#078930', '#fcdd09', '#da121a']) + '<circle cx="15" cy="10" r="4.2" fill="#0f47af"/>' + STERN5(15, 10.2, 3, '#fcdd09'),
    EG: str(['#ce1126', '#fff', '#111']) + '<path d="M15 7.6l1.6 1.1-.4 2.6h-2.4l-.4-2.6z" fill="#c09300"/>',
    PH: '<rect width="30" height="20" fill="#ce1126"/><rect width="30" height="10" fill="#0038a8"/><path d="M0 0l17.3 10L0 20z" fill="#fff"/><circle cx="6" cy="10" r="2.2" fill="#fcd116"/>' + punkte([[1.8, 2.6], [1.8, 17.4], [14, 10]], 0.7, '#fcd116'),
    JP: '<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#bc002d"/>',
    KR: (function () {
      var s = '<rect width="30" height="20" fill="#fff"/><g transform="rotate(33.7 15 10)"><path d="M10 10a5 5 0 0 1 10 0z" fill="#cd2e3a"/><path d="M10 10a5 5 0 0 0 10 0z" fill="#0047a0"/><circle cx="12.5" cy="10" r="2.5" fill="#cd2e3a"/><circle cx="17.5" cy="10" r="2.5" fill="#0047a0"/></g>';
      [-146.3, -33.7, 33.7, 146.3].forEach(function (w) { s += '<g transform="translate(15 10) rotate(' + (w + 90) + ')" fill="#111"><rect x="-2" y="-9.6" width="4" height=".75"/><rect x="-2" y="-8.5" width="4" height=".75"/><rect x="-2" y="-7.4" width="4" height=".75"/></g>'; });
      return s;
    })(),
    IN: str(['#ff9933', '#fff', '#138808']) + '<circle cx="15" cy="10" r="2.4" fill="none" stroke="#000080" stroke-width=".6"/><circle cx="15" cy="10" r=".55" fill="#000080"/>',
    AU: '<rect width="30" height="20" fill="#012169"/><svg width="15" height="10" viewBox="0 0 30 20">' + UNION + '</svg>' + STERN5(7.5, 15.2, 2.2, '#fff') + STERN5(22.5, 4.5, 1.1, '#fff') + STERN5(19, 9.4, 1.1, '#fff') + STERN5(25.8, 8.2, 1.1, '#fff') + STERN5(22.5, 16.6, 1.2, '#fff')
  };
  function fahne(iso, cls) {
    return '<svg class="' + (cls || 'fahne') + '" viewBox="0 0 30 20" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + (FAHNE[iso] || '<rect width="30" height="20" fill="#24406e"/>') + '</svg>';
  }
  // Leitfarbe einer Fahne (erste kräftige Farbe) – tönt Kachel und Kopf
  function fahnenFarbe(iso) {
    var f = (FAHNE[iso] || '').match(/#[0-9a-f]{3,6}\b/gi) || [];
    for (var i = 0; i < f.length; i++) if (!/^#(fff|ffffff|111|000|000000)$/i.test(f[i])) return f[i];
    return '#3d63b8';
  }
