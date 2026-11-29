# Baustein B3c: Gericht-Seite (Abzeichen, Reiter „Alle“), Länderseite, Zufall, Ereignisse, Fuß
import os, sys
W = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
p = os.path.join(W, 'app.js')
s = open(p, encoding='utf-8').read()
if 'function landSeite(' in s:
    print('schon gepatcht'); sys.exit(0)


def rep(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:90])
    s = s.replace(a, b)


rep("""    const tabs = land.g.length > 1 ? `<nav class="g-tabs" aria-label="Gerichte aus ${esc(land.l)}">${land.g.map((x) =>
      `<a class="g-tab" href="#/g/${esc(x.id)}" ${x.id === g.id ? 'aria-current="page"' : ''}>${x.x ? '<svg class="stern" aria-hidden="true"><use href="#i-stern"/></svg>' : ''}<span>${esc(teile(x.n)[0])}</span></a>`).join('')}</nav>` : '';""",
"""    // Reiter: zuerst die Länderseite, dann alle Gerichte des Landes (das Gericht des Landes vorn)
    const tabs = `<nav class="g-tabs" aria-label="Gerichte ${esc(mitLand('aus', land))}"><a class="g-tab alle" href="#/l/${land.i.toLowerCase()}"><svg aria-hidden="true"><use href="#i-raster"/></svg><span>${esc(land.l)}</span></a>${land.g.length > 1 ? land.g.map((x) =>
      `<a class="g-tab" href="#/g/${esc(x.id)}" ${x.id === g.id ? 'aria-current="page"' : ''}>${x.w ? '<svg class="stern" aria-hidden="true"><use href="#i-plakette"/></svg>' : ''}<span>${esc(teile(x.n)[0])}</span></a>`).join('') : ''}</nav>`;""")
rep("""          <p class="g-ueber"><span class="land">${esc(land.l)}</span>${g.x
            ? `<span class="abzeichen welt"><svg aria-hidden="true"><use href="#i-stern"/></svg>${esc(g.x)}</span>`
            : `<span class="abzeichen">${land.g.filter((x) => !x.x).length > 1 ? (g.nr === 0 ? 'Nationalgericht' : 'Auch typisch') : 'Nationalgericht'}</span>`}</p></div>""",
"""          <p class="g-ueber"><span class="land">${esc(land.l)}</span><span class="abz-reihe"><span class="abzeichen">${g.r ? 'Das Gericht des Landes' : 'Auch typisch'}</span>${g.w ? plakette('abzeichen welt') : ''}</span></p></div>""")
rep("""          <li><svg aria-hidden="true"><use href="#i-uhr"/></svg>${g.t >= 60 ? `${Math.floor(g.t / 60)} Std${g.t % 60 ? ` ${g.t % 60} Min` : ''}` : `${g.t} Min`}</li>
          <li><span class="punkte" aria-hidden="true">${[1, 2, 3].map((i) => `<i class="${i <= g.s ? 'an' : ''}"></i>`).join('')}</span>${stufe}</li>""",
"""          <li><svg aria-hidden="true"><use href="#i-uhr"/></svg>${dauer(g.t)}</li>
          <li>${punkteHtml(g.s)}${stufe}</li>""")
rep("""    punkte.push(['i-heute', 'Heute', `<p>${text(d.heute)}</p>`]);""",
"""    punkte.push(['i-heute', 'Heute', `<p>${text(d.heute)}</p>${d.weltberuehmt && d.weltberuehmt_grund ? `<p class="welt-grund"><svg aria-hidden="true"><use href="#i-plakette"/></svg><span><b>Weltberühmt:</b> ${text(d.weltberuehmt_grund)}</span></p>` : ''}`]);""")
rep("""      const daten = await ladeKontinent(g.land.k);
      if (!S.aktuell || S.aktuell.id !== id) return;
      const d = daten[id];""",
"""      const daten = await ladeLand(g.land.i);
      if (!S.aktuell || S.aktuell.id !== id) return;
      const d = daten.g[id];""")

