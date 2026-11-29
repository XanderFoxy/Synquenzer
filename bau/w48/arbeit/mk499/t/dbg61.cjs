const {open,sleep,chromium}=require('./lib.cjs');const fs=require('fs');
(async()=>{const b=await chromium.launch();const {p}=await open(b,'neu',428,926);
const src=fs.readFileSync('ana.cjs','utf8');const g=src.slice(src.indexOf('await p.evaluate(()=>{\nwindow.__gen'),src.indexOf('const t0=Date.now();'));
await p.evaluate(()=>{window.__api=SYNQUENZER.mkRec();});
await eval('(async()=>{'+g+'})()');
const r=await p.evaluate(async()=>{await __api.put(2,__gen('saw'),48000);await __api.put(63,__gen('wave',61),48000);
const mkS=n=>{const s=factorySound(INIT_IDS.mk);const t=s.p.mk.t[0];t.o1.w=5;t.o1.c2=2*(n-1);t.f.cut=127;t.f.res=0;s.p.mk=SQMK.normMk(s.p.mk);return s;};
const hx=(x,f)=>{const a=Math.round(.4*48000),N=24000;const o=[];for(let k=1;k<=24;k++){let re=0,im=0;const om=2*Math.PI*k*f/48000;for(let n=0;n<N;n++){const w=.5-.5*Math.cos(2*Math.PI*n/N);re+=x[a+n]*w*Math.cos(om*n);im+=x[a+n]*w*Math.sin(om*n);}o.push(+(20*Math.log10(2*Math.hypot(re,im)/(N/2))).toFixed(1));}return o;};
const out={};for(const note of[48,60]){const f=440*Math.pow(2,(note-69)/12);const ev=[[0,'on',note,.8],[1.2,'off',note]];
const A=await SYNQUENZER.mkRender(mkS(61),ev,{sec:1.2});MKOWN.setUse(false);await new Promise(r=>setTimeout(r,50));const B=await SYNQUENZER.mkRender(mkS(61),ev,{sec:1.2});MKOWN.setUse(true);await new Promise(r=>setTimeout(r,50));
out[note]={own:hx(A.l,f),ph:hx(B.l,f)};}
const t=MKREC.Q.tabs.get(61);out.tab2=Array.from(t.oct[2].A).slice(1,25).map(v=>+(20*Math.log10(v)).toFixed(1));
const hh=MKTAB.harm(61,MKTAB.OCTF[2]),gg=MKTAB.norm(61,MKTAB.OCTF[2]);out.truth2=Array.from(hh.A).slice(1,25).map(v=>+(20*Math.log10(v*gg)).toFixed(1));
return out;});
for(const k in r)console.log(k,JSON.stringify(r[k]));await b.close();})();
