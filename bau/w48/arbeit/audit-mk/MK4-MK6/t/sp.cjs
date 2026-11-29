const {launch,open,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();
for(const [w,h] of [[428,926],[375,667],[926,428]]){const {ctx,p,errs,T}=await open(b,w,h);await T.tap(w/2,h/3);
await p.evaluate(async()=>{try{await AU.ctx.resume();}catch(e){}const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');openEditor();});
for(let k=0;k<40;k++){await sleep(250);if(await p.evaluate(()=>{const x=window.MKUI&&MKUI.panelInfo&&MKUI.panelInfo();return !!x&&!!x.elements;}))break;}await sleep(800);
await p.evaluate(()=>MKUI.viewOpen('schritte'));await sleep(600);
const SI=await p.evaluate(()=>{const s=MKUI.stepsInfo();if(!s)return null;const sc=document.scrollingElement;return {w:Math.round(s.w),h:Math.round(s.h),col:Math.round(s.cols[0].w)+'x'+Math.round(s.cols[0].h),rows:new Set(s.cols.map(c=>Math.round(c.y))).size,keys:s.keys.map(k=>k.k+' '+Math.round(k.w)+'x'+Math.round(k.h)).join(', '),pageScroll:sc.scrollWidth>sc.clientWidth||sc.scrollHeight>sc.clientHeight};});
console.log(w+'x'+h,JSON.stringify(SI));await p.screenshot({path:'sp-'+w+'x'+h+'.png'});
// ganze Platte: kleinste Zone der MK4-6-Elemente
await p.evaluate(()=>MKUI.viewOpen(''));await sleep(400);
const Z=await p.evaluate(()=>{const I=MKUI.panelInfo();const ids=['fx.sel','arp.on','arp.latch','arp.range','arp.type','arp.tempo','arp.gate','seq.on','seq.rec','sq.sel','k11','k12','s1','s16'];return {ansicht:I.ansicht,haelfte:I.haelfte,z:ids.map(id=>{const e=I.elements.find(x=>x.id===id);return id+':'+(e&&e.zone?Math.round(e.zone.w)+'x'+Math.round(e.zone.h):'-');}).join(' ')};});
console.log('  Zonen',JSON.stringify(Z));console.log('  errs',errs);await ctx.close();}
await b.close();})();
