const {open,sleep,chromium,openMk}=require('./lib.cjs');
(async()=>{const b=await chromium.launch();
for(const wer of ['alt','neu'])for(const [w,h] of [[667,375],[844,390],[926,428],[375,667],[428,926]]){const {ctx,p,errs}=await open(b,wer,w,h);await openMk(p);
const r=await p.evaluate(()=>{const hd=document.querySelector('#synthSheet .mkqh');if(!hd)return null;const o=[];for(const e of hd.querySelectorAll(':scope > *, .sh-tabs .tab')){const q=e.getBoundingClientRect();if(q.width>0)o.push((e.dataset.tab||e.className.split(' ')[0]||e.tagName)+':'+Math.round(q.left)+'-'+Math.round(q.right));}return{w:hd.getBoundingClientRect().width,nar:hd.classList.contains('nar'),o};});
console.log(wer,w,h,JSON.stringify(r));await ctx.close();}
await b.close();})();
