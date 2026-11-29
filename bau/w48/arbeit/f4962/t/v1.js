MkTim.prototype.mkDrF=function mkDrF(v,A){
const z=v.dd,h0=MK_HB[0],h1=MK_HB[1],h2=MK_HB[2],h3=MK_HB[3];
let gd=v.dgA,kd=v.dkA,qd=v.dqA,pu=v.du,pv=v.dv,pF=v.dc;const dgd=(v.dgB-gd)/CR,dkd=(v.dkB-kd)/CR,dqd=(v.dqB-qd)/CR;
let ux0=z[0],ux1=z[1],ux2=z[2],ux3=z[3],uy0=z[4],uy1=z[5],uy2=z[6],uy3=z[7],wx0=z[8],wx1=z[9],wx2=z[10],wx3=z[11],wy0=z[12],wy1=z[13],wy2=z[14],wy3=z[15],pf1=z[16],pf2=z[17];
for(let n=0;n<CR;n++){
gd+=dgd;kd+=dkd;qd+=dqd;
const v3=A[n]-pf2,v1=MK_DPA1*pf1+MK_DPA2*v3,v2=pf2+MK_DPA2*pf1+MK_DPA3*v3;pf1=2*v1-pf1;pf2=2*v2-pf2;
let a=v2,b=v2,t;
t=a;a=(a-uy0)*h0+ux0;ux0=t;uy0=a;t=b;b=(b-uy1)*h1+ux1;ux1=t;uy1=b;
t=a;a=(a-uy2)*h2+ux2;ux2=t;uy2=a;t=b;b=(b-uy3)*h3+ux3;ux3=t;uy3=b;
const ua=gd*a,ub=gd*b;
let m=.5*(ua+pu),h=.5*(ua-pu),q=m*.15915494309189535;q-=(q+6755399441055744)-6755399441055744;let r=q*6.283185307179586;if(r>1.5707963267948966)r=3.141592653589793-r;else if(r<-1.5707963267948966)r=-3.141592653589793-r;
let s=r*r;const sa=r*(.99999748224983653+s*(-.1666516589542478+s*(.0083094937020576649-s*.00018446548000160273)));
s=h*h;const ya=sa*(s<.25?1-s*(.16666666666666666-s*.008333333333333333):Math.sin(h)/h);
m=.5*(ub+ua);h=.5*(ub-ua);q=m*.15915494309189535;q-=(q+6755399441055744)-6755399441055744;r=q*6.283185307179586;if(r>1.5707963267948966)r=3.141592653589793-r;else if(r<-1.5707963267948966)r=-3.141592653589793-r;
s=r*r;const sb=r*(.99999748224983653+s*(-.1666516589542478+s*(.0083094937020576649-s*.00018446548000160273)));
s=h*h;const yb=sb*(s<.25?1-s*(.16666666666666666-s*.008333333333333333):Math.sin(h)/h);
pu=ub;
const va=qd*ya,vb=qd*yb;let w=va<0?-va:va;const Fa=w<=1?.5*va*va:w-.5;w=vb<0?-vb:vb;const Fb=w<=1?.5*vb*vb:w-.5;
let dd=va-pv,ca,cb;if(dd>1e-6||dd<-1e-6)ca=(Fa-pF)/dd;else{const mm=.5*(va+pv);ca=mm>1?1:mm<-1?-1:mm;}
dd=vb-va;if(dd>1e-6||dd<-1e-6)cb=(Fb-Fa)/dd;else{const mm=.5*(vb+va);cb=mm>1?1:mm<-1?-1:mm;}
pv=vb;pF=Fb;
let l=cb,e=ca;
t=l;l=(l-wy0)*h0+wx0;wx0=t;wy0=l;t=l;l=(l-wy2)*h2+wx2;wx2=t;wy2=l;
t=e;e=(e-wy1)*h1+wx1;wx1=t;wy1=e;t=e;e=(e-wy3)*h3+wx3;wx3=t;wy3=e;
A[n]=.5*(l+e)*kd;
}
const fl=mkFl;
z[0]=fl(ux0);z[1]=fl(ux1);z[2]=fl(ux2);z[3]=fl(ux3);z[4]=fl(uy0);z[5]=fl(uy1);z[6]=fl(uy2);z[7]=fl(uy3);
z[8]=fl(wx0);z[9]=fl(wx1);z[10]=fl(wx2);z[11]=fl(wx3);z[12]=fl(wy0);z[13]=fl(wy1);z[14]=fl(wy2);z[15]=fl(wy3);z[16]=fl(pf1);z[17]=fl(pf2);
v.du=fl(pu);v.dv=fl(pv);v.dc=pF;
};
