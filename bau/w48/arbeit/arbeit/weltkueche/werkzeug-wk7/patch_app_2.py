# Baustein B3b: Startseite (Filter weltberühmt, Länderkarten → Länderseite, Gerichtkarten), Suche (Beinoten), Favoriten
import os, sys
W = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
p = os.path.join(W, 'app.js')
s = open(p, encoding='utf-8').read()
if 'function gkarte(' in s:
    print('schon gepatcht'); sys.exit(0)


def rep(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:90])
    s = s.replace(a, b)


rep("""  function imFilter(l) { return S.filter === 'alle' || l.k === S.filter || (l.a && l.a.includes(S.filter)); }

  function renderChips() {
    const k = S.index.kontinente;
    $('#chips').innerHTML =
      `<button type="button" class="chip" data-f="alle" aria-pressed="${S.filter === 'alle'}"><svg aria-hidden="true" style="width:18px;height:18px"><use href="#i-welt"/></svg>Alle <small>${S.laender.length}</small></button>` +""",
"""  function imFilter(l) { return S.filter === 'alle' || l.k === S.filter || (l.a && l.a.includes(S.filter)); }
  const passt = (g) => imFilter(g.land) && (!S.welt || g.w);

  function renderChips() {
    const k = S.index.kontinente;
    const welt = S.gerichte.filter((g) => g.w).length;
    $('#chips').innerHTML =
      `<button type="button" class="chip welt-chip" data-welt aria-pressed="${S.welt}"><svg aria-hidden="true"><use href="#i-plakette"/></svg>Weltberühmt <small>${welt}</small></button>` +
      `<button type="button" class="chip" data-f="alle" aria-pressed="${S.filter === 'alle'}"><svg aria-hidden="true" style="width:18px;height:18px"><use href="#i-welt"/></svg>Alle <small>${S.laender.length}</small></button>` +""")

