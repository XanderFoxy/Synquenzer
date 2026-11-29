/* Um die Ecke – Schrittbilder im Stil alter Notfall-Handbücher (Hommage, eigene Zeichnungen).
   Ein Bild = Rahmen + gesichtslose Piktogramm-Figur + Gerät + Handgriff-Zeichen. Alles aus wenigen Bausteinen,
   ausgewählt nach den Wörtern im Schritt. Keine Kopie aus Büchern, keine Emoji. */
'use strict';
(function () {
  var ROH = window.MOTIV_ROH || function () { return ''; };
  function L(d, k) { return '<path class="' + (k || 'fig') + '" d="' + d + '"/>'; }
  function kopf(x, y) { return '<circle class="kopf" cx="' + x + '" cy="' + y + '" r="7"/>'; }

  // Grundhaltungen der Figur (Füße auf y = 83, Bild 120 × 90)
  var POSE = {
    stehen: kopf(26, 21) + L('M26 31v25M26 56l-7 27M26 56l7 27M26 35l-8 18M26 35l8 18'),
    zeigen: kopf(26, 21) + L('M26 31v25M26 56l-7 27M26 56l7 27M26 35l-8 18M26 35l20-8'),
    greifen: kopf(25, 21) + L('M25 31v25M25 56l-7 27M25 56l7 27M25 35l-7 18M25 35l13 9 16-4'),
    hoch: kopf(24, 22) + L('M24 32v24M24 56l-7 27M24 56l7 27M24 36l-7 17M24 36l14-8 12-12'),
    buecken: kopf(43, 27) + L('M24 56l-6 27M24 56l7 27M24 56l13-21M36 37l14 15M36 37l6 18'),
    warten: kopf(26, 21) + L('M26 31v25M26 56l-7 27M26 56l7 27M26 35l-9 9 7 8M26 35l9 9-7 8'),
    jubeln: kopf(26, 23) + L('M26 33v23M26 56l-7 27M26 56l7 27M26 37l-10-17M26 37l10-17')
  };
  var RAHMEN = '<rect class="rahmen" x="1.5" y="1.5" width="117" height="87" rx="6"/>';
  var BODEN = '<path class="boden" d="M8 84h104"/>';

  // Handgriffe: [Haltung, Zeichen, Gerät verschieben (y), Gerät zeigen?]
  var HG = {
    giessen: ['hoch', '<g transform="rotate(35 54 14)"><path class="fuell2" d="M46 6h14l-2 16H48z"/><path class="strich2" d="M46 6h14l-2 16H48zM60 9l5-3M46 10c-5 0-5 8 1 8"/></g>' +
      '<path class="akt" d="M69 17q6 4 9 11" stroke-dasharray="1 6"/><path class="aktf" d="M80 27c-2 3-3.5 4.5-3.5 6a3.5 3.5 0 0 0 7 0c0-1.5-1.5-3-3.5-6z"/>', 4],
    ruehren: ['hoch', '<path class="strich2" d="M50 16 79 39"/><ellipse class="fuell2" cx="81" cy="41" rx="5" ry="3" transform="rotate(38 81 41)"/>' +
      '<path class="akt" d="M98 18a18 7 0 1 1-22-4M74 9l3 5-6 2"/>', 4],
    schuetteln: ['greifen', '<path class="akt" d="M57 26q-6 11 0 22M116 30q4 9 0 18M76 9h22M81 5l-5 4 5 4M93 5l5 4-5 4"/>', 2],
    hitze: ['zeigen', '<path class="strich2" d="M70 86h32"/><path class="aktf" d="M86 85c-7 0-10-4-9-9 1-3 4-5 4-9 3 2 4 4 4 7 1-2 2-4 2-7 4 3 7 7 7 11 0 4-3 7-8 7z"/>', -8],
    kalt: ['stehen', '<path class="strich2" d="M106 3v18M98 7.5l16 9M98 16.5l16-9M103 4l3 3 3-3M103 20l3-3 3 3"/>', 4],
    warten: ['warten', '<circle class="papierf" cx="52" cy="15" r="10"/><path class="strich2" d="M52 9v6l4 3"/><path class="akt" d="M38 10l-4-2M38 18l-4 2"/>', 2],
    schneiden: ['hoch', '<path class="papierf" d="M58 13 96 36l-3 4-38-20z"/><path class="strich2" d="M56 15l-7-4"/><path class="akt" d="M86 26v50" stroke-dasharray="5 5"/>', 4],
    tippen: ['greifen', '<path class="akt" d="M58 31a10 10 0 0 1 0 17M62 27a15 15 0 0 1 0 25"/>', 2],
    pruefen: ['buecken', '<circle class="lupe" cx="85" cy="45" r="14"/><path class="strich2" d="M95 55l12 12" style="stroke-width:5"/>', 2],
    fragen: ['zeigen', '<g transform="translate(120 0) scale(-1 1)">' + POSE.stehen + '</g>' +
      '<path class="akt" d="M54 12a6 6 0 1 1 8 5.5c-2 1-2.5 2-2.5 5M59.5 28.5v.5"/><path class="akt" d="M64 40h10M70 36l4 4-4 4"/>', null],
    kaufen: ['greifen', '<circle class="fuell2" cx="56" cy="66" r="8"/><circle class="strich2" cx="56" cy="66" r="8"/><path class="strich2" d="M53 64h5M53 68h5M60 62.5a4.5 4.5 0 1 0 0 7"/>' +
      '<path class="akt" d="M66 58l7-6M68 51l5 1-1 5"/>', 2],
    legen: ['buecken', '<path class="akt" d="M86 2v12M80 9l6 6 6-6"/>', 6],
    laden: ['zeigen', '<path class="strich2" d="M34 86c12 0 14-10 26-10"/><path class="fuell2" d="M58 70h8v12h-8z"/><path class="strich2" d="M58 70h8v12h-8zM66 73h4M66 79h4"/>' +
      '<path class="aktf" d="M108 2 98 17h6l-3 11 11-16h-6z"/>', 2],
    wenden: ['greifen', '<path class="akt" d="M68 18a24 20 0 0 1 36 0M99 12l5 6-7 2M104 80a24 20 0 0 1-36 0M73 86l-5-6 7-2"/>', 2],
    fertig: ['jubeln', '<circle class="gutf" cx="106" cy="14" r="10"/><path class="haken" d="M101 14l4 4 7-8"/>', 4],
    zeigen: ['zeigen', '<path class="akt" d="M52 18l6-3M53 26h7M52 34l6 3"/>', 4]
  };

  // Geräte aus den Wörtern (das zuerst genannte gewinnt)
  var GER = [
    [/kühlschrank|gefrier|tiefkühl|eisfach|einfrier/, 'kuehl'], [/backofen|ofen\b|\bofen|blech|umluft|mikrowelle|airfryer|heißluft/, 'ofen'],
    [/pfanne/, 'pfanne'], [/topf|nudeln|kochwasser|brühe|suppe/, 'topf'], [/schüssel|teig|mehl/, 'schuessel'],
    [/flasche|sprüh/, 'flasche'], [/glas\b|gläser|schraubglas/, 'glas'], [/tasse|becher|kaffee|espresso|cappuccino|latte|kakao|\btee\b/, 'tasse'],
    [/laptop|computer|browser|webseite|website|internet|online|e-mail|\bmail\b|konto|portal|\bpc\b|cookie/, 'laptop'],
    [/handy|smartphone|iphone|android|\bapps?\b|\bsms\b|einstellungen|display|bildschirm|sim\b|tarif|mobilfunk/, 'handy'],
    [/brief|vertrag|formular|kündig|rechnung|antrag|zettel|liste\b|notiz|quittung|kassenbon|beleg|prospekt/, 'brief'],
    [/kabel|ladegerät|\busb\b|stecker|netzteil|steckdose/, 'kabel'], [/akku|batterie|powerbank/, 'akku'],
    [/messer|schneidebrett/, 'messer'], [/schere/, 'schere'], [/\beier?\b|eigelb|eiweiß/, 'ei'], [/zitrone|essig/, 'zitrone'],
    [/kerze|wachs|docht/, 'kerze'], [/lampe|glühbirne|leuchte|\bled\b/, 'licht'], [/sonne|solar|balkonkraftwerk/, 'sonne'],
    [/magnet/, 'magnet'], [/geschenk|paket|verpack|schleife/, 'geschenk'], [/popcorn|mais/, 'popcorn'],
    [/pizza|tortilla|fladen/, 'pizza'], [/waffel/, 'waffel'], [/pommes|kartoffel/, 'pommes'], [/keks|plätzchen|kuchen/, 'keks'],
    [/burger|brötchen/, 'burger'], [/drucker|patrone/, 'drucker'], [/schraube|zange|hammer|werkzeug/, 'werkzeug'],
    [/büroklammer|klammer|draht/, 'klammer'], [/tablette|medikament|wirkstoff/, 'pille'],
    [/geld|euro|€|preis|münze|kasse|gutschein|guthaben|rabatt|bonus/, 'muenze']
  ];
  // Handgriffe aus den Wörtern (Reihenfolge = Vorrang)
  var FLUESSIG = /wasser|milch|\bml\b|liter|\böl\b|saft|sahne|essig|sirup|brühe|wein|tee\b/;
  var AKT = [
    ['fragen', /\bfrag|nachfrag|verlang|anruf|anrufen|beantrag|widersprech|reklamier|ansprech|nennen/],
    ['kaufen', /kaufen|kauft|bestell|bezahl|einlös|an der kasse/],
    ['schneiden', /schneid|hack|\breib|halbier|zerteil|würfeln|zerreiß|in scheiben|zerkleiner/],
    ['schuetteln', /schüttel|schwenk/],
    ['giessen', /gieß|füllen|füllt|einfüll|auffüll|übergieß|dazugeb|hinzufüg|dosier|träufel|sprüh/],
    ['ruehren', /rühr|misch|verquirl|\bmix|schlag|knet|unterheb|schäum|schaum/],
    ['hitze', /erhitz|aufkoch|kochen|kocht|back|brat|\bgar(en|t)\b|vorheiz|erwärm|schmelz|röst|bügel|föhn|mikrowelle|grill|heiß/],
    ['kalt', /einfrier|gefrier|kühl|abkühl|\bkalt/],
    ['laden', /aufladen|\bladen\b|lädt|ladekabel|einsteck|steckdose|netzteil/],
    ['tippen', /tipp|drück|antipp|install|lösch|ausschalt|einschalt|abschalt|anmeld|abmeld|eintrag|bestätig|aktivier|klick|einstell|wählen|auswähl|sperr|blockier|ablehn|zustimm|scann|speicher/],
    ['pruefen', /prüf|nachseh|nachschau|such|ables|lesen|vergleich|schau|anseh|\btest|mess|kontroll|achten|beobacht|rechn|schätz|notier/],
    ['wenden', /wend|umdreh|dreh|rollen|\bfalt|bieg|wickel|knick/],
    ['legen', /\bleg(en|t)\b|stellen|stellt|setzen|setzt|steck|kleb|häng|befestig|klemm|schieb|platzier|einsetz|stülp|abdeck|hinein/],
    ['warten', /minute|stunde|sekunde|über nacht|warten|ziehen lassen|ruhen|stehen lassen|\btage\b|woche/],
    ['fertig', /servier|genieß|\btrink|probier|abschmeck|\bessen\b|fertig|verzier|aufbewahr/]
  ];
  var DIGITAL = { handy: 1, muenze: 1, schloss: 1, lupe: 1, drucker: 1 };

  function waehle(t, ic, i, n) {
    t = String(t || '').toLowerCase();
    var akt = 'zeigen', g = null, best = 1e9, j, m;
    for (j = 0; j < AKT.length; j++) if (AKT[j][1].test(t)) { akt = AKT[j][0]; break; }
    if (akt === 'zeigen' && /\bgeben\b|\bgibt\b/.test(t)) akt = FLUESSIG.test(t) ? 'giessen' : 'legen';
    if (akt === 'zeigen' && i >= 0 && i === n - 1) akt = 'fertig';
    for (j = 0; j < GER.length; j++) { m = GER[j][0].exec(t); if (m && m.index < best) { best = m.index; g = GER[j][1]; } }
    if (!g) g = (akt === 'tippen' && !DIGITAL[ic]) ? 'handy' : ic;
    if (akt === 'laden' && g !== 'akku' && g !== 'handy' && g !== 'licht') g = DIGITAL[ic] ? 'handy' : 'akku';
    return { akt: akt, g: g };
  }

  // titel: Text für Vorlesehilfen (dann role=img), sonst aria-hidden
  window.SCHRITTBILD = function (text, ic, i, n, titel, extra) {
    var w = waehle(text, ic, i, n), hg = HG[w.akt] || HG.zeigen, zeichen = hg[1], dy = hg[2];
    if (w.akt === 'hitze' && w.g === 'ofen') { zeichen = '<path class="akt" d="M74 5q4 4 0 8M86 5q4 4 0 8M98 5q4 4 0 8"/>'; dy = 6; }
    var geraet = dy == null ? '' : '<g transform="translate(58 ' + (18 + dy) + ') scale(.88)">' + ROH(w.g) + '</g>';
    return '<svg class="sb ' + (extra || '') + '" viewBox="0 0 120 90" data-akt="' + w.akt + '" data-ger="' + w.g + '" ' +
      (titel ? 'role="img" aria-label="' + titel + '"' : 'aria-hidden="true"') + '>' +
      RAHMEN + BODEN + geraet + POSE[hg[0]] + zeichen + '</svg>';
  };
  // Warnschild für „Finger weg“: das Gerät, durchgestrichen
  window.WARNSCHILD = function (ic, extra) {
    return '<svg class="sb warnbild ' + (extra || '') + '" viewBox="0 0 120 90" role="img" aria-label="Warnschild: Finger weg">' + RAHMEN +
      '<g transform="translate(32 17) scale(.88)">' + ROH(ic) + '</g>' +
      '<circle class="verbot" cx="60" cy="45" r="34"/><path class="verbot" d="M36 21l48 48"/></svg>';
  };
  window.SCHRITTBILD_WAHL = waehle; // für die Prüfung
})();
