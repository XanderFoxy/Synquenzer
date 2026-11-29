const {launch,open,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const {ctx,p,errs,T}=await open(b,428,926);
const o=await p.evaluate(()=>{const i=S.tracks.findIndex(t=>t.kind==='synth');const c=S.tracks.map((t,k)=>t.clips.findIndex(x=>x));return {i,kinds:S.tracks.map(t=>t.kind+':'+(t.sound&&t.sound.engine)),slots:c,clip:JSON.stringify(SYNQUENZER.getClip(i,Math.max(0,c[i]))).slice(0,600),swing:S.swing,bpm:S.bpm,NS:NS()};});
console.log(JSON.stringify(o,null,1));await ctx.close();await b.close();})();
