
  // ================= Kapitel Motive =================
  U['genre-portraet'] = function (platz, api) {
    var S5 = [{ id: 'l', label: 'Licht', optionen: ['Mittagssonne', 'Weicher Schatten'] }, { id: 'o', label: 'Objektiv', optionen: ['0,5× nah', '2× Abstand'] }, { id: 'h', label: 'Höhe', optionen: ['von unten', 'Augenhöhe'] }, { id: 'g', label: 'Hintergrund', optionen: ['unruhig', 'ruhig'] }, { id: 'p', label: 'Haltung', optionen: ['steif frontal', 'locker gedreht'] }];
    return reglerUebung(platz, api, {
      auftrag: 'Fünf Stellschrauben für ein gutes Porträt. <b>Stell alle fünf richtig ein</b> – der Kreis oben rechts füllt sich.',
      schalter: S5.map(function (s) { return { id: s.id, label: s.label, optionen: s.optionen, wert: 0 }; }),
      szene: function (w) {
        var id = uid('po'), n = w.l + w.o + w.h + w.g + w.p, u = 2 * Math.PI * 16;
        var hg = w.g ? '<defs>' + Z.verlauf(id + 'h', ['#6a5a4a', '#3a3029']) + '</defs><rect width="360" height="240" fill="url(#' + id + 'h)"/>'
          : '<rect width="360" height="240" fill="#7a8a6a"/><path d="M20 0v240M70 30h60v90H70zM250 20l40 80M300 0v240M0 160h360" stroke="#e8553f" stroke-width="7"/><circle cx="120" cy="60" r="20" fill="#f2b25a"/><rect x="230" y="120" width="70" height="40" fill="#86b6dc"/>';
        var sx = w.o ? 1 : 0.86, sy = w.o ? 1 : 1.08, ty = w.h ? 0 : 18, rot = w.p ? -6 : 0;
        var gesicht = Z.gesicht(id + 'g', 0, 0, 1.9, w.l ? -40 : -88, w.l ? 0.45 : 1, { hemd: '#2f4a66' });
        return svg(hg + '<g transform="translate(180 ' + (120 + ty) + ') rotate(' + rot + ') scale(' + sx + ' ' + sy + ')">' + (w.p ? '' : '<rect x="-64" y="70" width="128" height="60" fill="#2f4a66"/>') + gesicht +
          (w.o ? '' : '<ellipse cx="0" cy="12" rx="10" ry="8" fill="#d9976e"/>') + (w.l ? '' : '<ellipse cx="-17" cy="-4" rx="9" ry="6" fill="#000" opacity=".35"/><ellipse cx="17" cy="-4" rx="9" ry="6" fill="#000" opacity=".35"/>') + '</g>' +
          (w.h ? '' : '<path d="M0 0h360" stroke="none"/>') +
          '<g transform="translate(324 36)"><circle r="16" fill="none" stroke="#3d3832" stroke-width="6"/><circle r="16" fill="none" stroke="#92cc9c" stroke-width="6" stroke-dasharray="' + f(u) + '" stroke-dashoffset="' + f(u * (1 - n / 5)) + '" transform="rotate(-90)"/>' + Z.text(0, 5, n + '/5', 11, '#fff') + '</g>');
      },
      bewerte: function (w) {
        var fehlt = [];
        if (!w.l) fehlt.push('Mittagssonne macht dunkle Augenhöhlen – such Schatten oder weiches Licht.');
        if (!w.o) fehlt.push('0,5× aus der Nähe verzerrt: große Nase, schmales Gesicht. Lieber 2× mit etwas Abstand.');
        if (!w.h) fehlt.push('Von unten wirkt das Kinn schwer. Kamera auf Augenhöhe.');
        if (!w.g) fehlt.push('Der bunte Hintergrund kämpft mit dem Gesicht. Einen Schritt zur Seite, ruhige Fläche suchen.');
        if (!w.p) fehlt.push('Frontal und steif wirkt wie ein Passfoto. Schultern leicht drehen, Gewicht auf ein Bein.');
        if (!fehlt.length) return { ok: true, art: 'gut', text: '<b>Alles sitzt.</b> Weiches Licht, natürliche Proportionen, Augenhöhe, ruhiger Hintergrund, lockere Haltung.' };
        return { art: fehlt.length < 3 ? 'warn' : '', text: fehlt[0] + (fehlt.length > 1 ? ' <span class="leise">(noch ' + fehlt.length + ' Stellschrauben)</span>' : '') };
      },
      okText: 'Ein gutes Porträt ist zu 90 % Vorbereitung: Licht, Abstand, Höhe, Hintergrund, Haltung.'
    });
  };

  U['genre-gruppenfoto'] = function (platz, api) {
    var H = [1.25, 1.05, 0.85, 1.35, 0.95], FARBE = ['#e8553f', '#86b6dc', '#f2b25a', '#92cc9c', '#b9a2e0'], HINTEN = 178, VORN = 210;
    var start = {}; [60, 120, 180, 240, 300].forEach(function (x, i) { start['p' + i] = { x: x, y: VORN }; });
    function analyse(pos) {
      var ids = Object.keys(pos).filter(function (k) { return k[0] === 'p'; }), verdeckt = {}, rand = {}, hinten = 0;
      ids.forEach(function (a) {
        var A = pos[a], sa = H[+a[1]] * (A.y === HINTEN ? 0.9 : 1); if (A.y === HINTEN) hinten++;
        if (A.x < 52 || A.x > 308) rand[a] = 1;
        var gesichtY = A.y - 14 * sa - 38 * sa;
        ids.forEach(function (b) {
          if (a === b) return; var Bp = pos[b], sb = H[+b[1]] * (Bp.y === HINTEN ? 0.9 : 1);
          var vorne = Bp.y > A.y || (Bp.y === A.y && false);
          if (vorne && Math.abs(Bp.x - A.x) < 12 * sb + 6 && (Bp.y - 14 * sb - 46 * sb) < gesichtY + 6) verdeckt[a] = 1;
          if (Bp.y === A.y && Math.abs(Bp.x - A.x) < 14) verdeckt[Math.min(+a[1], +b[1]) === +a[1] ? b : a] = 1;
        });
      });
      return { verdeckt: verdeckt, rand: rand, hinten: hinten };
    }
    return ziehUebung(platz, api, {
      auftrag: 'Fünf Personen, eine Kamera mit Weitwinkel. <b>Stell die Gruppe auf:</b> alle Gesichter frei, niemand am verzerrten Rand, Größere nach hinten in die Lücken.',
      start: start, grenzen: { p0: [30, 160, 330, 220], p1: [30, 160, 330, 220], p2: [30, 160, 330, 220], p3: [30, 160, 330, 220], p4: [30, 160, 330, 220] },
      einrasten: function (id, p) { return { x: p.x, y: p.y < 194 ? HINTEN : VORN }; },
      szene: function (pos) {
        var an = analyse(pos), id = uid('gr'), ids = Object.keys(start).sort(function (a, b) { return pos[a].y - pos[b].y; });
        return svg('<defs>' + Z.verlauf(id, ['#9fc6e2', '#e8efe0']) + '</defs><rect width="360" height="240" fill="url(#' + id + ')"/><rect y="150" width="360" height="90" fill="#7aa25c"/>' + Z.baum(40, 150, 1) + Z.baum(330, 148, 0.9) +
          '<rect x="0" y="0" width="46" height="240" fill="#e8553f" opacity=".12"/><rect x="314" y="0" width="46" height="240" fill="#e8553f" opacity=".12"/>' +
          ids.map(function (k) {
            var p = pos[k], i = +k[1], s = H[i] * (p.y === HINTEN ? 0.9 : 1), fy = p.y - 14 * s - 38 * s;
            return '<g data-zieh="' + k + '" class="zieh">' + Z.person(p.x, p.y - 14 * s, s, FARBE[i]) + (an.verdeckt[k] ? '<circle cx="' + p.x + '" cy="' + f(fy) + '" r="' + f(11 * s) + '" fill="none" stroke="#e8553f" stroke-width="3"/>' : '') +
              (an.rand[k] ? '<path d="M' + (p.x - 10) + ' ' + f(fy - 16 * s) + 'l20 0" stroke="#e8553f" stroke-width="3"/>' : '') + Z.griff(p.x, p.y - 30 * s, 24) + '</g>';
          }).join('') + Z.text(23, 232, 'Rand', 10, '#8a2a1a') + Z.text(337, 232, 'Rand', 10, '#8a2a1a'));
      },
      bewerte: function (pos) {
        var an = analyse(pos), v = Object.keys(an.verdeckt).length, r = Object.keys(an.rand).length;
        if (v) return { art: 'warn', text: v + (v > 1 ? ' Gesichter sind' : ' Gesicht ist') + ' verdeckt (roter Kreis). Versetzt stellen – hinten in die Lücken.' };
        if (r) return { art: 'warn', text: 'Am Rand verzerrt der Weitwinkel Gesichter (rote Zone). Rück die Gruppe zusammen.' };
        if (an.hinten < 2) return { art: '', text: 'Eine lange Reihe wird breit und klein. Stell mindestens zwei Größere nach hinten (nach oben ziehen).' };
        return { ok: true, art: 'gut', text: '<b>Schöne Gruppe.</b> Zwei Reihen, versetzt, alle Gesichter frei, niemand am Rand.' };
      },
      okText: 'Gruppenfoto: eng zusammen, versetzt, Mitte statt Rand – und Serienbild gegen geschlossene Augen.'
    });
  };

  U['genre-landschaft'] = function (platz, api) {
    return reglerUebung(platz, api, {
      auftrag: 'Bau dir eine Landschaft zusammen. <b>Was braucht das Bild</b>, damit es mehr ist als eine Urlaubspostkarte?',
      schalter: [{ id: 'v', label: 'Vordergrund', optionen: ['aus', 'Felsen'], wert: 0 }, { id: 'p', label: 'Größenmaß', optionen: ['aus', 'Wanderer'], wert: 0 }, { id: 'h', label: 'Himmel', optionen: ['blau', 'dramatisch', 'Nebel'], wert: 0 }, { id: 'o', label: 'Objektiv', optionen: ['0,5×', '1×', '3×'], wert: 1 }],
      szene: function (w) {
        var id = uid('la'), sk = [['#5f9fd8', '#cfe3f2'], ['#3b3f58', '#e98a52'], ['#c9ccc8', '#e9e9e4']][w.h], z = [0.8, 1, 1.6][w.o];
        return svg('<defs>' + Z.verlauf(id, sk) + '</defs><rect width="360" height="240" fill="url(#' + id + ')"/>' + (w.h === 1 ? Z.wolke(90, 60, 2, '#4a4560') + Z.wolke(260, 46, 1.8, '#5a4a60') + '<path d="M0 120h360" stroke="#ffb070" stroke-width="10" opacity=".35"/>' : '') +
          '<g transform="translate(180 150) scale(' + z + ') translate(-180 -150)">' + Z.berge(w.h === 2 ? '#a9b0b4' : '#6d7f96', w.h === 2 ? '#bfc4c4' : '#4a5a6e', 150) + '<path d="M0 170q180-26 360 0v70H0z" fill="#5f8a4c"/>' +
          (w.p ? Z.person(232, 166, 0.5, '#e8553f') : '') + '</g>' + (w.h === 2 ? '<rect y="120" width="360" height="70" fill="#fff" opacity=".35"/>' : '') +
          (w.v ? '<path d="M0 240V196q30-20 70-10 26-22 60 4 20 10 10 50z" fill="#4a443d"/><path d="M300 240q10-40 60-44v44z" fill="#3a3530"/>' : ''));
      },
      bewerte: function (w) {
        var fehlt = [];
        if (!w.v) fehlt.push('ein Vordergrund (Tiefe)');
        if (!w.p) fehlt.push('ein Größenmaß (wie groß sind die Berge?)');
        if (w.h === 0) fehlt.push('Himmel mit Stimmung statt leerem Blau');
        var obj = ['0,5× betont den Vordergrund und macht die Berge klein.', '1× ist der natürliche Blick.', '3× staucht die Ebenen – die Berge wirken riesig.'][w.o];
        if (!fehlt.length) return { ok: true, art: 'gut', text: '<b>Ein Bild mit Geschichte.</b> Vorne, Mitte, hinten, ein Mensch als Maßstab, Licht mit Stimmung. ' + obj };
        return { art: fehlt.length === 1 ? 'warn' : '', text: 'Es fehlt noch: ' + fehlt.join(', ') + '. ' + obj };
      },
      okText: 'Landschaft = Ebenen + Maßstab + Licht.'
    });
  };

  U['genre-strasse'] = function (platz, api) {
    var id = uid('st');
    function strasse(extra, mini) {
      return '<rect width="360" height="240" fill="#2a2724"/><path d="M0 0h120v200H0zM250 0h110v200H250z" fill="#3a3430"/>' + [0, 1, 2, 3].map(function (i) { return '<rect x="20" y="' + (20 + i * 44) + '" width="30" height="26" fill="#4a4038"/><rect x="290" y="' + (20 + i * 44) + '" width="30" height="26" fill="#4a4038"/>'; }).join('') +
        '<rect y="200" width="360" height="40" fill="#1f1c1a"/><path d="M196 0 230 0 250 240 186 240z" fill="#ffd699" opacity=".33"/>' + (extra || '');
    }
    function figur(gid) { return '<g id="' + gid + '"><g transform="translate(0 200)"><circle cy="-62" r="9" fill="#111"/><path d="M0-52v28M0-24-10 0M0-24 10 0M0-46l-10 18M0-46l10 18" stroke="#111" stroke-width="7" stroke-linecap="round" fill="none"/></g></g>'; }
    function x(t) { return -30 + t * 420; }
    return kette(platz, api, [
      { t: 'Auf den Moment warten', f: function (box, a) {
        return timingUebung(box, a, {
          auftrag: 'Deine Bühne: ein Lichtstreifen zwischen zwei Häusern. <b>Löse aus, wenn die Person genau im Licht steht.</b>',
          szene: svg(strasse(figur(id))), bewegt: id, dauer: 3600, mindestTreffer: 2,
          bahn: function (t) { return { x: x(t), y: 0 }; },
          treffer: function (t) { var p = x(t); return p > 202 && p < 236; },
          miniatur: function (t) { var p = x(t), im = p > 202 && p < 236; return '<svg viewBox="0 0 360 240">' + strasse('<g transform="translate(' + f(p) + ' 200)"><circle cy="-62" r="11" fill="' + (im ? '#f3ede4' : '#111') + '"/><path d="M0-52v28M0-24-10 0M0-24 10 0" stroke="' + (im ? '#f3ede4' : '#111') + '" stroke-width="9" stroke-linecap="round"/></g>') + '</svg>'; },
          gut: '<b>Im Licht!</b> Die Person leuchtet aus dem dunklen Rest heraus.',
          schlecht: function (t) { return x(t) < 202 ? 'Zu früh – sie ist noch im Schatten.' : 'Zu spät – sie hat das Licht schon verlassen.'; },
          start: 'Warte, bis die Person ins Licht läuft. Zwei Treffer brauchst du.', okText: 'Bühne suchen, warten, auslösen – so entstehen Straßenfotos.'
        });
      } },
      { t: 'Fair Play', f: function (box, a) {
        function bild() { return svg(strasse('<g transform="translate(212 200)"><circle cy="-62" r="9" fill="#f3ede4"/><path d="M0-52v28M0-24-10 0M0-24 10 0" stroke="#f3ede4" stroke-width="7" stroke-linecap="round"/></g>')); }
        return wahlUebung(box, a, {
          auftrag: 'Straßenfotografie lebt von Respekt. <b>Was ist fair?</b> (Allgemeiner Hinweis, keine Rechtsberatung.)', mindestens: 3,
          schritte: [
            { frage: 'Auf deinem Foto ist ein fremdes Gesicht groß und klar erkennbar. Du willst es online zeigen.', szene: bild, optionen: [{ t: 'Einfach posten – war ja öffentlich', warum: 'In Deutschland und vielen Ländern braucht die Veröffentlichung erkennbarer Personen meist eine Einwilligung. Es gibt Ausnahmen, im Zweifel fragen.' }, { t: 'Vorher fragen oder unkenntlich lassen', ok: true, warum: 'Genau. Fragen ist meist unkompliziert – und oft entsteht dabei sogar ein besseres Bild.' }] },
            { frage: 'Jemand bemerkt dich und schüttelt den Kopf.', szene: bild, optionen: [{ t: 'Bild zeigen und auf Wunsch löschen', ok: true, warum: 'Freundlich bleiben, Bild zeigen, löschen. Kein Foto ist einen Streit wert.' }, { t: 'Schnell weitergehen', warum: 'Das wirkt heimlich und schadet dem Ruf aller, die auf der Straße fotografieren.' }] },
            { frage: 'Kinder spielen auf dem Spielplatz im schönsten Licht.', szene: bild, optionen: [{ t: 'Nur mit Erlaubnis der Eltern – sonst nicht', ok: true, warum: 'Kinder sind besonders geschützt. Ohne Erlaubnis: Kamera runter.' }, { t: 'Aus der Ferne ist das okay', warum: 'Auch aus der Ferne: Kinder ohne Erlaubnis der Eltern nicht fotografieren.' }] }
          ], okText: 'Respekt gehört zur Straßenfotografie wie gutes Licht.'
        });
      } }
    ]);
  };

  function gericht(art, ansicht) {
    var sy = [1, 0.55, 0.14][ansicht], sh = [0, 0.6, 1][ansicht], c = '<rect width="360" height="240" fill="#3a2f26"/><rect y="' + (ansicht === 2 ? 150 : 0) + '" width="360" height="240" fill="#6b5442"/>';
    var cx = 180, cy = ansicht === 2 ? 150 : 120;
    if (art === 'pizza') {
      var bel = ''; var r = rnd(3); for (var i = 0; i < 14; i++) { var a = r() * 6.283, d = r() * 62; bel += '<ellipse cx="' + f(cx + Math.cos(a) * d) + '" cy="' + f(cy + Math.sin(a) * d * sy) + '" rx="9" ry="' + f(9 * sy + 0.5) + '" fill="' + (i % 3 ? '#b8322a' : '#4f7a3a') + '"/>'; }
      return svg(c + '<ellipse cx="' + cx + '" cy="' + (cy + 6 * sh) + '" rx="92" ry="' + f(92 * sy + 4) + '" fill="#b98a4a"/><ellipse cx="' + cx + '" cy="' + cy + '" rx="88" ry="' + f(88 * sy + 1) + '" fill="#d99a4a"/><ellipse cx="' + cx + '" cy="' + cy + '" rx="76" ry="' + f(76 * sy + 0.5) + '" fill="#e9c26a"/>' + bel);
    }
    if (art === 'burger') {
      var b = cy - 30 * sh, lagen = [['#c98a4a', 18], ['#4f7a3a', 6], ['#7a3a22', 16], ['#f2c14a', 5], ['#c98a4a', 14]], y = cy + 40 * sh, s = '';
      lagen.forEach(function (l) { s += '<rect x="' + (cx - 70) + '" y="' + f(y - l[1] * sh * 1.6) + '" width="140" height="' + f(l[1] * sh * 1.6 + 1) + '" rx="' + f(6 * sh) + '" fill="' + l[0] + '"/>'; y -= l[1] * sh * 1.6; });
      return svg(c + s + '<ellipse cx="' + cx + '" cy="' + f(y) + '" rx="72" ry="' + f(Math.max(4, 72 * sy * (ansicht === 2 ? 0.5 : 1))) + '" fill="#d9a05a"/>' + (ansicht === 0 ? '<g fill="#f3e2b8">' + [0, 1, 2, 3, 4, 5].map(function (i) { return '<ellipse cx="' + (cx - 30 + i * 12) + '" cy="' + (cy - 10 + (i % 2) * 14) + '" rx="3" ry="1.6"/>'; }).join('') + '</g>' : ''));
    }
    if (art === 'glas') {
      var top = cy - 70 * sh;
      return svg(c + (sh ? '<path d="M' + (cx - 40) + ' ' + f(top) + 'L' + (cx - 32) + ' ' + f(cy + 60 * sh) + 'h64L' + (cx + 40) + ' ' + f(top) + 'z" fill="#e98a3a" opacity=".85"/><path d="M' + (cx - 38) + ' ' + f(top + 20 * sh) + 'h76" stroke="#f6c58b" stroke-width="' + f(10 * sh) + '"/>' + [0, 1, 2, 3, 4].map(function (i) { return '<circle cx="' + (cx - 20 + i * 10) + '" cy="' + f(cy + 30 * sh - i * 8 * sh) + '" r="2.5" fill="#fff" opacity=".7"/>'; }).join('') : '') +
        '<ellipse cx="' + cx + '" cy="' + f(top) + '" rx="40" ry="' + f(40 * sy + 1) + '" fill="#f2a45a" stroke="#fff" stroke-width="2" opacity=".95"/><circle cx="' + (cx + 22) + '" cy="' + f(top - (ansicht ? 6 : 0)) + '" r="9" fill="#e8d14a"/>');
    }
    return svg(c + '<ellipse cx="' + cx + '" cy="' + f(cy + 30 * sh) + '" rx="84" ry="' + f(84 * sy + 10 * sh) + '" fill="#e9e4dc"/>' + (sh < 1 ? '<ellipse cx="' + cx + '" cy="' + cy + '" rx="70" ry="' + f(70 * sy) + '" fill="#d9772e"/><path d="M' + (cx - 40) + ' ' + cy + 'q40 ' + f(-30 * sy) + ' 80 0" stroke="#f3ede4" stroke-width="5" fill="none"/><circle cx="' + (cx + 10) + '" cy="' + f(cy + 10 * sy) + '" r="6" fill="#4f7a3a"/><circle cx="' + (cx - 20) + '" cy="' + f(cy - 8 * sy) + '" r="5" fill="#4f7a3a"/>' : '<path d="M' + (cx - 84) + ' ' + cy + 'q84 90 168 0z" fill="#e9e4dc"/>'));
  }
  U['genre-essen'] = function (platz, api) {
    var OPT = ['Von oben', 'Schräg (45°)', 'Auf Augenhöhe'];
    function s(art, name, ok, warum) { return { frage: name + ': Welcher Blickwinkel?', szene: function (v) { return gericht(art, v == null ? 1 : v); }, optionen: OPT.map(function (t, i) { return { t: t, v: i, ok: ok.indexOf(i) >= 0, warum: warum }; }) }; }
    return wahlUebung(platz, api, {
      auftrag: 'Jedes Gericht hat seine Schokoladenseite. <b>Wähle den Blickwinkel</b> – das Bild zeigt sofort, wie es aussieht. Licht dazu am besten seitlich vom Fenster.', mindestens: 3,
      schritte: [s('pizza', 'Pizza', [0], 'Flache Gerichte sehen von oben am besten aus: Belag und Form sind gut zu sehen.'), s('burger', 'Burger', [2], 'Hohe Gerichte zeigen ihre Schichten auf Augenhöhe. Von oben sieht man nur das Brötchen.'),
        s('glas', 'Getränk im Glas', [2, 1], 'Bei Gläsern zählen Farbe, Schichten und Perlen – also von der Seite oder leicht schräg.'), s('suppe', 'Suppe in der Schale', [0, 1], 'In tiefen Schalen sieht man den Inhalt nur von oben oder schräg. Von der Seite nur Porzellan.')],
      okText: 'Flach von oben, hoch von der Seite, dazwischen 45°.'
    });
  };

  U['genre-produkt'] = function (platz, api) {
    return reglerUebung(platz, api, {
      auftrag: 'Baukasten für ein Produktfoto einer Tasse. <b>Wähle Hintergrund, Licht und Objektiv</b>, bis alles abgehakt ist.',
      schalter: [{ id: 'g', label: 'Hintergrund', optionen: ['Teppich', 'Wand mit Kante', 'Hohlkehle'], wert: 0 }, { id: 'l', label: 'Licht', optionen: ['Blitz', 'Fenster', 'Fenster + Aufheller'], wert: 0 }, { id: 'o', label: 'Objektiv', optionen: ['0,5× nah', '2× Abstand'], wert: 0 }],
      szene: function (w) {
        var id = uid('pr'), hg;
        if (w.g === 0) { hg = '<rect width="360" height="240" fill="#7a3a2a"/>'; var r = rnd(8); for (var i = 0; i < 40; i++) hg += '<circle cx="' + f(r() * 360) + '" cy="' + f(r() * 240) + '" r="' + f(4 + r() * 8) + '" fill="' + (i % 2 ? '#c98a4a' : '#3a2a5a') + '" opacity=".7"/>'; }
        else if (w.g === 1) hg = '<rect width="360" height="170" fill="#d9d2c6"/><rect y="170" width="360" height="70" fill="#a8937a"/><path d="M0 170h360" stroke="#6b5a48" stroke-width="2"/>';
        else hg = '<defs><radialGradient id="' + id + 'h" cx=".5" cy=".75" r=".8"><stop offset="0" stop-color="#f6f2ea"/><stop offset="1" stop-color="#bfb6a8"/></radialGradient></defs><rect width="360" height="240" fill="url(#' + id + 'h)"/>';
        var hx = w.o ? 1 : 1.18, oy = w.o ? 1 : 1.35;
        var schatten = w.l === 0 ? '<ellipse cx="214" cy="196" rx="50" ry="10" fill="#000" opacity=".55"/><path d="M220 90h40v100h-40z" fill="#000" opacity=".35"/>' : '<ellipse cx="' + (w.l === 2 ? 186 : 196) + '" cy="196" rx="70" ry="12" fill="#000" opacity="' + (w.l === 2 ? 0.18 : 0.3) + '"/>';
        return svg(hg + '<defs><linearGradient id="' + id + 'k" x1="0" x2="1"><stop offset="0" stop-color="' + (w.l === 0 ? '#ffffff' : '#fbf8f2') + '"/><stop offset=".55" stop-color="' + (w.l === 0 ? '#ece8e0' : '#e6dfd3') + '"/><stop offset="1" stop-color="' + (w.l === 0 ? '#e0dbd2' : w.l === 2 ? '#cfc6b8' : '#8a8274') + '"/></linearGradient></defs>' + schatten +
          '<g transform="translate(180 196) scale(' + hx + ' 1) translate(-180 -196)"><path d="M136 ' + (196 - 100) + 'h88v86a14 14 0 0 1-14 14h-60a14 14 0 0 1-14-14z" fill="url(#' + id + 'k)"/><path d="M224 120q34 0 34 26t-34 26" stroke="url(#' + id + 'k)" stroke-width="12" fill="none"/>' +
          '<ellipse cx="180" cy="' + (196 - 100) + '" rx="44" ry="' + f(9 * oy) + '" fill="#c9bfae"/><ellipse cx="180" cy="' + (196 - 98) + '" rx="38" ry="' + f(6.5 * oy) + '" fill="#5a3826"/>' +
          (w.l === 0 ? '<ellipse cx="170" cy="140" rx="8" ry="16" fill="#fff"/>' : '<rect x="146" y="104" width="10" height="70" rx="5" fill="#fff" opacity=".55"/>') + '</g>' +
          '<g transform="translate(12 12)"><rect width="132" height="70" rx="8" fill="rgba(0,0,0,.55)"/>' + [['Ruhiger Hintergrund', w.g === 2], ['Weiches Licht + Aufheller', w.l === 2], ['Keine Verzerrung', w.o === 1]].map(function (x, i) {
            return '<g transform="translate(10 ' + (16 + i * 20) + ')"><rect x="0" y="-9" width="12" height="12" rx="3" fill="' + (x[1] ? '#92cc9c' : 'none') + '" stroke="#92cc9c" stroke-width="1.5"/>' + Z.text(18, 1, x[0], 10, '#f3ede4', 'start') + '</g>'; }).join('') + '</g>');
      },
      bewerte: function (w) {
        if (w.g !== 2) return { art: '', text: w.g === 0 ? 'Der Teppich stiehlt der Tasse die Show.' : 'Die Kante zwischen Tisch und Wand zerschneidet das Bild. Ein gebogener Karton (Hohlkehle) verbirgt sie.' };
        if (w.l !== 2) return { art: 'warn', text: w.l === 0 ? 'Der Blitz macht harte Glanzpunkte und einen schwarzen Schatten.' : 'Fensterlicht ist schön weich, aber die Schattenseite säuft ab. Ein weißer Karton gegenüber hilft.' };
        if (w.o !== 1) return { art: 'warn', text: 'Aus der Nähe mit 0,5× wird die Tasse verzerrt. Etwas zurück und 2× nehmen.' };
        return { ok: true, art: 'gut', text: '<b>Wie im Katalog.</b> Nahtloser Hintergrund, weiches Licht mit Aufheller, unverzerrte Form.' };
      },
      okText: 'Ein Karton, ein Fenster, ein weißes Blatt – mehr braucht ein gutes Produktfoto nicht.'
    });
  };

  U['genre-nacht'] = function (platz, api) {
    return reglerUebung(platz, api, {
      auftrag: 'Nachtstraße mit Autos. <b>Schalte zwischen kurzer und langer Belichtung</b> und stell die Helligkeit so ein, dass die Lichter nicht ausbrennen.',
      schalter: [{ id: 'b', label: 'Belichtung', optionen: ['kurz (1/60 s)', 'lang (2 s, Stativ)'], wert: 0 }],
      regler: [{ id: 'e', label: 'Helligkeit', min: -2, max: 2, step: 0.1, wert: 1.2, fmt: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1).replace('.', ','); } }],
      szene: function (w) {
        var id = uid('nt'), ev = w.e, aus = ev > 0.6, ds = klemm(0.4 + ev * 0.2, 0.1, 1);
        var spuren = '<g filter="url(#' + id + 'b)"><path d="M-10 196C120 190 240 186 370 192" stroke="#fff4dc" stroke-width="' + f(5 + ev * 2) + '" fill="none" opacity=".95"/><path d="M-10 212C120 206 240 204 370 208" stroke="#ff4a3a" stroke-width="' + f(5 + ev * 2) + '" fill="none" opacity=".9"/></g>';
        var autos = [70, 230].map(function (x, i) { return '<g transform="translate(' + x + ' ' + (198 + i * 10) + ')"><rect x="-34" y="-14" width="68" height="18" rx="6" fill="#2b3a52"/><rect x="-22" y="-26" width="40" height="14" rx="5" fill="#2b3a52"/><circle cx="' + (i ? -32 : 32) + '" cy="-6" r="4" fill="' + (i ? '#ff4a3a' : '#fff4dc') + '"/></g>'; }).join('');
        return svg('<defs><filter id="' + id + 'b"><feGaussianBlur stdDeviation="' + (aus ? 3 : 1) + '"/></filter></defs>' + nachtSzene(id, 0, false) + '<rect width="360" height="240" fill="#000" opacity="' + f(klemm(-ev * 0.25, 0, 0.5)) + '"/><rect width="360" height="240" fill="#8aa0c8" opacity="' + f(klemm(ev * 0.12, 0, 0.3)) + '"/>' +
          (w.b ? spuren : autos) + (aus ? '<g opacity="' + f(klemm((ev - 0.6) * 0.8, 0, 0.8)) + '">' + [60, 170, 290].map(function (x) { return '<circle cx="' + x + '" cy="118" r="26" fill="#fff"/>'; }).join('') + '</g>' : ''));
      },
      bewerte: function (w) {
        if (w.e > 0.6) return { art: 'schlecht', text: 'Zu hell: Lampen und Lichter werden zu weißen Flecken ohne Zeichnung. Dunkler stellen.' };
        if (w.e < -1.2) return { art: 'warn', text: 'Jetzt ist alles zu dunkel. Etwas heller.' };
        if (!w.b) return { art: 'warn', text: 'Kurz belichtet: Autos scharf, Lichter als Punkte. Schalte auf lange Belichtung für Lichtspuren.' };
        return { ok: true, art: 'gut', text: '<b>Lichtspuren!</b> Lange Belichtung vom Stativ, Helligkeit leicht zurückgenommen – die Lichter behalten ihre Farbe.' };
      },
      okText: 'Nachts gilt: lieber etwas dunkler belichten. Lichter, die einmal weiß sind, bleiben weiß.'
    });
  };

  U['genre-bewegung'] = function (platz, api) {
    var ZEIT = ['1/2000 s', '1/500 s', '1/125 s', '1/30 s', '1/8 s', '1/2 s', '1 s'], seide = false, mit = false;
    return reglerUebung(platz, api, {
      auftrag: 'Wasserfall und Radfahrer. <b>Ändere die Belichtungszeit</b> und probier das <b>Mitziehen</b>: einmal seidiges Wasser, einmal scharfer Radfahrer vor verwischtem Hintergrund.',
      regler: [{ id: 'z', label: 'Belichtungszeit', min: 0, max: 6, step: 1, wert: 1, fmt: function (v) { return ZEIT[v]; } }],
      schalter: [{ id: 'm', label: 'Mitziehen', optionen: ['aus', 'an'], wert: 0 }],
      szene: function (w) {
        var id = uid('bw'), z = w.z, bw = w.m ? 0 : [0, 0, 1, 4, 9, 14, 18][z], hgw = w.m ? [0, 1, 3, 7, 12, 16, 20][z] : 0, wasser = '';
        if (z <= 1) { var r = rnd(6); for (var i = 0; i < 60; i++) wasser += '<circle cx="' + f(40 + r() * 70) + '" cy="' + f(30 + r() * 180) + '" r="' + f(1 + r() * 2) + '" fill="#e9f4fb"/>'; }
        else if (z <= 3) { var r2 = rnd(6); for (var j = 0; j < 40; j++) { var y = 30 + r2() * 170; wasser += '<path d="M' + f(40 + r2() * 70) + ' ' + f(y) + 'v' + (z * 8) + '" stroke="#e9f4fb" stroke-width="2" opacity=".8"/>'; } }
        else wasser = '<rect x="40" y="30" width="70" height="190" fill="url(#' + id + 'w)" opacity="' + f(0.5 + z * 0.08) + '"/>';
        if (!w.m && z >= 5) seide = true; if (w.m && z >= 2 && z <= 4) mit = true;
        return svg('<defs>' + Z.verlauf(id + 'w', ['#ffffff', '#cfe6f4', '#ffffff']) + '<filter id="' + id + 'r" x="-30%" width="160%"><feGaussianBlur stdDeviation="' + bw + ' 0"/></filter><filter id="' + id + 'h" x="-10%" width="120%"><feGaussianBlur stdDeviation="' + hgw + ' 0"/></filter></defs>' +
          '<g filter="url(#' + id + 'h)"><rect width="360" height="240" fill="#4a5a44"/><path d="M0 0h40v240H0zM110 0h40v240h-40z" fill="#5a5249"/><rect x="40" y="30" width="70" height="190" fill="#5f8fae"/>' + wasser + '<path d="M150 0v240M200 0v240M260 0v240M320 0v240" stroke="#3a4a34" stroke-width="10"/><rect y="200" width="360" height="40" fill="#5a5249"/></g>' +
          '<g filter="url(#' + id + 'r)"><g transform="translate(250 196)"><circle cx="-26" cy="-8" r="16" fill="none" stroke="#1d1b19" stroke-width="4"/><circle cx="26" cy="-8" r="16" fill="none" stroke="#1d1b19" stroke-width="4"/><path d="M-26-8 0-30 26-8M0-30-6-50M-10-50h12" stroke="#1d1b19" stroke-width="4" fill="none"/><circle cx="-2" cy="-66" r="8" fill="#e8553f"/><path d="M-4-58 0-34" stroke="#e8553f" stroke-width="8"/></g></g>');
      },
      bewerte: function (w) {
        var t = '';
        if (w.m) t = w.z >= 2 && w.z <= 4 ? '<b>Mitgezogen:</b> Der Radfahrer bleibt scharf, der Hintergrund verwischt zu Streifen – pures Tempo.' : w.z < 2 ? 'Zu kurz für das Mitziehen – der Hintergrund bleibt scharf.' : 'Zu lang – selbst beim Mitziehen verwackelt alles.';
        else t = w.z <= 1 ? 'Eingefroren: Jeder Tropfen und das Rad stehen still.' : w.z >= 5 ? '<b>Seidiges Wasser</b> – dafür verwischt der Radfahrer. Das braucht ein Stativ.' : 'Leichtes Verwischen: Bewegung wird sichtbar.';
        if (seide && mit) return { ok: true, art: 'gut', text: t };
        return { art: '', text: t + ' <span class="leise">Noch zu probieren: ' + [seide ? '' : 'seidiges Wasser (lange Zeit)', mit ? '' : 'Mitziehen (1/125 bis 1/8 s)'].filter(Boolean).join(' und ') + '.</span>' };
      },
      okText: 'Kurze Zeit friert ein, lange Zeit lässt fließen. Am Handy hilft dafür der Langzeit-Modus oder Live-Foto-Effekt.'
    });
  };

  U['genre-haustiere'] = function (platz, api) {
    var id = uid('ht'), q = 0.12, LOCK = [['Ohne', 0.1], ['Spielzeug', 0.22], ['Geräusch', 0.3], ['Leckerli', 0.4]];
    function winkel(t) { var s = Math.sin(2 * Math.PI * t); return 38 * Math.sign(s) * Math.max(0, Math.abs(s) - q) / (1 - q); }
    function kopf(gid, w) { return '<g transform="translate(232 112)"><g' + (gid ? ' id="' + gid + '"' : ' transform="rotate(' + f(w || 0) + ')"') + '><ellipse cx="0" cy="0" rx="38" ry="34" fill="#c9965c"/><path d="M-30-20q-22 10-14 40l12-8zM30-20q22 10 14 40l-12-8z" fill="#7a5530"/><ellipse cx="0" cy="16" rx="18" ry="13" fill="#e5c392"/><ellipse cx="0" cy="8" rx="7" ry="5" fill="#2b1d16"/>' +
      '<g' + (gid ? ' id="' + gid + 'a"' : '') + '><circle cx="-14" cy="-6" r="6" fill="#2b1d16"/><circle cx="14" cy="-6" r="6" fill="#2b1d16"/><circle cx="-12" cy="-8" r="2" fill="#fff"/><circle cx="16" cy="-8" r="2" fill="#fff"/></g></g></g>'; }
    function szene(gid, w) { return '<rect width="360" height="240" fill="#6b5a48"/><rect y="170" width="360" height="70" fill="#8a7258"/><ellipse cx="200" cy="176" rx="70" ry="30" fill="#b9874f"/>' + kopf(gid, w); }
    return timingUebung(platz, api, {
      auftrag: 'Der Hund schaut überall hin, nur nicht in die Kamera. <b>Wähle einen Lockreiz</b> und löse aus, wenn er dich ansieht. Drei Treffer.',
      szene: svg(szene(id)), bewegt: id, dauer: 2600, mindestTreffer: 3,
      vorKnopf: '<div class="chips" data-lock style="width:100%;justify-content:center">' + LOCK.map(function (l, i) { return '<button type="button" class="chip" data-i="' + i + '" aria-pressed="' + (i === 0) + '">' + l[0] + '</button>'; }).join('') + '</div>',
      bahn: function (t) { return { x: 0, y: 0, r: winkel(t) }; },
      jeBild: function (h, t) { var a = $('#' + id + 'a', h.szene); if (a) a.setAttribute('transform', 'translate(' + f(winkel(t) * 0.3) + ' 0)'); },
      treffer: function (t) { return Math.abs(winkel(t)) < 0.5; },
      miniatur: function (t) { return '<svg viewBox="0 0 360 240">' + szene(null, winkel(t)) + '</svg>'; },
      gut: '<b>Blickkontakt!</b> Die Augen schauen direkt in die Kamera.',
      schlecht: function () { return 'Er schaut weg. Mit einem Lockreiz direkt über dem Objektiv bleibt sein Blick länger bei dir.'; },
      serieText: function (n) { return n + ' Treffer.'; },
      klick: function (e, h) { var c = e.target.closest('[data-lock] .chip'); if (!c) return; q = LOCK[+c.dataset.i][1]; $$('[data-lock] .chip', h.steuer).forEach(function (x) { x.setAttribute('aria-pressed', x === c); }); rueck(h.rueck, '', LOCK[+c.dataset.i][0] === 'Ohne' ? 'Ohne Lockreiz ist der Blick nur kurz bei dir.' : LOCK[+c.dataset.i][0] + ' direkt über dem Handy: Der Blick bleibt länger.'); },
      okText: 'Auf Augenhöhe des Tiers, Lockreiz über dem Objektiv, Serienbild – so klappt es.'
    });
  };
