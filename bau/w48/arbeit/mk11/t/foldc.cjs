// Schwerpunkt (Teiltonnummer, leistungsgewichtet) eines gefalteten Sinus ueber die Staerke
const N=2048;
function cen(f){const re=new Float64Array(N),im=new Float64Array(N);for(let i=0;i<N;i++)re[i]=f(Math.sin(2*Math.PI*i/N));
// DFT nur bis k=200
let s=0,w=0;for(let k=1;k<200;k++){let a=0,b=0;for(let i=0;i<N;i++){a+=re[i]*Math.cos(2*Math.PI*k*i/N);b+=re[i]*Math.sin(2*Math.PI*k*i/N);}const p=a*a+b*b;s+=k*p;w+=p;}return s/w;}
const tri=u=>{let x=(u+1)/4;x-=Math.floor(x);return x<.5?4*x-1:3-4*x;};
const cands={
 sin:(g)=>x=>Math.sin(g*x),
 sinDry50:(g)=>x=>Math.sin(g*x)+.5*x,
 tri:(g)=>x=>tri(g*x),
 sinHalf:(g)=>x=>Math.sin(.5*Math.PI*g*x),
 sinmix:(g)=>x=>{const m=Math.min(1,(g-1)/3);return (1-m)*x+m*Math.sin(g*x);},
};
for(const[k,F]of Object.entries(cands)){const c=[];let mono=true,prev=-1,worst=0;for(let a=0;a<=127;a+=4){const g=1+15*a/127,v=cen(F(g));c.push(v);if(v<prev){mono=false;worst=Math.max(worst,(prev-v)/prev);}prev=Math.max(prev,v);}
console.log(k.padEnd(10),mono?'monoton':'NICHT monoton (max Rueckgang '+(worst*100).toFixed(0)+'%)',c.filter((_,i)=>i%4===0).map(x=>x.toFixed(1)).join(' '));}
const more={
 bias45:(g)=>x=>Math.sin(g*x+Math.PI/4),
 bias30:(g)=>x=>Math.sin(g*x+Math.PI/6),
 avg3:(g)=>x=>(Math.sin(g*x*.8)+Math.sin(g*x)+Math.sin(g*x*1.25))/3,
 avg2:(g)=>x=>(Math.sin(g*x*.85)+Math.sin(g*x*1.15))/2,
};
for(const[k,F]of Object.entries(more)){const c=[];let mono=true,prev=-1,worst=0;for(let a=0;a<=127;a+=2){const g=1+15*a/127,v=cen(F(g));c.push(v);if(v<prev){mono=false;worst=Math.max(worst,(prev-v)/prev);}prev=Math.max(prev,v);}
console.log(k.padEnd(10),mono?'monoton':'NICHT monoton (max Rueckgang '+(worst*100).toFixed(1)+'%)',c.filter((_,i)=>i%8===0).map(x=>x.toFixed(1)).join(' '));}
