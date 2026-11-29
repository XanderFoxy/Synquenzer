const {open,launch,sleep}=require('./lib.cjs');
(async()=>{const b=await launch();const {p,errs}=await open(b,428,926);
const r=await p.evaluate(async()=>{
 const Q=window.SYNQUENZER; const t0=performance.now(); mkLoad(); const tl=performance.now()-t0;
 const lib=Q.library? Q.library():null;
 const fac=[...FACTORY_BY_ID.values()].filter(x=>x.engine==='mk');
 const out={tl,nfac:fac.length,ids:{abc:fac.filter(x=>/^f-mk-[a-h]\d\d$/.test(x.id)).length,k:fac.filter(x=>/^f-mk-k/.test(x.id)).length,other:fac.filter(x=>!/^f-mk-([a-h]|k)/.test(x.id)).map(x=>x.id)}};
 // MKK genre banks
 const t1=performance.now(); for(let g=1;g<=8;g++)MKK.decodeGenre(g); out.decMsK=performance.now()-t1;
 const t2=performance.now(); for(let g=1;g<=8;g++)MKF.decodeBank(g); out.decMsF=performance.now()-t2;
 const feat=(list)=>{const f={arp:0,seq:0,voc:0,vocHold:0,vocDir0:0,vocHpl40:0,wave:0,dualsplit:0,dsync:0,noTip:0,noRole:0,n:list.length};
  for(const r of list){const m=r.p.mk;if(!r.tip)f.noTip++;if(!r.role)f.noRole++;
   if(m.arp.on)f.arp++; if(m.t.some((T,i)=>(i===0||m.mode===1||m.mode===2)&&T.seq.on))f.seq++;
   if(m.mode===3){f.voc++; if(m.voc.hold)f.vocHold++; if(m.voc.dir===0)f.vocDir0++; if(m.voc.hpl<=40)f.vocHpl40++;}
   if(m.t.some((T,i)=>(i===0||m.mode===1||m.mode===2)&&Math.round(T.o1.w)===5))f.wave++;
   if(m.mode===1||m.mode===2)f.dualsplit++; if(m.dly.sync&&m.dly.dep>0)f.dsync++;}
  return f;};
 const K=[];for(let g=1;g<=8;g++)K.push(...MKK.list(g));
 const F=[];for(let bk=1;bk<=8;bk++)F.push(...MKF.bankList(bk));
 out.featK=feat(K); out.featF=feat(F);
 out.featKbank=[1,2,3,4,5,6,7,8].map(g=>feat(MKK.list(g)));
 out.namesK=MKK.names(); out.GL=MKK.GL.map(x=>x[0]);
 out.bank8=MKK.list(8).map(r=>({n:r.name,mode:r.p.mk.mode,hold:!!r.p.mk.voc.hold,dir:r.p.mk.voc.dir,hpl:r.p.mk.voc.hpl}));
 out.F8=MKF.bankList(8).map(r=>({n:r.name,mode:r.p.mk.mode,hold:!!r.p.mk.voc.hold,dir:r.p.mk.voc.dir,hpl:r.p.mk.voc.hpl}));
 out.recSample=(({id,name,cat,role,prole,kp,kslot,bank,slot,ref,tip})=>({id,name,cat,role,prole,kp,kslot,bank,slot,ref,tip}))(MKK.rec(1,1));
 out.fSample=(({id,name,cat,role,prole,kp,kslot,bank,slot,ref,tip})=>({id,name,cat,role,prole,kp,kslot,bank,slot,ref,tip}))(MKF.facRec(1,1));
 out.sizeB=SQ_MK_FACTORY.B.join('').length; out.sizeK=SQ_MK_MICRO.B.join('').length;
 out.sizeTK=JSON.stringify(SQ_MK_MICRO).length; out.sizeTF=JSON.stringify(SQ_MK_FACTORY).length;
 return out;});
console.log(JSON.stringify(r,null,1).slice(0,6000));console.log(errs.slice(0,5));await b.close();})();