rep("""  function karte(l) {
    const g = l.g[0];
    const nat = l.g.slice(1).filter((x) => !x.x);
    const welt = l.g.filter((x) => x.x);
    let mehr = '';
    if (nat.length) mehr += 'und ' + esc(teile(nat[0].n)[0]);
    if (welt.length) mehr += (mehr ? ' · ' : '') + `<span class="welt">+ ${esc(welt[0].x)}</span>`;
    return `<a class="karte" href="#/g/${esc(g.id)}" data-k="${l.k}">${symbol(g.y)}<span class="karte-land">${esc(l.l)}</span><span class="karte-gericht">${esc(teile(g.n)[0])}</span>${mehr ? `<span class="karte-mehr">${mehr}</span>` : ''}</a>`;
  }

  function highlights() {
    const out = [];
    const welt = S.gerichte.find((g) => g.x); if (welt) out.push(welt);
    const chili = S.gerichte.find((g) => g.land.i === 'US' && /chili/i.test(g.n)); if (chili) out.push(chili);
    const koshari = S.gerichte.find((g) => g.land.i === 'EG' && /koshari/i.test(g.n)); if (koshari) out.push(koshari);
    if (!out.length) return '';
    return `<div class="abschnitt-kopf"><h2>Unbedingt probieren</h2></div><div class="highlights">${out.map((g) =>
      `<a class="highlight" href="#/g/${esc(g.id)}" data-k="${g.land.k}">${g.x ? `<span class="welt-band"><svg aria-hidden="true"><use href="#i-stern"/></svg>${esc(g.x)}</span>` : ''}${symbol(g.y)}<span class="land-zeile">${esc(g.land.l)}</span><b>${esc(teile(g.n)[0])}</b><small>${esc(g.u)}</small></a>`).join('')}</div>`;
  }

  function uebersicht() {
    let h = S.filter === 'alle' ? highlights() : '';""",
"""  // Länderkarte: das Gericht des Landes, darunter wie viele es noch gibt – führt zur Länderseite
  function karte(l) {
    const g = l.ref;
    const weitere = l.g.length - (g.land === l ? 1 : 0);
    const mehr = weitere > 0 ? `+ ${weitere} ${weitere === 1 ? 'weiteres Gericht' : 'weitere Gerichte'}` : '';
    return `<a class="karte" href="#/l/${l.i.toLowerCase()}" data-k="${l.k}">${symbol(g.y)}<span class="karte-land">${esc(l.l)}</span><span class="karte-gericht">${esc(teile(g.n)[0])}</span>${mehr ? `<span class="karte-mehr">${mehr}</span>` : ''}</a>`;
  }

  // Gerichtkarte (Länderseite, weltberühmt-Ansicht): Herz zum Merken, Plakette, Zeit und Schwierigkeit
  function gkarte(g, mitLandZeile = false, gross = false) {
    const [t, u] = teile(g.n);
    const unter = u || (falten(g.o) !== falten(t) ? g.o : '');
    const stufe = ['', 'leicht', 'mittel', 'anspruchsvoll'][g.s] || 'mittel';
    return `<div class="gk${gross ? ' gross' : ''}" data-k="${g.land.k}"><a class="gk-link" href="#/g/${esc(g.id)}">${symbol(g.y, gross ? 'gross' : '')}<span class="gk-text">${mitLandZeile ? `<span class="gk-land">${esc(g.land.l)}</span>` : ''}<b>${esc(t)}</b>${unter ? `<small class="gk-unter">${esc(unter)}</small>` : ''}<span class="gk-kurz" data-kurz="${esc(g.id)}">${esc(g.u || '')}</span><span class="gk-meta"><span class="gk-zeit"><svg aria-hidden="true"><use href="#i-uhr"/></svg>${dauer(g.t)}</span><span class="gk-stufe">${punkteHtml(g.s)}${stufe}</span>${g.w ? plakette() : ''}</span>${gross ? '<span class="gk-los">Zum Rezept<svg aria-hidden="true"><use href="#i-weiter"/></svg></span>' : ''}</span></a>${herz(g)}</div>`;
  }

  function highlights() {
    const out = (S.index.hl || []).map((id) => S.byId[id]).filter(Boolean);
    if (!out.length) return '';
    return `<div class="abschnitt-kopf"><h2>Unbedingt probieren</h2></div><div class="highlights">${out.map((g) =>
      `<div class="hl-wrap"><a class="highlight" href="#/g/${esc(g.id)}" data-k="${g.land.k}">${g.w ? plakette('welt-band') : ''}${symbol(g.y)}<span class="land-zeile">${esc(g.land.l)}</span><b>${esc(teile(g.n)[0])}</b><small data-kurz="${esc(g.id)}">${esc(g.u || '')}</small></a>${herz(g, 'herz hl-herz')}</div>`).join('')}</div>`;
  }

  // Filter „weltberühmt“: die Gerichte selbst statt der Länder, nach Kontinenten
  function weltUebersicht() {
    const gruppen = S.filter === 'alle' ? S.index.kontinente : S.index.kontinente.filter((k) => k.id === S.filter);
    let h = `<p class="welt-info"><svg aria-hidden="true"><use href="#i-plakette"/></svg><span>Weltberühmt heißt hier: unter diesem Namen auf mehreren Kontinenten bekannt und auch außerhalb von Lokalen der Landesküche zu haben.</span></p>`;
    for (const k of gruppen) {
      const gs = S.gerichte.filter((g) => g.w && (g.land.k === k.id || (S.filter === k.id && g.land.a && g.land.a.includes(k.id))));
      if (!gs.length) continue;
      h += `<section class="kontinent-block welt-block" aria-labelledby="kw-${k.id}"><div class="abschnitt-kopf"><h2 id="kw-${k.id}">${esc(k.name)}</h2><span>${gs.length} ${gs.length === 1 ? 'Gericht' : 'Gerichte'}</span></div><div class="gk-raster">${gs.map((g) => gkarte(g, true)).join('')}</div></section>`;
    }
    return h;
  }

  function uebersicht() {
    if (S.welt) return weltUebersicht();
    let h = S.filter === 'alle' ? highlights() : '';""")

