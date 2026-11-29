# Baut Fassung 1.3 in app.js, stil.css und index.html ein (idempotent: Ausgang sind die gesicherten 1.2-Dateien)
from pathlib import Path
B = Path(__file__).resolve().parent
APP = B.parent / 'koran'
t = (B / 'app-1.2.js').read_text()


def ers(alt, neu, n=1):
    global t
    assert t.count(alt) == n, (t.count(alt), alt[:120])
    t = t.replace(alt, neu)


# ---- Kopfkommentar
ers("""   kleinen Kasten und gesammelt unter Themen → „Fragen und Thesen im Faktencheck“ (#/themen/thesen). */""",
    """   kleinen Kasten und gesammelt unter Themen → „Fragen und Thesen im Faktencheck“ (#/themen/thesen).
   1.3: Leit-Arten (Randstreifen + Zeichen + Etikett) an Suren, Versen, Notizen, Suchtreffern; Legende „Anteil der
   Anmerkungen je Art“; Widerspruchs-Netz je Vers (daten/netz/NNN.json, parallel zur Sure geladen) mit Weg-Leiste. */""")

# ---- Zurück-Pille -> Weg
ers("""  // „Zurück zu 2:256“ nach einem Sprung aus der Notiz-Karte
  let rueckZiel = null;
  const rueckEl = $('#rueck');
  $('#rueck-knopf').addEventListener('click', () => { if (rueckZiel) history.back(); });
  function rueckZeigen() {
    const h = location.hash;
    if (rueckZiel && h === rueckZiel.nach) {
      rueckEl.querySelector('span').textContent = 'Zurück zu ' + rueckZiel.label;
      rueckEl.hidden = false;
    } else {
      if (rueckZiel && h !== rueckZiel.nach) rueckZiel = null;
      rueckEl.hidden = true;
    }
  }
""", """  // „Zurück zu 2:256“ nach einem Sprung (Notiz-Karte, Querverweis, Netz) – der Weg steht in wegSprung()/wegPruefen()
  const rueckEl = $('#rueck');
  $('#rueck-knopf').addEventListener('click', () => wegZurueck());
  $('#weg-zu').addEventListener('click', () => { weg = []; wegMerken(); rueckEl.hidden = true; });
""")

# ---- uiSprache: Weg-Leiste
ers("""    $('#zurueck').setAttribute('aria-label', ar ? 'رجوع' : 'Zurück');
  }""", """    $('#zurueck').setAttribute('aria-label', ar ? 'رجوع' : 'Zurück');
    $('#weg-zu').setAttribute('aria-label', ar ? 'إخفاء شريط الرجوع' : 'Weg ausblenden');
    if (!rueckEl.hidden) wegZeigen();
  }""")

# ---- Router: Position im Verlauf, Weg prüfen, Netz-Blatt beim Zurückkommen wieder öffnen
ers("""    stapelAktualisieren();
    if (aktuellerHash && ansicht.typ !== 'sure') scrollMerk.set(aktuellerHash, window.scrollY);""",
    """    histPosSetzen(ersetzenNaechste);
    stapelAktualisieren();
    if (aktuellerHash && ansicht.typ !== 'sure') scrollMerk.set(aktuellerHash, window.scrollY);""")
ers("""    rueckZeigen();
    const [a, b, c, d] = teile;""", """    const zurueckAuf = wegPruefen();
    const [a, b, c, d] = teile;""")
ers("""    if (t !== token) return;
    if (ansicht.typ !== 'sure') {
      const y = istZurueck ? scrollMerk.get(h) : 0;
      window.scrollTo(0, y || 0);
    }
    aktuellerHash = h;
  }""", """    if (t !== token) return;
    if (ansicht.typ !== 'sure') {
      const y = istZurueck ? scrollMerk.get(h) : 0;
      window.scrollTo(0, y || 0);
    }
    aktuellerHash = h;
    // zurück an der Stelle, von der aus man aus dem Netz gesprungen ist: Netz-Blatt wieder auf
    if (zurueckAuf && zurueckAuf.blatt === 'netz' && ansicht.typ === 'sure' && SD && SD.nr === zurueckAuf.s && !/\\/n\\d+$/.test(h)) netzBlatt(zurueckAuf.a);
  }""")

