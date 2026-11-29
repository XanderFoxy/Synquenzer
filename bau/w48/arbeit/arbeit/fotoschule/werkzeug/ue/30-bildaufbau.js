
  // ================= Kapitel Bildaufbau =================
  var DRITTEL = [[120, 80], [240, 80], [120, 160], [240, 160]];
  U['drittelregel'] = function (platz, api) {
    return ziehUebung(platz, api, {
      auftrag: '<b>Zieh den Leuchtturm</b> auf einen Schnittpunkt des Rasters und <b>den Horizont</b> (Griff rechts) auf eine der Linien.',
      start: { t: { x: 180, y: 120 }, hz: { x: 336, y: 120 } },
      grenzen: { t: [40, 50, 320, 200], hz: [336, 40, 336, 200] },
      einrasten: function (id, p) {
        if (id === 't') { for (var i = 0; i < 4; i++) if (Math.hypot(p.x - DRITTEL[i][0], p.y - DRITTEL[i][1]) < 24) return { x: DRITTEL[i][0], y: DRITTEL[i][1] }; }
        if (id === 'hz') { if (Math.abs(p.y - 80) < 12) return { x: p.x, y: 80 }; if (Math.abs(p.y - 160) < 12) return { x: p.x, y: 160 }; }
        return p;
      },
      szene: function (pos) {
        var id = uid('d'), hy = pos.hz.y, t = pos.t;
        return svg('<defs>' + Z.verlauf(id, ['#f6c28b', '#f4a26b', '#c76b5a']) + Z.verlauf(id + 'm', ['#2f5f7d', '#173246']) + '</defs><rect width="360" height="' + hy + '" fill="url(#' + id + ')"/>' + Z.sonne(70, hy - 22, 12, '#fff0c8') +
          '<rect y="' + hy + '" width="360" height="' + (240 - hy) + '" fill="url(#' + id + 'm)"/><path d="M0 ' + hy + 'h360" stroke="#ffe2b8" stroke-width="1.4"/>' +
          '<g data-zieh="t" class="zieh"><path d="M' + (t.x - 30) + ' ' + (t.y + 36) + 'q30-14 60 0z" fill="#3a3530"/>' + Z.leuchtturm(t.x, t.y + 34, 0.95) + Z.griff(t.x, t.y, 34) + '</g>' +
          Z.raster(0.75) + DRITTEL.map(function (d) { var an = d[0] === t.x && d[1] === t.y; return '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="' + (an ? 9 : 5) + '" fill="' + (an ? '#ffd699' : 'none') + '" stroke="#ffd699" stroke-width="2" opacity="' + (an ? 1 : 0.7) + '"/>'; }).join('') +
          '<g data-zieh="hz" class="zieh"><rect x="' + (pos.hz.x - 18) + '" y="' + (hy - 15) + '" width="36" height="30" rx="10" fill="#ffd699"/><path d="M' + (pos.hz.x) + ' ' + (hy - 9) + 'v18M' + (pos.hz.x - 5) + ' ' + (hy - 5) + 'l5-5 5 5M' + (pos.hz.x - 5) + ' ' + (hy + 5) + 'l5 5 5-5" stroke="#2a1a05" stroke-width="2" fill="none" stroke-linecap="round"/>' + Z.griff(pos.hz.x, hy, 26) + '</g>');
      },
      bewerte: function (pos) {
        var auf = DRITTEL.some(function (d) { return d[0] === pos.t.x && d[1] === pos.t.y; }), hz = pos.hz.y === 80 || pos.hz.y === 160;
        if (auf && hz) return { ok: true, art: 'gut', text: '<b>Spannung pur.</b> Motiv auf dem Schnittpunkt, Horizont auf der Drittellinie – ' + (pos.hz.y === 80 ? 'viel Meer, der Vordergrund zählt.' : 'viel Himmel, der Sonnenuntergang zählt.') };
        if (auf) return { art: 'warn', text: 'Leuchtturm sitzt. Jetzt den Horizont (gelber Griff rechts) auf eine Linie ziehen – nicht in die Mitte.' };
        if (hz) return { art: 'warn', text: 'Horizont sitzt. Jetzt den Leuchtturm auf einen der vier Punkte ziehen.' };
        return { art: '', text: 'In der Mitte wirkt alles ruhig, aber langweilig. Die vier Schnittpunkte sind die starken Stellen.' };
      },
      okText: 'Drittelregel sitzt – in der Kamera-App hilft das eingeblendete Raster.'
    });
  };

  function spirale() {
    var x = 0, y = 0, w = 360, hh = 360 / 1.618, d = 'M0 ' + f(hh), r;
    for (var i = 0; i < 9; i++) {
      var k = i % 4;
      if (k === 0) { r = hh; d += 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x + r) + ' ' + f(y); x += r; w -= r; }
      else if (k === 1) { r = w; d += 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x + w) + ' ' + f(y + r); y += r; hh -= r; }
      else if (k === 2) { r = hh; d += 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x + w - r) + ' ' + f(y + hh); w -= r; }
      else { r = w; d += 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x) + ' ' + f(y + hh - r); hh -= r; }
    }
    return '<path d="' + d + '" fill="none" stroke="#ffd699" stroke-width="2" transform="scale(1 ' + f(240 / (360 / 1.618)) + ')" vector-effect="non-scaling-stroke"/>';
  }
  var GOLD = [[137.5, 91.7], [222.5, 91.7], [137.5, 148.3], [222.5, 148.3]];
  U['goldener-schnitt'] = function (platz, api) {
    var ov = 2, gesehen = { 2: 1 };
    var linien = {
      0: '<path d="M180 0v240M0 120h360" stroke="#fff" stroke-width="1.4"/>',
      1: '<path d="M120 0v240M240 0v240M0 80h360M0 160h360" stroke="#fff" stroke-width="1.4"/>',
      2: '<path d="M137.5 0v240M222.5 0v240M0 91.7h360M0 148.3h360" stroke="#ffd699" stroke-width="1.6"/>',
      3: spirale()
    };
    return ziehUebung(platz, api, {
      auftrag: 'Schalte die Hilfslinien um und <b>zieh das Segelboot</b> auf einen Punkt des goldenen Schnitts.',
      start: { b: { x: 180, y: 120 } }, grenzen: { b: [30, 40, 330, 210] },
      extra: '<div class="chips" data-ov>' + ['Mitte', 'Drittel', 'Goldener Schnitt', 'Spirale'].map(function (t, i) { return '<button type="button" class="chip" data-i="' + i + '" aria-pressed="' + (i === ov) + '">' + t + '</button>'; }).join('') + '</div>',
      einrasten: function (id, p) {
        var alle = GOLD.concat(DRITTEL, [[180, 120]]);
        for (var i = 0; i < alle.length; i++) if (Math.hypot(p.x - alle[i][0], p.y - alle[i][1]) < 9) return { x: alle[i][0], y: alle[i][1] };
        return p;
      },
      szene: function (pos) {
        var id = uid('g'), b = pos.b;
        return svg('<defs>' + Z.verlauf(id, ['#9cc8e6', '#e9eef0']) + Z.verlauf(id + 'w', ['#3f7f9f', '#1f4a63']) + '</defs><rect width="360" height="150" fill="url(#' + id + ')"/><rect y="150" width="360" height="90" fill="url(#' + id + 'w)"/>' +
          Z.wolke(60, 40, 0.8) + Z.wolke(300, 60, 0.6) + '<path d="M0 150h360" stroke="#d6e6ef"/>' +
          '<g data-zieh="b" class="zieh">' + Z.boot(b.x, b.y + 14, 1.15) + '<path d="M' + (b.x - 30) + ' ' + (b.y + 26) + 'q30 6 60 0" stroke="#d6e6ef" fill="none" opacity=".6"/>' + Z.griff(b.x, b.y, 32) + '</g>' +
          '<g pointer-events="none">' + [0, 1, 2, 3].map(function (i) { return '<g style="transition:opacity .45s" opacity="' + (i === ov ? 0.85 : 0) + '">' + linien[i] + '</g>'; }).join('') + '</g>');
      },
      bewerte: function (pos) {
        var p = pos.b, auf = function (l) { return l.some(function (d) { return Math.abs(d[0] - p.x) < 0.5 && Math.abs(d[1] - p.y) < 0.5; }); };
        if (auf(GOLD)) return { ok: Object.keys(gesehen).length >= 2, art: 'gut', text: '<b>Goldener Schnitt.</b> Etwa 62 : 38 – etwas näher an der Mitte als die Drittel.' + (Object.keys(gesehen).length < 2 ? ' Schau dir zum Vergleich noch die Drittel oder die Spirale an.' : '') };
        if (auf(DRITTEL)) return { art: 'warn', text: 'Das ist ein Drittel-Punkt. Fast gleich stark – der goldene Schnitt liegt ein kleines Stück weiter innen.' };
        if (Math.hypot(p.x - 180, p.y - 120) < 1) return { art: '', text: 'Genau in der Mitte: ruhig, aber statisch.' };
        return { art: '', text: 'Frei platziert. Schalte die Hilfslinien um und such die Kreuzungspunkte.' };
      },
      okText: 'Drittel oder goldener Schnitt: Beide sind Hilfen, keine Gesetze. Hauptsache, das Motiv sitzt bewusst.',
      nachAufbau: function (h, pos, zeichne, bewegt) {
        h.steuer.addEventListener('click', function (e) {
          var c = e.target.closest('[data-ov] .chip'); if (!c) return; ov = +c.dataset.i; gesehen[ov] = 1;
          $$('[data-ov] .chip', h.steuer).forEach(function (x) { x.setAttribute('aria-pressed', x === c); });
          var gs = $$('svg > g[pointer-events] > g', h.szene); gs.forEach(function (g, i) { g.setAttribute('opacity', i === ov ? 0.85 : 0); });
          var b = h.rueck; if (b.className.indexOf('gut') >= 0 || Object.keys(gesehen).length >= 2) zeichne();
        });
      }
    });
  };

  function schiefSzene(art, winkel, raster) {
    var id = uid('s'), innen;
    if (art === 'meer') innen = Z.himmel(id, '#8fb9dc', '#f2dcc0', 140) + '<rect y="140" width="360" height="100" fill="#2f5f7d"/><path d="M0 140h360" stroke="#e7f0f5" stroke-width="1.5"/>' + Z.boot(250, 146, 0.8) + Z.vogel(90, 60);
    else if (art === 'haus') innen = Z.himmel(id, '#a9c9e2', '#e8e4da') + '<rect y="200" width="360" height="40" fill="#6f6a60"/>' +
      (winkel === 'kipp' ? '<path d="M110 200 135 40h90l25 160z" fill="#c9b39a"/>' + [0, 1, 2, 3].map(function (i) { var y = 60 + i * 34, s = (y - 40) / 160 * 25; return '<rect x="' + f(140 + s * 0.2 - 2) + '" y="' + y + '" width="22" height="20" fill="#5b6f86"/><rect x="' + f(198 - s * 0.2 + 2) + '" y="' + y + '" width="22" height="20" fill="#5b6f86"/>'; }).join('') + '<path d="M128 200 141 40M232 200 219 40" stroke="#e8553f" stroke-width="2" stroke-dasharray="6 5" opacity="' + (raster ? 1 : 0) + '"/>'
        : '<rect x="120" y="40" width="120" height="160" fill="#c9b39a"/>' + [0, 1, 2, 3].map(function (i) { var y = 60 + i * 34; return '<rect x="140" y="' + y + '" width="22" height="20" fill="#5b6f86"/><rect x="198" y="' + y + '" width="22" height="20" fill="#5b6f86"/>'; }).join(''));
    else innen = Z.himmel(id, '#cfe0ec', '#f3ead9', 170) + '<rect y="170" width="360" height="70" fill="#7aa25c"/>' + Z.baum(80, 172, 1.2) + Z.haus(240, 172, 1.3);
    var rot = typeof winkel === 'number' ? winkel : 0;
    return svg('<g transform="rotate(' + rot + ' 180 120) translate(180 120) scale(1.12) translate(-180 -120)">' + innen + '</g>' + (raster ? Z.raster(0.6, '#ffd699') : ''));
  }
  U['horizont-gerade'] = function (platz, api) {
    var A = [{ t: 'Gerade', w: 'g' }, { t: 'Schief', w: 's' }, { t: 'Stürzende Linien', w: 'k' }];
    function schritt(art, w, loes, warum) {
      return { frage: 'Ist dieses Bild gerade?', szene: function (v) { return schiefSzene(art, w, v != null); },
        optionen: A.map(function (o) { return { t: o.t, ok: o.w === loes, warum: warum, v: 1 }; }) };
    }
    return wahlUebung(platz, api, {
      auftrag: 'Schau genau hin: <b>gerade, schief oder kippen die Linien?</b> Nach jeder Antwort erscheint das Raster zur Kontrolle.',
      schritte: [
        schritt('meer', 2, 's', 'Der Horizont fällt um 2° nach rechts ab – auf dem Wasser sieht man das sofort.'),
        schritt('haus', 0, 'g', 'Alle Kanten senkrecht – so wirkt ein Gebäude stabil.'),
        schritt('haus', 'kipp', 'k', 'Das Handy war nach oben gekippt: Die Wände laufen oben zusammen. Gerade halten, zurücktreten oder später mit der Perspektiv-Korrektur ausgleichen.'),
        schritt('land', -1, 's', 'Nur 1° – schwer zu sehen, aber das Raster verrät es. Genau dafür gibt es die Wasserwaage.'),
        schritt('meer', 0, 'g', 'Kerzengerade.')
      ],
      mindestens: 4, okText: 'Du siehst schon kleine Neigungen. Im Zweifel: Raster an und Wasserwaage nutzen.'
    });
  };

  var WEG = 'M30 240C90 200 60 170 130 150S210 128 228 120';
  function linienSzene(id) {
    return '<defs>' + Z.verlauf(id, ['#a8cbe6', '#f1e3c8']) + '</defs><rect width="360" height="240" fill="url(#' + id + ')"/>' + Z.berge('#8aa0b4', '#6d8a66', 118) +
      '<path d="M0 132q90-14 180-6t180 10V240H0z" fill="#7aa25c"/>' + Z.haus(232, 122, 0.55) +
      '<path d="M10 240C80 200 50 168 124 148S206 126 226 121L232 121C214 128 158 140 150 158S120 210 90 240z" fill="#d6c19a"/>' +
      '<path d="M360 200C300 180 280 150 240 132" stroke="#5f9fcf" stroke-width="14" fill="none" stroke-linecap="round"/>' +
      [0, 1, 2, 3, 4, 5, 6].map(function (i) { var t = i / 6, x = 150 + t * 70, y = 238 - t * 108, hh = 22 - t * 16; return '<rect x="' + f(x) + '" y="' + f(y - hh) + '" width="' + f(3 - t * 2) + '" height="' + f(hh) + '" fill="#6b4a30"/>'; }).join('') +
      '<path d="M150 230 220 128" stroke="#6b4a30" stroke-width="1.6"/>' + Z.baum(40, 150, 0.8) + Z.baum(320, 140, 0.7);
  }
  U['fuehrende-linien'] = function (platz, api) {
    return kette(platz, api, [
      { t: 'Linie nachziehen', f: function (box, a) {
        return zeichenUebung(box, a, {
          auftrag: 'Wohin wandert dein Blick? <b>Zieh mit dem Finger die Linie nach</b>, der dein Auge folgt – von unten nach oben.',
          szene: linienSzene(uid('l')),
          loesung: '<path d="' + WEG + '" stroke="#ffd699" stroke-width="4" fill="none" stroke-dasharray="2 8" stroke-linecap="round"/><path d="M360 200C300 180 280 150 240 132" stroke="#ffd699" stroke-width="3" fill="none" stroke-dasharray="2 8"/><path d="M150 230 220 128" stroke="#ffd699" stroke-width="3" stroke-dasharray="2 8"/><circle cx="230" cy="120" r="18" fill="none" stroke="#ffd699" stroke-width="3"/>',
          bewerte: function (p) {
            var s = p[0], e = p[p.length - 1];
            if (s.y < e.y) { var t = s; s = e; e = t; }
            var d = Math.hypot(e.x - 230, e.y - 120);
            if (d < 42 && s.y > 160) return { ok: true, text: '<b>Genau.</b> Weg, Zaun und Fluss laufen alle zum Haus – die Linien führen das Auge dorthin.' };
            if (d < 42) return { text: 'Das Ziel stimmt. Beginne unten am Bildrand, dort, wo die Linien ins Bild kommen.' };
            return { text: 'Folge dem Weg weiter nach hinten – wo laufen Weg, Zaun und Fluss zusammen?' };
          },
          okText: 'Führende Linien gefunden.'
        });
      } },
      { t: 'Motiv ans Ende', f: function (box, a) {
        return ziehUebung(box, a, {
          auftrag: 'Jetzt fehlt am Ende der Linie ein Motiv. <b>Zieh die Wanderin</b> dorthin, wo alle Linien hinführen.',
          start: { p: { x: 70, y: 200 } }, grenzen: { p: [20, 100, 340, 230] },
          einrasten: function (id, p) { return Math.hypot(p.x - 214, p.y - 128) < 22 ? { x: 214, y: 128 } : p; },
          szene: function (pos) { var p = pos.p, s = 0.35 + (p.y - 100) / 130 * 0.75; return svg(linienSzene(uid('l')) + '<g data-zieh="p" class="zieh">' + Z.person(p.x, p.y, s, '#e8553f') + Z.griff(p.x, p.y - 20 * s, 30) + '</g>'); },
          bewerte: function (pos) {
            if (pos.p.x === 214) return { ok: true, art: 'gut', text: '<b>Volltreffer.</b> Das Auge läuft den Weg entlang und landet genau bei ihr.' };
            return { art: '', text: 'Zieh die Figur den Weg hinauf bis kurz vor das Haus.' };
          },
          okText: 'Linie plus Ziel – so wird aus einem Weg eine Geschichte.'
        });
      } }
    ]);
  };

  U['rahmen-im-bild'] = function (platz, api) {
    var probiert = {};
    return reglerUebung(platz, api, {
      auftrag: 'Wähle einen <b>Rahmen aus dem Vordergrund</b> und dunkle ihn ab, bis das Motiv in der Mitte am stärksten wirkt.',
      schalter: [{ id: 'r', label: 'Rahmen', optionen: ['Ohne', 'Fenster', 'Torbogen', 'Blätter'], wert: 0 }],
      regler: [{ id: 'd', label: 'Rahmen dunkler', min: 0, max: 80, wert: 0, fmt: function (v) { return v + ' %'; } }, { id: 'u', label: 'Rahmen weicher', min: 0, max: 6, step: 0.5, wert: 0, fmt: function (v) { return v ? v.toString().replace('.', ',') : 'aus'; } }],
      szene: function (w) {
        var id = uid('r'), rahmen = '';
        probiert[w.r] = 1;
        if (w.r === 1) rahmen = '<path fill-rule="evenodd" d="M0 0h360v240H0z M70 30h220v180H70z" fill="#4b3a2c"/><path d="M180 30v180M70 120h220" stroke="#4b3a2c" stroke-width="8"/><rect x="40" y="200" width="280" height="40" fill="#3a2c20"/>';
        else if (w.r === 2) rahmen = '<path fill-rule="evenodd" d="M0 0h360v240H0z M80 240V110a100 100 0 0 1 200 0V240z" fill="#7a6a58"/><path d="M80 240V110a100 100 0 0 1 200 0V240" fill="none" stroke="#5a4c3e" stroke-width="10"/>';
        else if (w.r === 3) { var r = rnd(5); for (var i = 0; i < 36; i++) { var a = r() * Math.PI * 2, rr = 150 + r() * 60, x = 180 + Math.cos(a) * rr * 1.3, y = 120 + Math.sin(a) * rr * 0.8; rahmen += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(30 + r() * 26) + '" ry="' + f(14 + r() * 10) + '" transform="rotate(' + f(r() * 180) + ' ' + f(x) + ' ' + f(y) + ')" fill="' + (r() > 0.5 ? '#3f6b3a' : '#52803f') + '"/>'; } }
        return svg('<defs>' + Z.verlauf(id, ['#f6c28b', '#f7e4c3']) + '<filter id="' + id + 'u" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="' + w.u + '"/></filter></defs><rect width="360" height="240" fill="url(#' + id + ')"/>' + Z.berge('#c79a7a', '#8f7a5e', 170) +
          Z.leuchtturm(180, 168, 1.1) + Z.vogel(150, 70, 0.8) +
          (w.r ? '<g filter="' + (w.u ? 'url(#' + id + 'u)' : 'none') + '">' + rahmen + '<g opacity="' + (w.d / 100) + '">' + rahmen.replace(/fill="#[0-9a-f]{6}"/g, 'fill="#000"').replace(/stroke="#[0-9a-f]{6}"/g, 'stroke="#000"') + '</g></g>' : ''));
      },
      bewerte: function (w) {
        if (!w.r) return { art: '', text: 'Ohne Rahmen steht der Leuchtturm einfach in der Landschaft. Wähle einen Rahmen.' };
        if (w.d < 30) return { art: 'warn', text: 'Der Rahmen ist so hell wie das Motiv und lenkt ab. Dunkle ihn ab – das Auge geht dann von selbst zur hellen Mitte.' };
        return { ok: true, art: 'gut', text: '<b>Stark.</b> Der dunkle Rahmen schließt das Bild ein, der helle Leuchtturm zieht den Blick.' + (w.u ? ' Weich gezeichnet wirkt der Rahmen wie echte Tiefenunschärfe.' : '') + (Object.keys(probiert).length < 3 ? ' Probier auch die anderen Rahmen.' : '') };
      },
      okText: 'Rahmen im Bild: Fenster, Bögen, Äste – alles, was das Motiv einfasst und verdunkelt ist, hilft.'
    });
  };

  U['symmetrie'] = function (platz, api) {
    return reglerUebung(platz, api, {
      auftrag: 'Du stehst etwas neben der Mitte. <b>Verschieb deinen Standpunkt</b>, bis das Gebäude und sein Spiegelbild genau symmetrisch sind.',
      regler: [{ id: 's', label: 'Standpunkt', min: -10, max: 10, step: 0.5, wert: 6.5, fmt: function (v) { return v === 0 ? 'Mitte' : (v < 0 ? '← ' : '→ ') + Math.abs(v).toString().replace('.', ','); } }],
      schalter: [{ id: 'p', label: 'Prüfhilfe', optionen: ['an', 'aus'], wert: 0 }],
      szene: function (w) {
        var id = uid('y'), dx = w.s * 5, seite = w.s * 3;
        function bau(spiegel) {
          return '<g transform="' + (spiegel ? 'translate(0 296) scale(1 -1)' : '') + '"><rect x="' + (100 + dx) + '" y="60" width="160" height="88" fill="#e3d2b6"/>' +
            (seite ? '<path d="M' + (seite > 0 ? 100 + dx : 260 + dx) + ' 60l' + (-seite * 3) + ' 8v80l' + (seite * 3) + '0z" fill="#b39a7c"/>' : '') +
            '<path d="M' + (90 + dx) + ' 60h180l-90-44z" fill="#9a4434"/>' + [0, 1, 2, 3, 4].map(function (i) { return '<rect x="' + (112 + dx + i * 30) + '" y="78" width="16" height="70" fill="#f3ede4"/>'; }).join('') +
            '<circle cx="' + (180 + dx) + '" cy="44" r="7" fill="#f3ede4"/></g>';
        }
        return svg('<defs>' + Z.verlauf(id, ['#9fc6e2', '#e8e0cf']) + Z.verlauf(id + 'w', ['#5d8fae', '#2b4a63']) + '</defs><rect width="360" height="148" fill="url(#' + id + ')"/><rect y="148" width="360" height="92" fill="url(#' + id + 'w)"/>' +
          bau(false) + '<g opacity=".55">' + bau(true) + '</g><path d="M0 148h360" stroke="#e8eef2"/>' +
          (w.p === 0 ? '<path d="M180 0v240" stroke="#ffd699" stroke-width="1.5" stroke-dasharray="5 4"/>' + '<g transform="translate(360 0) scale(-1 1)" opacity=".85"><path d="M' + (100 + dx) + ' 60h80M' + (90 + dx) + ' 60l90-44M' + (100 + dx) + ' 60v88" stroke="' + (Math.abs(w.s) < 0.5 ? '#92cc9c' : '#e8553f') + '" stroke-width="2.5" fill="none"/></g>' : ''));
      },
      bewerte: function (w) {
        if (Math.abs(w.s) < 0.5) return { ok: true, art: 'gut', text: '<b>Perfekte Symmetrie.</b> Mitte des Gebäudes, Bildmitte und Spiegelachse liegen übereinander.' };
        return { art: Math.abs(w.s) < 3 ? 'warn' : '', text: (w.p === 0 ? 'Die rote Linie ist die gespiegelte linke Kante – sie muss auf der rechten liegen. ' : '') + 'Noch ' + Math.abs(w.s).toString().replace('.', ',') + ' Schritte ' + (w.s > 0 ? 'nach links' : 'nach rechts') + '.' };
      },
      okText: 'Symmetrie verträgt keine halben Sachen: ganz oder gar nicht.'
    });
  };

  U['vordergrund-tiefe'] = function (platz, api) {
    return reglerUebung(platz, api, {
      auftrag: 'Schalte den <b>Vordergrund</b> ein und geh mit der Kamera <b>tiefer</b>. Sieh, wie das Bild Tiefe bekommt.',
      regler: [{ id: 'k', label: 'Kamerahöhe', min: 0, max: 100, wert: 100, fmt: function (v) { return v < 25 ? 'bodennah' : v < 70 ? 'Hüfte' : 'Augenhöhe'; } }],
      schalter: [{ id: 'v', label: 'Vordergrund', optionen: ['aus', 'an'], wert: 0 }, { id: 'm', label: 'Mittelgrund', optionen: ['aus', 'an'], wert: 1 }],
      szene: function (w) {
        var id = uid('t'), t = 1 - w.k / 100, blumen = '', r = rnd(9);
        for (var i = 0; i < 18; i++) { var x = r() * 360, y = 205 + r() * 40, c = ['#f2b25a', '#e8553f', '#f3ede4', '#b9a2e0'][i % 4]; blumen += '<path d="M' + f(x) + ' ' + f(y + 30) + 'v-30" stroke="#3f6b3a" stroke-width="2"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(5 + r() * 4) + '" fill="' + c + '"/>'; }
        return svg('<defs>' + Z.verlauf(id, ['#8fb9dc', '#f1e3c8']) + '</defs><rect width="360" height="240" fill="url(#' + id + ')"/>' +
          '<g transform="translate(0 ' + f(-t * 12) + ')">' + Z.berge('#8fa3b8', '#768da3', 140) + '</g>' +
          (w.m ? '<g transform="translate(0 ' + f(-t * 30) + ')"><path d="M0 170q180-20 360 0v70H0z" fill="#6d9a58"/><ellipse cx="200" cy="182" rx="90" ry="10" fill="#7fb0d8"/>' + Z.baum(80, 172, 0.9) + Z.haus(290, 176, 0.7) + '</g>' : '<path d="M0 170q180-20 360 0v70H0z" fill="#6d9a58"/>') +
          (w.v ? '<g transform="translate(180 240) scale(' + f(1 + t * 1.1) + ') translate(-180 ' + f(-240 + 30 - t * 40) + ')">' + blumen + '<path d="M-10 240q60-40 110-12q30 16 0 30z" fill="#5b5248"/></g>' : ''));
      },
      bewerte: function (w) {
        if (!w.v) return { art: '', text: 'Ohne Vordergrund wirkt die Landschaft flach wie eine Postkarte. Schalte den Vordergrund an.' };
        if (w.k > 30) return { art: 'warn', text: 'Gut – jetzt tiefer mit der Kamera. Je näher am Boden, desto größer und wirkungsvoller wird der Vordergrund.' };
        if (!w.m) return { art: 'warn', text: 'Fast! Ohne Mittelgrund fehlt die Brücke zwischen vorne und hinten. Schalte ihn wieder an.' };
        return { ok: true, art: 'gut', text: '<b>Tiefe!</b> Vorne – Mitte – hinten: Das Auge wandert durch drei Ebenen ins Bild hinein.' };
      },
      okText: 'Vordergrund plus tiefe Kamera = Tiefe. Das kostet nichts außer einer Kniebeuge.'
    });
  };

  U['negativraum'] = function (platz, api) {
    return reglerUebung(platz, api, {
      auftrag: 'Ein Baum im Nebel. <b>Mach das Motiv kleiner</b> und <b>nimm Störendes weg</b> – bis die Leere das Bild trägt. (Das ist ein Hinweis, keine Note.)',
      regler: [{ id: 'g', label: 'Motivgröße', min: 10, max: 90, wert: 78, fmt: function (v) { return v + ' %'; } }, { id: 'u', label: 'Störendes', min: 0, max: 4, wert: 3, fmt: function (v) { return v ? v + '×' : 'nichts'; } }],
      szene: function (w) {
        var id = uid('n'), s = w.g / 100 * 3.2, x = 240, st = '';
        if (w.u > 0) st += '<path d="M0 60q180 30 360 10" stroke="#3a3530" stroke-width="1.5" fill="none"/>';
        if (w.u > 1) st += '<rect x="40" y="150" width="6" height="60" fill="#5a5249"/><rect x="28" y="140" width="30" height="18" fill="#e8553f"/>';
        if (w.u > 2) st += '<rect x="80" y="196" width="60" height="18" rx="5" fill="#2b4a6a"/><circle cx="92" cy="214" r="5" fill="#222"/><circle cx="128" cy="214" r="5" fill="#222"/>';
        if (w.u > 3) st += '<rect x="300" y="190" width="14" height="22" fill="#4a7a3a"/><rect x="160" y="30" width="3" height="190" fill="#4a443d"/>';
        return svg('<defs>' + Z.verlauf(id, ['#d9dcd8', '#eceae4']) + '</defs><rect width="360" height="240" fill="url(#' + id + ')"/><rect y="200" width="360" height="40" fill="#cfd2cb"/>' + st +
          '<g transform="translate(' + x + ' 204) scale(' + f(s) + ')"><path d="M0 0V-34" stroke="#2b2722" stroke-width="4"/><path d="M0-22l-14-14M0-28l12-12M0-16l10-6" stroke="#2b2722" stroke-width="2.2" stroke-linecap="round"/><circle cy="-46" r="20" fill="#2f3a2c"/><circle cx="-12" cy="-38" r="12" fill="#2f3a2c"/><circle cx="12" cy="-40" r="13" fill="#2f3a2c"/></g>');
      },
      bewerte: function (w) {
        var t = [];
        if (w.g > 50) t.push('Das Motiv füllt fast alles – kein Raum zum Atmen.');
        else if (w.g < 15) t.push('Sehr klein – kann gewollt sein, dann muss die Fläche selbst etwas erzählen.');
        if (w.u) t.push('Störende Dinge (' + w.u + ') ziehen den Blick weg.');
        if (!t.length) return { ok: true, art: 'gut', text: '<b>Ruhe.</b> Ein kleines Motiv, viel leerer Raum, nichts lenkt ab – die Leere macht den Baum stark.' };
        return { art: w.g <= 50 && !w.u ? 'gut' : 'warn', text: t.join(' ') };
      },
      okText: 'Negativraum ist kein verschenkter Platz – er gibt dem Motiv Gewicht.'
    });
  };

  U['blickrichtung'] = function (platz, api) {
    return kette(platz, api, [
      { t: 'Raum geben', f: function (box, a) {
        var richtung = 1;
        return ziehUebung(box, a, {
          auftrag: '<b>Zieh den Läufer</b> so, dass vor ihm genug Raum ist. Mit dem Knopf drehst du seine Richtung.',
          start: { l: { x: 270, y: 170 } }, grenzen: { l: [40, 170, 320, 170] },
          extra: '<button type="button" class="knopf" data-dreh>Richtung wechseln</button>',
          szene: function (pos) {
            var x = pos.l.x, vorn = richtung > 0 ? 360 - x : x, ok = vorn / 360 >= 0.6, id = uid('b');
            return svg('<defs>' + Z.verlauf(id, ['#f2b25a', '#f6dcb0']) + '</defs><rect width="360" height="240" fill="url(#' + id + ')"/><rect y="196" width="360" height="44" fill="#4a3d32"/>' +
              '<g data-zieh="l" class="zieh"><g transform="translate(' + x + ' 196) scale(' + richtung + ' 1)"><circle cx="4" cy="-74" r="10" fill="#1d1b19"/><path d="M0-62 6-30M6-30-10 0M6-30 20-6l8 6M2-56l-16 12 -6 10M2-56l18 10 10-8" stroke="#1d1b19" stroke-width="9" stroke-linecap="round" fill="none"/></g>' + Z.griff(x, 150, 40) + '</g>' +
              '<path d="M' + (x + richtung * 30) + ' 110h' + (richtung * 60) + '" stroke="' + (ok ? '#2f8f46' : '#e8553f') + '" stroke-width="6" stroke-linecap="round"/><path d="M' + (x + richtung * 90) + ' 110l' + (-richtung * 14) + ' -10v20z" fill="' + (ok ? '#2f8f46' : '#e8553f') + '"/>');
          },
          bewerte: function (pos) {
            var vorn = richtung > 0 ? 360 - pos.l.x : pos.l.x, q = Math.round(vorn / 360 * 100);
            if (q >= 60) return { ok: true, art: 'gut', text: '<b>Luft zum Laufen.</b> ' + q + ' % des Bildes liegen vor ihm – das Bild hat Richtung und Ziel.' };
            return { art: 'warn', text: 'Vor ihm sind nur ' + q + ' % Platz – er rennt gleich aus dem Bild. Gib ihm mehr Raum in Laufrichtung.' };
          },
          okText: 'Raum in Blick- und Bewegungsrichtung lassen.',
          nachAufbau: function (h, pos, zeichne, bewegt) { h.steuer.addEventListener('click', function (e) { if (e.target.closest('[data-dreh]')) { richtung = -richtung; bewegt(); zeichne(); } }); }
        });
      } },
      { t: 'Quiz', f: function (box, a) {
        function paar(xa, da, xb, db) {
          return function () {
            function k(x, d, ox) { return '<g transform="translate(' + ox + ' 0)"><rect x="6" y="20" width="168" height="200" rx="6" fill="#e9dccb"/><g transform="translate(' + (ox ? 0 : 0) + ' 0)"><circle cx="' + x + '" cy="110" r="26" fill="#3a2a20"/><path d="M' + x + ' 92l' + (d * 34) + ' 20-' + (d * 34) + ' 10z" fill="#3a2a20"/><circle cx="' + (x + d * 12) + '" cy="104" r="3" fill="#e9dccb"/></g>' + Z.text(90, 212, ox ? 'B' : 'A', 16, '#3a2a20') + '</g>'; }
            return svg('<rect width="360" height="240" fill="#1a1816"/>' + k(xa, da, 0) + k(xb, db, 180));
          };
        }
        return wahlUebung(box, a, {
          auftrag: 'Zwei Profile, zwei Wirkungen. <b>Welches Bild wirkt beengt?</b>',
          schritte: [
            { frage: 'Welches wirkt beengt?', szene: paar(130, 1, 60, 1), optionen: [{ t: 'A', ok: true, warum: 'In A schaut das Gesicht direkt gegen den Bildrand.' }, { t: 'B', warum: 'B lässt Raum vor dem Blick – das wirkt offen.' }] },
            { frage: 'Und hier?', szene: paar(60, -1, 120, -1), optionen: [{ t: 'A', ok: true, warum: 'In A blickt die Person nach links aus dem Bild hinaus.' }, { t: 'B', warum: 'B gibt dem Blick nach links genug Raum.' }] }
          ],
          mindestens: 2, okText: 'Blickraum erkannt.'
        });
      } }
    ]);
  };

  U['perspektive-wechseln'] = function (platz, api) {
    var NOTIZ = ['Froschperspektive: Der Hund wirkt groß und mächtig, der Himmel wird zur ruhigen Fläche.', 'Auf Augenhöhe des Hundes: Am nächsten dran, persönlich und lebendig – oft die stärkste Wahl.', 'Stehend von oben: So sieht jeder die Welt. Der Hund wirkt klein, das Bild alltäglich.', 'Arm hoch über dem Kopf: Mehr Boden, mehr Überblick, der Hund wird Teil der Umgebung.', 'Vogelperspektive: Muster und Formen werden wichtig, der Ort wird zur Landkarte.'];
    var gesehen = {};
    function ansicht(i) {
      var id = 'pv' + i;
      if (i === 0) return Z.himmel(id, '#6fa3d0', '#c8def0') + '<path d="M0 220q180-30 360 0v20H0z" fill="#4e7d3a"/>' + Z.baum(300, 230, 3.2) + Z.hund(150, 170, 2.4, -14);
      if (i === 1) return Z.himmel(id, '#8fb9dc', '#e7eef2', 150) + '<rect y="146" width="360" height="94" fill="#6d9a58"/>' + Z.baum(290, 150, 1.6) + '<rect x="30" y="118" width="90" height="8" fill="#7a4f17"/><path d="M38 126v24M112 126v24" stroke="#5a3c2a" stroke-width="4"/>' + Z.hund(170, 168, 1.9, 0);
      if (i === 2) return Z.himmel(id, '#a9c9e2', '#e7eef2', 70) + '<rect y="66" width="360" height="174" fill="#6d9a58"/>' + Z.baum(300, 84, 0.9) + '<rect x="40" y="96" width="80" height="18" fill="#7a4f17"/>' + Z.hund(180, 170, 1.3, 20);
      if (i === 3) return '<rect width="360" height="240" fill="#6d9a58"/><rect y="0" width="360" height="22" fill="#b9d4e8"/>' + Z.baum(300, 50, 0.6) + '<rect x="50" y="70" width="70" height="26" fill="#7a4f17"/><path d="M50 83h70" stroke="#5a3c2a"/>' + Z.hund(190, 160, 0.95, 30);
      return '<rect width="360" height="240" fill="#6d9a58"/><path d="M0 200q120-30 200 10t160-10" stroke="#d6c19a" stroke-width="26" fill="none"/><circle cx="290" cy="70" r="44" fill="#3f6b3a"/><circle cx="276" cy="58" r="20" fill="#52803f"/><rect x="40" y="50" width="90" height="30" fill="#7a4f17"/><path d="M40 60h90M40 70h90" stroke="#5a3c2a"/>' +
        '<g transform="translate(180 130)"><ellipse rx="30" ry="15" fill="#b9874f"/><circle cx="32" cy="0" r="12" fill="#c9965c"/><ellipse cx="34" cy="-11" rx="5" ry="7" fill="#7a5530"/><ellipse cx="34" cy="11" rx="5" ry="7" fill="#7a5530"/><path d="M-30 0q-14 4-20-6" stroke="#b9874f" stroke-width="6" stroke-linecap="round" fill="none"/></g>';
    }
    return reglerUebung(platz, api, {
      auftrag: 'Derselbe Hund, fünf Kamerahöhen. <b>Schieb den Regler</b> durch alle Höhen und lies, wie das Bild jeweils wirkt.',
      regler: [{ id: 'p', label: 'Kamerahöhe', min: 0, max: 4, step: 1, wert: 2, fmt: function (v) { return ['Boden', 'Knie', 'Augen', 'Arm hoch', 'von oben'][v]; } }],
      szene: function () { return svg([0, 1, 2, 3, 4].map(function (i) { return '<g class="pv" style="transition:opacity .4s" opacity="0">' + ansicht(i) + '</g>'; }).join('')); },
      aktualisiere: function (el, w) { $$('.pv', el).forEach(function (g, i) { g.setAttribute('opacity', i === w.p ? 1 : 0); }); gesehen[w.p] = 1; },
      bewerte: function (w) {
        var n = Object.keys(gesehen).length;
        return { ok: n >= 5, art: n >= 5 ? 'gut' : '', text: NOTIZ[w.p] + (n < 5 ? ' <span class="leise">(' + n + ' von 5 Höhen angesehen)</span>' : '') };
      },
      okText: 'Erst bewegen, dann auslösen: Eine andere Höhe verändert mehr als jeder Filter.'
    });
  };
