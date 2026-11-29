/* Fotoschule – gezeichnete Piktogramme und Abzeichen (eigene SVG-Grafiken, keine fremden Bilder). */
(function () {
  'use strict';
  var W = '#ffd699';
  var P = {
    linse: '<circle cx="24" cy="16" r="11"/><circle cx="24" cy="16" r="6"/><path d="M19 11.5a6 6 0 0 1 4-1.8" stroke="' + W + '"/><path d="M37 5l3-2M38 9h4" opacity=".6"/>',
    raster: '<rect x="6" y="3" width="36" height="26" rx="2"/><path d="M18 3v26M30 3v26M6 11.7h36M6 20.3h36" opacity=".45"/><path d="M8 19 40 14" stroke="' + W + '" stroke-width="2.4"/>',
    fokus: '<path d="M10 9V5h4M26 5h4v4M30 23v4h-4M14 27h-4v-4"/><circle cx="20" cy="16" r="3.5" fill="' + W + '" stroke="none"/><path d="M38 7v18"/><circle cx="38" cy="12" r="3" fill="' + W + '" stroke="none"/>',
    belichtung: '<circle cx="18" cy="16" r="6"/><path d="M18 5v3M18 24v3M7 16h3M26 16h3M10.5 8.5l2 2M23.5 21.5l2 2M10.5 23.5l2-2M23.5 10.5l2-2"/><path d="M34 11h8M38 7v8M34 22h8" stroke="' + W + '"/>',
    zoom: '<circle cx="15" cy="15" r="8"/><path d="m21 21 5 5"/><rect x="30" y="8" width="12" height="12"/><path d="M30 12h12M30 16h12M34 8v12M38 8v12" opacity=".5"/>',
    drittel: '<rect x="6" y="3" width="36" height="26" rx="2"/><path d="M18 3v26M30 3v26M6 11.7h36M6 20.3h36" opacity=".45"/><circle cx="30" cy="11.7" r="3.4" fill="' + W + '" stroke="none"/>',
    spirale: '<rect x="6" y="3" width="36" height="26" rx="2" opacity=".45"/><path d="M6 29A22 22 0 0 1 28 7a14 14 0 0 1 14 14 8.6 8.6 0 0 1-8.6 8.6 5.3 5.3 0 0 1-5.3-5.3 3.3 3.3 0 0 1 3.3-3.3" stroke="' + W + '"/>',
    horizont: '<path d="M4 18h40" stroke="' + W + '" stroke-width="2.2"/><path d="M10 18 18 10l6 6 5-4 9 6" opacity=".7"/><rect x="16" y="23" width="16" height="6" rx="3"/><circle cx="24" cy="26" r="1.6" fill="#f2b25a"/>',
    linien: '<path d="M2 30 22 8M46 30 26 8M14 30l9-22M34 30 25 8"/><circle cx="24" cy="7" r="2.6" fill="' + W + '" stroke="none"/>',
    rahmen: '<path d="M8 30V13a16 10 0 0 1 32 0v17"/><path d="M4 30h40"/><rect x="20" y="16" width="8" height="11" fill="' + W + '" stroke="none" opacity=".85"/>',
    symmetrie: '<path d="M24 2v28" stroke-dasharray="2 3" opacity=".6"/><path d="M10 28V14l14-10 14 10v14z"/><path d="M19 28v-8h10v8"/>',
    tiefe: '<path d="M2 26c8-6 14-6 22-2s14 4 22-2"/><path d="M2 18c10-8 18-8 26-3s12 3 18-1" opacity=".6"/><path d="M2 11c8-5 16-5 24-2s12 2 20-2" opacity=".35"/><path d="M8 30V21l3-4 3 4v9" stroke="' + W + '"/>',
    leer: '<rect x="4" y="3" width="40" height="26" rx="2" opacity=".5"/><circle cx="34" cy="19" r="2.6" fill="' + W + '" stroke="none"/><path d="M34 22v5"/>',
    blick: '<path d="M8 26c0-6 2-13 8-13 4 0 6 3 6 5l2 2-2 1v2c0 2-2 2-4 2v1"/><path d="M28 16h14M38 12l4 4-4 4" stroke="' + W + '"/>',
    perspektive: '<path d="M3 16c5-6 10-9 15-9s10 3 15 9c-5 6-10 9-15 9S8 22 3 16z"/><circle cx="18" cy="16" r="4" fill="' + W + '" stroke="none"/><path d="M42 3v10M39 6l3-3 3 3M42 29V19M39 26l3 3 3-3"/>',
    tag: '<path d="M4 26h40"/><path d="M8 26a16 16 0 0 1 32 0" stroke-dasharray="2 3" opacity=".6"/><circle cx="24" cy="10" r="4" fill="' + W + '" stroke="none"/><circle cx="10" cy="21" r="2.2" fill="#f2b25a" stroke="none" opacity=".6"/>',
    stunde: '<path d="M4 21h40"/><path d="M14 21a10 10 0 0 1 20 0" fill="#f2b25a" fill-opacity=".35"/><path d="M9 25.5h30M15 29.5h18" opacity=".5"/><path d="M40 5a4 4 0 1 0 3 6 3.4 3.4 0 0 1-3-6z" stroke="#86b6dc"/>',
    kugel: '<circle cx="27" cy="18" r="10"/><circle cx="23" cy="14" r="3" fill="' + W + '" stroke="none"/><circle cx="6" cy="6" r="2.6" fill="' + W + '" stroke="none"/><path d="M9 8l6 3" stroke="' + W + '" stroke-dasharray="1.5 2.5"/>',
    weich: '<circle cx="20" cy="14" r="8"/><ellipse cx="29" cy="25" rx="12" ry="3" fill="#f2b25a" fill-opacity=".28" stroke="none"/><path d="M4 28h40" opacity=".5"/>',
    gegenlicht: '<circle cx="31" cy="11" r="6.5" fill="' + W + '" stroke="none"/><path d="M17 30v-8c0-3 2-5 4.5-5s4.5 2 4.5 5v8"/><circle cx="21.5" cy="12.5" r="3.2"/>',
    fenster: '<rect x="4" y="4" width="14" height="20" rx="1"/><path d="M11 4v20M4 14h14" opacity=".6"/><path d="M18 8l13 6M18 20l13 1" stroke="' + W + '" opacity=".7"/><circle cx="36" cy="16" r="5"/>',
    reflektor: '<circle cx="12" cy="16" r="9" fill="' + W + '" fill-opacity=".2"/><circle cx="35" cy="16" r="6"/><path d="M21 16h7" stroke="' + W + '" stroke-dasharray="2 2"/>',
    portraet: '<circle cx="24" cy="12" r="6"/><path d="M12 30c1-7 6-11 12-11s11 4 12 11"/><path d="M4 4h6M4 4v6M44 4h-6M44 4v6" opacity=".5"/>',
    bokeh: '<circle cx="24" cy="12" r="6"/><path d="M13 30c1-7 6-10 11-10s10 3 11 10"/><circle cx="7" cy="8" r="3" opacity=".5"/><circle cx="41" cy="10" r="4" opacity=".4"/><circle cx="40" cy="24" r="2.5" opacity=".5"/>',
    mond: '<path d="M30 6a10 10 0 1 0 8 15A8 8 0 0 1 30 6z" fill="' + W + '" fill-opacity=".25"/><path d="M10 8h.01M14 23h.01M7 16h.01" stroke-width="3"/>',
    hdr: '<rect x="4" y="4" width="40" height="24" rx="2"/><rect x="26" y="8" width="12" height="14" fill="' + W + '" stroke="none"/><path d="M8 28V18h10v10" opacity=".6"/>',
    raw: '<rect x="4" y="5" width="18" height="22" rx="2"/><path d="M4 10.5h18M4 16h18M4 21.5h18" opacity=".7"/><rect x="26" y="5" width="18" height="22" rx="2"/><path d="M28 9h14M28 13h14M28 17h14M28 21h14" stroke-width="3.6" opacity=".22"/>',
    serie: '<rect x="4" y="9" width="16" height="18" rx="2" opacity=".4"/><rect x="12" y="7" width="16" height="18" rx="2" opacity=".7"/><rect x="20" y="5" width="16" height="18" rx="2"/><path d="M40 10l4 4-4 4" stroke="' + W + '"/>',
    gruppe: '<circle cx="14" cy="13" r="4"/><circle cx="24" cy="10" r="4.5"/><circle cx="34" cy="13" r="4"/><path d="M6 28c1-5 4-8 8-8M42 28c-1-5-4-8-8-8M15 28c1-6 4-10 9-10s8 4 9 10"/>',
    berg: '<path d="M2 28 16 10l8 10 6-6 16 14z"/><circle cx="36" cy="7" r="3" fill="' + W + '" stroke="none"/>',
    strasse: '<rect x="17" y="2" width="14" height="28" fill="' + W + '" fill-opacity=".22" stroke="none"/><circle cx="24" cy="9" r="3"/><path d="M24 12v8l-4 8M24 20l4 8M20 15h8"/>',
    essen: '<circle cx="24" cy="16" r="12"/><circle cx="24" cy="16" r="7" opacity=".5"/><path d="M6 6v20M42 6v20M40 6v6h4V6"/>',
    produkt: '<path d="M4 6v14a10 10 0 0 0 10 10h30" opacity=".5"/><path d="M22 28V14l2-3V6h4v5l2 3v14z"/>',
    nacht: '<path d="M2 24c10-2 18-8 26-8s12 2 18 0" stroke="#e8553f"/><path d="M2 28c10-2 18-6 26-6s12 2 18 1" stroke="' + W + '"/><path d="M8 6h.01M30 4h.01M40 10h.01" stroke-width="3"/>',
    wasser: '<path d="M10 2v14M16 2v16M22 2v14" opacity=".8"/><path d="M4 22c4-2 8 2 12 0s8-2 12 0 8 2 12 0" stroke="#86b6dc"/><path d="M4 28c4-2 8 2 12 0s8-2 12 0 8 2 12 0" stroke="#86b6dc" opacity=".6"/><circle cx="36" cy="10" r="3"/>',
    tier: '<path d="M14 26c-3-2-4-6-4-10l2-10 6 5h12l6-5 2 10c0 4-1 8-4 10-3 2-6 3-10 3s-7-1-10-3z"/><circle cx="19" cy="17" r="1.6" fill="#f2b25a"/><circle cx="29" cy="17" r="1.6" fill="#f2b25a"/>',
    karten: '<rect x="6" y="4" width="22" height="7" rx="2"/><rect x="12" y="13" width="22" height="7" rx="2" stroke="' + W + '"/><rect x="18" y="22" width="22" height="7" rx="2"/>',
    histo: '<path d="M4 28V22l4-4 4 2 4-8 4 4 4-10 4 6 4-2 4 8 4 4 4 6z" fill="#f2b25a" fill-opacity=".25"/><path d="M4 28h40"/><path d="M44 4v24" stroke="#e8553f" stroke-dasharray="2 2"/>',
    farbe: '<rect x="4" y="12" width="40" height="8" rx="4"/><path d="M8 16h8" stroke="#86b6dc" stroke-width="4"/><path d="M32 16h8" stroke="#f2b25a" stroke-width="4"/><circle cx="24" cy="16" r="5" fill="#f3ede4" stroke="none"/>',
    maske: '<rect x="4" y="4" width="40" height="24" rx="2"/><path d="M5 5h38v9H5z" fill="#e8553f" fill-opacity=".35" stroke="none"/><path d="M30 26l10-12" stroke="' + W + '" stroke-width="3"/>',
    pinsel: '<circle cx="20" cy="16" r="10"/><path d="M14 10a8 8 0 0 1 6-2" stroke="' + W + '" stroke-width="3"/><path d="M26 22a8 8 0 0 1-6 2" stroke="#6a5038" stroke-width="3"/><path d="M34 26 44 6"/><path d="M32 28l2-2" stroke-width="4"/>',
    scharf: '<path d="M4 17c6-7 13-10 20-10s14 3 20 10c-6 7-13 10-20 10S10 24 4 17z"/><circle cx="24" cy="17" r="6"/><circle cx="24" cy="17" r="2.5" fill="#f2b25a" stroke="none"/><path d="M10 10 8 7M16 7.5 15 4M24 6.5V3M32 7.5 33 4M38 10l2-3"/>',
    export: '<rect x="8" y="10" width="20" height="18" rx="2"/><path d="M22 18 40 4M32 4h8v8" stroke="' + W + '"/>',
    stativ: '<rect x="16" y="2" width="16" height="8" rx="2"/><path d="M24 10v6M24 16 12 30M24 16l12 14M24 16v14"/>',
    lampe: '<path d="M10 4h12l4 10H6z"/><path d="M16 14v14M10 28h12"/><path d="M28 12l12 4M28 8l12-2" stroke="' + W + '" opacity=".7"/>',
    stern: '<rect x="4" y="4" width="12" height="9" rx="1" opacity=".45"/><rect x="18" y="4" width="12" height="9" rx="1" opacity=".45"/><rect x="32" y="4" width="12" height="9" rx="1" opacity=".45"/><rect x="4" y="19" width="12" height="9" rx="1" opacity=".45"/><rect x="18" y="19" width="12" height="9" rx="1" stroke="#e8553f" stroke-width="2.4"/><rect x="32" y="19" width="12" height="9" rx="1" opacity=".45"/>'
  };
  var LEKTION = {
    'linse-und-halten': 'linse', 'raster-und-wasserwaage': 'raster', 'fokus-belichtung-sperren': 'fokus', 'belichtungskorrektur': 'belichtung',
    'objektiv-statt-digitalzoom': 'zoom', 'drittelregel': 'drittel', 'goldener-schnitt': 'spirale', 'horizont-gerade': 'horizont',
    'fuehrende-linien': 'linien', 'rahmen-im-bild': 'rahmen', 'symmetrie': 'symmetrie', 'vordergrund-tiefe': 'tiefe', 'negativraum': 'leer',
    'blickrichtung': 'blick', 'perspektive-wechseln': 'perspektive', 'licht-ueber-den-tag': 'tag', 'goldene-blaue-stunde': 'stunde',
    'lichtrichtung': 'kugel', 'weiches-hartes-licht': 'weich', 'gegenlicht': 'gegenlicht', 'fensterlicht-portraet': 'fenster',
    'reflektor-alltag': 'reflektor', 'portraetmodus-grenzen': 'bokeh', 'nachtmodus': 'mond', 'hdr': 'hdr', 'raw-formate': 'raw',
    'serienbild': 'serie', 'genre-portraet': 'portraet', 'genre-gruppenfoto': 'gruppe', 'genre-landschaft': 'berg', 'genre-strasse': 'strasse',
    'genre-essen': 'essen', 'genre-produkt': 'produkt', 'genre-nacht': 'nacht', 'genre-bewegung': 'wasser', 'genre-haustiere': 'tier',
    'bearbeitung-reihenfolge': 'karten', 'bearbeitung-licht': 'histo', 'bearbeitung-farbe': 'farbe', 'bearbeitung-lokal': 'maske',
    'bearbeitung-dodge-burn': 'pinsel', 'bearbeitung-schaerfe': 'scharf', 'bearbeitung-export': 'export',
    'ausruestung-stativ-ausloeser': 'stativ', 'ausruestung-licht-guenstig': 'lampe', 'abschluss-auswahl-serie': 'stern'
  };
  var KAPITEL = { grundlagen: 'linse', bildaufbau: 'drittel', licht: 'kugel', kamera: 'fokus', genres: 'portraet', bearbeitung: 'pinsel', ausruestung: 'stativ', abschluss: 'stern' };
  function pikto(schluessel, farbe) {
    return '<svg class="pikto" viewBox="0 0 48 32" fill="none" stroke="' + (farbe || '#f2b25a') + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[schluessel] || P.linse) + '</svg>';
  }
  var nid = 0;
  // Abzeichen: Medaille mit Band; verdient = warmes Metall, sonst graue Umrisslinie
  function abzeichen(schluessel, verdient, nummer) {
    var g = 'ab' + (++nid);
    var innen = P[schluessel] || P.stern;
    if (verdient) {
      return '<svg class="abz" viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="' + g + '" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#fff0c8"/><stop offset=".5" stop-color="#f2b25a"/><stop offset="1" stop-color="#8a5418"/></radialGradient></defs>' +
        '<path d="M20 44 14 62l9-4 5 6 4-16M44 44l6 18-9-4-5 6-4-16" fill="#e8553f"/>' +
        '<circle cx="32" cy="28" r="25" fill="url(#' + g + ')"/><circle cx="32" cy="28" r="20.5" fill="none" stroke="#7a4f17" stroke-width="1.2" stroke-dasharray="2 2.4"/>' +
        '<g transform="translate(12 12) scale(.833)" fill="none" stroke="#3a2408" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">' + innen.replace(/stroke="[^"]+"/g, '').replace(/fill="(?!none)[^"]+"/g, 'fill="#3a2408"') + '</g>' +
        (nummer ? '<text x="32" y="50" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="7" font-weight="700" fill="#3a2408">' + nummer + '</text>' : '') + '</svg>';
    }
    return '<svg class="abz" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="28" r="25" fill="#1d1b19" stroke="#4a443d" stroke-width="1.5" stroke-dasharray="3 3"/>' +
      '<g transform="translate(12 12) scale(.833)" fill="none" stroke="#5d564d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".9">' + innen.replace(/stroke="[^"]+"/g, '').replace(/fill="(?!none)[^"]+"/g, 'fill="#5d564d"') + '</g>' +
      (nummer ? '<text x="32" y="50" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="7" font-weight="700" fill="#6d665c">' + nummer + '</text>' : '') + '</svg>';
  }
  // Fettstift-Kreis wie auf einem Kontaktbogen (für erledigte Bilder)
  var STIFT = '<svg class="stift" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M10 52C6 24 38 8 66 10s32 30 24 52-46 32-68 18S0 36 22 20" fill="none" stroke="#e8553f" stroke-width="2.6" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity=".9"/></svg>';
  var HAKEN = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="#e8553f" stroke-width="2.4" stroke-dasharray="90 8"/><path d="M11 21l6 6 13-14" fill="none" stroke="#e8553f" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var STEMPEL = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="none" stroke="#92cc9c" stroke-width="2.5"/><circle cx="24" cy="24" r="16" fill="rgba(146,204,156,.18)"/><path d="M15 25l6 6 12-13" fill="none" stroke="#c9f0cf" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  window.FS = window.FS || {};
  window.FS.bilder = { pikto: pikto, abzeichen: abzeichen, LEKTION: LEKTION, KAPITEL: KAPITEL, STIFT: STIFT, HAKEN: HAKEN, STEMPEL: STEMPEL,
    pfeilR: '<svg class="pfeil" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    pfeilL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    tipp: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4a8 8 0 0 0-5 14.3c.8.7 1.3 1.6 1.3 2.7v1h7.4v-1c0-1.1.5-2 1.3-2.7A8 8 0 0 0 16 4z" fill="#f2b25a"/><path d="M12.5 25h7M13.5 28h5" stroke="#f2b25a" stroke-width="2" stroke-linecap="round"/></svg>',
    fehler: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4 29 27H3z" fill="none" stroke="#e8553f" stroke-width="2.2" stroke-linejoin="round"/><path d="M16 12v7" stroke="#e8553f" stroke-width="2.6" stroke-linecap="round"/><circle cx="16" cy="23" r="1.6" fill="#e8553f"/></svg>',
    info: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="none" stroke="#86b6dc" stroke-width="2.2"/><path d="M16 14v9" stroke="#86b6dc" stroke-width="2.6" stroke-linecap="round"/><circle cx="16" cy="9.5" r="1.7" fill="#86b6dc"/></svg>',
    bildwerk: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="3" y="3" width="42" height="42" rx="12" fill="#2c3440"/><path d="M10 34 20 22l7 8 5-5 6 9z" fill="#86b6dc"/><circle cx="33" cy="15" r="4" fill="#ffd699"/><path d="M8 40h32" stroke="#b9a2e0" stroke-width="2.4" stroke-linecap="round"/></svg>'
  };
})();