# ---- Startseite: Legende statt stummer Hinweis
ers("""        <span class="legende">${T('Balken = Notizen nach Kategorie', 'الشريط = التعليقات حسب الفئة')}</span>""",
    """        ${legendeKnopf(T('Balken: Anteil der Anmerkungen je Art', 'الشريط: نسبة التعليقات حسب النوع'), 'lg-balken')}""")
# ---- Surenkachel: Randstreifen + Etikett
ers("""      return `<li class="sure-zeile o-${s.o}" data-o="${s.o}" dir="rtl" lang="ar"><a href="#/s/${s.nr}">""",
    """      return `<li class="sure-zeile o-${s.o}${s.l ? ' l-' + s.l : ''}" data-o="${s.o}" dir="rtl" lang="ar"><a href="#/s/${s.nr}">""")
ers("""      <span class="sure-meta"><span>تعليقات: ${arabZahl(s.z)}</span><span class="bar" aria-hidden="true" data-g="${ges}">${bar}</span></span>""",
    """      <span class="sure-meta">${leitMarke(s.l, 'sure')}<span>تعليقات: ${arabZahl(s.z)}</span><span class="bar" aria-hidden="true" data-g="${ges}">${bar}</span></span>""")
ers("""    return `<li class="sure-zeile o-${s.o}" data-o="${s.o}"><a href="#/s/${s.nr}">""",
    """    return `<li class="sure-zeile o-${s.o}${s.l ? ' l-' + s.l : ''}" data-o="${s.o}"><a href="#/s/${s.nr}">""")
ers("""      <span class="sure-meta"><span>${s.v} Verse · ${s.z} Notizen</span><span class="bar" aria-hidden="true" data-g="${ges}">${bar}</span></span>""",
    """      <span class="sure-meta">${leitMarke(s.l, 'sure')}<span>${s.v} Verse · ${s.z} Notizen</span><span class="bar" aria-hidden="true" data-g="${ges}">${bar}</span></span>""")

# ---- Sure: Netz parallel laden
ers("""    kopfSetzen(titel, 'lesen', true);
    ansicht = { typ: 'sure', nr, vers };
    ladeAnzeige();
    const [d, u] = await Promise.all([lade('s/' + pad3(nr) + '.json'), arabVorbereiten(nr)]);
    if (t !== token) return;
    SD = d;""", """    kopfSetzen(titel, 'lesen', true);
    ansicht = { typ: 'sure', nr, vers };
    ladeAnzeige();
    // Netz parallel holen: ist es vor der Sure da, steht es gleich im ersten Bild, sonst wird es nachgetragen
    let netzDa = null;
    const netzP = lade('netz/' + pad3(nr) + '.json');
    netzP.then((n) => { netzDa = n; }, () => {});
    const [d, u] = await Promise.all([lade('s/' + pad3(nr) + '.json'), arabVorbereiten(nr)]);
    if (t !== token) return;
    SD = d;
    if (netzDa) SD.netz = netzDa;""")
ers("""    sureAufbauen(vers);
    if (vers) springe(vers, !nid);
    else window.scrollTo(0, 0);
    kopfOrt(vers || 1);
    if (nid) notizOeffnen(nid);
  }""", """    sureAufbauen(vers);
    if (vers) springe(vers, !nid);
    else window.scrollTo(0, 0);
    kopfOrt(vers || 1);
    if (nid) notizOeffnen(nid);
    if (!d.netz) netzP.then((n) => { if (SD === d) { d.netz = n; netzEinsetzenAlle(); } }, () => { /* offline: ohne Netz */ });
  }""")
ers("""      if (nid) notizOeffnen(nid); else if (blattArt === 'notiz') blattZu();
      return;""", """      if (nid) notizOeffnen(nid); else if (blattArt === 'notiz' || blattArt === 'netz') blattZu();
      return;""")
