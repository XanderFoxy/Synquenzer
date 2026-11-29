const src=require('fs').readFileSync('../wk_top.js','utf8');
const mkTh=x=>(x>=3?1:x<=-3?-1:x*(27+x*x)/(27+9*x*x));const MK_F3=9/18+4/3*Math.log(108);
const mkLogCosh=x=>{const a=x<0?-x:x;return a<3?a*a/18+1.3333333333333333*Math.log(27+9*a*a):a-3+MK_F3;};
const SR=48000,ISR=1/SR;eval(src.replace(/^const /gm,'var ').replace(/^function /gm,'function '));
const N=48000*10,x=new Float64Array(N);let t=0;for(let i=0;i<N;i++){x[i]=2*t-1;t+=130/48000;if(t>=1)t-=1;}
for(const g of[1,4,8.56,16]){let p=0,s=0;const t0=process.hrtime.bigint();for(let i=0;i<N;i++){const u=g*x[i];s+=mkAdT(u,p);p=u;}const dt=Number(process.hrtime.bigint()-t0)/1e6;
let cnt=0;p=0;for(let i=0;i<N;i++){const u=g*x[i];if(!(u<3&&u>-3&&p<3&&p>-3)&&!(u>=3&&p>=3)&&!(u<=-3&&p<=-3))cnt++;p=u;}
console.log('g',g,'ms je 480k Aufrufe',dt.toFixed(1),'ns/Aufruf',(dt*1e6/N).toFixed(1),'log-Zweig',cnt,s.toFixed(1));}
