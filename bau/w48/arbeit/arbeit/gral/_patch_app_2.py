#!/usr/bin/env python3
"""Nur das Beste 1.1 – app.js Teil 2: Startseite als Bestenliste (Gruppen, Bücher-Essenz), Bereich mit Essenz zuerst,
Filter „Kostenlos lesen“, Ansicht #/kostenlos-lesen, Titel. Läuft nach _patch_app_1.py."""
import sys

P = sys.argv[1]
t = open(P, encoding='utf-8').read()


def rep(a, b, n=1):
    global t
    if t.count(a) != n:
        sys.exit(f'FEHLT ({t.count(a)}x): {a[:90]!r}')
    t = t.replace(a, b)


# Bestenliste-Kachel (Startseite) neben der alten Kachel (bleibt für Ab 18)
rep("""  const fehlerHtml = (t) =>""", """  function essenzKachelHtml(b) {
    const e = b.e;
    const preis = e ? euro(e.pr) : '';
    return `<a class="kachel ek" href="#/b/${b.id}"><span class="ek-kopf">${symbol(b.symbol)}<span class="ek-bereich">` +
      `<span class="kachel-titel">${esc(b.anzeige)}</span><span class="kachel-unter">${b.ober ? esc(b.ober) + ' · ' : ''}${b.anzahl} Kategorien</span></span></span>` +
      (e ? `<span class="ek-abzeichen"><span class="nr">Nr. 1</span>Beste Wahl</span><span class="ek-produkt">${esc(e.p)}</span>` +
        (txt(e.w) ? `<span class="ek-warum">${esc(e.w)}</span>` : '') +
        ((preis || txt(e.sp)) ? `<span class="ek-fuss">${preis ? `<span class="ek-preis">${esc(preis)}</span>` : ''}` +
          (txt(e.sp) ? `<span class="ek-spar">Spar-Umweg: ${esc(e.sp)}</span>` : '') + '</span>' : '') :
        `<span class="ek-warum">${b.anzahl} Kategorien mit Beste Wahl, Preis-Leistung und Geheimtipp</span>`) + '</a>';
  }
  function buchEssenzHtml() {
    const l = INDEX.buecher;
    if (!l.length) return '';
    const items = l.map((x, i) => {
      const meta = idOk(x.b) ? bereichMeta(x.b, false) : null;
      const href = meta ? `#/b/${x.b}${idOk(x.k) ? '/' + x.k : ''}` : '';
      const kopf = `<span class="rl-titel">${esc(x.t)}</span><span class="rl-unter">${esc([txt(x.a), ohneKlammer(x.j)].filter(Boolean).join(' · '))}</span>` +
        (txt(x.w) ? `<span class="rl-warum">${esc(x.w)}</span>` : '');
      return `<li><span class="rang">${zahlOk(x.r) ? x.r : i + 1}</span>` + (href ? `<a class="rl-link" href="${href}">${kopf}</a>` : `<span class="rl-link">${kopf}</span>`) +
        (okUrl(x.u) ? `<a class="rl-frei" href="${esc(x.u)}" target="_blank" rel="noopener noreferrer">Kostenlos lesen${svg('extern')}</a>` : '') + '</li>';
    }).join('');
    return `<div class="buch-essenz"><div class="abschnitt-kopf klein"><h3>Bücher-Essenz: ${l.length} Werke für den Anfang</h3>` +
      (INDEX.frei ? `<a href="#/kostenlos-lesen">Kostenlos lesen (${INDEX.freiN})</a>` : '') + `</div><ol class="rangliste">${items}</ol></div>`;
  }
  const fehlerHtml = (t) =>""")

rep("""  function setzeTitel(t) { D.title = t ? t + ' – Heiliger Gral' : 'Heiliger Gral – das Beste in jeder Kategorie'; }""",
    """  function setzeTitel(t) { D.title = t ? t + ' – Nur das Beste' : 'Nur das Beste – je Bereich die Beste Wahl'; }""")
rep("""    let h = `<section class="held">${KELCH.replace('<svg', '<svg class="kelch"')}<h1>Heiliger Gral</h1>` +
      `<p class="unterzeile">Das Beste in jeder Kategorie – mit Preis-Leistung und Geheimtipp, Quellen und ehrlichen Grenzen.</p>` +""",
    """    let h = `<section class="held">${KELCH.replace('<svg', '<svg class="kelch"')}<h1>Nur das Beste</h1>` +
      `<p class="unterzeile">Je Bereich die eine Beste Wahl – dazu Preis-Leistung, Geheimtipp, der günstigste Weg und ehrliche Quellen.</p>` +""")