# ---- Sure-Einleitung: Balken erklären + was hervortritt
ers("""        ${katZ.length ? `<div class="kat-uebersicht"><span class="bar" aria-hidden="true">${katZ.map((k) => `<i class="k-${k.k}" style="flex:${S.k[k.k]}"></i>`).join('')}</span>""",
    """        ${katZ.length ? `<div class="kat-uebersicht"><span class="bar" aria-hidden="true">${katZ.map((k) => `<i class="k-${k.k}" style="flex:${S.k[k.k]}"></i>`).join('')}</span>
          <div class="kat-erkl">${legendeKnopf('Balken: Anteil der Anmerkungen je Art', 'lg-balken')}${S.l ? leitMarke(S.l, 'sure') : ''}</div>""")

# ---- Vers: Randstreifen nach Leit-Art, Notiz-Chips zweizeilig, Netz-Zeile
ers("""    const farbeVon = (i) => { const n = d.notizen[i]; return n && n.kat && n.kat[0] ? `--kb:var(--k-${n.kat[0]})` : ''; };
    if (ank.length) { cls += ' ank'; st = farbeVon(ank[0]); } else if (ber != null) { cls += ' inb'; st = farbeVon(ber); }""",
    """    const leitVon = (i) => (d.notizen[i] && d.notizen[i].l) || '';
    const vl = (d.vl && d.vl[a]) || (ank.length ? leitVon(ank[0]) : ber != null ? leitVon(ber) : '');
    if (ank.length) cls += ' ank'; else if (ber != null) cls += ' inb';
    if (vl && (ank.length || ber != null)) st = `--kb:var(--lc-${vl})`;""")
ers("""    const chips = ank.map((i) => {
      const n = d.notizen[i];
      return `<button type="button" class="nc" data-act="notiz" data-n="${i}" style="${farbeVon(i)}">
        <span class="dots">${(n.kat || []).slice(0, 5).map(dot).join('')}</span><span class="nct">${esc(n.titel)}</span>${statusHTML(n.status)}<span class="pfeil"></span></button>`;
    }).join('');""", """    const chips = ank.map((i) => ncHTML(d.notizen[i], i, 'notiz', '')).join('');""")
ers("""      ${chips ? `<div class="nl">${chips}</div>` : ''}
    </article>`;
  }""", """      ${chips ? `<div class="nl">${chips}</div>` : ''}
      ${netzZeile(a)}
    </article>`;
  }
  // Notiz-Chip: oben Zeichen + Leit-Art + Kategorie-Punkte, darunter der Titel (Randstreifen in der Leit-Farbe)
  function ncHTML(n, j, act, vorTitel) {
    const l = n.l || '';
    return `<button type="button" class="nc${l ? ' l-' + l : ''}" data-act="${act}" data-n="${j}">
        <span class="nc-mitte"><span class="nc-art">${l ? `${LEIT_IK[l]}<span>${esc(leitKurz(l))}</span>` : ''}<span class="dots">${(n.kat || []).slice(0, 5).map(dot).join('')}</span></span>
        <span class="nct">${vorTitel || ''}${esc(n.titel)}</span></span>${statusHTML(n.status)}<span class="pfeil"></span></button>`;
  }""")

# ---- Notiz-Karte: Leit-Art, getypte Querverweise, Netz-Knopf
ers("""      <h3 id="blatt-titel">${esc(n.titel)}</h3>
      ${(n.kat || []).length ? `<div class="katz">""", """      ${n.l ? `<div class="leit-band">${leitMarke(n.l, 'notiz')}<small>vorherrschende Art dieser Notiz</small>${legendeKnopf('Legende', 'lg-rahmen')}</div>` : ''}
      <h3 id="blatt-titel">${esc(n.titel)}</h3>
      ${(n.kat || []).length ? `<div class="katz">""")