rep("""  function zeile(g, zusatz = '') {
    const [t, u] = teile(g.n);
    const unter = [g.land.l, u || (falten(g.o) !== falten(t) ? g.o : '')].filter(Boolean).join(' · ');
    const welt = g.x ? ` · ${esc(g.x)}` : '';
    return `<li class="${zusatz ? 'merk-zeile' : ''}"><a class="zeile" href="#/g/${esc(g.id)}" data-k="${g.land.k}">${symbol(g.y, 'klein')}<span class="zeile-text"><b>${esc(t)}</b><small>${esc(unter)}${welt}</small></span><svg aria-hidden="true"><use href="#i-weiter"/></svg></a>${zusatz}</li>`;
  }""",
"""  function zeile(g, zusatz = '', kl = 'merk-zeile', beinote = '') {
    const [t, u] = teile(g.n);
    const unter = [g.land.l, u || (falten(g.o) !== falten(t) ? g.o : ''), beinote ? `auch „${beinote}“` : ''].filter(Boolean).join(' · ');
    return `<li class="${zusatz ? kl : ''}"><a class="zeile" href="#/g/${esc(g.id)}" data-k="${g.land.k}">${symbol(g.y, 'klein')}<span class="zeile-text"><b>${esc(t)}</b><small>${esc(unter)}${g.w ? ' · weltberühmt' : ''}</small></span><svg aria-hidden="true"><use href="#i-weiter"/></svg></a>${zusatz}</li>`;
  }""")

rep("""        if (g.land.lf.startsWith(w) || g.tf.startsWith(w)) s = 6;
        else if (g.land.lf.includes(' ' + w) || g.tf.includes(' ' + w) || g.tf.includes('(' + w)) s = 5;
        else if (g.land.lf.includes(w) || g.tf.includes(w)) s = 4;
        else if (g.uf.includes(w)) s = 1;""",
"""        if (g.land.lf.startsWith(w) || g.tf.startsWith(w)) s = 6;
        else if (g.land.lf.includes(' ' + w) || g.tf.includes(' ' + w) || g.tf.includes('(' + w)) s = 5;
        else if (g.land.lf.includes(w) || g.tf.includes(w)) s = 4;
        else if (g.bf.some(([, b]) => b.startsWith(w) || b.includes(' ' + w))) s = 4;   // Beinote: „Dumplings“, „Swedish meatballs“
        else if (g.uf.includes(w)) s = 1;""")