# Länderseite (vor „Gericht“ einfügen)
rep("""  // ---------- Gericht ----------
  function gerichtKopf(g) {""",
"""  // ---------- Länderseite ----------
  function quellenListe(q) {
    const l = (q || []).filter((x) => sicher(x.url));
    return l.length ? `<ul class="quellen">${l.map((x) => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer"><span><b>${esc(x.titel)}</b><small>${esc(host(x.url))}</small></span><svg aria-hidden="true"><use href="#i-link"/></svg></a></li>`).join('')}</ul>` : '';
  }
  function landSeite(l) {
    const ref = l.ref, fremd = ref.land !== l;
    const rest = l.g.filter((g) => g !== ref);
    const welt = l.g.filter((g) => g.w).length;
    return `<article class="land-seite" data-k="${l.k}">
      <header class="l-held" data-k="${l.k}">
        <p class="l-kontinent">${esc(S.kontName[l.k] || '')}</p>
        <h1 tabindex="-1">${esc(l.l)}</h1>
        <p class="l-zahl">${l.g.length} ${l.g.length === 1 ? 'Gericht' : 'Gerichte'}${welt ? ` · ${welt} weltberühmt` : ''}</p>
      </header>
      <section class="l-block" aria-labelledby="h-ref">
        <h2 class="l-titel" id="h-ref">Das Gericht des Landes</h2>
        ${gkarte(ref, fremd, true)}
        ${fremd ? `<p class="l-verweis">Das Rezept steht ${esc(mitLand('bei', ref.land))} – dort ist es ebenso zu Hause. <a class="knopf zweit" href="#/l/${ref.land.i.toLowerCase()}">${esc(ref.land.l)} ansehen</a></p>` : ''}
        <details class="warum" id="l-warum" hidden><summary><svg aria-hidden="true"><use href="#i-buch"/></svg>Warum dieses Gericht?</summary><div id="l-warum-text"></div></details>
      </section>
      ${rest.length ? `<section class="l-block" aria-labelledby="h-mehr"><h2 class="l-titel" id="h-mehr">Mehr ${esc(mitLand('aus', l))}</h2><div class="gk-raster">${rest.map((g) => gkarte(g)).join('')}</div></section>` : ''}
    </article>`;
  }
  function landFuellen(iso, d) {
    if (S.landIso !== iso || !d) return;
    const box = $('#l-warum');
    const info = d.land || {};
    if (box && info.warum) {
      $('#l-warum-text').innerHTML = `<p>${text(info.warum)}</p>${quellenListe(info.quelle)}`;
      box.hidden = false;
    }
    // Kurztexte stehen auch in der Landesdatei – falls kurz.json noch unterwegs ist
    $$('#land [data-kurz]').forEach((el) => { if (!el.textContent && d.g[el.dataset.kurz]) el.textContent = d.g[el.dataset.kurz].kurz; });
  }
  function zeigeLand(iso) {
    const l = S.byIso[iso];
    if (!l) { ersetzeHash('#/'); return; }
    const gleich = S.landIso === iso && $('#land').firstElementChild;
    zeige('land', l.l);
    document.title = `${l.l} – Weltküche`;
    if (gleich) {   // vom Gericht zurück: dieselbe Seite an derselben Stelle (Herzen ggf. auffrischen)
      favKnoepfe();
      requestAnimationFrame(() => window.scrollTo(0, S.zurueckNav ? S.landScroll : 0));
      return;
    }
    S.landIso = iso;
    $('#land').innerHTML = landSeite(l);
    window.scrollTo(0, 0);
    const h1 = $('#land h1'); if (h1) h1.focus({ preventScroll: true });
    ladeLand(iso).then((d) => landFuellen(iso, d)).catch(() => {});
    if (!S.kurzDa) ladeKurz().catch(() => {});
  }

  // ---------- Gericht ----------
  function gerichtKopf(g) {""")

# Zufall: Filter weltberühmt, Herz, Kurztext nachladen
rep("""    const pool = S.gerichte.filter((g) => imFilter(g.land));""", """    const pool = S.gerichte.filter(passt);""")
rep("""    k.innerHTML = `${symbol(g.y)}<span class="land-zeile">${esc(g.land.l)}</span><b id="zufall-titel">${esc(t)}</b>${u ? `<small>${esc(u)}</small>` : ''}<p>${esc(g.u)}</p>`;""",
"""    k.innerHTML = `${symbol(g.y)}<span class="land-zeile">${esc(g.land.l)}</span><b id="zufall-titel">${esc(t)}</b>${u ? `<small>${esc(u)}</small>` : ''}${g.w ? plakette() : ''}<p data-kurz="${esc(g.id)}">${esc(g.u || '')}</p>${herz(g)}`;
    if (!g.u) ladeKurz().catch(() => {});""")
rep("""    $('#zufall-aus').textContent = S.filter === 'alle' ? `Aus ${S.gerichte.length} Gerichten der ganzen Welt` : `Aus ${S.kontName[S.filter]} (${pool.length} Gerichte)`;
    $('#zufall-ansehen').href = '#/g/' + g.id;
    ladeKontinent(g.land.k).catch(() => {});""",
"""    $('#zufall-aus').textContent = (S.welt ? `Aus ${pool.length} weltberühmten Gerichten` : S.filter === 'alle' ? `Aus ${S.gerichte.length} Gerichten der ganzen Welt` : `Aus ${S.kontName[S.filter]} (${pool.length} Gerichte)`) + (S.welt && S.filter !== 'alle' ? ` – ${S.kontName[S.filter]}` : '');
    $('#zufall-ansehen').href = '#/g/' + g.id;
    ladeLand(g.land.i).catch(() => {});""")

