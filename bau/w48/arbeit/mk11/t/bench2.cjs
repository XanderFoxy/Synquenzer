const SINE_N=4096,SINE=new Float64Array(SINE_N+2);for(let i=0;i<SINE_N+2;i++)SINE[i]=Math.sin(2*Math.PI*i/SINE_N);
function mkSinT(m){let q=m*.15915494309189535;q-=Math.floor(q);const x=q*SINE_N,i=x|0;return SINE[i]+(SINE[i+1]-SINE[i])*(x-i);}
function mkSnc(h){const a=h<0?-h:h;if(a<.5){const q=h*h;return 1-q*(.16666666666666666-q*(.008333333333333333-q*.0001984126984126984));}return Math.sin(h)/h;}
const N=960000,x=new Float64Array(N);let t=0;for(let i=0;i<N;i++){x[i]=2*t-1;t+=130/96000;if(t>=1)t-=1;}
for(let rep=0;rep<3;rep++){const g=8.56;let p=0,s=0,big=0;const t0=process.hrtime.bigint();for(let i=0;i<N;i++){const u=g*x[i];s+=mkSinT(.5*(u+p))*mkSnc(.5*(u-p));p=u;}const dt=Number(process.hrtime.bigint()-t0)/1e6;
p=0;for(let i=0;i<N;i++){const u=g*x[i];if(Math.abs(.5*(u-p))>=.5)big++;p=u;}
let s2=0;const t1=process.hrtime.bigint();p=0;let pc=1;for(let i=0;i<N;i++){const u=g*x[i],c=Math.cos(u),d=u-p;s2+=d>1e-7||d<-1e-7?(pc-c)/d:Math.sin(.5*(u+p));pc=c;p=u;}const dt2=Number(process.hrtime.bigint()-t1)/1e6;
console.log('LUT ns/Aufruf',(dt*1e6/N).toFixed(1),'gross',big,'| cos ns/Aufruf',(dt2*1e6/N).toFixed(1),(s-s2).toExponential(2));}
