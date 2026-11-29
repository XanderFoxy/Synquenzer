
const KSX=(()=>{
const CSS=`
.kscard{position:fixed;z-index:45;left:8px;right:8px;max-width:520px;margin:0 auto;box-sizing:border-box;background:linear-gradient(#24272e,#17191e);border:1px solid var(--amber);border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.6);padding:2px 8px 8px 10px;color:var(--text);display:flex;flex-direction:column;overflow:hidden}.kscard.ld{width:min(400px,47vw);max-width:none;margin:0}.kscard.ld.r{left:auto;right:8px}.kscard.ld.l{left:8px;right:auto}.kscard .ksh{display:flex;align-items:center;gap:4px;min-height:44px;flex:none}.kscard .kst{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;justify-content:center;line-height:1.15}.kscard .kst small{font:700 10.5px/1.2 var(--font-ui);letter-spacing:.1em;color:var(--amber);text-transform:uppercase;white-space:nowrap}.kscard .kst b{font:700 12.5px/1.15 var(--font-ui);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.kscard .kss{flex:none;padding:2px 6px;border-radius:9px;border:1px solid var(--line);font:700 10px/1.2 var(--font-ui);letter-spacing:.06em;text-transform:uppercase;color:var(--text-dim)}.kscard .kss.ok{color:#35d07f;border-color:#35d07f;font-size:13px;letter-spacing:0}.kscard button{min-height:44px;min-width:44px;padding:0 8px;font:700 12.5px/1.1 var(--font-ui)}.kscard .ksh button{flex:none;width:44px;padding:0}.kscard .ksbody{flex:1 1 auto;overflow-y:auto;min-height:0;display:flex;flex-direction:column;gap:5px}.kscard.fold .ksbody{display:none}.kscard .kl{flex:none;font:700 10.5px/1 var(--font-ui);letter-spacing:.08em;text-transform:uppercase;color:var(--text-dim)}.kscard .ksab,.kscard .ksact{display:flex;align-items:center;gap:6px}.kscard .ksact{flex:none;padding-top:5px}.kscard.fold .ksact{display:none}.kscard .ksab button,.kscard .ksact button{flex:1 1 0;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kscard .ksab button.on{border-color:var(--amber);color:var(--amber)}.kscard .ksab button{white-space:normal;line-height:1.1;padding:0 4px}.kscard .kshear{font:500 11.5px/1.3 var(--font-ui);color:var(--text-dim);min-height:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kscard .kshear.on{color:var(--amber)}.kscard .kstask{font:600 13.5px/1.35 var(--font-ui)}.kscard .ksgw{position:relative}.kscard canvas.ksg{width:100%;height:64px;display:block;border-radius:6px;background:rgba(0,0,0,.3)}.kscard .ksleg{font:500 10.5px/1.2 var(--font-ui);color:var(--text-dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kscard .ksleg i{font-style:normal;color:var(--amber)}.kscard .ksfb{display:flex;align-items:center;gap:8px;font:600 13px/1.35 var(--font-ui)}.kscard .ksfb span{flex:1 1 auto;min-width:0}.kscard .ksfb.ok{color:#35d07f}.kscard .ksfb button{flex:none}.kscard .kstip{font:500 12.5px/1.35 var(--font-ui);background:rgba(255,178,46,.1);border-radius:6px;padding:4px 8px}.kscard .kstip[hidden]{display:none}.kscard .ksab+.ksab{margin-top:-1px}.kscard .ksfb button[data-a="meas"]{border-color:var(--amber);color:var(--amber)}.kscard .ksfb button[data-a="meas"]:disabled{opacity:.6}.ksring{position:fixed;z-index:46;pointer-events:none;border:2px solid var(--amber);border-radius:10px;box-shadow:0 0 0 3px rgba(255,178,46,.22),0 0 16px 3px var(--amber-glow);animation:kspulse 1.1s ease-in-out infinite}.ksring .ksrl{position:absolute;left:-2px;bottom:100%;margin-bottom:3px;max-width:62vw;padding:2px 6px;border-radius:6px;background:var(--amber);color:#111;font:700 11px/1.2 var(--font-ui);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ksring.lb .ksrl{bottom:auto;top:100%;margin:3px 0 0}@keyframes kspulse{0%,100%{opacity:1}50%{opacity:.5}}.pop.ksb{width:min(560px,calc(100vw - 16px))}.ksb .ksbd{padding:4px 10px 12px}.ksb .ksin{font:500 13px/1.4 var(--font-ui);color:var(--text-dim);margin:0 0 8px}.ksb .ksgo{display:block;width:100%;min-height:48px;margin:0 0 6px;font:700 14px/1.2 var(--font-ui);border-color:var(--amber);color:var(--amber)}.pop.ksnt{max-width:min(340px,calc(100vw - 32px))}.pop.ksnt p{margin:2px 2px 12px;font:600 14px/1.35 var(--font-ui)}.pop.ksnt .nw{white-space:nowrap}.pop.ksnt .savrow .mbtn{min-height:48px;min-width:112px;font-weight:700}.pop.ksnt .savrow .mbtn.go{border-color:var(--amber);color:var(--amber)}.pop.kstake > .ux1-hd > .ux1-px{width:44px;height:44px;top:-10px}.ksb h4{margin:10px 0 6px;font:700 12px/1.2 var(--font-ui);letter-spacing:.08em;text-transform:uppercase;color:var(--amber)}.ksb h4 small{margin-left:6px;font:600 11px/1.2 var(--font-ui);letter-spacing:0;text-transform:none;color:var(--text)}.ksb .ksl{display:flex;align-items:center;gap:8px;width:100%;min-height:52px;padding:6px 12px;margin:0 0 6px;text-align:left;border-radius:var(--r-s);background:var(--chassis-2);border:1px solid var(--line)}.ksb .ksl span{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:2px}.ksb .ksl b{font:700 14px/1.15 var(--font-ui)}.ksb .ksl small{font:500 12px/1.3 var(--font-ui);color:var(--text-dim)}.ksb .ksl i{flex:none;width:22px;text-align:center;font:700 16px/1 var(--font-ui);font-style:normal;color:#35d07f}.ksb .ksl.foc{border-color:var(--amber)}.ksb .ksl.cur{box-shadow:inset 0 0 0 1px var(--amber)}.ksb h5{margin:12px 0 6px;font:700 11px/1.2 var(--font-ui);letter-spacing:.08em;text-transform:uppercase;color:var(--text-dim)}.ksb .ksl.ksr{min-height:46px;padding:4px 12px}.kscard .ksact button.w2{white-space:normal;line-height:1.1;text-overflow:clip}.kscard .ksact button.on{border-color:var(--amber);color:var(--amber)}
`;
let cssOn=false;
const css=()=>{if(cssOn)return;cssOn=true;try{const s=document.createElement('style');s.id='ks-css';s.textContent=CSS;document.head.appendChild(s);}catch(e){logErr(e);}};
const dec=(v,d)=>(v<0?MINUS:'')+fmtDec(Math.abs(v),d==null?1:d).replace(/,0$/,'');
const dB=v=>(v<=-90?'stumm':dec(v,1)+' dB');
const hz=f=>fmtVal('hz',f);
const oct=(a,b)=>Math.log2(Math.max(1e-6,a)/Math.max(1e-6,b));
const SRATE=()=>(AU.ctx&&AU.ctx.sampleRate)||48000;
const CRB=16;
function coefs(a,d,s,r,curve,sr){
const rA=0.02+2*(1-curve)*(1-curve),rDR=Math.pow(10,-4+3.5*(1-curve));
const k=(t,ratio)=>Math.exp(-Math.log((1+ratio)/ratio)/Math.max(1,t*sr));
const E={aC:k(a,rA),aT:1+rA,dC:k(d,rDR),dT:s-rDR,rC:k(r,rDR),rT:-rDR,s};
E.aCB=Math.pow(E.aC,CRB);E.dCB=Math.pow(E.dC,CRB);E.rCB=Math.pow(E.rC,CRB);
return E;
}
function calc(P,o,mods){
o=o||{};const sr=SRATE(),note=o.note==null?48:o.note,vel=o.vel==null?100/127:o.vel,gate=o.gate||1,dur=o.dur||2;
const tk=(s,b)=>(+P[b]>0?+P[b]*60/Math.max(20,S.bpm||120):+P[s]);
const A=coefs(tk('aA','ksAa'),tk('aD','ksAd'),+P.aS,tk('aR','ksAr'),P.aCurve==null? .5:+P.aCurve,sr),F=coefs(tk('fA','ksFa'),tk('fD','ksFd'),+P.fS,tk('fR','ksFr'),P.fCurve==null? .5:+P.fCurve,sr);
const mr=d=>(mods||[]).filter(m=>m.src==='menv'&&m.dst===d).reduce((s,m)=>s+(+m.amt||0),0);
const ma=mr('pitch'),mf=mr('fenv'),mc=mr('cutoff'),mv=mr('amp');
const pe=+P.ksPe||0;
const M=ma||mf||mc||mv||pe?coefs(+P.ksMa>0?tk('mA','ksMa'):P.mA==null? .001:+P.mA,+P.ksMd>0?tk('mD','ksMd'):P.mD==null? .5:+P.mD,+P.mS||0,+P.ksMr>0?tk('mR','ksMr'):P.mR==null? .5:+P.mR,P.mCurve==null? .5:+P.mCurve,sr):null;
const nb=Math.ceil(dur*sr/CRB),gB=Math.round(gate*sr/CRB),fo=new Float32Array(nb),ao=new Float32Array(nb),so=new Float32Array(nb),mo=new Float32Array(nb);
const eb=(E,st,x)=>{if(st===1){x=E.aT+(x-E.aT)*E.aCB;if(x>=1)return[1,2];}else if(st===2){x=E.dT+(x-E.dT)*E.dCB;if(x<=E.s)return[E.s,3];}
else if(st===3)x+=(E.s-x)*.2;else if(st===4){x=E.rT+(x-E.rT)*E.rCB;if(x<=0)return[0,0];}return[x,st];};
let fs=1,f=0,as=1,a=0,ms=1,m=0;
for(let b=0;b<nb;b++){
if(b===gB){if(fs)fs=4;if(as)as=4;if(ms)ms=4;}
if(fs===1){f=F.aT+(f-F.aT)*F.aCB;if(f>=1){f=1;fs=2;}}
else if(fs===2){f=F.dT+(f-F.dT)*F.dCB;if(f<=F.s){f=F.s;fs=3;}}
else if(fs===3)f+=(F.s-f)*.2;
else if(fs===4){f=F.rT+(f-F.rT)*F.rCB;if(f<=0){f=0;fs=0;}}
fo[b]=f;
if(M){[m,ms]=eb(M,ms,m);so[b]=(ma*24+pe)*m;mo[b]=m;}
for(let n=0;n<CRB;n++){
if(as===1){a=A.aT+(a-A.aT)*A.aC;if(a>=1){a=1;as=2;}}
else if(as===2){a=A.dT+(a-A.dT)*A.dC;if(a<=A.s){a=A.s;as=3;}}
else if(as===3)a+=(A.s-a)*.002;
else if(as===4){a=A.rT+(a-A.rT)*A.rC;if(a<=0){a=0;as=0;}}
}
if(as===0||(as===3&&A.s<=0&&a<1e-4)){a=0;as=0;}
ao[b]=a;
}
const velF=1-(+P.fvel||0)+(+P.fvel||0)*vel,cut0=69+12*Math.log2(Math.max(20,+P.cutoff)/440)+(+P.kt||0)*(note-60),fe=+P.fenv||0;
const ib=t=>Math.min(nb-1,Math.max(0,Math.round(t*sr/CRB)));
const hzB=b=>440*Math.pow(2,(Math.max(0,cut0+Math.max(-1,Math.min(1,fe+mf*mo[b]))*72*fo[b]*velF+mc*120*mo[b])-69)/12);
const dbB=b=>{const a=ao[b]*Math.max(0,1+mv*mo[b]);return a>1e-6?20*Math.log10(a):-120;};
return{nb,gate,dur,dt:CRB/sr,fo,ao,so,mo,ma,pe,cut0,velF,fe,ib,hzB,dbB,hz:t=>hzB(ib(t)),db:t=>dbB(ib(t)),st:t=>so[ib(t)],
minHz(t0,t1){let m=1e9;for(let b=ib(t0);b<=ib(t1);b++)m=Math.min(m,hzB(b));return m;},
downAt(lim,t0){for(let b=ib(t0||0);b<nb;b++)if(Math.abs(so[b])<=lim)return b*CRB/sr;return null;}};
}
const NAME=n=>('Schule: '+n).slice(0,32);
const isRt=k=>k.indexOf(':')>0;
const rtOf=(snd,k)=>{const[s,d]=k.split(':');return(snd.mods||[]).find(m=>m.src===s&&m.dst===d)||null;};
function getV(snd,k){if(isRt(k)){const m=rtOf(snd,k);return m?+m.amt||0:0;}const v=sndGet(snd,k);return v===undefined&&typeof KS4N!=='undefined'&&k in KS4N?KS4N[k]:v;}
function patch(snd,o){
for(const k in o){
const v=o[k];
if(k==='lvDb'){snd.p.level=clamp((+snd.p.level||.3)*Math.pow(10,v/20),.001,4);continue;}
if(typeof KS4N!=='undefined'&&k in KS4N&&(/^ks[AFM][adr]$/.test(k)?!(v>0):v===KS4N[k])){for(const q of k==='ksF2'?KS4_F2:[k])delete snd.p[q];continue;}
if(isRt(k)){const[s,d]=k.split(':');snd.mods=(snd.mods||[]).filter(m=>!(m.src===s&&m.dst===d));if(v)snd.mods.push({src:s,dst:d,amt:v});}
else if(k.startsWith('fx.')){const ps=k.slice(3).split('.');let o2=snd.fx=snd.fx||{};while(ps.length>1){const q=ps.shift();o2=o2[q]=Object.assign({},o2[q]||{});}o2[ps[0]]=v;}
else snd.p[k]=v;
}
return snd;
}
function setV(t,k,v){
if(typeof KS4N!=='undefined'&&k in KS4N){
const s=S.tracks[t].sound,tkt=/^ks[AFM][adr]$/.test(k),was=JSON.stringify(Object.keys(s.p).filter(q=>/^ks/.test(q)));
if(tkt?!(v>0):v===KS4N[k])ks4Drop(t,k==='ksF2'?KS4_F2:[k]);else if(k==='ksF2')ks4F2Typ(t,v);else ks4Set(t,k,v);
if(was!==JSON.stringify(Object.keys(s.p).filter(q=>/^ks/.test(q)))&&R.editor==='synth'&&R.selT===t)safeRebuild(openEditor);
return v;
}
if(!isRt(k)){
const sy=/^l[12]sync$/.test(k),was=sy?+S.tracks[t].sound.p[k]>0:false,r=setP(t,k,v);
if(sy&&was!==(+S.tracks[t].sound.p[k]>0)&&R.editor==='synth'&&R.selT===t)safeRebuild(openEditor);
return r;
}
const snd=S.tracks[t].sound,m=rtOf(snd,k),had=!!m;
if(m&&v)m.amt=v;else patch(snd,{[k]:v});
rebuildNativeLfos(t);UI.sndVer++;UI.dirty.strip=true;markDirty();
try{if(ED.mxList&&ED.mxList.isConnected){if(had!==!!v){if(ED.mxBuild)safeRebuild(ED.mxBuild);}else for(const r of ED.mxList.querySelectorAll('.modrow'))if(r._draw)r._draw();}}catch(e){}
return v;
}
function va(p,n,fx,mods){
const b=factorySound(INIT_IDS.analog);
const P=Object.assign({},b.p,{analog:0,o2fine:0,o2lvl:0,o3lvl:0,noise:0,subLvl:0,drive:.1,fvel:.2,ampVel:.6,mw:0},p);
const s=SQStore.normalizeSound({engine:'analog',name:NAME(n),cat:'eigene',p:P,mods:mods||[],fx:Object.assign({},b.fx,{rev:.08,dly:0,drive:0},fx)});
s.origin=null;s.id=null;return s;
}
const PAGE={};for(const k of['aA','aD','aS','aR','aCurve'])PAGE[k]=['env','amp'];for(const k of['fA','fD','fS','fR','fCurve'])PAGE[k]=['env','flt'];
for(const k of['mA','mD','mS','mR','mCurve'])PAGE[k]=['env','mod'];for(const k of['ftype','cutoff','res','drive','fenv','kt','fvel','bass','lq'])PAGE[k]=['filter','ctl'];
for(const n of[1,2,3])for(const k of['w','oct','semi','fine','lvl','pw','uni'])PAGE['o'+n+k]=['osc','o'+n];
for(const k of['noise','subLvl','level'])PAGE[k]=['osc','mix'];
for(const n of[1,2])for(const k of['shape','rate','sync','fade','retrig'])PAGE['l'+n+k]=['lfo','l'+n];
PAGE.kfSh1=['lfo','l1'];PAGE.kfSh2=['lfo','l2'];for(const k of['fx.rev','fx.dly','fx.drive','fx.vol'])PAGE[k]=['fx','spur'];
for(const k of['kfNc','kfRm','subW','subOct'])PAGE[k]=['osc','mix'];for(const k of['mode','poly','glide','uniDet','uniMix','uniWidth','spread','ampVel'])PAGE[k]=['osc','voice'];
for(const k of['fx.chorus.mode','fx.chorus.mix'])PAGE[k]=['fx','chorus'];
for(const[pre,sub]of[['A','amp'],['F','flt'],['M','mod']]){for(const x of'adr')PAGE['ks'+pre+x]=['env',sub];const lo=pre.toLowerCase();PAGE['ks4t'+lo]=PAGE['ks4t'+lo+'q']=['env',sub];}
for(const n of[1,2])for(const k of['ksR'+n,'ksR'+n+'k','ksR'+n+'q','ksG'+n])PAGE[k]=['lfo','l'+n];
for(const k of['ksF2','ksF2w','ksF2c','ksF2r','ksF2m','ksF2q','ksF2e'])PAGE[k]=['filter','f2'];PAGE.ksPe=PAGE.ks4mD=['osc','voice'];
const TABN={osc:'OSZ',filter:'FILTER',env:'HÜLLK.',lfo:'LFO',mod:'MOD',fx:'FX'},SUBN={amp:'LAUTST.-HÜLLK.',flt:'FILTER',mod:'MOD',ctl:'REGLER',mix:'MIX',l1:'LFO 1',l2:'LFO 2',spur:'SPUR',f2:'FILTER 2',
o1:'OSZ 1',o2:'OSZ 2',o3:'OSZ 3',voice:'STIMME',chorus:'CHORUS'};
const LBL={aA:'Amp-ATTACK',aD:'Amp-DECAY',aS:'Amp-SUSTAIN',aR:'Amp-RELEASE',aCurve:'Amp-KURVE',fA:'Filter-ATTACK',fD:'Filter-DECAY',fS:'Filter-SUSTAIN',
fR:'Filter-RELEASE',fenv:'Hüllk.-Menge',cutoff:'Cutoff',ftype:'Typ',res:'Resonanz',kt:'Keytrack',mA:'Hüllk. 2 ATTACK',mD:'Hüllk. 2 DECAY',mS:'Hüllk. 2 SUSTAIN',
mCurve:'Hüllk. 2 KURVE',noise:'Rauschen','fx.dly':'Echo','fx.rev':'Hall',l1sync:'LFO 1 TAKT',l1rate:'LFO 1 TAKT',kfSh1:'S&H in der Tonart',
'menv:pitch':'Menge Tonhöhe','lfo1:pitch':'Menge Tonhöhe','lfo1:cutoff':'Menge Cutoff',o1lvl:'Osz 1 Anteil',o1w:'Osz 1 Welle',
fCurve:'Filter-KURVE',mR:'Hüllk. 2 RELEASE',l1shape:'LFO 1 Form',l2shape:'LFO 2 Form',l2sync:'LFO 2 TAKT',l2rate:'LFO 2 TAKT',kfNc:'Rauschfarbe',kfRm:'Ring',
o1uni:'Osz 1 Unison',o3lvl:'Osz 3 Anteil',mode:'Modus','fx.drive':'Drive (FX)','fx.chorus.mode':'Chorus',drive:'Drive',l2fade:'LFO 2 Einblenden',
ks4tm:'Hüllk. 2 TAKT',ksMa:'Hüllk. 2 ATTACK',ksMd:'Hüllk. 2 DECAY',ksMr:'Hüllk. 2 RELEASE',ksR1:'LFO 1 Raster',ksG1:'LFO 1 Glätten',ksR2:'LFO 2 Raster',ksG2:'LFO 2 Glätten',
ksF2:'Filter 2',ksF2w:'Filter 2 Weg',ksF2c:'Filter 2 Cutoff',ksF2r:'Filter 2 Resonanz',ksF2m:'Filter 2 Anteil',ksF2q:'Filter 2 Menge von',ksF2e:'Filter 2 Menge',ksPe:'Tonh.-Hk.'};
const RTN=k=>{const[s,d]=k.split(':');return(MSRC[s]?MSRC[s].l:s)+' → '+(MDST[d]?MDST[d].l:d);};
const lbl=k=>LBL[k]||LBL[k.split('|')[0]]||(isRt(k)?RTN(k):PD[k]?PD[k].l:k);
const lblI=k=>(isRt(k)?RTN(k):/^l[12]rate$/.test(k)?'LFO '+k[1]+' Rate':lbl(k));
const val=(k,v)=>(k==='ftype'?FTYPE_LBL[v|0]:isRt(k)?fmtVal('bip',toKnobAmt(k.split(':')[1],v)):/^l[12]shape$/.test(k)?LFO_SHAPE_NAME[v|0]
:/^ksR[12]$/.test(k)?(v>=3?(v|0)+' Stufen':['aus','Halbton','Quinte + Oktave'][v|0]):k==='ksF2'?(v?KS4_FT[v|0]:'aus'):k==='ksF2w'?(v?'parallel':'in Reihe'):k==='ksF2q'?KS4_Q[v|0]
:/^ks[AFM][adr]$/.test(k)&&!(v>0)?'FREI'
:k==='mode'?['POLY','MONO','LEGATO'][v|0]:typeof v==='string'?(v==='off'?'aus':v)
:PD[k]&&!PD[k].fmt&&PD[k].vals&&PD[k].vals.join()==='0,1'?(v?'an':'aus'):PD[k]?fmtVal(PD[k].fmt,v):String(v));
const NN=n=>{try{return noteLabel(n);}catch(e){return String(n);}};
const KS2PH={
riff:()=>[57,60,64,69,64,60,57,60].map((n,k)=>[k*.25,.2,n,.8]),
stab:()=>[0,.75,1.5].flatMap(t=>[57,60,64].map(n=>[t,.3,n,.8])),
arp:()=>[48,55,60,63,60,55,51,55,48,55,60,63,60,55,51,55].map((n,k)=>[k*.125,.1,n,.8]),
three:n=>[[0,.6,n,.8],[.7,.6,n===60?67:72,.8],[1.4,.55,n===60?72:74,.8]],
eighths:n=>[0,1,2,3,4,5,6,7].map(k=>[k*.25,.2,n+(k%4===3?12:0),.8]),
wind:n=>[[0,2.2,n,.8]],
riserB:()=>(16*60/Math.max(20,S.bpm||120)<=10?4:2),
riserT:()=>KS2PH.riserB()*4*60/Math.max(20,S.bpm||120),
r8T:()=>8*4*60/Math.max(20,S.bpm||120),
};
const fnv=x=>(typeof x==='function'?x():x);
const KS2BAUCH=.18;
const CH=[{k:1,n:'Zwei Hüllkurven, zwei Aufgaben',pg:['env']},{k:2,n:'Plus und Minus',pg:['filter']},
{k:3,n:'Filtertypen',pg:['filter','fx']},{k:4,n:'Resonanz und Eigenschwingung',pg:['filter','osc']},{k:5,n:'Bewegung: Tonhöhe, LFO, S&H',pg:['lfo','mod']}];
const LES=[
{id:'L1',ch:1,n:'Hell ist nicht laut',sub:'Amp gegen Filter: warum man die Filteröffnung nicht hört',short:'Hell ist nicht laut',tasks:[{
start:()=>va({o1w:0,o2w:0,o2lvl:.85,o2fine:7,ftype:0,cutoff:200,res:.2,kt:.3,fenv:.5,fA:.6,fD:1,fS:.3,fR:.4,fCurve:.5,aA:.002,aD:.3,aS:0,aR:.2,aCurve:.5},'Hell ist nicht laut'),
page:['env','amp'],rings:['aD','aS','fA'],
ab:[['Amp kurz',{}],['Amp hält',{aA:.005,aD:.3,aS:1,aR:.4}]],
ph:[[0,1.5,48,.8],[1.8,1.1,43,.8]],
task:'Sorg dafür, dass man die Filteröffnung hört.',
calc:{gate:1,dur:2},
check(C){
let mx=0,dn=0;const h0=C.hz(0);
for(let b=0;b<=C.ib(C.gate);b++){const o=oct(C.hzB(b),h0);mx=Math.max(mx,o);dn=Math.max(dn,-o);}
if(mx<.3)return{ok:false,v:null,msg:dn>=.3?'✗ Hüllk.-Menge im Minus – das Filter schließt statt aufzugehen. Hüllk.-Menge ins Plus.':'Das Filter bewegt sich kaum – Hüllk.-Menge wieder ins Plus.'};
let b23=0;for(let b=0;b<=C.ib(C.gate);b++)if(oct(C.hzB(b),h0)>=mx*2/3){b23=b;break;}
const t=b23*C.dt,d=C.dbB(b23);
return d>=-12?{ok:true,v:d,t23:t,msg:'✓ Geschafft – bei zwei Dritteln der Filteröffnung ('+dec(t,2)+' s) klingt der Ton noch mit '+dB(d)+' (Ziel ≥ −12 dB).'}
:{ok:false,v:d,t23:t,msg:'✗ Bei zwei Dritteln der Filteröffnung ('+dec(t,2)+' s): '+dB(d)+' (Ziel ≥ −12 dB) – der Ton ist zu früh weg.'};
},
zones(C,r){return r&&r.t23!=null?[{ax:'db',t0:Math.max(0,r.t23-.05),t1:r.t23+.05,y0:-12,y1:0}]:[];},
tips:['Der Ton ist weg, bevor das Filter aufgeht. Wer hält den Ton?','Amp-SUSTAIN ab etwa 30 % – oder Amp-DECAY ab etwa 1,5 s – oder Filter-ATTACK kürzer.'],
sol:{aS:.7},
merk:'Filter = hell/dunkel. Amp = laut/leise. Du hörst nur, was die Amp-Hüllkurve hält.'}]},
{id:'L2',ch:1,n:'Aus dem Nichts – ohne Klick',sub:'Fläche langsam einblenden, Bass ohne Knacken',short:'Aus dem Nichts',tasks:[{
start:()=>va({o1w:1,o1pw:.5,subLvl:.35,cutoff:1300,res:.18,drive:.1,kt:.4,fenv:.15,fA:.5,fD:1.6,fS:.6,fR:1.8,aA:.001,aD:1.4,aS:.85,aR:1.9,ampVel:.25,spread:.2,poly:6,level:.19},
'Aus dem Nichts',{rev:.2,chorus:{mode:'I',mix:1,rate:1,depth:1}}),
page:['env','amp'],rings:['aA','aCurve','aR'],
ab:[['Attack 0',{aA:.001}],['Attack 1,8 s',{aA:1.8}]],
ph:[[0,2.6,48,.75],[0,2.6,51,.7],[0,2.6,55,.7]],
task:'Lass die Fläche in etwa 1,5 s aus dem Nichts kommen.',
calc:{gate:2,dur:2.5},
check(C){
const a=C.db(.1),b=C.db(1.5);
if(a>-18)return{ok:false,v:a,a,b,msg:'✗ Bei 0,1 s schon '+dB(a)+' – der Anfang ist zu laut (Ziel ≤ −18 dB). Amp-ATTACK länger.'};
if(b<-3)return{ok:false,v:b,a,b,msg:'✗ Bei 1,5 s erst '+dB(b)+' – die Fläche kommt zu spät (Ziel ≥ −3 dB). Amp-ATTACK etwas kürzer.'};
return{ok:true,v:b,a,b,msg:'✓ Geschafft – bei 0,1 s '+dB(a)+' (Ziel ≤ −18), bei 1,5 s '+dB(b)+' (Ziel ≥ −3).'};
},
zones(){return[{ax:'db',t0:0,t1:.1,y0:-48,y1:-18},{ax:'db',t0:1.45,t1:1.55,y0:-3,y1:0}];},
tips:['Leise → laut kann nur die Amp-Hüllkurve. Das Filter macht nur dunkel → hell.','Amp-ATTACK auf etwa 1,5 s. KURVE weiter links = der Anfang bleibt länger leise.'],
sol:{aA:1.6},
merk:'Das Filter kann dunkel → hell. Leise → laut kann nur die Amp-Hüllkurve.'},
{bonus:true,
start:()=>va({o1w:3,o1oct:-1,o2lvl:0,ftype:1,cutoff:20000,res:0,kt:0,fenv:0,drive:0,aA:.001,aD:.3,aS:1,aR:.005,aCurve:.5},'Sinus-Sub'),
page:['env','amp'],rings:['aA','aR'],
ab:[['Klick: 0 ms',{}],['Sauber: 4/25 ms',{aA:.004,aR:.025}]],
ph:[[0,.38,36,.9],[.5,.38,36,.9],[1,.38,43,.9],[1.5,.38,36,.9]],
task:'Bonus: Mach den Klick am Sinus-Bass weg, ohne dass der Ton weich wird.',
calc:{gate:.38,dur:.7,note:36},
check(C,P){
const a=+P.aA,r=+P.aR,okA=a>=.0018&&a<=.0055,okR=r>=.018&&r<=.032;
const t='Attack '+val('aA',a)+' (Ziel 2–5 ms), Release '+val('aR',r)+' (Ziel 20–30 ms)';
return okA&&okR?{ok:true,v:a,msg:'✓ Geschafft – '+t+'.'}:{ok:false,v:a,msg:'✗ '+t+'.'};
},
zones(){return[{ax:'db',t0:0,t1:.005,y0:-48,y1:0},{ax:'db',t0:.4,t1:.41,y0:-48,y1:0}];},
tips:['Ein Sinus, der hart anfängt oder hart aufhört, knackt.','Amp-ATTACK 2–5 ms, Amp-RELEASE 20–30 ms.'],
sol:{aA:.004,aR:.025},
merk:'Ein paar Millisekunden Attack und Release machen den Klick weg – länger wird es weich.'}]},
{id:'L3',ch:2,n:'Plus und Minus sind nicht gespiegelt',sub:'Hüllk.-Menge ins Minus: dunkel beim Anschlag, dann hell',short:'Plus und Minus',tasks:[{
start:()=>va({o2lvl:.85,o2fine:7,o3lvl:.4,ftype:0,res:.35,kt:.3,fA:.25,fD:.7,fS:.2,fR:.5,fCurve:.6,aA:.003,aD:.3,aS:.9,aR:.5,cutoff:300,fenv:.5},'Plus und Minus'),
page:['filter','ctl'],rings:['fenv','cutoff','fR'],
ab:[['Plus: 300 Hz, +50 %',{}],['Minus: 2,4 kHz, −50 %',{cutoff:2400,fenv:-.5}]],
ph:[[0,1.3,48,.8],[1.6,1.1,43,.8]],
task:'Mach den Klang beim Anschlag dunkler, danach wieder hell.',
calc:{gate:1,dur:2},
check(C,P){
const mn=C.minHz(0,.15),c0=C.hz(0),c1=C.hz(.99),dip=Math.min(oct(c0,mn),oct(c1,mn)),d1=oct(c1,mn);
if(dip>=1)return{ok:true,v:dip,mn,c1,msg:'✓ Geschafft – der Cutoff fällt beim Anschlag um '+dec(d1,1)+' Oktaven und kommt wieder (Ziel ≥ 1).'};
if((+P.fenv||0)>=0)return{ok:false,v:dip,mn,c1,msg:'✗ Mit Plus fährt der Cutoff nur nach oben – Hüllk.-Menge nach links ins Minus.'};
return{ok:false,v:dip,mn,c1,msg:'✗ Noch '+dec(Math.max(.1,1-dip),1)+' Oktaven zu wenig – Hüllk.-Menge weiter nach links.'};
},
zones(C,r){return r&&r.c1?[{ax:'hz',t0:0,t1:.15,y0:20,y1:r.c1/2}]:[];},
tips:['Der Cutoff-Regler ist der Ruhepunkt. Plus fährt von dort nach oben, Minus nach unten.','Hüllk.-Menge auf etwa −50 % und Cutoff auf etwa 2,4 kHz.'],
sol:{fenv:-.5,cutoff:2400},
after:'Achtung Release-Falle: Mit Minus wird der Ausklang heller (gemessen 413 Hz → 1423 Hz). Abhilfe: Filter-RELEASE kurz oder Amp-RELEASE kürzer.',
merk:'Jeder Ton beginnt am Cutoff und kehrt dorthin zurück. Plus fährt nach oben, Minus nach unten.'}]},
{id:'L4',ch:2,n:'Hochpass mit Minus: der Bass kommt nach',sub:'Beim Hochpass heißt öffnen: nach unten fahren',short:'Hochpass mit Minus',tasks:[{
start:()=>va({o2lvl:.8,o2fine:8,subLvl:.5,ftype:5,res:.25,kt:0,fA:.3,fD:.5,fS:1,fR:1,fCurve:.3,aA:.01,aD:.3,aS:1,aR:1.2,cutoff:1500,fenv:0},'Hochpass mit Minus'),
page:['filter','ctl'],rings:['ftype','fenv','fA'],
ab:[['HP Plus: wird dünner',{cutoff:50,fenv:.75,fA:1.2}],['HP Minus: Bass kommt',{cutoff:1500,fenv:-.75,fA:1.2}]],
ph:[[0,2.4,36,.8],[0,2.4,48,.7],[0,2.4,55,.7]],
task:'Lass den Bass erst nach etwa 0,3 s dazukommen.',
calc:{gate:1,dur:2},
check(C,P){
const ty=P.ftype|0;
if(ty!==4&&ty!==5)return{ok:false,v:null,msg:'✗ Typ '+FTYPE_LBL[ty]+' ist kein Hochpass – Typ auf HP12 oder HP24.'};
const a=C.hz(.02),b=C.hz(.5);
if(b>150)return{ok:false,v:b,a,b,msg:'✗ Bei 0,5 s steht der Hochpass noch bei '+hz(b)+' – der Bass bleibt draußen (Ziel ≤ 150 Hz). Hüllk.-Menge ins Minus.'};
if(a<600)return{ok:false,v:a,a,b,msg:'✗ Bei 20 ms ist der Hochpass schon bei '+hz(a)+' – der Bass ist sofort da (Ziel ≥ 600 Hz). Filter-ATTACK länger.'};
return{ok:true,v:b,a,b,msg:'✓ Geschafft – Hochpass bei 20 ms '+hz(a)+' (Ziel ≥ 600 Hz), bei 0,5 s '+hz(b)+' (Ziel ≤ 150 Hz).'};
},
zones(){return[{ax:'hz',t0:0,t1:.04,y0:600,y1:20000},{ax:'hz',t0:.45,t1:.55,y0:20,y1:150}];},
tips:['Beim Hochpass heißt „öffnen“: nach unten fahren. Darum ist hier Minus der Normalfall.','Hüllk.-Menge auf etwa −75 %, Filter-ATTACK etwa 0,3 s.'],
sol:{fenv:-.75},
merk:'Beim Hochpass ist Minus der Normalfall: der Cutoff fährt nach unten, der Bass kommt dazu.'}]},
{id:'L5',ch:3,n:'Vom Waah zum Tock',sub:'Filter-Decay gegen Amp-Decay: der kurze Pluck',short:'Waah zum Tock',tasks:[{
start:()=>va({o1uni:3,uniDet:.22,uniMix:.7,uniWidth:.9,o2w:1,o2oct:1,o2lvl:.25,ftype:0,cutoff:500,res:.2,drive:.15,kt:.6,fenv:.58,fvel:.4,
fA:.001,fD:.5,fS:0,fR:.35,fCurve:0,aA:.001,aD:.5,aS:0,aR:.35,aCurve:.5,ampVel:.6,spread:.3,poly:6},'Waah zum Tock',{rev:.2}),
page:['env','flt'],rings:['fD','aD','ftype'],
ab:[['Waah',{}],['Tock',{fD:.16,fCurve:.7}]],ab2:[['LP24',{fD:.16,fCurve:.7}],['LP12',{fD:.16,fCurve:.7,ftype:1}]],
ph:KS2PH.riff(),calc:{gate:.2,dur:1,note:57},
task:'Mach aus dem Waah ein Tock.',
check(C,P){
const fe=+P.fenv||0,fs=+P.fS||0,back=1-C.fo[C.ib(.08)],r=(+P.fD)/Math.max(.005,+P.aD),q='Filter- zu Amp-DECAY 1 : '+dec(1/r,1);
if(fe<.25)return{ok:false,v:fe,msg:'✗ Hüllk.-Menge '+val('fenv',fe)+' – für den Klick beim Anschlag mindestens +25 %.'};
if(fs>.1)return{ok:false,v:fs,msg:'✗ Filter-SUSTAIN '+val('fS',fs)+' – das Filter bleibt offen (Ziel ≤ 10 %).'};
if(back<.5)return{ok:false,v:back,msg:'✗ Nach 80 ms ist das Filter erst zu '+Math.round(back*100)+' % zu (Ziel mehr als die Hälfte) – Filter-DECAY kürzer.'};
if(r<.25||r>.5)return{ok:false,v:r,msg:'✗ '+q+' (Ziel 1 : 2 bis 1 : 4) – '+(r>.5?'Filter-DECAY kürzer oder Amp-DECAY länger.':'Amp-DECAY kürzer: sonst klingt der dunkle Rest lange nach.')};
return{ok:true,v:back,msg:'✓ Geschafft – nach 80 ms ist das Filter zu '+Math.round(back*100)+' % zu, '+q+' (Ziel 1 : 2 bis 1 : 4).'};
},
zones(C){const mid=440*Math.pow(2,(Math.max(0,C.cut0+C.fe*72*.5*C.velF)-69)/12);return[{ax:'hz',t0:.07,t1:.09,y0:20,y1:mid}];},
tips:['„Tock“ heißt: das Filter ist zu, lange bevor der Ton ausklingt. Filter-DECAY viel kürzer als Amp-DECAY.','Filter-DECAY etwa 0,16 s (ein Drittel vom Amp-DECAY), Filter-KURVE weiter rechts = schneller zu.'],
sol:{fD:.16,fCurve:.7},
merk:'Waah: das Filter schließt so langsam, wie der Ton ausklingt. Tock: das Filter ist nach einem Bruchteil schon zu.'},
{bonus:true,
start:()=>va({o1uni:3,uniDet:.2,uniMix:.7,o2w:1,o2oct:-1,o2lvl:.35,o2pw:.4,ftype:0,cutoff:650,res:.28,drive:.3,kt:.5,fenv:.52,fA:.001,fD:.22,fS:.6,fR:.2,
aA:.002,aD:.45,aS:1,aR:.25,poly:6},'Stab',{rev:.45}),
page:['env','amp'],rings:['aS','fS','fx.rev'],
ab:[['Billig: hält, Hall 45 %',{}],['Richtig: kurz, Hall 15 %',{aS:0,fS:0,'fx.rev':.15}]],
ph:KS2PH.stab(),calc:{gate:.3,dur:1.2,note:57},
task:'Bonus: Mach aus dem Brei einen knackigen Stab.',
check(C,P,snd){
const s=+P.aS||0,rv=+(snd&&snd.fx?snd.fx.rev:0)||0,t='Amp-SUSTAIN '+val('aS',s)+' (Ziel 0), Hall '+val('fx.rev',rv)+' (Ziel ≤ 20 %)';
return s<=.02&&rv<=.2?{ok:true,v:s,msg:'✓ Geschafft – '+t+'.'}:{ok:false,v:s,msg:'✗ '+t+'.'};
},
zones(){return[{ax:'db',t0:.26,t1:.3,y0:-48,y1:-12}];},
tips:['Ein Stab ist kurz: der Ton hört von selbst auf, auch wenn du die Taste hältst. Viel Hall verwischt ihn.','Amp-SUSTAIN auf 0, Hall (FX › SPUR) höchstens 20 %.'],
sol:{aS:0,'fx.rev':.15},
merk:'Kurzer Ton und wenig Hall = knackig. Langer Ton und viel Hall = Brei.'}]},
{id:'L6',ch:3,n:'Nass ohne Matsch',sub:'Hochpass oder Bandpass: Echo über dem Bass',short:'Nass ohne Matsch',tasks:[{
start:()=>va({o1w:0,o2w:0,o2oct:-1,o2lvl:.6,ftype:0,cutoff:1000,res:.3,kt:.4,fenv:.3,fA:.001,fD:.15,fS:.15,fR:.1,aA:.002,aD:.18,aS:.5,aR:.08,poly:6},
'Nass ohne Matsch',{dly:.4,rev:.25}),
page:['filter','ctl'],rings:['ftype','cutoff','fx.dly'],
ab:[['LP24: Matsch',{}],['BP12: klar',{ftype:3,cutoff:1200,res:.55}]],
ph:KS2PH.arp(),calc:{gate:.1,dur:.6,note:48},
task:'Mach das Arpeggio nass, ohne dass es den Bass zudeckt.',
check(C,P,snd){
const ty=P.ftype|0,fx=(snd&&snd.fx)||{},wet=Math.max(+fx.dly||0,+fx.rev||0);
if(ty<2||ty>5)return{ok:false,v:null,msg:'✗ Typ '+FTYPE_LBL[ty]+' lässt den Bass durch – Typ auf Bandpass (BP) oder Hochpass (HP).'};
if(wet<.3)return{ok:false,v:wet,msg:'✗ Echo '+val('fx.dly',+fx.dly||0)+', Hall '+val('fx.rev',+fx.rev||0)+' – zu trocken (Ziel: Echo oder Hall ≥ 30 %).'};
return{ok:true,v:wet,pre:'Rechnung passt: Typ '+FTYPE_LBL[ty]+', '+((+fx.dly||0)>=.3?'Echo '+val('fx.dly',+fx.dly):'Hall '+val('fx.rev',+fx.rev))};
},
meas:{kind:'low',ph:KS2PH.arp(),check(M){
const v=M.low;if(v==null)return{ok:false,v:null,msg:'✗ Kein Ton gemessen – noch einmal ▶ Prüfen.'};
const t='unter 150 Hz '+dec(-v,0)+' dB leiser als das lauteste Band (Ziel ≥ 18 dB)';
return v<=-18?{ok:true,v,msg:'✓ Geschafft – '+t+'.'}:{ok:false,v,msg:'✗ Gemessen: '+t+' – Cutoff höher oder Typ HP.'};
}},
zones(){return[];},
tips:['Ein Tiefpass lässt den Bass durch. Hochpass oder Bandpass nehmen unten weg – dann darf es oben nass sein.','Typ BP12, Cutoff etwa 1,2 kHz, Echo 40 %.'],
sol:{ftype:3,cutoff:1200,res:.55},
merk:'Kurzer Ton und viel Raum klingt nass. Unten weg mit HP oder BP – dann deckt das Echo den Bass nicht zu.'}]},
{id:'L7',ch:4,n:'Das Filter pfeift',sub:'Resonanz über 100 %: das Filter spielt die Melodie',short:'Das Filter pfeift',tasks:[{
start:()=>va({o1lvl:0,o2lvl:0,noise:.06,ftype:1,cutoff:525.4,res:.9,drive:.15,bass:0,kt:.5,fenv:0,fvel:0,aA:.06,aD:.3,aS:.9,aR:.35,ampVel:.3,poly:4},
'Das Filter pfeift',{rev:.25}),
page:['filter','ctl'],rings:['res','kt','cutoff'],
ab:[['Resonanz 90 %',{noise:.24}],['102 %, Keytrack 100 %',{res:1.02,kt:1}]],
ph:KS2PH.three(60),calc:{gate:.6,dur:1,note:60},graph:'cents',
task:'Spiel C4, G4 und C5: der Pfeifton soll auf jeder Note sitzen.',
check(C,P){
const r=+P.res||0,k=+P.kt||0;
if(r<1)return{ok:false,v:r,msg:'✗ Resonanz '+val('res',r)+' – unter 100 % pfeift das Filter nicht von selbst (ab 100 % leuchtet EIGENSCHW.).'};
if(k<.99)return{ok:false,v:k,msg:'✗ Keytrack '+val('kt',k)+' – der Pfeifton folgt der Taste nur zum Teil (Ziel 100 %).'};
return{ok:true,v:r,pre:'Rechnung passt: Resonanz '+val('res',r)+', Keytrack 100 %'};
},
meas:{kind:'cent',ph:KS2PH.three(60),check(M){
const w=M.cents||[],t=w.map(x=>NN(x.n)+' '+(x.c==null?'–':(x.c>0?'+':x.c<0?MINUS:'±')+Math.abs(Math.round(x.c))+' ct')).join(', ');
if(!w.length||w.some(x=>x.c==null))return{ok:false,v:null,msg:'✗ Kein klarer Pfeifton gemessen ('+t+') – Resonanz höher.'};
const mx=Math.max(...w.map(x=>Math.abs(x.c)));
return mx<=15?{ok:true,v:mx,msg:'✓ Geschafft – '+t+' (Ziel ±15 ct).'}:{ok:false,v:mx,msg:'✗ Gemessen: '+t+' (Ziel ±15 ct) – Cutoff stimmt den Pfeifton.'};
}},
zones(){return[];},
tips:['Ab 100 % Resonanz schwingt das Filter von selbst (ein Sinus). Damit er jeder Taste folgt: Keytrack 100 %.','Resonanz 102 %, Keytrack 100 %. Die Ladder zieht etwas nach unten – liegt der Ton zu tief, den Cutoff ein paar Cent höher.'],
sol:{res:1.02,kt:1},
merk:'Resonanz über 100 % und Keytrack 100 %: das Filter spielt die Melodie. Der Cutoff stimmt den Pfeifton.'}]},
{id:'L8',ch:4,n:'Flöte: Atem ja, Fernseher nein',sub:'Rauschen bändigen, der Ton steht sofort',short:'Saubere Flöte',tasks:[{
start:()=>va({o1w:2,o1lvl:0,o2lvl:0,noise:.5,ftype:1,cutoff:263,res:1.02,drive:.1,bass:0,kt:1,fenv:0,fvel:0,aA:.001,aD:.2,aS:.9,aR:.05,ampVel:.3,poly:4},
'Flöte',{rev:.2}),
page:['osc','mix'],rings:['noise','ftype','aA'],
ab:[['Rauschen steht über',{}],['Sauber',{noise:.04,ftype:0,res:1.03,aA:.06,aR:.15,o1lvl:.04}]],
ph:KS2PH.three(67),calc:{gate:.6,dur:1,note:67},
task:'Mach die Flöte sauber: Atem ja, Fernseher nein. Zünder: OSZ 1 Dreieck 4 %.',
check(C,P){
const ty=P.ftype|0,r=+P.res||0,nz=+P.noise||0;
if(ty>3)return{ok:false,v:null,msg:'✗ Typ '+FTYPE_LBL[ty]+' – eine Flöte braucht einen Tiefpass oder Bandpass (LP24, LP12, BP24 oder BP12).'};
if(r<1)return{ok:false,v:r,msg:'✗ Resonanz '+val('res',r)+' – der Flötenton ist das pfeifende Filter (ab 100 %).'};
if(nz<.01)return{ok:false,v:nz,msg:'✗ Rauschen '+val('noise',nz)+' – ganz ohne Atem ist es ein Pfeifton, keine Flöte (Ziel etwa 4 %).'};
if(nz>.12)return{ok:false,v:nz,msg:'✗ Rauschen '+val('noise',nz)+' – das ist der Fernseher: Atem ist leise (Ziel etwa 4 %, höchstens 12 %).'};
return{ok:true,v:r,pre:'Rechnung passt: '+FTYPE_LBL[ty]+', Resonanz '+val('res',r)+', Rauschen '+val('noise',nz)};
},
meas:{kind:'hf',ph:KS2PH.three(67),check(M){
const h=M.hf,o=M.onset&&M.onset.length?M.onset[0]:null;
if(h==null)return{ok:false,v:null,msg:'✗ Kein Ton gemessen – noch einmal ▶ Prüfen.'};
const th='über 3 kHz '+(h<=-90?'unter −90 dB':dB(h))+' (Ziel ≤ −50 dB)',to=o==null?'kein fester Ton':'der Ton steht nach '+Math.round(o)+' ms (Ziel ≤ 60 ms)';
if(h>-50)return{ok:false,v:h,msg:'✗ Gemessen: '+th+' – das Rauschen steht über. Rauschen weniger, Typ LP24.'};
if(o==null||o>60)return{ok:false,v:o,msg:'✗ Sauber (über 3 kHz '+(h<=-90?'unter −90 dB':dB(h))+'), aber '+to+' – Zünder: OSZ 1 Dreieck 4 %.'};
return{ok:true,v:h,msg:'✓ Geschafft – '+th+', '+to+'.'};
}},
zones(){return[];},
tips:['Das Rauschen ist der Atem – ein bisschen reicht. LP24 schneidet oben steiler ab als LP12.','Rauschen etwa 4 %, Typ LP24, Amp-ATTACK etwa 60 ms. Zünder: OSZ › MIX › Osz 1 Anteil 4 % (Dreieck) – dann steht der Ton sofort.'],
sol:{noise:.04,ftype:0,aA:.06,o1lvl:.04},
merk:'Der Ton kommt aus dem pfeifenden Filter, das Rauschen ist nur Atem. Ein leiser Zünder auf derselben Note lässt ihn sofort stehen.'},
{bonus:true,
start:()=>va({o1w:3,o1lvl:0,o2lvl:0,noise:.6,ftype:3,cutoff:523.25,res:.55,drive:.1,bass:0,kt:0,fenv:0,fvel:0,aA:.5,aD:.3,aS:1,aR:.5,ampVel:.3,poly:4,
l1shape:0,l1rate:.35,l1sync:0,l1retrig:1,l1fade:0},'Wind mit Bauch',{rev:.25},[{src:'lfo1',dst:'cutoff',amt:.1}]),
page:['osc','o1'],rings:['o1lvl','o1w','noise'],
ab:[['Nur Wind',{}],['Wind mit Bauch',{o1lvl:KS2BAUCH}]],
ph:KS2PH.wind(48),calc:{gate:2.2,dur:2.6,note:48},
task:'Bonus: Gib dem Wind einen Bauch – ein leiser Sinus auf derselben Note.',
check(C,P){
const w=P.o1w|0,a=+P.o1lvl||0,nz=+P.noise||0;
if(w!==3)return{ok:false,v:null,msg:'✗ Osz 1 Welle '+(WAVE_NAME[w]||w)+' – der Bauch ist ein Sinus.'};
if((+P.o1oct||0)!==0||(+P.o1semi||0)!==0)return{ok:false,v:null,msg:'✗ Osz 1 liegt nicht auf der Note (Fußlage/Halbton) – der Sinus gehört auf denselben Ton.'};
if(a<.005)return{ok:false,v:a,msg:'✗ Osz 1 Anteil '+val('o1lvl',a)+' – noch kein Bauch: Anteil hoch.'};
if(nz<.2)return{ok:false,v:nz,msg:'✗ Rauschen '+val('noise',nz)+' – ohne Rauschen kein Wind (Ziel ≥ 20 %).'};
return{ok:true,v:a,pre:'Rechnung passt: Sinus '+val('o1lvl',a)+', Rauschen '+val('noise',nz)};
},
meas:{kind:'line',ph:KS2PH.wind(48),check(M){
const q=M.line&&M.line[0];if(!q||q.db==null)return{ok:false,v:null,msg:'✗ Kein Ton gemessen – noch einmal ▶ Prüfen.'};
const t='der Sinus liegt '+(q.db>0?dec(q.db,0)+' dB über':dec(-q.db,0)+' dB unter')+' dem Rauschen (Ziel 8–18 dB darunter)';
if(q.db>-8)return{ok:false,v:q.db,msg:'✗ Gemessen: '+t+' – zu laut, das ist ein Ton mit Rauschen. Osz 1 Anteil weniger.'};
if(q.db<-18)return{ok:false,v:q.db,msg:'✗ Gemessen: '+t+' – zu leise, der Bauch verschwindet. Osz 1 Anteil mehr.'};
return{ok:true,v:q.db,msg:'✓ Geschafft – '+t+': der Wind singt.'};
}},
zones(){return[];},
tips:['Rauschen hat keine Tonhöhe, ein Sinus nur Tonhöhe. Zusammen klingt es nach einem echten Ding.','Osz 1 Welle Sinus, Anteil etwa 15–20 % – so hoch, dass man den Ton gerade erkennt (10–15 dB unter dem Rauschen).'],
sol:{o1lvl:KS2BAUCH},
merk:'Rauschen gibt die Luft, der Sinus den Kern. Leise genug, dass es Wind bleibt – laut genug, dass er singt.'}]},
{id:'L9',ch:5,n:'Saubere Fahrten: der Laser',sub:'Hüllk. 2 auf die Tonhöhe: 2 Oktaven in 180 ms',short:'Laser',tasks:[{
start:()=>va({o1w:1,o1pw:.3,o1oct:1,o2w:0,o2oct:1,o2lvl:.5,o2fine:12,ftype:1,cutoff:2400,res:.55,drive:.15,kt:.6,fenv:0,aA:.001,aD:.35,aS:0,aR:.1,aCurve:.6,
mA:.001,mD:.6,mS:0,mR:.1,mCurve:0,poly:4},'Laser',{rev:.1,dly:0},[{src:'menv',dst:'pitch',amt:1}]),
page:['env','mod'],rings:['mD','mCurve','menv:pitch'],
ab:[['Billig: 600 ms, Kurve 0',{}],['Richtig: 180 ms, Kurve 50 %',{mD:.18,mCurve:.5}]],
ph:[[0,.3,72,.9],[.75,.3,69,.9],[1.5,.3,74,.9]],calc:{gate:.3,dur:.8,note:72},graph:'pitch',
task:'Bau einen Laser: 2 Oktaven runter in etwa 180 ms.',
check(C,P,snd){
const a0=snd?getV(snd,'menv:pitch'):0,pe=+P.ksPe||0,a=a0+pe/24,mb=+P.ksMd||0,d=mb>0?mb*60/Math.max(20,S.bpm||120):+P.mD,s=+P.mS||0,dn=C.downAt(.5,.002),t=dn==null?'nie':dec(dn,2)+' s';
if(a<.9||a>1.02)return{ok:false,v:a,msg:'✗ '+(pe?'Tonhöhe '+dec(a*24,1)+' HT (Route '+val('menv:pitch',a0)+' + Tonh.-Hk. '+fmtVal('semi',pe)+')':'Menge Tonhöhe '+val('menv:pitch',a)+' (= '+dec(a*24,1)+' HT)')+' – für 2 Oktaven 22–24 HT.'};
if(s>.02)return{ok:false,v:s,msg:'✗ Hüllk. 2 SUSTAIN '+val('mS',s)+' – die Tonhöhe bleibt oben hängen (Ziel 0).'};
const dl=mb>0?syncLbl(mb)+' im TAKT = '+val('mD',d):val('mD',d);
if(d<.12||d>.25)return{ok:false,v:d,msg:'✗ Hüllk. 2 DECAY '+dl+', unten nach '+t+' (Ziel DECAY 120–250 ms) – '+(d>.25?'kürzer'+(mb>0?' (oder FREI)':'')+'.':'etwas länger.')};
return{ok:true,v:d,msg:'✓ Geschafft – '+dec(a*24,0)+' HT runter'+(pe?' (mit Tonh.-Hk. '+fmtVal('semi',pe)+')':'')+', unten nach '+t+' (DECAY '+dl+', Ziel 120–250 ms).'};
},
zones(){return[{ax:'st',t0:0,t1:.012,y0:21.6,y1:24.5},{ax:'st',t0:.1,t1:.25,y0:-1,y1:1}];},
tips:['Hüllk. 2 → Tonhöhe: 100 % = 24 HT = 2 Oktaven. Der DECAY sagt, wie schnell es runtergeht.','Hüllk. 2 DECAY etwa 180 ms, KURVE 50 %, SUSTAIN 0, Menge Tonhöhe 100 %.'],
sol:{mD:.18,mCurve:.5},
after:'Profi-Trick: ein Echo (FX › SPUR) macht aus einem Laser eine ganze Salve. Ohne MOD geht es auch: OSZ › STIMME › Tonh.-Hk. +24 HT.',
merk:'Gleichmäßig in Halbtönen klingt sauber. Kurze Fahrt plus Echo = Laser.'},
{bonus:true,
start:()=>va({o1w:0,o2w:0,o2lvl:.7,o2fine:7,ftype:0,cutoff:2000,res:.2,kt:.7,fenv:0,aA:.01,aD:.1,aS:1,aR:.03,mA:2,mD:.5,mS:1,mR:.05,mCurve:.5,poly:2},
'Riser',{rev:.2},[{src:'menv',dst:'pitch',amt:.5}]),
page:['env','mod'],rings:['mA','mS','menv:pitch'],
ab:[['Kurz: 2 s',{mA:2}],['Lang: bis zur Eins',()=>({mA:KS2PH.riserT()})]],
ph:()=>[[0,Math.min(7.4,KS2PH.riserT()+.2),48,.8]],calc:()=>({gate:KS2PH.riserT()+.2,dur:KS2PH.riserT()+.6,note:48}),graph:'pitch',
task:()=>'Bonus: Ein Riser über '+KS2PH.riserB()+' Takte – bei '+Math.round(S.bpm)+' BPM sind das '+dec(KS2PH.riserT(),1)+' s.',
check(C,P,snd){
const a=snd?getV(snd,'menv:pitch'):0,s=+P.mS||0,at=+P.mA,T=KS2PH.riserT(),b=KS2PH.riserB();
if(a<.25)return{ok:false,v:a,msg:'✗ Menge Tonhöhe '+val('menv:pitch',a)+' – zu wenig Weg (Ziel ≥ +25 % = 6 HT).'};
if(s<.9)return{ok:false,v:s,msg:'✗ Hüllk. 2 SUSTAIN '+val('mS',s)+' – oben fällt die Tonhöhe wieder (Ziel ≥ 90 %).'};
if(Math.abs(at/T-1)>.1)return{ok:false,v:at,msg:'✗ Hüllk. 2 ATTACK '+val('mA',at)+' – '+b+' Takte sind '+dec(T,1)+' s (Ziel ±10 %).'};
return{ok:true,v:at,msg:'✓ Geschafft – der Riser steigt in '+val('mA',at)+' ('+b+' Takte bei '+Math.round(S.bpm)+' BPM) um '+dec(a*24,0)+' HT.'};
},
zones(C){const T=KS2PH.riserT();return[{ax:'st',t0:T*.9,t1:T*1.1,y0:C.ma*24*.9,y1:C.ma*24+.5}];},
tips:['Hüllk. 2 ATTACK = wie lange der Riser steigt. 4 Takte = 16 Schläge.',()=>'Hüllk. 2 ATTACK auf '+dec(KS2PH.riserT(),1)+' s, SUSTAIN 100 %, Menge Tonhöhe etwa +50 %.'],
sol:()=>({mA:KS2PH.riserT()}),
merk:'In Sekunden geht eine Hüllkurve höchstens 10 s. Für 8 Takte: Hüllk. 2 im TAKT – der nächste Bonus.'},
{bonus:true,
start:()=>va({o1w:0,o2w:0,o2lvl:.7,o2fine:7,ftype:0,cutoff:2000,res:.2,kt:.7,fenv:0,aA:.01,aD:.1,aS:1,aR:.03,mA:2,mD:.5,mS:1,mR:.05,mCurve:.5,poly:2},
'Riser 8 Takte',{rev:.2},[{src:'menv',dst:'pitch',amt:.5}]),
page:['env','mod'],rings:['ks4tm|ks4tmq','ksMa|mA','menv:pitch'],
ab:[['FREI: 2 s',{}],['TAKT: 8 Takte',{ksMa:32}]],
ph:()=>[[0,7.4,48,.8]],calc:()=>({gate:KS2PH.r8T()+.2,dur:KS2PH.r8T()+.6,note:48}),graph:'pitch',
task:()=>'Bonus 2: Ein Riser über 8 Takte – bei '+Math.round(S.bpm)+' BPM sind das '+dec(KS2PH.r8T(),1)+' s, länger als eine Hüllkurve in Sekunden kann.',
check(C,P,snd){
const a=snd?getV(snd,'menv:pitch'):0,s=+P.mS||0,b=+P.ksMa||0,T=KS2PH.r8T(),at=b>0?b*60/Math.max(20,S.bpm||120):+P.mA;
if(a<.25)return{ok:false,v:a,msg:'✗ Menge Tonhöhe '+val('menv:pitch',a)+' – zu wenig Weg (Ziel ≥ +25 % = 6 HT).'};
if(s<.9)return{ok:false,v:s,msg:'✗ Hüllk. 2 SUSTAIN '+val('mS',s)+' – oben fällt die Tonhöhe wieder (Ziel ≥ 90 %).'};
if(!(b>0))return{ok:false,v:at,msg:'✗ Hüllk. 2 läuft FREI: ATTACK '+val('mA',+P.mA)+' – in Sekunden höchstens 10 s. Schalte TAKT ein (HÜLLK. › MOD) und stell ATTACK auf 8/1.'};
if(Math.abs(at/T-1)>.05)return{ok:false,v:at,msg:'✗ Hüllk. 2 ATTACK '+syncLbl(b)+' = '+dec(at,1)+' s – 8 Takte sind 8/1 ('+dec(T,1)+' s).'};
return{ok:true,v:at,msg:'✓ Geschafft – ATTACK 8/1 im TAKT: der Riser steigt '+dec(at,1)+' s (8 Takte bei '+Math.round(S.bpm)+' BPM) um '+dec(a*24,0)+' HT – in jedem Tempo bis zur Eins.'};
},
zones(C){const T=KS2PH.r8T();return[{ax:'st',t0:T*.95,t1:T*1.05,y0:C.ma*24*.9,y1:C.ma*24+.5}];},
tips:['HÜLLK. › MOD › TAKT: dann zählt ATTACK in Noten. 8/1 = 8 Takte.','TAKT an, Hüllk. 2 ATTACK auf 8/1, SUSTAIN 100 %, Menge Tonhöhe etwa +50 %.'],
sol:{ksMa:32},
after:'Profi-Trick: den Riser 1/8 vor der Eins enden lassen – die kurze Stille macht den Drop größer (Rezept „Riser“).',
merk:'Im TAKT zählt die Hüllkurve in Noten: 8/1 endet in jedem Tempo genau auf der Eins.'}]},
{id:'L10',ch:5,n:'Treppen: Zufall mit Absicht',sub:'S&H im Takt und in der Tonart',short:'Treppen',tasks:[{
start:()=>va({o1w:1,o1pw:.5,o2w:3,o2oct:1,o2lvl:.45,ftype:1,cutoff:1500,res:.3,kt:.6,fenv:0,aA:.005,aD:.1,aS:1,aR:.1,
l1shape:4,l1rate:7,l1sync:0,l1retrig:0,l1fade:0,kfSh1:0,poly:2},'Treppen',{rev:.15,dly:.3},[{src:'lfo1',dst:'pitch',amt:1}]),
page:['lfo','l1'],rings:['l1sync|l1rate','kfSh1','lfo1:pitch'],
ab:[['Frei, ±24 HT',{}],['Im Takt, in der Tonart',{l1sync:.25,kfSh1:1,'lfo1:pitch':.5}]],
ph:[[0,2.4,60,.8]],calc:{gate:2.4,dur:2.5,note:60},graph:'stair',rnd:true,
task:'Mach aus Zufall Absicht: die Treppe im Takt und in der Tonart.',
check(C,P,snd){
const sh=P.l1shape|0,sy=+P.l1sync||0,k=+P.kfSh1||0,a=Math.abs(snd?getV(snd,'lfo1:pitch'):0);
if(sh!==4)return{ok:false,v:null,msg:'✗ LFO 1 Form '+LFO_SHAPE_NAME[sh]+' – die Treppe macht nur S&H.'};
if(!(sy>=.25&&sy<=.5))return{ok:false,v:sy,msg:sy?'✗ LFO 1 TAKT '+val('l1sync',sy)+' – Ziel 1/16 oder 1/8.':'✗ LFO 1 läuft FREI ('+val('l1rate',+P.l1rate)+') – auf TAKT stellen: 1/16 oder 1/8.'};
if(!k)return{ok:false,v:0,msg:'✗ „S&H in der Tonart“ ist aus – dann landen die Stufen zwischen den Tönen.'};
if(a>.5)return{ok:false,v:a,msg:'✗ Menge Tonhöhe ±'+dec(a*24,0)+' HT – zu weite Sprünge (Ziel höchstens ±12 HT = 50 %).'};
if(a<.1)return{ok:false,v:a,msg:'✗ Menge Tonhöhe ±'+dec(a*24,1)+' HT – da ist keine Treppe mehr (Ziel 10–50 %).'};
return{ok:true,v:a,msg:'✓ Geschafft – S&H im TAKT '+val('l1sync',sy)+', in der Tonart, ±'+dec(a*24,0)+' HT (Ziel ≤ ±12).'};
},
zones(){return[];},
tips:['FREI: die Stufen kommen, wann sie wollen. TAKT: jede Stufe auf einer 16tel. In der Tonart: jede Stufe auf einem Ton der Tonart.','LFO 1: TAKT 1/16 und „S&H in der Tonart“ an; MOD: Menge Tonhöhe 50 % (±12 HT).'],
sol:{l1sync:.25,kfSh1:1,'lfo1:pitch':.5},
merk:'Zufall im Takt und in der Tonart klingt nach Absicht. Weniger Weg = mehr Melodie.'},
{bonus:true,
start:()=>va({o1w:0,o2w:1,o2lvl:.5,o2pw:.4,ftype:0,cutoff:700,res:.5,kt:.5,fenv:.25,fA:.001,fD:.09,fS:0,fR:.1,aA:.002,aD:.4,aS:.85,aR:.2,
l1shape:4,l1sync:.25,l1retrig:0,kfSh1:0,poly:2},'Blubbern',{dly:.35,rev:.15},[{src:'lfo1',dst:'cutoff',amt:.05}]),
page:['filter','ctl'],rings:['res','lfo1:cutoff'],
ab:[['Ohne S&H',{'lfo1:cutoff':0}],['Blubbern',{'lfo1:cutoff':.25,res:.9}]],
ph:KS2PH.eighths(48),calc:{gate:.2,dur:.6,note:48},rnd:true,
task:'Bonus: Lass es blubbern – S&H auf den Cutoff.',
check(C,P,snd){
const r=+P.res||0,a=snd?Math.abs(toKnobAmt('cutoff',getV(snd,'lfo1:cutoff'))):0,t='Menge Cutoff '+Math.round(a*100)+' % (Ziel ≥ 15 %), Resonanz '+val('res',r)+' (Ziel 85–95 %)';
return a>=.15&&r>=.85&&r<=.95?{ok:true,v:r,msg:'✓ Geschafft – '+t+'.'}:{ok:false,v:r,msg:'✗ '+t+'.'};
},
zones(){return[];},
tips:['S&H auf den Cutoff statt auf die Tonhöhe: jeder Schritt eine andere Farbe.','Resonanz 85–95 %, Menge Cutoff etwa +25 %.'],
sol:{'lfo1:cutoff':.25,res:.9},
merk:'S&H auf den Cutoff plus viel Resonanz = Blubbern. Über 100 % pfeift es.'},
{bonus:true,
start:()=>va({o1w:1,o1pw:.5,o2w:3,o2oct:1,o2lvl:.45,ftype:1,cutoff:1500,res:.3,kt:.6,fenv:0,aA:.005,aD:.1,aS:1,aR:.1,
l1shape:2,l1rate:1,l1sync:4,l1retrig:1,l1fade:0,kfSh1:0,poly:2},'Treppe',{rev:.15,dly:0},[{src:'lfo1',dst:'pitch',amt:.5}]),
page:['lfo','l1'],rings:['ksR1|ksR1k|ksR1q','ksG1|ksR1|ksR1k|ksR1q','lfo1:pitch'],
ab:[['Säge: gleitet',{}],['Raster: 8 Stufen',{ksR1:8}]],
ph:()=>[[0,Math.min(4,4*60/Math.max(20,S.bpm||120)),60,.8]],calc:{gate:2.4,dur:2.5,note:60},graph:'stair',
task:'Bonus 2: Mach aus der Säge eine Treppe aufwärts – ohne Song-Tonart.',
check(C,P,snd){
const r=+P.ksR1|0,sh=P.l1shape|0,a0=snd?getV(snd,'lfo1:pitch'):0,a=Math.abs(a0);
if(sh!==2)return{ok:false,v:null,msg:'✗ LFO 1 Form '+LFO_SHAPE_NAME[sh]+' – für die Treppe aufwärts: Säge.'};
if(a0<0&&a>=.1)return{ok:false,v:a0,msg:'✗ Menge Tonhöhe '+val('lfo1:pitch',a0)+' – im Minus läuft die Treppe abwärts. Menge ins Plus.'};
if(a<.1)return{ok:false,v:a,msg:'✗ Menge Tonhöhe ±'+dec(a*24,1)+' HT – zu wenig Weg (Ziel ≥ 10 %).'};
if(!r)return{ok:false,v:0,msg:'✗ Raster ist aus – die Säge gleitet. LFO 1 › Raster: STUFEN, HALBTON oder QUINTE.'};
return{ok:true,v:r,msg:'✓ Geschafft – '+(r>=3?r+' Stufen':r===1?'Halbton-Treppe ('+Math.round(a*48)+' Stufen)':'Quinten und Oktaven')+' über ±'+dec(a*24,0)+' HT, ohne Tonart.'};
},
zones(){return[];},
tips:['LFO 1 › Raster: STUFEN schneidet die Säge in gleiche Stufen. HALBTON und QUINTE rasten die Tonhöhe ein – ohne Song-Tonart.','LFO 1 › Raster: 8 Stufen.'],
sol:{ksR1:8},
after:'Glätten (LFO › Raster) macht die Stufen wieder weich – mit HALBTON wird daraus ein Lauf über die Töne dazwischen.',
merk:'Raster macht aus jeder Bewegung Stufen: im Takt klingt es nach Absicht, in jedem Song.'}]},
];
CH.push({k:6,n:'Werkstatt: zerlegt und Rezepte',pg:[]});
const kc=x=>+(x*MOD_K.cutoff).toFixed(4),rt=(src,dst,amt)=>({src,dst,amt});
const LV={W1:[-1.4,.1,-5.4,[-5.4,-6.8]],W2:[.5,-2.4,-2.8,[-2.8,-7.8]],R01:7.5,R02:[4.5,-4.7],R03:[-3.2,-7.8],R04:-6.6,R05:9.6,R06:-2,R07:-4.3,R08:11.3,
R09:7.8,R10:2.7,R11:.8,R12:-12.4,R13:-2.4,R14:6.6,R15:2.6,R16:6.5,R17:-5.6,R18:.3,R19:[0,-7.5]};
const lvl=(s,d)=>{const[a,b]=Array.isArray(d)?d:[d,0];if(a)s.p.level=clamp((+s.p.level||.3)*Math.pow(10,a/20),.001,4);
if(b)s.fx.vol=clamp((s.fx.vol==null? .8:+s.fx.vol)*Math.pow(10,b/40),0,1);return s;};
const KF_A=69+12*Math.log2(632.4555/440)-36,VOW=f=>'aeiou'[Math.max(0,Math.min(4,Math.round((69+12*Math.log2(Math.max(20,f)/440)-KF_A)/18)))];
const pct=v=>Math.round(v*100)+' %',st1=v=>(v>.05?'+':v<-.05?MINUS:'')+dec(Math.abs(v),1)+' HT';
const rsL=()=>Math.min(9.5,7.5*60/Math.max(20,S.bpm||120));
function rzMsg(snd,keys){
return'Werte: '+keys.map(k=>{let q=k;if(k.indexOf('|')>0){const[a,b]=k.split('|');q=+sndGet(snd,a)>0?a:b;}
return lblI(q)+' '+val(q,getV(snd,q));}).join(' · ');
}
function infoChk(C,P,snd){return{ok:true,info:true,v:null,msg:this.nums?this.nums(C,P,snd):rzMsg(snd,this.keys||[])};}
const W1B={mode:1,poly:1,glide:0,o1w:0,o1fine:-8,o1lvl:.8,o2w:0,o2fine:8,o2lvl:.8,o3w:0,o3oct:1,o3lvl:.8,noise:.6,kfNc:0,ftype:0,cutoff:100,res:0,kt:0,
drive:.2,fvel:0,ampVel:.3,fenv:0,fA:2,fD:.005,fS:1,fR:.6,fCurve:0,aA:.001,aD:.3,aS:1,aR:1.6,mA:2,mD:.005,mS:1,mR:.6,mCurve:0};
const W1S=k=>lvl(va(Object.assign({},W1B,k>=2?{o1uni:3,uniWidth:1,uniDet:0}:{}),'Aufreißen',k>=3?{rev:.18,drive:.3}:{rev:0},
[rt('menv','fenv',.93)].concat(k>=1?[rt('menv','res',.75)]:[],k>=2?[rt('menv','amp',1),rt('menv','unidet',.4)]:[])),LV.W1[k]);
const W2B={mode:1,poly:1,o1w:0,o1lvl:.8,o2w:0,o2fine:9,o2lvl:.8,subLvl:.3,subW:0,subOct:1,noise:.85,kfNc:1,ftype:0,cutoff:120,res:.3,kt:0,drive:.2,
fvel:0,ampVel:.3,fenv:.87,fA:2.1,fD:.1,fS:1,fR:2.5,fCurve:.4,aA:1.8,aCurve:.15,aD:.1,aS:1,aR:2};
const W2K={ksF2:1,ksF2w:1,ksF2c:120,ksF2r:.35,ksF2m:.36,ksF2q:0,ksF2e:.87};
const W2S=k=>lvl(va(Object.assign({},W2B,k>=1?{ftype:6,cutoff:5060,fenv:-1,res:.4,fA:1.7,fCurve:0}:{},
k>=2?{o1semi:-3,o2semi:-3,mA:1.1,mD:1,mS:.3,mR:.5,mCurve:.5,l1shape:0,l1rate:28,l1sync:0,l1retrig:0}:{},
k>=3?W2K:{}),'Monster-Swell',
k>=3?{rev:.2,drive:.3,chorus:{mode:'I',mix:.5,rate:1,depth:1}}:{rev:0},k>=2?[rt('menv','pitch',4/24),rt('lfo1','amp',.35)]:[]),LV.W2[k]);
const WT=o=>Object.assign({info:true,layer:true,check:infoChk,zones:()=>[]},o);
const W1PH=[[0,2,39,.8]],W1C={gate:2,dur:3.6,note:39},W2PH=[[0,2.1,51,.8]],W2C={gate:2.1,dur:4.2,note:51};
const KSW=[
{id:'W1',ch:6,kind:'w',n:'Aufreißen zerlegt',sub:'Ein Takt Anlauf, Schicht für Schicht',short:'Aufreißen',tasks:[
WT({n:'Die Filterfahrt',start:()=>W1S(0),page:['mod'],rings:['menv:fenv','fenv','fA'],ph:W1PH,calc:W1C,
ab:[['Gleichmäßig',{fenv:.93,'menv:fenv':0}],['Spät öffnend',{}]],
task:'Drei Sägen und Rauschen, nur der Tiefpass fährt: 100 Hz → 4,85 kHz in 2 s (1 Takt). Spät öffnend: Hüllk. 2 → Hüllk.-Menge.',
why:'Zwei gerade Rampen (Filter-Hüllkurve mal Hüllk. 2) ergeben eine Kurve, die erst spät aufreißt. Die Spannung entsteht im letzten Viertel.',
nums:C=>'Cutoff '+hz(C.hz(0))+' → nach 1 s '+hz(C.hz(1))+' → nach 1,5 s '+hz(C.hz(1.5))+' → nach 2 s '+hz(C.hz(1.99))+'.'}),
WT({n:'Die Resonanz wandert mit',start:()=>W1S(1),page:['mod'],rings:['menv:res','res'],ph:W1PH,calc:W1C,
ab:[['Resonanz fest',{'menv:res':0}],['Resonanz wandert',{}]],
task:'Hüllk. 2 → Resonanz: von 0 auf 75 %, während das Filter aufgeht.',
why:'Je weiter offen, desto schärfer. Unten würde Resonanz nur wummern – und nie über 100 %: sonst pfeift es und deckt den Gipfel zu.',
nums:(C,P,s)=>'Resonanz '+pct(+P.res||0)+' → am Ende '+pct(Math.min(1.15,(+P.res||0)+getV(s,'menv:res')))+' (Eigenschwingung erst ab 100 %).'}),
WT({n:'Lauter und breiter',start:()=>W1S(2),page:['mod'],rings:['menv:amp','menv:unidet','o1uni'],ph:W1PH,calc:W1C,
ab:[['Ohne',{'menv:amp':0,'menv:unidet':0,o1uni:1}],['Lauter und breiter',{}]],
task:'Hüllk. 2 → Lautstärke (+6 dB über den Takt) und → Uni-Verstimm. mit Osz 1 Unison 3: mit der Öffnung wird es breiter.',
why:'Der Anlauf ist sofort hörbar, keine Attack von 0. Die Lautstärke wächst nur ein wenig – die Hauptarbeit macht das Filter.',
nums:C=>{const d=C.db(1.98)-C.db(.002);return'Die Lautstärke wächst über den Takt um '+(d>=0?'+':'')+dec(d,1)+' dB, das Filter macht den Rest.';}}),
WT({n:'Komplett: Biss und Raum',start:()=>W1S(3),page:['fx','spur'],rings:['fx.drive','fx.rev'],ph:W1PH,calc:W1C,
ab:[['Ohne Drive und Hall',{'fx.drive':0,'fx.rev':0}],['Komplett',{}]],
task:'Drive 30 % (FX, nach dem Filter) und Hall 18 %.',
why:'Verzerrung nach dem Filter: die Obertöne kommen erst, wenn es offen ist. Der Einschlag auf der Eins ist eine eigene Spur – siehe Rezept „Impact“.',
nums:(C,P,s)=>'Drive (FX) '+val('fx.drive',getV(s,'fx.drive'))+' · Hall '+val('fx.rev',getV(s,'fx.rev'))+' · Cutoff am Gipfel '+hz(C.hz(1.99))+'.'})]},
{id:'W2',ch:6,kind:'w',n:'Monster-Swell zerlegt',sub:'Aus dem Nichts anschwellen, mit Vokal',short:'Monster-Swell',tasks:[
WT({n:'Aus dem Nichts',start:()=>W2S(0),page:['env','amp'],rings:['aA','aCurve','fenv'],ph:W2PH,calc:W2C,
ab:[['Ohne Amp-ATTACK',{aA:.001}],['Mit Amp-ATTACK 1,8 s',{}]],
task:'Säge, Säge +9 ct, Sub und viel rosa Rauschen. Tiefpass 120 Hz → 4,4 kHz in 2,1 s – und Amp-ATTACK 1,8 s.',
why:'Ein geschlossenes Filter ist nicht leise (gemessen nur 7,5 LU leiser). Aus dem Nichts kommt der Klang nur mit der Amp-ATTACK.',
nums:C=>'Lautstärke bei 0,25 s '+dB(C.db(.25))+', bei 1 s '+dB(C.db(1))+', bei 1,8 s '+dB(C.db(1.8))+' · Cutoff '+hz(C.hz(0))+' → '+hz(C.hz(2.05))+'.'}),
WT({n:'Der Mund geht auf: VOKAL',start:()=>W2S(1),page:['filter','ctl'],rings:['ftype','cutoff','fenv'],ph:W2PH,calc:W2C,
ab:[['Tiefpass (Schicht 1)',{ftype:0,cutoff:120,fenv:.87,res:.3,fA:2.1,fCurve:.4}],['VOKAL u → a',{}]],
task:'Typ VOKAL, Cutoff 5,1 kHz (= u), Hüllk.-Menge −100 %: der Mund geht von u nach a auf.',
why:'Beim Vokal-Filter heißt aufmachen: nach unten fahren – hier ist Minus richtig. Der Weg geht u-o-i-e-a. Langsam klingt es nach Tier, schnell nach Wah-Pedal.',
nums:(C,P)=>((P.ftype|0)===6?'Vokal bei 0 s „'+VOW(C.hz(0))+'“, bei 0,5 s „'+VOW(C.hz(.5))+'“, bei 1 s „'+VOW(C.hz(1))+'“, bei 1,7 s „'+VOW(C.hz(1.7))+'“.':'Typ '+FTYPE_LBL[P.ftype|0]+' – für den Mund: Typ VOKAL.')}),
WT({n:'Tonhöhenbogen und Kehle',start:()=>W2S(2),page:['mod'],rings:['menv:pitch','mA','lfo1:amp'],ph:W2PH,calc:W2C,graph:'pitch',
ab:[['Starr, ohne Kehle',{'menv:pitch':0,'lfo1:amp':0,o1semi:0,o2semi:0}],['Bogen und Kehle',{}]],
task:'Hüllk. 2 → Tonhöhe +4 HT, alle Oszillatoren −3 HT: −3 → +1 → −1,8 HT. LFO 1 Sinus 28 Hz → Lautstärke ±35 %.',
why:'Anheben, Gipfel, Ausatmen – wie eine Stimme. 28 Hz auf die Lautstärke hört man als raue Kehle; unter 15 Hz wird es ein Propeller, über 35 Hz ein Ton.',
nums:(C,P)=>{const o=+P.o1semi||0;return'Tonhöhe '+st1(o+C.st(0))+' → '+st1(o+C.st(1.1))+' bei 1,1 s → '+st1(o+C.st(2.05))+' am Notenende.';}}),
WT({n:'Komplett: dicht und groß',start:()=>W2S(3),page:['fx','spur'],rings:['fx.drive','fx.rev','fx.chorus.mode'],ph:W2PH,calc:W2C,
ab:[['Ohne Körper, Drive, Chorus, Hall',{ksF2:0,'fx.drive':0,'fx.chorus.mode':'off','fx.rev':0}],['Komplett',{}]],
task:'Der Körper: FILTER 2 Tiefpass parallel (120 Hz → 4,4 kHz, 10 dB leiser). Dazu Drive 30 %, Chorus I und Hall 20 %.',
why:'Der Vokal ist der Mund, FILTER 2 die Brust darunter – wie im Vorbild zwei Filter in einem Klang. Die Verzerrung macht es dicht und bissig, Chorus und Hall groß.',
nums:(C,P,s)=>'Körper '+((P.ksF2|0)?val('ksF2',+P.ksF2)+' '+hz(+P.ksF2c||1000)+' → '+hz((+P.ksF2c||1000)*Math.pow(2,(+P.ksF2e||0)*6))+' · ':'aus · ')+'Drive (FX) '+val('fx.drive',getV(s,'fx.drive'))+' · Chorus '+val('fx.chorus.mode',sndGet(s,'fx.chorus.mode'))+' · Hall '+val('fx.rev',getV(s,'fx.rev'))+'.'})]},
];
const RT=o=>Object.assign({info:true,check:infoChk,zones:()=>[]},o);
const rz=(id,n,sub,short,T)=>({id,ch:6,kind:'r',n,sub,short,tasks:[RT(T)]});
const RS=(id,p,n,fx,mods)=>lvl(va(p,n,fx,mods),LV[id]);
const R05G=.32,R05A=-18,R09K=.15,R09A=13.9;
const ARP16=()=>[69,72,76,79,81,79,76,72,69,72,76,79,81,79,76,72].map((n,k)=>[k*.125,.1,n,.8]);
const KSR=[
rz('R01','Hubschrauber','Szene, Intro, Übergang · Säge-LFO 9 Hz','Hubschrauber',{
start:()=>RS('R01',{o1lvl:0,noise:1,kfNc:2,ftype:0,cutoff:350,res:.3,drive:.3,fenv:0,kt:0,aA:1.5,aD:.1,aS:1,aR:.4,mA:2.2,mD:.1,mS:1,mR:.35,mCurve:.3,
l1shape:2,l1rate:9,l1sync:0,l1retrig:0,mode:1,poly:1},'Hubschrauber',{rev:.12},[rt('lfo1','amp',-.9),rt('lfo1','cutoff',kc(-.1)),rt('menv','cutoff',kc(.05))]),
page:['lfo','l1'],rings:['l1shape','lfo1:amp','lfo1:cutoff'],keys:['cutoff','l1shape','l1rate','lfo1:amp','lfo1:cutoff','menv:cutoff'],
ab:[['Billig: Sinus-Tremolo',{kfNc:1,cutoff:600,res:.2,aA:.2,l1shape:0,'lfo1:amp':.6,'lfo1:cutoff':0,'menv:cutoff':0}],['Richtig: Säge-Schläge',{}]],
ph:[[0,3.6,48,.8]],calc:{gate:3.6,dur:4.2,note:48},
task:'Szene im Intro oder Übergang – „Flug über die Stadt“.',
why:'Ein Rotorblatt ist ein Schlag, kein Wabern: LFO-Säge 9 Hz mit Minus auf die Lautstärke – schnell oben, dann ab. Derselbe LFO macht jeden Schlag heller.',
merk:'der Filter stillsteht und nur die Lautstärke wackelt (Sinus = Tremolo, kein Rotor).'}),
rz('R02','Laser','Akzent, Fill, Schuss · Hüllk. 2 → Tonhöhe','Laser-Zap',{
start:()=>RS('R02',{o1w:1,o1pw:.3,o1oct:1,o2w:0,o2oct:1,o2fine:12,o2lvl:.5,ftype:1,cutoff:2400,res:.55,drive:.15,kt:.6,fenv:0,aA:.001,aD:.35,aS:0,aR:.1,aCurve:.6,
mA:.001,mD:.18,mS:0,mR:.1,mCurve:.5,poly:4},'Laser-Zap',{rev:.1,dly:.35,drive:.15},[rt('menv','pitch',1),rt('menv','cutoff',kc(.3))]),
page:['env','mod'],rings:['mD','mCurve','menv:pitch'],keys:['menv:pitch','mD','mCurve','menv:cutoff','fx.dly'],graph:'pitch',
ab:[['Billig: Sinus, 450 ms',{o1w:3,o1oct:0,o2lvl:0,mD:.45,mCurve:0,res:0,'menv:cutoff':0}],['Richtig: Puls, 180 ms',{}]],
ph:[[0,.3,60,.9],[.75,.3,57,.9],[1.5,.3,62,.9]],calc:{gate:.3,dur:.8,note:60},
task:'Akzent auf der Eins, Fill-Ende, „Schuss“ in einer 80er-Sequenz.',
why:'Die Tonhöhe stürzt 2 Oktaven auf den Ton, am Anfang am schnellsten – gleichmäßig in Halbtönen. Der Filter fällt mit, das Echo macht eine Salve daraus.',
merk:'der Fall zu lang ist (über 400 ms wird es „Bombe fällt“), der Ton ein reiner Sinus ist oder jeder Schuss gleich klingt.'}),
rz('R03','Sirene','Spannung, Alarm · LFO auf Tonhöhe','Sirene',{
start:()=>RS('R03',{o1w:0,o1lvl:1,o2w:1,o2pw:.4,o2lvl:.7,ftype:1,cutoff:1800,res:.3,kt:1,drive:.2,fenv:0,aA:.02,aD:.1,aS:1,aR:.05,
l1shape:0,l1rate:.25,l1sync:0,l1retrig:1,mode:1,poly:1},'Sirene',{rev:.2,drive:.4},[rt('lfo1','pitch',.33)]),
page:['lfo','l1'],rings:['l1shape','l1rate','lfo1:pitch'],keys:['l1shape','l1rate','lfo1:pitch','kt','fx.drive'],
ab:[['Wail: Sinus 0,25 Hz',{}],['Yelp: Dreieck 3,5 Hz',{l1shape:1,l1rate:3.5,'lfo1:pitch':.25}]],alt:['Sirene Yelp',1],
ph:[[0,4,69,.8]],calc:{gate:4,dur:4.2,note:69},
task:'Spannung, Alarm-Hook, Rave-Zitat. Die LFO-Form bestimmt, welche Sirene es ist.',
why:'Ein LFO fährt die Tonhöhe: Sinus langsam = Wail, Dreieck schnell = Yelp. Keytrack 100 % und Drive machen den Trichter-Lautsprecher.',
merk:'es nach Theremin klingt (reiner Sinus) oder der volle Bass bleibt – eine echte Sirene hat keinen Bass.'}),
rz('R04','Wind','Atmosphäre · BP12, zwei krumme LFOs','Wind',{
start:()=>RS('R04',{o1lvl:0,noise:1,kfNc:1,ftype:3,cutoff:700,res:.7,kt:0,fenv:0,aA:1.5,aD:.1,aS:1,aR:2,l1shape:0,l1rate:.11,l1sync:0,l1retrig:1,
l2shape:1,l2rate:.37,l2sync:0,l2retrig:1,poly:2},'Wind',{rev:.25},[rt('lfo1','cutoff',kc(.15)),rt('lfo1','amp',.5),rt('lfo2','cutoff',kc(.06))]),
page:['lfo','l1'],rings:['l1rate','l2rate','lfo2:cutoff'],keys:['ftype','cutoff','res','l1rate','l2rate','lfo1:cutoff','lfo2:cutoff'],
ab:[['Billig: ein LFO, 0,5 Hz',{l1rate:.5,'lfo2:cutoff':0}],['Richtig: zwei krumme LFOs',{}]],
ph:[[0,6,60,.8]],calc:{gate:6,dur:7,note:60},
task:'Atmosphäre, Intro, Outro, Ruhe vor dem Sturm.',
why:'Wind ist Rauschen mit einer wandernden Tonhöhe: ein Bandpass mit Resonanz. Zwei langsame LFOs im krummen Verhältnis (0,11 : 0,37 Hz) machen die Böen unvorhersehbar – lauter und heller zugleich.',
merk:'man den Takt der Böen mitzählen kann – ein einziger LFO atmet wie eine Maschine.'}),
rz('R05','Meeresrauschen','Atmosphäre · Körper LP12 + Gischt FILTER 2','Meer',{
start:()=>RS('R05',{o1lvl:0,noise:1,kfNc:1,ftype:1,cutoff:250,res:.15,kt:0,fenv:.45,fvel:.5,fA:2,fD:3,fS:.1,fR:2.5,fCurve:.3,aA:1.8,aD:3.5,aS:.15,aR:2.5,poly:6,
ksF2:2,ksF2w:1,ksF2c:20000,ksF2r:.1,ksF2m:R05G,ksF2q:1,ksF2e:-.5,mA:2.4,mD:1.5,mS:0,mR:1.2,mCurve:.5},
'Meer',{rev:.3}),
page:['filter','f2'],rings:['ksF2','ksF2e','ksF2m'],keys:['ftype','cutoff','fenv','ksF2','ksF2q','mA'],
ab:[['Nur Körper: LP12',{ksF2:0}],['Körper + Gischt: FILTER 2',{}]],
alt:['Gischt',{kfNc:0,ftype:5,cutoff:2500,res:.1,fenv:0,aA:2.4,aD:1.5,aS:0,aR:1.2,lvDb:R05A,ksF2:0}],
ph:[[0,3.2,48,.9],[3.6,2.6,48,.7]],calc:{gate:3.2,dur:6,note:48},
task:'Atmosphäre, Chillout, Ruhe. Jede Welle ist eine Note: 2–4 s, jede anders lang.',
why:'Eine Welle baut sich auf (das Filter öffnet), bricht und rollt aus. Der Körper ist der Tiefpass, die Gischt FILTER 2 (Hochpass parallel): Hüllk. 2 öffnet ihn erst zum Bruch.',
merk:'alle Wellen gleich sind oder nur eine Schicht spielt – dann fehlt der Bruch.'}),
rz('R06','Riser (Rauschen)','Aufbau vor dem Drop · BP24 fährt hoch','Riser',{
start:()=>RS('R06',{o1w:0,o1uni:5,uniDet:.5,o1lvl:.3,noise:1,kfNc:0,ftype:2,cutoff:300,res:.45,kt:0,fenv:0,aA:rsL(),aCurve:.2,aD:.1,aS:1,aR:.01,
mA:rsL(),mD:.1,mS:1,mR:.02,mCurve:0,poly:2},'Riser',{rev:.18},[rt('menv','pitch',.5),rt('menv','cutoff',kc(.45))]),
page:['env','mod'],rings:['menv:cutoff','mA','aA'],keys:['ftype','menv:cutoff','menv:pitch','mA','aA','aR'],
ab:[['Billig: nur lauter',{'menv:cutoff':0,'menv:pitch':0}],['Richtig: Filter fährt',{}]],
ph:()=>[[0,rsL(),48,.8]],calc:()=>({gate:rsL(),dur:rsL()+.4,note:48}),
task:()=>'Aufbau vor dem Drop: 2 Takte bei '+Math.round(S.bpm)+' BPM, 1/8 Pause vor der Eins = '+dec(rsL(),2)+' s.',
why:'Ein Bandpass fährt durchs Rauschen nach oben (Hüllk. 2 → Cutoff), ein leiser Ton steigt eine Oktave mit. Am Ende hart abschneiden: die Stille vor der Eins macht den Drop größer.',
merk:'das Rauschen nur lauter wird, ohne Filterfahrt – oder der Riser bis in die Eins läuft.'}),
rz('R07','Riser (Shepard)','endloser Aufbau · drei Oktaven, blenden','Shepard-Riser',{
start:()=>RS('R07',{o1w:2,o1oct:0,o1lvl:0,o2w:2,o2oct:1,o2lvl:1,o3w:2,o3oct:2,o3lvl:1,ftype:1,cutoff:3000,res:0,kt:0,fenv:0,aA:.015,aD:.1,aS:1,aR:.02,
mA:2,mD:.1,mS:1,mR:.02,mCurve:0,poly:4},'Shepard-Riser',{rev:.22},[rt('menv','pitch',.5),rt('menv','o1lvl',1),rt('menv','o3lvl',-1)]),
page:['mod'],rings:['menv:pitch','menv:o1lvl','menv:o3lvl'],keys:['menv:pitch','menv:o1lvl','menv:o3lvl','mA'],graph:'pitch',
ab:[['Billig: alle gleich laut',{o1lvl:1,'menv:o1lvl':0,'menv:o3lvl':0}],['Richtig: unten ein, oben aus',{}]],
ph:[[0,2,48,.8],[2,2,48,.8],[4,2,48,.8]],calc:{gate:2,dur:2.2,note:48},
task:'Ein Aufbau, der immer weiter steigt, ohne oben anzukommen – Breaks, Intros, Film.',
why:'Drei Dreiecke im Oktavabstand steigen eine Oktave (Hüllk. 2 → Tonhöhe). Der unterste blendet ein, der oberste aus (Hüllk. 2 → Anteil). Nach einer Oktave ist alles wie am Anfang.',
merk:'alle drei gleich laut sind – dann hört man den Sprung bei jedem Neustart. Säge statt Dreieck stört die Täuschung.'}),
rz('R08','Downlifter','nach dem Drop · Filter schließt, Ton fällt','Downlifter',{
start:()=>RS('R08',{o1w:0,o1uni:3,o1lvl:.5,noise:.7,ftype:0,cutoff:250,res:.25,kt:0,fenv:0,aA:.005,aD:3,aS:0,aR:1,mA:.001,mD:2.5,mS:0,mR:.5,mCurve:.5,poly:2},
'Downlifter',{rev:.35},[rt('menv','cutoff',kc(.45)),rt('menv','pitch',.5)]),
page:['env','mod'],rings:['menv:cutoff','mD','fenv'],keys:['cutoff','fenv','menv:cutoff','menv:pitch','mD','aD'],
ab:[['Minus: Release öffnet',{cutoff:8000,fenv:-.75,fA:2.5,fD:.1,fS:1,fR:.8,fCurve:.3,aD:.1,aS:1,aR:.8,'menv:cutoff':0,'menv:pitch':0}],['Plus mit DECAY',{}]],
ph:[[0,2.6,48,.8]],calc:{gate:2.6,dur:3.6,note:48},
task:'Direkt nach dem Drop, wenn es nach unten in den ruhigen Teil geht.',
why:'Spiegelbild des Risers: der Filter springt auf und schließt langsam, ein Ton fällt eine Oktave – mit Plus und DECAY. Mit Minus geht der Filter beim Loslassen wieder auf (Release-Falle).',
merk:'er linear abfällt, keinen tiefen Anteil hat oder so lang ist wie der Riser davor – ein Downlifter ist meist kürzer (1–2 Takte).'}),
rz('R09','Impact','die Eins nach dem Aufbau · Sub + Körper','Impact-Sub',{
start:()=>RS('R09',{o1w:3,o1oct:-1,o1lvl:1,o2lvl:0,ftype:0,cutoff:20000,res:0,kt:0,fenv:0,drive:0,aA:.001,aD:1.5,aS:0,aR:.3,aCurve:.6,mA:.001,mD:.25,mS:0,mR:.1,mCurve:.7,poly:2},
'Impact-Sub',{rev:0},[rt('menv','pitch',1)]),
page:['env','mod'],rings:['menv:pitch','mD','aD'],keys:['o1w','menv:pitch','mD','aD','fx.rev'],graph:'pitch',
ab:[['Billig: Sub ohne Fall',{'menv:pitch':0}],['Sub: fällt 2 Oktaven',{}]],
alt:['Impact-Körper',{o1lvl:0,noise:1,kfNc:0,cutoff:150,res:.2,drive:.4,fenv:.7,fA:.001,fD:.25,fS:0,fR:.1,fCurve:.7,aD:.4,'menv:pitch':0,'fx.rev':.45,'fx.drive':.3,lvDb:R09A,
ksF2:2,ksF2w:1,ksF2c:20000,ksF2r:.1,ksF2m:R09K,ksF2q:1,ksF2e:-.6,mA:.001,mD:.02,mS:0,mR:.02,mCurve:.7}],
ph:[[0,.5,40,1]],calc:{gate:.5,dur:1.6,note:40},
task:'Die Eins nach Riser oder Pause, Szenenwechsel. Mindestens 1/8 Pause davor.',
why:'Schichten mit Aufgaben: der Sub (Sinus fällt 2 Oktaven in 0,25 s) gibt die Wucht, der Körper (Rauschen hell → dunkel, mit Hall) die Größe, der Knall darin (FILTER 2 Hochpass, 20 ms) den Biss. Zwei Spuren: „Lade: Impact-Körper“ für die zweite.',
merk:'Hall auf dem Sub liegt (die Bässe matschen) oder der Sub ohne Fall stumpf „wummt“.'}),
rz('R10','Whoosh','Übergang, Bewegung · Rauschen auf und zu','Whoosh',{
start:()=>RS('R10',{o1lvl:0,noise:1,kfNc:1,ftype:3,cutoff:400,res:.45,kt:0,fenv:.4,fvel:0,fA:.35,fD:.5,fS:0,fR:.3,fCurve:.4,aA:.35,aD:.5,aS:0,aR:.3,aCurve:.4,
l1shape:2,l1rate:1.2,l1sync:0,l1retrig:1,poly:4},'Whoosh',{rev:.2},[rt('lfo1','pan',1)]),
page:['env','flt'],rings:['fA','fD','lfo1:pan'],keys:['ftype','cutoff','fenv','fA','fD','lfo1:pan'],
ab:[['Whoosh',{}],['Rauschfahne',{ftype:1,cutoff:300,res:.2,fenv:0,fA:1.5,fS:1,fR:.005,fCurve:0,aA:1.5,aCurve:0,aS:1,aR:.005,mA:1.5,mS:1,mCurve:0,
'menv:fenv':.5,'menv:amp':1,'lfo1:pan':0,'fx.rev':.35,lvDb:1.4}]],alt:['Rauschfahne',1],
ph:[[0,1.5,60,.8]],calc:{gate:1.5,dur:2,note:60},
task:'Übergänge, Szenenwechsel – „etwas fliegt vorbei“. Die Rauschfahne führt in eine Eins.',
why:'Rauschen geht auf und wieder zu, Filter und Lautstärke gleichzeitig; ein LFO (Säge, Neustart) zieht es von links nach rechts. Die Rauschfahne schwillt spät an und bricht hart ab.',
merk:'alle Whooshes gleich lang sind oder der Klang in der Mitte stehen bleibt.'}),
rz('R11','Blubbern','Textur, Sequenz · S&H auf den Cutoff','Blubbern',{
start:()=>RS('R11',{o1w:0,o1lvl:1,o2w:1,o2pw:.4,o2fine:-6,o2lvl:.5,ftype:0,cutoff:700,res:.9,kt:.5,drive:.1,fenv:.25,fA:.001,fD:.09,fS:0,fR:.1,
aA:.002,aD:.4,aS:.85,aR:.2,l1shape:4,l1sync:.25,l1retrig:0,kfSh1:0,poly:4},'Blubbern',{rev:.15,dly:.35,chorus:{mode:'I',mix:.5,rate:1,depth:1}},[rt('lfo1','cutoff',kc(.25))]),
page:['filter','ctl'],rings:['res','l1sync|l1rate','lfo1:cutoff'],keys:['res','l1shape','l1sync|l1rate','lfo1:cutoff','fD'],rnd:true,
ab:[['Billig: Resonanz 40 %',{res:.4}],['Richtig: Resonanz 90 %',{}]],
alt:['Wasserblasen',{o1w:3,o2lvl:0,ftype:1,cutoff:20000,res:0,kt:0,fenv:0,aA:.001,aD:.08,aS:0,aR:.05,aCurve:.8,mA:.001,mD:.045,mS:0,mR:.05,mCurve:.6,
l1sync:0,l1rate:9,'lfo1:cutoff':0,'menv:pitch':-.3,'lfo1:pitch':.5,'fx.dly':.25,'fx.rev':.25,'fx.chorus.mode':'off',lvDb:12.8}],
ph:KS2PH.eighths(48),calc:{gate:.2,dur:.6,note:48},
task:'Textur in Sequenzen, „Daten“-Klang, Unterwasser-Szene.',
why:'Der Ton bleibt, nur der Cutoff springt 8-mal pro Sekunde auf einen neuen Zufallswert (S&H 1/16). Mit hoher Resonanz „spricht“ jeder Sprung. Blasen: kurzer Sinus, der nach oben zieht.',
merk:'die Resonanz zu niedrig ist (dann zappelt nur Rauschen) oder das Blubbern nicht im Takt läuft.'}),
rz('R12','Computer','80er-Textur, Hook · S&H im Raster','Computer',{
start:()=>RS('R12',{o1w:1,o1pw:.5,o1lvl:1,o2w:3,o2semi:7,o2lvl:.35,kfRm:.4,ftype:3,cutoff:1500,res:.5,kt:.6,fenv:0,aA:.002,aD:.1,aS:1,aR:.1,
l1shape:4,l1sync:.25,l1retrig:0,kfSh1:1,l2shape:3,l2sync:.25,l2retrig:0,poly:2},'Computer',{rev:.15,dly:.45},[rt('lfo1','pitch',.5),rt('lfo2','amp',-1)]),
page:['lfo','l1'],rings:['l1sync|l1rate','kfSh1','lfo2:amp'],keys:['l1sync|l1rate','kfSh1','lfo1:pitch','lfo2:amp','kfRm'],rnd:true,
ab:[['Billig: frei, ohne Raster',{l1sync:0,l1rate:7.3,kfSh1:0,kfRm:0,'lfo2:amp':0}],['Richtig: Takt, Tonart, Pausen',{}]],
ph:[[0,3.5,72,.8]],calc:{gate:3.5,dur:3.8,note:72},
task:'80er-Textur, Intro-Hook, „Computer rechnet“.',
why:'S&H wirft zufällige Tonhöhen. Erst Takt (1/16), Tonart und Pausen (LFO 2 Rechteck → Lautstärke) machen daraus „Computer“ statt „Fehler“. Der Ring gibt den Metallglanz.',
merk:'S&H frei läuft (falsche Töne, kein Takt) oder keine Pausen da sind. Profis nehmen 1–2 gute Takte auf und wiederholen sie.'}),
rz('R13','Pfeif-Swell','Aufbau, Übergang · das Filter pfeift','Pfeif-Swell',{
start:()=>RS('R13',{o1lvl:0,o2lvl:0,noise:.06,ftype:1,cutoff:130.81,res:1.1,kt:1,drive:.15,bass:0,fenv:0,fvel:0,aA:1.2,aD:.1,aS:1,aR:.8,ampVel:.3,
mA:4,mD:1,mS:1,mR:.8,mCurve:.1,l2shape:0,l2rate:5.5,l2sync:0,l2fade:1.5,l2retrig:1,poly:2},'Pfeif-Swell',{rev:.25,dly:.25},[rt('menv','cutoff',kc(.3)),rt('lfo2','cutoff',kc(.01))]),
page:['filter','ctl'],rings:['res','kt','menv:cutoff'],keys:['res','kt','cutoff','menv:cutoff','mA','lfo2:cutoff'],
ab:[['Billig: starr',{'lfo2:cutoff':0}],['Richtig: spätes Vibrato',{}]],
ph:[[0,5,72,.8]],calc:{gate:5,dur:5.8,note:72},
task:'Aufbau, Übergang, „Ufo“ – ein Spannungston über der Fläche.',
why:'Resonanz über 100 %: das Filter wird zum Oszillator, der Cutoff ist die Tonhöhe. Hüllk. 2 → Cutoff fährt 3 Oktaven hoch, die Amp-ATTACK macht das Anschwellen.',
merk:'das Pfeifen ganz starr ist – ein kleines, spät einsetzendes Vibrato macht es lebendig.'}),
rz('R14','Flöte','Melodie, Lead · Filter singt, Rauschen = Atem','Flöte',{
start:()=>RS('R14',{o1w:2,o1lvl:.06,o2lvl:0,noise:.04,ftype:0,cutoff:263,res:1.03,drive:.1,bass:0,kt:1,fenv:.05,fvel:0,fA:.001,fD:.06,fS:0,fR:.1,
aA:.07,aD:.2,aS:1,aR:.15,ampVel:.3,l1shape:0,l1rate:5,l1sync:0,l1fade:.4,l1retrig:1,mode:2,glide:.04,poly:1},'Flöte',{rev:.2,dly:.15},[rt('lfo1','pitch',.006)]),
page:['osc','mix'],rings:['noise','o1lvl','lfo1:pitch'],keys:['noise','o1lvl','ftype','res','aA','lfo1:pitch'],
ab:[['Falsch: Rauschen steht über',{noise:.5,o1lvl:0,ftype:1,res:1.02,aA:.001,fenv:0,'lfo1:pitch':0}],['Sauber',{}]],
ph:[[0,.6,67,.8],[.7,.6,69,.8],[1.4,.55,72,.8]],calc:{gate:.6,dur:1,note:67},
task:'Melodie, Lead, Gegenstimme – klingt ehrlich, nicht nach Sample.',
why:'Das Filter pfeift auf der Note (Resonanz 103 %, Keytrack 100 %). Wenig Rauschen wird im selben Filter zum Atem, ein leises Dreieck zündet den Ton. Das Vibrato kommt spät.',
merk:'über 10 % Rauschen über dem Ton steht, die Attack 0 ist (Klick statt Anblasen) oder das Vibrato sofort einsetzt.'}),
rz('R15','Stab','Akkord-Schläge, Offbeats · Sustain 0','Stab',{
start:()=>RS('R15',{o1uni:3,uniDet:.3,uniMix:.7,o2w:1,o2pw:.4,o2oct:-1,o2lvl:.35,ftype:0,cutoff:650,res:.28,drive:.3,kt:.5,fenv:.52,fvel:.4,fA:.001,fD:.22,fS:0,fR:.2,
aA:.002,aD:.45,aS:0,aR:.25,ampVel:.4,poly:6},'Stab',{rev:.15,chorus:{mode:'I',mix:.5,rate:1,depth:1}}),
page:['env','amp'],rings:['aS','fS','fx.rev'],keys:['aS','fS','fD','fenv','fx.rev'],
ab:[['Billig: hält, Hall 45 %',{aS:1,fS:.6,'fx.rev':.45}],['Richtig: kurz, Hall 15 %',{}]],
ph:KS2PH.stab(),calc:{gate:.3,dur:1.2,note:57},
task:'Akkord-Schläge auf Offbeats, Refrain-Akzente, House und 80er.',
why:'Ein Stab endet von selbst: beide Hüllkurven Sustain 0. Die Filter-Hüllkurve ist kurz und kräftig – jeder Schlag beginnt hell und wird sofort dunkel.',
merk:'das Sustain über 0 steht (der Stab klebt) oder der Hall zu lang ist (die Schläge verschwimmen).'}),
rz('R16','Pluck','Arpeggio, Riff · Filter viel kürzer als Amp','Pluck',{
start:()=>RS('R16',{o1uni:3,uniDet:.22,uniMix:.7,uniWidth:.9,o2w:1,o2oct:1,o2lvl:.25,ftype:0,cutoff:500,res:.2,drive:.15,kt:.6,fenv:.58,fvel:.4,fA:.001,fD:.16,fS:0,fR:.15,
fCurve:.7,aA:.001,aD:.5,aS:0,aR:.35,aCurve:.5,ampVel:.6,spread:.3,poly:6},'Pluck',{rev:.15,dly:.32}),
page:['env','flt'],rings:['fD','fCurve','aD'],keys:['fD','aD','fCurve','fenv','kt','fx.dly'],
ab:[['Waah: Filter so lang wie Amp',{fD:.5,fCurve:0,fR:.35}],['Tock: Filter 160 ms',{}]],
ph:KS2PH.riff(),calc:{gate:.2,dur:1,note:57},
task:'Arpeggio, Riff, Future-Pop-Melodie, Gitarren-Ersatz.',
why:'Das Filter ist viel schneller zu als die Lautstärke (etwa 1 : 3): ein heller Anriss, dann ein weicher, dunkler Ausklang. Die Kurve muss am Anfang sehr schnell sein.',
merk:'Filter- und Amp-DECAY gleich lang sind („Waah“) oder hohe Töne dumpfer klingen als tiefe (Keytrack 50–70 %).'}),
rz('R17','Pad mit Atmen','Fläche, Teppich · LFO 2 Takte','Pad atmet',{
start:()=>RS('R17',{o1uni:5,uniDet:.35,o2w:0,o2oct:-1,o2fine:7,o2lvl:.5,noise:.05,kfNc:1,ftype:0,cutoff:900,res:.15,kt:.3,fenv:.2,fA:1.5,fD:1.5,fS:.6,fR:3,
aA:1.5,aD:1,aS:.85,aR:3,l1shape:0,l1sync:8,l1retrig:0,poly:8},'Pad atmet',{rev:.3,chorus:{mode:'ENS',mix:.6,rate:1,depth:1}},[rt('lfo1','cutoff',kc(.08)),rt('lfo1','amp',.12)]),
page:['lfo','l1'],rings:['l1sync|l1rate','lfo1:cutoff','lfo1:amp'],keys:['l1sync|l1rate','lfo1:cutoff','lfo1:amp','aA','aR'],
ab:[['Ohne Atmen',{'lfo1:cutoff':0,'lfo1:amp':0}],['Mit Atmen',{}]],
ph:[57,60,64].map(n=>[0,6,n,.7]),calc:{gate:6,dur:7,note:57},
task:'Fläche unter Strophe oder Refrain, Teppich, Intro.',
why:'Ein Pad lebt, wenn es sich langsam im Takt bewegt: ein LFO (2 Takte) auf Cutoff und Lautstärke macht Einatmen und Ausatmen. Amp-ATTACK: aus dem Nichts, SUSTAIN: so lange du hältst.',
merk:'der LFO zu schnell oder gegen den Takt läuft oder das Release zu kurz ist (Akkordwechsel reißen ab).'}),
rz('R18','Nasses Arpeggio','Sequenz über dem Bass · BP12, langer Raum','Nasses Arp',{
start:()=>RS('R18',{o1w:0,o2w:1,o2pw:.35,o2fine:10,o2lvl:.4,ftype:3,cutoff:1200,res:.55,kt:.5,fenv:.25,fA:.001,fD:.08,fS:0,fR:.08,aA:.001,aD:.18,aS:0,aR:.08,poly:6},
'Nasses Arp',{rev:.35,dly:.45,chorus:{mode:'I',mix:.4,rate:1,depth:1}}),
page:['filter','ctl'],rings:['ftype','cutoff','fx.dly'],keys:['ftype','cutoff','res','aD','fx.dly','fx.rev'],
ab:[['LP24: Matsch',{ftype:0,cutoff:1500,res:.3,fenv:0}],['BP12: klar',{}]],
ph:ARP16(),calc:{gate:.1,dur:.6,note:69},
task:'1/16-Sequenz über dem Bass – Trance, Synthpop, Electro.',
why:'„Nass“ heißt: kurzer, trockener Ton – langer Raum. Das geht nur ohne Körper: Bandpass oder Hochpass nehmen ihn weg, dann deckt das Echo den Bass nicht zu.',
merk:'ein LP24 mit viel Hall den Körper zu Matsch macht oder das Amp-DECAY zu lang ist.'}),
rz('R19','Monster-Brüllen','Effekt, Drop · Ton fällt, Amp hält','Brüllen',{
start:()=>RS('R19',{mode:1,poly:1,o1w:0,o1fine:-7,o1lvl:.8,o2w:0,o2fine:7,o2lvl:.8,o3w:0,o3oct:1,o3lvl:.8,subLvl:.35,subW:0,noise:.45,ftype:0,cutoff:90,res:.5,kt:0,
fenv:.83,fvel:0,fA:.35,fD:1,fS:.55,fR:.7,fCurve:.7,aA:.03,aD:.8,aS:.8,aR:.6,mA:.001,mD:.35,mS:0,mR:.5,mCurve:.8,l1shape:0,l1rate:31,l1sync:0,l1retrig:0},
'Brüllen',{rev:.15,drive:.4},[rt('menv','pitch',5/24),rt('lfo1','pitch',.01),rt('lfo1','cutoff',kc(.03))]),
page:['env','mod'],rings:['menv:pitch','mD','aS'],keys:['menv:pitch','mD','aS','fenv','fA'],graph:'pitch',
ab:[['Starr',{'menv:pitch':0}],['Mit Fall +5 HT',{}]],alt:['Brüllen VOKAL',{ftype:6,cutoff:5060,fenv:-1,res:.4,fA:1.2,fS:1,fR:2,lvDb:-2.3}],
ph:[[0,1.6,39,.9]],calc:{gate:1.6,dur:2.4,note:39},
task:'Effekt, Hook, Drop-Akzent. Schicht für Schicht: Werkstatt „Monster-Swell“.',
why:'Ein Tier holt aus und lässt los: die Tonhöhe fällt am Anfang (+5 HT → 0 in 0,35 s), die Lautstärke bleibt oben (Sustain 80 %), während das Filter aufgeht. 31 Hz auf Tonhöhe und Cutoff geben die Kehle.',
merk:'das Amp-SUSTAIN klein ist (das Brüllen verpufft) oder die Tonhöhe starr bleibt.'}),
];
LES.push(...KSW,...KSR);
const lesBy=id=>LES.find(x=>x.id===id)||null;
const lesNo=l=>LES.indexOf(l)+1;
const LESN=()=>LES.filter(l=>!l.kind).length,RZL=()=>LES.filter(l=>l.kind==='r'),WSL=()=>LES.filter(l=>l.kind==='w');
const lesTag=l=>(l.kind==='w'?'W'+(WSL().indexOf(l)+1):l.kind==='r'?'':String(lesNo(l)));
const progDone=id=>progSet(id,q=>{q.d[id]=q.d[id]||Date.now();});
const prog=()=>{let p=null;try{p=uiPrefs().ks;}catch(e){}return p&&typeof p==='object'&&p.d&&typeof p.d==='object'?p:{d:{}};};
function progSet(id,f){try{const p=prog(),q={d:Object.assign({},p.d),last:p.last||null};f(q);setUiPref('ks',q);}catch(e){logErr(e);}}
const nextLes=()=>{const p=prog();return LES.find(l=>!p.d[l.id])||LES[0];};
function kf(sr){
let K=Math.tan(Math.PI*1681.974450955533/sr);const Q=.7071752369554196,Vh=Math.pow(10,3.999843853973347/20),Vb=Math.pow(Vh,.4996667741545416);
let a0=1+K/Q+K*K;const s1=[(Vh+Vb*K/Q+K*K)/a0,2*(K*K-Vh)/a0,(Vh-Vb*K/Q+K*K)/a0,2*(K*K-1)/a0,(1-K/Q+K*K)/a0];
K=Math.tan(Math.PI*38.13547087602444/sr);const Q2=.5003270373238773;a0=1+K/Q2+K*K;
return[s1,[1,-2,1,2*(K*K-1)/a0,(1-K/Q2+K*K)/a0]];
}
function loud(x,sr){
const[s1,s2]=kf(sr),y=new Float32Array(x.length);
let a1=0,a2=0,b1=0,b2=0,c1=0,c2=0,d1=0,d2=0;
for(let i=0;i<x.length;i++){
const v=x[i],u=s1[0]*v+s1[1]*a1+s1[2]*a2-s1[3]*b1-s1[4]*b2;a2=a1;a1=v;b2=b1;b1=u;
const w=u-2*c1+c2-s2[3]*d1-s2[4]*d2;c2=c1;c1=u;d2=d1;d1=w;y[i]=w;
}
const B=Math.round(.4*sr),H=Math.round(.025*sr),z=[],e=i=>(i>=0&&i<y.length?y[i]*y[i]:0);
let q=0;
for(let s=-B;s<y.length;s+=H){z.push(Math.max(0,q)/B);for(let i=s;i<s+H;i++)q+=e(i+B)-e(i);}
const L=q=>-.691+10*Math.log10(Math.max(1e-12,q)),g1=z.filter(q=>L(q)>-70);if(!g1.length)return-120;
const m1=g1.reduce((a,b)=>a+b,0)/g1.length,g2=g1.filter(q=>L(q)>L(m1)-10);
return L(g2.reduce((a,b)=>a+b,0)/Math.max(1,g2.length));
}
async function render(snds,notes,len){
const OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!OAC||typeof SynthHost==='undefined')throw new Error('kein Offline-Render');
const sr=48000,n=snds.length,oc=new OAC(n,Math.round(len*sr),sr);
await oc.audioWorklet.addModule(spk2KlSrc());
const mg=oc.createChannelMerger(n);mg.connect(oc.destination);
const Es=snds.map((snd,i)=>{
const g=oc.createGain();g.connect(mg,0,i);
const E=SynthHost.track(oc,g,wkFlat(snd),wkMods(snd),null,null);
E.node.port.postMessage({mkSeed:1});E.tempo(120,null);
notes.forEach(([t,d,nt,v],k)=>{E.on(k+1,nt,v,t+.05,null,0);E.off(k+1,t+.05+d);});E.flush();
return E;
});
oc.suspend(128*8/sr).then(async()=>{try{await Promise.all(Es.map(E=>(E.i53ping?E.i53ping():null)));}catch(e){}oc.resume();}).catch(()=>{});
const b=await oc.startRendering(),out=[];for(let i=0;i<n;i++)out.push(b.getChannelData(i));
for(const E of Es){try{E.dispose?E.dispose():E.node.disconnect();}catch(e){}}
return out;
}
const KS={card:null,rings:[],iv:0,tick:0,hear:null,hearT:0,seq:null,sheetP:null,lvBusy:null,mBusy:null,amber:'#ffb22e',tok:0};
const task=()=>(KS_L?KS_L.les.tasks[KS_L.k]:null);
const P_=()=>(KS_L&&S.tracks[KS_L.t]?S.tracks[KS_L.t].sound.p:null);
const vd3m=d=>{try{if(typeof VD3!=='undefined'&&VD3)VD3.mute=Math.max(0,(VD3.mute|0)+d);}catch(e){}};
function pickT(){
const ok=i=>{const tr=S.tracks[i];return!!(tr&&tr.kind==='synth'&&!tr.stimme&&!percIs(tr)&&tr.sound&&!tr.sound._nv);};
let t=ui1SynthT(false);if(t<0||!ok(t))t=ui1SynthT(true);
return t>=0&&ok(t)?t:-1;
}
function put(snd){applySound(KS_L.t,snd);UI.sndVer++;}
function begin(les,k){
k=Math.max(0,Math.min(les.tasks.length-1,k|0));
const t=KS_L?KS_L.t:pickT();
if(KS_L)end('next');
if(t<0){noTrack(les,k);return false;}
css();
try{ui1Home();}catch(e){logErr(e);}
try{if(V6A.ed){if(V6A.ed.ak1)ak1End();else v6aEdEnd();}}catch(e){logErr(e);}
if(UI.ab&&UI.ab.t===t&&UI.ab.side==='B'){try{toggleAB(t);}catch(e){logErr(e);}}
previewStop();
const tr=S.tracks[t];
const L={les,k,t,tr,orig:tr.sound,snap0:soundSnapshot(t),u0:UNDO.slice(),r0:REDO.slice(),sel0:R.selT,fails:0,tipN:0,
lastLen:UNDO.length,lastTop:UNDO[UNDO.length-1]||null,sig:'',res:null,solved:false,lv:{},anim:0,dot:{nv:0,t0:0},fold:false,t0:performance.now(),meas:null,hist:[],wia0:!!UI.wia};
L.u0set=new Set(L.u0);L.r0set=new Set(L.r0);
KS_L=L;
put(task().start());
progSet(les.id,q=>{q.last=les.id;});
if(les.kind==='w'&&k===les.tasks.length-1)progDone(les.id);
showPage();
cardMake();paintCard();evalNow(true);
clearInterval(KS.iv);KS.iv=setInterval(tick,100);
setTimeout(prefetch,60);
return true;
}
function showPage(){
const L=KS_L,pg=task().page;if(!L||!pg)return;
selectTrack(L.t);ED.tab=pg[0];if(pg[1])ED.sub[pg[0]]=pg[1];FXF.big=null;openEditor();
}
function end(how){
const L=KS_L;if(!L)return false;
stopHear();uiOff();
KS_L=null;
origBack(L);stackBack(L);
try{edUndoBtns();}catch(e){}UI.dirty.strip=true;
wiaBack(L);
if(how!=='abort'){
if(R.selT===L.t&&L.sel0!==L.t&&S.tracks[L.sel0])selectTrack(L.sel0);
if(R.editor==='synth')safeRebuild(openEditor);
}
return true;
}
function wiaBack(L){if(!!UI.wia!==L.wia0){UI.wia=L.wia0;try{wiaPaint();}catch(e){}}}
function origBack(L){if(S.tracks[L.t]!==L.tr)return;vd3m(1);try{applySound(L.t,L.orig);}finally{vd3m(-1);}}
const lesStep=(L,e)=>!!e&&(e.kind==='sound'?e.track===L.t:e.kind==='group'&&Array.isArray(e.items)&&e.items.length>0&&e.items.every(x=>x&&x.kind==='sound'&&x.track===L.t));
function stackBack(L){
const fu=UNDO.filter(e=>!L.u0set.has(e)&&!lesStep(L,e)),fr=REDO.filter(e=>!L.r0set.has(e)&&!lesStep(L,e));
UNDO.length=0;UNDO.push(...L.u0,...fu);
REDO.length=0;REDO.push(...(fu.length||fr.length?fr:L.r0));
L.u0=UNDO.slice();L.u0set=new Set(L.u0);L.r0=REDO.slice();L.r0set=new Set(L.r0);
}
function noTrack(les,k){
if(typeof xlCanAddT==='function'?!xlCanAddT():NT()>=MAX_T){toast('Die Klangschule braucht eine Synth-Spur – alle '+NT()+' Spuren sind belegt');return;}
css();
openPop(null,p=>{
p.classList.add('ksnt');p.innerHTML='<p>Die Klangschule braucht eine <span class="nw">freie Synth-Spur.</span></p>';
const row=el('div','savrow'),go=el('button','mbtn rb go','Spur anlegen'),no=el('button','mbtn rb','Abbrechen');
go.dataset.a='add';no.dataset.a='no';row.append(go,no);p.appendChild(row);guardTouch(p);
onTap(go,()=>{closePop();const i=addTrack();if(i>=0)setTimeout(()=>begin(les,k),0);});
onTap(no,()=>closePop());
},{name:'ksnt'});
UI.lastToast='Die Klangschule braucht eine freie Synth-Spur';
}
function uiOff(){
const L=KS_L;clearInterval(KS.iv);KS.iv=0;
if(L&&L.anim){cancelAnimationFrame(L.anim);L.anim=0;}
ringsOff();if(KS.card){try{KS.card.remove();}catch(e){}KS.card=null;}
}
function take(dst){
const L=KS_L;if(!L)return false;
if(dst==null)dst=L.t;
const tr=S.tracks[dst];if(!tr||tr.kind!=='synth'||percIs(tr))return false;
const snd=deep(S.tracks[L.t].sound),nm=L.les.kind?snd.name:null;snd.name=nm&&/^Schule: /.test(nm)?nm:NAME(L.les.short);snd.origin=null;snd.id=null;
if(L.les.kind==='r')progDone(L.les.id);
stopHear();uiOff();KS_L=null;
origBack(L);stackBack(L);
wiaBack(L);
const before=soundSnapshot(dst);
applySound(dst,snd);undoPush({kind:'sound',track:dst,before,label:'Klangschule: '+(nm?snd.name.slice(8):L.les.short)});markDirty();
if(R.editor==='synth')safeRebuild(openEditor);
toast('Übernommen: „'+snd.name+'“ auf '+tr.name,{label:'Rückgängig',fn:()=>undo()});
return true;
}
function undoGate(redo){
const L=KS_L;if(!L)return false;
if(!redo){const top=UNDO[UNDO.length-1];if(!top||L.u0set.has(top)){toast('Anfang der Lektion – ✕ in der Karte holt deinen Klang zurück');return true;}return false;}
const top=REDO[REDO.length-1];if(top&&L.r0set.has(top)){toast('In der Lektion geht ↷ nur für Lektionsschritte');return true;}
return false;
}
function evalNow(force){
const L=KS_L,T=task(),P=P_();if(!L||!T||!P)return null;
const sig=UI.sndVer+'|'+L.k;
if(!force&&sig===L.sig)return L.res;
const snd=S.tracks[L.t].sound;
L.sig=sig;L.C=calc(P,fnv(T.calc),snd.mods);let r=T.check(L.C,P,snd);
if(T.meas&&r.ok){
const M=L.meas&&L.meas.sig===sig&&L.meas.r?L.meas:null;
if(M)r=Object.assign(T.meas.check(M.r,P,snd),{m:true});
else r={ok:false,pend:true,v:r.v,msg:(r.pre||'Rechnung passt')+' – jetzt ▶ Prüfen: 2 s hören und messen.'};
}
L.res=r;
if(L.res.ok&&!L.res.info&&!T.bonus&&!L.solved){L.solved=true;progSet(L.les.id,q=>{q.d[L.les.id]=Date.now();});}
paintFb();draw();
return L.res;
}
const failTip=()=>{const L=KS_L;L.fails++;const want=L.fails>=4?2:L.fails>=2?1:0;if(want>L.tipN){L.tipN=want;paintTip();}};
function watchSteps(){
const L=KS_L;const n=UNDO.length,top=UNDO[n-1]||null;
if(n===L.lastLen&&top===L.lastTop)return;
const pushed=n>L.lastLen||(n===L.lastLen&&top!==L.lastTop&&!L.u0set.has(top));
L.lastLen=n;L.lastTop=top;
if(!pushed||!top||top.kind!=='sound'||top.track!==L.t||/Zeig es mir/.test(top.label||''))return;
const r=evalNow(true);if(r&&!r.ok&&!r.pend)failTip();
}
function find(key){
const L=KS_L,sh=EL.synthSheet;
if(!sh||!sh.classList.contains('open')||R.editor!=='synth'||!L||R.selT!==L.t)return null;
if(key.indexOf('|')>0){const ks=key.split('|');for(const k of ks){const e=sh.querySelector('.sh-body [data-key="'+k+'"]');if(e&&ui1Shown(e))return{el:e,via:null};}key=ks[0];}
const k=sh.querySelector('[data-key="'+key+'"]');if(k&&ui1Shown(k))return{el:k,via:null};
const pg=PAGE[key]||(isRt(key)?['mod']:null);if(!pg)return null;
if(ED.tab!==pg[0]){const b=sh.querySelector('.sh-tabs .tab[data-tab="'+pg[0]+'"]');return b&&ui1Shown(b)?{el:b,via:TABN[pg[0]]}:null;}
const s=pg[1]?sh.querySelector('.sh-subs .stab[data-sub="'+pg[1]+'"]'):null;return s&&ui1Shown(s)?{el:s,via:SUBN[pg[1]]||pg[1]}:null;
}
function ringsOff(){for(const r of KS.rings){try{r.remove();}catch(e){}}KS.rings=[];}
function rings(){
const T=task();if(!T){ringsOff();return[];}
const groups=[];
T.rings.forEach((key,i)=>{const f=find(key);if(!f)return;const g=groups.find(x=>x.el===f.el);const lb=(i+1)+' '+(T.info?lblI(key):lbl(key));
if(g){g.lb+=' · '+lb;g.keys.push(key);}else groups.push({el:f.el,lb:lb+(f.via?' › '+f.via:''),keys:[key],via:f.via});});
while(KS.rings.length>groups.length){const r=KS.rings.pop();try{r.remove();}catch(e){}}
groups.forEach((g,j)=>{
let r=KS.rings[j];if(!r){r=el('div','ksring');r.setAttribute('aria-hidden','true');r.appendChild(el('span','ksrl'));document.body.appendChild(r);KS.rings[j]=r;}
const b=g.el.getBoundingClientRect();r._g=g;
r.style.left=Math.round(b.left-3)+'px';r.style.top=Math.round(b.top-3)+'px';r.style.width=Math.round(b.width+6)+'px';r.style.height=Math.round(b.height+6)+'px';
r.classList.toggle('lb',b.top<30);if(r.firstChild.textContent!==g.lb)r.firstChild.textContent=g.lb;
const sp=r.firstChild;sp.style.left='';const lr=sp.getBoundingClientRect(),ov=lr.right-(window.innerWidth-4);
if(ov>0)sp.style.left=Math.round(-2-Math.min(ov,lr.left-4))+'px';
});
const lr=[];for(const r of KS.rings){const a=r.firstChild.getBoundingClientRect();if(lr.some(q=>a.left<q.right&&a.right>q.left&&a.top<q.bottom&&a.bottom>q.top)){r.classList.toggle('lb',!r.classList.contains('lb'));}lr.push(r.firstChild.getBoundingClientRect());}
return groups;
}
function cardMake(){
if(KS.card&&KS.card.isConnected)return KS.card;
const c=KS.card=el('div','kscard');c.setAttribute('role','dialog');c.setAttribute('aria-label','Klangschule');
for(const ev of['pointerdown','pointerup','click','touchstart'])c.addEventListener(ev,e=>e.stopPropagation(),ev==='touchstart'?{passive:true}:false);
onTap(c,b=>act(b.dataset.a,b),'button[data-a]');
document.body.appendChild(c);
return c;
}
function paintCard(){
const L=KS_L,T=task(),c=KS.card;if(!L||!T||!c)return;
const n=lesNo(L.les),ab=T.ab,kd=L.les.kind||'',lay=kd==='w',nT=L.les.tasks.length;
const hd=lay?'Werkstatt · Schicht '+(L.k+1)+'/'+nT:kd==='r'?'Rezept '+(RZL().indexOf(L.les)+1)+'/'+RZL().length:'Klangschule · '+n+'/'+LESN()+(T.bonus?' · Bonus':'');
const pOk=n>1||(lay&&L.k>0),nOk=n<LES.length||(lay&&L.k<nT-1),unit=lay?'Schicht':'Lektion';
const tl=lay?L.les.n+': '+T.n:L.les.n;
c.classList.toggle('fold',!!L.fold);
c.innerHTML=`<div class="ksh"><button class="rb" data-a="prev" aria-label="${lay&&L.k>0?'Vorige Schicht':'Vorige Lektion'}"${pOk?'':' disabled'}>◀</button>`+
`<span class="kst"><small>${esc(hd)}</small><b>${esc(tl)}</b></span><span class="kss" aria-live="polite"></span>`+
`<button class="rb" data-a="next" aria-label="${lay&&L.k<nT-1?'Nächste Schicht':'Nächste '+unit}"${nOk?'':' disabled'}>▶</button>`+
`<button class="rb" data-a="fold" aria-label="${L.fold?'Karte aufklappen':'Karte einklappen'}">${L.fold?'▴':'▾'}</button>`+
`<button class="rb" data-a="x" aria-label="Lektion schließen – dein Klang kommt zurück">✕</button></div>`+
`<div class="ksbody"><div class="ksab"><span class="kl">Hör mal</span><button class="rb" data-a="a">▶ ${esc(ab[0][0])}</button><button class="rb" data-a="b">▶ ${esc(ab[1][0])}</button><button class="rb" data-a="alt" aria-label="Beide im Wechsel hören">im Wechsel</button></div>`+
(T.ab2?`<div class="ksab"><span class="kl">Typ</span><button class="rb" data-a="c">▶ ${esc(T.ab2[0][0])}</button><button class="rb" data-a="d">▶ ${esc(T.ab2[1][0])}</button><button class="rb" data-a="alt2" aria-label="Beide im Wechsel hören">im Wechsel</button></div>`:'')+
`<div class="kshear" role="status"></div>`+
`<div class="kstask"><span class="kl">${lay?'Neu':kd==='r'?'Wofür':'Aufgabe'}</span> ${esc(fnv(T.task))}</div>`+
`<div class="ksfb"><span></span></div><div class="kstip" hidden></div>`+
`<div class="ksgw"><canvas class="ksg" aria-label="${GLEG[gmode()][1]}"></canvas></div>`+
`<div class="ksleg">${GLEG[gmode()][0]}</div></div>`+
(T.info?`<div class="ksact"><button class="rb w2${UI.wia?' on':''}" data-a="wia" aria-label="Was ist anders? – Punkte an den Reglern, die diesen Klang machen">◎ Was ist anders?</button>`+
(T.alt?`<button class="rb w2" data-a="ld">Lade: ${esc(altOn(T)?L.les.short:T.alt[0])}</button>`:'')+`<button class="rb" data-a="me">▶ Dein Stand</button>`
:`<div class="ksact"><button class="rb" data-a="tip">Tipp</button><button class="rb" data-a="show">Zeig es mir</button><button class="rb" data-a="me">▶ Dein Stand</button>`)+
`<button class="rb" data-a="take" aria-label="Als Klang übernehmen">Übernehmen</button></div>`;
L.cv=c.querySelector('canvas.ksg');
paintHear();paintFb();paintTip();place();draw();
}
function paintFb(){
const L=KS_L,c=KS.card,T=task();if(!L||!c||!L.res)return;
const fb=c.querySelector('.ksfb'),s=c.querySelector('.kss');if(!fb)return;
const bonus=L.res.ok&&L.les.tasks[L.k+1]&&L.les.tasks[L.k+1].bonus,nxl=T.layer&&L.les.tasks[L.k+1];
const mb=T.meas&&!L.res.ok&&(L.res.pend||L.res.m)?`<button class="rb" data-a="meas" aria-label="2 Sekunden spielen und am Spur-Ausgang messen"${KS.mBusy?' disabled':''}>${KS.mBusy?'misst …':'▶ Prüfen'}</button>`:'';
const html=`<span>${esc(L.res.msg)}</span>`+(bonus?'<button class="rb" data-a="bonus">Bonus ▶</button>':nxl?`<button class="rb" data-a="lay">Schicht ${L.k+2} ▶</button>`:mb);
if(fb._h!==html){fb._h=html;fb.innerHTML=html;}
const lg=c.querySelector('.ksleg'),cv=c.querySelector('canvas.ksg'),gm=GLEG[gmode()];
if(lg&&lg._m!==gm){lg._m=gm;lg.innerHTML=gm[0];if(cv)cv.setAttribute('aria-label',gm[1]);}
fb.classList.toggle('ok',!!L.res.ok&&!L.res.info);
const dn=L.res.info?!!prog().d[L.les.id]:!!L.res.ok;
if(s){s.textContent=dn?'✓':L.res.info?'neu':'offen';s.classList.toggle('ok',dn);s.setAttribute('aria-label',dn?'erledigt':L.res.info?'noch nicht erledigt':'noch nicht geschafft');}
paintTip();
void T;
}
function paintTip(){
const L=KS_L,c=KS.card,T=task();if(!L||!c||!T)return;
const tp=c.querySelector('.kstip');if(!tp)return;
let h='';
if(L.tipN>0)h='<b>Tipp '+L.tipN+':</b> '+esc(fnv(T.tips[Math.min(L.tipN,T.tips.length)-1]));
if(L.res&&L.res.ok)h=T.info?(T.layer?'<b>Warum:</b> '+esc(T.why):'<b>Prinzip:</b> '+esc(T.why)+'<br><b>Klingt billig, wenn</b> '+esc(T.merk))
:(T.after?esc(T.after)+'<br>':'')+'<b>Merksatz:</b> '+esc(T.merk);
tp.hidden=!h;if(tp._h!==h){tp._h=h;tp.innerHTML=h;}
const tb=c.querySelector('button[data-a="tip"]');if(tb)tb.disabled=!!(L.res&&L.res.ok)||L.tipN>=T.tips.length;
}
function place(){
const c=KS.card;if(!c||!c.isConnected)return;
if(typeof p483KsFold==='function'&&p483KsFold(KS_L,KS.rings)){paintCard();return;}
const vw=window.innerWidth,vh=window.innerHeight,land=vw>vh,sa=8,cw=Math.min(400,vw*.47);
let top0=sa;
const rs=[];for(const r of KS.rings){const b=r.getBoundingClientRect();if(!b.width)continue;const l=r.firstChild.getBoundingClientRect();
rs.push({l:Math.min(b.left,l.left),r:Math.max(b.right,l.right),t:Math.min(b.top,l.top),b:Math.max(b.bottom,l.bottom)});}
const free=(x0,x1)=>{const L=rs.filter(q=>q.r>x0&&q.l<x1).sort((a,b)=>a.t-b.t),out=[];let y=top0;
for(const q of L){if(q.t-sa>y)out.push({t:y,b:q.t-sa});y=Math.max(y,q.b+sa);}if(vh-sa>y)out.push({t:y,b:vh-sa});return out;};
const cols=land?[['l',sa,sa+cw],['r',vw-sa-cw,vw-sa]]:[['',sa,vw-sa]];
const kx=rs.length?rs.reduce((a,q)=>a+(q.l+q.r)/2,0)/rs.length:0;
let best=null;
for(const T of(typeof p483KsTops==='function'?p483KsTops(sa):[{t:sa,min:0}])){top0=T.t;best=null;
for(const[side,x0,x1]of cols)for(const B of free(x0,x1)){
const h=B.b-B.t,sc=h+(B.b>=vh-sa?20:0)+(land&&((side==='r')===(kx<vw/2))?30:0);
if(!best||sc>best.sc)best={side,t:B.t,b:B.b,h,sc};
}
if(best&&best.h>=T.min)break;}
if(!best)best={side:land?'r':'',t:top0,b:vh-sa,h:vh-sa-top0};
c.classList.toggle('ld',land);c.classList.toggle('r',best.side==='r');c.classList.toggle('l',best.side==='l');
c.style.maxHeight=Math.max(100,best.h)+'px';
if(best.b>=vh-sa){c.style.top='';c.style.bottom=sa+'px';}else{c.style.bottom='';c.style.top=Math.round(best.t)+'px';}
}
const GLEG={
cut:['<i>━ Cutoff</i> · ━ Lautstärke · grau = Ziel · ┆ Taste los','Verlauf: Cutoff und Lautstärke über die Zeit'],
pitch:['<i>━ Tonhöhe (HT)</i> · ━ Lautstärke · grau = Ziel · ┆ Taste los','Verlauf: Tonhöhe und Lautstärke über die Zeit'],
stair:['<i>━ Tonhöhe beim Spielen</i> · Linien = Töne der Tonart','Treppe: die gespielte Tonhöhe der letzten 2,5 Sekunden'],
spec:['<i>▮ gemessen</i> · Bänder in dB · grau = Ziel','Messung: Pegel je Oktavband am Spur-Ausgang'],
cents:['Pfeifton je Note in Cent: ○ Rechnung · <i>● gemessen</i> · grau = ±15 ct','Pfeifton je Note in Cent, Rechnung und Messung'],
};
function gmode(){
const L=KS_L,T=task();if(!L||!T)return'cut';
if(T.graph==='cents')return'cents';
if(T.meas&&L.meas&&L.meas.r&&L.meas.sig===L.sig)return'spec';
return T.graph||'cut';
}
function draw(){
const L=KS_L,T=task(),cv=L&&L.cv;if(!cv||!cv.isConnected||!L.C||L.fold)return;
const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
const dpr=Math.min(2,window.devicePixelRatio||1),W=Math.round(w*dpr),H=Math.round(h*dpr);
if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;}
const g=cv.getContext('2d'),C=L.C,mode=gmode();g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
if(mode==='spec'){drawSpec(g,w,h);return;}
if(mode==='cents'){drawCents(g,w,h);return;}
if(mode==='stair'){drawStair(g,w,h);return;}
const X=t=>3+(w-6)*t/C.dur,yH=f=>h-3-(h-6)*Math.log2(Math.max(20,Math.min(20000,f))/20)/Math.log2(1000),yD=d=>h-3-(h-6)*(Math.max(-48,Math.min(0,d))+48)/48;
let s0=-2,s1=26;if(mode==='pitch'){for(let b=0;b<C.nb;b+=8){s0=Math.min(s0,C.so[b]-1);s1=Math.max(s1,C.so[b]+1);}}
const yS=s=>h-3-(h-6)*(Math.max(s0,Math.min(s1,s))-s0)/(s1-s0);
g.fillStyle='rgba(255,255,255,.14)';
for(const z of T.zones(C,L.res)||[]){const Y=z.ax==='hz'?yH:z.ax==='st'?yS:yD,a=Y(z.y1),b=Y(z.y0);g.fillRect(X(z.t0),Math.min(a,b),Math.max(2,X(z.t1)-X(z.t0)),Math.max(2,Math.abs(b-a)));}
g.strokeStyle='rgba(255,255,255,.08)';g.lineWidth=1;g.beginPath();
if(mode==='pitch'){for(let s=Math.ceil(s0/12)*12;s<=s1;s+=12){g.moveTo(0,yS(s));g.lineTo(w,yS(s));}}else for(const f of[100,1000,10000]){g.moveTo(0,yH(f));g.lineTo(w,yH(f));}
g.stroke();
g.setLineDash([3,3]);g.strokeStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(X(C.gate),0);g.lineTo(X(C.gate),h);g.stroke();g.setLineDash([]);
const N=200,line=(col,f)=>{g.strokeStyle=col;g.lineWidth=2;g.beginPath();for(let i=0;i<N;i++){const t=C.dur*i/(N-1),y=f(t);if(i)g.lineTo(X(t),y);else g.moveTo(X(t),y);}g.stroke();};
line('rgba(244,241,234,.9)',t=>yD(C.db(t)));
if(mode==='pitch')line(KS.amber,t=>yS(C.st(t)));else line(KS.amber,t=>yH(C.hz(t)));
const d=L.dot;if(d.on){g.fillStyle=KS.amber;g.beginPath();g.arc(X(d.x),mode==='pitch'?yS(d.st):yH(d.hz),4,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(X(d.x),yD(d.db),4,0,7);g.fill();}
}
const OCT=[31.5,63,125,250,500,1000,2000,4000,8000,16000];
function drawSpec(g,w,h){
const L=KS_L,T=task(),M=L.meas.r;if(!M||!M.bands)return;
const n=OCT.length,bw=(w-6)/n,top=Math.max(...M.bands),yD=d=>h-3-(h-6)*(Math.max(-60,Math.min(0,d))+60)/60;
g.fillStyle='rgba(255,255,255,.14)';
if(T.meas.kind==='low')g.fillRect(3,yD(-18),bw*2.27,h-3-yD(-18));
if(T.meas.kind==='hf'){const x0=3+bw*7.58;g.fillRect(x0,yD(-50),w-3-x0,h-3-yD(-50));}
const lb=T.meas.kind==='line'?Math.round(Math.log2(440*Math.pow(2,(fnv(T.meas.ph)[0][2]-69)/12)/31.5)):-1;
M.bands.forEach((b,i)=>{const lo=T.meas.kind==='low'?i<=2:T.meas.kind==='hf'?i>=7:i===lb;g.fillStyle=lo?KS.amber:'rgba(244,241,234,.75)';const y=yD(b-top);g.fillRect(3+i*bw+2,y,bw-4,Math.max(1,h-3-y));});
g.fillStyle='rgba(244,241,234,.55)';g.font='600 9px '+getComputedStyle(document.body).fontFamily;
for(const[i,s]of[[1,'63'],[3,'250'],[5,'1k'],[7,'4k'],[9,'16k']])g.fillText(s,3+i*bw+2,10);
}
function drawCents(g,w,h){
const L=KS_L,T=task(),P=P_();if(!P)return;
const ph=fnv(T.meas.ph),notes=ph.map(x=>x[2]),M=L.meas&&L.meas.sig===L.sig?L.meas.r:null,R0=100;
const yC=c=>h/2-(h/2-5)*Math.max(-R0,Math.min(R0,c))/R0,cw=(w-6)/notes.length;
g.fillStyle='rgba(255,255,255,.14)';g.fillRect(3,yC(15),w-6,yC(-15)-yC(15));
g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=1;g.beginPath();g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke();
g.font='600 10px '+getComputedStyle(document.body).fontFamily;
notes.forEach((n,i)=>{
const x=3+cw*(i+.5),c0=69+12*Math.log2(Math.max(20,+P.cutoff)/440)+(+P.kt||0)*(n-60)-n,rc=(((c0%12)+18)%12-6)*100;
g.strokeStyle=KS.amber;g.lineWidth=2;g.beginPath();g.arc(x-8,yC(rc),4,0,7);g.stroke();
if(Math.abs(rc)>R0){g.fillStyle=KS.amber;g.fillText(rc>0?'▲':'▼',x-12,rc>0?11:h-3);}
const m=M&&M.cents?M.cents.find(q=>q.n===n):null;
if(m&&m.c!=null){g.fillStyle=KS.amber;g.beginPath();g.arc(x+8,yC(m.c),4,0,7);g.fill();}
g.fillStyle='rgba(244,241,234,.6)';g.fillText(NN(n),x-24,h-3);
});
}
function drawStair(g,w,h){
const L=KS_L,now=performance.now(),span=2500,hs=(L.hist||[]).filter(q=>now-q.t<span);
let lo=48,hi=72;for(const q of hs){lo=Math.min(lo,Math.floor(q.p)-2);hi=Math.max(hi,Math.ceil(q.p)+2);}
const yP=p=>h-3-(h-6)*(p-lo)/Math.max(1,hi-lo),X=t=>3+(w-6)*(1-(now-t)/span);
const K=S.key||{root:0,scale:'ionian'},SC=Harmony.SCALES[K.scale]||Harmony.SCALES.ionian;
g.lineWidth=1;
for(let p=Math.ceil(lo);p<=hi;p++){const iv=Harmony.PC(p-K.root);if(!SC.includes(iv))continue;g.strokeStyle=iv===0?'rgba(255,255,255,.28)':'rgba(255,255,255,.1)';g.beginPath();g.moveTo(0,Math.round(yP(p))+.5);g.lineTo(w,Math.round(yP(p))+.5);g.stroke();}
if(hs.length<2){g.fillStyle='rgba(244,241,234,.55)';g.font='600 11px '+getComputedStyle(document.body).fontFamily;g.fillText('Spiel eine Taste – die Treppe erscheint hier.',8,h/2+4);return;}
g.strokeStyle=KS.amber;g.lineWidth=2;g.beginPath();
hs.forEach((q,i)=>{const x=X(q.t),y=yP(q.p);if(!i||q.t-hs[i-1].t>200)g.moveTo(x,y);else{g.lineTo(x,yP(hs[i-1].p));g.lineTo(x,y);}});
g.stroke();
}
function live(){
const L=KS_L,d=L.dot,now=performance.now();
const fresh=typeof MLIVE!=='undefined'&&MLIVE.scope&&MLIVE.track===L.t&&now-MLIVE.at<250;
const nv=fresh?MLIVE.nv|0:0;
if(nv>0&&!(d.nv>0))d.t0=now;
d.nv=nv;
const was=d.on;d.on=nv>0&&!!L.C;
if(d.on){
const C=L.C,ks=MLIVE.ks&&MLIVE.ks.length>=4?MLIVE.ks:null;d.e1=!!ks;
d.x=Math.min(C.dur,ks&&ks.length>=5?ks[4]:(now-d.t0)/1000);
if(ks){d.hz=Math.min(20000,+ks[0]||20);d.db=ks[1]>1e-6?20*Math.log10(ks[1]):-120;d.st=ks[2]-ks[3];(L.hist=L.hist||[]).push({t:now,p:+ks[2]});if(L.hist.length>200)L.hist.splice(0,L.hist.length-200);}
else{
const fe=+MLIVE.scope[SRC_IDX.fenv]||0,ae=+MLIVE.scope[SRC_IDX.aenv]||0,me=+MLIVE.scope[SRC_IDX.menv]||0;
d.hz=440*Math.pow(2,(Math.max(0,C.cut0+C.fe*72*fe*C.velF)-69)/12);d.db=ae>1e-6?20*Math.log10(ae):-120;d.st=C.ma*24*me;
}
}
if(d.on||was||(L.hist&&L.hist.length&&gmode()==='stair'))draw();
}
const VW=['a','b','c','d'];
const abOf=(T,i)=>(i<2?T.ab[i]:T.ab2?T.ab2[i-2]:null);
const variant=(T,i)=>patch(T.start(),fnv(abOf(T,i)[1]));
const phLen=(T,s)=>fnv(T.ph).reduce((m,[t,d])=>Math.max(m,t+d),0)+Math.min(2.5,(+s.p.aR||.3)+.3);
const drvFx=(x,d)=>{if(!(d>.005))return x;const k=1+Math.round(d*100)/100*8,th=Math.tanh(k),g=1/(1+d*1.5),y=new Float32Array(x.length);
for(let i=0;i<x.length;i++)y[i]=Math.tanh(k*Math.max(-1,Math.min(1,x[i])))/th*g;return y;};
const WET_T=1.5;
const chOf=s=>{const c=(s.fx||{}).chorus;return c&&c.mode&&c.mode!=='off'?c:null;};
const wetOf=s=>{const f=s.fx||{};return(+f.rev||0)>.001||(+f.dly||0)>.001||!!chOf(s);};
const YQ=[];let YC=null;
const yld=()=>new Promise(r=>{if(!YC){YC=new MessageChannel();YC.port1.onmessage=()=>{const f=YQ.shift();if(f)f();};}YQ.push(r);YC.port2.postMessage(0);});
const SL_MS=8;
async function mapA(n,f){let i=0;while(i<n){const t0=performance.now();while(i<n){const e=Math.min(n,i+4096);for(;i<e;i++)f(i);if(performance.now()-t0>SL_MS)break;}if(i<n)await yld();}}
async function drvA(x,d){if(!(d>.005))return x;const k=1+Math.round(d*100)/100*8,th=Math.tanh(k),g=1/(1+d*1.5),y=new Float32Array(x.length);
await mapA(x.length,i=>{y[i]=Math.tanh(k*Math.max(-1,Math.min(1,x[i])))/th*g;});return y;}
async function mulA(y,g){if(Math.abs(g-1)>1e-9)await mapA(y.length,i=>{y[i]*=g;});}
async function kfA(x,sr){
const[s1,s2]=kf(sr),y=new Float32Array(x.length);let a1=0,a2=0,b1=0,b2=0,c1=0,c2=0,d1=0,d2=0;
await mapA(x.length,i=>{const v=x[i],u=s1[0]*v+s1[1]*a1+s1[2]*a2-s1[3]*b1-s1[4]*b2;a2=a1;a1=v;b2=b1;b1=u;const w=u-2*c1+c2-s2[3]*d1-s2[4]*d2;c2=c1;c1=u;d2=d1;d1=w;y[i]=w;});
return y;
}
async function gateA(n,e,sr,st){
const B=Math.round(.4*sr),H=Math.round(.025*sr),z=[];let q=0,s=-B;
while(s<n){const t0=performance.now();for(;s<n;s+=H){z.push(st?Math.max(0,q)/B/2:Math.max(0,q)/B);for(let i=s;i<s+H;i++)q+=e(i+B)-e(i);if(performance.now()-t0>SL_MS){s+=H;break;}}if(s<n)await yld();}
const L=q=>-.691+10*Math.log10(Math.max(1e-12,q)),g1=z.filter(q=>L(q)>-70);if(!g1.length)return-120;
const m1=g1.reduce((a,b)=>a+b,0)/g1.length,g2=g1.filter(q=>L(q)>L(m1)-10);
return L(g2.reduce((a,b)=>a+b,0)/Math.max(1,g2.length));
}
async function loudA(x,sr){const y=await kfA(x,sr);return gateA(y.length,i=>(i>=0&&i<y.length?y[i]*y[i]:0),sr,false);}
async function loudStA(l,r,sr){const yl=await kfA(l,sr),yr=await kfA(r,sr);return gateA(yl.length,i=>(i>=0&&i<yl.length?yl[i]*yl[i]+yr[i]*yr[i]:0),sr,true);}
function loudSt(l,r,sr){
const K=x=>{const[s1,s2]=kf(sr),y=new Float32Array(x.length);let a1=0,a2=0,b1=0,b2=0,c1=0,c2=0,d1=0,d2=0;
for(let i=0;i<x.length;i++){const v=x[i],u=s1[0]*v+s1[1]*a1+s1[2]*a2-s1[3]*b1-s1[4]*b2;a2=a1;a1=v;b2=b1;b1=u;const w=u-2*c1+c2-s2[3]*d1-s2[4]*d2;c2=c1;c1=u;d2=d1;d1=w;y[i]=w;}
return y;};
const yl=K(l),yr=K(r),B=Math.round(.4*sr),H=Math.round(.025*sr),z=[],e=i=>(i>=0&&i<yl.length?yl[i]*yl[i]+yr[i]*yr[i]:0);
let q=0;
for(let s0=-B;s0<yl.length;s0+=H){z.push(Math.max(0,q)/B/2);for(let i=s0;i<s0+H;i++)q+=e(i+B)-e(i);}
const L=q=>-.691+10*Math.log10(Math.max(1e-12,q)),g1=z.filter(q=>L(q)>-70);if(!g1.length)return-120;
const m1=g1.reduce((a,b)=>a+b,0)/g1.length,g2=g1.filter(q=>L(q)>L(m1)-10);
return L(g2.reduce((a,b)=>a+b,0)/Math.max(1,g2.length));
}
async function wetLoud(ys,snds,master){
const r=await wetRender(ys,snds,master),lu=[];
for(let i=0;i<ys.length;i++)lu.push(await loudStA(r.getChannelData(2*i),r.getChannelData(2*i+1),48000));
return lu;
}
async function wetRender(ys,snds,master){
const OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext,sr=48000,N=ys[0].length,n=ys.length;
const oc=new OAC(2*n,N,sr);await oc.audioWorklet.addModule(spk2KlSrc());
const mg=oc.createChannelMerger(2*n);mg.connect(oc.destination);
const H=(S.fxBus&&S.fxBus.hall)||{},EC=(S.fxBus&&S.fxBus.echo)||null;
for(let i=0;i<n;i++){
if(i)await yld();
const y=ys[i],f=snds[i].fx||{},rev=+f.rev||0,dly=+f.dly||0,b=oc.createBuffer(1,N,sr);b.copyToChannel(y,0);
const src0=oc.createBufferSource();src0.buffer=b;
const out=oc.createGain();out.channelCount=2;out.channelCountMode='explicit';out.channelInterpretation='speakers';
let src=src0;const ch=chOf(snds[i]);
if(ch&&typeof FX!=='undefined'&&FX.Chorus){const C=FX.Chorus(oc);src0.connect(C.input);C.set({mode:ch.mode,rate:ch.rate==null?1:ch.rate,depth:ch.depth==null?1:ch.depth,mix:ch.mix==null?1:ch.mix},0);src=C.output;}
src.connect(out);
const sp=oc.createChannelSplitter(2);sp.connect(mg,0,2*i);sp.connect(mg,1,2*i+1);
if(master&&typeof FX!=='undefined'&&FX.Master){
const M=FX.Master(oc),pg=oc.createGain(),ng=oc.createGain();pg.gain.value=.64;ng.gain.value=1/.64;M.set((S.fxBus&&S.fxBus.master)||{},0);
out.connect(pg);pg.connect(M.input);M.ceil.disconnect();M.ceil.connect(ng);ng.connect(sp);
}
else out.connect(sp);
if(rev>.001||dly>.001){
const pre=oc.createDelay(1);pre.channelCount=1;pre.channelCountMode='explicit';pre.delayTime.value=Math.min(hallPreSec(H),.99);
const hall=new AudioWorkletNode(oc,'dirigent-hall',{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[2],channelCount:1,channelCountMode:'explicit'});
for(const k of['decay','size','damp','lowcut','tone','mod','width']){const p=hall.parameters.get(k);if(p&&typeof H[k]==='number')p.value=H[k];}
const ret=oc.createGain();ret.gain.value=H.ret==null?1:+H.ret;pre.connect(hall);hall.connect(ret);ret.connect(out);
if(rev>.001){const g=oc.createGain();g.gain.value=rev;src.connect(g);g.connect(pre);}
if(dly>.001&&EC&&typeof FX!=='undefined'&&FX.Echo){
const E=FX.Echo(oc,{loopExtra:AU.loopExtra||0,maxSec:6});E.set(EC,S.bpm);
const g=oc.createGain();g.gain.value=dly;src.connect(g);g.connect(E.input);E.output.connect(out);E.toHall.connect(pre);
}
}
src0.start(0);
}
return oc.startRendering();
}
async function exRender(T,i){
const n=T.ab2?4:2,snds=[...Array(n).keys()].map(j=>variant(T,j)),M=await matchG(snds,T,null),tg=M.tg;
const s=scaled(snds[i],M.g[i]),f=s.fx||{},lenM=Math.min(8,Math.max(...snds.map(q=>phLen(T,q))))+.05+WET_T;
const len=lenM+((+f.dly||0)>.001?2.5:1);
const ch=await render([s],fnv(T.ph),len),vv=f.vol==null? .8:+f.vol,g=Math.pow(vv/.8,2),y=drvFx(ch[0],+f.drive||0);
for(let k=0;k<y.length;k++)y[k]*=g;
const r=await wetRender([y],[s],true),l=r.getChannelData(0),rr=r.getChannelData(1),nM=Math.round(lenM*48000);
return{l,r:rr,sr:48000,lu:loudSt(l.subarray(0,nM),rr.subarray(0,nM),48000),target:tg,len,lab:abOf(T,i)[0],ph:fnv(T.ph),rnd:!!T.rnd};
}
async function lvOf(snds,T,full){
const wet=full||snds.some(wetOf),len=Math.min(8,Math.max(...snds.map(s=>phLen(T,s))))+.05+(wet?WET_T:0),n=T.rnd?3:1,acc=snds.map(()=>0);
const vg=s=>{const v=(s.fx||{}).vol;return Math.pow(Math.max(1e-3,v==null? .8:+v)/.8,2);};
for(let r=0;r<n;r++){
const ch=await render(snds,fnv(T.ph),len),ys=[];
for(let i=0;i<ch.length;i++){
const y=await drvA(ch[i],+((snds[i].fx||{}).drive)||0);await mulA(y,vg(snds[i]));
ys.push(y);if(!wet)acc[i]+=await loudA(y,48000);
}
if(wet)(await wetLoud(ys,snds,full)).forEach((v,i)=>{acc[i]+=v;});
}
return acc.map(v=>v/n);
}
const KS_TAB={"info":"KS-P2 Pegel-Tafel: 44 Aufgaben, Startprojekt 112 BPM","r":{"L1/0":{"d0":-37.0211,"g":[1.152542,0.2059565],"gs":1.152542,"m":"sia57l.1kwzkor","s":"j4z1y0.in9zwy","tg":-36,"v":[-37.23313,-22.27551],"v2":[-36,-36]},"L10/0":{"d0":-18.13878,"g":[0.9861542,1],"gs":1.016115,"m":"zfbut6.gei6u0","s":"1144we3.dikt6d","tg":-17.37387,"v":[-17.25277,-17.37387],"v2":null},"L10/1":{"d0":-25.02115,"g":[0.9941114,1],"gs":0.9968995,"m":"ummhnn.1toxoh1","s":"4dseyz.jnpblx","tg":-23.97181,"v":[-23.92051,-23.97181],"v2":null},"L10/2":{"d0":-18.40178,"g":[1,0.9995544],"gs":1,"m":"1lwb7ge.18xi4o8","s":"13exj9z.1wv0xo1","tg":-17.42012,"v":[-17.42012,-17.41625],"v2":null},"L2/0":{"d0":-23.39534,"g":[0.8781704,1],"gs":0.8781704,"m":"9z1fkb.d54upp","s":"rla0me.3ftxkg","tg":-24.21639,"v":[-23.08846,-24.21639],"v2":[-24.21589,-24.21639]},"L2/1":{"d0":-27.33455,"g":[0.999905,1],"gs":0.999905,"m":"8j8n0z.1gstefl","s":"si8039.1hsd4f3","tg":-26.38309,"v":[-26.38226,-26.38309],"v2":null},"L3/0":{"d0":-23.61737,"g":[1,0.9882206],"gs":1,"m":"583gvv.1edcgt","s":"gpcaw8.2p8qz6","tg":-22.81835,"v":[-22.81835,-22.71542],"v2":null},"L4/0":{"d0":-22.76484,"g":[1,0.6188334],"gs":1.40039,"m":"a8orct.8xmx07","s":"psz72l.bpg43r","tg":-19.09273,"v":[-19.09273,-16.13698],"v2":[-19.09273,-18.2328]},"L5/0":{"d0":-29.30273,"g":[0.849039,1,1,0.8078672],"gs":0.849039,"m":"1ivk4un.1p0be31","s":"1urrnn3.luzjnd","tg":-29.90607,"v":[-28.48463,-29.90607,-29.90607,-28.0529],"v2":[-29.90607,-29.90607,-29.90607,-29.90605]},"L5/1":{"d0":-20.16746,"g":[0.3956408,1],"gs":0.3956408,"m":"v3l604.1ptcaee","s":"1tykl5n.19omuad","tg":-27.01724,"v":[-19.50607,-27.01724],"v2":[-26.51101,-27.01724]},"L6/0":{"d0":-27.7968,"g":[1,0.7009008],"gs":1,"m":"1acltpq.f2jzvo","s":"162c1bb.x6gz3l","tg":-26.67194,"v":[-26.67194,-23.6064],"v2":[-26.67194,-26.65076]},"L7/0":{"d0":-58.68256,"g":[3.001416,0.4828409],"gs":4,"m":"q1dyj0.5oupha","s":"1ns7lki.18sbzv0","tg":-36,"v":[-45.50387,-29.71677],"v2":[-36.04246,-35.95957]},"L8/0":{"d0":-31.69376,"g":[1,0.9878155],"gs":1,"m":"lkrzvr.owpblt","s":"e8n1os.58c85a","tg":-30.99253,"v":[-30.99253,-30.88604],"v2":null},"L8/1":{"d0":-35.43182,"g":[1,0.9747695],"gs":1,"m":"1fpcimd.eohn5v","s":"1hpgng1.w0qhoj","tg":-34.17831,"v":[-34.17831,-33.95635],"v2":null},"L9/0":{"d0":-27.46547,"g":[1,0.808027],"gs":1,"m":"12ccb4l.sjdxj3","s":"7k33j7.1t1klm5","tg":-27.3383,"v":[-27.3383,-25.48681],"v2":[-27.3383,-27.3383]},"L9/1":{"d0":-22.62025,"g":[0.9646461,1],"gs":0.9646461,"m":"al8pin.196gd5t","s":"eddxhg.1kfhotm","tg":-21.59602,"v":[-21.28338,-21.59602],"v2":null},"L9/2":{"d0":-22.62025,"g":[0.9718473,1],"gs":0.9718473,"m":"al8pin.196gd5t","s":"1kn72y.1n0ipks","tg":-21.53142,"v":[-21.28338,-21.53142],"v2":null},"R01/0":{"d0":-24.02589,"g":[1,0.9519339],"gs":0.9519339,"m":"jrmxxw.12lgzk6","s":"ennqxk.1yx4n6m","tg":-23.67326,"v":[-23.67326,-23.24539],"v2":null},"R02/0":{"d0":-23.98434,"g":[1,0.6765621],"gs":0.6765621,"m":"1r767ny.15h5jfc","s":"dng9fo.8cnj12","tg":-28.4519,"v":[-28.4519,-25.4118],"v2":[-28.4519,-28.13503]},"R03/0":{"d0":-24.11287,"g":[0.9956935,1],"gs":0.9956935,"m":"14zwagc.kuk09a","s":"pzqq0a.1q5pi18","tg":-23.0331,"v":[-22.99562,-23.0331],"v2":null},"R04/0":{"d0":-23.97379,"g":[1,0.7736667],"gs":0.7736667,"m":"17gdgh3.1o78y2h","s":"1p5mvok.je7gai","tg":-24.90935,"v":[-24.90935,-22.68048],"v2":[-24.90935,-24.9093]},"R05/0":{"d0":-24.25301,"g":[1,0.9391447],"gs":0.9391447,"m":"tqo3jg.1ee23su","s":"1llrb2d.oyzown","tg":-23.56827,"v":[-23.56827,-23.02292],"v2":null},"R06/0":{"d0":-24.14108,"g":[1,0.4507457],"gs":0.4507457,"m":"1s18t66.1l08qh0","s":"iza57c.kkabwu","tg":-30.14743,"v":[-30.14743,-23.25934],"v2":[-30.14743,-30.11432]},"R07/0":{"d0":-24.08744,"g":[0.7599619,1],"gs":1,"m":"v5nf60.1ukirsq","s":"1gf3npg.awkqju","tg":-22.88555,"v":[-20.50148,-22.88555],"v2":[-22.88546,-22.88555]},"R08/0":{"d0":-23.13805,"g":[0.4385284,1],"gs":1,"m":"9yj177.1rjbgph","s":"2yuqde.b2hlso","tg":-22.39461,"v":[-15.90698,-22.39461],"v2":[-21.78534,-22.39461]},"R09/0":{"d0":-22.06248,"g":[1,0.8119786],"gs":0.8119786,"m":"152o8qp.19ktc9j","s":"1c5hvej.8x2apx","tg":-24.17959,"v":[-24.17959,-22.49624],"v2":[-24.17959,-24.06257]},"R10/0":{"d0":-25.31252,"g":[1,0.8675198],"gs":1,"m":"bmsm9u.lv7ivw","s":"7ztbfl.1kowrk7","tg":-25.25781,"v":[-25.25781,-24.08124],"v2":[-25.25781,-25.20268]},"R11/0":{"d0":-24.33517,"g":[0.919587,0.8785722],"gs":0.8240967,"m":"1qj5bwp.1r92s2b","s":"155i51b.qjqiw1","tg":-24.81773,"v":[-24.81773,-23.50772],"v2":[-24.08958,-25.03391]},"R12/0":{"d0":-24.30534,"g":[1.017139,0.705593],"gs":0.6798239,"m":"1vngrxj.wu4agp","s":"xevvc3.1htxnup","tg":-26.246,"v":[-26.246,-22.88398],"v2":[-26.3936,-26.61573]},"R13/0":{"d0":-23.95709,"g":[0.9897732,1],"gs":1,"m":"b6b40u.2r7zx8","s":"16brb95.144g7ej","tg":-22.70977,"v":[-22.62048,-22.70977],"v2":null},"R14/0":{"d0":-24.31873,"g":[0.9577023,1],"gs":1,"m":"txeqb3.170oma5","s":"1ge17x3.98l47l","tg":-23.36848,"v":[-22.99309,-23.36848],"v2":null},"R15/0":{"d0":-24.10599,"g":[0.3569961,1],"gs":1,"m":"18acmph.1ql0p8j","s":"1qp2djz.fcuwa9","tg":-24.59097,"v":[-17.19224,-24.59097],"v2":[-23.31081,-24.59097]},"R16/0":{"d0":-24.20509,"g":[0.8543187,1],"gs":1,"m":"16yamf3.qlhd5x","s":"r3dwor.bbfe1l","tg":-23.61666,"v":[-22.33532,-23.61666],"v2":[-23.53584,-23.61666]},"R17/0":{"d0":-24.05369,"g":[1,0.957338],"gs":0.957338,"m":"1pyajto.iv8fz6","s":"18d9ihs.1etlcty","tg":-22.41891,"v":[-22.41891,-22.04022],"v2":null},"R18/0":{"d0":-24.25872,"g":[1,0.4581936],"gs":0.4581936,"m":"mgr7zs.110rpqi","s":"1gfzlsb.175kldt","tg":-29.66036,"v":[-29.66036,-23.00577],"v2":[-29.66036,-29.53822]},"R19/0":{"d0":-24.11385,"g":[0.9974232,1],"gs":1,"m":"1mx6spb.5uz57l","s":"1o6vn2z.figzh","tg":-23.17292,"v":[-23.15051,-23.17292],"v2":null},"W1/0":{"d0":-24.19701,"g":[0.9109637,1],"gs":1,"m":"16fp94s.1o493f6","s":"1xbvio3.17kehfl","tg":-23.25825,"v":[-22.44827,-23.25825],"v2":null},"W1/1":{"d0":-24.1868,"g":[0.8418404,1],"gs":1,"m":"obxa81.5fbwwf","s":"hwm3ci.1abtfb4","tg":-23.25365,"v":[-21.7609,-23.25365],"v2":[-23.25099,-23.25365]},"W1/2":{"d0":-24.04571,"g":[1,0.5219438],"gs":0.5219438,"m":"1vw8ujg.75e9fa","s":"72kicz.w3ixmh","tg":-28.75013,"v":[-28.75013,-23.10262],"v2":[-28.75013,-28.75012]},"W1/3":{"d0":-24.01643,"g":[1,0.4216856],"gs":0.4216856,"m":"17d04rk.1pzp2ki","s":"rljkrq.z7pq64","tg":-29.90261,"v":[-29.90261,-22.91045],"v2":[-29.90261,-29.42895]},"W2/0":{"d0":-24.11217,"g":[0.8511975,1],"gs":1,"m":"1uejgsq.xmw2uw","s":"velg1w.khssbe","tg":-23.20908,"v":[-21.81175,-23.20908],"v2":[-23.20702,-23.20908]},"W2/1":{"d0":-24.02666,"g":[1,0.7058747],"gs":0.7058747,"m":"9di66.12dp2c0","s":"1279b7d.x6mh8n","tg":-26.10884,"v":[-26.10884,-23.1053],"v2":[-26.10884,-26.08709]},"W2/2":{"d0":-24.03524,"g":[1,0.9648786],"gs":0.9648786,"m":"9bvjbr.ipibhd","s":"4lj6u0.1nt42um","tg":-23.49798,"v":[-23.49798,-23.18743],"v2":null},"W2/3":{"d0":-24.28335,"g":[1,0.349481],"gs":0.349481,"m":"hru4cx.zjkelf","s":"1o5jypa.1mvdesg","tg":-30.92898,"v":[-30.92898,-22.8273],"v2":[-30.92898,-30.01528]}},"v":1};
const h32=(s,h)=>{h=h>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h;};
const fpr=x=>{const j=JSON.stringify(x,(k,v)=>(typeof v==='number'?+v.toPrecision(9):v));return h32(j,2166136261).toString(36)+'.'+h32(j,3735928559).toString(36);};
const fxOf=s=>s.fx||{};
function sigOf(snds,T){
const B=S.fxBus||{},wet=snds.some(s=>(+fxOf(s).rev||0)>.001||(+fxOf(s).dly||0)>.001),dly=snds.some(s=>(+fxOf(s).dly||0)>.001);
const H=wet?Object.assign({},B.hall||{}):0;if(H)delete H.predelay;
return fpr([snds.map(s=>[s.engine,s.p,s.mods||[],s.fx||{}]),fnv(T.ph),T.rnd?1:0,B.master||null,H,dly?[B.echo||null,S.bpm,AU.loopExtra||0]:0,
typeof LIM!=='undefined'?LIM.level:0,typeof limS==='function'?limS():0]);
}
const meKey=cur=>JSON.stringify(cur.p)+JSON.stringify(cur.mods)+JSON.stringify(cur.fx);
const meFp=cur=>fpr([cur.p,cur.mods||[],cur.fx||{}]);
const KS_GC=new Map();
const tabRow=L=>(KS_TAB&&KS_TAB.r&&KS_TAB.r[L.les.id+'/'+L.k])||null;
const exOf=T=>[...Array(T.ab2?4:2).keys()].map(i=>variant(T,i));
const gObj=(r,how)=>{const o={tg:r.tg,lu:r.v,lu2:r.v2||null,g:r.g.slice(),how};o.a=o.lu?o.lu[0]:null;o.b=o.lu?o.lu[1]:null;o.ga=o.g[0];o.gb=o.g[1];return o;};
function gainsNow(){
const L=KS_L,T=task();if(!L||!T)return null;
if(L.lv[L.k])return L.lv[L.k];
const sig=sigOf(exOf(T),T),R0=tabRow(L);
if(R0&&R0.s===sig)return(L.lv[L.k]=gObj(R0,'tafel'));
const c=KS_GC.get(sig);return c?(L.lv[L.k]=c):null;
}
function gainsNear(){const L=KS_L,R0=L&&tabRow(L);return R0?gObj(R0,'nah'):null;}
async function prefetch(){try{if(!gainsNow())await gains();}catch(e){}}
function gains(){
const L=KS_L,T=task();if(!L||!T)return Promise.resolve(null);
const G0=gainsNow();if(G0)return Promise.resolve(G0);
if(KS.lvBusy&&KS.lvBusy.L===L&&KS.lvBusy.k===L.k)return KS.lvBusy.p;
const k=L.k,snds=exOf(T),sig=sigOf(snds,T),p=matchG(snds,T,null).then(r=>{
const o=gObj(r,'rechnung');KS_GC.set(sig,o);if(KS_GC.size>64)KS_GC.delete(KS_GC.keys().next().value);return(L.lv[k]=o);},
e=>{logErr(e);return(L.lv[k]={a:null,b:null,tg:null,ga:1,gb:1,g:[1,1,1,1],err:true});});
KS.lvBusy={L,k,p};return p;
}
async function lvDry(s,T){
const ch=await render([s],fnv(T.ph),Math.min(8,phLen(T,s))+.05),y=await drvA(ch[0],+fxOf(s).drive||0),v=fxOf(s).vol;
await mulA(y,Math.pow(Math.max(1e-3,v==null? .8:+v)/.8,2));return loudA(y,48000);
}
async function meGain(L,T,cur,G,fineG){
const key=meKey(cur),exact=!fineG&&G&&!G.err&&G.tg!=null,R0=tabRow(L);
if(exact&&L.me&&L.me.k===L.k&&L.me.key===key&&L.me.tg===G.tg)return{g:L.me.g,fine:null};
if(exact&&G.how==='tafel'&&R0&&R0.m===meFp(cur)){L.me={k:L.k,key,g:R0.gs,tg:G.tg};L.meRef={k:L.k,g:R0.gs,d:R0.d0};return{g:R0.gs,fine:null};}
if(!G||G.err||G.tg==null)return{g:1,fine:null};
const ref=L.meRef&&L.meRef.k===L.k?L.meRef:R0&&R0.gs!=null?{g:R0.gs,d:R0.d0}:null;
if(!ref){let gx=1;try{const GX=fineG?await fineG:G;if(GX&&!GX.err&&GX.tg!=null){gx=(await matchG([cur],T,GX.tg)).g[0];if(KS_L===L)L.me={k:L.k,key,g:gx,tg:GX.tg};}}catch(e){logErr(e);}return KS_L===L?{g:gx,fine:null}:null;}
let d=null;try{d=await lvDry(cur,T);}catch(e){logErr(e);}
if(KS_L!==L)return null;
const l0=+cur.p.level||.3,g=ref?clamp(ref.d!=null&&d!=null?ref.g*Math.pow(10,(ref.d-d)/20):ref.g,.001/l0,4/l0):1,k=L.k;
const fine=(fineG||Promise.resolve(G)).then(GX=>(GX&&!GX.err&&GX.tg!=null?matchG([cur],T,GX.tg).then(r=>({gx:r.g[0],tg:GX.tg})):null)).then(q=>{
if(!q)return null;if(KS_L===L&&L.k===k){L.me={k,key,g:q.gx,tg:q.tg};if(d!=null)L.meRef={k,g:q.gx,d};}return q.gx;});
return{g,fine};
}
function reLevel(L,tok,base,gx){
const H=KS.hear;if(gx==null||!H||H.tok!==tok||KS_L!==L)return;
const s2=scaled(base,gx);
try{
if(H.song){if(L.hs)hsPush(L,s2);}
else if(PV.on&&PV.id==='ks'&&PV.chain&&PV.chain.E&&!PV.chain.gone)PV.chain.E.set({level:+s2.p.level});
}catch(e){logErr(e);}
H.g=true;H.fine=+s2.p.level;paintHear();
}
const scaled=(s,g)=>{const c=deep(s);c.p.level=clamp((+c.p.level||.3)*g,.001,4);return c;};
const LV_MIN=-36;
async function matchG(snds,T,tg){
const v=await lvOf(snds,T,true);
if(tg==null){tg=Math.min(...v);if(tg<LV_MIN){const up=Math.min(...v.map((x,i)=>x+20*Math.log10(4/(+snds[i].p.level||.3))));tg=Math.max(tg,Math.min(LV_MIN,Math.max(...v),up));}}
let g=v.map(x=>Math.pow(10,(tg-x)/20)),v2=null;
if(g.some(x=>x<.89||x>1.12)){
v2=await lvOf(snds.map((s,i)=>scaled(s,g[i])),T,true);
const lo=Math.min(...v2);if(lo<tg-.5)tg=lo;
g=g.map((x,i)=>{const l0=+snds[i].p.level||.3,d1=20*Math.log10(clamp(l0*x,.001,4)/l0),sl=Math.abs(d1)>.5?clamp((v2[i]-v[i])/d1,.4,1.2):1;
return clamp(Math.pow(10,(d1+(tg-v2[i])/sl)/20),1e-3,4);});
}
return{tg,v,v2,g};
}
function songUse(L){
const t=L.t,tr=S.tracks[t],E=AU.synth[t];if(!R.playing||!tr||!AU.ctx||!E||E.dead||tr.mute||(typeof sx4Pass==='function'&&!sx4Pass(t)))return 0;
const sl=R.slot[t],c=sl>=0?((typeof ownPlaying==='function'&&ownPlaying(t))||tr.clips[sl]):null;
return c&&Array.isArray(c.notes)&&c.notes.length?2:1;
}
function hsPush(L,snd){
const t=L.t,E=AU.synth[t];L.hs=snd||null;
try{
if(snd){if(E&&!E.dead)E.set(n8Flat(t,wkFlat(snd)),true,null,wkMods(snd),null,n8Riders(t,true));}
else syncEngine(t,true);
applyTrackParams(t,false);
}catch(e){logErr(e);}
}
function stopHear(){if(KS.seq){clearTimeout(KS.seq.to);KS.seq=null;}clearTimeout(KS.hearT);if(KS.hear){KS.hear=null;previewStop();}if(KS_L&&KS_L.hs)hsPush(KS_L,null);paintHear();}
async function hear(w,quiet){
const L=KS_L,T=task();if(!L||!T||KS.mBusy)return null;
if(!quiet){if(KS.seq){clearTimeout(KS.seq.to);KS.seq=null;}}
ensureAudio();
const tok=++KS.tok;KS.hear={w,busy:true,tok};paintHear();
let G=gainsNow(),fine=null;
if(!G){G=gainsNear();if(G)fine=gains();else G=await gains();}
if(KS_L!==L||task()!==T||!KS.hear||KS.hear.tok!==tok)return null;
let snd,lab,base;
if(w==='me'){
const cur=S.tracks[L.t].sound;
const r=await meGain(L,T,cur,G,fine);if(!r||KS_L!==L||task()!==T||!KS.hear||KS.hear.tok!==tok)return null;
base=cur;fine=r.fine;snd=scaled(cur,r.g);lab='deinen Stand';
}else{const i=Math.max(0,VW.indexOf(w));base=variant(T,i);snd=scaled(base,(G.g&&G.g[i])||1);lab=abOf(T,i)[0];if(fine)fine=fine.then(GX=>(GX&&!GX.err&&GX.g?GX.g[i]:null));if(L.les.kind==='r'&&i===1&&!prog().d[L.les.id]){progDone(L.les.id);paintFb();}}
const spb=60/S.bpm,root=S.key.root,sh=root<=6?root:root-12,mode=songUse(L);
if(mode){
previewStop();hsPush(L,snd);
const c=AU.ctx,bpb=typeof tsBeats==='function'?tsBeats(S.ts):4,b0=t2b(c.currentTime+.05);
let len;
if(mode===1){const nb=Math.ceil(b0+.02);SQF.PREVIEW.ks=fnv(T.ph).map(([t,d,n,v])=>[nb-b0+t/spb,d/spb,n-sh,v]);previewStart(L.t,S.tracks[L.t].sound,'ks','ks');len=(nb-b0)*spb+phLen(T,snd);}
else len=Math.max(.5,((Math.floor(b0/bpb+1e-6)+2)*bpb-b0)*spb);
KS.hear={w,lab,len,t0:performance.now(),g:G&&!G.err&&!fine,song:mode,sv:UI.sndVer,tok};paintHear();
if(fine)fine.then(gx=>reLevel(L,tok,base,gx),e=>logErr(e));
clearTimeout(KS.hearT);KS.hearT=setTimeout(()=>{if(KS.hear&&KS.hear.w===w&&!KS.seq){KS.hear=null;if(KS_L&&KS_L.hs)hsPush(KS_L,null);paintHear();}},len*1000);
return{w,len,lab,song:mode};
}
if(L.hs)hsPush(L,null);
SQF.PREVIEW.ks=fnv(T.ph).map(([t,d,n,v])=>[t/spb,d/spb,n-sh,v]);
previewStart(L.t,snd,'ks','ks');
const len=phLen(T,snd);
KS.hear={w,lab,len,t0:performance.now(),g:G&&!G.err&&!fine,tok};paintHear();
if(fine)fine.then(gx=>reLevel(L,tok,base,gx),e=>logErr(e));
clearTimeout(KS.hearT);KS.hearT=setTimeout(()=>{if(KS.hear&&KS.hear.w===w&&!KS.seq){KS.hear=null;paintHear();}},len*1000);
return{w,len,lab};
}
function alt(two){
stopHear();const order=two?['c','d','c','d']:['a','b','a','b'];let i=0;
const go=async()=>{if(!KS_L||!KS.seq)return;const r=await hear(order[i],true);if(!r||!KS.seq)return;i++;if(i<order.length)KS.seq.to=setTimeout(go,r.len*1000+(r.song?0:250));else KS.seq.to=setTimeout(()=>{KS.seq=null;KS.hear=null;if(KS_L&&KS_L.hs)hsPush(KS_L,null);paintHear();},r.len*1000);};
KS.seq={to:0,two:!!two};go();
}
function paintHear(){
const c=KS.card,hz_=c&&c.querySelector('.kshear');if(!hz_)return;
const H=KS.hear,T=task();
let t='Klangschule · du hörst: deinen Stand (Tasten)';
if(KS.mBusy)t='Klangschule · misst '+(KS.mBusy==='off'?'ohne Ton (Song läuft)':'2 s am Spur-Ausgang')+' …';
else if(H&&H.busy)t='Klangschule · misst den Pegel …';
else if(H)t=(H.song?'Im Song · ':R.playing?'Über dem Song · ':'Klangschule · ')+'du hörst: '+(H.w==='me'?'deinen Stand':H.lab)+(H.g?' (pegelgleich)':'');
if(hz_._t!==t||!hz_.textContent){hz_._t=t;hz_.textContent=t;if(H&&!H.busy&&hz_.scrollWidth>hz_.clientWidth+1)hz_.textContent=t.replace('du hörst: ','');}
hz_.classList.toggle('on',!!H||!!KS.mBusy);
for(const b of c.querySelectorAll('.ksab button[data-a], .ksact button[data-a="me"]'))b.classList.toggle('on',!!(H&&(H.w===b.dataset.a||(KS.seq&&b.dataset.a===(KS.seq.two?'alt2':'alt')))));
void T;
}
function fft(re,im){
const n=re.length;
for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let q=re[i];re[i]=re[j];re[j]=q;q=im[i];im[i]=im[j];im[j]=q;}}
for(let len=2;len<=n;len<<=1){
const a=-2*Math.PI/len,wr=Math.cos(a),wi=Math.sin(a),hl=len>>1;
for(let i=0;i<n;i+=len){let cr=1,ci=0;for(let k=0;k<hl;k++){const u=i+k,v=u+hl,tr=re[v]*cr-im[v]*ci,ti=re[v]*ci+im[v]*cr;re[v]=re[u]-tr;im[v]=im[u]-ti;re[u]+=tr;im[u]+=ti;const nr=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=nr;}}
}
}
const HANN={};const hann=n=>HANN[n]||(HANN[n]=Float64Array.from({length:n},(_,i)=>.5-.5*Math.cos(2*Math.PI*i/(n-1))));
function pspec(x,segs,N){
const w=hann(N),re=new Float64Array(N),im=new Float64Array(N),P=new Float64Array(N/2+1),fr=[];
for(const[a,b]of segs)for(let s=Math.max(0,a);s+N<=Math.min(x.length,b);s+=N/2){let e=0;for(let i=0;i<N;i++)e+=x[s+i]*x[s+i];fr.push([s,e]);}
const em=fr.reduce((m,f)=>Math.max(m,f[1]),0);let used=0;
for(const[s,e]of fr){if(!(e>em*1e-3)||!(e>1e-9))continue;re.fill(0);im.fill(0);for(let i=0;i<N;i++)re[i]=x[s+i]*w[i];fft(re,im);for(let k=0;k<=N/2;k++)P[k]+=re[k]*re[k]+im[k]*im[k];used++;}
if(used)for(let k=0;k<=N/2;k++)P[k]/=used;
return{P,used,N};
}
const sumP=(Sp,sr,f0,f1)=>{let s=0;const df=sr/Sp.N;for(let k=Math.max(1,Math.ceil(f0/df));k<=Sp.N/2&&k*df<f1;k++)s+=Sp.P[k];return s;};
const dB10=p=>10*Math.log10(Math.max(1e-20,p));
function peakIn(x,a,b,sr,f0,f1){
const N=16384,Z=65536;if(b-a<4096)return null;
const n=Math.min(N,b-a),s=a+((b-a-n)>>1),w=hann(n),re=new Float64Array(Z),im=new Float64Array(Z);
for(let i=0;i<n;i++)re[i]=x[s+i]*w[i];
fft(re,im);const df=sr/Z,m=k=>Math.log(Math.max(1e-30,re[k]*re[k]+im[k]*im[k]));
const k0=Math.max(2,Math.floor(f0/df)),k1=Math.min(Z/2-2,Math.ceil(f1/df));let kb=k0;
for(let k=k0;k<=k1;k++)if(m(k)>m(kb))kb=k;
const y0=m(kb-1),y1=m(kb),y2=m(kb+1),dn=y0-2*y1+y2,dk=dn<0? .5*(y0-y2)/dn:0;
const ring=[];for(let k=Math.max(2,Math.floor(f0/2/df));k<=Math.min(Z/2-2,Math.ceil(f1*2/df));k+=3)ring.push(m(k));ring.sort((p,q)=>p-q);
return{hz:(kb+Math.max(-.5,Math.min(.5,dk)))*df,prom:10/Math.LN10*(y1-ring[ring.length>>1])};
}
function onsetMs(x,a,b,sr,f){
const L=Math.round(.02*sr),H=Math.round(.005*sr),w=hann(L),cw=2*Math.cos(2*Math.PI*f/sr),lv=[];
for(let s=a;s+L<=b;s+=H){let s1=0,s2=0;for(let i=0;i<L;i++){const v=x[s+i]*w[i]+cw*s1-s2;s2=s1;s1=v;}lv.push([(s-a+L/2)/sr,dB10(s1*s1+s2*s2-cw*s1*s2)]);}
const st=lv.filter(q=>q[0]>=.2&&q[0]<=(b-a)/sr-.05).map(q=>q[1]).sort((p,q)=>p-q);if(!st.length)return null;
const ref=st[st.length>>1];for(const[t,d]of lv)if(d>=ref-6)return t*1000;
return null;
}
function lineIn(x,a,b,sr,f){
const n=Math.min(b,x.length)-a;if(n<8192||a<0)return null;
const Z=1<<Math.ceil(Math.log2(n*2)),w=hann(n),re=new Float64Array(Z),im=new Float64Array(Z);
let e=0,sw=0;for(let i=0;i<n;i++){const v=x[a+i];e+=v*v;re[i]=v*w[i];sw+=w[i];}
fft(re,im);const df=sr/Z,m=k=>re[k]*re[k]+im[k]*im[k];
const k0=Math.max(1,Math.floor(f*Math.pow(2,-50/1200)/df)),k1=Math.min(Z/2-1,Math.ceil(f*Math.pow(2,50/1200)/df));let kb=k0;
for(let k=k0;k<=k1;k++)if(m(k)>m(kb))kb=k;
const A=2*Math.sqrt(m(kb))/sw,ps=Math.min(A*A/2,e/n*.999),pn=e/n-ps;
return{hz:+(kb*df).toFixed(2),db:+dB10(ps/Math.max(1e-30,pn)).toFixed(1)};
}
function analyze(x,sr,off,ph,kind,P){
const at=t=>off+Math.round(t*sr),M={kind,sr,n:x.length};
let e=0;for(let i=0;i<x.length;i++)e+=x[i]*x[i];M.rms=dB10(e/Math.max(1,x.length));
if(M.rms<-90)return Object.assign(M,{silent:true,low:null,hf:null,cents:[],onset:[],line:[],bands:null});
const end=ph.reduce((m,[t,d])=>Math.max(m,t+d),0),Sp=pspec(x,kind==='hf'?ph.map(([t,d])=>[at(t+.1),at(t+d)]):[[at(0),at(end+.05)]],8192);
M.bands=OCT.map(fc=>dB10(sumP(Sp,sr,fc/Math.SQRT2,fc*Math.SQRT2)));
M.low=dB10(sumP(Sp,sr,1,150))-Math.max(...M.bands);
M.hf=dB10(sumP(Sp,sr,3000,sr/2))-dB10(sumP(Sp,sr,40,sr/2));
const cut=+P.cutoff||1000,kt=+P.kt||0;
M.cents=[];M.onset=[];M.line=[];
if(kind==='line')ph.forEach(([t,d,n])=>M.line.push(Object.assign({n},lineIn(x,at(t+.6),at(t+d),sr,440*Math.pow(2,(n-69)/12))||{db:null})));
if(kind==='cent'||kind==='hf')ph.forEach(([t,d,n],j)=>{
const fw=cut*Math.pow(2,kt*(n-60)/12),pk=peakIn(x,at(t+.15),at(t+d),sr,fw/Math.pow(2,3/12),fw*Math.pow(2,3/12));
const ok=pk&&pk.prom>=20,fn=440*Math.pow(2,(n-69)/12),c=ok?1200*Math.log2(pk.hz/fn):null;
M.cents.push({n,hz:pk?+pk.hz.toFixed(2):null,prom:pk?+pk.prom.toFixed(1):null,c:c==null?null:+(((c%1200)+1800)%1200-600).toFixed(1)});
if(kind==='hf'&&j===0)M.onset.push(onsetMs(x,at(t),at(t+d),sr,ok?pk.hz:fw));
});
return M;
}
async function capLive(L,ph,len){
const c=AU.ctx,A=AU.tracks[L.t];
if(MIXA.mods.get(c)!==true&&!(await mixaAddModule(c)))return null;
if(KS_L!==L)return null;
const sr=c.sampleRate,lead=.25,n=Math.round((len+lead+.05)*sr);
const cap=new AudioWorkletNode(c,'synq-mx3-cap',{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1],channelCount:2,channelCountMode:'explicit',channelInterpretation:'speakers',processorOptions:{n}});
const sink=c.createGain();sink.gain.value=0;cap.connect(sink);sink.connect(c.destination);
const got=new Promise((ok,no)=>{const to=setTimeout(()=>no(new Error('Messung: keine Antwort')),(len+lead)*1000+8000);cap.port.onmessage=e=>{clearTimeout(to);ok(e.data);};});
A.post.connect(cap);
const T0=c.currentTime+lead;
try{
for(const[t,d,nt,v]of ph){const vo=spawnVoice(L.t,nt,v,T0+t,{src:'audition'});if(vo)vo.release(T0+t+d);}
const r=await got,x=new Float32Array(r.L.length);for(let i=0;i<x.length;i++)x[i]=(r.L[i]+r.R[i])/2;
const off=Math.round(T0*sr)-(r.f0|0);return off>=0?{x,sr,off}:null;
}finally{try{A.post.disconnect(cap);}catch(e){}try{cap.disconnect();sink.disconnect();}catch(e){}}
}
async function measure(how){
const L=KS_L,T=task();if(!L||!T||!T.meas)return null;
const ph=fnv(T.meas.ph||T.ph),len=ph.reduce((m,[t,d])=>Math.max(m,t+d),0)+.25,snd=S.tracks[L.t].sound,P=deep(snd.p);
const c=AU.ctx,A=AU.tracks[L.t],E=AU.synth[L.t];
const busy=typeof mx3RecBusy==='function'&&mx3RecBusy();
let r=null,w='off';
if(how!=='off'&&c&&c.state==='running'&&A&&A.post&&E&&!E.dead&&!R.playing&&!busy&&typeof AudioWorkletNode==='function'){
try{r=await capLive(L,ph,len);w='live';}catch(e){logErr(e);r=null;}
}
if(KS_L!==L)return null;
if(!r){const ch=await render([deep(snd)],ph,len+.1);r={x:ch[0],sr:48000,off:Math.round(.05*48000)};w='off';}
return Object.assign(analyze(r.x,r.sr,r.off,ph,T.meas.kind,P),{how:w});
}
async function runMeas(how){
const L=KS_L,T=task();if(!L||!T||!T.meas||KS.mBusy)return null;
stopHear();ensureAudio();
const sig=UI.sndVer+'|'+L.k,live=how!=='off'&&!R.playing;
KS.mBusy=live?'live':'off';paintHear();paintFb();
let M=null;try{M=await measure(how);}catch(e){logErr(e);}
KS.mBusy=null;
if(KS_L!==L||task()!==T){paintHear();return null;}
if(M&&UI.sndVer+'|'+L.k===sig)L.meas={sig,r:M,at:performance.now()};
paintHear();const res=evalNow(true);
if(res&&!res.ok&&!res.pend)failTip();
return M;
}
function showMe(){
const L=KS_L,T=task();if(!L||!T||L.anim||KS.mBusy)return Promise.resolve(false);
const sol=fnv(T.sol),t=L.t,before=soundSnapshot(t),snd=S.tracks[t].sound,from={};for(const k in sol)from[k]=getV(snd,k);
stopHear();ensureAudio();
let v=null;try{v=auditionStart(t,(fnv(T.calc)&&fnv(T.calc).note)||48,.8);}catch(e){}
const t0=performance.now(),D=600;
return new Promise(res=>{
const step=()=>{
if(KS_L!==L){res(false);return;}
const x=Math.min(1,(performance.now()-t0)/D),e=x*x*(3-2*x);
for(const k in sol){
if(isRt(k)){if(x<1)setV(t,k,from[k]+(sol[k]-from[k])*e);continue;}
const d=PD[k];if(!d)continue;setV(t,k,d.vals?(x<1?from[k]:sol[k]):fromNorm(d,toNorm(d,from[k])+(toNorm(d,sol[k])-toNorm(d,from[k]))*e));
}
if(x<1){L.anim=requestAnimationFrame(step);return;}
L.anim=0;for(const k in sol)setV(t,k,sol[k]);
commitSound(t,before,'Klangschule: Zeig es mir');
setTimeout(()=>{try{if(v)v.release(nowT());}catch(e){}},900);
evalNow(true);
if(T.meas)setTimeout(()=>{if(KS_L===L&&task()===T)runMeas();},1000);
res(true);
};
L.anim=requestAnimationFrame(step);
});
}
function bonus(){
const L=KS_L;if(!L||!L.les.tasks[L.k+1])return false;
stopHear();
const t=L.t,before=soundSnapshot(t);L.k++;L.fails=0;L.tipN=0;L.res=null;L.meas=null;L.hist=[];
put(task().start());undoPush({kind:'sound',track:t,before,label:'Klangschule: Bonus'});
L.lastLen=UNDO.length;L.lastTop=UNDO[UNDO.length-1];
showPage();paintCard();evalNow(true);setTimeout(prefetch,60);
return true;
}
function goLayer(k){
const L=KS_L;if(!L||!L.les.tasks[k])return false;
stopHear();
L.k=k;L.fails=0;L.tipN=0;L.res=null;L.meas=null;L.hist=[];L.me=null;
stackBack(L);
put(task().start());
L.lastLen=UNDO.length;L.lastTop=UNDO[UNDO.length-1]||null;
try{edUndoBtns();}catch(e){}
if(k===L.les.tasks.length-1)progDone(L.les.id);
showPage();paintCard();evalNow(true);setTimeout(prefetch,60);
return true;
}
const altSnd=T=>{const a=T.alt,s=typeof a[1]==='number'?variant(T,a[1]):patch(T.start(),fnv(a[1]));s.name=NAME(a[0]);return s;};
const altOn=T=>!!(T.alt&&KS_L&&S.tracks[KS_L.t]&&S.tracks[KS_L.t].sound.name===NAME(T.alt[0]));
function loadAlt(){
const L=KS_L,T=task();if(!L||!T||!T.alt)return false;
stopHear();
const t=L.t,before=soundSnapshot(t),on=altOn(T),s=on?T.start():altSnd(T);
put(s);undoPush({kind:'sound',track:t,before,label:'Klangschule: '+s.name.slice(8)});
L.lastLen=UNDO.length;L.lastTop=UNDO[UNDO.length-1];L.me=null;
showPage();paintCard();evalNow(true);
return true;
}
function takePop(anchor){
const L=KS_L;if(!L)return;
const ts=trackOrder().filter(i=>{const tr=S.tracks[i];return tr&&tr.kind==='synth'&&!tr.stimme&&!percIs(tr)&&tr.sound&&!tr.sound._nv;});
ts.sort((a,b)=>(a===L.t?-1:b===L.t?1:0));
openPop(anchor,p=>{
p.classList.add('kstake');
p.innerHTML='<h4>Als Klang übernehmen</h4><div class="plist">'+ts.map(i=>`<button class="rb" data-t="${i}"><b>${esc(S.tracks[i].name)}${i===L.t?' · diese Spur':''}</b><small>${i===L.t?'der Lektionsklang bleibt hier · ein ↶':'die Lektionsspur bleibt wie vorher · ein ↶'}</small></button>`).join('')+'</div>';
guardTouch(p);onTap(p,b=>{closePop();take(+b.dataset.t);},'button[data-t]');
},{name:'kstake',above:true});
}
function act(a,b){
const L=KS_L;if(!L)return;
if(typeof P483!=='undefined'&&P483.ksR===L&&a!=='fold')return;
if(a==='x'){end('x');return;}
if(a==='fold'){L.fold=!L.fold;if(typeof p483KsFoldTap==='function')p483KsFoldTap(L,KS.rings);paintCard();return;}
if(a==='prev'||a==='next'){
const d=a==='next'?1:-1;
if(L.les.kind==='w'&&L.les.tasks[L.k+d]){goLayer(L.k+d);return;}
const i=LES.indexOf(L.les)+d;if(LES[i])begin(LES[i],d<0&&LES[i].kind==='w'?LES[i].tasks.length-1:0);return;
}
if(a==='lay'){goLayer(L.k+1);return;}
if(a==='wia'){try{wiaToggle();}catch(e){logErr(e);}if(b)b.classList.toggle('on',!!UI.wia);return;}
if(a==='ld'){loadAlt();return;}
if(a==='a'||a==='b'||a==='c'||a==='d'||a==='me'){if(KS.hear&&KS.hear.w===a&&!KS.seq){stopHear();return;}hear(a);return;}
if(a==='alt'||a==='alt2'){if(KS.seq){stopHear();return;}alt(a==='alt2');return;}
if(a==='meas'){runMeas();return;}
if(a==='tip'){const T=task();if(L.tipN<T.tips.length){L.tipN++;paintTip();}return;}
if(a==='show'){showMe();return;}
if(a==='take'){takePop(b);return;}
if(a==='bonus'){bonus();return;}
}
function tick(){
const L=KS_L;if(!L){clearInterval(KS.iv);KS.iv=0;return;}
if(typeof P483!=='undefined'&&P483.ksR===L)return;
try{
if(S.tracks[L.t]!==L.tr||!L.tr.sound||L.tr.kind!=='synth'){abort();toast('Klangschule beendet – die Spur gibt es so nicht mehr');return;}
if(KS.hear&&KS.hear.song&&(!R.playing||UI.sndVer!==KS.hear.sv||!songUse(L)))stopHear();
watchSteps();
evalNow(false);
if(++KS.tick%2===0){rings();place();}
live();
}catch(e){logErr(e);}
}
function abort(){if(!KS_L)return;end('abort');}
function sheet(o){
o=o||{};css();
const focus=o.page?CH.filter(c=>c.pg.includes(o.page)).map(c=>c.k):[];
openPop(EL.top,p=>{
p.classList.add('ksb','pan-y');guardTouch(p);
const bd=el('div','ksbd');p.appendChild(bd);p._ks=bd;p._f=focus;paintSheet(p);
onTap(p,b=>{const l=lesBy(b.dataset.k);if(!l)return;closePop();begin(l,0);},'button[data-k]');
},{name:'ks',sheet:{title:()=>'Klangschule',repaint:p=>paintSheet(p)}});
const P=UI.pop&&UI.pop.name==='ks'?UI.pop.el:null;KS.sheetP=P;
if(P&&focus.length){const h=P.querySelector('h4[data-ch="'+focus[0]+'"]');if(h)try{const hb=h.getBoundingClientRect(),pb=P.getBoundingClientRect();if(hb.top>pb.top+pb.height*.6)h.scrollIntoView({block:'start'});}catch(e){}}
return!!P;
}
function paintSheet(p){
const bd=p&&p._ks;if(!bd)return;
const pr=prog(),nx=nextLes(),cur=KS_L?KS_L.les.id:null,all=LES.every(l=>pr.d[l.id]);
let h='<p class="ksin">Lektionen mit echtem Klang: hören, an den leuchtenden Reglern drehen – die App rechnet nach und sagt dir die Zahl. Die Lektion leiht sich die gewählte Synth-Spur; ✕ holt deinen Klang zurück.</p>';
const tg=l=>(lesTag(l)?lesTag(l)+' ':'');
h+=`<button class="rb ksgo" data-k="${nx.id}">${all?'Noch einmal: ':pr.d[LES[0].id]?'Weiter mit ':'Los geht’s: '}${tg(nx)}${esc(nx.n)} ▶</button>`;
const row=(l,f)=>`<button class="rb ksl${l.kind==='r'?' ksr':''}${f?' foc':''}${cur===l.id?' cur':''}" data-k="${l.id}"><span><b>${tg(l)}${esc(l.n)}</b><small>${esc(l.sub)}${l.kind==='w'?' · '+l.tasks.length+' Schichten':l.kind?'':' · 3–5 min'}</small></span><i aria-label="${pr.d[l.id]?'erledigt':'offen'}">${pr.d[l.id]?'✓':''}</i></button>`;
for(const c of CH){
const f=(p._f||[]).includes(c.k);
h+=`<h4 data-ch="${c.k}">Kapitel ${c.k} · ${esc(c.n)}${f?'<small>zu dieser Seite</small>':''}</h4>`;
for(const l of LES.filter(x=>x.ch===c.k&&x.kind!=='r'))h+=row(l,f);
const rs=LES.filter(x=>x.ch===c.k&&x.kind==='r');
if(rs.length){h+=`<h5>Rezepte – ${rs.length} Klänge zum Laden</h5>`;for(const l of rs)h+=row(l,f);}
}
bd.innerHTML=h;
try{pshHeadSync(p);}catch(e){}
}
function open(o){
o=o||{};
if(o.lesson){const l=lesBy(o.lesson);if(!l)return false;return begin(l,o.k|0);}
try{closeMenu();}catch(e){}
return sheet(o);
}
const rect=e=>{if(!e||!e.isConnected)return null;const b=e.getBoundingClientRect();return{x:Math.round(b.left),y:Math.round(b.top),w:Math.round(b.width),h:Math.round(b.height)};};
function capture(sec){
return new Promise(res=>{
const c=AU.ctx,M=AU.M;if(!c||!M||!M.ceil){res(null);return;}
const sp=c.createScriptProcessor(4096,2,1),L=[];
sp.onaudioprocess=e=>{const a=e.inputBuffer.getChannelData(0),b=e.inputBuffer.getChannelData(1),m=new Float32Array(a.length);for(let i=0;i<a.length;i++)m[i]=(a[i]+b[i])/2;L.push(m);};
M.ceil.connect(sp);sp.connect(c.destination);
setTimeout(()=>{try{M.ceil.disconnect(sp);sp.disconnect();}catch(e){}let n=0;for(const x of L)n+=x.length;const y=new Float32Array(n);let o=0;for(const x of L){y.set(x,o);o+=x.length;}res({lu:loud(y,c.sampleRate),n,sr:c.sampleRate});},sec*1000);
});
}
const api={
lessons:()=>LES.map(l=>({id:l.id,ch:l.ch,n:l.n,tasks:l.tasks.length,kind:l.kind||'L'})),
start:(id,k)=>{const l=lesBy(id);return l?begin(l,k|0):false;},
sheet:o=>sheet(o),sheetInfo:()=>{const P=UI.pop&&UI.pop.name==='ks'?UI.pop.el:null;return P?{rect:rect(P),rows:[...P.querySelectorAll('button[data-k]')].map(b=>({k:b.dataset.k,txt:b.textContent.trim(),foc:b.classList.contains('foc')}))}:null;},
state:()=>{
const L=KS_L;if(!L)return null;const T=task(),r=L.res||{};
return{id:L.les.id,k:L.k,bonus:!!T.bonus,t:L.t,ok:!!r.ok,v:r.v==null?null:+(+r.v).toFixed(2),msg:r.msg||'',fails:L.fails,tipN:L.tipN,tip:KS.card&&KS.card.querySelector('.kstip')?KS.card.querySelector('.kstip').textContent:'',
fold:!!L.fold,card:rect(KS.card),rings:KS.rings.map(r=>({lb:r.firstChild.textContent,keys:r._g?r._g.keys:[],via:r._g?r._g.via:null,rect:rect(r),tgt:r._g?rect(r._g.el):null})),
u0:L.u0.length,undo:UNDO.length,top:UNDO.length?UNDO[UNDO.length-1].label:null,hear:KS.hear?{w:KS.hear.w,lab:KS.hear.lab||null}:null,hearTxt:KS.card&&KS.card.querySelector('.kshear')?KS.card.querySelector('.kshear').textContent:'',
tab:ED.tab,sub:ED.sub[ED.tab],sound:S.tracks[L.t].sound.name,lv:L.lv[L.k]||null,dot:L.dot.on?{x:+L.dot.x.toFixed(2),hz:Math.round(L.dot.hz),db:+L.dot.db.toFixed(1),st:L.dot.st==null?null:+(+L.dot.st).toFixed(2),e1:!!L.dot.e1}:null,
kind:L.les.kind||'L',info:!!r.info,nT:L.les.tasks.length,hd:KS.card&&KS.card.querySelector('.kst small')?KS.card.querySelector('.kst small').textContent:'',
acts:KS.card?[...KS.card.querySelectorAll('.ksact button[data-a], .ksfb button[data-a]')].map(b=>b.dataset.a+':'+b.textContent.trim()):[],wia:!!UI.wia,alt:altOn(T),
pend:!!r.pend,mode:gmode(),leg:KS.card&&KS.card.querySelector('.ksleg')?KS.card.querySelector('.ksleg').textContent:'',mBusy:KS.mBusy,hist:(L.hist||[]).length,
meas:L.meas?{valid:L.meas.sig===L.sig,how:L.meas.r.how,low:L.meas.r.low,hf:L.meas.r.hf,cents:L.meas.r.cents,onset:L.meas.r.onset,line:L.meas.r.line,rms:L.meas.r.rms}:null};
},
set:(key,v)=>{const L=KS_L;if(!L)return null;const before=soundSnapshot(L.t);setV(L.t,key,v);commitSound(L.t,before,PD[key]?PD[key].l:lbl(key));watchSteps();evalNow(true);return api.state();},
sol:()=>{const T=task();if(!T)return null;const L=KS_L,before=soundSnapshot(L.t),sol=fnv(T.sol);for(const k in sol)setV(L.t,k,sol[k]);commitSound(L.t,before,'Lösung');watchSteps();evalNow(true);return api.state();},
meas:how=>runMeas(how),get:key=>(KS_L?getV(S.tracks[KS_L.t].sound,key):null),
measSnd:async(id,k,which)=>{const l=lesBy(id),T=l&&l.tasks[k|0];if(!T||!T.meas)return null;const s=T.start();if(which==='sol')patch(s,fnv(T.sol));else if(typeof which==='number')patch(s,fnv(abOf(T,which)[1]));else if(which&&typeof which==='object')patch(s,which);
const ph=fnv(T.meas.ph),len=ph.reduce((m,[t,d])=>Math.max(m,t+d),0)+.35,ch=await render([s],ph,len);return analyze(ch[0],48000,Math.round(.05*48000),ph,T.meas.kind,s.p);},
ana:(x,sr,ph,kind,P)=>analyze(x instanceof Float32Array?x:Float32Array.from(x),sr,0,ph,kind,P||{}),
show:()=>showMe(),close:()=>end('x'),take:dst=>take(dst),act:a=>act(a,KS.card?KS.card.querySelector('button[data-a="'+a+'"]'):null),bonus:()=>bonus(),
find:key=>{const f=find(key);return f?{via:f.via,rect:rect(f.el)}:null;},
gains:()=>gains(),hear:w=>hear(w),stop:()=>stopHear(),capture:sec=>capture(sec),loud:(x,sr)=>loud(x,sr),
hs:()=>(KS_L&&KS_L.hs?{level:+KS_L.hs.p.level,fx:Object.assign({},KS_L.hs.fx),song:KS.hear?KS.hear.song||0:0}:null),songUse:()=>(KS_L?songUse(KS_L):0),
lvHow:()=>{const G=gainsNow();return{how:G?G.how:gainsNear()?'nah':'keiner',row:!!(KS_L&&tabRow(KS_L)),tab:!!KS_TAB,n:KS_TAB&&KS_TAB.r?Object.keys(KS_TAB.r).length:0,gc:KS_GC.size};},
tafel:async()=>{const L=KS_L,T=task();if(!L||!T)return null;const snds=exOf(T),s=sigOf(snds,T),r=await matchG(snds,T,null),cur=S.tracks[L.t].sound,m=await matchG([cur],T,r.tg),d0=await lvDry(cur,T);
return{key:L.les.id+'/'+L.k,s,tg:r.tg,g:r.g,v:r.v,v2:r.v2,m:meFp(cur),gs:m.g[0],d0,rnd:!!T.rnd};},
row:()=>(KS_L?tabRow(KS_L):null),hearSt:()=>(KS.hear?{w:KS.hear.w,g:!!KS.hear.g,busy:!!KS.hear.busy,song:KS.hear.song||0,fine:KS.hear.fine||null,tok:KS.hear.tok}:null),
loudPair:async(x,sr)=>{const a=Float32Array.from(x);return{sync:loud(a,sr),async:await loudA(a,sr)};},
lvSnd:async(snd,id,k,full)=>{const l=lesBy(id),T=l&&l.tasks[k|0];return T?(await lvOf([snd],T,!!full))[0]:null;},
exRender:async(id,k,i)=>{const l=lesBy(id),T=l&&l.tasks[k|0];if(!T||!abOf(T,i))return null;return exRender(T,i);},
tasks:()=>LES.map(l=>({id:l.id,n:l.n,kind:l.kind||'L',tasks:l.tasks.map(T=>({ab:(T.ab||[]).map(x=>x[0]),ab2:(T.ab2||[]).map(x=>x[0]),meas:!!T.meas,info:!!T.info,rnd:!!T.rnd}))})),
variant:(id,k,i)=>{const l=lesBy(id),T=l&&l.tasks[k|0];return T?variant(T,i):null;},
lvMany:async(id,k)=>{const l=lesBy(id),T=l&&l.tasks[k|0];if(!T)return null;const n=T.ab2?4:2;return lvOf([...Array(n).keys()].map(i=>variant(T,i)),T);},
calc:(P,o,mods)=>{const C=calc(P,o,mods);return{hz:[0,.02,.15,.5,1,1.5].map(t=>Math.round(C.hz(t))),db:[0,.1,.3,1,1.5].map(t=>+C.db(t).toFixed(1)),st:[0,.05,.1,.15,.2,.3].map(t=>+C.st(t).toFixed(2))};},
check:id=>{const l=lesBy(id||(KS_L&&KS_L.les.id));if(!l)return null;return l.tasks.map(T=>{const s=T.start(),r0=T.check(calc(s.p,fnv(T.calc),s.mods),s.p,s),q=patch(deep(s),fnv(T.sol)),r1=T.check(calc(q.p,fnv(T.calc),q.mods),q.p,q);
return{start:r0.ok,startMsg:r0.msg,sol:r1.ok,solMsg:r1.msg||r1.pre||'',meas:!!T.meas};});},
prog:()=>prog(),css:()=>cssOn,
layer:k=>goLayer(k),alt:()=>loadAlt(),
lvl:async(id,k,which)=>{const l=lesBy(id),T=l&&l.tasks[k|0];if(!T)return null;const s=which==null?T.start():which==='alt'?altSnd(T):variant(T,which);return(await lvOf([s],T))[0];},
rsnd:async(id,k,which,len)=>{const l=lesBy(id),T=l&&l.tasks[k|0];if(!T)return null;const s=which==null?T.start():which==='alt'?altSnd(T):variant(T,which),ph=fnv(T.ph);
const ln=len||Math.min(10,phLen(T,s)+.1),ch=await render([s],ph,ln);return{x:ch[0],sr:48000,off:Math.round(.05*48000),ph};},
calcOf:(id,k,ts)=>{const l=lesBy(id),T=l&&l.tasks[k|0];if(!T)return null;const s=T.start(),C=calc(s.p,Object.assign({},fnv(T.calc),{dur:Math.max(...ts)+.1}),s.mods);return ts.map(t=>({t,hz:+C.hz(t).toFixed(1),db:+C.db(t).toFixed(2),st:+C.st(t).toFixed(2)}));},
sound:()=>(KS_L?deep(S.tracks[KS_L.t].sound):null),
};
return{open,abort,undoGate,api};
})();
