const N=1024;const CS=[],SN=[];const KM=96;for(let k=0;k<KM;k++){CS.push(new Float64Array(N));SN.push(new Float64Array(N));for(let i=0;i<N;i++){CS[k][i]=Math.cos(2*Math.PI*k*i/N);SN[k][i]=Math.sin(2*Math.PI*k*i/N);}}
const X=new Float64Array(N);for(let i=0;i<N;i++)X[i]=Math.sin(2*Math.PI*i/N);
function cen(f){const y=new Float64Array(N);for(let i=0;i<N;i++)y[i]=f(X[i]);let s=0,w=0;for(let k=1;k<KM;k++){let a=0,b=0;const c=CS[k],d=SN[k];for(let i=0;i<N;i++){a+=y[i]*c[i];b+=y[i]*d[i];}const p=a*a+b*b;s+=k*p;w+=p;}return s/w;}
const cl=x=>x>1?1:x<-1?-1:x;
for(const[G,mid] of [[3.8,64],[3.8,48],[3.6,64],[3.85,80]]){let p=0,m=true,w=0;const s=[];
for(let a=0;a<=127;a++){const g=1+(G-1)*Math.min(a,mid)/mid,k=1+15*Math.max(0,a-mid)/(127-mid),c=cen(x=>cl(k*Math.sin(g*x)));if(c<p){m=false;w=Math.max(w,(p-c)/p);}p=Math.max(p,c);if(a%16===0||a===127)s.push(c.toFixed(2));}
console.log('G',G,'Knick',mid,m?'monoton':'nicht ('+(w*100).toFixed(2)+'%)',s.join(' '));}