ers("""<div class="qv">${n.qv.map((q) => `<button type="button" class="chip" data-act="qv" data-ref="${esc(q)}">${esc(refHuebsch(q))}</button>`).join('')}</div>""",
    """<div class="qv">${n.qv.map((q) => { const t = netzArtFuer(a, n.id, q); return `<button type="button" class="chip${t ? ' nz-c nz-' + t : ''}" data-act="qv" data-ref="${esc(q)}"${t ? ` title="${esc(netzT(t, 0))}"` : ''}>${t ? NETZ_IK[t] + `<span class="unsichtbar">${esc(netzT(t, 0))} </span>` : ''}${esc(refHuebsch(q))}</button>`; }).join('')}</div>""")
ers("""        <button type="button" class="knopf" data-act="fahne-blatt" data-ref="${s}:${a}">""",
    """        <button type="button" class="knopf nz-knopf" data-act="netz" data-a="${a}">${NETZ_IK.t}Netz zu ${s}:${a}</button>
        <button type="button" class="knopf" data-act="fahne-blatt" data-ref="${s}:${a}">""")
ers("""  function notizZeile(n, j) {
    return `<li><button type="button" class="nc" data-act="notiz-wechsel" data-n="${j}" style="${n.kat && n.kat[0] ? `--kb:var(--k-${n.kat[0]})` : ''}">
      <span class="dots">${(n.kat || []).slice(0, 5).map(dot).join('')}</span><span class="nct"><small style="color:var(--ink3);font-weight:700">${esc(refHuebsch(n.ref))}</small> ${esc(n.titel)}</span>${statusHTML(n.status)}<span class="pfeil"></span></button></li>`;
  }""", """  function notizZeile(n, j) {
    return `<li>${ncHTML(n, j, 'notiz-wechsel', `<small style="color:var(--ink3);font-weight:700">${esc(refHuebsch(n.ref))}</small> `)}</li>`;
  }""")

# ---- Filter: Randstreifen + Etikett
ers("""      html += `<li><a class="eintrag" href="#/s/${s}/${a}/${id}"><span class="ref">${esc(refHuebsch(n[0]))}</span><span class="mitte"><b>${esc(n[1])}</b></span>${statusHTML(n[2])}</a></li>`;""",
    """      html += `<li><a class="eintrag${n[3] ? ' l-' + n[3] : ''}" href="#/s/${s}/${a}/${id}"><span class="ref">${esc(refHuebsch(n[0]))}</span><span class="mitte">${n[3] ? `<span class="leit-zeile">${leitMarke(n[3], 'notiz')}</span>` : ''}<b>${esc(n[1])}</b></span>${statusHTML(n[2])}</a></li>`;""")
ers("""    seite(`<div class="seiten-kopf"><h2>${dot(k)} ${esc(KAT[k].n)}</h2><p>${esc(KAT[k].t)} · ${ids.length} Stellen</p></div>""",
    """    seite(`<div class="seiten-kopf"><h2>${dot(k)} ${esc(KAT[k].n)}</h2><p>${esc(KAT[k].t)} · ${ids.length} Stellen</p>${legendeKnopf('Rahmen = vorherrschende Art der Notiz', 'lg-rahmen')}</div>""")

# ---- Suche: Leit-Arten
ers("""    const nn = d.n.map((x) => [x, norm(x[2] + ' ' + x[3])]);
    SUCHE = { vn, nn };""", """    const nn = d.n.map((x) => [x, norm(x[2] + ' ' + x[3])]);
    SUCHE = { vn, nn, l: d.l || {} };""")
ers("""    if (sTreffer.length && !dr) html += `<h2 class="abschnitt-titel">Suren</h2><ul class="eintraege">${sTreffer.map((s) => `<li><a class="eintrag" href="#/s/${s.nr}"><span class="ref">${s.nr}</span><span class="mitte"><b>${markiere(s.de, rx)}</b><small>${markiere(s.name, rx)} · ${s.v} Verse</small></span></a></li>`).join('')}</ul>`;""",
    """    if (sTreffer.length && !dr) html += `<h2 class="abschnitt-titel">Suren</h2><ul class="eintraege">${sTreffer.map((s) => `<li><a class="eintrag${s.l ? ' l-' + s.l : ''}" href="#/s/${s.nr}"><span class="ref">${s.nr}</span><span class="mitte">${s.l ? `<span class="leit-zeile">${leitMarke(s.l, 'sure')}</span>` : ''}<b>${markiere(s.de, rx)}</b><small>${markiere(s.name, rx)} · ${s.v} Verse</small></span></a></li>`).join('')}</ul>`;""")
