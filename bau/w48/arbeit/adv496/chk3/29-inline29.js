















(function(G){
'use strict';

const RES=[0,.1,.2,.3,.4,.5,.6,.7,.8,.85,.9,.95,1.2];
const Q24=[.47,1.37,1.86,2.49,3.31,4.43,6.1,8.85,14.3,19.8,24,26,26];
const Q12=[.41,.75,1.02,1.36,1.8,2.4,3.3,4.78,7.74,10.7,13,14,14];




const BPQ12=[.5,.56,.79,1.19,1.74,2.48,3.55,5.29,8.66,12.2,19.3,39.5,39.5],BPG12=[1,1.08,1.27,1.57,1.96,2.48,3.23,4.44,6,6,6,6,6];
const BPQ24=[.78,.83,1,1.32,1.81,2.54,3.59,5.32,8.74,12.2,19.3,39.5,39.5],BPG24=[.95,1.04,1.2,1.45,1.8,2.31,3.04,4.25,6,6,6,6,6];
const BPW12=[1,.864,.832,.836,.852,.875,.898,.924,.95,.963,.975,.987,1],BPW24=[1,.912,.865,.853,.861,.879,.901,.925,.95,.963,.975,.987,1];
const interp=(X,Y,x)=>{if(x<=X[0])return Y[0];for(let i=1;i<X.length;i++)if(x<=X[i])return Y[i-1]+(Y[i]-Y[i-1])*(x-X[i-1])/(X[i]-X[i-1]);return Y[Y.length-1];};
const dB=q=>20*Math.log10(q);
const mtof=n=>440*Math.pow(2,(n-69)/12);
const PWC=new WeakMap();
function pulseWave(c,w){
let m=PWC.get(c);if(!m)PWC.set(c,(m=new Map()));
const key=Math.round(Math.min(.95,Math.max(.05,w))*20);
if(m.has(key))return m.get(key);
const N=96,re=new Float32Array(N),im=new Float32Array(N),ww=key/20;
for(let n=1;n<N;n++){re[n]=2*Math.sin(2*Math.PI*n*ww)/(Math.PI*n);im[n]=2*(1-Math.cos(2*Math.PI*n*ww))/(Math.PI*n);}

let pw;try{pw=c.createPeriodicWave(re,im,{disableNormalization:true});}catch(e){pw=c.createPeriodicWave(re,im);}
m.set(key,pw);return pw;
}
const TYPE=['sawtooth',null,'triangle','sine'];



const WAVEG=[1.179,1,1,1],SQG=1.179,UNIG=1.4;
let TANH=null;
const tanhCurve=()=>{if(TANH)return TANH;TANH=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1;TANH[i]=Math.tanh(2.5*x)/Math.tanh(2.5);}return TANH;};

const uniCents=det=>(.25*det+.75*Math.pow(det,4))*180;
const uniOff=(u,n,det)=>(n===1?0:(u-(n-1)/2)/((n-1)/2)*uniCents(det));

function qFor(ft,res,which){
res=Math.min(Math.max(+res||0,0),1.2);
if(ft===0||ft===4)return which==='A'?dB(.54):dB(interp(RES,Q24,res));
if(ft===1||ft===5)return dB(interp(RES,Q12,res));
return interp(RES,ft===2?BPQ24:BPQ12,res);
}

const fcFor=(ft,res)=>(ft===2||ft===3?interp(RES,ft===2?BPW24:BPW12,Math.min(Math.max(+res||0,0),1.2)):1);






const CALR=[
[[0,.2,.4,.6,.8,.9,.925,.95,.975,1,1.05,1.1,1.15,1.2],[-.08,.04,.3,.35,.75,1.37,.8,.02,-1.39,-3.03,-5.6,-7.94,-9.52,-10.7]],
[[0,.2,.4,.6,.8,.9,.925,.95,.975,1,1.05,1.1,1.15,1.2],[.33,.77,1.25,1.58,2.2,2.92,3.02,3.08,2.87,2.55,1.33,-.42,-1.42,-2]],
[[0,.2,.4,.6,.8,.9,.95,.99],[-.44,-1.58,-1.92,-2.37,-2.31,5.27,12.03,12.34]],
[[0,.2,.4,.6,.8,.9,.95,.99],[-.03,-1.35,-1.53,-1.99,-1.67,5.9,12.63,12.92]],
[[0,.3,.6,.9],[-.54,-5.66,-7.69,-8.15]],
[[0,.3,.6,.9],[.71,-4.19,-7.2,-8.94]]];
const CALD=[[0,.25,.5,1],[0,.45,.88,1.99]],CALDX=[[0,.1,.25,.5,.75,1],[0,.16,.34,1.56,3.42,4.2]];
const calDrive=P=>{const d=Math.min(+P.drive||0,1),h=Math.min(1,Math.max(0,Math.log2(Math.max(+P.cutoff||800,1)/800)/Math.log2(5)));
return interp(CALD[0],CALD[1],d)+h*interp(CALDX[0],CALDX[1],d);};
const calFilt=P=>{const C=CALR[Math.min(5,Math.max(0,P.ftype|0))];return interp(C[0],C[1],Math.min(+P.res||0,1.2));};
const calTwin=eng=>eng==='analog'||eng==='fm6';


const WHR=[[[.9,.97,1.1,1.2],[.395,.395,.243,.243]],[[.9,.97,1.02,1.1,1.2],[.556,.556,.7,.88,.88]]];
function trimFor(P,shaped,eng){
const res=Math.min(+P.res||0,1.2),ft=P.ftype|0,k=4*Math.min(res,1.15),drv=.6*Math.pow(2,(+P.drive||0)*4);
if(shaped==null)shaped=P.drive>.02;
const pass=ft===4||ft===5?1:ft===2||ft===3?interp(RES,ft===2?BPG24:BPG12,res):1/(1+k);
const cf=calTwin(eng)?calFilt(P):0,cd=calTwin(eng)&&shaped?calDrive(P):0;
return{shaped,drv,cf:Math.pow(10,cf/20),trim:(shaped?1/Math.sqrt(drv):Math.sqrt(drv))/(1+P.drive*1.3)*(1+(+P.bass||0)*k)*pass*Math.pow(10,(cf+cd)/20)};
}
const peakFor=(P,vel)=>(+P.level||0)*(1-P.ampVel+P.ampVel*vel);




function fm6Macro(P){
const f=P.fm6,a=Math.round(+P.fmAtk||0),d=-Math.round(+P.fmDec||0),r=-Math.round(+P.fmRel||0);
if(!a&&!d&&!r)return f;
const cl=x=>Math.max(0,Math.min(99,x)),A=G.DXN&&G.DXN.ALGS[(f.alg|0)-1],car=k=>!A||A.car[k];
return Object.assign({},f,{ops:f.ops.map((op,k)=>{const dd=car(k)?d:0;return Object.assign({},op,{r:[cl(op.r[0]+a),cl(op.r[1]+dd),cl(op.r[2]+dd),cl(op.r[3]+r)]});})});
}


function fmxPtNative(P){
const X=P.fmx;if(!X||!Array.isArray(X.ops)||!G.DXN||!X.ops.some(o=>(o.amp&&o.amp.f==='pt')||(o.pit&&o.pit.f==='pt')))return null;
const perm=P.fm6&&P.fm6.perm,pt=[];
for(let j=0;j<6;j++){const o=X.ops[perm?perm.indexOf(j):j];pt.push(o?{a:G.DXN.ptc(o.amp,false),p:G.DXN.ptc(o.pit,true,o.pr)}:null);}
return pt;
}
const fmBypass=(P,engine)=>engine==='fm6'&&P.ftype<=1&&P.cutoff>=18000&&P.res<=.02&&P.fenv===0&&P.drive<=.01;
function source(c,P,engine,note,vel,cvOut,o){
o=o||{};
const nodes=[],srcs=[],starts=[],oscs=[],f=mtof(note),t0=o.t0||0,ny=c.sampleRate/2-100;
const G_=v=>{const g=c.createGain();g.gain.value=v;nodes.push(g);return g;};
const mix=G_(1);



const osc=(wave,freq,det,pw,pre)=>{
const x=c.createOscillator();
if(wave===1)x.setPeriodicWave(pulseWave(c,pw==null? .5:pw));else if(wave!=null)x.type=TYPE[wave]||'sawtooth';
x.frequency.value=Math.max(1,Math.min(freq,ny));if(det)x.detune.value=det;
if(cvOut)cvOut.connect(x.detune);
nodes.push(x);srcs.push(x);starts.push([x,0,pre||0]);return x;
};
const phase=(freq,zero)=>(zero?0:Math.random()/Math.max(1,freq));
if(engine==='wt'){
const wt=P.wt||{},frames=o.waves?(o.waves[wt.table]||o.waves.digital):null;
const pos=Math.min(1,Math.max(0,+wt.pos||0)),scan=+wt.scan||0,p1=Math.min(1,Math.max(0,pos+scan));
const lo=Math.min(pos,p1)*3,hi=Math.max(pos,p1)*3,scanning=Math.abs(p1-pos)>.002;
const wk=(k,p)=>Math.max(0,1-Math.abs(3*p-k));
for(let k=0;k<4&&frames;k++){
if(!(hi>k-1&&lo<k+1))continue;
const x=osc(null,f);x.setPeriodicWave(frames[k]);
const wg=G_(0);
if(!scanning)wg.gain.value=wk(k,pos);
else{
const N=32,cur=new Float32Array(N),TT=Math.max(+wt.scanTime||.8,.05);
for(let j=0;j<N;j++){const tt=j/(N-1)*TT;cur[j]=wk(k,Math.min(1,Math.max(0,pos+scan*(1-Math.exp(-tt/(TT/3))))));}
wg.gain.value=cur[0];
try{wg.gain.setValueCurveAtTime(cur,t0,TT);}catch(e){wg.gain.value=wk(k,pos);}
}
x.connect(wg);wg.connect(mix);
}
mix.gain.value=.85;
}else if(engine==='bm'&&P.bm&&typeof bmWave==='function'){

const A=G.SQBM.normBm(P.bm).a;
for(const k of['o1','o2']){const O=A[k],lv=Math.pow(O.e.l/99,2);if(!(lv>.001))continue;
const x=osc(null,f*Math.pow(2,(O.st+A.g.st)/12),O.tu);x.setPeriodicWave(bmWave(c,Math.max(0,Math.min(255,O.m+O.ds))));const g=G_(lv);x.connect(g);g.connect(mix);}
mix.gain.value=.5;
}else if(engine==='fm6'&&G.DXN&&P.fm6){

const fm=fm6Macro(P),n6=note+(fm.trans|0),pt=fmxPtNative(P);
const dx=G.DXN.voice(c,fm,n6,vel,t0,mix,cvOut,{bright:+P.fmBright||0,bite:+P.fmBite||0,pt,mac:{atk:+P.fmAtk||0,dec:+P.fmDec||0,rel:+P.fmRel||0}});
srcs.push(...dx.srcs);nodes.push(...dx.nodes);

const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=5;hp.Q.value=Math.SQRT1_2;nodes.push(hp);mix.connect(hp);
return{out:hp,srcs,nodes,starts,oscs,dx,rt:G.DXN.releaseTime(fm,n6,vel,pt)};
}else if(engine==='fm2'){
const fm=P.fm2||{ratio:2,index:3,modDecay:.3,modSus:.2},mf=f*fm.ratio,I=fm.index*mf;
const mod=osc(3,mf),mg=G_(0),car=osc(3,f);
mg.gain.setValueAtTime(I,t0);mg.gain.setTargetAtTime(I*fm.modSus,t0,Math.max(fm.modDecay,.005)/3);
mod.connect(mg);mg.connect(car.frequency);car.connect(mix);
mix.gain.value=.85;
}else{
for(let k=1;k<=3;k++){
const lvl=+P['o'+k+'lvl'];if(!(lvl>.001))continue;
const ratio=Math.pow(2,(P['o'+k+'oct']|0)+(P['o'+k+'semi']|0)/12),det=+P['o'+k+'fine']||0;
const nP=Math.max(1,Math.min(7,P['o'+k+'uni']|0||1)),n=k===1?Math.min(3,nP):1;
const gf=(WAVEG[P['o'+k+'w']|0]||1)*(nP>1?UNIG:1)/Math.sqrt(n),g=G_(lvl*.5*gf),xs=[];
for(let u=0;u<n;u++){const x=osc(P['o'+k+'w']|0,f*ratio,det+uniOff(u,n,P.uniDet),P['o'+k+'pw'],phase(f*ratio,P.reset&&u===0));x.connect(g);xs.push(x);}
g.connect(mix);oscs.push({k,xs,g,n,f,gf});
}
if(P.subLvl>.001){
const s=c.createOscillator();s.type=P.subW===1?'sine':'square';s.frequency.value=f/(P.subOct>=2?4:2);
if(cvOut)cvOut.connect(s.detune);nodes.push(s);srcs.push(s);starts.push([s,0,phase(s.frequency.value,P.reset)]);
const gf=P.subW===1?1:SQG,g=G_(P.subLvl*.5*gf);s.connect(g);g.connect(mix);oscs.push({k:'sub',xs:[s],g,gf});
}
if(P.noise>.001&&o.noise){
const n=c.createBufferSource();n.buffer=o.noise;n.loop=true;nodes.push(n);srcs.push(n);starts.push([n,Math.random()*Math.max(0,o.noise.duration-.2)]);
const g=G_(P.noise*.5*.8);n.connect(g);g.connect(mix);oscs.push({k:'noise',xs:[],g,gf:.8});
}
}

const dc=c.createBiquadFilter();dc.type='highpass';dc.frequency.value=5;dc.Q.value=Math.SQRT1_2;nodes.push(dc);mix.connect(dc);
return{out:dc,srcs,nodes,starts,oscs,mix};
}

function tail(c,P,note,vel,srcOut,dest,cvOut,o){
o=o||{};
const nodes=[],srcs=[];
const G_=v=>{const g=c.createGain();g.gain.value=v;nodes.push(g);return g;};
const res=Math.min(+P.res||0,1.2),ft=P.ftype|0,byp=!!o.bypass,T=byp?{shaped:false,drv:1,trim:1,cf:1}:trimFor(P,null,o.eng);
const trim=G_(T.trim);
let pre=srcOut;
if(T.shaped){
const dg=G_(T.drv/2.5),ws=c.createWaveShaper();ws.curve=tanhCurve();ws.oversample='none';nodes.push(ws);
srcOut.connect(dg);dg.connect(ws);pre=ws;
}
pre.connect(trim);
const fA=c.createBiquadFilter();nodes.push(fA);let fB=null;
const base=Math.min(Math.max(P.cutoff*fcFor(ft,res)*Math.pow(2,P.kt*(note-60)/12),20),c.sampleRate*.45);
if(ft===0||ft===4){
fB=c.createBiquadFilter();nodes.push(fB);
fA.type=fB.type=ft===0?'lowpass':'highpass';fA.Q.value=qFor(ft,res,'A');fB.Q.value=qFor(ft,res,'B');
}else if(ft===1||ft===5){fA.type=ft===1?'lowpass':'highpass';fA.Q.value=qFor(ft,res);}
else{fA.type='bandpass';fA.Q.value=qFor(ft,res);}
fA.frequency.value=base;if(fB)fB.frequency.value=base;

const fe=o.mkConst?o.mkConst(0):(()=>{const n=c.createConstantSource();n.offset.value=0;return{node:n,offset:n.offset,out:n,extra:null};})();
nodes.push(fe.node);if(fe.extra)nodes.push(fe.extra);srcs.push(fe.node);
const fenvGain=G_(P.fenv*7200*(1-P.fvel+P.fvel*vel));fe.out.connect(fenvGain);
const ktGain=G_(P.kt);if(cvOut)cvOut.connect(ktGain);
for(const F of fB?[fA,fB]:[fA]){fenvGain.connect(F.detune);ktGain.connect(F.detune);}

if(res>.9&&ft<=1&&!byp){
const w=c.createOscillator();w.frequency.value=base;fenvGain.connect(w.detune);ktGain.connect(w.detune);nodes.push(w);srcs.push(w);
const wh=calTwin(o.eng)?interp(WHR[ft][0],WHR[ft][1],res):1;
const wa=Math.min(1,(res-.9)*4)*.04*wh,wg=G_(wa);w.connect(wg);wg.connect(fB||fA);


if(calTwin(o.eng)&&res>1&&o.t0!=null){wg.gain.value=0;wg.gain.setValueAtTime(0,o.t0);wg.gain.setTargetAtTime(wa,o.t0,Math.min(.15,.0022/(res-1)));}
}
const vca=G_(0),post=G_(1);
if(byp)trim.connect(vca);
else{trim.connect(fA);if(fB){fA.connect(fB);fB.connect(vca);}else fA.connect(vca);}
vca.connect(post);
let out=post;

const nt=o.natTrim>0&&Math.abs(o.natTrim-1)>1e-4?o.natTrim:1;


if((o.pan||o.unity)&&c.createStereoPanner){const pn=c.createStereoPanner();pn.pan.value=Math.max(-1,Math.min(1,o.pan||0));nodes.push(pn);
if(o.unity||nt!==1){const k=G_((o.unity?Math.SQRT2:1)*nt);post.connect(k);k.connect(pn);}else post.connect(pn);out=pn;}
else if(nt!==1){const k=G_(nt);post.connect(k);out=k;}
out.connect(dest);
return{nodes,srcs,vca,post,fenvSrc:fe,fenvGain,ktGain,fA,fB,trim,shaped:T.shaped,peak:peakFor(P,vel),base};
}

G.NativeVoice={source,tail,pulseWave,qFor,fcFor,trimFor,peakFor,uniOff,mtof,RES,Q24,Q12,fm6Macro,fmBypass};
})(window);
