const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch();const {ctx,p,errs}=await open(b,'MK11-MK13-TeilFG',926,428);
const r=await p.evaluate(async()=>{ensureAudio();await new Promise(r=>setTimeout(r,1500));const x=await SYNQUENZER.perfProbe(['kern','f2','v8']);return x;});
console.log(JSON.stringify(r,null,0).slice(0,2500));console.log('ls',await p.evaluate(()=>localStorage.getItem('sq-mk8cap')));console.log(errs);await b.close();})();