ers("""    if (nT.length) {
      html += `<h2 class="abschnitt-titel">Notizen (${nT.length})</h2><ul class="eintraege">${nT.slice(0, 40).map(([x]) => { const [s, a] = refTeile(x[1]); return `<li><a class="eintrag" href="#/s/${s}/${a}/${esc(x[0])}"><span class="ref">${esc(refHuebsch(x[1]))}</span><span class="mitte"><b>${markiere(x[2], rx)}</b>""",
    """    if (nT.length || vT.length) html += `<p class="such-legende">${legendeKnopf('Rahmen und Zeichen = vorherrschende Art · Legende', 'lg-rahmen')}</p>`;
    if (nT.length) {
      html += `<h2 class="abschnitt-titel">Notizen (${nT.length})</h2><ul class="eintraege">${nT.slice(0, 40).map(([x]) => { const [s, a] = refTeile(x[1]); return `<li><a class="eintrag${x[4] ? ' l-' + x[4] : ''}" href="#/s/${s}/${a}/${esc(x[0])}"><span class="ref">${esc(refHuebsch(x[1]))}</span><span class="mitte">${x[4] ? `<span class="leit-zeile">${leitMarke(x[4], 'notiz')}</span>` : ''}<b>${markiere(x[2], rx)}</b>""")
ers("""${vT.slice(0, suchMehr).map((v) => `<li><a class="eintrag" href="#/s/${v[0]}/${v[1]}"><span class="ref">${v[0]}:${v[1]}</span><span class="mitte"><small style="color:var(--ink);font-size:14.5px">""",
    """${vT.slice(0, suchMehr).map((v) => { const l = S.l[`${v[0]}:${v[1]}`] || ''; return `<li><a class="eintrag${l ? ' l-' + l : ''}" href="#/s/${v[0]}/${v[1]}"><span class="ref">${v[0]}:${v[1]}</span><span class="mitte">${l ? `<span class="leit-zeile">${leitMarke(l, 'vers')}</span>` : ''}<small style="color:var(--ink);font-size:14.5px">""")
ers("""${markiere(auszug(v[3], rx, 220), rx)}</small></span></a></li>`).join('')}</ul>""",
    """${markiere(auszug(v[3], rx, 220), rx)}</small></span></a></li>`; }).join('')}</ul>""")

# ---- Über
ers("""      <h3>Ehrlich gesagt</h3>""", """      <h3>Farben, Rahmen und Netz</h3>
      <ul>
        <li><b>Der farbige Balken</b> zeigt den Anteil der Anmerkungen je Art – nicht, wie „bedenklich“ eine Sure ist.</li>
        <li><b>Randstreifen, Zeichen und Etikett</b> nennen die vorherrschende Art: Widerspruch, Wissenschaft, Psychologie, Geschichte/Überlieferung, Gewalt, Ethik &amp; Recht oder Sprache. Bei einer Sure ist es die Art, die dort im Vergleich zum ganzen Koran hervortritt.</li>
        <li><b>Das Netz</b> verknüpft Stellen, die Notizen, Dossiers und Thesen-Prüfungen schon nennen: Widerspruch, Aufhebung, Gegenstimme, gleiches Thema, erwähnt in. Die Art liest das Werkzeug aus Stichwörtern im Satz; der Satz steht immer dabei. Es kann danebenliegen – im Zweifel gilt die Notiz.</li>
      </ul>
      <p>${legendeKnopf('Legende öffnen', 'lg-balken')}</p>
      <h3>Ehrlich gesagt</h3>""")

# ---- Netz-/Leit-Baustein vor dem Klick-Verteiler
ers("""  // ------------------------------------------------------------ Klicks (ein Verteiler für alles)
""", (B / 'baustein-netz-leit.js').read_text() + """  // ------------------------------------------------------------ Klicks (ein Verteiler für alles)
""")