rep("""    h += `<section class="abschnitt" aria-labelledby="h-bereiche"><div class="abschnitt-kopf"><h2 id="h-bereiche">Bereiche</h2><span class="treffer-preis">${INDEX.kategorien} Kategorien</span></div>` +
      `<div class="kacheln">${INDEX.bereiche.map((b) => kachelHtml(b, false)).join('')}</div></section>`;""",
    """    h += `<section class="abschnitt bestenliste" aria-labelledby="h-bereiche"><div class="abschnitt-kopf"><h2 id="h-bereiche">Die Besten je Bereich</h2>` +
      `<span class="treffer-preis">${INDEX.bereiche.length} Bereiche · ${INDEX.kategorien} Kategorien</span></div>` +
      '<p class="abschnitt-info">Je Bereich die eine Beste Wahl. Tippen öffnet Preis-Leistung, Geheimtipp und alle Kategorien.</p>' +
      INDEX.gruppen.map((g) => {
        const liste = g.ids.map((id) => bereichMeta(id, false)).filter(Boolean);
        const buch = liste.some((b) => /^buecher-/.test(b.id));
        return `<div class="gruppe"><h3 class="gruppe-titel">${esc(g.t)}</h3><div class="kacheln ek-raster">${liste.map(essenzKachelHtml).join('')}</div>` +
          (buch ? buchEssenzHtml() : '') + '</div>';
      }).join('') + '</section>';""")
rep("""      return `<li><a href="#/b/${n.b}/${n.k}">${esc(n.n)}<span class="neu-unter">${b ? esc(b.kurz) + ' · ' : ''}Heiliger Gral: ${esc(txt(n.g))}</span></a>` +""",
    """      return `<li><a href="#/b/${n.b}/${n.k}">${esc(n.n)}<span class="neu-unter">${b ? esc(b.kurz) + ' · ' : ''}Beste Wahl: ${esc(txt(n.g))}</span></a>` +""")
rep("""          `<span class="treffer-unter">${esc(b ? b.kurz : txt(m.bn))}</span><span class="treffer-gral">Heiliger Gral: ${esc(txt(m.g))}</span></span></a>` +""",
    """          `<span class="treffer-unter">${esc(b ? b.kurz : txt(m.bn))}</span><span class="treffer-gral">Beste Wahl: ${esc(txt(m.g))}</span></span></a>` +""")

# Ansicht „Kostenlos lesen“
rep("""  function zeigeVr() {""", """  async function zeigeFrei() {
    setzeTitel('Kostenlos lesen');
    navAktiv('');
    const token = ++renderToken;
    const kopf = `<a class="zurueck" href="#/">${svg('zurueck', ' width="18" height="18"')}Startseite</a>` +
      `<header class="bereich-kopf">${symbol('buch')}<div><h1>Kostenlos lesen</h1><p>Gemeinfreie Werke – legal und kostenlos online.</p></div></header>`;
    if (!INDEX.frei) { main.innerHTML = kopf + '<p class="leer">Diese Liste ist noch nicht da.</p>'; return; }
    main.innerHTML = kopf + ladeHtml();
    let d;
    try {
      d = obj(await holeJson(INDEX.frei)) || {};
    } catch (e) {
      if (token === renderToken) main.innerHTML = kopf + fehlerHtml('Die Liste konnte nicht geladen werden. Bist du offline?');
      return;
    }
    if (token !== renderToken) return;
    const l = arr(d.e).filter((x) => obj(x) && txt(x.t) && okUrl(x.u));
    const nachBereich = new Map();
    l.forEach((x) => {
      const id = idOk(x.b) && bereichMeta(x.b, false) ? x.b : '';
      if (!nachBereich.has(id)) nachBereich.set(id, []);
      nachBereich.get(id).push(x);
    });
    const ungeprueft = l.some((x) => x.g !== 1);
    let h = kopf + `<p class="abschnitt-info">${l.length} Werke, deren Text oder verlinkte Übersetzung gemeinfrei ist.` +
      (ungeprueft ? ' Die Links stammen aus Suchergebnissen und Wikipedia und wurden nicht alle einzeln angetippt – falls einer nicht mehr geht, hilft die Suche der jeweiligen Bibliothek.' : '') + '</p>';
    nachBereich.forEach((liste, id) => {
      const meta = id ? bereichMeta(id, false) : null;
      h += `<section class="abschnitt"><div class="abschnitt-kopf"><h2>${esc(meta ? meta.kurz : 'Weitere')}</h2><span class="treffer-preis">${liste.length}</span></div><ul class="frei-liste">` +
        liste.map((x) => `<li><span class="frei-titel">${esc(x.t)}</span><span class="frei-unter">${esc([txt(x.a), txt(x.s)].filter(Boolean).join(' · '))}</span>` +
          (txt(x.h) ? `<span class="frei-hinweis">${esc(x.h)}</span>` : '') +
          `<span class="knoepfe"><a class="knopf gold" href="${esc(x.u)}" target="_blank" rel="noopener noreferrer">Kostenlos lesen${svg('extern')}</a>` +
          (meta && idOk(x.k) ? `<a class="knopf" href="#/b/${id}/${x.k}">${esc(txt(x.kn) || 'Zur Kategorie')}</a>` : '') + '</span></li>').join('') + '</ul></section>';
    });
    main.innerHTML = h;
  }

  function zeigeVr() {""")

