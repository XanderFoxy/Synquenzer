



'use strict';
const KeyDetect=(()=>{
const PC=n=>((n%12)+12)%12;

const KK_MAJ=[6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88];
const KK_MIN=[6.33,2.68,3.52,5.38,2.60,3.53,2.54,4.75,3.98,2.69,3.34,3.17];
const SCALES={ionian:[0,2,4,5,7,9,11],dorian:[0,2,3,5,7,9,10],phrygian:[0,1,3,5,7,8,10],
lydian:[0,2,4,6,7,9,11],mixolydian:[0,2,4,5,7,9,10],aeolian:[0,2,3,5,7,8,10],locrian:[0,1,3,5,6,8,10]};
const MAJ_MODES=['ionian','mixolydian','lydian'];
const MIN_MODES=['aeolian','dorian','phrygian'];
const NAMES_DE=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B','H'];
const MODE_DE={ionian:'Dur',aeolian:'Moll',dorian:'Dorisch',mixolydian:'Mixolyd.',lydian:'Lydisch',phrygian:'Phryg.',locrian:'Lokrisch'};
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));

function corr(a,b){
let ma=0,mb=0;for(let i=0;i<12;i++){ma+=a[i];mb+=b[i];}ma/=12;mb/=12;
let num=0,da=0,db=0;
for(let i=0;i<12;i++){const x=a[i]-ma,y=b[i]-mb;num+=x*y;da+=x*x;db+=y*y;}
return da&&db?num/Math.sqrt(da*db):0;
}

function noteWeight(nt,barBeats){
const d=Math.sqrt(clamp(nt.d||.25,1/16,4));
const t=nt.t,onBar=Math.abs(t-Math.round(t/barBeats)*barBeats)<.02,
onBeat=Math.abs(t-Math.round(t))<.02,onEighth=Math.abs(t*2-Math.round(t*2))<.04;
const m=onBar?1.6:onBeat?1.25:onEighth?1:.85;
return d*m*(.7+.3*(nt.v==null? .8:nt.v));
}

function profile(parts,barBeats=4){
const hist=new Array(12).fill(0),hint=new Array(12).fill(0);
let count=0;
const anyBass=parts.some(p=>p.bass);
for(const part of parts){
const ns=(part.notes||[]).filter(n=>Number.isFinite(n.n));if(!ns.length)continue;

const pw=(part.weight||1)*(part.bass?2:1),hw=anyBass&&!part.bass? .3:1;
let lo=127;for(const n of ns)lo=Math.min(lo,n.n);
const ph=new Array(12).fill(0);let tot=0;
for(const n of ns){const w=noteWeight(n,barBeats)*(n.n<=lo+2?1.25:1);ph[PC(n.n)]+=w;tot+=w;count++;}
for(let i=0;i<12;i++)hist[i]+=ph[i]/tot*pw;

const sorted=ns.slice().sort((a,b)=>a.t-b.t||a.n-b.n);
const atStart=sorted.filter(n=>n.t<.26);
if(atStart.length)hint[PC(Math.min(...atStart.map(n=>n.n)))]+=1.5*pw*hw;
hint[PC(sorted[0].n)]+=1*pw*hw;
const lastT=sorted[sorted.length-1].t,lastLow=Math.min(...sorted.filter(n=>n.t>=lastT-.01).map(n=>n.n));
hint[PC(lastLow)]+=.5*pw*hw;
const bassHist=new Array(12).fill(0);
for(const n of ns)if(n.n<=lo+2)bassHist[PC(n.n)]+=noteWeight(n,barBeats);
hint[bassHist.indexOf(Math.max(...bassHist))]+=1*pw*hw;
}
return{hist,hint,count};
}


function bestMode(hist,root,major){
const order=major?[...MAJ_MODES,...MIN_MODES]:[...MIN_MODES,...MAJ_MODES];
let best=null;
for(const m of order){
const S=SCALES[m];let out=0;
for(let pc=0;pc<12;pc++)if(!S.includes(PC(pc-root)))out+=hist[pc];
if(!best||out<best.out-1e-6)best={scale:m,out};
}
return best.scale;
}
const inScaleShare=(hist,key)=>{
const S=SCALES[key.scale];let tot=0,inn=0;
for(let pc=0;pc<12;pc++){tot+=hist[pc];if(S.includes(PC(pc-key.root)))inn+=hist[pc];}
return tot?inn/tot:1;
};



