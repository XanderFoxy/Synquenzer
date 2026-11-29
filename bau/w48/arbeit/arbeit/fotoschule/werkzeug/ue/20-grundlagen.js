
  // ================= Kapitel Grundlagen =================
  function nachtSzene(id, unschaerfe, geist) {
    var b = unschaerfe > 0.02 ? ' filter="url(#' + id + 'b)"' : '';
    var lampen = [60, 170, 290].map(function (x) { return '<rect x="' + (x - 1.5) + '" y="120" width="3" height="80" fill="#3a3530"/><circle cx="' + x + '" cy="118" r="16" fill="#ffd699" opacity=".25"/><circle cx="' + x + '" cy="118" r="5" fill="#fff2d6"/>'; }).join('');
    var fenster = ''; var r = rnd(4);
    for (var i = 0; i < 26; i++) { var x = 8 + Math.floor(r() * 30) * 12, y = 70 + Math.floor(r() * 8) * 12; fenster += '<rect x="' + x + '" y="' + y + '" width="6" height="7" fill="' + (r() > 0.5 ? '#ffcf7a' : '#f2b25a') + '" opacity="' + f(0.6 + r() * 0.4) + '"/>'; }
    var inhalt = '<rect width="360" height="240" fill="url(#' + id + 'h)"/><circle cx="300" cy="40" r="12" fill="#f6efe0"/>' +
      '<path d="M0 200V90h40V60h36v40h30V74h44v30h34V56h40v44h34V80h46v34h56v86z" fill="#16181f"/>' + fenster + lampen +
      '<rect y="200" width="360" height="40" fill="#121318"/><path d="M0 222h360" stroke="#3a3530" stroke-width="2" stroke-dasharray="18 14"/>';
    return '<defs>' + Z.verlauf(id + 'h', ['#0c1430', '#24335a', '#3d3550']) + '<filter id="' + id + 'b" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="' + f(unschaerfe * 5) + '"/></filter></defs>' +
      '<g' + b + '>' + inhalt + (geist ? '<g opacity=".45" transform="translate(' + f(unschaerfe * 9) + ' ' + f(unschaerfe * 4) + ')">' + inhalt + '</g>' : '') + '</g>';
  }

  U['linse-und-halten'] = function (platz, api) {
    return kette(platz, api, [
      { t: 'Linse putzen', f: function (box, a) {
        var h = huelle(box, 'Auf der Linse liegt ein Fettfilm von den Fingern. <b>Wisch mit dem Finger über das Bild</b>, wie mit einem Brillentuch über die Linse.');
        var id = uid('n'), weg = 0, letzt = null;
        h.szene.classList.add('greif');
        h.szene.innerHTML = svg(nachtSzene(id, 0) + '<defs><filter id="' + id + 's"><feGaussianBlur stdDeviation="9"/></filter></defs><g class="schleier" style="transition:opacity .2s"><rect width="360" height="240" fill="#d9d2c6" opacity=".38"/>' +
          [60, 170, 290].map(function (x) { return '<circle cx="' + x + '" cy="118" r="44" fill="#ffe2a8" opacity=".55" filter="url(#' + id + 's)"/>'; }).join('') +
          '<path d="M40 60c60 20 120-10 190 14s90 40 110 30" stroke="#fff" stroke-width="18" opacity=".18" fill="none" filter="url(#' + id + 's)"/></g>');
        var schl = $('.schleier', h.szene);
        rueck(h.rueck, '', 'Siehst du die milchigen Lichthöfe um die Lampen? So sieht ein Foto mit schmieriger Linse aus.');
        h.szene.addEventListener('pointerdown', function (e) { letzt = { x: e.clientX, y: e.clientY }; try { h.szene.setPointerCapture(e.pointerId); } catch (x) {} });
        h.szene.addEventListener('pointermove', function (e) {
          if (!letzt) return; weg += Math.hypot(e.clientX - letzt.x, e.clientY - letzt.y); letzt = { x: e.clientX, y: e.clientY };
          var o = Math.max(0, 1 - weg / 1100); schl.style.opacity = f(o);
          if (o < 0.06) { rueck(h.rueck, 'gut', '<b>Klar!</b> Die Lichter sind jetzt knackig, ohne Schleier.'); erfolgZeigen(h, a, 'Linse sauber – das ist der billigste Schärfe-Gewinn überhaupt.'); }
          else if (o < 0.6) rueck(h.rueck, 'warn', 'Schon besser – weiter wischen.');
        });
        h.szene.addEventListener('pointerup', function () { letzt = null; }); h.szene.addEventListener('pointercancel', function () { letzt = null; });
        return {};
      } },
      { t: 'Ruhig halten', f: function (box, a) {
        var sensor = window.DeviceOrientationEvent && ('ontouchstart' in window);
        box.innerHTML = '<div class="teil-a"></div>' + (sensor ? '<details class="auf"><summary>Variante mit Bewegungssensor</summary><p class="klein leise" style="margin-top:0">Halte das Handy flach wie eine Wasserwaage. Die Blase soll 3 Sekunden in der Mitte bleiben. Der Sensor wird erst nach deinem Tippen gefragt; manche Geräte geben ihn im Browser nicht frei.</p><button type="button" class="knopf" data-sensor>Sensor-Variante starten</button><div class="sensor-platz"></div></details>' : '');
        var ctrl = halteUebung($('.teil-a', box), a, {
          auftrag: 'Nachts belichtet das Handy länger. <b>Leg den Finger auf den Kreis und halte ihn 3 Sekunden ganz still</b> – so ruhig, wie du das Handy halten würdest.',
          dauer: 3000, ziel: { x: 180, y: 160 }, grenze: 14,
          szene: function (u, fertig) { var id = uid('n'); return nachtSzene(id, fertig ? u : u * 0.6, fertig && u > 0.1); },
          gut: '<b>Gestochen scharf.</b> Ellbogen an den Körper, ausatmen, sanft auslösen – genau so.',
          schlecht: '<b>Verwackelt.</b> Der Finger hat sich bewegt, deshalb ist das Bild doppelt und weich. Noch einmal, ganz ruhig.'
        });
        var sb = $('[data-sensor]', box), sl = null;
        if (sb) sb.addEventListener('click', function () {
          var sp = $('.sensor-platz', box);
          function los() {
            var basis = null, t0 = 0;
            sp.innerHTML = '<div class="szene" style="margin-top:10px">' + svg('<rect width="360" height="160" fill="#1a1816"/><rect x="40" y="60" width="280" height="40" rx="20" fill="#2c3a24" stroke="#92cc9c" stroke-width="2"/><path d="M165 60v40M195 60v40" stroke="#92cc9c" stroke-width="2"/><circle class="blase" cx="180" cy="80" r="15" fill="#d7f5c0" opacity=".9"/>' + Z.text(180, 140, 'Blase in die Mitte', 13, '#bdb3a5'), 360, 160) + '</div><p class="rueck" aria-live="polite">Halte das Handy flach.</p>';
            var bl = $('.blase', sp), rk = $('.rueck', sp);
            sl = function (e) {
              if (e.gamma == null) return; if (!basis) basis = { g: e.gamma };
              var dx = klemm((e.gamma - basis.g) * 6 + (e.beta != null ? 0 : 0), -120, 120);
              bl.setAttribute('transform', 'translate(' + f(dx) + ' 0)');
              if (Math.abs(dx) < 12) { if (!t0) t0 = performance.now(); var s = (performance.now() - t0) / 1000; rk.textContent = s >= 3 ? 'Drei Sekunden ruhig – stark.' : 'Ruhig … ' + s.toFixed(1) + ' s'; if (s >= 3) { window.removeEventListener('deviceorientation', sl); erfolgZeigen(huelleFake(sp), a, 'Ruhige Hand – mit Sensor gemessen.'); } }
              else { t0 = 0; rk.textContent = 'Blase wandert – zurück zur Mitte.'; }
            };
            window.addEventListener('deviceorientation', sl);
          }
          var DOE = window.DeviceOrientationEvent;
          if (DOE && typeof DOE.requestPermission === 'function') DOE.requestPermission().then(function (r) { if (r === 'granted') los(); else sp.innerHTML = '<p class="leise">Ohne Erlaubnis geht es nur mit der Finger-Variante oben.</p>'; }).catch(function () { sp.innerHTML = '<p class="leise">Der Sensor ist hier nicht verfügbar – nimm die Finger-Variante oben.</p>'; });
          else los();
        });
        return { stopp: function () { if (ctrl.stopp) ctrl.stopp(); if (sl) window.removeEventListener('deviceorientation', sl); } };
      } }
    ]);
  };
  function huelleFake(el) { var e = document.createElement('div'); el.appendChild(e); return { erfolg: e }; }

  U['raster-und-wasserwaage'] = function (platz, api) {
    return reglerUebung(platz, api, {
      auftrag: 'Das Bild ist schief. <b>Dreh es mit dem Regler</b>, bis der Horizont genau auf der Rasterlinie liegt.',
      regler: [{ id: 'w', label: 'Drehen', min: -8, max: 8, step: 0.1, wert: 3.4, fmt: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1).replace('.', ',') + '°'; } }],
      schalter: [{ id: 'r', label: 'Raster', optionen: ['an', 'aus'], wert: 0 }],
      szene: function (w) {
        var id = uid('m');
        return svg('<g transform="rotate(' + f(w.w) + ' 180 120) translate(180 120) scale(1.18) translate(-180 -120)">' + Z.himmel(id, '#7fb0d8', '#f4d7a8', 160) + Z.sonne(250, 70, 14) +
          '<rect y="160" width="360" height="80" fill="#2f5f7d"/><path d="M0 160h360" stroke="#d6e6ef" stroke-width="1.5"/>' + Z.boot(110, 166, 0.9) +
          '<rect x="286" y="96" width="5" height="90" fill="#3a2a20"/><rect x="276" y="92" width="25" height="6" fill="#3a2a20"/>' +
          '<path d="M0 185q90 6 180 0t180 0" stroke="#cfe3ee" stroke-width="1" opacity=".5" fill="none"/></g>' +
          (w.r === 0 ? Z.raster(0.7) : '') + '<g transform="translate(180 24)"><rect x="-40" y="-14" width="80" height="26" rx="13" fill="rgba(0,0,0,.6)"/>' +
          Z.text(0, 4, (Math.abs(w.w) < 0.5 ? 'gerade' : Math.abs(w.w).toFixed(1).replace('.', ',') + '°'), 13, Math.abs(w.w) < 0.5 ? '#ffd699' : '#fff') + '</g>');
      },
      bewerte: function (w) {
        var a = Math.abs(w.w);
        if (a < 0.5) return { ok: true, art: 'gut', text: '<b>Kerzengerade.</b> Unter einem halben Grad sieht niemand mehr eine Neigung.' };
        if (w.r === 1) return { art: 'warn', text: 'Ohne Raster ist das viel schwerer – schalte es wieder an.' };
        return { art: a < 1.5 ? 'warn' : 'schlecht', text: 'Noch ' + a.toFixed(1).replace('.', ',') + '° ' + (w.w > 0 ? 'im Uhrzeigersinn' : 'gegen den Uhrzeigersinn') + ' gekippt.' };
      },
      okText: 'Horizont gerade. In der Kamera-App hilft dir dabei die Wasserwaage.'
    });
  };

  U['fokus-belichtung-sperren'] = function (platz, api) {
    var LUM = { fenster: 0.6, gesicht: 0.2, wand: 0.13, boden: 0.09 };
    return reglerUebung(platz, api, {
      auftrag: 'Die Person steht vor einem hellen Fenster. <b>Tippe ins Bild</b>, wohin die Kamera scharfstellen und messen soll. Danach regelst du mit der Sonne nach.',
      regler: [{ id: 'k', label: 'Sonne (Helligkeit)', min: -2, max: 2, step: 0.1, wert: 0, fmt: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1).replace('.', ','); } }],
      szene: function (w) {
        var basis = w.ziel ? Math.log(0.45 / LUM[w.ziel]) / Math.LN2 : 0, ev = basis + w.k, id = uid('f');
        var hf = LUM.fenster * Math.pow(2, ev), hg = LUM.gesicht * Math.pow(2, ev), weichF = w.ziel === 'gesicht' ? 2.2 : 0, weichP = w.ziel === 'fenster' ? 2.5 : (w.ziel ? 0 : 0.8);
        w._ev = ev; w._hf = hf; w._hg = hg;
        return svg('<defs>' + Z.streifen(id + 's') + '<filter id="' + id + 'a"><feGaussianBlur stdDeviation="' + weichF + '"/></filter><filter id="' + id + 'b"><feGaussianBlur stdDeviation="' + weichP + '"/></filter></defs>' +
          '<rect width="360" height="240" fill="' + hell('#5a4a3c', ev) + '"/><rect y="200" width="360" height="40" fill="' + hell('#3d3127', ev) + '"/>' +
          '<g filter="url(#' + id + 'a)"><rect x="150" y="30" width="180" height="150" fill="' + hell('#9cc2dc', ev) + '"/>' + '<path d="M150 150q40-30 80-10t100-20V180H150z" fill="' + hell('#7aa25c', ev) + '"/>' + '<circle cx="290" cy="80" r="26" fill="' + hell('#6f9a52', ev) + '"/>' +
          (hf > 0.98 ? '<rect x="150" y="30" width="180" height="150" fill="url(#' + id + 's)"/>' : '') + '</g>' +
          '<path d="M150 30h180v150H150z M240 30v150 M150 105h180" fill="none" stroke="' + hell('#e9dccb', ev) + '" stroke-width="6"/>' +
          '<g filter="url(#' + id + 'b)"><path d="M120 240c2-48 22-66 58-66s56 18 58 66z" fill="' + hell('#33465c', ev) + '"/><rect x="168" y="150" width="20" height="26" fill="' + hell('#b98260', ev) + '"/><ellipse cx="178" cy="128" rx="27" ry="33" fill="' + hell('#c48a66', ev) + '"/>' +
          '<path d="M151 124c-2-26 12-38 27-38s31 10 27 38c-4-12-12-20-27-20s-23 8-27 20z" fill="' + hell('#2a1e16', ev) + '"/><ellipse cx="168" cy="128" rx="3.5" ry="2.2" fill="#201510"/><ellipse cx="188" cy="128" rx="3.5" ry="2.2" fill="#201510"/>' +
          (hg > 0.98 ? '<ellipse cx="178" cy="128" rx="27" ry="33" fill="url(#' + id + 's)"/>' : '') + '</g>' +
          (w.ziel ? '<g transform="translate(' + w.px + ' ' + w.py + ')"><rect x="-26" y="-26" width="52" height="52" fill="none" stroke="#ffd24a" stroke-width="2.5"/><rect x="-40" y="-48" width="80" height="17" rx="4" fill="#ffd24a"/>' + Z.text(0, -35, 'AE/AF-SPERRE', 10, '#2a1a05') +
            '<g transform="translate(36 -4)"><path d="M0-22v44" stroke="#ffd24a" stroke-width="1.5"/><circle cy="' + f(-klemm(w.k, -2, 2) * 10) + '" r="6" fill="#ffd24a"/></g></g>' : ''));
      },
      bewerte: function (w) {
        if (!w.ziel) return { art: '', text: 'Tippe auf eine Stelle im Bild – zum Beispiel aufs Fenster, aufs Gesicht oder auf die Wand.' };
        if (w.ziel === 'fenster') return { art: 'schlecht', text: 'Fenster scharf und richtig belichtet – aber die Person ist fast schwarz, eine Silhouette. Tippe aufs Gesicht.' };
        if (w.ziel !== 'gesicht') return { art: 'warn', text: 'Gemessen auf die ' + (w.ziel === 'wand' ? 'Wand' : 'Ecke') + ' – das Gesicht ist nicht scharf. Tippe genau aufs Gesicht.' };
        if (w._hf > 0.98) return { art: 'warn', text: 'Gesicht scharf und hell – aber das Fenster brennt aus (rote Streifen). Zieh die Sonne etwas nach unten.' };
        if (w._hg < 0.26) return { art: 'warn', text: 'Fenster gerettet, aber jetzt ist das Gesicht zu dunkel. Sonne ein kleines Stück wieder hoch.' };
        return { ok: true, art: 'gut', text: '<b>Perfekt:</b> Gesicht scharf und hell, das Fenster behält Zeichnung.' };
      },
      okText: 'Erst Fokus und Belichtung sperren, dann mit der Sonne nachregeln – das ist der wichtigste Handgriff in der Kamera-App.',
      nachAufbau: function (h, w, zeichne, bewegt) {
        h.szene.addEventListener('click', function (e) {
          var p = pt($('svg', h.szene), e), x = p.x, y = p.y;
          var ziel = Math.hypot((x - 178) / 34, (y - 128) / 40) < 1 ? 'gesicht' : (x > 150 && x < 330 && y > 30 && y < 180) ? 'fenster' : y > 200 ? 'boden' : 'wand';
          w.ziel = ziel; w.px = klemm(x, 44, 316); w.py = klemm(y, 56, 214); w.k = 0;
          var r = $('input[data-k="k"]', h.steuer); r.value = 0; bewegt(); zeichne();
        });
      }
    });
  };

  U['belichtungskorrektur'] = function (platz, api) { return labor(platz, api, 'belichtung'); };

  function zoomSzene(id) {
    var steine = '';
    for (var y = 70; y < 200; y += 8) for (var x = 132 + ((y / 8) % 2) * 6; x < 228; x += 12) steine += '<rect x="' + x + '" y="' + y + '" width="11" height="7" fill="none" stroke="#7a5b45" stroke-width=".7"/>';
    return '<defs>' + Z.verlauf(id + 'h', ['#8fb9dc', '#e9e1cf']) + '</defs><rect width="360" height="240" fill="url(#' + id + 'h)"/>' +
      '<rect x="130" y="60" width="100" height="180" fill="#c9a27e"/>' + steine + '<path d="M122 62 180 14l58 48z" fill="#7a3328"/>' +
      '<circle cx="180" cy="96" r="22" fill="#f3ede4" stroke="#3a2a20" stroke-width="2.5"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var a = i * Math.PI / 6; return '<path d="M' + f(180 + Math.cos(a) * 17) + ' ' + f(96 + Math.sin(a) * 17) + 'L' + f(180 + Math.cos(a) * 20) + ' ' + f(96 + Math.sin(a) * 20) + '" stroke="#3a2a20" stroke-width="1.2"/>'; }).join('') +
      '<path d="M180 96V82M180 96l10 5" stroke="#3a2a20" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="160" y="150" width="40" height="50" rx="20" fill="#3b2c22"/><path d="M180 150v50M160 175h40" stroke="#c9a27e" stroke-width="1"/>' +
      Z.vogel(70, 50, 1.1) + Z.vogel(96, 38, 0.8) + Z.vogel(290, 60, 1) + '<path d="M0 200h360v40H0z" fill="#5d6b4a"/>' +
      '<rect x="262" y="150" width="60" height="26" fill="#2b4a6a"/>' + Z.text(292, 168, 'MARKT', 12, '#f3ede4') + '<path d="M270 176v24M314 176v24" stroke="#3a3530" stroke-width="3"/>';
  }
  U['objektiv-statt-digitalzoom'] = function (platz, api) {
    return kette(platz, api, [
      { t: 'Vergleich', f: function (box, a) {
        var h = huelle(box, 'Beide Bilder zeigen denselben Ausschnitt. <b>Zieh den Schieber</b> hin und her: links echtes Tele-Objektiv, rechts Digitalzoom aus der Hauptkamera.');
        var ia = uid('z'), ib = uid('z');
        var A = svg(zoomSzene(ia)), Bd = svg('<defs><filter id="' + ib + 'd" x="0" y="0" width="100%" height="100%"><feGaussianBlur stdDeviation="1.5"/><feComponentTransfer><feFuncR type="discrete" tableValues="0 .2 .4 .6 .8 1"/><feFuncG type="discrete" tableValues="0 .2 .4 .6 .8 1"/><feFuncB type="discrete" tableValues="0 .2 .4 .6 .8 1"/></feComponentTransfer></filter>' +
          '<filter id="' + ib + 'r"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" seed="3"/><feColorMatrix type="saturate" values="0"/></filter></defs><g filter="url(#' + ib + 'd)">' + zoomSzene(ib) + '</g><rect width="360" height="240" filter="url(#' + ib + 'r)" opacity=".16"/>');
        h.szene.innerHTML = vergleichHtml(A, Bd, 'OPTIK 3×', 'DIGITAL 3×');
        var min = 1, max = 0;
        rueck(h.rueck, '', 'Achte auf die Ziegel, die Uhr und die Schrift.');
        vergleichVerdrahten(h.szene, 0.5, function (an) {
          min = Math.min(min, an); max = Math.max(max, an);
          if (min < 0.3 && max > 0.7) { rueck(h.rueck, 'gut', 'Digitalzoom schneidet nur aus und rechnet hoch: Fugen verschwimmen, Kanten werden stufig, Rauschen wird sichtbar.'); erfolgZeigen(h, a, 'Echte Objektive schlagen Digitalzoom.'); }
        });
        return {};
      } },
      { t: 'Welche Stufe?', f: function (box, a) {
        function bildchen(t) { return function () { return svg('<rect width="360" height="240" fill="#1a1816"/>' + t); }; }
        return wahlUebung(box, a, {
          auftrag: 'Welche Objektiv-Stufe passt? (0,5× = Ultraweitwinkel, 1× = Hauptkamera, 2–5× = Tele, falls dein Handy eins hat.)',
          schritte: [
            { frage: 'Porträt einer Freundin, Kopf und Schultern', szene: bildchen('<defs>' + Z.verlauf('pq', ['#6a5a4a', '#2c2520']) + '</defs><rect width="360" height="240" fill="url(#pq)"/>' + Z.gesicht(uid('g'), 180, 110, 2.2, -40, 0.6)),
              optionen: [{ t: '0,5×' , warum: 'Ultraweit verzerrt Gesichter – die Nase wird groß, die Ohren klein.' }, { t: '2× bis 3×', ok: true, warum: 'Leichtes Tele zeigt Gesichter natürlich und den Hintergrund ruhiger. Ohne Tele: 1× und lieber etwas näher heran.' }, { t: '10× digital', warum: 'So weit hochgerechnet wird die Haut matschig.' }] },
            { frage: 'Kleines Wohnzimmer, alles soll drauf', szene: bildchen('<rect x="20" y="40" width="320" height="160" fill="#4a3d32"/><rect x="40" y="130" width="120" height="50" rx="8" fill="#7a4f17"/><rect x="210" y="70" width="90" height="70" fill="#9cc2dc"/><rect x="190" y="150" width="120" height="8" fill="#5a3c2a"/>'),
              optionen: [{ t: '0,5×', ok: true, warum: 'Ultraweit bringt enge Räume ganz ins Bild. Handy gerade halten, sonst kippen die Wände.' }, { t: '1×', warum: 'Das klappt nur mit Abstand – den hast du in engen Räumen nicht.' }, { t: '3×', warum: 'Tele zeigt nur einen kleinen Ausschnitt.' }] },
            { frage: 'Bergkette am Horizont, Gipfel hintereinander', szene: bildchen(Z.himmel('pb', '#86b6dc', '#f4d7a8') + Z.berge('#6d7f96', '#4a5a6e', 150)),
              optionen: [{ t: '1×', ok: true, warum: 'Die Hauptkamera ist die beste Kamera im Handy – für weite Landschaften ideal.' }, { t: '3× (Tele)', ok: true, warum: 'Tele staucht die Gipfel zusammen – sie wirken mächtiger und rücken aneinander.' }, { t: '10× digital', warum: 'Viel Zoom, wenig Detail – das Bild zerfällt.' }] },
            { frage: 'Konzert, du stehst weit hinten', szene: bildchen('<rect width="360" height="240" fill="#120f1a"/><path d="M90 40 60 200M180 30v170M270 40l30 160" stroke="#b9a2e0" stroke-width="16" opacity=".25"/><rect x="40" y="170" width="280" height="10" fill="#2b2a33"/>' + Z.person(180, 168, 1.2, '#e8553f')),
              optionen: [{ t: 'Größte echte Tele-Stufe', ok: true, warum: 'Die echte Tele-Optik holt am meisten heran, ohne dass das Bild zerfällt. Lieber etwas zuschneiden als weiter digital zoomen.' }, { t: 'Maximaler Digitalzoom', warum: 'Bei wenig Licht und viel Digitalzoom kommen nur Matsch und Rauschen heraus.' }, { t: '0,5×', warum: 'Dann ist die Bühne winzig.' }] }
          ],
          mindestens: 3, okText: 'Du wählst das Objektiv nach dem Motiv – nicht den Zoom-Regler bis zum Anschlag.'
        });
      } }
    ]);
  };
