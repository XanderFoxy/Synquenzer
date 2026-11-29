const {open,sleep,chromium}=require('./blib.cjs');const fs=require('fs');
(async()=>{const b=await chromium.launch();const {ctx,p}=await open(b,'www',428,926);
 const r=await p.evaluate(()=>{const out={};out.has=typeof wkFlat;try{const s=factorySound(INIT_IDS.analog);out.flat=wkFlat(s.p,s);out.mods=typeof wkModsOf==='function'?wkModsOf(s.p):null;out.mk=factorySound(INIT_IDS.mk).p.mk;out.mkFlat=wkFlat(factorySound(INIT_IDS.mk).p,factorySound(INIT_IDS.mk));}catch(e){out.err=e.message;}return out;});
 fs.writeFileSync('flat.json',JSON.stringify(r));console.log(r.has,r.err,Object.keys(r.flat||{}).length,JSON.stringify(r.flat).slice(0,300));await b.close();})();
