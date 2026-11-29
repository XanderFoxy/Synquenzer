









(function(G){
'use strict';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));




function buildSteps(c){
const sr=c.sampleRate,B={},n=Math.floor(sr*2);
let w=null,m=null;
const F=[205.3,304.4,369.6,522.7,540,800],ph0=F.map(()=>Math.random()),TB=4096;


const metal=ks=>()=>{
if(!m){B.metal=c.createBuffer(1,n,sr);m=B.metal.getChannelData(0);}
const tab=new Float64Array(TB+1);
for(const k of ks){
const f=F[k];
for(let i=0;i<TB;i++){
const x=2*Math.PI*i/TB,c2=2*Math.cos(2*x);
let sPrev=-Math.sin(x),sCur=Math.sin(x),s=0;
for(let h=1;h*f<sr*.45;h+=2){s+=sCur/h;const nx=c2*sCur-sPrev;sPrev=sCur;sCur=nx;}
tab[i]=s*(4/Math.PI)/6;
}
tab[TB]=tab[0];
let ph=ph0[k]*TB;const inc=f*TB/sr;
for(let i=0;i<n;i++){const j=ph|0,fr=ph-j;m[i]+=tab[j]+(tab[j+1]-tab[j])*fr;ph+=inc;if(ph>=TB)ph-=TB;}
}
};
const steps=[
()=>{
B.white=c.createBuffer(1,n,sr);w=B.white.getChannelData(0);
for(let i=0;i<n;i++)w[i]=Math.random()*2-1;
},
()=>{
const pb=c.createBuffer(1,n,sr),p=pb.getChannelData(0);
let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,pk=0;
for(let i=0;i<n;i++){
const x=w[i];
b0=.99886*b0+x*.0555179;b1=.99332*b1+x*.0750759;b2=.969*b2+x*.153852;
b3=.8665*b3+x*.3104856;b4=.55*b4+x*.5329522;b5=-.7616*b5-x*.016898;
p[i]=b0+b1+b2+b3+b4+b5+b6+x*.5362;b6=x*.115926;pk=Math.max(pk,Math.abs(p[i]));
}
for(let i=0;i<n;i++)p[i]/=pk;
B.pink=pb;
},
metal([0,1]),metal([2,3]),metal([4,5]),
()=>{
const mk=(len,fn)=>{const L=Math.floor(sr*len),b=c.createBuffer(1,L,sr),d=b.getChannelData(0);for(let i=0;i<L;i++)d[i]=fn(i/sr,i);return b;};
let hp=0,prev=0;
B.click=[
mk(.006,t=>{const x=t<.0006?1:0;hp=.86*(hp+x-prev);prev=x;return hp*Math.exp(-t/.0012);}),
mk(.008,t=>(Math.random()*2-1)*Math.exp(-t/.0015)),
mk(.010,t=>Math.sin(2*Math.PI*1700*t)*Math.exp(-t/.002)),
mk(.025,t=>Math.sin(2*Math.PI*(320*t-2200*t*t))*Math.exp(-t/.006)),
];
},
()=>{B.room=makeIR(c,.7,0,2.6);},
()=>{B.gate=makeIR(c,.34,1,0);},
];
return{B,steps};
}
function buildBuffers(c){const s=buildSteps(c);for(const f of s.steps)f();return s.B;}
function makeIR(c,len,gated,decayPow){
const sr=c.sampleRate,L=Math.floor(sr*(len+.015)),ir=c.createBuffer(2,L,sr);
for(let ch=0;ch<2;ch++){
const d=ir.getChannelData(ch);let lp=0;
for(let i=0;i<L;i++){
const t=i/sr;

let e=gated?(t<len? .3+.7*Math.pow(t/len,.8):Math.max(0,1-(t-len)/.012)):Math.pow(1-t/(len+.015),decayPow);
e*=Math.min(1,t/.004);
lp+=(Math.random()*2-1-lp)*(gated? .55:.35);
d[i]=lp*e*(gated? .55:.2);
}
}
return ir;
}



