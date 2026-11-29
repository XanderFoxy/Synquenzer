const {open,sleep,chromium,openMk}=require('./lib.cjs');
(async()=>{const b=await chromium.launch();
for(const [w,h] of [[428,926],[926,428],[760,1000]]){const {ctx,p,errs}=await open(b,process.argv[2]||'alt',w,h);await openMk(p);
await p.screenshot({path:'../look0-'+w+'x'+h+'.png'});
const tabs=await p.evaluate(()=>[...document.querySelectorAll('#synthSheet .sh-tabs .tab, #synthSheet .sh-tabs button')].map(b=>{const r=b.getBoundingClientRect();return b.textContent+' '+Math.round(r.left)+','+Math.round(r.top)+' '+Math.round(r.width)+'x'+Math.round(r.height);}));
const pg=await p.evaluate(()=>{const e=document.querySelector('#synthSheet .pg');if(!e)return null;const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(Math.round);});
const kb=await p.evaluate(()=>{const e=EL.kbArea;const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(Math.round);});
console.log(w,h,JSON.stringify(tabs),'pg',pg,'kb',kb,errs);await ctx.close();}
await b.close();})();
