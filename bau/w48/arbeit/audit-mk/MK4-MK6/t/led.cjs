const {launch,open,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const [w,h]=[926,428];const {ctx,p,errs,T}=await open(b,w,h);await T.tap(w/2,h/3);
await p.evaluate(async()=>{try{await AU.ctx.resume();}catch(e){}const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();});
for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>{const x=window.MKUI&&MKUI.panelInfo&&MKUI.panelInfo();return !!x&&!!x.elements;}))break;}await sleep(800);
const e=await p.evaluate(()=>MKUI.panelInfo().elements.find(x=>x.id==='arp.on'));await T.tap(e.px.x+e.px.w/2,e.px.y+e.px.h/2);await sleep(300);
const r=await p.evaluate(async()=>{const L=[];const t0=performance.now();while(performance.now()-t0<2200){const x=MKUI.panelInfo().elements.find(x=>x.id==='arp.led');L.push([Math.round(performance.now()-t0),x.led]);await new Promise(r=>setTimeout(r,25));}
const ch=[];for(let k=1;k<L.length;k++)if(L[k][1]!==L[k-1][1])ch.push(L[k][0]+':'+L[k][1]);return {bpm:S.bpm,changes:ch};});
console.log(JSON.stringify(r));
// ohne Song: und mit Song
await p.evaluate(()=>SYNQUENZER.play());await sleep(500);
const r2=await p.evaluate(async()=>{const L=[];const t0=performance.now();while(performance.now()-t0<2200){const x=MKUI.panelInfo().elements.find(x=>x.id==='arp.led');L.push([Math.round(performance.now()-t0),x.led]);await new Promise(r=>setTimeout(r,25));}
const ch=[];for(let k=1;k<L.length;k++)if(L[k][1]!==L[k-1][1])ch.push(L[k][0]+':'+L[k][1]);return ch;});
console.log('mit Song',JSON.stringify(r2));await p.evaluate(()=>SYNQUENZER.stop());
console.log('errs',errs);await ctx.close();await b.close();})();
