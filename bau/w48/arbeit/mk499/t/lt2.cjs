const {open,sleep,chromium}=require('./lib.cjs');const path=require('path');const W=f=>path.join(__dirname,'wav',f);
(async()=>{const b=await chromium.launch();const {p,cdp}=await open(b,'neu',428,926);
await p.evaluate(()=>SYNQUENZER.mkRec().open({tab:'dat'}));await sleep(800);
await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:200});
await p.evaluate(()=>{window.__lt=[];new PerformanceObserver(l=>{for(const e of l.getEntries())__lt.push([Math.round(e.startTime),Math.round(e.duration)]);}).observe({entryTypes:['longtask']});});
await cdp.send('Profiler.start');
const fc=async(sel,files)=>{const [c]=await Promise.all([p.waitForEvent('filechooser'),p.click(sel)]);await c.setFiles(files);};
await fc('#mkRec .mkr-files',[W('ref-saege.aif')]);await sleep(300);await p.waitForFunction(()=>!MKREC.Q.busy,null,{timeout:60000});await sleep(800);
const {profile}=await cdp.send('Profiler.stop');
const lt=await p.evaluate(()=>__lt);console.log('longtasks',JSON.stringify(lt));
// self time by function
const self={};const byId={};for(const n of profile.nodes)byId[n.id]=n;const dt=profile.timeDeltas;let i=0;
for(const s of profile.samples){const n=byId[s];const k=n.callFrame.functionName+' '+n.callFrame.lineNumber;self[k]=(self[k]||0)+(dt[i++]||0);}
console.log(Object.entries(self).sort((a,b)=>b[1]-a[1]).slice(0,15).map(([k,v])=>k+' '+(v/1000).toFixed(1)+'ms').join('\n'));
await b.close();})();
