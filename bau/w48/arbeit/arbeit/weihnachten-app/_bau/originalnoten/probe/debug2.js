const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 926, height: 428 } });
  await p.goto('http://localhost:8951/_bau/originalnoten/probe/osmd.html?f=stille-nacht-standard&z=0.9&dp=compact');
  await p.waitForFunction(() => window.FERTIG || window.FEHLER);
  const r = await p.evaluate(() => {
    var c = osmd.cursor, out = [];
    c.reset();
    for (var i = 0; i < 6; i++) {
      var g = c.GNotesUnderCursor();
      out.push(g.map(function (gn) { var n = gn.sourceNote, st = n.ParentStaff; return [n.isRest(), st && st.Id, st && st.idInMusicSheet, st && st.ParentInstrument ? st.ParentInstrument.Staves.indexOf(st) : 'x', !!(gn.getSVGGElement && gn.getSVGGElement()), n.halfTone]; }));
      c.next();
    }
    return out;
  });
  console.log(JSON.stringify(r));
  await b.close();
})();
