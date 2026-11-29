const {open,sleep,chromium,openMk}=require('./lib.cjs');
(async()=>{const b=await chromium.launch();
const sizes=process.argv[3]?[process.argv[3].split('x').map(Number)]:[[428,926],[926,428],[760,1000]];
for(const [w,h] of sizes){const {ctx,p,errs}=await open(b,'neu',w,h,{dsf:+(process.argv[2]||1)});await openMk(p);
await p.evaluate(()=>{const b=[...document.querySelectorAll('#synthSheet .sh-tabs .tab')].find(x=>x.dataset.tab==='orig');b.click();});await sleep(900);
await p.screenshot({path:'../look2-'+w+'x'+h+'.png'});
const info=await p.evaluate(()=>{const I=MKUI.panelInfo();return I?{fmt:I.fmt,half:I.half,sel:I.sel,mode:I.orig&&I.orig.mode,s:I.orig&&I.orig.s,body:I.orig&&I.orig.body,over:I.orig?I.orig.labels.filter(l=>l.sw>l.cw+0.5):null}:null;});
const tabs=await p.evaluate(()=>[...document.querySelectorAll('#synthSheet .sh-tabs .tab')].map(b=>b.textContent+':'+Math.round(b.getBoundingClientRect().width)+(b.scrollWidth>b.clientWidth?'!UEBER':'')));
console.log(w,h,JSON.stringify(info),tabs.join(' '),errs);await ctx.close();}
await b.close();})();
