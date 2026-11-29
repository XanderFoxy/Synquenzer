const {open,sleep,chromium,openMk}=require('./lib.cjs');
(async()=>{const b=await chromium.launch();
for(const wer of ['alt','neu'])for(const [w,h] of [[428,926],[926,428]])for(const v of ['kompakt','gross']){const {ctx,p,errs}=await open(b,wer,w,h);const ti=await openMk(p);
await p.evaluate(([v])=>{try{localStorage.setItem('sq.kmp1.view',v);}catch(e){}KMP1.v=null;const i=R.selT;loadPreset(i,MKK.rec(1,3).id);ED.tab='geraet';safeRebuild(buildSynthEd);},[v]);await sleep(1200);
const r=await p.evaluate(()=>[...document.querySelectorAll('#synthSheet .sh-tabs .tab, #synthSheet .kmp1sg, #synthSheet .mknav')].map(e=>{const q=e.getBoundingClientRect();return (e.dataset.tab||e.className.split(' ')[0])+':'+Math.round(q.left)+'-'+Math.round(q.right)+(e.scrollWidth>e.clientWidth+.5?'!':'')+(q.right>window.innerWidth+.5?'!!RAUS':'')+(getComputedStyle(e).display==='none'?'(aus)':'');}));
await p.screenshot({path:'../kmp-'+wer+'-'+w+'x'+h+'-'+v+'.png'});
console.log(wer,w,h,v,r.join(' '),errs.length);await ctx.close();}
await b.close();})();
