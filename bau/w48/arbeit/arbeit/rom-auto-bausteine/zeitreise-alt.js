  async function vZeitreise() {
    const G = await ladeG();
    const pool = G.ereignisse.filter((e) => e.wichtig >= 2 && !e.ca && !/^Warum/.test(e.titel));
    const runde = [];
    for (const e of mischen(pool)) {
      if (runde.every((x) => Math.abs(x.jahr - e.jahr) >= 8)) runde.push(e);
      if (runde.length === 6) break;
    }
    let reihe = mischen(runde);
    const sortiert = runde.slice().sort((a, b) => a.jahr - b.jahr);
    if (reihe.every((e, k) => e === sortiert[k])) reihe = reihe.reverse();
    const html = `
      <p class="anleitung">${ic('sanduhr')}<span>Bring die Ereignisse in die richtige Reihenfolge: <b>das älteste nach oben</b>. Halte den Griff rechts fest und zieh.</span></p>
      <ol class="zr-liste" id="zrl">${reihe.map((e) => `<li class="zr-karte" data-id="${e.id}" tabindex="0" aria-label="${esc(e.titel)}. Mit Pfeiltasten verschieben.">
        <span class="zr-nr"></span><span class="zr-text"><b>${esc(e.titel)}</b><small hidden></small></span>
        <span class="zr-griff" aria-hidden="true">${ic('griff')}</span></li>`).join('')}</ol>
      <div id="zr-unten" class="knopf-reihe"><button type="button" class="knopf breit" id="zr-pruefen">${ic('haken')}Prüfen</button></div>`;
    return {
      tab: 'lernen', titel: 'Zeitreise', zurueck: '#/lernen', html,
      nach: (el, ctx) => {
        const l = $('#zrl');
        const nummern = () => $$('.zr-karte', l).forEach((k, i) => { $('.zr-nr', k).textContent = ROEM_NR[i]; });
        nummern();
        ctx.aufraeumen.push(ziehbar(l, nummern));
        l.addEventListener('keydown', (ev) => {
          const k = ev.target.closest('.zr-karte');
          if (!k || l.classList.contains('zr-fertig')) return;
          if (ev.key === 'ArrowUp' && k.previousElementSibling) { k.previousElementSibling.before(k); ev.preventDefault(); }
          else if (ev.key === 'ArrowDown' && k.nextElementSibling) { k.nextElementSibling.after(k); ev.preventDefault(); }
          else return;
          nummern(); k.focus();
        });
        $('#zr-pruefen').addEventListener('click', () => {
          const karten = $$('.zr-karte', l);
          let ok = 0;
          karten.forEach((k, i) => {
            const e = G.ev[k.dataset.id];
            const gut = sortiert[i].id === e.id;
            if (gut) ok++;
            k.classList.add(gut ? 'ok' : 'nein');
            const sm = $('small', k);
            sm.hidden = false;
            sm.textContent = jahrKurz(e) + (e.mythos ? ' (Sage)' : '');
          });
          l.classList.add('zr-fertig');
          const st = ok === 6 ? 3 : ok >= 4 ? 2 : ok >= 2 ? 1 : 0;
          sp.zr = sp.zr || {};
          const neu = st > (sp.zr.best || 0);
          sp.zr.best = Math.max(sp.zr.best || 0, st);
          sp.zr.runden = (sp.zr.runden || 0) + 1;
          if (ok === 6) sp.zr.perfekt = (sp.zr.perfekt || 0) + 1;
          speichern();
          $('#zr-unten').outerHTML = `<section class="karte ergebnis rein" style="margin-top:16px">${sterneHtml(st, true)}
            <h2>${ok === 6 ? 'Perfekt – du kennst die Zeit!' : ok >= 4 ? 'Fast!' : 'Die Zeit ist knifflig.'}</h2>
            <p class="punktzahl">${ok} von 6 an der richtigen Stelle</p>${neu ? '<p class="leise">Neuer Bestwert!</p>' : ''}
            <div class="knopf-reihe"><button type="button" class="knopf" data-aktion="neu">${ic('drehen')}Neue Runde</button><a class="knopf leise-knopf" href="#/lernen">Übersicht</a></div></section>
            <section class="abschnitt"><h2>${ic('saeule')}Richtige Reihenfolge</h2><div class="liste-luft">${sortiert.map((e) => evKarte(e, G)).join('')}</div></section>`;
        });
      },
    };
  }

  // Ziehen per Griff (Zeiger: Finger, Maus, Stift). Animation nur mit transform.
