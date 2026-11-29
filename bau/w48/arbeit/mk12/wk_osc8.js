oscFmt(v,N,dt1,m,ob,wr){
const Z=v.fz,T=MK_FA,L=MK_FL,B=MKW.fmtB,x=(m<0?0:m>1?1:m)*MK_FTN,i=x>=MK_FTN?MK_FTN-1:x|0,f=x-i,o=i*8,xv=x*4/MK_FTN,j=xv>=4?3:xv|0,u=xv-j,fresh=v.fzN<0;v.fzN=1;
const f0=dt1*SR,bw=MKW.fmtBw*f0,pq=(MK_FNA+MK_FNK*Math.log(f0)-24)/12,qi=pq<=0?0:pq>=MK_FPN-1?MK_FPN-2:pq|0,qf=pq<=0?0:pq>=MK_FPN-1?1:pq-qi,
Q=MK_FN,na=Q[i*MK_FPN+qi]+(Q[i*MK_FPN+qi+1]-Q[i*MK_FPN+qi])*qf,nb=Q[(i+1)*MK_FPN+qi]+(Q[(i+1)*MK_FPN+qi+1]-Q[(i+1)*MK_FPN+qi])*qf,nm=na+(nb-na)*f;
for(let k=0;k<4;k++){
const k0=T[o+4+k]+(T[o+12+k]-T[o+4+k])*f,kk=bw>B[k]?k0*bw/B[k]:k0;
const g=lut(GTAN,MK_FNA+MK_FNK*(L[j*4+k]+(L[j*4+4+k]-L[j*4+k])*u)),a=1/(1+g*(g+kk)),c=(T[o+k]+(T[o+8+k]-T[o+k])*f)*(kk/k0)*nm;
if(fresh){Z[8+k]=g;Z[12+k]=a;Z[16+k]=c;}
Z[20+k]=g;Z[24+k]=a;Z[28+k]=c;
}
const iN=1/N;
let g0=Z[8],g1=Z[9],g2=Z[10],g3=Z[11],a0=Z[12],a1=Z[13],a2=Z[14],a3=Z[15],c0=Z[16],c1=Z[17],c2=Z[18],c3=Z[19];
const dg0=(Z[20]-g0)*iN,dg1=(Z[21]-g1)*iN,dg2=(Z[22]-g2)*iN,dg3=(Z[23]-g3)*iN,da0=(Z[24]-a0)*iN,da1=(Z[25]-a1)*iN,da2=(Z[26]-a2)*iN,da3=(Z[27]-a3)*iN,
dc0=(Z[28]-c0)*iN,dc1=(Z[29]-c1)*iN,dc2=(Z[30]-c2)*iN,dc3=(Z[31]-c3)*iN;
let p0=Z[0],q0=Z[1],p1=Z[2],q1=Z[3],p2=Z[4],q2=Z[5],p3=Z[6],q3=Z[7],t=v.t1;
const fq=dt1*SR/MK_VREF;let oq=MK_FOQ*(fq<1?fq:1);if(oq<1e-3)oq=1e-3;
const tp=MK_VTP*oq,tn=MK_VTN*oq,ip=SINE_N/(2*tp),iq=SINE_N/(4*tn),jb=1.5707963267948966*dt1/(6*tn),idt=1/dt1;
for(let n=0;n<N;n++){
t+=dt1;let wrap=-1;if(t>=1){t-=1;wrap=t*idt;}wr[n]=wrap;
let y=0;
if(t<tp){const s=t*ip+1024,k=s|0;y=.5-.5*(SINE[k]+(SINE[k+1]-SINE[k])*(s-k));}
else if(t<oq){const s=(t-tp)*iq+1024,k=s|0;y=SINE[k]+(SINE[k+1]-SINE[k])*(s-k);}
const e=t-oq,ae=e<0?-e:e;if(ae<dt1){const d=1-ae*idt;y+=jb*d*d*d;}
g0+=dg0;g1+=dg1;g2+=dg2;g3+=dg3;a0+=da0;a1+=da1;a2+=da2;a3+=da3;c0+=dc0;c1+=dc1;c2+=dc2;c3+=dc3;
let b=g0*a0,w=y-q0,r=a0*p0+b*w,s=q0+b*p0+g0*b*w;p0=2*r-p0;q0=2*s-q0;let out=c0*r;
b=g1*a1;w=y-q1;r=a1*p1+b*w;s=q1+b*p1+g1*b*w;p1=2*r-p1;q1=2*s-q1;out+=c1*r;
b=g2*a2;w=y-q2;r=a2*p2+b*w;s=q2+b*p2+g2*b*w;p2=2*r-p2;q2=2*s-q2;out+=c2*r;
b=g3*a3;w=y-q3;r=a3*p3+b*w;s=q3+b*p3+g3*b*w;p3=2*r-p3;q3=2*s-q3;out+=c3*r;
ob[n]=out;
}
const fl=mkFl;
Z[0]=fl(p0);Z[1]=fl(q0);Z[2]=fl(p1);Z[3]=fl(q1);Z[4]=fl(p2);Z[5]=fl(q2);Z[6]=fl(p3);Z[7]=fl(q3);
for(let k=0;k<12;k++)Z[8+k]=Z[20+k];
v.t1=t;
}
sqEnv3(v,so){
const st=v.e3s,e=this.T.e3,da=so[37],dd=so[38],ds=so[39],dr=so[40];
let Ev=v.sqE3,on=v.sqO3;const ps=v.sqS3;
if(st!==ps||(st===3&&ds!==v.sqU3)){
const any=da||dd||ds||dr,W=MKW;
if(st===ps&&on&&any){const sv=W.sus(mkCl(e.s+ds,0,127));Ev.s=sv;Ev.dT=sv-MK_RD;}
else if(any){if(!Ev)Ev={};mkEnvC(Ev,W.atk(mkCl(e.a+da,0,127)),W.dec(mkCl(e.d+dd,0,127)),W.sus(mkCl(e.s+ds,0,127)),W.dec(mkCl(e.r+dr,0,127)));on=true;}
else on=false;
v.sqE3=Ev;v.sqS3=st;v.sqU3=ds;v.sqO3=on;
}
return on?Ev:this.E3;
}