# Ereignisse
rep("""    $('#chips').addEventListener('click', (e) => { const b = e.target.closest('[data-f]'); if (b) setzeFilter(b.dataset.f); });
    $('#start-inhalt').addEventListener('click', (e) => { const b = e.target.closest('button[data-f]'); if (b) setzeFilter(b.dataset.f); });
    // Daten schon beim Antippen holen (spart die Zeit bis zum Loslassen)
    document.addEventListener('pointerdown', (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#/g/"]'); if (!a) return;
      const g = S.byId[decodeURIComponent(a.getAttribute('href').slice(4))];
      if (g) ladeKontinent(g.land.k).catch(() => {});
    }, { passive: true });""",
"""    $('#chips').addEventListener('click', (e) => {
      if (e.target.closest('[data-welt]')) { setzeWelt(!S.welt); return; }
      const b = e.target.closest('[data-f]'); if (b) setzeFilter(b.dataset.f);
    });
    $('#start-inhalt').addEventListener('click', (e) => {
      if (e.target.closest('[data-welt-aus]')) { setzeWelt(false); return; }
      const b = e.target.closest('button[data-f]'); if (b) setzeFilter(b.dataset.f);
    });
    if (!('requestIdleCallback' in window)) window.requestIdleCallback = (f) => setTimeout(f, 200);
    $('#suche').addEventListener('focus', () => { ladeKurz().catch(() => {}); }, { once: true });
    // Herz auf jeder Gerichtkarte (Länderseite, weltberühmt, Suche, Highlights, Zufall)
    document.addEventListener('click', (e) => {
      const b = e.target.closest && e.target.closest('[data-fav]'); if (!b) return;
      e.preventDefault(); favUmschalten(b.dataset.fav);
    });
    // Daten schon beim Antippen holen (spart die Zeit bis zum Loslassen)
    document.addEventListener('pointerdown', (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#/g/"], a[href^="#/l/"]'); if (!a) return;
      const h = a.getAttribute('href');
      if (h.startsWith('#/l/')) { if (S.byIso[h.slice(4).toUpperCase()]) ladeLand(h.slice(4).toUpperCase()).catch(() => {}); return; }
      const g = S.byId[decodeURIComponent(h.slice(4))];
      if (g) ladeLand(g.land.i).catch(() => {});
    }, { passive: true });""")
rep("""      S.merk = S.merk.filter((x) => x !== b.dataset.weg); sp.schreiben('merkliste', S.merk); merkZahl(); zeigeMerk();
      meldung('Von der Merkliste genommen');""",
"""      S.fav = S.fav.filter((x) => x !== b.dataset.weg); favSchreiben(); merkZahl(); zeigeMerk();
      meldung('Aus den Favoriten genommen');""")
rep("""    $('#aktion-merken').addEventListener('click', () => { if (S.aktuell) merkUmschalten(S.aktuell.id); });""",
"""    $('#aktion-merken').addEventListener('click', () => { if (S.aktuell) favUmschalten(S.aktuell.id); });""")

# Fuß
rep("""      <p>Von jedem Land ein Nationalgericht, bei vielen ein zweites. Alle Texte und Rezepte sind für diese App selbst geschrieben. Rezepte bekannter Köche stehen nur als Link drin.</p>""",
"""      <p>Von jedem Land das Gericht des Landes und dazu, was man dort sonst gern isst – bei großen Küchen bis zu zehn Gerichte. Warum gerade dieses Gericht für das Land steht, sagt die Länderseite unter „Warum dieses Gericht?“, mit Quellen. Alle Texte und Rezepte sind für diese App selbst geschrieben. Rezepte bekannter Köche stehen nur als Link drin.</p>
      <p>„Weltberühmt“ heißt: unter diesem Namen auf mehreren Kontinenten bekannt und auch außerhalb von Lokalen der Landesküche zu haben. Das ist eine Einschätzung nach den genannten Quellen, keine Messung.</p>""")
rep("""Merkliste, Haken und Portionen bleiben nur auf diesem Gerät.</p>""", """Favoriten, Haken und Portionen bleiben nur auf diesem Gerät.</p>""")

# Start: Kurztexte nach dem ersten Bild nachladen
rep("""    fuss();
    timerHolen();
    route();""",
"""    fuss();
    timerHolen();
    route();
    requestIdleCallback(() => ladeKurz().catch(() => {}), { timeout: 1500 });""")

open(p, 'w', encoding='utf-8').write(s)
print('B3c ok')
