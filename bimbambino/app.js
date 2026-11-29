/* Kaufen 1.0 – Knopf „Im Store kaufen“ (eigenständig, ohne kern.js nutzbar, z. B. später im Hit-Archiv).
   Ablauf: Beim Aufklappen eines Eintrags (oder spätestens beim Antippen) sucht der Knopf den Titel über die öffentliche
   Such-Schnittstelle des Stores (JSONP, weil die Schnittstelle keine CORS-Kopfzeilen setzt), wählt die passende Fassung
   (Interpret + Titel normalisiert; Single/Original-Album vor Sammlungen; Jahr der Erstveröffentlichung bevorzugt) und
   verlinkt direkt die Kaufseite mit app=itunes – das öffnet auf dem iPhone die Store-App statt der Musik-App.
   Ergebnis je Lied im Gerät zwischengespeichert. Ohne Treffer oder offline: ehrlicher Hinweis und ein Suchlink.
   Einbinden: FsKaufen.knopfHtml({t, i, s, al, j, album}, symbolHtml) erzeugt den Knopf, FsKaufen.vorbereiten(el) startet
   die Suche für alle Knöpfe in el, FsKaufen.klick(a, ev) gehört in den Klick-Handler (data-act="kauf"). */
(function (w) {
  'use strict';
  var API = w.FS_KAUFEN_API || 'https://itunes.apple.com/search';
  var SUCHE = 'https://music.apple.com/de/search?term=';
  var LAND = 'de', ZEIT = 6000, TAG = 864e5, HALT_TREFFER = 30 * TAG, HALT_LEER = TAG, PRE = 'fs-kauf1:';
  var laufend = {}, nr = 0;

  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss')
      .replace(/[’'`´]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
  }
  // Titel-Kern: ohne Klammerzusätze, „- Radio Edit“, „feat. …“
  function kernTitel(s) {
    return norm(String(s || '').replace(/\s*[([{][^)\]}]*[)\]}]/g, ' ').replace(/\s[-–]\s.*$/, ' ').replace(/\s(feat|ft|featuring)\.?\s.*$/i, ' '));
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function lies(k) { try { var v = JSON.parse(localStorage.getItem(PRE + k) || 'null'); return v && Date.now() - v.z < (v.u ? HALT_TREFFER : HALT_LEER) ? v : null; } catch (e) { return null; } }
  function merke(k, v) { try { v.z = Date.now(); localStorage.setItem(PRE + k, JSON.stringify(v)); } catch (e) { /* privat/voll: ohne Zwischenspeicher */ } }
  function schluessel(q) { return (q.album ? 'a:' : 'l:') + norm(q.i) + '|' + norm(q.t) + '|' + (q.j || ''); }

  // Kaufseite: app=itunes anhängen (ersetzt ein vorhandenes app=music)
  function storeUrl(u) {
    if (!u) return '';
    u = String(u).replace(/([?&])app=[^&#]*&?/g, '$1').replace(/[?&]$/, '');
    return u + (u.indexOf('?') >= 0 ? '&' : '?') + 'app=itunes';
  }
  function suchUrl(q) { return SUCHE + encodeURIComponent(q.s || [q.i, q.t].filter(Boolean).join(' ')) + '&app=itunes'; }

  function jsonp(url) {
    return new Promise(function (ok, nein) {
      var name = 'fsKauf' + Date.now().toString(36) + (nr++), s = document.createElement('script'), fertig = false;
      function ende() { fertig = true; clearTimeout(t); try { delete w[name]; } catch (e) { w[name] = undefined; } if (s.parentNode) s.parentNode.removeChild(s); }
      var t = setTimeout(function () { if (!fertig) { ende(); nein(new Error('zeit')); } }, ZEIT);
      w[name] = function (d) { if (!fertig) { ende(); ok(d); } };
      s.onerror = function () { if (!fertig) { ende(); nein(new Error('netz')); } };
      s.async = true; s.src = url + '&callback=' + name;
      document.head.appendChild(s);
    });
  }

  var SAMMLUNG = /\b(hits|best of|greatest|collection|compilation|anthology|essential|ultimate|ultimative|party|megamix|sampler|kult|the very best|die grossten|platinum|bravo|charts|top 100|80er|90er|80s|90s|oldies|fete|fetenhits)\b/;
  var FASSUNG = [[/\b(karaoke|instrumental|originally performed|made famous|tribute|cover)\b/, -70], [/\b(live|unplugged|concert)\b/, -30],
    [/\b(remix|mix|club|dub|extended|maxi)\b/, -18], [/\b(version|neuaufnahme|re recorded|rerecorded|new|edit)\b/, -8], [/\b(remaster(ed)?|mono|stereo)\b/, -3]];
  function bewerte(r, q) {
    var album = q.album, name = album ? r.collectionName : r.trackName, url = album ? r.collectionViewUrl : r.trackViewUrl;
    if (!url || !name || (!album && r.kind && r.kind !== 'song')) return -1;
    var qt = kernTitel(q.t), rt = kernTitel(name), voll = norm(name), punkte = 0;
    if (!qt || !rt) return -1;
    if (rt === qt) punkte += 50; else if (rt.indexOf(qt) === 0 || qt.indexOf(rt) === 0) punkte += 28; else return -1;
    var qi = norm(q.i), ra = norm(r.artistName), qs = norm(q.s);
    if (qi && ra === qi) punkte += 30;
    else if (qi && ra && (ra.indexOf(qi) >= 0 || qi.indexOf(ra) >= 0)) punkte += 20;
    else if (ra && qs && (' ' + qs + ' ').indexOf(' ' + ra + ' ') >= 0) punkte += 18;
    else return -1;
    var qvoll = norm(q.t + ' ' + (q.s || ''));
    FASSUNG.forEach(function (f) { if (f[0].test(voll) && !f[0].test(qvoll)) punkte += f[1]; });
    var sam = norm(r.collectionName), kuenstler = norm(r.collectionArtistName);
    if (!album) {
      if (/\b(various artists|verschiedene interpreten|diverse interpreten|various)\b/.test(kuenstler)) punkte -= 35;
      if (SAMMLUNG.test(sam) && !(q.al && sam.indexOf(norm(q.al)) >= 0)) punkte -= 15;
      if (/\s-\s(single|ep)$/i.test(r.collectionName || '') || (r.trackCount && r.trackCount <= 4)) punkte += 18;
      if (q.al && sam && (sam === norm(q.al) || sam.indexOf(norm(q.al)) === 0)) punkte += 22;
    }
    var rj = parseInt(String(r.releaseDate || '').slice(0, 4), 10), qj = parseInt(q.j, 10);
    if (rj && qj) punkte += rj === qj ? 20 : -Math.min(20, Math.abs(rj - qj) * 2);
    if ((album ? r.collectionPrice : r.trackPrice) > 0) punkte += 5;
    return punkte;
  }
  function preis(r, album) {
    var p = album ? r.collectionPrice : r.trackPrice;
    if (!(p > 0)) return '';
    try { return new Intl.NumberFormat('de-DE', { style: 'currency', currency: r.currency || 'EUR' }).format(p); } catch (e) { return p + ' ' + (r.currency || ''); }
  }
  function waehle(liste, q) {
    var best = null, bp = 44;
    (liste || []).forEach(function (r) {
      var p = bewerte(r, q);
      if (p > bp || (p === bp && best && String(r.releaseDate) < String(best.releaseDate))) { best = r; bp = p; }
    });
    if (!best) return null;
    var j = String(best.releaseDate || '').slice(0, 4), sam = q.album ? '' : (best.collectionName || '').replace(/\s-\s(Single|EP)$/i, ' (Single)');
    return { u: storeUrl(q.album ? best.collectionViewUrl : best.trackViewUrl), info: [sam, j, preis(best, q.album)].filter(Boolean).join(' · ') };
  }
  function anfrage(term, q) {
    return API + '?term=' + encodeURIComponent(term).replace(/%20/g, '+') + '&country=' + LAND + '&media=music&entity=' + (q.album ? 'album' : 'song') + '&limit=10';
  }
  // Promise -> {u, info} (Kaufseite) | {leer: 1} (kein passender Titel) ; wirft bei offline/Zeitüberschreitung
  function suche(q) {
    var k = schluessel(q), alt = lies(k);
    if (alt) return Promise.resolve(alt);
    if (laufend[k]) return laufend[k];
    var bereinigt = function (s) { return String(s || '').replace(/[„“”"«»]/g, ' ').replace(/\s+/g, ' ').trim(); };
    var begriffe = [bereinigt(q.t + ' ' + (q.i || ''))];
    if (q.s && bereinigt(q.s) !== begriffe[0]) begriffe.push(bereinigt(q.s));
    var i = 0;
    function naechster() {
      return jsonp(anfrage(begriffe[i], q)).then(function (d) {
        var treffer = waehle(d && d.results, q);
        if (treffer) return treffer;
        i++;
        return i < begriffe.length ? naechster() : { leer: 1 };
      });
    }
    var p = laufend[k] = naechster().then(function (erg) { merke(k, erg); delete laufend[k]; return erg; },
      function (f) { delete laufend[k]; throw f; });
    return p;
  }

  function daten(a) { var d = a.dataset; return { t: d.kt, i: d.ki, s: d.ks, al: d.kal, j: d.kj, album: d.ka === '1' }; }
  function zeige(a, zustand, text, url) {
    a.dataset.kz = zustand;
    if (url) a.href = url;
    var b = a.querySelector('.kauf-t'), s = a.querySelector('.kauf-i');
    if (b) b.textContent = zustand === 'leer' || zustand === 'offline' ? 'Im Store suchen' : 'Im Store kaufen';
    if (s) s.textContent = text;
  }
  // je Knopf genau eine laufende Suche (a._kauf); offline wird beim nächsten Aufklappen neu versucht
  function pruefe(a) {
    if (a._kauf && a.dataset.kz !== 'offline') return a._kauf;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) { zeige(a, 'offline', 'Offline – die Kaufseite lässt sich gerade nicht suchen.'); return Promise.resolve(); }
    zeige(a, 'sucht', 'Sucht die Kaufseite …');
    a._kauf = suche(daten(a)).then(function (erg) {
      if (erg.u) zeige(a, 'ok', erg.info ? 'Gefunden: ' + erg.info : 'Kaufseite gefunden', erg.u);
      else zeige(a, 'leer', 'Keine genaue Kaufseite gefunden – öffnet die Suche (kann in der Musik-App landen).');
    }, function () { zeige(a, 'offline', 'Kein Netz oder keine Antwort – öffnet die Suche.'); });
    return a._kauf;
  }
  function vorbereiten(el) {
    Array.prototype.forEach.call((el || document).querySelectorAll('a[data-act="kauf"]'), function (a) { pruefe(a); });
  }
  function klick(a, ev) {
    var z = a.dataset.kz;
    if (z === 'ok' || z === 'leer' || z === 'offline') return;   // normaler Link (Kaufseite oder Suche)
    ev.preventDefault();
    if (a.dataset.warte) return;
    a.dataset.warte = '1';
    pruefe(a).then(function () {
      delete a.dataset.warte;
      var fenster = null;
      try { fenster = w.open(a.href, '_blank'); } catch (e) { fenster = null; }
      if (fenster) { try { fenster.opener = null; } catch (e) { /* egal */ } }
      else { var s = a.querySelector('.kauf-i'); if (s) s.textContent = (a.dataset.kz === 'ok' ? 'Kaufseite gefunden' : 'Suche bereit') + ' – bitte noch einmal tippen.'; }
    });
  }
  function knopfHtml(q, symbol) {
    return '<a class="kauf" data-act="kauf" href="' + esc(suchUrl(q)) + '" target="_blank" rel="noopener noreferrer" data-kt="' + esc(q.t) + '" data-ki="' + esc(q.i || '') + '"' +
      (q.s ? ' data-ks="' + esc(q.s) + '"' : '') + (q.al ? ' data-kal="' + esc(q.al) + '"' : '') + (q.j ? ' data-kj="' + esc(q.j) + '"' : '') + (q.album ? ' data-ka="1"' : '') + '>' +
      (symbol || '') + '<span class="kauf-txt"><span class="kauf-t">Im Store kaufen</span><small class="kauf-i" aria-live="polite">Kaufseite wird gesucht …</small></span></a>';
  }
  w.FsKaufen = { suche: suche, storeUrl: storeUrl, suchUrl: suchUrl, knopfHtml: knopfHtml, vorbereiten: vorbereiten, klick: klick, norm: norm, bewerte: bewerte, waehle: waehle };
})(window);

/* Fanseiten-Kern 1.0 – eine Datei für alle Fanseiten. Inhalt kommt aus <script id="start"> und daten/<bereich>.json. */
(function () {
  'use strict';
  var START = JSON.parse(document.getElementById('start').textContent);
  var ID = START.id;
  var main = document.getElementById('ansicht');
  var kopfTitel = document.getElementById('kopf-titel');
  var zurueck = document.getElementById('zurueck');

  var SYM = {
    ausweis: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="11" r="2.2"/><path d="M5.8 16.2c.8-1.5 1.9-2.2 3.2-2.2s2.4.7 3.2 2.2M14.5 10h4M14.5 13.5h3"/>',
    uhr: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    stift: '<path d="M4 20l4-1 11-11-3-3L5 16l-1 4z"/><path d="M14 6l3 3"/>',
    hand: '<path d="M7 21v-6.5C5.4 13.3 5 11.4 5 9.5a7 7 0 0 1 14 0c0 1.9-.4 3.8-2 5V21"/><circle cx="9.5" cy="9" r="1.1"/><circle cx="14.5" cy="9" r="1.1"/><path d="M10 13.2h4"/>',
    figuren: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M15.6 14.2c3 .2 5.4 2.6 5.4 5.8"/>',
    heft: '<path d="M4 4h16v12H9.5L4 20z"/><path d="M8 8h8M8 11.5h5"/>',
    tv: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 3l4 4 4-4"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4"/>',
    spiel: '<path d="M6.5 8h11a4.5 4.5 0 0 1 4.5 4.5v.3a3.7 3.7 0 0 1-6.6 2.3L14 13.5h-4l-1.4 1.6A3.7 3.7 0 0 1 2 12.8v-.3A4.5 4.5 0 0 1 6.5 8z"/><path d="M7 10.3v3.4M5.3 12h3.4"/><circle cx="16" cy="11" r=".9"/><circle cx="18" cy="13" r=".9"/>',
    buch: '<path d="M3.5 5h6a2.5 2.5 0 0 1 2.5 2.5V20a2 2 0 0 0-2-2H3.5z"/><path d="M20.5 5h-6A2.5 2.5 0 0 0 12 7.5V20a2 2 0 0 1 2-2h6.5z"/>',
    lupe: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
    stern: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    siegel: '<circle cx="12" cy="9.5" r="6"/><path d="M9.4 9.6l1.8 1.8 3.4-3.6M8.6 14.6L7 21l5-2.5 5 2.5-1.6-6.4"/>',
    rakete: '<path d="M12 2.5c3 2.5 4.5 6 4.5 9.8L15 16H9l-1.5-3.7C7.5 8.5 9 5 12 2.5z"/><circle cx="12" cy="9" r="1.7"/><path d="M9 16l-3 3 .8-4.2M15 16l3 3-.8-4.2M10.6 19.4L12 22l1.4-2.6"/>',
    kette: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1"/>',
    flagge: '<path d="M5 21V4"/><path d="M5 4h12.5l-2.2 4 2.2 4H5"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.3v7.4l6-3.7z"/>',
    haus: '<path d="M3 11l9-7 9 7"/><path d="M5 9.8V20h14V9.8"/><path d="M10 20v-5h4v5"/>',
    zurueck: '<path d="M15 5l-7 7 7 7"/>',
    weiter: '<path d="M9 5l7 7-7 7"/>',
    runter: '<path d="M6 9l6 6 6-6"/>',
    extern: '<path d="M14 4h6v6M20 4l-8.5 8.5"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    mischen: '<path d="M3 17h3.5c3.5 0 5.5-10 9-10H21"/><path d="M3 7h3.5c1.5 0 2.6 1.6 3.6 3.6M13.9 13.4c1 2 2 3.6 3.6 3.6H21"/><path d="M18 4l3 3-3 3M18 14l3 3-3 3"/>',
    birne: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    haken: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    frage: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.8"/><path d="M12 17.2v.1"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.1"/>',
    foto: '<rect x="3" y="6.5" width="18" height="13.5" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8.5 6.5l1.5-2.2h4l1.5 2.2"/>',
    blitz: '<path d="M13 2.5L4.5 14H11l-1 7.5L18.5 10H12z"/>',
    maske: '<path d="M4 5c3 1 7 1 10 0v6a5 5 0 0 1-10 0z"/><path d="M7.4 9h.1M10.5 9h.1M7.5 12.4c.8.8 2.2.8 3 0"/><path d="M14 8.6c2 .6 4 .6 6-.3V14a5 5 0 0 1-7.6 4.3"/>',
    lachen: '<circle cx="12" cy="12" r="9"/><path d="M7.8 13.5c.9 2.2 2.4 3.3 4.2 3.3s3.3-1.1 4.2-3.3z"/><path d="M8.6 9.4h.1M15.3 9.4h.1"/>',
    pinsel: '<path d="M18.6 3.4l2 2-9 9-2-2z"/><path d="M9.5 12.5C7.4 12.5 6 14 6 16c0 1.3-.7 2.3-2 3 3 1 7 .5 7.5-3.5"/>',
    geschenk: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12"/><path d="M12 8C11 5 7 4 7 6.5S10 8 12 8zM12 8c1-3 5-4 5-1.5S14 8 12 8z"/>',
    disc: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M16.8 7.2a6.5 6.5 0 0 1 1.6 2.6"/>',
    puzzle: '<path d="M5 8h3.2a2 2 0 1 1 3.6 0H15v3.2a2 2 0 1 1 0 3.6V18h-3.2a2 2 0 1 0-3.6 0H5v-3.2a2 2 0 1 0 0-3.6z"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    zeitung: '<path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v8a2 2 0 0 1-2 2h-1"/><path d="M7 8.5h7M7 12h7M7 15.5h4"/>',
    kalender: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h2M14 14h2M8 17h2"/>',
    warnung: '<path d="M12 3.5L2.5 20h19z"/><path d="M12 10v4.5M12 17.3v.1"/>',
    liste: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.2"/><circle cx="4.5" cy="12" r="1.2"/><circle cx="4.5" cy="18" r="1.2"/>',
    karte: '<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
    tasche: '<path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
    notiz: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 11h7M9 14.5h7M9 18h4"/>',
    note: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    mikro: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>'
  };
  if (START.symbole) Object.keys(START.symbole).forEach(function (k) { SYM[k] = START.symbole[k]; }); // eigene Symbole des Themas
  function sym(n, cls) { return '<svg class="sym' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (SYM[n] || SYM.stern) + '</svg>'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(s, e) { return (e || document).querySelector(s); }
  function $$(s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); }

  // Speicher nur für Bequemlichkeit (gemerkte Einträge): darf fehlen.
  function lies(k, d) { try { var v = localStorage.getItem('fs-' + ID + '-' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function schreib(k, v) { try { localStorage.setItem('fs-' + ID + '-' + k, JSON.stringify(v)); } catch (e) { /* privat */ } }

  // Daten erst laden, wenn gebraucht
  var cache = {};
  function lade(bid) {
    if (!cache[bid]) {
      cache[bid] = fetch('daten/' + bid + '.json').then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
      cache[bid].catch(function () { delete cache[bid]; });
    }
    return cache[bid];
  }
  function bereichMeta(id) { for (var i = 0; i < START.bereiche.length; i++) if (START.bereiche[i].id === id) return START.bereiche[i]; return null; }

  // Suchnormalisierung (mit Rückzuordnung für Hervorhebung)
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss'); }
  function normMap(s) {
    var out = '', map = [];
    for (var i = 0; i < s.length; i++) {
      var n = norm(s[i]);
      for (var j = 0; j < n.length; j++) { out += n[j]; map.push(i); }
    }
    return { s: out, map: map };
  }
  function hervor(text, woerter, max) {
    var t = String(text || '');
    var nm = normMap(t), ranges = [];
    woerter.forEach(function (w) {
      if (!w) return;
      var p = 0, k;
      while ((k = nm.s.indexOf(w, p)) !== -1) { ranges.push([nm.map[k], nm.map[k + w.length - 1] + 1]); p = k + w.length; }
    });
    var von = 0, bis = t.length;
    if (max && t.length > max) {
      var erst = ranges.length ? Math.min.apply(null, ranges.map(function (r) { return r[0]; })) : 0;
      von = Math.max(0, erst - Math.round(max * 0.3));
      if (von > 0) { var sp = t.indexOf(' ', von); if (sp > 0 && sp < erst) von = sp + 1; }
      bis = Math.min(t.length, von + max);
    }
    ranges.sort(function (a, b) { return a[0] - b[0]; });
    var html = von > 0 ? '… ' : '', pos = von;
    ranges.forEach(function (r) {
      if (r[1] <= pos || r[0] >= bis) return;
      var a = Math.max(r[0], pos), b = Math.min(r[1], bis);
      html += esc(t.slice(pos, a)) + '<mark>' + esc(t.slice(a, b)) + '</mark>';
      pos = b;
    });
    html += esc(t.slice(pos, bis)) + (bis < t.length ? ' …' : '');
    return html;
  }

  // ---------- Bausteine ----------
  var ctx = { q: {}, bilder: {}, b: '' };
  var TON_SYM = { gruen: 'haken', rot: 'x', gelb: 'warnung', grau: 'frage', akzent: 'stern' };

  function quellenHtml(q) {
    if (!q || !q.length) return '';
    var li = q.map(function (i) {
      var x = ctx.q[i]; if (!x) return '';
      return '<li><a href="' + esc(x.u) + '" target="_blank" rel="noopener noreferrer">' + esc(x.t) + '</a></li>';
    }).join('');
    return '<details class="quellen"><summary>' + sym('kette') + q.length + (q.length === 1 ? ' Quelle' : ' Quellen') + '</summary><ul>' + li + '</ul></details>';
  }
  function bildHtml(id, b) {
    b = b || ctx.bilder[id]; if (!b) return '';
    var lz = b.lizenz_url ? '<a href="' + esc(b.lizenz_url) + '" target="_blank" rel="noopener noreferrer">' + esc(b.lizenz) + '</a>' : esc(b.lizenz);
    var img = '<img src="' + esc(b.src) + '"' + (b.alt_src ? ' data-alt="' + esc(b.alt_src) + '"' : '') + (b.alt2 ? ' data-alt2="' + esc(b.alt2) + '"' : '') +
      (b.w ? ' width="' + b.w + '" height="' + b.h + '"' : '') + ' alt="' + esc(b.titel) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer">';
    // Streifen (Comic-Strips): ganz zeigen statt beschneiden; Antippen öffnet die große Fassung
    if (b.gross) img = '<a class="bild-gross" href="' + esc(b.gross) + '" target="_blank" rel="noopener noreferrer" aria-label="Groß ansehen: ' + esc(b.titel) + '">' + img + '</a>';
    return '<figure class="bild' + (b.form ? ' ' + esc(b.form) : '') + '">' + img +
      '<div class="ersatz">' + sym('foto') + '<span>Bild lädt gerade nicht – <a href="' + esc(b.seite) + '" target="_blank" rel="noopener noreferrer">auf Commons ansehen</a></span></div>' +
      '<figcaption>' + esc(b.titel) + ' · ' + esc(b.wort || 'Foto') + ': ' + esc(b.urheber) + ' · ' + lz + ' · <a href="' + esc(b.seite) + '" target="_blank" rel="noopener noreferrer">Commons</a></figcaption></figure>';
  }
  // ---------- Strip-Kalender: öffnet den Strip eines Tages im offiziellen Archiv (nichts wird hier gezeigt oder gespeichert) ----------
  function zwei(n) { return (n < 10 ? '0' : '') + n; }
  function stripUrl(s, d) { return s.basis + d.getFullYear() + '/' + zwei(d.getMonth() + 1) + '/' + zwei(d.getDate()); }
  function isoTag(d) { return d.getFullYear() + '-' + zwei(d.getMonth() + 1) + '-' + zwei(d.getDate()); }
  function deTag(d) { return zwei(d.getDate()) + '.' + zwei(d.getMonth() + 1) + '.' + d.getFullYear(); }
  // ---------- Streifen-Blätterer: gemeinfreie Strips von Commons, immer nur einer geladen ----------
  var MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  function streifenBild(b, i) {
    var e = b.folge[i], name = (e[1] === 'G' ? 'Garfield' : 'Jon') + '_-_' + e[0] + '.png', pfad = e[2] + '/' + name;
    var d = e[0].split('-');
    return {
      titel: (e[1] === 'G' ? '„Garfield“' : '„Jon“') + ' vom ' + (+d[2]) + '. ' + MONATE[+d[1] - 1] + ' ' + d[0],
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/' + pfad + '/960px-' + name,
      alt_src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/' + pfad + '/960px-' + name,
      alt2: 'https://upload.wikimedia.org/wikipedia/commons/' + pfad,
      gross: 'https://upload.wikimedia.org/wikipedia/commons/' + pfad,
      seite: 'https://commons.wikimedia.org/wiki/File:' + name, w: 960, h: Math.round(960 * e[4] / e[3])
    };
  }
  function streifenHtml(b) {
    var i = Math.max(0, Math.min(b.folge.length - 1, b.start || 0)), x = streifenBild(b, i);
    return '<div class="streifen-karte" data-streifen="' + esc(b.id) + '" data-i="' + i + '">' +
      '<figure class="bild streifen"><a class="bild-gross" href="' + esc(x.gross) + '" target="_blank" rel="noopener noreferrer" aria-label="Groß ansehen">' +
      '<img src="' + esc(x.src) + '" data-alt="' + esc(x.alt_src) + '" data-alt2="' + esc(x.alt2) + '" width="' + x.w + '" height="' + x.h + '" alt="' + esc(x.titel) + '" decoding="async" referrerpolicy="no-referrer"></a>' +
      '<div class="ersatz">' + sym('foto') + '<span>Bild lädt gerade nicht – <a href="' + esc(x.seite) + '" target="_blank" rel="noopener noreferrer">auf Commons ansehen</a></span></div>' +
      '<figcaption><b data-st>' + esc(x.titel) + '</b> · ' + esc(b.quelle_text) + ' · <a data-sc href="' + esc(x.seite) + '" target="_blank" rel="noopener noreferrer">Commons</a></figcaption></figure>' +
      '<div class="streifen-leiste"><button class="knopf-rund" data-act="streifen" data-r="-1" aria-label="Älterer Strip">' + sym('zurueck') + '</button>' +
      '<span class="streifen-zahl" data-sz aria-live="polite">' + (i + 1) + ' von ' + b.folge.length + '</span>' +
      '<button class="knopf" data-act="streifen" data-r="0">' + sym('mischen') + 'Zufall</button>' +
      '<button class="knopf-rund" data-act="streifen" data-r="1" aria-label="Neuerer Strip">' + sym('weiter') + '</button></div></div>';
  }
  function streifenZeige(box, i) {
    var b = ctx.bloecke && ctx.bloecke[box.dataset.streifen]; if (!b) return;
    var n = b.folge.length; i = (i + n) % n;
    var x = streifenBild(b, i), fig = $('figure', box), img = $('img', box);
    box.dataset.i = i; fig.classList.remove('kaputt');
    delete img.dataset.versucht; delete img.dataset.versucht2;
    img.dataset.alt = x.alt_src; img.dataset.alt2 = x.alt2; img.alt = x.titel; img.height = x.h; img.src = x.src;
    $('.bild-gross', box).href = x.gross; $('[data-sc]', box).href = x.seite; $('.ersatz a', box).href = x.seite;
    $('[data-st]', box).textContent = x.titel; $('[data-sz]', box).textContent = (i + 1) + ' von ' + n;
  }
  function stripHtml(s, kompakt, id) {
    var heute = new Date(), erst = new Date(s.start + 'T12:00:00');
    var jahre = heute.getFullYear() - erst.getFullYear() - (heute.getMonth() < erst.getMonth() || (heute.getMonth() === erst.getMonth() && heute.getDate() < erst.getDate()) ? 1 : 0);
    var h = '<div class="strip-karte" data-strip="' + esc(JSON.stringify({ basis: s.basis, start: s.start })) + '">' +
      '<div class="strip-kopf">' + sym('zeitung') + '<div><small>' + esc(s.ueber || 'Strip des Tages') + '</small><b>' + esc(s.titel || 'Heute in der Zeitung') + '</b></div><span class="strip-datum">' + deTag(heute) + '</span></div>' +
      (s.text ? '<p class="strip-text">' + esc(s.text) + '</p>' : '') +
      '<div class="strip-knoepfe"><a class="knopf voll" href="' + esc(stripUrl(s, heute)) + '" target="_blank" rel="noopener noreferrer">' + sym('extern') + 'Strip von heute</a>' +
      '<button class="knopf" data-act="zufallsstrip">' + sym('mischen') + 'Zufallsstrip</button>' +
      '<a class="knopf" href="' + esc(stripUrl(s, erst)) + '" target="_blank" rel="noopener noreferrer">' + sym('stern') + 'Der allererste</a></div>';
    if (!kompakt) h += '<div class="strip-wunsch"><label for="wt-' + esc(id) + '">' + sym('kalender') + 'Wunschtag, z. B. dein Geburtstag</label><div class="strip-wunsch-zeile">' +
      '<input class="eingabe" type="date" id="wt-' + esc(id) + '" data-act="wunschtag" min="' + esc(s.start) + '" max="' + isoTag(heute) + '" value="' + isoTag(heute) + '">' +
      '<a class="knopf" data-wunsch href="' + esc(stripUrl(s, heute)) + '" target="_blank" rel="noopener noreferrer">Öffnen' + sym('weiter') + '</a></div></div>';
    h += '<p class="strip-zuletzt" data-zuletzt aria-live="polite" hidden></p>' +
      '<p class="strip-fuss">' + sym('info') + esc(s.hinweis || '') + ' Seit dem ersten Strip sind ' + jahre + ' Jahre vergangen.</p>' +
      (s.mehr ? '<a class="strip-mehr" href="' + esc(s.mehr.u) + '">' + esc(s.mehr.t) + sym('weiter') + '</a>' : '') + '</div>';
    return h;
  }
  function bilderHtml(ids) {
    if (!ids || !ids.length) return '';
    if (ids.length === 1) return bildHtml(ids[0]);
    return '<div class="bild mehrbild">' + ids.slice(0, 2).map(bildHtml).join('') + '</div>';
  }
  function plakette(p, extra) {
    if (!p) return '';
    return '<span class="chip ton-' + esc(p.ton || 'grau') + (extra ? ' ' + extra : '') + '">' + sym(TON_SYM[p.ton] || 'info') + esc(p.t) + '</span>';
  }
  function merkKnopf(id, titel) {
    var an = istGemerkt(id);
    return '<button class="knopf-rund merk" data-act="merk" data-id="' + esc(id) + '" data-t="' + esc(titel) + '" aria-pressed="' + an + '" aria-label="Merken">' + sym('stern') + '</button>';
  }
  function karteHtml(c, opt) {
    opt = opt || {};
    var titel = c.titel || '';
    var merkT = titel || (c.jahr ? c.jahr + ': ' : '') + String(c.text || '').slice(0, 60);
    var lang = (c.text || '').length > (opt.zl ? 330 : 260);
    var f = !opt.filter ? '' : c.f || (opt.filter === 'plakette' && c.plakette ? c.plakette.t : opt.filter === 'chips' && c.chips && c.chips[0] ? c.chips[0].t : '');
    var h = '<article class="karte" id="a-' + esc(c.id) + '"' + (f ? ' data-f="' + esc(f) + '"' : '') + '>';
    h += c.bilder && c.bilder.length ? bilderHtml(c.bilder) : c.ersatz ? ersatzHtml(c.ersatz) : '';
    h += '<div class="karte-kopf"><div>' + (c.jahr ? '<span class="zl-jahr">' + esc(c.jahr) + '</span>' : '') +
      (titel ? '<h3>' + esc(titel) + '</h3>' : '') + (c.unter ? '<p class="unter">' + esc(c.unter) + '</p>' : '') + '</div>' + merkKnopf(c.id, merkT) + '</div>';
    var chips = (c.plakette ? plakette(c.plakette) : '') + (c.chips || []).map(function (x) { return x.ton ? plakette(x) : '<span class="chip">' + esc(x.t) + '</span>'; }).join('');
    if (c.status) chips += '<span class="chip">' + esc(c.status) + '</span>';
    if (chips) h += '<div class="chips">' + chips + '</div>';
    if (c.text) h += '<p class="text' + (lang ? ' klemm' : '') + '">' + esc(c.text) + '</p>';
    var det = c.details ? '<dl>' + c.details.map(function (d) { return '<dt>' + esc(d.k) + '</dt><dd>' + esc(d.v) + '</dd>'; }).join('') + '</dl>' : '';
    if (c.mehr || det) h += '<div class="mehr">' + (c.mehr ? '<p>' + esc(c.mehr) + '</p>' : '') + det + '</div>';
    if (lang || c.mehr || det) h += '<button class="mehr-knopf" data-act="auf"' + (c.knopf ? ' data-t="' + esc(c.knopf) + '"' : '') + '>' + (c.knopf || ((c.mehr || det) && !lang ? 'Mehr' : 'Weiterlesen')) + sym('runter') + '</button>';
    if (c.einordnung) h += '<p class="einordnung ton-' + esc(c.einordnung.ton) + '">' + sym(c.einordnung.ton === 'gruen' ? 'haken' : 'frage') + esc(c.einordnung.t) + '</p>';
    if (c.links) h += linksHtml(c.links);
    h += quellenHtml(c.q);
    return h + '</article>';
  }
  function ersatzHtml(e) {
    return '<div class="ersatz-bild" aria-hidden="true"><svg viewBox="0 0 120 90"><rect x="6" y="6" width="108" height="78" rx="18" class="eb-rahmen"/>' +
      '<rect x="16" y="14" width="88" height="62" rx="12" class="eb-schirm"/><circle cx="60" cy="38" r="13" class="eb-figur"/>' +
      '<path d="M34 76c2-14 12-21 26-21s24 7 26 21z" class="eb-figur"/></svg><b>' + esc(e.k || '') + '</b>' + (e.t ? '<small>' + esc(e.t) + '</small>' : '') + '</div>';
  }
  function linksHtml(links) {
    return '<div class="links">' + links.map(function (l) {
      var intern = /^(\.\.\/|#)/.test(l.u);
      return '<a href="' + esc(l.u) + '"' + (intern ? '' : ' target="_blank" rel="noopener noreferrer"') + '>' + sym(intern ? 'weiter' : 'extern') + '<span>' + esc(l.t) + '</span></a>';
    }).join('') + '</div>';
  }
  function titelHtml(b, ikon) { return b.titel ? '<h3 class="block-titel">' + (ikon ? sym(ikon) : '') + esc(b.titel) + '</h3>' : ''; }

  function blockHtml(b) {
    var h = '';
    switch (b.typ) {
      case 'text': {
        var ton = b.ton || 'normal';
        h = '<div class="text-block ton-' + ton + '" id="a-' + b.id + '">';
        if (ton === 'unsicher') h += '<span class="etikett">' + sym('warnung') + 'Noch unsicher</span>';
        if (b.titel) h += '<h3>' + (ton === 'frage' ? sym('birne') : '') + esc(b.titel) + '</h3>';
        h += bilderHtml(b.bilder) + '<p>' + esc(b.text) + '</p>';
        if (b.plakette) h += '<div class="chips">' + plakette(b.plakette) + '</div>';
        return '<section class="block">' + h + quellenHtml(b.q) + '</div></section>';
      }
      case 'fakten': {
        var zeilen = b.zeilen.map(function (z) {
          var v = z.chips ? '<div class="chips">' + z.chips.map(function (c) { return '<span class="chip">' + esc(c) + '</span>'; }).join('') + '</div>'
            : z.liste ? '<ul>' + z.liste.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : esc(z.v);
          return '<div class="zeile"><dt>' + esc(z.k) + '</dt><dd>' + v + '</dd></div>';
        }).join('');
        if (b.stil === 'mag') {
          return '<section class="block" id="a-' + b.id + '"><div class="mag-hasst">' + b.zeilen.map(function (z, i) {
            return '<div><b>' + sym(i ? 'x' : 'haken') + esc(z.k) + '</b><div class="chips">' + (z.chips || []).map(function (c) { return '<span class="chip">' + esc(c) + '</span>'; }).join('') + '</div></div>';
          }).join('') + '</div></section>';
        }
        if (b.stil === 'ausweis') {
          return '<section class="block" id="a-' + b.id + '"><div class="fakten ausweis"><div class="ausweis-kopf">' + sym('ausweis') +
            '<div><small>Steckbrief</small><b>' + esc(START.titel) + '</b></div></div>' + (b.bilder ? '<div style="padding:12px 14px 0">' + bilderHtml(b.bilder) + '</div>' : '') +
            '<dl>' + zeilen + '</dl><div style="padding:0 14px 8px">' + quellenHtml(b.q) + '</div></div></section>';
        }
        return '<section class="block" id="a-' + b.id + '">' + titelHtml(b) + '<div class="fakten">' + bilderHtml(b.bilder) + '<dl>' + zeilen + '</dl>' + quellenHtml(b.q) + '</div></section>';
      }
      case 'karten': {
        h = '<section class="block" id="a-' + b.id + '">' + titelHtml(b) + (b.intro ? '<p class="unter" style="margin:-4px 0 10px">' + esc(b.intro) + '</p>' : '');
        if (b.filter) h += filterHtml(b);
        return h + '<div class="raster">' + b.karten.map(function (c) { return karteHtml(c, { filter: b.filter }); }).join('') + '</div></section>';
      }
      case 'zeitleiste': {
        var dek = [], gesehen = {};
        b.karten.forEach(function (c, i) {
          var m = /(\d{4})/.exec(c.jahr || ''); if (!m) return;
          var d = Math.floor(+m[1] / 10) * 10;
          if (!gesehen[d]) { gesehen[d] = 1; dek.push([d, i]); }
        });
        h = '<section class="block zl" id="a-' + b.id + '">' + titelHtml(b);
        if (dek.length > 2) h += '<div class="zl-dekaden" role="group" aria-label="Jahrzehnt wählen">' + dek.map(function (d, i) {
          return '<button data-act="dekade" data-i="' + d[1] + '"' + (i ? '' : ' class="an"') + '>' + (d[0] < 2000 ? String(d[0]).slice(2) : d[0]) + 'er</button>';
        }).join('') + '</div>';
        h += '<div class="zl-wrap"><div class="zl-spur" tabindex="0" aria-label="Zeitleiste, seitlich wischen">' +
          b.karten.map(function (c) { return karteHtml(c, { zl: true }); }).join('') + '</div></div>';
        h += '<div class="zl-pfeile"><span>' + b.karten.length + ' Stationen · seitlich wischen</span>' +
          '<button class="knopf-rund" data-act="zl" data-r="-1" aria-label="Zurück">' + sym('zurueck') + '</button>' +
          '<button class="knopf-rund" data-act="zl" data-r="1" aria-label="Weiter">' + sym('weiter') + '</button></div>';
        return h + '</section>';
      }
      case 'schritte':
        return '<section class="block" id="a-' + b.id + '">' + titelHtml(b) + '<div class="schritte">' + bilderHtml(b.bilder) + '<ol>' + b.schritte.map(function (s) {
          return '<li><b>' + esc(s.titel) + '</b><p>' + esc(s.text) + '</p></li>';
        }).join('') + '</ol></div></section>';
      case 'punkte': {
        var rang = b.stil === 'rang';
        var ikon = b.stil === 'haken' ? 'haken' : b.ton === 'unsicher' ? 'frage' : 'weiter';
        return '<section class="block" id="a-' + b.id + '">' + titelHtml(b) + '<div class="punkte-block' + (rang ? ' rang' : '') + (b.ton ? ' ton-' + b.ton : '') + '">' +
          bilderHtml(b.bilder) + (b.intro ? '<p>' + esc(b.intro) + '</p>' : '') + '<ul>' + b.punkte.map(function (p, i) {
            return '<li>' + (rang ? '<b>' + (i + 1) + '</b>' : sym(ikon)) + esc(p) + '</li>';
          }).join('') + '</ul>' + quellenHtml(b.q) + '</div></section>';
      }
      case 'links':
        return '<section class="block" id="a-' + b.id + '">' + titelHtml(b) + '<div class="links-block"><ul>' + b.links.map(function (l) {
          return '<li><a href="' + esc(l.u) + '" target="_blank" rel="noopener noreferrer">' + sym('extern') + '<span>' + esc(l.t) + '</span></a></li>';
        }).join('') + '</ul></div></section>';
      case 'balken': {
        var max = Math.max.apply(null, b.zeilen.map(function (z) { return z.zahl || 0; })) || 1;
        return '<section class="block" id="a-' + b.id + '">' + titelHtml(b) + '<div class="balken">' + b.zeilen.map(function (z) {
          return '<div class="zeile"><span class="jahr">' + esc(z.k) + '</span><div class="spur"><div class="balken-f" style="--w:' + Math.max(0.03, (z.zahl || 0) / max).toFixed(3) + '"></div><div class="wert">' + esc(z.v) + '</div></div></div>';
        }).join('') + quellenHtml(b.q) + '</div></section>';
      }
      case 'tabelle':
        return '<section class="block" id="a-' + b.id + '">' + titelHtml(b) + '<div class="tabelle-block"><table><thead><tr>' + b.kopf.map(function (k) { return '<th>' + esc(k) + '</th>'; }).join('') +
          '</tr></thead><tbody>' + b.zeilen.map(function (z) { return '<tr>' + z.map(function (x) { return '<td>' + esc(x) + '</td>'; }).join('') + '</tr>'; }).join('') +
          '</tbody></table>' + quellenHtml(b.q) + '</div></section>';
      case 'bilder':
        return '<section class="block" id="a-' + b.id + '">' + titelHtml(b) + '<div class="bild-galerie">' + b.bilder.map(bildHtml).join('') + '</div></section>';
      case 'quellen':
        return quellenBlockHtml(b);
      case 'serien':
        return serienHtml(b);
      case 'liste':
        return listeHtml(b);
      case 'katalog':
        return katHtml(b);
      case 'programm':
        return '<section class="block" id="a-' + b.id + '">' + titelHtml(b) + (b.intro ? '<p class="unter" style="margin:-4px 0 10px">' + esc(b.intro) + '</p>' : '') +
          '<div class="programm">' + b.tage.map(function (t) {
            return '<article class="pg-tag" id="a-' + esc(t.id) + '"><header>' + sym(t.symbol || 'tv') + '<b>' + esc(t.titel) + '</b></header>' +
              (t.plakette || t.text ? '<div class="pg-info">' + (t.plakette ? plakette(t.plakette) : '') + (t.text ? '<p>' + esc(t.text) + '</p>' : '') + '</div>' : '') +
              '<ul>' + t.zeilen.map(function (z) {
                return '<li><span class="pg-uhr">' + esc(z.uhr) + '</span><span>' + esc(z.was) + (z.p ? ' ' + plakette(z.p, 'klein') : '') + '</span></li>';
              }).join('') + '</ul>' + (t.q && t.q.length ? '<div class="pg-q">' + quellenHtml(t.q) + '</div>' : '') + '</article>';
          }).join('') + '</div></section>';
      case 'strip':
        return '<section class="block" id="a-' + b.id + '">' + stripHtml(b, false, b.id) + quellenHtml(b.q) + '</section>';
      case 'streifen':
        ctx.bloecke = ctx.bloecke || {}; ctx.bloecke[b.id] = b;
        return '<section class="block" id="a-' + b.id + '">' + titelHtml(b) + (b.intro ? '<p class="unter" style="margin:-4px 0 10px">' + esc(b.intro) + '</p>' : '') + streifenHtml(b) + quellenHtml(b.q) + '</section>';
      case 'motiv':
        return '<section class="block motiv" id="a-' + b.id + '"><figure>' + b.svg + (b.text ? '<figcaption>' + esc(b.text) + '</figcaption>' : '') + '</figure></section>';
    }
    return '';
  }

  // ---------- Katalog (seit 29.11.): große Listen wie Diskografien oder Auftritte ----------
  // Suche + mehrere Filtergruppen (zählen mit), Sortierung, stückweise Anzeige, Aufklappen mit Details und Links,
  // optional Ansicht „Karte“ (eigene SVG-Karte, Punkte je Ort). Links zum Kaufen/Video/Songtext werden erst hier aus
  // Interpret + Titel gebaut (Suchlinks; der Kauf-Knopf sucht per kaufen.js die Kaufseite) – das spart viele Kilobyte Daten.
  var KAT = {}, KAT_SCHRITT = 40;
  // Album-Einträge (Kaufseite des ganzen Albums); „Albumtitel“ = Lied auf einem Album
  var ALBUM_ART = /^(Studio|Remix|Live|Solo|Video)?album(?![a-zäöü])|^(Kompilation|Box|Soundtrack|EP\b|Remix-\/Kompilationsalbum)/i;
  function zahlDe(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function katSuchtext(e) {
    if (e._s == null) {
      var d = (e.d || []).map(function (z) { return Array.isArray(z[1]) ? z[1].join(' ') : z[1]; }).join(' ');
      e._s = norm([e.t, e.i, e.j, e.a, e.al, e.ot, e.x, d].filter(Boolean).join(' '));
    }
    return e._s;
  }
  function katHtml(b) {
    var st = KAT[b.id] = { b: b, w: {}, q: [], sort: b.sortierung && b.sortierung.length ? b.sortierung[0][0] : 'zeit', n: KAT_SCHRITT,
      ansicht: 'liste', ort: '', zoom: b.karte && b.karte.ausschnitte ? b.karte.ausschnitte[0][0] : '', idx: {}, treffer: [] };
    b.posten.forEach(function (e, i) { st.idx[e.id] = i; e._i = i; });
    var ph = b.platzhalter || 'In der Liste suchen';
    var h = '<section class="block kat" id="a-' + esc(b.id) + '" data-kat="' + esc(b.id) + '">' + titelHtml(b) +
      (b.intro ? '<p class="unter" style="margin:-4px 0 10px">' + esc(b.intro) + '</p>' : '');
    if (b.karte) h += '<div class="kat-schalter" role="group" aria-label="Ansicht"><button data-act="kansicht" data-w="liste" aria-pressed="true">' + sym('liste') + 'Liste</button>' +
      '<button data-act="kansicht" data-w="karte" aria-pressed="false">' + sym('karte') + 'Karte</button></div><div class="kat-karte" hidden></div>';
    h += '<div class="eingabe-wrap">' + sym('lupe') + '<input class="eingabe" type="search" data-act="ksuche" enterkeyhint="search" autocomplete="off" placeholder="' + esc(ph) + '" aria-label="' + esc(ph) + '"></div>';
    (b.gruppen || []).forEach(function (g) {
      h += '<div class="filter-titel">' + esc(g.t) + '</div><div class="filter" role="group" aria-label="' + esc(g.t) + '" data-kg="' + esc(g.k) + '">' +
        '<button data-act="kf" data-k="' + esc(g.k) + '" data-w="" aria-pressed="true">Alle <i></i></button>' + g.w.map(function (v) {
          return '<button data-act="kf" data-k="' + esc(g.k) + '" data-w="' + esc(v[0]) + '" aria-pressed="false">' + esc(v[1]) + ' <i></i></button>';
        }).join('') + '</div>';
    });
    if (b.sortierung && b.sortierung.length > 1) h += '<div class="kat-schalter kat-sort" role="group" aria-label="Sortieren">' + b.sortierung.map(function (s, i) {
      return '<button data-act="ksort" data-w="' + esc(s[0]) + '" aria-pressed="' + (i === 0) + '">' + esc(s[1]) + '</button>';
    }).join('') + '</div>';
    return h + '<div class="kat-ort" hidden></div><p class="treffer-zahl" data-kzahl aria-live="polite"></p><ol class="kat-liste"></ol><div class="kat-mehr"></div>' +
      '<div class="leer" data-kleer hidden>' + sym('lupe') + 'Nichts passt. Anders schreiben oder einen Filter auf „Alle“ stellen.<br><button class="knopf" style="margin-top:12px" data-act="kreset">Alle Filter zurücksetzen</button></div></section>';
  }
  function katPasst(st, e, ohne) {
    for (var k in st.w) if (k !== ohne && st.w[k] && e.f.indexOf(k + ':' + st.w[k]) < 0) return false;
    if (ohne !== 'ort' && st.ort && (e.o || []).indexOf(st.ort) < 0) return false; // e.o = Liste der Orte
    if (st.q.length) { var s = katSuchtext(e); for (var i = 0; i < st.q.length; i++) if (s.indexOf(st.q[i]) < 0) return false; }
    return true;
  }
  function katSortiere(liste, art) {
    var z = function (e) { return String(e.z || e.j || ''); };
    liste.sort(function (a, b) {
      if (art === 'chart') { var ca = a.c || 999, cb = b.c || 999; if (ca !== cb) return ca - cb; }
      if (art === 'abc') { var ta = norm(a.t), tb = norm(b.t); if (ta !== tb) return ta < tb ? -1 : 1; }
      var za = z(a), zb = z(b);
      if (za !== zb) return (art === 'neu' ? za < zb : za > zb) ? 1 : -1;
      return a._i - b._i;
    });
  }
  function katZeile(e) {
    var unter = [e.i, e.a, e.ot].filter(Boolean).join(' · ');
    return '<li id="a-' + esc(e.id) + '"' + (e.p && e.p.ton === 'gelb' ? ' class="kz-unsicher"' : '') + '><button class="kz" data-act="kz" aria-expanded="false">' +
      '<span class="kz-jahr">' + esc(e.j || '') + '</span><span class="kz-text"><b>' + esc(e.t) + '</b>' + (unter ? '<small>' + esc(unter) + '</small>' : '') + '</span>' +
      (e.c ? '<span class="kz-chart' + (e.c === 1 ? ' eins' : e.c <= 10 ? ' top' : '') + '" aria-label="Höchster Platz in Deutschland: ' + e.c + '"><small>DE</small>' + e.c + '</span>' : '') +
      sym('runter') + '</button></li>';
  }
  function katDetail(st, e) {
    var b = st.b, su = b.such || {}, h = '<div class="kz-mehr">';
    if (e.p) h += '<div class="chips">' + plakette(e.p) + '</div>';
    if (e.x) h += '<p>' + esc(e.x) + '</p>';
    if (e.d && e.d.length) h += '<dl>' + e.d.map(function (z) {
      return '<dt>' + esc(z[0]) + '</dt><dd>' + (Array.isArray(z[1]) ? '<ul>' + z[1].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : esc(z[1])) + '</dd>';
    }).join('') + '</dl>';
    var L = [], q = encodeURIComponent(e.s || [e.i, e.t].filter(Boolean).join(' ')), lk = e.lk || '', kauf = '';
    // Kauf-Knopf (kaufen.js): sucht die Kaufseite im Store und öffnet sie direkt; ohne kaufen.js bleibt der Suchlink
    if (lk.indexOf('k') >= 0 && su.k) {
      if (window.FsKaufen) kauf = window.FsKaufen.knopfHtml({ t: e.t, i: e.i, s: e.s, al: e.al, j: e.j, album: ALBUM_ART.test(e.a || '') }, sym('tasche'));
      else L.push([su.kt || 'Im Store kaufen', su.k + q, 'tasche']);
    }
    if (e.v) L.push(['Offizielles Video', e.v, 'play']); else if (lk.indexOf('v') >= 0 && su.v) L.push(['Video suchen', su.v + q, 'play']);
    if (lk.indexOf('t') >= 0 && su.t) L.push([su.tt || 'Songtext (lizenziert)', su.t + q, 'notiz']);
    (e.l || []).forEach(function (x) { L.push([x[0], x[1], /^#/.test(x[1]) ? 'weiter' : 'extern']); });
    if (L.length || kauf) h += '<div class="links kz-links">' + kauf + L.map(function (x) {
      var intern = /^#/.test(x[1]);
      return '<a href="' + esc(x[1]) + '"' + (intern ? '' : ' target="_blank" rel="noopener noreferrer"') + '>' + sym(x[2]) + '<span>' + esc(x[0]) + '</span></a>';
    }).join('') + '</div>';
    return h + '<div class="kz-fuss"><div>' + quellenHtml(e.q) + '</div>' + merkKnopf(e.id, e.t + (e.i ? ' – ' + e.i : '')) + '</div></div>';
  }
  function katAuf(li, an) {
    var st = KAT[li.closest('[data-kat]').dataset.kat], e = st && st.b.posten[st.idx[li.id.slice(2)]], kn = $('.kz', li);
    if (!e || !kn) return;
    var offen = an == null ? kn.getAttribute('aria-expanded') !== 'true' : an;
    kn.setAttribute('aria-expanded', String(offen));
    var m = $('.kz-mehr', li);
    if (offen && !m) { li.insertAdjacentHTML('beforeend', katDetail(st, e)); if (window.FsKaufen) window.FsKaufen.vorbereiten(li); }
    else if (!offen && m) m.parentNode.removeChild(m);
    li.classList.toggle('offen', offen);
  }
  function katRender(el, neu) {
    var st = KAT[el.dataset.kat]; if (!st) return;
    var b = st.b;
    (b.gruppen || []).forEach(function (g) {
      var zahl = {}, basis = 0;
      b.posten.forEach(function (e) { if (!katPasst(st, e, g.k)) return; basis++; e.f.forEach(function (t) { zahl[t] = (zahl[t] || 0) + 1; }); });
      $$('[data-act="kf"][data-k="' + g.k + '"]', el).forEach(function (bt) {
        var w = bt.dataset.w, n = w ? zahl[g.k + ':' + w] || 0 : basis, an = (st.w[g.k] || '') === w;
        bt.setAttribute('aria-pressed', String(an)); bt.disabled = !n && !an; $('i', bt).textContent = zahlDe(n);
      });
    });
    $$('[data-act="ksort"]', el).forEach(function (bt) { bt.setAttribute('aria-pressed', String(bt.dataset.w === st.sort)); });
    var ortBox = $('.kat-ort', el);
    if (ortBox) {
      var on = st.ort && b.karte && b.karte.orte[st.ort];
      ortBox.hidden = !on;
      ortBox.innerHTML = on ? '<span>' + sym('karte') + 'Ort: <b>' + esc(on[2]) + '</b></span><button class="knopf" data-act="kortweg">' + sym('x') + 'Alle Orte</button>' : '';
    }
    var liste = b.posten.filter(function (e) { return katPasst(st, e); });
    katSortiere(liste, st.sort);
    st.treffer = liste;
    if (neu) st.n = KAT_SCHRITT;
    $('.kat-liste', el).innerHTML = liste.slice(0, st.n).map(katZeile).join('');
    var rest = liste.length - st.n;
    $('.kat-mehr', el).innerHTML = rest > 0 ? '<button class="knopf voll" data-act="kmehr">Weitere ' + Math.min(KAT_SCHRITT, rest) + ' zeigen<i>noch ' + zahlDe(rest) + '</i></button>' : '';
    $('[data-kzahl]', el).textContent = zahlDe(liste.length) + ' ' + (liste.length === 1 ? b.wort1 || 'Eintrag' : b.wort || 'Einträge') +
      (liste.length !== b.posten.length ? ' von ' + zahlDe(b.posten.length) : '');
    $('[data-kleer]', el).hidden = liste.length > 0;
    if (st.ansicht === 'karte') katKarte(el);
  }
  function katKarte(el) {
    var st = KAT[el.dataset.kat], k = st.b.karte, box = $('.kat-karte', el);
    if (!k || !box) return;
    var vb = k.vb, aus = k.ausschnitte || [];
    aus.forEach(function (a) { if (a[0] === st.zoom) vb = a[2]; });
    var v = vb.split(' ').map(Number), breite = box.clientWidth || 360, s = v[2] / breite; // Kartenpunkte je Bildschirmpunkt
    var zahl = {}, aussen = [];
    st.b.posten.forEach(function (e) { if (e.o && katPasst(st, e, 'ort')) e.o.forEach(function (o) { zahl[o] = (zahl[o] || 0) + 1; }); });
    var orte = Object.keys(zahl).sort(function (a, b) { return zahl[b] - zahl[a]; });
    var pkt = '', schrift = '';
    orte.slice().reverse().forEach(function (o) {
      var p = k.orte[o]; if (!p) return;
      var drin = p[0] != null && p[0] >= v[0] && p[0] <= v[0] + v[2] && p[1] >= v[1] && p[1] <= v[1] + v[3];
      if (!drin) { aussen.push(o); return; }
      var r = (4 + Math.sqrt(zahl[o]) * 2.6) * s, an = st.ort === o;
      pkt += '<circle class="kk-p' + (an ? ' an' : '') + '" cx="' + p[0] + '" cy="' + p[1] + '" r="' + r.toFixed(1) + '"/>';
      if (an || zahl[o] >= (k.label_ab || 3)) schrift += '<text class="kk-t' + (an ? ' an' : '') + '" x="' + (p[0] + r + 3 * s).toFixed(1) + '" y="' + (p[1] + 4 * s).toFixed(1) + '" font-size="' + (12 * s).toFixed(1) + '">' + esc(p[2]) + '</text>';
    });
    box.innerHTML = (aus.length > 1 ? '<div class="kat-schalter kk-zoom" role="group" aria-label="Kartenausschnitt">' + aus.map(function (a) {
      return '<button data-act="kzoom" data-w="' + esc(a[0]) + '" aria-pressed="' + (a[0] === st.zoom) + '">' + esc(a[1]) + '</button>';
    }).join('') + '</div>' : '') +
      '<div class="kk-rahmen"><svg class="kk" viewBox="' + esc(vb) + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Karte der Orte">' +
      '<path class="kk-land" d="' + k.land + '"/>' + (k.grenzen ? '<path class="kk-grenze" d="' + k.grenzen + '"/>' : '') + pkt + schrift + '</svg></div>' +
      '<p class="kk-hilfe">' + sym('info') + 'Punkt antippen zeigt die Auftritte dort. Größere Punkte = mehr Einträge. ' + esc(k.hinweis || '') + '</p>' +
      '<div class="filter kk-orte" role="group" aria-label="Orte">' + orte.map(function (o) {
        var p = k.orte[o]; return p ? '<button data-act="kort" data-o="' + esc(o) + '" aria-pressed="' + (st.ort === o) + '">' + esc(p[2]) + (aussen.indexOf(o) >= 0 ? ' (außerhalb)' : '') + ' <i>' + zahl[o] + '</i></button>' : '';
      }).join('') + '</div>';
    var svg = $('svg', box);
    svg.addEventListener('click', function (ev) {
      var r = svg.getBoundingClientRect(), sk = Math.max(v[2] / r.width, v[3] / r.height);
      var mx = v[0] + (ev.clientX - r.left - (r.width - v[2] / sk) / 2) * sk, my = v[1] + (ev.clientY - r.top - (r.height - v[3] / sk) / 2) * sk;
      var best = '', bd = 1e9;
      orte.forEach(function (o) { var p = k.orte[o]; if (!p || p[0] == null) return; var d = Math.hypot(p[0] - mx, p[1] - my); if (d < bd) { bd = d; best = o; } });
      if (best && bd < 34 * sk) { st.ort = st.ort === best ? '' : best; katRender(el, true); var li = $('.kat-liste', el); if (li && st.ort) li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    });
  }
  function katZeige(anker) {
    var els = $$('[data-kat]');
    for (var i = 0; i < els.length; i++) {
      var st = KAT[els[i].dataset.kat]; if (!st || st.idx[anker] == null) continue;
      st.w = {}; st.q = []; st.ort = ''; var f = $('[data-act="ksuche"]', els[i]); if (f) f.value = '';
      katRender(els[i], true);
      var pos = st.treffer.indexOf(st.b.posten[st.idx[anker]]);
      if (pos >= st.n) { st.n = pos + 10; katRender(els[i], false); }
      return document.getElementById('a-' + anker);
    }
    return null;
  }
  function katInit(r) {
    $$('[data-kat]').forEach(function (el) {
      var st = KAT[el.dataset.kat]; if (!st) return;
      (st.b.gruppen || []).forEach(function (g) { var w = r && r.p && r.p.get(g.k); if (w) st.w[g.k] = w; });
      var so = r && r.p && r.p.get('sort'); if (so) st.sort = so;
      katRender(el, true);
    });
  }
  function katKlick(b, act) {
    var el = b.closest('[data-kat]'), st = el && KAT[el.dataset.kat];
    if (act === 'kz') { katAuf(b.closest('li')); return; }
    if (!st) return;
    if (act === 'kf') { var k = b.dataset.k; st.w[k] = st.w[k] === b.dataset.w ? '' : b.dataset.w; katRender(el, true); }
    else if (act === 'ksort') { st.sort = b.dataset.w; katRender(el, true); }
    else if (act === 'kmehr') { st.n += KAT_SCHRITT; katRender(el, false); }
    else if (act === 'kreset') { st.w = {}; st.q = []; st.ort = ''; var f = $('[data-act="ksuche"]', el); if (f) f.value = ''; katRender(el, true); }
    else if (act === 'kortweg') { st.ort = ''; katRender(el, true); }
    else if (act === 'kort') { st.ort = st.ort === b.dataset.o ? '' : b.dataset.o; katRender(el, true); }
    else if (act === 'kzoom') { st.zoom = b.dataset.w; katKarte(el); }
    else if (act === 'kansicht') {
      st.ansicht = b.dataset.w;
      $$('[data-act="kansicht"]', el).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      var kb = $('.kat-karte', el); kb.hidden = st.ansicht !== 'karte';
      if (st.ansicht !== 'karte' && st.ort) st.ort = '';
      katRender(el, true);
    }
  }

  // ---------- Liste: viele kurze Eintraege mit Suche und Filter ----------
  function listeHtml(b) {
    var F = b.filter || [], E = b.eintraege, lbl = {};
    F.forEach(function (f) { lbl[f[0]] = f[2] || f[1]; });
    var ph = b.platzhalter || 'In der Liste suchen';
    var h = '<section class="block liste-block" id="a-' + b.id + '" data-liste data-w1="' + esc(b.wort1 || 'Eintrag') + '" data-wn="' + esc(b.wort || 'Einträge') + '">' + titelHtml(b) +
      (b.intro ? '<p class="unter" style="margin:-4px 0 10px">' + esc(b.intro) + '</p>' : '');
    h += '<div class="eingabe-wrap">' + sym('lupe') + '<input class="eingabe" type="search" data-act="lsuche" enterkeyhint="search" autocomplete="off" placeholder="' + esc(ph) + '" aria-label="' + esc(ph) + '"></div>';
    if (F.length) h += '<div class="filter" role="group" aria-label="Filtern"><button data-act="lf" data-w="" aria-pressed="true">Alle <i>' + E.length + '</i></button>' + F.map(function (f) {
      var n = 0; E.forEach(function (e) { if (e.f.indexOf(f[0]) >= 0) n++; });
      return '<button data-act="lf" data-w="' + esc(f[0]) + '" aria-pressed="false">' + esc(f[1]) + ' <i>' + n + '</i></button>';
    }).join('') + '</div>';
    h += '<p class="treffer-zahl" data-lzahl aria-live="polite">' + E.length + ' ' + esc(b.wort || 'Einträge') + '</p><ul class="liste">';
    E.forEach(function (e) {
      var inner = '<span class="lt-titel">' + esc(e.t) + '</span><span class="lt-tags">' + e.f.map(function (k) { return '<span class="lt lt-' + esc(k) + '">' + esc(lbl[k] || k) + '</span>'; }).join('') + '</span>' +
        (e.n ? '<small>' + esc(e.n) + '</small>' : '');
      h += '<li id="a-' + esc(e.id) + '" data-f="' + esc(e.f.join(' ')) + '" data-s="' + esc(norm(e.t + ' ' + (e.n || '') + ' ' + (e.s || ''))) + '">' +
        (e.z ? '<a href="#/b/' + esc(e.z) + '">' + inner + sym('weiter') + '</a>' : '<div>' + inner + '</div>') + '</li>';
    });
    return h + '</ul><div class="leer" data-lleer hidden>' + sym('lupe') + 'Kein Eintrag passt. Anders schreiben oder Filter auf „Alle“.</div></section>';
  }
  function listeFiltern(blk) {
    var w = blk.dataset.lw || '', feld = $('[data-act="lsuche"]', blk), q = norm(feld ? feld.value : '').split(/\s+/).filter(Boolean), n = 0;
    $$('.liste li', blk).forEach(function (li) {
      var ok = (!w || li.dataset.f.split(' ').indexOf(w) >= 0) && q.every(function (x) { return li.dataset.s.indexOf(x) >= 0; });
      li.hidden = !ok; if (ok) n++;
    });
    $$('[data-act="lf"]', blk).forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.w === w)); });
    var z = $('[data-lzahl]', blk); if (z) z.textContent = n + ' ' + (n === 1 ? blk.dataset.w1 : blk.dataset.wn);
    var l = $('[data-lleer]', blk); if (l) l.hidden = n > 0;
  }

  function filterHtml(b) {
    var zahl = {}, reihe = [];
    b.karten.forEach(function (c) {
      var f = c.f || (b.filter === 'plakette' ? (c.plakette && c.plakette.t) : (c.chips && c.chips[0] && c.chips[0].t));
      if (!f) return;
      if (!zahl[f]) { zahl[f] = 0; reihe.push(f); }
      zahl[f]++;
    });
    if (reihe.length < 2) return '';
    return '<div class="filter" role="group" aria-label="Filtern" data-block="' + b.id + '"><button data-act="filter" data-f="" aria-pressed="true">Alle <i>' + b.karten.length + '</i></button>' +
      reihe.map(function (f) { return '<button data-act="filter" data-f="' + esc(f) + '" aria-pressed="false">' + esc(f) + ' <i>' + zahl[f] + '</i></button>'; }).join('') + '</div>';
  }

  function quellenBlockHtml(b) {
    var alle = Object.keys(ctx.q).map(function (k) { return ctx.q[k]; });
    var gruppen = {}, ordnung = [];
    alle.forEach(function (x) { var g = x.art || 'Weitere Quellen'; if (!gruppen[g]) { gruppen[g] = []; ordnung.push(g); } gruppen[g].push(x); });
    ordnung.sort(function (a, c) { return gruppen[c].length - gruppen[a].length; });
    var h = '<section class="block" id="a-' + b.id + '">' + titelHtml(b) +
      '<div class="eingabe-wrap">' + sym('lupe') + '<input class="eingabe" type="search" data-act="qfilter" placeholder="' + alle.length + ' Quellen durchsuchen" aria-label="Quellen durchsuchen"></div>';
    ordnung.forEach(function (g) {
      h += '<div class="links-block" style="margin-bottom:12px" data-gruppe><h3 class="block-titel" style="font-size:16px">' + esc(g) + ' <span class="unter" style="display:inline">(' + gruppen[g].length + ')</span></h3><ul class="quellen-liste">' +
        gruppen[g].map(function (x) {
          var host = ''; try { host = new URL(x.u).hostname.replace(/^www\./, ''); } catch (e) { /* */ }
          return '<li data-s="' + esc(norm(x.t + ' ' + x.u)) + '"><a href="' + esc(x.u) + '" target="_blank" rel="noopener noreferrer"><b>' + esc(x.t) + '</b><small>' + esc(host) + '</small></a></li>';
        }).join('') + '</ul></div>';
    });
    return h + '</section>';
  }

  // ---------- 80er: Serien mit Filtern ----------
  var VERF = [['', 'Alle'], ['stream', 'Im Stream'], ['gratis', 'Gratis'], ['kauf', 'Zu kaufen'], ['nurkauf', 'Nur zu kaufen'], ['teilweise', 'Nur teilweise'], ['nicht', 'Nicht erhältlich']];
  var HERK = [['', 'Überall her'], ['de', 'Aus Deutschland'], ['int', 'International']];
  var PL_SYM = { gratis: 'geschenk', abo: 'tv', kauf: 'disc', keins: 'x', unklar: 'frage' };
  function serienHtml(b) {
    var S = b.serien, gf = START.genrefarben || {};
    function zahl(fn) { var n = 0; S.forEach(function (s) { if (fn(s)) n++; }); return n; }
    var h = '<section class="block" id="a-' + b.id + '"><div class="stand-hinweis">' + sym('info') + '<div><b>Stand ' + esc(b.stand) + '.</b> ' + esc(b.hinweis) + '</div></div>';
    h += '<div class="eingabe-wrap">' + sym('lupe') + '<input class="eingabe" type="search" data-act="sfilter" placeholder="Serie oder Sender suchen" aria-label="Serien durchsuchen"></div>';
    h += '<div class="filter-titel">Verfügbarkeit</div><div class="filter" data-gruppe="v">' + VERF.map(function (v) {
      var n = v[0] ? zahl(function (s) { return s.f.indexOf(v[0]) >= 0; }) : S.length;
      return '<button data-act="sf" data-k="v" data-w="' + v[0] + '" aria-pressed="false">' + (v[0] ? sym(v[0] === 'gratis' ? 'geschenk' : v[0] === 'stream' ? 'tv' : v[0] === 'nicht' ? 'x' : v[0] === 'teilweise' ? 'puzzle' : 'disc') : '') + esc(v[1]) + ' <i>' + n + '</i></button>';
    }).join('') + '</div>';
    h += '<div class="filter-titel">Genre</div><div class="filter" data-gruppe="g"><button data-act="sf" data-k="g" data-w="" aria-pressed="false">Alle <i>' + S.length + '</i></button>' +
      b.genres.map(function (g) { return '<button data-act="sf" data-k="g" data-w="' + esc(g) + '" aria-pressed="false">' + esc(g) + ' <i>' + zahl(function (s) { return s.genre === g; }) + '</i></button>'; }).join('') + '</div>';
    h += '<div class="filter-titel">Herkunft</div><div class="filter" data-gruppe="h">' + HERK.map(function (v) {
      return '<button data-act="sf" data-k="h" data-w="' + v[0] + '" aria-pressed="false">' + esc(v[1]) + ' <i>' + (v[0] ? zahl(function (s) { return s.herkunft === v[0]; }) : S.length) + '</i></button>';
    }).join('') + '</div>';
    h += '<p class="treffer-zahl" id="s-zahl" aria-live="polite"></p><div class="leer" id="s-leer" hidden></div><div class="serien-raster">';
    S.forEach(function (s) {
      var farbe = gf[s.genre] || ['var(--akzent)', 'var(--akzent-text)'];
      var c = '<article class="karte serie" id="a-' + esc(s.id) + '" data-g="' + esc(s.genre) + '" data-h="' + s.herkunft + '" data-f="' + s.f.join(' ') + '" data-s="' +
        esc(norm([s.titel, s.original, s.genre, s.land, s.de].concat(s.stream.map(function (x) { return x.d; })).join(' '))) + '" style="--g-bg:' + farbe[0] + ';--g-fg:' + farbe[1] + '">';
      c += '<div class="band">' + sym((START.genresymbole || {})[s.genre] || 'play') + esc(s.genre) + '<span>' + esc(s.jahre) + '</span></div>';
      c += '<div class="karte-kopf"><div><h3>' + esc(s.titel) + '</h3><p class="unter">' + esc(s.land) + (s.original ? ' · Original: ' + esc(s.original) : '') + '</p></div>' + merkKnopf(s.id, s.titel) + '</div>';
      c += '<p class="text">' + esc(s.text) + '</p>';
      c += '<div class="p-zeile"><small>Streamen</small>' + s.stream.map(function (x) {
        return '<span class="pl pl-' + x.art + (x.unsicher ? ' pl-unsicher' : '') + '">' + sym(PL_SYM[x.art] || 'tv') + esc(x.d) + '</span>';
      }).join('') + '</div>';
      c += '<div class="p-zeile"><small>Kaufen</small>' + (s.kaufen.length ? s.kaufen.map(function (k) { return '<span class="pl pl-kauf">' + sym('disc') + esc(k.art) + '</span>'; }).join('') : '<span class="pl pl-keins">nichts gefunden</span>') +
        (s.f.indexOf('teilweise') >= 0 ? '<span class="pl pl-teil">' + sym('puzzle') + 'nur teilweise</span>' : '') + '</div>';
      c += '<div class="mehr"><dl><dt>Warum Kult</dt><dd>' + esc(s.kult) + '</dd>' + (s.de ? '<dt>Im deutschen Fernsehen</dt><dd>' + esc(s.de) + '</dd>' : '') +
        '<dt>Streaming – wie sicher?</dt><dd><ul>' + s.stream.map(function (x) { return '<li><b>' + esc(x.d) + ':</b> ' + esc(x.stand) + '</li>'; }).join('') + '</ul></dd>' +
        (s.kaufen.length ? '<dt>Kaufen</dt><dd><ul>' + s.kaufen.map(function (k) { return '<li><b>' + esc(k.art) + ':</b> ' + esc(k.hinweis) + '</li>'; }).join('') + '</ul></dd>' : '') +
        '<dt>Wie vollständig?</dt><dd>' + esc(s.status) + (s.status_warum ? ' – ' + esc(s.status_warum) : '') + '</dd></dl></div>';
      c += '<button class="mehr-knopf" data-act="auf">Details' + sym('runter') + '</button>';
      var links = [];
      if (s.pruefen) links.push({ t: 'Verfügbarkeit prüfen', u: s.pruefen });
      if (s.fanseite) links.push({ t: 'Zur Fanseite', u: s.fanseite });
      if (links.length) c += linksHtml(links);
      c += quellenHtml(s.q) + '</article>';
      h += c;
    });
    return h + '</div></section>';
  }
  var sf = { v: '', g: '', h: '', s: '' };
  function serienFiltern(hashAktualisieren) {
    var n = 0, w = norm(sf.s).split(/\s+/).filter(Boolean);
    $$('.serie').forEach(function (el) {
      var ok = (!sf.v || el.dataset.f.split(' ').indexOf(sf.v) >= 0) && (!sf.g || el.dataset.g === sf.g) && (!sf.h || el.dataset.h === sf.h) &&
        w.every(function (x) { return el.dataset.s.indexOf(x) >= 0; });
      el.hidden = !ok; if (ok) n++;
    });
    $$('.filter[data-gruppe] button').forEach(function (bt) { bt.setAttribute('aria-pressed', String(sf[bt.dataset.k] === bt.dataset.w)); });
    var z = $('#s-zahl'); if (z) z.textContent = n + (n === 1 ? ' Serie' : ' Serien');
    var leer = $('#s-leer');
    if (leer) {
      leer.hidden = n > 0;
      leer.innerHTML = sym(sf.v === 'nicht' ? 'haken' : 'lupe') + (sf.v === 'nicht' && !sf.s
        ? 'Gute Nachricht: Stand ' + esc(START.stand) + ' ist keine dieser Serien ganz verschwunden. Von jeder gibt es mindestens einen Teil zu kaufen oder im Stream.'
        : 'Keine Serie passt zu dieser Auswahl.') + '<br><button class="knopf" style="margin-top:12px" data-act="sreset">Filter zurücksetzen</button>';
    }
    if (hashAktualisieren) {
      var p = []; ['v', 'g', 'h'].forEach(function (k) { if (sf[k]) p.push(k + '=' + encodeURIComponent(sf[k])); });
      try { history.replaceState(null, '', '#/b/' + ctx.b + (p.length ? '?' + p.join('&') : '')); } catch (e) { /* */ }
    }
  }

  // ---------- Ansichten ----------
  var token = 0;
  function setKopf(titel, zurueckSichtbar) {
    kopfTitel.textContent = titel;
    zurueck.hidden = !zurueckSichtbar;
    document.title = titel === START.titel ? START.titel + ' – ' + START.untertitel : titel + ' · ' + START.titel;
  }
  function setNav(art) { $$('.leiste a').forEach(function (a) { if (a.dataset.nav === art) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); }
  function neu(html) { main.innerHTML = html; main.classList.remove('ansicht-neu'); void main.offsetWidth; main.classList.add('ansicht-neu'); }

  function kachelHtml(k, i) {
    var f = START.kachelfarben[i % START.kachelfarben.length];
    return '<a class="kachel" href="#/b/' + esc(k.ziel) + '" style="--k-bg:' + f[0] + ';--k-fg:' + f[1] + '">' + sym(k.symbol) +
      (k.anzahl ? '<span class="anz">' + k.anzahl + '</span>' : '') + '<span><b>' + esc(k.titel) + '</b><small>' + esc(k.kurz) + '</small></span></a>';
  }
  var wkLetzt = -1;
  function wkHtml() {
    var w = START.wusstest; if (!w || !w.length) return '';
    var i; do { i = Math.floor(Math.random() * w.length); } while (w.length > 1 && i === wkLetzt);
    wkLetzt = i;
    var x = w[i], z = x.ziel.split('/');
    // Überschrift + vollständiger Text + Quelle (jede Karte hat seit 29.11. einen Titel; Ersatz: Bereich)
    var q = (x.q || []).map(function (s) { return '<a href="' + esc(s.u) + '" target="_blank" rel="noopener noreferrer">' + esc(s.t) + '</a>'; }).join(' · ');
    return '<div class="wk-kopf">' + sym('birne') + '<span>Wusstest du?</span>' + (x.bereich ? '<span class="wk-bereich">' + esc(x.bereich) + '</span>' : '') + '</div>' +
      '<h3 class="wk-titel">' + (x.jahr ? '<span class="wk-jahr">' + esc(x.jahr) + '</span>' : '') + esc(x.titel || x.bereich || '') + '</h3>' +
      '<p class="wk-text">' + esc(x.text) + '</p>' +
      (q ? '<p class="wk-quelle">' + sym('kette') + '<span>Quelle: ' + q + '</span></p>' : '') + '<div class="wk-knoepfe">' +
      '<a class="knopf voll" href="#/b/' + esc(z[0]) + '/' + esc(z[1]) + '">Mehr dazu' + sym('weiter') + '</a>' +
      '<button class="knopf" data-act="wk">' + sym('mischen') + 'Noch eins</button></div>';
  }
  function zeigeStart() {
    setKopf(START.titel, false); setNav('start');
    var hero = document.getElementById('hero');
    var gs = (START.geschwister || []).filter(function (g) { return g.id !== ID; });
    var h = '<section class="buehne">' + (hero ? hero.innerHTML : '') + '<div class="buehne-text"><h1>' + esc(START.titel) + '</h1><p>' + esc(START.untertitel) + '</p>' +
      '<div class="chips"><span class="chip">' + sym('uhr') + 'Stand ' + esc(START.stand) + '</span>' + (START.anzahl ? '<span class="chip">' + START.anzahl + ' ' + esc(START.anzahl_wort || 'Einträge') + '</span>' : '') + '</div></div></section>';
    h += '<section class="wk" id="wk" aria-live="polite">' + wkHtml() + '</section>';
    if (START.strip) h += '<section class="start-strip">' + (START.strip.bild ? bildHtml('', START.strip.bild) : '') + stripHtml(START.strip, true, 'start') + '</section>';
    h += '<h2 class="abschnitt-titel">Entdecken</h2><nav class="kacheln" aria-label="Bereiche">' + START.kacheln.map(kachelHtml).join('') + '</nav>';
    if (gs.length) h += '<h2 class="abschnitt-titel">Weitere Fanseiten</h2><div class="geschwister">' + gs.map(function (g) {
      return '<a class="gs" href="' + esc(g.url) + '"><img src="' + esc(g.icon) + '" alt="" width="44" height="44" loading="lazy">' + esc(g.titel) + '</a>';
    }).join('') + '</div>';
    h += '<footer class="fuss"><details><summary>Über diese Seite</summary>' + START.ueber.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
      '<p>' + esc(START.hinweis) + '</p></details><p>Fassung ' + esc(START.version) + ' · Stand ' + esc(START.stand) + ' · keine Werbung, keine Partner-Links</p></footer>';
    neu(h);
  }

  function zeigeBereich(r, t) {
    var meta = bereichMeta(r.b);
    if (!meta) { location.hash = '#/start'; return; }
    setKopf(meta.titel, true); setNav('start');
    var idx = START.bereiche.indexOf(meta);
    var f = START.kachelfarben[(meta.kachel != null ? meta.kachel : idx) % START.kachelfarben.length];
    var kopf = '<div class="b-kopf" style="--k-bg:' + f[0] + ';--k-fg:' + f[1] + '"><div class="ikon">' + sym(meta.symbol) + '</div><div><h2>' + esc(meta.titel) + '</h2><p>' + esc(meta.kurz) + '</p></div></div>';
    var springer = START.bereiche.length > 2 ? '<nav class="springer" aria-label="Bereiche">' + START.bereiche.map(function (b) {
      return '<a href="#/b/' + b.id + '"' + (b.id === r.b ? ' aria-current="true"' : '') + '>' + sym(b.symbol) + esc(b.titel) + '</a>';
    }).join('') + '</nav>' : '';
    neu(kopf + springer + '<p class="unter" id="laedt">Lädt …</p>');
    var sp = $('.springer [aria-current]'); if (sp) sp.scrollIntoView({ block: 'nearest', inline: 'center' });
    lade(r.b).then(function (d) {
      if (t !== token) return;
      ctx = { q: d.q || {}, bilder: d.bilder || {}, b: r.b };
      var html = d.bloecke.map(blockHtml).join('');
      var nxt = START.bereiche[(idx + 1) % START.bereiche.length];
      if (START.bereiche.length > 2) html += '<div class="weiter"><a class="knopf voll" href="#/b/' + nxt.id + '">Weiter: ' + esc(nxt.titel) + sym('weiter') + '</a></div>';
      var l = $('#laedt'); if (l) l.outerHTML = html;
      initBloecke(r);
      if (r.anker) markiere(r.anker);
    }).catch(function () {
      if (t !== token) return;
      var l = $('#laedt');
      if (l) l.outerHTML = '<div class="leer">' + sym('warnung') + 'Dieser Bereich ließ sich gerade nicht laden – vermutlich keine Verbindung und noch nicht offline gespeichert.<br><button class="knopf" style="margin-top:12px" data-act="neu">Nochmal versuchen</button></div>';
    });
  }

  var beobachter = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('sichtbar'); beobachter.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px' }) : null;
  function initBloecke(r) {
    $$('.balken').forEach(function (b) { if (beobachter) beobachter.observe(b); else b.classList.add('sichtbar'); });
    $$('.zl-spur').forEach(function (sp) {
      var raf = 0;
      sp.addEventListener('scroll', function () {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          var karten = sp.children, links = sp.scrollLeft + 30, akt = 0;
          for (var i = 0; i < karten.length; i++) if (karten[i].offsetLeft <= links) akt = i;
          var knoepfe = $$('.zl-dekaden button', sp.closest('.zl')), wahl = null;
          knoepfe.forEach(function (k) { if (+k.dataset.i <= akt) wahl = k; });
          knoepfe.forEach(function (k) { k.classList.toggle('an', k === wahl); });
        });
      }, { passive: true });
    });
    katInit(r);
    if ($('.serie')) {
      sf = { v: r.p.get('v') || '', g: r.p.get('g') || '', h: r.p.get('h') || '', s: '' };
      serienFiltern(false);
    }
  }

  function markiere(anker) {
    var el = document.getElementById('a-' + anker);
    if (!el) el = katZeige(anker);
    if (!el) return;
    if (el.parentNode && el.parentNode.classList && el.parentNode.classList.contains('kat-liste')) katAuf(el, true);
    if (el.hidden) {
      if (el.classList.contains('serie')) { sf = { v: '', g: '', h: '', s: '' }; var e = $('[data-act="sfilter"]'); if (e) e.value = ''; serienFiltern(true); }
      else if (el.closest('[data-liste]')) { var lb = el.closest('[data-liste]'), lf = $('[data-act="lsuche"]', lb); lb.dataset.lw = ''; if (lf) lf.value = ''; listeFiltern(lb); }
      else { var fb = el.closest('.block'); var alle = fb && $('[data-act="filter"][data-f=""]', fb); if (alle) alle.click(); }
    }
    if (el.classList.contains('karte')) el.classList.add('offen');
    var sp = el.closest('.zl-spur');
    var hin = function () {
      if (sp) { sp.scrollLeft = el.offsetLeft - 16; sp.closest('.zl').scrollIntoView({ block: 'center' }); }
      else if (el.parentNode && el.parentNode.classList && el.parentNode.classList.contains('kat-liste')) el.scrollIntoView({ block: 'start' }); // Katalog: Titel oben sichtbar (aufgeklappt oft höher als der Schirm)
      else el.scrollIntoView({ block: 'center' });
    };
    hin(); setTimeout(hin, 250);
    el.classList.remove('markiert'); void el.offsetWidth; el.classList.add('markiert');
    setTimeout(function () { el.classList.remove('markiert'); }, 2600);
  }

  // ---------- Suche ----------
  var index = null, indexLaedt = null;
  function eintrag(list, b, a, t, x) { list.push({ b: b, a: a, t: t, x: x, n: norm(t), nx: norm(x) }); }
  function baueIndex() {
    if (indexLaedt) return indexLaedt;
    indexLaedt = Promise.all(START.bereiche.map(function (b) { return lade(b.id).then(function (d) { return [b, d]; }); })).then(function (alle) {
      var L = [];
      alle.forEach(function (bd) {
        var b = bd[0], d = bd[1];
        d.bloecke.forEach(function (k) {
          var tt = k.titel || b.titel;
          if (k.karten) k.karten.forEach(function (c) {
            eintrag(L, b, c.id, c.titel || c.jahr || tt, [c.titel ? c.jahr : '', c.unter, c.text, c.mehr, (c.chips || []).map(function (x) { return x.t; }).join(' '),
              c.plakette && c.plakette.t, c.einordnung && c.einordnung.t, c.status].concat((c.details || []).map(function (d) { return d.v; })).filter(Boolean).join(' · '));
          });
          else if (k.zeilen && k.typ === 'fakten') k.zeilen.forEach(function (z) { eintrag(L, b, k.id, z.k, z.v || (z.chips || z.liste || []).join(', ')); });
          else if (k.zeilen && k.typ === 'balken') eintrag(L, b, k.id, tt, k.zeilen.map(function (z) { return z.k + ': ' + z.v; }).join(' · '));
          else if (k.typ === 'tabelle') eintrag(L, b, k.id, tt, k.zeilen.map(function (z) { return z.join(' '); }).join(' · '));
          else if (k.typ === 'text') eintrag(L, b, k.id, tt, k.text);
          else if (k.schritte) k.schritte.forEach(function (s) { eintrag(L, b, k.id, s.titel, s.text); });
          else if (k.punkte) eintrag(L, b, k.id, tt, [k.intro].concat(k.punkte).filter(Boolean).join(' · '));
          else if (k.links) k.links.forEach(function (l) { eintrag(L, b, k.id, l.t, tt); });
          else if (k.typ === 'katalog') k.posten.forEach(function (e) {
            eintrag(L, b, e.id, e.t + (e.i ? ' – ' + e.i : ''), [k.titel || tt, e.j, e.a, e.al, e.ot].concat((e.d || []).map(function (z) { return z[0] + ': ' + (Array.isArray(z[1]) ? z[1].join(', ') : z[1]); })).filter(Boolean).join(' · '));
          });
          else if (k.eintraege) k.eintraege.forEach(function (e) {
            var lb = {}; (k.filter || []).forEach(function (f) { lb[f[0]] = f[2] || f[1]; });
            eintrag(L, b, e.id, e.t, [tt, e.n].concat(e.f.map(function (x) { return lb[x] || x; })).filter(Boolean).join(' · '));
          });
          else if (k.typ === 'strip') eintrag(L, b, k.id, k.titel || 'Strip des Tages', [k.ueber, k.text, k.hinweis].filter(Boolean).join(' · '));
          else if (k.typ === 'streifen') eintrag(L, b, k.id, k.titel, [k.intro, k.quelle_text].filter(Boolean).join(' · '));
          else if (k.tage) k.tage.forEach(function (t) { eintrag(L, b, t.id, t.titel, [t.text].concat(t.zeilen.map(function (z) { return z.uhr + ' ' + z.was; })).filter(Boolean).join(' · ')); });
          else if (k.serien) k.serien.forEach(function (s) {
            eintrag(L, b, s.id, s.titel, [s.original, s.jahre, s.genre, s.land, s.text, s.kult, s.de].concat(s.stream.map(function (x) { return x.d; }), s.kaufen.map(function (x) { return x.art; })).filter(Boolean).join(' · '));
          });
        });
      });
      index = L;
      return L;
    });
    indexLaedt.catch(function () { indexLaedt = null; });
    return indexLaedt;
  }
  function suche(q) {
    var w = norm(q).split(/[\s,.;:!?„“"()]+/).filter(Boolean);
    if (!w.length || !index) return { w: w, r: [] };
    var r = [];
    index.forEach(function (e) {
      var s = 0;
      for (var i = 0; i < w.length; i++) {
        var inT = e.n.indexOf(w[i]), inX = e.nx.indexOf(w[i]);
        if (inT < 0 && inX < 0) return;
        s += inT >= 0 ? (inT === 0 ? 6 : 4) : 1;
      }
      r.push([s, e]);
    });
    r.sort(function (a, b) { return b[0] - a[0]; });
    return { w: w, r: r.map(function (x) { return x[1]; }) };
  }
  function zeigeSuche(r) {
    setKopf('Suche', true); setNav('suche');
    var q = r.p.get('q') || '';
    neu('<div class="suche-kopf"><div class="eingabe-wrap" style="margin:0">' + sym('lupe') + '<input class="eingabe" id="such-feld" type="search" enterkeyhint="search" autocomplete="off" placeholder="Alles durchsuchen …" aria-label="Alles durchsuchen" value="' + esc(q) + '"></div></div>' +
      '<p class="treffer-zahl" id="such-info" aria-live="polite">Lädt alle Bereiche …</p><ul class="treffer" id="such-liste"></ul>');
    var feld = $('#such-feld');
    var los = function () {
      var v = feld.value;
      try { history.replaceState(null, '', '#/suche' + (v ? '?q=' + encodeURIComponent(v) : '')); } catch (e) { /* */ }
      var info = $('#such-info'), liste = $('#such-liste');
      if (!index || !info || !liste || !feld.isConnected) return; // Ansicht schon gewechselt (z. B. Treffer angetippt, bevor die Suche fertig war)
      if (!v.trim()) {
        info.textContent = 'Zum Beispiel:';
        liste.innerHTML = '<li class="vorschlaege">' + (START.vorschlaege || []).map(function (x) { return '<button data-act="vorschlag">' + esc(x) + '</button>'; }).join('') + '</li>';
        return;
      }
      var e = suche(v);
      info.textContent = e.r.length ? e.r.length + (e.r.length === 1 ? ' Treffer' : ' Treffer') + (e.r.length > 80 ? ' – die ersten 80' : '') : 'Nichts gefunden. Anders schreiben oder ein Wort weniger versuchen.';
      liste.innerHTML = e.r.slice(0, 80).map(function (x) {
        return '<li><a href="#/b/' + esc(x.b.id) + '/' + esc(x.a) + '"><small>' + sym(x.b.symbol) + esc(x.b.titel) + '</small><b>' + hervor(x.t, e.w) + '</b><span>' + hervor(x.x, e.w, 150) + '</span></a></li>';
      }).join('');
    };
    var timer = 0;
    feld.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(los, 110); });
    feld.addEventListener('keydown', function (e) { if (e.key === 'Enter') feld.blur(); });
    if (!q) setTimeout(function () { try { feld.focus({ preventScroll: true }); } catch (e) { /* */ } }, 60);
    baueIndex().then(los).catch(function () { var i = $('#such-info'); if (i) i.textContent = 'Die Suche braucht beim ersten Mal eine Verbindung.'; });
  }

  // ---------- Merken ----------
  function gemerkt() { return lies('merk', []); }
  function istGemerkt(id) { return gemerkt().some(function (m) { return m.b === ctx.b && m.id === id; }); }
  function zaehler() { var z = $('#merk-zahl'); if (z) z.textContent = gemerkt().length || ''; }
  function zeigeMerken() {
    setKopf('Gemerkt', true); setNav('merken');
    var m = gemerkt();
    if (!m.length) { neu('<div class="leer" style="margin-top:20px">' + sym('stern') + 'Noch nichts gemerkt. Tippe bei einem Eintrag auf den Stern – er landet dann hier.<br><a class="knopf voll" style="margin-top:14px" href="#/start">Zum Start</a></div>'); return; }
    neu('<p class="treffer-zahl" style="margin-top:16px">' + m.length + ' gemerkt · nur auf diesem Gerät</p><ul class="treffer">' + m.map(function (x) {
      var b = bereichMeta(x.b) || { titel: '', symbol: 'stern' };
      return '<li style="position:relative"><a href="#/b/' + esc(x.b) + '/' + esc(x.id) + '" style="padding-right:56px"><small>' + sym(b.symbol) + esc(b.titel) + '</small><b>' + esc(x.t) + '</b></a>' +
        '<button class="knopf-rund merk" style="position:absolute;right:6px;top:50%;margin:-22px 0 0;color:var(--stern)" data-act="entmerk" data-b="' + esc(x.b) + '" data-id="' + esc(x.id) + '" aria-label="Nicht mehr merken">' + sym('x') + '</button></li>';
    }).join('') + '</ul>');
  }

  // ---------- Router ----------
  var vorwaerts = false, scrollMerk = {}, aktKey = '', stapel = 0;
  function route() {
    var h = location.hash.replace(/^#\/?/, '');
    var teil = h.split('?'), pfad = teil[0].split('/').filter(Boolean).map(function (x) { try { return decodeURIComponent(x); } catch (e) { return x; } });
    var p = new URLSearchParams(teil[1] || '');
    if (pfad[0] === 'b' && pfad[1]) return { art: 'b', b: pfad[1], anker: pfad[2], p: p, key: 'b/' + pfad[1] };
    if (pfad[0] === 'suche') return { art: 'suche', p: p, key: 'suche' };
    if (pfad[0] === 'merken') return { art: 'merken', p: p, key: 'merken' };
    return { art: 'start', p: p, key: 'start' };
  }
  function zeige() {
    if (aktKey) scrollMerk[aktKey] = window.scrollY;
    var r = route(), t = ++token;
    var zurueckNav = !vorwaerts;
    if (vorwaerts) stapel++; else if (stapel > 0) stapel--;
    if (r.art === 'start') stapel = 0;
    vorwaerts = false;
    aktKey = r.key;
    if (r.art === 'b') {
      if (r.b === ctx.b && cache[r.b] && main.querySelector('.b-kopf') && r.anker && $('#a-' + CSS.escape(r.anker))) { markiere(r.anker); return; }
      zeigeBereich(r, t);
    } else if (r.art === 'suche') zeigeSuche(r);
    else if (r.art === 'merken') zeigeMerken();
    else zeigeStart();
    if (!r.anker) {
      var y = zurueckNav && scrollMerk[r.key] ? scrollMerk[r.key] : 0;
      if (y && r.art === 'b') lade(r.b).then(function () { requestAnimationFrame(function () { window.scrollTo(0, y); }); });
      else window.scrollTo(0, y);
    }
  }
  window.addEventListener('hashchange', zeige);

  // ---------- Bedienung ----------
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (a) { vorwaerts = true; if (a.getAttribute('href') === location.hash) { vorwaerts = false; zeige(); e.preventDefault(); } return; }
    var b = e.target.closest('[data-act]');
    if (!b) return;
    var act = b.dataset.act;
    if (act === 'kauf') { if (window.FsKaufen) window.FsKaufen.klick(b, e); return; }
    if (/^k(z|f|sort|mehr|reset|ortweg|ort|zoom|ansicht)$/.test(act)) { katKlick(b, act); return; }
    if (act === 'auf') {
      var k = b.closest('.karte'); var offen = k.classList.toggle('offen');
      b.firstChild.textContent = offen ? 'Weniger' : (b.dataset.t || (k.classList.contains('serie') ? 'Details' : ($('.klemm', k) ? 'Weiterlesen' : 'Mehr')));
    } else if (act === 'merk') {
      var m = gemerkt(), id = b.dataset.id, i = -1;
      m.forEach(function (x, j) { if (x.b === ctx.b && x.id === id) i = j; });
      if (i >= 0) m.splice(i, 1); else m.unshift({ b: ctx.b, id: id, t: b.dataset.t });
      schreib('merk', m); b.setAttribute('aria-pressed', String(i < 0)); zaehler();
      toast(i < 0 ? 'Gemerkt' : 'Nicht mehr gemerkt');
    } else if (act === 'entmerk') {
      schreib('merk', gemerkt().filter(function (x) { return !(x.b === b.dataset.b && x.id === b.dataset.id); })); zaehler(); zeigeMerken();
    } else if (act === 'wk') {
      var wk = $('#wk'); wk.innerHTML = wkHtml(); wk.classList.remove('wk-neu'); void wk.offsetWidth; wk.classList.add('wk-neu');
    } else if (act === 'filter') {
      var blk = b.closest('.block'), f = b.dataset.f;
      $$('[data-act="filter"]', blk).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      $$('.karte', blk).forEach(function (c) { c.hidden = !!f && c.dataset.f !== f; });
    } else if (act === 'sf') {
      sf[b.dataset.k] = sf[b.dataset.k] === b.dataset.w ? '' : b.dataset.w; serienFiltern(true);
    } else if (act === 'lf') {
      var lb = b.closest('[data-liste]'); lb.dataset.lw = lb.dataset.lw === b.dataset.w ? '' : b.dataset.w; listeFiltern(lb);
    } else if (act === 'sreset') {
      sf = { v: '', g: '', h: '', s: '' }; var fe = $('[data-act="sfilter"]'); if (fe) fe.value = ''; serienFiltern(true);
    } else if (act === 'dekade') {
      var sp = $('.zl-spur', b.closest('.zl')), ziel = sp.children[+b.dataset.i];
      if (ziel) sp.scrollTo({ left: ziel.offsetLeft - 16, behavior: 'smooth' });
    } else if (act === 'zl') {
      var spur = $('.zl-spur', b.closest('.zl')), w0 = spur.firstElementChild ? spur.firstElementChild.offsetWidth + 12 : 300;
      spur.scrollBy({ left: +b.dataset.r * w0, behavior: 'smooth' });
    } else if (act === 'vorschlag') {
      var feld = $('#such-feld'); feld.value = b.textContent; feld.dispatchEvent(new Event('input'));
    } else if (act === 'streifen') {
      var sbox = b.closest('[data-streifen]'), sb2 = ctx.bloecke && ctx.bloecke[sbox.dataset.streifen], r = +b.dataset.r, si = +sbox.dataset.i;
      if (sb2) {
        var ni = r ? si + r : Math.floor(Math.random() * sb2.folge.length);
        if (!r && sb2.folge.length > 1 && ni === si) ni = (ni + 1) % sb2.folge.length;
        streifenZeige(sbox, ni);
      }
    } else if (act === 'zufallsstrip') {
      var sk = b.closest('[data-strip]'), sc = JSON.parse(sk.dataset.strip);
      var t0 = new Date(sc.start + 'T12:00:00').getTime(), t1 = Date.now();
      var tag = new Date(t0 + Math.floor(Math.random() * ((t1 - t0) / 864e5 + 1)) * 864e5);
      var zl = $('[data-zuletzt]', sk), url = stripUrl(sc, tag);
      zl.hidden = false; zl.innerHTML = 'Zufällig gezogen: <a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">Strip vom ' + deTag(tag) + '</a>';
      window.open(url, '_blank', 'noopener');
    } else if (act === 'neu') zeige();
  });
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.dataset.act === 'sfilter') { sf.s = t.value; serienFiltern(false); }
    else if (t.dataset.act === 'lsuche') listeFiltern(t.closest('[data-liste]'));
    else if (t.dataset.act === 'ksuche') {
      var kel = t.closest('[data-kat]'), kst = kel && KAT[kel.dataset.kat];
      if (kst) { clearTimeout(kst.timer); kst.timer = setTimeout(function () { kst.q = norm(t.value).split(/\s+/).filter(Boolean); katRender(kel, true); }, 120); }
    }
    else if (t.dataset.act === 'wunschtag') {
      var wk2 = t.closest('[data-strip]'), wc = JSON.parse(wk2.dataset.strip), wd = new Date(t.value + 'T12:00:00');
      if (!isNaN(wd) && t.value >= wc.start) $('[data-wunsch]', wk2).href = stripUrl(wc, wd);
    }
    else if (t.dataset.act === 'qfilter') {
      var w = norm(t.value).split(/\s+/).filter(Boolean);
      $$('.quellen-liste li').forEach(function (li) { li.hidden = !w.every(function (x) { return li.dataset.s.indexOf(x) >= 0; }); });
      $$('[data-gruppe]').forEach(function (g) { g.hidden = !$('li:not([hidden])', g); });
    }
  });
  // Fotos: Ersatzadresse, sonst gezeichneter Platzhalter
  document.addEventListener('error', function (e) {
    var img = e.target;
    if (!img || img.tagName !== 'IMG' || !img.closest('.bild')) return;
    if (img.dataset.alt && !img.dataset.versucht) { img.dataset.versucht = '1'; img.src = img.dataset.alt; return; }
    if (img.dataset.alt2 && !img.dataset.versucht2) { img.dataset.versucht2 = '1'; img.src = img.dataset.alt2; return; }
    img.closest('.bild').classList.add('kaputt');
  }, true);
  zurueck.addEventListener('click', function () {
    if (stapel > 0) history.back(); else { vorwaerts = true; location.hash = '#/start'; }
  });

  var toastT = 0;
  function toast(text, knopf, fn) {
    var t = $('#toast');
    t.innerHTML = esc(text) + (knopf ? '<button>' + esc(knopf) + '</button>' : '');
    if (knopf) $('button', t).onclick = fn;
    t.classList.add('da'); clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove('da'); }, knopf ? 8000 : 1600);
  }

  // Offline
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    var hatteSteuerung = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').catch(function () { /* ohne Offline weiter */ });
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (hatteSteuerung) toast('Neue Fassung ist da', 'Neu laden', function () { location.reload(); });
      hatteSteuerung = true;
    });
  }

  zaehler();
  zeige();
})();
