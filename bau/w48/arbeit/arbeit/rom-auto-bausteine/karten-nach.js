      nach: (el, ctx) => {
        const box = $('#kk');
        // gesperrt: während die Karte hinausfliegt, zählt kein weiterer Tipp (Doppeltipp auf „Gewusst“ zählt nur einmal)
        let gesperrt = false, ruheBis = 0;
        const zeige = () => {
          gesperrt = false;
          if (!stapel.length) {
            box.innerHTML = `<section class="karte ergebnis rein">${sterneHtml(deckSterne(deck), true)}<h2>Stapel geschafft!</h2>
              <p class="punktzahl">${st.g.length} von ${karten.length} gewusst</p>
              <div class="knopf-reihe"><button type="button" class="knopf" data-kk="alle">${ic('drehen')}Alle nochmal</button>
              ${st.g.length < karten.length ? `<button type="button" class="knopf zweit" data-kk="offen">Nur offene</button>` : `<button type="button" class="knopf zweit" data-kk="vergessen">Neu anfangen</button>`}
              <a class="knopf leise-knopf" href="#/lernen">Übersicht</a></div></section>`;
            return;
          }
          const k = stapel[0];
          runde++;
          box.innerHTML = `<div class="rein">
            <div class="kk-zaehler"><span>${alleGewusst ? 'Wiederholung' : 'Noch offen'}: ${stapel.length}</span><span>${st.g.length} / ${karten.length} gewusst</span></div>
            <div class="fortschritt" style="margin-top:8px"><i style="transform:scaleX(${(st.g.length / karten.length).toFixed(3)})"></i></div>
            <div class="kk-buehne"><div class="kk" role="button" tabindex="0" aria-label="Karte umdrehen" id="kkarte">
              <div class="kk-innen"><div class="kk-vorn">${k.vorn}<span class="kk-tipp">${ic('drehen', 'klein')}Tippen zum Umdrehen</span></div>
              <div class="kk-hinten">${k.hinten}</div></div></div></div>
            <div class="knopf-reihe"><button type="button" class="knopf zweit" data-kk="nochmal" disabled>${ic('drehen')}Nochmal</button>
              <button type="button" class="knopf" data-kk="gewusst" disabled>${ic('haken')}Gewusst</button></div></div>`;
          ruheBis = performance.now() + AUTO.sperre;   // frische Karte: kurz unempfindlich gegen den zweiten Tipp eines Doppeltipps
        };
        const drehen = () => {
          const kk = $('#kkarte');
          const t = performance.now();
          if (!kk || gesperrt || t < ruheBis) return;
          ruheBis = t + 350;   // Doppeltipp dreht nicht gleich wieder zurück
          kk.classList.toggle('offen');
          $$('[data-kk="nochmal"],[data-kk="gewusst"]', box).forEach((b) => { b.disabled = false; });
        };
        box.addEventListener('click', (ev) => {
          if (ev.target.closest('#kkarte')) { drehen(); return; }
          const b = ev.target.closest('[data-kk]');
          if (!b || b.disabled || gesperrt) return;
          const was = b.dataset.kk;
          if (was === 'gewusst' || was === 'nochmal') {
            // Sofort weiter zur nächsten Karte: die alte fliegt kurz hinaus (rechts = gewusst, links = nochmal)
            gesperrt = true;
            const k = stapel.shift();
            if (was === 'gewusst') { if (!st.g.includes(k.id)) st.g.push(k.id); speichern(); }
            else stapel.splice(Math.min(stapel.length, 3), 0, k);
            const bue = $('.kk-buehne', box);
            if (bue && !ruhig()) {
              bue.classList.add(was === 'gewusst' ? 'raus-rechts' : 'raus-links');
              const t = setTimeout(() => { if (ctx.aktiv()) zeige(); }, 200);
              ctx.aufraeumen.push(() => clearTimeout(t));
            } else zeige();
            return;
          }
          if (was === 'alle') { alleGewusst = true; stapel = mischen(karten); }
          else if (was === 'offen') { alleGewusst = false; stapel = mischen(karten.filter((k) => !st.g.includes(k.id))); }
          else if (was === 'vergessen') { st.g = []; speichern(); alleGewusst = false; stapel = mischen(karten); }
          zeige();
        });
        box.addEventListener('keydown', (ev) => { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.id === 'kkarte') { ev.preventDefault(); drehen(); } });
        zeige();
      },
    };
  }
