const {open,sleep,chromium}=require('./blib.cjs');const fs=require('fs');
(async()=>{const b=await chromium.launch();const {p,errs}=await open(b,'neu',428,926);
await p.evaluate(()=>{try{ensureAudio();}catch(e){}});
const r=await p.evaluate(async()=>{const x=await SYNQUENZER.perfProbe(['kern','f2']);return x;});
const txt=await p.evaluate(()=>{mkLoad();MKUI.probeSheet();const t=document.querySelector('.pop')?document.querySelector('.pop').textContent:'';return t;});
fs.writeFileSync('probe.json',JSON.stringify({r,txt,errs},null,1));
console.log(JSON.stringify(r.cases.map(c=>({fall:c.fall,load_med:c.load_med,load_max:c.load_max,frames_ok:c.frames_ok,quantum_max_ms:c.quantum_max_ms}))));
console.log('Blatt:',/Filter 2\/Drive/.test(txt),'Fehler',errs.length,errs.slice(0,3));await b.close();})();
