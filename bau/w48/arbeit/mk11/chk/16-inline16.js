


const Harmony=(()=>{

const PC=n=>((n%12)+12)%12;
const NAMES=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const PRETTY=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
const PRETTY_DE=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B','H'];

const SCALES={
ionian:[0,2,4,5,7,9,11],dorian:[0,2,3,5,7,9,10],phrygian:[0,1,3,5,7,8,10],
lydian:[0,2,4,6,7,9,11],mixolydian:[0,2,4,5,7,9,10],aeolian:[0,2,3,5,7,8,10],
locrian:[0,1,3,5,6,8,10],lydianAug:[0,2,4,6,8,9,11],dimWH:[0,2,3,5,6,8,9],
};

const CHORDS=[
{q:'maj7',iv:[0,4,7,11],scale:'ionian',t:4,f:7,s:11,partial:true},
{q:'7',iv:[0,4,7,10],scale:'mixolydian',t:4,f:7,s:10,partial:true},
{q:'m7',iv:[0,3,7,10],scale:'dorian',t:3,f:7,s:10,partial:true},
{q:'m7b5',iv:[0,3,6,10],scale:'locrian',t:3,f:6,s:10},
{q:'dim7',iv:[0,3,6,9],scale:'dimWH',t:3,f:6,s:9},
{q:'6',iv:[0,4,7,9],scale:'ionian',t:4,f:7,s:9},
{q:'m6',iv:[0,3,7,9],scale:'dorian',t:3,f:7,s:9},
{q:'add9',iv:[0,2,4,7],scale:'ionian',t:4,f:7,n:2},
{q:'maj',iv:[0,4,7],scale:'ionian',t:4,f:7,partial:true},
{q:'min',iv:[0,3,7],scale:'aeolian',t:3,f:7,partial:true},
{q:'dim',iv:[0,3,6],scale:'locrian',t:3,f:6,partial:true},
{q:'aug',iv:[0,4,8],scale:'lydianAug',t:4,f:8},
{q:'sus4',iv:[0,5,7],scale:'mixolydian',t:5,f:7},
{q:'sus2',iv:[0,2,7],scale:'ionian',t:2,f:7},
{q:'5',iv:[0,7],scale:null,f:7},
];
const BY_Q=Object.fromEntries(CHORDS.map(c=>[c.q,c]));
const SUFFIX={maj:'',min:'m',dim:'dim',aug:'aug',sus2:'sus2',sus4:'sus4','7':'7',maj7:'maj7',m7:'m7',
m7b5:'m7b5',dim7:'dim7','6':'6',m6:'m6',add9:'add9','5':'5'};

function chordName(root,q,bass,names=NAMES){
const n=names[root]+(q==null?'':SUFFIX[q]);
return q!=null&&bass!=null&&bass!==root?n+'/'+names[bass]:n;
}


function detectChord(notes){
if(!notes||notes.length===0)return null;
const lowest=Math.min(...notes),bass=PC(lowest);
const pcs=[...new Set(notes.map(PC))].sort((a,b)=>a-b);
if(pcs.length===1)return{kind:'single',root:bass,quality:null,bass,inversion:0,name:NAMES[bass],rootNote:lowest};
let best=null;
const consider=c=>{
if(!best){best=c;return;}
if(c.score!==best.score){if(c.score>best.score)best=c;return;}
if(c.isBass!==best.isBass){if(c.isBass)best=c;return;}
if(c.prio!==best.prio){if(c.prio<best.prio)best=c;return;}
if(c.root<best.root)best=c;
};
for(const pass of[1,2]){
for(const r of pcs){
const I=new Set(pcs.map(p=>PC(p-r)));
CHORDS.forEach((c,prio)=>{
let cov=0;for(const x of c.iv)if(I.has(x))cov++;
const extra=I.size-cov,missing=c.iv.length-cov,isBass=r===bass;
if(pass===1){if(!extra&&!missing)consider({score:1000+(isBass?100:0),isBass,prio,root:r,q:c.q});}
else if(c.partial&&I.has(c.t)&&cov>=2)consider({score:3*cov-extra-2*missing+(isBass?2:0),isBass,prio,root:r,q:c.q});
});
}
if(best)break;
}
if(!best)return{kind:'rootOnly',root:bass,quality:null,bass,inversion:0,name:NAMES[bass],rootNote:lowest};
const c=BY_Q[best.q];
return{kind:'chord',root:best.root,quality:best.q,bass,inversion:Math.max(0,c.iv.indexOf(PC(bass-best.root))),
name:chordName(best.root,best.q,bass),rootNote:Math.min(...notes.filter(n=>PC(n)===best.root))};
}

const rotate=(S,d)=>S.map((_,i)=>PC(S[(d+i)%7]-S[d]));
function keyModeAt(ref,rootPc){const S=SCALES[ref.scale],d=S.indexOf(PC(rootPc-ref.root));return d<0?null:rotate(S,d);}
const hasThird=t=>!!t&&!!t.quality&&t.quality!=='5';




function targetScale(target,ref,mode,opts={}){
const S=SCALES[ref.scale];
if(mode==='chromatic')return S.slice();
if(mode==='chord'&&!hasThird(target)&&(opts.single||'parallel')==='parallel')return S.slice();
if(mode==='scale'||!hasThird(target)){
const m=keyModeAt(ref,target.root);
if(!m)return S.slice();
if(mode!=='scale'&&target.quality==='5')m[4]=7;
return m;
}
const c=BY_Q[target.quality];
const tones=c.iv.map(x=>PC(x+target.root));
const inKey=tones.every(p=>S.includes(PC(p-ref.root)));
let base=(opts.keyAware!==false&&inKey&&keyModeAt(ref,target.root))||null;
if(!base)base=SCALES[c.q==='min'&&opts.minor==='dorian'?'dorian':c.scale].slice();
const T=base.slice();
if(c.n!=null)T[1]=c.n;
if(c.t!=null)T[2]=c.t;
if(c.f!=null)T[4]=c.f;
if(c.s!=null)T[6]=c.s;
if(c.t===5)T[3]=5;
return T;
}

function mapInterval(rel,S,T,chordTones){
const i=S.indexOf(rel);if(i>=0)return T[i];
let j=0;while(j<6&&S[j+1]<rel)j++;
const lo=T[j],hi=j<6?T[j+1]:12,sLo=S[j],sHi=j<6?S[j+1]:12;
const c1=lo+(rel-sLo);if(c1<hi)return c1;
const c2=hi-(sHi-rel);if(c2>lo)return c2;
return chordTones.has(lo)&&!chordTones.has(hi%12)?lo:hi;
}

function nearestShift(rootPc,refRootPc,prevShift=0){
const d=PC(rootPc-refRootPc);
return d<6?d:d>6?d-12:(prevShift<0?-6:6);
}

const refNote=ref=>(ref.ref!=null?ref.ref:60+(ref.root<=6?ref.root:ref.root-12));

function resolveShift(target,ref,opts={}){
if(target.shift!=null)return target.shift;
if(opts.octaveMode==='absolute')return target.rootNote-refNote(ref);
return nearestShift(target.root,ref.root,opts.prevShift||0);
}


function mapNote(note,ref,target,mode='chord',opts={}){
if(!target)return note;
const S=SCALES[ref.scale];
if(mode==='scale'&&!S.includes(PC(target.root-ref.root))){
let d=1;while(!S.includes(PC(target.root-d-ref.root)))d++;
target={...target,root:PC(target.root-d),rootNote:target.rootNote-d,shift:target.shift!=null?target.shift-d:null};
}
const T=targetScale(target,ref,mode,opts);
const s=resolveShift(target,ref,opts);
const rel=PC(note-ref.root),base=note-rel;
const ct=new Set(hasThird(target)?BY_Q[target.quality].iv:[0,T[2],T[4]]);
let out=base+s+mapInterval(rel,S,T,ct);
while(out>127)out-=12;
while(out<0)out+=12;
return out;
}





function oneScale(target,base,mode,opts={}){
if(!target||mode==='chromatic'||!base||!SCALES[base.scale])return null;
const S=SCALES[base.scale];let t=target;
if(mode==='scale'&&!S.includes(PC(t.root-base.root))){let d=1;while(d<12&&!S.includes(PC(t.root-d-base.root)))d++;t={...t,root:PC(t.root-d)};}
const T=targetScale(t,base,mode,opts);


if(new Set(T).size<7){
const c=t.quality&&BY_Q[t.quality],M=keyModeAt(base,t.root)||SCALES[(c&&c.scale)||'ionian']||SCALES.ionian;
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)if(T[i]===T[j]){if(T[i]!==M[i]&&!T.includes(M[i]))T[i]=M[i];else if(T[j]!==M[j]&&!T.includes(M[j]))T[j]=M[j];}
}
return T.map(x=>PC(t.root+x));
}

function snapToScale(q,Z,dir){
if(Z.includes(PC(q)))return q;
let dn=1;while(dn<12&&!Z.includes(PC(q-dn)))dn++;
let up=1;while(up<12&&!Z.includes(PC(q+up)))up++;
return dn<up?q-dn:up<dn?q+up:dir>0?q+up:q-dn;
}











function oneScaleMap(items,Z,o={}){
const amt=o.amt==null?1:Math.max(0,Math.min(1,o.amt)),thr=amt>=1?0:(1-amt)*2,n=items.length;
const inZ=x=>Z.includes(PC(x));
if(!n)return[];
const nextUp=x=>{let y=x+1;while(!inZ(y)&&y<x+12)y++;return y;};
const nextDn=x=>{let y=x-1;while(!inZ(y)&&y>x-12)y--;return y;};
const W=3,EPS=.01,TIE=.001,KZ=1.5,COLL=60,FLIP=1e6;

const C=items.map(it=>{
if(inZ(it.q)){
const c=[[it.q,0]];let u=it.q,d=it.q;
for(let s=1;s<=W;s++){u=nextUp(u);d=nextDn(d);c.push([u,KZ*s+TIE],[d,KZ*s]);}
return c;
}
if(amt<=0||(o.pass&&it.pass)||it.dur<thr-1e-9)return[[it.q,0]];
const s0=snapToScale(it.q,Z,it.dir),c=[];let u=s0,d=s0;
const cost=v=>Math.abs(v-it.q)+((it.dir>0?v<it.q:v>it.q)?EPS:0)+(v<s0?TIE:0);
c.push([s0,cost(s0)]);
for(let s=1;s<=W;s++){u=nextUp(u);d=nextDn(d);c.push([u,cost(u)],[d,cost(d)]);}
return c;
});

let D=C[0].map(([,w])=>w);const B=[C[0].map(()=>-1)];
for(let k=1;k<n;k++){
const P=C[k-1],Q=C[k],nd=[],nb=[];
for(let j=0;j<Q.length;j++){
let best=Infinity,bi=-1;
for(let i=0;i<P.length;i++){
const dv=Q[j][0]-P[i][0],t=D[i]+(dv>0?0:dv===0?COLL:FLIP);
if(t<best-1e-9){best=t;bi=i;}
}
nd.push(best+Q[j][1]);nb.push(bi);
}
D=nd;B.push(nb);
}
let j=0;for(let i=1;i<D.length;i++)if(D[i]<D[j]-1e-9)j=i;
const out=new Array(n);
for(let k=n-1;k>=0;k--){out[k]=C[k][j][0];j=B[k][j];}
return out;
}


const SCALE_ORDER=['ionian','dorian','phrygian','lydian','mixolydian','aeolian','locrian'];
function keyForRecording(target,projectKey,mode,opts={}){
if(!target)return{...projectKey};
let t=target;
const S=SCALES[projectKey.scale];
if(mode==='scale'&&!S.includes(PC(t.root-projectKey.root))){let d=1;while(!S.includes(PC(t.root-d-projectKey.root)))d++;t={...t,root:PC(t.root-d),rootNote:t.rootNote-d};}

const withRef=k=>(opts.octaveMode==='absolute'&&Number.isFinite(t.rootNote)?{...k,ref:t.rootNote}:k);
const T=targetScale(t,projectKey,mode,opts).join(',');
const name=SCALE_ORDER.find(n=>SCALES[n].join(',')===T);
if(name)return withRef({root:t.root,scale:name});
const q=t.quality;
const fb=q==='min'||q==='m6'?(q==='min'&&opts.minor!=='dorian'?'aeolian':'dorian')
:q==='m7'?'dorian':q==='7'||q==='sus4'?'mixolydian':q==='dim'||q==='m7b5'||q==='dim7'?'locrian':'ionian';
return withRef({root:t.root,scale:fb});
}

return{PC,NAMES,PRETTY,PRETTY_DE,SCALES,CHORDS,SUFFIX,BY_Q,chordName,detectChord,targetScale,mapInterval,nearestShift,refNote,resolveShift,mapNote,keyForRecording,keyModeAt,hasThird,SCALE_ORDER,oneScale,snapToScale,oneScaleMap};
})();
window.DirigentHarmony=Harmony;

