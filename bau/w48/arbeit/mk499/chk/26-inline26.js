





(function(G){
const WAVES=['A1','A2','A3','A4','A5','A6','t1','t2','F1','F2','F3','F4','H1','H2','H3','H4','H5','H6',
'd1','d2','d3','d4','d5','d6','d7','P1','P2','P3','P4','C1','C2','C3','r1','r2'];
const CATS=['','bd','Sn','to','HH','Cy','Pc','Be','Tu','Ef'];

const K={
mWav:['mWav','l',WAVES,0,'A1'],mSpc:['mSpc','i',0,99,0],mFrq:['mFrq','i',0,50,25],mDyf:['mDyf','i',0,9,0],
mDec:['mDec','i',0,50,20],mDm:['mDm','l',['E1','E2','E3','L','P','D'],0,'E1'],mDd:['mDd','i',0,50,20],
mBnd:['mBnd','i',-50,50,0],mBt:['mBt','i',0,50,10],mPit:['mPit','p',0,127.5,45],
mNres:['mNres','i',0,20,0],mNtyp:['mNtyp','l',['L1','L2','b1','b2','H1','H2','H3'],0,'L1'],mNfrq:['mNfrq','i',0,50,30],
mNdyf:['mNdyf','i',-9,9,0],mNdec:['mNdec','i',0,50,15],mNdm:['mNdm','l',['E1','E2','E3','L','G','D'],0,'E1'],mNdd:['mNdd','i',0,50,15],
mClv:['mClv','i',0,50,0],mCty:['mCty','l',['n1','n2','n3','P1','P2','P3','H1','H2','H3','C1','C2','C3'],0,'n1'],
mNlv:['mNlv','i',0,50,0],mTlv:['mTlv','i',0,50,40],mLvl:['mLvl','i',0,50,40],mPan:['mPan','i',-9,9,0],
mEqf:['mEqf','i',0,50,25],mEqg:['mEqg','i',-9,9,0],mDst:['mDst','i',0,50,0],mDty:['mDty','l',['dr','SA','rn'],0,'dr'],
mRvb:['mRvb','i',0,50,0],mDly:['mDly','i',0,50,0],
mMono:['mMono','i',0,1,0],mCrv:['mCrv','l',['Li','L1','L2','L3','O1','O2'],0,'Li'],mName:['mName','s',0,16,''],mCat:['mCat','l',CATS,0,''],
};
const KEYS=Object.keys(K),SPEC={};for(const k of KEYS)SPEC[K[k][0]]=k;

const KK={rvT:['l',['ti','r1','r2','p1','p2','p3','p4','St','hA'],0,'r1'],rvC:['i',-9,9,0],dlR:['i',0,99,50],dlM:['l',['r','b'],0,'r'],dlB:['i',0,470,60],dlF:['i',0,20,0]};
const fin=v=>typeof v==='number'&&isFinite(v);
function val(d,v){
const[t,a,b,def]=d;
if(t==='l')return a.includes(v)?v:def;
if(t==='s')return typeof v==='string'?v.slice(0,b):def;
if(!fin(v))return def;
v=Math.min(b,Math.max(a,v));
return t==='p'?Math.round(v*10)/10:Math.round(v);
}
const vk=(k,v)=>val(K[k].slice(1),v);
const init=()=>{const o={};for(const k of KEYS)o[k]=K[k][4];return o;};
const kitInit=()=>{const o={v:1};for(const k in KK)o[k]=KK[k][3];return o;};
const has=s=>!!s&&typeof s==='object'&&KEYS.some(k=>k in s);

function normSlot(m){
if(!m||typeof m!=='object'||Array.isArray(m))return null;
const o={};
for(const k in m){const v=m[k];if(!/^[a-zA-Z0-9]{1,12}$/.test(k))continue;if(fin(v)||(typeof v==='string'&&v.length<=16))o[k]=v;}
if('src'in o&&o.src!=='drum'&&o.src!=='md')delete o.src;
if(o.src==='drum')delete o.src;
if(!o.src&&!has(o))return null;
for(const k of KEYS)o[k]=vk(k,o[k]);
return o;
}
function normKit(m){
if(!m||typeof m!=='object')return null;
const o={};
for(const k in m){const v=m[k];if(!/^[a-zA-Z0-9]{1,12}$/.test(k))continue;if(fin(v)||(typeof v==='string'&&v.length<=16))o[k]=v;}
o.v=fin(m.v)&&m.v>=1?Math.round(m.v):1;
for(const k in KK)o[k]=val(KK[k],m[k]);
return o;
}

function norm(p,out){

for(const id in out.slots){const src=p&&p.slots&&p.slots[id],m=src?normSlot(src.md):null;if(m)out.slots[id].md=m;else delete out.slots[id].md;}
const m=p&&p.md?normKit(p.md):null;if(m)out.md=m;
return out;
}

function spec(s){const o={};for(const k of KEYS)o[K[k][0]]=vk(k,s?s[k]:undefined);return o;}

function fromSpec(p){const o=init();if(p&&typeof p==='object')for(const sk in p){const k=SPEC[sk];if(k)o[k]=vk(k,p[sk]);}return o;}

const pick=s=>(s&&s.md&&typeof s.md==='object'?{md:JSON.parse(JSON.stringify(s.md))}:{});
const strip=s=>{if(s)delete s.md;return s;};
G.MDN={WAVES,CATS,K,KEYS,KK,SPEC,init,kitInit,has,normSlot,normKit,norm,spec,fromSpec,pick,strip,val:vk,kval:(k,v)=>val(KK[k],v)};
})(typeof window!=='undefined'?window:globalThis);