const CURVES=new Map();
function curve(crv){
const key=Math.round(clamp(crv,0,1)*20);
let a=CURVES.get(key);
if(!a){
const N=64,k=key/20;a=new Float32Array(N);
for(let i=0;i<N;i++){const x=i/(N-1);a[i]=(1-k)*Math.pow(10,-3*x)+k*(1-x*x*x);}
a[N-1]=0;CURVES.set(key,a);
}
return a;
}


function ahd(param,t,peak,a,h,d,crv,spk){
let pk=Math.max(peak,1e-4),ta=t+Math.max(a,.0006);
param.setValueAtTime(0,t);
param.linearRampToValueAtTime(pk,ta);
if(spk>.01){ta+=.01;pk*=1-.75*spk;param.exponentialRampToValueAtTime(Math.max(pk,1e-4),ta);}
const base=curve(crv),arr=new Float32Array(base.length);
for(let i=0;i<arr.length;i++)arr[i]=base[i]*pk;
param.setValueCurveAtTime(arr,ta+Math.max(h,0)+1e-5,Math.max(d,.004));
return ta+Math.max(h,0)+Math.max(d,.004);
}



function hit(c,B,dest,P,vel,t,opts){
opts=opts||{};
const nodes=[],srcs=[];
const acc=opts.accent||0;




const tv0=clamp(1-P.dyn*(1-vel),0,1),tv=clamp(tv0+acc*.3,0,1.3);
const tvP=P.nLvl>.001||P.mLvl>.001||P.fmI>.001?tv0:tv;
const lvl=P.lvl*vel*vel;
const out=c.createGain();out.gain.value=1;nodes.push(out);

let dst=dest;
if(acc>0){const ag=c.createGain();ag.gain.value=1+acc*.6;ag.connect(dest);nodes.push(ag);dst=ag;}
if(P.drv>.01){
const ws=c.createWaveShaper(),mk=c.createGain();ws.curve=driveCurve(P.drv);ws.oversample='none';mk.gain.value=1/(1+P.drv*1.2);
out.connect(ws);ws.connect(mk);mk.connect(dst);nodes.push(ws,mk);
}else out.connect(dst);
const Gn=v=>{const g=c.createGain();g.gain.value=v;nodes.push(g);return g;};
const BQ=(type,f,q)=>{const n=c.createBiquadFilter();n.type=type;n.frequency.value=clamp(f,20,c.sampleRate*.45);n.Q.value=q;nodes.push(n);return n;};
let end=t+.02;
const run=(s,a,b,off)=>{try{off!=null?s.start(a,off):s.start(a);s.stop(b);}catch(e){}s._end=b;end=Math.max(end,b);};
const decK=.85+.15*Math.min(tv,1);


if(P.tLvl>.001&&lvl*P.tLvl>=1e-4){
const o1=c.createOscillator();nodes.push(o1);srcs.push(o1);
if(P.wav==='cos')o1.setPeriodicWave(COS(c));else o1.type=P.wav||'sine';
o1.frequency.value=P.frq;
const pAmt=P.pAmt*(.55+.45*tvP)*100;
const pTau=Math.max(P.pDec,.002)/3;
const sweep=osc=>{if(pAmt>1){osc.detune.setValueAtTime(pAmt,t);osc.detune.setTargetAtTime(0,t,pTau);}};
sweep(o1);

let tdst=out;
if(P.tfTyp){
const tf=BQ(P.tfTyp,P.tfFrq,P.tfQ);tf.connect(out);tdst=tf;
if(P.tfEnv){tf.detune.setValueAtTime(P.tfEnv*1200*(.5+.5*tv0),t);tf.detune.setTargetAtTime(0,t,Math.max(P.pDec,.005)/3);}
}
const g1=Gn(0),e1=ahd(g1.gain,t,lvl*P.tLvl,P.tAtk,P.tHld,P.tDec*decK,P.tCrv,P.tSpk);
o1.connect(g1);g1.connect(tdst);
let stopT=e1+.01;
if(P.o2>.001||P.fmI>.001){
const o2=c.createOscillator();nodes.push(o2);srcs.push(o2);
o2.type=P.o2w||'sine';o2.frequency.value=P.frq*P.o2r;sweep(o2);
if(P.fmI>.001){
const fm=Gn(0),I=P.fmI*(.5+.5*tv0)*P.frq*P.o2r;
fm.gain.setValueAtTime(I,t);fm.gain.setTargetAtTime(I*.02,t,Math.max(P.fmDec,.002)/3);
o2.connect(fm);fm.connect(o1.frequency);
}
if(P.o2>.001){const g2=Gn(0);ahd(g2.gain,t,lvl*P.tLvl*P.o2,P.tAtk,P.tHld*.5,P.tDec*decK*(P.o2d||1),P.tCrv,P.tSpk);o2.connect(g2);g2.connect(tdst);}
run(o2,t,stopT);
}
run(o1,t,stopT);
}


if(P.nLvl>.001&&lvl*P.nLvl>=1e-4){
const s=c.createBufferSource();s.buffer=P.nCol?B.pink:B.white;s.loop=true;nodes.push(s);srcs.push(s);
const f=BQ(P.nTyp||'bandpass',P.nFrq,P.nQ);
const oct=(P.nEnv||0)+(tv0-1)*P.dyn*.8;
f.detune.setValueAtTime(oct*1200,t);
if(P.nEnv)f.detune.setTargetAtTime((tv0-1)*P.dyn*960,t,Math.max(P.nEnvDec,.002)/3);
let chain=f;
if(P.nHp>20){const h2=BQ('highpass',P.nHp,.7);f.connect(h2);chain=h2;}
const g=Gn(0),pk=lvl*P.nLvl*(P.nTyp==='bandpass'?1+.6*Math.sqrt(P.nQ):1);
let e;
if((P.nBur|0)>1){
const nb=P.nBur|0,gap=Math.max(P.nGap,.003);
g.gain.setValueAtTime(0,t);
let tk=t;
for(let k=0;k<nb-1;k++){
g.gain.setValueAtTime(pk*(k? .9:1),tk);
const nx=tk+gap*(.85+.3*Math.random());
g.gain.exponentialRampToValueAtTime(Math.max(pk*.08,1e-4),nx-.0005);
tk=nx;
}
e=ahd(g.gain,tk+.0002,pk,.0004,P.nHld,P.nDec*decK,P.nCrv);
}else e=ahd(g.gain,t,pk,P.nAtk,P.nHld,P.nDec*decK,P.nCrv);
s.connect(f);chain.connect(g);g.connect(out);
run(s,t,e+.01,Math.random()*1.8);
}


if(P.mLvl>.001&&lvl*P.mLvl>=1e-4){
const s=c.createBufferSource();s.buffer=B.metal;s.loop=true;s.playbackRate.value=P.mTun;nodes.push(s);srcs.push(s);
const hp=BQ('highpass',P.mHp,.7),g=Gn(0),pk=lvl*P.mLvl;
if(P.mHi>.001){const bp=BQ('bandpass',7100,P.mQ||1.2),gh=Gn(P.mHi*4);s.connect(bp);bp.connect(gh);gh.connect(hp);}
if(P.mLo>.001){
const bp=BQ('bandpass',3440,P.mQ||1.2),gl=Gn(0);s.connect(bp);bp.connect(gl);
ahd(gl.gain,t,P.mLo*2.5,.0008,0,P.mDec*1.6*decK,0);gl.connect(hp);
}
const e=ahd(g.gain,t,pk,P.mAtk||0,P.mHld,P.mDec*decK,P.mCrv);
hp.connect(g);g.connect(out);
run(s,t,Math.max(e,P.mLo>.001?t+P.mDec*1.6:0)+.01,Math.random()*1.8);
}


if(P.cLvl>.001&&lvl*P.cLvl>=1e-4){
const s=c.createBufferSource();s.buffer=B.click[P.cTyp|0]||B.click[0];s.playbackRate.value=Math.pow(2,(P.cTon-.5)*2);
const g=Gn(lvl*P.cLvl*(.4+.6*Math.min(tv,1.2)));nodes.push(s);srcs.push(s);
s.connect(g);g.connect(out);run(s,t,t+s.buffer.duration/s.playbackRate.value+.002);
}
return{srcs,nodes,out,end};
}
let _cos=null,_cosCtx=null;
function COS(c){if(_cosCtx!==c){_cos=c.createPeriodicWave(new Float32Array([0,1]),new Float32Array([0,0]));_cosCtx=c;}return _cos;}


