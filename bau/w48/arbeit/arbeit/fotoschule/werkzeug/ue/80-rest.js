
  // ================= Kapitel Ausrüstung und Abschluss =================
  U['ausruestung-stativ-ausloeser'] = function (platz, api) {
    var DINGE = ['Tasse', 'Reisbeutel', 'Gummiband', 'Bücherstapel', 'Mini-Stativ'];
    function s(frage, bild, ok, warum) { return { frage: frage, szene: function () { return svg(bild); }, optionen: DINGE.map(function (t, i) { return { t: t, ok: ok.indexOf(i) >= 0, warum: warum }; }) }; }
    return wahlUebung(platz, api, {
      auftrag: 'Drei Situationen, fünf Alltagsdinge. <b>Was hilft hier am besten?</b> (Mehrere Antworten können passen.)', mindestens: 2,
      schritte: [
        s('Nachtfoto, du stehst an einer rauen Mauer', nachtSzene(uid('n'), 0, false) + '<rect x="0" y="206" width="360" height="34" fill="#5a5249"/><path d="M0 214h360M60 206v34M150 206v34M250 206v34" stroke="#3a3530"/>', [1, 4], 'Ein Beutel mit Reis oder Linsen passt sich jeder Mauer an und hält das Handy schräg und still. Mit dem Selbstauslöser (3 s) verwackelt auch der Fingertipp nicht. Die Tasse ist rund und kippelig.'),
        s('Gruppenfoto im Park – du willst mit drauf', Z.himmel(uid('h'), '#9fc6e2', '#e8efe0', 160) + '<rect y="150" width="360" height="90" fill="#7aa25c"/>' + Z.baum(60, 156, 1.4) + [130, 170, 210, 250].map(function (x, i) { return Z.person(x, 186, 1, ['#e8553f', '#86b6dc', '#f2b25a', '#92cc9c'][i]); }).join(''), [4], 'Ein Mini-Stativ mit biegsamen Beinen hält das Handy auf Augenhöhe, z. B. an einem Ast oder Zaun. Dazu Selbstauslöser mit 10 s oder Fernauslöser per Uhr oder Kopfhörer.'),
        s('Produktfoto am Tisch, immer gleicher Winkel', '<rect width="360" height="240" fill="#6b5442"/><rect y="150" width="360" height="90" fill="#8a7258"/><path d="M150 150h60v-60h-60z" fill="#e9e4dc"/>', [3, 4], 'Ein Bücherstapel ist ein stufenlos verstellbares Stativ: Bücher dazu oder weg, fertig. Das Mini-Stativ geht natürlich auch. Ein Gummiband allein hält nichts fest.')
      ],
      okText: 'Stabil steht dein Handy fast überall – du musst nur hinschauen.'
    });
  };

  U['ausruestung-licht-guenstig'] = function (platz, api) {
    var O = { x: 115, y: 120 }, decke = 0;
    function analyse(pos) {
      var L = pos.l, D = pos.d, A = pos.a;
      var lv = { x: L.x - O.x, y: L.y - O.y }, ll = Math.hypot(lv.x, lv.y) || 1, wink = Math.acos(klemm(lv.y / ll, -1, 1)) * 180 / Math.PI; // 0 = von der Kamera (unten)
      var t = klemm(((D.x - O.x) * lv.x + (D.y - O.y) * lv.y) / (ll * ll), 0, 1), px = O.x + lv.x * t, py = O.y + lv.y * t;
      var dif = t > 0.2 && t < 0.85 && Math.hypot(D.x - px, D.y - py) < 22;
      var av = { x: A.x - O.x, y: A.y - O.y }, al = Math.hypot(av.x, av.y) || 1, gegen = Math.acos(klemm(-(av.x * lv.x + av.y * lv.y) / (al * ll), -1, 1)) * 180 / Math.PI;
      return { wink: wink, dif: dif, auf: gegen < 55 && al < 100, seite: lv.x < 0 ? -1 : 1 };
    }
    return ziehUebung(platz, api, {
      auftrag: 'Tisch von oben, die Kamera schaut von unten auf die Tasse. <b>Zieh Lampe, Backpapier und weißen Karton</b> an die richtigen Stellen. Rechts siehst du das Ergebnis.',
      start: { l: { x: 115, y: 210 }, d: { x: 30, y: 40 }, a: { x: 200, y: 40 } }, grenzen: { l: [20, 20, 214, 220], d: [20, 20, 214, 220], a: [20, 20, 214, 220] },
      extra: '<div class="regler" style="grid-template-columns:minmax(88px,auto) 1fr"><span style="font-size:14px;color:var(--text2)">Deckenlicht</span><div class="chips" data-decke><button type="button" class="chip" data-i="0" aria-pressed="true">aus</button><button type="button" class="chip" data-i="1" aria-pressed="false">an</button></div></div>',
      szene: function (pos) {
        var an = analyse(pos), L = pos.l, D = pos.d, A = pos.a, id = uid('lg');
        var hart = !an.dif, flach = an.wink < 30, gw = an.seite > 0 ? -30 : -150, st = flach ? 0.25 : an.auf ? 0.55 : 0.95;
        var dwink = Math.atan2(L.y - O.y, L.x - O.x) * 180 / Math.PI + 90;
        return svg('<rect width="360" height="240" fill="#1d1b19"/><rect x="10" y="10" width="214" height="220" rx="8" fill="#6b5442"/>' + Z.text(117, 226, 'Kamera', 10, '#e9dccb') + '<path d="M117 214v-10" stroke="#e9dccb" stroke-width="2"/>' +
          '<path d="M' + L.x + ' ' + L.y + 'L' + O.x + ' ' + O.y + '" stroke="#ffd699" stroke-width="' + (an.dif ? 14 : 2) + '" opacity="' + (an.dif ? 0.15 : 0.5) + '"/>' +
          '<circle cx="' + O.x + '" cy="' + O.y + '" r="16" fill="#e9e4dc"/><path d="M131 116h8a6 6 0 0 1 0 12h-8" stroke="#e9e4dc" stroke-width="4" fill="none"/>' +
          '<g data-zieh="d" class="zieh"><rect x="' + (D.x - 22) + '" y="' + (D.y - 5) + '" width="44" height="10" rx="2" fill="#f6efe0" opacity=".85" transform="rotate(' + f(dwink) + ' ' + D.x + ' ' + D.y + ')"/>' + Z.text(D.x, D.y + 22, 'Papier', 9, '#e9dccb') + Z.griff(D.x, D.y, 24) + '</g>' +
          '<g data-zieh="a" class="zieh"><rect x="' + (A.x - 20) + '" y="' + (A.y - 4) + '" width="40" height="8" fill="#fff" transform="rotate(' + f(Math.atan2(A.y - O.y, A.x - O.x) * 180 / Math.PI + 90) + ' ' + A.x + ' ' + A.y + ')"/>' + Z.text(A.x, A.y + 20, 'Karton', 9, '#e9dccb') + Z.griff(A.x, A.y, 24) + '</g>' +
          '<g data-zieh="l" class="zieh"><circle cx="' + L.x + '" cy="' + L.y + '" r="14" fill="#fff6dc" stroke="#f2b25a" stroke-width="3"/>' + Z.text(L.x, L.y + 26, 'Lampe', 9, '#ffd699') + Z.griff(L.x, L.y, 26) + '</g>' +
          '<rect x="234" y="10" width="116" height="220" rx="8" fill="#e9e4dc"/>' + Z.kugel(id, 292, 110, 34, gw, hart ? 0.05 : 0.8, '#d9cdb8') +
          (an.auf && !flach ? '<circle cx="' + (292 - an.seite * 18) + '" cy="110" r="26" fill="#fff" opacity=".22"/>' : '') + (decke ? '<rect x="234" y="10" width="116" height="220" rx="8" fill="#9fd16a" opacity=".22"/>' : '') +
          Z.text(292, 200, flach ? 'flach' : hart ? 'hart' : an.auf ? 'weich + plastisch' : 'weich', 12, '#3a2a20'));
      },
      bewerte: function (pos) {
        var an = analyse(pos);
        if (an.wink < 30) return { art: '', text: 'Die Lampe steht bei der Kamera: Licht von vorn macht die Tasse flach. Zieh sie zur Seite.' };
        if (an.wink > 120) return { art: 'warn', text: 'Die Lampe steht hinten – Gegenlicht. Für Glas schön, für die Tasse zu dunkel. Etwas weiter zur Seite.' };
        if (!an.dif) return { art: 'warn', text: 'Seitenlicht – gut. Aber hart: Schieb das Backpapier zwischen Lampe und Tasse.' };
        if (!an.auf) return { art: 'warn', text: 'Weich und plastisch! Die Schattenseite ist noch dunkel: Stell den weißen Karton gegenüber der Lampe auf.' };
        if (decke) return { art: 'warn', text: 'Das Deckenlicht mischt eine andere Lichtfarbe hinein – die Tasse bekommt einen Farbstich. Deckenlicht aus.' };
        return { ok: true, art: 'gut', text: '<b>Studio für ein paar Euro.</b> Lampe seitlich, Backpapier als Streuscheibe, weißer Karton als Aufheller, nur eine Lichtfarbe.' };
      },
      okText: 'Eine Lampe, Backpapier, ein Karton – und kein Mischlicht.',
      nachAufbau: function (h, pos, zeichne, bewegt) {
        h.steuer.addEventListener('click', function (e) { var c = e.target.closest('[data-decke] .chip'); if (!c) return; decke = +c.dataset.i; $$('[data-decke] .chip', h.steuer).forEach(function (x) { x.setAttribute('aria-pressed', x === c); }); bewegt(); zeichne(); });
      }
    });
  };

  // 12 Varianten desselben Motivs: Hund fängt Ball
  function sprungBild(v, id) {
    var s = v.s || 1, ballX = v.bx == null ? 214 : v.bx, ballY = v.by == null ? 86 : v.by, hy = v.hy == null ? 120 : v.hy;
    var szene = '<rect width="360" height="240" fill="url(#' + id + 'h)"/><rect y="176" width="360" height="64" fill="#6d9a58"/>' + Z.baum(40, 178, 1.2) + (v.pfosten ? '<rect x="172" y="20" width="10" height="160" fill="#5a3c2a"/>' : '') +
      '<g transform="translate(180 ' + hy + ') scale(' + s + ') rotate(-18)"><ellipse rx="40" ry="18" fill="#b9874f"/><path d="M-30 6-46 30M-20 8-30 34M24 8 40 30M30 4 52 18" stroke="#9a6d3c" stroke-width="8" stroke-linecap="round"/><path d="M-38-4q-20-6-24-24" stroke="#b9874f" stroke-width="7" stroke-linecap="round" fill="none"/>' +
      '<g transform="translate(40 -14)"><ellipse cx="6" cy="0" rx="18" ry="15" fill="#c9965c"/><ellipse cx="20" cy="5" rx="9" ry="7" fill="#e5c392"/><path d="M-4-10q-6 16 4 22" fill="#7a5530"/><circle cx="10" cy="-4" r="2.8" fill="#2b1d16"/></g></g>' +
      '<circle cx="' + ballX + '" cy="' + ballY + '" r="' + (7 * s) + '" fill="#e8d14a" stroke="#9a8a20" stroke-width="1.5"/>';
    return '<svg viewBox="0 0 360 240"><defs>' + Z.verlauf(id + 'h', ['#86b6dc', '#e8efe0']) + '<filter id="' + id + 'u"><feGaussianBlur stdDeviation="' + (v.blur || 0) + '"/></filter></defs>' +
      '<g transform="' + (v.rot ? 'rotate(' + v.rot + ' 180 120) translate(180 120) scale(1.15) translate(-180 -120)' : '') + (v.cut ? ' translate(0 -' + v.cut + ')' : '') + (v.weit ? ' translate(180 120) scale(.55) translate(-180 -120)' : '') + '"' + (v.blur ? ' filter="url(#' + id + 'u)"' : '') + '>' + szene + (v.geist ? '<g opacity=".4" transform="translate(10 4)">' + szene + '</g>' : '') + '</g>' +
      (v.weit ? '<rect width="360" height="240" fill="none" stroke="#6d9a58" stroke-width="0"/>' : '') +
      (v.ev ? '<rect width="360" height="240" fill="' + (v.ev > 0 ? '#fff' : '#000') + '" opacity="' + Math.abs(v.ev) + '"/>' : '') + (v.finger ? '<ellipse cx="350" cy="230" rx="70" ry="50" fill="#d9976e" opacity=".9"/>' : '') + '</svg>';
  }
  U['abschluss-auswahl-serie'] = function (platz, api) {
    var V = [
      { v: { blur: 3 }, g: 'Unscharf – der Fokus lag woanders.' }, { v: { rot: 7 }, g: 'Schief – der Horizont kippt.' }, { v: { ev: -0.55 }, g: 'Zu dunkel – das Fell säuft ab.' },
      { v: {}, ok: true, g: 'Das ist es: scharf, gerade, gut belichtet, der Ball direkt vor der Schnauze.' }, { v: { ev: 0.55 }, g: 'Zu hell – Himmel und Fell ausgebrannt.' }, { v: { cut: 70 }, g: 'Angeschnitten – der Kopf ist oben abgeschnitten.' },
      { v: { by: 40, bx: 120 }, g: 'Zu früh – der Ball ist noch weit weg.' }, { v: { hy: 160, by: 200, bx: 290 }, g: 'Zu spät – gelandet, der Ball ist vorbei.' }, { v: { geist: 1 }, g: 'Verwackelt – doppelte Kanten.' },
      { v: { weit: 1 }, g: 'Zu weit weg – der Hund ist winzig.' }, { v: { pfosten: 1 }, g: 'Ein Pfosten wächst aus dem Hund.' }, { v: { finger: 1 }, g: 'Finger vor der Linse.' }
    ];
    var h = huelle(platz, 'Zwölf Bilder aus einer Serie. <b>Tippe auf das eine, das du behalten würdest.</b> Zu jedem anderen siehst du, warum es raus fliegt.');
    h.szene.style.display = 'none';
    h.steuer.innerHTML = '<div class="variante-gitter">' + V.map(function (x, i) { return '<button type="button" class="variante" data-i="' + i + '" aria-label="Bild ' + (i + 1) + '">' + sprungBild(x.v, uid('sb')) + '</button>'; }).join('') + '</div>';
    rueck(h.rueck, '', 'Schau auf Schärfe, Gerade, Licht, Ausschnitt und Moment.');
    var gefunden = false;
    h.steuer.addEventListener('click', function (e) {
      if (e.target.closest('[data-marke]')) {
        h.steuer.insertAdjacentHTML('beforeend', '<div class="karte" style="margin-top:6px"><h3 style="margin-bottom:8px">Briefmarken-Ansicht</h3><div style="display:grid;grid-template-columns:repeat(12,1fr);gap:3px">' + V.map(function (x) { return '<div style="border-radius:2px;overflow:hidden;outline:' + (x.ok ? '2px solid #92cc9c' : '1px solid #3d3832') + '">' + sprungBild(x.v, uid('sm')) + '</div>'; }).join('') + '</div><p class="klein leise" style="margin:8px 0 0">Ganz klein erkennt man das starke Bild trotzdem sofort. So sieht man Bilder auch in einer Galerie oder einem Profil – deshalb zeigt man nur die besten.</p></div>');
        e.target.closest('[data-marke]').remove(); return;
      }
      var b = e.target.closest('.variante'); if (!b || gefunden) return;
      var x = V[+b.dataset.i];
      if (x.ok) {
        gefunden = true; b.classList.add('ok');
        $$('.variante', h.steuer).forEach(function (y) { if (!V[+y.dataset.i].ok) { y.classList.add('no'); y.title = V[+y.dataset.i].g; } });
        rueck(h.rueck, 'gut', '<b>' + esc(x.g) + '</b><ul style="margin:8px 0 0;padding-left:18px">' + V.filter(function (y) { return !y.ok; }).map(function (y) { return '<li>' + esc(y.g) + '</li>'; }).join('') + '</ul>');
        h.steuer.insertAdjacentHTML('beforeend', '<button type="button" class="knopf breit" data-marke>Briefmarken-Ansicht zeigen</button>');
        erfolgZeigen(h, api, 'Aussortieren ist die halbe Kunst: Von zwölf Bildern bleibt eins.');
      } else { b.classList.add('no'); rueck(h.rueck, 'warn', '<b>Raus:</b> ' + esc(x.g) + ' Such weiter.'); }
    });
    return {};
  };
