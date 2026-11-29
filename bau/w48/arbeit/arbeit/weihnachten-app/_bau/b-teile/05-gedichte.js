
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
