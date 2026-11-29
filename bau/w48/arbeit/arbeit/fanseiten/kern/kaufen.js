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
