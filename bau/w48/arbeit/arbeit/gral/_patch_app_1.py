#!/usr/bin/env python3
"""Nur das Beste 1.1 – app.js Teil 1: Name, Rollen, Index/Bereich prüfen, Bausteine (Essenz, Beste Wahl groß).
Läuft nur auf der Fassung vor 1.1 (bricht ab, wenn ein Stück nicht genau einmal vorkommt)."""
import sys

P = sys.argv[1]
t = open(P, encoding='utf-8').read()


def rep(a, b, n=1):
    global t
    if t.count(a) != n:
        sys.exit(f'FEHLT ({t.count(a)}x): {a[:90]!r}')
    t = t.replace(a, b)


rep("/* Heiliger Gral – das Beste in jeder Kategorie. Ohne Abhängigkeiten, ohne Tracking. */",
    "/* Nur das Beste – je Bereich die Beste Wahl, dazu Preis-Leistung und Geheimtipp. Ohne Abhängigkeiten, ohne Tracking. */")
rep("""  const dateiOk = (v) => typeof v === 'string' && /^daten\\/[ab]\\/[a-z0-9-]+\\.json(\\?v=[\\w-]+)?$/.test(v);""",
    """  const dateiOk = (v) => typeof v === 'string' && /^daten\\/[ab]\\/[a-z0-9-]+\\.json(\\?v=[\\w-]+)?$/.test(v);
  const freiOk = (v) => typeof v === 'string' && /^daten\\/buecher-frei\\.json(\\?v=[\\w-]+)?$/.test(v);
  const ohneKlammer = (t) => txt(t).replace(/\\s*\\([^)]*\\)\\s*$/, '');""")

# Index prüfen: Essenz-Kurzform, Gruppen, Bücher-Essenz, Kostenlos lesen
rep("""      symbol: txt(b.symbol) || 'kelch', anzahl: zahlOk(b.anzahl) ? b.anzahl : 0, geprueft: txt(b.geprueft), datei: b.datei,
    }));
    const zaehl = {};
    bereiche.forEach((b) => { zaehl[b.titel] = (zaehl[b.titel] || 0) + 1; });
    bereiche.forEach((b) => { b.kurz = zaehl[b.titel] > 1 && b.unter ? b.titel + ' – ' + b.unter : b.titel; });
    const vr = obj(o.vr_frage);""", """      symbol: txt(b.symbol) || 'kelch', anzahl: zahlOk(b.anzahl) ? b.anzahl : 0, geprueft: txt(b.geprueft), datei: b.datei,
      e: obj(b.e) && txt(b.e.p) ? b.e : null,
    }));
    const zaehl = {};
    bereiche.forEach((b) => { zaehl[b.titel] = (zaehl[b.titel] || 0) + 1; });
    bereiche.forEach((b) => {
      const doppelt = zaehl[b.titel] > 1 && b.unter;
      b.kurz = doppelt ? b.titel + ' – ' + b.unter : b.titel;
      b.anzeige = doppelt ? b.unter : b.titel;
      b.ober = doppelt ? b.titel : '';
    });
    const ids = new Set(bereiche.map((b) => b.id));
    const gruppen = arr(o.gruppen).filter((g) => obj(g) && txt(g.t)).map((g) => ({ t: txt(g.t), ids: arr(g.ids).filter((i) => ids.has(i)) }))
      .filter((g) => g.ids.length);
    const drin = new Set(gruppen.flatMap((g) => g.ids));
    const rest = bereiche.filter((b) => !drin.has(b.id)).map((b) => b.id);
    if (rest.length) gruppen.push({ t: gruppen.length ? 'Weitere Bereiche' : 'Bereiche', ids: rest });
    const buecher = arr(o.buecher).filter((x) => obj(x) && txt(x.t)).slice(0, 20);
    const vr = obj(o.vr_frage);""")
rep("""      kategorien: zahlOk(o.kategorien) ? o.kategorien : bereiche.reduce((s, b) => s + b.anzahl, 0),
    };
  }""", """      kategorien: zahlOk(o.kategorien) ? o.kategorien : bereiche.reduce((s, b) => s + b.anzahl, 0),
      gruppen, buecher, frei: freiOk(o.frei) ? o.frei : '', freiN: zahlOk(o.frei_n) ? o.frei_n : 0,
    };
  }""")
