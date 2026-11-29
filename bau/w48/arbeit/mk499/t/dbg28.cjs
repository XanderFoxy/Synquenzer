const {open,sleep,chromium}=require('./lib.cjs');const fs=require('fs');
(async()=>{const b=await chromium.launch();const {p}=await open(b,'neu',428,926);
const src=fs.readFileSync('ana.cjs','utf8');const g=src.slice(src.indexOf('await p.evaluate(()=>{\nwindow.__gen'),src.indexOf('const t0=Date.now();'));
await p.evaluate(()=>{window.__api=SYNQUENZER.mkRec();});
await eval('(async()=>{'+g+'})()');
const r=await p.evaluate(async()=>{await __api.put(2,__gen('saw'),48000);const x=__gen('wave',28);const o=await __api.analyse(30,x,48000);const t=o.res.tones[6];const hh=MKTAB.harm(28,MKTAB.OCTF[6]),gg=MKTAB.norm(28,MKTAB.OCTF[6]);
return{r:o.res.r,ft:t.ft,c:t.c,K:t.A.length-1,own:Array.from(t.A).slice(1).map(v=>+(20*Math.log10(v)).toFixed(1)),truth:Array.from(hh.A).slice(1,t.A.length).map(v=>+(20*Math.log10(v*gg*.35)).toFixed(1)),why:o.why};});
console.log(JSON.stringify(r));await b.close();})();
