
function g9ErkMake(){
'use strict';
const VERSION='g9b-v-1',FS=16000;
const R6=v=>+(+v).toFixed(6);
const fin=v=>typeof v==='number'&&v===v&&v<1e30&&v>-1e30;
const gcd=(a,b)=>(b?gcd(b,a%b):a);
const db=v=>10*Math.log10(v+1e-20);
function hp80(x,sr){
const w=2*Math.PI*80/sr,cw=Math.cos(w),al=Math.sin(w)/(2*Math.SQRT1_2),a0=1+al;
const b0=(1+cw)/2/a0,b1=-(1+cw)/a0,b2=b0,a1=-2*cw/a0,a2=(1-al)/a0;
const y=new Float32Array(x.length);let x1=0,x2=0,y1=0,y2=0;
for(let i=0;i<x.length;i++){const v=fin(x[i])?x[i]:0,o=b0*v+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=v;y2=y1;y1=o;y[i]=o;}
return y;
}
function i0(x){let s=1,t=1;for(let k=1;k<40;k++){t*=(x/(2*k))*(x/(2*k));s+=t;if(t<1e-12*s)break;}return s;}
const FIL={};
function filt(sr){
if(FIL[sr])return FIL[sr];
const g=gcd(FS,sr),L=FS/g,M=sr/g,fp=L*sr,A=70,beta=0.1102*(A-8.7);
const fc=Math.min(7600,sr/2*0.95),dw=2*Math.PI*Math.min(800,sr/2-7200>0?800:400)/fp;
let N=Math.ceil((A-8)/(2.285*dw))|1,per=Math.ceil(N/L);N=per*L;
const h=new Float64Array(N),c=(N-1)/2,ib=i0(beta);
for(let n=0;n<N;n++){const t=n-c,s=t===0?2*fc/fp:Math.sin(2*Math.PI*fc/fp*t)/(Math.PI*t);const r=2*n/(N-1)-1;h[n]=s*i0(beta*Math.sqrt(Math.max(0,1-r*r)))/ib*L;}
const ph=[];for(let p=0;p<L;p++){const a=new Float64Array(per);for(let k=0;k<per;k++)a[k]=h[p+k*L];ph.push(a);}
return(FIL[sr]={L,M,per,ph,delay:c/L});
}
function resample(x,sr){
if(sr===FS)return Float32Array.from(x);
const{L,M,per,ph,delay}=filt(sr),n=x.length,nOut=Math.floor(n*L/M),y=new Float32Array(nOut),d=delay;
const sh=Math.round(d*L);
for(let j=0;j<nOut;j++){
const u=j*M+sh,base=Math.floor(u/L),p=u-base*L,h=ph[p];
let s=0;for(let k=0;k<per;k++){const q=base-k;if(q>=0&&q<n)s+=h[k]*x[q];}
y[j]=s;
}
return y;
}
function prep(x,sr){
const h=hp80(x,sr),y=resample(h,sr);
let pk=0;for(let i=0;i<y.length;i++){const a=Math.abs(y[i]);if(a>pk)pk=a;}
const g=pk>0?Math.pow(10,-3/20)/pk:1;
for(let i=0;i<y.length;i++)y[i]*=g;
return{y,gain:g,peakIn:pk};
}
function strecken(y,o){
o=o||{};
const hop=160,win=320,nF=Math.floor(y.length/hop),E=new Float32Array(nF);
for(let f=0;f<nF;f++){let s=0;const a=f*hop;for(let i=a;i<Math.min(y.length,a+win);i++)s+=y[i]*y[i];E[f]=db(s/win);}
const srt=Array.from(E).filter(v=>v>-150).sort((a,b)=>a-b);
if(!srt.length)return[];
const floor=srt[Math.floor(0.03*(srt.length-1))],top=srt[Math.floor(0.995*(srt.length-1))];
const thr=Math.max(floor+10,top-(o.rel||30),o.abs!=null?o.abs:-150);
const act=new Uint8Array(nF);for(let f=0;f<nF;f++)act[f]=E[f]>thr?1:0;
const dec=2,n8=Math.floor(y.length/dec),x8=new Float32Array(n8);for(let i=0;i<n8;i++)x8[i]=0.5*(y[2*i]+(y[2*i+1]||0));
const W=240,tMin=10,tMax=115,d=new Float64Array(tMax+2);
const voiced=f=>{
const a=Math.floor(f*hop/dec);if(a+W+tMax+1>=n8)return false;
for(let tau=1;tau<=tMax+1;tau++){let s=0;for(let k=0;k<W;k+=2){const e=x8[a+k]-x8[a+k+tau];s+=e*e;}d[tau]=s;}
let run=0;for(let tau=1;tau<=tMax+1;tau++){run+=d[tau];d[tau]=run>0?d[tau]*tau/run:1;}
for(let tau=tMin;tau<=tMax;tau++)if(d[tau]<0.25)return true;
return false;
};
const segs=[];let f=0;
while(f<nF){
if(!act[f]){f++;continue;}
let e=f;while(e<nF){if(act[e]){e++;continue;}let g=e;while(g<nF&&!act[g])g++;if(g<nF&&(g-e)*hop/FS<0.4)e=g;else break;}
let vc=0;for(let q=f;q<e;q++)if(act[q]&&voiced(q))vc++;
if(vc*hop/FS>=(o.minVoiced||0.1))segs.push({a:f*hop/FS,b:Math.min(y.length,e*hop+win)/FS});
f=e;
}
const M=0.2,len=y.length/FS,out=[];
for(const s of segs){const a0=Math.max(0,s.a-M),b0=Math.min(len,s.b+M),l=out[out.length-1];if(l&&a0<=l.b0){l.b0=b0;l.b=s.b;}else out.push({a:R6(s.a),b:R6(s.b),a0:R6(a0),b0:R6(b0)});}
for(const s of out){s.a=R6(s.a);s.b=R6(s.b);s.b0=R6(s.b0);}
return out;
}
function verbinden(y,segs){
const Z=Math.round(0.3*FS),parts=[];let tot=0;
segs.forEach((s,i)=>{const a=Math.round(s.a0*FS),b=Math.round(s.b0*FS);if(i)tot+=Z;parts.push({s0:tot,a,b});tot+=b-a;});
const st=new Float32Array(tot),map=[];
for(const p of parts){st.set(y.subarray(p.a,p.b),p.s0);map.push({s0:R6(p.s0/FS),t0:R6(p.a/FS),len:R6((p.b-p.a)/FS)});}
return{st,map,L:tot/FS};
}
function fenster(st,map){
const L=st.length/FS,out=[],gaps=[];
for(let i=1;i<map.length;i++)gaps.push(map[i].s0-0.15);
let w0=0;
while(L-w0>30+1e-9){
let cut=-1;for(const g of gaps)if(g>=w0+24&&g<=w0+30)cut=g;
if(cut<0){
let best=1e9;const n2=Math.round(0.2*FS);
for(let c=w0+24;c+0.2<=w0+30+1e-9;c+=0.05){const a=Math.round(c*FS);let s=0;for(let i=a;i<a+n2&&i<st.length;i++)s+=st[i]*st[i];if(s<best){best=s;cut=c+0.1;}}
}
out.push({a:R6(w0),b:R6(cut)});w0=cut;
}
if(L>0)out.push({a:R6(w0),b:R6(L)});
return out;
}
function plan(x,sr,o){
const P=prep(x,sr),segs=strecken(P.y,o),V=verbinden(P.y,segs),win=fenster(V.st,V.map);
return{y:P.y,segs,st:V.st,map:V.map,L:V.L,win,chunks:win.length,lo:Math.ceil(V.L/30-1e-9),hi:Math.ceil(V.L/24-1e-9)};
}
function fensterDaten(pl,k){const w=pl.win[k];return pl.st.subarray(Math.round(w.a*FS),Math.round(w.b*FS));}
function streamToTake(map,s){for(const m of map)if(s>=m.s0-1e-9&&s<=m.s0+m.len+1e-9)return m.t0+(s-m.s0);return null;}
function takeToStream(map,t){for(const m of map)if(t>=m.t0-1e-9&&t<=m.t0+m.len+1e-9)return m.s0+(t-m.t0);return null;}
const norm=w=>String(w||'').toLowerCase().replace(/[^\p{L}\p{N}']/gu,'');
function kuerzeSchleifen(W){
let a=W.slice(),changed=true,n=0;
while(changed){
changed=false;
for(let L=3;L*3<=a.length&&!changed;L++)for(let i=0;i+3*L<=a.length&&!changed;i++){
let r=1;const eq=(p,q)=>{for(let k=0;k<L;k++)if(norm(a[p+k].text)!==norm(a[q+k].text))return false;return true;};
while(i+(r+1)*L<=a.length&&eq(i,i+r*L))r++;
if(r>2){n+=(r-2)*L;a.splice(i+2*L,(r-2)*L);changed=true;}
}
}
return{W:a,cut:n};
}
function zurueck(wordsPerWin,pl){
const out=[],drop={stille:0,null:0,schleife:0};
pl.win.forEach((w,k)=>{
const ws=wordsPerWin[k]||[];
const ps=ws.map(x=>x.p).filter(fin),avg=ps.length?ps.reduce((a,b)=>a+b,0)/ps.length:null;
for(const x of ws){
if(!x||!String(x.text||'').trim())continue;
let s=w.a+Math.max(0,+x.start||0),e=w.a+Math.max(+x.start||0,+x.end||0);
s=Math.min(s,w.b);e=Math.min(e,w.b);
const mid=(s+e)/2,seg=pl.map.find(m=>mid>=m.s0-1e-9&&mid<=m.s0+m.len+1e-9);
if(!seg){drop.null++;continue;}
const cl=v=>Math.min(seg.s0+seg.len,Math.max(seg.s0,v));
const ts=R6(seg.t0+cl(s)-seg.s0),te=R6(seg.t0+cl(e)-seg.s0),dur=Math.max(0.05,e-s);
let inV=0;for(const g of pl.segs)inV+=Math.max(0,Math.min(te+(te===ts?0.025:0),g.b)-Math.max(ts-(te===ts?0.025:0),g.a));
if(inV<0.3*dur){drop.stille++;continue;}
const o={text:String(x.text).trim(),start:ts,end:te};
if(fin(x.p))o.p=Math.round(Math.max(0,Math.min(1,x.p))*100)/100;
if(avg!=null&&avg<0.2)o.p=Math.min(o.p!=null?o.p:1,Math.round(avg*100)/100);
out.push(o);
}
});
const r=kuerzeSchleifen(out);drop.schleife=r.cut;
return{words:r.W,drop};
}
function sprachFilter(logits,ids){const keep=new Set(ids);for(let i=0;i<logits.length;i++)if(!keep.has(i))logits[i]=-Infinity;return logits;}
function sprachWahl(logits,idDe,idEn){return logits[idEn]>logits[idDe]?'en':'de';}
function silben(K,words,lang,marks,feat,ly,mode,o){
const S=[];
for(const w of words){
const r=K.sylX(w.text,lang);if(!r.s.length)continue;
const wt=r.s.map(x=>Math.max(1,(x.toLowerCase().match(/[aeiouäöüy]/g)||[]).length)),tot=wt.reduce((a,b)=>a+b,0);
let c=0;
r.s.forEach((x,i)=>{const y={x:x.slice(0,24),tau:R6(w.start+(w.end-w.start)*c/tot)};c+=wt[i];if(i===0)y.w=1;const p=fin(w.p)?w.p:r.p;if(fin(p))y.p=p;S.push(y);});
}
let keep=[];
if(ly&&ly.s&&ly.s.length){
const vw=K.view(ly,marks,feat).V;
keep=vw.map((y,i)=>({y:ly.s[i],v:y})).filter(z=>mode==='alles'?z.y.u:true);
}
const occ=keep.map(z=>{const k=z.v.k;const t=k>=0?marks[k].t:z.y.t;let e=t+0.05;for(let q=k+1;q<marks.length;q++)if(marks[q].t>t){e=marks[q].t;break;}return[t,e];});
const inOcc=t=>occ.some(([a,b])=>t>=a-1e-6&&t<b);
const free=[];for(let i=0;i<S.length;){let e=i+1;while(e<S.length&&!S[e].w)e++;const W=S.slice(i,e);if(!W.some(y=>inOcc(y.tau)))free.push(...W);i=e;}
const all=keep.map(z=>({x:z.y.x,w:z.y.w,p:z.y.p,u:1,t:z.v.k>=0?marks[z.v.k].t:z.y.t,_u:z.y.u?1:0,_key:z.v.k>=0?marks[z.v.k].t:z.y.t}))
.concat(free.map(y=>Object.assign({},y,{_key:y.tau})))
.sort((a,b)=>a._key-b._key);
const s=K.align(all.map(y=>{const z=Object.assign({},y);delete z._key;delete z._u;return z;}),marks,feat,o);
s.forEach((y,i)=>{if(all[i].u&&!all[i]._u&&!all[i].tau)delete y.u;if(all[i].tau!=null)delete y.u;});
return s;
}
return{VERSION,FS,hp80,resample,prep,strecken,verbinden,fenster,plan,fensterDaten,streamToTake,takeToStream,zurueck,kuerzeSchleifen,
sprachFilter,sprachWahl,silben};
}
function g9Guess(text){
const t=' '+String(text||'').toLowerCase().replace(/[^a-zäöüß']+/g,' ')+' ';
if(/[äöüß]/.test(t))return'de';
const de=(t.match(/ (der|die|das|und|ich|nicht|ist|ein|eine|du|wir|mein|dein|mit|auf|sich|zu|im|es|sch\w*) /g)||[]).length;
const en=(t.match(/ (the|and|you|i|is|it|my|your|me|love|we|to|of|in|on|be|with|that|this|don't|i'm) /g)||[]).length;
return en>de?'en':'de';
}
const g9L=(lang,text)=>(lang==='en'?'en':lang==='de'?'de':g9Guess(text));
const G9K={guess:g9Guess};
const G9_SYL={de:{f:'de-x-syllable.wasm',h:'085f65beb9c5b8aeb72ae661252f643ab1285bd659586fb2cfb1e93686c0d8dc',n:94905},
en:{f:'en-us.wasm',h:'92e36e95948c94b68a86c06fcd846fd88bb405933d264071ee76bab2f9be3dc9',n:21027}};
const G9_CACHE='synq-g9-v1';
async function g9Sha(buf){
if(!(window.crypto&&crypto.subtle))throw new Error('keine Prüfsumme möglich');
const d=new Uint8Array(await crypto.subtle.digest('SHA-256',buf));return Array.from(d,b=>b.toString(16).padStart(2,'0')).join('');
}
function g9SylEnsure(lang){
const L=lang==='en'?'en':'de',K=g9K();
if(K.sylMode(L)==='muster')return Promise.resolve('muster');
if(G9.syl[L])return G9.syl[L];
const d=G9_SYL[L];let url=null;
try{url=new URL('vendor/g9/syl/'+d.f,document.baseURI).href;}catch(e){return Promise.resolve('einfach');}
G9.syl[L]=(async()=>{
let buf=null,cache=null;
try{if(window.caches&&window.isSecureContext)cache=await caches.open(G9_CACHE);}catch(e){cache=null;}
try{if(cache){const hit=await cache.match(url);if(hit){const b=await hit.arrayBuffer();if(await g9Sha(b)===d.h)buf=b;else await cache.delete(url);}}}catch(e){buf=null;}
if(!buf){
if(!/^https?:/.test(url))throw new Error('kein Server');
const t0=performance.now(),r=await fetch(url,{method:'GET',cache:'no-cache'});
G9.net.push({url,method:'GET',bytes:0,up:0,ms:Math.round(performance.now()-t0),st:r.status,kind:'syl'});
if(!r.ok)throw new Error('HTTP '+r.status);
const b=await r.arrayBuffer();G9.net[G9.net.length-1].bytes=b.byteLength;
if(await g9Sha(b)!==d.h)throw new Error('Prüfsumme falsch: '+d.f);
buf=b;
try{if(cache)await cache.put(url,new Response(b.slice(0),{headers:{'Content-Type':'application/wasm'}}));}catch(e){}
}
if(!K.sylLoad(L,new Uint8Array(buf)))throw new Error('Muster-Modul');
G9.sylB[L]=new Uint8Array(buf);G9.wSyl=null;
G9.ctx=null;
return'muster';
})().catch(e=>{G9.sylErr=String(e&&e.message||e);G9.syl[L]=null;G9.sylFail=G9.sylFail||{};G9.sylFail[L]=G9.sylErr;return'einfach';});
return G9.syl[L].then(r=>{if(r==='muster'&&WP.ed&&WP.ed.g9)g9Refill(WP.ed);return r;});
}
const g9SylMode=lang=>g9K().sylMode(lang==='en'?'en':'de');
function g9Refill(E){const G=E&&E.g9;if(!G)return;G9.ctx=null;if(G.dirty||G.typed){if(G.dirty&&typeof g9Preview==='function')g9Preview(E);wpPaint();return;}g9Fill(E);wpPaint();}
function g9Syl(word,lang){return g9K().syl(word,g9L(lang,word));}
function g9AlignApi(syl,marks,feat,o){return g9K().align(syl.map(q=>(typeof q==='string'?{x:q}:q)),marks,feat,o||{});}
function g9FeatSrc(id){try{return wpBase(id,null,true);}catch(e){return null;}}
function g9FeatCached(id,mk){
mk=mk||wpMarks(id);if(!mk)return null;
const sim=G9.featSim&&G9.featSim.get(id);if(sim&&sim.length===mk.length)return sim;
const f=G9.feat.get(id),b=g9FeatSrc(id);
return f&&f.mk===mk&&b&&f.bid===wpBid(b)?f.f:null;
}
function g9FeatOf(id,sync){
const mk=wpMarks(id);if(!mk)return null;
const c=g9FeatCached(id,mk);if(c)return c;
const b=g9FeatSrc(id);if(!b)return null;
if(sync){const f=g9K().feat(b.getChannelData(0),b.sampleRate,mk);G9.feat.set(id,{mk,bid:wpBid(b),f});return f;}
g9FeatReq(id);
return null;
}
function g9FeatReq(id){
const mk=wpMarks(id),b=g9FeatSrc(id);if(!mk||!b)return Promise.resolve(null);
const bid=wpBid(b),key=id+'@'+bid;G9.fq=G9.fq||new Map();
const q=G9.fq.get(key);if(q&&q.mk===mk)return q.p;
const p=g9Call({op:'g9f',x:b.getChannelData(0),sr:b.sampleRate,marks:mk.map(k=>({t:k.t,conf:k.conf}))}).then(f=>{
G9.fq.delete(key);
if(wpMarks(id)!==mk||!Array.isArray(f))return null;
G9.feat.set(id,{mk,bid,f});G9.ctx=null;
if(WP.ed&&WP.ed.id===id&&WP.ed.g9)g9Refill(WP.ed);
return f;
},e=>{G9.fq.delete(key);logErr(e);return null;});
G9.fq.set(key,{mk,p});
return p;
}
async function g9FeatApi(id){const c=g9FeatCached(id);if(c)return deep(c);await(wpMarks(id)?null:wpDetect(id));const f=await g9FeatReq(id);return f?deep(f):deep(g9FeatOf(id,true));}
function g9Vs5b(lyrics,mk,lang){const t=String(lyrics||'').trim().split(/\s+/).map(w=>w.split('-').filter(Boolean).flatMap(x=>x.match(/[\s\S]{1,24}/g)).join('-')).join(' ');return g9K().fromVs5b(t,mk,lang);}
function g9Pos(SL,k){let lo=0,hi=SL.length-1;while(lo<=hi){const h=(lo+hi)>>1;if(SL[h]===k)return h;if(SL[h]<k)lo=h+1;else hi=h-1;}return lo;}
function g9Ctx(id,sync){
const m=S.takes&&S.takes[id],mk=wpMarks(id)||[];
if(!m)return null;
const F0=g9FeatOf(id,sync),c=G9.ctx;
if(c&&c.id===id&&c.m===m&&c.ly===m.ly&&c.lyrics===m.lyrics&&c.mk===mk&&c.F===F0&&c.sm===g9SylMode('de')+g9SylMode('en'))return c.C;
const C=g9Ctx0(id,m,mk,F0);
G9.ctx={id,m,ly:m.ly,lyrics:m.lyrics,mk,F:F0,C,sm:g9SylMode('de')+g9SylMode('en')};
return C;
}
function g9Ctx0(id,m,mk,F){
const K=g9K();let ly=null,lang='de',src='getippt',vs5b=false;
if(m.ly&&m.ly.s){ly=m.ly;lang=m.ly.lang;src=m.ly.src;}
else if(m.lyrics){vs5b=true;src='vs5b';lang=g9Guess(m.lyrics);ly=g9Vs5b(m.lyrics,mk,lang);}
const V=ly?K.view(ly,mk,F).V:[];
const W=g9WOf(V,mk,F);
return Object.assign({id,m,mk,ly,lang,src,vs5b,F},W);
}
function g9WOf(V,mk,F){
const K=g9K(),CO=K.costs(mk,F),P=K.slotsOf(V,CO,mk.length),piOf=new Int32Array(mk.length).fill(-1);
P.forEach((j,p)=>{piOf[j]=p;});
let ext=P.length;
const W=V.map(v=>({x:v.x,w:v.w||0,u:v.u||0,p:v.p,k:v.k,o:!!v.o,nm:!!v.nm,t:v.t}));
W.forEach((q,i)=>{
if(q.nm){q.pi=null;return;}
const tail=q.o&&q.k===mk.length-1&&W.slice(i).every(z=>z.o||z.nm);
q.pi=tail?ext++:q.k>=0?(piOf[q.k]>=0?piOf[q.k]:g9Pos(P,q.k)):0;
});
return{W,P,piOf};
}
function g9WFromS(C,s){if(!s)return[];const V=g9K().view({s},C.mk,C.F).V;return g9WOf(V,C.mk,C.F).W;}
function g9BuildS(W,mk){return g9K().pack(W.map(q=>Object.assign({},q,{o:q.o?1:0})),mk);}
function g9WordAt(W,i){if(i<0||i>=W.length)return null;let a=i,b=i;while(a>0&&!W[a].w)a--;while(b+1<W.length&&!W[b+1].w)b++;return[a,b];}
function g9SylIdx(W,k){for(let i=0;i<W.length;i++)if(!W[i].nm&&!W[i].o&&W[i].k===k)return i;for(let i=0;i<W.length;i++)if(!W[i].nm&&W[i].k===k)return i;return-1;}
function g9NextIdx(W,k,incl){for(let i=0;i<W.length;i++)if(!W[i].nm&&(incl?W[i].k>=k:W[i].k>k)&&W[i].k>=0)return i;return-1;}
const g9Str=(W,a,b)=>W.slice(a,b+1).map(q=>q.x);
function g9Show(parts,lang){const j=parts.join('');const a=g9Syl(j,lang);return a.length===parts.length&&a.every((x,i)=>x===parts[i])?j:parts.join('-');}
function g9Clean(text){return String(text||'').replace(/[\u0000-\u001f\u007f]/g,'').trim().split(/\s+/)[0]||'';}
const g9Nsyl=(C,text)=>g9K().words(text,C.lang).length;
function g9CommitS(C,s,label,o={}){
const id=C.id,m=S.takes&&S.takes[id];if(!m)return false;
const before=g9LySnap(id);
g9PutLy(m,s,o.lang||C.lang,o.src||(C.vs5b?'vs5b':C.src));
G9.view.delete(id);
if(g9LySnap(id)===before)return false;
G9.auto.delete(id);
undoPush({kind:'ly',id,before,label});
markDirty();UI.dirty.all=true;
if(WP.ed&&WP.ed.id===id)wpPaint();
return true;
}
function g9OpWord(C,k,text){
const word=g9Clean(text);if(!word)return{err:'leer'};
if(!C.mk.length)return{err:'keine Marke'};
const r=g9K().apply(C.ly,C.mk,C.F,{op:'wort',k,text:word,lang:C.lang});
if(!r.ok||!r.s)return{err:r.toast||'keine Marke'};
const n=g9Nsyl(C,word),W=g9WFromS(C,r.s),last=(r.iNext|0)-1,first=last-n+1;
return{W,s:r.s,n,first,last,merged:r.merged||0,missing:r.missing||0,old:r.old?[r.old]:null,parts:W.slice(first,last+1).map(q=>q.x),sel:r.sel,word:r.word};
}
function g9Pick(C,k){const i=g9SylIdx(C.W,k);return i>=0?i:g9NextIdx(C.W,k,false);}
function g9OpNach(C,k,n){
const W=C.W,i0=g9SylIdx(W,k);if(i0<0||!(n>0))return{err:'Kein Wort'};
const[a,b]=g9WordAt(W,i0),K=g9K();
let s=C.ly.s.map(y=>Object.assign({},y));
if(b+1<W.length){const r=K.apply(Object.assign({},C.ly,{s}),C.mk,C.F,{op:'nach',i:b+1,n});if(!r.ok)return{err:r.toast||'Nachrücken geht nicht'};s=r.s;}
const V=K.view({s},C.mk,C.F).V,SL=K.slotsOf(V,K.costs(C.mk,C.F),C.mk.length),p0=g9Pos(SL,V[a].k);
let lim=SL.length;
if(b+1<V.length){const y=V[b+1];if(y.k>=0)lim=g9Pos(SL,y.k);else{lim=0;while(lim<SL.length&&C.mk[SL[lim]].t<=y.t+1e-9)lim++;}}
for(let q=a;q<=b;q++){const p=Math.min(p0+q-a,lim-1);if(p>=0&&SL[p]!=null&&V[q].k>=0){V[q].k=SL[p];V[q].o=0;}}
return{s:K.pack(V,C.mk),i0:a};
}
function g9Set(id,op){
if(!op)return{ok:false};
const C=g9Ctx(id,true);if(!C)return{ok:false,err:'Kein Take'};
if(!C.mk.length&&op.op!=='text')return{ok:false,err:'Marken werden gesucht …'};
const K=g9K(),W=C.W;
let r=null,label,tst=null,srcO=null,langO=null,i0=null,sel=null,res={};
const run=st=>K.apply(C.ly,C.mk,C.F,st);
switch(op.op){
case'word':{
const q=g9OpWord(C,op.k,op.text);if(q.err)return{ok:false,err:q.err};
r={ok:true,s:q.s};label='Songtext: '+q.parts.join('');
if(q.old)tst=q.old.join('')+' → '+q.parts.join('');
if(q.merged>0)tst=(tst?tst+' · ':'')+(q.merged+1)+' Silben auf einer Marke';
if(!C.m.ly&&!C.vs5b)srcO='getippt';
res={merged:q.merged,missing:q.missing,first:q.first,last:q.last,n:q.n};sel=q.sel;break;
}
case'del':{const i=g9SylIdx(W,op.k);if(i<0)return{ok:false,err:'kein Wort'};r=run({op:'loesch',i});if(!r.ok)break;label='Wort gelöscht: '+r.word;tst=r.word+' gelöscht';break;}
case'ins':{
const word=g9Clean(op.text);if(!word)return{ok:false,err:'leer'};
const t0=C.mk[op.k]?C.mk[op.k].t:0,hit=g9SylIdx(W,op.k);
const k=hit>=0?W[g9WordAt(W,hit)[0]].k:op.k;
let ia=W.findIndex(y=>(y.k>=0&&!y.nm?y.k>=k:y.t>=(C.mk[k]?C.mk[k].t:t0)-1e-9));if(ia<0)ia=W.length;
r=run({op:'wort',k,text:word,lang:C.lang,ins:true});if(!r.ok)break;
label='Wort eingefügt: '+r.word;tst=r.word+' eingefügt';if(!C.m.ly&&!C.vs5b)srcO='getippt';
res={first:ia,n:r.n,last:ia+r.n-1};break;
}
case'shift':{
let i=g9Pick(C,op.k);if(i<0)return{ok:false,err:'Keine Silbe ab hier'};
if(op.d>0&&W[i].k===op.k&&i+1<W.length&&W[i+1].k===W[i].k&&!W[i+1].o&&!W[i+1].nm)i=i+1;
if(op.d<0){const pv=i>0?W[i-1]:null;if(W[i].pi<=0)return{ok:false,err:'Schon am Anfang'};if(pv&&!pv.nm&&pv.pi===W[i].pi)return{ok:false,err:'Schon mit der vorigen Silbe verschmolzen'};}
r=run({op:op.d<0?'links':'rechts',i});if(!r.ok)break;i0=i;
label=op.d<0?'Text ab hier ‹ Silbe':'Text ab hier Silbe ›';tst=label;break;
}
case'merge':{
const i=g9SylIdx(W,op.k);if(i<0)return{ok:false,err:'Keine Silbe in diesem Abschnitt'};
let e=i;while(e+1<W.length&&W[e+1].k===W[i].k&&!W[e+1].nm&&!W[e+1].o)e++;
if(e-i+1>=3)return{ok:false,err:'Höchstens 3 Silben auf einer Marke'};
if(e+1>=W.length||W[e+1].nm)return{ok:false,err:'Keine nächste Silbe'};
r=run({op:'versch',i:e});if(!r.ok)break;i0=i;label='Silben verschmolzen';tst=label;break;
}
case'split':{
const i=g9SylIdx(W,op.k);if(i<0)return{ok:false,err:'Keine Silbe in diesem Abschnitt'};
if(!(i+1<W.length&&W[i+1].k===W[i].k&&!W[i+1].nm))return{ok:false,err:'Nur eine Silbe in diesem Abschnitt'};
r=run({op:'trenn',i});if(!r.ok)break;i0=i;label='Silben getrennt';tst=label;break;
}
case'nach':{const q=g9OpNach(C,op.k,op.n|0);if(q.err)return{ok:false,err:q.err};r={ok:true,s:q.s};i0=q.i0;label='Nachgerückt';tst=label;break;}
case'neu':{if(!C.ly)return{ok:false,err:'Kein Text'};r=run({op:'neu'});label='Neu ausgerichtet';tst=label;break;}
case'text':{
const L=g9L(op.lang,op.text);langO=L;srcO='eingefuegt';
r=op.s!==undefined?{ok:true,s:op.s}:K.apply(C.ly,C.mk,C.F,{op:'ganz',text:op.text,lang:L});
const cut=!!(r.s&&r.s.length>=G9_MAX&&g9WordsCount(op.text)>G9_MAX);
label=r.s&&r.s.length?'Songtext eingefügt':'Songtext gelöscht';tst=label+(cut?' · gekürzt auf '+G9_MAX+' Silben':'');break;
}
default:return{ok:false,err:'unbekannt'};
}
if(!r||!r.ok)return{ok:false,err:(r&&r.toast)||'geht nicht'};
const ch=g9CommitS(C,r.s,label,{src:srcO,lang:langO});
return Object.assign({ok:ch,label,toast:tst,merged:0,i0,sel:sel!=null?sel:r.sel},res);
}
function g9WordsCount(text){let n=0;for(const w of String(text||'').split(/\s+/))if(/[\p{L}\p{N}]/u.test(w))n+=Math.max(1,g9Syl(w,'de').length);return n;}
async function g9SetAsync(id,op){
if(op&&op.op==='text'){
const L=g9L(op.lang,op.text);await g9SylEnsure(L);
const mk=wpMarks(id)||(await wpDetect(id))||[];if(!S.takes[id])return{ok:false};
let F=g9FeatCached(id,mk);if(!F&&mk.length)F=await g9FeatReq(id);
const C=g9Ctx(id);if(!C)return{ok:false};
const r=await g9Call({op:'g9a',ly:C.ly,marks:C.mk.map(k=>({t:k.t,conf:k.conf})),feat:C.F,step:{op:'ganz',text:op.text,lang:L}});
if(!S.takes[id]||wpMarks(id)!==C.mk)return g9Set(id,Object.assign({},op,{lang:L}));
return g9Set(id,Object.assign({},op,{lang:L,s:r&&r.ok?r.s:null}));
}
return g9Set(id,op);
}
function g9Cells(C,Wv){
const W=Wv||C.W,mk=C.mk,cells=mk.map(()=>({s:[],over:[]})),extra=[],dash=[];
for(let i=0;i<W.length;i++){
const q=W[i];
if(q.nm){dash.push({x:q.x,t:q.t,i});continue;}
if(q.k<0||!cells[q.k]){extra.push({x:q.x,i});continue;}
if(q.o&&q.k===mk.length-1&&W.slice(i).every(z=>z.o||z.nm)){extra.push({x:q.x,i,k:q.k});continue;}
(q.o?cells[q.k].over:cells[q.k].s).push(i);
}
let seen=false,lastS=-1;cells.forEach((c,j)=>{if(c.s.length)lastS=j;});
cells.forEach((c,j)=>{if(c.s.length){seen=true;c.kind='syl';}else{c.kind=seen&&j<lastS&&!(mk[j].word)?'mel':'empty';if(mk[j].word)seen=false;}});
return{cells,extra,dash};
}
function g9LabelsOf(id,mk){
const C=g9Ctx(id);if(!C||!C.W.length)return null;
const{cells,extra}=g9Cells(C);
return{labels:cells.map(c=>(c.s.length?c.s.map(i=>C.W[i].x).join('·'):c.kind==='mel'?'–':'·')),extra:extra.map(e=>C.W[e.i].x)};
}
function g9ViewApi(id){
const C=g9Ctx(id);if(!C)return null;
const{cells,extra,dash}=g9Cells(C);
return{marks:C.mk.length,places:C.P.slice(),cells:cells.map(c=>({x:c.s.map(i=>C.W[i].x),over:c.over.map(i=>C.W[i].x),kind:c.kind})),extra:extra.map(e=>C.W[e.i].x),dash:dash.map(d=>({x:d.x,t:d.t})),
syl:C.W.map(q=>({x:q.x,k:q.k,o:!!q.o,w:q.w||0,u:!!q.u,pi:q.pi,nm:!!q.nm})),feat:!!C.F,mode:g9SylMode(C.lang)};
}
const G9_PULSE=150,G9_REPLAY=1500;
const g9Rec=()=>(G9.rec&&typeof G9.rec.recognize==='function'?G9.rec:null);
function g9Toggle(on){
const E=WP.ed;if(!E)return false;
on=on==null?!E.g9:!!on;
if(on&&!E.g9)g9On(E);else if(!on&&E.g9)g9Off(E);
return!!E.g9;
}
function g9End(why){const E=WP.ed;if(E&&E.g9)g9Off(E);return why;}
function g9Btn(cls,long,short,aria,fn){
const b=el('button','rb '+cls,'<span class="g9bl">'+esc(long)+'</span>');b.dataset.l=long;b.dataset.s=short||long;if(aria)b.setAttribute('aria-label',aria);
b.addEventListener('mousedown',e=>e.preventDefault());
b.addEventListener('click',e=>{const E=WP.ed;if(!E||!E.g9)return;G9.hits=(G9.hits|0)+1;try{fn(E,e);}catch(err){logErr(err);}g9Refocus(E);});
return b;
}
function g9On(E){
closePop();
const sh=EL.wpSheet,b=sh.querySelector('.wpb'),head=sh.querySelector('.qh'),x=tkRef(E.r);if(!b||!head||!x)return;
const tb=head.querySelector('b');
E.g9={sel:-1,fk:-1,orig:'',dirty:false,typed:false,prevW:null,pulse:0,last:{k:-1,t:-1e9},src:null,title:tb?tb.innerHTML:'',sx:[],dock:null,ls:[]};
const G=E.g9;
sh.classList.add('g9');
if(tb)tb.innerHTML=wpTitlePieces('Text · STIMME · '+x.label);
const rb=el('button','rb g9rec','Erkennen');rb.setAttribute('aria-label','Worte erkennen');rb.hidden=!g9Rec();
rb.addEventListener('click',()=>(typeof g9AsrBusy==='function'&&g9AsrBusy()?g9AsrStop():g9RecSheet(rb)));head.insertBefore(rb,E.tx);G.rb=rb;
E.tx.setAttribute('aria-pressed','true');
const bar=el('div','g9bar'),bcv=el('canvas');bar.append(bcv);bar.dataset.g9h='leiste';
const row=el('div','g9row'),inr=el('div','g9in'),tl=el('div','g9tl');
const f=el('input','g9f');f.type='text';f.maxLength=60;f.placeholder='Silbe oder Wort';f.setAttribute('aria-label','Silbe oder Wort');
for(const[k,v]of[['autocomplete','off'],['autocorrect','off'],['autocapitalize','off'],['spellcheck','false'],['enterkeyhint','next'],['inputmode','text']])f.setAttribute(k,v);
const bp=g9Btn('g9prev','◀','◀','Voriger Abschnitt',E2=>g9Step(E2,-1));
const bi=g9Btn('g9ins','+','+','Wort hier einfügen',E2=>g9Accept(E2,'plus'));
const bn=g9Btn('g9next','▶','▶','Nächster Abschnitt',E2=>g9Step(E2,1));
inr.append(bp,f,bi,bn);
const sg=el('div','g9sh');
const sl=g9Btn('g9sl','‹ Silbe','‹','Text ab hier eine Silbe nach links',E2=>g9Tool(E2,{op:'shift',d:-1}));
const sr=g9Btn('g9sr','Silbe ›','›','Text ab hier eine Silbe nach rechts',E2=>g9Tool(E2,{op:'shift',d:1}));
sg.append(sl,sr);
const bm=g9Btn('g9mg','Verschmelzen','⌒','Mit nächster Silbe verschmelzen',E2=>g9Tool(E2,{op:'merge'}));
const bs=g9Btn('g9sp','Trennen','⌣','Trennen',E2=>g9Tool(E2,{op:'split'}));
const bt=g9Btn('g9tx','Ganzer Text','≡','Ganzen Text einfügen',E2=>g9TextSheet(bt));
const bx=g9Btn('g9x','✕','✕','Schließen',()=>wpClose());
tl.append(sg,bm,bs,bt,bx);
row.append(inr,tl);
b.append(bar,row);
Object.assign(G,{bar,bcv,row,inr,tl,field:f,bp,bi,bn,sl,sr,bm,bs,bt,bx,longs:[sl,sr,bm,bs,bt]});
E.cvw.dataset.g9h='welle';
for(const n of[E.cvw,bar,bp,bi,bn,sl,sr,bm,bs,bt])g9HapAdd(n);
if(!E.cvw._g9g){E.cvw._g9g=1;g9Gest(E.cvw,()=>E.cv);}g9Gest(bar,()=>bcv);
g9Field(E,f);
G.zoom0=E.zoom;G.va0=E.va;G.zoomed=false;
{const pre=typeof g3PreOf==='function'?g3PreOf(x.a):0;if(pre>0)E.va=x.a.in-pre;}
G.vvH=()=>g9Dock();if(window.visualViewport){visualViewport.addEventListener('resize',G.vvH);visualViewport.addEventListener('scroll',G.vvH);}window.addEventListener('resize',G.vvH);
sh.classList.toggle('hap',!!UI.haptics);
wpPaint();
g9ZoomRule(E);
const C=g9Ctx(E.id),i=C?C.W.findIndex(q=>!q.nm&&q.k>=0):-1;
g9SylEnsure(C?C.lang:'de');g9FeatReq(E.id);
g9Select(i>=0?C.W[i].k:0,{silent:true});
requestAnimationFrame(()=>g9Fit(E));
}
function g9Off(E){
const G=E.g9;if(!G)return;
if(G.dirty&&G.field)g9Accept(E,'blur');
if(UI.pop&&(UI.pop.name==='g9text'||UI.pop.name==='g9rec'))closePop();
g9StopPlay(true);
if(G.vvH){if(window.visualViewport){visualViewport.removeEventListener('resize',G.vvH);visualViewport.removeEventListener('scroll',G.vvH);}window.removeEventListener('resize',G.vvH);}
try{if(G.field)G.field.blur();}catch(e){}
E.g9=null;
const sh=EL.wpSheet;
g9Undock(sh);
sh.classList.remove('g9','hap');
for(const n of[G.bar,G.row,G.rb])if(n&&n.parentNode)n.remove();
if(E.cvw){E.cvw.querySelectorAll('.g9hl').forEach(n=>n.remove());delete E.cvw.dataset.g9h;}
const tb=sh.querySelector('.qh b');if(tb&&G.title)tb.innerHTML=G.title;
if(E.tx)E.tx.setAttribute('aria-pressed','false');
if(WP.ed===E){E.zoom=G.zoom0;E.va=G.va0;}
if(WP.ed===E)wpPaint();
}
function g9Undock(sh){sh.classList.remove('g9dock','d300','d250','d200','q118','q88');for(const k of['top','left','width','height'])sh.style[k]='';}
function g9Undone(id){const E=WP.ed;if(E&&E.g9&&(!id||E.id===id)){g9Fill(E);wpPaint();}else if(E)wpPaint();}
function g9ZoomRule(E){
const G=E.g9,sx=G.sx.filter(s=>s[1]>s[0]);if(!sx.length)return;
const w=sx.map(s=>s[1]-s[0]).sort((a,b)=>a-b),med=w[w.length>>1];
if(med>=44)return;
const ORD=[0,4,2,1],i=ORD.indexOf(E.zoom);
if(i>=0&&i<ORD.length-1){E.zoom=ORD[i+1];G.zoomed=true;wpPaint();}
}
function g9Fit(E){
const G=E&&E.g9;if(!G)return;
const tl=G.tl;tl.classList.remove('short');
const txt=(b,t)=>{const sp=b.querySelector('.g9bl');if(sp)sp.textContent=t;};
for(const b of G.longs)txt(b,b.dataset.l);
const forced=G.dock&&G.dock.H<250||EL.wpSheet.classList.contains('g9q');
const over=forced||G.longs.some(b=>b.scrollWidth>b.clientWidth+.5||b.clientWidth<44);
if(over){tl.classList.add('short');for(const b of G.longs)txt(b,b.dataset.s);}
}
function g9HapAdd(node){
if(!node||node.querySelector(':scope > .g9hl'))return;
const lb=el('label','g9hl'),inp=el('input');lb.setAttribute('aria-hidden','true');
inp.type='checkbox';inp.setAttribute('switch','');inp.tabIndex=-1;
inp.addEventListener('click',e=>e.stopPropagation());
lb.addEventListener('mousedown',e=>e.preventDefault());
lb.addEventListener('click',e=>{
const E=WP.ed,G=E&&E.g9;
if(!G||(G.dragT&&performance.now()-G.dragT<400)){e.preventDefault();e.stopPropagation();return;}
const tg=node.dataset.g9h||node.className;
queueMicrotask(()=>{G9.hap.push({t:Math.round(performance.now()),el:tg,active:!!(WP.ed&&WP.ed.g9&&document.activeElement===WP.ed.g9.field),dock:!!(WP.ed&&WP.ed.g9&&WP.ed.g9.dock)});if(G9.hap.length>200)G9.hap.shift();});
});
lb.append(inp);node.append(lb);
}
function g9Hap(G,kind){if(G&&G.dock&&HAP.ios)return;haptic(kind);}
function g9Refocus(E){const G=E&&E.g9;if(G&&G.field&&(G.dock||G.hadFocus)){try{G.field.focus({preventScroll:true});}catch(e){}}}
function g9Focus(E){const G=E&&E.g9;if(!G||!G.field)return;try{G.field.focus({preventScroll:true});}catch(e){}if(G.field.value)try{G.field.select();}catch(e){}}
function g9Gest(node,cvOf){
node.addEventListener('mousedown',e=>{if(WP.ed&&WP.ed.g9)e.preventDefault();});
node.addEventListener('pointerdown',e=>{
const E=WP.ed,G=E&&E.g9;if(!G||G.p||e.button>0)return;
G.p={id:e.pointerId,x0:e.clientX,y0:e.clientY,t0:performance.now(),va:E.va,mode:null,cv:cvOf()};
});
node.addEventListener('pointermove',e=>{
const E=WP.ed,G=E&&E.g9,p=G&&G.p;if(!p||p.id!==e.pointerId)return;
const dx=e.clientX-p.x0;
if(!p.mode&&Math.hypot(dx,e.clientY-p.y0)>8){p.mode='pan';try{node.setPointerCapture(e.pointerId);}catch(er){}}
if(p.mode==='pan'){E.va=p.va-dx/Math.max(1,p.cv.getBoundingClientRect().width)*E.vw.W;G.follow=null;wpPaint();}
});
const end=(e,cancel)=>{
const E=WP.ed,G=E&&E.g9,p=G&&G.p;if(!p||p.id!==e.pointerId)return;
G.p=null;
if(p.mode){G.dragT=performance.now();return;}
if(cancel||performance.now()-p.t0>=500)return;
const cr=p.cv.getBoundingClientRect(),cx=e.clientX-cr.left;
G.tapT=performance.now();
g9Select(g9HitK(E,cx,cr.width),{tap:true});
g9Focus(E);
};
node.addEventListener('pointerup',e=>end(e,false));
node.addEventListener('pointercancel',e=>end(e,true));
node.addEventListener('click',()=>{const E=WP.ed;if(E&&E.g9)g9Focus(E);});
}
function g9SxFor(E,w){const G=E.g9,V=E.vw;if(!G.secT||!V)return[];return G.secT.map(([a,b])=>[(a-V.a)/V.W*w,(b-V.a)/V.W*w]);}
function g9HitK(E,cx,w){
const sx=w?g9SxFor(E,w):E.g9.sx,n=sx.length;if(!n)return 0;
const iv=sx.map(s=>[s[0],s[1]]);
for(let k=0;k<n;k++){
const w=sx[k][1]-sx[k][0];if(w>=44)continue;
const want=(44-w)/2;
if(k>0){const wl=sx[k-1][1]-sx[k-1][0],g=Math.max(0,Math.min(want,wl-44));iv[k][0]-=g;}
else iv[k][0]-=want;
if(k<n-1){const wr=sx[k+1][1]-sx[k+1][0],g=Math.max(0,Math.min(want,wr-44));iv[k][1]+=g;}
else iv[k][1]+=want;
}
let best=-1,bd=Infinity;
for(let k=0;k<n;k++){
if(cx<iv[k][0]||cx>iv[k][1])continue;
const c=(sx[k][0]+sx[k][1])/2,d=Math.abs(cx-c),narrow=sx[k][1]-sx[k][0]<44;
const inOwn=cx>=sx[k][0]&&cx<sx[k][1];
const sc=narrow?d:inOwn?d+1e4:d+2e4;
if(sc<bd){bd=sc;best=k;}
}
if(best<0){for(let k=0;k<n;k++){const d=Math.min(Math.abs(cx-sx[k][0]),Math.abs(cx-sx[k][1]));if(d<bd){bd=d;best=k;}}}
return Math.max(0,best);
}
function g9Select(k,o={}){
const E=WP.ed,G=E&&E.g9;if(!G)return false;
const mk=wpMarks(E.id)||[];if(!mk.length){wpPaint();return false;}
k=clamp(k|0,0,mk.length-1);
if(G.dirty&&!o.keep)g9Accept(E,'blur');
G.sel=k;G.fk=k;G.prevW=null;
g9Fill(E);
g9Follow(E,k);
wpPaint();
if(!o.silent){
g9Play(E.id,k);
if(!(UI.haptics&&EL.wpSheet.classList.contains('hap')&&!G.dock&&o.tap))g9Hap(G,'tick');
}
return k;
}
function g9Fill(E){
const G=E.g9,C=g9Ctx(E.id);if(!C)return;
const i=g9SylIdx(C.W,G.sel);
let s='';
if(i>=0){const[a,b]=g9WordAt(C.W,i);s=g9Show(g9Str(C.W,a,b),C.lang);G.word=[a,b];}else G.word=null;
G.orig=s;G.dirty=false;G.typed=false;G.prevW=null;
if(G.field){G.field.value=s;if(document.activeElement===G.field)try{G.field.select();}catch(e){}}
g9Tools(E,C);
}
function g9Follow(E,k){
const G=E.g9;if(!E.vw||!G.secT||!G.secT[k])return;
const W=G.bcv.getBoundingClientRect().width||1,s=g9SxFor(E,W)[k];
if(s[0]>=W/3&&s[1]<=2*W/3||(s[1]-s[0]>W/3&&s[0]>=0&&s[1]<=W))return;
const to=E.va+((s[0]+s[1])/2-W/2)/W*E.vw.W,from=E.va,t0=performance.now();
G.follow={to,from,t0};
const step=()=>{const H=WP.ed===E&&E.g9&&E.g9.follow;if(!H)return;const u=Math.min(1,(performance.now()-H.t0)/160),e=1-(1-u)**3;E.va=H.from+(H.to-H.from)*e;wpPaint();if(u<1)requestAnimationFrame(step);else E.g9.follow=null;};
requestAnimationFrame(step);
}
function g9Step(E,d){
const G=E.g9,mk=wpMarks(E.id)||[];if(!mk.length)return;
if(d>0&&G.dirty){const r=g9Accept(E,'next');if(r)return;}
g9Select(clamp(G.sel+d,0,mk.length-1));
}
function g9Tools(E,C){
const G=E.g9;C=C||g9Ctx(E.id);if(!C)return;
const k=G.sel,i=g9SylIdx(C.W,k),pick=i>=0?i:g9NextIdx(C.W,k,false);
let grp=0;if(i>=0){const p=C.W[i].pi;for(const q of C.W)if(q.pi===p&&!q.nm)grp++;}
const st={
sl:pick<0?'Keine Silbe ab hier':C.W[pick].pi<=0?'Schon am Anfang':pick>0&&C.W[pick-1].pi===C.W[pick].pi?'Schon mit der vorigen Silbe verschmolzen':'',
sr:pick<0?'Keine Silbe ab hier':'',
mg:i<0?'Keine Silbe in diesem Abschnitt':grp>=3?'Höchstens 3 Silben auf einer Marke':!(C.W[i+grp]&&C.W[i+grp].pi!=null)?'Keine nächste Silbe':'',
sp:i<0||grp<2?'Nur bei verschmolzenen Silben':C.W[i].pi+1>=C.P.length?'Keine freie Marke – beide Silben bleiben zusammen.':'',
};
G.why=st;
for(const[key,b]of[['sl',G.sl],['sr',G.sr],['mg',G.bm],['sp',G.bs]]){b.classList.toggle('dis',!!st[key]);b.setAttribute('aria-disabled',String(!!st[key]));}
const emp=!G.field||!g9Clean(G.field.value)||!G.dirty;G.bi.classList.toggle('dis',emp);G.bi.setAttribute('aria-disabled',String(emp));
}
function g9Tool(E,op){
const G=E.g9,key=op.op==='shift'?(op.d<0?'sl':'sr'):op.op==='merge'?'mg':'sp';
if(G.dirty)g9Accept(E,'blur');
g9Tools(E);
if(G.why&&G.why[key]){toast(G.why[key]);return;}
const r=g9Set(E.id,Object.assign({k:G.sel},op));
if(!r.ok){if(r.err)toast(r.err);return;}
const C=g9Ctx(E.id);if(C&&r.i0!=null&&C.W[r.i0]&&C.W[r.i0].k>=0)G.sel=G.fk=C.W[r.i0].k;
g9Fill(E);wpPaint();g9Pulse(E);
toast(r.toast||r.label,{label:'Rückgängig',fn:()=>undo()});
}
function g9Field(E,f){
f.addEventListener('pointerdown',e=>e.stopPropagation());
f.addEventListener('touchstart',e=>e.stopPropagation(),{passive:true});
f.addEventListener('focus',()=>{const G=WP.ed&&WP.ed.g9;if(G)G.hadFocus=true;g9Dock();});
f.addEventListener('blur',()=>setTimeout(()=>{
const E2=WP.ed,G=E2&&E2.g9;if(!G||G.field!==f||document.activeElement===f)return;
G.hadFocus=false;
if(G.dirty)g9Accept(E2,'blur');
g9Dock();
},60));
f.addEventListener('beforeinput',e=>{
const E2=WP.ed,G=E2&&E2.g9;if(!G)return;
if(e.inputType==='insertText'&&e.data===' '&&!G.dirty){e.preventDefault();g9Step(E2,1);}
});
f.addEventListener('keydown',e=>{
const E2=WP.ed,G=E2&&E2.g9;if(!G)return;
G.kd=performance.now();
if(e.key==='Enter'){e.preventDefault();if(G.dirty)g9Accept(E2,'enter');else g9Step(E2,1);return;}
if(e.key==='Backspace'&&f.value===''&&!G.dirty){e.preventDefault();g9Back(E2);return;}
if(e.key==='Backspace'&&f.value===''){e.preventDefault();g9Back(E2);return;}
});
f.addEventListener('input',()=>{
const E2=WP.ed,G=E2&&E2.g9;if(!G)return;
const t0=performance.now();
let v=f.value;
G.dirty=v!==G.orig;
if(!G.typed){G.typed=true;G.utop=UNDO[UNDO.length-1]||null;g9Pulse(E2);if(!(G.last.k===G.sel&&performance.now()-G.last.t<G9_REPLAY))g9Play(E2.id,G.sel);}
if(/\s/.test(v)){
const parts=v.split(/\s+/),last=parts.pop();
parts.forEach((word,n)=>{
const E3=WP.ed,G3=E3&&E3.g9;if(!G3)return;
if(n>0&&!word)return;
G3.field.value=word;G3.dirty=n>0?!!word:(word!==G3.orig||(word===''&&G3.orig!==''));
g9Accept(E3,'space');
});
if(last&&WP.ed&&WP.ed.g9){const G2=WP.ed.g9;G2.field.value=last;G2.dirty=last!==G2.orig;G2.typed=true;g9Preview(WP.ed);}
G9.kt=performance.now()-t0;return;
}
g9Preview(E2);
G9.kt=performance.now()-t0;
(G9.kts||(G9.kts=[])).push(G9.kt);if(G9.kts.length>400)G9.kts.shift();
});
}
function g9Preview(E){
const G=E.g9,v=g9Clean(G.field.value);
G.prevW=null;
if(v){
const C=g9Ctx(E.id),r=C&&g9OpWord(C,G.sel,v);
if(r&&!r.err){
G.prevW={W:r.W,first:r.first,last:r.last};
const h=(G.field.value.match(/-/g)||[]).length;
if(h!==G.hy){
let z=null;
if(/-$/.test(v)){const r2=g9OpWord(C,G.sel,v+'x');if(r2&&!r2.err)z=r2.W[r2.last];}
else z=r.W[Math.min(r.last,r.first+h)];
if(z&&z.k>=0&&z.k!==G.fk){G.fk=z.k;G.fkMoved=true;g9Pulse(E);g9Play(E.id,z.k);}
G.hy=h;
}
}
}
else{if(G.fk!==G.sel)G.fkMoved=true;G.fk=G.sel;G.hy=0;}
g9Tools(E);
if(!G.raf)G.raf=requestAnimationFrame(()=>{G.raf=0;if(WP.ed!==E||!E.g9)return;if(G.fkMoved){G.fkMoved=false;wpPaint();}else g9PaintBar(E,wpMarks(E.id)||[]);});
}
function g9Pulse(E){const G=E.g9;G.pulse=performance.now();const tick=()=>{if(WP.ed===E&&E.g9&&performance.now()-E.g9.pulse<G9_PULSE+20){wpPaint();requestAnimationFrame(tick);}else if(WP.ed===E)wpPaint();};requestAnimationFrame(tick);}
function g9Accept(E,how){
const G=E.g9;if(!G)return false;
const v=g9Clean(G.field.value);
let r=null;
if(how==='blur'&&G.dirty&&G.typed&&G.utop!==undefined&&(UNDO[UNDO.length-1]||null)!==G.utop){g9Fill(E);wpPaint();return false;}
if(G.sel<0){if(how!=='blur')toast('Abschnitt antippen');return false;}
if(how==='plus'){
if(!v||!G.dirty){toast('Erst ein Wort tippen');return false;}
r=g9Set(E.id,{op:'ins',k:G.sel,text:v});
}else if(!G.dirty){if(how!=='blur')g9Step(E,1);return false;}
else if(!v)r=G.word?g9Set(E.id,{op:'del',k:G.sel}):null;
else r=g9Set(E.id,{op:'word',k:G.sel,text:v});
G.dirty=false;G.prevW=null;G.hy=0;
if(!r||!r.ok){if(r&&r.err)toast(r.err);g9Fill(E);wpPaint();return false;}
g9Hap(G,'snap');
const C=g9Ctx(E.id);
if(r.toast){
const acts=[];
if(r.merged>0){const k0=G.sel,n=r.merged;acts.push({label:'Nachrücken',fn:()=>{const r2=g9Set(E.id,{op:'nach',k:k0,n});if(r2.ok){if(WP.ed&&WP.ed.g9){g9Fill(WP.ed);wpPaint();}toast('Nachgerückt',{label:'Rückgängig',fn:()=>undo()});}}});}
acts.push({label:'Rückgängig',fn:()=>undo()});
toast(r.toast,acts);
}
if(how==='blur'){g9Fill(E);wpPaint();return true;}
let nk=G.sel;
if(C&&r.last!=null&&C.W[r.last]){const p=C.W[r.last].pi;nk=p+1<C.P.length?C.P[p+1]:Math.min((wpMarks(E.id)||[]).length-1,C.W[r.last].k+1);}
else if(how!=='plus'&&C)nk=Math.min(C.mk.length-1,G.sel+1);
if(how==='plus'&&C&&r.first!=null&&C.W[r.first+r.n])nk=C.W[r.first+r.n].k;
g9Select(nk,{keep:true});
return true;
}
function g9Back(E){
const G=E.g9,C=g9Ctx(E.id);if(!C)return;
let j=-1;for(let i=C.W.length-1;i>=0;i--)if(!C.W[i].nm&&C.W[i].k>=0&&C.W[i].k<G.sel){j=C.W[i].k;break;}
G.dirty=false;
g9Select(j>=0?j:Math.max(0,G.sel-1));
}
function g9StopPlay(fast){
const s=G9.src;if(!s)return;G9.src=null;
const c=AU.ctx;if(!c)return;
try{const t=c.currentTime,p=s.g.gain;if(p.cancelAndHoldAtTime)p.cancelAndHoldAtTime(t);else p.cancelScheduledValues(t);p.setValueAtTime(p.value,t);p.linearRampToValueAtTime(0,t+.005);s.s.stop(t+.008);}catch(e){}
}
function g9Play(id,k){
const E=WP.ed,x=E&&tkRef(E.r),a=x&&x.a,m=S.takes&&S.takes[id],mk=wpMarks(id)||[];
if(!a||!m||!mk[k])return null;
if(R.playing){G9.ownStop=true;try{stop();}catch(e){logErr(e);}finally{G9.ownStop=false;}}
ensureAudio();const c=AU.ctx;if(!c)return null;
const ab=WP.ab,buf=ab?tkBuffer(id):tkHeard(id,a),map=ab?null:tkHeardMap(id,a);if(!buf){tkLoad(id);return null;}
const len=m.len/m.sr,t0=mk[k].t,t1=k+1<mk.length?mk[k+1].t:len;
const A=map?VSM.warpTime(map,t0):t0,B0=map?VSM.warpTime(map,t1):t1;
const dur=clamp(B0-A,.12,4),B=Math.min(buf.duration,A+dur);
const st=stimmeT(),dest=st>=0&&AU.tracks[st]&&AU.tracks[st].trackIn;if(!dest)return null;
g9StopPlay();
const s=c.createBufferSource(),g=c.createGain(),G=isNum(a.gain)?a.gain:1,when=c.currentTime+.01,d=Math.max(.012,B-A);
s.buffer=buf;g.gain.setValueAtTime(0,when);g.gain.linearRampToValueAtTime(G,when+.005);g.gain.setValueAtTime(G,when+d-.005);g.gain.linearRampToValueAtTime(0,when+d);
s.connect(g);g.connect(dest);
try{s.start(when,Math.max(0,A));s.stop(when+d+.005);}catch(e){logErr(e);return null;}
const rec={s,g};G9.src=rec;s.onended=()=>{try{s.disconnect();g.disconnect();}catch(e){}if(G9.src===rec)G9.src=null;};
const ent={id,k,a:+A.toFixed(6),b:+(A+d).toFixed(6),src:[t0,t1],map:map?wpMapInfo(map).key:null,raw:buf===tkBuffer(id),ab,when,at:c.currentTime,tap:performance.now()};
G9.play.push(ent);if(G9.play.length>100)G9.play.shift();
if(E&&E.g9)E.g9.last={k,t:performance.now()};
return ent;
}
function g9PaintWave(E,g,P,X,Wp,Hp,mk){
const G=E.g9,m=S.takes&&S.takes[E.id],len=m?m.len/m.sr:0,map=E.map;
const endT=map?VSM.warpTime(map,len):len;
G.secT=mk.map((k,j)=>[P[j],j+1<P.length?P[j+1]:endT]);
G.sx=G.secT.map(([a,b])=>[X(a),X(b)]);
G.X=X;
const k=G.fk>=0?G.fk:G.sel,s=G.sx[k];if(!s)return;
const lw=performance.now()-G.pulse<G9_PULSE?3:2;
g.fillStyle='rgba(255,211,90,.18)';g.fillRect(s[0],0,s[1]-s[0],Hp);
g.strokeStyle='#ffd35a';g.lineWidth=lw;g.strokeRect(s[0]+lw/2,lw/2,Math.max(1,s[1]-s[0]-lw),Hp-lw);
}
function g9PaintG3(E,g,a,X,Wp,Hp){
const pre=typeof g3PreOf==='function'?g3PreOf(a):0,post=typeof g3PostOf==='function'?g3PostOf(a):0;
const lift=(x0,x1)=>{x0=Math.max(0,x0);x1=Math.min(Wp,x1);if(x1<=x0)return;g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(28,30,34,.9)';g.fillRect(x0,0,x1-x0,Hp);g.restore();};
if(pre>0)lift(X(a.in-pre),X(a.in));
if(post>0)lift(X(a.out),X(a.out+post));
}
function g9PaintBar(E,mk){
const G=E.g9,cv=G.bcv,r=cv.getBoundingClientRect(),dpr=Math.min(3,window.devicePixelRatio||1);
const Wp=Math.max(1,Math.round(r.width)),Hp=Math.max(1,Math.round(r.height));
if(cv.width!==Wp*dpr||cv.height!==Hp*dpr){cv.width=Wp*dpr;cv.height=Hp*dpr;}
const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
g.fillStyle='#101318';g.fillRect(0,0,Wp,Hp);
const x=tkRef(E.r),a=x&&x.a,V=E.vw;if(!a||!V)return;
const buf=WP.ab?tkBuffer(E.id):tkHeard(E.id,a);
if(buf){
const key=wpBid(buf)+'|'+V.a+'|'+V.W+'|'+Wp;let pk=G.pk&&G.pk.key===key?G.pk.v:null;
if(!pk){const d=buf.getChannelData(0),sr=buf.sampleRate;pk=new Float32Array(Wp);for(let px=0;px<Wp;px++){const i0=Math.max(0,Math.floor((V.a+px/Wp*V.W)*sr)),i1=Math.min(d.length,Math.floor((V.a+(px+1)/Wp*V.W)*sr));let q=0;for(let i=i0,st=Math.max(1,(i1-i0)>>6);i<i1;i+=st){const v=d[i]<0?-d[i]:d[i];if(v>q)q=v;}pk[px]=q;}G.pk={key,v:pk};}
g.fillStyle='rgba(127,176,222,.30)';
for(let px=0;px<Wp;px++)if(pk[px]>0){const h=Math.max(1,Math.sqrt(pk[px])*(Hp-6));g.fillRect(px,Hp-2-h,1,h);}
}
const C=g9Ctx(E.id);if(!C)return;
const W=G.prevW?G.prevW.W:C.W,pv=G.prevW,{cells,extra,dash}=g9Cells(C,W);
const sx=g9SxFor(E,Wp),ff=G9.ff||(G9.ff=getComputedStyle(document.body).fontFamily);
const fN='600 13px '+ff;
const sel=G.fk>=0?G.fk:G.sel;
g.textBaseline='middle';
cells.forEach((c,j)=>{
const s=sx[j];if(!s||s[1]<0||s[0]>Wp)return;
const x0=Math.round(s[0]),x1=Math.round(s[1]);
g.fillStyle='#4a5466';g.fillRect(x0,0,1,Hp);
if(j===sel){const lw=performance.now()-G.pulse<G9_PULSE?3:2;g.fillStyle='rgba(255,211,90,.18)';g.fillRect(x0,0,x1-x0,Hp);g.strokeStyle='#ffd35a';g.lineWidth=lw;g.strokeRect(x0+lw/2,lw/2,Math.max(1,x1-x0-lw),Hp-lw);}
g.save();g.beginPath();g.rect(x0+1,0,Math.max(0,x1-x0-2),Hp);g.clip();
let xx=x0+4;const y=Hp/2;
const seg=(txt,col,al,dot)=>{g.globalAlpha=al;g.fillStyle=col;g.font=fN;g.fillText(txt,xx,y);const tw=g.measureText(txt).width;if(dot){g.fillStyle=col;for(let d=0;d<tw;d+=4)g.fillRect(xx+d,y+9,2,1);}xx+=tw;g.globalAlpha=1;};
if(c.s.length)c.s.forEach((i,n)=>{
const q=W[i],isNew=pv&&i>=pv.first&&i<=pv.last;
if(n)seg('·','#8b93a3',1);
const unsure=isNum(q.p)&&q.p<.6;
seg(q.x,isNew?'#ffe7a6':q.u?'#f2f4f8':'#c7d3e3',isNew? .6:unsure? .55:1,unsure);
});
else seg(c.kind==='mel'?'–':'·','#6c7484',1);
for(const i of c.over){seg('·','#8b93a3',1);seg(W[i].x,'#ff5c5c',1);}
if(j===cells.length-1)for(const e of extra){seg(' ','#000',0);seg(W[e.i].x,'#ff5c5c',1);}
g.restore();
});
for(const d of dash){
const xx=((E.map?VSM.warpTime(E.map,d.t):d.t)-V.a)/V.W*Wp;if(xx<-40||xx>Wp)continue;
g.font=fN;const tw=g.measureText(d.x).width;g.setLineDash([3,3]);g.strokeStyle='#f2f4f8';g.lineWidth=1;g.strokeRect(xx+.5,4.5,tw+8,Hp-9);g.setLineDash([]);
g.fillStyle='#f2f4f8';g.fillText(d.x,xx+4,Hp/2);
}
}
function g9InfoLine(E,mk){
const G=E.g9,m=S.takes&&S.takes[E.id];if(!m)return'';
if(!mk.length)return'Marken werden gesucht …';
if(typeof g9AsrBusy==='function'?g9AsrBusy():typeof g9RecBusy==='function'&&g9RecBusy()){if(G9.recMsg)return G9.recMsg;}
const k=G.sel;if(k<0||!mk[k])return'Abschnitt antippen';
const x=tkRef(E.r),a=x&&x.a,w=m.warp,map=E.map,len=m.len/m.sr;
const tA=map?VSM.warpTime(map,mk[k].t):mk[k].t,tB=map?VSM.warpTime(map,k+1<mk.length?mk[k+1].t:len):(k+1<mk.length?mk[k+1].t:len);
const t0=w?w.t0:wpT0(E.id,a),bpb=grid().beatsPerBar||4,beat=(tA-t0)/spb(),bar=Math.floor(beat/bpb+1e-6),bt=Math.floor(beat-bar*bpb+1e-6);
const C=g9Ctx(E.id),i=C?g9SylIdx(C.W,k):-1;
let s='Silbe '+(k+1)+' · Takt '+(bar+1)+'.'+(bt+1)+' · '+(tB-tA).toFixed(2).replace('.',',')+' s';
if(i>=0){const[aa,bb]=g9WordAt(C.W,i),q=C.W[i];s+=' · '+(isNum(q.p)&&q.p<.6?'unsicher · ':'')+C.W.slice(aa,bb+1).map(z=>z.x).join('');}
if(C&&C.W.length&&g9SylMode(C.lang)==='einfach')s+=' · Silbentrennung vereinfacht';
if(C){const nm=C.W.filter(q=>q.nm).length;if(nm)s+=' · '+nm+(nm===1?' Silbe':' Silben')+' ohne Marke';}
return s;
}
function g9AfterPaint(E,mk){
const G=E.g9;if(!G)return;
g9PaintBar(E,mk);
wpInfoTxt(g9InfoLine(E,mk));
E.tx.classList.add('on');
}
function g9Dock(){
const E=WP.ed,G=E&&E.g9,sh=EL.wpSheet;if(!G)return;
const f=G.field,foc=document.activeElement===f,vv=window.visualViewport,ih=window.innerHeight;
const vis=G9.kb!=null?G9.kb:vv?vv.height:ih,top0=G9.kb!=null?0:vv?vv.offsetTop:0;
const on=foc&&vis<ih-120;
if(!on){if(G.dock){G.dock=null;g9Undock(sh);sh.classList.toggle('hap',!!UI.haptics);requestAnimationFrame(()=>{g9Fit(E);wpPaint();});}return;}
const land=window.innerWidth>ih,H=land?(vis>=118?118:88):(vis>=300?300:vis>=250?250:200);
const cls=land?'q'+H:'d'+H;
if(!G.dock||G.dock.cls!==cls){g9Undock(sh);sh.classList.add('g9dock',cls);}
sh.classList.toggle('hap',false);
Object.assign(sh.style,{top:Math.round(top0+vis-H)+'px',left:'0px',width:window.innerWidth+'px',height:H+'px'});
const was=G.dock;G.dock={H,cls,vis};
try{const se=document.scrollingElement||document.documentElement;if(se.scrollTop)se.scrollTop=0;if(window.scrollY)window.scrollTo(0,0);}catch(e){}
if(!was||was.cls!==cls)requestAnimationFrame(()=>{g9Fit(E);wpPaint();});
}
function g9TextSheet(anchor){
const E=WP.ed;if(!E||!E.g9)return;
const id=E.id,C=g9Ctx(id);if(!C)return;
if(E.g9.dirty)g9Accept(E,'blur');
const lines=[];let cur=null,wd=null;
for(const q of C.W){if(q.w===2||!cur){cur=[];lines.push(cur);}if(q.w||!wd||!cur.length){wd=[q.x];cur.push(wd);}else wd.push(q.x);}
const txt=lines.map(l=>l.map(w=>g9Show(w,C.lang)).join(' ')).join('\n');
let lang=C.m.ly?C.lang:'auto';
openPop(anchor,p=>{
guardTouch(p);p.classList.add('g9txt');
p.innerHTML=`<h4>Ganzer Text</h4><textarea class="g9ta" rows="6" maxlength="20000" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Songtext" placeholder="Songtext einfügen">${esc(txt)}</textarea>`+
`<div class="qnote">Zeilen = Atempausen. Silben trennt die App; eigene Bindestriche gelten.</div>`+
`<div class="g9lr"><div class="seg g9lang"><button data-l="de">Deutsch</button><button data-l="en">Englisch</button><button data-l="auto">Auto</button></div>`+
`<button class="mbtn rb g9ok" data-a="ok">✓ Verteilen</button></div>`;
const ta=p.querySelector('.g9ta'),seg=p.querySelector('.g9lang');
const paintL=()=>seg.querySelectorAll('button').forEach(b=>{const on=b.dataset.l===lang;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));});
paintL();
seg.addEventListener('click',e=>{const b=e.target.closest('button[data-l]');if(b){lang=b.dataset.l;paintL();}});
ta.addEventListener('pointerdown',e=>e.stopPropagation());ta.addEventListener('touchstart',e=>e.stopPropagation(),{passive:true});
on(ta,'focus',()=>popDock(p,true));on(ta,'blur',()=>setTimeout(()=>popDock(p),50));
const lang0=lang;
onTap(p,()=>{const v=ta.value;closePop();if(v===txt&&lang===lang0&&C.W.length)return;wpInfoTxt('Verteilen …');g9SetAsync(id,{op:'text',text:v,lang}).then(r=>{if(r&&r.ok){if(WP.ed&&WP.ed.g9&&WP.ed.id===id){g9Fill(WP.ed);wpPaint();}toast(r.toast,{label:'Rückgängig',fn:()=>undo()});}else if(WP.ed)wpPaint();},e=>logErr(e));},'button[data-a="ok"]');
},{name:'g9text'});
popDock(UI.pop&&UI.pop.el);
}
function g9RecSheet(anchor){
const E=WP.ed,rc=g9Rec();if(!E||!E.g9||!rc)return;
const id=E.id,C=g9Ctx(id),has=!!(C&&C.W.length),first=!(rc.cached&&rc.cached());
const pf=(typeof stProf==='function'&&stProf())||{},pg=pf.g9||{};
let lang=pg.lang||'auto',auto=pg.auto!==false;
openPop(anchor,p=>{
guardTouch(p);p.classList.add('g9rs');
const sz=rc.size?rc.size():{mb:80};
p.innerHTML=`<h4>${first?'Worte erkennen':'Erkennen'}</h4>`+
(first?`<div class="qnote">Worte erkennen: lädt einmal ein Sprachmodell (≈ ${Math.round(sz.mb||80)} MB) auf dieses Gerät. Danach ohne Internet. Der Gesang bleibt auf dem Gerät.</div>`
:`<div class="qnote">Sprachmodell auf diesem Gerät: ${Math.round(sz.mb||0)} MB <button class="rb g9rm" data-a="rm">Entfernen</button></div>`)+
`<div class="qnote g9free"></div>`+(/[?&]g9diag=1/.test(location.search)&&typeof G9A==='object'?`<div class="qnote g9diag">${esc((G9.sm.how||'?')+' · '+g9AsrMB(G9.sm.bytes||0)+' MB · Start '+(G9.sm.initMs||'–')+' ms · '+G9A.net.length+' Abrufe, 0 B hoch · '+G9A.diag.slice(-3).join(' · '))}</div>`:'')+
`<div class="seg g9lang"><button data-l="auto">Auto</button><button data-l="de">Deutsch</button><button data-l="en">Englisch</button></div>`+
`<label class="g9auto"><input type="checkbox" ${auto?'checked':''}> Neue Aufnahmen automatisch erkennen</label>`+
`<div class="savrow">`+(first?`<button class="mbtn rb" data-a="go">Laden und erkennen</button><button class="mbtn rb" data-a="no">Abbrechen</button>`
:has?`<button class="mbtn rb" data-a="fill">Lücken füllen</button><button class="mbtn rb" data-a="all">Alles ersetzen</button>`:`<button class="mbtn rb" data-a="all">Erkennen</button>`)+`</div>`;
try{if(navigator.storage&&navigator.storage.estimate)navigator.storage.estimate().then(es=>{const fr=p.querySelector('.g9free');if(fr&&es&&es.quota)fr.textContent='Freier Platz ≈ '+Math.round((es.quota-(es.usage||0))/1048576)+' MB'+(first?' · WLAN empfohlen':'');},()=>{});}catch(e){}
const seg=p.querySelector('.g9lang'),paintL=()=>seg.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.l===lang));
paintL();seg.addEventListener('click',e=>{const b=e.target.closest('button[data-l]');if(b){lang=b.dataset.l;paintL();}});
const cb=p.querySelector('.g9auto input');cb.addEventListener('change',()=>{auto=cb.checked;});
onTap(p,bt=>{
const a=bt.dataset.a;closePop();
try{if(typeof stProf==='function'){const P=stProf();if(P){P.g9=Object.assign({},P.g9,{auto,lang});if(typeof stProfSave==='function')stProfSave();}}}catch(e){logErr(e);}
if(a==='rm'){Promise.resolve(rc.remove&&rc.remove()).then(()=>toast('Sprachmodell entfernt'));return;}
if(a==='no')return;
g9RecRunUi(id,{lang,mode:a==='fill'?'fill':'all'});
},'button[data-a]');
},{name:'g9rec'});
}
async function g9RecRunUi(id,o){
const rc=g9Rec();if(!rc)return null;
try{G9.saves++;if(typeof saveNow==='function')saveNow();}catch(e){}
wpInfoTxt('Erkennen …');
let res;try{res=await rc.recognize(id,{lang:o.lang,mode:o.mode});}catch(e){logErr(e);wpInfoTxt('Erkennen fehlgeschlagen');return null;}
if(!res||!res.words||res.applied)return res;
const C=g9Ctx(id,true);if(!C||!C.mk.length)return res;
const L=res.lang==='en'?'en':'de',words=res.words.map(w=>({text:w.text!=null?w.text:w.w,start:w.start!=null?w.start:w.a,end:w.end!=null?w.end:w.b,p:w.p}));
const s=G9E.silben(g9K(),words,L,C.mk,C.F,C.ly,o.mode==='fill'?'luecken':'alles');
g9CommitS(C,s,'Erkennen',{src:'erkannt',lang:L});
const ns=words.filter(w=>isNum(w.p)&&w.p<.6).length;
wpInfoTxt(words.length+' Wörter erkannt'+(ns?' · '+ns+' unsicher':''));
if(WP.ed&&WP.ed.g9&&WP.ed.id===id){g9Fill(WP.ed);wpPaint();}
return res;
}
function g9InfoApi(){
const E=WP.ed,G=E&&E.g9;
const kts=(G9.kts||[]).slice().sort((a,b)=>a-b);
return{loaded:G9.loaded,ms:+G9.ms.toFixed(2),ph:!!(WP.ed&&g9SylMode((g9Ctx(WP.ed.id)||{}).lang)==='einfach'),syl:{de:g9SylMode('de'),en:g9SylMode('en'),err:G9.sylFail||null},kern:g9K().VERSION,sm:Object.assign({},G9.sm),job:G9.job.size,hold:G9.hold,auto:G9.auto.size,rec:!!g9Rec(),
mem:{wasm:null,model:null},kt:{med:kts.length?kts[kts.length>>1]:null,max:kts.length?kts[kts.length-1]:null,n:kts.length},
ed:G?{sel:G.sel,fk:G.fk,prev:G.prevW?g9BuildS(G.prevW.W,wpMarks(E.id)||[]):null,dock:G.dock?Object.assign({},G.dock):null,kb:G9.kb,field:G.field.value,dirty:G.dirty,focus:document.activeElement===G.field,
short:G.tl.classList.contains('short'),hap:EL.wpSheet.classList.contains('hap'),zoom:E.zoom,why:Object.assign({},G.why)}:null};
}
function g9GeomApi(){
const E=WP.ed,G=E.g9,r=E.cv.getBoundingClientRect(),br=G.bcv.getBoundingClientRect(),R2=n=>{const q=n.getBoundingClientRect();return{x:q.left,y:q.top,w:q.width,h:q.height};};
return{wave:{x:r.left,y:r.top,w:r.width,h:r.height},bar:{x:br.left,y:br.top,w:br.width,h:br.height},sheet:R2(EL.wpSheet),field:R2(G.field),
sx:G.sx.map(s=>[r.left+s[0],r.left+s[1]]),btn:Object.fromEntries([['prev',G.bp],['ins',G.bi],['next',G.bn],['sl',G.sl],['sr',G.sr],['mg',G.bm],['sp',G.bs],['tx',G.bt],['x',G.bx],['rec',G.rb],['text',E.tx]].map(([k,n])=>[k,n&&n.offsetParent?R2(n):null]))};
}
const G9E=g9ErkMake();
function g9AsrSimSet(fn,o){G9.asr=typeof fn==='function'?fn:null;G9.asrO=o||{};g9RecDock();if(!G9.asr&&typeof g9AsrDock==='function'){g9AsrDock();g9RbPaint();}return!!G9.asr;}
function g9RecDock(){
G9.rec=G9.asr?{cached:()=>true,size:()=>({how:G9.sm.how||'wasm',mb:0}),recognize:(id,o)=>g9RecJob(id,o||{}),remove:async()=>{},stop:()=>g9RecStop()}:null;
if(G9.asr)G9.sm=Object.assign({},G9.sm,{state:'ready',how:G9.sm.how||'wasm'});
const E=WP.ed;if(E&&E.g9&&E.g9.rb)E.g9.rb.hidden=!G9.rec;
}
function g9ErkWorker(){
if(G9.w)return G9.w;
try{
const src=g9ErkMake.toString()+'\nconst E = g9ErkMake();onmessage = e => { const m = e.data; try { const p = E.plan(m.x, m.sr, m.o); const r = {win: p.win, map: p.map, segs: p.segs, L: p.L, chunks: p.chunks, lo: p.lo, hi: p.hi, st: p.st}; postMessage({id: m.id, r}, [p.st.buffer]); } catch (err) { postMessage({id: m.id, err: String(err && err.message || err)}); } };';
const u=URL.createObjectURL(new Blob([src],{type:'application/javascript'}));
G9.w=new Worker(u);setTimeout(()=>{try{URL.revokeObjectURL(u);}catch(e){}},30000);
G9.wq=new Map();G9.wid=G9.wid|0;
G9.w.onmessage=e=>{const q=G9.wq.get(e.data.id);if(!q)return;G9.wq.delete(e.data.id);if(e.data.err)q.no(new Error(e.data.err));else q.ok(e.data.r);};
G9.w.onerror=e=>{for(const q of G9.wq.values())q.no(new Error('worker'));G9.wq.clear();try{e.preventDefault();}catch(x){}};
}catch(e){G9.w=null;}
return G9.w;
}
function g9ErkKill(why){
if(G9.w){try{G9.w.terminate();}catch(e){}for(const q of(G9.wq||new Map()).values())q.no(new Error(why||'gestoppt'));if(G9.wq)G9.wq.clear();G9.w=null;G9.killAt=performance.now();}
}
function g9Plan(x,sr){
const w=g9ErkWorker();
if(!w)return Promise.resolve().then(()=>G9E.plan(x,sr));
return new Promise((ok,no)=>{const id=++G9.wid,c=new Float32Array(x);G9.wq.set(id,{ok,no});try{w.postMessage({id,x:c,sr},[c.buffer]);}catch(e){G9.wq.delete(id);no(e);}});
}
function g9ProjReset(){g9ErkKill('Projekt');if(typeof g9AsrKill==='function'&&G9.sm.state==='ready')g9AsrKill('Projekt');for(const j of G9.job.values()){j.stop=true;j.gen++;if(!j.done){j.done=true;j.res({applied:true,words:[],stopped:true});}}G9.job.clear();G9.auto.clear();if(G9.autoQ)G9.autoQ.length=0;G9.view.clear();G9.feat.clear();G9.ctx=null;}
const g9RecBusy=()=>[...G9.job.values()].some(j=>!j.done);
function g9RecMsg(t){G9.recMsg=t;const E=WP.ed;if(E&&E.g9)wpInfoTxt(g9InfoLine(E,wpMarks(E.id)||[]));if(typeof g9RbPaint==='function')g9RbPaint();}
function g9RecJob(id,o){
let j=G9.job.get(id);
if(j&&!j.done){j.o=Object.assign(j.o,o);if(!o.auto)j.o.auto=false;return j.p;}
j={id,o,phase:'warten',next:0,words:[],p:null,done:false,gen:0,t0:performance.now(),pl:null,lang:null};
j.p=new Promise(res=>{j.res=res;});
G9.job.set(id,j);
g9RecGo(j);
return j.p;
}
async function g9RecGo(j){
if(j.done||j.running)return;
if(G9.hold||g9MicBusy()){j.phase='wartet';g9RecMsg('Erkennen wartet (Aufnahme)');if(!G9.hold)g9MicOn();return;}
if(!G9.asr){g9RecEnd(j,'kein Sprachmodell');return;}
const gen=++j.gen;j.running=true;
try{
try{G9.saves++;if(typeof saveNow==='function')saveNow();}catch(e){}
if(!j.pl){
j.phase='vorstufe';
tkLoad(j.id);const wt=TK.wait.get(j.id);if(wt)await wt;
if(gen!==j.gen||j.stop||G9.hold)return;
const b=g9FeatSrc(j.id);if(!b)throw new Error('kein Take');
j.pl=await g9Plan(b.getChannelData(0),b.sampleRate);
if(gen!==j.gen)return;
}
if(!wpMarks(j.id)){await wpDetect(j.id);if(gen!==j.gen||j.stop)return;}
const pl=j.pl,n=pl.win.length;
j.lang=j.lang||(j.o.lang==='de'||j.o.lang==='en'?j.o.lang:null);
for(let k=j.next;k<n;k++){
if(gen!==j.gen||j.stop)return;
j.phase='fenster';g9RecMsg('Erkennen … '+(k+1)+'/'+n+' · '+Math.round(k/n*100)+' %');
const w=pl.win[k],x=pl.st.subarray(Math.round(w.a*G9E.FS),Math.round(w.b*G9E.FS));
const r=await G9.asr(x,{k,lang:j.lang||'auto',auto:!!j.o.auto,a:w.a,b:w.b,toTake:s=>G9E.streamToTake(pl.map,s),toStream:t=>G9E.takeToStream(pl.map,t)});
if(gen!==j.gen||j.stop)return;
if(!j.lang)j.lang=r&&(r.lang==='en'||r.lang==='de')?r.lang:'de';
j.words[k]=(r&&r.words)||[];j.next=k+1;
}
g9RecEnd(j);
}catch(e){if(gen===j.gen&&!j.stop){logErr(e);g9RecEnd(j,String(e&&e.message||e));}}
finally{if(gen===j.gen)j.running=false;}
}
function g9RecEnd(j,err){
if(j.done)return;j.done=true;j.running=false;
const res={applied:true,words:[],ms:Math.round(performance.now()-j.t0),how:G9.sm.how||'wasm',chunks:j.pl?j.pl.win.length:0,lang:j.lang||'de',err:err||null,stopped:!!j.stop,lo:j.pl?j.pl.lo:0,hi:j.pl?j.pl.hi:0};
try{
if(j.pl&&j.words.length){
const z=G9E.zurueck(j.words,j.pl);res.words=z.words;res.drop=z.drop;
const m=S.takes&&S.takes[j.id],mk=wpMarks(j.id);
if(m&&mk&&mk.length&&z.words.length){
const C=g9Ctx(j.id,true),K=g9K();
const typing=WP.ed&&WP.ed.id===j.id&&WP.ed.g9&&(WP.ed.g9.dirty||WP.ed.g9.typed);
if(j.o.auto&&(m.ly||m.lyrics||typing)){res.discard=true;g9RecMsg('Erkennung verworfen – Text schon da');}
else{
const s=G9E.silben(K,z.words,res.lang,C.mk,C.F,C.ly,j.o.mode==='fill'?'luecken':'alles');
if(j.o.auto){g9PutLy(m,s,res.lang,'erkannt');G9.view.delete(j.id);G9.auto.set(j.id,{ly:m.ly?JSON.parse(JSON.stringify(m.ly)):null,lyrics:m.lyrics||null});markDirty();UI.dirty.all=true;}
else g9CommitS(C,s,'Erkennen',{src:'erkannt',lang:res.lang});
const ns=z.words.filter(w=>isNum(w.p)&&w.p<.6).length;
g9RecMsg((j.stop?'gestoppt · ':'')+z.words.length+' Wörter erkannt'+(ns?' · '+ns+' unsicher':''));
if(WP.ed&&WP.ed.id===j.id){if(WP.ed.g9)g9Refill(WP.ed);else wpPaint();}
}
}
}else g9RecMsg(err?'Erkennen fehlgeschlagen':j.stop?'gestoppt':'keine Wörter erkannt');
}catch(e){logErr(e);res.err=String(e&&e.message||e);}
G9.job.delete(j.id);if(typeof g9RbPaint==='function')g9RbPaint();
j.res(res);
setTimeout(g9AutoPump,0);
}
function g9RecStop(){
const t0=performance.now();g9ErkKill('gestoppt');if(typeof g9AsrKill==='function')g9AsrKill('gestoppt');
let n=0;for(const j of G9.job.values())if(!j.done){j.stop=true;j.gen++;n++;g9RecEnd(j);}
G9.stopMs=performance.now()-t0;
return n>0;
}
function g9RecHold(){
let any=false;for(const j of G9.job.values())if(!j.done){any=true;j.gen++;j.running=false;j.phase='wartet';}
g9ErkKill('Aufnahme');if(any&&typeof g9AsrKill==='function'&&G9.sm.state==='ready')g9AsrKill('Aufnahme');G9.holdKill=performance.now();
if(any)g9RecMsg('Erkennen wartet (Aufnahme)');
}
function g9RecResume(){for(const j of G9.job.values())if(!j.done)g9RecGo(j);g9AutoPump();}
function g9RecRun(id,o){return g9RecRunUi(id,o||{});}
function g9AutoOn(){try{const P=typeof stProf==='function'?stProf():null;return!(P&&P.g9&&P.g9.auto===false);}catch(e){return true;}}
function g9AutoQueue(id){if(!G9.rec||!g9AutoOn()||(G9.rec.cached&&!G9.rec.cached()))return false;(G9.autoQ||(G9.autoQ=[])).push(id);setTimeout(g9AutoPump,0);return true;}
function g9AutoPump(){
const q=G9.autoQ;if(!q||!q.length||!G9.rec||g9RecBusy()||(typeof g9AsrBusy==='function'&&g9AsrBusy()))return;
if(G9.hold||g9MicBusy()||R.playing){clearTimeout(G9.autoT);G9.autoT=setTimeout(g9AutoPump,500);return;}
if(G9.asr===g9AsrRun&&!G9A.scan){clearTimeout(G9.autoT);G9.autoT=setTimeout(g9AutoPump,300);return;}
if(G9.rec.cached&&!G9.rec.cached()){q.length=0;return;}
while(q.length){
const id=q.shift(),m=S.takes&&S.takes[id];
if(!m||m.ly||m.lyrics||!g9AutoOn())continue;
const pf=(typeof stProf==='function'&&stProf())||{},lang=(pf.g9&&pf.g9.lang)||'auto';
g9RecJob(id,{auto:true,lang,mode:'all'});
return;
}
}
const G9A={
CACHE:'synq-g9-asr-v1',
MODEL:'onnx-community/whisper-base_timestamped',REV:'608c49e61301901684bc36cac8f74b95ff6b5a8e',
HF:'https://huggingface.co/',
LIB:'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.1/dist/transformers.min.js',
ORT:'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.0-dev.20260914-8d85527a0/dist/',
IDLE:180000,
w:null,q:new Map(),qid:0,ready:null,loadP:null,net:[],diag:[],idleT:0
};
G9A.FILES=[
['lib',586230,'8d6716d9086f57c30a4bf367dba61b887593573c770c454465e8019b2703e743','wg'],
['ort-wasm-simd-threaded.mjs',24381,'c57ca56328877353a575e51bbca6f18450027d6c9bf2307a2cb2c41363b4de9f','w'],
['ort-wasm-simd-threaded.wasm',14264838,'06ba057753da3847e4c24f02d91ab133455b0817c69a44993a9a53a2146df9e3','w'],
['ort-wasm-simd-threaded.asyncify.mjs',53057,'0966b6105cd936744498aa60df7a22cbd47af3374dbc64a9ab561c08a71e3611','g'],
['ort-wasm-simd-threaded.asyncify.wasm',26861777,'49871f5a4409519797e127440868a6d1923339d9185907f301a5b2a1d90af082','g'],
['config.json',2243,'f4d0608f7d918166da7edb3e188de5ef1bfe70d9802e785d271fd88111e9cf4b','wg'],
['generation_config.json',3832,'61070cf8de25b1e9256e8e102ded49d8d24a8369ed36ef84fdf21549e68125a0','wg'],
['preprocessor_config.json',339,'a6a76d28c93edb273669eb9e0b0636a2bddbb1272c3261e47b7ca6dfdbac1b8d','wg'],
['tokenizer.json',2480466,'27fc476bfe7f17299480be2273fc0608e4d5a99aba2ab5dec5374b4482d1a566','wg'],
['tokenizer_config.json',282682,'2e036e4dbacfdeb7242c7d4ec4149f4a16e86026048f94d1637e3a8ee9c6a573','wg'],
['onnx/encoder_model_quantized.onnx',23159167,'2714484ebe1bae7c1646e8eadb768bb9d415cf11763466d21f23039a29c62e6f','w'],
['onnx/encoder_model_fp16.onnx',41270731,'2d31aa4b0c8c74c2e49a5c8d8a5640e38e75aac493cf15290f8c1466ee8c1845','g'],
['onnx/decoder_model_merged_quantized.onnx',53712708,'cf9a8d5bcddc0917a0078135b484cedcaf44f28909cd91910abd29dced9171db','wg']
].map(([f,n,h,ways])=>({f,n,h,ways,u:f==='lib'?G9A.LIB:f.startsWith('ort-')?G9A.ORT+f:G9A.HF+G9A.MODEL+'/resolve/'+G9A.REV+'/'+f}));
const g9AsrSet=how=>G9A.FILES.filter(x=>x.ways.includes(how==='webgpu'?'g':'w'));
const g9AsrMB=n=>Math.round(n/1048576);
function g9AsrWorkerMain(){
let CA=null,T=null,P=null,HOW=null,LANG=null;
const hex=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('');
const cache=async name=>CA||(CA=await caches.open(name));
const net=(u,m,n)=>postMessage({op:'net',u:String(u).slice(0,160),m,n});
async function load(m){
const ca=await cache(m.cache);let got=0;
const total=m.files.reduce((s,x)=>s+x.n,0);
for(const x of m.files){
if(await ca.match(x.u)){got+=x.n;postMessage({op:'prog',id:m.id,got,total});continue;}
const r=await fetch(x.u,{credentials:'omit'});net(x.u,'GET',x.n);
if(!r.ok||!r.body)throw new Error('Laden fehlgeschlagen ('+r.status+'): '+x.f);
const buf=new Uint8Array(x.n),rd=r.body.getReader();let o=0,last=0;
for(;;){
const{done,value}=await rd.read();if(done)break;
if(o+value.length>x.n)throw new Error('Datei zu groß: '+x.f);
buf.set(value,o);o+=value.length;
const now=performance.now();if(now-last>200){last=now;postMessage({op:'prog',id:m.id,got:got+o,total});}
}
if(o!==x.n)throw new Error('Datei unvollständig: '+x.f);
const h=hex(await crypto.subtle.digest('SHA-256',buf));
if(h!==x.h)throw new Error('Prüfsumme falsch: '+x.f);
await ca.put(x.u,new Response(buf,{headers:{'content-type':x.f.endsWith('.wasm')?'application/wasm':x.f.endsWith('js')||x.f==='lib'?'text/javascript':'application/octet-stream','content-length':String(x.n)}}));
got+=x.n;postMessage({op:'prog',id:m.id,got,total});
}
return{got,total};
}
async function blobOf(u,type){const r=await CA.match(u);if(!r)throw new Error('fehlt im Cache: '+u.split('/').pop());return URL.createObjectURL(new Blob([await r.arrayBuffer()],{type}));}
async function init(m){
if(P&&HOW===m.how)return{how:HOW};
await cache(m.cache);
if(!T)T=await import(await blobOf(m.lib,'text/javascript'));
const E=T.env;
E.allowLocalModels=false;E.allowRemoteModels=true;
E.fetch=async u=>{throw new Error('nicht im Cache: '+String(u).split('/').pop());};
E.remotePathTemplate='{model}/resolve/'+m.rev+'/';
E.useBrowserCache=false;E.useCustomCache=true;E.useWasmCache=false;
E.customCache={match:k=>CA.match(k),put:async()=>{}};
const ow=E.backends.onnx.wasm,sfx=m.how==='webgpu'?'.asyncify':'';
ow.wasmPaths={mjs:await blobOf(m.ort+'ort-wasm-simd-threaded'+sfx+'.mjs','text/javascript'),wasm:await blobOf(m.ort+'ort-wasm-simd-threaded'+sfx+'.wasm','application/wasm')};
ow.numThreads=1;ow.proxy=false;
const o=m.how==='webgpu'
?{revision:m.rev,device:{encoder_model:'webgpu',decoder_model_merged:'wasm'},dtype:{encoder_model:'fp16',decoder_model_merged:'q8'}}
:{revision:m.rev,device:'wasm',dtype:{encoder_model:'q8',decoder_model_merged:'q8'}};
if(P){try{await P.dispose();}catch(e){}P=null;}
P=await T.pipeline('automatic-speech-recognition',m.model,o);
HOW=m.how;
const g=P.model.generation_config||{};LANG={sot:g.decoder_start_token_id||50258,de:(g.lang_to_id||{})['<|de|>']||50261,en:(g.lang_to_id||{})['<|en|>']||50259};
return{how:HOW};
}
async function detect(x){
const f=await P.processor(x);
const ids=new T.Tensor('int64',BigInt64Array.from([BigInt(LANG.sot)]),[1,1]);
const out=await P.model({input_features:f.input_features,decoder_input_ids:ids});
const lg=out.logits,V=lg.dims[lg.dims.length-1],d=lg.data,off=d.length-V;
return Number(d[off+LANG.de])>=Number(d[off+LANG.en])?'de':'en';
}
async function run(m){
const t0=performance.now(),x=m.x;
const lang=m.lang==='de'||m.lang==='en'?m.lang:await detect(x);
const t1=performance.now();
const r=await P(x,{return_timestamps:'word',language:lang,task:'transcribe',max_new_tokens:Math.min(440,Math.ceil(x.length/16000*6)+16)});
const words=[];
for(const c of(r&&r.chunks)||[]){
const t=String(c.text||'').trim();if(!t)continue;
const a=c.timestamp&&isFinite(c.timestamp[0])?c.timestamp[0]:null;if(a==null)continue;
const b=c.timestamp[1]!=null&&isFinite(c.timestamp[1])&&c.timestamp[1]>a?c.timestamp[1]:a+0.3;
words.push({text:t,start:a,end:b});
}
return{words,lang,text:r&&r.text||'',ms:Math.round(performance.now()-t0),msLang:Math.round(t1-t0)};
}
onmessage=async e=>{
const m=e.data;
try{
const r=m.op==='load'?await load(m):m.op==='init'?await init(m):m.op==='run'?await run(m):null;
postMessage({op:'ok',id:m.id,r});
}catch(err){postMessage({op:'err',id:m.id,err:String(err&&err.message||err)});}
};
}
function g9AsrWorker(){
if(G9A.w)return G9A.w;
const u=URL.createObjectURL(new Blob(['('+g9AsrWorkerMain.toString()+')();'],{type:'text/javascript'}));
const w=G9A.w=new Worker(u,{type:'module',name:'g9-asr'});setTimeout(()=>{try{URL.revokeObjectURL(u);}catch(e){}},30000);
G9A.ready=null;
w.onmessage=e=>{
const m=e.data;
if(m.op==='net'){G9A.net.push({url:m.u,method:m.m,bytes:m.n});return;}
const q=G9A.q.get(m.id);if(!q)return;
if(m.op==='prog'){if(q.prog)q.prog(m.got,m.total);return;}
G9A.q.delete(m.id);if(m.op==='err')q.no(new Error(m.err));else q.ok(m.r);
};
w.onerror=e=>{try{e.preventDefault();}catch(x){}g9AsrKill('Worker-Fehler: '+(e&&e.message||''));};
return w;
}
function g9AsrCall(op,o,prog,tr){
const w=g9AsrWorker();clearTimeout(G9A.idleT);
return new Promise((ok,no)=>{
const id=++G9A.qid;G9A.q.set(id,{ok,no,prog});
try{w.postMessage(Object.assign({op,id},o),tr||[]);}catch(e){G9A.q.delete(id);no(e);}
}).finally(()=>{if(!G9A.q.size){clearTimeout(G9A.idleT);G9A.idleT=setTimeout(()=>{if(!G9A.q.size&&!g9RecBusy())g9AsrKill('ruht');},G9A.IDLE);}});
}
function g9AsrKill(why){
const w=G9A.w;if(!w)return false;
G9A.w=null;G9A.ready=null;clearTimeout(G9A.idleT);
try{w.terminate();}catch(e){}
for(const q of G9A.q.values())q.no(new Error(why||'gestoppt'));G9A.q.clear();
if(G9.sm.state==='loading')G9.sm=Object.assign({},G9.sm,{state:'none'});
else if(G9.sm.state==='ready'||G9.sm.state==='starting')G9.sm=Object.assign({},G9.sm,{state:'cached'});
g9RbPaint();
return true;
}
async function g9AsrHow(){
if(G9.sm.how)return G9.sm.how;
let how='wasm';
try{
const want=new URLSearchParams(location.search).get('g9how');
if(want==='wasm'||want==='webgpu')how=want;
else if(localStorage.getItem('synq-g9-asr-how')!=='wasm'&&navigator.gpu){
const ad=await navigator.gpu.requestAdapter();
if(ad&&ad.features&&ad.features.has('shader-f16'))how='webgpu';
}
}catch(e){}
const st=await g9AsrScan();
if(!st.full[how]&&st.full[how==='webgpu'?'wasm':'webgpu'])how=how==='webgpu'?'wasm':'webgpu';
G9.sm=Object.assign({},G9.sm,{how});
return how;
}
async function g9AsrScan(){
const r={bytes:0,have:new Set(),full:{wasm:false,webgpu:false}};
try{
if(!(await caches.has(G9A.CACHE)))return r;
const ca=await caches.open(G9A.CACHE),ks=await ca.keys();
const by=new Map(G9A.FILES.map(x=>[x.u,x])),seen=new Set();
for(const k of ks){const x=by.get(k.url);if(x){seen.add(x.u);r.bytes+=x.n;}else{const q=await ca.match(k);if(q)r.bytes+=(await q.blob()).size;}}
r.have=seen;r.full.wasm=g9AsrSet('wasm').every(x=>seen.has(x.u));r.full.webgpu=g9AsrSet('webgpu').every(x=>seen.has(x.u));
}catch(e){}
return r;
}
async function g9AsrRefresh(){
const st=await g9AsrScan(),how=G9.sm.how||'wasm';
G9A.scan=st;
const full=st.full[how];
if(G9.sm.state!=='loading'&&G9.sm.state!=='starting'&&G9.sm.state!=='ready')G9.sm=Object.assign({},G9.sm,{state:full?'cached':'none'});
G9.sm=Object.assign({},G9.sm,{bytes:st.bytes,rev:G9A.REV});
try{if(full)localStorage.setItem('synq-g9-asr','1');else localStorage.removeItem('synq-g9-asr');}catch(e){}
return st;
}
async function g9AsrEnsure(noLoad){
if(G9A.ready)return G9A.ready;
if(G9A.loadP)return G9A.loadP;
const p=G9A.loadP=(async()=>{
const how=await g9AsrHow(),files=g9AsrSet(how);
const st=await g9AsrRefresh();
if(!st.full[how]){
if(noLoad)throw new Error('Sprachmodell nicht auf dem Gerät');
G9.sm=Object.assign({},G9.sm,{state:'loading',got:0,total:files.reduce((s,x)=>s+x.n,0)});g9RbPaint();
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();}catch(e){}
g9RecMsg('Sprachmodell lädt … 0/'+g9AsrMB(G9.sm.total)+' MB');
await g9AsrCall('load',{cache:G9A.CACHE,files:files.map(x=>({u:x.u,n:x.n,h:x.h,f:x.f}))},(got,total)=>{
G9.sm=Object.assign({},G9.sm,{got,total});g9RecMsg('Sprachmodell lädt … '+g9AsrMB(got)+'/'+g9AsrMB(total)+' MB · '+Math.round(got/total*100)+' %');
});
await g9AsrRefresh();
}
G9.sm=Object.assign({},G9.sm,{state:'starting'});g9RecMsg('Sprachmodell startet …');
const t0=performance.now();
try{await g9AsrCall('init',{cache:G9A.CACHE,how,lib:G9A.LIB,ort:G9A.ORT,model:G9A.MODEL,rev:G9A.REV});}
catch(e){
if(how!=='webgpu'||!G9A.w)throw e;
G9A.loadP=null;await g9AsrToWasm(e);
return g9AsrEnsure(noLoad);
}
G9.sm=Object.assign({},G9.sm,{state:'ready',initMs:Math.round(performance.now()-t0)});g9RbPaint();
return true;
})();
G9A.ready=null;
try{await p;G9A.ready=p;return true;}
catch(e){if(G9.sm.state==='loading'||G9.sm.state==='starting')G9.sm=Object.assign({},G9.sm,{state:G9.sm.state==='starting'?'cached':'none'});g9AsrRefresh().then(g9RbPaint,()=>{});throw e;}
finally{if(G9A.loadP===p)G9A.loadP=null;g9RbPaint();}
}
async function g9AsrToWasm(e){
try{localStorage.setItem('synq-g9-asr-how','wasm');}catch(x){}
G9A.diag.push('webgpu: '+String(e&&e.message||e).slice(0,120));
g9AsrKill('Weg');G9.sm=Object.assign({},G9.sm,{how:'wasm',state:'none'});G9A.ready=null;
try{const ca=await caches.open(G9A.CACHE);await Promise.all(G9A.FILES.filter(x=>x.ways==='g').map(x=>ca.delete(x.u)));}catch(x){}
}
async function g9AsrRun(x,o){
const noLoad=!!(o&&o.auto);
await g9AsrEnsure(noLoad);
let c=new Float32Array(x),r;
try{r=await g9AsrCall('run',{x:c,lang:o.lang},null,[c.buffer]);}
catch(e){
if(G9.sm.how!=='webgpu'||!G9A.w)throw e;
await g9AsrToWasm(e);await g9AsrEnsure(noLoad);c=new Float32Array(x);
r=await g9AsrCall('run',{x:c,lang:o.lang},null,[c.buffer]);
}
G9A.diag.push(G9.sm.how+' Fenster '+(o.k+1)+': '+r.ms+' ms'+(r.msLang?' (Sprache '+r.msLang+' ms)':''));
if(G9A.diag.length>20)G9A.diag.shift();
G9A.last=r;
return{words:r.words,lang:r.lang};
}
async function g9AsrRecognize(id,o){
const S0=S;
try{await g9AsrEnsure();}
catch(e){
const stopped=/gestoppt|Aufnahme|Projekt/.test(String(e&&e.message));
g9RecMsg(stopped?'Laden gestoppt':'Sprachmodell: '+String(e&&e.message||e));
if(!stopped)logErr(e);
if(WP.ed&&WP.ed.g9)wpInfoTxt(G9.recMsg);
return{applied:true,words:[],stopped,err:stopped?null:String(e&&e.message||e)};
}
if(S!==S0||!(S.takes&&S.takes[id])){g9RecMsg(null);return{applied:true,words:[],stopped:true};}
return g9RecJob(id,o||{});
}
function g9AsrStop(){
const t0=performance.now(),loading=G9.sm.state==='loading'||G9.sm.state==='starting';
if(loading){g9AsrKill('gestoppt');g9RecMsg('Laden gestoppt');if(WP.ed&&WP.ed.g9)wpInfoTxt(G9.recMsg);}
else g9RecStop();
G9.stopMs=performance.now()-t0;g9RbPaint();
return true;
}
async function g9AsrRemove(){
g9AsrKill('entfernt');
try{await caches.delete(G9A.CACHE);}catch(e){}
try{localStorage.removeItem('synq-g9-asr');}catch(e){}
G9.sm=Object.assign({},G9.sm,{state:'none',bytes:0});G9A.scan=null;
await g9AsrRefresh();g9RbPaint();
}
const g9AsrBusy=()=>G9.sm.state==='loading'||G9.sm.state==='starting'||g9RecBusy();
function g9RbPaint(){
const E=WP.ed,rb=E&&E.g9&&E.g9.rb;if(!rb)return;
const busy=g9AsrBusy();rb.hidden=!G9.rec;
rb.textContent=busy?'Stopp':'Erkennen';rb.classList.toggle('on',busy);rb.setAttribute('aria-label',busy?'Erkennen stoppen':'Worte erkennen');
}
function g9AsrOk(){try{return typeof Worker==='function'&&typeof WebAssembly==='object'&&typeof caches==='object'&&!!(self.crypto&&crypto.subtle);}catch(e){return false;}}
function g9AsrDock(){
if(G9.asr&&G9.asr!==g9AsrRun)return;
if(!g9AsrOk())return;
G9.asr=g9AsrRun;
if(G9.sm.state==='none'&&!G9A.scan&&typeof g9AsrFlag==='function'&&g9AsrFlag())G9.sm=Object.assign({},G9.sm,{state:'cached'});
G9.rec={
cached:()=>G9.sm.state==='cached'||G9.sm.state==='ready',
size:()=>{const how=G9.sm.how||'wasm',st=G9A.scan;const has=st&&st.full[how];return{how,mb:g9AsrMB(has?st.bytes:g9AsrSet(how).reduce((s,x)=>s+(st&&st.have.has(x.u)?0:x.n),0))};},
load:()=>g9AsrEnsure(),
recognize:(id,o)=>g9AsrRecognize(id,o),
remove:()=>g9AsrRemove(),
stop:()=>g9AsrStop()
};
g9AsrHow().then(g9AsrRefresh).then(()=>g9RbPaint(),e=>logErr(e));
}
g9AsrDock();