function detectKey(input,opts={}){
const parts=Array.isArray(input)&&input.length&&input[0].notes?input:[{notes:input||[]}];
const{hist,hint,count}=profile(parts,opts.barBeats||4);
const fb=opts.fallback||{root:0,scale:'ionian'};
const distinct=hist.filter(x=>x>1e-9).length;
const hsum=hint.reduce((a,b)=>a+b,0)||1;

const lam=opts.hintWeight!=null?opts.hintWeight:.25+.1*Math.max(0,6-distinct);
const cands=[];
for(let r=0;r<12;r++)for(const major of[true,false]){
const prof=(major?KK_MAJ:KK_MIN).map((_,i)=>(major?KK_MAJ:KK_MIN)[PC(i-r)]);
cands.push({root:r,major,score:corr(prof,hist)+lam*hint[r]/hsum});
}
cands.sort((a,b)=>b.score-a.score);
const top=cands[0],second=cands.find(c=>c.root!==top.root||c.major!==top.major);
const conf=clamp((top.score-second.score)*4+(distinct-2)*.08,0,1);

if(count<3||distinct<=2){
if(inScaleShare(hist,fb)>=.999)return finish({root:fb.root,scale:fb.scale},0,false,'fallback');
const r=hint.indexOf(Math.max(...hint));
const minor=hist[PC(r+3)]>hist[PC(r+4)];
return finish({root:r,scale:minor?'aeolian':'ionian'},.2,false,'thin');
}
const key={root:top.root,scale:bestMode(hist,top.root,top.major)};
return finish(key,conf,conf>=.25,'ks',second&&{root:second.root,scale:second.major?'ionian':'aeolian'});
function finish(k,c,sure,method,alt){
return{root:k.root,scale:k.scale,conf:+c.toFixed(3),sure,method,alt:alt||null,
name:NAMES_DE[k.root]+(k.scale==='aeolian'?'-Moll':k.scale==='ionian'?'-Dur':' '+MODE_DE[k.scale]),hist};
}
}


function sceneKey(clips,projectKey){
const parts=clips.filter(c=>c&&c.notes&&c.notes.length).map(c=>({notes:c.notes,bass:!!c.isBass}));
if(!parts.length)return{root:projectKey.root,scale:projectKey.scale,method:'project'};
return detectKey(parts,{fallback:projectKey});
}

function resolveClipKey(clipNotes,sceneK,projectKey){
const own=detectKey(clipNotes,{fallback:sceneK||projectKey});
if(sceneK&&inScaleShare(own.hist,sceneK)>=.9)return{root:sceneK.root,scale:sceneK.scale,src:'scene'};
return{root:own.root,scale:own.scale,src:'clip'};
}


const GRIDS=[
{id:'1/4',step:1},{id:'1/8',step:.5},{id:'1/8T',step:1/3},{id:'1/16',step:.25},
{id:'1/16T',step:1/6},{id:'1/32',step:.125}];
const STEP=Object.fromEntries(GRIDS.map(g=>[g.id,g.step]));
const dist=(t,s)=>{const k=Math.round(t/s);return t-k*s;};




