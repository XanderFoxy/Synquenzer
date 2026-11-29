# Erweitert bau-werkzeug/pruefe.js um Bim Bam Bino (Listen-Filter Tele 5 / Kabel 1, Listensuche, Serienfilter, Erinnerungs-Link).
# Aufruf: python3 -I patch_pruefe.py <fanseiten-ordner>
import sys, os
p = os.path.join(sys.argv[1], 'bau-werkzeug', 'pruefe.js')
s = open(p).read()
if 'bimbambino' in s:
    print('schon gepatcht'); sys.exit(0)

def rep(a, b):
    global s
    assert s.count(a) == 1, a[:60]
    s = s.replace(a, b)

rep("""['garfield', 'alf', 'achtziger'];""", """['garfield', 'alf', 'achtziger', 'bimbambino'];""")
rep("""const SUCHE = { garfield: 'Lasagne', alf: 'Tommi Piper', achtziger: 'Knight Rider' };""",
    """const SUCHE = { garfield: 'Lasagne', alf: 'Tommi Piper', achtziger: 'Knight Rider', bimbambino: 'Bobobobs' };""")
rep("""th === 'achtziger' ? '#/b/serien' : th === 'alf' ? '#/b/besetzung' : '#/b/figuren'""",
    """th === 'achtziger' || th === 'bimbambino' ? '#/b/serien' : th === 'alf' ? '#/b/besetzung' : '#/b/figuren'""")
rep("""      const links = await page.evaluate(() => Array.from(document.querySelectorAll('a[href]'))""",
"""      if (th === 'bimbambino') {
        // Alle Serien: Filter Tele 5 / Kabel 1 und Suche in der Liste
        await page.evaluate(() => { location.hash = '#/b/alle'; });
        await page.waitForSelector('[data-liste] .liste li');
        const zahl = async () => page.$$eval('[data-liste] .liste li:not([hidden])', x => x.length);
        const alle = await zahl();
        await page.click('[data-act="lf"][data-w="tele5"]');
        const t5 = await zahl(), t5soll = await page.$eval('[data-act="lf"][data-w="tele5"] i', e => +e.textContent);
        await page.click('[data-act="lf"][data-w="kabel1"]');
        const k1 = await zahl(), k1soll = await page.$eval('[data-act="lf"][data-w="kabel1"] i', e => +e.textContent);
        if (t5 !== t5soll || k1 !== k1soll || !t5 || !k1 || t5 >= alle) f(`bimbambino ${name}: Filter Tele 5 ${t5}/${t5soll}, Kabel 1 ${k1}/${k1soll}, alle ${alle}`);
        await page.click('[data-act="lf"][data-w=""]');
        await page.fill('[data-act="lsuche"]', 'bobobobs');
        const bo = await zahl();
        if (bo < 1) f(`bimbambino ${name}: Listensuche findet Bobobobs nicht`);
        await page.fill('[data-act="lsuche"]', 'xyzxyz');
        const leer = await page.$eval('[data-lleer]', e => !e.hidden);
        if (!leer) f(`bimbambino ${name}: Leer-Hinweis der Liste fehlt`);
        await page.fill('[data-act="lsuche"]', '');
        if (name === 'hoch') {
          console.log(`bimbambino: alle=${alle}, tele5=${t5}, kabel1=${k1}, bobobobs=${bo}`);
          await page.click('[data-act="lf"][data-w="kabel1"]'); await page.waitForTimeout(300);
          await page.screenshot({ path: `${BILD}/${th}-${name}-alle-kabel1.png` });
        }
        // Serienkarten-Filter
        await page.evaluate(() => { location.hash = '#/b/serien'; });
        await page.waitForSelector('.raster .karte');
        const sf = await page.$$('.block .filter [data-act="filter"]');
        if (sf.length < 3) f(`bimbambino ${name}: Serien-Filter fehlt`);
        else {
          await sf[1].click();
          const n1 = await page.$$eval('.raster .karte:not([hidden])', x => x.length);
          const s1 = await sf[1].$eval('i', e => +e.textContent);
          if (n1 !== s1) f(`bimbambino ${name}: Serienfilter ${n1} statt ${s1}`);
          await sf[0].click();
        }
        await page.click('#a-bobobobs .mehr-knopf');
        if (name === 'hoch') { await page.$eval('#a-bobobobs', e => e.scrollIntoView()); await page.waitForTimeout(300); await page.screenshot({ path: `${BILD}/${th}-${name}-bobobobs.png` }); }
        // Erinnerungshilfe -> Serienkarte
        await page.evaluate(() => { location.hash = '#/b/weisstdu'; });
        await page.waitForSelector('.motiv svg');
        await page.click('.raster .karte .links a[href="#/b/serien/bobobobs"]');
        await page.waitForSelector('#a-bobobobs.markiert', { timeout: 5000 }).catch(() => f(`bimbambino ${name}: Link Erinnerung -> Bobobobs springt nicht`));
      }
      const links = await page.evaluate(() => Array.from(document.querySelectorAll('a[href]'))""")
open(p, 'w').write(s)
print('pruefe.js gepatcht')