const DRIVE=new Map();
function driveCurve(d){
const k=Math.round(d*50);if(DRIVE.has(k))return DRIVE.get(k);
const a=1+k/50*12,N=2048,cv=new Float32Array(N),th=Math.tanh(a);
for(let i=0;i<N;i++){const x=i/(N-1)*2-1;cv[i]=Math.tanh(a*(x+.04*x*x))/th;}
DRIVE.set(k,cv);return cv;
}

function strip(c,bus,room,gate){
const S={in:c.createGain(),pan:c.createStereoPanner?c.createStereoPanner():null,room:c.createGain(),gate:c.createGain(),init:false};
S.room.gain.value=0;S.gate.gain.value=0;
const post=S.pan||S.in;if(S.pan)S.in.connect(S.pan);
post.connect(bus);post.connect(S.room);post.connect(S.gate);S.room.connect(room);S.gate.connect(gate);
S.set=P=>{
const now=c.currentTime,k=S.init?(p,v)=>p.setTargetAtTime(v,now,.01):(p,v)=>{p.value=v;};
S.init=true;
if(S.pan)k(S.pan.pan,P.pan||0);k(S.room.gain,P.sRoom||0);k(S.gate.gain,P.sGate||0);
};
return S;
}


const DEFAULTS={model:'bd',lvl:.85,pan:0,dyn:.5,drv:0,sRoom:0,sGate:0,choke:0,
tLvl:0,wav:'sine',frq:55,pAmt:0,pDec:.05,o2:0,o2w:'sine',o2r:1.5,o2d:1,fmI:0,fmDec:.05,tAtk:0,tHld:0,tDec:.4,tCrv:0,tSpk:0,
tfTyp:'',tfFrq:2000,tfQ:.7,tfEnv:0,
nLvl:0,nCol:0,nTyp:'bandpass',nFrq:3000,nQ:.7,nHp:0,nEnv:0,nEnvDec:.05,nAtk:0,nHld:0,nDec:.15,nCrv:0,nBur:1,nGap:.01,
mLvl:0,mTun:1,mHi:1,mLo:0,mQ:1.2,mHp:6500,mAtk:0,mHld:0,mDec:.06,mCrv:0,
cLvl:0,cTyp:0,cTon:.5};