# Bereich: Essenz zuerst, Filter „Kostenlos lesen“ in Bücher-Bereichen
rep("""  function renderBereich(b, ab18, katId) {
    const passt = (k) => passtPreis(arr(k.plaketten).slice(0, 3).map((p) => p && p.preis), preisFilter);
    if (katId && b.kategorien.some((k) => k.id === katId && !passt(k))) preisFilter = 'alle';
    const kats = b.kategorien.filter(passt);""", """  const istFrei = (l) => obj(l) && /kostenlos/i.test(txt(l.t));
  function hatFrei(k) {
    return arr(k.links).some(istFrei) || arr(k.plaketten).some((p) => obj(p) && arr(p.links).some(istFrei));
  }
  function renderBereich(b, ab18, katId) {
    const frei = freiFilter && b.frei;
    const passt = (k) => passtPreis(arr(k.plaketten).slice(0, 3).map((p) => p && p.preis), preisFilter) && (!frei || hatFrei(k));
    if (katId && b.kategorien.some((k) => k.id === katId && !passt(k))) { preisFilter = 'alle'; freiFilter = false; }
    const kats = b.kategorien.filter(passt);""")
rep("""    h += extrasHtml(b);
    if (b.vr && INDEX && INDEX.vr && !ab18) h += `<div class="abschnitt" style="margin-top:12px">${vrHtml(INDEX.vr, false)}</div>`;
    h += `<div class="bereich-werkzeug">${chipsHtml(preisFilter, 'preis-bereich')}</div>`;""",
    """    h += essenzHtml(b.essenz, b, ab18);
    h += extrasHtml(b);
    if (b.vr && INDEX && INDEX.vr && !ab18) h += `<div class="abschnitt" style="margin-top:12px">${vrHtml(INDEX.vr, false)}</div>`;
    h += `<h2 class="kat-titel">Alle Kategorien im Vergleich</h2>`;
    h += `<div class="bereich-werkzeug">${chipsHtml(preisFilter, 'preis-bereich')}` +
      (b.frei ? `<button type="button" class="chip frei-chip" data-aktion="frei-bereich" aria-pressed="${!!(freiFilter && b.frei)}">${svg('buch')}Kostenlos lesen</button>` +
        (INDEX && INDEX.frei ? `<a class="chip-link" href="#/kostenlos-lesen">Alle ${INDEX.freiN} gemeinfreien Werke</a>` : '') : '') + '</div>';""")
rep("""      '<p class="leer">In dieser Preisklasse gibt es hier nichts. Wähle „Alle Preise“.</p>') + '</div>';""",
    """      `<p class="leer">${frei ? 'Mit diesem Filter gibt es hier nichts. Tippe noch einmal auf „Kostenlos lesen“.' : 'In dieser Preisklasse gibt es hier nichts. Wähle „Alle Preise“.'}</p>`) + '</div>';""")
rep("""  let preisFilter = preisVon(txt(speicher.lies('gral.preis', 'alle'))).id;""",
    """  let preisFilter = preisVon(txt(speicher.lies('gral.preis', 'alle'))).id;
  let freiFilter = false;""")
rep("""    } else if (a === 'ab18-ja') {""", """    } else if (a === 'frei-bereich' && aktBereich) {
      freiFilter = !freiFilter;
      const y = scrollY;
      renderBereich(aktBereich.daten, aktBereich.ab18, '');
      scrollTo(0, Math.min(y, D.documentElement.scrollHeight));
    } else if (a === 'ab18-ja') {""")

# Router: neue Ansicht
rep("""    else if (teile[0] === 'vr-frage') zeigeVr();
    if (vorher) main.focus({ preventScroll: true });
    if (teile[0] === 'neu' || teile[0] === 'merkliste' || teile[0] === 'vr-frage') { scrollTo(0, merkenScroll != null ? merkenScroll : 0); return; }""",
    """    else if (teile[0] === 'vr-frage') zeigeVr();
    else if (teile[0] === 'kostenlos-lesen') zeigeFrei();
    if (vorher) main.focus({ preventScroll: true });
    if (['neu', 'merkliste', 'vr-frage', 'kostenlos-lesen'].includes(teile[0])) { scrollTo(0, merkenScroll != null ? merkenScroll : 0); return; }""")
# Vorladen: auch die kleine Kostenlos-Liste
rep("""      const urls = [INDEX.suche].concat(INDEX.bereiche.map((b) => b.datei));""",
    """      const urls = [INDEX.suche].concat(INDEX.bereiche.map((b) => b.datei), INDEX.frei ? [INDEX.frei] : []);""")
open(P, 'w', encoding='utf-8').write(t)
print('Teil 2 ok')
