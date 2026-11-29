const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch();const {ctx,p}=await open(b,'www',428,926);console.log((await p.evaluate(()=>Object.keys(SYNQUENZER).filter(k=>/render|wav|offline|probe|play|scope|lufs|level/i.test(k)))).join(' '));await b.close();})();
