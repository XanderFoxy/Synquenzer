// Spektralhuelle per LPC (Standard-Formantschaetzung): Tiefpass + Dezimierung auf 12 kHz, Hamming, Autokorrelation, Levinson
function env(x,a,n,sr,order,pre,fsT){
 const D=Math.round(sr/(fsT||12000)),fs=sr/D,L=63,h=[];let hs=0;for(let i=0;i<L;i++){const t=i-(L-1)/2,fc=.42*fs/sr,s=t===0?2*fc:Math.sin(2*Math.PI*fc*t)/(Math.PI*t),w=.54-.46*Math.cos(2*Math.PI*i/(L-1));h.push(s*w);hs+=s*w;}
 const y=[];for(let i=a;i+L<a+n;i+=D){let s=0;for(let j=0;j<L;j++)s+=x[i+j]*h[j]/hs;y.push(s);}
 const z=y.map((v,i)=>(i?v-(pre==null?.9:pre)*y[i-1]:v)).map((v,i,ar)=>v*(.54-.46*Math.cos(2*Math.PI*i/(ar.length-1))));
 const p=order||12,R=[];for(let k=0;k<=p;k++){let s=0;for(let i=k;i<z.length;i++)s+=z[i]*z[i-k];R.push(s);}
 R[0]*=1+1e-9;let E=R[0];const A=new Float64Array(p+1);A[0]=1;
 for(let i=1;i<=p;i++){let k=R[i];for(let j=1;j<i;j++)k+=A[j]*R[i-j];k=-k/E;const B=A.slice();for(let j=1;j<i;j++)A[j]=B[j]+k*B[i-j];A[i]=k;E*=1-k*k;}
 return f=>{const w=2*Math.PI*f/fs;let re=0,im=0;for(let j=0;j<=p;j++){re+=A[j]*Math.cos(w*j);im-=A[j]*Math.sin(w*j);}return -10*Math.log10(re*re+im*im);};
}
function peaks(E,lo,hi,step){const P=[];let a=E(lo),b=E(lo+step);for(let f=lo+step;f<hi;f+=step){const c=E(f+step);if(b>a&&b>=c)P.push(f);a=b;b=c;}return P;}
module.exports={env,peaks};
