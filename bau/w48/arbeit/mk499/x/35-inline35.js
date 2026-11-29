







(function(root){
'use strict';
const FX={};
const clamp=(x,a,b)=>(x<a?a:x>b?b:x);
const dbToGain=db=>Math.pow(10,db/20);



const DIV={'8/1':32,'4/1':16,'2/1':8,'1/1':4,'1/2.':3,'1/2':2,'1/2T':4/3,'1/4.':1.5,'1/4':1,
'1/4T':2/3,'1/8.':0.75,'1/8':0.5,'1/8T':1/3,'1/16.':0.375,'1/16':0.25,'1/16T':1/6,'1/32':0.125};
FX.DIV=DIV;
FX.divSec=(div,bpm)=>(DIV[div]||1)*60/bpm;
FX.divHz=(div,bpm)=>bpm/60/(DIV[div]||1);




const WAVES=new WeakMap();
FX.lfoWave=function(ctx,shape,phase){
let m=WAVES.get(ctx);if(!m)WAVES.set(ctx,(m=new Map()));
const key=shape+':'+phase.toFixed(4);
if(m.has(key))return m.get(key);
const N=shape==='triangle'?64:2,re=new Float32Array(N),im=new Float32Array(N);
for(let k=1;k<N;k++){
const a=shape==='triangle'?(k%2?8/(Math.PI*Math.PI*k*k)*(((k-1)/2)%2?-1:1):0):(k===1?1:0);
const ph=2*Math.PI*k*phase;
re[k]=a*Math.sin(ph);im[k]=a*Math.cos(ph);
}
const w=ctx.createPeriodicWave(re,im,{disableNormalization:true});
m.set(key,w);return w;
};




const CYC=1024;
function hash(n,seed){let x=(n*374761393+seed*668265263)|0;x=Math.imul(x^(x>>>13),1274126177);return((x^(x>>>16))>>>0)/4294967295*2-1;}
FX.lfoShape=function(shape,ph,cyc,seed){
switch(shape){
case'sine':return Math.sin(2*Math.PI*ph);

case'triangle':return ph<0.5?4*ph-1:3-4*ph;
case'saw':return 2*ph-1;
case'ramp':return 1-2*ph;
case'square':return ph<0.5?1:-1;
case'sh':return hash(cyc,seed);
case'smooth':{const a=hash(cyc,seed),b=hash(cyc+1,seed),u=(1-Math.cos(Math.PI*ph))/2;return a+(b-a)*u;}
}
return 0;
};
FX.lfoBuffer=function(ctx,shape,seed=1){
const cycles=shape==='sh'||shape==='smooth'?16:1,sr=ctx.sampleRate;
const b=ctx.createBuffer(1,CYC*cycles,sr),d=b.getChannelData(0);
for(let c=0;c<cycles;c++)for(let i=0;i<CYC;i++)d[c*CYC+i]=FX.lfoShape(shape,i/CYC,c,seed);
if(shape==='smooth'){
const c=cycles-1,a=hash(c,seed),z=hash(0,seed);
for(let i=0;i<CYC;i++)d[c*CYC+i]=a+(z-a)*(1-Math.cos(Math.PI*i/CYC))/2;
}
b.cyclesInBuffer=cycles;
return b;
};



FX.TempoLFO=function(ctx,shape,opts={}){
const L={out:ctx.createGain(),src:null,shape,divBeats:opts.divBeats||1,phase0:opts.phase0||0,seed:opts.seed||1,hz:opts.hz||1};
L.out.gain.value=1;
const buf=FX.lfoBuffer(ctx,shape,L.seed),cycles=buf.cyclesInBuffer,dur=buf.duration;
const rateFor=hz=>hz*dur/cycles;
L.start=function(songStart,bpm,when){
if(L.src){try{L.src.stop(when);}catch(e){}}
const s=ctx.createBufferSource();s.buffer=buf;s.loop=true;
const hz=bpm?bpm/60/L.divBeats:L.hz;
const cyclesSinceStart=bpm?(when-songStart)*hz:0;
const pos=((cyclesSinceStart+L.phase0)%cycles+cycles)%cycles;
s.playbackRate.value=rateFor(hz);
s.connect(L.out);s.start(when,pos/cycles*dur);
L.src=s;L.bpm=bpm;L._ft=when;L._fc=pos;L.hz=hz;return L;
};

L.cycAt=t=>L._fc+(t-L._ft)*L.hz;
L.setTempo=(bpm,tAnchor)=>{if(L.src&&L.bpm){L.src.playbackRate.setValueAtTime(rateFor(bpm/60/L.divBeats),tAnchor);L.bpm=bpm;}};


L.setFree=(hz,t)=>{
if(!L.src)return;
L._fc=L.cycAt(t);L._ft=t;L.hz=hz;
const pr=L.src.playbackRate;try{pr.cancelScheduledValues(t);}catch(e){}
pr.setValueAtTime(rateFor(hz),t);
};
L.stop=t=>{if(L.src){try{L.src.stop(t);}catch(e){}L.src=null;}};
return L;
};






const CHORUS={
'I':{lines:[{lo:.00166,hi:.00535,lfo:[[.513,0,'triangle']],pan:-1},{lo:.00166,hi:.00535,lfo:[[.513,.5,'triangle']],pan:1}],lp:9000},
'II':{lines:[{lo:.00166,hi:.00535,lfo:[[.863,0,'triangle']],pan:-1},{lo:.00166,hi:.00535,lfo:[[.863,.5,'triangle']],pan:1}],lp:9000},
'I+II':{lines:[{lo:.0033,hi:.0037,lfo:[[9.75,0,'triangle']],pan:0}],lp:9000},
'ENS':{lines:[0,1,2].map(i=>({lo:.0045,hi:.0075,lfo:[[.6,i/3,'sine'],[6.0,i/3,'sine',.00022]],pan:i-1})),lp:8000},
'BREIT':{lines:[{lo:.0021,hi:.0034,lfo:[[.25,0,'triangle']],pan:-1},{lo:.0021,hi:.0034,lfo:[[.25,.5,'triangle']],pan:1}],lp:11000,cross:.55},
};
FX.CHORUS_MODES=Object.keys(CHORUS);

FX.Chorus=function(ctx){
const C={input:ctx.createGain(),output:ctx.createGain(),mode:'off',nodes:[],oscs:[],lines:[]};
C.input.channelCount=2;C.input.channelCountMode='explicit';C.input.channelInterpretation='speakers';
C.dry=ctx.createGain();C.input.connect(C.dry);C.dry.connect(C.output);
let wetBus=null;



const CH_IN=.04;
function teardown(t){
const old={nodes:C.nodes,oscs:C.oscs,wet:wetBus,split:C.split};
if(old.wet){old.wet.gain.cancelScheduledValues(t);old.wet.gain.setTargetAtTime(0,t+CH_IN,0.01);}
const kill=()=>{old.oscs.forEach(o=>{try{o.stop();}catch(e){}});old.nodes.forEach(n=>{try{n.disconnect();}catch(e){}});
if(old.split){try{C.input.disconnect(old.split);}catch(e){}}};
if(old.oscs.length)old.oscs[0].onended=kill;old.oscs.forEach(o=>{try{o.stop(t+CH_IN+0.08);}catch(e){}});
if(!old.oscs.length)kill();
C.nodes=[];C.oscs=[];C.lines=[];C.split=null;wetBus=null;
}
C.set=function(p,t=ctx.currentTime){
const mode=p.mode||'off';
let fresh=false;
if(mode!==C.mode){
teardown(t);
C.mode=mode;
if(mode!=='off'){build(CHORUS[mode],p,t);fresh=true;}
}
if(mode==='off'){C.dry.gain.setTargetAtTime(1,t,0.01);return;}
const mix=clamp(p.mix==null?0.8:p.mix,0,1),comp=1/Math.sqrt(1+mix*mix*0.6);
const tw=fresh?t+CH_IN:t;
C.dry.gain.setTargetAtTime(comp,tw,0.015);
if(fresh)wetBus.gain.setValueAtTime(0,tw);
wetBus.gain.setTargetAtTime(mix*comp,tw,0.015);
const rate=p.rate||1,depth=p.depth==null?1:p.depth;
C.lines.forEach(L=>{
L.mods.forEach(m=>{m.osc.frequency.setTargetAtTime(m.hz*rate,t,0.05);m.g.gain.setTargetAtTime(m.amp*depth,t,0.05);});
});
};
function build(M,p,t){
const N=n=>{C.nodes.push(n);return n;};
wetBus=N(ctx.createGain());wetBus.gain.value=0;
const lp=N(ctx.createBiquadFilter());lp.type='lowpass';lp.frequency.value=M.lp;lp.Q.value=0.6;
const split=N(ctx.createChannelSplitter(2)),merge=N(ctx.createChannelMerger(2));
C.split=split;C.input.connect(split);merge.connect(lp);lp.connect(wetBus);wetBus.connect(C.output);
M.lines.forEach((ln,i)=>{
const d=N(ctx.createDelay(0.05)),center=(ln.lo+ln.hi)/2;
d.delayTime.value=center;
if(ln.pan===0){const m=N(ctx.createGain());m.gain.value=0.5;split.connect(m,0);split.connect(m,1);m.connect(d);}
else split.connect(d,ln.pan>0?1:0);
const mods=ln.lfo.map(([hz,ph,shape,amp])=>{
const o=N(ctx.createOscillator());o.setPeriodicWave(FX.lfoWave(ctx,shape,ph));o.frequency.value=hz;
const g=N(ctx.createGain());const a=amp!=null?amp:(ln.hi-ln.lo)/2;g.gain.value=a;
o.connect(g);g.connect(d.delayTime);o.start(t);C.oscs.push(o);
return{osc:o,g,hz,amp:a};
});

const gl=N(ctx.createGain()),gr=N(ctx.createGain());
gl.gain.value=ln.pan<0?1:ln.pan>0?0:Math.SQRT1_2;gr.gain.value=ln.pan>0?1:ln.pan<0?0:Math.SQRT1_2;
d.connect(gl);d.connect(gr);gl.connect(merge,0,0);gr.connect(merge,0,1);
if(M.cross){const x=N(ctx.createGain());x.gain.value=-M.cross;d.connect(x);x.connect(merge,0,ln.pan<0?1:0);}
C.lines.push({d,mods});
});
}
C.dispose=()=>{teardown(ctx.currentTime);try{C.input.disconnect();C.dry.disconnect();C.output.disconnect();}catch(e){}};
return C;
};









FX.measureLoopExtra=async function(sr){
const oc=new OfflineAudioContext(1,4096,sr),b=oc.createBuffer(1,4096,sr);b.getChannelData(0)[0]=1;
const s=oc.createBufferSource();s.buffer=b;
const d=oc.createDelay(1),g=oc.createGain();d.delayTime.value=1000/sr;g.gain.value=0.5;
s.connect(d);d.connect(g);g.connect(d);d.connect(oc.destination);s.start();
const o=(await oc.startRendering()).getChannelData(0);
let k=1100,m=0;for(let i=1100;i<4096;i++)if(Math.abs(o[i])>m){m=Math.abs(o[i]);k=i;}
return Math.max(0,k-2000)/sr;
};
FX.Echo=function(ctx,opts={}){
const maxSec=opts.maxSec||6,extra=opts.loopExtra||0;
const E={input:ctx.createGain(),output:ctx.createGain(),toHall:ctx.createGain(),extra};
E.input.channelCount=2;E.input.channelCountMode='explicit';E.input.channelInterpretation='speakers';
const split=ctx.createChannelSplitter(2),mono=ctx.createGain();mono.gain.value=0.5;
E.input.connect(split);split.connect(mono,0);split.connect(mono,1);
const SAT=new Float32Array(2049);for(let i=0;i<2049;i++)SAT[i]=Math.tanh(3*(i/1024-1));

const loop=(ch,fbNet)=>{
const L={preQ:ctx.createDelay(0.1),d:ctx.createDelay(maxSec),hp:ctx.createBiquadFilter(),lp:ctx.createBiquadFilter(),
pre:ctx.createGain(),ws:ctx.createWaveShaper(),post:ctx.createGain(),fb:ctx.createGain(),inG:ctx.createGain()};
L.preQ.delayTime.value=extra;
for(const n of[L.preQ,L.d]){n.channelCount=ch;n.channelCountMode='explicit';}
L.hp.type='highpass';L.hp.Q.value=0.5;L.lp.type='lowpass';L.lp.Q.value=0.5;
L.ws.curve=SAT;L.ws.oversample='none';
L.pre.gain.value=1/3;
L.inG.connect(L.preQ);L.preQ.connect(L.d);
L.d.connect(L.hp);L.hp.connect(L.lp);L.lp.connect(L.pre);L.pre.connect(L.ws);L.ws.connect(L.post);
if(fbNet){L.post.connect(fbNet.in);fbNet.out.connect(L.fb);}else L.post.connect(L.fb);
L.fb.connect(L.d);L.fb.gain.value=0;L.inG.gain.value=0;
return L;
};

const swS=ctx.createChannelSplitter(2),swM=ctx.createChannelMerger(2);swS.connect(swM,0,1);swS.connect(swM,1,0);
const PP=loop(2,{in:swS,out:swM});
const ppIn=ctx.createChannelMerger(2);mono.connect(ppIn,0,0);ppIn.connect(PP.inG);

const A=loop(1),B=loop(1);
const aIn=ctx.createGain(),bIn=ctx.createGain();split.connect(aIn,0);split.connect(bIn,1);aIn.connect(A.inG);bIn.connect(B.inG);
const mIn=ctx.createGain();mono.connect(mIn);mIn.connect(A.inG);mIn.gain.value=0;
const out=ctx.createChannelMerger(2),aR=ctx.createGain();aR.gain.value=0;
A.post.connect(out,0,0);B.post.connect(out,0,1);A.post.connect(aR);aR.connect(out,0,1);
const ret=ctx.createGain();PP.post.connect(ret);out.connect(ret);ret.connect(E.output);ret.connect(E.toHall);

const wow=ctx.createOscillator();wow.frequency.value=0.53;wow.start();
const wPP=ctx.createGain(),wA=ctx.createGain(),wB=ctx.createGain();
for(const[g,L,sgn]of[[wPP,PP,1],[wA,A,1],[wB,B,-1]]){g.gain.value=0;g.sgn=sgn;wow.connect(g);g.connect(L.d.delayTime);}
E.PP=PP;E.A=A;E.B=B;E.ret=ret;

E.set=function(p,bpm,t=ctx.currentTime,tau=0.06){
const mode=p.mode||'pp',s=(g,v)=>g.gain.setTargetAtTime(v,t,0.02);
const T=div=>clamp(FX.divSec(div,bpm)-extra,0.005,maxSec-0.01);
const tl=T(p.divL||'1/8.'),tr=mode==='st'?T(p.divR||'1/4'):tl;
PP.d.delayTime.setTargetAtTime(tl,t,tau);A.d.delayTime.setTargetAtTime(tl,t,tau);B.d.delayTime.setTargetAtTime(tr,t,tau);
const fb=clamp(p.fb==null?0.4:p.fb,0,1.1),drv=0.3+2.7*clamp(p.drive||0,0,1);
for(const L of[PP,A,B]){
L.hp.frequency.setTargetAtTime(p.lowcut||250,t,0.02);L.lp.frequency.setTargetAtTime(p.highcut||4500,t,0.02);
s(L.pre,drv/3);s(L.post,1/drv);
}
s(PP.inG,mode==='pp'?1:0);s(PP.fb,mode==='pp'?fb:0);
s(aIn,mode==='st'?1:0);s(bIn,mode==='st'?1:0);s(mIn,mode==='mono'?1:0);s(aR,mode==='mono'?1:0);
s(A.inG,mode==='pp'?0:1);s(B.inG,mode==='st'?1:0);
s(A.fb,mode==='pp'?0:fb);s(B.fb,mode==='st'?fb:0);
for(const g of[wPP,wA,wB])s(g,g.sgn*0.0009*(p.wow||0));
s(ret,p.ret==null?0.8:p.ret);s(E.toHall,p.toHall||0);
};
E.kill=(t=ctx.currentTime)=>{for(const L of[PP,A,B]){L.fb.gain.cancelScheduledValues(t);L.fb.gain.setValueAtTime(0,t);}};
return E;
};







FX.irParams=p=>({decay:clamp(p.decay||3,0.2,20),size:clamp(p.size==null?0.6:p.size,0,1),
damp:clamp(p.damp==null?0.4:p.damp,0,1),bass:clamp(p.bass==null?1:p.bass,0.5,1.5),seed:p.seed||7,maxLen:p.maxLen||20});
FX.irLength=(sr,P)=>Math.ceil(Math.min(P.decay*1.05+0.08,P.maxLen)*sr);


FX.irGenerator=function*(sr,P,out){
const rt=[P.decay*P.bass,P.decay,P.decay*(1-0.45*P.damp),P.decay*(1-0.8*P.damp)];
const len=out[0].length;
const k=rt.map(r=>Math.exp(-6.907755/(Math.max(r,0.05)*sr)));
const op=f=>1-Math.exp(-2*Math.PI*f/sr);
const c1=op(250),c2=op(1600),c3=op(5000);
const build=(0.004+0.05*P.size)*sr,buildEnd=build*6,fadeN=Math.min(len,Math.floor(0.05*sr));

const nER=6+Math.round(P.size*10),er=[[],[]];
for(let ch=0;ch<2;ch++){
let s=(P.seed*131+ch*977+3)>>>0;
for(let j=0;j<nER;j++){
s=(Math.imul(s,1664525)+1013904223)>>>0;
const tt=0.005+(0.012+0.07*P.size)*(j+s/4294967296)/nER;
er[ch].push([Math.floor(tt*sr),(j%2?-1:1)*0.9*(1-j/nER)*Math.sqrt(0.02/(0.005+tt))]);
}
}
let en=0;
for(let ch=0;ch<2;ch++){
let s=(P.seed*9781+ch*6271+1)>>>0,l1=0,l2=0,l3=0,e0=1.4,e1=1,e2=1,e3=1;
const o=out[ch],k0=k[0],k1=k[1],k2=k[2],k3=k[3];
for(let i=0;i<len;i++){
s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;
const n=s/2147483648-1;
l1+=c1*(n-l1);const r1=n-l1;l2+=c2*(r1-l2);const r2=r1-l2;l3+=c3*(r2-l3);
let y=l1*e0+l2*e1+l3*e2+(r2-l3)*e3;
e0*=k0;e1*=k1;e2*=k2;e3*=k3;
if(i<buildEnd)y*=1-Math.exp(-i/build);
if(i>len-fadeN)y*=(len-i)/fadeN;
o[i]=y;en+=y*y;
if((i&32767)===32767)yield(i/len+ch)/2;
}
for(const[idx,a]of er[ch])if(idx<len){en+=(o[idx]+a)*(o[idx]+a)-o[idx]*o[idx];o[idx]+=a;}
}
return Math.sqrt(2/en);
};

FX.runSliced=function(gen,budgetMs=6){
return new Promise(res=>{
const ch=new MessageChannel();
const step=()=>{
const t0=performance.now();let r;
do{r=gen.next();}while(!r.done&&performance.now()-t0<budgetMs);
if(r.done){ch.port1.close();res(r.value);}else ch.port2.postMessage(0);
};
ch.port1.onmessage=step;step();
});
};
FX.ConvHall=function(ctx){
const H={input:ctx.createGain(),output:ctx.createGain(),pre:ctx.createDelay(1),lo:ctx.createBiquadFilter(),hi:ctx.createBiquadFilter(),
live:[],busy:false,want:null,beforeSwap:null};
H.input.connect(H.pre);
H.pre.channelCount=1;H.pre.channelCountMode='explicit';
H.lo.type='highpass';H.hi.type='lowpass';H.lo.connect(H.hi);H.hi.connect(H.output);
const drop=(o,t)=>{o.gout.gain.setTargetAtTime(0,t,0.03);setTimeout(()=>{try{o.cv.disconnect();o.gin.disconnect();o.gout.disconnect();}catch(e){}},300);};
async function make(P){
H.busy=true;
const T0=performance.now(),b=ctx.createBuffer(2,FX.irLength(ctx.sampleRate,P),ctx.sampleRate),T1=performance.now();
const gain=await FX.runSliced(FX.irGenerator(ctx.sampleRate,P,[b.getChannelData(0),b.getChannelData(1)]));
if(H.beforeSwap)H.beforeSwap();
const T2=performance.now(),cv=ctx.createConvolver();cv.normalize=false;cv.buffer=b;
if(H.onStats)H.onStats({irSec:b.duration,allocMs:T1-T0,genWallMs:T2-T1,setBufferMs:performance.now()-T2});
const gin=ctx.createGain(),gout=ctx.createGain(),t=ctx.currentTime+0.01;
gout.gain.value=gain;gin.gain.value=0;gin.gain.setValueAtTime(1,t);
H.pre.connect(gin);gin.connect(cv);cv.connect(gout);gout.connect(H.lo);
for(const o of H.live)if(o.dieAt===Infinity){o.gin.gain.setValueAtTime(0,t);o.dieAt=t+o.len+0.1;}
H.live.push({cv,gin,gout,len:b.duration,dieAt:Infinity});
const now=ctx.currentTime;
H.live=H.live.filter(o=>(o.dieAt<now?(drop(o,now),false):true));
while(H.live.length>3)drop(H.live.shift(),now);
H.busy=false;
if(H.want){const w=H.want;H.want=null;make(w);}
}

H.set=function(p,t=ctx.currentTime){
H.pre.delayTime.setTargetAtTime(clamp(p.predelay||0,0,0.99),t,0.02);
H.lo.frequency.setTargetAtTime(p.lowcut||120,t,0.02);H.hi.frequency.setTargetAtTime(p.highcut||12000,t,0.02);
H.output.gain.setTargetAtTime(p.ret==null?1:p.ret,t,0.02);
const P=FX.irParams(p),key=JSON.stringify(P);
if(key===H.key)return;H.key=key;
if(H.busy)H.want=P;else make(P);
};
return H;
};







FX.autoMakeupDb=function(thr,ratio,knee){
const lin=d=>Math.pow(10,d/20),dB=x=>20*Math.log10(x);
const lt=lin(thr),kneeCurve=(x,k)=>(x<lt?x:lt+(1-Math.exp(-k*(x-lt)))/k);
const slopeAt=(x,k)=>{if(x<lt)return 1;const x2=x*1.001;return(dB(kneeCurve(x2,k))-dB(kneeCurve(x,k)))/(dB(x2)-dB(x));};
const xk=lin(thr+knee);let lo=0.1,hi=10000,k=5;
for(let i=0;i<15;i++){if(slopeAt(xk,k)<1/ratio)hi=k;else lo=k;k=Math.sqrt(lo*hi);}
const kneeEndDb=thr+knee,yKneeEndDb=dB(kneeCurve(lin(kneeEndDb),k));
const y0=1<lin(kneeEndDb)?kneeCurve(1,k):lin(yKneeEndDb+(0-kneeEndDb)/ratio);
return 0.6*-dB(y0);
};
FX.COMP_LATENCY=0.006;

FX.measureCompLatency=async function(sr){
const oc=new OfflineAudioContext(1,4096,sr),b=oc.createBuffer(1,4096,sr);b.getChannelData(0)[64]=0.01;
const s=oc.createBufferSource();s.buffer=b;const c=oc.createDynamicsCompressor();s.connect(c);c.connect(oc.destination);s.start();
const o=(await oc.startRendering()).getChannelData(0);let k=64,m=0;
for(let i=0;i<4096;i++)if(Math.abs(o[i])>m){m=Math.abs(o[i]);k=i;}
return(k-64)/sr;
};
FX.Master=function(ctx){
const M={input:ctx.createGain()};
M.glue=ctx.createDynamicsCompressor();M.trim=ctx.createGain();M.drive=ctx.createWaveShaper();M.vol=ctx.createGain();
M.lim=ctx.createDynamicsCompressor();M.ceil=ctx.createWaveShaper();M.pre=ctx.createGain();M.analyser=ctx.createAnalyser();
M.fade=ctx.createGain();
M.lim.threshold.value=-1.5;M.lim.knee.value=0;M.lim.ratio.value=20;M.lim.attack.value=0.001;M.lim.release.value=0.09;

const n=4097,c=new Float32Array(n),k=0.8,top=0.98;
for(let i=0;i<n;i++){const x=(i/(n-1)*2-1)*2,a=Math.abs(x);c[i]=Math.sign(x)*(a<=k?a:k+(top-k)*Math.tanh((a-k)/(top-k)));}
M.ceil.curve=c;M.ceil.oversample='none';M.pre.gain.value=0.5;
M.input.connect(M.glue);M.glue.connect(M.trim);M.trim.connect(M.drive);M.drive.connect(M.vol);M.vol.connect(M.lim);
M.lim.connect(M.pre);M.pre.connect(M.fade);M.fade.connect(M.ceil);M.ceil.connect(ctx.destination);M.ceil.connect(M.analyser);
M.analyser.fftSize=2048;

M.set=function(p,t=ctx.currentTime){
const thr=p.thr==null?-14:p.thr,ratio=p.ratio||2,knee=p.knee==null?8:p.knee;
M.glue.threshold.setValueAtTime(thr,t);M.glue.ratio.setValueAtTime(ratio,t);M.glue.knee.setValueAtTime(knee,t);
M.glue.attack.setValueAtTime(p.attack||0.02,t);M.glue.release.setValueAtTime(p.release||0.2,t);
M.trim.gain.setTargetAtTime(dbToGain((p.makeup||0)-FX.autoMakeupDb(thr,ratio,knee)),t,0.02);
const d=clamp(p.drive||0,0,1);
if(d<0.01)M.drive.curve=null;else{



const th=1/(1+d*4),cc=new Float32Array(1025);
for(let i=0;i<1025;i++){const x=i/512-1,a=Math.abs(x);cc[i]=Math.sign(x)*(a<=th?a:th+(1-th)*Math.tanh((a-th)/(1-th)));}
M.drive.curve=cc;M.drive.oversample='none';
}
M.vol.gain.setTargetAtTime(p.vol==null?0.85:p.vol,t,0.02);
};
M.reductionDb=()=>M.glue.reduction+M.lim.reduction;
return M;
};





FX.pump=function(duckGain,t,amount,release=0.18,attack=0.004,hold=0.02){
if(!(amount>0))return;
const g=duckGain.gain;
g.setTargetAtTime(1-amount,t,attack/3);
g.setTargetAtTime(1,t+attack+hold,release/3);
};

root.FX=FX;
})(typeof window!=='undefined'?window:globalThis);
