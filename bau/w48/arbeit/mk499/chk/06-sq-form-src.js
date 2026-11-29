
const FORMCLEAN=(()=>{
const TK=768,YM=1000,CR=16;
const RASTER=[['1/4',1],['1/8',.5],['1/16',.25],['1/32',.125],['1/8T',1/3],['1/16T',1/6]];
const clampN=(v,a,b)=>(v<a?a:v>b?b:v);
function norm(f){
if(!f||typeof f!=='object'||!Array.isArray(f.k))return null;
if(f.v!=null&&f.v!==1)return null;
let k=[];
for(const q of f.k){
if(!Array.isArray(q)||q.length<2)continue;
const x=+q[0],y=+q[1];if(!isFinite(x)||!isFinite(y))continue;
let t=Math.round(+q[2]);if(!(t>=0&&t<=2))t=1;
let b=Math.round(clampN(+q[3]||0,-100,100));if(t!==2)b=0;else if(b===0)t=1;
k.push([Math.round(clampN(x,0,TK)),Math.round(clampN(y,-YM,YM)),t,b]);
}
if(k.length<2)return null;
k=k.map((q,i)=>[q,i]).sort((a,c)=>a[0][0]-c[0][0]||a[1]-c[1]).map(a=>a[0]);
const o=[];
for(const q of k){const n=o.length;if(n>=2&&o[n-1][0]===q[0]&&o[n-2][0]===q[0])continue;o.push(q);}
if(o[0][0]>0)o.unshift([0,o[0][1],0,0]);
if(o[o.length-1][0]<TK)o.push([TK,o[o.length-1][1],0,0]);
const kk=o.length>65?o.slice(0,64).concat([o[o.length-1]]):o;
const L=kk[kk.length-1];kk[kk.length-1]=[TK,L[1],0,0];
const r={v:1};
if(typeof f.n==='string'){const n=f.n.replace(/[\u0000-\u001f\u007f]/g,'').slice(0,24);if(n)r.n=n;}
r.k=kk;
return r;
}
const gK=(s,kap)=>(Math.abs(kap)<1e-4?s:(Math.exp(kap*s)-1)/(Math.exp(kap)-1));
function evalF(f,ph,e,o){
const k=f.k,n=k.length;o=o||{};
const u=(ph-Math.floor(ph))*TK;
const base=(uu,i)=>{
const a=k[i],c=k[i+1];if(!c)return a[1];
const L=c[0]-a[0];if(L<=0||a[2]===0)return a[1];
const s=(uu-a[0])/L;
return a[1]+(c[1]-a[1])*(a[2]===2?gK(s,.06*a[3]):s);
};
let i=0,lo=0,hi=n-1;
while(lo<=hi){const m=(lo+hi)>>1;if(k[m][0]<=u){i=m;lo=m+1;}else hi=m-1;}
if(i>=n-1)i=n-2;
let v=base(u,i);
if(e>0&&o.cyc>0){
const sr=o.sr||48000,cr=o.cr||CR,emin=2*cr/sr;
const X=k[i][0],endOf=q=>(k[q][2]===0?k[q][1]:k[q+1][1]);
let left=null,q=i-1;while(q>=0&&k[q][0]>=X)q--;
if(q>=0)left=endOf(q);
else if(o.wrap){q=n-2;while(q>=0&&k[q][0]>=TK)q--;if(q>=0)left=endOf(q);}
const right=base(X,i);
if(left!=null&&left!==right){
const Lj=(k[i+1][0]-X)/TK*o.cyc;
const ej=Math.min(Lj,Math.max(emin,Math.min(e,Lj/4))),w=ej/o.cyc*TK;
if(w>0&&u<X+w){const tgt=base(X+w,i);v=left+(tgt-left)*(u-X)/w;}
}
}
return v/YM;
}
const BYV=RASTER.slice().sort((a,b)=>a[1]-b[1]);
function raster(zyk,g){
let j=BYV.findIndex(r=>Math.abs(r[1]-g)<1e-9);if(j<0)j=BYV.findIndex(r=>r[0]==='1/16');
const j0=j;
while(zyk/BYV[j][1]<2-1e-9&&j>0)j--;
while(zyk/BYV[j][1]>64+1e-9&&j<BYV.length-1)j++;
const gg=BYV[j][1],q=zyk/gg,Z=TK*gg/zyk,N=Math.ceil(q-1e-9),rest=Math.abs(q-Math.round(q))>1e-6;
const lines=[];for(let r=0;r*Z<TK-1e-9;r++){const x=Math.round(r*Z);if(!lines.length||lines[lines.length-1]!==x)lines.push(x);}
if(lines[lines.length-1]!==TK)lines.push(TK);
return{g:gg,name:BYV[j][0],Z,N,lines,rest,auto:j!==j0};
}
const rasterText=(zykName,R)=>zykName+' · '+(R.rest?Math.floor(R.N-1+1e-9)+' Felder + Rest':R.N+' Felder');
const newRaw=()=>{const r=new Float32Array(TK+1);r.fill(NaN);return r;};
function paint(raw,pts){
let u0=Infinity,u1=-Infinity;
const put=(x,y)=>{if(x<0||x>TK)return;raw[x]=y;if(x<u0)u0=x;if(x>u1)u1=x;};
for(let i=0;i<pts.length;i++){
const a=pts[i-1]||pts[i],c=pts[i];
const ua=clampN(a[0],0,TK),ub=clampN(c[0],0,TK),ya=clampN(a[1],-YM,YM),yb=clampN(c[1],-YM,YM);
if(Math.abs(ub-ua)<1e-9){put(Math.round(ub),yb);continue;}
const lo=Math.ceil(Math.min(ua,ub)),hi=Math.floor(Math.max(ua,ub));
const fwd=ub>ua;
if(lo>hi){put(Math.round(ub),yb);continue;}
for(let s=0;s<=hi-lo;s++){const x=fwd?lo+s:hi-s;put(x,ya+(yb-ya)*(x-ua)/(ub-ua));}
}
return u1<u0?null:{u0,u1};
}
function sample(f){
const d=new Float32Array(TK+1),k=f.k;
let i=0;
for(let x=0;x<=TK;x++){
while(i<k.length-2&&k[i+1][0]<=x)i++;
const a=k[i],c=k[i+1];
if(!c||c[0]<=a[0]||a[2]===0)d[x]=a[1];
else{const s=(x-a[0])/(c[0]-a[0]);d[x]=a[1]+(c[1]-a[1])*(a[2]===2?gK(Math.min(1,s),.06*a[3]):Math.min(1,s));}
}
return d;
}
function fitMean(D,a,b){let s=0,n=0;for(let x=a;x<=b;x++){s+=D[x];n++;}const m=s/n;let e=0;for(let x=a;x<=b;x++)e+=(D[x]-m)**2;return{m,rms:Math.sqrt(e/n)};}
function fitLine(D,a,b,sa,sb){
let n=0,sx=0,sy=0,sxx=0,sxy=0;
for(let x=a;x<=b;x++){n++;sx+=x;sy+=D[x];sxx+=x*x;sxy+=x*D[x];}
const den=n*sxx-sx*sx,be=den>1e-9?(n*sxy-sx*sy)/den:0,al=(sy-be*sx)/n;
let e=0;for(let x=a;x<=b;x++)e+=(D[x]-al-be*x)**2;
return{y0:al+be*sa,y1:al+be*sb,rms:Math.sqrt(e/n),slope:be};
}
function curveAt(D,a,b,sa,sb,bb,fix){
const kap=.06*bb;let n=0,A11=0,A12=0,A22=0,r1=0,r2=0;
for(let x=a;x<=b;x++){const g=gK((x-sa)/(sb-sa),kap),h=1-g;n++;A11+=h*h;A12+=h*g;A22+=g*g;r1+=h*D[x];r2+=g*D[x];}
let y0,y1;
if(fix){y0=fix[0];y1=fix[1];}
else{const det=A11*A22-A12*A12;if(Math.abs(det)<1e-9)return null;y0=(r1*A22-r2*A12)/det;y1=(A11*r2-A12*r1)/det;}
let e=0;for(let x=a;x<=b;x++)e+=(D[x]-y0-(y1-y0)*gK((x-sa)/(sb-sa),kap))**2;
return{y0,y1,b:bb,rms:Math.sqrt(e/n)};
}
function fitCurve(D,a,b,sa,sb,fix){
const R=(Math.sqrt(5)-1)/2;let lo=-100,hi=100;
let c=hi-R*(hi-lo),d=lo+R*(hi-lo),fc=curveAt(D,a,b,sa,sb,c,fix),fd=curveAt(D,a,b,sa,sb,d,fix);
for(let it=0;it<24;it++){
if(!fc||!fd)break;
if(fc.rms<fd.rms){hi=d;d=c;fd=fc;c=hi-R*(hi-lo);fc=curveAt(D,a,b,sa,sb,c,fix);}
else{lo=c;c=d;fc=fd;d=lo+R*(hi-lo);fd=curveAt(D,a,b,sa,sb,d,fix);}
}
const best=fc&&fd?(fc.rms<fd.rms?fc:fd):fc||fd;
if(!best)return null;
best.b=Math.round(best.b);
return curveAt(D,a,b,sa,sb,best.b,fix);
}
function rdp(D,a,b,eps){
const keep=[a,b],st=[[a,b]];
while(st.length){
const[p,q]=st.pop();if(q-p<2)continue;
let m=-1,md=eps;
for(let x=p+1;x<q;x++){const dv=Math.abs(D[x]-(D[p]+(D[q]-D[p])*(x-p)/(q-p)));if(dv>md){md=dv;m=x;}}
if(m>=0){keep.push(m);st.push([p,m],[m,q]);}
}
return keep.sort((x,y)=>x-y);
}
function median5(d,a,b){
const o=new Float32Array(TK+1),w=[0,0,0,0,0];
for(let x=0;x<=TK;x++)o[x]=d[x];
for(let x=a;x<=b;x++){
let n=0;for(let j=x-2;j<=x+2;j++)if(j>=a&&j<=b)w[n++]=d[j];
const s=w.slice(0,n).sort((p,q)=>p-q);o[x]=n%2?s[n>>1]:(s[n/2-1]+s[n/2])/2;
}
return o;
}
const snapH=y=>{
if(Math.abs(y)>=920)return y<0?-YM:YM;
if(Math.abs(y)<=40)return 0;
const m=Math.round(y/125)*125;if(Math.abs(m-y)<=40)return m;
return Math.round(y/5)*5;
};
function classify(D,s,Z,tol,edgeBoth){
const{lo,hi,a,b}=s,n=hi-lo+1;
if(n<2){const m=D[Math.max(lo,Math.min(hi,lo))];return{t:0,y0:m,y1:m,bb:0,rms:0};}
const mm=fitMean(D,lo,hi),ln=fitLine(D,lo,hi,a,b);
if(Math.abs(ln.y1-ln.y0)<=60&&mm.rms<=tol&&(b-a>=Z/2||edgeBoth))return{t:0,y0:mm.m,y1:mm.m,bb:0,rms:mm.rms};
if(ln.rms<=tol)return{t:1,y0:ln.y0,y1:ln.y1,bb:0,rms:ln.rms};
const cv=n>=4?fitCurve(D,lo,hi,a,b):null;
if(cv&&cv.rms<=tol&&cv.b!==0)return{t:2,y0:cv.y0,y1:cv.y1,bb:cv.b,rms:cv.rms};
return{t:-1,y0:ln.y0,y1:ln.y1,bb:0,rms:cv?Math.min(cv.rms,ln.rms):ln.rms,cv};
}
function splitFit(D,s,Z,tol,depth,eB,out){
const c=classify(D,s,Z,tol,eB);
if(c.t>=0||depth>=4||s.hi-s.lo<6){
if(c.t<0){if(c.cv&&c.cv.rms<c.rms+1e-9&&c.cv.b!==0)Object.assign(c,{t:2,y0:c.cv.y0,y1:c.cv.y1,bb:c.cv.b});else c.t=1;}
out.push(Object.assign({},s,c));return;
}
const ya=D[s.lo],yb=D[s.hi];let m=-1,md=-1;
for(let x=s.lo+3;x<=s.hi-3;x++){const dv=Math.abs(D[x]-(ya+(yb-ya)*(x-s.lo)/(s.hi-s.lo)));if(dv>md){md=dv;m=x;}}
if(m<0){c.t=c.t<0?1:c.t;out.push(Object.assign({},s,c));return;}
splitFit(D,{a:s.a,b:m,lo:s.lo,hi:m,eL:s.eL},Z,tol,depth+1,false,out);
splitFit(D,{a:m,b:s.b,lo:m,hi:s.hi,eL:false},Z,tol,depth+1,false,out);
}
function cleanRegion(raw,base,A,B,o,epsF){
const Z=o.Z,lines=o.lines||[],on=o.on!==false;
const d=new Float32Array(TK+1);
for(let x=0;x<=TK;x++)d[x]=isNaN(raw[x])?base[x]:raw[x];
const D=median5(d,A,B);
let segs=[];
if(!on){
const v=rdp(D,A,B,10*epsF);
for(let i=0;i<v.length-1;i++)segs.push({a:v[i],b:v[i+1],t:1,y0:D[v[i]],y1:D[v[i+1]],bb:0,eL:false});
return{segs,D};
}
const tol=60*epsF;
const v=rdp(D,A,B,40*epsF),edges=[];
for(let i=0;i<v.length-1;i++){
let p=v[i],q=v[i+1],dy=D[q]-D[p];
const steep=(pp,qq)=>{const dd=D[qq]-D[pp];return Math.abs(dd)>=150&&(qq-pp<=6||(Math.abs(dd)/(qq-pp)>=25&&qq-pp<=Z/3));};
if(!steep(p,q))continue;
while(i+2<v.length&&Math.sign(D[v[i+2]]-D[v[i+1]])===Math.sign(dy)&&steep(v[i+1],v[i+2])&&v[i+2]-p<=Math.max(6,Z/3)){i++;q=v[i+1];dy=D[q]-D[p];}
let x=q,mj=-1;
for(let k=p+1;k<=q;k++){const j=(d[k]-d[k-1])*Math.sign(dy);if(j>mj+1e-6){mj=j;x=k;}}
if(x<=A||x>=B)continue;
edges.push({x,p,q});
}
for(let k=A+1;k<=B;k++){
if(isNaN(raw[k])||isNaN(raw[k-1])||Math.abs(d[k]-d[k-1])<100)continue;
if(k<=A||k>=B||edges.some(e=>Math.abs(e.x-k)<=3))continue;
edges.push({x:k,p:k-1,q:k});
}
edges.sort((a,b)=>a.x-b.x);
const cuts=[{x:A,q:A}].concat(edges).concat([{x:B,p:B}]);
for(let i=0;i<cuts.length-1;i++){
const L=cuts[i],Rr=cuts[i+1];
const a=L.x,b=Rr.x;if(b<=a)continue;
let lo=i===0?A:Math.max(L.q,a),hi=i===cuts.length-2?B:Math.min(Rr.p,b-1);
if(hi<lo){lo=Math.min(a,b-1);hi=lo;}
const out=[];
splitFit(D,{a,b,lo,hi,eL:i>0},Z,tol,0,i>0&&i<cuts.length-2,out);
out[0].eL=i>0;
segs.push(...out);
}
for(let guard=0;guard<64;guard++){
let best=-1,bc=null;
for(let i=0;i<segs.length-1;i++){
const s1=segs[i],s2=segs[i+1];if(s2.eL)continue;
const m={a:s1.a,b:s2.b,lo:s1.lo,hi:s2.hi};
const c=classify(D,m,Z,tol,false);
if(c.t<0)continue;
if(!bc||c.rms<bc.rms){bc=Object.assign(m,c,{eL:s1.eL});best=i;}
}
if(best<0)break;
segs.splice(best,2,bc);
}
return{segs,D,d};
}
function joinSegs(segs,D,base,A,B,fixA,fixB){
const n=segs.length;
for(let i=0;i<n-1;i++){
const s=segs[i],r=segs[i+1];
if(r.eL)continue;
if(s.t===0&&r.t===0){if(Math.abs(s.y0-r.y0)>20)r.eL=true;continue;}
const v=s.t===0?s.y0:r.t===0?r.y0:(s.y1+r.y0)/2;
if(s.t!==0)s.y1=v;if(r.t!==0)r.y0=v;
}
const s0=segs[0],sn=segs[n-1];
if(fixA){if(Math.abs(s0.y0-base[A])<150){if(s0.t===0)s0.y0=s0.y1=base[A];else s0.y0=base[A];s0.pinA=true;}else s0.eA=base[A];}
if(fixB){if(Math.abs(sn.y1-base[B])<150){if(sn.t===0)sn.y0=sn.y1=base[B];else sn.y1=base[B];sn.pinB=true;}}
}
function refit(D,s){
if(s.t!==2)return;
const lo=Math.max(s.lo,s.a),hi=Math.min(s.hi,s.b);if(hi-lo<3||s.b<=s.a){s.t=1;s.bb=0;return;}
const c=fitCurve(D,lo,hi,s.a,s.b,[s.y0,s.y1]);
if(!c||c.b===0){s.t=1;s.bb=0;}else s.bb=c.b;
}
function snapTime(segs,lines,Z,A,B){
if(!lines.length)return;
const near=x=>{let best=x,bd=Z/3+1e-9;for(const L of lines){const dd=Math.abs(L-x);if(dd<=bd){bd=dd;best=L;}}return best;};
const old=segs.map(s=>[s.a,s.b]);
for(let i=1;i<segs.length;i++){
const x=segs[i].a;if(x<=A||x>=B)continue;
const nx=near(x);if(nx===x)continue;
segs[i-1].b=nx;segs[i].a=nx;
}
for(let pass=0;pass<3;pass++)for(let i=0;i<segs.length;i++){
const s=segs[i];
if(s.b<s.a||(s.t===0&&s.b<=s.a&&old[i][1]>old[i][0])){
const ma=Math.abs(s.a-old[i][0]),mb=Math.abs(s.b-old[i][1]);
if(mb>=ma&&i<segs.length-1){s.b=old[i][1];segs[i+1].a=old[i][1];}else if(i>0){s.a=old[i][0];segs[i-1].b=old[i][0];}
else{s.b=old[i][1];if(segs[i+1])segs[i+1].a=old[i][1];}
}
}
for(let i=segs.length-1;i>=0;i--){
const s=segs[i];if(s.b>s.a||s.t===0)continue;
if(segs.length<2)break;
const r=segs[i+1];
if(r){r.eL=true;r.wasL=s.y0;segs.splice(i,1);}
else{segs[i-1].b=s.a;segs.splice(i,1);}
}
}
function stairs(segs,Z,B,hl){
let i=0;
while(i<segs.length){
let j=i;while(j+1<segs.length&&segs[i].t===0&&segs[j+1].t===0&&segs[j+1].eL)j++;
const n=j-i+1;
if(segs[i].t===0&&n>=3){
const run=segs.slice(i,j+1),len=run.map(s=>s.b-s.a),jmp=[];
for(let k=1;k<n;k++)jmp.push(run[k].y0-run[k-1].y0);
const med=a=>{const s=a.slice().sort((p,q)=>p-q),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2;};
const ml=med(len),mj=med(jmp);
const okL=len.every(l=>Math.abs(l-ml)<=.2*ml),okJ=mj!==0&&jmp.every(q=>Math.sign(q)===Math.sign(mj)&&Math.abs(q-mj)<=.25*Math.abs(mj));
if(okL&&okJ){
const fl=Math.round(ml/Z)*Z,L=fl>0&&Math.abs(fl-ml)<=Z/3?fl:ml;
const e1=run[1].a,edges=[];for(let k=1;k<n;k++)edges.push(Math.round(e1+(k-1)*L));
const end=run[n-1].b;
if(edges[n-2]<end&&edges[0]>run[0].a)for(let k=1;k<n;k++){run[k].a=edges[k-1];run[k-1].b=edges[k-1];}
const y0=run[0].y0,y1=run[n-1].y0;
run.forEach((s,k)=>{s.y0=s.y1=Math.round((y0+(y1-y0)*k/(n-1))/5)*5;});
hl.push([run[0].a,run[n-1].b]);
}
}
i=j+1;
}
}
function mergeNb(segs){
for(let i=0;i<segs.length-1;i++){
const s=segs[i],r=segs[i+1];
if(s.t===0&&r.t===0&&Math.abs(s.y0-r.y0)<=20&&!(s.pinA&&r.pinB)){
const v=s.pinA?s.y0:r.pinB?r.y0:snapH((s.y0*(s.b-s.a)+r.y0*(r.b-r.a))/Math.max(1,r.b-s.a));
s.b=r.b;s.y0=s.y1=v;s.pinB=r.pinB;s.hi=r.hi;segs.splice(i+1,1);i--;continue;
}
if(s.t===1&&r.t===1&&!r.eL){
const k1=(s.y1-s.y0)/Math.max(1,s.b-s.a),k2=(r.y1-r.y0)/Math.max(1,r.b-r.a);
if(Math.sign(k1)===Math.sign(k2)&&Math.abs(k1-k2)<=.1*Math.max(Math.abs(k1),Math.abs(k2))){s.b=r.b;s.y1=r.y1;s.pinB=r.pinB;s.hi=r.hi;segs.splice(i+1,1);i--;}
}
}
}
function toKnots(segs,A,base){
const k=[];
for(let i=0;i<segs.length;i++){
const s=segs[i],prev=segs[i-1];
if(i===0&&s.eA!=null)k.push([A,Math.round(base[A]),0,0]);
if(s.eL&&prev&&prev.t!==0)k.push([s.a,Math.round(prev.y1),0,0]);
if(s.eL&&prev&&prev.t===0&&s.wasL!=null){}
k.push([s.a,Math.round(s.y0),s.t,s.t===2?s.bb:0]);
}
const L=segs[segs.length-1];k.push([L.b,Math.round(L.t===0?L.y0:L.y1),0,0]);
return k;
}
function canon(k){
const o=[];
for(const q of k){
const c=q.slice();
if(c[2]===2&&c[3]===0)c[2]=1;
if(c[2]!==2)c[3]=0;
o.push(c);
}
for(let i=0;i<o.length-1;i++)if(o[i][2]===1&&o[i][1]===o[i+1][1]&&o[i+1][0]>o[i][0])o[i][2]=0;
let ch=true;
while(ch){
ch=false;
for(let i=1;i<o.length-1;i++){
const p=o[i-1],c=o[i],nx=o[i+1];
if(p[2]===0&&c[0]===nx[0]&&p[0]<c[0]){o.splice(i,1);ch=true;break;}
if(p[2]===0&&c[2]===0&&p[1]===c[1]&&c[0]>p[0]){o.splice(i,1);ch=true;break;}
if(c[0]===p[0]&&c[0]===nx[0]){o.splice(i,1);ch=true;break;}
}
}
for(let i=0;i<o.length-1;i++)if(o[i][0]===o[i+1][0]&&o[i][1]===o[i+1][1]){o.splice(i+1,1);i--;}
const n=o.length-1;
if(n>=1&&o[n-1][2]===0)o[n][1]=o[n-1][1];
o[n][2]=0;o[n][3]=0;
return o;
}
const nSeg=k=>k.length-1;
function clean(raw,u0,u1,prev,o){
o=o||{};
if(u0>u1){
const r1=clean(raw,u0,TK,prev,o);if(!r1.f)return r1;
const r2=clean(raw,0,u1,r1.f,o);if(!r2.f)return Object.assign(r2,{f:null});
return{f:r2.f,stats:{rampen:r1.stats.rampen+r2.stats.rampen,stufen:r1.stats.stufen+r2.stats.stufen,kanten:r1.stats.kanten+r2.stats.kanten},hl:r1.hl.concat(r2.hl),err:null};
}
u0=Math.max(0,Math.round(u0));u1=Math.min(TK,Math.round(u1));
if(u1-u0<4)return{f:null,stats:{rampen:0,stufen:0,kanten:0},hl:[],err:'tipp'};
const on=o.on!==false,Z=o.Z||48,lines=o.lines||[],maxS=on?32:64;
const pv=prev?norm(prev):null;
const base=pv?sample(pv):new Float32Array(TK+1);
const A=pv?Math.max(0,Math.ceil(u0-Z-1e-9)):0,B=pv?Math.min(TK,Math.floor(u1+Z+1e-9)):TK;
const keepL=pv?pv.k.filter(q=>q[0]<A):[],keepR=pv?pv.k.filter(q=>q[0]>B):[];
let tailT=0,tailB=0;
if(pv&&B<TK){
let j=0;while(j<pv.k.length-1&&pv.k[j+1][0]<=B)j++;
const a=pv.k[j],c=pv.k[j+1];
tailT=a[2];tailB=a[2]===2&&c?Math.round(a[3]*(c[0]-B)/Math.max(1,c[0]-a[0])):0;if(tailT===2&&!tailB)tailT=1;
}
for(let att=0,epsF=1;att<=6;att++,epsF*=1.25){
const{segs,D}=cleanRegion(raw,base,A,B,Object.assign({},o,{Z,lines,on}),epsF);
if(!segs.length)return{f:null,stats:{rampen:0,stufen:0,kanten:0},hl:[],err:'tipp'};
const hl=[];
if(on){
joinSegs(segs,D,base,A,B,A>0,B<TK);
snapTime(segs,lines,Z,A,B);
for(const s of segs){
if(!s.pinA)s.y0=snapH(s.y0);
if(!s.pinB)s.y1=s.t===0?s.y0:snapH(s.y1);
if(s.t===0)s.y1=s.y0;
}
for(let i=0;i<segs.length-1;i++){const s=segs[i],r=segs[i+1];if(r.eL)continue;if(s.t===0&&r.t!==0)r.y0=s.y0;else if(r.t===0&&s.t!==0)s.y1=r.y0;else if(s.t!==0&&r.t!==0)r.y0=s.y1;else if(s.y0!==r.y0)r.eL=true;}
stairs(segs,Z,B,hl);
mergeNb(segs);
for(const s of segs){if(s.t!==0&&Math.abs(s.y1-s.y0)<.5&&s.t===1)s.t=0;refit(D,s);}
for(const s of segs)if(s.t===1&&s.b>s.a)hl.push([s.a,s.b]);
}else{
segs[0].y0=base[A];segs[segs.length-1].y1=base[B];
if(A>0)segs[0].pinA=true;
}
let kk=toKnots(segs,A,base);
if(B<TK){const L=kk[kk.length-1];L[1]=Math.round(base[B]);L[2]=tailT;L[3]=tailB;if(kk.length>=2&&kk[kk.length-2][2]===0&&kk[kk.length-2][0]<B)kk[kk.length-1][1]=Math.round(base[B]);}
let all=keepL.map(q=>q.slice()).concat(kk,keepR.map(q=>q.slice()));
all=canon(all);
if(on&&B===TK&&all.length>=2){
const n=all.length-1,y0=all[0][1];
const endV=all[n-1][2]===0?all[n-1][1]:all[n][1];
if(endV!==y0&&Math.abs(endV-y0)<=60){
if(all[n-1][2]===0&&all[n-1][0]>=A){all[n-1][1]=y0;all[n][1]=y0;}
else if(all[n-1][2]!==0)all[n][1]=y0;
all=canon(all);
}
}
if(nSeg(all)<=maxS){
const f=norm({v:1,k:all});
const st={rampen:0,stufen:0,kanten:0};
for(let i=0;i<kk.length-1;i++){
const a=kk[i],c=kk[i+1];if(a[0]<A||a[0]>=B)continue;
if(c[0]===a[0]){st.kanten++;continue;}
if(a[2]===0){st.stufen++;if(c[1]!==a[1]&&c[0]<B)st.kanten++;}else st.rampen++;
}
return{f,stats:st,hl,err:null};
}
}
return{f:null,stats:{rampen:0,stufen:0,kanten:0},hl:[],err:'zu-viele'};
}
function lib(){
const P=[];for(let q=0;q<4;q++)P.push([192*q,-1000,2,-60],[192*q+134,0,0,0]);P.push([768,0,0,0]);
const G=[];for(const s of[1,3,4,6,7,9,11,12,14,15]){const i=s-1;G.push([48*i,0,0,0],[48*i+41,-1000,0,0]);}G.push([768,-1000,0,0]);
const Tr=[];for(let j=0;j<32;j++)Tr.push([24*j,j%2?1000:0,0,0]);Tr.push([768,1000,0,0]);
return{Pumpen:{v:1,n:'Pumpen',k:P},Gate:{v:1,n:'Gate',k:G},Triller:{v:1,n:'Triller',k:Tr}};
}
const frac=x=>x-Math.floor(x);
const wischU={
lfo:(Bs,sync)=>TK*frac(Bs/sync),
seq:(Bs,D,O,eq)=>{
let C=0;for(const s of O)C+=D[s];
if(!(C>0))return 0;
const p=Bs-Math.floor(Bs/C)*C;
if(!eq)return TK*p/C;
let c=0;for(let j=0;j<O.length;j++){const w=D[O[j]];if(p<c+w||j===O.length-1)return TK*(j+Math.min(1,(p-c)/w))/O.length;c+=w;}
return 0;
},
lane:(Bh,cs,sb,len,swingOffset,jOf)=>{
const sw=swingOffset||(()=>0),st=k=>cs+k*sb+sw(k*sb);
let k=Math.floor((Bh-cs)/sb);
if(Bh<st(k))k--;else if(Bh>=st(k+1))k++;
const a=st(k),b=st(k+1),part=b>a?clampN((Bh-a)/(b-a),0,1):0;
const j=jOf?jOf(k):((k%len)+len)%len;
return TK*(j+part)/len;
},
};
function wischPaint(raw,st,u,y){
y=clampN(y,-YM,YM);u=clampN(u,0,TK);
if(st.u==null){raw[Math.round(u)%(TK+1)]=y;st.u=u;st.y=y;st.s0=u;st.n=0;st.laps=0;return{u0:Math.round(u),u1:Math.round(u)};}
let du=u-st.u;if(du<-TK/2)du+=TK;
if(du<0)du=0;
if(st.u+du>TK){
const yc=st.y+(y-st.y)*(TK-st.u)/du;
paint(raw,[[st.u,st.y],[TK,yc]]);paint(raw,[[0,yc],[u,y]]);raw[0]=yc;raw[TK]=yc;
st.laps++;
}else paint(raw,[[st.u,st.y],[st.u+du,y]]);
st.n+=du;st.u=u;st.y=y;
if(st.n>=TK)return{u0:0,u1:TK};
const a=Math.round(st.s0),b=Math.round(u);
return{u0:a,u1:b};
}
function bridge(){
const ring=[];let last=null;
return{
push(ctxTime,perfMs){const ofs=ctxTime-perfMs/1000;if(last!=null&&Math.abs(ofs-last)>.05)ring.length=0;last=ofs;ring.push([perfMs,ofs]);while(ring.length>80||(ring.length&&perfMs-ring[0][0]>2000))ring.shift();},
reset(){ring.length=0;last=null;},
ofs(){let m=-Infinity;for(const r of ring)if(r[1]>m)m=r[1];return ring.length?m:null;},
ctxOf(P){const o=this.ofs();return o==null?null:P/1000+o;},
};
}
function hoerZeit(evTs,o){
const tau=o.tau!=null?o.tau:.030,dOut=o.dOut||0,outLat=o.outLat||0;
let P=evTs;const now=o.perfNow;
if(now!=null&&(P>now+5||P<now-2000))P=now;
let c=null;
if(o.bridge)c=o.bridge.ctxOf(P);
if(c==null)c=o.ctxNow-((now!=null?now:P)-P)/1000;
return c-outLat-(tau+dOut);
}
function fine(f,cycSec,sr){
const emin=2*CR/(sr||48000),k=f.k;
for(let i=0;i<k.length-1;i++){const L=(k[i+1][0]-k[i][0])/TK*cycSec;if(L>0&&L<4*emin)return true;}
return false;
}
return{TK,RASTER,norm,eval:evalF,raster,rasterText,newRaw,paint,sample,clean,lib,wischU,wischPaint,bridge,hoerZeit,fine,canon,snapH};
})();
const FUI=(()=>{
'use strict';
const TK=768;
let st=null;
const css=`
#formSheet{display:flex;flex-direction:column;z-index:24;gap:2px;padding:2px 16px 2px;touch-action:none}#formSheet .fs-head{display:flex;align-items:center;gap:6px;height:44px;flex:none;min-width:0}#formSheet .fs-head .fs-tt{flex:1 1 auto;min-width:0;display:flex;align-items:baseline;gap:8px;overflow:hidden}#formSheet .fs-tt b{font:700 13px/1.1 var(--font-ui);letter-spacing:.05em;text-transform:uppercase;white-space:nowrap}#formSheet .fs-tt .fs-inf{flex:1 1 auto;min-width:0}#formSheet button{min-width:44px;height:44px;padding:0 8px;font-size:14px;white-space:nowrap;flex:none}#formSheet .fs-done{padding:0 10px}#formSheet .fs-main{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;gap:2px}#formSheet .fs-lib{display:flex;gap:6px;flex:none;overflow-x:auto;overflow-y:hidden;touch-action:pan-x;scrollbar-width:none;height:44px}#formSheet .fs-lib::-webkit-scrollbar{display:none}#formSheet .fs-fld{flex:1 1 auto;min-height:120px;position:relative;border:1px solid var(--line);border-radius:var(--r-s);background:var(--lcd);overflow:hidden}#formSheet canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none}#formSheet .fs-inf{font:500 12px/1.2 var(--font-ui);color:var(--text-dim);white-space:nowrap;overflow:hidden;text-overflow:clip}#formSheet .fs-inf.p{height:22px;line-height:22px;flex:none}#formSheet .fs-inf.hot{color:var(--amber)}#formSheet .fs-ctl{display:flex;gap:6px;flex:none;height:44px;min-width:0}#formSheet .fs-ctl .on{border-color:var(--tc);color:var(--tc)}#formSheet .grey{opacity:.4}#formSheet .fs-ctl .kz{display:none}#formSheet.kurz .fs-ctl .lg{display:none}#formSheet.kurz .fs-ctl .kz{display:inline}#formSheet .fs-head .q{display:none}@media (orientation:landscape){#formSheet{padding:2px max(16px,env(safe-area-inset-right)) 2px max(16px,env(safe-area-inset-left))}#formSheet .fs-head .q{display:block}#formSheet .fs-inf.p{display:none}#formSheet .fs-main{flex-direction:row-reverse}#formSheet .fs-lib{flex-direction:column;width:168px;height:auto;overflow-x:hidden;overflow-y:auto;touch-action:pan-y}#formSheet .fs-lib button{width:100%;flex:none}}`;
const sndI=()=>sndOf(st.tg.i);
const pre=()=>'l'+st.tg.n;
const cur=()=>{const s=sndI();return s?s.p[pre()+'f']||null:null;};
const zyk=()=>{const s=sndI();return s&&s.p[pre()+'sync']>0?s.p[pre()+'sync']:4;};
const zykName=()=>{const k=LFO_SYNC.findIndex(v=>Math.abs(v-zyk())<1e-3);return k>=0?LFO_SYNC_LBL[k]:zyk()+' Schläge';};
const label=()=>'LFO '+st.tg.n;
const now=()=>performance.now();
const reduced=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){return false;}};
function tcol(){try{return getComputedStyle(document.documentElement).getPropertyValue('--t'+(st.tg.i+1)).trim()||'#4cc9f0';}catch(e){return'#4cc9f0';}}
function raster(){return FORMCLEAN.raster(zyk(),st.grid);}
function pos(e){
const r=st.cv.getBoundingClientRect(),u=clamp((e.clientX-r.left)/Math.max(1,r.width)*TK,0,TK);
const y=clamp(((r.top+r.height/2)-e.clientY)/Math.max(1,r.height/2-8)*1000,-1000,1000);
return[u,y];
}
function info(msg,hot){st.msg=msg||'';st.msgHot=!!hot;renderInfo();}
function renderInfo(){
const R_=raster(),base=FORMCLEAN.rasterText(zykName(),R_),t=base+(st.msg?' · '+st.msg:'');
for(const n of st.infs){if(n.textContent!==t)n.textContent=t;n.classList.toggle('hot',st.msgHot);}
const gn=R_.name||'';for(const x of st.btn.grid.querySelectorAll('.gv'))if(x.textContent!==gn)x.textContent=gn;
}
function wischWhy(){
if(st.tg.kind!=='lfo')return'Einwischen geht bei freien Reihen';
if(!R.playing)return'Einwischen geht bei laufendem Loop (▶)';
const s=sndI();if(s&&s.p[pre()+'retrig'])return'Einwischen geht bei Start FREI';
return'';
}
function updButtons(){
const why=wischWhy();
st.btn.wisch.classList.toggle('grey',!!why);st.btn.wisch.setAttribute('aria-disabled',why?'true':'false');st.btn.wisch.title=why;
if(why&&st.mode==='wischen'&&!(st.stroke&&st.stroke.wisch))setMode('malen');
st.btn.malen.classList.toggle('on',st.mode==='malen');st.btn.wisch.classList.toggle('on',st.mode==='wischen');
st.btn.malen.setAttribute('aria-pressed',String(st.mode==='malen'));st.btn.wisch.setAttribute('aria-pressed',String(st.mode==='wischen'));
st.btn.clean.classList.toggle('on',st.clean);st.btn.clean.setAttribute('aria-pressed',String(st.clean));
st.btn.undo.disabled=!UNDO.length;st.btn.redo.disabled=!REDO.length;
}
function setMode(m){st.mode=m;updButtons();}
function fit(){
const sh=st.el;sh.classList.remove('kurz');
const over=n=>n.scrollWidth>n.clientWidth+1;
if(over(st.ctl)||over(st.head))sh.classList.add('kurz');
}
function sizeCanvas(){
const r=st.fld.getBoundingClientRect(),dpr=Math.min(3,window.devicePixelRatio||1);
const w=Math.max(1,Math.round(r.width*dpr)),h=Math.max(1,Math.round(r.height*dpr));
if(st.cv.width!==w||st.cv.height!==h){st.cv.width=w;st.cv.height=h;}
st.W=r.width;st.H=r.height;st.dpr=dpr;st.dirty=true;
}
const yPx=y=>st.H/2-y/1000*(st.H/2-8);
const uPx=u=>u/TK*st.W;
function shown(){
const f=cur(),base=f?FORMCLEAN.sample(f):new Float32Array(TK+1);
if(st.stroke&&st.stroke.raw){const r=st.stroke.raw;for(let u=0;u<=TK;u++)if(r[u]===r[u])base[u]=r[u];}
return base;
}
function draw(){
const t0=now(),c=st.ctx,W=st.W,H=st.H,col=tcol(),tn=now();
c.setTransform(st.dpr,0,0,st.dpr,0,0);c.clearRect(0,0,W,H);
const R_=raster(),beat=TK/zyk();
c.lineWidth=1;c.strokeStyle='rgba(255,255,255,.08)';c.beginPath();
for(const x of R_.lines){const px=Math.round(uPx(x))+.5;c.moveTo(px,0);c.lineTo(px,H);}c.stroke();
c.strokeStyle='rgba(255,255,255,.22)';c.beginPath();
for(let b=0;b*beat<=TK+1e-6;b++){const px=Math.round(uPx(Math.round(b*beat)))+.5;c.moveTo(px,0);c.lineTo(px,H);}c.stroke();
for(const[b,t]of st.qhl){
if(tn-t>120){st.qhl.delete(b);continue;}
c.strokeStyle=col;c.lineWidth=2;c.beginPath();const px=uPx(Math.round(b*beat));c.moveTo(px,0);c.lineTo(px,H);c.stroke();
}
c.lineWidth=1;c.strokeStyle='rgba(255,255,255,.3)';c.beginPath();c.moveTo(0,Math.round(H/2)+.5);c.lineTo(W,Math.round(H/2)+.5);c.stroke();
const sk=st.stroke;
if(sk&&sk.wisch&&sk.u1>=sk.u0){c.fillStyle='rgba(255,255,255,.07)';c.fillRect(uPx(sk.u0),0,uPx(sk.u1)-uPx(sk.u0),H);}
let line=null,a=1;
if(st.anim){
const k=clamp((tn-st.anim.t0)/150,0,1);
if(k>=1)st.anim=null;else{line=new Float32Array(TK+1);for(let u=0;u<=TK;u++)line[u]=st.anim.from[u]+(st.anim.to[u]-st.anim.from[u])*k;a=.4+.6*k;}
}
if(!line){const f=cur();line=f?FORMCLEAN.sample(f):null;}
const path=L=>{c.beginPath();const step=Math.max(1,Math.floor(TK/Math.max(1,W*2)));for(let u=0;u<=TK;u+=step){const x=uPx(u),y=yPx(L[u]);if(u)c.lineTo(x,y);else c.moveTo(x,y);}c.lineTo(uPx(TK),yPx(L[TK]));c.stroke();};
if(line){c.globalAlpha=sk&&!sk.wisch? .55:a;c.strokeStyle=col;c.lineWidth=2;c.lineJoin='round';path(line);c.globalAlpha=1;}
if(sk&&sk.raw){
c.globalAlpha=.4;c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();let on=false;
for(let u=0;u<=TK;u++){const v=sk.raw[u];if(v!==v){on=false;continue;}const x=uPx(u),y=yPx(v);if(on)c.lineTo(x,y);else{c.moveTo(x,y);on=true;}}
c.stroke();c.globalAlpha=1;
}
if(st.glow&&tn-st.glow.t0<300&&line){
const k=1-(tn-st.glow.t0)/300;c.save();c.globalAlpha=.35+.65*k;c.strokeStyle=col;c.lineWidth=5;c.shadowColor=col;c.shadowBlur=10*k;
for(const[x0,x1]of st.glow.hl){c.beginPath();for(let u=Math.max(0,x0|0);u<=Math.min(TK,x1);u++){const x=uPx(u),y=yPx(line[u]);if(u===Math.max(0,x0|0))c.moveTo(x,y);else c.lineTo(x,y);}c.stroke();}
c.restore();
}else if(st.glow)st.glow=null;
if(st.runU!=null){
const x=uPx(st.runU);c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1.5;c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke();
if(sk&&sk.wisch&&sk.y!=null){c.fillStyle=col;c.beginPath();c.arc(x,yPx(sk.y),6,0,2*Math.PI);c.fill();}
}
st.drawN++;const dt=now()-t0;st.drawMs.push(dt);if(st.drawMs.length>240)st.drawMs.shift();
st.dirty=false;
}
function heardU(tAud){
const B=t2b(tAud),Bs=R.songPlay?songBeatOf(B):B;if(Bs==null)return null;
return FORMCLEAN.wischU.lfo(Bs,zyk());
}
function hoer(e){
if(typeof hoerZeit==='function')return hoerZeit(e.timeStamp);
return FORMCLEAN.hoerZeit(e.timeStamp,{ctxNow:AU.ctx.currentTime,perfNow:performance.now(),outLat:AU.outLat||0});
}
function loop(){
if(!st)return;
st.raf=requestAnimationFrame(loop);
if(!EL.synthSheet.classList.contains('open')||R.editor!=='synth'||R.selT!==st.tg.i||!sndI()){close('zu');return;}
if(st.stroke&&st.stroke.wisch&&!R.playing){abortStroke();setMode('malen');info('Transport angehalten – Einwischen verworfen',true);}
const h=FORM.hash(cur());if(h!==st.h){st.h=h;st.dirty=true;if(!st.writing)st.last=null;}
const tn=now();
if(R.playing&&AU.ctx){if(tn-st.runT>=33){st.runT=tn;const u=heardU(AU.ctx.currentTime-(AU.outLat||0));if(u!==st.runU){st.runU=u;st.dirty=true;}}}
else if(st.runU!=null){st.runU=null;st.dirty=true;}
if(st.anim||st.glow||st.qhl.size)st.dirty=true;
if(tn-st.btnT>200){st.btnT=tn;updButtons();}
if(st.dirty)draw();
}
function down(e){
if(st.stroke||(e.pointerType==='mouse'&&e.button>0))return;
if(st.mode==='wischen'){const why=wischWhy();if(why){info(why,true);setMode('malen');return;}}
e.preventDefault();
try{st.cv.setPointerCapture(e.pointerId);}catch(x){}
const[u,y]=pos(e),prev=cur();
st.stroke={id:e.pointerId,t0:now(),raw:FORMCLEAN.newRaw(),u0:TK,u1:0,lu:u,ly:y,y,prev,wisch:st.mode==='wischen',pvT:0,ws:null};
gestBegin('form'+e.pointerId,()=>abortStroke());
if(st.stroke.wisch){st.stroke.ws={u:null,y:null};wipe(e);}
else{const r=FORMCLEAN.paint(st.stroke.raw,[[u,y]]);grow(r);st.stroke.qb=Math.floor(u/(TK/zyk()));}
st.last=null;st.dirty=true;
}
function grow(r){if(!r)return;const s=st.stroke;if(r.u0<s.u0)s.u0=r.u0;if(r.u1>s.u1)s.u1=r.u1;}
function evs(e){let L=null;try{L=e.getCoalescedEvents?e.getCoalescedEvents():null;}catch(x){L=null;}return L&&L.length?L:[e];}
function move(e){
const s=st.stroke;if(!s||e.pointerId!==s.id)return;
if(s.wisch){wipe(e);return;}
const beat=TK/zyk(),tn=now();
for(const q of evs(e)){
const[u,y]=pos(q);
grow(FORMCLEAN.paint(s.raw,[[s.lu,s.ly],[u,y]]));
const qb=Math.floor(u/beat);if(qb!==s.qb){const b=Math.max(qb,s.qb);if(b>0&&b<zyk()+.5)st.qhl.set(b,tn);s.qb=qb;}
s.lu=u;s.ly=y;s.y=y;
}
st.dirty=true;
}
function wipe(e){
const s=st.stroke;
for(const q of evs(e)){
const th=hoer(q),u=heardU(th);if(u==null)continue;
const y=pos(q)[1];
grow(FORMCLEAN.wischPaint(s.raw,s.ws,u,y));s.y=y;st.runU=u;
}
const tn=now();
if(tn-s.pvT>=33&&s.u1>=s.u0){s.pvT=tn;const r=FORMCLEAN.clean(s.raw,s.u0,s.u1,s.prev,Object.assign(rOpt(),{on:false}));if(r&&r.f){s.pv=r.f;wkLf(st.tg.i,st.tg.n,r.f);}}
st.dirty=true;
}
function rOpt(){const R_=raster();return{lines:R_.lines,Z:R_.Z};}
function up(e){
const s=st.stroke;if(!s||e.pointerId!==s.id)return;
if(e.type==='pointercancel'){abortStroke();return;}
move(e);
st.stroke=null;gestEnd('form'+s.id);
try{st.cv.releasePointerCapture(e.pointerId);}catch(x){}
const dur=now()-s.t0;
if(s.u1<s.u0||(s.u1-s.u0<4&&dur<150)){if(s.wisch&&s.pv)wkLf(st.tg.i,st.tg.n,s.prev);st.dirty=true;return;}
const res=FORMCLEAN.clean(s.raw,s.u0,s.u1,s.prev,Object.assign(rOpt(),{on:st.clean}));
if(!res||!res.f){
if(s.wisch)wkLf(st.tg.i,st.tg.n,s.prev);
info(res&&res.err==='zu-viele'?'Zu viele Abschnitte – Strich nicht übernommen':'',true);st.dirty=true;return;
}
const from=shownFrom(s);
commit(res.f,label()+(s.wisch?' Form eingewischt':' Form gemalt'));
st.last={prev:s.prev,raw:s.raw,u0:s.u0,u1:s.u1};
landed(res,from);
haptic('snap');
}
function shownFrom(s){const f=s.prev,b=f?FORMCLEAN.sample(f):new Float32Array(TK+1);for(let u=0;u<=TK;u++)if(s.raw[u]===s.raw[u])b[u]=s.raw[u];return b;}
function landed(res,from){
const to=FORMCLEAN.sample(res.f);
st.anim=reduced()?null:{from,to,t0:now()};
st.glow=res.hl&&res.hl.length?{hl:res.hl,t0:now()}:null;
const S_=res.stats||{},parts=[];
if(S_.rampen)parts.push(S_.rampen+(S_.rampen===1?' Rampe':' Rampen'));
if(S_.stufen)parts.push(S_.stufen+(S_.stufen===1?' Stufe':' Stufen'));
if(S_.kurven)parts.push(S_.kurven+(S_.kurven===1?' Kurve':' Kurven'));
let msg=st.clean?'Aufgeräumt'+(parts.length?': '+parts.join(' · '):''):'Nicht aufgeräumt: '+(res.f.k.length-1)+' Abschnitte';
const cyc=zyk()*60/S.bpm,sr=AU.ctx?AU.ctx.sampleRate:48000;
if(FORMCLEAN.fine(res.f,cyc,sr))msg='Sehr fein für '+zykName()+' bei '+Math.round(S.bpm)+' BPM: Kanten werden weicher';
info(msg,false);st.dirty=true;
}
function commit(f,lbl){
const i=st.tg.i,b=soundSnapshot(i);
st.writing=true;lfoFormWrite(i,st.tg.n,f);st.h=FORM.hash(cur());st.writing=false;
commitSound(i,b,lbl);updButtons();
}
function abortStroke(){
const s=st&&st.stroke;if(!s)return;
st.stroke=null;gestEnd('form'+s.id);
try{st.cv.releasePointerCapture(s.id);}catch(x){}
if(s.wisch)wkLf(st.tg.i,st.tg.n,s.prev);
st.runU=null;st.dirty=true;setMode('malen');
}
function toggleClean(){
st.clean=!st.clean;setUiPref('formClean',st.clean);updButtons();
const L=st.last;
if(L&&FORM.hash(cur())===st.h){
const res=FORMCLEAN.clean(L.raw,L.u0,L.u1,L.prev,Object.assign(rOpt(),{on:st.clean}));
if(res&&res.f){const from=FORMCLEAN.sample(cur());commit(res.f,st.clean?'Aufräumen an':'Aufräumen aus');st.last=L;landed(res,from);return;}
}
info(st.clean?'Aufräumen an (nächste Striche)':'Aufräumen aus (nächste Striche)');
}
function pickLib(name){
const f=FORM.lib()[name];if(!f)return;
abortStroke();st.last=null;
const from=FORMCLEAN.sample(cur()||f);
commit(JSON.parse(JSON.stringify(f)),label()+' Form '+name);
st.anim=reduced()?null:{from,to:FORMCLEAN.sample(f),t0:now()};
info(name);if(ED.lcd)lcdShow(label()+' Form',name);
}
function rasterPop(){
openPop(st.btn.grid,p=>{
p.classList.add('fsgrid');
for(const[nm,g]of FORMCLEAN.RASTER){
const b=el('button','rb'+(Math.abs(g-st.grid)<1e-9?' on':''),esc(nm));b.style.cssText='min-width:64px;height:44px;margin:2px';
onTap(b,()=>{st.grid=g;setUiPref('formRaster',g);closePop();st.dirty=true;renderInfo();});p.appendChild(b);
}
},{above:true});
}
function doUndo(fn){abortStroke();st.last=null;fn();st.h=FORM.hash(cur());st.dirty=true;updButtons();renderInfo();}
function open(tg){
if(st)close('neu');
if(!tg||tg.kind!=='lfo'||!sndOf(tg.i))return false;
if(!document.getElementById('formSheetCss')){const s=document.createElement('style');s.id='formSheetCss';s.textContent=css;document.head.appendChild(s);}
const sh=el('section','sheet ed open');sh.id='formSheet';sh.setAttribute('aria-label','Form');
sh.style.setProperty('--tc',`var(--t${tg.i+1})`);
const P=uiPrefs();
st={tg,el:sh,mode:'malen',grid:FORMCLEAN.RASTER.some(r=>Math.abs(r[1]-P.formRaster)<1e-9)?+P.formRaster:.25,clean:P.formClean!==false,
stroke:null,last:null,anim:null,glow:null,qhl:new Map(),msg:'',msgHot:false,runU:null,runT:0,btnT:0,drawN:0,drawMs:[],h:'',infs:[],btn:{},writing:false,opened:now()};
const head=el('div','fs-head'),done=el('button','rb fs-done','◂ Fertig'),tt=el('div','fs-tt');
tt.append(el('b','',esc('Form · '+label()+' · '+trackNameOf(tg.i))),el('span','fs-inf q'));
const un=el('button','rb','↶'),re=el('button','rb','↷');un.setAttribute('aria-label','Rückgängig');re.setAttribute('aria-label','Wiederholen');
head.append(done,tt,un,re);
const main=el('div','fs-main'),lib=el('div','fs-lib'),fld=el('div','fs-fld'),cv=document.createElement('canvas');
for(const nm of Object.keys(FORM.lib())){const b=el('button','rb',esc(nm));b.dataset.lib=nm;lib.appendChild(b);}
fld.appendChild(cv);main.append(lib,fld);
const inf=el('div','fs-inf p'),ctl=el('div','fs-ctl');
const bM=el('button','rb','✎ Malen'),bW=el('button','rb','≋ <span class="lg">Einwischen</span><span class="kz">Wischen</span>');
const bG=el('button','rb','<span class="lg">Raster </span><span class="gv"></span> ▾'),bC=el('button','rb','<span class="lg">Aufräumen</span><span class="kz">Aufr.</span> ✓');
bM.setAttribute('aria-label','Malen');bW.setAttribute('aria-label','Einwischen');bG.setAttribute('aria-label','Raster');bC.setAttribute('aria-label','Aufräumen');
ctl.append(bM,bW,bG,bC);
sh.append(head,main,inf,ctl);
Object.assign(st,{head,ctl,fld,cv,ctx:cv.getContext('2d'),infs:[inf,tt.querySelector('.fs-inf')],btn:{done,undo:un,redo:re,malen:bM,wisch:bW,grid:bG,clean:bC}});
EL.app.appendChild(sh);
onTap(done,()=>close('fertig'));
onTap(un,()=>doUndo(undo));onTap(re,()=>doUndo(redo));
onTap(lib,b=>pickLib(b.dataset.lib),'button');
onTap(bM,()=>{abortStroke();setMode('malen');});
onTap(bW,()=>{const why=wischWhy();if(why){info(why,true);return;}setMode('wischen');info('Finger hoch und runter – geschrieben wird an der gehörten Stelle');});
onTap(bG,rasterPop);onTap(bC,toggleClean);
cv.addEventListener('pointerdown',down);cv.addEventListener('pointermove',move);
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('contextmenu',e=>e.preventDefault());
st.ro=typeof ResizeObserver==='function'?new ResizeObserver(()=>{if(!st)return;if(st.stroke)abortStroke();sizeCanvas();fit();}):null;
if(st.ro)st.ro.observe(fld);else window.addEventListener('resize',sizeCanvas);
sizeCanvas();fit();st.h=FORM.hash(cur());updButtons();renderInfo();draw();
st.raf=requestAnimationFrame(loop);
st.openMs=now()-st.opened;
return true;
}
function close(why){
if(!st)return;
abortStroke();
cancelAnimationFrame(st.raf);if(st.ro)st.ro.disconnect();
if(UI.pop&&st.el.contains(document.activeElement))closePop();
st.el.remove();st=null;
void why;
}
function state(){
if(!st)return{open:false};
const R_=raster(),q=st.drawMs.slice().sort((a,b)=>a-b);
const box=n=>{const r=n.getBoundingClientRect();return{x:r.left,y:r.top,w:r.width,h:r.height};};
return{open:true,tg:Object.assign({},st.tg),mode:st.mode,grid:st.grid,raster:{g:R_.g,name:R_.name,N:R_.N,rest:R_.rest,auto:R_.auto},
clean:st.clean,info:st.infs[0].textContent,infoQ:st.infs[1].textContent,last:!!st.last,stroke:st.stroke?{wisch:st.stroke.wisch,u0:st.stroke.u0,u1:st.stroke.u1}:null,
anim:!!st.anim,glow:!!st.glow,qhl:[...st.qhl.keys()],runU:st.runU,wischWhy:wischWhy(),kurz:st.el.classList.contains('kurz'),
drawN:st.drawN,drawMed:q.length?q[q.length>>1]:0,openMs:st.openMs,
field:box(st.fld),sheet:box(st.el),buttons:[...st.el.querySelectorAll('button')].map(b=>Object.assign(box(b),{t:b.textContent.trim(),sw:b.scrollWidth,cw:b.clientWidth}))};
}
return{open,close,state,abort:()=>abortStroke()};
})();
