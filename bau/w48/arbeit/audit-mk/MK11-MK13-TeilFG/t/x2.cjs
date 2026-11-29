const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch();
for(const [w,h] of [[926,428],[844,390],[844,1180],[428,926]]){const {ctx,p,errs}=await open(b,'MK11-MK13-TeilFG',w,h);
const r=await p.evaluate(async()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();
 for(let k=0;k<40;k++){await new Promise(r=>setTimeout(r,250));const x=MKUI.panelInfo();if(x&&x.elements.find(e=>e.id==='edit'&&e.px))break;}
 SYNQUENZER.mkSet(i,'vmax',8);await new Promise(r=>setTimeout(r,600));
 const e=ED.mkvb;if(!e)return 'kein mkvb';const chain=[];let n=e;while(n&&n!==document.body){const cs=getComputedStyle(n),r=n.getBoundingClientRect();chain.push((n.id||n.className||n.tagName).toString().slice(0,30)+' d='+cs.display+' v='+cs.visibility+' w='+r.width.toFixed(0)+' h='+r.height.toFixed(0)+' x='+r.x.toFixed(0)+' y='+r.y.toFixed(0));n=n.parentElement;}
 return {txt:e.textContent,hidden:e.hidden,chain:chain.slice(0,6),vbTxt:mkVbTxt(i)};});
console.log(w+'x'+h,JSON.stringify(r,null,1));await p.screenshot({path:'kopf-'+w+'x'+h+'.png'});await ctx.close();}
await b.close();})();
