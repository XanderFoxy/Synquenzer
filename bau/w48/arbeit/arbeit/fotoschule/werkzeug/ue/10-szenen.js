
  // ---------- Gezeichnete Bausteine für Szenen (viewBox 360×240) ----------
  var Z = {
    verlauf: function (id, farben, quer) {
      return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (quer ? 1 : 0) + '" y2="' + (quer ? 0 : 1) + '">' + farben.map(function (c, i) {
        return '<stop offset="' + (i / (farben.length - 1)) + '" stop-color="' + c + '"/>'; }).join('') + '</linearGradient>';
    },
    himmel: function (id, oben, unten, h) { return '<defs>' + Z.verlauf(id, [oben, unten]) + '</defs><rect width="360" height="' + (h || 240) + '" fill="url(#' + id + ')"/>'; },
    raster: function (op, farbe) {
      return '<g stroke="' + (farbe || '#fff') + '" stroke-width="1.2" opacity="' + (op == null ? 0.55 : op) + '" pointer-events="none"><path d="M120 0v240M240 0v240M0 80h360M0 160h360"/></g>';
    },
    sonne: function (x, y, r, farbe) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 1.9) + '" fill="' + (farbe || '#ffd699') + '" opacity=".18"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (farbe || '#ffe7b8') + '"/>'; },
    wolke: function (x, y, s, farbe) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + (farbe || '#fff') + '"><ellipse cx="0" cy="0" rx="26" ry="11"/><ellipse cx="-14" cy="3" rx="16" ry="9"/><ellipse cx="16" cy="2" rx="18" ry="10"/><ellipse cx="2" cy="-7" rx="14" ry="10"/></g>';
    },
    berge: function (farbe1, farbe2, y) {
      y = y || 150;
      return '<path d="M0 ' + (y + 10) + ' 50 ' + (y - 40) + ' 95 ' + (y - 5) + ' 150 ' + (y - 62) + ' 215 ' + (y - 8) + ' 262 ' + (y - 44) + ' 320 ' + (y - 4) + ' 360 ' + (y - 26) + 'V240H0Z" fill="' + farbe1 + '"/>' +
        '<path d="M0 ' + (y + 20) + ' 70 ' + (y - 6) + ' 140 ' + (y + 14) + ' 220 ' + (y - 14) + ' 300 ' + (y + 12) + ' 360 ' + (y - 2) + 'V240H0Z" fill="' + farbe2 + '"/>';
    },
    baum: function (x, y, s, farbe) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-3" y="-18" width="6" height="20" fill="#4a3424"/><circle cx="0" cy="-30" r="16" fill="' + (farbe || '#3f6b3a') + '"/><circle cx="-9" cy="-24" r="10" fill="' + (farbe || '#3f6b3a') + '"/><circle cx="10" cy="-23" r="11" fill="' + (farbe || '#3f6b3a') + '"/><circle cx="-4" cy="-36" r="6" fill="#fff" opacity=".09"/></g>';
    },
    person: function (x, y, s, farbe, haut) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-9 0v-22a9 9 0 0 1 18 0V0z" fill="' + (farbe || '#e8553f') + '"/><rect x="-7" y="-2" width="5" height="16" rx="2" fill="#2b2a33"/><rect x="2" y="-2" width="5" height="16" rx="2" fill="#2b2a33"/><circle cy="-38" r="7.5" fill="' + (haut || '#e9b48f') + '"/><path d="M-7.5 -40a7.5 7.5 0 0 1 15 0c-3-3-11-3-15 0z" fill="#3a2a20"/></g>';
    },
    leuchtturm: function (x, y, s) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-10 0-6.5-58h13L10 0z" fill="#f3ede4"/><path d="M-9.2-12h18.4l-.7-11H-8.5zM-7.6-35h15.2l-.6-10H-7z" fill="#e8553f"/><rect x="-8" y="-68" width="16" height="10" fill="#2b2a33"/><rect x="-5" y="-66" width="10" height="7" fill="#ffd699"/><path d="M-10-68h20l-10-9z" fill="#e8553f"/><rect x="-14" y="-1" width="28" height="5" rx="2" fill="#5c5750"/></g>';
    },
    haus: function (x, y, s, wand, dach, licht) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-20" y="-28" width="40" height="28" fill="' + (wand || '#d9cbb4') + '"/><path d="M-24-28 0-48l24 20z" fill="' + (dach || '#8e3b2e') + '"/><rect x="-13" y="-20" width="9" height="9" fill="' + (licht || '#5b6f86') + '"/><rect x="4" y="-20" width="9" height="9" fill="' + (licht || '#5b6f86') + '"/><rect x="-4" y="-12" width="8" height="12" fill="#5a3c2a"/></g>';
    },
    vogel: function (x, y, s, farbe) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')" d="M-10 0q5-6 10 0q5-6 10 0" fill="none" stroke="' + (farbe || '#2b2a33') + '" stroke-width="2.4" stroke-linecap="round"/>'; },
    boot: function (x, y, s) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-22 0h44l-7 9h-30z" fill="#7a4f17"/><path d="M0 0V-34L20-3z" fill="#f3ede4"/><path d="M-2-2V-28L-17-2z" fill="#e9dccb"/></g>';
    },
    // Kugel mit Licht aus Winkel w (Grad, 0 = rechts, -90 = oben), weich 0..1
    kugel: function (id, cx, cy, r, w, weich, farbe) {
      var a = w * Math.PI / 180, lx = 0.5 + Math.cos(a) * 0.32, ly = 0.5 + Math.sin(a) * 0.32;
      var sx = cx - Math.cos(a) * r * 0.9, sy = cy + r * 0.95;
      return '<defs><radialGradient id="' + id + '" cx="' + f(lx) + '" cy="' + f(ly) + '" r="' + (0.75 + weich * 0.25) + '"><stop offset="0" stop-color="#fff6e8"/><stop offset="' + (0.12 + weich * 0.25) + '" stop-color="' + (farbe || '#e2a35e') + '"/><stop offset="' + (0.75 + weich * 0.1) + '" stop-color="#5a3412"/><stop offset="1" stop-color="#2a170a"/></radialGradient>' +
        '<filter id="' + id + 'f" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="' + f(1 + weich * 9) + '"/></filter></defs>' +
        '<ellipse cx="' + f(sx) + '" cy="' + f(sy) + '" rx="' + f(r * (1 + weich * 0.5)) + '" ry="' + f(r * 0.26) + '" fill="#000" opacity="' + f(0.55 - weich * 0.25) + '" filter="url(#' + id + 'f)"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="url(#' + id + ')"/>';
    },
    // einfaches Gesicht, Licht von Winkel w (Grad, 0 = rechts im Bild), staerke 0..1, flach = gleichmäßig
    gesicht: function (id, cx, cy, s, w, staerke, opt) {
      opt = opt || {};
      var a = w * Math.PI / 180, lx = 0.5 + Math.cos(a) * 0.38, ly = 0.45 + Math.sin(a) * 0.3, st = staerke == null ? 1 : staerke;
      var haut = opt.haut || '#e3ac85', schatten = opt.schatten || '#6b3f2a';
      return '<defs><radialGradient id="' + id + '" cx="' + f(lx) + '" cy="' + f(ly) + '" r="' + f(0.95 - st * 0.25) + '"><stop offset="0" stop-color="#ffe3cc"/><stop offset=".45" stop-color="' + haut + '"/><stop offset="1" stop-color="' + (st > 0.2 ? schatten : haut) + '"/></radialGradient></defs>' +
        '<g transform="translate(' + cx + ' ' + cy + ') scale(' + s + ')">' +
        '<path d="M-34 60c4-22 16-30 34-30s30 8 34 30z" fill="' + (opt.hemd || '#3c5a7a') + '"/><rect x="-9" y="16" width="18" height="18" fill="' + haut + '"/><rect x="-9" y="16" width="18" height="18" fill="url(#' + id + ')"/>' +
        '<ellipse cx="0" cy="0" rx="25" ry="31" fill="url(#' + id + ')"/>' +
        '<path d="M-26-6c-2-24 12-34 26-34s30 10 26 34c-3-12-10-20-26-20s-23 8-26 20z" fill="' + (opt.haar || '#3a2a20') + '"/>' +
        '<ellipse cx="-9" cy="-2" rx="3.4" ry="2.2" fill="#2b1d16"/><ellipse cx="9" cy="-2" rx="3.4" ry="2.2" fill="#2b1d16"/>' +
        '<path d="M0 0v10l-3 2" fill="none" stroke="#8a5238" stroke-width="1.6" stroke-linecap="round" opacity=".7"/><path d="M-7 18q7 4 14 0" fill="none" stroke="#8a3c32" stroke-width="2" stroke-linecap="round"/>' +
        (opt.dreieck ? '<path d="M' + (opt.dreieck * -13) + ' 3l' + (opt.dreieck * 5) + ' 9-' + (opt.dreieck * 6) + ' 0z" fill="#ffe3cc" opacity=".55"/>' : '') + '</g>';
    },
    hund: function (x, y, s, kopf) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="0" cy="0" rx="34" ry="20" fill="#b9874f"/><rect x="-28" y="8" width="9" height="24" rx="4" fill="#9a6d3c"/><rect x="18" y="8" width="9" height="24" rx="4" fill="#9a6d3c"/><path d="M-32-4q-18-8-16-26" fill="none" stroke="#b9874f" stroke-width="7" stroke-linecap="round"/>' +
        '<g transform="translate(30 -16) rotate(' + (kopf || 0) + ')"><ellipse cx="6" cy="0" rx="18" ry="16" fill="#c9965c"/><ellipse cx="18" cy="6" rx="9" ry="7" fill="#e5c392"/><circle cx="25" cy="4" r="3.2" fill="#2b1d16"/><path d="M-4-10q-6 16 4 22" fill="#7a5530"/><circle cx="10" cy="-4" r="2.8" fill="#2b1d16"/><circle cx="10.8" cy="-4.8" r=".9" fill="#fff"/></g></g>';
    },
    streifen: function (id, farbe) { // Warnstreifen (z. B. für ausgebrannte Flächen)
      return '<pattern id="' + id + '" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="10" fill="' + (farbe || '#e8553f') + '" opacity=".75"/></pattern>';
    },
    text: function (x, y, t, gr, farbe, anker) { return '<text x="' + x + '" y="' + y + '" font-size="' + (gr || 13) + '" font-weight="700" fill="' + (farbe || '#fff') + '" text-anchor="' + (anker || 'middle') + '" font-family="-apple-system,Segoe UI,Roboto,sans-serif">' + esc(t) + '</text>'; },
    griff: function (x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 26) + '" fill="#fff" fill-opacity="0"/>'; }
  };
  function mischF(a, b, t) { // Hex-Farben mischen
    var pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16), r = [16, 8, 0].map(function (s) { var x = (pa >> s) & 255, y = (pb >> s) & 255; return Math.round(x + (y - x) * t); });
    return '#' + r.map(function (v) { return (v < 16 ? '0' : '') + v.toString(16); }).join('');
  }
  function hell(c, ev) { // Farbe um ev Blendenstufen heller/dunkler, an Weiß begrenzt
    var p = parseInt(c.slice(1), 16), k = Math.pow(2, ev);
    return '#' + [16, 8, 0].map(function (s) { var v = Math.min(255, Math.round(((p >> s) & 255) * k)); return (v < 16 ? '0' : '') + v.toString(16); }).join('');
  }
  function reihe(t, stufen) { for (var i = stufen.length - 1; i >= 0; i--) if (t >= stufen[i][0]) return stufen[i]; return stufen[0]; }
