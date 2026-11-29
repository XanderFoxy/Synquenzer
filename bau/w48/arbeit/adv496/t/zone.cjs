const {open,sleep,chromium}=require('./blib.cjs');
(async()=>{const b=await chromium.launch();
for(const wer of ['neu','v495']){for(const [w,h] of [[428,926],[926,428]]){
const {p,errs}=await open(b,wer,w,h);
await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();});
for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>{const x=MKUI.panelInfo();return !!x&&!!x.elements.find(e=>e.id==='edit'&&e.px);}))break;}
await sleep(600);
const r=await p.evaluate(()=>{const I=MKUI.panelInfo();const act=I.elements.filter(e=>e.zone&&['k','b','bl','s','lcd'].includes(e.art));act.sort((a,b)=>Math.min(a.zone.w,a.zone.h)-Math.min(b.zone.w,b.zone.h));return act.slice(0,4).map(e=>e.id+':'+e.art+' '+e.zone.w.toFixed(1)+'x'+e.zone.h.toFixed(1)+(e.px?' px '+e.px.w.toFixed(0)+'x'+e.px.h.toFixed(0):''));});
console.log(wer,w+'x'+h,JSON.stringify(r),'Fehler',errs.length);await p.context().close();}}
await b.close();})();
