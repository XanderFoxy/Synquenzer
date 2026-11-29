















(function(G){
'use strict';
const DX_ALGS=['13|12 34 45 56|66','13|12 34 45 56|22','14|12 23 45 56|66','14|12 23 45 56|64','135|12 34 56|66','135|12 34 56|65',
'13|12 34 35 56|66','13|12 34 35 56|44','13|12 34 35 56|22','14|12 23 45 46|33','14|12 23 45 46|66','13|12 34 35 36|22',
'13|12 34 35 36|66','13|12 34 45 46|66','13|12 34 45 46|22','1|12 13 15 34 56|66','1|12 13 15 34 56|22','1|12 13 14 45 56|33',
'145|12 23 46 56|66','124|13 23 45 46|33','1245|13 23 46 56|33','1345|12 36 46 56|66','1245|23 46 56|66','12345|36 46 56|66',
'12345|46 56|66','124|23 45 46|66','124|23 45 46|33','136|12 34 45|55','1235|34 56|66','1236|34 45|55','12345|56|66','123456||66'];

const ALGS=DX_ALGS.map(s=>{
const[c,m,f]=s.split('|'),car=[0,0,0,0,0,0],edges=[];
for(const ch of c)car[+ch-1]=1;
for(const p of m.split(' ').filter(Boolean))edges.push([+p[1]-1,+p[0]-1]);
return{car,edges,fbDst:+f[0]-1,fbSrc:+f[1]-1};
});
const WAVES=['Sinus','Säge','Säge weich','Dreieck','Rechteck','Halbsinus','Puls 25 %','Oberton 2','Oberton 3','Sinus weich','Sinus weich 2','Rauschen'];
const PR=['dx','ton','q5',1,2,4,8],PHM=['fix','rnd','free'];
const num=(x,d)=>(typeof x==='number'&&isFinite(x)?x:typeof x==='string'&&x.trim()!==''&&isFinite(+x)?+x:d);
const clamp=(x,a,b)=>(x<a?a:x>b?b:x);
const int=(x,a,b,d)=>Math.round(clamp(num(x,d),a,b));
const r1=x=>Math.round(x*10)/10;
const AMP0=()=>({f:'dx',r:[99,99,99,80],l:[99,99,99,0]});
function normEnv(e,def){
if(e&&e.f==='pt'&&Array.isArray(e.y)&&Array.isArray(e.t)){
const k=clamp(e.y.length-1,1,5),y=[],t=[];
for(let i=0;i<=k;i++)y.push(int(e.y[i],0,99,0));
for(let i=0;i<k;i++)t.push(Math.round(clamp(num(e.t[i],10),.5,20000)*10)/10);
const ix=x=>{const i=Math.round(num(x,-1));return i>=0&&i<=k?i:-1;};
const o={f:'pt',y,t,sus:ix(e.sus),la:ix(e.la),lb:ix(e.lb),skip:0,crv:e.crv==='lin'?'lin':'exp',run:e.run==='free'?'free':'retrig'};
if(o.sus>=0&&e.skip)o.skip=1;
if(o.la>=0&&o.lb>=0&&o.la>=o.lb){o.la=-1;o.lb=-1;}


if(Array.isArray(e.dxr)&&e.dxr.length===k&&e.dxr.some(r=>r>=0))o.dxr=e.dxr.map(r=>int(r,-1,99,-1));
return o;
}
if(e&&typeof e==='object'&&Array.isArray(e.r)&&Array.isArray(e.l)){
const d=def||AMP0();
return{f:'dx',r:[0,1,2,3].map(i=>int(e.r[i],0,99,d.r[i])),l:[0,1,2,3].map(i=>int(e.l[i],0,99,d.l[i]))};
}
return def?JSON.parse(JSON.stringify(def)):null;
}
function normOp(o,k){
o=o&&typeof o==='object'?o:{};
const ks=o.ks&&typeof o.ks==='object'?o.ks:{};
const pr=PR.includes(o.pr)?o.pr:PR.includes(+o.pr)?+o.pr:'dx';
return{on:o.on===0||o.on===false?0:1,c:int(o.c,0,5,k),r:int(o.r,0,5,0),
wave:int(o.wave,0,47,0),ph:int(o.ph,0,127,0),phm:PHM.includes(o.phm)?o.phm:'fix',
ol:int(o.ol,0,99,0),fixed:o.fixed?1:0,coarse:int(o.coarse,0,31,1),fine:int(o.fine,0,99,0),det:int(o.det,-7,7,0),
fbSrc:int(o.fbSrc,0,6,0),fbAmt:r1(clamp(num(o.fbAmt,0),0,7)),vs:int(o.vs,-7,7,0),
lfoAm:int(o.lfoAm,0,127,0),lfoFm:int(o.lfoFm,0,127,0),rs:int(o.rs,0,7,0),
ks:{bp:int(ks.bp,0,99,39),ld:int(ks.ld,0,99,0),rd:int(ks.rd,0,99,0),lc:int(ks.lc,0,3,0),rc:int(ks.rc,0,3,0)},
amp:normEnv(o.amp,AMP0()),pit:o.pit?normEnv(o.pit,null):null,pr};
}
const cell=o=>o.c+','+o.r;
const sortEdges=E=>E.sort((a,b)=>a.from-b.from||a.to-b.to);

function upper(E,x){const s=new Set(),st=[x];while(st.length){const y=st.pop();for(const e of E)if(e.to-1===y&&!s.has(e.from-1)){s.add(e.from-1);st.push(e.from-1);}}return s;}
function norm(x,log){
if(!x||typeof x!=='object'||!Array.isArray(x.ops))return null;
const say=m=>{if(log!==false)try{console.log('fmx repariert: '+m);}catch(e){}};
const ops=[0,1,2,3,4,5].map(k=>normOp(x.ops[k],k));
if(x.ops.length!==6)say('Operatoren '+x.ops.length+' → 6');

let E=[];
for(const e of Array.isArray(x.edges)?x.edges:[]){
const a=Math.round(num(e&&e.from,0)),b=Math.round(num(e&&e.to,0));
if(!(a>=1&&a<=6&&b>=1&&b<=6)||a===b){say('Kante '+a+'→'+b+' entfernt (unbekannt)');continue;}
if(E.some(f=>f.from===a&&f.to===b))continue;
E.push({from:a,to:b});
}

const used=new Map();
for(let k=0;k<6;k++){
const o=ops[k];if(!used.has(cell(o))){used.set(cell(o),k);continue;}
let c=-1;for(let d=1;d<6&&c<0;d++){const cc=(o.c+d)%6;if(!used.has(cc+','+o.r))c=cc;}
if(c<0){for(let r=0;r<6&&c<0;r++)for(let cc=0;cc<6&&c<0;cc++)if(!used.has(cc+','+r)){c=cc;o.r=r;}}
say('OP '+(k+1)+' Zelle doppelt → ('+c+', '+o.r+')');o.c=c;used.set(cell(o),k);
}

E=E.filter(e=>{const ok=ops[e.from-1].r>ops[e.to-1].r;if(!ok)say('Kante '+e.from+'→'+e.to+' entfernt (zeigt nicht nach unten)');return ok;});

E=E.filter(e=>{const ok=ops[e.from-1].r>0;if(!ok)say('Kante '+e.from+'→'+e.to+' entfernt (Ausgang mit Ziel)');return ok;});


for(let k=0;k<6;k++){
const o=ops[k];if(o.r===0||E.some(e=>e.from===k+1))continue;
const up=upper(E,k);let z=-1;
for(let r=o.r-1;r>=0&&z<0;r--){const j=ops.findIndex((p,i)=>i!==k&&p.c===o.c&&p.r===r);if(j>=0&&!up.has(j))z=j;}
if(z>=0&&!ops.some((p,i)=>i!==k&&p.c===o.c&&p.r===ops[z].r+1)){o.r=ops[z].r+1;E.push({from:k+1,to:z+1});say('OP '+(k+1)+' ohne Ziel fällt auf OP '+(z+1));}
else{
let best=-1;for(let d=0;d<6&&best<0;d++)for(const c of[o.c+d,o.c-d])if(best<0&&c>=0&&c<6&&!ops.some((p,i)=>i!==k&&p.c===c&&p.r===0))best=c;
o.c=best;o.r=0;say('OP '+(k+1)+' ohne Ziel fällt zum Ausgang');
}
if(o.r===0)E=E.filter(e=>e.from!==k+1);
}
const out={v:2,n:6,trans:int(x.trans,-24,24,0),ops,edges:sortEdges(E)};

if(x.pmd!=null&&isFinite(+x.pmd)&&int(x.pmd,0,99,99)<99)out.pmd=int(x.pmd,0,99,99);
if(x.amd!=null&&isFinite(+x.amd))out.amd=int(x.amd,0,99,99);
if(x.uw&&typeof x.uw==='object')out.uw=x.uw;
return out;
}
function check(x){
const R=[];
if(!x||typeof x!=='object'||!Array.isArray(x.ops))return['kein FM-Graph'];
if(x.ops.length!==6)R.push(x.ops.length>6?'höchstens 6 Operatoren ('+x.ops.length+'.)':'genau 6 Operatoren');
const ops=x.ops.slice(0,6),seen=new Map();
ops.forEach((o,k)=>{const c=Math.round(num(o&&o.c,-1)),r=Math.round(num(o&&o.r,-1));
if(!(c>=0&&c<6&&r>=0&&r<6))R.push('OP '+(k+1)+': Zelle außerhalb des Rasters');
else if(seen.has(c+','+r))R.push('I1: OP '+(seen.get(c+','+r)+1)+' und OP '+(k+1)+' in derselben Zelle');else seen.set(c+','+r,k);});
const E=Array.isArray(x.edges)?x.edges:[],row=k=>Math.round(num(ops[k]&&ops[k].r,0)),has=new Set();
for(const e of E){
const a=Math.round(num(e&&e.from,0)),b=Math.round(num(e&&e.to,0));
if(!(a>=1&&a<=ops.length&&b>=1&&b<=ops.length)||a===b){R.push('Kante '+a+'→'+b+': unbekannter Operator');continue;}
if(row(a-1)<=row(b-1))R.push('I2: Kante '+a+'→'+b+' zeigt nicht nach unten');
if(row(a-1)===0)R.push('I4: Ausgang OP '+a+' hat ein Ziel');
has.add(a);
}
ops.forEach((o,k)=>{if(row(k)>0&&!has.has(k+1))R.push('I3: OP '+(k+1)+' (Reihe '+row(k)+') hat kein Ziel');});
ops.forEach((o,k)=>{const s=Math.round(num(o&&o.fbSrc,0));if(s<0||s>6)R.push('OP '+(k+1)+': Feedback-Quelle '+s);});
return R;
}

function dxLayout(alg){
const A=ALGS[clamp(Math.round(num(alg,1)),1,32)-1],pos={},tg=[[],[],[],[],[],[]],lev=[0,0,0,0,0,0];
for(const[f,t]of A.edges)tg[f].push(t);
const busy=new Set();let c0=0;
for(let k=0;k<6;k++)if(A.car[k]){pos[k+1]=[c0,0];busy.add(c0+',0');c0++;}
const L=k=>(A.car[k]?0:1+Math.max(...tg[k].map(L)));
for(let k=0;k<6;k++)lev[k]=L(k);
const mods=[0,1,2,3,4,5].filter(k=>!A.car[k]).sort((a,b)=>lev[a]-lev[b]||a-b);
for(const k of mods){
const cols=tg[k].map(t=>pos[t+1][0]).sort((a,b)=>a-b),want=cols[(cols.length-1)>>1];
const row=1+Math.max(...tg[k].map(t=>pos[t+1][1]));
let c=want;
if(busy.has(c+','+row)){c=-1;for(let d=1;d<6&&c<0;d++)for(const x of[want+d,want-d])if(c<0&&x>=0&&x<6&&!busy.has(x+','+row))c=x;}
pos[k+1]=[c,row];busy.add(c+','+row);
}
return{pos,edges:A.edges.map(([f,t])=>[f+1,t+1])};
}
function fromFm6(fm6){
const f=fm6&&typeof fm6==='object'?fm6:{},alg=clamp(Math.round(num(f.alg,1)),1,32),A=ALGS[alg-1],Lt=dxLayout(alg);
const ams=Array.isArray(f.ams)?f.ams:[],pms=int(f.pms,0,7,0),peg=f.peg&&Array.isArray(f.peg.l)&&!f.peg.l.every(x=>x===50)?f.peg:null;
const ops=[0,1,2,3,4,5].map(k=>{
const o=(Array.isArray(f.ops)&&f.ops[k])||{ol:0},[c,r]=Lt.pos[k+1];
return normOp({on:o.on===0?0:1,c,r,wave:0,ph:0,phm:f.osync===0?'free':'fix',ol:o.ol,fixed:o.fixed,coarse:o.coarse,fine:o.fine,det:o.det,
fbSrc:0,fbAmt:0,vs:o.vs,lfoAm:Math.round(127*int(ams[k],0,3,0)/3),lfoFm:Math.round(127*pms/7),rs:o.rs,ks:o.ks,
amp:{f:'dx',r:o.r||[99,99,99,99],l:o.l||[99,99,99,0]},pit:peg&&!o.fixed?{f:'dx',r:peg.r.slice(),l:peg.l.slice()}:null,pr:'dx'},k);
});
ops[A.fbDst].fbSrc=A.fbSrc+1;ops[A.fbDst].fbAmt=int(f.fb,0,7,0);
const out={v:2,n:6,trans:int(f.trans,-24,24,0),ops,edges:sortEdges(A.edges.map(([a,b])=>({from:a+1,to:b+1})))};
if(pms&&f.pmd!=null&&isFinite(+f.pmd)&&int(f.pmd,0,99,99)<99)out.pmd=int(f.pmd,0,99,99);
if(ams.some(a=>a>0)&&f.amd!=null&&isFinite(+f.amd)&&int(f.amd,0,99,99)<99)out.amd=int(f.amd,0,99,99);
return out;
}

const PERMS=(()=>{const out=[],p=[0,1,2,3,4,5],rec=(a,i)=>{if(i===6){out.push(a.slice());return;}for(let j=i;j<6;j++){[a[i],a[j]]=[a[j],a[i]];rec(a,i+1);[a[i],a[j]]=[a[j],a[i]];}};rec(p,0);
return out.sort((a,b)=>a.join('')<b.join('')?-1:1);})();
const ALG_KEY=ALGS.map(A=>A.edges.map(([f,t])=>f*6+t).sort((a,b)=>a-b).join(','));
const edgeKey=(E,perm)=>E.map(e=>perm[e.from-1]*6+perm[e.to-1]).sort((a,b)=>a-b).join(',');

const fbPaths=X=>X.ops.map((o,k)=>[k,(o.fbSrc|0)-1]).filter(p=>p[1]>=0);

const MEMO=new Map(),memo=(k,f)=>{if(MEMO.has(k))return MEMO.get(k);const v=f();if(MEMO.size>200)MEMO.clear();MEMO.set(k,v);return v;};
function dxMatch(X){
if(!X||!Array.isArray(X.ops)||X.ops.length!==6)return{match:null,perm:null};
const fb=fbPaths(X),E=Array.isArray(X.edges)?X.edges:[];
const r=memo('m'+JSON.stringify(E)+'|'+JSON.stringify(fb),()=>dxMatch0(fb,E));
return{match:r.match,perm:r.perm?r.perm.slice():null};
}
function dxMatch0(fb,E){
const tryPerm=perm=>{
const key=edgeKey(E,perm);let best=null;
for(let a=0;a<32;a++){
if(ALG_KEY[a]!==key)continue;
const A=ALGS[a];
if(fb.length===1&&perm[fb[0][0]]===A.fbDst&&perm[fb[0][1]]===A.fbSrc)return a+1;
if(!fb.length&&best==null)best=a+1;
}
return best;
};
const id=[0,1,2,3,4,5],m0=tryPerm(id);
if(m0)return{match:m0,perm:id};
for(const p of PERMS){const m=tryPerm(p);if(m)return{match:m,perm:p};}
return{match:null,perm:null};
}
function dx(X){
const R=[];
if(!X||!Array.isArray(X.ops))return{match:null,perm:null,reasons:['kein FM-Graph']};
const m=dxMatch(X),fb=fbPaths(X);

if(!m.match){if(!(fb.length>1&&edgeMatch(X)))R.push('Verbindungen: kein DX-Algorithmus');}
else if(m.perm.some((p,i)=>p!==i))R.push('Nummern anders (wie DX '+m.match+')');
if(fb.length>1)R.push('Feedback an '+fb.map(p=>'OP '+(p[0]+1)).join(' und '));
else if(fb.length===1&&m.match){const A=ALGS[m.match-1];
if(m.perm[fb[0][0]]!==A.fbDst||m.perm[fb[0][1]]!==A.fbSrc)R.push('Feedback OP '+(fb[0][0]+1)+' ← '+(fb[0][1]+1)+' passt nicht zu DX '+m.match);}
const amt=fb.length===1?X.ops[fb[0][0]].fbAmt:0;if(amt!==Math.round(amt))R.push('Feedback-Stärke '+String(amt).replace('.',',')+' (DX: ganze Zahl)');
const ratio=X.ops.map((o,k)=>k).filter(k=>!X.ops[k].fixed),pits=ratio.map(k=>JSON.stringify(X.ops[k].pit||null));
X.ops.forEach((o,k)=>{
if(o.wave)R.push('OP '+(k+1)+': Welle '+(WAVES[o.wave]||'eigene '+o.wave));
if(!o.amp||o.amp.f!=='dx')R.push('OP '+(k+1)+': Hüllkurve frei');
if(o.pit&&(o.pit.f!=='dx'||o.pr!=='dx'))R.push('OP '+(k+1)+': Tonhöhen-Hüllkurve frei');
if(o.fixed&&o.pit)R.push('OP '+(k+1)+': feste Frequenz mit Tonhöhen-Hüllkurve');
if(o.ph)R.push('OP '+(k+1)+': Phase '+o.ph);
if(o.vs<0)R.push('OP '+(k+1)+': Anschlag '+o.vs);
if(![0,42,85,127].includes(o.lfoAm))R.push('OP '+(k+1)+': LFO-Pegel '+o.lfoAm);
});
if(new Set(pits).size>1)R.push('Tonhöhen-Hüllkurven verschieden');
const phm=new Set(X.ops.map(o=>o.phm));if(phm.size>1||phm.has('rnd'))R.push('Phase-Modus '+[...phm].join(' / '));
if(new Set(X.ops.map(o=>o.lfoFm)).size>1)R.push('LFO-Tonhöhe je Operator verschieden');
else if(Math.round(127*Math.round(X.ops[0].lfoFm*7/127)/7)!==X.ops[0].lfoFm)R.push('LFO-Tonhöhe '+X.ops[0].lfoFm+' (DX: 0, 18, 36, 54, 73, 91, 109, 127)');
return{match:m.match,perm:m.perm,reasons:R};
}
function opFm6(o){
const x={on:o.on,fixed:o.fixed,coarse:o.coarse,fine:o.fine,det:o.det,ol:o.ol,r:(o.amp.f==='dx'?o.amp.r:[99,99,99,80]).slice(),l:(o.amp.f==='dx'?o.amp.l:[99,99,99,0]).slice(),
vs:clamp(o.vs,0,7),rs:o.rs};
if(o.ks&&(o.ks.ld||o.ks.rd))x.ks=Object.assign({},o.ks);
return x;
}
function fm6Extras(X,f,perm){
const inv=[0,1,2,3,4,5];if(perm)perm.forEach((p,i)=>{inv[p]=i;});
const ams=inv.map(i=>Math.round(X.ops[i].lfoAm*3/127));if(ams.some(a=>a>0)){f.ams=ams;if(X.amd!=null)f.amd=X.amd;}
const pms=Math.round(Math.max(...X.ops.map(o=>o.lfoFm))*7/127);if(pms>0){f.pms=pms;if(X.pmd!=null)f.pmd=X.pmd;}
if(X.ops.every(o=>o.phm==='free'))f.osync=0;
const pr=X.ops.find(o=>!o.fixed&&o.pit&&o.pit.f==='dx');if(pr)f.peg={r:pr.pit.r.slice(),l:pr.pit.l.slice()};
return f;
}
function toFm6(X){
const d=dx(X);if(d.reasons.length||!d.match)return null;
const fb=fbPaths(X);
return fm6Extras(X,{alg:d.match,fb:fb.length?Math.round(X.ops[fb[0][0]].fbAmt):0,trans:X.trans,ops:X.ops.map(opFm6)},null);
}

function approxFm6(X){
const E=Array.isArray(X.edges)?X.edges:[];
const best=memo('a'+JSON.stringify(E),()=>approx0(E));
return approxOut(X,best);
}
function approx0(E){
let best=null;
for(const p of PERMS){
const mine=new Set(E.map(e=>p[e.from-1]*6+p[e.to-1]));
for(let a=0;a<32;a++){
const theirs=ALGS[a].edges.map(([f,t])=>f*6+t);let d=0;
for(const x of theirs)if(!mine.has(x))d++;
d+=mine.size-(theirs.length-d);
if(!best||d<best.d)best={d,a,p};
}
if(best&&best.d===0)break;
}
return best;
}
function approxOut(X,best){
const inv=[0,0,0,0,0,0];best.p.forEach((q,i)=>{inv[q]=i;});
const fbAll=fbPaths(X),fbv=fbAll.length?Math.round(Math.max(...fbAll.map(q=>X.ops[q[0]].fbAmt))):0;
const f={alg:best.a+1,fb:clamp(fbv,0,7),trans:X.trans,ops:inv.map(i=>opFm6(X.ops[i])),approx:true};
if(best.p.some((q,i)=>q!==i))f.perm=best.p.slice();
return fm6Extras(X,f,best.p);
}



const cp=o=>JSON.parse(JSON.stringify(o));
const ORD=c=>{const o=[c];for(let d=1;d<6;d++)o.push(c+d,c-d);return o.filter(x=>x>=0&&x<6);};
const at=(X,c,r,skip)=>X.ops.findIndex((o,k)=>!(skip&&skip.has(k))&&o.c===c&&o.r===r);


function place(X,k,wish,E){
const tree=upper(E,k),mov=new Set([k,...tree]),busy=new Set();
X.ops.forEach((o,j)=>{if(!mov.has(j))busy.add(o.c+','+o.r);});
const pos=X.ops.map(o=>[o.c,o.r]);
const put=(j,c,r)=>{
if(r>5||r<0)return false;
for(const cc of ORD(clamp(c,0,5)))if(!busy.has(cc+','+r)){pos[j]=[cc,r];busy.add(cc+','+r);return true;}
return false;
};
if(!put(k,wish[0],wish[1]))return{err:'room'};
const dc=pos[k][0]-X.ops[k].c,dr=pos[k][1]-X.ops[k].r;
const order=[...tree].sort((a,b)=>X.ops[a].r-X.ops[b].r||X.ops[a].c-X.ops[b].c||a-b);
for(const j of order)if(!put(j,X.ops[j].c+dc,X.ops[j].r+dr))return{err:'room'};
return{pos,mov};
}

const badEdge=(pos,E)=>E.find(e=>pos[e.from-1][1]<=pos[e.to-1][1]);
const sameX=(A,B)=>JSON.stringify(A)===JSON.stringify(B);
function moveTo(X,k,wish,E,extra,lcd,kind){
const P=place(X,k,wish,E);
if(P.err)return{x:null,ok:false,lcd:kind==='fall'?'kein Platz in Spalte '+(wish[0]+1):'kein Platz über '+extra.to,kind:'reject'};
const E2=E.filter(e=>e.from!==k+1).concat(extra?[extra]:[]);
const b=badEdge(P.pos,E2);
if(b)return{x:null,ok:false,lcd:'geht nicht: '+b.from+' → '+b.to+' zeigt dann nicht mehr nach unten',kind:'reject'};
const Y=cp(X);Y.ops.forEach((o,j)=>{o.c=P.pos[j][0];o.r=P.pos[j][1];});Y.edges=sortEdges(E2);
if(check(Y).length)return{x:null,ok:false,lcd:'geht nicht: '+check(Y)[0],kind:'reject'};
return{x:sameX(Y,X)?null:Y,ok:true,lcd,kind};
}
function gesture(X,g){
if(!X||!g)return{x:null,ok:false,lcd:'',kind:'none'};
const E=X.edges,n=X.ops.length;
if(g.kind==='tap')return{x:null,ok:true,lcd:'',kind:'tap'};
if(g.kind==='dtap'){
const k=Math.round(num(g.op,0))-1;if(!(k>=0&&k<n))return{x:null,ok:false,lcd:'',kind:'none'};
const Y=cp(X);Y.ops[k].on=Y.ops[k].on?0:1;
return{x:Y,ok:true,lcd:'OP '+(k+1)+(Y.ops[k].on?' an':' stumm'),kind:'mute'};
}
if(g.kind==='two'){
const a=Math.round(num(g.a,0))-1,b=Math.round(num(g.b,0))-1;
if(!(a>=0&&a<n&&b>=0&&b<n)||a===b)return{x:null,ok:false,lcd:'',kind:'none'};
if(X.ops[a].r===X.ops[b].r)return{x:null,ok:false,lcd:'gleiche Reihe – erst einen nach oben ziehen',kind:'reject'};
const[u,d]=X.ops[a].r>X.ops[b].r?[a,b]:[b,a];
const has=E.some(e=>e.from===u+1&&e.to===d+1);
if(has){
if(E.filter(e=>e.from===u+1).length<2)return{x:null,ok:false,lcd:'letzte Verbindung – zum Lösen ziehen',kind:'reject'};
const Y=cp(X);Y.edges=Y.edges.filter(e=>!(e.from===u+1&&e.to===d+1));
return{x:Y,ok:true,lcd:(u+1)+' → '+(d+1)+' gelöst',kind:'unlink'};
}
const Y=cp(X);Y.edges=sortEdges(Y.edges.concat([{from:u+1,to:d+1}]));
return{x:Y,ok:true,lcd:(u+1)+' → '+(d+1)+' verbunden',kind:'link'};
}
if(g.kind!=='drop')return{x:null,ok:false,lcd:'',kind:'none'};
const k=Math.round(num(g.op,0))-1;if(!(k>=0&&k<n))return{x:null,ok:false,lcd:'',kind:'none'};
const back={x:null,ok:true,lcd:'zurück',kind:'back'};
let y=g.onOp!=null?Math.round(num(g.onOp,0))-1:-1;
if(y<0&&Array.isArray(g.cell)){
const c=Math.round(num(g.cell[0],-1)),r=Math.round(num(g.cell[1],-1));
if(!(c>=0&&c<6&&r>=0&&r<6))return back;
y=at(X,c,r);
if(y===k&&g.fall)y=-1;
if(y<0){
const tree=upper(E,k),mov=new Set([k,...tree]);
let z=-1;for(let rr=r-1;rr>=0&&z<0;rr--)z=at(X,c,rr,mov);
if(z>=0)return moveTo(X,k,[c,X.ops[z].r+1],E,{from:k+1,to:z+1},(k+1)+' fällt auf '+(z+1)+' (moduliert '+(z+1)+')','fall');
return moveTo(X,k,[c,0],E,null,(k+1)+' fällt → Ausgang','fall');
}
}
if(y<0||y===k)return back;
if(E.some(e=>(e.from===k+1&&e.to===y+1)||(e.from===y+1&&e.to===k+1))){
const Y=cp(X),a=Y.ops[k],b=Y.ops[y];
[a.c,b.c]=[b.c,a.c];[a.r,b.r]=[b.r,a.r];
const sw=v=>(v===k+1?y+1:v===y+1?k+1:v);
Y.edges=sortEdges(Y.edges.map(e=>({from:sw(e.from),to:sw(e.to)})));
return{x:Y,ok:true,lcd:(k+1)+' ↔ '+(y+1)+' tauschen',kind:'swap'};
}
if(upper(E,k).has(y))return{x:null,ok:false,lcd:'geht nicht: '+(y+1)+' moduliert schon '+(k+1)+' – dafür Feedback-Quelle',kind:'reject'};
return moveTo(X,k,[X.ops[y].c,X.ops[y].r+1],E,{from:k+1,to:y+1},(k+1)+' → '+(y+1)+' verbinden','link');
}

function renumber(X,perm){
const Y=cp(X),m=v=>perm[v-1]+1;
Y.ops=[];X.ops.forEach((o,i)=>{const q=cp(o);if(q.fbSrc>0)q.fbSrc=m(q.fbSrc);Y.ops[perm[i]]=q;});
Y.edges=sortEdges(X.edges.map(e=>({from:m(e.from),to:m(e.to)})));
return Y;
}


function applyAlg(X,alg){
alg=clamp(Math.round(num(alg,1)),1,32);
const Y=cp(X),L=dxLayout(alg),A=ALGS[alg-1],amt=Math.max(0,...X.ops.filter(o=>o.fbSrc>0).map(o=>o.fbAmt));
Y.ops.forEach((o,k)=>{o.c=L.pos[k+1][0];o.r=L.pos[k+1][1];o.fbSrc=0;o.fbAmt=0;});
Y.ops[A.fbDst].fbSrc=A.fbSrc+1;Y.ops[A.fbDst].fbAmt=amt;
Y.edges=sortEdges(L.edges.map(([a,b])=>({from:a,to:b})));
return Y;
}

function badge(X){
const d=dx(X),m=d.match;
if(m&&d.perm.every((p,i)=>p===i)){
if(!d.reasons.length)return{txt:'DX '+m+' ✓',ok:true,match:m,near:m,renum:false};
const r=d.reasons[0],s=/Hüllkurve/.test(r)?'Hüllkurve':/Welle/.test(r)?'Welle':/Feedback-Stärke/.test(r)?'FB '+String(X.ops.find(o=>o.fbSrc>0).fbAmt).replace('.',','):/Feedback/.test(r)?'Feedback':/Phase/.test(r)?'Phase':/LFO/.test(r)?'LFO':/Anschlag/.test(r)?'Anschlag':r;
return{txt:'kein DX: '+s,ok:false,match:m,near:m,renum:false};
}
if(m)return{txt:'wie DX '+m+' – Nummern anders',ok:false,match:m,near:m,perm:d.perm,renum:true};
return{txt:'kein DX-Alg. · nächster: '+approxFm6(X).alg,ok:false,match:null,near:approxFm6(X).alg,renum:false};
}





const lvlOf=(L,ol)=>G.FMH.lvlOf(L,ol),holdS=(rr,att0)=>G.FMH.holdSec(rr,att0),segS=(r,from,to)=>G.FMH.segTime(r,from,to);
const PR_HT={ton:2,q5:7,1:12,2:24,4:48,8:96};
const PR_UP=['ton','q5',1,2,4,8];
const ms1=s=>Math.round(clamp(s*1000,.5,20000)*10)/10;
const htY=(h,R)=>clamp(Math.round(h>=0?50+h/R*49:50+h/R*50),0,99);
const yHt=(y,R)=>(y>=50?(y-50)/49:(y-50)/50)*R;

function dxTimes(e,ol){
const lv=e.l.map(L=>lvlOf(L,ol)),T=[];let cur=0;
for(let ix=0;ix<4;ix++){
const tg=lv[ix],att0=ix===0&&e.l[0]===0;if(ix===3)cur=lv[2];
if(tg===cur||att0){T.push(holdS(e.r[ix],att0));continue;}
T.push(segS(e.r[ix],cur,tg));cur=tg;
}
return T;
}
function pegTimesX(e){const T=G.DXN.PEG_TAB,o=L=>T[L]/32,from=[e.l[3],e.l[0],e.l[1],e.l[2]];return[0,1,2,3].map(s=>Math.abs(o(e.l[s])-o(from[s]))/(G.DXN.PEG_RATE[e.r[s]]/21.3));}
function ptFromDx(e,which,ol,prWant){
const base={sus:3,la:-1,lb:-1,skip:1,crv:'exp',run:'retrig'};


if(which==='amp'){const T=dxTimes(e,ol);if(lvlOf(e.l[2],ol)===lvlOf(e.l[3],ol))T[3]=segS(e.r[3],512,256);
const y=[0,e.l[0],e.l[1],e.l[2],e.l[3]],env=Object.assign({f:'pt',y,t:T.map(ms1)},base,{dxr:e.r.slice()});


const from=[0,e.l[0]===0?0:lvlOf(e.l[0],ol),lvlOf(e.l[1],ol),lvlOf(e.l[2],ol)];
for(let ix=0;ix<4;ix++){
const to=lvlOf(e.l[ix],ol);if(!(T[ix]>20)||to===from[ix]||(ix===0&&e.l[0]===0))continue;
let best=-1,bt=0;
for(let yy=0;yy<=99;yy++){const L=lvlOf(yy,ol);if(!(to>from[ix]?L>from[ix]&&L<to:L<from[ix]&&L>to))continue;
const tt=segS(e.r[ix],from[ix],L);if(tt<=20&&tt>bt){bt=tt;best=yy;}}
if(best<0)break;
y.splice(ix+1,0,best);env.t.splice(ix,1,ms1(bt),ms1(segS(e.r[ix],lvlOf(best,ol),to)));env.dxr.splice(ix,0,e.r[ix]);
if(ix<3)env.sus=4;
break;
}
return{env,pr:null};}
const H=[e.l[3],e.l[0],e.l[1],e.l[2],e.l[3]].map(L=>G.DXN.PEG_TAB[L]*12/32),mx=Math.max(...H.map(Math.abs));
const pr=prWant&&PR_HT[prWant]?prWant:PR_UP.find(p=>PR_HT[p]>=mx-1e-9)||8,R=PR_HT[pr],PT=pegTimesX(e);
if(H[3]===H[4])PT[3]=21.3/G.DXN.PEG_RATE[e.r[3]];
return{env:Object.assign({f:'pt',y:H.map(h=>htY(clamp(h,-R,R),R)),t:PT.map(ms1)},base),pr};
}




function ptTfA(o,note,m){const H=G.FMH,ofs0=(H.scaleOL(clamp(Math.round(num(o&&o.ol,99)),0,99))<<5)-4256,q=m||{};
return[q.car?1:0,H.scaleRate(clamp(Math.round(num(note,60)),0,127),(o&&o.rs)|0),ofs0,+q.atk||0,+q.dec||0,+q.rel||0,+q.bite||0,ofs0];}



function ptSegShown(e,j,a){const E=G.DXN.ptc(e,false,'dx');if(!(E&&j+1<=E.k))return num(e.t[j],10);
let T=E.tm[j+1]*G.DXN.ptDxF(E,j+1,...a);
if(E.sus>=1&&j===E.sus&&E.skip&&!E.free){
const H=G.FMH,lv=y=>Math.max(16,((H.scaleOL(y|0)>>1)<<6)+a[2]),s0=lv(E.v[E.sus]),s1=lv(E.v[E.sus+1]);
const sp=E.r&&E.k===5&&E.sus>=2&&E.r[E.sus]>=0&&E.r[E.sus]===E.r[E.sus-1];
const bd=Math.max(s0,lv(E.v[E.sus-1]),sp?lv(E.v[E.sus-2]):0);
if(bd>s0&&s1<bd)T*=(bd-s1)/(s0>s1?s0-s1:256);
else if(bd===s0&&s0===s1&&E.r&&E.r[j+1]>=0){const rr=E.r[j+1];
if(Math.abs(Math.log(E.tm[j+1]/Math.max(.5,H.segTime(rr,512,256)*1000)))<.02)T=H.holdSec(Math.max(0,Math.min(99,Math.round(rr-a[5])))+a[1],false)*1000;}
}
return T;}
function ptDispT(e,o,which,note,m){
if(!e||e.f!=='pt'||!Array.isArray(e.t))return[];
if(which==='pit'||!G.DXN||!G.DXN.ptDxF||!G.FMH)return e.t.map(t=>num(t,10));
const a=ptTfA(o,note,m);return e.t.map((_,j)=>ptSegShown(e,j,a));
}
function ptStoreT(e,j,ms,o,which,note,m){
ms=clamp(num(ms,10),.05,1e6);
if(which==='pit'||!G.DXN||!G.DXN.ptDxF||!G.FMH||!e||!Array.isArray(e.t)||!(j>=0&&j<e.t.length))return clamp(ms,.5,20000);
const a=ptTfA(o,note,m),x=cp(e),f=t=>{x.t[j]=t;return ptSegShown(x,j,a);},t0=num(e.t[j],10);
if(Math.abs(f(t0)-ms)<=ms*1e-3)return t0;
if(f(.5)>=ms)return.5;if(f(20000)<=ms)return 20000;
let lo=Math.log(.5),hi=Math.log(20000);
for(let n=0;n<44;n++){const mid=(lo+hi)/2;if(f(Math.exp(mid))<ms)lo=mid;else hi=mid;}
return clamp(Math.exp(hi),.5,20000);
}
const FLAT_PT=()=>({f:'pt',y:[50,50],t:[10],sus:-1,la:-1,lb:-1,skip:0,crv:'exp',run:'retrig'});

function ptOf(o,which,prWant){
const cur=which==='amp'?o.amp:o.pit;
if(cur&&cur.f==='pt')return{e:cur,conv:false};
if(which==='pit'&&!cur){o.pit=FLAT_PT();if(!PR_HT[o.pr])o.pr=prWant&&PR_HT[prWant]?prWant:'ton';return{e:o.pit,conv:true};}
const r=ptFromDx(cur,which,o.ol,prWant);
if(which==='amp')o.amp=r.env;else{o.pit=r.env;o.pr=r.pr;}
return{e:r.env,conv:true};
}
function envAct(X0,k,which,a){
const X=cp(X0),o=X.ops[k];if(!o||!a)return{x:null,lcd:'',sel:null};
const kind=a.kind,i=a.i==null?null:Math.round(num(a.i,-1));
if(kind==='range'){
const v=PR_UP.includes(a.v)?a.v:PR_UP.includes(+a.v)?+a.v:a.v==='dx'?'dx':null;
if(v==null)return{x:null,lcd:'',sel:null};
if(v==='dx'){if(o.pit&&o.pit.f==='pt')return{x:null,lcd:'zurück zu DX nur über [DX-tauglich machen]',sel:null};return{x:null,lcd:'',sel:null};}
const conv=!(o.pit&&o.pit.f==='pt');
if(!conv)o.pr=v;else if(o.pit){o.pit=normEnv(ptFromDx(o.pit,'pit',o.ol,v).env,null);o.pr=v;}else{o.pit=FLAT_PT();o.pr=v;}
if(conv)return{x:X,lcd:'Hüllkurve frei (Punkt-Form) – nicht mehr DX · Bereich '+({ton:'Ton',q5:'Quinte'}[v]||v+' Okt.'),sel:null};
return{x:X,lcd:'Bereich '+({ton:'Ton',q5:'Quinte'}[v]||v+' Okt.'),sel:null};
}
const{e,conv}=ptOf(o,which);
const n=e.y.length,last=n-1,sh=(j,at,d)=>(j>at?j+d:j);
let lcd='',sel=i;
if(kind==='add'){
if(n>=6){if(!conv)return{x:null,lcd:'höchstens 6 Punkte',sel:i};
if(which==='amp')o.amp=normEnv(e,null);else o.pit=normEnv(e,null);
return{x:X,lcd:'Hüllkurve frei (Punkt-Form) – nicht mehr DX · höchstens 6 Punkte',sel:null};}

if(i==null||i>=last){const tt=a.note!=null?Math.round(ptStoreT(Object.assign({},e,{y:e.y.concat([e.y[last]]),t:e.t.concat([100]),dxr:null}),n-1,100,o,which,a.note,a.m)*10)/10:100;e.y.push(e.y[last]);e.t.push(tt);if(e.dxr)e.dxr.push(-1);sel=n;}
else{const half=Math.max(.5,Math.round(e.t[i]*5)/10);e.y.splice(i+1,0,Math.round((e.y[i]+e.y[i+1])/2));e.t.splice(i,1,half,Math.max(.5,Math.round((e.t[i]-half)*10)/10));if(e.dxr)e.dxr.splice(i,1,-1,-1);
e.sus=sh(e.sus,i,1);e.la=sh(e.la,i,1);e.lb=sh(e.lb,i,1);sel=i+1;}
lcd='Punkt '+sel+' dazu';
}else if(kind==='del'){
if(i==null||i<1||i>last||n<=2)return{x:null,lcd:n<=2?'mindestens 2 Punkte':'',sel:i};
e.y.splice(i,1);
if(i<last)e.t.splice(i-1,2,Math.min(20000,e.t[i-1]+e.t[i]));else e.t.splice(i-1,1);
if(e.dxr){if(i<last)e.dxr.splice(i-1,2,-1);else e.dxr.splice(i-1,1);}
const dl=j=>(j===i?-1:sh(j,i,-1));e.sus=dl(e.sus);e.la=dl(e.la);e.lb=dl(e.lb);if(e.sus<0)e.skip=0;
lcd='Punkt '+i+' gelöscht';sel=null;
}else if(kind==='sus'){
if(i==null||i<0||i>last)return{x:null,lcd:'',sel:i};
e.sus=e.sus===i?-1:i;if(e.sus<0)e.skip=0;lcd=e.sus<0?'kein Sustain':'Sustain auf Punkt '+i;
}else if(kind==='skip'){
if(i==null||i!==e.sus)return{x:null,lcd:'Skip nur am Sustain-Punkt',sel:i};
e.skip=e.skip?0:1;lcd=e.skip?'Skip beim Loslassen an':'Skip beim Loslassen aus';
}else if(kind==='loopA'||kind==='loopB'){
if(i==null||i<0||i>last)return{x:null,lcd:'',sel:i};
if(kind==='loopA'){e.la=i;if(e.lb>=0&&e.lb<=i)e.lb=-1;}else{e.lb=i;if(e.la>=i)e.la=-1;}
lcd=e.la>=0&&e.lb>e.la?'Schleife '+e.la+' → '+e.lb+(e.lb===e.la+1?' · Nachbarpunkte: pendelt '+e.la+' ↔ '+e.lb:''):(kind==='loopA'?'Schleife ab '+i+' – jetzt [Loop B]':'Schleife bis '+i+' – jetzt [Loop A]');
}else if(kind==='unloop'){
e.la=-1;e.lb=-1;lcd='Schleife entfernt';
}else if(kind==='crv'){
e.crv=a.v==='lin'||a.v==='exp'?a.v:e.crv==='lin'?'exp':'lin';lcd=e.crv==='lin'?'Lin: linear':'Exp: wie DX';
}else if(kind==='run'){
e.run=a.v==='free'||a.v==='retrig'?a.v:e.run==='free'?'retrig':'free';lcd=e.run==='free'?'Frei: eine Hüllkurve für alle Noten, Sustain aus':'Retrig: jede Note neu';
}else if(kind==='scale'){
const ft=clamp(num(a.time,1),.25,4),fh=clamp(num(a.height,1),0,1.5);
e.t=e.t.map(t=>Math.round(clamp(t*ft,.5,20000)*10)/10);
e.y=e.y.map(y=>(which==='pit'?clamp(Math.round(50+(y-50)*fh),0,99):clamp(Math.round(y*fh),0,99)));
lcd='Skala: Zeit ×'+String(Math.round(ft*100)/100).replace('.',',')+' · Höhe ×'+String(Math.round(fh*100)/100).replace('.',',');
}else if(kind==='center'){
if(which!=='pit'||i==null||i<0||i>last)return{x:null,lcd:'',sel:i};
e.y[i]=50;lcd='Punkt '+i+' in die Mitte';
}else if(kind==='set'){
if(i==null||i<0||i>last)return{x:null,lcd:'',sel:i};
if(a.y!=null)e.y[i]=int(a.y,0,99,e.y[i]);
if(a.t!=null&&i>0)e.t[i-1]=Math.round(clamp(num(a.t,e.t[i-1]),.5,20000)*10)/10;
}else if(kind!=='pt')return{x:null,lcd:'',sel:i};
if(conv)lcd='Hüllkurve frei (Punkt-Form) – nicht mehr DX'+(lcd?' · '+lcd:'');
if(which==='amp')o.amp=normEnv(e,null);else o.pit=normEnv(e,null);
return{x:X,lcd,sel};
}





const gcdI=(x,y)=>(y?gcdI(y,x%y):x);
function ratioClass(C,M){
const a=Math.round(C*2),b=Math.round(M*2);
if(!(C>0)||!(M>0)||Math.abs(a-C*2)>1e-6||Math.abs(b-M*2)>1e-6)return{cls:'glocke',sym:'◇',text:'Glocke/Metall (unharmonisch)',short:'Glocke',f0:null,list:[],low:false,nofund:false};
const g=gcdI(a,b),A=a/g,B=b/g,f0=g/2;
const has=n=>((n-A)%B+B)%B===0||((n+A)%B+B)%B===0;
const list=[1,2,3,4,5,6,7,8,9].filter(has);
let cls,sym,text,short;
if(B===1){cls='voll';sym='█';text='alle Teiltöne (Säge-artig)';short='alle Teiltöne';}
else if(list.every(n=>n%2)&&list.length>=4){cls='hohl';sym='▓';text='nur ungerade (hohl, Rechteck/Klarinette)';short='nur ungerade';}
else if(list.length>=4){cls='lueckig';sym='▒';text='lückig: Teiltöne '+list.join(' ')+' (nasal)';short='lückig';}
else{cls='duenn';sym='░';text='dünn: Teiltöne '+list.join(' ');short='dünn';}
const nofund=!has(1),low=f0<1;
return{cls,sym,text,short,f0,A,B,list,low,nofund};
}

const FMHx=()=>G.FMH,DXNx=()=>G.DXN;
const lvlRate=r=>256/FMHx().segTime(r,1000,744);

function simDxAmp(e,ol,held,tot,dt){
const H=FMHx(),tg=e.l.map(L=>H.lvlOf(L,ol)),out=[];let ix=0,cur=0,hold=null,rel=false,done=false;
const next=()=>{hold=null;if(ix<2)ix++;else done=true;};
for(let t=0;t<tot;t+=dt){
if(!rel&&t>=held){rel=true;ix=3;hold=null;done=false;}
let left=dt;
for(let guard=0;guard<12&&left>1e-12&&!done;guard++){
const target=tg[ix],att0=ix===0&&e.l[0]===0;
if(hold==null&&(att0||cur===target))hold=H.holdSec(e.r[ix],att0);
if(hold!=null){const u=Math.min(left,hold);hold-=u;left-=u;if(hold<=1e-12)next();continue;}
const R=lvlRate(e.r[ix]);
if(target<cur){const need=(cur-target)/R;if(need<=left){cur=target;left-=need;next();}else{cur-=R*left;left=0;}}
else{if(cur<1716)cur=Math.min(1716,target);if(cur>=target){cur=target;next();continue;}
const sp=Math.max(1,16-Math.floor(cur/256))*R,step=Math.min((Math.floor(cur/256)+1)*256,target)-cur,need=step/sp;
if(need<=left){cur+=step;left-=need;if(cur>=target){cur=target;next();}}else{cur+=sp*left;left=0;}}
}
out.push(cur);
}
return out;
}

function riseNat(a,b){let t=0,x=Math.max(a,1716);while(x<b){const bd=Math.floor(x/256),nx=Math.min(b,(bd+1)*256);t+=(nx-x)/Math.max(1,16-bd);x=nx;}return t;}
function riseAt(a,b,q){const D=riseNat(a,b)*q;let t=0,x=Math.max(a,1716);if(b<=x)return b;
while(x<b){const bd=Math.floor(x/256),nx=Math.min(b,(bd+1)*256),dt=(nx-x)/Math.max(1,16-bd);if(t+dt>=D)return x+(D-t)*Math.max(1,16-bd);t+=dt;x=nx;}return b;}


function simPtAmp(e,ol,held,tot,dt){
const H=FMHx(),L=e.y.map(y=>(y<=0?0:H.lvlOf(y,ol))),k=e.y.length-1,out=[];
const amp=l=>Math.pow(2,l/256),lvl=a=>(a<=1?0:256*Math.log2(a));
let seg=1,from=L[0],el=0,rel=false,cur=L[0],Tx=null,rt=false;
for(let t=0;t<tot;t+=dt){

if(!rel&&t>=held){rel=true;if(e.sus>=0&&e.run!=='free'&&seg<=e.sus&&e.skip&&e.sus<k){
seg=e.sus+1;from=cur;el=0;rt=false;const dn=Math.abs(L[seg]-L[e.sus]),d=Math.abs(cur-L[seg]);Tx=Math.max(.0005,e.t[seg-1]/1000*(d/(dn>1e-9?dn:256)));}}
const holdAt=e.sus>=0&&!rel&&e.run!=='free'&&seg===e.sus+1&&el===0&&Math.abs(cur-L[e.sus])<1e-9;
if(seg>k||holdAt){out.push(cur);continue;}
const T=Tx!=null?Tx:Math.max(.0005,e.t[seg-1]/1000),to=L[rt?e.la:seg];
el+=dt;const q=Math.min(1,el/T);
if(e.crv==='lin')cur=lvl(amp(from)+(amp(to)-amp(from))*q);
else if(to<from)cur=from+(to-from)*q;else cur=q>=1?to:riseAt(from,to,q);
if(q>=1){
cur=to;from=to;el=0;Tx=null;
if(rt)rt=false;
else if(e.la>=0&&e.lb>=0&&seg===e.lb&&!(rel&&e.lb<=e.sus)){if(e.lb===e.la+1)rt=true;else seg=e.la+1;}
else if(e.sus>=0&&!rel&&e.run!=='free'&&seg===e.sus)seg=e.sus+1;
else seg++;
}
out.push(cur);
}
return out;
}
const rmsDb=(A,B)=>{const pk=Math.max(...A,...B),fl=pk-60/6.0206*256;let s=0,n=0;
for(let i=0;i<A.length;i++){const a=Math.max(A[i],fl),b=Math.max(B[i],fl);if(a<=fl&&b<=fl)continue;const x=(a-b)*6.0206/256;s+=x*x;n++;}return n?Math.sqrt(s/n):0;};

function dxBreaks(e){
const k=e.y.length-1,s=e.sus>=0&&e.run!=='free'?e.sus:k;
let b;
if(s<=0)b=[0,0,0];else if(s===1)b=[1,1,1];else if(s===2)b=[1,2,2];else if(s===3)b=[1,2,3];
else{let m=1;for(let i=2;i<=s-2;i++)if(e.y[i]>e.y[m])m=i;b=[m,s-1,s];}
return{b,s,k};
}
const segSum=(e,a,b)=>{let t=0;for(let i=a;i<b;i++)t+=e.t[i];return t/1000;};
function ampToDx(e,ol){
const H=FMHx();

if(e.dxr&&e.y.length===5&&e.y[0]===0&&e.sus===3&&e.la<0&&e.lb<0&&e.crv==='exp'&&e.run==='retrig'&&e.skip){
const d={f:'dx',r:e.dxr.slice(),l:e.y.slice(1,5)},back=ptFromDx(d,'amp',ol).env;
if(back.t.length===e.t.length&&back.t.every((x,i)=>Math.abs(x-e.t[i])<=.5)&&back.y.every((y,i)=>y===e.y[i]))return d;
}
const{b,s,k}=dxBreaks(e),l=[e.y[b[0]],e.y[b[1]],e.y[b[2]],e.y[k]],T=[segSum(e,0,b[0]),segSum(e,b[0],b[1]),segSum(e,b[1],b[2]),segSum(e,s,k)];
const op={l,ol,rs:0},r=[99,99,99,99];
for(let st=0;st<4;st++){let best=99,bd=Infinity;
if(T[st]>0)for(let rr=0;rr<=99;rr++){const tt=H.stageTime(op,st,rr,60),dd=Math.abs(Math.log((tt+1e-4)/(T[st]+1e-4)));if(dd<bd-1e-12){bd=dd;best=rr;}}
r[st]=best;}
return{f:'dx',r,l};
}
function ampDev(pt,dx,ol){
const held=Math.min(4,Math.max(.4,segSum(pt,0,pt.sus>=0?pt.sus:pt.t.length)+.3)),tot=held+1.5,dt=.002;
return rmsDb(simPtAmp(pt,ol,held,tot,dt),simDxAmp(dx,ol,held,tot,dt));
}
const pegHt=L=>DXNx().PEG_TAB[clamp(L|0,0,99)]*12/32;
const pegL=h=>{let best=50,bd=Infinity;for(let L=0;L<=99;L++){const d=Math.abs(pegHt(L)-h);if(d<bd-1e-9){bd=d;best=L;}}return best;};
function pitToDx(e,pr){
const R=PR_HT[pr]||12,h=e.y.map(y=>yHt(y,R)),{b,s,k}=dxBreaks(e);
const l=[pegL(h[b[0]]),pegL(h[b[1]]),pegL(h[b[2]]),pegL(h[0])],T=[segSum(e,0,b[0]),segSum(e,b[0],b[1]),segSum(e,b[1],b[2]),segSum(e,s,k)];
const from=[l[3],l[0],l[1],l[2]],r=[99,99,99,99];
for(let st=0;st<4;st++){const oct=Math.abs(pegHt(l[st])-pegHt(from[st]))/12;if(!(oct>0)||!(T[st]>0))continue;
let best=99,bd=Infinity;for(let rr=0;rr<=99;rr++){const tt=oct/(DXNx().PEG_RATE[rr]/21.3),dd=Math.abs(Math.log((tt+1e-4)/(T[st]+1e-4)));if(dd<bd-1e-12){bd=dd;best=rr;}}r[st]=best;}
return{f:'dx',r,l};
}


function simDxPit(e,held,tot,dt){const out=[];let ix=0,cur=pegHt(e.l[3]),rel=false;
for(let t=0;t<tot;t+=dt){if(!rel&&t>=held){rel=true;ix=3;}
const tg=pegHt(e.l[ix]),sp=DXNx().PEG_RATE[e.r[ix]]/21.3*12*dt;
if(Math.abs(tg-cur)<=sp){cur=tg;if(ix<2)ix++;}else cur+=Math.sign(tg-cur)*sp;out.push(cur);}
return out;}
function simPtPit(e,pr,held,tot,dt){const R=PR_HT[pr]||12,h=e.y.map(y=>yHt(y,R)),k=e.y.length-1,out=[];let seg=1,from=h[0],el=0,rel=false,cur=h[0],rt=false;
for(let t=0;t<tot;t+=dt){
if(!rel&&t>=held){rel=true;if(e.sus>=0&&seg<=e.sus&&e.skip){seg=e.sus+1;from=cur;el=0;rt=false;}}
if(seg>k||(e.sus>=0&&!rel&&seg===e.sus+1&&el===0&&cur===h[e.sus])){out.push(cur);continue;}
const T=Math.max(.0005,e.t[seg-1]/1000),to=h[rt?e.la:seg];el+=dt;const q=Math.min(1,el/T);
cur=e.crv==='lin'?12*Math.log2(Math.pow(2,from/12)+(Math.pow(2,to/12)-Math.pow(2,from/12))*q):from+(to-from)*q;
if(q>=1){cur=to;from=to;el=0;if(rt)rt=false;else if(e.la>=0&&e.lb>=0&&seg===e.lb&&!(rel&&e.lb<=e.sus)){if(e.lb===e.la+1)rt=true;else seg=e.la+1;}else seg++;}
out.push(cur);}
return out;}
function pitDev(pt,pr,dx){const held=Math.min(4,Math.max(.4,segSum(pt,0,pt.sus>=0?pt.sus:pt.t.length)+.3)),tot=held+1.5,dt=.002;
const A=simPtPit(pt,pr,held,tot,dt),B=simDxPit(dx,held,tot,dt);let s=0;for(let i=0;i<A.length;i++)s+=(A[i]-B[i])**2;return Math.sqrt(s/A.length);}
const fmtD=x=>String(Math.round(x*10)/10).replace('.',',');

function edgeMatch(X){
const E=X.edges,fb=fbPaths(X),r=memo('e'+JSON.stringify(E)+'|'+JSON.stringify(fb),()=>edgeMatch0(E,fb));
return r?{alg:r.alg,perm:r.perm.slice()}:null;
}
function edgeMatch0(E,fb){
for(const p of PERMS0){
const key=edgeKey(E,p);let first=null;
for(let a=0;a<32;a++){
if(ALG_KEY[a]!==key)continue;
const A=ALGS[a];
if(fb.some(q=>p[q[0]]===A.fbDst&&p[q[1]]===A.fbSrc))return{alg:a+1,perm:p.slice()};
if(!first)first={alg:a+1,perm:p.slice()};
}
if(first)return first;
}
return null;
}
const PERMS0=[[0,1,2,3,4,5]].concat(PERMS);
const isId=p=>p.every((q,i)=>q===i);
function makeDx(X0){
const C=[];
if(!X0||!Array.isArray(X0.ops))return{x:null,changes:[],alg:null,ok:false,rest:['kein FM-Graph']};
let X=cp(X0);



let m=edgeMatch(X),alg,perm=[0,1,2,3,4,5];
const inv=[0,1,2,3,4,5],fld=k=>inv[k]+1,opN=k=>'OP '+fld(k),wird=k=>(inv[k]!==k?' · wird OP '+(k+1):'');
const mapLine=()=>{const mv=perm.map((q,f)=>(q!==f?'OP '+(f+1)+' wird OP '+(q+1):null)).filter(Boolean);if(mv.length)C.push('Neue Nummern: '+mv.join(', '));};
const setPerm=p=>{perm=p.slice();p.forEach((q,f)=>{inv[q]=f;});};
if(m){alg=m.alg;if(!isId(m.perm)){setPerm(m.perm);X=renumber(X,m.perm);C.push('Nummern angeglichen (wie DX '+alg+')');mapLine();}}
else{
const best=approx0(X.edges);alg=best.a+1;setPerm(best.p);

const mine=new Set(X.edges.map(e=>e.from+'>'+e.to)),theirs=ALGS[best.a].edges.map(([f,t])=>fld(f)+'>'+fld(t));
const gone=[...mine].filter(k=>!theirs.includes(k)),add=theirs.filter(k=>!mine.has(k));
const Y=renumber(X,best.p);
X=applyAlg(Y,alg);

X.ops.forEach((o,k)=>{o.fbSrc=Y.ops[k].fbSrc;o.fbAmt=Y.ops[k].fbAmt;});
C.push('Verbindungen → DX '+alg+(gone.length?' · '+gone.map(k=>k.replace('>',' → ')).join(', ')+' gelöst':'')+(add.length?' · '+add.map(k=>k.replace('>',' → ')).join(', ')+' neu':'')+
(isId(best.p)?'':' · Nummern angeglichen')+' – klingt anders');
if(!isId(best.p))mapLine();
}

const A=ALGS[alg-1],fb=fbPaths(X),keep=fb.find(q=>q[0]===A.fbDst&&q[1]===A.fbSrc);
const amt0=keep?X.ops[keep[0]].fbAmt:fb.length?Math.max(...fb.map(q=>X.ops[q[0]].fbAmt)):0;
for(const q of fb)if(q!==keep)C.push('Feedback an '+opN(q[0])+' (← '+fld(q[1])+') entfernt'+(X.ops[q[0]].fbAmt>0?' – weniger rau':'')+wird(q[0]));
X.ops.forEach(o=>{o.fbSrc=0;o.fbAmt=0;});
if(fb.length){
const amt=Math.round(amt0);X.ops[A.fbDst].fbSrc=A.fbSrc+1;X.ops[A.fbDst].fbAmt=amt;
if(!keep&&amt>0)C.push('Feedback → '+opN(A.fbDst)+' (← '+fld(A.fbSrc)+'), Stärke '+amt+wird(A.fbDst));
else if(amt!==amt0)C.push('Feedback-Stärke '+fmtD(amt0)+' → '+amt+' (DX: ganze Zahl)');
}

const ratioOps=X.ops.map((o,k)=>k).filter(k=>!X.ops[k].fixed);
X.ops.forEach((o,k)=>{
const n='OP '+fld(k)+': ',np=t=>C.push(n+t+wird(k));
if(o.wave){np('Welle '+(WAVES[o.wave]||'eigene '+o.wave)+' → Sinus – weniger Obertöne');o.wave=0;}
if(o.amp&&o.amp.f==='pt'){const d=ampToDx(o.amp,o.ol),dev=ampDev(o.amp,d,o.ol);np('Hüllkurve frei → DX, Abweichung '+fmtD(dev)+' dB');o.amp=d;}
if(o.pit&&o.fixed){np('Tonhöhen-Hüllkurve entfernt (feste Frequenz)');o.pit=null;o.pr='dx';}
else if(o.pit&&o.pit.f==='pt'){
const flat=o.pit.y.every(y=>y===50);
if(flat){o.pit=null;o.pr='dx';np('flache Tonhöhen-Hüllkurve entfernt');}
else{const d=pitToDx(o.pit,o.pr),dev=pitDev(o.pit,o.pr,d);np('Tonhöhen-Hüllkurve frei → DX, Abweichung '+fmtD(dev)+' HT');o.pit=d;o.pr='dx';}
}else if(o.pit)o.pr='dx';
if(o.ph){np('Phase '+o.ph+' → 0');o.ph=0;}
if(o.vs<0){np('Anschlag '+o.vs+' → 0 (DX: nur positiv)');o.vs=0;}
if(![0,42,85,127].includes(o.lfoAm)){const v=[0,42,85,127].reduce((a,b)=>(Math.abs(b-o.lfoAm)<Math.abs(a-o.lfoAm)?b:a));np('LFO AM '+o.lfoAm+' → '+v);o.lfoAm=v;}
});

const pits=ratioOps.map(k=>JSON.stringify(X.ops[k].pit||null));
if(new Set(pits).size>1){
const cnt={};pits.forEach(s=>{if(s!=='null')cnt[s]=(cnt[s]||0)+1;});
const ref=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0],src=ratioOps[pits.indexOf(ref)];
ratioOps.forEach(k=>{X.ops[k].pit=JSON.parse(ref);X.ops[k].pr='dx';});
C.push('Tonhöhen-Hüllkurve von '+opN(src)+' für alle Verhältnis-Operatoren (DX: eine je Stimme)'+wird(src));
}
const phm=new Set(X.ops.map(o=>o.phm));
if(phm.size>1||phm.has('rnd')){const free=X.ops.filter(o=>o.phm==='free').length>X.ops.length/2?'free':'fix';
C.push('Phase-Modus → '+(free==='free'?'Frei':'Fest')+' für alle');X.ops.forEach(o=>{o.phm=free;});}
const fmSet=new Set(X.ops.map(o=>o.lfoFm)),mx=Math.max(...X.ops.map(o=>o.lfoFm)),pv=Math.round(127*Math.round(mx*7/127)/7);
if(fmSet.size>1||pv!==mx){C.push('LFO FM → '+pv+' für alle (DX: eine Tonhöhen-Tiefe)');X.ops.forEach(o=>{o.lfoFm=pv;});}
const Y=norm(X,false),rest=dx(Y).reasons;
return{x:sameX(Y,norm(X0,false))?null:Y,changes:C,alg:dx(Y).match||alg,ok:!rest.length,rest};
}
G.FMX={norm,check,fromFm6,dxLayout,dxMatch,dx,toFm6,approxFm6,WAVES,ALGS,normEnv,gesture,renumber,applyAlg,badge,upper:(X,k)=>[...upper(X.edges,k)],
ptFromDx,envAct,dxTimes,yHt,htY,PR_HT,PR_UP,ptDispT,ptStoreT,
ratioClass,makeDx,ampToDx,pitToDx,ampDev,pitDev,edgeMatch,simDxAmp,simPtAmp};
})(typeof window!=='undefined'?window:globalThis);