const MODELS={
bd:{l:'KICK',macros:[['frq','Tune',30,120,'exp'],['pAmt','Punch',0,48,'lin'],['pDec','Sweep',.005,.3,'exp'],['tDec','Decay',.05,3,'exp'],['cLvl','Click',0,1,'lin'],['drv','Drive',0,1,'lin']]},
sd:{l:'SNARE',macros:[['frq','Tune',100,400,'exp'],['tDec','Body',.03,.6,'exp'],['nLvl','Snappy',0,1.5,'lin'],['nDec','Snap Dec',.04,.8,'exp'],['nFrq','Tone',1000,12000,'exp'],['sGate','Gate-Hall',0,1,'lin']]},
cp:{l:'CLAP',macros:[['nFrq','Tone',500,4000,'exp'],['nGap','Spread',.004,.03,'exp'],['nBur','Hands',2,6,'int'],['nDec','Decay',.05,1.2,'exp'],['sRoom','Room',0,1,'lin'],['drv','Drive',0,1,'lin']]},
rs:{l:'RIM',macros:[['frq','Tune',250,900,'exp'],['tDec','Decay',.005,.12,'exp'],['nLvl','Noise',0,1,'lin'],['drv','Drive',0,1,'lin']]},
ch:{l:'HH ZU',macros:[['mTun','Tune',.5,2,'exp'],['mHp','Tone',3000,12000,'exp'],['mDec','Decay',.01,.3,'exp'],['nLvl','Noise',0,1,'lin']]},
oh:{l:'HH OFFEN',macros:[['mTun','Tune',.5,2,'exp'],['mHp','Tone',3000,12000,'exp'],['mDec','Decay',.08,2,'exp'],['nLvl','Noise',0,1,'lin']]},
cy:{l:'CYMBAL',macros:[['mTun','Tune',.5,2,'exp'],['mHp','Tone',2000,10000,'exp'],['mDec','Decay',.3,4,'exp'],['mLo','Body',0,1.5,'lin']]},
tm:{l:'TOM',macros:[['frq','Tune',50,400,'exp'],['pAmt','Bend',0,24,'lin'],['pDec','Bend Zeit',.01,.8,'exp'],['tDec','Decay',.05,1.5,'exp'],['nLvl','Noise',0,1,'lin'],['sGate','Gate-Hall',0,1,'lin']]},
cb:{l:'COWBELL',macros:[['frq','Tune',300,1200,'exp'],['tDec','Decay',.03,.8,'exp'],['tCrv','Form',0,1,'lin'],['drv','Drive',0,1,'lin']]},
sh:{l:'SHAKER',macros:[['nFrq','Tone',3000,14000,'exp'],['nAtk','Attack',.001,.04,'exp'],['nDec','Decay',.02,.3,'exp']]},
fm:{l:'FM',macros:[['frq','Tune',40,2000,'exp'],['o2r','Ratio',.5,8,'exp'],['fmI','FM',0,12,'lin'],['fmDec','FM Dec',.005,1,'exp'],['tDec','Decay',.03,2,'exp'],['pAmt','Pitch',0,24,'lin']]},
};







