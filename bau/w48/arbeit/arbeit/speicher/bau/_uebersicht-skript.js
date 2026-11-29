
/* =====================================================================================================
   PFLEGE (ausführlich in PFLEGE.md):
   - Version einer App: hier in APPS bei ver: '…' (wie bisher; die Seite liest sie beim Öffnen ohnehin frisch nach).
   - gruppe: 'musik' | 'lernen' | 'alltag' | 'werkzeuge' – bestimmt Abschnitt und Chip. Ohne gruppe steht die App unter „Weitere“.
   - chip: kurzer Name für die Kachel; ­ = weiches Trennzeichen für lange Wörter (unsichtbar, trennt nur bei Bedarf).
   - Texte (kurz, ausprobieren, in_arbeit, brauche) in apps.json, Verlauf je Woche in verlauf.json,
     danach python3 einbetten.py – das prüft die Daten und schreibt sie oben in <script id="daten">.
   - quelle = Datei der App, aus der die Seite die Version frisch liest (url, muster mit einer Klammer, vor = Text davor;
     kopf: true = nur die ersten 16 KB holen).
   ===================================================================================================== */
const APPS = [
  { id: 'synq', adr: 'synquenzer.pages.dev', name: 'Synquenzer', ikon: 'tasten', farbe: 265, gruppe: 'musik', link: 'https://synquenzer.pages.dev/', ver: '4.99.0',
    quelle: { url: '../version.json', muster: /"version"\s*:\s*"([^"]+)"/ } },
  { id: 'mischpult', adr: 'mischpult.pages.dev', name: 'Mischpult', ikon: 'regler', farbe: 200, gruppe: 'musik', link: 'https://mischpult.pages.dev/', ver: '0.2.1',
    quelle: { url: '../mischpult/index.html', muster: /id="version">Version ([\d.]+)/ } },
  { id: 'wall', adr: 'the-wall-song.pages.dev', name: 'The Wall – Ablage', chip: 'The Wall', ikon: 'ordner', farbe: 330, gruppe: 'musik', link: 'https://the-wall-song.pages.dev/', ver: 'v11' },
  { id: 'songs', adr: 'meine-songs.pages.dev', name: 'Meine Songs', ikon: 'noten', farbe: 28, gruppe: 'musik', extern: true,
    link: 'https://claude.ai/artifact/SzZJqjqN6g6hRsbgGNLygn' },
  { id: 'mv', adr: 'mein-vorteil.pages.dev', name: 'Mein Vorteil', ikon: 'preis', farbe: 140, gruppe: 'alltag', link: 'https://mein-vorteil.pages.dev/', ver: 'Fassung 16',
    quelle: { url: '../mein-vorteil/sw.js', muster: /'mein-vorteil-(\d+)'/, vor: 'Fassung ' } },
  { id: 'atem', adr: 'atem-app.pages.dev', name: 'Atem', ikon: 'wind', farbe: 188, gruppe: 'alltag', link: 'https://atem-app.pages.dev/', ver: '0.2.5',
    quelle: { url: '../atem/app.js', muster: /VERSION\s*=\s*'([^']+)'/, kopf: true } },
  { id: 'foto', adr: 'bildwerk-app.pages.dev', name: 'Bildwerk', ikon: 'kamera', farbe: 12, gruppe: 'werkzeuge', link: 'https://bildwerk-app.pages.dev/', ver: '0.9.1',
    quelle: { url: '../foto/typen.js', muster: /VERSION\s*=\s*'([^']+)'/, kopf: true } },
  { id: 'ticke', adr: 'wie-ich-ticke.pages.dev', name: 'Wie ich ticke', ikon: 'kompass', farbe: 245, gruppe: 'lernen', link: 'https://wie-ich-ticke.pages.dev/', ver: '0.3.1',
    quelle: { url: '../ticke/kern.js', muster: /VERSION\s*=\s*'([^']+)'/, kopf: true } },
  { id: 'gesang', adr: 'gesangstrainer.pages.dev', name: 'Gesangstrainer', chip: 'Gesangs­trainer', ikon: 'noten', farbe: 330, gruppe: 'musik', link: 'https://gesangstrainer.pages.dev/', ver: '0.2.2' },
  { id: 'werkstatt3', adr: 'the-wall-song.pages.dev/werkstatt3', name: 'Gesang-Werkstatt 3', chip: 'Werkstatt 3', ikon: 'noten', farbe: 25, gruppe: 'musik', link: 'https://the-wall-song.pages.dev/werkstatt3/' },
  { id: 'amt', adr: 'mein-amt.pages.dev', name: 'Mein Amt', ikon: 'ordner', farbe: 210, gruppe: 'alltag', link: 'https://mein-amt.pages.dev/' },
  { id: 'tonpost', adr: 'ton-post.pages.dev', name: 'Ton-Post', ikon: 'sprech', farbe: 175, gruppe: 'werkzeuge', link: 'https://ton-post.pages.dev/' },
  { id: 'klavier', adr: 'klavier-lernhilfe.pages.dev', name: 'Klavier-Lernhilfe', chip: 'Klavier', ikon: 'tasten', farbe: 280, gruppe: 'musik', link: 'https://klavier-lernhilfe.pages.dev/' },
  { id: 'scanner', adr: 'noten-scanner.pages.dev', name: 'Klavier mit Noten-Scanner', chip: 'Noten-Scanner', ikon: 'kamera', farbe: 222, gruppe: 'musik', extern: true,
    link: 'https://claude.ai/artifact/YMHsqGateP27i7bp55j29U' },
  { id: 'erfinder', adr: 'erfinder-check.pages.dev', name: 'Erfinder-Check', ikon: 'idee', farbe: 38, gruppe: 'lernen', link: 'https://erfinder-check.pages.dev/' },
  { id: 'weltkueche', adr: 'weltkueche.pages.dev', name: 'Weltküche', ikon: 'topf', farbe: 22, gruppe: 'alltag', link: 'https://weltkueche.pages.dev/', ver: 'Fassung 6' },
  { id: 'elektronik', adr: 'elektronik-werkstatt.pages.dev', name: 'Elektronik-Werkstatt', chip: 'Elektronik', ikon: 'regler', farbe: 150, gruppe: 'lernen', link: 'https://elektronik-werkstatt.pages.dev/', ver: '1.0.1' },
  { id: 'umdieecke', adr: 'um-die-ecke.pages.dev', name: 'Um die Ecke – Handbuch der Abkürzungen', chip: 'Um die Ecke', ikon: 'idee', farbe: 172, gruppe: 'alltag', link: 'https://um-die-ecke.pages.dev/', ver: '1.1' },
  { id: 'gral', adr: 'nur-das-beste.pages.dev', name: 'Nur das Beste – je Bereich die Nr. 1', chip: 'Nur das Beste', ikon: 'kompass', farbe: 44, gruppe: 'alltag', link: 'https://nur-das-beste.pages.dev/', ver: '1.1' },
  { id: 'koran', adr: 'koran-faktencheck.pages.dev', name: 'Koran im Faktencheck', chip: 'Koran-Check', ikon: 'buch', farbe: 160, gruppe: 'lernen', link: 'https://koran-faktencheck.pages.dev/', ver: '1.5' },
  { id: 'rom', adr: 'rom-app.pages.dev', name: 'Rom', ikon: 'saeule', farbe: 18, gruppe: 'lernen', link: 'https://rom-app.pages.dev/' },
  { id: 'tiktok', adr: 'tiktok-ideenbuch.pages.dev', name: 'TikTok-Ideenbuch', chip: 'TikTok-Ideen', ikon: 'idee', farbe: 300, gruppe: 'werkzeuge', extern: true,
    link: 'https://claude.ai/artifact/3NTW2KyXoKJxFLfRtNNmyN' },
  { id: 'c2', adr: 'feinschliff-app.pages.dev', name: 'Feinschliff', ikon: 'buch', farbe: 220, gruppe: 'lernen', link: 'https://feinschliff-app.pages.dev/', ver: '0.7.0',
    quelle: { url: '../c2/sw.js', muster: /VERSION\s*=\s*'([^']+)'/ } },
  { id: 'dmx', adr: 'deutsch-mit-xander.pages.dev', name: 'Deutsch mit Xander', ikon: 'sprech', farbe: 350, gruppe: 'lernen', extern: true, link: 'https://deutsch-mit-xander.pages.dev/', ver: 'Fassung 888',
    quelle: { url: '/Deutsch-Mit-Xander/fassung.json', muster: /"fassung"\s*:\s*"([^"]+)"/, vor: 'Fassung ' } },
  { id: 'kb', adr: 'kaninchenbau.pages.dev', name: 'Kaninchenbau', chip: 'Kaninchen­bau', ikon: 'hase', farbe: 150, gruppe: 'lernen', link: 'https://kaninchenbau.pages.dev/', ver: '0.2.2',
    quelle: { url: '../kaninchenbau/app.js', muster: /VERSION\s*=\s*'([^']+)'/, kopf: true } },
  { id: 'garfield', adr: 'garfield-lexikon.pages.dev', name: 'Garfield – Fan-Lexikon', chip: 'Garfield', ikon: 'buch', farbe: 32, gruppe: 'lernen', link: 'https://garfield-lexikon.pages.dev/', ver: '1.0' },
  { id: 'alf', adr: 'alf-lexikon.pages.dev', name: 'ALF – Fan-Lexikon', chip: 'ALF', ikon: 'buch', farbe: 255, gruppe: 'lernen', link: 'https://alf-lexikon.pages.dev/', ver: '1.0' },
  { id: 'achtziger', adr: '80er-serien.pages.dev', name: 'Serien der 80er', chip: '80er-Serien', ikon: 'buch', farbe: 310, gruppe: 'lernen', link: 'https://80er-serien.pages.dev/', ver: '1.0' },
  { id: 'hits', adr: 'hit-archiv.pages.dev', name: 'Hit-Archiv – Originale finden', chip: 'Hit-Archiv', ikon: 'noten', farbe: 300, gruppe: 'musik', link: 'https://hit-archiv.pages.dev/', ver: '1.0' },
  { id: 'autark', adr: 'autark-musik.pages.dev', name: 'Autark musizieren – Strom und Sound ohne Netzteil', chip: 'Autark', ikon: 'regler', farbe: 95, gruppe: 'musik', link: 'https://autark-musik.pages.dev/', ver: '1.0.1' },
  { id: 'bohlen', adr: 'bohlen-archiv.pages.dev', name: 'Dieter Bohlen – Fanseite', chip: 'Bohlen', ikon: 'noten', farbe: 320, gruppe: 'musik', link: 'https://bohlen-archiv.pages.dev/', ver: '1.1' },
  { id: 'alphaville', adr: 'alphaville-archiv.pages.dev', name: 'Alphaville – Fanseite', chip: 'Alphaville', ikon: 'noten', farbe: 230, gruppe: 'musik', link: 'https://alphaville-archiv.pages.dev/', ver: '1.1' },
  { id: 'bimbambino', adr: 'bim-bam-bino.pages.dev', name: 'Bim Bam Bino – Fanseite', chip: 'Bim Bam Bino', ikon: 'buch', farbe: 48, gruppe: 'lernen', link: 'https://bim-bam-bino.pages.dev/', ver: '1.0' },
  { id: 'weihnachten', adr: 'weihnachts-app.pages.dev', name: 'Weihnachtszeit', chip: 'Weihnachten', ikon: 'idee', farbe: 0, gruppe: 'alltag', link: 'https://weihnachts-app.pages.dev/', ver: '5',
    quelle: { url: '../weihnachten/sw.js', muster: /VERSION\s*=\s*'wz-([^']+)'/ } }
];
const WERKZEUG_FARBE = { tonpost: 25 };
// Reihenfolge der Abschnitte und Chips
const GRUPPEN = { musik: 'Musik', lernen: 'Lernen', alltag: 'Alltag', werkzeuge: 'Werkzeuge' };