rep("""      beschreibung: txt(o.beschreibung), extras: arr(o.extras).filter(obj), kategorien, vr: o.vr_frage === true,
    };""", """      beschreibung: txt(o.beschreibung), extras: arr(o.extras).filter(obj), kategorien, vr: o.vr_frage === true,
      essenz: obj(o.essenz) && txt(o.essenz.produkt) ? o.essenz : null, frei: o.frei === true,
    };""")

# Suche/Treffer: neuer Rollenname
rep("""`<span class="treffer-unter">${esc(e.bn)}</span><span class="treffer-gral">Heiliger Gral: ${esc(e.g)}</span></span>` +""",
    """`<span class="treffer-unter">${esc(e.bn)}</span><span class="treffer-gral">Beste Wahl: ${esc(e.g)}</span></span>` +""")

# Rollen
rep("""  const ROLLE = {
    gral: 'Heiliger Gral', pl: 'Preis-Leistung', gt: 'Geheimtipp', fach: 'Fach-Standardwerk', einsteiger: 'Einsteiger',
    profi: 'Profi', leise: 'Am leisesten', erbe: 'Heute kaufen', umdenker: 'Der Umdenker', pflicht: 'Pflicht', wissen: 'Wissen',
  };
  const ROLLE_SYM = { gral: 'kelch', umdenker: 'kelch', pl: 'waage', gt: 'schluessel' };""", """  const ROLLE = {
    gral: 'Beste Wahl', pl: 'Preis-Leistung', gt: 'Geheimtipp', fach: 'Fach-Standardwerk', einsteiger: 'Einsteiger',
    profi: 'Profi', leise: 'Am leisesten', erbe: 'Heute kaufen', umdenker: 'Der Umdenker', pflicht: 'Pflicht', wissen: 'Wissen',
  };
  const ROLLE_UNTER = {
    gral: 'Für die meisten die beste Wahl', umdenker: 'Hat das Denken verändert', pl: 'Das meiste fürs Geld',
    gt: 'Weniger bekannt, aber stark', fach: 'Für Fachleute', einsteiger: 'Zum Einstieg', profi: 'Für Profis',
    leise: 'Wenn es leise sein muss', erbe: 'Das Erbe heute', pflicht: 'Gehört dazu', wissen: 'Gut zu wissen',
  };
  const ROLLE_SYM = { gral: 'kelch', umdenker: 'kelch', pl: 'waage', gt: 'schluessel' };""")
rep("""    return '<div class="knoepfe">' + l.map((x, i) => linkKnopf(x, i === 0 && /hersteller/i.test(txt(x.t) + ' ' + txt(x.v)))).join('') + '</div>';""",
    """    return '<div class="knoepfe">' + l.map((x, i) => linkKnopf(x, i === 0 && /hersteller|offizielle/i.test(txt(x.t) + ' ' + txt(x.v)))).join('') + '</div>';""")
