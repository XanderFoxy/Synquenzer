const src=require('fs').readFileSync('foldc.cjs','utf8');eval(src.slice(0,src.indexOf('const tri')));
const th=x=>Math.tanh(x);
const C={};for(const c of[.4,.5,.6,.7])C['sin+tanh c'+c]=g=>x=>c*Math.sin(g*x)+(1-c)*th(g*x);
for(const c of[.5,.6,.7])C['sin+tanh(x) c'+c]=g=>x=>c*Math.sin(g*x)+(1-c)*th(x*1.5);
for(const[k,F]of Object.entries(C)){let p=0,m=true,w=0;const s=[];for(let a=0;a<=127;a++){const g=1+15*a/127,c=cen(F(g));if(c<p){m=false;w=Math.max(w,(p-c)/p);}p=Math.max(p,c);if(a%16===0)s.push(c.toFixed(1));}
console.log(k.padEnd(18),m?'monoton':'nicht ('+(w*100).toFixed(1)+'%)',s.join(' '));}