const XF=.04,XN=32,XCOS=new Float32Array(XN),XSIN=new Float32Array(XN);
for(let i=0;i<XN;i++){const a=i/(XN-1)*Math.PI/2;XCOS[i]=Math.cos(a);XSIN[i]=Math.sin(a);}
XCOS[XN-1]=0;XSIN[XN-1]=1;
function kitBus(c,B,dest){
const K={in:c.createGain(),room:c.createGain(),gate:c.createGain(),roomRet:c.createGain(),gateRet:c.createGain(),gateHp:c.createBiquadFilter(),gateLen:.34,swaps:0};
K.in.connect(dest);
const offline=typeof OfflineAudioContext!=='undefined'&&c instanceof OfflineAudioContext;
const ret=(bus,buf,out)=>{
const R={bus,out,cur:null,busy:0,want:null,timer:0};
const mk=(b,g0)=>{const g=c.createGain(),cv=c.createConvolver();g.gain.value=g0;cv.buffer=b;bus.connect(g);g.connect(cv);cv.connect(out);return{g,cv,len:b.duration};};
R.cur=mk(buf,1);
R.swap=b=>{
const now=c.currentTime;
if(now<R.busy){
R.want=b;if(!R.timer)R.timer=setTimeout(()=>{R.timer=0;const w=R.want;R.want=null;if(w)R.swap(w);},Math.ceil((R.busy-now)*1000)+15);
return;
}
const old=R.cur,nw=mk(b,0),t0=now+.005;
try{old.g.gain.setValueCurveAtTime(XCOS,t0,XF);nw.g.gain.setValueCurveAtTime(XSIN,t0,XF);}
catch(e){old.g.gain.setTargetAtTime(0,t0,XF/3);nw.g.gain.setTargetAtTime(1,t0,XF/3);}
R.cur=nw;R.busy=t0+XF+.002;K.swaps++;
if(!offline)setTimeout(()=>{try{bus.disconnect(old.g);}catch(e){}try{old.g.disconnect();old.cv.disconnect();}catch(e){}},Math.ceil((XF+old.len+.25)*1000));
};
return R;
};
K.roomR=ret(K.room,B.room,K.roomRet);K.roomRet.connect(dest);K.roomRet.gain.value=1.4;
K.gateHp.type='highpass';K.gateHp.frequency.value=280;
K.gateR=ret(K.gate,B.gate,K.gateHp);K.gateHp.connect(K.gateRet);K.gateRet.connect(dest);K.gateRet.gain.value=4;
K.setGate=(len,level)=>{
if(Math.abs(len-K.gateLen)>.005){K.gateLen=len;K.gateR.swap(makeIR(c,len,1,0));}
K.gateRet.gain.setTargetAtTime(level,c.currentTime,.02);
};
K.setRoom=buf=>{if(buf&&buf!==K.roomR.cur.cv.buffer)K.roomR.swap(buf);};
K.strip=()=>strip(c,K.in,K.room,K.gate);
return K;
}

