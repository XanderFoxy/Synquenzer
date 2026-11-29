const N=1024;const CS=[],SN=[];for(let k=0;k<64;k++){CS.push(new Float64Array(N));SN.push(new Float64Array(N));for(let i=0;i<N;i++){CS[k][i]=Math.cos(2*Math.PI*k*i/N);SN[k][i]=Math.sin(2*Math.PI*k*i/N);}}
const X=new Float64Array(N);for(let i=0;i<N;i++)X[i]=Math.sin(2*Math.PI*i/N);
function cen(f){const y=new Float64Array(N);for(let i=0;i<N;i++)y[i]=f(X[i]);let s=0,w=0;for(let k=1;k<64;k++){let a=0,b=0;const c=CS[k],d=SN[k];for(let i=0;i<N;i++){a+=y[i]*c[i];b+=y[i]*d[i];}const p=a*a+b*b;s+=k*p;w+=p;}return s/w;}
const C={'sin':g=>x=>Math.sin(g*x),'u+u3/9':g=>x=>{const u=g*x;return Math.sin(u+u*u*u/9);},'u+u3/30':g=>x=>{const u=g*x;return Math.sin(u+u*u*u/30);},
'u+u|u|/4':g=>x=>{const u=g*x;return Math.sin(u+u*Math.abs(u)/4);},'u+u|u|/8':g=>x=>{const u=g*x;return Math.sin(u+u*Math.abs(u)/8);},'u+u|u|/2':g=>x=>{const u=g*x;return Math.sin(u+u*Math.abs(u)/2);}};
for(const[k,F]of Object.entries(C)){let p=0,m=true,w=0;const s=[];for(let a=0;a<=127;a++){const g=1+15*a/127,c=cen(F(g));if(c<p){m=false;w=Math.max(w,(p-c)/p);}p=Math.max(p,c);if(a%16===0)s.push(c.toFixed(1));}
console.log(k.padEnd(10),m?'monoton':'nicht ('+(w*100).toFixed(1)+'%)',s.join(' '));}