rep("""    return `<figure class="bild"><img src="${esc(u)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">` +
      `<figcaption>Bild: ${esc(wer || 'unbekannt')} · ${esc(lizenz)}${seite ? ` · <a href="${esc(seite)}" target="_blank" rel="noopener noreferrer">Quelle</a>` : ''}</figcaption></figure>`;
  }""", """    return `<figure class="bild"><img src="${esc(u)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">` +
      `<figcaption>Bild: ${esc(wer || 'Urheber unbekannt')} · ${esc(lizenz)}${seite ? ` · <a href="${esc(seite)}" target="_blank" rel="noopener noreferrer">Quelle</a>` : ''}</figcaption></figure>`;
  }
  function essenzBildHtml(e, symName) {
    const b = obj(e.bild);
    const u = b && okUrl(b.u);
    const fl = okUrl(e.foto_link);
    if (u && txt(b.lizenz)) {
      const lu = okUrl(b.lizenz_u);
      const seite = okUrl(b.seite);
      const lizenz = lu ? `<a href="${esc(lu)}" target="_blank" rel="noopener noreferrer">${esc(b.lizenz)}</a>` : esc(b.lizenz);
      return `<figure class="bild essenz-bild"><img src="${esc(u)}" alt="${esc(txt(b.zeigt) || e.produkt)}" loading="lazy" decoding="async" referrerpolicy="no-referrer">` +
        `<figcaption><span class="urheber">Bild: ${esc(txt(b.urheber) || 'Urheber unbekannt')}</span> · <span class="lizenz">${lizenz}</span>` +
        `${seite ? ` · <a href="${esc(seite)}" target="_blank" rel="noopener noreferrer">Quelle</a>` : ''}` +
        `${txt(b.zeigt) ? `<span class="zeigt">Zu sehen: ${esc(b.zeigt)}</span>` : ''}` +
        `${fl ? `<a class="foto-link" href="${esc(fl)}" target="_blank" rel="noopener noreferrer nofollow">Fotos beim Hersteller${svg('extern')}</a>` : ''}</figcaption></figure>`;
    }
    return `<div class="essenz-ohne-bild"><span class="sym-rahmen sym gross">${svg(symName)}</span>` +
      (fl ? `<a class="knopf" href="${esc(fl)}" target="_blank" rel="noopener noreferrer nofollow">Foto beim Hersteller${svg('extern')}</a>` :
        '<span class="klein">Kein frei lizenziertes Foto vorhanden.</span>') + '</div>';
  }
  function essenzHtml(e, b, ab18) {
    if (!obj(e) || !txt(e.produkt)) return '';
    const preis = euro(e.preis);
    const katLink = idOk(e.k) && b.kategorien.some((k) => k.id === e.k) ? `${ab18 ? '#/ab18/b/' : '#/b/'}${b.id}/${e.k}` : '';
    let h = `<section class="essenz" aria-labelledby="ess-titel"><div class="essenz-band"><span class="nr1-abzeichen">` +
      `<span class="nr">Nr. 1</span>${svg('kelch')}Beste Wahl im Bereich</span></div>`;
    h += `<div class="essenz-koerper">${essenzBildHtml(e, b.symbol)}<div class="essenz-text">`;
    if (txt(e.kn)) h += `<p class="essenz-kat">${esc(e.kn)}</p>`;
    h += `<h2 id="ess-titel">${esc(e.produkt)}</h2>`;
    if (txt(e.hersteller)) h += `<p class="p-herst">${esc(e.hersteller)}</p>`;
    if (preis) h += `<p class="essenz-preis">${esc(preis)}</p>`;
    if (txt(e.warum)) h += `<p class="essenz-warum">${esc(e.warum)}</p>`;
    const links = arr(e.links).filter((x) => obj(x) && okUrl(x.u));
    h += '<div class="knoepfe">' + links.map((x, i) => linkKnopf(x, i === 0)).join('') +
      (katLink ? `<a class="knopf" href="${katLink}">Vergleich in der Kategorie</a>` : '') + '</div>';
    h += '</div></div>';
    const q = obj(e.quelle);
    const sp = obj(e.spar);
    if (q || sp) {
      h += '<div class="essenz-spar">';
      if (q && txt(q.wo)) {
        const qp = euro(q.preis);
        h += `<div class="spar-box quelle"><h3>${svg('waage')}Günstigste Quelle</h3>${qp ? `<p class="spar-preis">${esc(qp)}</p>` : ''}` +
          `<p>${esc(q.wo)}</p>${txt(q.stand) ? `<p class="klein">${esc(q.stand)}</p>` : ''}` +
          (okUrl(q.u) ? `<a class="knopf" href="${esc(q.u)}" target="_blank" rel="noopener noreferrer nofollow">Preise ansehen${svg('extern')}</a>` : '') + '</div>';
      }
      if (sp && txt(sp.text)) {
        h += `<div class="spar-box umweg"><h3>${svg('schluessel')}Spar-Umweg</h3>${txt(sp.ersparnis) ? `<p class="ersparnis">Ersparnis: ${esc(sp.ersparnis)}</p>` : ''}` +
          `<p>${esc(sp.text)}</p>${txt(sp.belegt) ? `<p class="klein">Belegt: ${esc(sp.belegt)}</p>` : ''}` +
          (okUrl(sp.u) ? `<a class="knopf" href="${esc(sp.u)}" target="_blank" rel="noopener noreferrer nofollow">Quelle${svg('extern')}</a>` : '') + '</div>';
      }
      h += '</div>';
    }
    let mehr = '';
    if (txt(e.herkunft)) mehr += klapp('Wie es dazu kam', 0, `<p>${esc(e.herkunft)}</p>`);
    const ak = arr(e.aehnlich).filter((p) => Array.isArray(p) && txt(p[0]));
    if (ak.length) mehr += klapp('Ähnliche Konzepte', ak.length, '<dl class="paare">' + ak.map((p) => `<dt>${esc(p[0])}</dt><dd>${esc(txt(p[1]))}</dd>`).join('') + '</dl>');
    if (mehr) h += `<div class="mehr">${mehr}</div>`;
    return h + '</section>';
  }""")

