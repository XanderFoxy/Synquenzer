const {open,sleep,chromium,openMk}=require('./lib.cjs');
(async()=>{const b=await chromium.launch();const [w,h]=(process.argv[2]||'926x428').split('x').map(Number);
const {ctx,p,errs}=await open(b,'neu',w,h,{dsf:2});await openMk(p);
await p.evaluate(()=>{const b=[...document.querySelectorAll('#synthSheet .sh-tabs .tab')].find(x=>x.dataset.tab==='orig');b.click();});await sleep(900);
if(process.argv[3])await p.evaluate(s=>{eval(s);},process.argv[3]);await sleep(500);
const r=await p.evaluate(()=>{const e=document.querySelector('.mko');const q=e.getBoundingClientRect();return{x:q.left-4,y:q.top-4,width:q.width+8,height:q.height+8};});
await p.screenshot({path:'../crop-'+w+'x'+h+(process.argv[4]||'')+'.png',clip:r});console.log(errs);await ctx.close();await b.close();})();