rep("""    const drin = [], draussen = [];
    for (const g of S.gerichte) {
      const p = bewerte(g);
      if (p) (imFilter(g.land) ? drin : draussen).push([p, g]);
    }
    drin.sort((a, b) => b[0] - a[0] || a[1].land.lf.localeCompare(b[1].land.lf) || a[1].nr - b[1].nr);
    let h = `<p class="treffer-info">${drin.length ? `${drin.length} ${drin.length === 1 ? 'Treffer' : 'Treffer'}` : 'Nichts gefunden'}${S.filter !== 'alle' ? ` in ${esc(S.kontName[S.filter])}` : ''}</p>`;
    // Erst die ersten Zeilen (mehr als ein Bildschirm), den Rest gleich danach in kleinen Stücken – so stockt das Tippen nicht
    if (drin.length) { h += `<ul class="zeilen">${drin.slice(0, 24).map(([, g]) => zeile(g)).join('')}</ul>`; S.suchRest = drin.slice(24, 120).map(([, g]) => zeile(g)); }
    if (S.filter !== 'alle' && draussen.length) {
      h += `<div class="leer"><p>${draussen.length} weitere Treffer in anderen Kontinenten.</p><button type="button" class="knopf zweit" data-f="alle">In allen Ländern suchen</button></div>`;""",
"""    const drin = [], draussen = [];
    for (const g of S.gerichte) {
      const p = bewerte(g);
      if (p) (passt(g) ? drin : draussen).push([p, g]);
    }
    drin.sort((a, b) => b[0] - a[0] || a[1].land.lf.localeCompare(b[1].land.lf) || a[1].nr - b[1].nr);
    // Traf nur eine Beinote, steht sie in der Zeile (sonst wüsste man nicht, warum „Dumplings“ Jiaozi findet)
    const notiz = (g) => { if (woerter.every((w) => g.tf.includes(w) || g.land.lf.includes(w))) return ''; const b = g.bf.find(([, f]) => woerter.some((w) => f.includes(w))); return b ? b[0] : ''; };
    const z = ([, g]) => zeile(g, herz(g, 'herz zeile-herz'), 'mit-herz', notiz(g));
    const wo = [S.welt ? 'weltberühmt' : '', S.filter !== 'alle' ? `in ${esc(S.kontName[S.filter])}` : ''].filter(Boolean).join(', ');
    let h = `<p class="treffer-info">${drin.length ? `${drin.length} Treffer` : 'Nichts gefunden'}${wo ? ` ${wo}` : ''}</p>`;
    // Erst die ersten Zeilen (mehr als ein Bildschirm), den Rest gleich danach in kleinen Stücken – so stockt das Tippen nicht
    if (drin.length) { h += `<ul class="zeilen">${drin.slice(0, 24).map(z).join('')}</ul>`; S.suchRest = drin.slice(24, 120).map(z); }
    if (S.welt && draussen.length) {
      h += `<div class="leer"><p>${draussen.length} weitere Treffer, die nicht als weltberühmt markiert sind.</p><button type="button" class="knopf zweit" data-welt-aus>Alle Gerichte durchsuchen</button></div>`;
    } else if (S.filter !== 'alle' && draussen.length) {
      h += `<div class="leer"><p>${draussen.length} weitere Treffer in anderen Kontinenten.</p><button type="button" class="knopf zweit" data-f="alle">In allen Ländern suchen</button></div>`;""")

rep("""  function setzeFilter(f) {
    if (!S.kontName[f] && f !== 'alle') return;""",
"""  function setzeWelt(an) {
    S.welt = an; sp.schreiben('welt', an);
    renderChips(); zeigeStartInhalt();
    const w = $('#werkzeug');
    const ziel = w.getBoundingClientRect().top + window.scrollY - $('#kopf').offsetHeight;
    if (window.scrollY > ziel) window.scrollTo(0, ziel);
  }

  function setzeFilter(f) {
    if (!S.kontName[f] && f !== 'alle') return;""")

