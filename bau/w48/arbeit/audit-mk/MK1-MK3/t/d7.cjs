const H=require('./h.cjs');const {mk,dB,ok,A,sr,render,W,M}=H;
const hp=x=>{const y=Float64Array.from(x);for(let st=0;st<2;st++){const g=Math.tan(Math.PI*4000/sr),k=Math.SQRT2,a1=1/(1+g*(g+k)),a2=g*a1,a3=g*a2;let i1=0,i2=0;for(let i=0;i<y.length;i++){const v0=y[i],v3=v0-i2,v1=a1*i1+a2*v3,v2=i2+a2*i1+a3*v3;i1=2*v1-i1;i2=2*v2-i2;y[i]=v0-k*v1-v2;}}return y;};
const med=a=>{const b=a.slice().sort((x,y)=>x-y);return b[b.length>>1];};
function klick(x,i0,span){const h=hp(x),W2=96,wE=(a,n)=>{let e=0;for(let i=a;i<a+n;i++)e+=h[i]*h[i];return 10*Math.log10(e/n+1e-30);};
 const pre=[],post=[];for(let a=i0-14400;a<i0-480;a+=W2)pre.push(wE(a,W2));for(let a=i0+(span||4800);a<i0+(span||4800)+14400;a+=W2)post.push(wE(a,W2));
 const ref=Math.max(med(pre),med(post));let worst=-1e9;for(let a=i0-W2;a<i0+(span||2400);a+=W2/2){const e=wE(a,W2);if(e>-80)worst=Math.max(worst,e);}
 const rw=a=>A.rms(x,a,a+480),mp=[],mq=[];for(let a=i0-14400;a<i0-960;a+=240)mp.push(rw(a));for(let a=i0+(span||4800);a<i0+(span||4800)+14400;a+=240)mq.push(rw(a));
 const quiet=Math.min(med(mp),med(mq));let mn=1e9;for(let a=i0-240;a<i0+(span||2400);a+=120)mn=Math.min(mn,rw(a));return{klick:worst-ref,ein:dB(mn/quiet)};}
const ev=[[0,'on',48,.9],[0,'on',55,.7],[.01,'on',64,.8],[1.9,'off',48],[1.9,'off',55],[1.9,'off',64]];
const cases=[['Welle OSZ1 0->1',p=>p,{'t.0.o1.w':1}],['Welle OSZ2 0->2',p=>{p.t[0].mix.o2=100;},{'t.0.o2.w':2}],['OSC MOD aus->Sync',p=>{p.t[0].mix.o2=100;p.t[0].o2.semi=7;},{'t.0.o2.mod':2}],['Filtertyp 24LPF->12HPF',p=>{p.t[0].f.cut=70;},{'t.0.f.type':3}],['HK|GATE',p=>{p.t[0].e2.s=90;},{'t.0.a.gate':1}],
 ['Zuweisung Poly->Mono',p=>p,{'t.0.asg':0}],['Prioritaet Last->High',p=>p,{'t.0.prio':2}],['Ausloesung Multi->Single',p=>{p.t[0].asg=0;},{'t.0.trig':0}],['MODUS Single->Dual',p=>{p.t[1].o1.w=2;},{mode:1}],['MODUS Single->Split',p=>{p.t[1].o1.w=2;},{mode:2}],['STIMMEN 2+2->1+3',p=>{p.mode=1;},{tv:0}]];
for(const [lab,fn,set] of cases){const p=M.init();fn(p);const q=M.normMk(p);const r=render(W,{mk:q,ev,sec:2,at:[[1,{mkSet:set}]]});const k=klick(r.l,sr);ok('MK1-18/MK3-09 '+lab,k.klick<=6,'M-KLICK '+k.klick.toFixed(1)+' dB, M-EINBRUCH '+k.ein.toFixed(1)+' dB');}
console.log('FEHLER',H.fails);
