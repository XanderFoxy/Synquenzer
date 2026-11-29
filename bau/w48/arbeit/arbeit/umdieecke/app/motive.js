/* Um die Ecke – eigene Strichzeichnungen (64×64). Keine fremden Figuren, keine Emoji. */
'use strict';
(function () {
  function stern(cx, cy, R, r, n) {
    var d = '', i, a, rr;
    for (i = 0; i < n * 2; i++) {
      a = Math.PI / n * i - Math.PI / 2; rr = i % 2 ? r : R;
      d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1);
    }
    return d + 'Z';
  }
  function S(d) { return '<path class="strich" d="' + d + '"/>'; }
  function F(d) { return '<path class="fuell" d="' + d + '"/>'; }
  function K(cx, cy, r) { return '<circle class="strich" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>'; }
  function KF(cx, cy, r) { return '<circle class="fuell" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>'; }
  var M = {
    tasse: F('M15 27h29v10a12 12 0 0 1-12 12h-5a12 12 0 0 1-12-12z') + S('M14 26h31v11a13 13 0 0 1-13 13h-5a13 13 0 0 1-13-13z') + S('M45 30h3a6 6 0 0 1 0 12h-4') + S('M9 55h42') + S('M24 19c-3-4 3-6 0-10M32 19c-3-4 3-6 0-10'),
    stern: F(stern(32, 34, 21, 9, 5)) + S(stern(32, 34, 22, 9.5, 5)) + S('M52 10v6M49 13h6M11 48v5M8.5 50.5h5'),
    waage: S('M32 10v42M22 54h20M12 20h40') + K(32, 10, 2.5) + F('M6 34a8 4 0 0 0 16 0z') + F('M42 34a8 4 0 0 0 16 0z') + S('M6 34h16a8 5 0 0 1-16 0zM42 34h16a8 5 0 0 1-16 0zM14 20 6 34M14 20l8 14M50 20l-8 14M50 20l8 14'),
    burger: F('M12 30a20 14 0 0 1 40 0z') + S('M11 30a21 15 0 0 1 42 0z') + S('M9 36q4-4 8 0t8 0 8 0 8 0 8 0 8 0') + S('M10 41h44') + S('M12 45h40v1a7 7 0 0 1-7 7H19a7 7 0 0 1-7-7z') + S('M24 22l2-1M32 19h2M40 22l1 1'),
    loeffel: F('M14 12c-5 0-8 6-6 12 2 5 8 6 11 2 3-5 1-14-5-14z') + S('M15 11c-6 0-9 7-7 13 2 6 9 7 12 2 3-6 1-15-5-15z') + S('M16 27l4 27') + S('M50 10a8 8 0 0 0-10 10L27 47a3.5 3.5 0 0 0 5 5l13-27a8 8 0 0 0 10-10l-5 3-4-2-1-4z'),
    klammer: F('M25 48V19a7 7 0 0 1 14 0v26') + S('M22 50V18a10 10 0 0 1 20 0v28a6 6 0 0 1-12 0V22a2 2 0 0 1 4 0v22'),
    kocher: F('M17 52l4-27h22l4 27z') + S('M16 53l4-29h24l4 29zM13 53h38') + S('M24 24l2-6h12l2 6M30 18v-3h4v3') + S('M44 28c9 0 9 17 2 19') + S('M18 32l-8-6'),
    blitz: F('M36 8 18 36h12l-4 20 20-30H34z') + S('M37 7 17 37h13l-4 21 21-32H35z'),
    kolben: F('M17 44h30l4 7a4 4 0 0 1-3.5 5h-31a4 4 0 0 1-3.5-5z') + S('M25 9h14M28 9v17L13 50a4 4 0 0 0 3.5 6h31a4 4 0 0 0 3.5-6L36 26V9') + S('M18 43h28') + K(28, 36, 2) + K(36, 31, 1.6) + K(30, 26, 1.2),
    muenze: S('M14 10h24a4 4 0 0 1 4 4v38a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4zM22 50h8') + KF(44, 42, 12) + K(44, 42, 12) + S('M48 37a6 6 0 1 0 0 10M38 40h8M38 44h8'),
    schloss: F('M16 30h32v22a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4z') + S('M15 29h34v23a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4z') + S('M22 29v-7a10 10 0 0 1 20 0v7') + K(32, 40, 3) + S('M32 43v6'),
    lupe: KF(27, 27, 15) + K(27, 27, 16) + S('M39 39l15 15') + K(22, 24, 2) + K(31, 31, 2) + K(29, 20, 1.5) + S('M36 47l9-9'),
    kompass: KF(32, 32, 22) + K(32, 32, 23) + F('M32 13l6 19H26z') + S('M32 13l6 19-6 19-6-19zM26 32h12') + S('M32 5v3M32 56v3M5 32h3M56 32h3'),
    glas: F('M20 26h24l-3 26a4 4 0 0 1-4 4H27a4 4 0 0 1-4-4z') + S('M17 12h30l-4 40a5 5 0 0 1-5 4H26a5 5 0 0 1-5-4zM19 26h26') + K(29, 38, 1.8) + K(35, 46, 1.4) + K(33, 33, 1.2),
    eis: F('M20 30a12 12 0 0 1 24 0z') + S('M19 31a13 13 0 0 1 26 0zM18 31h28') + S('M21 31l11 26 11-26M25 38l11 8M39 38l-11 8') + S('M38 18c2-4 6-4 8-2'),
    waffel: F('M14 16h36a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6V22a6 6 0 0 1 6-6z') + S('M14 15h36a7 7 0 0 1 7 7v20a7 7 0 0 1-7 7H14a7 7 0 0 1-7-7V22a7 7 0 0 1 7-7zM20 15v34M32 15v34M44 15v34M7 27h50M7 37h50'),
    pommes: S('M22 30l-3-17M28 30V12M34 30l1-18M40 30l3-16M25 30l1-12M37 30l0-12') + F('M17 31h30l-4 24H21z') + S('M16 30h32l-4 26H20z') + S('M26 41a6 4 0 0 0 12 0'),
    pizza: F('M12 17q20-5 40 5L30 56z') + S('M11 16q21-6 42 5L30 57z') + S('M14 22q17-4 34 4') + K(28, 30, 3) + K(36, 38, 2.5) + K(30, 44, 2),
    popcorn: S('M18 27c-4-7 4-12 8-8 1-6 11-6 12 0 4-4 12 1 8 8') + F('M18 28h28l-4 28H22z') + S('M17 27h30l-4 30H21zM27 27l1 30M37 27l-1 30'),
    keks: KF(32, 32, 20) + S('M51 26a20 20 0 1 1-13-13 5 5 0 0 0 6 5 5 5 0 0 0 7 8z') + K(24, 26, 2.5) + K(34, 38, 2.5) + K(23, 40, 2) + K(38, 26, 1.8),
    ei: F('M32 12c9 0 16 15 16 26a16 16 0 0 1-32 0c0-11 7-26 16-26z') + S('M32 9c10 0 18 16 18 29a18 18 0 0 1-36 0C14 25 22 9 32 9z') + S('M24 34c0-6 3-12 6-15'),
    zitrone: KF(32, 36, 18) + K(32, 36, 19) + K(32, 36, 14) + S('M32 22v28M18 36h28M22 26l20 20M42 26 22 46') + S('M40 14c4-6 10-6 12-4-3 1-6 4-8 8'),
    topf: F('M13 29h38v16a8 8 0 0 1-8 8H21a8 8 0 0 1-8-8z') + S('M12 28h40v17a9 9 0 0 1-9 9H21a9 9 0 0 1-9-9zM9 28h46M28 22h8M12 34H6M52 34h6') + S('M26 16c-2-3 2-5 0-8M34 16c-2-3 2-5 0-8'),
    pfanne: F('M6 32h38c0 8-6 13-13 13H19C12 45 6 40 6 32z') + S('M5 31h40c0 9-7 15-14 15H19C12 46 5 40 5 31zM45 33l14-5') + S('M17 25c3-3 7-3 10 0M24 21c2-2 4-2 6 0'),
    pille: F('M14 40l18-18a8.5 8.5 0 0 1 12 12L26 52a8.5 8.5 0 0 1-12-12z') + S('M13 39l18-18a9 9 0 0 1 13 13L26 52a9 9 0 0 1-13-13zM22 30l12 12') + K(48, 14, 6) + S('M44 14h8'),
    tropfen: F('M32 9C24 23 17 30 17 40a15 15 0 0 0 30 0c0-10-7-17-15-31z') + S('M32 7C24 21 15 29 15 40a17 17 0 0 0 34 0C49 29 40 21 32 7z') + S('M24 42a8 8 0 0 0 6 7'),
    drucker: F('M11 25h42v18H11z') + S('M10 24h44a3 3 0 0 1 3 3v15a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V27a3 3 0 0 1 3-3zM18 24V9h28v15M18 38v17h28V38M24 45h16M24 50h10') + K(48, 31, 1.6),
    schere: K(20, 46, 7) + K(40, 48, 7) + S('M25 41 44 8M35 43 24 10') + KF(30, 30, 2),
    silber: S('M19 10c-6 0-9 7-7 13 2 6 9 7 12 2 3-6 1-15-5-15zM20 26l4 28') + F(stern(44, 20, 9, 3, 4)) + S(stern(44, 20, 10, 3.5, 4)) + S(stern(46, 44, 6, 2, 4)),
    kabel: F('M22 15h20v16a6 6 0 0 1-6 6h-8a6 6 0 0 1-6-6z') + S('M21 14h22v17a7 7 0 0 1-7 7h-8a7 7 0 0 1-7-7zM27 14V5M37 14V5') + S('M32 38c0 9-14 6-14 15 0 6 10 7 16 4'),
    akku: F('M15 19h31v26H15z') + S('M14 18h33a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V21a3 3 0 0 1 3-3zM50 27h4v10h-4') + S('M33 22l-8 11h8l-4 9'),
    sonne: K(22, 18, 8) + S('M22 4v4M22 28v4M8 18h4M32 18h4M12 8l3 3M29 25l3 3M12 28l3-3M29 11l3-3') + F('M20 40h34l-6 18H14z') + S('M19 39h36l-6 19H13zM17 49h35M28 39l-4 19M42 39l-4 19'),
    werkzeug: S('M46 8a9 9 0 0 0-11 11L12 42a4 4 0 0 0 6 6l23-23a9 9 0 0 0 11-11l-6 4-4-2-1-4z') + F('M38 40l6-6 12 12-6 6z') + S('M37 40l7-7 13 13-7 7zM30 33l7 7'),
    kristall: F('M32 8l10 14-10 34-10-34z') + S('M32 7l11 15-11 35-11-35zM21 22h22M32 7v50') + S('M14 34l6 8-6 14-6-14zM50 30l6 8-6 16-6-16z'),
    magnet: F('M14 10h10v24a8 8 0 0 0 16 0V10h10v24a18 18 0 0 1-36 0z') + S('M13 9h11v25a8 8 0 0 0 16 0V9h11v25a19 19 0 0 1-38 0zM13 19h11M40 19h11'),
    licht: F('M32 10a13 13 0 0 0-8 23v6h16v-6a13 13 0 0 0-8-23z') + S('M32 8a15 15 0 0 0-9 26v6h18v-6a15 15 0 0 0-9-26zM25 46h14M27 51h10') + S('M32 2v2M10 22H7M57 22h-3M15 7l2 2M49 7l-2 2'),
    handy: F('M22 8h20a3 3 0 0 1 3 3v42a3 3 0 0 1-3 3H22a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3z') + S('M22 6h20a5 5 0 0 1 5 5v42a5 5 0 0 1-5 5H22a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5zM28 11h8M28 52h8'),
    rakete: F('M32 6c8 6 11 16 9 30H23C21 22 24 12 32 6z') + S('M32 5c9 7 12 18 10 32H22C20 23 23 12 32 5zM22 31l-7 10h8M42 31l7 10h-8M28 37l-2 9h12l-2-9') + K(32, 21, 4),
    kerze: F('M25 28h14v26H25z') + S('M24 27h16v27H24zM16 56h32') + F('M32 9c5 6 5 11 0 14-5-3-5-8 0-14z') + S('M32 8c5 6 5 12 0 15-5-3-5-9 0-15zM32 23v4'),
    geschenk: F('M12 28h40v26H12z') + S('M12 28h40v27H12zM9 20h46v8H9zM32 20v35') + S('M32 20c-4-9-14-10-14-4 0 4 8 4 14 4zM32 20c4-9 14-10 14-4 0 4-8 4-14 4z'),
    baum: F('M32 6l13 17h-7l11 15h-9l10 14H14l10-14h-9l11-15h-7z') + S('M32 5l14 18h-7l11 15h-9l10 14H13l10-14h-9l11-15h-7zM29 52v7h6v-7'),
    vorsicht: S('M32 8 58 54H6z') + S('M32 24v14') + K(32, 45, 1.5),
    hand: S('M20 34V16a3 3 0 0 1 6 0v14M26 28V12a3 3 0 0 1 6 0v16M32 28V14a3 3 0 0 1 6 0v16M38 30v-9a3 3 0 0 1 6 0v17c0 10-6 18-16 18-6 0-10-3-13-8l-6-10a3 3 0 0 1 5-3l6 7'),
    pfeil: S('M8 44c10-24 28-30 46-28M44 8l10 8-8 10'),
    buch: F('M14 10h32a3 3 0 0 1 3 3v37H18a4 4 0 0 0-4 4z') + S('M14 54V14a4 4 0 0 1 4-4h31v40H18a4 4 0 0 0 0 8h31') + S('M24 20h17M24 27h12'),
    // Geräte für die Schrittbilder (eigene Zeichnungen)
    flasche: F('M25 24h14v28a4 4 0 0 1-4 4h-6a4 4 0 0 1-4-4z') + S('M27 5h10v9l5 7v33a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4V21l5-7zM27 10h10M22 32h20'),
    schuessel: F('M9 30h46a23 21 0 0 1-46 0z') + S('M6 30h52M9 30a23 22 0 0 0 46 0M25 51l-2 5h18l-2-5') + S('M40 22l10-14'),
    ofen: F('M14 26h36v22H14z') + S('M9 8h46a2 2 0 0 1 2 2v44a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2zM7 19h50M14 26h36v22H14zM20 31h24') + K(15, 13.5, 2) + K(23, 13.5, 2) + S('M42 13.5h9'),
    kuehl: F('M15 7h34v16H15z') + S('M17 4h30a4 4 0 0 1 4 4v48a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4zM13 24h38M19 11v7M19 30v12M22 60v3M42 60v3'),
    laptop: F('M16 13h32v23H16z') + S('M15 11h34a2 2 0 0 1 2 2v26H13V13a2 2 0 0 1 2-2zM5 43h54l-4 7H9zM21 20h14M21 26h20M21 32h10'),
    brief: F('M18 8h20l10 10v38H18z') + S('M17 7h21l11 11v39H17zM38 7v11h11M23 28h20M23 35h20M23 42h13') + S('M23 50l3 3 6-6'),
    messer: F('M13 46 46 13c4-2 7 2 5 5L19 50z') + S('M12 47 46 13c4-2 7 2 5 5L19 51zM19 51l-9 9-5-5 7-8'),
    rechner: F('M17 8h30v48H17z') + S('M19 7h26a3 3 0 0 1 3 3v44a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3z') + S('M22 14h20v10H22z') + S('M23 33h3M31 33h3M39 33h2M23 41h3M31 41h3M39 41h2M23 49h3M31 49h3M39 49h2')
  };
  // Startbild: der lange übliche Weg um die Ecke (gestrichelt) und die Abkürzung (kräftig)
  var ECKE = '<svg class="ecke bild" viewBox="0 0 300 150" role="img" aria-label="Zeichnung: der lange Weg um die Hausecke und die Abkürzung quer hindurch">' +
    '<path class="klecks" d="M40 120c-20-40 10-90 70-96s120 0 150 30 10 80-60 86-140 20-160-20z"/>' +
    '<path class="strich" d="M150 18v62h120"/><path class="strich" d="M160 18v52h110" opacity=".5"/>' +
    '<path class="strich" d="M172 30h16v14h-16zM200 30h16v14h-16zM228 30h16v14h-16zM172 52h16v12h-16zM228 52h16v12h-16zM205 52h10v18"/>' +
    '<path class="strich" d="M30 132h100v-110" stroke-dasharray="2 8" opacity=".6"/>' +
    '<path class="strich" d="M30 132C70 120 98 102 128 48" stroke-width="4"/><path class="strich" d="M114 52l15-6 3 16" stroke-width="4"/>' +
    '<circle class="fuell" cx="30" cy="132" r="7"/><circle class="strich" cx="30" cy="132" r="7"/>' +
    '<path class="strich" d="M66 124v-10M58 114a8 10 0 0 1 16 0zM60 104a6 8 0 0 1 12 0" opacity=".55"/>' +
    '<g class="geher"><circle cx="93" cy="62" r="6"/><path d="M92 70l-3 15M89 85l-8 11M89 85l6 11M92 73l-8 7M92 73l9 4"/></g>' +
    '</svg>';
  var KLECKSE = ['M12 32c0-13 9-22 22-21s19 9 18 21-10 21-22 21S12 45 12 32z', 'M10 30c2-12 14-20 26-18s18 12 16 23-12 19-24 18S8 42 10 30z', 'M13 34c-2-12 7-22 19-23s21 7 21 19-8 22-20 22-18-6-20-18z'];
  window.MOTIV = function (key, extraKlasse, titel) {
    var m = M[key] || M.pfeil;
    var h = 0, i; for (i = 0; i < key.length; i++) h = (h + key.charCodeAt(i)) % 3;
    return '<svg class="bild ' + (extraKlasse || '') + '" viewBox="0 0 64 64" ' + (titel ? 'role="img" aria-label="' + titel + '"' : 'aria-hidden="true"') + '><path class="klecks" d="' + KLECKSE[h] + '"/>' + m + '</svg>';
  };
  window.MOTIV_ECKE = ECKE;
  window.MOTIV_ROH = function (key) { return M[key] || M.pfeil; };
  window.MOTIV_HAT = function (key) { return !!M[key]; };
})();
