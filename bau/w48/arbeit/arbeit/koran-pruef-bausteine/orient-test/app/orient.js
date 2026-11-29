/* Orientierung im Koran wie im gedruckten Mushaf: Sure:Āya, Juzʾ, Ḥizb/Rubʿ, Seite (Medina-Mushaf), Sajda.
   Ohne Bibliotheken. Braucht nur meta.json (≈ 9 KB gz). Im Browser: window.KoranOrt, in Node: require('./orient.js').

   KoranOrt.init(meta)                 einmal nach dem Laden von meta.json
   KoranOrt.lage(s, a)                 → {juz, hizb, rub (0–3), viertel (1–240), seite, sajda, ort}
   KoranOrt.marken(s, a)               → was an diesem Vers BEGINNT (für Randzeichen): {juz?, hizb?, rub?, seite?, sajda?}
   KoranOrt.anfang(art, n)             → {s, a} für art = 'juz' | 'hizb' | 'viertel' | 'seite'
   KoranOrt.deute(text, namen?)        → Sprungziel aus freier Eingabe („٢:٢٥٥“, „البقرة ٢٥٥“, „2:255“, „Baqara 255“,
                                         „جزء ٣“, „حزب ٥“, „صفحة ٤٢“, „Seite 42“, „#2:255“ …) oder {fehler}
   KoranOrt.text(s, a, sprache)        → kurze Ortsangabe 'ar' oder 'de'
   KoranOrt.zahlAr(n) / zahlWest(t)    → arabisch-indische Ziffern (٠–٩, wie in Ägypten) ↔ 0–9

   App-Fassung (Koran-App 1.3.1, werkzeug/orient.js): wie religion/v2/arabisch/app/orient.js, dazu traditionelle Juzʾ-Namen
   („جزء لا يحب الله“, „جزء يعتذرون“ …), Ordnungszahlen („الجزء الثالث“, „الجزء الثلاثون“) und die Surennamen „تبارك“ (67), „ن“ (68).
*/
(function (g) {
  'use strict';
  const AR = '٠١٢٣٤٥٦٧٨٩';
  const zahlAr = (n) => String(n).replace(/\d/g, (d) => AR[d]);
  // ٠–٩ (U+0660…) und persische ۰–۹ (U+06F0…) → 0–9
  const zahlWest = (t) => String(t).replace(/[٠-٩]/g, (c) => c.charCodeAt(0) - 0x660)
    .replace(/[۰-۹]/g, (c) => c.charCodeAt(0) - 0x6F0);

  let M = null, NV = [], START = [], JUZ = [], VIER = [], SEITE = [], SAJ = new Set(), NAMEN = [];
  // Weitere geläufige Surennamen (zusätzlich zu meta.suren[i][6])
  const ZUSATZ = { 67: ['تبارك'], 68: ['ن', 'ن والقلم'] };
  // Traditionelle Juzʾ-Namen = Anfangswörter, wie sie in Juzʾ-Listen genannt werden. Manche stehen in anderen Drucken ein paar
  // Verse früher als im Medina-Mushaf (z. B. „لن تنالوا“); der Sprung geht immer an den Anfang nach dem Medina-Mushaf.
  const JUZ_NAMEN = [['الم'], ['سيقول'], ['تلك الرسل'], ['لن تنالوا'], ['والمحصنات'], ['لا يحب الله'], ['وإذا سمعوا'],
    ['ولو أننا'], ['قال الملأ'], ['واعلموا'], ['يعتذرون'], ['وما من دابة'], ['وما أبرئ'], ['ربما'], ['سبحان الذي'], ['قال ألم'],
    ['اقترب'], ['قد أفلح'], ['وقال الذين'], ['أمن خلق'], ['اتل ما أوحي'], ['ومن يقنت'], ['وما لي', 'ومالي'], ['فمن أظلم'],
    ['إليه يرد'], ['حم'], ['قال فما خطبكم'], ['قد سمع الله'], ['تبارك الذي'], ['عم']];
  // Ordnungszahlen für „الجزء الأول“ … „الجزء الثلاثون“ (auch „الحادي عشر“, „الثاني والعشرون“, gesprochen „التلاتين“)
  const ORD = { 'اول': 1, 'حادي': 1, 'ثاني': 2, 'ثالث': 3, 'رابع': 4, 'خامس': 5, 'سادس': 6, 'سابع': 7, 'ثامن': 8, 'تاسع': 9, 'عاشر': 10 };
  const ZEHN = { 'عشر': 10, 'عشرون': 20, 'عشرين': 20, 'ثلاثون': 30, 'ثلاثين': 30, 'تلاتون': 30, 'تلاتين': 30 };
  function ordnung(t) {
    const w = normAr(t).split(' ').map((x) => x.replace(/^و?ال/, '')).filter(Boolean);
    let n = 0;
    if (w.length === 1) n = (w[0] !== 'حادي' && ORD[w[0]]) || (w[0] !== 'عشر' && ZEHN[w[0]]) || 0;
    else if (w.length === 2 && ORD[w[0]] && ORD[w[0]] < 10 && ZEHN[w[1]]) n = ORD[w[0]] + ZEHN[w[1]];
    return n >= 1 && n <= 30 ? n : 0;
  }

  // Arabisch für die Suche vereinfachen: Vokalzeichen, Tatwīl, Koran-Zeichen weg; Alif-Formen, Tā' marbūṭa, Alif maqṣūra
  function normAr(t) {
    return zahlWest(String(t))
      .replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
      .replace(/\s+/g, ' ').trim();
  }
  const ohneAl = (w) => w.replace(/^ال(?=..)/, '');
  // Lateinische Namen: „Al-Baqara“, „al baqarah“, „Baqara“ → „baqara“
  function normLat(t) {
    return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[ʿʾ'’`´-]/g, '').replace(/[^a-zäöüß]/g, '').replace(/^(al|an|ar|as|at|az|ad|adh|ash|aal|aali)(?=[a-z]{3})/, '')
      .replace(/(ah|aa|a|h)$/, '').replace(/aa/g, 'a').replace(/ee|ii/g, 'i').replace(/oo|uu/g, 'u');
  }

  function init(meta) {
    M = meta;
    NV = meta.suren.map((x) => x[2]);
    START = []; let p = 0;
    for (const n of NV) { START.push(p); p += n; }
    const P = (x) => pos(x[0], x[1]);
    JUZ = meta.juz.map(P); VIER = meta.viertel.map(P); SEITE = meta.seite.map(P);
    SAJ = new Set(meta.sajda.map(P));
    NAMEN = meta.suren.map((x, i) => ({
      nr: i + 1,
      ar: [x[0]].concat(x[6] || [], ZUSATZ[i + 1] || []).map((n) => ohneAl(normAr(n).replace(/\s/g, ''))),
      lat: [normLat(x[1])],
    }));
    return api;
  }
  function pos(s, a) { return START[s - 1] + a - 1; }
  function key(p) {
    let lo = 0, hi = START.length - 1;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (START[m] <= p) lo = m; else hi = m - 1; }
    return { s: lo + 1, a: p - START[lo] + 1 };
  }
  function stufe(liste, p) {           // 1-basierter Index des letzten Anfangs <= p
    let lo = 0, hi = liste.length - 1;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (liste[m] <= p) lo = m; else hi = m - 1; }
    return lo + 1;
  }
  function gueltig(s, a) { return Number.isInteger(s) && s >= 1 && s <= 114 && Number.isInteger(a) && a >= 1 && a <= NV[s - 1]; }

  function lage(s, a) {
    if (!gueltig(s, a)) return null;
    const p = pos(s, a), q = stufe(VIER, p);
    return { juz: stufe(JUZ, p), viertel: q, hizb: ((q - 1) >> 2) + 1, rub: (q - 1) & 3, seite: stufe(SEITE, p),
      sajda: SAJ.has(p), ort: M.suren[s - 1][3] };
  }
  function marken(s, a) {
    if (!gueltig(s, a)) return {};
    const p = pos(s, a), r = {};
    const j = JUZ.indexOf(p); if (j >= 0) r.juz = j + 1;
    const q = VIER.indexOf(p); if (q >= 0) { r.hizb = (q >> 2) + 1; r.rub = q & 3; }
    const se = SEITE.indexOf(p); if (se >= 0) r.seite = se + 1;
    if (SAJ.has(p)) r.sajda = true;
    return r;
  }
  function anfang(art, n) {
    const l = art === 'juz' ? JUZ : art === 'viertel' ? VIER : art === 'seite' ? SEITE : art === 'hizb' ? VIER.filter((_, i) => i % 4 === 0) : null;
    if (!l || !(n >= 1 && n <= l.length)) return null;
    return key(l[n - 1]);
  }
  const GRENZE = { juz: 30, hizb: 60, viertel: 240, seite: 604 };

  function sureNachName(t) {
    const ar = ohneAl(normAr(t).replace(/^سوره\s*/, '').replace(/\s/g, ''));
    if (ar && /[ء-ي]/.test(ar)) {
      const f = NAMEN.find((x) => x.ar.includes(ar)); if (f) return f.nr;
      const v = NAMEN.filter((x) => x.ar.some((n) => n.startsWith(ar))); if (v.length === 1 && ar.length >= 2) return v[0].nr;
      return 0;
    }
    const l = normLat(t);
    if (l.length < 2) return 0;
    const f = NAMEN.find((x) => x.lat.includes(l)); if (f) return f.nr;
    const v = NAMEN.filter((x) => x.lat.some((n) => n.startsWith(l))); if (v.length === 1 && l.length >= 3) return v[0].nr;
    return 0;
  }

  /* Eingabe deuten. namen (freiwillig): weitere Namen je Sure, z. B. die deutschen aus index.json: {2: ['Die Kuh'], …} */
  function deute(eingabe, namen) {
    if (!M) return { fehler: 'nicht bereit' };
    let t = zahlWest(String(eingabe || '')).replace(/[﴿﴾()\[\]«»„“"]/g, ' ').replace(/[،؛٫]/g, ',').trim();
    t = t.replace(/^#\/?(s\/)?/, '').replace(/‏|‎/g, '');
    if (!t) return { fehler: 'leer' };
    const zahl = (x) => parseInt(x, 10);
    let m;
    // Juzʾ / Ḥizb / Viertel / Seite
    const ART = [
      ['juz', /^(?:الجزء|جزء|جزؤ|juzʾ?|juz'|juz|dschuz|teil|j)\s*\.?\s*(\d{1,3})$/i],
      ['hizb', /^(?:الحزب|حزب|ḥizb|hizb|h)\s*\.?\s*(\d{1,3})$/i],
      ['viertel', /^(?:الربع|ربع|rubʿ?|rub|viertel)\s*\.?\s*(\d{1,3})$/i],
      ['seite', /^(?:الصفحة|صفحة|صفحه|ص|seite|s\.|page|p\.?|pg)\s*\.?\s*(\d{1,3})$/i],
    ];
    for (const [art, re] of ART) {
      if ((m = t.match(re))) {
        const n = zahl(m[1]);
        if (n < 1 || n > GRENZE[art]) return { fehler: 'bereich', art, n, max: GRENZE[art] };
        return Object.assign({ art, n }, anfang(art, n));
      }
    }
    // Juzʾ beim traditionellen Namen = seine ersten Wörter: „جزء عم“, „جزء تبارك“, „جزء قد سمع“, „جزء سيقول“, „جزء الم“
    if ((m = t.match(/^(?:الجزء|جزء)\s+(\D+)$/))) {
      const o = ordnung(m[1]);
      if (o) return Object.assign({ art: 'juz', n: o }, anfang('juz', o));
      const lose = (x) => normAr(x).replace(/ا/g, '').split(' ').filter(Boolean);   // Uthmani „تَبَٰرَكَ“ ohne Alif, getippt „تبارك“
      const w = lose(m[1]);
      // je Juzʾ: traditionelle Namen und die ersten Wörter im Medina-Mushaf (Juzʾ 1 dort „بسم الله“ – gemeint ist „الم“)
      const namen = JUZ_NAMEN.map((ns, k) => ns.map(lose).concat(k > 0 ? [lose(M.juz[k][2])] : []));
      const gleich = (a, b, n) => a.slice(0, n).every((x, i) => x === b[i]);
      const finde = (pr) => namen.findIndex((ns) => ns.some(pr));
      let i = finde((n) => n.length === w.length && gleich(n, w, n.length));        // genau der Name
      if (i < 0) i = finde((n) => w.length < n.length && gleich(n, w, w.length));   // Anfang des Namens („جزء قد سمع“)
      if (i < 0) i = finde((n) => n.length >= 1 && w.length > n.length && gleich(w, n, n.length) && n.join('').length >= 2);  // Name + mehr („عم يتساءلون“)
      if (i >= 0) return Object.assign({ art: 'juz', n: i + 1 }, anfang('juz', i + 1));
    }
    // Sure:Vers (auch 2.255, 2/255, 2 255, Bereich 2:255-257)
    if ((m = t.match(/^(\d{1,3})\s*[:.\/,\s]\s*(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?$/))) return pruefe(zahl(m[1]), zahl(m[2]), m[3] && zahl(m[3]));
    if ((m = t.match(/^(\d{1,3})$/))) return pruefe(zahl(m[1]), 1, 0, true);
    // Name + Vers: „البقرة ٢٥٥“, „سورة البقرة آية 255“, „Baqara 255“, „Die Kuh 255“
    m = t.match(/^(.*?)[\s:,]*(?:(?:الآية|الايه|آية|ايه|اية|aya|ayah|ājat|vers|v\.?)\s*)?(\d{1,3})?(?:\s*[-–]\s*(\d{1,3}))?$/i);
    if (m && m[1]) {
      let nr = sureNachName(m[1].replace(/\s*(?:الآية|آية|اية)$/, ''));
      if (!nr && namen) {
        const l = normLat(m[1]);
        for (const k in namen) if ((namen[k] || []).some((n) => normLat(n) === l)) { nr = +k; break; }
      }
      if (nr) return pruefe(nr, m[2] ? zahl(m[2]) : 1, m[3] && zahl(m[3]), !m[2]);
    }
    return { fehler: 'unbekannt' };
  }
  function pruefe(s, a, bis, nurSure) {
    if (!(s >= 1 && s <= 114)) return { fehler: 'sure', s };
    if (!(a >= 1 && a <= NV[s - 1])) return { fehler: 'vers', s, a, max: NV[s - 1] };
    const r = { art: nurSure ? 'sure' : 'vers', s, a };
    if (bis && bis > a && bis <= NV[s - 1]) r.bis = bis;
    return r;
  }

  const RUB = ['', 'ربع', 'نصف', 'ثلاثة أرباع'];
  const RUB_DE = ['', '¼', '½', '¾'];
  function text(s, a, sprache) {
    const l = lage(s, a); if (!l) return '';
    const name = M.suren[s - 1][0];
    if (sprache === 'ar') {
      const hz = (l.rub ? RUB[l.rub] + ' ' : '') + 'الحزب ' + zahlAr(l.hizb);
      return `${name} ${zahlAr(a)} · الجزء ${zahlAr(l.juz)} · ${hz} · صفحة ${zahlAr(l.seite)}`;
    }
    return `${s}:${a} · Juzʾ ${l.juz} · Ḥizb ${l.hizb}${l.rub ? ' ' + RUB_DE[l.rub] : ''} · Seite ${l.seite}`;
  }
  const hash = (s, a) => `#/s/${s}/${a}`;

  const api = { init, lage, marken, anfang, deute, text, hash, zahlAr, zahlWest, normAr, pos, key, gueltig };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else g.KoranOrt = api;
})(typeof window !== 'undefined' ? window : this);