G.DrumSynth={buildBuffers,buildSteps,hit,strip,kitBus,DEFAULTS,MODELS,curve,driveCurve,makeIR};
})(typeof window!=='undefined'?window:globalThis);



(function(G){
const SLOTS=[
{id:'kick',gm:36,l:'KICK',model:'bd'},{id:'snare',gm:38,l:'SNARE',model:'sd'},
{id:'rim',gm:37,l:'RIM',model:'rs'},{id:'clap',gm:39,l:'CLAP',model:'cp'},
{id:'hatC',gm:42,l:'HH ZU',model:'ch',choke:1},{id:'hatO',gm:46,l:'HH OFFEN',model:'oh',choke:1},
{id:'tomL',gm:45,l:'TOM TIEF',model:'tm'},{id:'tomM',gm:47,l:'TOM MITTE',model:'tm'},
{id:'tomH',gm:50,l:'TOM HOCH',model:'tm'},{id:'cym',gm:49,l:'BECKEN',model:'cy'},
{id:'perc',gm:56,l:'PERC',model:'cb'},{id:'shaker',gm:70,l:'SHAKER',model:'sh'},
];

const tom=(frq,x)=>Object.assign({tLvl:1,wav:'sine',frq,pAmt:3,pDec:.15,tDec:.45,nLvl:.12,nCol:1,nTyp:'lowpass',nFrq:1200,nQ:.7,nDec:.09},x);
const hat=(dec,x)=>Object.assign({mLvl:1.1,mTun:1,mHi:1,mLo:0,mQ:1.5,mHp:7000,mDec:dec,dyn:.6},x);
const cow808={model:'cb',tLvl:1,wav:'square',frq:540,o2:1,o2w:'square',o2r:800/540,tDec:.32,tSpk:.6,
tfTyp:'bandpass',tfFrq:2640,tfQ:1.6,lvl:.6};
const shaker=(x)=>Object.assign({nLvl:.9,nTyp:'highpass',nFrq:7000,nQ:.7,nAtk:.014,nDec:.065,nCrv:.3,dyn:.7,lvl:.55},x);

const KITS={
'808':{
kick:{tLvl:1,frq:49,pAmt:7,pDec:.09,tDec:1.1,cLvl:.35,cTyp:0,drv:.12,dyn:.4},
snare:{tLvl:.9,frq:238,pAmt:2,pDec:.02,o2:.55,o2r:2,o2d:.6,tDec:.16,nLvl:.75,nTyp:'highpass',nFrq:1800,nQ:.7,nDec:.2},
rim:{tLvl:1,wav:'triangle',frq:455,o2:.7,o2r:1667/455,o2d:.7,tDec:.025,tfTyp:'highpass',tfFrq:350,tfQ:.7,drv:.5,lvl:.6},
clap:{nLvl:1.2,nTyp:'bandpass',nFrq:1100,nQ:1.4,nHp:600,nBur:4,nGap:.011,nDec:.32,sRoom:.15},
hatC:hat(.045),hatO:hat(.42),
tomL:tom(98),tomM:tom(140),tomH:tom(200,{tDec:.35}),
cym:{mLvl:1,mHi:.8,mLo:.9,mHp:3500,mDec:1.4,dyn:.5},
perc:cow808,shaker:shaker(),
},
'909':{
kick:{tLvl:1,frq:52,pAmt:30,pDec:.05,tHld:.02,tDec:.5,cLvl:.55,cTyp:0,nLvl:.15,nTyp:'lowpass',nFrq:5000,nDec:.012,drv:.3,dyn:.4},
snare:{tLvl:.8,frq:180,pAmt:4,pDec:.03,o2:.7,o2r:330/180,o2d:.55,tDec:.14,nLvl:1,nTyp:'lowpass',nFrq:7000,nHp:1500,nDec:.18},
rim:{tLvl:1,wav:'triangle',frq:500,o2:1,o2r:3.4,tDec:.03,drv:.6,nLvl:.2,nTyp:'highpass',nFrq:4000,nDec:.01,lvl:.6},
clap:{nLvl:1.2,nTyp:'bandpass',nFrq:1200,nQ:1.2,nHp:800,nBur:4,nGap:.009,nDec:.28,sRoom:.1},
hatC:hat(.05,{mLvl:.8,mTun:1.25,mHp:8000,nLvl:.45,nTyp:'highpass',nFrq:9000,nDec:.05}),
hatO:hat(.35,{mLvl:.8,mTun:1.25,mHp:8000,nLvl:.45,nTyp:'highpass',nFrq:9000,nDec:.3}),
tomL:tom(90,{pAmt:7,pDec:.12,tDec:.35,nLvl:.2,nFrq:2000,nDec:.08}),
tomM:tom(120,{pAmt:7,pDec:.12,tDec:.32,nLvl:.2,nFrq:2200,nDec:.08}),
tomH:tom(165,{pAmt:7,pDec:.12,tDec:.3,nLvl:.2,nFrq:2500,nDec:.08}),
cym:{mLvl:1,mLo:.8,mTun:1.4,mHp:4500,mDec:1.6,nLvl:.3,nTyp:'highpass',nFrq:7000,nDec:1.2},
perc:cow808,shaker:shaker({nFrq:8000}),
},

'Rom Pop':{
kick:{tLvl:1,frq:50,pAmt:34,pDec:.06,tHld:.035,tDec:.42,o2:.45,o2r:2,o2d:.5,cLvl:.6,cTyp:3,cTon:.55,nLvl:.12,nTyp:'highpass',nFrq:4000,nDec:.008,drv:.5,dyn:.35},
snare:{tLvl:1,wav:'triangle',frq:195,pAmt:7,pDec:.03,o2:.45,o2r:1.59,tDec:.18,tSpk:.3,nLvl:1,nCol:1,nTyp:'bandpass',nFrq:4500,nQ:.5,nHp:1200,nDec:.24,nCrv:.3,sGate:.45,sRoom:.1,drv:.2},
rim:{tLvl:1,wav:'triangle',frq:420,o2:.8,o2r:4.1,tDec:.022,drv:.4,cLvl:.4,cTyp:0,lvl:.6,pan:-.1},
clap:{nLvl:1.2,nTyp:'bandpass',nFrq:1500,nQ:1.1,nHp:700,nBur:4,nGap:.008,nDec:.22,sGate:.3,sRoom:.2},
hatC:hat(.035,{mLvl:.6,mTun:1.4,mHp:7500,nLvl:.45,nTyp:'highpass',nFrq:7000,nDec:.03,pan:.15}),
hatO:hat(.3,{mLvl:.6,mTun:1.4,mHp:7500,nLvl:.45,nTyp:'highpass',nFrq:7000,nDec:.28,pan:.15}),
tomL:tom(110,{wav:'triangle',pAmt:12,pDec:.35,tDec:.55,tCrv:.2,o2:.3,o2r:1.5,nLvl:.25,nFrq:3000,nDec:.08,sGate:.35,pan:-.35}),
tomM:tom(150,{wav:'triangle',pAmt:12,pDec:.32,tDec:.5,tCrv:.2,o2:.3,o2r:1.5,nLvl:.25,nFrq:3200,nDec:.08,sGate:.35}),
tomH:tom(210,{wav:'triangle',pAmt:12,pDec:.3,tDec:.45,tCrv:.2,o2:.3,o2r:1.5,nLvl:.25,nFrq:3500,nDec:.08,sGate:.35,pan:.35}),
cym:{mLvl:.9,mLo:.6,mTun:1.6,mHp:6000,mDec:2.2,nLvl:.35,nTyp:'highpass',nFrq:8000,nDec:1.8,sRoom:.2},
perc:{model:'fm',tLvl:.7,frq:880,o2r:3.5,fmI:2.5,fmDec:.15,tDec:.45,sRoom:.25,pan:.25},
shaker:shaker({nFrq:7500,nAtk:.018,nDec:.06,nCrv:.4,pan:-.25}),
},

'Gated 84':{
kick:{tLvl:1,frq:58,pAmt:20,pDec:.03,tDec:.3,tCrv:.35,cLvl:.5,cTyp:3,drv:.2},
snare:{tLvl:.8,frq:190,o2:.5,o2r:1.59,tDec:.16,tSpk:.4,nLvl:1.2,nTyp:'bandpass',nFrq:3500,nQ:.6,nHp:900,nDec:.24,nCrv:.6,sGate:.8},
rim:{tLvl:1,wav:'triangle',frq:480,o2:.6,o2r:3.5,tDec:.03,drv:.5,lvl:.6,sGate:.3},
clap:{nLvl:1.2,nTyp:'bandpass',nFrq:1300,nQ:1.2,nHp:700,nBur:3,nGap:.012,nDec:.3,sGate:.5},
hatC:hat(.04,{mLvl:.5,mTun:1.3,mHp:8500,nLvl:.7,nTyp:'highpass',nFrq:8500,nDec:.04}),
hatO:hat(.32,{mLvl:.5,mTun:1.3,mHp:8500,nLvl:.7,nTyp:'highpass',nFrq:8500,nDec:.3}),
tomL:tom(95,{wav:'triangle',pAmt:14,pDec:.55,tDec:.7,nLvl:.3,nFrq:2500,nDec:.1,sGate:.5,pan:-.4}),
tomM:tom(135,{wav:'triangle',pAmt:14,pDec:.5,tDec:.65,nLvl:.3,nFrq:2800,nDec:.1,sGate:.5}),
tomH:tom(185,{wav:'triangle',pAmt:14,pDec:.45,tDec:.6,nLvl:.3,nFrq:3200,nDec:.1,sGate:.5,pan:.4}),
cym:{mLvl:1,mLo:.7,mTun:1.2,mHp:4000,mDec:1.8,sGate:.2},
perc:cow808,shaker:shaker(),
},

'FM Labor':{
kick:{tLvl:1,frq:48,pAmt:24,pDec:.04,o2r:1,fmI:3,fmDec:.03,tDec:.5,drv:.2},
snare:{tLvl:.9,frq:210,o2r:1.41,fmI:4,fmDec:.08,tDec:.18,nLvl:.7,nTyp:'highpass',nFrq:2500,nDec:.15},
rim:{model:'fm',tLvl:1,frq:800,o2r:2.4,fmI:2,fmDec:.01,tDec:.04,lvl:.7},
clap:{nLvl:1.2,nTyp:'bandpass',nFrq:1200,nQ:1.2,nHp:800,nBur:4,nGap:.01,nDec:.25,sRoom:.15},
hatC:{model:'ch',tLvl:.7,frq:1530,o2r:2.73,fmI:9,fmDec:.1,tDec:.05,tfTyp:'highpass',tfFrq:6000,nLvl:.3,nTyp:'highpass',nFrq:9000,nDec:.04,dyn:.6},
hatO:{model:'oh',tLvl:.7,frq:1530,o2r:2.73,fmI:9,fmDec:.4,tDec:.4,tfTyp:'highpass',tfFrq:6000,nLvl:.3,nTyp:'highpass',nFrq:9000,nDec:.35,dyn:.6},
tomL:tom(100,{o2r:1,fmI:1.5,fmDec:.06,pAmt:5}),tomM:tom(140,{o2r:1,fmI:1.5,fmDec:.06,pAmt:5}),tomH:tom(190,{o2r:1,fmI:1.5,fmDec:.06,pAmt:5}),
cym:{model:'cy',tLvl:.6,frq:600,o2r:1.47,fmI:14,fmDec:1.5,tDec:2,tfTyp:'highpass',tfFrq:3000,mLvl:.5,mHp:5000,mDec:1.5},
perc:{model:'fm',tLvl:.8,frq:660,o2r:3.5,fmI:3,fmDec:.3,tDec:1.0,sRoom:.2},
shaker:shaker(),
},
};
function kitVoices(name){
const K=KITS[name]||KITS['Rom Pop'],D=G.DrumSynth.DEFAULTS,out={};
for(const s of SLOTS)out[s.id]=Object.assign({},D,{model:s.model,choke:s.choke||0},K[s.id]||{});
return out;
}
G.DrumKits={SLOTS,KITS,kitVoices};
})(typeof window!=='undefined'?window:globalThis);
