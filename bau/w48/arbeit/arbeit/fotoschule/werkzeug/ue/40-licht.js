
  // ================= Kapitel Licht =================
  function sonnenHoehe(h) { return Math.max(-8, Math.sin(Math.PI * (h - 7) / 12) * 58); }
  function tagSzene(h, wetter) {
    var id = uid('t'), e = sonnenHoehe(h), tief = klemm(1 - e / 40, 0, 1), sx = 30 + (h - 7) / 12 * 300, sy = 200 - e * 3;
    var himmelO = wetter ? '#9aa1a6' : e < 0 ? '#2b3558' : mischF('#5f9fd8', '#e98a52', tief * 0.8), himmelU = wetter ? '#c9cccc' : e < 0 ? '#c0705a' : mischF('#cfe3f2', '#ffd39a', tief);
    var licht = wetter ? '#d8d8d4' : mischF('#ffffff', '#ffa04a', tief * 0.9), schattenL = wetter ? 0 : klemm(50 / Math.tan(Math.max(4, e) * Math.PI / 180), 6, 260), richt = h < 13 ? 1 : -1;
    return svg('<defs>' + Z.verlauf(id, [himmelO, himmelU]) + '</defs><rect width="360" height="240" fill="url(#' + id + ')"/>' +
      (wetter ? Z.wolke(90, 50, 1.6, '#b4b8ba') + Z.wolke(260, 70, 1.8, '#aeb2b4') : (e > -2 ? Z.sonne(f(sx), f(sy), 13, mischF('#fffbe8', '#ffc078', tief)) : '')) +
      '<rect y="180" width="360" height="60" fill="' + mischF('#6d9a58', licht, 0.18) + '"/>' +
      (schattenL ? '<path d="M150 182l' + f(richt * schattenL) + ' 10l0 8-' + f(richt * schattenL) + '-10z" fill="#000" opacity="' + f(0.2 + (1 - tief) * 0.25) + '"/><path d="M262 182l' + f(richt * schattenL * 1.2) + ' 6v10l' + f(-richt * schattenL * 1.2) + '-8z" fill="#000" opacity="' + f(0.2 + (1 - tief) * 0.25) + '"/>' : '<ellipse cx="150" cy="184" rx="26" ry="5" fill="#000" opacity=".14"/><ellipse cx="262" cy="184" rx="32" ry="5" fill="#000" opacity=".14"/>') +
      Z.baum(150, 184, 1.5) + Z.haus(262, 184, 1.4) +
      '<rect width="360" height="240" fill="' + licht + '" opacity="' + f(wetter ? 0.08 : tief * 0.16) + '"/>');
  }
  U['licht-ueber-den-tag'] = function (platz, api) {
    var OPT = ['Mittag, sonnig', 'Später Nachmittag, tiefe Sonne', 'Bewölkt – Uhrzeit egal'];
    function s(h, w, k, warum) { return { frage: 'Wann und bei welchem Wetter?', szene: function () { return tagSzene(h, w); }, optionen: OPT.map(function (t, i) { return { t: t, ok: i === k, warum: warum }; }) }; }
    return kette(platz, api, [
      { t: 'Licht lesen', f: function (box, a) {
        return wahlUebung(box, a, { auftrag: 'Lies das Licht an den <b>Schatten und Farben</b>.', mindestens: 2, okText: 'Schattenlänge und Farbe verraten die Tageszeit.',
          schritte: [s(13, false, 0, 'Kurze, harte Schatten direkt unter den Dingen und neutrale Farben: Die Sonne steht hoch.'), s(17.6, false, 1, 'Lange Schatten und warmes, goldenes Licht: Die Sonne steht tief.'), s(12, true, 2, 'Keine klaren Schatten, alles gleichmäßig: Die Wolken streuen das Licht wie eine riesige Softbox.')] });
      } },
      { t: 'Sonne schieben', f: function (box, a) {
        return reglerUebung(box, a, {
          auftrag: '<b>Schieb die Sonne</b> durch den Tag und such das schönste Licht für dieses Motiv.',
          regler: [{ id: 'h', label: 'Uhrzeit', min: 7, max: 19, step: 0.25, wert: 12, fmt: function (v) { var m = Math.round((v % 1) * 60); return Math.floor(v) + ':' + (m < 10 ? '0' : '') + m; } }],
          szene: function (w) { return tagSzene(w.h, false); },
          bewerte: function (w) {
            var e = sonnenHoehe(w.h);
            if (e < 1) return { art: 'warn', text: 'Die Sonne ist (fast) weg – jetzt beginnt die blaue Stunde.' };
            if (e < 14) return { ok: true, art: 'gut', text: '<b>Goldene Stunde:</b> warmes, weiches Licht, lange Schatten, die Formen und Strukturen zeigen.' };
            if (e > 45) return { art: 'schlecht', text: 'Mittagslicht: hart, von oben, kurze Schatten – Augen liegen im Dunkeln. Für Porträts ungünstig.' };
            return { art: '', text: 'Ordentliches Licht, aber noch etwas flach. Wird es später noch besser?' };
          },
          okText: 'Die beste Zeit für draußen: kurz nach Sonnenaufgang und vor Sonnenuntergang.'
        });
      } }
    ]);
  };

  U['goldene-blaue-stunde'] = function (platz, api) {
    var schuesse = [];
    function zeit(m) { var h = Math.floor(m / 60), mm = m % 60; return h + ':' + (mm < 10 ? '0' : '') + mm; }
    function phase(m) { return m >= 1110 && m <= 1170 ? 'gold' : m >= 1185 && m <= 1235 ? 'blau' : m > 1235 ? 'nacht' : 'tag'; }
    function stadt(m, klein) {
      var id = uid('c'), t = (m - 960) / 360, ph = phase(m);
      var ob = m < 1110 ? mischF('#5f9fd8', '#7a9fc8', t * 1.5) : m < 1170 ? mischF('#7a9fc8', '#d9845a', (m - 1110) / 60) : m < 1235 ? mischF('#3d4f8a', '#1c2a5c', (m - 1170) / 65) : mischF('#1c2a5c', '#0a0e1c', Math.min(1, (m - 1235) / 60));
      var ub = m < 1110 ? '#d8e6ef' : m < 1170 ? mischF('#f6c58b', '#ff9a5a', (m - 1110) / 60) : m < 1235 ? mischF('#8a6aa8', '#3d4f8a', (m - 1170) / 65) : mischF('#2a3560', '#121626', Math.min(1, (m - 1235) / 60));
      var fenster = klemm((m - 1140) / 60, 0, 1), lampen = m > 1165, r = rnd(12), fs = '';
      for (var i = 0; i < 40; i++) { var x = 10 + Math.floor(r() * 34) * 10, y = 100 + Math.floor(r() * 9) * 11; if (r() < 0.75) fs += '<rect x="' + x + '" y="' + y + '" width="5" height="6" fill="#ffcf7a" opacity="' + f(fenster * (0.5 + r() * 0.5)) + '"/>'; }
      var sonne = m < 1175 ? Z.sonne(260, f(60 + (m - 960) / 215 * 130), 14, m > 1110 ? '#ffb070' : '#fff6dc') : '';
      return svg('<defs>' + Z.verlauf(id, [ob, ub]) + '</defs><rect width="360" height="240" fill="url(#' + id + ')"/>' + sonne +
        '<path d="M0 210V120h30V96h24v30h30V84h40v40h24V70h30v50h30V100h36v28h22V92h40v40h34v78z" fill="' + mischF('#3a3d48', '#0e1018', klemm((m - 1100) / 120, 0, 1)) + '"/>' + fs +
        (lampen ? [40, 130, 220, 310].map(function (x) { return '<circle cx="' + x + '" cy="200" r="10" fill="#ffd699" opacity=".3"/><circle cx="' + x + '" cy="200" r="3.5" fill="#fff2d6"/>'; }).join('') : '') +
        '<rect y="210" width="360" height="30" fill="' + mischF('#4a4a4a', '#101114', klemm((m - 1100) / 120, 0, 1)) + '"/>' +
        (ph === 'gold' ? '<rect width="360" height="240" fill="#ff9a3c" opacity=".1"/>' : ''), klein ? 360 : 360, 240);
    }
    return reglerUebung(platz, api, {
      auftrag: 'Schieb die Uhr vom Nachmittag in die Nacht und <b>löse in der goldenen und in der blauen Stunde aus</b>.',
      regler: [{ id: 'm', label: 'Uhrzeit', min: 960, max: 1320, step: 5, wert: 1020, fmt: zeit }],
      extra: '<div class="zeitband" aria-hidden="true"><i class="g" style="left:' + f((1110 - 960) / 360 * 100) + '%;width:' + f(60 / 360 * 100) + '%"></i><i class="b" style="left:' + f((1185 - 960) / 360 * 100) + '%;width:' + f(50 / 360 * 100) + '%"></i></div><button type="button" class="knopf haupt" data-schuss style="min-height:52px">Hier auslösen</button><div class="kontakt"></div>',
      szene: function (w) { return stadt(w.m); },
      bewerte: function (w) {
        var g = schuesse.indexOf('gold') >= 0, b = schuesse.indexOf('blau') >= 0, ph = phase(w.m);
        var jetzt = { gold: 'Goldene Stunde: warmes, flaches Licht.', blau: 'Blaue Stunde: tiefblauer Himmel, Fensterlichter, Lampen an – Himmel und Stadt gleich hell.', nacht: 'Nacht: Der Himmel ist schwarz und die Lichter brennen aus.', tag: 'Normales Tageslicht.' }[ph];
        if (g && b) return { ok: true, art: 'gut', text: '<b>Beide Stunden im Kasten.</b> ' + jetzt };
        return { art: ph === 'gold' || ph === 'blau' ? 'gut' : '', text: jetzt + ' <span class="leise">Noch fehlt: ' + [g ? '' : 'goldene Stunde', b ? '' : 'blaue Stunde'].filter(Boolean).join(' und ') + '.</span>' };
      },
      okText: 'Goldene Stunde vor Sonnenuntergang, blaue Stunde kurz danach – nur jeweils etwa eine halbe bis ganze Stunde.',
      nachAufbau: function (h, w, zeichne, bewegt) {
        h.steuer.addEventListener('click', function (e) {
          if (!e.target.closest('[data-schuss]')) return;
          var ph = phase(w.m); schuesse.push(ph); bewegt();
          var k = $('.kontakt', h.steuer);
          k.insertAdjacentHTML('beforeend', '<figure><div style="outline:2px solid ' + (ph === 'gold' ? '#f2b25a' : ph === 'blau' ? '#86b6dc' : '#4a443d') + '">' + stadt(w.m, true) + '</div><figcaption>' + zeit(w.m) + '</figcaption></figure>');
          while (k.children.length > 6) k.removeChild(k.firstChild);
          zeichne();
        });
      }
    });
  };

  function lichtWinkelText(w) {
    var a = ((w % 360) + 360) % 360; // 0 rechts, 90 unten, 180 links, 270 oben
    if (a > 60 && a < 120) return { t: 'unten', ok: false, text: 'Licht von unten: unheimlich, wie eine Taschenlampe am Lagerfeuer. Selten gewollt.' };
    if (a >= 250 && a <= 290) return { t: 'oben', ok: false, text: 'Licht direkt von oben: dunkle Augenhöhlen, wie zur Mittagszeit.' };
    if ((a >= 200 && a < 250) || (a > 290 && a <= 340)) return { t: 'schräg oben', ok: true, text: '<b>Seitlich von oben, etwa 45°:</b> Die Formen werden plastisch, eine Wange liegt sanft im Schatten. Das klassische Porträtlicht.' };
    if (a > 340 || a <= 20 || (a >= 160 && a < 200)) return { t: 'seitlich', ok: false, text: 'Licht genau von der Seite: eine Gesichtshälfte hell, eine dunkel. Dramatisch – für manche Motive genau richtig.' };
    return { t: 'schräg unten', ok: false, text: 'Licht schräg von unten wirkt unnatürlich. Höher mit der Lampe.' };
  }
  U['lichtrichtung'] = function (platz, api) {
    return kette(platz, api, [
      { t: 'Lampe führen', f: function (box, a) {
        return ziehUebung(box, a, {
          auftrag: '<b>Zieh die Lampe</b> um Kugel und Gesicht herum. Schatten und Glanz wandern mit. Finde das plastischste Licht.',
          start: { l: { x: 330, y: 120 } }, grenzen: { l: [16, 16, 344, 224] },
          szene: function (pos) {
            var l = pos.l, wk = Math.atan2(l.y - 140, l.x - 110) * 180 / Math.PI, wg = Math.atan2(l.y - 120, l.x - 255) * 180 / Math.PI;
            return svg('<rect width="360" height="240" fill="#2a2724"/><rect y="186" width="360" height="54" fill="#3a342e"/>' + Z.kugel(uid('k'), 110, 140, 42, wk, 0.25) + Z.gesicht(uid('g'), 255, 120, 1.25, wg, 1) +
              '<g data-zieh="l" class="zieh"><circle cx="' + l.x + '" cy="' + l.y + '" r="26" fill="#ffd699" opacity=".25"/><circle cx="' + l.x + '" cy="' + l.y + '" r="13" fill="#fff6dc" stroke="#f2b25a" stroke-width="3"/>' + Z.griff(l.x, l.y, 30) + '</g>');
          },
          bewerte: function (pos) { var r = lichtWinkelText(Math.atan2(pos.l.y - 130, pos.l.x - 182) * 180 / Math.PI); return { ok: r.ok, art: r.ok ? 'gut' : '', text: r.text }; },
          okText: 'Licht von schräg oben seitlich formt Gesichter und Dinge am schönsten.'
        });
      } },
      { t: 'Richtung erkennen', f: function (box, a) {
        var OPT = ['Von links', 'Von rechts', 'Von oben', 'Von hinten'];
        function s(w, k, gesicht, warum) {
          return { frage: 'Woher kommt das Licht?', optionen: OPT.map(function (t, i) { return { t: t, ok: i === k, warum: warum }; }),
            szene: function () {
              var id = uid('q');
              if (k === 3) return svg('<rect width="360" height="240" fill="#f6dcb0"/><circle cx="180" cy="120" r="62" fill="#3a2a20"/><circle cx="180" cy="120" r="62" fill="none" stroke="#fff4dc" stroke-width="5" opacity=".9"/><ellipse cx="180" cy="196" rx="70" ry="10" fill="#000" opacity=".2"/>');
              return svg('<rect width="360" height="240" fill="#2a2724"/>' + (gesicht ? Z.gesicht(id, 180, 110, 2, w, 1) : Z.kugel(id, 180, 120, 62, w, 0.2)));
            } };
        }
        return wahlUebung(box, a, { auftrag: 'Fünf Bilder, fünf Lichtrichtungen. <b>Woher kommt das Licht?</b> Achte darauf, wo es am hellsten ist und wohin der Schatten fällt.', mindestens: 4, okText: 'Du liest Licht – die wichtigste Fähigkeit beim Fotografieren.',
          schritte: [s(180, 0, false, 'Hell links, Schatten rechts.'), s(-90, 2, false, 'Der hellste Punkt ist oben, der Schatten liegt darunter.'), s(-20, 1, true, 'Die rechte Gesichtshälfte ist hell.'), s(0, 3, false, 'Nur der Rand leuchtet, die Vorderseite ist dunkel: Gegenlicht.'), s(200, 0, true, 'Die linke Gesichtshälfte ist hell.')] });
      } }
    ]);
  };

  U['weiches-hartes-licht'] = function (platz, api) {
    return kette(platz, api, [
      { t: 'Licht formen', f: function (box, a) {
        var hart = false, weich = false;
        return reglerUebung(box, a, {
          auftrag: 'Ändere <b>Größe</b> und <b>Abstand</b> der Lampe. Erzeuge einmal hartes und einmal weiches Licht.',
          regler: [{ id: 'g', label: 'Lampengröße', min: 1, max: 10, wert: 2, fmt: function (v) { return v < 3 ? 'klein' : v < 7 ? 'mittel' : 'groß'; } }, { id: 'a', label: 'Abstand', min: 1, max: 10, wert: 7, fmt: function (v) { return v < 4 ? 'nah' : v < 7 ? 'mittel' : 'weit'; } }],
          szene: function (w) {
            var q = w.g / w.a, wv = klemm((q - 0.25) / 2.2, 0, 1); w._w = wv;
            if (wv < 0.12) hart = true; if (wv > 0.8) weich = true;
            var lx = 300 - (10 - w.a) * 14, ly = 40 + (10 - w.a) * 6, r = 4 + w.g * 4;
            return svg('<rect width="360" height="240" fill="#2a2724"/><rect y="176" width="360" height="64" fill="#4a3d32"/>' + Z.kugel(uid('w'), 150, 136, 40, Math.atan2(ly - 136, lx - 150) * 180 / Math.PI, wv) +
              '<circle cx="' + f(lx) + '" cy="' + f(ly) + '" r="' + f(r * 1.8) + '" fill="#ffd699" opacity=".18"/><rect x="' + f(lx - r) + '" y="' + f(ly - r) + '" width="' + f(r * 2) + '" height="' + f(r * 2) + '" rx="3" fill="#fff6dc"/>' +
              '<g transform="translate(20 20)"><rect width="120" height="22" rx="11" fill="rgba(0,0,0,.5)"/><rect x="3" y="3" width="' + f(114 * wv) + '" height="16" rx="8" fill="#ffd699"/></g>' + Z.text(80, 58, wv < 0.2 ? 'hart' : wv > 0.75 ? 'weich' : 'mittel', 13, '#ffd699'));
          },
          bewerte: function (w) {
            var t = w._w < 0.2 ? 'Hartes Licht: scharfe Schattenkante, starker Kontrast, Glanzpunkt klein.' : w._w > 0.75 ? 'Weiches Licht: Der Schatten läuft sanft aus, die Kugel wirkt rund und ruhig.' : 'Dazwischen – die Kante wird langsam weicher.';
            if (hart && weich) return { ok: true, art: 'gut', text: t + ' <b>Merke:</b> Groß und nah = weich, klein und weit = hart.' };
            return { art: '', text: t + ' <span class="leise">Noch erzeugen: ' + [hart ? '' : 'hartes', weich ? '' : 'weiches'].filter(Boolean).join(' und ') + ' Licht.</span>' };
          },
          okText: 'Die Sonne ist riesig, aber weit weg – deshalb ist ihr Licht hart. Wolken machen sie groß und weich.'
        });
      } },
      { t: 'Was passt?', f: function (box, a) {
        function s(frage, ok, warum, bild) { return { frage: frage, szene: function () { return svg('<rect width="360" height="240" fill="#1a1816"/>' + bild); }, optionen: [{ t: 'Weiches Licht', ok: ok === 0, warum: warum }, { t: 'Hartes Licht', ok: ok === 1, warum: warum }] }; }
        return wahlUebung(box, a, { auftrag: 'Welches Licht passt zum Motiv?', mindestens: 2,
          schritte: [s('Porträt, Haut soll schön aussehen', 0, 'Weiches Licht schmeichelt: Poren und Falten treten zurück.', '<rect width="360" height="240" fill="#4a3d32"/>' + Z.gesicht(uid('g'), 180, 110, 2, -30, 0.5)),
            s('Alte Mauer mit Struktur', 1, 'Hartes Streiflicht zeichnet jede Fuge und jeden Stein.', '<rect x="40" y="30" width="280" height="180" fill="#b28c6a"/>' + [0, 1, 2, 3, 4, 5].map(function (i) { return '<path d="M40 ' + (60 + i * 28) + 'h280" stroke="#6b4a30" stroke-width="3"/>'; }).join('')),
            s('Glänzende Tasse fürs Produktfoto', 0, 'Große, weiche Lichtflächen ergeben schöne, ruhige Reflexe statt harter Punkte.', '<path d="M140 90h80v80a20 20 0 0 1-20 20h-40a20 20 0 0 1-20-20z" fill="#e9e4dc"/><path d="M220 110q30 0 30 25t-30 25" stroke="#e9e4dc" stroke-width="10" fill="none"/>')] });
      } }
    ]);
  };

  function gegenSzene(mode, refl) {
    var id = uid('gl'), himmel, person, gesicht = '#1a120d', strahl = 1;
    if (mode === 0) { himmel = ['#f1ddc6', '#fff4e6']; person = '#3d3430'; gesicht = '#5a4a40'; strahl = 0.5; }
    else if (mode === 1) { himmel = ['#e86a3a', '#ffc46b']; person = '#120c0a'; gesicht = refl ? '#2a1d16' : '#120c0a'; }
    else { himmel = refl ? ['#f6c58b', '#fff1d6'] : ['#fffdf8', '#ffffff']; person = refl ? '#3c5a7a' : '#4f6f90'; gesicht = refl ? '#d9a27c' : '#c48a66'; strahl = refl ? 0.7 : 0.2; }
    return svg('<defs>' + Z.verlauf(id, himmel) + '</defs><rect width="360" height="240" fill="url(#' + id + ')"/>' + (strahl > 0.3 ? Z.sonne(250, 150, 22, '#fff6dc') : '') +
      '<path d="M0 190q180-14 360 0v50H0z" fill="' + (mode === 1 ? '#1a1210' : mode === 0 ? '#7b6a5a' : refl ? '#8a7258' : '#a99680') + '"/>' +
      '<path d="M120 240c2-50 24-70 60-70s58 20 60 70z" fill="' + person + '"/><rect x="170" y="140" width="20" height="34" fill="' + gesicht + '"/><ellipse cx="180" cy="118" rx="28" ry="34" fill="' + gesicht + '"/>' +
      '<path d="M152 114c-2-26 12-38 28-38s32 10 28 38c-4-12-12-20-28-20s-24 8-28 20z" fill="' + (mode === 2 ? '#3a2a20' : '#0d0807') + '"/>' +
      '<path d="M152 114c-2-26 12-38 28-38s32 10 28 38" fill="none" stroke="#ffe3b8" stroke-width="' + (mode === 1 ? 3 : 2) + '" opacity=".8"/>' +
      (refl ? '<g transform="translate(286 150) rotate(-14)"><rect x="-6" y="-56" width="12" height="112" rx="4" fill="#f3ede4"/></g>' : ''));
  }
  U['gegenlicht'] = function (platz, api) {
    var h = huelle(platz, 'Die Sonne steht hinter der Person. <b>Wähle die Messstelle</b> und schalte bei Bedarf einen Reflektor (weißes Papier) dazu. Der Schieber vergleicht mit der Automatik.');
    var w = { m: 0, r: 0 }, hatS = false, hatR = false;
    h.steuer.innerHTML = schalterHtml({ id: 'm', label: 'Messen auf', optionen: ['Automatik', 'Himmel', 'Gesicht'], wert: 0 }) + schalterHtml({ id: 'r', label: 'Reflektor', optionen: ['aus', 'an'], wert: 0 });
    function zeige() {
      h.szene.innerHTML = vergleichHtml(gegenSzene(0, false), gegenSzene(w.m, !!w.r), 'AUTOMATIK', 'DEINE WAHL');
      vergleichVerdrahten(h.szene, 0.35);
      var t;
      if (w.m === 0) t = { art: '', text: 'Die Automatik mittelt alles: Himmel blass, Person grau – weder Fisch noch Fleisch.' };
      else if (w.m === 1) { hatS = true; t = { art: 'gut', text: '<b>Silhouette:</b> Auf den Himmel gemessen, wird die Person zur schwarzen Form vor kräftigen Farben. Dafür braucht es eine klare Umrisslinie.' }; }
      else if (!w.r) t = { art: 'warn', text: 'Gesicht richtig belichtet – aber der Himmel brennt weiß aus. Schalte den Reflektor dazu.' };
      else { hatR = true; t = { art: 'gut', text: '<b>Aufgehellt:</b> Der Reflektor wirft Licht zurück ins Gesicht. Jetzt passen Gesicht und Himmel fast zusammen, und das Haar hat einen Lichtsaum.' }; }
      rueck(h.rueck, t.art, t.text + (hatS && hatR ? '' : ' <span class="leise">Probier beide Lösungen: Silhouette und aufgehellt.</span>'));
      if (hatS && hatR) erfolgZeigen(h, api, 'Gegenlicht ist kein Fehler – du entscheidest: Silhouette oder aufgehellt.');
    }
    h.steuer.addEventListener('click', function (e) {
      var b = e.target.closest('.chips[data-s] .chip'); if (!b) return;
      w[b.parentNode.dataset.s] = +b.dataset.i; $$('.chip', b.parentNode).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); zeige();
    });
    zeige();
    return {};
  };

  U['fensterlicht-portraet'] = function (platz, api) {
    var FEN = { x: 14, y: 80 };
    return ziehUebung(platz, api, {
      auftrag: 'Grundriss von oben: links das Fenster. <b>Verschieb Person und Kamera</b>, bis auf der Schattenwange das kleine Lichtdreieck erscheint (rechts die Vorschau).',
      start: { p: { x: 110, y: 80 }, k: { x: 40, y: 82 } }, grenzen: { p: [36, 24, 186, 216], k: [36, 24, 186, 216] },
      szene: function (pos) {
        var p = pos.p, k = pos.k, wl = Math.atan2(FEN.y - p.y, FEN.x - p.x), wk = Math.atan2(k.y - p.y, k.x - p.x);
        var d = Math.abs(((wl - wk) * 180 / Math.PI + 540) % 360 - 180), seite = Math.sin(wl - wk) > 0 ? 1 : -1, dist = Math.hypot(p.x - FEN.x, p.y - FEN.y);
        pos._d = d; pos._dist = dist;
        var gw = seite > 0 ? 180 + (d > 60 ? 0 : 25) : (d > 60 ? 0 : -25), st = klemm(d / 70, 0.15, 1), gid = uid('fp');
        var gesicht = d > 130 ? '<g opacity=".35">' + Z.gesicht(gid, 286, 110, 1.3, gw, 1) + '</g><path d="M253 104c0-30 15-40 33-40s33 10 33 40" fill="none" stroke="#ffe3b8" stroke-width="3"/>' : Z.gesicht(gid, 286, 110, 1.3, gw, st, { dreieck: d >= 30 && d <= 60 ? -seite : 0 });
        return svg('<rect width="360" height="240" fill="#1d1b19"/><rect x="8" y="8" width="190" height="224" rx="6" fill="#3a332c" stroke="#5a5249"/><rect x="4" y="44" width="10" height="72" fill="#9cc2dc"/>' +
          '<path d="M14 44 ' + f(p.x) + ' ' + f(p.y - 10) + 'M14 116 ' + f(p.x) + ' ' + f(p.y + 10) + '" stroke="#ffd699" stroke-width="1" opacity="' + f(klemm(1 - dist / 220, 0.2, 0.8)) + '"/>' +
          '<g data-zieh="p" class="zieh"><circle cx="' + p.x + '" cy="' + p.y + '" r="15" fill="#e3ac85"/><circle cx="' + p.x + '" cy="' + p.y + '" r="15" fill="none" stroke="#3c5a7a" stroke-width="5"/>' + Z.griff(p.x, p.y, 26) + '</g>' +
          '<g data-zieh="k" class="zieh"><g transform="translate(' + k.x + ' ' + k.y + ') rotate(' + f(wk * 180 / Math.PI + 180) + ')"><rect x="-12" y="-9" width="24" height="18" rx="3" fill="#86b6dc"/><path d="M-12-5-22-9v18l10-4" fill="#86b6dc"/></g>' + Z.griff(k.x, k.y, 26) + '</g>' +
          Z.text(103, 228, 'Person · Kamera', 10, '#8d8478') + '<rect x="208" y="8" width="144" height="224" rx="6" fill="#141210"/>' + gesicht +
          Z.text(280, 222, d < 25 ? 'frontal, flach' : d <= 60 ? 'Lichtdreieck' : d <= 110 ? 'Seitenlicht' : d <= 130 ? 'fast von hinten' : 'Gegenlicht', 12, d >= 30 && d <= 60 ? '#ffd699' : '#bdb3a5'));
      },
      bewerte: function (pos) {
        var d = pos._d, dist = pos._dist;
        if (d >= 30 && d <= 60 && dist <= 130) return { ok: true, art: 'gut', text: '<b>Lichtdreieck!</b> Das Fenster leuchtet schräg von vorn (etwa 45°): eine Wange hell, auf der anderen ein kleines Dreieck aus Licht.' };
        if (d >= 30 && d <= 60) return { art: 'warn', text: 'Richtung stimmt, aber die Person steht weit vom Fenster – das Licht wird schwach. Näher heran.' };
        if (d < 30) return { art: '', text: 'Das Fenster ist hinter der Kamera: Licht frontal, das Gesicht wirkt flach. Dreh das Ganze etwas.' };
        if (d <= 110) return { art: '', text: 'Seitenlicht: halbes Gesicht im Dunkeln. Kamera etwas weiter Richtung Fenster.' };
        return { art: 'warn', text: 'Gegenlicht: Das Gesicht liegt im Schatten. Kamera auf die Fensterseite bringen.' };
      },
      okText: 'Etwa 45° zum Fenster, nah dran – das beste Porträtlicht kostet nichts.'
    });
  };

  U['reflektor-alltag'] = function (platz, api) {
    var probiert = {};
    var M = [null, { n: 'Weißes Papier', c: '#ffffff', o: 0.3, t: 'Hellt die Schattenseite sanft und neutral auf – die sichere Wahl.' }, { n: 'Alufolie', c: '#f4f7fa', o: 0.48, t: 'Viel heller und etwas härter, zerknittert glitzert es. Gut auf Abstand.' },
      { n: 'Rettungsdecke (gold)', c: '#f2a540', o: 0.34, t: 'Hellt auf und wärmt – wie Abendsonne. Sparsam, sonst wirkt die Haut orange.' }, { n: 'Schwarzes Tuch', c: '#000000', o: 0.35, t: 'Schluckt Licht: Die Schattenseite wird dunkler, das Gesicht dramatischer. Nennt man negatives Aufhellen.' }];
    return reglerUebung(platz, api, {
      auftrag: 'Fensterlicht von links, die rechte Gesichtshälfte liegt im Schatten. <b>Probier alle vier Alltagsdinge</b> als Reflektor rechts neben dem Gesicht.',
      schalter: [{ id: 'm', label: 'Reflektor', optionen: ['Nichts', 'Papier', 'Alufolie', 'Gold', 'Schwarz'], wert: 0 }],
      szene: function (w) {
        var id = uid('rf'), m = M[w.m]; if (w.m) probiert[w.m] = 1;
        var farbeR = ['', '#f3ede4', '#d9dee3', '#e0a23a', '#151413'][w.m];
        return svg('<defs><clipPath id="' + id + 'c"><ellipse cx="180" cy="112" rx="50" ry="62"/><rect x="162" y="140" width="36" height="40"/></clipPath><linearGradient id="' + id + 'v" x1="0" x2="1"><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="' + id + 'm"><rect width="360" height="240" fill="url(#' + id + 'v)"/></mask></defs>' +
          '<rect width="360" height="240" fill="#2a2420"/><rect x="0" y="20" width="40" height="200" fill="#9cc2dc" opacity=".75"/>' + Z.gesicht(id + 'g', 180, 112, 2, 180, 1) +
          (m ? '<g clip-path="url(#' + id + 'c)" mask="url(#' + id + 'm)"><rect width="360" height="240" fill="' + m.c + '" opacity="' + m.o + '"/></g>' : '') +
          (m ? '<g transform="translate(300 120) rotate(-10)"><rect x="-10" y="-80" width="20" height="160" rx="3" fill="' + farbeR + '" stroke="#5a5249"/>' + (w.m === 2 ? '<path d="M-6-60l8 10-6 14 8 18-6 20 6 22" stroke="#fff" stroke-width="1.5" fill="none" opacity=".8"/>' : '') + '</g>' : ''));
      },
      bewerte: function (w) {
        var n = Object.keys(probiert).length;
        var t = w.m ? '<b>' + M[w.m].n + ':</b> ' + M[w.m].t : 'Ohne Reflektor: deutlicher Schatten auf der rechten Wange.';
        return { ok: n >= 4, art: n >= 4 ? 'gut' : '', text: t + (n < 4 ? ' <span class="leise">(' + n + ' von 4 ausprobiert)</span>' : '') };
      },
      okText: 'Für den Anfang reicht ein weißes Blatt Papier. Je näher am Gesicht, desto stärker die Wirkung.'
    });
  };
