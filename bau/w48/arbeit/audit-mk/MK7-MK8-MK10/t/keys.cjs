const {open,launch,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const {p,errs}=await open(b,428,926);
const r=await p.evaluate(()=>{const k=Object.keys(window.SYNQUENZER);return {n:k.length,mk:k.filter(x=>/mk|voc|eng|sound|preset|lib|track|probe|undo|panel|prog|bank/i.test(x))};});
console.log(JSON.stringify(r));console.log(errs.slice(0,5));await b.close();})();