const Transposer=(()=>{

const H=Harmony;

class Transposer{
constructor(opts={}){
this.opts={mode:'chord',latch:true,gatherMs:40,change:'now',graceMs:60,
octaveMode:'nearest',keyAware:true,single:'parallel',minor:'aeolian',projectKey:{root:0,scale:'ionian'},...opts};
this.held=new Set();this.gesture=new Set();this.gestureStart=0;this.lastDown=0;this.gestureCommitted=false;this.pendingAt=null;
this.timeline=[{time:-Infinity,target:null,shift:0}];
this.history=[];
this.onCommit=null;
}
setOptions(o){Object.assign(this.opts,o);}
current(){return this.timeline[this.timeline.length-1];}
targetAt(time){for(let i=this.timeline.length-1;i>=0;i--)if(this.timeline[i].time<=time)return this.timeline[i];return this.timeline[0];}
keyDown(note,now){
if(this.held.size===0&&this.pendingAt===null){this.gesture.clear();this.gestureStart=now;this.gestureCommitted=false;}
this.held.add(note);this.gesture.add(note);this.lastDown=now;
this.pendingAt=now+this.opts.gatherMs/1000;
}
keyUp(note,now,grid){
this.held.delete(note);
if(!this.opts.latch&&this.held.size===0){
this.pendingAt=null;this.gesture.clear();this._schedule(null,now,now,grid,true);
}
}
reset(now,grid){this.pendingAt=null;this.gesture.clear();this._schedule(null,now,now,grid);}
recall(target,now,grid){this._schedule(target,now,now,grid);}

tick(now,grid){
if(this.pendingAt===null||now<this.pendingAt)return null;
this.pendingAt=null;
const keys=[...this.gesture].sort((a,b)=>a-b),det=H.detectChord(keys);
if(det)det.keys=keys;
if(this.held.size===0)this.gesture.clear();

const pressTime=this.gestureCommitted?this.lastDown:this.gestureStart;
this.gestureCommitted=true;
return this._schedule(det,pressTime,now,grid,true);
}


_schedule(det,pressTime,now,grid,hand){
const cur=this.current().target;
const same=(a,b)=>(!a&&!b)||(a&&b&&a.root===b.root&&a.quality===b.quality&&a.bass===b.bass);


const tieDiff=det&&det.sd!=null&&this.opts.octaveMode!=='absolute'&&H.PC(det.root-this.opts.projectKey.root)===6&&Math.sign(this.current().shift||0)!==det.sd;
if(same(det,cur)&&!tieDiff&&!(this.opts.octaveMode==='absolute'&&det&&cur&&det.rootNote!==cur.rootNote))return null;
let at=now,retriggerFrom=pressTime-0.03;
if(this.opts.change!=='now'&&grid&&grid.running){
const unit=grid.secPerBeat*(this.opts.change==='bar'?grid.beatsPerBar:1);
const k=Math.floor((pressTime-grid.songStart)/unit+1e-9);
const prev=grid.songStart+k*unit;
if((pressTime-prev)*1000<=this.opts.graceMs){at=prev;retriggerFrom=prev;}
else{at=prev+unit;retriggerFrom=at;}
}
return this._commit(det,at,hand?{retriggerFrom,now,press:pressTime}:{retriggerFrom,now});
}
_commit(det,at,info){
while(this.timeline.length>1&&this.current().time>at)this.timeline.pop();
const prev=this.current(),pk=this.opts.projectKey;
const shift=!det?0:this.opts.octaveMode==='absolute'?det.rootNote-H.refNote(pk):H.nearestShift(det.root,pk.root,det.sd!=null?det.sd:prev.shift);
const entry={time:at,target:det,shift,keys:det&&det.keys?det.keys:[]};
this.timeline.push(entry);
if(det){this.history=[det,...this.history.filter(h=>!(h.root===det.root&&h.quality===det.quality&&h.bass===det.bass))].slice(0,8);}
if(this.onCommit)this.onCommit(entry,info);
return entry;
}
prune(beforeTime){while(this.timeline.length>2&&this.timeline[1].time<=beforeTime)this.timeline.splice(0,1);this.timeline[0].time=-Infinity;}


rekey(){
const pk=this.opts.projectKey;let prev=0;
for(const e of this.timeline){
e.shift=!e.target?0:this.opts.octaveMode==='absolute'?e.target.rootNote-H.refNote(pk):H.nearestShift(e.target.root,pk.root,e.target.sd!=null?e.target.sd:prev);
prev=e.shift;
}
}

mapEvent(note,time,track,clip,entry){
if(track.kind==='drum'||track.follow===false)return note;
const e=entry||this.targetAt(time);
if(!e.target)return note;
const ref=clip.key||this.opts.projectKey,o=this.opts;
const shift=o.octaveMode==='absolute'?e.target.rootNote-H.refNote(ref):H.nearestShift(e.target.root,ref.root,e.shift);
return H.mapNote(note,ref,{...e.target,shift},o.mode,{keyAware:o.keyAware,single:o.single,minor:o.minor});
}
}
return Transposer;
})();