/* Wege im Synquenzer (geprüft in 4.81.0; „ab 4.83“ = neuer Weg mit dem Import-Blatt). Stehen im Blatt des Synquenzers.
   WEGE_ZEIGEN = false blendet den Block aus. */
const WEGE_ZEIGEN = true;
const WEGE = [
  { titel: 'DAW-Projekt öffnen (.cbp)',
    bisher: ['≡ Menü', 'Projekt', 'Export', 'Audio/MIDI importieren', '.cbp wählen'],
    neu: ['≡ Menü', 'Projekt', 'Import', 'DAW-Projekt öffnen (.cbp)'],
    notiz: 'Die .cbp liegt in der Dateien-App im Ordner deiner DAW, im Ordner mit dem Projektnamen. Sie wird ein neues Projekt, dein offenes bleibt unter Projekte. Ab 4.83 geht auch die ZIP, die die DAW beim Teilen macht.' },
  { titel: 'Synth-Klänge mit dem ganzen Projekt übernehmen',
    bisher: ['DAW-Projekt öffnen (oben)', 'Klang', 'Klänge aus der DAW übernehmen', 'Passt – öffnen'],
    notiz: 'Ist vorgewählt, wenn das Projekt Synth-Spuren aus der DAW hat: jede Spur bekommt Klang, Echo und EQ wie in der DAW.' },
  { titel: 'Einen Synth-Klang aus der DAW auf eine Spur holen',
    bisher: ['Synth-Spur wählen', 'KLANG', 'Klang-Namen oben antippen', 'Aus DAW-Datei', '.cbp wählen', 'Spur antippen'],
    neu: ['≡ Menü', 'Projekt', 'Import', 'Klang aus DAW-Datei'],
    notiz: 'Danach stellt „↳ EQ wie in der DAW“ den Spur-EQ ein. Eingebaute Klänge im selben Stil heißen „Retro-…“ (z. B. Retro-Lead Hell).' },
  { titel: 'Gesang aus der DAW holen',
    bisher: ['≡ Menü', 'Projekt', 'Export', 'Gesang aus deiner DAW holen'],
    neu: ['≡ Menü', 'Projekt', 'Import', 'Gesang aus deiner DAW holen'],
    notiz: 'Anleitung in 6 Schritten: Gesang trocken als WAV aus der DAW, hier als Gesang laden, Chor erzeugen, als Einzelstücke zurück.' },
  { titel: 'Singen, Takes und Chor',
    bisher: ['über der Tastatur', 'SINGEN'],
    notiz: 'In jedem Gesang-Blatt steht oben dieselbe Leiste: Mikrofon · Takes · Chor – aufnehmen, auswählen, bearbeiten, Chor.' },
  { titel: 'Video',
    bisher: ['≡ Menü', 'Projekt', 'Video'],
    notiz: '9:16 hochkant oder 16:9 quer, mit Ton. Nach „Video erstellen“ zeigt ▶ im Bild das Video vor dem Teilen.' },
  { titel: 'Spektral',
    bisher: ['≡ Menü', 'Analyse', 'Spektral …'],
    notiz: 'Oder direkt aus einem Take: Takes-Blatt › Im Spektrum öffnen.' },
  { titel: 'Mischen und Mastern',
    bisher: ['≡ Menü', 'Mix', 'Mix & Master …'],
    notiz: 'Quer gehalten auch oben über MIX. Schritte: 1 Messen · 2 Mischen · 3 Mastern.' },
  { titel: 'Alles andere',
    bisher: ['≡ Menü', 'Wo finde ich …?', 'Suchwort eintippen'],
    notiz: 'Zum Beispiel „Chor“, „Video“ oder „DAW“ – der Treffer zeigt den Weg und „Zeig es mir“ führt hin.' }
];

