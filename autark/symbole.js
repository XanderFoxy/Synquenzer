// Autark musizieren – gezeichnete Symbole (SVG). Keine Emoji, keine Fotos ohne Lizenz.
const s = (vb, inner, cls = '') => `<svg class="sym ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${inner}</svg>`;
const L = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

// Kleine Bedien-Symbole (24×24)
export const IC = {
  setup: s('0 0 24 24', `<g ${L}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9v6M12 9v6M17 9v6"/><circle cx="7" cy="11" r="1.6" fill="currentColor"/><circle cx="12" cy="14" r="1.6" fill="currentColor"/><circle cx="17" cy="10" r="1.6" fill="currentColor"/></g>`),
  einkauf: s('0 0 24 24', `<g ${L}><path d="M3 4h2l2.2 10.5a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6.2"/><circle cx="9.5" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/><path d="M11 11l2 2 3.5-3.5"/></g>`),
  akku: s('0 0 24 24', `<g ${L}><rect x="6" y="3" width="12" height="18" rx="2.5"/><path d="M10 1.8h4"/><path d="M12.8 7.5l-2.6 4.3h3.6l-2.6 4.7"/></g>`),
  box: s('0 0 24 24', `<g ${L}><rect x="5" y="2.5" width="14" height="19" rx="2.5"/><circle cx="12" cy="14.5" r="4"/><circle cx="12" cy="14.5" r="1.2" fill="currentColor"/><circle cx="12" cy="6.5" r="1.5"/></g>`),
  signal: s('0 0 24 24', `<g ${L}><circle cx="4.5" cy="6" r="2"/><circle cx="4.5" cy="18" r="2"/><rect x="14" y="8" width="7" height="8" rx="1.5"/><path d="M6.5 6c4 0 4 6 7.5 6M6.5 18c4 0 4-6 7.5-6"/></g>`),
  wissen: s('0 0 24 24', `<g ${L}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M9 8h7M9 11.5h5"/></g>`),
  plus: s('0 0 24 24', `<path ${L} d="M12 5v14M5 12h14"/>`),
  x: s('0 0 24 24', `<path ${L} d="M6 6l12 12M18 6L6 18"/>`),
  such: s('0 0 24 24', `<g ${L}><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></g>`),
  teilen: s('0 0 24 24', `<g ${L}><path d="M12 3v12M7.5 7.5L12 3l4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></g>`),
  kopie: s('0 0 24 24', `<g ${L}><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></g>`),
  link: s('0 0 24 24', `<g ${L}><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/></g>`),
  warn: s('0 0 24 24', `<g ${L}><path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.3" r=".6" fill="currentColor"/></g>`),
  ok: s('0 0 24 24', `<path ${L} d="M5 12.5l4.5 4.5L19 7.5"/>`),
  info: s('0 0 24 24', `<g ${L}><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r=".6" fill="currentColor"/></g>`),
  muell: s('0 0 24 24', `<g ${L}><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/></g>`),
  mess: s('0 0 24 24', `<g ${L}><rect x="5" y="2.5" width="14" height="19" rx="2.5"/><rect x="8" y="5.5" width="8" height="4.5" rx="1"/><circle cx="12" cy="15.5" r="2.8"/><path d="M12 15.5l1.6-1.6"/></g>`),
  pfeil: s('0 0 24 24', `<path ${L} d="M9 5l7 7-7 7"/>`),
  zurueck: s('0 0 24 24', `<path ${L} d="M15 5l-7 7 7 7"/>`),
};

