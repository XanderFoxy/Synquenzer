const {open,sleep,chromium}=require('./lib.cjs');
(async()=>{const b=await chromium.launch();const {ctx,p,errs}=await open(b,'neu',926,428);
await p.evaluate(()=>SYNQUENZER.newProject({init:true}));await sleep(1200);
await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');ED.tab='orig';openEditor();});await sleep(1500);
const r=await p.evaluate(()=>{const out={};try{const rec=MKK.rec(3,12);out.id=rec.id;out.name=rec.name;out.has=FACTORY_BY_ID.has(rec.id);
const i=R.selT;const before=sndOf(i).name;MKUI.orig.set({bank:3,side:'B'});MKUI.orig.press('n4');out.after=sndOf(i).name;out.origin=sndOf(i).origin;out.before=before;out.pos=kmp1Pos(sndOf(i));out.err=window.__lastErr||null;}catch(e){out.e=String(e.stack);}return out;});
console.log(r);await sleep(800);console.log(await p.evaluate(()=>({n:sndOf(R.selT).name,o:sndOf(R.selT).origin,p:MKUI.panelInfo().orig.prog})));
console.log(errs);await ctx.close();await b.close();})();
