
  // ================= Kapitel Bearbeitung =================
  U['bearbeitung-reihenfolge'] = function (platz, api) {
    return kette(platz, api, [
      { t: 'Reihenfolge', f: function (box, a) {
        return sortierUebung(box, a, {
          auftrag: 'Neun Bearbeitungsschritte liegen durcheinander. <b>Bring sie in die Reihenfolge, in der Profis arbeiten.</b>',
          karten: [{ t: 'Auswählen', k: 'nur das beste Bild der Serie', farbe: '#b9a2e0' }, { t: 'Gerade richten', k: 'Horizont, senkrechte Kanten', farbe: '#86b6dc' }, { t: 'Zuschneiden', k: 'Ausschnitt und Seitenverhältnis', farbe: '#86b6dc' },
            { t: 'Licht', k: 'Belichtung, Kontrast, Lichter, Tiefen', farbe: '#f2b25a' }, { t: 'Farbe', k: 'Weißabgleich, Sättigung', farbe: '#f2b25a' }, { t: 'Lokale Korrekturen', k: 'Himmel, Gesicht, einzelne Bereiche', farbe: '#92cc9c' },
            { t: 'Dodge and Burn', k: 'Licht und Schatten fein malen', farbe: '#92cc9c' }, { t: 'Schärfe', k: 'hängt von der Ausgabegröße ab', farbe: '#e8553f' }, { t: 'Export', k: 'Format, Größe, Standort', farbe: '#e8553f' }],
          gut: '<b>Profi-Reihenfolge.</b> Jeder Schritt baut auf dem vorigen auf – Schärfe und Export kommen zuletzt.',
          tipp: 'Erst die Form (auswählen, gerade, Ausschnitt), dann Licht vor Farbe, dann die Details.'
        });
      } },
      { t: 'Gerade und zuschneiden', f: function (box, a) {
        var V = [[3, 2], [4, 5], [1, 1], [16, 9]];
        return reglerUebung(box, a, {
          auftrag: 'Jetzt praktisch: <b>Richte das Bild gerade</b> und wähle einen <b>Ausschnitt</b>, der zum Ziel passt (z. B. 4:5 hochkant für ein soziales Netzwerk).',
          regler: [{ id: 'w', label: 'Gerade richten', min: -6, max: 6, step: 0.1, wert: 2.6, fmt: function (v) { return (v > 0 ? '+' : '') + v.toFixed(1).replace('.', ',') + '°'; } }, { id: 'z', label: 'Enger', min: 0, max: 40, wert: 0, fmt: function (v) { return v + ' %'; } }],
          schalter: [{ id: 'v', label: 'Format', optionen: ['3:2', '4:5', '1:1', '16:9'], wert: 0 }],
          szene: function (w) {
            var id = uid('cr'), v = V[w.v], s = 1 - w.z / 100, bw, bh;
            if (v[0] / v[1] > 1.5) { bw = 340 * s; bh = bw * v[1] / v[0]; } else { bh = 220 * s; bw = bh * v[0] / v[1]; }
            var x = 180 - bw / 2 + (w.z ? 22 * w.z / 40 : 0), y = 120 - bh / 2;
            return svg('<g transform="rotate(' + f(w.w) + ' 180 120) translate(180 120) scale(1.12) translate(-180 -120)">' + Z.himmel(id, '#9fc6e2', '#f2e3c8', 150) + '<rect y="150" width="360" height="90" fill="#6d9a58"/><path d="M0 150h360" stroke="#e7efe0"/>' + Z.baum(250, 152, 1.6) + Z.person(214, 170, 0.8, '#e8553f') +
              '<rect x="10" y="10" width="40" height="30" fill="#e8553f"/><path d="M20 40v110" stroke="#5a5249" stroke-width="4"/></g>' +
              '<path fill-rule="evenodd" d="M0 0h360v240H0z M' + f(x) + ' ' + f(y) + 'h' + f(bw) + 'v' + f(bh) + 'h' + f(-bw) + 'z" fill="#000" opacity=".62"/><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(bw) + '" height="' + f(bh) + '" fill="none" stroke="#fff" stroke-width="2"/>' +
              '<path d="M' + f(x + bw / 3) + ' ' + f(y) + 'v' + f(bh) + 'M' + f(x + bw * 2 / 3) + ' ' + f(y) + 'v' + f(bh) + 'M' + f(x) + ' ' + f(y + bh / 3) + 'h' + f(bw) + 'M' + f(x) + ' ' + f(y + bh * 2 / 3) + 'h' + f(bw) + '" stroke="#fff" stroke-width=".8" opacity=".6"/>');
          },
          bewerte: function (w) {
            if (Math.abs(w.w) >= 0.5) return { art: 'warn', text: 'Zuerst gerade richten: Der Horizont kippt noch um ' + Math.abs(w.w).toFixed(1).replace('.', ',') + '°.' };
            if (w.v === 0 && w.z < 14) return { art: '', text: 'Gerade! Jetzt zuschneiden: Format wählen und etwas enger – das rote Schild oben links muss weg.' };
            if (w.z < 14) return { art: 'warn', text: 'Gutes Format. Noch etwas enger, damit das Schild am Rand verschwindet.' };
            return { ok: true, art: 'gut', text: '<b>Sauber.</b> Gerade, störender Rand weg, die Person steht nahe am Drittel.' };
          },
          okText: 'Erst gerade, dann Ausschnitt – danach erst Licht und Farbe.'
        });
      } }
    ]);
  };
  U['bearbeitung-licht'] = function (platz, api) { return labor(platz, api, 'licht'); };
  U['bearbeitung-farbe'] = function (platz, api) { return labor(platz, api, 'farbe'); };
  U['bearbeitung-lokal'] = function (platz, api) { return labor(platz, api, 'lokal'); };
  U['bearbeitung-dodge-burn'] = function (platz, api) { return labor(platz, api, 'dodge'); };
  U['bearbeitung-schaerfe'] = function (platz, api) { return labor(platz, api, 'schaerfe'); };

  U['bearbeitung-export'] = function (platz, api) {
    var ZIELE = [
      { t: 'Nachricht', f: 'JPEG', g: 'verkleinert, lange Seite etwa 2000 px', r: 'sRGB', q: 'hoch (etwa 80–90 %)', h: 'Messenger verkleinern oft selbst. Ein kleineres Bild geht schneller raus und spart Datenvolumen.' },
      { t: 'Soziales Netzwerk', f: 'JPEG', g: 'so, wie die Plattform in ihrer Hilfe empfiehlt (ändert sich öfter)', r: 'sRGB', q: 'hoch', h: 'Format vorher wählen, z. B. 4:5 hochkant oder 1:1. Größer hochladen bringt meist nichts – die Plattform rechnet ohnehin herunter.' },
      { t: 'Webseite', f: 'JPEG (oder WebP, wenn die Seite es kann)', g: 'passend zur Anzeigebreite, z. B. 1600–2400 px für bildschirmbreite Bilder', r: 'sRGB', q: 'mittel bis hoch', h: 'Kleine Dateien laden schneller. Mit Bildbeschreibung (Alt-Text) für alle, die das Bild nicht sehen.' },
      { t: 'Druck', f: 'JPEG in höchster Qualität (oder TIFF, wenn der Dienst es annimmt)', g: 'volle Auflösung; Faustregel 300 ppi bei Druckgröße – für 20 × 30 cm etwa 2362 × 3543 px', r: 'sRGB, außer der Druckdienst verlangt etwas anderes', q: 'höchste', h: 'Vorher auf einem hellen Bildschirm prüfen: Gedruckt wirkt ein Bild meist dunkler als am Handy.' },
      { t: 'Archiv', f: 'Original behalten (HEIF, JPEG oder RAW/DNG)', g: 'volle Größe', r: 'wie aufgenommen', q: 'unverändert', h: 'Nie nur die kleine Kopie aufheben. Bearbeitungen in guten Apps sind zerstörungsfrei – das Original bleibt.' }
    ];
    var h = huelle(platz, 'Klick-Assistent: <b>Wofür ist das Bild?</b> Du bekommst die passende Export-Einstellung. Es wird nichts hochgeladen.');
    var wahl = -1, ort = false;
    h.szene.style.display = 'none';
    function zeige() {
      var z = ZIELE[wahl];
      h.steuer.innerHTML = '<div class="chips" data-ziel>' + ZIELE.map(function (x, i) { return '<button type="button" class="chip" data-i="' + i + '" aria-pressed="' + (i === wahl) + '">' + x.t + '</button>'; }).join('') + '</div>' +
        (z ? '<div class="karte export-karte"><h3>' + esc(z.t) + '</h3><dl><dt>Format</dt><dd>' + esc(z.f) + '</dd><dt>Größe</dt><dd>' + esc(z.g) + '</dd><dt>Farbraum</dt><dd>' + esc(z.r) + '</dd><dt>Qualität</dt><dd>' + esc(z.q) + '</dd></dl><p class="klein leise" style="margin:6px 0 0">' + esc(z.h) + '</p></div>' +
          '<div class="schalter-zeile"><span>Standort beim Teilen entfernen</span><button type="button" class="schalter" role="switch" data-ort aria-checked="' + ort + '" aria-label="Standort entfernen"></button></div>' +
          '<button type="button" class="knopf haupt breit" data-export>Probe-Export</button>' : '');
      rueck(h.rueck, '', z ? 'In der Teilen-Ansicht der meisten Handys findest du „Optionen“ – dort lässt sich der Standort abschalten.' : 'Wähle oben ein Ziel.');
    }
    h.steuer.addEventListener('click', function (e) {
      var c = e.target.closest('[data-ziel] .chip'); if (c) { wahl = +c.dataset.i; zeige(); return; }
      var o = e.target.closest('[data-ort]'); if (o) { ort = !ort; o.setAttribute('aria-checked', ort); return; }
      if (e.target.closest('[data-export]')) {
        if (!ort) { rueck(h.rueck, 'warn', '<b>Halt:</b> Der Standort steckt noch in der Datei. Bei Fotos von zu Hause verrät er deine Adresse. Schalter oben an.'); return; }
        rueck(h.rueck, 'gut', '<b>Bereit:</b> ' + esc(ZIELE[wahl].t) + ' – ' + esc(ZIELE[wahl].f) + ', ' + esc(ZIELE[wahl].r) + ', ohne Standort. Das Original bleibt unverändert.');
        erfolgZeigen(h, api, 'Richtig exportiert: passendes Format, passende Größe, kein Standort.');
      }
    });
    zeige();
    return {};
  };
