const {open,sleep,chromium}=require('./lib.cjs');
(async()=>{const b=await chromium.launch();const R={alt:[],neu:[],rec:[]};for(let k=0;k<5;k++)for(const w of['alt','neu']){const {ctx,p}=await open(b,w,926,428,{wait:600});
const r=await p.evaluate(()=>{mkLoad();const a=SYNQUENZER.mkInfo().blockMs;let rc=null;if(typeof mkRecLoad==='function'){mkRecLoad();rc=MKRL.ms;}return[a,rc];});R[w].push(r[0]);if(r[1]!=null)R.rec.push(r[1]);await ctx.close();}
const med=a=>a.slice().sort((x,y)=>x-y)[a.length>>1].toFixed(1);console.log('MS-2000-Block laden (Median 5): 4.98 '+med(R.alt)+' ms · 4.99 '+med(R.neu)+' ms · Wellen-Seite laden '+med(R.rec)+' ms');await b.close();})();
