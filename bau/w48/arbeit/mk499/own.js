const MKOWN=(function(){
'use strict';
const DBN='synq-mkwaves',FLAG='synq-mkwaves-da';
const S={use:true,w:new Map(),boot:null,err:null,at:0,db:null};
const TW={};
function fft(re,im){
const n=re.length;let T=TW[n];if(!T){T=TW[n]={c:new Float64Array(n/2),s:new Float64Array(n/2)};for(let k=0;k<n/2;k++){T.c[k]=Math.cos(2*Math.PI*k/n);T.s[k]=Math.sin(2*Math.PI*k/n);}}
for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let x=re[i];re[i]=re[j];re[j]=x;x=im[i];im[i]=im[j];im[j]=x;}}
for(let len=2;len<=n;len<<=1){const h=len>>1,st=n/len;for(let i=0;i<n;i+=len)for(let j=0;j<h;j++){const c=T.c[j*st],s=T.s[j*st],k=i+j,l=k+h,tr=re[l]*c-im[l]*s,ti=re[l]*s+im[l]*c;re[l]=re[k]-tr;im[l]=im[k]-ti;re[k]+=tr;im[k]+=ti;}}
}
function near(O,j){if(O[j])return O[j];for(let d=1;d<8;d++){if(O[j-d])return O[j-d];if(O[j+d])return O[j+d];}return null;}
function rng(r,f,j){const q=x=>Math.log2(x/r*512/11025),lo=j===0?0:Math.max(0,Math.ceil(q(f/2)-2.13)-1),hi=j===7?10:Math.min(10,Math.ceil(q(2*f))+1);return[lo,Math.max(lo+1,hi)];}
function builder(w,j){
const o=near(w.oct,j),NL=MKTAB.NL,R=rng(w.r,MKTAB.OCTF[j],j),lo=R[0],hi=R[1],buf=new Float32Array(MKTAB.SET),out=NL.map((N,L)=>buf.subarray(MKTAB.OFF[L],MKTAB.OFF[L]+N+1));let L=lo;
return{lo,hi,out,buf,step(){
if(L>hi)return true;const N=NL[L],t=out[L];
if(L===10){const a=out[9],M=a.length-1;for(let i=0;i<N;i++)t[i]=a[(i*M/N)|0];}
else if(o){const K=Math.min(MKTAB.HL[L],N/2-1,o.A.length-1),re=new Float64Array(N),im=new Float64Array(N);
for(let k=1;k<=K;k++){const a=o.A[k];if(!a)continue;re[k]=a*Math.sin(o.P[k]);im[k]=-a*Math.cos(o.P[k]);}
fft(re,im);for(let i=0;i<N;i++)t[i]=re[i];}
t[N]=t[0];L++;return L>hi;}};
}
const has=n=>S.use&&S.w.has(n);
function own(n){if(!has(n))return null;const w=S.w.get(n);return{r:w.r,builder:j=>builder(w,j)};}
function db(){
if(S.db)return S.db;
S.db=new Promise((res,rej)=>{let op;try{op=indexedDB.open(DBN,1);}catch(e){rej(e);return;}
op.onupgradeneeded=()=>{const d=op.result;for(const s of['steps','meta','tab'])if(!d.objectStoreNames.contains(s))d.createObjectStore(s);};
op.onsuccess=()=>{const d=op.result;d.onversionchange=()=>{try{d.close();}catch(e){}S.db=null;};res(d);};
op.onerror=()=>rej(op.error);op.onblocked=()=>rej(new Error('Datenbank blockiert'));});
S.db.catch(()=>{S.db=null;});return S.db;
}
const rq=r=>new Promise((res,rej)=>{r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});
const done=tx=>new Promise((res,rej)=>{tx.oncomplete=()=>res();tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error||new Error('abgebrochen'));});
async function all(st){const d=await db(),s=d.transaction(st,'readonly').objectStore(st),k=await rq(s.getAllKeys()),v=await rq(s.getAll());return k.map((x,i)=>[x,v[i]]);}
async function get(st,key){const d=await db();return rq(d.transaction(st,'readonly').objectStore(st).get(key));}
async function put(st,key,val){const d=await db(),tx=d.transaction(st,'readwrite');if(val==null)tx.objectStore(st).delete(key);else tx.objectStore(st).put(val,key);await done(tx);}
function flag(on){try{if(on)localStorage.setItem(FLAG,'1');else localStorage.removeItem(FLAG);}catch(e){}}
function changed(L){try{if(MKOWN.onChange)MKOWN.onChange(L);}catch(e){if(typeof logErr==='function')logErr(e);}}
function set(map,use){const ch=new Set([...S.w.keys(),...map.keys()]);S.w=map;if(use!=null)S.use=!!use;S.at=Date.now();flag(S.w.size>0);changed([...ch]);}
function setUse(u){S.use=!!u;changed([...S.w.keys()]);return get('meta','state').then(o=>put('meta','state',Object.assign(o||{},{use:S.use}))).catch(()=>{});}
function boot(){
if(S.boot)return S.boot;let f=null;try{f=localStorage.getItem(FLAG);}catch(e){}
if(!f||!window.indexedDB)return(S.boot=Promise.resolve(false));
return(S.boot=(async()=>{try{const st=await get('meta','state'),T=await all('tab'),m=new Map();for(const[k,v]of T)if(v&&v.oct)m.set(+k,v);set(m,!(st&&st.use===false));return true;}catch(e){S.err=String(e&&e.message||e);return false;}})());
}
const info=()=>({use:S.use,n:S.w.size,list:[...S.w.keys()].sort((a,b)=>a-b),err:S.err,at:S.at});
return{own,has,n:()=>(S.use?S.w.size:0),set,setUse,boot,db,all,get,put,info,S,DBN,FLAG,onChange:null};
})();
MKOWN.boot();
