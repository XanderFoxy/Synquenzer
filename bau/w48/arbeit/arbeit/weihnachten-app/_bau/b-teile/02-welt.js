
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