// Gerätesymbole (64×40), currentColor = Kabelfarbe der Art
const G = {
  synthesizer: `<rect x="2" y="6" width="60" height="28" rx="3"/><path d="M2 18h60"/><path d="M10 18v16M18 18v16M26 18v16M34 18v16M42 18v16M50 18v16"/><path d="M14 18v9M22 18v9M38 18v9M46 18v9" stroke-width="4"/><circle cx="12" cy="12" r="2"/><circle cx="20" cy="12" r="2"/><circle cx="28" cy="12" r="2"/><rect x="40" y="9.5" width="16" height="5" rx="1"/>`,
  keyboard: `<rect x="2" y="8" width="60" height="24" rx="3"/><path d="M2 17h60"/><path d="M8 17v15M14 17v15M20 17v15M26 17v15M32 17v15M38 17v15M44 17v15M50 17v15M56 17v15"/><path d="M11 17v8M17 17v8M29 17v8M35 17v8M41 17v8M53 17v8" stroke-width="3.4"/><rect x="24" y="10.5" width="16" height="4" rx="1"/>`,
  mischpult: `<rect x="2" y="4" width="60" height="32" rx="3"/><path d="M12 10v20M24 10v20M36 10v20M50 10v20"/><rect x="9" y="20" width="6" height="4" rx="1"/><rect x="21" y="13" width="6" height="4" rx="1"/><rect x="33" y="22" width="6" height="4" rx="1"/><rect x="47" y="16" width="6" height="4" rx="1"/>`,
  audio_interface: `<rect x="2" y="9" width="60" height="22" rx="4"/><circle cx="17" cy="20" r="6"/><circle cx="35" cy="20" r="6"/><path d="M17 20l3-3M35 20l3-3"/><circle cx="52" cy="16" r="2"/><circle cx="52" cy="24" r="2"/>`,
  gesangseffekt: `<rect x="14" y="4" width="36" height="32" rx="4"/><circle cx="23" cy="12" r="3"/><circle cx="32" cy="12" r="3"/><circle cx="41" cy="12" r="3"/><circle cx="32" cy="27" r="5"/><path d="M4 16v8M8 13v14M56 13v14M60 16v8"/>`,
  effektgeraet: `<rect x="16" y="2" width="32" height="36" rx="4"/><circle cx="25" cy="10" r="3"/><circle cx="39" cy="10" r="3"/><rect x="24" y="17" width="16" height="4" rx="1"/><circle cx="32" cy="30" r="4.5"/>`,
  groovebox: `<rect x="2" y="4" width="60" height="32" rx="3"/><rect x="8" y="16" width="9" height="7" rx="1.5"/><rect x="20" y="16" width="9" height="7" rx="1.5"/><rect x="32" y="16" width="9" height="7" rx="1.5"/><rect x="44" y="16" width="9" height="7" rx="1.5"/><rect x="8" y="26" width="9" height="7" rx="1.5"/><rect x="20" y="26" width="9" height="7" rx="1.5"/><rect x="32" y="26" width="9" height="7" rx="1.5"/><rect x="44" y="26" width="9" height="7" rx="1.5"/><rect x="8" y="8" width="20" height="5" rx="1"/><circle cx="48" cy="10" r="2.5"/>`,
  recorder: `<rect x="22" y="10" width="20" height="28" rx="3"/><path d="M24 10l-3-6h22l-3 6"/><path d="M26 4.5v4M30 4.5v4M34 4.5v4M38 4.5v4"/><rect x="26" y="15" width="12" height="7" rx="1"/><circle cx="32" cy="30" r="3"/>`,
  lautsprecher: `<rect x="16" y="2" width="32" height="36" rx="4"/><circle cx="32" cy="24" r="9"/><circle cx="32" cy="24" r="3"/><circle cx="32" cy="9" r="3"/>`,
  mikrofon: `<rect x="25" y="2" width="14" height="20" rx="7"/><path d="M28 8h8M28 12h8M28 16h8"/><path d="M20 15a12 12 0 0 0 24 0"/><path d="M32 27v10M25 37h14"/>`,
  handy: `<rect x="22" y="2" width="20" height="36" rx="4"/><path d="M29 6h6"/><circle cx="32" cy="33" r="1.6"/><path d="M50 12a9 9 0 0 1 0 14M54 8a15 15 0 0 1 0 22" stroke-width="1.6"/>`,
  powerbank: `<rect x="12" y="6" width="40" height="28" rx="5"/><rect x="52" y="14" width="4" height="12" rx="1"/><path d="M34 11l-6 10h6l-4 9"/>`,
  steckdose: `<circle cx="32" cy="20" r="16"/><circle cx="26" cy="20" r="2.4"/><circle cx="38" cy="20" r="2.4"/><path d="M32 4v4M32 32v4"/>`,
  gitarre: `<path d="M14 30a8 8 0 1 0 10-11l7-7"/><path d="M31 12l14-9 5 5-9 14"/><circle cx="20" cy="27" r="2.5"/>`,
};
export function geraetSym(art, cls = '') {
  return `<svg class="gsym ${cls}" viewBox="0 0 64 40" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${G[art] || G.synthesizer}</g></svg>`;
}
export const geraetSymInner = (art) => `<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${G[art] || G.synthesizer}</g>`;

// Polaritäts-Symbol, wie es neben der Buchse oder auf dem Netzteil steht. Punkt = Mitte, Bogen = Außen.
export function polSymbol(wert) {
  const mitte = wert === 'mitte_plus' ? '+' : wert === 'mitte_minus' ? '−' : '?';
  const aussen = wert === 'mitte_plus' ? '−' : wert === 'mitte_minus' ? '+' : '?';
  const fm = wert === 'mitte_plus' ? 'var(--strom)' : wert === 'mitte_minus' ? 'var(--xlr)' : 'var(--warn)';
  const fa = wert === 'mitte_plus' ? 'var(--xlr)' : wert === 'mitte_minus' ? 'var(--strom)' : 'var(--warn)';
  return `<svg class="polsym" viewBox="0 0 240 96" role="img" aria-label="Symbol: Mitte ${mitte}, außen ${aussen}">
    <g fill="none" stroke-width="3" stroke-linecap="round">
      <circle cx="28" cy="40" r="18" stroke="${fm}"/>
      <path d="M46 40h60" stroke="${fm}"/>
      <path d="M95 23A24 24 0 1 1 95 57" stroke="${fa}"/>
      <path d="M136 40h56" stroke="${fa}"/>
      <circle cx="210" cy="40" r="18" stroke="${fa}"/>
    </g>
    <circle cx="112" cy="40" r="7" fill="${fm}"/>
    <text x="28" y="48" text-anchor="middle" class="pz" fill="${fm}">${mitte}</text>
    <text x="210" y="48" text-anchor="middle" class="pz" fill="${fa}">${aussen}</text>
    <text x="104" y="88" text-anchor="middle" class="pl">Punkt = Mitte</text>
    <text x="196" y="88" text-anchor="middle" class="pl">Bogen = außen</text>
  </svg>`;
}