# Plakette: Nr. 1 groß, die anderen klar unterscheidbar darunter
rep("""  function plaketteHtml(p, einzigLabel) {
    if (!obj(p) || !txt(p.produkt)) return '';
    const r = ROLLE[p.r] ? p.r : 'gral';
    const sym = ROLLE_SYM[r] ? svg(ROLLE_SYM[r]) : svg('stern');
    let h = `<section class="plakette r-${r}"><div class="baender"><span class="band">${sym}${esc(ROLLE[r])}</span>` + '</div>';""",
    """  function plaketteHtml(p, einzigLabel, erste) {
    if (!obj(p) || !txt(p.produkt)) return '';
    const r = ROLLE[p.r] ? p.r : 'gral';
    const sym = ROLLE_SYM[r] ? svg(ROLLE_SYM[r]) : svg('stern');
    const nr1 = erste && (r === 'gral' || r === 'umdenker');
    let h = `<section class="plakette r-${r}${erste ? ' nr1' : ''}"><div class="baender">` +
      (nr1 ? '<span class="nr">Nr. 1</span>' : '') + `<span class="band">${sym}${esc(ROLLE[r])}</span>` +
      (ROLLE_UNTER[r] ? `<span class="band-unter">${esc(ROLLE_UNTER[r])}</span>` : '') + '</div>';""")
rep("""      const zus = [txt(a.hersteller), txt(a.jahr)].filter(Boolean).join(', ');
      return `<li><span class="alt-name">${esc(a.produkt)}</span>${zus ? ` <span class="treffer-unter" style="display:inline">(${esc(zus)})</span>` : ''}` +
        (preis ? `<span class="alt-preis">${esc(preis)}</span>` : '') + (txt(a.wofuer) ? `<span class="alt-wofuer">${esc(a.wofuer)}</span>` : '') +
        (arr(a.links).length ? knoepfe(a.links) : '') + '</li>';""", """      const zus = [txt(a.hersteller), txt(a.jahr), txt(a.fsk) ? 'FSK ' + txt(a.fsk).replace(/^FSK\\s*/i, '') : ''].filter(Boolean).join(', ');
      const si = obj(a.siehe);
      const siMeta = si && idOk(si.b) && idOk(si.k) ? bereichMeta(si.b, false) : null;
      return `<li><span class="alt-name">${esc(a.produkt)}</span>${zus ? ` <span class="alt-zus">(${esc(zus)})</span>` : ''}` +
        (preis ? `<span class="alt-preis">${esc(preis)}</span>` : '') + (txt(a.wofuer) ? `<span class="alt-wofuer">${esc(a.wofuer)}</span>` : '') +
        (siMeta ? `<a class="alt-siehe" href="#/b/${si.b}/${si.k}">Hauptplatz: ${esc(txt(si.n) || 'Kategorie')} (${esc(siMeta.kurz)})</a>` : '') +
        (arr(a.links).length ? knoepfe(a.links) : '') + '</li>';""")
rep("""    h += '<div class="plaketten">' + arr(k.plaketten).map((p) => plaketteHtml(p, b.einzig)).join('') + '</div>';""",
    """    const pl = arr(k.plaketten);
    h += '<div class="plaketten">' + pl.map((p, i) => plaketteHtml(p, b.einzig, i === 0 && pl.length > 0)).join('') + '</div>';""")
rep("""    if (txt(k.reddit)) h += `<p class="reddit"><strong>Reddit-Konsens:</strong> ${esc(k.reddit)}</p>`;""",
    """    if (txt(k.reddit)) h += `<p class="reddit"><strong>Reddit-Konsens:</strong> ${esc(k.reddit)}</p>`;
    if (txt(k.streit)) h += `<p class="streit"><strong>Streitpunkt:</strong> ${esc(k.streit)}</p>`;""")
open(P, 'w', encoding='utf-8').write(t)
print('Teil 1 ok')
