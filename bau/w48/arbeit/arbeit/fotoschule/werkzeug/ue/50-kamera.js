
  // ================= Kapitel Kamera ausreizen =================
  function portraetUnschaerfe(id, staerke, fehler) {
    var r = rnd(21), bokeh = '';
    for (var i = 0; i < 26; i++) bokeh += '<circle cx="' + f(r() * 360) + '" cy="' + f(r() * 200) + '" r="' + f(6 + r() * 14) + '" fill="' + (r() > 0.5 ? '#ffd699' : '#9fd1a8') + '" opacity="' + f(0.25 + r() * 0.35) + '"/>';
    var hg = '<rect width="360" height="240" fill="#41553a"/><path d="M0 140q60-30 120 0t120-10 120 10V240H0z" fill="#2f4229"/>' + bokeh + '<path d="M40 0v240M300 0v240" stroke="#2b2420" stroke-width="16"/>';
    return '<defs><filter id="' + id + 'b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="' + f(staerke) + '"/></filter><filter id="' + id + 'k"><feGaussianBlur stdDeviation="2.5"/></filter></defs>' +
      '<g filter="url(#' + id + 'b)">' + hg + '</g>' +
      (fehler ? '<clipPath id="' + id + 'i"><path d="M150 46q4 18 14 22q-2-16-6-26z"/></clipPath><g clip-path="url(#' + id + 'i)">' + hg + '</g>' : '') +
      '<path d="M110 240c4-52 28-74 70-74s66 22 70 74z" fill="#7a3328"/><rect x="168" y="138" width="24" height="32" fill="#d9a27c"/><ellipse cx="180" cy="108" rx="34" ry="42" fill="#e3ac85"/>' +
      '<path d="M144 104c-6-40 14-62 36-62s44 18 38 62c-4-18-14-30-38-30s-32 12-36 30z" fill="#4a2e1e"/><path d="M146 92q-6-30 8-48M150 70q2-20 14-28M210 90q8-26-6-44" stroke="#4a2e1e" stroke-width="4" fill="none"/>' +
      '<g fill="none" stroke="#1d1b19" stroke-width="3"><circle cx="166" cy="106" r="11"/><circle cx="196" cy="106" r="11"/><path d="M177 106h8"/><path d="M155 104 144 100"/></g>' +
      (fehler ? '<path d="M207 104 222 98" stroke="#1d1b19" stroke-width="3" filter="url(#' + id + 'k)"/>' : '<path d="M207 104 222 98" stroke="#1d1b19" stroke-width="3"/>') +
      '<ellipse cx="166" cy="106" rx="3" ry="2" fill="#2b1d16"/><ellipse cx="196" cy="106" rx="3" ry="2" fill="#2b1d16"/><path d="M172 130q8 5 16 0" stroke="#8a3c32" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
      '<g' + (fehler ? '' : '') + '><path d="M96 240v-34q0-12 10-12h10q8 0 8 12v34z" fill="#e3ac85"/>' + (fehler ? '<g filter="url(#' + id + 'k)"><path d="M98 196v-26M106 194v-32M114 194v-30M122 198v-22" stroke="#e3ac85" stroke-width="7" stroke-linecap="round"/></g>' : '<path d="M98 196v-26M106 194v-32M114 194v-30M122 198v-22" stroke="#e3ac85" stroke-width="7" stroke-linecap="round"/>') + '</g>';
  }
  U['portraetmodus-grenzen'] = function (platz, api) {
    return kette(platz, api, [
      { t: 'Fehler finden', f: function (box, a) {
        return punkteUebung(box, a, {
          auftrag: 'Der Porträtmodus rechnet die Unschärfe nur nach. <b>Finde die drei Stellen</b>, an denen die Software sich verrechnet hat. Tippe sie an.',
          szene: svg(portraetUnschaerfe(uid('p'), 5, true)),
          punkte: [{ x: 156, y: 56, r: 24, text: 'Zwischen den Haarsträhnen ist ein Stück Hintergrund gestochen scharf geblieben.' }, { x: 216, y: 101, r: 22, text: 'Der Brillenbügel ist weichgezeichnet, obwohl er zum Gesicht gehört.' }, { x: 110, y: 182, r: 28, text: 'Die Finger sind halb unscharf – die Hand wurde als Hintergrund erkannt.' }],
          daneben: 'Da stimmt alles. Schau an die Ränder: Haare, Brille, Hände.', okText: 'Du erkennst die typischen Porträtmodus-Fehler.'
        });
      } },
      { t: 'Stärke wählen', f: function (box, a) {
        return reglerUebung(box, a, {
          auftrag: 'Viele Handys lassen die Unschärfe nachträglich ändern. <b>Stell sie so ein, dass sie echt wirkt.</b>',
          regler: [{ id: 's', label: 'Unschärfe', min: 0, max: 10, step: 0.5, wert: 10, fmt: function (v) { return v.toString().replace('.', ','); } }],
          szene: function (w) { return svg(portraetUnschaerfe(uid('p'), w.s * 1.1, w.s > 7)); },
          bewerte: function (w) {
            if (w.s > 7) return { art: 'schlecht', text: 'Zu stark: Der Hintergrund wirkt wie Brei und die Kanten verraten die Software.' };
            if (w.s < 2) return { art: 'warn', text: 'Kaum Unschärfe – der Hintergrund lenkt noch ab.' };
            return { ok: true, art: 'gut', text: '<b>Glaubwürdig.</b> Hintergrund ruhig, Kanten sauber – so sähe es auch mit großer Kamera aus.' };
          },
          okText: 'Weniger ist mehr: Mittlere Stärke wirkt echt, volle Stärke künstlich.'
        });
      } }
    ]);
  };

  U['nachtmodus'] = function (platz, api) {
    return kette(platz, api, [
      { t: 'Still halten', f: function (box, a) {
        return halteUebung(box, a, {
          auftrag: 'Der Nachtmodus belichtet mehrere Sekunden. <b>Halte den Finger 3 Sekunden ganz still</b> auf dem Kreis – so wie das Handy beim Auslösen.',
          dauer: 3000, ziel: { x: 180, y: 150 }, grenze: 12,
          szene: function (u, fertig) { return nachtSzene(uid('n'), fertig ? u : u * 0.5, fertig && u > 0.08); },
          gut: '<b>Scharf trotz Nacht.</b> Abstützen, ausatmen und warten, bis der Countdown fertig ist.',
          schlecht: '<b>Verwischt.</b> Bewegung während der Belichtung macht Lichter zu Strichen. Abstützen hilft – Mauer, Laterne, Tasche.'
        });
      } },
      { t: 'Wie hell?', f: function (box, a) {
        return reglerUebung(box, a, {
          auftrag: 'Viele Handys lassen die Nachtmodus-Helligkeit einstellen. <b>Finde den Punkt, an dem die Nacht noch nach Nacht aussieht.</b>',
          regler: [{ id: 'n', label: 'Helligkeit', min: 0, max: 100, wert: 95, fmt: function (v) { return v + ' %'; } }],
          szene: function (w) {
            var id = uid('h'), t = w.n / 100;
            return svg(nachtSzene(id, 0, false) + '<rect width="360" height="240" fill="#9fb3c8" opacity="' + f(Math.max(0, t - 0.55) * 1.2) + '" style="mix-blend-mode:screen"/><rect width="360" height="240" fill="#000" opacity="' + f(Math.max(0, 0.3 - t) * 2) + '"/>' +
              (t > 0.75 ? '<filter id="' + id + 'r"><feTurbulence baseFrequency="1.1" seed="2"/><feColorMatrix type="saturate" values="0"/></filter><rect width="360" height="240" filter="url(#' + id + 'r)" opacity="' + f((t - 0.75) * 0.6) + '"/>' : ''));
          },
          bewerte: function (w) {
            if (w.n > 70) return { art: 'warn', text: 'Taghell gerechnet: Der Himmel wird grau, Farben flach, Rauschen sichtbar. Die Stimmung ist weg.' };
            if (w.n < 25) return { art: 'warn', text: 'Zu dunkel – Details in den Häusern verschwinden.' };
            return { ok: true, art: 'gut', text: '<b>Nachtstimmung.</b> Dunkler Himmel, leuchtende Fenster, Details sichtbar – so erinnert man sich an den Abend.' };
          },
          okText: 'Nacht darf dunkel sein. Lieber etwas weniger Helligkeit als ein künstlicher Tag.'
        });
      } }
    ]);
  };

  U['hdr'] = function (platz, api) {
    return reglerUebung(platz, api, {
      auftrag: 'Dunkles Zimmer, helles Fenster. <b>Schieb den HDR-Regler</b> und finde den natürlichen Bereich.',
      regler: [{ id: 'h', label: 'HDR-Stärke', min: 0, max: 100, wert: 0, fmt: function (v) { return v; } }],
      szene: function (w) {
        var t = w.h / 100, id = uid('hd'), aus = klemm(1 - t * 2.2, 0, 1), grau = klemm((t - 0.6) / 0.4, 0, 1);
        var wand = mischF('#5a4a3c', '#8a8178', grau * 0.8 + t * 0.15), boden = mischF('#3d3127', '#7a746c', grau * 0.7 + t * 0.15);
        return svg('<defs>' + Z.streifen(id + 's') + '<filter id="' + id + 'g"><feGaussianBlur stdDeviation="6"/></filter></defs><rect width="360" height="240" fill="' + wand + '"/><rect y="190" width="360" height="50" fill="' + boden + '"/>' +
          '<rect x="190" y="40" width="130" height="120" fill="' + mischF(mischF('#8ec0e6', '#a0b0b8', grau), '#ffffff', aus) + '"/><path d="M190 130q30-24 60-8t70-14v52H190z" fill="' + mischF(mischF('#5f9a4a', '#8a958a', grau), '#ffffff', aus) + '"/>' + Z.wolke(240, 70, 0.7, mischF('#ffffff', '#ffffff', aus)) +
          (aus > 0.6 ? '<rect x="190" y="40" width="130" height="120" fill="url(#' + id + 's)"/>' : '') +
          '<rect x="186" y="36" width="138" height="128" fill="none" stroke="' + mischF('#e9dccb', '#b0a89c', grau) + '" stroke-width="8"/>' +
          (grau > 0.2 ? '<rect x="180" y="30" width="150" height="140" fill="none" stroke="#fff" stroke-width="12" opacity="' + f(grau * 0.5) + '" filter="url(#' + id + 'g)"/>' : '') +
          '<rect x="40" y="130" width="110" height="60" rx="8" fill="' + mischF(mischF('#7a3328', '#8a6a64', grau), '#2a1410', klemm(0.5 - t, 0, 0.5)) + '"/><rect x="60" y="90" width="20" height="40" fill="' + mischF('#b08a50', '#a09080', grau) + '"/>');
      },
      bewerte: function (w) {
        if (w.h < 30) return { art: 'schlecht', text: 'Das Fenster brennt weiß aus (rote Streifen) – draußen ist nichts mehr zu sehen.' };
        if (w.h > 70) return { art: 'warn', text: 'Überzogen: Alles wird grau und flach, um das Fenster entsteht ein heller Saum. Typischer HDR-Look.' };
        return { ok: true, art: 'gut', text: '<b>Natürlich.</b> Draußen sind Himmel und Garten zu sehen, drinnen bleibt das Zimmer schön, Schatten dürfen dunkel sein.' };
      },
      okText: 'HDR soll Kontrast bändigen, nicht wegbügeln.'
    });
  };

  U['raw-formate'] = function (platz, api) { return labor(platz, api, 'raw'); };

  U['serienbild'] = function (platz, api) {
    var id = uid('sp');
    function figur(gid) { return '<g id="' + gid + '"><g transform="translate(180 196)"><circle cy="-70" r="11" fill="#1d1b19"/><path d="M0-58v30M0-28-14 0M0-28 14 0M0-52l-20-18M0-52l20-18" stroke="#1d1b19" stroke-width="8" stroke-linecap="round" fill="none"/></g></g>'; }
    function szene(extra) { return svg('<defs>' + Z.verlauf(id + 'h', ['#86b6dc', '#f2dcc0']) + '</defs><rect width="360" height="240" fill="url(#' + id + 'h)"/><rect y="196" width="360" height="44" fill="#d6c19a"/><path d="M0 196h360" stroke="#b39a7c"/>' + Z.sonne(300, 50, 16) + (extra || '')); }
    function y(t) { return -Math.sin(Math.PI * t) * 92; }
    return timingUebung(platz, api, {
      auftrag: 'Die Figur springt immer wieder. <b>Erwisch sie am höchsten Punkt</b> – erst einzeln, dann mit Serienbild.',
      szene: szene(figur(id)), bewegt: id, dauer: 1500, serie: true, mindestTreffer: 1,
      bahn: function (t) { return { x: 0, y: y(t) }; },
      treffer: function (t) { return Math.abs(t - 0.5) < 0.06; },
      miniatur: function (t) { return '<svg viewBox="0 0 360 240"><rect width="360" height="240" fill="#bcd3e4"/><rect y="196" width="360" height="44" fill="#d6c19a"/><g transform="translate(0 ' + f(y(t)) + ')"><g transform="translate(180 196)"><circle cy="-70" r="13" fill="#1d1b19"/><path d="M0-58v30M0-28-14 0M0-28 14 0M0-52l-20-18M0-52l20-18" stroke="#1d1b19" stroke-width="10" stroke-linecap="round" fill="none"/></g></g></svg>'; },
      gut: '<b>Ganz oben erwischt!</b> Der Moment, in dem die Figur in der Luft steht.',
      schlecht: function (t) { return t < 0.5 ? 'Zu früh – sie steigt noch. Der Gipfel dauert nur einen Wimpernschlag.' : 'Zu spät – sie fällt schon. Probier die Serie.'; },
      serieText: function (n) { return n ? '<b>' + n + ' von 10</b> Bildern zeigen den höchsten Punkt (grün umrandet). Danach suchst du das beste aus und löschst den Rest.' : 'Keins am Gipfel – starte die Serie kurz bevor sie abspringt.'; },
      okText: 'Bei schnellen Momenten: Serienbild halten und hinterher aussortieren.'
    });
  };