const IKON = {
  tasten: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8 5v8.5M12 5v8.5M16 5v8.5"/>',
  regler: '<path d="M6 4v16M12 4v16M18 4v16"/><rect class="voll" x="3.5" y="12.5" width="5" height="3.5" rx="1"/><rect class="voll" x="9.5" y="6.5" width="5" height="3.5" rx="1"/><rect class="voll" x="15.5" y="10" width="5" height="3.5" rx="1"/>',
  ordner: '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2h7.5A2.5 2.5 0 0 1 21 9.5v7a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5z"/><path d="M12 10.5v5.5M9.5 13.5 12 16l2.5-2.5"/>',
  preis: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle class="voll" cx="7.5" cy="7.5" r="1.6"/>',
  wind: '<path d="M3 9h10.5A3 3 0 1 0 10.5 6"/><path d="M3 14h14.5a3 3 0 1 1-3 3"/>',
  kamera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>',
  kompass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5z"/>',
  buch: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19M9 7.5h6"/>',
  sprech: '<path d="M4 5h16v11H9.5L4 20z"/><path d="M8 9h8M8 12.5h5"/>',
  hase: '<path d="M9.5 8.7C7.4 6.6 6.3 2.5 8.1 2s3.1 3.3 3.4 6.1M14.5 8.7c2.1-2.1 3.2-6.2 1.4-6.7s-3.1 3.3-3.4 6.1"/><circle cx="12" cy="14.6" r="6.4"/><circle class="voll" cx="9.6" cy="13.9" r="1.15"/><circle class="voll" cx="14.4" cy="13.9" r="1.15"/><path d="M11 17.3h2"/>',
  noten: '<path d="M9 17.5V5.5l11-2v12"/><circle class="voll" cx="6.5" cy="17.5" r="2.5"/><circle class="voll" cx="17.5" cy="15.5" r="2.5"/>',
  topf: '<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M2 10h20M9 6c0-1 1-1 1-2M14 6c0-1 1-1 1-2"/>',
  saeule: '<path d="M4 21h16M5 18h14M6 18V9M10 18V9M14 18V9M18 18V9M3 9h18L12 3z"/>',
  wolke: '<path d="M7.4 19h9.8a4.4 4.4 0 0 0 .7-8.75A6 6 0 0 0 6.4 9.3 4.9 4.9 0 0 0 7.4 19z"/>',
  idee: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>'
};
// Kleine Bedien-Symbole (gezeichnet, keine Schriftzeichen)
const S = {
  i: '<circle class="voll" cx="12" cy="6.5" r="1.7"/><path d="M12 11v7"/>',
  zu: '<path d="M6 6l12 12M18 6 6 18"/>',
  pfeil: '<path d="M9 5l7 7-7 7"/>',
  ext: '<path d="M7 17 17 7M9 7h8v8"/>',
  rein: '<path d="M5 12h13M13 6l6 6-6 6"/>',
  kopie: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/>',
  haken: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  achtung: '<circle cx="12" cy="12" r="9"/><path d="M12 7.2v6"/><circle class="voll" cx="12" cy="16.7" r="1.3"/>',
  runter: '<path d="M6 9l6 6 6-6"/>',
  auto: '<circle cx="12" cy="12" r="8.5"/><path class="voll" d="M12 3.5a8.5 8.5 0 0 1 0 17z"/>',
  hell: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M5.3 18.7l1.5-1.5M17.2 6.8l1.5-1.5"/>',
  dunkel: '<path d="M20 14.6A8.5 8.5 0 1 1 9.4 4a7 7 0 0 0 10.6 10.6z"/>',
  schluessel: '<circle cx="8" cy="15.5" r="4"/><path d="M10.9 12.6 19 4.5M15.5 8l2.6 2.6M13.4 10.1l2 2"/>',
  person: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20a7 7 0 0 1 14 0"/><path d="M4 4l16 16"/>',
  geraete: '<rect x="2.5" y="5" width="13" height="9.5" rx="1.5"/><path d="M1.5 18h15"/><rect x="17.5" y="8" width="5" height="11" rx="1.3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  schloss: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  laden: '<path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 4v4.5h-4.5"/>'
};
const svg = (d, k = '') => `<svg class="sym${k ? ' ' + k : ''}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;

const $ = (s, w = document) => w.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const norm = s => String(s).toLowerCase().replace(/­/g, '').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
// Andere Schreibweisen, die die Suche auch findet (nur im Suchtext, nicht sichtbar): „QBasis“, „Q-Basis“, „Q Basis“ = DAW
const SYNONYME = { daw: 'cubasis qbasis kubasis', cubasis: 'qbasis kubasis daw' };
const suchText = s => { let t = norm(s); for (const w in SYNONYME) if (t.includes(w)) t += ' ' + SYNONYME[w]; return t; };
const suchWorte = s => norm(s).replace(/\bq[\s\-‐-–]+(?=b|$)/g, 'q').trim().split(/\s+/).filter(Boolean);

/* ---------- Farbe je App: so dunkel, dass weiße Schrift gut lesbar bleibt (Kontrast ≥ 4,5) ---------- */
const HELL = {};
function hellFuer(h) {
  if (HELL[h] != null) return HELL[h];
  const lum = (hue, s, l) => {
    const k = n => (n + hue / 30) % 12, a = s * Math.min(l, 1 - l);
    const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
    const lin = c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
    return .2126 * lin(f(0)) + .7152 * lin(f(8)) + .0722 * lin(f(4));
  };
  let l = 52;
  // Der Name steht im unteren Teil – dort mischt sich der Verlauf etwa auf l + 3 %
  while (l > 22 && 1.05 / (lum((h + 356) % 360, .85, (l + 3) / 100) + .05) < 4.5) l--;
  return (HELL[h] = l);
}
const farbStil = a => `--h:${a.farbe};--l:${hellFuer(a.farbe)}%`;

/* ---------- Daten zusammenführen ---------- */
let DATEN = {};
try { DATEN = JSON.parse($('#daten').textContent) || {}; } catch (e) { DATEN = {}; }
const TEXTE = (DATEN.apps && DATEN.apps.haupt) || [];
const VERLAUF = (DATEN.verlauf && DATEN.verlauf.apps) || {};
const WZ = (DATEN.apps && DATEN.apps.werkzeuge) || [];
const LISTE = APPS.map(a => {
  const t = TEXTE.find(x => x.id === a.id) || {}, w = WZ.find(x => x.id === a.id) || {};
  const r = { ...w, ...t, ...a, ver: a.ver || t.version || '' };
  // Kurzlink (Cloudflare) statt GitHub-Pfad – zum Öffnen und Weitergeben (Xander 29.11.)
  if (a.adr) r.link = 'https://' + a.adr.replace(/^https?:\/\//, '');
  return r;
}).concat(TEXTE.filter(t => !APPS.some(a => a.id === t.id)).map(t => ({ ikon: 'idee', farbe: 250, ...t, ver: t.version || '' })))
  .concat(WZ.filter(w => !APPS.some(a => a.id === w.id) && !TEXTE.some(t => t.id === w.id))
    .map(w => ({ ikon: 'sprech', gruppe: 'werkzeuge', farbe: WERKZEUG_FARBE[w.id] ?? 25, ...w })));
const istWerkzeug = a => WZ.some(w => w.id === a.id);
const gruppeVon = a => (a.gruppe in GRUPPEN ? a.gruppe : '');
// Reihenfolge wie auf der Seite: erst nach Gruppe, darin wie in APPS
const REIHE = [...Object.keys(GRUPPEN), ''].flatMap(g => LISTE.filter(a => gruppeVon(a) === g));
const liste = (x, n) => (Array.isArray(x) ? x : []).slice(0, n);

/* ---------- Wochen (Montag bis Sonntag). Namen rechnet die Seite aus dem heutigen Datum. ---------- */
const TAG = 864e5;
const tagNr = iso => { const [y, m, d] = String(iso).split('-').map(Number); return Date.UTC(y, m - 1, d) / TAG; };
const isoVon = nr => new Date(nr * TAG).toISOString().slice(0, 10);
const jetzt = new Date();
const wtag = (jetzt.getDay() + 6) % 7; // 0 = Montag … 6 = Sonntag
const montagHeute = Date.UTC(jetzt.getFullYear(), jetzt.getMonth(), jetzt.getDate()) / TAG - wtag;
const tm = iso => { const [, m, d] = String(iso).split('-').map(Number); return [d, m]; };
const spanne = (von, bis) => { const [d1, m1] = tm(von), [d2, m2] = tm(bis || isoVon(tagNr(von) + 6)); return m1 === m2 ? `${d1}.–${d2}.${m2}.` : `${d1}.${m1}.–${d2}.${m2}.`; };
const relName = von => {
  const i = Math.max(0, Math.round((montagHeute - tagNr(von)) / 7));
  return i === 0 ? (wtag >= 5 ? 'Dieses Wochenende' : 'Diese Woche') : i === 1 ? 'Voriges' : i === 2 ? 'Vorvoriges' : `Vor ${i} Wochen`;
};
const EINZELN = 5; // so viele Wochen bekommen einen eigenen Knopf, alles davor steht unter „Älter“
const sichtbar = new Set(LISTE.map(a => a.id));
const alleVon = [...new Set(Object.entries(VERLAUF).filter(([id]) => sichtbar.has(id))
  .flatMap(([, a]) => (a.wochen || []).map(w => w.von)))].sort().reverse();
const WOCHEN = alleVon.slice(0, EINZELN).map(von => ({ key: von, von: [von], name: relName(von), datum: spanne(von) }));
if (alleVon.length > EINZELN) {
  const rest = alleVon.slice(EINZELN), [d, m] = tm(isoVon(tagNr(rest[0]) + 6));
  WOCHEN.push({ key: 'aelter', von: rest, name: 'Älter', datum: `bis ${d}.${m}.` });
}
const eintraege = (id, w) => ((VERLAUF[id] && VERLAUF[id].wochen) || []).filter(x => w.von.includes(x.von));
const ersteWoche = id => ((VERLAUF[id] && VERLAUF[id].wochen) || []).map(x => x.von).sort()[0] || null;
// „Neu“-Plakette: App hat einen Eintrag in der laufenden Woche (Montag bis Sonntag)
const DIESE = isoVon(montagHeute);
const NEU = new Set(LISTE.filter(a => ((VERLAUF[a.id] && VERLAUF[a.id].wochen) || []).some(w => w.von === DIESE)).map(a => a.id));
const offen = LISTE.flatMap(a => liste(a.brauche, 9).map(t => [a, t]));

/* ---------- Bausteine ---------- */
const FRISCH = {}; // frisch gelesene Versionen
const verText = a => FRISCH[a.id] || a.ver;
const punkte = (arr, klasse = '') => `<ul class="punkte${klasse ? ' ' + klasse : ''}">${arr.map(p => `<li>${esc(p)}</li>`).join('')}</ul>`;
const block = (titel, arr, klasse) => `<span class="etikett">${esc(titel)}</span>${punkte(arr, klasse)}`;
const mini = a => `<span class="mini" style="${farbStil(a)}" aria-hidden="true"><svg viewBox="0 0 24 24" class="sym">${IKON[a.ikon] || IKON.idee}</svg></span>`;

function kachel(a) {
  const plak = (a.ver ? `<span class="plak" data-ver="${esc(a.id)}">${esc(verText(a))}</span>` : '') + (NEU.has(a.id) ? '<span class="plak neu">Neu</span>' : '');
  return `<div class="kachel" style="${farbStil(a)}" data-id="${esc(a.id)}">
    <a class="k-link" href="${esc(linkVon(a))}"${a.extern ? ' rel="noopener"' : ''} aria-label="${esc(a.name)}${a.ver ? ', ' + esc(verText(a)) : ''}${NEU.has(a.id) ? ', neu diese Woche' : ''}${a.extern ? ', eigene Seite' : ''}">
      <span class="k-sym" aria-hidden="true">${svg(IKON[a.ikon] || IKON.idee)}${a.extern ? `<span class="k-ext">${svg(S.ext)}</span>` : ''}</span>
      <span class="k-fuss" aria-hidden="true"><span class="k-name">${esc(a.chip || a.name)}</span><span class="k-plak">${plak}</span></span>
    </a>
    <button class="k-info" type="button" data-info="${esc(a.id)}" aria-label="Mehr zu ${esc(a.name)}"><span>${svg(S.i)}</span></button>
  </div>`;
}

/* ---------- Startseite: Gruppen-Chips und Kacheln ---------- */
let gruppe = '';
const eingabe = $('#suche');
function zeichneChips() {
  const da = Object.keys(GRUPPEN).filter(g => LISTE.some(a => gruppeVon(a) === g));
  $('#gruppen').innerHTML = da.map(g => {
    return `<button type="button" class="chip" data-gruppe="${g}" aria-pressed="${gruppe === g}">${svg(S.zu)}${esc(GRUPPEN[g])}</button>`;
  }).join('');
}
function zeichne() {
  const worte = suchWorte(eingabe.value), sucht = worte.length > 0;
  let html = '';
  if (sucht) html = zeichneSuche(worte);
  else {
    const welche = gruppe ? [gruppe] : [...Object.keys(GRUPPEN), ''];
    html = welche.map(g => {
      const apps = LISTE.filter(a => gruppeVon(a) === g);
      return apps.length ? `<section class="gruppe" aria-label="${esc(g ? GRUPPEN[g] : 'Weitere')}"><h2 class="g-titel">${esc(g ? GRUPPEN[g] : 'Weitere')}</h2><div class="gitter">${apps.map(kachel).join('')}</div></section>` : '';
    }).join('');
  }
  $('#inhalt').innerHTML = html;
  $('#leer').hidden = !!html;
  $('#gruppen').querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', !sucht && b.dataset.gruppe === gruppe));
}

/* ---------- Suche: Kacheln der passenden Apps, darunter die Treffer in den Texten ---------- */
const INDEX = LISTE.map(a => {
  const zeilen = [], dazu = (tag, t, ziel) => t && zeilen.push({ tag, t, ziel, s: suchText(a.name + ' ' + t) });
  dazu('', a.kurz);
  liste(a.ausprobieren, 99).forEach(t => dazu('Probier aus', t));
  liste(a.in_arbeit, 99).forEach(t => dazu('In Arbeit', t));
  liste(a.brauche, 99).forEach(t => dazu('Brauche ich', t));
  dazu('Werkzeug', a.wofuer);
  ((VERLAUF[a.id] && VERLAUF[a.id].wochen) || []).forEach(w => liste(w.neu, 99).forEach(t => dazu(spanne(w.von, w.bis), t)));
  if (a.id === 'synq' && WEGE_ZEIGEN) WEGE.forEach(w => zeilen.push({ tag: 'Wo finde ich', t: `${w.titel}: ${(w.neu || w.bisher).join(' › ')}`, ziel: 'finden',
    s: suchText([a.name, w.titel, w.notiz, w.bisher.join(' '), (w.neu || []).join(' ')].join(' ')) }));
  return { a, name: suchText([a.name, a.chip || '', a.adr || '', GRUPPEN[gruppeVon(a)] || ''].join(' ')), zeilen };
});
let ersterTreffer = null;
function zeichneSuche(worte) {
  const passt = s => worte.every(w => s.includes(w));
  const namen = [], texte = [];
  for (const x of INDEX) {
    if (passt(x.name)) namen.push(x);
    else { const z = x.zeilen.filter(z => passt(z.s)); if (z.length) texte.push([x, z]); }
  }
  ersterTreffer = namen[0] ? namen[0].a : null;
  const apps = namen.map(x => x.a).concat(texte.map(([x]) => x.a));
  if (!apps.length) return '';
  const zeilen = texte.flatMap(([x, z]) => z.slice(0, 4).map(y => [x.a, y]));
  return `<div class="gitter" style="margin-top:8px">${apps.map(kachel).join('')}</div>`
    + (zeilen.length ? `<section class="treffer"><h2 class="g-titel">In den Texten</h2><ul>${zeilen.map(([a, y]) =>
      `<li><a href="#${y.ziel || 'app=' + esc(a.id)}">${mini(a)}<span class="t-tx"><b>${esc(a.chip || a.name)}${y.tag ? ' · ' + esc(y.tag) : ''}</b>${esc(y.t)}</span>${svg(S.pfeil, 'pf')}</a></li>`).join('')}</ul></section>` : '');
}

/* ---------- Blätter: App, Was ist neu, Brauche ich von dir ---------- */
const dlg = $('#blatt'), bKopf = $('#blatt-kopf'), bInhalt = $('#blatt-inhalt');
const zuKnopf = `<button type="button" class="zu" data-zu aria-label="Schließen">${svg(S.zu)}</button>`;

function blattApp(a, wege) {
  const wochen = (VERLAUF[a.id] && VERLAUF[a.id].wochen) || [];
  const neu = NEU.has(a.id);
  // Ist die App in dieser Woche neu dazugekommen, steht das oben (Punkt „Neue App: …“ aus verlauf.json)
  const neuApp = neu ? wochen.filter(w => w.von === DIESE).flatMap(w => liste(w.neu, 9)).find(p => /^Neue App\b/.test(p)) : null;
  const probier = liste(a.ausprobieren, 9), probierListe = neuApp && !probier.includes(neuApp) ? [neuApp, ...probier] : probier;
  const i = REIHE.indexOf(a), vor = REIHE[i - 1], nach = REIHE[i + 1];
  bKopf.innerHTML = `${mini(a)}<div class="b-titel"><h2 id="blatt-titel">${esc(a.name)}</h2><div class="b-plak">${a.ver ? `<span class="ver" data-ver="${esc(a.id)}">${esc(verText(a))}</span>` : ''}${neu ? '<span class="ver neu">Neu diese Woche</span>' : ''}${gruppeVon(a) ? `<span class="ver alt">${esc(GRUPPEN[gruppeVon(a)])}</span>` : ''}</div></div>${zuKnopf}`;
  bInhalt.innerHTML = `
    <a class="oeffnen" href="${esc(linkVon(a))}"${a.extern ? ' rel="noopener"' : ''}>Öffnen${svg(a.extern ? S.ext : S.rein)}</a>
    ${a.adr ? `<div class="adr-zeile"><span class="adr">${esc(a.adr)}</span><button type="button" class="kopie" data-kopie="https://${esc(a.adr)}">${svg(S.kopie)}<span>Kopieren</span></button></div>` : ''}
    ${a.kurz ? `<p class="b-kurz">${esc(a.kurz)}</p>` : ''}
    ${probierListe.length ? block(neu ? 'Neu – probier aus' : 'Probier aus', probierListe) : ''}
    ${liste(a.in_arbeit, 9).length ? block('In Arbeit', liste(a.in_arbeit, 9), 'leise') : ''}
    ${liste(a.brauche, 9).length ? `<div class="bra">${block('Brauche ich von dir', liste(a.brauche, 9))}</div>` : ''}
    ${istWerkzeug(a) ? `<p class="wz-notiz"><b>Werkzeug – nur nötig, wenn ich darum bitte.</b>${esc(a.wofuer || '')}</p>` : ''}
    ${a.id === 'synq' && WEGE_ZEIGEN ? wegeBlock(wege) : ''}
    <span class="etikett">Woche für Woche</span>
    ${wochen.length ? `<ol class="strang">${wochen.map(w => `<li>
      <div class="s-kopf"><b>${esc(relName(w.von))}</b><span class="datum">${esc(spanne(w.von, w.bis))}</span>${w.version ? `<span class="ver">${esc(w.version)}</span>` : ''}</div>
      ${punkte(liste(w.neu, 9))}</li>`).join('')}</ol>` : '<p class="leer-text">Für diese App gibt es noch keinen Verlauf.</p>'}
    <div class="blaettern">
      <button type="button" data-geh="${vor ? 'app=' + esc(vor.id) : ''}" data-ersetzen${vor ? '' : ' disabled'}>‹ ${esc(vor ? vor.chip || vor.name : '')}</button>
      <button type="button" data-geh="${nach ? 'app=' + esc(nach.id) : ''}" data-ersetzen${nach ? '' : ' disabled'}>${esc(nach ? nach.chip || nach.name : '')} ›</button>
    </div>`;
  dlg.style.cssText = farbStil(a);
}
function wegeBlock(offenHalten) {
  const pfad = s => `<ol class="pfad">${s.map(x => `<li><span class="taste">${esc(x)}</span></li>`).join('')}</ol>`;
  return `<details class="werk" id="finden"${offenHalten ? ' open' : ''}><summary>Wo finde ich was im Synquenzer?${svg(S.runter)}</summary><div class="innen">
    <p class="hinweis">Steht auch in der App unter ≡ Menü › Wo finde ich …? Grün „ab 4.83“: der Weg mit dem neuen Import-Knopf.</p><div class="wege">`
    + WEGE.map(w => `<div class="weg"><h3>${esc(w.titel)}</h3>
      <div class="zeile">${w.neu ? '<span class="wann">bisher</span>' : ''}${pfad(w.bisher)}</div>
      ${w.neu ? `<div class="zeile neu"><span class="wann neu">ab 4.83</span>${pfad(w.neu)}</div>` : ''}
      ${w.notiz ? `<p class="notiz">${esc(w.notiz)}</p>` : ''}</div>`).join('') + '</div></div></details>';
}

function blattWoche(key) {
  const i = Math.max(0, WOCHEN.findIndex(x => x.key === key)), w = WOCHEN[i];
  bKopf.innerHTML = `<div class="b-titel"><h2 id="blatt-titel">Was ist neu</h2></div>${zuKnopf}`;
  dlg.style.cssText = '';
  if (!w) { bInhalt.innerHTML = '<p class="leer-text">Noch kein Verlauf eingetragen.</p>'; return; }
  const mit = [], ohne = [];
  for (const a of REIHE) {
    const e = eintraege(a.id, w), seit = ersteWoche(a.id);
    if (e.length) mit.push([a, e]);
    else if (seit ? seit < w.von[w.von.length - 1] : i === 0) ohne.push(a); // nur Apps, die es da schon gab
  }
  bInhalt.innerHTML = `<div class="wochen">${WOCHEN.map(x => `<button type="button" class="wo" data-geh="woche=${esc(x.key)}" data-ersetzen aria-pressed="${x.key === w.key}"><b>${esc(x.name)}</b><small>${esc(x.datum)}</small></button>`).join('')}</div>
    <p class="info">${esc(w.name)} · ${esc(w.datum)} · ${mit.length ? `Neues in ${mit.length} ${mit.length === 1 ? 'App' : 'Apps'}` : 'nichts Neues'}</p>
    ${mit.map(([a, e]) => `<article class="w-app" style="${farbStil(a)}">
      <a class="w-kopf" href="#app=${esc(a.id)}">${mini(a)}<b>${esc(a.name)}</b>${e.length === 1 && e[0].version ? `<span class="ver${i === 0 ? '' : ' alt'}">${i === 0 ? '' : 'damals '}${esc(e[0].version)}</span>` : ''}${svg(S.pfeil, 'pf')}</a>
      ${e.length === 1 ? punkte(liste(e[0].neu, 9)) : e.map(x => block(`${spanne(x.von, x.bis)}${x.version ? ' · ' + x.version : ''}`, liste(x.neu, 9))).join('')}
    </article>`).join('')}
    ${ohne.length ? `<div class="ohne"><p>In dieser Woche ohne Neues:</p><div>${ohne.map(a => `<a href="#app=${esc(a.id)}">${mini(a)}${esc(a.chip || a.name)}</a>`).join('')}</div></div>` : ''}`;
}

function blattBrauche() {
  bKopf.innerHTML = `<div class="b-titel"><h2 id="blatt-titel">Brauche ich von dir</h2></div>${zuKnopf}`;
  dlg.style.cssText = '';
  bInhalt.innerHTML = `<ul class="br-liste">${offen.map(([a, t]) => `<li><a href="#app=${esc(a.id)}" data-spring=".bra">${mini(a)}<span class="br-tx"><b>${esc(a.chip || a.name)}</b>${esc(t)}</span>${svg(S.pfeil, 'pf')}</a></li>`).join('')}</ul>`;
}

/* ---------- Adresse (#…) ↔ Blatt. Zurück-Geste schließt das Blatt. ---------- */
function ausHash() {
  const h = decodeURIComponent(location.hash.slice(1)); let m;
  if ((m = h.match(/^app=([\w-]+)$/)) && LISTE.some(a => a.id === m[1])) return { art: 'app', id: m[1] };
  if (h === 'finden' && WEGE_ZEIGEN && LISTE.some(a => a.id === 'synq')) return { art: 'app', id: 'synq', wege: true };
  if (h === 'neu' || h === 'woche') return { art: 'woche', key: WOCHEN[0] && WOCHEN[0].key };
  if ((m = h.match(/^woche=([\w-]+)$/)) && WOCHEN.some(w => w.key === m[1])) return { art: 'woche', key: m[1] };
  if (h === 'brauche' && offen.length) return { art: 'brauche' };
  if (h === 'speicher') return { art: 'speicher' };
  return null;
}
let gezeigt = '', springen = null, geoeffnetUm = 0, zuTimer = 0;
function zeige() {
  const z = ausHash(), k = z ? JSON.stringify(z) : '';
  if (k === gezeigt && (!z || dlg.open)) return;
  gezeigt = k;
  if (!z) { schliesseSichtbar(); return; }
  if (z.art === 'app') blattApp(LISTE.find(a => a.id === z.id), z.wege);
  else if (z.art === 'woche') blattWoche(z.key);
  else if (z.art === 'speicher') blattSpeicher();
  else blattBrauche();
  clearTimeout(zuTimer); dlg.classList.remove('geht');
  if (!dlg.open) { dlg.showModal(); geoeffnetUm = performance.now(); }
  const ziel = (springen && $(springen, dlg)) || (z.wege && $('#finden', dlg));
  springen = null;
  if (ziel) ziel.scrollIntoView({ block: 'start' }); else dlg.scrollTop = 0;
  // Fokus auf das Blatt selbst, nicht auf den ersten Knopf (sonst springt die Tastatur-Markierung)
  dlg.focus({ preventScroll: true });
  bKopf.classList.toggle('schatten', dlg.scrollTop > 4);
}
function schliesseSichtbar() {
  if (!dlg.open || dlg.classList.contains('geht')) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still) { dlg.close(); return; }
  dlg.classList.add('geht');
  zuTimer = setTimeout(() => { dlg.classList.remove('geht'); dlg.close(); }, 170);
}
// Neues Blatt: eigener Schritt im Verlauf (Zurück schließt es). ersetzen = im offenen Blatt blättern ohne neuen Schritt.
function geh(h, ersetzen) {
  if (location.hash.slice(1) === h) { zeige(); return; }
  const tiefe = (history.state && history.state.blatt) || 0;
  if (ersetzen && dlg.open) history.replaceState({ blatt: tiefe }, '', '#' + h);
  else history.pushState({ blatt: tiefe + 1 }, '', '#' + h);
  zeige();
}
function schliessen() {
  const tiefe = (history.state && history.state.blatt) || 0;
  if (tiefe > 0) history.go(-tiefe); // zurück bis vor das erste Blatt – popstate schließt
  else { history.replaceState(null, '', location.pathname + location.search); zeige(); }
}
addEventListener('popstate', zeige);
addEventListener('hashchange', zeige);
dlg.addEventListener('cancel', e => { e.preventDefault(); schliessen(); });
dlg.addEventListener('click', e => { if (e.target === dlg && performance.now() - geoeffnetUm > 350) schliessen(); });
dlg.addEventListener('scroll', () => bKopf.classList.toggle('schatten', dlg.scrollTop > 4), { passive: true });

/* ---------- Bedienung ---------- */
let langOffen = false, druck = null;
// Nach langem Drücken: Klick und Kontextmenü, die noch zu diesem Finger gehören, verschlucken – sonst trifft das Loslassen
// das eben geöffnete Blatt (Öffnen-Knopf oder abgedunkelter Rand). Neues Aufsetzen oder eine Taste setzt das zurück.
addEventListener('pointerdown', () => { langOffen = false; }, true);
addEventListener('keydown', () => { langOffen = false; }, true);
addEventListener('click', e => { if (langOffen) { langOffen = false; e.preventDefault(); e.stopImmediatePropagation(); } }, true);
addEventListener('contextmenu', e => { if (langOffen) e.preventDefault(); }, true);
// Manche Handy-Browser zeigen das Eindrücken (:active) nur, wenn es irgendwo einen touchstart-Empfänger gibt
addEventListener('touchstart', () => {}, { passive: true });
document.addEventListener('click', e => {
  if (e.target.closest('[data-zu]')) { schliessen(); return; }
  const info = e.target.closest('[data-info]'); if (info) { geh('app=' + info.dataset.info); return; }
  const chip = e.target.closest('.chip');
  if (chip) { gruppe = gruppe === chip.dataset.gruppe ? '' : chip.dataset.gruppe; eingabe.value = ''; zeichne(); return; }
  const kopie = e.target.closest('[data-kopie]'); if (kopie) { kopiere(kopie); return; }
  const s = e.target.closest('[data-spring]'); if (s) springen = s.dataset.spring;
  const l = e.target.closest('a[href^="#"]'); if (l) { e.preventDefault(); geh(l.getAttribute('href').slice(1)); return; }
  const b = e.target.closest('button[data-geh]'); if (b && b.dataset.geh) geh(b.dataset.geh, b.hasAttribute('data-ersetzen'));
});
// Lange drücken auf eine Kachel = Info-Blatt (wie auf dem Home-Bildschirm)
$('#inhalt').addEventListener('pointerdown', e => {
  const k = e.target.closest('.k-link'); if (!k || e.button > 0) return;
  const id = k.parentElement.dataset.id, x = e.clientX, y = e.clientY;
  clearTimeout(druck && druck.t);
  druck = { x, y, t: setTimeout(() => { druck = null; langOffen = true; geh('app=' + id); }, 480) };
});
const loslassen = () => { if (druck) { clearTimeout(druck.t); druck = null; } };
addEventListener('pointermove', e => { if (druck && Math.hypot(e.clientX - druck.x, e.clientY - druck.y) > 10) loslassen(); }, { passive: true });
['pointerup', 'pointercancel'].forEach(t => addEventListener(t, loslassen, { passive: true, capture: true }));
addEventListener('scroll', loslassen, { passive: true, capture: true });
$('#inhalt').addEventListener('contextmenu', e => {
  const k = e.target.closest('.k-link'); if (!k) return;
  e.preventDefault(); loslassen();
  if (!dlg.open) { langOffen = true; geh('app=' + k.parentElement.dataset.id); }
});
eingabe.addEventListener('input', () => { gruppe = ''; zeichne(); });
eingabe.addEventListener('keydown', e => {
  if (e.key === 'Escape' && eingabe.value) { eingabe.value = ''; zeichne(); }
  if (e.key === 'Enter') { if (ersterTreffer) location.href = linkVon(ersterTreffer); else eingabe.blur(); }
});
$('#neu-knopf').addEventListener('click', () => geh('neu'));

async function kopiere(knopf) {
  const text = knopf.dataset.kopie, tx = knopf.querySelector('span');
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
    try { const t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0';
      dlg.append(t); t.select(); ok = document.execCommand('copy'); t.remove(); } catch (e2) {}
  }
  if (!ok) { const sel = getSelection(), r = document.createRange(); r.selectNodeContents(knopf.previousElementSibling); sel.removeAllRanges(); sel.addRange(r); }
  knopf.querySelector('svg').outerHTML = svg(ok ? S.haken : S.kopie);
  tx.textContent = ok ? 'Kopiert' : 'Markiert';
  clearTimeout(knopf._t); knopf._t = setTimeout(() => { if (knopf.isConnected) { knopf.querySelector('svg').outerHTML = svg(S.kopie); tx.textContent = 'Kopieren'; } }, 1600);
}

/* ---------- Speicher-Code: ein Code für alle angeschlossenen Apps (Cloud-Speicher, Anleitung: EINBAU.md beim Speicher-Baustein) ----------
   Angeschlossen = Eintrag in APPS hat sync: '<Name der App im Speicher>' (genau der Name aus Speicher.start({ app })).
   Nur diese Kacheln bekommen #sync=CODE an den Link – nur im #-Teil, der nie an einen Server geht; die App nimmt ihn sofort
   aus der Adresse. Apps ohne Speicher-Baustein ließen den Code in der Adresszeile stehen (Gefahr beim Teilen), darum nicht dort. */
const SP_ADR = 'https://dbdnsryoivvezspgydpx.supabase.co/functions/v1/speicher?forceFunctionRegion=eu-central-1';
const SP_ABC = '0123456789ABCDEFGHJKMNPQRSTVWXYZ', SP_K = 'speicher-code';
const SYNC = LISTE.filter(a => a.sync);
const spaeterSp = f => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 2000 }) : setTimeout(f, 400));
// Code prüfen wie der Server: 28 Zeichen + 2 Prüfzeichen (erkennt jeden Tippfehler und jeden Dreher). O = 0, I/L = 1, U = V.
const spRoh = x => String(x || '').toUpperCase().replace(/[\s\-_.‐-―]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1').replace(/U/g, 'V');
function spNorm(x) {
  const s = spRoh(x);
  if (!/^[0-9A-HJKMNP-TV-Z]{30}$/.test(s)) return null;
  let c = 0; for (const ch of s.slice(0, 28)) c = (c * 32 + SP_ABC.indexOf(ch)) % 1021;
  return SP_ABC[c >> 5] + SP_ABC[c & 31] === s.slice(28) ? s : null;
}
const spZeige = c => (c ? c.replace(/(.{5})(?=.)/g, '$1-') : '');
let spCode = null, spStand = null, spLaeuft = null, spFrisch = false;
try { spCode = spNorm(localStorage.getItem(SP_K)); } catch (e) {}
// Die Übersicht selbst mit #sync=CODE geöffnet (z. B. zweites Gerät): übernehmen und sofort aus der Adresse nehmen
if (/(^|&)sync=/.test(location.hash.slice(1))) {
  const teile = location.hash.slice(1).split('&'), roh = (teile.find(t => t.startsWith('sync=')) || '').slice(5);
  const rest = teile.filter(t => t && !t.startsWith('sync='));
  history.replaceState(null, '', location.pathname + location.search + (rest.length ? '#' + rest.join('&') : ''));
  let c = null; try { c = spNorm(decodeURIComponent(roh)); } catch (e) {}
  if (c) { spCode = c; try { localStorage.setItem(SP_K, c); } catch (e) {} }
}
function linkVon(a) {
  if (!a.sync || !spCode || a.extern) return a.link;
  const l = /^https?:\/\/[^/#?]+$/.test(a.link) ? a.link + '/' : a.link; // „https://x.pages.dev“ → „…/“ vor dem #
  return l + (l.includes('#') ? '&' : '#') + 'sync=' + spCode;
}
async function spRufe(b) {
  const ab = new AbortController(), t = setTimeout(() => ab.abort(), 20000);
  let r, j;
  try { r = await fetch(SP_ADR, { method: 'POST', headers: { 'content-type': 'text/plain;charset=UTF-8' }, body: JSON.stringify(b), credentials: 'omit', cache: 'no-store', signal: ab.signal }); }
  catch (e) { throw Object.assign(new Error('Keine Verbindung zum Speicher. Bitte gleich nochmal versuchen.'), { fehler: 'netz' }); }
  finally { clearTimeout(t); }
  try { j = await r.json(); } catch (e) { throw new Error(`Der Speicher hat unlesbar geantwortet (${r.status}).`); }
  if (!j.ok) throw Object.assign(new Error(j.text || 'Das hat nicht geklappt.'), { fehler: j.fehler });
  return j;
}
function spMerke(c) {
  spCode = c; spStand = null;
  try { if (c) localStorage.setItem(SP_K, c); else localStorage.removeItem(SP_K); } catch (e) {}
  if (!c) { // auch die Kopie des Bausteins in der Datenbank dieses Geräts vergessen (sonst holen ihn die Apps hier zurück)
    try {
      const r = indexedDB.open('speicher-v1');
      r.onupgradeneeded = () => r.transaction.abort();
      r.onsuccess = () => { const d = r.result; if (d.objectStoreNames.contains('meta')) d.transaction('meta', 'readwrite').objectStore('meta').delete('code'); d.close(); };
    } catch (e) {}
  }
  spNeuZeichnen();
}
// Was liegt im Speicher? Eine Anfrage (liste) für alle Apps: je App Einträge, Größe, letzte Änderung
function spPruefe() {
  if (!spCode) return Promise.resolve();
  if (spLaeuft) return spLaeuft;
  const code = spCode;
  spStand = { prueft: true }; spNeuZeichnen();
  spLaeuft = spRufe({ aktion: 'liste', code }).then(r => {
    const je = {};
    const zu = (app, n, g, zeit) => { const x = je[app] || (je[app] = { n: 0, groesse: 0, zuletzt: 0 }); x.n += n; x.groesse += g; x.zuletzt = Math.max(x.zuletzt, Date.parse(zeit) || 0); };
    (r.eintraege || []).forEach(e => { if (!e.geloescht && !String(e.name).startsWith('~')) zu(e.app, 1, Number(e.groesse) || 0, e.geaendert); });
    (r.dateien || []).forEach(d => zu(d.app, 1, Number(d.groesse) || 0, d.geaendert));
    if (code === spCode) spStand = { je, belegt: Number(r.belegt) || 0, grenze: Number(r.grenze) || 0, zeit: Date.now() };
  }, e => { if (code === spCode) spStand = { fehler: e.message, code: e.fehler === 'code' }; })
    .finally(() => { spLaeuft = null; spNeuZeichnen(); });
  return spLaeuft;
}
const spGesichert = () => (spStand && spStand.je ? SYNC.filter(a => spStand.je[a.sync]) : []);
const spGroesse = n => (n < 1000 ? `${n} B` : n < 1e6 ? `${Math.round(n / 1000)} KB` : `${(n / 1e6).toLocaleString('de-DE', { maximumFractionDigits: n < 1e8 ? 1 : 0 })} MB`); // wie der Server: 1 MB = 1.000.000 Byte
function spWann(ms) {
  const d = new Date(ms), h = new Date(), tag = x => Date.UTC(x.getFullYear(), x.getMonth(), x.getDate());
  const t = Math.round((tag(h) - tag(d)) / TAG), uhr = d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
  return t <= 0 ? `heute ${uhr}` : t === 1 ? `gestern ${uhr}` : `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear() === h.getFullYear() ? '' : d.getFullYear()}`;
}
// Zustand für Knopf, Zeile und Blatt: aus (kein Code) · prueft · ok (alle gesichert) · teil (einige fehlen) · fehler
function spZustand() {
  if (!spCode) return { z: 'aus', text: 'Noch kein Speicher-Code' };
  if (!spStand || spStand.prueft) return { z: 'prueft', text: 'Wird geprüft …' };
  if (spStand.fehler) return { z: 'fehler', text: spStand.fehler };
  const n = SYNC.length, g = spGesichert().length;
  if (!n) return { z: 'bereit', text: 'Eingerichtet – noch keine App angeschlossen' };
  return g === n ? { z: 'ok', text: n === 1 ? 'Die App ist gesichert' : `Alle ${n} Apps gesichert` } : { z: 'teil', text: `${g} von ${n} Apps gesichert` };
}
function spKnopf() {
  const s = spZustand(), k = $('#sp-knopf'), z = $('#sp-zeile');
  if (k) {
    k.querySelector('.sp-punkt').className = 'sp-punkt ' + s.z;
    k.setAttribute('aria-label', `Speicher-Code: ${s.text}`); k.title = s.text;
  }
  if (z) z.hidden = !!spCode || !SYNC.length;
}
function spNeuZeichnen() {
  spKnopf();
  if (document.querySelector('#inhalt .kachel')) zeichne(); // Links der Kacheln mit/ohne #sync
  if (dlg.open && ausHash() && ausHash().art === 'speicher') blattSpeicher();
}

function blattSpeicher() {
  const s = spZustand();
  bKopf.innerHTML = `${mini({ farbe: 262, ikon: 'wolke' })}<div class="b-titel"><h2 id="blatt-titel">Dein Speicher-Code</h2><div class="b-plak"><span class="ver${s.z === 'ok' ? ' neu' : s.z === 'aus' || s.z === 'bereit' ? ' alt' : ''}">${esc(s.z === 'aus' ? 'nicht eingerichtet' : s.z === 'prueft' ? 'wird geprüft' : s.z === 'ok' ? 'gesichert' : s.z === 'fehler' ? 'Fehler' : 'eingerichtet')}</span></div></div>${zuKnopf}`;
  dlg.style.cssText = '--h:262;--l:' + hellFuer(262) + '%';
  bInhalt.innerHTML = spCode ? spMitCode(s) : spOhneCode();
}
function spOhneCode() {
  return `<div class="sp-vorteile">
      <div><span>${svg(S.schluessel)}</span><b>Ein Code</b><small>für alle Apps</small></div>
      <div><span>${svg(S.person)}</span><b>Kein Konto</b><small>keine E-Mail</small></div>
      <div><span>${svg(S.geraete)}</span><b>Jedes Gerät</b><small>alles wieder da</small></div>
    </div>
    <button type="button" class="sp-haupt" data-sp="neu">${svg(S.plus)}<span>Neuen Code erzeugen</span></button>
    <div class="sp-oder">oder</div>
    <form data-sp-form novalidate>
      <label class="etikett" for="sp-feld">Code schon vorhanden?</label>
      <input id="sp-feld" class="sp-feld" name="code" inputmode="text" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="40" placeholder="XXXXX-XXXXX-… eintippen oder einfügen" enterkeyhint="go">
      <p class="sp-meldung" id="sp-meldung" aria-live="polite"></p>
      <button type="submit" class="sp-zweit" data-sp-verbinden>${svg(S.rein)}<span>Verbinden</span></button>
    </form>
    <p class="sp-leise">Ohne Code bleibt alles nur auf diesem Gerät.</p>`;
}
function spMitCode(s) {
  const st = spStand || {}, je = st.je || {};
  const zeile = a => {
    const x = je[a.sync];
    const tx = x ? `gesichert · ${spGroesse(x.groesse)} · ${spWann(x.zuletzt)}` : st.je ? 'noch nichts in der Cloud – einmal öffnen' : st.fehler ? 'gerade nicht prüfbar' : 'wird geprüft …';
    return `<li style="${farbStil(a)}"><a class="sp-app" href="${esc(linkVon(a))}">${mini(a)}<span class="sp-app-tx"><b>${esc(a.name)}</b><small>${esc(tx)}</small></span>${st.je ? `<span class="sp-marke ${x ? 'ok' : 'fehlt'}" aria-hidden="true">${svg(x ? S.haken : S.pfeil)}</span>` : ''}</a></li>`;
  };
  const fremd = st.je ? Object.keys(je).filter(n => !SYNC.some(a => a.sync === n)) : [];
  const klein = s.z === 'prueft' ? 'Einen Moment.' : s.z === 'fehler' ? (st.code ? 'Diesen Code kennt der Speicher nicht (mehr). Prüfe ihn oder richte einen neuen ein.' : 'Später nochmal prüfen.')
    : !SYNC.length ? 'Die Apps bekommen den Speicher nach und nach – dein Code gilt dann für alle.'
    : s.z === 'ok' ? `Zuletzt geprüft ${spWann(st.zeit)}. Eine Kopie bleibt auch auf jedem Gerät.` : 'Öffne die übrigen Apps einmal von hier aus – dann sichern sie sich selbst.';
  const anteil = st.grenze ? Math.min(1, st.belegt / st.grenze) : 0;
  return `<div class="sp-karte${spFrisch ? ' frisch' : ''}">
      <span class="etikett" id="sp-code-titel">Dein Code</span>
      <div class="sp-code-zeile">
        <p class="sp-code" aria-labelledby="sp-code-titel">${spZeige(spCode).split('-').map(g => `<span>${g}</span>`).join('')}</p>
        <button type="button" class="kopie" data-kopie="${esc(spZeige(spCode))}">${svg(S.kopie)}<span>Kopieren</span></button>
      </div>
      <p class="sp-hinweis">${svg(S.schloss)}<span>Wie ein Passwort aufbewahren – damit holst du alles auf jedes Gerät.</span></p>
    </div>
    <div class="sp-stand ${s.z}" aria-live="polite"><span>${svg(s.z === 'ok' ? S.haken : s.z === 'prueft' ? S.laden : S.achtung)}</span><div><b>${esc(s.text)}</b><small>${esc(klein)}</small></div></div>
    ${SYNC.length ? `<ul class="sp-apps">${SYNC.map(zeile).join('')}</ul>` : ''}
    ${fremd.length ? `<p class="sp-leise" style="text-align:left">Außerdem im Speicher: ${fremd.map(n => `${esc(n)} (${spGroesse(je[n].groesse)})`).join(' · ')}</p>` : ''}
    ${st.grenze ? `<div class="sp-platz"><div class="sp-balken"><i style="transform:scaleX(${anteil.toFixed(4)})"></i></div><small>${spGroesse(st.belegt)} von ${spGroesse(st.grenze)} belegt</small></div>` : ''}
    <div class="sp-reihe"><button type="button" class="sp-zweit" data-sp="pruefen"${s.z === 'prueft' ? ' disabled' : ''}>${svg(S.laden)}<span>Neu prüfen</span></button></div>
    <details class="sp-mehr"><summary>Auf diesem Gerät abmelden${svg(S.runter)}</summary>
      <p>Die Daten bleiben im Speicher und in den Apps auf diesem Gerät. Ohne den Code kommst du aber nicht mehr an die Cloud-Kopie – nur abmelden, wenn du ihn sicher aufgeschrieben hast.</p>
      <button type="button" class="sp-weg" data-sp="vergiss">Abmelden</button>
    </details>`;
}
// Bedienung im Blatt
bInhalt.addEventListener('click', async e => {
  const b = e.target.closest('[data-sp]'); if (!b) return;
  const was = b.dataset.sp;
  if (was === 'pruefen') { spStand = null; spPruefe(); return; }
  if (was === 'vergiss') { spMerke(null); return; }
  if (was === 'neu') {
    b.disabled = true; b.querySelector('span').textContent = 'Wird erzeugt …';
    try { const r = await spRufe({ aktion: 'neuer_code' }); spFrisch = true; spMerke(spNorm(r.code)); spFrisch = false; spPruefe(); }
    catch (x) { b.disabled = false; b.querySelector('span').textContent = 'Neuen Code erzeugen'; spMeldung(x.message, true); }
  }
});
function spMeldung(t, falsch) { const m = $('#sp-meldung'); if (m) { m.textContent = t; m.classList.toggle('falsch', !!falsch); } }
// Eingabe: beim Tippen in Fünfergruppen setzen und gleich sagen, ob er stimmt
bInhalt.addEventListener('input', e => {
  if (e.target.id !== 'sp-feld') return;
  const f = e.target, roh = spRoh(f.value).slice(0, 30), vorher = f.value;
  const neu = roh.replace(/(.{5})(?=.)/g, '$1-');
  if (neu !== vorher && (f.selectionStart === vorher.length)) f.value = neu;
  const ok = roh.length === 30 && spNorm(roh);
  f.classList.toggle('gut', !!ok); f.classList.toggle('falsch', roh.length === 30 && !ok);
  spMeldung(roh.length === 30 ? (ok ? 'Passt – jetzt verbinden.' : 'Da stimmt ein Zeichen nicht. Bitte vergleichen.') : roh.length ? `${roh.length} von 30 Zeichen` : '', roh.length === 30 && !ok);
});
bInhalt.addEventListener('submit', async e => {
  if (!e.target.matches('[data-sp-form]')) return;
  e.preventDefault();
  const c = spNorm(e.target.code.value), knopf = $('[data-sp-verbinden]', e.target);
  if (!c) { spMeldung(spRoh(e.target.code.value).length < 30 ? 'Der Code hat 30 Zeichen (6 Gruppen zu 5).' : 'Da stimmt ein Zeichen nicht. Bitte vergleichen.', true); return; }
  knopf.disabled = true; spMeldung('Wird geprüft …');
  try { await spRufe({ aktion: 'pruefen', code: c }); spFrisch = true; spMerke(c); spFrisch = false; spPruefe(); }
  catch (x) { knopf.disabled = false; spMeldung(x.message, true); }
});
// Anderer Tab hat den Code geändert
addEventListener('storage', e => { if (e.key === SP_K) { spCode = spNorm(e.newValue); spStand = null; spNeuZeichnen(); if (spCode) spPruefe(); } });
// Beim Öffnen des Blatts und bei der Rückkehr aus einer App (Zurück-Geste, App-Wechsel) frisch nachsehen
const spAlt = ms => spCode && !spLaeuft && (!spStand || spStand.fehler || Date.now() - (spStand.zeit || 0) > ms);
$('#sp-knopf').addEventListener('click', () => { geh('speicher'); if (spAlt(5000)) spPruefe(); });
addEventListener('pageshow', e => { if (e.persisted && spAlt(0)) spPruefe(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && spAlt(15000)) spPruefe(); });
spKnopf();
if (spCode) spaeterSp(() => spPruefe());

/* ---------- Einmal aufbauen: Brauche-Zeile, Neu-Zahl, Chips, Kacheln, Fuß ---------- */
if (offen.length) {
  const apps = [...new Set(offen.map(([a]) => a.chip || a.name))];
  const b = $('#brauche');
  b.innerHTML = `${svg(S.achtung)}<span class="b-text"><strong>Brauche ich von dir</strong><small>${esc(apps.join(' · ').replace(/­/g, ''))}</small></span><span class="zahl">${offen.length}</span>${svg(S.pfeil, 'pf')}`;
  b.setAttribute('aria-label', `Brauche ich von dir: ${offen.length}`);
  b.hidden = false;
}
if (NEU.size) { $('#neu-zahl').textContent = NEU.size; $('#neu-zahl').hidden = false; $('#neu-knopf').setAttribute('aria-label', `Was ist neu: ${NEU.size} Apps diese Woche`); }
zeichneChips();
zeichne();
{
  const stand = [DATEN.apps && DATEN.apps.stand, DATEN.verlauf && DATEN.verlauf.stand].filter(Boolean).sort().pop();
  if (stand) { const [d, m] = tm(stand); $('#fuss').textContent = `Stand: ${d}.${m}.${stand.slice(0, 4)} · Die Versionen liest die Seite beim Öffnen frisch aus den Apps.`; }
}
zeige();

// Hell / Dunkel: Auto → Hell → Dunkel (pro Gerät gemerkt)
const THEMEN = ['auto', 'light', 'dark'], NAME = { auto: 'Auto', light: 'Hell', dark: 'Dunkel' }, TS = { auto: S.auto, light: S.hell, dark: S.dunkel };
const FARBE_KOPF = { light: '#f6f4fb', dark: '#13111c' };
const metas = [...document.querySelectorAll('meta[name="theme-color"]')], metaUrsprung = metas.map(m => m.content);
let thema = 'auto';
try { thema = localStorage.getItem('uebersicht.thema') || 'auto'; } catch (e) {}
const setzeThema = t => {
  thema = THEMEN.includes(t) ? t : 'auto';
  if (thema === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', thema);
  metas.forEach((m, i) => { m.content = thema === 'auto' ? metaUrsprung[i] : FARBE_KOPF[thema]; });
  $('#thema').innerHTML = svg(TS[thema]);
  $('#thema').title = NAME[thema];
  $('#thema').setAttribute('aria-label', `Hell oder dunkel: ${NAME[thema]}`);
};
setzeThema(thema);
$('#thema').addEventListener('click', () => { setzeThema(THEMEN[(THEMEN.indexOf(thema) + 1) % 3]); try { localStorage.setItem('uebersicht.thema', thema); } catch (e) {} });

// Versionen frisch aus den Apps lesen – erst nach dem Zeichnen, klein (kopf: nur die ersten 16 KB), Fehler = bekannte Version bleibt
async function liesVersion(a) {
  const q = a.quelle;
  if (!q) return;
  try {
    const r = await fetch(q.url, { cache: 'no-cache', headers: q.kopf ? { Range: 'bytes=0-16383' } : {} });
    if (!r.ok) return;
    const m = (await r.text()).match(q.muster);
    if (!m) return;
    FRISCH[a.id] = (q.vor || '') + m[1];
    document.querySelectorAll(`[data-ver="${a.id}"]`).forEach(el => { el.textContent = FRISCH[a.id]; el.title = 'frisch gelesen'; el.dataset.frisch = '1'; });
    document.querySelectorAll(`.kachel[data-id="${a.id}"] .k-link`).forEach(el => { el.setAttribute('aria-label', el.getAttribute('aria-label').replace(/^([^,]+), [^,]+/, `$1, ${FRISCH[a.id]}`)); });
  } catch (e) { /* offline oder gesperrt: bekannte Version bleibt stehen */ }
}
const spaeter = window.requestIdleCallback || (f => setTimeout(f, 300));
spaeter(() => LISTE.forEach(liesVersion), { timeout: 1500 });
