const MK_FTN=32,MK_FPN=7,MK_FOQ=MKW.vowOQ,MK_FL=new Float64Array(20),MK_FNA=69-12*Math.log2(440),MK_FNK=12/Math.LN2;
['a','e','i','o','u'].forEach((n,j)=>{for(let k=0;k<4;k++)MK_FL[j*4+k]=Math.log(MKW.VOW[n][k]);});
const MK_FA=new Float64Array((MK_FTN+1)*8),MK_FN=new Float64Array((MK_FTN+1)*MK_FPN);
(()=>{
const T=MK_FA,B=MKW.fmtB,N=512,y=new Float64Array(N),F=new Float64Array(4),A=new Float64Array(4),G=new Float64Array(4),K=new Float64Array(4);
for(let s=0;s<=MK_FTN;s++){
const x=4*s/MK_FTN,j=x>=4?3:Math.floor(x),u=x-j;
for(let k=0;k<4;k++){F[k]=Math.exp(MK_FL[j*4+k]+(MK_FL[j*4+4+k]-MK_FL[j*4+k])*u);K[k]=B[k]/F[k];}
for(let k=0;k<4;k++){const f=F[k];let a=f/1000;for(let m=0;m<4;m++){const r=f/F[m],d=1-r*r;a/=Math.sqrt(d*d+r*r*K[m]*K[m]);}T[s*8+k]=(k&1?-a:a)*K[k];T[s*8+4+k]=K[k];}
}
for(let q=0;q<MK_FPN;q++){
const f0=440*Math.pow(2,(24+12*q-69)/12),fq=f0/MK_VREF,oq=MK_FOQ*(fq<1?fq:1),tp=MK_VTP*oq,tn=MK_VTN*oq,H=Math.max(1,Math.min(160,Math.floor(Math.min(5000,.45*SR)/f0))),bw=MKW.fmtBw*f0;
for(let i=0;i<N;i++){const t=(i+.5)/N;y[i]=t<tp?.5-.5*Math.cos(Math.PI*t/tp):t<oq?Math.cos(.5*Math.PI*(t-tp)/tn):0;}
const P2=new Float64Array(H+1),TH=new Float64Array(H+1);
for(let h=1;h<=H;h++){const c=Math.cos(2*Math.PI*h/N),sn=-Math.sin(2*Math.PI*h/N);let pr=1,pi=0,re=0,im=0;
for(let i=0;i<N;i++){re+=y[i]*pr;im+=y[i]*pi;const w=pr*c-pi*sn;pi=pr*sn+pi*c;pr=w;}
P2[h]=(re*re+im*im)*4/(N*N);TH[h]=Math.tan(Math.PI*Math.min(h*f0,.49*SR)*ISR);}
for(let s=0;s<=MK_FTN;s++){
const x=4*s/MK_FTN,j=x>=4?3:Math.floor(x),u=x-j;
for(let k=0;k<4;k++){const f=Math.exp(MK_FL[j*4+k]+(MK_FL[j*4+4+k]-MK_FL[j*4+k])*u);G[k]=Math.tan(Math.PI*Math.min(f,.45*SR)*ISR);K[k]=T[s*8+4+k]*(bw>B[k]?bw/B[k]:1);A[k]=T[s*8+k]/T[s*8+4+k]*K[k];}
let pw=0;
for(let h=1;h<=H;h++){let sr=0,si=0;
for(let k=0;k<4;k++){const r=TH[h]/G[k],dr=1-r*r,di=r*K[k],qq=dr*dr+di*di;sr+=A[k]*di/qq*r;si+=A[k]*dr/qq*r;}
pw+=P2[h]*(sr*sr+si*si)*.5;}
MK_FN[s*MK_FPN+q]=pw>0?Math.min(MKW.fmtRms/Math.sqrt(pw),MKW.fmtMax):0;
}
}
})();