# ---- Klicks: Versangaben in Notiz-/Netz-Blatt und in Themen merken den Weg
ers("""    if (vref && blatt.contains(vref) && blattArt === 'notiz' && SD) {
      e.preventDefault();
      const n = SD.notizen[SD.nachId[blattInhalt.dataset.id]];
      rueckZiel = { label: refHuebsch(n.ref).split(',')[0], nach: vref.getAttribute('href') };
      blattGepusht = false;
      geh(vref.getAttribute('href'));
      return;
    }""", """    if (vref && blatt.contains(vref) && (blattArt === 'notiz' || blattArt === 'netz') && SD) {
      e.preventDefault();
      if (blattArt === 'notiz') {
        const n = SD.notizen[SD.nachId[blattInhalt.dataset.id]];
        wegSprung(vref.getAttribute('href'), refHuebsch(n.ref).split(',')[0]);
      } else {
        const a = +blattInhalt.dataset.a;
        wegSprung(vref.getAttribute('href'), `${SD.nr}:${a}`, a, { blatt: 'netz', s: SD.nr, a });
      }
      return;
    }
    if (vref && main.contains(vref) && ansicht.typ === 'thema') {
      e.preventDefault();
      wegSprung(vref.getAttribute('href'), $('#seitentitel').textContent || 'Thema');
      return;
    }""")
ers("""      const n = SD && SD.notizen[SD.nachId[blattInhalt.dataset.id]];
      const ziel = `#/s/${s}/${a}`;
      rueckZiel = { label: n ? refHuebsch(n.ref).split(',')[0] : 'Notiz', nach: ziel };
      blattGepusht = false;
      geh(ziel);
    }""", """      const n = SD && SD.notizen[SD.nachId[blattInhalt.dataset.id]];
      wegSprung(`#/s/${s}/${a}`, n ? refHuebsch(n.ref).split(',')[0] : 'Notiz');
    }""")
ers("""    } else if (act === 'sprungblatt') sprungBlatt();""", """    } else if (act === 'sprungblatt') sprungBlatt();
    else if (act === 'legende') legendeBlatt(el.dataset.f || '');
    else if (act === 'netz') netzBlatt(+el.dataset.a, el.dataset.f || '');
    else if (act === 'netz-sprung') {
      if (!SD) return;
      const von = +(el.dataset.von || 0);
      const ziel = el.dataset.h || `#/s/${refTeile(el.dataset.z)[0]}/${refTeile(el.dataset.z)[1]}`;
      wegSprung(ziel, `${SD.nr}:${von}`, von, el.dataset.blatt ? { blatt: 'netz', s: SD.nr, a: von } : null);
    } else if (act === 'weg-k') wegZurueck(+el.dataset.i);""")

(APP / 'app.js').write_text(t)

# ---- index.html: Weg-Leiste + Wisch-Anzeige
h = (B / 'index-1.2.html').read_text()
alt = """<div class="rueck" id="rueck" hidden><button type="button" id="rueck-knopf"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span></span></button></div>"""
assert h.count(alt) == 1
h = h.replace(alt, """<div class="rueck" id="rueck" hidden><div class="weg-leiste"><span class="weg-kruemel" id="weg-kruemel" hidden></span><button type="button" id="rueck-knopf"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span></span></button><button type="button" class="weg-zu" id="weg-zu" aria-label="Weg ausblenden"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button></div></div>
<div class="wisch-pfeil" id="wisch-pfeil" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></div>""")
(APP / 'index.html').write_text(h)

# ---- stil.css: Block anhängen; Notiz-Chip-Rand und Verse-Streifen nutzen die Leit-Farbe
c = (B / 'stil-1.2.css').read_text()
c = c.rstrip('\n') + '\n' + (B / 'stil-netz.css').read_text()
(APP / 'stil.css').write_text(c)
print('app.js', len(t), 'index.html', len(h), 'stil.css', len(c))
