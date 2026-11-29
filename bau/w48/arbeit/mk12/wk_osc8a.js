oscFmt(v,N,dt1,m,ob,wr){
const Z=v.fz,T=MK_FA,L=MK_FL,B=MKW.fmtB,x=(m<0?0:m>1?1:m)*MK_FTN,i=x>=MK_FTN?MK_FTN-1:x|0,f=x-i,o=i*8,xv=x*4/MK_FTN,j=xv>=4?3:xv|0,u=xv-j,fresh=v.fzN<0;v.fzN=1;
const f0=dt1*SR,bw=MKW.fmtBw*f0,pq=(MK_FNA+MK_FNK*Math.log(f0)-24)/12,qi=pq<=0?0:pq>=MK_FPN-1?MK_FPN-2:pq|0,qf=pq<=0?0:pq>=MK_FPN-1?1:pq-qi,
Q=MK_FN,na=Q[i*MK_FPN+qi]+(Q[i*MK_FPN+qi+1]-Q[i*MK_FPN+qi])*qf,nb=Q[(i+1)*MK_FPN+qi]+(Q[(i+1)*MK_FPN+qi+1]-Q[(i+1)*MK_FPN+qi])*qf,nm=na+(nb-na)*f;
for(let k=0;k<4;k++){
const k0=T[o+4+k]+(T[o+12+k]-T[o+4+k])*f,kk=bw>B[k]?k0*bw/B[k]:k0;
const g=lut(GTAN,MK_FNA+MK_FNK*(L[j*4+k]+(L[j*4+4+k]-L[j*4+k])*u)),a=1/(1+g*(g+kk)),c=(T[o+k]+(T[o+8+k]-T[o+k])*f)*(kk/k0)*nm;