# Favoriten statt Merkliste
rep("""  // ---------- Merkliste ----------
  const gemerkt = (id) => S.merk.includes(id);
  function merkZahl() {
    const z = $('#merk-zahl'); z.textContent = String(S.merk.length); z.hidden = !S.merk.length;
  }
  function merkUmschalten(id) {
    if (gemerkt(id)) { S.merk = S.merk.filter((x) => x !== id); meldung('Von der Merkliste genommen'); }
    else { S.merk = [id, ...S.merk]; meldung('Auf der Merkliste – auch offline da, wenn einmal geöffnet'); }
    sp.schreiben('merkliste', S.merk);
    merkZahl(); merkKnopf();
  }
  function merkKnopf() {
    const a = S.aktuell; if (!a) return;
    const an = gemerkt(a.id);
    const b = $('#aktion-merken');
    b.setAttribute('aria-pressed', String(an));
    b.querySelector('span').textContent = an ? 'Gemerkt' : 'Merken';
  }
  function zeigeMerk() {
    zeige('merk', 'Merkliste');
    document.title = 'Merkliste – Weltküche';
    const box = $('#merk');
    const liste = S.merk.map((id) => S.byId[id]).filter(Boolean);
    let h = `<div class="merk-kopf"><h1 tabindex="-1">Merkliste</h1><p>${liste.length ? `${liste.length} ${liste.length === 1 ? 'Gericht' : 'Gerichte'} – gespeichert nur auf diesem Gerät.` : 'Noch leer.'}</p></div>`;
    if (liste.length) {
      h += `<ul class="zeilen" style="margin-top:12px">${liste.map((g) => zeile(g, `<button type="button" class="zeile-weg" data-weg="${esc(g.id)}" aria-label="${esc(teile(g.n)[0])} von der Merkliste nehmen"><svg><use href="#i-x"/></svg></button>`)).join('')}</ul>`;
    } else {
      h += `<div class="leer"><svg aria-hidden="true"><use href="#i-merken"/></svg><b>Was willst du kochen?</b><p>Tippe bei einem Gericht unten auf „Merken“ – dann findest du es hier wieder.</p><a class="knopf erst" href="#/">Gerichte entdecken</a></div>`;
    }
    box.innerHTML = h;
    window.scrollTo(0, 0);
  }""",
"""  // ---------- Favoriten (früher Merkliste) ----------
  function merkZahl() {
    const z = $('#merk-zahl'); z.textContent = String(S.fav.length); z.hidden = !S.fav.length;
  }
  let favSperre = {};
  function favUmschalten(id) {
    const t = performance.now(); if (t < (favSperre[id] || 0)) return; favSperre = { [id]: t + 350 };   // Doppeltipp zählt einmal
    const an = !istFav(id);
    S.fav = an ? [id, ...S.fav.filter((x) => x !== id)] : S.fav.filter((x) => x !== id);
    favSchreiben();
    meldung(an ? 'Bei den Favoriten – oben beim Herz' : 'Aus den Favoriten genommen');
    if (an) { const g = S.byId[id]; if (g) ladeLand(g.land.i).catch(() => {}); }   // Rezept gleich holen: geht dann auch offline
    merkZahl(); favKnoepfe();
  }
  function favKnoepfe() {
    $$('[data-fav]').forEach((b) => { const an = String(istFav(b.dataset.fav)); if (b.getAttribute('aria-pressed') !== an) b.setAttribute('aria-pressed', an); });
    merkKnopf();
  }
  function merkKnopf() {
    const a = S.aktuell; if (!a) return;
    const an = istFav(a.id);
    const b = $('#aktion-merken');
    b.setAttribute('aria-pressed', String(an));
    b.querySelector('span').textContent = an ? 'Favorit' : 'Zu Favoriten';
  }
  function zeigeMerk() {
    zeige('merk', 'Meine Favoriten');
    document.title = 'Meine Favoriten – Weltküche';
    const box = $('#merk');
    const liste = S.fav.map((id) => S.byId[id]).filter(Boolean);
    let h = `<div class="merk-kopf"><h1 tabindex="-1">Meine Favoriten</h1><p>${liste.length ? `${liste.length} ${liste.length === 1 ? 'Gericht' : 'Gerichte'} – nur auf diesem Gerät gespeichert. Einmal geladene Rezepte gehen auch offline.` : 'Noch leer.'}</p></div>`;
    if (liste.length) {
      h += `<ul class="zeilen" style="margin-top:12px">${liste.map((g) => zeile(g, `<button type="button" class="zeile-weg herz-weg" data-weg="${esc(g.id)}" aria-label="${esc(teile(g.n)[0])} aus den Favoriten nehmen"><svg aria-hidden="true"><use href="#i-herz"/></svg></button>`)).join('')}</ul>`;
    } else {
      h += `<div class="leer"><svg aria-hidden="true"><use href="#i-herz"/></svg><b>Noch keine Favoriten</b><p>Tippe bei einem Gericht auf das Herz – dann findest du es hier wieder.</p><a class="knopf erst" href="#/">Gerichte entdecken</a></div>`;
    }
    box.innerHTML = h;
    window.scrollTo(0, 0);
  }""")

open(p, 'w', encoding='utf-8').write(s)
print('B3b ok')