function detectGrid(notes,opts={}){
const on=notes.map(n=>n.t).filter(Number.isFinite);
if(on.length<3)return{grid:opts.default||'1/16',swing:.5,fit:0,sure:false};
const secPerBeat=60/(opts.bpm||120),tolAbs=(opts.tolMs||32)/1000/secPerBeat;
const tolOf=step=>Math.min(tolAbs,step*.3);
const fitOf=(step,swing=.5)=>{
let ok=0;const tol=tolOf(step);
for(const t of on){
let e=Math.abs(dist(t,step));
if(swing!==.5){
const pair=step*2,ph=((t%pair)+pair)%pair;
e=Math.min(ph,pair-ph,Math.abs(ph-swing*pair));
}
if(e<=tol)ok++;
}
return ok/on.length;
};

const score=(step,fit)=>{const ch=Math.min(.95,2*tolOf(step)/step);return(fit-ch)/(1-ch);};
const res=GRIDS.map(g=>{const fit=fitOf(g.step);return{...g,fit,score:score(g.step,fit)};});
const byStep=s=>res.find(g=>Math.abs(g.step-s)<1e-9);

let sw=null;
for(const base of[.25,.5]){
const pair=base*2,offs=[],ons=[];
for(const t of on){const ph=((t%pair)+pair)%pair/pair;if(ph>.4&&ph<.8)offs.push(ph);else ons.push(Math.min(ph,1-ph));}
if(offs.length<3||offs.length<on.length*.2)continue;
offs.sort((a,b)=>a-b);ons.sort((a,b)=>a-b);
const med=offs[offs.length>>1],mad=offs.map(r=>Math.abs(r-med)).sort((a,b)=>a-b)[offs.length>>1];
const onErr=ons.length?ons[ons.length>>1]:0;
if(med<.54||med>.78||mad>.04||onErr>.04)continue;
const s=Math.min(.75,med),f=fitOf(base,s),trip=byStep(base*2/3);

const mids=on.filter(t=>Math.abs(((t%pair)+pair)%pair/pair-1/3)<.06).length;
const beatsTrip=f>trip.fit+.05||(mids===0&&f>=trip.fit-.02);
if(f>=byStep(base).fit&&beatsTrip&&(!sw||offs.length>sw.n))sw={base,swing:+s.toFixed(2),fit:f,n:offs.length};
}
if(sw)return{grid:sw.base===.25?'1/16':'1/8',swing:sw.swing,fit:+sw.fit.toFixed(3),sure:true};
const TH=.75;
for(const g of res){
if(g.score<TH)continue;


const tripOnly=x=>on.filter(t=>Math.abs(dist(t,x.step))<=tolOf(x.step)&&Math.abs(dist(t,.25))>tolOf(.25)).length;
const finerTrip=res.find(x=>x.id.endsWith('T')&&x.step<g.step&&x.score>g.score+.15&&x.score>=TH&&tripOnly(x)>0);
if(finerTrip)return{grid:finerTrip.id,swing:.5,fit:+finerTrip.fit.toFixed(3),sure:true};
if(g.id.endsWith('T')){const straight=byStep(g.step>.2? .25:.125);if(straight.score>=g.score-.1)return{grid:straight.id,swing:.5,fit:+straight.fit.toFixed(3),sure:true};}
return{grid:g.id,swing:.5,fit:+g.fit.toFixed(3),sure:true};
}
const best=res.slice().sort((a,b)=>b.score-a.score)[0];
return best.score>=.5?{grid:best.id,swing:.5,fit:+best.fit.toFixed(3),sure:false}:{grid:'off',swing:.5,fit:+best.fit.toFixed(3),sure:false};
}



function quantize(notes,o={}){
const step=STEP[o.grid];if(!step)return notes.map(n=>({...n}));
const str=o.strength==null?1:clamp(o.strength,0,1),sw=clamp(o.swing||.5,.5,.75),L=o.len||Infinity;
const target=t=>{
const k=Math.round(t/step);let q=k*step;
if(sw!==.5&&!o.grid.endsWith('T')&&(k&1))q+=(sw-.5)*2*step;
return q;
};
let seed=1;const rnd=()=>((seed=(seed*16807)%2147483647)/2147483647)-.5;
return notes.map(n=>{
let t=n.t+(target(n.t)-n.t)*str;
if(o.humanize)t+=rnd()*step*.12*o.humanize;
let d=n.d;
if(o.ends){const e=n.t+n.d,qe=Math.max(target(e),t+step/2);d=Math.max(1/32,n.d+(qe-e)*str);}
if(t<0)t=0;
if(t>=L-1e-9){t-=L*Math.floor((t+1e-9)/L);if(t<0||t>=L-1e-9)t=0;}
return{...n,t:+t.toFixed(6),d:+d.toFixed(6)};
}).sort((a,b)=>a.t-b.t||a.n-b.n);
}
return{detectKey,sceneKey,resolveClipKey,detectGrid,quantize,inScaleShare,SCALES,GRIDS,NAMES_DE,MODE_DE};
})();
