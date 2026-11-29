// Bitgleich alt/neu fuer alles ausser Falter: weich, hart, aus, Filter 2 (alle Routings), Patch -> Verzerrer, Seq -> DRIVE, Typwechsel weich<->hart
const {render,load,sqmk}=require('./nrender.cjs');
const A=load(process.argv[2]),B=load(process.argv[3]);const MA=sqmk(A.html),MB=sqmk(B.html);
let seed=777;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;};const ri=(a,b)=>Math.round(a+(b-a)*rnd());
const ev=[[0,'on',48,.9],[0,'on',55,.7],[.05,'on',64,.8],[.5,'off',48],[.5,'off',55],[.6,'off',64],[.65,'on',72,.6],[.9,'off',72]];
let worst=0,n=0,bad=0;
for(let k=0;k<80;k++){
  const p=MA.init(),T=p.t[0];
  T.o1.w=ri(0,6);T.o2.w=ri(0,2);T.mix.o2=ri(0,127);T.mix.n=ri(0,60);T.f.type=ri(0,3);T.f.cut=ri(20,127);T.f.res=ri(0,120);T.f.eg=ri(-63,63);T.a.dist=ri(0,1);
  T.drv.typ=ri(0,2);T.drv.amt=ri(0,127);T.f2.type=ri(0,4);T.f2.cut=ri(10,127);T.f2.res=ri(0,127);T.fr=ri(0,3);T.fbal=ri(0,127);
  T.p=[{s:ri(0,7),d:k%2?9:ri(0,9),i:ri(-63,63)},{s:ri(0,7),d:ri(0,9),i:ri(-63,63)},{s:2,d:4,i:0},{s:4,d:5,i:0}];
  if(k%3===0){T.seq.on=1;T.seq.q[0]={k:k%2?35:ri(1,36),m:ri(0,1),v:Array.from({length:16},()=>ri(-40,40))};}
  if(k%4===0){p.mode=1;p.t[1]=JSON.parse(JSON.stringify(T));p.t[1].drv.typ=ri(1,2);}
  const at=k%5===0?[[.3,{mkSet:{'t.0.drv.typ':T.drv.typ===1?2:1}}],[.7,{mkSet:{'t.0.drv.amt':ri(0,127)}}]]:[];
  const ra=render(A,{mk:MA.normMk(p),ev,sec:1.2,seed:3,at}),rb=render(B,{mk:MB.normMk(p),ev,sec:1.2,seed:3,at});
  let d=0;for(let i=0;i<ra.l.length;i++)d=Math.max(d,Math.abs(ra.l[i]-rb.l[i]),Math.abs(ra.r[i]-rb.r[i]));
  if(d>worst)worst=d;n++;if(d>0){bad++;console.log('Abweichung',k,d,JSON.stringify(T.drv),T.f2.type,T.fr);}
}
console.log('Klaenge',n,'(weich/hart/aus, Filter 2, Patch/Seq auf DRIVE, Typwechsel) max |delta|',worst,'abweichend',bad);