// Multimeter am Stecker des Stromkabels: rote Spitze in die Mitte, schwarze außen. Animation nur transform/opacity.
export function messBild(wert, volt) {
  const v = volt ? String(volt).replace('.', ',') : '12';
  const anz = wert === 'mitte_plus' ? `+${v},0` : wert === 'mitte_minus' ? `−${v},0` : null;
  return `<svg class="messbild" viewBox="0 0 340 214" role="img" aria-label="Multimeter misst den Hohlstecker${anz ? ': Anzeige ' + anz + ' Volt' : ''}">
    <defs><radialGradient id="mg" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#d9dee3"/><stop offset="1" stop-color="#6e7781"/></radialGradient></defs>
    <!-- Kabel mit Hohlstecker, Blick von vorn -->
    <path d="M8 112h34" stroke="#3a3f46" stroke-width="10" stroke-linecap="round"/>
    <rect x="40" y="96" width="22" height="32" rx="4" fill="#24282d" stroke="#3a3f46"/>
    <circle cx="96" cy="112" r="34" fill="url(#mg)"/>
    <circle cx="96" cy="112" r="20" fill="#16181b"/>
    <circle cx="96" cy="112" r="6.5" fill="#0b0c0e" stroke="#9aa3ad" stroke-width="2"/>
    <text x="96" y="168" text-anchor="middle" class="ml">Stecker von vorn</text>
    <path d="M96 112 L70 60" stroke="#9aa3ad" stroke-width="1" stroke-dasharray="3 3"/><text x="60" y="54" text-anchor="middle" class="ml">Loch = Mitte</text>
    <path d="M126 96 L150 70" stroke="#9aa3ad" stroke-width="1" stroke-dasharray="3 3"/><text x="160" y="64" text-anchor="middle" class="ml">Hülse = außen</text>
    <!-- Messgerät -->
    <g transform="translate(226 22)">
      <rect x="0" y="0" width="104" height="172" rx="14" fill="#1d2126" stroke="#ffc93c" stroke-width="3"/>
      <rect x="12" y="14" width="80" height="38" rx="5" fill="#0d1a12" stroke="#2b3a30"/>
      <g class="m-anzeige">${anz ? `<text x="86" y="42" text-anchor="end" class="mz">${anz}</text>` : `<text x="52" y="42" text-anchor="middle" class="mz">?</text>`}</g>
      <text x="16" y="66" class="mk">V⎓  DC 20 V</text>
      <circle cx="52" cy="106" r="24" fill="#2a2f36" stroke="#4a515a"/>
      <path d="M52 106 L66 88" stroke="#ffc93c" stroke-width="4" stroke-linecap="round"/>
      <circle cx="30" cy="152" r="7" fill="#16181b" stroke="#ff4d5e" stroke-width="3"/>
      <circle cx="74" cy="152" r="7" fill="#16181b" stroke="#8b939c" stroke-width="3"/>
    </g>
    <!-- Messspitzen: Endlage = an der richtigen Stelle; die Animation schiebt sie hinein -->
    <path d="M256 174 C 230 200, 160 200, 132 150" fill="none" stroke="#5a2026" stroke-width="3" class="m-kabel-rot"/>
    <path d="M300 174 C 300 210, 200 214, 150 176" fill="none" stroke="#2f3338" stroke-width="3" class="m-kabel-sw"/>
    <g class="m-rot"><path d="M96 113 L102 120" stroke="#e9edf1" stroke-width="3" stroke-linecap="round"/><rect x="100" y="117" width="10" height="34" rx="4" transform="rotate(-38 105 134)" fill="#ff4d5e"/></g>
    <g class="m-sw"><path d="M126 128 L134 138" stroke="#e9edf1" stroke-width="3" stroke-linecap="round"/><rect x="132" y="134" width="10" height="34" rx="4" transform="rotate(-38 137 151)" fill="#4a4f56"/></g>
  </svg>`;
}

// App-Zeichen (für Kopfzeile)
export const LOGO = `<svg class="logo" viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="1" width="30" height="30" rx="7" fill="#15171a" stroke="#3a3f46"/><path d="M6 21c4 0 4-10 8-10s4 10 8 10 3-6 4-6" fill="none" stroke="#ffc93c" stroke-width="2.4" stroke-linecap="round"/><circle cx="25.5" cy="8" r="2.6" fill="#39ff88"/></svg>`;
