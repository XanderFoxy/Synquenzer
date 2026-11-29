// MK5-16: Rechenzeit in tick() mit 4 Arp-Spuren 1/24 gegen ohne Arp (CDP-Profiler, inklusive Zeit), longtask, rAF
const {launch,open,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const {ctx,p,errs,T,cdp}=await open(b,428,926);await T.tap(214,300);await sleep(300);
await p.evaluate(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));try{await AU.ctx.resume();}catch(e){}
const tr=[0,1,2,3];for(const i of tr){S.tracks[i].mute=false;setEngine(i,'mk');}await sl(2000);
const notes=[];for(const n of[48,55,60,64])notes.push({t:0,d:15.9,n,v:.8});for(const i of tr)SYNQUENZER.setClip(i,0,{len:4,notes});
window.__lt=[];try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lt.push(e.duration);}).observe({entryTypes:['longtask']});}catch(e){}});
await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:50});
const res={};
for(const arp of[0,1]){
await p.evaluate(async arp=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));for(const i of[0,1,2,3]){SYNQUENZER.mkSet(i,'arp.on',arp);SYNQUENZER.mkSet(i,'arp.res',0);SYNQUENZER.arpClear(i);}
for(const i of[0,1,2,3])launchClip(i,0);SYNQUENZER.play();await sl(1000);window.__lt.length=0;
window.__fr=[];let last=performance.now();window.__go=true;const raf=()=>{const n=performance.now();window.__fr.push(n-last);last=n;if(window.__go)requestAnimationFrame(raf);};requestAnimationFrame(raf);},arp);
await cdp.send('Profiler.start');await sleep(8000);const {profile}=await cdp.send('Profiler.stop');
const r=await p.evaluate(async()=>{window.__go=false;SYNQUENZER.stop();await new Promise(r=>setTimeout(r,400));const fs=window.__fr.slice(2).sort((a,b)=>a-b);return{lt:window.__lt.length,raf:+fs[Math.floor(fs.length/2)].toFixed(1),arp:[0,1,2,3].map(i=>SYNQUENZER.arpLog(i).length)};});
// inklusive Zeit je Knoten
const byId=new Map(profile.nodes.map(n=>[n.id,n]));const self=new Map();const dt=profile.timeDeltas;for(let k=0;k<profile.samples.length;k++){const id=profile.samples[k];self.set(id,(self.get(id)||0)+(dt[k]||0));}
const incl=n=>{let s=self.get(n.id)||0;for(const c of n.children||[])s+=incl(byId.get(c));return s;};
let tickUs=0,arpUs=0;const seen=new Set();
for(const n of profile.nodes){const f=n.callFrame;if(f.functionName==='tick'&&f.lineNumber>36390&&f.lineNumber<36410){tickUs+=incl(n);}}
for(const n of profile.nodes){const f=n.callFrame;if(/^(step|plan|planAll|run|sched)$/.test(f.functionName)&&f.lineNumber>6790&&f.lineNumber<7124)arpUs+=self.get(n.id)||0;}
res[arp?'mitArp':'ohneArp']=Object.assign({tickMsGesamt8s:+(tickUs/1000).toFixed(1),tickMsJeAufruf:+(tickUs/1000/(8000/25)).toFixed(3)},r);
}
console.log(JSON.stringify(res,null,1));console.log('errs',errs);await ctx.close();await b.close();})();
