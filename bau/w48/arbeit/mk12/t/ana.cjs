// Analyse: FFT, Welch-Spektrum, Teiltoene, gefaltete Energie (B.6 Nr. 12), Schwerpunkt
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let x=re[i];re[i]=re[j];re[j]=x;x=im[i];im[i]=im[j];im[j]=x;}}
for(let len=2;len<=n;len<<=1){const h=len>>1,a=-2*Math.PI/len;const cw=Math.cos(a),sw=Math.sin(a);for(let i=0;i<n;i+=len){let c=1,s=0;for(let j=0;j<h;j++){const k=i+j,l=k+h,tr=re[l]*c-im[l]*s,ti=re[l]*s+im[l]*c;re[l]=re[k]-tr;im[l]=im[k]-ti;re[k]+=tr;im[k]+=ti;const c2=c*cw-s*sw;s=c*sw+s*cw;c=c2;}}}}
function welch(x,a,b,N){N=N||4096;const P=new Float64Array(N/2);let m=0;const re=new Float64Array(N),im=new Float64Array(N);
for(let s=a;s+N<=b;s+=N/2){for(let i=0;i<N;i++){const w=.5-.5*Math.cos(2*Math.PI*i/(N-1));re[i]=x[s+i]*w;im[i]=0;}fft(re,im);for(let k=0;k<N/2;k++)P[k]+=re[k]*re[k]+im[k]*im[k];m++;}
for(let k=0;k<N/2;k++)P[k]/=m;return P;}
function spec(x,a,N,win){const re=new Float64Array(N),im=new Float64Array(N);let mu=0;for(let i=0;i<N;i++)mu+=x[a+i];mu/=N;
for(let i=0;i<N;i++){const w=win==='bh'?.42-.5*Math.cos(2*Math.PI*i/(N-1))+.08*Math.cos(4*Math.PI*i/(N-1)):.5-.5*Math.cos(2*Math.PI*i/(N-1));re[i]=(x[a+i]-mu)*w;}fft(re,im);const P=new Float64Array(N/2);for(let k=0;k<N/2;k++)P[k]=re[k]*re[k]+im[k]*im[k];return P;}
function harm(P,f0,k,sr,N){const bin=sr/N,c=Math.round(k*f0/bin);let e=0;for(let j=c-4;j<=c+4;j++)if(j>0&&j<P.length)e+=P[j];return e;}
function alias(x,f0,sr,a){const N=1<<15;const P=spec(x,a==null?x.length-N:a,N,'bh'),bin=sr/N;let H=0,A=0;
for(let k=1;k<N/2;k++){const f=k*bin;if(f<20||f>10000||f<f0/2)continue;const h=Math.round(f/f0),d=Math.abs(k-h*f0/bin);if(h>=1&&d<=6)H+=P[k];else A+=P[k];}return 10*Math.log10(A/H);}
function centroid(x,a,N,sr){const P=spec(x,a,N);let s=0,w=0;for(let k=1;k<P.length;k++){const f=k*sr/N;if(f>20000)break;s+=f*P[k];w+=P[k];}return s/w;}
const rms=(x,a,b)=>{let e=0;for(let i=a;i<b;i++)e+=x[i]*x[i];return Math.sqrt(e/(b-a));};
const db=x=>20*Math.log10(x);
function bad(r){let nan=0,den=0,pk=0;for(const c of[r.l,r.r])for(const x of c){if(x!==x||!isFinite(x))nan++;else{const a=Math.abs(x);if(a>pk)pk=a;if(a>0&&a<1.2e-38)den++;}}return{nan,den,pk};}
module.exports={fft,welch,spec,harm,alias,centroid,rms,db,bad};
