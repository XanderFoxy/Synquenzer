/* Weihnachtszeit – Klaviernoten: freie Lieder mit eigenem Klaviersatz (Notenbild + Wiedergabe) und die Originale geschützter Lieder (nur verlinkt).
   Lädt erst, wenn „Lieder → Klaviernoten“ geöffnet wird (bereiche.js → notenLaden). Ohne Bibliothek: Notensatz als eigenes SVG, Klang mit Web Audio.
   Gebaut aus _bau/noten/teile/*.js mit _bau/noten/bauen.sh – dort bearbeiten. */
(function () {
  'use strict';
  var W = window.WZ;
  var $ = W.$, $$ = W.$$, esc = W.esc, ico = W.ico;
  function liste(items, f) { return (items || []).map(f).join(''); }
  function n3(x) { return Math.round(x * 10) / 10; }
