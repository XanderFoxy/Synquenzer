// Fehlersuche r2: welche Teiltoene weichen ab
const fs=require('fs'),path=require('path'),vm=require('vm');const D=path.join(__dirname,'..');
const ctx={console,Math,Float32Array,Float64Array,Int16Array,Uint16Array,Uint8Array,DataView,ArrayBuffer,Map,Set,JSON,Date,String,Number,Array,Object,Promise,setTimeout,performance,TextEncoder};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(D,'rec.js'),'utf8')+';this.MKREC=MKREC;',ctx);
const MKT={group:n=>['x',1,-9],OCTF:[...Array(8)].map((_,j)=>440*Math.pow(2,(24+12*j-69)/12)),harm:()=>({A:new Float64Array(513)}),norm:()=>1};
const ewSrc=fs.readFileSync(path.join(D,'ew.js'),'utf8').split('/*}EW*/')[0];
vm.runInContext('var MKTAB=this.MKT;'+ewSrc.replace(/^const /mg,'var ')+';this.ewCompose=ewCompose;',Object.assign(ctx,{MKT,localStorage:null,window:{}}));
const M=ctx.MKREC,sr=48000;let seed=1;const rnd=()=>{seed=(seed*1103515245+12345)>>>0;return seed/4294967296-.5;};
function chain(x){let hp=0,px=0,lp=0;const a=Math.exp(-2*Math.PI*25/sr),b=Math.exp(-2*Math.PI*9000/sr);for(let i=0;i<x.length;i++){const v=x[i];hp=a*(hp+v-px);px=v;lp=(1-b)*hp+b*lp;x[i]=lp*.5+rnd()*2e-5;}return x;}
function render(A,P,r){const seg=[];for(let j=0;j<7;j++){const f0=440*Math.pow(2,(24+12*j-69)/12),ft=f0/r,n=Math.round(2*sr);const y=new Float32Array(n);
for(let k=1;k<A.length;k++){if(!A[k]||k*ft>.45*sr)continue;const w=2*Math.PI*k*ft/sr;for(let i=0;i<n;i++)y[i]+=A[k]*Math.sin(w*i+P[k]);}for(let i=0;i<240;i++){y[i]*=i/240;y[n-1-i]*=i/240;}seg.push(y,new Float32Array(Math.round((j===3?1.6:1)*sr)));}
const L=seg.reduce((a,b)=>a+b.length,0)+sr,x=new Float32Array(L);let o=Math.round(.5*sr);for(const s of seg){x.set(s,o);o+=s.length;}return chain(x);}
(async()=>{const K=128,As=new Float64Array(K+1),Ps=new Float64Array(K+1);for(let k=1;k<=K;k++){As[k]=2/Math.PI/k;Ps[k]=Math.PI;}
const ref=await M.analyze(M.STEPS[1],render(As,Ps,1),sr);
for(const r of[1,2,1.49831]){const A=new Float64Array(K+1),P=new Float64Array(K+1);for(let k=1;k<=K;k++){A[k]=(k%3===0?.4:.15)/Math.sqrt(k)*(r===2&&k%2?0.3:1);P[k]=(k*k*.37)%(2*Math.PI);}
const w=await M.analyze(M.STEPS[12],render(A,P,r),sr);console.log('r',r,w.r,w.oct.map(o=>o.j+':'+o.stab+'/'+o.cent.toFixed(2)).join(' '));
const m=ctx.ewCompose({ref,sw11:w}).map[11];const bad=[];for(let j=0;j<7;j++){const ft=440*Math.pow(2,(24+12*j-69)/12)/r;for(let k=1;k<=w.oct[j].K;k++){if(A[k]<1e-4||k*ft>20000)continue;const d=20*Math.log10(m.a[j][k]/A[k]);if(Math.abs(d)>.5)bad.push(j+'/'+k+':'+d.toFixed(2)+'@'+Math.round(k*ft));}}console.log(bad.slice(0,20).join(' '));}
const T=M.tonesOf(render(As,Ps,1),sr);console.log(T.tones.map(t=>((t.s/sr-.5)*1000).toFixed(1)));
})();
