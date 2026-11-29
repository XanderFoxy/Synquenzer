const {launch,open,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const [w,h]=[926,428];const {ctx,p,errs,T}=await open(b,w,h);await T.tap(w/2,h/3);
const i=await p.evaluate(async()=>{try{await AU.ctx.resume();}catch(e){}const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();return i;});
for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>{const x=window.MKUI&&MKUI.panelInfo&&MKUI.panelInfo();return !!x&&!!x.elements;}))break;}await sleep(800);
const st=()=>p.evaluate(i=>{const s=sndOf(i).p.mk.t[0].seq;const A=SYNQUENZER.mkGet(i).t[0].seq;let c=null;try{c=R.v6aCur&&R.v6aCur[i]?JSON.stringify(v6aCurSt(i)).slice(0,200):null;}catch(e){c='err '+e.message;}
return {snd:[s.on,s.type,s.run],api:[A.on,A.type,A.run],cur:c,anchor:typeof UI.ab,slot:R.slot[i],sel:S.tracks[i].sel,mode:typeof v6aMode==='function'?v6aMode(i):null};},i);
console.log('start',JSON.stringify(await st()));
await p.evaluate(i=>{SYNQUENZER.mkSet(i,'t.0.seq.type',1);},i);console.log('nach mkSet type 1',JSON.stringify(await st()));
await p.evaluate(i=>{SYNQUENZER.mkSet(i,'t.0.seq.on',1);},i);console.log('nach mkSet on 1',JSON.stringify(await st()));
const e=await p.evaluate(()=>MKUI.panelInfo().elements.find(x=>x.id==='seq.on'));await T.tap(e.px.x+e.px.w/2,e.px.y+e.px.h/2);await sleep(300);
console.log('nach Tipp seq.on',JSON.stringify(await st()),(await p.evaluate(()=>MKUI.panelInfo().lcd)).join('/'));
console.log('errs',errs);await ctx.close();await b.close();})();
