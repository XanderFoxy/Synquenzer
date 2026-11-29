const {open,sleep,chromium}=require('./blib.cjs');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const {ctx,p}=await open(b,'www',428,926);await p.mouse.click(214,400);await sleep(300);
 await p.evaluate(()=>SYNQUENZER.newProject({init:true}));await sleep(1000);
 await p.evaluate(()=>{ensureAudio();const i=S.tracks.findIndex(t=>t.kind==='synth');selectTrack(i);setEngine(i,'mk');SYNQUENZER.mkSet(i,'t.0.o1.w',5);SYNQUENZER.mkSet(i,'t.0.o1.c2',68);MKUI.wv.all();});await sleep(6000);
 const out=await p.evaluate(async()=>{const s=factorySound(INIT_IDS.mk);s.p.mk.t[0].o1.w=5;s.p.mk.t[0].o1.c2=68;s.p.mk.t[0].a.gate=1;const R={};
  for(const n of [48,60,54,66]){const x=await SYNQUENZER.mkRender(s,[[0,'on',n,.8],[2.0,'off',n]],{sec:2.1,sr:48000});R[n]=Array.from(x.l.slice(24000,24000+65536));}return R;});
 fs.writeFileSync('endlos.json',JSON.stringify(out));await b.close();
 const H=require('./h.cjs');for(const n of ["48","60","54","66"]){const x=Float32Array.from(out[n]);const P=H.bhSpec(x,0,65536);const bin=48000/65536;const pk=[];const mx=Math.max(...P);for(let k=2;k<P.length-1;k++)if(P[k]>P[k-1]&&P[k]>P[k+1]&&P[k]>mx*1e-3)pk.push([(k*bin).toFixed(1),(20*Math.log10(P[k]/mx)).toFixed(1)]);console.log('Note',n,'Spitzen (Hz, dB):',pk.slice(0,16).map(q=>q.join(':')).join('  '));}
})();
