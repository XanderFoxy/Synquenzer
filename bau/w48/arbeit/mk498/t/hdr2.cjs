const {open,sleep,chromium,openMk}=require('./lib.cjs');
(async()=>{const b=await chromium.launch();
for(const wer of ['alt','neu'])for(const [w,h] of [[375,667],[428,926],[760,1000]]){const {ctx,p,errs}=await open(b,wer,w,h);await openMk(p);await sleep(300);
const r=await p.evaluate(()=>[...document.querySelectorAll('#synthSheet .sh-tabs .tab, #synthSheet .sh-tabs .mknav, #synthSheet .sh-tabs .mkar')].map(e=>{const q=e.getBoundingClientRect();return (e.dataset.tab||e.className.split(' ')[0])+':'+Math.round(q.left)+'-'+Math.round(q.right)+(e.scrollWidth>e.clientWidth+.5?'!':'')+(getComputedStyle(e).display==='none'?'(aus)':'');}));
console.log(wer,w,h,r.join(' '),errs.length);await ctx.close();}
await b.close();})();
