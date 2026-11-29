const {launch,open,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const [w,h]=[926,428];const {ctx,p,errs,T}=await open(b,w,h);await T.tap(w/2,h/3);
const i=await p.evaluate(async()=>{try{await AU.ctx.resume();}catch(e){}const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();return i;});
for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>{const x=window.MKUI&&MKUI.panelInfo&&MKUI.panelInfo();return !!x&&!!x.elements;}))break;}await sleep(800);
const el=async id=>p.evaluate(id=>{const e=MKUI.panelInfo().elements.find(x=>x.id===id);return e;},id);
const g=path=>p.evaluate(([i,path])=>SQMK.mkPathGet(SYNQUENZER.mkGet(i),path),[i,path]);
let e=await el('seq.on');console.log('seq.on el',JSON.stringify(e));
console.log('vor',await g('t.0.seq.on'));await T.tap(e.px.x+e.px.w/2,e.px.y+e.px.h/2);await sleep(300);console.log('nach 1 Tipp',await g('t.0.seq.on'),(await p.evaluate(()=>MKUI.panelInfo().lcd)).join('/'));
await T.tap(e.px.x+e.px.w/2,e.px.y+e.px.h/2);await sleep(300);console.log('nach 2 Tipp',await g('t.0.seq.on'),(await p.evaluate(()=>MKUI.panelInfo().lcd)).join('/'));
e=await el('arp.led');console.log('arp.led',JSON.stringify(e));
// REC-Debug
await p.evaluate(i=>{SYNQUENZER.mkSet(i,'t.0.seq.last',8);SYNQUENZER.mkSet(i,'t.0.seq.res',3);SYNQUENZER.mkSet(i,'t.0.seq.type',1);SYNQUENZER.mkSet(i,'t.0.seq.run',0);},i);
console.log('typ/lauf vor',await g('t.0.seq.type'),await g('t.0.seq.run'));
await p.evaluate(()=>SYNQUENZER.keyOn(60,.8,'k60'));await sleep(250);
e=await el('seq.rec');await T.tap(e.px.x+e.px.w/2,e.px.y+e.px.h/2);await sleep(200);console.log('rec',JSON.stringify(await p.evaluate(()=>MKUI.panelInfo().rec)));
const fc=await el('f.cut');const x=fc.px.x+fc.px.w/2,y=fc.px.y+fc.px.h/2;const tr=[];
await T.down(x,y);for(let k=1;k<=60;k++){await T.move(x,y+k*1.5);await sleep(20);if(k%6===0)tr.push(await p.evaluate(i=>{const E=AU.synth[i];const s=SYNQUENZER.mkScope(i);return {cut:SQMK.mkPathGet(SYNQUENZER.mkGet(i),'t.0.f.cut'),rec:JSON.stringify(MKUI.panelInfo().rec),seq:s&&s.seq?JSON.stringify(s.seq[0].rec)+' st'+s.seq[0].step:null};},i));}
await T.up();await sleep(600);
console.log(tr.map(x=>JSON.stringify(x)).join('\n'));
await p.evaluate(()=>SYNQUENZER.keyOff(60,'k60'));await sleep(300);
const m=await p.evaluate(i=>SYNQUENZER.mkGet(i).t[0],i);console.log('ende',m.seq.q[0].k,m.seq.q[0].v.join(','),'typ',m.seq.type,'lauf',m.seq.run,'cut',m.f.cut,(await p.evaluate(()=>MKUI.panelInfo().lcd)).join('/'));
console.log('errs',errs);await ctx.close();await b.close();})();
