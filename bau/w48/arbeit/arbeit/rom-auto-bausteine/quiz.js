  /* ----- Automatisch weiter (Quiz, Zeitreise) -----
     Nach einer Lösung läuft ein kurzer Countdown als Balken, dann geht es von selbst weiter.
     Antippen hält an (dann Weiter-Knopf), der Knopf bleibt für Ungeduldige. Verlässt man die App, hält er ebenfalls an.
     sperre: so lange nach einem Wechsel werden Tipps ignoriert – ein Doppeltipp überspringt oder zählt nichts doppelt. */
  const AUTO = { richtig: 1200, falsch: 2500, zrRichtig: 3000, zrFalsch: 6500, sperre: 450 };
  const autoZeile = (text) => `<div class="auto-zeile"><span class="auto-leiste" aria-hidden="true"><i></i></span><span class="auto-text">${ic('uhr', 'klein')}${text}</span></div>`;
  function countdown(ctx, zeile, ms, los) {
    const leiste = $('.auto-leiste', zeile);
    let uhr = 0;
    const aus = () => { clearTimeout(uhr); uhr = 0; document.removeEventListener('visibilitychange', weg); };
    const halt = () => {
      if (!uhr) return false;
      aus();
      leiste.classList.add('angehalten');
      $('.auto-text', zeile).innerHTML = `${ic('pause', 'klein')}Angehalten – weiter mit dem Knopf`;
      return true;
    };
    const weg = () => { if (document.hidden) halt(); };
    leiste.style.setProperty('--ms', ms + 'ms');
    leiste.classList.add('laeuft');
    uhr = setTimeout(() => { aus(); if (ctx.aktiv()) los(); }, ms);
    document.addEventListener('visibilitychange', weg);
    ctx.aufraeumen.push(aus);
    return { halt, laeuft: () => !!uhr };
  }

  async function vQuiz(stufe) {
    stufe = +stufe;
    if (!STUFEN[stufe]) return nichtGefunden('Diese Stufe gibt es nicht.', '#/lernen');
    const G = await ladeG();
    const runde = mischen(G.quiz.filter((x) => x.stufe === stufe)).slice(0, 10);
    let i = 0, punkte = 0;
    const fehler = [];
    const html = `<div id="quiz"></div>`;
    return {
      tab: 'lernen', titel: `Quiz · ${STUFEN[stufe].name}`, zurueck: '#/lernen', html,
      nach: (el, ctx) => {
        const box = $('#quiz');
        // Ablauf je Frage: 'frage' → Antwort → 'antwort' (Countdown läuft) → nächste Frage bzw. Ergebnis.
        // schritt nummeriert die Fragen: nur Countdown/Knopf der aktuellen Frage dürfen weiterschalten.
        let zustand = 'frage', schritt = 0, bereitAb = 0, uhr = null;
        const frage = () => {
          const f = runde[i];
          const ep = f.epoche && G.ep[f.epoche];
          box.innerHTML = `<div class="rein">
            <div class="quiz-kopf"><span>Frage ${i + 1} von ${runde.length}</span><span class="quiz-punkte">${punkte} richtig</span></div>
            <div class="fortschritt"><i style="transform:scaleX(${(i / runde.length).toFixed(3)})"></i></div>
            <div class="frage-karte">${ep ? `<span class="ep-tag" style="--f:${ep.farbe}">${esc(ep.name)}</span>` : ''}<h2>${esc(f.frage)}</h2></div>
            <div class="antworten" id="antworten">${f.antworten.map((a, k) => `<button type="button" class="antwort" data-k="${k}"><span class="nr">${ROEM_NR[k]}</span><span>${esc(a)}</span></button>`).join('')}</div>
            <div id="nachher" role="status"></div></div>`;
          zustand = 'frage';
          schritt++;
          uhr = null;
          bereitAb = performance.now() + AUTO.sperre;
        };
        const antwort = (k) => {
          if (zustand !== 'frage' || performance.now() < bereitAb) return;
          zustand = 'antwort';
          bereitAb = performance.now() + AUTO.sperre;
          const f = runde[i];
          const gut = k === f.richtig;
          if (gut) punkte++; else fehler.push(f);
          const ant = $('#antworten');
          ant.classList.add('fertig');
          $$('.antwort', ant).forEach((b) => {
            const n = +b.dataset.k;
            if (n === f.richtig) { b.classList.add('richtig'); b.insertAdjacentHTML('beforeend', ic('haken', 'zeichen')); }
            else if (n === k) { b.classList.add('falsch'); b.insertAdjacentHTML('beforeend', ic('kreuz', 'zeichen')); }
            else b.classList.add('blass');
            if (n === k) b.classList.add('gewaehlt');
            b.disabled = true;
          });
          const letzte = i === runde.length - 1;
          $('#nachher').innerHTML = `<div class="erklaerung ${gut ? 'gut' : 'schlecht'}"><b>${ic(gut ? 'haken' : 'kreuz')}${gut ? 'Richtig!' : 'Leider nicht.'}</b><p>${gut ? '' : `Richtig ist: <b style="display:inline">${esc(f.antworten[f.richtig])}</b>. `}${esc(f.erklaerung || '')}</p>
              ${autoZeile(`${letzte ? 'Gleich zum Ergebnis' : 'Gleich weiter'} · Tippen hält an`)}</div>
            <div class="knopf-reihe"><button type="button" class="knopf" data-q="weiter">${letzte ? 'Zum Ergebnis' : 'Weiter'} ${ic('pfeil')}</button></div>`;
          const pz = $('.quiz-punkte', box);
          pz.textContent = `${punkte} richtig`;
          if (gut) pz.classList.add('hoch');
          $('.fortschritt i', box).style.transform = `scaleX(${((i + 1) / runde.length).toFixed(3)})`;
          const meinSchritt = schritt;
          uhr = countdown(ctx, $('#nachher .auto-zeile'), gut ? AUTO.richtig : AUTO.falsch, () => weiter(meinSchritt));
          const w = $('[data-q="weiter"]');
          w.focus({ preventScroll: true });
          const r = w.getBoundingClientRect();
          if (r.bottom > window.innerHeight - 70) window.scrollBy({ top: r.bottom - window.innerHeight + 90, behavior: ruhig() ? 'auto' : 'smooth' });
        };
        const weiter = (s) => {
          if (zustand !== 'antwort' || s !== schritt) return;
          zustand = 'weg';
          if (uhr) uhr.halt();
          i++;
          if (i >= runde.length) ende(); else { frage(); window.scrollTo(0, 0); }
        };
        // Antippen der Frage, Antworten oder Erklärung hält den Countdown an (nicht direkt nach dem Antworten: Doppeltipp).
        const anhalten = () => {
          if (zustand !== 'antwort' || !uhr || performance.now() < bereitAb) return;
          if (uhr.halt()) $('[data-q="weiter"]').focus({ preventScroll: true });
        };
        const ende = () => {
          zustand = 'ende';
          const st = punkte >= 9 ? 3 : punkte >= 7 ? 2 : punkte >= 5 ? 1 : 0;
          sp.quiz = sp.quiz || {};
          const neu = st > (sp.quiz[stufe] || 0);
          if (neu) sp.quiz[stufe] = st;
          speichern();
          const lob = punkte === runde.length ? 'Perfekt – ave!' : punkte >= 7 ? 'Stark!' : punkte >= 5 ? 'Gut gemacht!' : 'Weiter üben!';
          box.innerHTML = `<div class="rein"><section class="karte ergebnis">${sterneHtml(st, true)}<h2>${lob}</h2>
              <p class="punktzahl">${punkte} von ${runde.length} richtig</p>
              <p class="leise">${neu ? 'Neuer Bestwert in dieser Stufe!' : `Bestwert: ${sp.quiz[stufe] || 0} von 3 Sternen`}</p>
              <div class="knopf-reihe">
                <button type="button" class="knopf" data-aktion="neu">${ic('drehen')}Nochmal</button>
                ${stufe < 3 ? `<a class="knopf zweit" href="#/quiz/${stufe + 1}" data-ersetzen>Nächste Stufe ${ic('pfeil')}</a>` : ''}
                <a class="knopf leise-knopf" href="#/lernen">Übersicht</a>
              </div></section>
            ${fehler.length ? `<section class="abschnitt"><h2>${ic('lorbeer')}Das solltest du dir merken</h2><div class="fehler-liste">${fehler.map((f) => `<div class="karte"><b>${esc(f.frage)}</b><span>${esc(f.antworten[f.richtig])}</span><p class="leise klein-text" style="margin:4px 0 0">${esc(f.erklaerung || '')}</p></div>`).join('')}</div></section>` : ''}</div>`;
          window.scrollTo(0, 0);
        };
        box.addEventListener('pointerdown', (ev) => { if (!ev.target.closest('.knopf-reihe')) anhalten(); });
        box.addEventListener('click', (ev) => {
          const a = ev.target.closest('.antwort');
          if (a) { if (!a.disabled) antwort(+a.dataset.k); return; }
          if (ev.target.closest('[data-q="weiter"]')) weiter(schritt);
        });
        if (runde.length) frage(); else box.innerHTML = '<p class="leer">Keine Fragen vorhanden.</p>';
      },
    };
  }

