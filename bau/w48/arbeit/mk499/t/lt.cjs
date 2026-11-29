const {open,sleep,chromium}=require('./lib.cjs');const path=require('path');const W=f=>path.join(__dirname,'wav',f);
(async()=>{const b=await chromium.launch();const {p}=await open(b,'neu',428,926);
await p.evaluate(()=>SYNQUENZER.mkRec().open({tab:'dat'}));await sleep(800);
await p.evaluate(()=>{window.__g=[];let t=performance.now();const tick=()=>{const n=performance.now();if(n-t>45)__g.push([Math.round(n-t),MKREC.Q.progT,MKREC.Q.ana]);t=n;setTimeout(tick,5);};tick();});
const fc=async(sel,files)=>{const [c]=await Promise.all([p.waitForEvent('filechooser'),p.click(sel)]);await c.setFiles(files);};
for(const f of ['ref-saege.aif','sw-09-16.wav','sw-01.wav']){await fc('#mkRec .mkr-files',[W(f)]);await sleep(300);await p.waitForFunction(()=>!MKREC.Q.busy,null,{timeout:60000});await sleep(500);
console.log(f,JSON.stringify(await p.evaluate(()=>{const g=__g;window.__g=[];return g;})));}
await b.close();})();
