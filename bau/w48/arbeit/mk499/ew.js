/*EW{*/
/* 4.99.0 eigene Speicherwellen (MK10 Abschnitt 1): Datenbank synq-mkwaves, Bezugs-Korrektur, Oktav-Tabellen, sofort hoerbar nur auf diesem Geraet */
const EW={on:true,pend:null,map:null,sig:{},n:0,ref:false,err:null,at:0,rows:null,cfg:null};
const EW_DB='synq-mkwaves',EW_KM=512;
function ewHint(v){try{if(v===undefined)return localStorage.getItem(EW_DB)==='1';localStorage.setItem(EW_DB,v?'1':'0');}catch(e){}return false;}
function ewOpen(){return new Promise((res,rej)=>{
if(!window.indexedDB){rej(new Error('kein IndexedDB'));return;}
let op;try{op=indexedDB.open(EW_DB,1);}catch(e){rej(e);return;}
op.onupgradeneeded=()=>{const d=op.result;for(const s of['r','k'])if(!d.objectStoreNames.contains(s))d.createObjectStore(s);};
op.onsuccess=()=>{const d=op.result;d.onversionchange=()=>{try{d.close();}catch(e){}};res(d);};
op.onerror=()=>rej(op.error);op.onblocked=()=>rej(new Error('Datenbank blockiert'));});}
async function ewTx(store,fn){const d=await ewOpen();try{return await new Promise((res,rej)=>{const tx=d.transaction(store,'readwrite');let out;try{out=fn(tx.objectStore(store));}catch(e){rej(e);return;}tx.oncomplete=()=>res(out);tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error||new Error('abgebrochen'));});}finally{try{d.close();}catch(e){}}}
const ewPut=(k,v,store)=>{ewHint(true);return ewTx(store||'r',s=>s.put(v,k));};
const ewDel=(k,store)=>ewTx(store||'r',s=>s.delete(k));
async function ewAll(){const d=await ewOpen();try{return await new Promise((res,rej)=>{const tx=d.transaction(['r','k'],'readonly'),o={r:{},k:{}};
for(const s of['r','k'])tx.objectStore(s).openCursor().onsuccess=e=>{const c=e.target.result;if(c){o[s][c.key]=c.value;c.continue();}};
tx.oncomplete=()=>res(o);tx.onerror=()=>rej(tx.error);});}finally{try{d.close();}catch(e){}}}
/* Bezug: gemessene Saege / ideale AM-Saege (2/pi)/k, in 1/6-Oktaven geglaettet (Median), dazwischen linear in log f */
function ewH(ref){
if(!ref||!ref.oct||!ref.oct.length)return null;
const B=new Map();
for(const o of ref.oct){if(!o||!o.a)continue;for(let k=1;k<o.a.length;k++){const f=k*o.f0,m=o.a[k]/(2/Math.PI/k);if(!(m>0)||f<15||f>24000)continue;const b=Math.round(6*Math.log2(f/20));let L=B.get(b);if(!L)B.set(b,L=[]);L.push(Math.log(m));}}
const P=[...B.keys()].sort((a,b)=>a-b).map(b=>{const L=B.get(b).sort((x,y)=>x-y);return[b,L[L.length>>1]];});
if(!P.length)return null;
const b0=P[0][0],b1=P[P.length-1][0],G=new Float64Array(b1-b0+1);for(let j=0;j+1<P.length;j++){const a=P[j],c=P[j+1];for(let q=a[0];q<=c[0];q++)G[q-b0]=a[1]+(c[1]-a[1])*(q-a[0])/(c[0]-a[0]);}G[b1-b0]=P[P.length-1][1];
return f=>{const x=6*Math.log2(Math.max(1,f)/20)-b0;if(x<=0)return Math.exp(G[0]);if(x>=G.length-1)return Math.exp(G[G.length-1]);const j=Math.floor(x),t=x-j;return Math.exp(G[j]+(G[j+1]-G[j])*t);};
}
const ewOkOct=o=>!!(o&&o.a&&o.a.length>1&&!o.bad);
function ewWave(w,H,sc){
const oc=[];for(let j=0;j<7;j++)oc[j]=w.oct&&ewOkOct(w.oct[j])?w.oct[j]:null;
if(!oc.some(Boolean))return null;
const r=w.r||1,s=MKTAB.group(w.n)[2],a=[],p=new Float32Array(EW_KM+1),pr=w.p||new Float32Array(0);
for(let k=1;k<=EW_KM;k++)p[k]=k<pr.length?pr[k]:-Math.PI*k*(k-1)/1024;
for(let j=0;j<8;j++){
let o=null;for(let d=0;d<8&&!o;d++){if(j-d>=0&&oc[j-d])o=oc[j-d];else if(j+d<7&&oc[j+d])o=oc[j+d];}
const A=new Float32Array(EW_KM+1),K=Math.min(EW_KM,o.a.length-1);let mx=0;
for(let k=1;k<=K;k++){const f=k*o.f0/r,h=H?H(f):1;A[k]=o.a[k]/(h>1e-9?h:1)*sc;if(A[k]>mx)mx=A[k];}
let e=0,c=0;for(let k=Math.max(1,K>>1);k<=K;k++){e+=A[k]*A[k];c++;}const ab=Math.sqrt(e/Math.max(1,c));
if(ab>=mx*Math.pow(10,-50/20)&&K<EW_KM)for(let k=K+1;k<=EW_KM;k++)A[k]=ab*Math.pow(k/(.75*K),s/6.02);
a.push(A);}
return{r,a,p};
}
function ewCompose(rows){
const H=ewH(rows.ref),map={};let n=0;
for(let w=1;w<=64;w++){const x=rows['sw'+w];if(!x||x.st==='bad')continue;
let sc=1;
if(!H){/* ohne Bezug: Pegel wie der Platzhalter (RMS bei C4) */try{const hm=MKTAB.harm(w,MKTAB.OCTF[3]),g=MKTAB.norm(w,MKTAB.OCTF[3]);let e0=0;for(let k=1;k<hm.A.length;k++)e0+=hm.A[k]*hm.A[k];const o=x.oct&&(x.oct[3]||x.oct.find(ewOkOct));let e1=0;if(o)for(let k=1;k<o.a.length;k++)e1+=o.a[k]*o.a[k];sc=e1>0?Math.sqrt(e0/e1)*g:1;}catch(e){sc=1;}}
const m=ewWave(Object.assign({n:w},x),H,sc);if(m){map[w]=m;n++;}}
return{map,n,ref:!!H};
}
function ewSig(m){if(!m)return'';let h=2166136261>>>0;const add=v=>{h^=(Math.round(v*1e5)|0);h=Math.imul(h,16777619)>>>0;};add(m.r);for(const A of m.a)for(let k=1;k<A.length;k+=7)add(A[k]);for(let k=1;k<m.p.length;k+=11)add(m.p[k]);return h.toString(36);}
function ewApply(){
const m=EW.on&&EW.map?EW.map:null,sig={},ch=[];
for(let n=1;n<=64;n++){sig[n]=m&&m[n]?ewSig(m[n]):'';if(sig[n]!==(EW.sig[n]||''))ch.push(n);}
EW.sig=sig;MKTAB.setOwn(m);if(ch.length)ewInval(ch);
try{renderSoon();}catch(e){}
return ch;
}
function ewInval(ns){
for(const n of ns){WV.built.delete(n);WV.part.delete(n);const q=WV.q.indexOf(n);if(q>=0)WV.q.splice(q,1);}
const c=AU.ctx;if(c){const C=wvCtx(c),L=wvLive();for(const n of ns)if(C.sent.has(n)){C.sent.delete(n);if(L)wv.need(L,n);}}
wvKick();
}
async function ewLoad(){
try{const o=await ewAll();EW.rows=o.r;EW.cfg=o.k.cfg||{on:true};EW.on=EW.cfg.on!==false;
const c=ewCompose(o.r);EW.map=c.n?c.map:null;EW.n=c.n;EW.ref=c.ref;EW.err=null;EW.at=Date.now();}
catch(e){EW.err=String(e&&e.message||e);EW.map=null;EW.n=0;}
return ewApply();
}
function ewBoot(){
if(EW.pend)return EW.pend;
EW.pend=(async()=>{
if(!ewHint()){let L=null;try{L=indexedDB&&indexedDB.databases?await indexedDB.databases():null;}catch(e){L=null;}if(!L||!L.some(x=>x&&x.name===EW_DB))return[];}
return ewLoad();
})().catch(e=>{EW.err=String(e&&e.message||e);return[];}).finally(()=>{EW.pend=null;wvKick();});
return EW.pend;
}
async function ewSetOn(on){EW.on=!!on;EW.cfg=Object.assign({},EW.cfg,{on:EW.on});try{await ewPut('cfg',EW.cfg,'k');}catch(e){logErr(e);}return ewApply();}
const ewActive=()=>!!(EW.on&&EW.map&&EW.n);
const ewInfo=()=>({on:EW.on,n:EW.n,ref:EW.ref,active:ewActive(),err:EW.err,pend:!!EW.pend,waves:Object.keys(EW.map||{}).map(Number)});
/*}EW*/
/*TS{*/
/* 4.99.0 TIMBRE „beide“ (Edit Sync) und Solo auch auf der Platte; ein Zug verschiebt T1 und T2 um denselben Betrag */
const TSL=p=>/^t\.0\.(o1\.w|o2\.w|o2\.mod|f\.type|f2\.type|f2\.egs|a\.gate|a\.dist|asg|prio|trig|l[12]\.w|l[12]\.k|l[12]\.sync|p\.\d\.[sd]|seq\.(on|type|run|ks|res|q\.\d\.k|q\.\d\.m)|e[123]\.x|fr)$/.test(p);
function setv(d,v,live){
if(!(OG.sync&&dualOn()&&d&&d.p&&d.p.startsWith('t.0.')&&!d.src)){setv0(d,v,live);return;}
const t0=P.tim;P.tim=1;
try{
const a0=get(d);setv0(d,v,live);const a1=get(d);
P.tim=2;
const ab=TSL(d.p)||!!(d.L||d.wv||d.stp||d.sst!=null);let w;
if(ab)w=a1;else{const b0=get(d),[lo,hi]=range(d);w=clamp(b0+(a1-a0),lo,hi);if(!live)w=Math.round(w);}
if(ab||Math.abs(w-get(d))>1e-9)setv0(d,w,live);
}finally{P.tim=t0;}
}
function tsTag(){return dualOn()?(OG.sync?' T1+2':P.tim===2?' T2':''):'';}
function timTap(){
if(voc())return;
if(OG.solo){oSoloSet(0);renderSoon();return;}
if(!dualOn()){P.tim=1;OG.sync=false;lcdShow('TIMBRE SELECT','T2 gibt es bei DUAL oder SPLIT (01 COMMON → MODUS)');return;}
if(!OG.sync&&P.tim===1)P.tim=2;else if(!OG.sync&&P.tim===2){P.tim=1;OG.sync=true;}else{OG.sync=false;P.tim=1;}
P.lastKnob=null;haptic('tick');
lcdShow('TIMBRE SELECT',OG.sync?'beide: ein Zug verschiebt T1 und T2 um denselben Betrag · Anzeige zeigt T1':'die Regler bearbeiten Timbre '+P.tim+' · lang drücken = Solo');
renderSoon();
}
function timSolo(){
if(voc())return;
if(!dualOn()){lcdShow('TIMBRE SOLO','Solo gibt es bei DUAL oder SPLIT');return;}
const t=P.tim===2?2:1;oSoloSet(OG.solo===t?0:t);renderSoon();
}
function timLed(k){const vc=voc();if(vc)return'';const sy=OG.sync&&dualOn(),t=ti();if(OG.solo===k+1)return'on bl';return sy||t===k?'on':'';}
const TLP={t:0,done:false};
function timLpStart(){clearTimeout(TLP.t);TLP.done=false;TLP.t=setTimeout(()=>{TLP.done=true;haptic('snap');timSolo();},550);}
function timLpStop(){clearTimeout(TLP.t);TLP.t=0;const d=TLP.done;TLP.done=false;return d;}
/*}TS*/
/*SA{*/
/* 4.99.0 Step-Arp auf der Platte: Seite ARPEGGIO, Tasten 1–8 = Schritte (an │ blinkt = Pause │ dunkel = hinter LÄNGE), laufender Schritt hell */
const arpPg=()=>{if(P.mode!=='edit')return false;const pg=curPage();return!!pg&&pg[1]==='ARPEGGIO';};
function arpRun(tA){
const m=mk();if(!m||!m.arp||!m.arp.on||typeof ARPC==='undefined'||!ARPC.cur)return-1;
let c=null;try{c=ARPC.cur(P.i,tA);}catch(e){c=null;}if(!c)return-1;
const sd=ARPC.RES[clamp(m.arp.res|0,0,5)]*4*60/S.bpm;return tA-c.t<1.5*sd+.02?c.s:-1;
}
function arpLedSt(k){const a=mk().arp;if(k>a.last)return'';const r=P.arpRun===k-1?' ar':'';return((a.steps>>(k-1))&1?'on':'on pz')+r;}
function stepLeds(){
if(!PL.ui)return;const ap=arpPg(),lit=P.run?0:litOf();
for(let k=1;k<=16;k++)setLed('s'+k,ap&&k<=8?arpLedSt(k):P.run?(P.run===k?'on run':''):stepBase(k,lit));
}
function arpStepKey(n){
const i=P.i,a=mk().arp,bit=1<<(n-1),on=!!(a.steps&bit);
if(n>a.last){lcdShow('ARP · SCHRITT '+n,'liegt hinter LÄNGE '+a.last+' · LÄNGE (25J) erhöhen');haptic('tick');return;}
soundEdit(i,MK_LABEL+' ARP Schritt '+n,()=>mkSetP(i,'arp.steps',on?a.steps&~bit:a.steps|bit,false));haptic('tick');
lcdShow('ARP · SCHRITT '+n,on?'Pause (LED blinkt)':'spielt (LED an)');renderSoon();
}
function oArpLeds(){
const ui=OG.ui;if(!ui||!ui.n)return;const sm=oStepMode();if(!sm)return;
for(let k=1;k<=8;k++){const b=ui.n['n'+k];if(b)oLed(b,arpLedSt(k));}
}
function arpFrame(tA){
const r=arpRun(tA);if(r===P.arpRun)return;P.arpRun=r;P.arpRunN=(P.arpRunN||0)+1;
if(PL.ui&&arpPg())stepLeds();if(OG.ui)oArpLeds();
}
/*}SA*/
