const {open,sleep,chromium,openMk}=require('./lib.cjs');
(async()=>{const b=await chromium.launch();
for(const [w,h] of [[428,926],[926,428]]){const {ctx,p,errs}=await open(b,process.argv[2]||'alt',w,h);await openMk(p);
await p.evaluate(()=>{const b=[...document.querySelectorAll('#synthSheet .sh-tabs .tab')].find(x=>x.dataset.tab==='spiel');b.click();});await sleep(800);
await p.screenshot({path:'../look1-'+w+'x'+h+'.png'});
const kb=await p.evaluate(()=>{const e=EL.kbArea;const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(Math.round);});
const wh=await p.evaluate(()=>{const e=document.getElementById('mkWh');if(!e)return null;const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(Math.round);});
console.log(w,h,'kb',kb,'wh',wh,errs);await ctx.close();}
await b.close();})();
