
const ARPC=(function(){
'use strict';
const RES=[1/24,1/16,1/12,1/8,1/6,1/4];
const TYP=['Up','Down','Alt 1','Alt 2','Random','Trigger','Treppe'];
const E_=1e-4,HIST=48,LOGN=4096,CHW=.03,LATE=.06,LATEW=.02;
const ST=new Map();
const LOG=new Map();
const md=(a,n)=>((a%n)+n)%n;
const fnv=s=>{let h=0x811c9dc5;for(let k=0;k<s.length;k++){h^=s.charCodeAt(k);h=Math.imul(h,0x01000193)>>>0;}return h;};
const mix=(h,c)=>{let x=(h^Math.imul(c|0,0x9e3779b1))>>>0;x^=x>>>16;x=Math.imul(x,0x85ebca6b)>>>0;x^=x>>>13;x=Math.imul(x,0xc2b2ae35)>>>0;x^=x>>>16;return x>>>0;};
function arpPattern(type,range,N,c,seed,cap){
if(!N.length)return[];
if(type===5)return N.slice(0,Math.max(1,cap||N.length));
const U=[];
for(let o=0;o<Math.max(1,Math.min(4,range|0));o++)for(const x of N)if(x.p+12*o<=127)U.push(o?Object.assign({},x,{p:x.p+12*o,o}):Object.assign({},x,{o:0}));
let P=U;
if(type===1)P=U.slice().reverse();
else if(type===2)P=U.length>2?U.concat(U.slice(1,-1).reverse()):U;
else if(type===3)P=U.concat(U.slice().reverse());
else if(type===6){const T=U.slice(0,2);for(let j=0;j+2<U.length;j++)T.push(U[j],U[j+2]);P=T;}
else if(type===4)return[U[mix(seed,c)%U.length]];
return[P[md(c,P.length)]];
}
const BMG=80;
const bmA=tr=>{const a=tr.sound.p.bm&&tr.sound.p.bm.a&&tr.sound.p.bm.a.ar;if(!a)return null;const d=BMARP.div(a.sp,S.bpm,R.playing);
return{bm:true,mode:0,split:60,sb:d.beats,arp:{on:a.t!=='off',t:a.t,sp:a.sp,tr:a.tr,res:Math.round(d.beats*96000)+(R.playing?1:0),latch:a.ho?1:0,ks:1,last:1,steps:1,type:0,range:1,gate:a.tr?BMG:100,swing:0,tgt:0}};};
const gnA=i=>(typeof arp1Adapt==='function'?arp1Adapt(S.tracks[i]):null);
const A_=i=>{const g=gnA(i);if(g)return g;const tr=S.tracks[i];if(tr&&tr.sound&&tr.sound.engine==='bm')return bmA(tr);return tr&&tr.sound&&tr.sound.p&&tr.sound.p.mk?tr.sound.p.mk:null;};
function on(i){const tr=S.tracks[i];if(!tr||tr.kind!=='synth'||!tr.sound)return false;if(gnA(i))return true;if(tr.sound.engine==='bm'){const m=A_(i);return!!(m&&m.arp.on);}if(tr.sound.engine!=='mk')return false;const m=tr.sound.p.mk;return!!(m&&m.arp&&m.arp.on);}
const stepB=m=>(m.bm||m.gn?m.sb:RES[clamp(m.arp.res|0,0,5)]*4);
function voicesOf(m,mask){
const as=t=>clamp(Math.round(t.asg),0,2),a=as(m.t[0]),b=as(m.t[1]),dual=m.mode===1||m.mode===2;
if(!dual)return a===1?(m.vmax||4):1;
const V=m.vmax===8?8:4;let na,nb;if(a===0||b===0){na=a===0?1:a===1?V-1:V/2;nb=b===0?1:b===1?V-1:V/2;}else{na=(V===8?[2,4,6]:[1,2,3])[m.tv|0];nb=V-na;}
if(a!==1)na=1;if(b!==1)nb=1;
return mask===1?na:mask===2?nb:Math.min(na,nb);
}
const keyTim=(m,p)=>(m.mode===2?(p<m.split?1:2):m.mode===1?3:1);
function route(i,pitch){
const m=A_(i),tg=m.arp.tgt|0;if(m.bm)return{arp:true,hold:null};
if(m.mode===1&&tg)return{arp:true,hold:3-tg};
if(m.mode===2&&tg&&keyTim(m,pitch)!==tg)return{arp:false,hold:0};
return{arp:true,hold:null};
}
function st(i){
let s=ST.get(i);
if(!s){s={iv:[],grid:null,next:0,pc:-1,pg:null,gb:null,late:null,kOn:false,hist:[],planT:-Infinity,brk:-Infinity,bpm:S.bpm,res:-1,cur:null};ST.set(i,s);}
return s;
}
function logOf(i){const tr=S.tracks[i],k=tr&&tr.uid?tr.uid:'t'+i;let L=LOG.get(k);if(!L){L=[];LOG.set(k,L);}return L;}
function nomT(s,idx){return s.grid.k==='song'?b2t(idx*s.sb):s.grid.ta+(idx-s.grid.ia)*s.grid.sec;}
function swingT(s,m,idx){
const sw=m.arp.swing|0,sec=s.sb*spb();
if(sw)return md(idx,2)===1?sw/100*.5*sec:0;
const b=s.grid.k==='song'?idx*s.sb:(idx-s.grid.ia)*s.sb;
return swingOffset(b)*spb();
}
const timeOf=(s,m,idx)=>nomT(s,idx)+swingT(s,m,idx);
function gridSong(s,m,tFrom){s.sb=stepB(m);s.res=m.arp.res|0;s.grid={k:'song'};s.next=Math.ceil((t2b(tFrom)-1e-6)/s.sb);s.bpm=S.bpm;}
function gridFree(s,m,tA,ia){s.sb=stepB(m);s.res=m.arp.res|0;s.grid={k:'free',ta:tA,ia,sec:s.sb*spb()};s.next=ia;s.bpm=S.bpm;}
function add(i,x){
const s=st(i),L=s.iv;
if(x.src!=='live')gnFig(i,x,L);
if(x.src==='live'&&s.grid){const now=nowT();for(let k=s.hist.length-1;k>=0;k--){const r=s.hist[k];if(r.t>x.on+1e-6)continue;if(r.t>now+.002&&x.on-r.t<=CHW)x.on=r.t;break;}}let k=L.length;while(k>0&&L[k-1].on>x.on)k--;L.splice(k,0,x);
if(s.grid&&s.grid.k==='song'){const m=A_(i),g=m?lateIdx(s,m,x):null;if(g!=null){if(!(s.late&&s.late.idx===g&&s.late.x.on<=x.on&&s.iv.includes(s.late.x)))s.late={idx:g,x};if(g<s.next||s.hist.some(r=>r.idx>=g))rewind(i,nomT(s,g));}}
if(s.grid&&x.on<=s.planT+1e-6)rewind(i,x.on);
return x;
}
function query(s,t,latch){
let g=null,mem=[],mx=-Infinity;
for(const x of s.iv){
if(x.on>t+E_)break;
if(!g||x.on>=mx-1e-6){g=x;mem=[];mx=-Infinity;}
mem.push(x);if(x.off>mx)mx=x.off;
}
if(!g)return null;
if(mx>t+E_)return{g,mem:latch?mem:mem.filter(x=>x.off>t+E_&&x.on<=t+E_)};
if(latch&&!(s.brk>g.on-E_&&s.brk<=t+E_))return{g,mem,held:true};
return null;
}
function lateIdx(s,m,x){
if(!s.grid||s.grid.k!=='song'||!(x.on>nowT()-.002))return null;
const gr=Math.min(LATE,.4*s.sb*spb()),ref=x.ref!=null?x.ref:x.on;
let g=Math.ceil((t2b(ref-gr)-1e-6)/s.sb),tg=timeOf(s,m,g);
if(tg<ref-gr-1e-6)tg=timeOf(s,m,++g);
if(tg>=x.on-E_||tg>ref+gr+1e-6||timeOf(s,m,g+1)<=x.on+(x.ref!=null?LATEW+.01:E_))return null;
const q=query(s,tg,!!m.arp.latch);if(q&&q.mem.length)return null;
const now=nowT();for(const r of s.hist)if(r.idx>=g&&r.vs.length&&r.t<=now+.002)return null;
return g;
}
function future(s,t){for(const x of s.iv)if(x.on>t+E_)return true;return false;}
function rec(s,r){s.hist.push(r);if(s.hist.length>HIST)s.hist.splice(0,s.hist.length-HIST);s.planT=r.t;}
function engOf(i){const E=AU.synth[i];return E&&!E.dead&&!E.retiring?E:null;}
function keys(i,s,ty,t){
const last=ty===9?'k9':'k10';s.kOn=ty===9;if(s[last]!=null&&Math.abs(s[last]-t)<1e-6)return;s[last]=t;
const E=engOf(i);if(E&&E.keys)E.keys(ty,t);
}
function step(i,s,m,t,idx,silent,tq){
const A=m.arp,latch=!!A.latch,q=query(s,tq!=null?tq:t,latch),r={idx,t,tn:nomT(s,idx),pc:s.pc,pg:s.pg,pk:s.kOn,vs:[],le:[],s:-1};
if(tq!=null)r.late=1;
r.q=q&&q.mem.length?1:0;
if(!r.q){if(s.kOn)keys(i,s,10,t);if(s.tv){if(!s.tv.dead)s.tv.release(t);s.tv=null;}s.pg=null;rec(s,r);return r;}
const ng=q.g!==s.pg;
if(ng)keys(i,s,9,t);
r.gb=s.gb;if(s.grid.k==='song'&&(ng||s.gb==null))s.gb=typeof tBarFloor==='function'?tBarFloor(idx*s.sb,1e-6):Math.floor(idx*s.sb/4+1e-6)*4;
const c=A.ks?(ng?0:s.pc+1):s.grid.k==='song'?idx-Math.round(s.gb/s.sb):idx;
s.pc=c;s.pg=q.g;r.c=c;
const last=clamp(A.last|0,1,8),sp=md(c,last);r.s=sp;
if(!((A.steps>>sp)&1)||silent){rec(s,r);return r;}
const tr=S.tracks[i],dual=m.mode===1||m.mode===2,tg=A.tgt|0,byP=new Map();
for(const x of q.mem){
const p=clamp(x.raw?x.n:outPitch(i,x.key,x.n,tq!=null?Math.max(t,tq):t),0,127);
if(m.mode===2&&tg&&keyTim(m,p)!==tg)continue;
const o=byP.get(p);if(!o||x.vel>o.vel)byP.set(p,{p,vel:x.vel,x});
}
if(m.bm)return bmStep(i,s,m,t,idx,r,q,c,byP);
const N=[...byP.values()].sort((a,b)=>a.p-b.p);if(!N.length){rec(s,r);return r;}
const seed=seedOf(i);
let notes;
if(A.type===5&&m.mode===2){
notes=[];for(const k of[1,2]){const Nk=N.filter(n=>keyTim(m,n.p)===k);notes.push(...arpPattern(5,1,Nk,c,seed,voicesOf(m,k)));}
}else notes=arpPattern(A.type|0,A.range|0,N,c,seed,voicesOf(m,dual?(tg||3):1));
if(m.gn)notes=gnNotes(m,q,c,N,seed);
const sec=s.sb*spb(),g=clamp(A.gate|0,0,m.gn?200:100),tN=timeOf(s,m,idx+1),dur=(g>=100||(r.late&&t+g/100*sec>tN)?Math.max(.003,tN-t):Math.max(.003,g/100*sec))+(g>100?(g-100)/100*sec:0);if(g>100&&typeof arpgCut==='function')arpgCut(s,t,notes);/*ARPG*/
const L=logOf(i);
for(const n of notes){
const mask=m.mode===1?tg:m.mode===2?keyTim(m,n.p-12*(n.o||0)):0;
const v=spawnVoice(i,n.p,n.vel,t,n.x.lk?{src:'arp',mask,clipNote:n.x.n,clipKey:n.x.key||null,lk:n.x.lk}:{src:'arp',mask,clipNote:n.x.n,clipKey:n.x.key||null});
if(!v)continue;
v.release(t+dur);v.arp={x:n.x,o:n.o||0};
v.log=logNote({track:i,src:'arp',clipNote:n.x.n,out:v.out,time:t,dur,vel:n.vel,step:sp+1});if(r.late)v.log.late=1;
r.vs.push(v);
const le={t,note:v.out,vel:n.vel,dur,step:sp+1,c};if(r.late)le.late=1;r.le.push(le);L.push(le);if(L.length>LOGN)L.splice(0,L.length-LOGN);
}
rec(s,r);return r;
}
function bmStep(i,s,m,t,idx,r,q,c,byP){
const ks=[],xs=[];for(const x of q.mem){const e=[...byP.values()].find(o=>o.x===x);if(e&&!ks.includes(e.p)){ks.push(e.p);xs.push(e);}}
const n=ks.length?BMARP.step(m.arp.t,ks,c,seedOf(i)):null;
if(n==null){rec(s,r);return r;}
const L=logOf(i),sec=s.sb*spb(),tN=timeOf(s,m,idx+1),base=xs[xs.length-1],vel=base.vel;
const dur=m.arp.gate>=100?Math.max(.003,tN-t):Math.max(.003,m.arp.gate/100*sec);
let v=null;
if(!m.arp.tr&&s.tv&&!s.tv.dead&&s.tv.start<=t+1e-6&&!(s.tv.relT<Infinity)){v=s.tv;if(v.out!==n)v.retune(n,t);r.rt=v;}
else{
if(s.tv&&!s.tv.dead&&!m.arp.tr)s.tv.release(t);
v=spawnVoice(i,n,vel,t,{src:'arp',mask:1,clipNote:base.x.n,clipKey:base.x.key||null});
if(!v){rec(s,r);return r;}
if(m.arp.tr)v.release(t+dur);else s.tv=v;
v.arp={x:base.x,o:(n-base.p)/12};r.vs.push(v);
v.log=logNote({track:i,src:'arp',clipNote:base.x.n,out:v.out,time:t,dur,vel,step:1});
}
const le={t,note:n,vel,dur,step:1,c};r.le.push(le);L.push(le);if(L.length>LOGN)L.splice(0,L.length-LOGN);
rec(s,r);return r;
}
function gnUnit(B,p,n,o){let u=B.U[B.n];if(!u)u=B.U[B.n]={p:0,vel:0,x:null,o:0};u.p=p;u.vel=n.vel;u.x=n.x;u.o=o;B.n++;return u;}
function gnSrc(a,B,q,N){
if(a.m!=='gespielt'||!q)return N;
const O=B.ord;O.length=0;
for(const x of q.mem)for(let k=0;k<N.length;k++)if(N[k].x===x&&O.indexOf(N[k])<0)O.push(N[k]);
for(let k=0;k<N.length;k++)if(O.indexOf(N[k])<0)O.push(N[k]);
return O;
}
function gnLen(a,n){
const U=Math.max(1,n)*a.o;
return a.m==='aufab'||a.m==='treppe'?(U>2?2*U-2:U):a.m==='oktave'?2*U:a.m==='akkord'?a.o:U;
}
function gnNotes(m,q,c,N,seed){
const a=m.a1,B=m.buf,out=B.out;out.length=0;B.n=0;
if(!N.length)return out;
const cc=a.rep>1?Math.floor(c/a.rep):c,O=a.o,src=gnSrc(a,B,q,N);
if(a.m==='akkord'){const k=md(cc,O);for(const n of src)if(n.p+12*k<=127&&out.length<8)out.push(gnUnit(B,n.p+12*k,n,k));return out;}
for(let o=0;o<O;o++)for(const n of src){
const p=n.p+12*o;
if(a.m==='oktave'){if(p<=127)gnUnit(B,p,n,o);if(p+12<=127)gnUnit(B,p+12,n,o+1);}
else if(p<=127)gnUnit(B,p,n,o);
}
const L=B.n;if(!L)return out;
let j;
if(a.m==='ab')j=L-1-md(cc,L);
else if(a.m==='aufab'){const P=L>2?2*L-2:L,k=md(cc,P);j=k<L?k:2*L-2-k;}
else if(a.m==='treppe'){if(L<2)j=0;else{const k=md(cc,2*L-2);j=k<2?k:((k-2)>>1)+((k-2)&1?2:0);}}
else if(a.m==='zufall')j=mix(seed,cc)%L;
else j=md(cc,L);
out.push(B.U[j]);return out;
}
function gnFig(i,x,L){
const m=A_(i);if(!m||!m.gn)return;
for(const y of L)if(y.ext0!=null&&y.on<x.on-.002&&y.off>x.on+E_)y.off=Math.max(y.ext0,x.on);
if(!m.a1.fig)return;
let nx=Infinity,n=1;for(const y of L){if(Math.abs(y.on-x.on)<=.002)n++;else if(y.on>x.on&&y.on<nx)nx=y.on;}
const fs=gnLen(m.a1,n)*m.a1.rep*m.sb*spb();
const ext=y=>{const e0=y.ext0!=null?y.ext0:y.off;if(e0-y.on>=fs-E_){if(y.ext0!=null){y.off=Math.min(y.off,Math.max(e0,nx));}return;}const e=Math.min(y.on+fs,Math.max(e0,nx));if(e>e0+E_){y.ext0=e0;y.off=e;}};
ext(x);for(const y of L)if(y.src!=='live'&&Math.abs(y.on-x.on)<=.002)ext(y);
}
function plan(i,now,h){
const s=ST.get(i);if(!s)return;
const m=A_(i);
if(!on(i)||S.tracks[i].mute){end(i,true);return;}
if(R.playing&&(!s.grid||s.grid.k!=='song')){rewind(i,now);const r0=s.hist[s.hist.length-1];gridSong(s,m,Math.max(now+.001,r0&&s.sb?r0.t+.5*s.sb*spb():now));s.hist=[];s.gb=null;s.late=null;
for(const x of s.iv){if(x.on<=now)continue;const g=lateIdx(s,m,x);if(g!=null&&g<=s.next){s.late={idx:g,x};s.next=g;}break;}}
else if(!R.playing&&(!s.grid||s.grid.k!=='free')){const t0=s.iv.length?Math.max(now+LIVE_LEAD*.5,s.iv[0].on):now+LIVE_LEAD;gridFree(s,m,t0,0);s.hist=[];s.pc=-1;s.pg=null;}
if(m.gn&&R.playing&&s.grid.k==='song'&&!s.hist.length&&!s.late)for(const x of s.iv){if(x.on<=now)continue;const g=lateIdx(s,m,x);if(g!=null){s.late={idx:g,x};if(g<s.next)s.next=g;}break;}
if((m.arp.res|0)!==s.res||S.bpm!==s.bpm){
const last=s.hist.filter(r=>r.t<=now).pop();
rewind(i,now+.001);s.late=null;
if(s.grid.k==='song'){const b=s.sb,nb=stepB(m);s.sb=nb;if((m.arp.res|0)!==s.res)s.next=Math.ceil(((last?last.idx*b:t2b(now))+1e-6)/nb-1e-9);s.res=m.arp.res|0;s.bpm=S.bpm;}
else{const ta=last?last.tn:s.grid.ta,ia=last?last.idx:s.grid.ia;gridFree(s,m,ta,ia);s.next=last?last.idx+1:ia;}
}
for(let g=0;g<96;g++){
const idx=s.next,t=timeOf(s,m,idx);
if(t>=now+h)break;
s.next=idx+1;
let lx=null,tl=0,tn=0;
if(s.late&&s.late.idx===idx&&s.late.x.on>t+E_){tl=s.late.x.on;tn=timeOf(s,m,idx+1);for(const x of s.iv)if(x.on>tl&&x.on<=tl+CHW&&x.on<tn-E_)tl=x.on;if(tl>=now-.02)lx=s.late.x;}
if(lx){const q=query(s,t,!!m.arp.latch);if(!(q&&q.mem.length)){
if(lx.ref!=null&&t>=now+.003){for(const x of s.iv)if(x.on>t&&x.on<=tl)x.on=t;step(i,s,m,t,idx,false);}
else step(i,s,m,Math.max(lx.ref!=null?Math.max(tl,Math.min(tl+LATEW,tn-.01)):tl,now),idx,false,tl);
continue;}}
if(s.late&&idx>s.late.idx+4)s.late=null;
if(t<now-.02){step(i,s,m,t,idx,true);continue;}
const r=step(i,s,m,Math.max(t,now),idx,false);
if(!r.q&&!future(s,t)){if(s.kOn)keys(i,s,10,t);ST.delete(i);return;}
}
}
function rewind(i,t){
{const s0=ST.get(i);if(s0&&typeof nst1Cancel==='function'&&s0.hist.some(r=>r.t>=t-1e-6&&r.vs.length))nst1Cancel(i,t);}
const s=ST.get(i);if(!s)return;
const H=s.hist;let k=H.length;while(k>0&&H[k-1].t>=t-1e-6)k--;
if(k<H.length){
const r=H[k];
const gone=new Set();
for(let j=k;j<H.length;j++){for(const v of H[j].vs)if(!v.dead){v.cancel();if(s.tv===v)s.tv=null;}for(const e of H[j].le)gone.add(e);}
if(gone.size){const L=logOf(i);for(let j=L.length-1;j>=0&&gone.size;j--)if(gone.delete(L[j]))L.splice(j,1);}
s.next=r.idx;s.pc=r.pc;s.pg=r.pg;if('gb'in r)s.gb=r.gb;s.kOn=r.pk;H.length=k;s.planT=k?H[k-1].t:-Infinity;
}
if(s.grid){const m=A_(i);if(m){const ix=s.grid.k==='song'?Math.ceil((t2b(t)-1e-6)/s.sb):s.grid.ia+Math.ceil((t-s.grid.ta)/s.grid.sec-1e-6);if(ix<s.next&&ix>(H.length?H[H.length-1].idx:-Infinity))s.next=ix;}}
}
function end(i,keepLive){
const s=ST.get(i);if(!s)return;
const now=nowT();
for(const r of s.hist)for(const v of r.vs)if(!v.dead){if(v.start>now+.002)v.cancel();else v.release(now);}
if(s.tv&&!s.tv.dead)s.tv.release(now);
if(s.kOn)keys(i,s,10,now);
if(!on(i)&&typeof arp2Resume==='function')try{arp2Resume(i,s.iv,now,keepLive===true,p=>{try{return route(i,p).hold==null;}catch(e){return true;}});}catch(e){logErr(e);}
ST.delete(i);
void keepLive;
}
function endAll(){for(const i of[...ST.keys()])end(i);}
function live(i,id,n,vel,t){
const r=route(i,n),s0=ST.get(i),fresh=!s0;
if(!r.arp)return r.hold;
const x=add(i,{src:'live',id,n,raw:true,key:null,vel,on:t,off:Infinity,ref:t-LIVE_LEAD-(AU.outLat||0)});
void x;void fresh;plan(i,nowT(),LOOKAHEAD);
return r.hold;
}
function liveUp(i,id,t){const s=ST.get(i);if(!s)return;for(const x of s.iv)if(x.src==='live'&&x.id===id&&x.off===Infinity){x.off=Math.max(t,x.on+.001);if(x.off<s.planT){rewind(i,x.off);plan(i,nowT(),LOOKAHEAD);}}}
function clip(i,out,n,key,vel,t,dur,src,lk){
const r=route(i,out);
if(r.arp)add(i,lk?{src:src||'clip',n,raw:src==='melody',key:key||null,vel,on:t,off:t+dur,lk}:{src:src||'clip',n,raw:src==='melody',key:key||null,vel,on:t,off:t+dur});
return r.hold;
}
function cut(i,t){const s=ST.get(i);if(!s)return;let ch=false;for(const x of s.iv)if(x.src!=='live'&&x.off>t){x.off=Math.max(x.on,t);ch=true;}s.brk=Math.max(s.brk,t);void ch;rewind(i,t);}
function cancelFrom(i,t){const s=ST.get(i);if(!s)return;const n0=s.iv.length;s.iv=s.iv.filter(x=>x.src==='live'||x.on<t-1e-6);if(s.iv.length!==n0)rewind(i,t);}
function carrier(eff,noRetune){
for(const i of[...ST.keys()]){
rewind(i,eff);plan(i,nowT(),LOOKAHEAD);
if(noRetune||!ST.has(i))continue;
const tr=S.tracks[i];if(!tr||tr.onChange==='hold')continue;
for(const v of VOICES)if(!v.dead&&v.track===i&&v.src==='arp'&&v.arp&&v.start<eff&&v.end>eff){
const x=v.arp.x,p=clamp((x.raw?x.n:outPitch(i,x.key,x.n,eff))+12*v.arp.o,0,127);if(p!==v.out)v.retune(p,eff);
}
}
}
function tick(now,h){
if(!ST.size)return;
const hz=typeof h==='number'&&h>0?h:LOOKAHEAD;
for(const i of[...ST.keys()]){
const s=ST.get(i);
if(s.iv.length>8){const q=query(s,now,true),keep=q?q.g.on:-Infinity;s.iv=s.iv.filter(x=>x.on>=keep-E_||x.off>now-.5);}
plan(i,now,hz);
}
}
function cur(i,t){const s=ST.get(i);if(!s)return null;let r=null;for(const x of s.hist){if(x.t<=t+1e-4)r=x;else break;}return r&&r.s>=0?{s:r.s,t:r.t,notes:r.vs.length}:null;}
function arpLog(i){const tr=S.tracks[i],k=tr&&tr.uid?tr.uid:'t'+i;return deep(LOG.get(k)||[]);}
function clearLog(i){if(i==null)LOG.clear();else{const tr=S.tracks[i];LOG.delete(tr&&tr.uid?tr.uid:'t'+i);}}
const info=i=>{const s=ST.get(i);return s?{grid:s.grid&&s.grid.k,next:s.next,held:s.iv.length,pc:s.pc,kOn:s.kOn}:null;};
const seedOf=i=>{const tr=S.tracks[i];return mix(fnv(String(S.id||'')+'|'+(tr&&tr.uid||i)),7);};
if(typeof window!=='undefined')window.ARP1K={gnNotes,gnLen,ST,A_,seedOf};
return{RES,TYP,arpPattern,seedOf,on,live,liveUp,clip,cut,cancelFrom,carrier,rewind,tick,plan,end,endAll,cur,arpLog,clearLog,info,busy:()=>ST.size>0,route};
})();
const BMARP=(function(){
'use strict';
const T=['off','1oct','dbl','2oct','alt','3oct','pong','pon2','pon3','rnd','rnd2','rnd3','min','maj','sus2','sus4','7th','min2','maj2','su22','su42','7th2','1o','2o','3o','5th','5th2','trp','trp2'];
const FIX={min:[0,3,7],maj:[0,4,7],sus2:[0,2,7],sus4:[0,5,7],'7th':[0,4,7,10],'1o':[0],'2o':[0,12],'3o':[0,12,24],'5th':[0,7],'5th2':[0,7,12,19]};
for(const k of['min','maj','sus2','sus4','7th'])FIX[k==='sus2'?'su22':k==='sus4'?'su42':k+'2']=FIX[k].concat(FIX[k].map(x=>x+12));
const md=(a,n)=>((a%n)+n)%n;
const mix=(h,c)=>{let x=(h^Math.imul(c|0,0x9e3779b1))>>>0;x^=x>>>16;x=Math.imul(x,0x85ebca6b)>>>0;x^=x>>>13;x=Math.imul(x,0xc2b2ae35)>>>0;x^=x>>>16;return x>>>0;};
const oct=(keys,n)=>{const U=[];for(let o=0;o<n;o++)for(const k of keys)U.push(k+12*o);return U;};
const pong=U=>(U.length<2?U:U.concat(U.slice(1,-1).reverse()));
const treppe=U=>{const T=U.slice(0,2);for(let j=0;j+2<U.length;j++)T.push(U[j],U[j+2]);return T;};
function seq(t,keys){
if(!keys.length)return[];
switch(t){
case'1oct':return keys.slice();
case'dbl':{const o=[];for(const k of keys)o.push(k,k);return o;}
case'2oct':return oct(keys,2);
case'3oct':return oct(keys,3);
case'alt':{const o=[];for(const k of keys)o.push(k,k+12);return o;}
case'pong':return pong(keys);
case'pon2':return pong(oct(keys,2));
case'pon3':return pong(oct(keys,3));
case'trp':return treppe(keys);
case'trp2':return treppe(oct(keys,2));
default:{const f=FIX[t];if(f){const last=keys[keys.length-1];return f.map(x=>last+x);}return[];}
}
}
function step(t,keys,c,seed){
if(!keys.length||t==='off')return null;
if(t==='rnd'||t==='rnd2'||t==='rnd3'){const U=oct(keys,t==='rnd'?1:t==='rnd2'?2:3);const x=U[mix(seed>>>0,c)%U.length];return x<=127?x:null;}
const s=seq(t,keys);if(!s.length)return null;const n=s[md(c,s.length)];return n<=127?n:null;
}
const DIV=[[.25,'1/4',1],[.5,'1/8',.5],[.75,'1/8T',1/3],[1,'1/16',.25],[1.5,'1/16T',1/6],[2,'1/32',.125]];
function div(spd,bpm,running){
spd=Math.max(20,Math.min(400,+spd||120));
if(!running)return{sec:60/spd/4,name:'frei',beats:spd?bpm/spd/4:0};
const r=spd/bpm;let best=DIV[0],bd=Infinity;for(const d of DIV){const x=Math.abs(Math.log(r/d[0]));if(x<bd-1e-12){bd=x;best=d;}}
return{sec:best[2]*60/bpm,name:best[1],beats:best[2]};
}
return{T,FIX,seq,step,div,stop:i=>{if(typeof ARPC!=='undefined')ARPC.end(i);}};
})();
if(typeof window!=='undefined')window.BMARP=BMARP;
