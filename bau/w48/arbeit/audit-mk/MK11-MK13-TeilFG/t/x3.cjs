const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch();
for(const [w,h] of [[428,926],[926,428],[375,667],[320,568],[844,390],[667,375],[844,1180]]){const {ctx,p,errs}=await open(b,'MK11-MK13-TeilFG',w,h);
const r=await p.evaluate(async()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();
 for(let k=0;k<40;k++){await new Promise(r=>setTimeout(r,250));const x=MKUI.panelInfo();if(x&&x.elements.find(e=>e.id==='edit'&&e.px))break;}
 await new Promise(r=>setTimeout(r,600));const I=MKUI.panelInfo();
 const ids=['edit','exit','pg.m','pg.p','cur.l','cur.r','no','yes','lcd'];
 return {ans:I.ansicht,h:I.haelfte,z:ids.map(id=>{const e=I.elements.find(x=>x.id===id);return id+':'+(e&&e.zone?e.zone.w.toFixed(0)+'x'+e.zone.h.toFixed(0):(e&&e.px?'px '+e.px.w.toFixed(0)+'x'+e.px.h.toFixed(0):'-'));}).join(' ')};});
console.log(w+'x'+h,r.ans,r.h||'',r.z);await ctx.close();}
await b.close();})();
