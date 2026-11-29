
  /* ================= Chartgeschichte kurz erklärt ================= */
  function zeigeGeschichte() {
    H.setzeLook(0);
    laden('Chartgeschichte', '#/');
    H.json('daten/geschichte.json').then(function (G) {
      if (H.basis() !== '/charts') return;
      var h = '<section class="wrap jb-hero"><h2 class="kopf-schrift">Chartgeschichte kurz erklärt</h2><p>Seit wann es die Hitparade gibt, wer zählt – und warum es eine Nummer eins der Woche gibt, aber keine des Tages.</p></section>' +
        '<div class="wrap"><div class="g-fakten">' +
        '<div class="g-fakt"><b class="kopf-schrift">1954</b><span>Im März erscheint die erste bundesweite Hitliste.</span></div>' +
        '<div class="g-fakt"><b class="kopf-schrift">1971</b><span>Ab 4. Januar gibt es jede Woche eine neue Liste.</span></div>' +
        '<div class="g-fakt"><b class="kopf-schrift">100</b><span>Plätze hat die Single-Liste seit August 1989.</span></div></div>' +
        '<h3 class="jb-titel">' + icon('kalender') + 'Seit wann?</h3>' +
        '<p>Die erste bundesweite deutsche Hitliste gilt für März 1954. Sie zählte, wie oft Platten in Musikboxen in Gaststätten liefen – Radio-Hitparaden und Verkaufszahlen spielten damals noch keine Rolle. Erste Nummer eins: „Wir, wir, wir haben ein Klavier“.</p>' +
        '<h3 class="jb-titel">' + icon('person') + 'Wer zählt?</h3><ol class="g-weg">' +
        '<li><b>1954 – Musikboxen</b><span>Die Fachzeitschrift „Der Automatenmarkt“ wertet die Einsätze in Musikboxen aus.</span></li>' +
        '<li><b>1959 – „Musikmarkt“</b><span>Die neue Zeitschrift übernimmt; gezählt werden Musikboxen, Platten- und Notenverkauf, Radio und Live-Kapellen. Ab 1965 nur noch Plattenverkäufe.</span></li>' +
        '<li><b>1977 – Media Control</b><span>Ab der Liste vom 29. August 1977 ermittelt die Firma Media Control die Charts im Auftrag des Verbands der Plattenfirmen (heute Bundesverband Musikindustrie).</span></li>' +
        '<li><b>2003 bis heute – mit der GfK</b><span>2003 steigt die Gesellschaft für Konsumforschung ein, 2013 übernimmt sie ganz; seit 2014 heißt die Firma GfK Entertainment.</span></li>' +
        '<li><b>2014 – Streams zählen mit</b><span>Ab 3. Januar 2014 fließen bezahlte Streams in die Single-Charts ein.</span></li></ol>' +
        '<h3 class="jb-titel">' + icon('zufall') + 'Wöchentlich – nicht täglich</h3>' +
        '<p>Gezählt wird immer über einen ganzen Zeitraum. Deshalb gibt es keine offizielle Nummer eins eines einzelnen Tages: Für jeden Tag gilt die Liste der Woche, in die er fällt. Vor 1971 war der Zeitraum länger – bis 1964 ein Monat, 1965 bis 1970 ein halber Monat. Seit 2005 beginnt die Chartwoche am Freitag (vorher am Montag).</p>' +
        '<p class="hinweis-klein">Vorsicht bei Listen mit „Wochencharts seit 1956“: Vor 1971 gab es keine Wochenlisten – solche Werte sind aus den Monats- und Halbmonatslisten hochgerechnet.</p>' +
        '<h3 class="jb-titel">' + icon('platte') + 'Und in den USA und Großbritannien?</h3>' +
        '<p>In den USA gab es bis August 1958 mehrere gleichrangige Listen (Verkäufe im Handel, Radio-Einsätze, Musikboxen). Der Kalender zeigt für diese Zeit die Verkaufsliste, ab 4. August 1958 die „Hot 100“. Die erste britische Single-Liste erschien am 14. November 1952 im „New Musical Express“.</p>' +
        '<h3 class="jb-titel">' + icon('pruef') + 'Was dieses Archiv zeigt</h3><ul class="sb-liste">' +
        '<li>Nur die Nummer eins je Ausgabe – keine kompletten Wochenlisten, denn die gehören den Chart-Erstellern.</li>' +
        '<li>Ab 1977 führt ein Knopf zur offiziellen Wochenliste. Die Adresse folgt dem dort belegten Muster; die Seite war bei der Recherche nicht erreichbar und ist nicht live geprüft.</li>' +
        '<li>Grundlage sind die Nummer-eins-Listen der deutschen und englischen Wikipedia, Woche für Woche miteinander abgeglichen. Wo sie sich widersprechen, steht ein Hinweis.</li></ul>' +
        '<h3 class="jb-titel">' + icon('buch') + 'Zeitleiste</h3><ol class="g-zeit">' + G.g.map(function (g) {
          return '<li><b>' + (g[0] || '–') + '</b><span>' + esc(g[1]) + (sicher(g[2]) ? ' ' + aussen(g[2], 'Quelle', 'quelle-link') : '') + '</span></li>';
        }).join('') + '</ol>' +
        '<div class="kal-mehr"><a class="voll-knopf" href="#/kalender">' + icon('kalender') + 'Nummer eins an deinem Tag</a><a class="zweit-knopf" href="#/jahrbuch">' + icon('buch') + 'Jahrbuch</a></div></div>';
      main.innerHTML = seite('Chartgeschichte', '#/', h);
    }).catch(function () { fehler('Chartgeschichte', '#/', 'Die Chartgeschichte ist'); });
  }
