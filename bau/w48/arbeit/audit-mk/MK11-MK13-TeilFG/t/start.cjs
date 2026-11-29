const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const res={};
for(let k=0;k<6;k++)for(const wer of ['v494','.']){
 const ctx=await b.newContext({viewport:{width:428,height:926},hasTouch:true});const p=await ctx.newPage();
 const t0=Date.now();await p.goto('http://127.0.0.1:9861/MK11-MK13-TeilFG/'+(wer==='.'?'':wer+'/')+'index.html');
 await p.waitForFunction(()=>window.SYNQUENZER&&typeof S!=='undefined'&&S.tracks,null,{timeout:90000,polling:10});
 const t=Date.now()-t0;const nav=await p.evaluate(()=>{const n=performance.getEntriesByType('navigation')[0];return Math.round(n.domContentLoadedEventEnd);});
 if(k>0)(res[wer]=res[wer]||[]).push([t,nav]);await ctx.close();}
for(const w in res){const a=res[w].map(x=>x[0]).sort((x,y)=>x-y),d=res[w].map(x=>x[1]).sort((x,y)=>x-y);console.log(w==='.'?'4.96.1':'4.94.0','bereit median',a[2],'ms',JSON.stringify(a),'DCL median',d[2]);}
await b.close();})();
