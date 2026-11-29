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

  // =====================================================================
  // WELT: Länder, Ursprung (Zeitleiste), Was dazugehört
  // =====================================================================
  var SICHER = { belegt: 'belegt', umstritten: 'umstritten', legende: 'Legende' };
  var REGION_ORDNUNG = ['Europa', 'Nordamerika', 'Lateinamerika', 'Afrika', 'Asien', 'Ozeanien'];
  function regionenVon(l) { return String(l.region || '').split('/'); }
  // Sprache je Gruß-Teil (für richtige Schrift, Aussprache und Vorlesen)
  var GRUSS_SPRACHE = {
    DE: ['de-DE'], AT: ['de-AT'], CH: ['de-CH', 'fr-CH', 'it-CH', 'rm'], GB: ['en-GB'], IE: ['ga', 'en-IE'], FR: ['fr-FR'], IT: ['it-IT'], ES: ['es-ES'],
    NL: ['nl-NL'], PT: ['pt-PT'], DK: ['da-DK'], SE: ['sv-SE'], NO: ['nb-NO'], FI: ['fi-FI'], IS: ['is-IS'], PL: ['pl-PL'], CZ: ['cs-CZ'], RU: ['ru-RU'],
    UA: ['uk-UA'], GR: ['el-GR'], US: ['en-US'], CA: ['en-CA', 'fr-CA'], MX: ['es-MX'], VE: ['es-VE'], CO: ['es-CO'], BR: ['pt-BR'], AR: ['es-AR'],
    ET: ['am-ET'], EG: ['ar-EG'], PH: ['fil-PH'], JP: ['ja-JP'], KR: ['ko-KR'], IN: ['hi-IN', 'en-IN'], AU: ['en-AU']
  };
  var SPRACHNAME = { de: 'Deutsch', en: 'Englisch', fr: 'Französisch', it: 'Italienisch', rm: 'Rätoromanisch', ga: 'Irisch', es: 'Spanisch', nl: 'Niederländisch', pt: 'Portugiesisch',
    da: 'Dänisch', sv: 'Schwedisch', nb: 'Norwegisch', fi: 'Finnisch', is: 'Isländisch', pl: 'Polnisch', cs: 'Tschechisch', ru: 'Russisch', uk: 'Ukrainisch', el: 'Griechisch',
    am: 'Amharisch', ar: 'Arabisch', fil: 'Filipino', ja: 'Japanisch', ko: 'Koreanisch', hi: 'Hindi' };
  function grussTeile(x) {
    var sp = GRUSS_SPRACHE[x.iso2] || ['de-DE'];
    return String(x.gruss || '').split(/\s+(?:\/|·)\s+/).map(function (t, i) {
      var m = t.match(/^(.*?)\s*\(([^)]*)\)\s*$/);
      return { text: (m ? m[1] : t).trim(), notiz: m ? m[2] : '', lang: sp[Math.min(i, sp.length - 1)] };
    }).filter(function (g) { return g.text; });
  }
  function langAttr(g) { return ' lang="' + esc(g.lang) + '"' + (/^ar/.test(g.lang) ? ' dir="rtl"' : ''); }
  function latein(t) { return /^[\u0000-ÿ‘-„\s]+$/.test(t); }

  function zeigeWelt(rest) {
    var ziel = $('#welt-inhalt');
    var seg = rest[0] === 'ursprung' ? 'ursprung' : rest[0] === 'dazu' ? 'dazu' : 'laender';
    $$('#v-welt .segmente a').forEach(function (a) { var an = a.dataset.seg === seg; a.classList.toggle('aktiv', an); a.setAttribute('aria-selected', an); });
    mitLaden(ziel, ['welt'], function (w) {
      if (seg === 'laender' && rest[0] === 'land' && rest[1]) return landDetail(ziel, w, rest[1]);
      if (seg === 'laender') return laenderListe(ziel, w);
      if (seg === 'ursprung') return rest[1] ? ursprungDetail(ziel, w, rest[1]) : zeitleiste(ziel, w);
      return rest[1] ? dazuDetail(ziel, w, rest[1]) : dazuKacheln(ziel, w);
    });
  }

  // ---------- Länder ----------
  var landSuche = '';
  function laenderListe(ziel, w) {
    var zahl = {};
    w.laender.forEach(function (l) { regionenVon(l).forEach(function (r) { zahl[r] = (zahl[r] || 0) + 1; }); });
    var regionen = REGION_ORDNUNG.filter(function (r) { return zahl[r]; }).concat(Object.keys(zahl).filter(function (r) { return REGION_ORDNUNG.indexOf(r) < 0; }));
    var akt = zahl[filter.region] ? filter.region : 'alle';
    ziel.innerHTML = suchFeld('land-suche', 'Land, Gruß oder Essen suchen', landSuche) +
      chipReihe('r', [['alle', 'Alle', w.laender.length]].concat(regionen.map(function (r) { return [r, r, zahl[r]]; })), akt, 'Kontinent') +
      '<div class="raster raster-laender" id="laender-raster"></div><p class="leer" id="laender-leer" hidden>Kein Land gefunden. Andere Schreibweise oder „Alle“ versuchen.</p>' +
      '<p class="hinweis-klein">Fahnen vereinfacht gezeichnet. Je Land: Bräuche, Essen und „Frohe Weihnachten“ in der Landessprache – mit Quellen.</p>';
    var raster = $('#laender-raster', ziel), leer = $('#laender-leer', ziel), feld = $('#land-suche', ziel);
    function zeichne() {
      var q = norm(landSuche);
      var l = w.laender.filter(function (x) {
        if (akt !== 'alle' && regionenVon(x).indexOf(akt) < 0) return false;
        if (!q) return true;
        return norm([x.land, x.iso2, x.gruss, x.region, (x.typisches_essen || []).join(' '), (x.besonderheiten || []).join(' ')].join(' ')).indexOf(q) >= 0;
      });
      raster.innerHTML = liste(l, landKachel);
      leer.hidden = l.length > 0;
      $$('.chip', ziel).forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.r === akt); });
    }
    $$('.chip', ziel).forEach(function (c) { c.addEventListener('click', function () { akt = c.dataset.r; W.filterSetzen('region', akt); zeichne(); }); });
    feld.addEventListener('input', function () { landSuche = feld.value; zeichne(); });
    zeichne();
  }
  function landKachel(x) {
    var g = grussTeile(x)[0] || { text: x.gruss, lang: 'de' };
    return '<a class="karte land-kachel" href="#welt/land/' + esc(x.iso2) + '" style="--f1:' + fahnenFarbe(x.iso2) + '">' + fahne(x.iso2) +
      '<span class="lk-text"><h3>' + esc(x.land) + '</h3><span class="gruss lk-gruss"' + langAttr(g) + '>' + esc(g.text) + '</span><span class="lk-datum">' + esc(x.datum) + '</span></span></a>';
  }
  function landDetail(ziel, w, iso) {
    var i = -1;
    w.laender.forEach(function (l, j) { if (l.iso2 === iso) i = j; });
    var x = w.laender[i];
    if (!x) { ziel.innerHTML = '<div class="leer">Dieses Land gibt es hier nicht.</div>'; return; }
    var teile = grussTeile(x), kannSprechen = 'speechSynthesis' in window;
    var gruss = liste(teile, function (g, j) {
      return '<div class="gruss-zeile' + (j ? ' klein' : '') + '"><span class="gruss-text' + (latein(g.text) ? ' schwung' : '') + '"' + langAttr(g) + '>' + esc(g.text) + '</span>' +
        (kannSprechen ? '<button class="rund-knopf sprich" type="button" data-sprich="' + j + '" aria-label="Vorlesen auf ' + esc(SPRACHNAME[g.lang.split('-')[0]] || g.lang) + '">' + ico('b-laut') + '</button>' : '') +
        (g.notiz ? '<span class="gruss-notiz">' + esc(g.notiz) + '</span>' : '') + '</div>';
    });
    ziel.innerHTML = '<article class="detail land-detail">' +
      '<div class="detail-kopf">' + zurueck('#welt', 'Zurück zu den Ländern') + '<div><span class="marke">' + esc(x.region) + ' · ' + esc(x.datum) + '</span><h2>' + esc(x.land) + '</h2></div></div>' +
      '<div class="land-held" style="--f1:' + fahnenFarbe(x.iso2) + '">' + fahne(x.iso2, 'fahne fahne-gross') +
      '<div class="gruss-karte"><span class="gk-label">„Frohe Weihnachten“ in der Landessprache</span>' + gruss +
      (x.gruss_umschrift ? '<p class="gruss-umschrift">gesprochen etwa: <strong>' + esc(x.gruss_umschrift) + '</strong></p>' : '') + '</div></div>' +
      '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">So feiert man</div><p style="margin:0">' + esc(x.wie_man_feiert) + '</p></section>' +
      (x.besonderheiten && x.besonderheiten.length ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Besonderheiten</div><ul class="stern-liste">' + liste(x.besonderheiten, function (b) { return '<li>' + ico('i-stern') + '<span>' + esc(b) + '</span></li>'; }) + '</ul></section>' : '') +
      (x.typisches_essen && x.typisches_essen.length ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Typisches Essen</div><ul class="essen-liste">' + liste(x.typisches_essen, function (b) { return '<li>' + ico('b-teller') + '<span>' + esc(b) + '</span></li>'; }) + '</ul><div id="land-rezepte"></div></section>' : '<div id="land-rezepte"></div>') +
      (x.mythos ? '<div class="box-mythos">' + ico('b-mythos', 'box-symbol') + '<strong>Mythos – stimmt so nicht</strong>' + esc(x.mythos) + '</div>' : '') +
      W.quellenHtml(x.quelle) +
      nachbarn(w.laender, i, function (l) { return '#welt/land/' + l.iso2; }, function (l) { return l.land; }) + '</article>';
    $$('[data-sprich]', ziel).forEach(function (k) { k.addEventListener('click', function () { var g = teile[+k.dataset.sprich]; sprich(g.text, g.lang, k); }); });
    // Passende Rezepte aus diesem Land (erst jetzt laden, klein)
    lade('rezepte', true).then(function (rz) {
      var box = $('#land-rezepte', ziel); if (!rz || !box) return;
      var namen = [x.land].concat(x.iso2 === 'GB' ? ['Großbritannien', 'England'] : x.iso2 === 'US' ? ['USA'] : []);
      var passt = rz.filter(function (r) { return namen.some(function (n) { return String(r.land || '').indexOf(n) >= 0; }); }).slice(0, 6);
      if (!passt.length) return;
      box.innerHTML = '<div class="abschnitt-titel">Zum Nachkochen</div><div class="mini-reihe">' + liste(passt, function (r) {
        return '<a class="mini-link" href="#rezepte/' + esc(r.id) + '">' + ico(KAT_ICO[r.kategorie] || 'i-loeffel') + '<span>' + esc(r.name) + '</span></a>';
      }) + '</div>';
    }).catch(function () {});
  }

  // Sprachausgabe für kurze Texte (Gruß); Gedichte nutzen den Vorleser unten
  function stimmeFuer(lang) {
    var v = []; try { v = speechSynthesis.getVoices() || []; } catch (e) { return null; }
    var l = lang.toLowerCase(), kurz = l.split('-')[0];
    return v.filter(function (s) { return String(s.lang).toLowerCase().replace('_', '-') === l; })[0] ||
      v.filter(function (s) { return String(s.lang).toLowerCase().indexOf(kurz) === 0; })[0] || null;
  }
  function sprich(text, lang, knopf) {
    if (!('speechSynthesis' in window)) { hinweis('Dieses Gerät bietet hier keine Sprachausgabe.'); return; }
    vorleserStopp();
    try { speechSynthesis.cancel(); } catch (e) { /* egal */ }
    var s = stimmeFuer(lang);
    var u = new SpeechSynthesisUtterance(text);
    u.lang = lang; if (s) u.voice = s; u.rate = 0.85;
    if (knopf) { knopf.classList.add('spricht'); u.onend = u.onerror = function () { knopf.classList.remove('spricht'); }; }
    speechSynthesis.speak(u);
    if (!s && (speechSynthesis.getVoices() || []).length) hinweis('Auf diesem Gerät ist keine ' + (SPRACHNAME[lang.split('-')[0]] || '') + ' Stimme installiert – die Aussprache kann falsch klingen.', 4200);
  }

  // ---------- Ursprung: Zeitleiste zum Wischen ----------
  // Sortierjahr, kurzes Jahr für die Leiste und Mythen – alle Aussagen stammen aus den Texten und Hinweisen der Daten.
  var UR = {
    datum: { sort: 336, jahr: '336', leiste: '336', ico: 'b-datum', mythos: ['Weihnachten ist einfach ein umbenanntes heidnisches Fest.', 'So einfach ist es nicht – man weiß es nicht genau.'] },
    krippe: { sort: 1223, jahr: '1223', leiste: '1223', ico: 'b-krippe', mythos: ['Franz von Assisi baute die allererste Krippe.', 'Vereinfacht – Bilder von der Geburt Jesu gab es schon vorher.'] },
    weihnachtsmarkt: { sort: 1434, jahr: '1434', leiste: '1434', ico: 'b-markt', streit: 'Welcher Markt der älteste ist, hängt davon ab, was man zählt.' },
    weihnachtsbaum: { sort: 1521, jahr: '1521', leiste: '1521', ico: 'b-baum', streit: 'Welcher Ort den „ersten“ Baum hatte, ist umstritten.' },
    christkind: { sort: 1530, jahr: '16. Jh.', leiste: '16. Jh.', ico: 'b-engel', mythos: ['Martin Luther hat das Christkind erfunden.', 'Vereinfacht – der Wechsel vom Nikolaus zum Christkind verlief langsam.'] },
    'stille-nacht': { sort: 1818, jahr: '1818', leiste: '1818', ico: 'i-lied', mythos: ['Die Orgel war kaputt – deshalb die Gitarre.', 'Legende – wahrscheinlich war das Lied für eine Krippenandacht mit Gitarre gedacht.'], lied: 'stille-nacht' },
    'nikolaus-santa': { sort: 1823, jahr: '1823', leiste: '1823', ico: 'b-muetze', mythos: ['Eine Limonadenfirma hat den roten Weihnachtsmann erfunden.', 'Stimmt nicht – Santa Claus trug schon vorher oft Rot.'] },
    adventskranz: { sort: 1839, jahr: '1839', leiste: '1839', ico: 'i-kranz', mythos: ['Matthias Claudius dichtete über den Adventskranz.', 'Falsch zugeschrieben – das Gedicht stammt von seinem Urenkel Hermann Claudius.'] },
    adventskalender: { sort: 1903, jahr: '1903–1908', leiste: '1903', ico: 'i-kalender', streit: 'Das Jahr des „ersten“ gedruckten Kalenders schwankt in den Quellen.' }
  };
  function urInfo(u) { return UR[u.id] || { sort: jahrAus(u.jahr) || 9999, jahr: u.jahr, leiste: String(jahrAus(u.jahr) || ''), ico: 'i-stern' }; }
  function urSortiert(w) { return w.ursprung.slice().sort(function (a, b) { return urInfo(a).sort - urInfo(b).sort; }); }
  function zeitleiste(ziel, w) {
    var u = urSortiert(w);
    ziel.innerHTML = '<p class="zl-intro">Woher die Bräuche kommen – von 336 bis heute. <span>Zum Wischen.</span></p>' +
      '<div class="zl-legende"><span class="pille belegt">belegt</span><span class="pille umstritten">umstritten</span><span class="pille legende">Legende</span><span class="pille mythos">Mythos</span></div>' +
      '<div class="zl-leiste" role="tablist" aria-label="Jahre">' + liste(u, function (e, i) {
        return '<button class="zl-punkt" type="button" role="tab" data-i="' + i + '" aria-label="' + esc(urInfo(e).jahr + ': ' + e.thema) + '"><i></i><span>' + esc(urInfo(e).leiste) + '</span></button>';
      }) + '</div>' +
      '<div class="zl-spur" id="zl-spur" tabindex="0" aria-label="Zeitleiste">' + liste(u, zlKarte) + '</div>' +
      '<div class="zl-nav"><button class="rund-knopf" type="button" data-zl="-1" aria-label="Früher">' + ico('i-zurueck') + '</button><span class="zl-zaehler" id="zl-zaehler">1 / ' + u.length + '</span><button class="rund-knopf" type="button" data-zl="1" aria-label="Später">' + ico('i-pfeil') + '</button></div>';
    var spur = $('#zl-spur', ziel), karten = $$('.zl-karte', spur), punkte = $$('.zl-punkt', ziel), zaehler = $('#zl-zaehler', ziel);
    var akt = -1, rahmen = 0;
    function mitte(i) { var k = karten[i]; return k.offsetLeft + k.offsetWidth / 2; }
    function setze(i) {
      if (i === akt) return; akt = i;
      punkte.forEach(function (p, j) { p.classList.toggle('aktiv', j === i); p.setAttribute('aria-selected', j === i); });
      zaehler.textContent = (i + 1) + ' / ' + karten.length;
      var p = punkte[i]; if (p && p.scrollIntoView && p.parentNode.scrollWidth > p.parentNode.clientWidth) p.parentNode.scrollLeft = p.offsetLeft - p.parentNode.clientWidth / 2 + p.offsetWidth / 2;
    }
    function messe() {
      rahmen = 0;
      var m = spur.scrollLeft + spur.clientWidth / 2, best = 0, abst = 1e9;
      karten.forEach(function (k, i) { var d = Math.abs(mitte(i) - m); if (d < abst) { abst = d; best = i; } });
      setze(best);
      try { sessionStorage.setItem('wz-zl', String(best)); } catch (e) { /* egal */ }
    }
    function geheZu(i, sanft) {
      i = Math.max(0, Math.min(karten.length - 1, i));
      spur.scrollTo({ left: mitte(i) - spur.clientWidth / 2, behavior: sanft && !ruhig() ? 'smooth' : 'auto' });
      setze(i);
    }
    spur.addEventListener('scroll', function () { if (!rahmen) rahmen = requestAnimationFrame(messe); }, { passive: true });
    punkte.forEach(function (p) { p.addEventListener('click', function () { geheZu(+p.dataset.i, true); }); });
    $$('[data-zl]', ziel).forEach(function (b) { b.addEventListener('click', function () { geheZu(akt + (+b.dataset.zl), true); }); });
    spur.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { e.preventDefault(); geheZu(akt + 1, true); } if (e.key === 'ArrowLeft') { e.preventDefault(); geheZu(akt - 1, true); } });
    var start = 0; try { start = +sessionStorage.getItem('wz-zl') || 0; } catch (e) { /* egal */ }
    geheZu(start, false);
    // danach die Kacheln „Was dazugehört“ als Ausblick
    var mehr = document.createElement('div');
    mehr.innerHTML = '<div class="abschnitt-titel">Was dazugehört</div><div class="raster raster-dazu">' + liste(w.dazu.slice(0, 6), dazuKachel) + '</div><div class="knopf-reihe" style="justify-content:center"><a class="knopf leise" href="#welt/dazu">Alle ' + w.dazu.length + ' Bräuche und Dinge</a></div>';
    ziel.appendChild(mehr);
  }
  function zlKarte(u, i) {
    var info = urInfo(u), q = (u.quelle || [])[0];
    var jahre = String(u.jahr || '').split(/\s*\/\s*/).filter(Boolean);
    return '<article class="zl-karte" data-i="' + i + '" style="--k:' + FARBEN[i % FARBEN.length] + '">' +
      '<div class="zl-schiene"><span class="zl-symbol">' + ico(info.ico) + '</span></div>' +
      '<div class="zl-koerper"><div class="zl-jahr">' + esc(info.jahr) + '</div><h3>' + esc(u.thema) + '</h3><p class="zl-ort">' + esc(u.ort) + '</p>' +
      (jahre.length > 1 ? '<div class="zl-jahre">' + liste(jahre, function (j) { return '<span>' + esc(j) + '</span>'; }) + '</div>' : '') +
      '<p class="zl-text">' + esc(kuerzen(u.text, 210)) + '</p>' +
      (info.mythos ? '<div class="zl-mythos"><strong>' + ico('b-mythos') + 'Mythos</strong><span>„' + esc(info.mythos[0]) + '“</span><em>' + esc(info.mythos[1]) + '</em></div>' : '') +
      (info.streit && !info.mythos ? '<div class="zl-streit">' + esc(info.streit) + '</div>' : '') +
      '<div class="zl-fuss"><span class="pille ' + esc(u.sicherheit) + '">' + esc(SICHER[u.sicherheit] || u.sicherheit) + '</span><a class="zl-mehr" href="#welt/ursprung/' + esc(u.id) + '">Ganze Geschichte' + ico('i-pfeil') + '</a></div>' +
      (q ? '<a class="zl-quelle" href="' + esc(q) + '" target="_blank" rel="noopener">' + ico('i-link') + '<span>Quelle: ' + esc(W.host(q)) + '</span></a>' : '') +
      '</div></article>';
  }
  function ursprungDetail(ziel, w, id) {
    var u = urSortiert(w), i = -1;
    u.forEach(function (x, j) { if (x.id === id) i = j; });
    var e = u[i];
    if (!e) { ziel.innerHTML = '<div class="leer">Nicht gefunden.</div>'; return; }
    var info = urInfo(e), jahre = String(e.jahr || '').split(/\s*\/\s*/).filter(Boolean);
    ziel.innerHTML = '<article class="detail">' +
      '<div class="detail-kopf">' + zurueck('#welt/ursprung', 'Zurück zur Zeitleiste') + '<div><span class="marke">Ursprung · ' + esc(e.ort) + '</span><h2>' + esc(e.thema) + '</h2></div></div>' +
      '<div class="held" style="--k:' + FARBEN[i % FARBEN.length] + '"><span class="held-symbol">' + ico(info.ico) + '</span><div><div class="held-jahr">' + esc(info.jahr) + '</div>' +
      '<div class="zl-jahre">' + liste(jahre, function (j) { return '<span>' + esc(j) + '</span>'; }) + '</div><span class="pille ' + esc(e.sicherheit) + '">' + esc(SICHER[e.sicherheit] || e.sicherheit) + '</span></div></div>' +
      '<section class="karte"><p style="margin:0">' + esc(e.text) + '</p></section>' +
      (info.mythos ? '<div class="box-mythos">' + ico('b-mythos', 'box-symbol') + '<strong>Mythos</strong><p class="mythos-satz">„' + esc(info.mythos[0]) + '“</p><p class="mythos-wahr"><b>Was stimmt:</b> ' + esc(info.mythos[1]) + '</p>' + (e.mythos ? '<p style="margin:8px 0 0">' + esc(e.mythos.replace(/^Mythos:\s*/, '')) + '</p>' : '') + '</div>' : (e.mythos ? '<div class="box-mythos"><strong>Mythos</strong>' + esc(e.mythos) + '</div>' : '')) +
      (e.hinweis ? '<div class="box-hinweis"><strong>Gut zu wissen</strong>' + esc(e.hinweis) + '</div>' : '') +
      (info.lied ? '<div class="knopf-reihe"><a class="knopf" href="#lieder/' + info.lied + '">' + ico('i-lied') + '<span>Die Lied-Geschichte</span></a></div>' : '') +
      W.quellenHtml(e.quelle) +
      nachbarn(u, i, function (x) { return '#welt/ursprung/' + x.id; }, function (x) { return urInfo(x).jahr + ' · ' + x.thema; }) + '</article>';
  }

  // ---------- Was dazugehört: Kacheln ----------
  var DAZU_ICO = { baum: 'b-baum', kerzen: 'i-kerze', kugeln: 'b-kugel', lametta: 'b-lametta', plaetzchen: 'i-rezept', stollen: 'b-stollen', geschenke: 'b-geschenk',
    wunschzettel: 'b-zettel', krippe: 'b-krippe', mistel: 'b-mistel', advent: 'i-kranz', weihnachtsstern: 'b-blume', lieder: 'i-lied', karten: 'b-brief', erzgebirge: 'b-bogen',
    strumpf: 'b-strumpf', rentiere: 'b-rentier', gluehwein: 'b-tasse', barbara: 'b-zweig', rauhnaechte: 'b-mond', gans: 'b-braten' };
  function dazuKachel(d, i) {
    return '<a class="karte dazu-kachel" href="#welt/dazu/' + esc(d.id) + '" style="--k:' + FARBEN[i % FARBEN.length] + '"><span class="dk-symbol">' + ico(DAZU_ICO[d.id] || 'i-stern') + '</span><h3>' + esc(d.thema) + '</h3>' +
      (d.mythos ? '<span class="pille mythos">Mythos</span>' : '') + '</a>';
  }
  function dazuKacheln(ziel, w) {
    ziel.innerHTML = '<p class="zl-intro">Baum, Kerzen, Plätzchen und Co. – was steckt dahinter?</p><div class="raster raster-dazu">' + liste(w.dazu, dazuKachel) + '</div>';
  }
  function dazuDetail(ziel, w, id) {
    var i = -1; w.dazu.forEach(function (x, j) { if (x.id === id) i = j; });
    var d = w.dazu[i];
    if (!d) { ziel.innerHTML = '<div class="leer">Nicht gefunden.</div>'; return; }
    var verweis = d.verweis && d.verweis.indexOf('ursprung:') === 0 ? d.verweis.slice(9) : null;
    ziel.innerHTML = '<article class="detail"><div class="detail-kopf">' + zurueck('#welt/dazu', 'Zurück') + '<div><span class="marke">Was dazugehört</span><h2>' + esc(d.thema) + '</h2></div></div>' +
      '<div class="held" style="--k:' + FARBEN[i % FARBEN.length] + '"><span class="held-symbol">' + ico(DAZU_ICO[d.id] || 'i-stern') + '</span><p class="held-text">' + esc(d.text) + '</p></div>' +
      (d.hinweis ? '<div class="box-hinweis"><strong>Gut zu wissen</strong>' + esc(d.hinweis) + '</div>' : '') +
      (d.mythos ? '<div class="box-mythos">' + ico('b-mythos', 'box-symbol') + '<strong>Mythos</strong>' + esc(d.mythos) + '</div>' : '') +
      (verweis ? '<div class="knopf-reihe"><a class="knopf" href="#welt/ursprung/' + esc(verweis) + '">' + ico('i-stern') + 'Mehr zum Ursprung</a></div>' : '') +
      W.quellenHtml(d.quelle) +
      nachbarn(w.dazu, i, function (x) { return '#welt/dazu/' + x.id; }, function (x) { return x.thema; }) + '</article>';
  }

  // =====================================================================
  // LIEDER: 10 Lied-Geschichten + große Liederliste mit Original-Kauf-Logik
  // =====================================================================
  var LIED_ICO = { 'stille-nacht': 'i-stern', 'jingle-bells': 'b-glocke', 'o-tannenbaum': 'b-baum', 'leise-rieselt-der-schnee': 'i-flocke', 'o-du-froehliche': 'i-kerze',
    'white-christmas': 'i-flocke', rudolph: 'b-rentier', 'christmas-time-is-here': 'b-schlittschuh', 'last-christmas': 'b-herz', 'all-i-want-for-christmas-is-you': 'b-geschenk' };
  var KAUF = {
    original: ['Original kaufen', 'Original-Single oder Original-Album'],
    naechstes_original: ['Nächstes Original', 'wenn das Original nicht zu haben ist'],
    compilation: ['Sammelalbum – nur Notlösung', 'kein Original-Album']
  };
  var ZEIT = [['vor1900', 'vor 1900'], ['1900', '1900–1939'], ['1940', '1940er'], ['1950', '1950er'], ['1960', '1960er'], ['1970', '1970er'], ['1980', '1980er'], ['1990', '1990er'], ['2000', 'ab 2000']];
  function zeitKlasse(j) { if (!j || j < 1900) return 'vor1900'; if (j < 1940) return '1900'; if (j >= 2000) return '2000'; return String(Math.floor(j / 10) * 10); }
  function grosseListe(roh) { var l = roh && (Array.isArray(roh) ? roh : roh.lieder); return Array.isArray(l) ? l.filter(function (x) { return x && x.id && x.titel; }) : []; }
  function partner(titel, id, liste) {
    var z = norm(titel);
    return liste.filter(function (x) { return x.id === id; })[0] || liste.filter(function (x) { var n = norm(x.titel); return n === z || n.indexOf(z) === 0 || z.indexOf(n) === 0; })[0] || null;
  }
  function liedJahr(a) { for (var i = 0; i < (a.zeitleiste || []).length; i++) { var j = jahrAus(a.zeitleiste[i].jahr); if (j) return j; } return null; }
  function istFrei(a) { return /gemeinfrei/.test(a.rechte || '') && !/^Geschützt/.test(a.rechte || ''); }
  function notenSchutz(h) {
    h = String(h || '').trim();
    if (!h || /^Geschützt\.?$/.test(h)) return 'Noten und Text sind noch urheberrechtlich geschützt – deshalb gibt es hier keine Notendatei.';
    return h.replace(/^Geschützt/, 'Noch urheberrechtlich geschützt');
  }
  function notenName(datei) { return String(datei).split('/').pop(); }

  // ---------- Klaviernoten: eigener Teil (noten.js + noten.css), lädt erst beim Öffnen ----------
  // Lied-ID → „Route|Art“ (s = Notenblatt zum Spielen, f = nur freie Erstdrucke, o = Original, geschützt); gebaut von _bau/noten/daten-bauen.py
  var KLAVIER = {"stille-nacht":"frei/stille-nacht|s","jingle-bells":"frei/jingle-bells|s","o-tannenbaum":"frei/o-tannenbaum|s","leise-rieselt-der-schnee":"frei/leise-rieselt-der-schnee|s","o-du-froehliche":"frei/o-du-froehliche|s","white-christmas":"original/white-christmas|o","rudolph":"original/rudolph-the-red-nosed-reindeer|o","christmas-time-is-here":"original/christmas-time-is-here|o","last-christmas":"original/last-christmas|o","all-i-want-for-christmas-is-you":"original/all-i-want-for-christmas-is-you|o","santa-claus-is-comin-to-town":"original/santa-claus-is-comin-to-town|o","winter-wonderland":"original/winter-wonderland|o","ill-be-home-for-christmas":"original/ill-be-home-for-christmas|o","have-yourself-a-merry-little-christmas":"original/have-yourself-a-merry-little-christmas|o","let-it-snow":"original/let-it-snow|o","the-christmas-song":"original/the-christmas-song|o","rudolph-the-red-nosed-reindeer":"original/rudolph-the-red-nosed-reindeer|o","frosty-the-snowman":"original/frosty-the-snowman|o","silver-bells":"original/silver-bells|o","its-beginning-to-look-a-lot-like-christmas":"original/its-beginning-to-look-a-lot-like-christmas|o","blue-christmas":"original/blue-christmas|o","jingle-bell-rock":"original/jingle-bell-rock|o","rockin-around-the-christmas-tree":"original/rockin-around-the-christmas-tree|o","its-the-most-wonderful-time-of-the-year":"original/its-the-most-wonderful-time-of-the-year|o","sleigh-ride":"original/sleigh-ride|o","feliz-navidad":"original/feliz-navidad|o","happy-xmas-war-is-over":"original/happy-xmas-war-is-over|o","wonderful-christmastime":"original/wonderful-christmastime|o","do-they-know-its-christmas":"original/do-they-know-its-christmas|o","driving-home-for-christmas":"original/driving-home-for-christmas|o","vom-himmel-hoch":"frei/vom-himmel-hoch|f","es-ist-ein-ros-entsprungen":"frei/es-ist-ein-ros-entsprungen|f","macht-hoch-die-tuer":"frei/macht-hoch-die-tuer|f","ihr-kinderlein-kommet":"frei/ihr-kinderlein-kommet|s","tochter-zion":"frei/tochter-zion|f","morgen-kommt-der-weihnachtsmann":"frei/morgen-kommt-der-weihnachtsmann|s","alle-jahre-wieder":"frei/alle-jahre-wieder|s","lasst-uns-froh-und-munter-sein":"frei/lasst-uns-froh-und-munter-sein|s","kling-gloeckchen":"frei/kling-gloeckchen|s","suesser-die-glocken":"frei/suesser-die-glocken-nie-klingen|f","in-der-weihnachtsbaeckerei":"original/in-der-weihnachtsbaeckerei|o","hark-the-herald-angels-sing":"frei/hark-the-herald-angels-sing|s","o-come-all-ye-faithful":"frei/o-come-all-ye-faithful|s","o-holy-night":"frei/o-holy-night|f","deck-the-halls":"frei/deck-the-halls|f","carol-of-the-bells":"original/carol-of-the-bells|o","we-wish-you-a-merry-christmas":"frei/we-wish-you-a-merry-christmas|f"};
  var KLAVIER_ZURUECK = {};
  Object.keys(KLAVIER).forEach(function (k) { var r = KLAVIER[k].split('|')[0]; if (!(r in KLAVIER_ZURUECK)) KLAVIER_ZURUECK[r] = k; });
  var notenVersprechen = null;
  function notenLaden() {
    if (window.WZN) return Promise.resolve(window.WZN);
    if (!notenVersprechen) {
      notenVersprechen = new Promise(function (ok, nein) {
        var offen = 2, css = document.createElement('link'), js = document.createElement('script');
        function eins() { if (--offen === 0) { if (window.WZN) ok(window.WZN); else { notenVersprechen = null; nein(new Error('noten')); } } }
        css.rel = 'stylesheet'; css.href = 'noten.css?v=' + W.version; css.onload = eins; css.onerror = eins;
        js.src = 'noten.js?v=' + W.version; js.async = true; js.onload = eins;
        js.onerror = function () { notenVersprechen = null; if (js.parentNode) js.parentNode.removeChild(js); nein(new Error('noten.js')); };
        document.head.appendChild(css); document.head.appendChild(js);
      });
    }
    return notenVersprechen;
  }
  var NOTEN_HILFEN = { zurueck: zurueck, suchFeld: suchFeld, chipReihe: chipReihe, norm: norm, mitLaden: mitLaden, nachbarn: nachbarn, FARBEN: FARBEN,
    liedFuer: function (route) { return KLAVIER_ZURUECK[route] || null; } };
  function klaviernoten(ziel, rest) {
    if (window.WZN) return window.WZN.zeige(ziel, rest, NOTEN_HILFEN);
    var hash = location.hash;
    ziel.innerHTML = '<div class="laden">Einen Moment …</div>';
    notenLaden().then(function (N) { if (location.hash === hash) N.zeige(ziel, rest, NOTEN_HILFEN); })
      .catch(function () { W.ladeFehler(ziel, function () { klaviernoten(ziel, rest); }); });
  }
  function klavierKnopf(id) {
    var v = KLAVIER[id];
    if (!v) return '';
    var t = v.split('|'), text = { s: 'Notenblatt zum Mitspielen und Anhören', f: 'Freie Original-Erstdrucke als Link', o: 'Original-Noten und berühmte Arrangements' }[t[1]] || '';
    return '<a class="karte-knopf breit klavier-knopf" href="#lieder/noten/' + esc(t[0]) + '"><span class="kk-symbol">' + ico('i-lied') + '</span><span class="kk-text"><strong>Klaviernoten</strong><span>' + text + '</span></span>' + ico('i-pfeil', 'kk-pfeil') + '</a>';
  }

  function zeigeLieder(rest) {
    var ziel = $('#lieder-inhalt');
    stoppeMelodie();
    var seg = rest[0] === 'alle' ? 'alle' : rest[0] === 'noten' ? 'noten' : 'geschichten';
    $$('#v-lieder .segmente a').forEach(function (a) { var an = a.dataset.seg === seg; a.classList.toggle('aktiv', an); a.setAttribute('aria-selected', an); });
    if (seg === 'noten') { var nsub = $('#lieder-sub'); if (nsub) nsub.textContent = 'Klaviernoten: frei zum Spielen und die Originale'; return klaviernoten(ziel, rest.slice(1)); }
    mitLaden(ziel, ['lieder-artikel', '?lieder'], function (artikel, roh) {
      var alle = grosseListe(roh);
      var sub = $('#lieder-sub'); if (sub) sub.textContent = artikel.length + ' Lied-Geschichten' + (alle.length ? ' · ' + alle.length + ' Lieder mit Original-Aufnahme' : '');
      var zahl = $('#lieder-zahl'); if (zahl) zahl.textContent = alle.length ? String(alle.length) : '';
      if (rest[0] === 'suche') return liederSuche(ziel, artikel, alle, rest.slice(1).join('/'));
      if (rest[0] === 'alle') return alleLieder(ziel, artikel, alle);
      if (rest[0]) {
        var a = artikel.filter(function (x) { return x.id === rest[0]; })[0];
        if (a) return liedDetail(ziel, a, partner(a.titel, a.id, alle), artikel.indexOf(a));
        var g = alle.filter(function (x) { return x.id === rest[0]; })[0];
        if (g) return liedKurz(ziel, g, partner(g.titel, g.id, artikel));
        ziel.innerHTML = '<div class="leer">Dieses Lied gibt es hier noch nicht.</div>'; return;
      }
      ziel.innerHTML = '<div class="raster lied-raster">' + liste(artikel, liedKarte) + '</div>' +
        (alle.length ? '<a class="karte-knopf breit" href="#lieder/alle"><span class="kk-symbol">' + ico('b-liste') + '</span><span class="kk-text"><strong>Alle ' + alle.length + ' Lieder</strong><span>mit Interpret, Jahr und Original zum Kaufen</span></span>' + ico('i-pfeil', 'kk-pfeil') + '</a>'
          : '<p class="hinweis-klein">Die große Liederliste wird gerade zusammengestellt.</p>') +
        '<a class="karte-knopf breit" href="#lieder/noten"><span class="kk-symbol">' + ico('i-lied') + '</span><span class="kk-text"><strong>Klaviernoten</strong><span>Freie Lieder zum Mitspielen · Originale der Klassiker</span></span>' + ico('i-pfeil', 'kk-pfeil') + '</a>';
    });
  }
  function liedKarte(a, i) {
    var j = liedJahr(a), frei = istFrei(a);
    return '<a class="karte lied-karte" href="#lieder/' + esc(a.id) + '" style="--k:' + FARBEN[i % FARBEN.length] + '"><span class="lk-symbol">' + ico(LIED_ICO[a.id] || 'i-lied') + '</span>' +
      '<span class="lk-inhalt">' + (j ? '<span class="lk-jahr">' + j + '</span>' : '') + '<h3>' + esc(a.titel) + '</h3><p>' + esc(a.kurz) + '</p>' +
      '<span class="zeile-klein"><span class="pille ' + (frei ? 'belegt' : 'umstritten') + '">' + (frei ? 'gemeinfrei' : 'geschützt') + '</span>' +
      (a.noten && a.noten.length ? '<span>' + ico('i-spielen') + 'Melodie · Noten</span>' : '') + '</span></span></a>';
  }

  // ---------- Kaufknöpfe: Original zuerst, dann Compilation ----------
  function kaufKnoepfe(g) {
    if (!g || !g.kaufen || !g.kaufen.length) return '';
    return '<section class="karte kauf-karte"><div class="abschnitt-titel" style="margin-top:0">Original-Aufnahme</div>' +
      (g.interpret ? '<p class="kauf-wer">' + esc(g.interpret) + (g.jahr ? ' · ' + esc(g.jahr) : '') + '</p>' : '') +
      '<div class="kauf-liste">' + liste(g.kaufen, function (k, i) {
        var t = KAUF[k.art] || KAUF.compilation;
        return '<a class="kauf kauf-' + esc(k.art) + '" href="' + esc(k.link) + '" target="_blank" rel="noopener"><span class="kauf-rang">' + (i + 1) + '</span>' +
          '<span class="kauf-text"><strong>' + esc(t[0]) + '</strong><small>' + esc(k.hinweis || t[1]) + '</small></span>' + ico('b-korb', 'kauf-symbol') + '</a>';
      }) + '</div><p class="hinweis-links">Die Knöpfe öffnen eine Suche im Musik-Laden. Dort die Aufnahme mit dem passenden Jahr und Album wählen – Sammelalben nur, wenn es nicht anders geht.</p></section>';
  }
  function fakten(g) {
    var z = [];
    function klein(t) { return t ? '<small>' + esc(t) + '</small>' : ''; }
    if (g.erst) z.push(['Erschienen', esc([g.erst.art, g.erst.titel && norm(g.erst.titel) !== norm(g.titel) ? '„' + g.erst.titel + '“' : '', g.erst.jahr].filter(Boolean).join(' · ')) + klein(g.erst.hinweis)]);
    if (g.album) z.push(['Original-Album', esc('„' + g.album.titel + '“' + (g.album.jahr ? ' · ' + g.album.jahr : ''))]);
    if (g.chart && g.chart.platz) {
      z.push(['Hitparade', esc('Platz ' + g.chart.platz + (g.chart.land ? ' in ' + g.chart.land : '') + (g.chart.wochen ? ' · ' + g.chart.wochen + (g.chart.wochen === 1 ? ' Woche' : ' Wochen') : '')) +
        klein(g.chart.hinweis) + liste(g.chart.weitere, function (w) { return klein(w.land + (w.platz ? ': Platz ' + w.platz : '') + (w.hinweis ? ' – ' + w.hinweis : '')); })]);
    } else if (g.chart && g.chart.hinweis) z.push(['Erfolg', esc(g.chart.hinweis)]);
    if (g.von) z.push(['Geschrieben von', esc(g.von)]);
    return z.length ? '<dl class="fakten">' + liste(z, function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + r[1] + '</dd></div>'; }) + '</dl>' : '';
  }

  // ---------- Lied-Geschichte ----------
  function liedDetail(ziel, a, g, idx) {
    var b = a.bekannte_aufnahme, i = 0;
    var noten = a.noten && a.noten.length ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Melodie und Noten</div>' + liste(a.noten, function (n, j) {
      return '<div class="melodie"><button class="knopf" type="button" data-noten="' + esc(n.datei) + '">' + ico('i-spielen') + '<span>Anhören</span></button>' +
        '<a class="knopf leise" href="daten/' + esc(n.datei) + '" download="' + esc(notenName(n.datei)) + '">' + ico('b-laden') + '<span>Noten laden</span></a>' +
        '<span class="melodie-text">' + esc(n.inhalt) + '</span></div><p class="vers liedtext" data-text-fuer="' + esc(n.datei) + '" hidden></p>' + (j < a.noten.length - 1 ? '<hr class="trenner">' : '');
    }) + '<p class="hinweis-links">Spieluhr-Klang aus den Noten – kein Ton? Am Handy den Lautlos-Schalter prüfen. Die Notendatei (MusicXML) öffnet jedes Notenprogramm, auch die Klavier-Lernhilfe über „Notenblatt laden“.</p></section>' : '';
    ziel.innerHTML = '<article class="detail lied-detail">' +
      '<div class="detail-kopf">' + zurueck('#lieder', 'Alle Lied-Geschichten') + '<div><span class="marke">Lied-Geschichte' + (liedJahr(a) ? ' · ' + liedJahr(a) : '') + '</span><h2>' + esc(a.titel) + '</h2></div></div>' +
      '<div class="held" style="--k:' + FARBEN[(idx || 0) % FARBEN.length] + '"><span class="held-symbol">' + ico(LIED_ICO[a.id] || 'i-lied') + '</span><p class="held-text">' + esc(a.kurz) + '</p></div>' +
      noten + klavierKnopf(a.id) + kaufKnoepfe(g) +
      (a.zeitleiste && a.zeitleiste.length ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Zeitleiste</div><ol class="lied-zeit">' + liste(a.zeitleiste, function (z) { return '<li><span class="jahr">' + esc(z.jahr) + '</span><span>' + esc(z.ereignis) + '</span></li>'; }) + '</ol></section>' : '') +
      (a.text && a.text.length ? '<section class="aufklapp-gruppe"><div class="abschnitt-titel">Die Geschichte</div>' + liste(a.text, function (t) {
        return '<details class="aufklapp"' + (i++ === 0 ? ' open' : '') + '><summary><span>' + esc(t.abschnitt) + '</span>' + ico('i-pfeil', 'auf-pfeil') + '</summary><p>' + esc(t.absatz) + '</p></details>';
      }) + '</section>' : '') +
      (b ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Berühmte Aufnahme</div><p style="margin:0">' + esc(b.interpret) + ' (' + esc(b.jahr) + ')' + (b.chart && b.chart.platz ? ' – Platz ' + esc(b.chart.platz) + ' in ' + esc(b.chart.land) : '') + '</p>' + (b.hinweis ? '<p style="margin:6px 0 0;color:var(--text-leise)">' + esc(b.hinweis) + '</p>' : '') + '</section>' : '') +
      (g && g.fassungen && g.fassungen.length ? spaetere(g) : '') +
      (a.bilder && a.bilder.length ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Bilder</div><div class="bilder">' + liste(a.bilder, function (bi) {
        return '<figure><a href="' + esc(bi.seite) + '" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="' + esc(bi.datei_url) + '" alt="' + esc(bi.titel) + '"></a><figcaption>' + esc(bi.titel) + ' · ' + esc(bi.urheber) + ' · ' + esc(bi.lizenz) + '</figcaption></figure>';
      }) + '</div></section>' : '') +
      (a.rechte ? '<div class="box-hinweis"><strong>Rechte</strong>' + esc(a.rechte) + '</div>' : '') +
      (a.offen && a.offen.length ? '<div class="box-mythos"><strong>Noch nicht ganz geklärt</strong><ul style="margin:4px 0 0">' + liste(a.offen, function (o) { return '<li>' + esc(o) + '</li>'; }) + '</ul></div>' : '') +
      W.quellenHtml(a.quellen) + '</article>';
    $$('[data-noten]', ziel).forEach(function (k) { k.addEventListener('click', function () { spieleMelodie(k); }); });
    $$('.bilder img', ziel).forEach(function (im) {
      im.addEventListener('error', function () { var l = im.parentNode, d = document.createElement('div'); d.className = 'bild-fehlt'; d.textContent = 'Bild nur mit Internet'; l.parentNode.replaceChild(d, l); });
    });
  }
  function spaetere(g) {
    return '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Spätere bekannte Fassungen</div><p class="hinweis-links" style="margin:0 0 6px">Nicht das Original – aber berühmt.</p><ul class="fassungen">' +
      liste(g.fassungen, function (f) { return '<li><strong>' + esc(f.interpret) + '</strong>' + (f.jahr ? ' <span class="fz-jahr">' + esc(f.jahr) + '</span>' : '') + (f.auf ? '<small>' + esc(f.auf) + (f.hinweis ? ' – ' + esc(f.hinweis) : '') + '</small>' : ''); }) + '</ul></section>';
  }

  // ---------- Lied aus der großen Liste ----------
  function liedKurz(ziel, g, a) {
    var liedgut = g.typ === 'liedgut';
    var wer = g.interpret || (liedgut ? 'traditionell – kein Original-Interpret' : '');
    ziel.innerHTML = '<article class="detail lied-detail">' +
      '<div class="detail-kopf">' + zurueck('#lieder/alle', 'Alle Lieder') + '<div><span class="marke">' + esc(liedgut ? (g.gruppe === 'deutsch' ? 'Deutsches Weihnachtslied' : 'Weihnachtslied') : (g.gruppe === 'deutsch' ? 'Deutscher Hit' : 'Weihnachtshit')) + ' · ' + esc(g.jahr || '') + '</span><h2>' + esc(g.titel) + '</h2></div></div>' +
      '<div class="held lied-kopf-karte" style="--k:' + (g.gruppe === 'deutsch' ? '#c99a3e' : '#3d63b8') + '"><span class="held-jahr-rund">' + esc(g.jahr || '?') + '</span><div><p class="held-wer">' + esc(wer) + '</p>' +
      '<span class="zeile-klein"><span class="pille ' + (g.gruppe === 'deutsch' ? 'umstritten' : 'legende') + '">' + (g.gruppe === 'deutsch' ? 'deutsch' : 'international') + '</span>' +
      (g.geprueft ? '<span class="pille belegt">geprüft</span>' : '<span class="pille alkohol">aus dem Gedächtnis – nicht belegt</span>') + '</span></div></div>' +
      kaufKnoepfe(g) + fakten(g) + klavierKnopf(g.id) +
      (g.entstehung ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Entstehung</div><p style="margin:0">' + esc(g.entstehung) + '</p></section>' : '') +
      (g.hintergrund ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Hintergrund</div><p style="margin:0">' + esc(g.hintergrund) + '</p></section>' : '') +
      (g.fassungen && g.fassungen.length ? spaetere(g) : '') +
      (g.noten ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Noten</div><p style="margin:0">' + (g.noten.frei ? '<span class="pille belegt">gemeinfrei</span> ' + esc(g.noten.hinweis || '') : esc(notenSchutz(g.noten.hinweis))) + '</p>' +
        (g.noten.links ? '<div class="mini-reihe">' + liste(g.noten.links, function (l) { return '<a class="mini-link" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + ico('i-link') + '<span>' + esc(l.titel) + '</span></a>'; }) + '</div>' : '') +
        (a && a.noten && a.noten.length ? '<div class="knopf-reihe"><a class="knopf leise" href="#lieder/' + esc(a.id) + '">' + ico('i-spielen') + '<span>Melodie anhören und Noten laden</span></a></div>' : '') + '</section>' : '') +
      (a && a.id !== g.id ? '<div class="knopf-reihe"><a class="knopf" href="#lieder/' + esc(a.id) + '">' + ico('i-buch') + '<span>Die ganze Geschichte lesen</span></a></div>' : '') +
      (g.offen && g.offen.length ? '<div class="box-mythos"><strong>Nicht belegt</strong><ul style="margin:4px 0 0">' + liste(g.offen, function (o) { return '<li>' + esc(o) + '</li>'; }) + '</ul></div>' : '') +
      W.quellenHtml(g.quellen) + '</article>';
  }

  // ---------- Alle Lieder: Filter Jahrzehnt / deutsch / international + Suche ----------
  var liedSuche = '';
  function alleLieder(ziel, artikel, alle) {
    if (!alle.length) { ziel.innerHTML = '<div class="leer">Die große Liederliste fehlt noch – sie wird nachgeliefert.</div>'; return; }
    var sortiert = alle.slice().sort(function (a, b) { return (a.jahr || 0) - (b.jahr || 0) || a.titel.localeCompare(b.titel, 'de'); });
    var zahlZ = {}; sortiert.forEach(function (x) { var k = zeitKlasse(x.jahr); zahlZ[k] = (zahlZ[k] || 0) + 1; });
    var de = sortiert.filter(function (x) { return x.gruppe === 'deutsch'; }).length;
    var her = ['alle', 'de', 'int'].indexOf(filter.liedHer) >= 0 ? filter.liedHer : 'alle';
    var zeit = filter.liedZeit && zahlZ[filter.liedZeit] ? filter.liedZeit : 'alle';
    var mitG = {}; artikel.forEach(function (a) { var p = partner(a.titel, a.id, alle); if (p) mitG[p.id] = 1; });
    ziel.innerHTML = suchFeld('lied-suche', 'Titel oder Interpret suchen', liedSuche) +
      chipReihe('h', [['alle', 'Alle', alle.length], ['de', 'Deutsch', de], ['int', 'International', alle.length - de]], her, 'Herkunft') +
      chipReihe('z', [['alle', 'Alle Zeiten']].concat(ZEIT.filter(function (z) { return zahlZ[z[0]]; }).map(function (z) { return [z[0], z[1], zahlZ[z[0]]]; })), zeit, 'Jahrzehnt') +
      '<p class="treffer" id="lied-treffer"></p><ul class="lied-zeilen" id="lied-zeilen"></ul>' +
      '<p class="hinweis-klein">Interpret = wer das Lied zuerst zum Hit machte. Bei alten Volks- und Kirchenliedern gibt es keine Original-Aufnahme – dort steht das Jahr der Entstehung.</p>';
    var box = $('#lied-zeilen', ziel), treffer = $('#lied-treffer', ziel), feld = $('#lied-suche', ziel);
    function zeichne() {
      var q = norm(liedSuche);
      var l = sortiert.filter(function (x) {
        if (her === 'de' && x.gruppe !== 'deutsch') return false;
        if (her === 'int' && x.gruppe === 'deutsch') return false;
        if (zeit !== 'alle' && zeitKlasse(x.jahr) !== zeit) return false;
        return !q || norm(x.titel + ' ' + (x.interpret || '') + ' ' + (x.von || '')).indexOf(q) >= 0;
      });
      treffer.textContent = l.length === 1 ? '1 Lied' : l.length + ' Lieder';
      box.innerHTML = l.length ? liste(l, function (x) {
        return '<li><a class="lied-zeile" href="#lieder/' + esc(x.id) + '"><span class="lz-jahr">' + esc(x.jahr || '') + '</span><span class="lz-text"><strong>' + esc(x.titel) + '</strong><small>' +
          esc(x.interpret || (x.typ === 'liedgut' ? 'traditionell' : '')) + '</small></span>' + (mitG[x.id] ? '<span class="pille belegt">Geschichte</span>' : '') + ico('i-pfeil', 'lz-pfeil') + '</a></li>';
      }) : '<li class="leer">Kein Lied gefunden.</li>';
      $$('[data-h]', ziel).forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.h === her); });
      $$('[data-z]', ziel).forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.z === zeit); });
    }
    $$('[data-h]', ziel).forEach(function (c) { c.addEventListener('click', function () { her = c.dataset.h; W.filterSetzen('liedHer', her); zeichne(); }); });
    $$('[data-z]', ziel).forEach(function (c) { c.addEventListener('click', function () { zeit = c.dataset.z; W.filterSetzen('liedZeit', zeit); zeichne(); }); });
    feld.addEventListener('input', function () { liedSuche = feld.value; zeichne(); });
    zeichne();
  }
  function liederSuche(ziel, artikel, alle, q) {
    var z = norm(q);
    var tA = artikel.filter(function (a) { var n = norm(a.titel); return n.indexOf(z) >= 0 || z.indexOf(n) >= 0; });
    var tG = alle.filter(function (a) { var n = norm(a.titel); return (n.indexOf(z) >= 0 || z.indexOf(n) >= 0) && !tA.some(function (x) { return x.id === a.id; }); });
    if (tA.length + tG.length === 1) { location.replace('#lieder/' + encodeURIComponent((tA[0] || tG[0]).id)); return; }
    ziel.innerHTML = '<div class="detail"><div class="detail-kopf">' + zurueck('#lieder', 'Alle Lieder') + '<div><span class="marke">Lied gesucht</span><h2>' + esc(q) + '</h2></div></div>' +
      (tA.length || tG.length ? '<div class="raster lied-raster">' + liste(tA, liedKarte) + '</div><ul class="lied-zeilen">' + liste(tG, function (x) { return '<li><a class="lied-zeile" href="#lieder/' + esc(x.id) + '"><span class="lz-jahr">' + esc(x.jahr || '') + '</span><span class="lz-text"><strong>' + esc(x.titel) + '</strong><small>' + esc(x.interpret || '') + '</small></span>' + ico('i-pfeil', 'lz-pfeil') + '</a></li>'; }) + '</ul>'
        : '<div class="karte"><p style="margin:0">Zu „' + esc(q) + '“ gibt es hier noch keinen Eintrag.</p></div>') + '</div>';
  }

  // ---------- Spieluhr: liest die MusicXML-Melodie und spielt sie mit Web Audio (erst beim Antippen geladen) ----------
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

  // =====================================================================
  // REZEPTE: Karten, Portionen-Regler, Schritt-für-Schritt-Modus
  // =====================================================================
  var KATEGORIEN = { plaetzchen: 'Plätzchen', gebaeck: 'Gebäck', kuchen: 'Kuchen', dessert: 'Desserts', getraenk: 'Getränke', hauptgericht: 'Festessen' };
  var KAT_ICO = { plaetzchen: 'i-rezept', gebaeck: 'b-schnecke', kuchen: 'b-kuchen', dessert: 'b-pudding', getraenk: 'b-tasse', hauptgericht: 'b-teller' };
  var KAT_FARBE = { plaetzchen: '#c99a3e', gebaeck: '#c9682f', kuchen: '#c8393a', dessert: '#8e4fc0', getraenk: '#2f8f99', hauptgericht: '#1f7a52' };
  var STUFE = { leicht: 1, mittel: 2, schwer: 3 };
  var MEHRZAHL = { Prise: 'Prisen', Bund: 'Bund', 'Päckchen': 'Päckchen' };
  function zeitText(min) { if (!min) return ''; if (min < 60) return min + ' Min.'; var h = Math.floor(min / 60), m = min % 60; return h + ' Std.' + (m ? ' ' + m + ' Min.' : ''); }
  function stufeHtml(s) {
    var n = STUFE[s] || 2;
    return '<span class="stufe" title="Schwierigkeit"><span class="stufe-punkte" aria-hidden="true">' + [1, 2, 3].map(function (i) { return '<i' + (i <= n ? ' class="an"' : '') + '></i>'; }).join('') + '</span>' + esc(s) + '</span>';
  }
  function herkunftKurz(land) { var t = String(land || '').replace(/\s*\(.*?\)/g, '').split(/\s*\/\s*/); return t.slice(0, 2).join(' / '); }
  function zeigeRezepte(rest) {
    var ziel = $('#rezepte-inhalt');
    mitLaden(ziel, ['rezepte'], function (rz) {
      if (rest[0]) return rezeptDetail(ziel, rz, rest[0]);
      var kats = []; rz.forEach(function (r) { if (kats.indexOf(r.kategorie) < 0) kats.push(r.kategorie); });
      var zahl = {}; rz.forEach(function (r) { zahl[r.kategorie] = (zahl[r.kategorie] || 0) + 1; });
      var akt = filter.kat && kats.indexOf(filter.kat) >= 0 ? filter.kat : 'alle';
      ziel.innerHTML = chipReihe('k', [['alle', 'Alle', rz.length]].concat(kats.map(function (k) { return [k, KATEGORIEN[k] || k, zahl[k]]; })), akt, 'Art') + '<div class="raster raster-rezepte"></div>';
      function zeichne() {
        $('.raster', ziel).innerHTML = liste(rz.filter(function (r) { return akt === 'alle' || r.kategorie === akt; }), rezeptKarte);
        $$('.chip', ziel).forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.k === akt); });
      }
      $$('.chip', ziel).forEach(function (c) { c.addEventListener('click', function () { akt = c.dataset.k; W.filterSetzen('kat', akt); zeichne(); }); });
      zeichne();
    });
  }
  function rezeptKarte(r) {
    return '<a class="karte rezept-karte" href="#rezepte/' + esc(r.id) + '" style="--k:' + (KAT_FARBE[r.kategorie] || '#c99a3e') + '"><span class="rk-symbol">' + ico(KAT_ICO[r.kategorie] || 'i-loeffel') + '</span>' +
      '<span class="rk-inhalt"><h3>' + esc(r.name) + '</h3><p>' + esc(r.kurz) + '</p><span class="zeile-klein"><span>' + ico('i-uhr') + esc(zeitText(r.zeit_min)) + '</span>' + stufeHtml(r.schwierigkeit) +
      '<span>' + ico('i-welt') + esc(herkunftKurz(r.land)) + '</span>' + (r.nur_erwachsene ? '<span class="pille alkohol">mit Alkohol</span>' : '') + '</span></span></a>';
  }

  // ---------- Mengen umrechnen ----------
  function portionenLesen(txt) {
    var m = String(txt || '').match(/(\d+(?:,\d+)?)(?:\s*[–-]\s*(\d+(?:,\d+)?))?\s*([A-Za-zÄÖÜäöüß]+)?/);
    if (!m) return { n: 1, bis: null, wort: 'Rezept' };
    return { n: parseFloat(m[1].replace(',', '.')), bis: m[2] ? parseFloat(m[2].replace(',', '.')) : null, wort: m[3] || 'Portionen' };
  }
  function reglerWerte(n) {
    if (n <= 12) { var a = [], min = Math.max(1, Math.round(n / 4)), max = Math.max(4, n * 3); for (var i = min; i <= max; i++) a.push(i); return a; }
    return [0.5, 1, 1.5, 2, 2.5, 3, 4].map(function (f) { return Math.round(n * f); });
  }
  function zahlLesen(s) { s = String(s).trim(); if (/^\d+\/\d+$/.test(s)) { var p = s.split('/'); return p[0] / p[1]; } return parseFloat(s.replace(',', '.')); }
  function zahlSchoen(w, e) {
    if (e === 'g' || e === 'ml') { if (w >= 100) return String(Math.round(w / 5) * 5); if (w >= 10) return String(Math.round(w)); return String(Math.round(w * 10) / 10).replace('.', ','); }
    if (e === 'kg' || e === 'l') return String(Math.round(w * 100) / 100).replace('.', ',');
    var v = Math.round(w * 4) / 4; if (v === 0) v = 0.25;
    var ganz = Math.floor(v), rest = v - ganz;
    var b = rest === 0.25 ? '¼' : rest === 0.5 ? '½' : rest === 0.75 ? '¾' : '';
    return (ganz ? String(ganz) : '') + b;
  }
  function mengeSkalieren(menge, einheit, f) {
    var e = einheit || '';
    if (!menge || f === 1) return [menge || '', e].filter(Boolean).join(' ');
    var werte = String(menge).split(/\s*[–-]\s*/).map(zahlLesen);
    if (werte.some(isNaN)) return [menge, e].filter(Boolean).join(' ');
    var neu = werte.map(function (w) { return w * f; });
    if (e === 'g' && neu[0] >= 1000) { neu = neu.map(function (w) { return w / 1000; }); e = 'kg'; }
    else if (e === 'ml' && neu[0] >= 1000) { neu = neu.map(function (w) { return w / 1000; }); e = 'l'; }
    else if (e === 'kg' && neu[neu.length - 1] < 1) { neu = neu.map(function (w) { return w * 1000; }); e = 'g'; }
    else if (e === 'l' && neu[neu.length - 1] < 1) { neu = neu.map(function (w) { return w * 1000; }); e = 'ml'; }
    if (MEHRZAHL[e] && neu[neu.length - 1] > 1) e = MEHRZAHL[e];
    return [neu.map(function (w) { return zahlSchoen(w, e); }).join('–'), e].filter(Boolean).join(' ');
  }
  function zutatenHtml(r, f) {
    return '<ul class="zutaten">' + liste(r.zutaten || [], function (z) {
      return '<li><span class="menge">' + esc(mengeSkalieren(z.menge, z.einheit, f)) + '</span><span>' + esc(z.zutat) + '</span></li>';
    }) + '</ul>';
  }
  function portionText(p, wert) {
    var f = wert / p.n;
    var t = String(Math.round(wert * 10) / 10).replace('.', ',');
    if (p.bis) t += '–' + String(Math.round(p.bis * f * 10) / 10).replace('.', ',');
    return t + ' ' + p.wort;
  }

  var rezeptFaktor = {};
  function rezeptDetail(ziel, rz, id) {
    var i = -1; rz.forEach(function (x, j) { if (x.id === id) i = j; });
    var r = rz[i];
    if (!r) { ziel.innerHTML = '<div class="leer">Rezept nicht gefunden.</div>'; return; }
    var p = portionenLesen(r.portionen), werte = reglerWerte(p.n);
    var pos = werte.indexOf(rezeptFaktor[r.id] ? Math.round(p.n * rezeptFaktor[r.id]) : p.n); if (pos < 0) pos = werte.indexOf(p.n);
    var farbe = KAT_FARBE[r.kategorie] || '#c99a3e';
    ziel.innerHTML = '<article class="detail rezept-detail">' +
      '<div class="detail-kopf">' + zurueck('#rezepte', 'Alle Rezepte') + '<div><span class="marke">' + esc(KATEGORIEN[r.kategorie] || r.kategorie) + '</span><h2>' + esc(r.name) + '</h2></div></div>' +
      '<div class="held" style="--k:' + farbe + '"><span class="held-symbol">' + ico(KAT_ICO[r.kategorie] || 'i-loeffel') + '</span><p class="held-text">' + esc(r.kurz) + '</p></div>' +
      '<div class="kacheln-3"><div class="meta-kachel">' + ico('i-uhr') + '<strong>' + esc(zeitText(r.zeit_min)) + '</strong><span>Zeit</span></div>' +
      '<div class="meta-kachel">' + stufeHtml(r.schwierigkeit) + '<span>Schwierigkeit</span></div>' +
      '<div class="meta-kachel">' + ico('i-welt') + '<strong>' + esc(herkunftKurz(r.land)) + '</strong><span>Herkunft</span></div></div>' +
      (r.nur_erwachsene ? '<div class="box-mythos"><strong>Nur für Erwachsene</strong>Dieses Getränk enthält Alkohol.</div>' : '') +
      '<section class="karte"><div class="regler-zeile"><div class="abschnitt-titel" style="margin:0">Zutaten</div>' +
      '<div class="regler" role="group" aria-label="Menge"><button class="rund-knopf" type="button" data-p="-1" aria-label="Weniger">' + ico('b-minus') + '</button>' +
      '<output class="regler-wert" id="portionen" aria-live="polite"></output><button class="rund-knopf" type="button" data-p="1" aria-label="Mehr">' + ico('b-plus') + '</button></div></div>' +
      '<p class="regler-basis" id="regler-basis"></p><div id="zutaten-box"></div></section>' +
      '<button class="knopf gross-knopf" type="button" id="schritt-start">' + ico('b-schritte') + '<span>Schritt für Schritt kochen</span></button>' +
      '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Zubereitung</div><ol class="schritte">' + liste(r.schritte || [], function (s) { return '<li>' + esc(s) + '</li>'; }) + '</ol></section>' +
      (r.hinweis ? '<div class="box-hinweis"><strong>Hinweis</strong>' + esc(r.hinweis) + '</div>' : '') +
      (r.herkunft ? '<section class="karte"><div class="abschnitt-titel" style="margin-top:0">Herkunft · ' + esc(r.land) + '</div><p style="margin:0">' + esc(r.herkunft) + '</p></section>' : '') +
      W.quellenHtml(r.quellen) +
      nachbarn(rz, i, function (x) { return '#rezepte/' + x.id; }, function (x) { return x.name; }) + '</article>';
    function zeichne() {
      var wert = werte[pos], f = wert / p.n;
      rezeptFaktor[r.id] = f;
      $('#portionen', ziel).textContent = portionText(p, wert);
      $('#regler-basis', ziel).textContent = f === 1 ? 'Grundrezept: ' + r.portionen : 'Umgerechnet auf das ' + String(Math.round(f * 100) / 100).replace('.', ',') + '-Fache · Grundrezept: ' + r.portionen;
      $('#zutaten-box', ziel).innerHTML = zutatenHtml(r, f);
      $$('[data-p]', ziel).forEach(function (b) { b.disabled = (+b.dataset.p < 0 && pos === 0) || (+b.dataset.p > 0 && pos === werte.length - 1); });
    }
    $$('[data-p]', ziel).forEach(function (b) { b.addEventListener('click', function () { pos = Math.max(0, Math.min(werte.length - 1, pos + (+b.dataset.p))); zeichne(); }); });
    $('#schritt-start', ziel).addEventListener('click', function () { schrittModus(r, werte[pos] / p.n); });
    zeichne();
  }

  // ---------- Schritt-für-Schritt: große Schritte, Bildschirm bleibt an (Wake Lock, wo vorhanden) ----------
  var sm = null;
  function wachHalten() {
    if (!sm) return;
    var info = $('#sm-wach', sm.box);
    if (!('wakeLock' in navigator)) { info.textContent = 'Hinweis: Dieser Browser kann den Bildschirm nicht wachhalten – bitte ab und zu antippen.'; return; }
    navigator.wakeLock.request('screen').then(function (l) {
      if (!sm) { l.release().catch(function () {}); return; }
      sm.lock = l; info.textContent = 'Der Bildschirm bleibt an, solange die Schritte offen sind.'; info.classList.add('an');
      l.addEventListener('release', function () { if (sm && sm.lock === l) { sm.lock = null; info.classList.remove('an'); } });
    }).catch(function () { info.textContent = 'Der Bildschirm konnte nicht wachgehalten werden (z. B. im Stromsparmodus) – bitte ab und zu antippen.'; info.classList.remove('an'); });
  }
  function schrittModus(r, f) {
    schrittEnde();
    var n = (r.schritte || []).length; if (!n) return;
    var box = document.createElement('div');
    box.className = 'schritt-modus'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Schritt für Schritt: ' + r.name);
    box.innerHTML = '<div class="sm-oben"><button class="rund-knopf" type="button" data-sm="zu" aria-label="Schließen">' + ico('i-zu') + '</button>' +
      '<div class="sm-titel"><strong>' + esc(r.name) + '</strong><span id="sm-zahl"></span></div>' +
      '<button class="rund-knopf" type="button" data-sm="zutaten" aria-label="Zutaten zeigen" aria-expanded="false">' + ico('b-liste') + '</button></div>' +
      '<div class="sm-balken"><i id="sm-balken"></i></div>' +
      '<div class="sm-zutaten" id="sm-zutaten" hidden><div class="abschnitt-titel" style="margin-top:0">Zutaten</div>' + zutatenHtml(r, f) + '</div>' +
      '<div class="sm-buehne" id="sm-buehne"></div>' +
      '<p class="sm-wach" id="sm-wach">…</p>' +
      '<div class="sm-unten"><button class="knopf leise" type="button" data-sm="zurueck">' + ico('i-zurueck') + '<span>Zurück</span></button><button class="knopf" type="button" data-sm="weiter"><span>Weiter</span>' + ico('i-pfeil') + '</button></div>';
    document.body.appendChild(box);
    document.body.classList.add('sm-offen');
    sm = { box: box, r: r, i: 0, lock: null };
    function zeige(i, richtung) {
      sm.i = i;
      var b = $('#sm-buehne', box);
      var neu = document.createElement('div');
      neu.className = 'sm-schritt' + (richtung && !ruhig() ? (richtung > 0 ? ' von-rechts' : ' von-links') : '');
      neu.innerHTML = '<span class="sm-nr">' + (i + 1) + '</span><p>' + esc(r.schritte[i]) + '</p>';
      b.innerHTML = ''; b.appendChild(neu);
      $('#sm-zahl', box).textContent = 'Schritt ' + (i + 1) + ' von ' + n;
      $('#sm-balken', box).style.transform = 'scaleX(' + ((i + 1) / n).toFixed(3) + ')';
      $('[data-sm="zurueck"]', box).disabled = i === 0;
      $('[data-sm="weiter"] span', box).textContent = i === n - 1 ? 'Fertig' : 'Weiter';
    }
    function weiter(d) {
      var z = sm.i + d;
      if (z >= n) { schrittEnde(); hinweis('Fertig – guten Appetit!'); return; }
      if (z < 0) return;
      zeige(z, d);
    }
    box.addEventListener('click', function (e) {
      var k = e.target.closest('[data-sm]'); if (!k) return;
      var was = k.dataset.sm;
      if (was === 'zu') schrittEnde();
      else if (was === 'weiter') weiter(1);
      else if (was === 'zurueck') weiter(-1);
      else if (was === 'zutaten') { var z = $('#sm-zutaten', box); z.hidden = !z.hidden; k.setAttribute('aria-expanded', String(!z.hidden)); }
    });
    // Wischen: links = weiter, rechts = zurück
    var x0 = null, y0 = 0;
    var buehne = $('#sm-buehne', box);
    buehne.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; });
    buehne.addEventListener('pointerup', function (e) {
      if (x0 == null) return; var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) weiter(dx < 0 ? 1 : -1);
    });
    sm.taste = function (e) { if (e.key === 'ArrowRight') weiter(1); else if (e.key === 'ArrowLeft') weiter(-1); else if (e.key === 'Escape') schrittEnde(); };
    document.addEventListener('keydown', sm.taste);
    zeige(0, 0);
    wachHalten();
    setTimeout(function () { var w = $('[data-sm="weiter"]', box); if (w) w.focus({ preventScroll: true }); }, 40);
  }
  function schrittEnde() {
    if (!sm) return;
    var s = sm; sm = null;
    if (s.lock) s.lock.release().catch(function () {});
    document.removeEventListener('keydown', s.taste);
    s.box.remove();
    document.body.classList.remove('sm-offen');
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden && sm && !sm.lock) wachHalten(); });

  // =====================================================================
  // GEDICHTE: elegante Leseansicht + Vorlesen mit der Stimme des Geräts
  // =====================================================================
  var ZIER = '<svg class="zier-linie" viewBox="0 0 240 24" aria-hidden="true"><path d="M8 12h86M146 12h86" stroke="currentColor" stroke-width="1" fill="none" opacity=".6"/>' +
    '<path d="M94 12c6-7 14-7 18 0-4 7-12 7-18 0zM146 12c-6-7-14-7-18 0 4 7 12 7 18 0z" fill="none" stroke="currentColor" stroke-width="1.1"/>' +
    '<path d="M120 4l2.4 5.6 5.6 2.4-5.6 2.4-2.4 5.6-2.4-5.6-5.6-2.4 5.6-2.4z" fill="currentColor"/><circle cx="8" cy="12" r="1.6" fill="currentColor"/><circle cx="232" cy="12" r="1.6" fill="currentColor"/></svg>';
  function titelTeile(t) { var m = String(t).match(/^(.*?)\s*\((.*)\)\s*$/); return m ? [m[1], m[2]] : [t, '']; }
  function todesjahr(l) { var m = String(l || '').match(/(\d{4})\D*$/); return m ? +m[1] : null; }
  function ersteZeile(text) { return String(text || '').split('\n').filter(function (z) { return z.trim(); })[0] || ''; }
  function strophen(text) { return String(text || '').split(/\n\s*\n/).map(function (s) { return s.replace(/^\n+|\n+$/g, ''); }).filter(Boolean); }
  var schriftGrad = W.speicherLesen('wz-lesegroesse', 19);

  function zeigeGedichte(rest) {
    var ziel = $('#gedichte-inhalt');
    vorleserStopp();
    mitLaden(ziel, ['gedichte'], function (gd) {
      if (rest[0]) return gedichtDetail(ziel, gd, rest[0]);
      var de = gd.filter(function (g) { return g.sprache === 'de'; }), en = gd.filter(function (g) { return g.sprache !== 'de'; });
      var karte = function (g) {
        var tt = titelTeile(g.titel);
        return '<a class="karte gedicht-karte" href="#gedichte/' + esc(g.id) + '"><h3>' + esc(tt[0]) + '</h3><p class="gk-autor">' + esc(g.autor.replace(/\s*\(.*$/, '')) + (g.lebensdaten ? ' <span>' + esc(g.lebensdaten) + '</span>' : '') + '</p>' +
          '<p class="gk-zeile"' + (g.sprache !== 'de' ? ' lang="' + esc(g.sprache) + '"' : '') + '>' + esc(ersteZeile(g.text)) + ' …</p></a>';
      };
      ziel.innerHTML = '<div class="abschnitt-titel">Deutsch</div><div class="raster raster-gedichte">' + liste(de, karte) + '</div>' +
        (en.length ? '<div class="abschnitt-titel">Englisch</div><div class="raster raster-gedichte">' + liste(en, karte) + '</div>' : '') +
        '<p class="hinweis-klein">Alle Gedichte sind gemeinfrei – ihre Verfasser starben vor mehr als 70 Jahren.' + ('speechSynthesis' in window ? ' Zum Vorlesen ein Gedicht öffnen.' : '') + '</p>';
    });
  }
  function gedichtDetail(ziel, gd, id) {
    var i = -1; gd.forEach(function (x, j) { if (x.id === id) i = j; });
    var g = gd[i];
    if (!g) { ziel.innerHTML = '<div class="leer">Gedicht nicht gefunden.</div>'; return; }
    var tt = titelTeile(g.titel), tod = todesjahr(g.lebensdaten), heuteJahr = W.ausTn(W.heute()).y;
    var frei = tod && heuteJahr - tod > 70;
    var abgleich = g.abgleich === 'teil' ? 'Der Wortlaut wurde ganz oder teilweise mit einem Abdruck verglichen.' : 'Der Wortlaut folgt der gängigen gemeinfreien Fassung und wurde noch nicht Zeile für Zeile mit dem Original verglichen.';
    var kannLesen = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
    ziel.innerHTML = '<article class="detail gedicht-detail">' +
      '<div class="detail-kopf">' + zurueck('#gedichte', 'Alle Gedichte') + '<div><span class="marke">Gedicht' + (g.jahr ? ' · ' + esc(g.jahr) : '') + '</span></div></div>' +
      '<div class="lese-blatt" style="--lese:' + schriftGrad + 'px">' +
      '<header class="lese-kopf">' + ZIER + '<h2 class="lese-titel' + (latein(tt[0]) ? '' : ' ohne-schwung') + '">' + esc(tt[0]) + '</h2>' + (tt[1] ? '<p class="lese-unter">' + esc(tt[1]) + '</p>' : '') +
      '<p class="lese-autor">' + esc(g.autor) + '</p>' + (g.lebensdaten ? '<p class="lese-leben">' + esc(g.lebensdaten) + '</p>' : '') + '</header>' +
      '<div class="lese-werkzeug">' +
      (kannLesen ? '<button class="knopf" type="button" id="vorlesen">' + ico('b-laut') + '<span>Vorlesen</span></button>' : '') +
      '<div class="schrift-knoepfe" role="group" aria-label="Schriftgröße"><button class="rund-knopf" type="button" data-grad="-1" aria-label="Schrift kleiner"><span class="a-klein">A</span></button><button class="rund-knopf" type="button" data-grad="1" aria-label="Schrift größer"><span class="a-gross">A</span></button></div></div>' +
      (g.kurz ? '<p class="lese-kurz">' + esc(g.kurz) + '</p>' : '') +
      '<div class="lese-text vers"' + (g.sprache !== 'de' ? ' lang="' + esc(g.sprache) + '"' : '') + '>' + liste(strophen(g.text), function (s, j) { return '<p class="strophe" data-s="' + j + '">' + esc(s) + '</p>'; }) + '</div>' +
      ZIER + '</div>' +
      (kannLesen ? '' : '<p class="hinweis-klein">Vorlesen: Dieser Browser bietet keine Sprachausgabe.</p>') +
      '<div class="box-hinweis"><strong>' + (frei ? 'Gemeinfrei' : 'Zum Text') + '</strong>' + (frei ? esc(g.autor.replace(/\s*\(.*$/, '')) + ' starb ' + tod + ' – das ist mehr als 70 Jahre her, darum darf der Text frei abgedruckt werden. ' : '') + esc(abgleich) + (g.erstdruck ? ' Erstdruck: ' + esc(g.erstdruck) + '.' : '') + '</div>' +
      W.quellenHtml([g.beleg, g.wikisource ? { url: g.wikisource, titel: 'Zum Gegenlesen' } : null]) +
      nachbarn(gd, i, function (x) { return '#gedichte/' + x.id; }, function (x) { return titelTeile(x.titel)[0]; }) + '</article>';
    var blatt = $('.lese-blatt', ziel);
    $$('[data-grad]', ziel).forEach(function (b) {
      b.addEventListener('click', function () {
        schriftGrad = Math.max(15, Math.min(28, schriftGrad + 2 * (+b.dataset.grad)));
        blatt.style.setProperty('--lese', schriftGrad + 'px'); W.speicherSchreiben('wz-lesegroesse', schriftGrad);
      });
    });
    var k = $('#vorlesen', ziel);
    if (k) k.addEventListener('click', function () { if (vorleser) vorleserStopp(); else vorlesen(g, k, ziel); });
  }

  // Vorleser: Strophe für Strophe (zuverlässiger als ein langer Text, und die aktuelle Strophe leuchtet)
  var vorleser = null;
  function vorleserStopp() {
    if (!vorleser) return;
    var v = vorleser; vorleser = null;
    try { speechSynthesis.cancel(); } catch (e) { /* egal */ }
    if (v.knopf) v.knopf.innerHTML = ico('b-laut') + '<span>Vorlesen</span>';
    $$('.strophe.liest').forEach(function (s) { s.classList.remove('liest'); });
  }
  function vorlesen(g, knopf, ziel) {
    vorleserStopp();
    try { speechSynthesis.cancel(); } catch (e) { /* egal */ }
    var lang = g.sprache === 'de' ? 'de-DE' : g.sprache === 'en' ? 'en-GB' : g.sprache;
    var stimme = stimmeFuer(lang);
    var teile = $$('.strophe', ziel);
    if (!teile.length) return;
    var v = vorleser = { knopf: knopf };
    knopf.innerHTML = ico('i-halt') + '<span>Stopp</span>';
    if (!stimme && (speechSynthesis.getVoices() || []).length) hinweis('Keine ' + (g.sprache === 'de' ? 'deutsche' : 'passende') + ' Stimme auf diesem Gerät gefunden – es liest die Standardstimme.', 4200);
    var titel = new SpeechSynthesisUtterance(titelTeile(g.titel)[0] + '. Von ' + g.autor.replace(/\s*\(.*$/, '') + '.');
    // Lange Strophen in Häppchen zu 4 Zeilen (manche Sprachausgaben brechen lange Texte sonst ab)
    var alle = [titel], zuStrophe = [-1];
    teile.forEach(function (s, n) {
      var z = (s.innerText || s.textContent).split(/\n+/).filter(function (x) { return x.trim(); });
      if (!z.length) z = [s.textContent];
      for (var i = 0; i < z.length; i += 4) { alle.push(new SpeechSynthesisUtterance(z.slice(i, i + 4).join('\n'))); zuStrophe.push(n); }
    });
    alle.forEach(function (u, j) {
      u.lang = lang; if (stimme) u.voice = stimme; u.rate = 0.9; u.pitch = 1;
      u.onstart = function () { if (vorleser !== v) return; var n0 = zuStrophe[j]; teile.forEach(function (s, n) { s.classList.toggle('liest', n === n0); }); var s = teile[n0]; if (s && s.getBoundingClientRect().top > window.innerHeight * 0.7) s.scrollIntoView({ block: 'center', behavior: ruhig() ? 'auto' : 'smooth' }); };
      u.onerror = function (e) { if (vorleser === v && e.error !== 'interrupted' && e.error !== 'canceled') { vorleserStopp(); hinweis('Vorlesen ging nicht – vielleicht ist die Sprachausgabe am Gerät aus.'); } };
      if (j === alle.length - 1) u.onend = function () { if (vorleser === v) vorleserStopp(); };
      speechSynthesis.speak(u);
    });
  }
  // Stimmen kommen auf manchen Geräten erst später
  try { if ('speechSynthesis' in window) speechSynthesis.getVoices(); } catch (e) { /* egal */ }

  // =====================================================================
  // SUCHE über alles: Lieder, Länder, Rezepte, Gedichte, Ursprung, Bräuche
  // =====================================================================
  var index = null;
  function baueIndex(welt, rz, gd, artikel, roh) {
    var e = [];
    function dazu(gruppe, titel, unter, href, symbol, felder, text) { e.push({ g: gruppe, t: titel, u: unter, h: href, s: symbol, nt: norm(titel), nf: norm(felder), roh: text || '' }); }
    var alle = grosseListe(roh), gesehen = {};
    artikel.forEach(function (a) {
      var p = partner(a.titel, a.id, alle); if (p) gesehen[p.id] = 1;
      dazu('Lieder', a.titel, 'Lied-Geschichte' + (liedJahr(a) ? ' · ' + liedJahr(a) : ''), '#lieder/' + a.id, LIED_ICO[a.id] || 'i-lied', a.kurz + ' ' + (p ? p.interpret || '' : '') + ' ' + liste(a.text, function (t) { return t.absatz + ' '; }), a.kurz);
    });
    alle.forEach(function (x) {
      if (gesehen[x.id]) return;
      dazu('Lieder', x.titel, [x.interpret || (x.typ === 'liedgut' ? 'traditionell' : ''), x.jahr].filter(Boolean).join(' · '), '#lieder/' + x.id, 'i-lied', (x.interpret || '') + ' ' + (x.von || '') + ' ' + (x.entstehung || '') + ' ' + (x.hintergrund || ''), x.entstehung || x.hintergrund);
    });
    welt.laender.forEach(function (l) {
      dazu('Länder', l.land, l.gruss, '#welt/land/' + l.iso2, null, [l.gruss, l.region, l.wie_man_feiert, (l.besonderheiten || []).join(' '), (l.typisches_essen || []).join(' ')].join(' '), l.wie_man_feiert);
      e[e.length - 1].iso = l.iso2;
    });
    rz.forEach(function (r) {
      dazu('Rezepte', r.name, (KATEGORIEN[r.kategorie] || '') + ' · ' + herkunftKurz(r.land), '#rezepte/' + r.id, KAT_ICO[r.kategorie] || 'i-loeffel', [r.kurz, r.land, liste(r.zutaten, function (z) { return z.zutat + ' '; }), r.herkunft].join(' '), r.kurz);
    });
    gd.forEach(function (g) {
      dazu('Gedichte', titelTeile(g.titel)[0], g.autor.replace(/\s*\(.*$/, '') + (g.lebensdaten ? ' · ' + g.lebensdaten : ''), '#gedichte/' + g.id, 'i-gedicht', g.autor + ' ' + g.titel + ' ' + g.text, g.text);
    });
    urSortiert(welt).forEach(function (u) {
      dazu('Ursprung und Bräuche', u.thema, urInfo(u).jahr + ' · ' + u.ort, '#welt/ursprung/' + u.id, urInfo(u).ico, u.text + ' ' + u.ort + ' ' + (u.hinweis || '') + ' ' + (u.mythos || ''), u.text);
    });
    welt.dazu.forEach(function (d) {
      dazu('Ursprung und Bräuche', d.thema, 'Was dazugehört', '#welt/dazu/' + d.id, DAZU_ICO[d.id] || 'i-stern', d.text + ' ' + (d.mythos || ''), d.text);
    });
    return e;
  }
  function ausschnitt(text, q) {
    var t = String(text || '').replace(/\s+/g, ' '), l = t.toLowerCase(), i = l.indexOf(q.toLowerCase());
    if (i < 0) return '';
    var a = Math.max(0, i - 40), b = Math.min(t.length, i + q.length + 70);
    return (a ? '… ' : '') + esc(t.slice(a, i)) + '<mark>' + esc(t.slice(i, i + q.length)) + '</mark>' + esc(t.slice(i + q.length, b)) + (b < t.length ? ' …' : '');
  }
  var suchWort = '';
  function zeigeSuche(rest) {
    var ziel = $('#suche-inhalt');
    if (rest[0] != null) suchWort = rest.join('/');
    var wurde = ziel.querySelector('#gross-suche');
    if (!wurde) {
      ziel.innerHTML = suchFeld('gross-suche', 'Lied, Land, Rezept, Gedicht …', suchWort) + '<div id="such-ergebnis" aria-live="polite"></div>';
    } else if (wurde.value !== suchWort) wurde.value = suchWort;
    var feld = $('#gross-suche', ziel), aus = $('#such-ergebnis', ziel);
    if (!index) aus.innerHTML = '<div class="laden">Alles wird für die Suche vorbereitet …</div>';
    Promise.all([lade('welt'), lade('rezepte'), lade('gedichte'), lade('lieder-artikel'), lade('lieder', true)]).then(function (d) {
      if (!index) index = baueIndex(d[0], d[1], d[2], d[3], d[4]);
      zeichne();
    }).catch(function () { W.ladeFehler(aus, function () { zeigeSuche(rest); }); });
    var zeit = 0;
    if (!feld.dataset.an) {
      feld.dataset.an = '1';
      feld.addEventListener('input', function () {
        suchWort = feld.value; clearTimeout(zeit);
        zeit = setTimeout(function () { history.replaceState(null, '', '#suche' + (suchWort ? '/' + encodeURIComponent(suchWort) : '')); zeichne(); }, 120);
      });
      feld.addEventListener('keydown', function (e) { if (e.key === 'Enter') feld.blur(); });
    }
    if (!suchWort) setTimeout(function () { try { feld.focus({ preventScroll: true }); } catch (e) { /* egal */ } }, 60);
    function zeichne() {
      if (!index) return;
      var q = norm(suchWort);
      if (q.length < 2) {
        aus.innerHTML = '<div class="such-start"><p>Tippe mindestens zwei Buchstaben – zum Beispiel:</p><div class="mini-reihe">' +
          liste(['Stille Nacht', 'Zimt', 'Mexiko', 'Rilke', 'Krippe', 'Last Christmas', 'Glühwein', 'Schweden'], function (b) { return '<a class="mini-link" href="#suche/' + encodeURIComponent(b) + '">' + ico('b-suche') + '<span>' + esc(b) + '</span></a>'; }) + '</div></div>';
        return;
      }
      var woerter = q.split(' ');
      var treffer = index.map(function (x) {
        var p = 0;
        for (var i = 0; i < woerter.length; i++) {
          var w = woerter[i];
          if (x.nt.indexOf(w) === 0) p += 30; else if (x.nt.indexOf(' ' + w) >= 0) p += 22; else if (x.nt.indexOf(w) >= 0) p += 14;
          else if (x.nf.indexOf(w) >= 0) p += 4; else return null;
        }
        return { x: x, p: p };
      }).filter(Boolean).sort(function (a, b) { return b.p - a.p; });
      if (!treffer.length) { aus.innerHTML = '<div class="leer">Nichts gefunden zu „' + esc(suchWort) + '“. Andere Schreibweise versuchen?</div>'; return; }
      var gruppen = ['Lieder', 'Länder', 'Rezepte', 'Gedichte', 'Ursprung und Bräuche'];
      var html = '<p class="treffer">' + treffer.length + (treffer.length === 1 ? ' Treffer' : ' Treffer') + '</p>';
      gruppen.forEach(function (gname) {
        var t = treffer.filter(function (r) { return r.x.g === gname; });
        if (!t.length) return;
        html += '<section class="such-gruppe"><div class="abschnitt-titel">' + esc(gname) + ' <span class="chip-zahl">' + t.length + '</span></div><ul class="such-liste">' + liste(t.slice(0, 12), function (r) {
          var x = r.x, s = x.p < 14 ? ausschnitt(x.roh, suchWort.trim().split(/\s+/)[0]) : '';
          return '<li><a class="such-zeile" href="' + esc(x.h) + '">' + (x.iso ? fahne(x.iso, 'fahne fahne-mini') : '<span class="sz-symbol">' + ico(x.s || 'i-stern') + '</span>') +
            '<span class="sz-text"><strong>' + esc(x.t) + '</strong><small>' + esc(x.u) + '</small>' + (s ? '<span class="sz-aus">' + s + '</span>' : '') + '</span>' + ico('i-pfeil', 'lz-pfeil') + '</a></li>';
        }) + '</ul>' + (t.length > 12 ? '<p class="hinweis-links">… und ' + (t.length - 12) + ' weitere – genauer suchen.</p>' : '') + '</section>';
      });
      aus.innerHTML = html;
    }
  }

  // ---------- Übergabe an app.js ----------
  window.WZB = {
    welt: zeigeWelt, lieder: zeigeLieder, rezepte: zeigeRezepte, gedichte: zeigeGedichte, suche: zeigeSuche,
    stoppe: function () { if (window.WZN) window.WZN.stoppe(); stoppeMelodie(); vorleserStopp(); schrittEnde(); try { if ('speechSynthesis' in window && speechSynthesis.speaking) speechSynthesis.cancel(); } catch (e) { /* egal */ } }
  };
})();
