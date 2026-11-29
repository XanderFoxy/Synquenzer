const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch();for(const w of['basis','neu']){const {p,errs}=await open(b,w,428,926);
const r=await p.evaluate(()=>{const x=SYNQUENZER.lkt();return{n:x.n,M:x.M.length,miss:x.miss,wk:lkWkCheck()};});
console.log(w,JSON.stringify(r).slice(0,600),errs.length);}await b.close();})();
