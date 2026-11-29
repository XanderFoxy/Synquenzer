/*ORIG{*/
// 4.98.0: Ansicht ORIGINAL (Reiter neben GERAET/SPIEL): Bedienfeld nach der Referenz-Skizze B.3 – EDIT-WAHL 1/2 als Drehschalter mit Matrix,
// 5 Regler mit SPIEL-Belegung, SHIFT mit Ebene 2/3, BANK (8 Genres), SEITE A/B, Nummerntasten 1-8 mit LEDs, 3-stellige Anzeige, Holzwangen.
// Alle Werte gehen ueber dieselben Wege wie die Platte (KN, get, setv, mkSetP, soundEdit/commitSound); die Platte bleibt unveraendert und Standard.
L_.vmx2=[['4 Stimmen','8 Stimmen'],['4','8']];
const OG={sel:0,pos:[0,6,5],shift:0,half:'B',bank:1,side:0,sync:false,solo:0,lastD:null,disp:null,dispT:0,pkey:'',ui:null,sec:'',hint:{},tl:false,lastTap:null};
const OGB=['TRANCE','TECHNO/HOUSE','ELECTRONICA','D&B/BREAKS','HIPHOP/VINTAGE','RETRO','EFFEKTE/HITS','VOCODER'];
const OS1=[
{n:'STIMME',e:[['oSv','oLay','asg','trig','udet'],['prio','tv','split','oVmx',null]],v:[['oSv',null,'asg','trig','udet'],['prio',null,null,'oVmx',null]]},
{n:'TONH.',e:[['trans','tune','porta','bend','vib'],['mw',null,null,null,null]]},
{n:'OSZ 1',e:[['o1w','c1','c2*',null,null]]},
{n:'OSZ 2',vn:'EING. 1',e:[['o2w','o2m','semi','o2t',null]],v:[['vgs','vth','vhpl','vhpg',null],['q2',null,null,null,null]]},
{n:'MIXER',e:[['m1','m2','mn',null,null],['drvT','drvA','fr','fbal',null]],v:[['m1','vins','mn',null,null],['q1',null,null,null,null]]},
{n:'FILTER',e:[['ftp','cut','res','feg','fkb'],['fvel','f2T','f2C','f2R','f2E'],['f2K','f2V','f2H',null,null]],v:[['vfs','vcut','vres','vefs',null]]},
{n:'F-HK',vn:'FC-MOD',e2n:'HK 3',ve2n:'F-HK',e:[['e1a','e1d','e1s','e1r','e1x'],['e3a','e3d','e3s','e3r','e3x']],v:[['vmsrc','vmint',null,null,null],['e1a','e1d','e1s','e1r','e1x']]},
{n:'AMP',e:[['lvl','pan','dist','akb',null],['gate','avel',null,null,null]],v:[['vlvl','vdir','vdist','vkbd',null],['vvel',null,null,null,null]]},
{n:'A-HK',e:[['e2a','e2d','e2s','e2r','e2x']]},
{n:'LFO 1',e:[['l1w','l1k','l1s','l1f*',null]]},
{n:'LFO 2',e:[['l2w','l2k','l2s','l2f*',null]]}];
const OS2=[
{n:'PATCH 1',vn:'K-PEGEL A',e:[['ps0','pd0','pi0',null,null]],v:[['kl0','kl1','kl2','kl3',null]],vx:'baender',vb:'chl'},
{n:'PATCH 2',vn:'K-PEGEL B',e:[['ps1','pd1','pi1',null,null]],v:[['kl4','kl5','kl6','kl7',null]],vx:'baender',vb:'chl'},
{n:'PATCH 3',vn:'K-PAN A',e:[['ps2','pd2','pi2',null,null]],v:[['kp0','kp1','kp2','kp3',null]],vx:'baender',vb:'chp'},
{n:'PATCH 4',vn:'K-PAN B',e:[['ps3','pd3','pi3',null,null]],v:[['kp4','kp5','kp6','kp7',null]],vx:'baender',vb:'chp'},
{n:'MOD-FX',e:[['mfxT','mfxS','mfxD',null,null]]},
{n:'DELAY',e:[['dlyT','dlyS','dly*','dlyD',null]]},
{n:'EQ',e:[['eqLf','eqLg','eqHf','eqHg',null]]},
{n:'ARP A',e:[['bpm','arpRes','arpGate','arpTyp','arpOct']]},
{n:'ARP B',e:[['arpLat','arpSw','arpKs','oLen','arpTgt']]},
{n:'STIMMUNG',e:[['scl','skey',null,null,null]],x:'eigene'},
{n:'SEQ',vn:'–',e:[['sqOn','oSq','sqTg*','sqM*','sqLen'],['sqTy','sqRun','sqKs','sqRes',null]],v:[[null,null,null,null,null]],x:'schritte',vdark:1}];
const OSP={e:['cut','res','oAtk','oRel','bpm'],v:['pvcut','pvres','e2a','e2r','bpm']};
const OKL=['CUTOFF','RESO.','ATTACK','RELEASE','TEMPO'];
const OSH={'SYNTH/VOC.':'SYN/VOC','ZUWEISUNG':'ZUWEIS.','AUSLÖSUNG':'AUSLÖS.','UNI-VERST.':'UNI-VER.','PRIORITÄT':'PRIOR.','STIMMEN-ZAHL':'ST.-ZAHL','INTENSITÄT':'INTENS.',
'RESONANZ':'RESO.','KEYTRACK':'KEYTR.','F2-CUTOFF':'F2-CUT','F2-HK-INT':'F2-HKI','F2-KEYTR.':'F2-KTR.','F2-ANSCHL.':'F2-ANS.','ANSCHLAG':'ANSCHL.','NEUSTART':'NEUST.',
'TEMPO SYNC':'T-SYNC','KEY SYNC':'K-SYNC','TIEF-FREQ':'TIEF-F','TIEF-GAIN':'TIEF-G','HOCH-FREQ':'HOCH-F','HOCH-GAIN':'HOCH-G','AUFLÖSUNG':'AUFL.','OKTAVEN':'OKTAV.',
'GRUNDTON':'GRUNDT.','BEWEGUNG':'BEWEG.','STIMMUNG':'STIMM.','DRIVE-TYP':'DRV-TYP','F-BALANCE':'F-BAL.','ROUTING':'ROUT.','RAUSCHEN':'RAUSCH.','HALBTON':'HALBT.',
'VIBRATO':'VIBR.','EINGANG 1':'EING. 1','SCHWELLE':'SCHWELL.','HPF-PEGEL':'HPF-PEG.','HPF-GATE':'HPF-G.','QUELLE 1 ▾':'QUELLE 1','QUELLE 2 ▾':'QUELLE 2','HK │ GATE':'HK/GATE',
'FORMANT':'FORM.','VERZERR.':'VERZ.','EINZELN':'EINZ./SCH.','SEQUENZ':'SEQU.'};
const OK_={
oSv:{l:'SYNTH/VOC.',L:'mode',og:()=>(mk().mode===3?1:0),os:v=>{const m=Math.round(v)?3:(OG.synMode!=null?OG.synMode:0);if(mk().mode!==3)OG.synMode=mk().mode;setv(KN.mode4,m);},snd:1},
oLay:{l:'EINZELN',lcd:'EINZELN/SCHICHT',L:'lay',og:()=>{const m=mk().mode;return m===3?0:m;},os:v=>{if(voc())return;setv(KN.mode4,clamp(Math.round(v),0,2));},snd:1},
oAtk:{l:'ATTACK',multi:['t.0.e1.a','t.0.e2.a'],f:v=>fTime('a',v)},
oRel:{l:'RELEASE',multi:['t.0.e1.r','t.0.e2.r'],f:v=>fTime('r',v)},
oLen:K('LÄNGE','arp.last',{stp:1,f:v=>{const n=clamp(Math.round(v),1,8);return[String(n),n+(n===1?' Schritt':' Schritte')+' · Schritt-Tasten 1–8 (EDIT-WAHL 2 auf ARP A/B)'];}}),
oSq:{l:'SEQUENZ',L:'sqsel',og:()=>P.sq,os:v=>{P.sq=clamp(Math.round(v),0,2);},view:1},
oVmx:{l:'STIMMEN-ZAHL',L:'vmx2',og:()=>(mk().vmax===8?1:0),os:v=>setv(KN.vmx,Math.round(v)?8:4),snd:1,f:v=>KN.vmx.f(Math.round(v)?8:4)},
};
for(let c=0;c<8;c++){OK_['kl'+c]={l:'KANAL '+(c+1),multi:['voc.chl.'+2*c,'voc.chl.'+(2*c+1)],f:v=>[z3(v),'Bänder '+(2*c+1)+'+'+(2*c+2)+' · '+(v<=0?'aus':dbT(20*Math.log10(W().vocChl(v))))]};
OK_['kp'+c]={l:'KANAL '+(c+1),multi:['voc.chp.'+2*c,'voc.chp.'+(2*c+1)],f:v=>[z3(v),'Bänder '+(2*c+1)+'+'+(2*c+2)+' · '+(Math.round(v)===0?'Mitte':(v<0?'L':'R')+Math.abs(Math.round(v)))]};}
function oD(k){
if(!k)return null;
switch(k){case'c2*':return ct().o1.w===5?KN.c2w:KN.c2;case'l1f*':return ct().l1.sync?KN.l1n:KN.l1f;case'l2f*':return ct().l2.sync?KN.l2n:KN.l2f;
case'dly*':return mk().dly.sync?KN.dlyN:KN.dlyZ;case'sqTg*':return KN['sqTg'+P.sq];case'sqM*':return KN['sqM'+P.sq];}
return OK_[k]||KN[k]||null;
}
const oSecs=w=>(w===1?OS1:OS2);
function oSec(w,pos){return oSecs(w)[clamp((pos||1)-1,0,10)];}
function oLv(sc){if(!sc)return[];const L=voc()&&sc.v?sc.v:sc.e;return L;}
function oDark(sc){return!!(sc&&voc()&&sc.vdark);}
function oSecName(sc,lv){if(!sc)return'';const vc=voc();if(lv===2&&(vc?sc.ve2n:sc.e2n))return vc?sc.ve2n:sc.e2n;return vc&&sc.vn?sc.vn:sc.n;}
function oKeys(){
if(OG.sel===0){if(OG.shift)return[null,null,null,null,null];return voc()?OSP.v:OSP.e;}
const sc=oSec(OG.sel,OG.pos[OG.sel]);if(oDark(sc))return[null,null,null,null,null];
const L=oLv(sc),lv=OG.shift===3?3:OG.shift===2?2:1;return L[lv-1]||[null,null,null,null,null];
}
const oMaxLv=sc=>(oDark(sc)?1:oLv(sc).length);
function oGet(d){
if(!d)return 0;
if(d.og)return d.og();
if(d.multi)return get({p:d.multi[d.multi.length-1]});
return get(d);
}
function oRange(d){
if(!d)return[0,1];
if(d.og)return[0,L_[d.L][0].length-1];
if(d.multi){const r=SQMK.mkRange(d.multi[0]);return r?[r[0],r[1]]:[0,127];}
return range(d);
}
const oFmt=(d,v)=>fmtv(d,v);
const oSnd=d=>!!d&&(d.og?!!d.snd:d.multi?true:isSnd(d));
const oTim=d=>!!d&&(d.multi?d.multi[0].startsWith('t.0.'):!!(d.p&&d.p.startsWith('t.0.')));
function oBase(d){const o={};for(const t of[1,2]){const k=t===2?1:0;o[t]=d.multi.map(p=>{const v=SQMK.mkPathGet(mk(),tp(p,k));return typeof v==='number'?v:0;});}return o;}
function oSetT(d,v,live,G){
if(d.og){d.os(v);return;}
if(d.multi){const vt=P.tim===2&&dualOn()?2:1,b=(G&&G.base?G.base:oBase(d))[vt],v0=G?G.v0:oGet(d),dl=v-v0;
d.multi.forEach((p,k)=>{const r=SQMK.mkRange(p)||[0,127],x=clamp(b[k]+dl,r[0],r[1]);mkSetP(P.i,tp(p),live?x:Math.round(x),live);});return;}
setv(d,v,live);
}
function oSet(d,v,live,G){
oSetT(d,v,live,G);
if(OG.sync&&dualOn()&&oTim(d)){const t0=P.tim;P.tim=2;try{oSetT(d,v,live,G);}finally{P.tim=t0;}}
}
function oLcd(d){
if(!d)return;
OG.sec=oCurSec();
if(!d.og&&!d.multi){lcdOf(d);return;}
const v=oGet(d),t=oFmt(d,v)[1],tl=oTim(d)?tLab():'';
lcdShow(tl+OG.sec+' · '+lcdNm(d),t);
}
function oCurSec(){if(OG.sel===0)return'SPIEL';const sc=oSec(OG.sel,OG.pos[OG.sel]),lv=OG.shift===3?3:OG.shift===2?2:1;return(lv>1?'EB'+lv+' ':'')+oSecName(sc,lv);}
function oRef(s){
if(P.tab!=='orig')return s;
return String(s).replace(/ ?\((?:\d\d[A-Z](?:[–-]\d\d[A-Z])?|Seite \d+ ab \d\d[A-Z])\)/g,'').replace('Teilung 01 COMMON → STIMMEN','Teilung STIMME (SHIFT) → STIMMEN').replace('EIGENE ▸ auf derselben Seite','EIGENE ▸: Tipp auf die Matrix-Zeile').replace('Tipp auf die Anzeige = Split ← nächste Note','Tipp auf den Regler = Split ← nächste Note');
}
function oHint(k,a,b){if(OG.hint[k])return;OG.hint[k]=1;lcdShow(a,b);}
// 7-Segment-Anzeige (eigene Zeichnung)
const SEG7={'0':'abcdef','1':'bc','2':'abdeg','3':'abcdg','4':'bcfg','5':'acdfg','6':'acdefg','7':'abc','8':'abcdefg','9':'abcdfg',A:'abcefg',B:'cdefg',C:'adef',D:'bcdeg',E:'adefg',F:'aefg',
G:'acdef',H:'bcefg',I:'ef',J:'bcde',K:'bcefg',L:'def',M:'abcef',N:'ceg',O:'abcdef',P:'abefg',Q:'abcfg',R:'eg',S:'acdfg',T:'defg',U:'bcdef',V:'cde',W:'cde',X:'bcefg',Y:'bcdfg',Z:'abdeg',
b:'cdefg',c:'deg',d:'bcdeg',h:'cefg',i:'c',n:'ceg',o:'cdeg',r:'eg',t:'defg',u:'cde','-':'g','−':'g','_':'d',' ':'','=':'dg'};
function segGlyphs(s){
const g=[];for(const ch of String(s==null?'':s)){if(ch==='+')continue;if(ch==='.'||ch===','){if(g.length&&!g[g.length-1].dp)g[g.length-1].dp=true;else g.push({c:' ',dp:true});continue;}g.push({c:ch,dp:false});}
while(g.length<3)g.unshift({c:' ',dp:false});return g.slice(0,3);
}
const segOf=c=>(SEG7[c]!=null?SEG7[c]:SEG7[c.toUpperCase()]!=null?SEG7[c.toUpperCase()]:SEG7[c.toLowerCase()]!=null?SEG7[c.toLowerCase()]:'g');
function segSvg(){
let s='<svg viewBox="0 0 92 44" aria-hidden="true" preserveAspectRatio="xMidYMid meet"><g transform="translate(4 0) skewX(-6)">';
for(let k=0;k<3;k++){const x=12+k*25,y=6,w=16,h=15,t=3.2;
const H=(xx,yy,id)=>`<path class="sg" data-g="${k}${id}" d="M${xx+1.6} ${yy}h${w-3.2}l1.6 1.6l-1.6 1.6h${-(w-3.2)}l-1.6 -1.6z"/>`;
const Vv=(xx,yy,id)=>`<path class="sg" data-g="${k}${id}" d="M${xx} ${yy+1.6}l1.6 -1.6l1.6 1.6v${h-3.2}l-1.6 1.6l-1.6 -1.6z"/>`;
s+=H(x,y-t/2,'a')+Vv(x+w-t/2,y,'b')+Vv(x+w-t/2,y+h,'c')+H(x,y+2*h-t/2,'d')+Vv(x-t/2,y+h,'e')+Vv(x-t/2,y,'f')+H(x,y+h-t/2,'g')+`<circle class="sg" data-g="${k}p" cx="${x+w+3.2}" cy="${y+2*h+.2}" r="1.7"/>`;}
return s+'</g></svg>';
}
function segPaint(node,txt){
if(!node||node._t===txt)return;node._t=txt;const g=segGlyphs(txt);
if(!node._s){node._s={};for(const p of node.querySelectorAll('.sg'))node._s[p.dataset.g]=p;}
for(let k=0;k<3;k++){const on=segOf(g[k].c);for(const id of'abcdefg'){const p=node._s[k+id];if(p)p.classList.toggle('on',on.includes(id));}const dp=node._s[k+'p'];if(dp)dp.classList.toggle('on',g[k].dp);}
}
// Programm (Genre-Bank, Seite, Nummer)
function oProgPos(){try{return typeof kmp1Pos==='function'?kmp1Pos(snd()):null;}catch(e){return null;}}
function oProgTxt(){const p=oProgPos();if(!p)return'---';return'AB'[p.s>8?1:0]+'.'+p.g+(p.s>8?p.s-8:p.s);}
function oSync(){
const s_=snd();if(!s_)return;const k=(s_.origin||'')+'|'+(s_.name||'');
if(OG.pkey===k)return;const first=!OG.pkey;OG.pkey=k;
const p=oProgPos();if(p){OG.bank=p.g;OG.side=p.s>8?1:0;}
if(!first){OG.sel=0;OG.shift=0;OG.sync=false;oSoloOff();}
}
function oLit(n){const p=oProgPos();return!!p&&p.g===OG.bank&&(p.s>8?1:0)===OG.side&&(p.s>8?p.s-8:p.s)===n;}
const oStepMode=()=>OG.sel===2&&(OG.pos[2]===8||OG.pos[2]===9)&&!OG.shift;
// Layouts in Grundeinheiten (L1 = Koerper 720 x 136, Zonen-Tabelle B.3)
const OKB=120;
function oItemsL1(){
const I=[['hl',0,0,10,136],['hr',710,0,10,136],['vol',14,0,44,44],['arp',62,0,44,44],['okd',14,46,44,44],['oku',62,46,44,44],['bank',112,0,52,44],['side',176,0,44,44],
['e12',270,0,16,44],['disp',294,0,92,44],['write',294,46,44,44],['shift',342,46,44,44],['prog',112,46,176,44],
['tim',392,0,52,44],['w1',392,46,52,44],['l1',446,46,10,44],['w2',392,92,52,44],['l2',446,92,10,44],['orig',462,0,10,44],['m1',462,46,244,44],['m2',462,92,244,44]];
for(let k=1;k<=8;k++)I.push(['n'+k,14+44*(k-1),92,44,44]);
for(let k=1;k<=5;k++)I.push(['k'+k,474+46*(k-1),0,44,44]);
return{W:720,H:136,I,cols:[0,1,2,3,4].map(k=>[12+46*k,44])};
}
function oItemsP1(){
const I=[['hl',0,0,4,280],['hr',356,0,4,280],['vol',6,0,44,44],['arp',54,0,44,44],['bank',104,0,52,44],['side',162,0,44,44],['e12',230,0,16,44],['disp',256,0,92,44],
['okd',6,46,44,44],['oku',54,46,44,44],['prog',104,46,148,44],['write',258,46,44,44],['shift',306,46,44,44],
['tim',6,144,52,44],['w1',4,190,52,44],['l1',56,190,10,44],['w2',4,236,52,44],['l2',56,236,10,44],['orig',70,144,10,44],['m1',70,190,282,44],['m2',70,236,282,44]];
for(let k=1;k<=8;k++)I.push(['n'+k,4+44*(k-1),92,44,44]);
for(let k=1;k<=5;k++)I.push(['k'+k,84+54*(k-1),144,50,44]);
return{W:360,H:280,I,cols:[0,1,2,3,4].map(k=>[14+54*k,50]),sep:136};
}
function oItemsPH(h){
const I=[['hl',0,46,4,182],['hr',356,46,4,182],['hA',4,0,174,44],['hB',182,0,174,44]];
if(h==='A'){I.push(['vol',6,46,44,44],['arp',54,46,44,44],['bank',104,46,52,44],['side',162,46,44,44],['e12',230,46,16,44],['disp',256,46,92,44],
['okd',6,92,44,44],['oku',54,92,44,44],['prog',104,92,148,44],['write',258,92,44,44],['shift',306,92,44,44]);
for(let k=1;k<=8;k++)I.push(['n'+k,4+89*((k-1)%4),138+46*Math.floor((k-1)/4),85,44]);}
else{I.push(['tim',6,46,52,44],['orig',70,46,10,44],['w1',4,92,52,44],['l1',56,92,10,44],['m1',70,92,282,44],['w2',4,138,52,44],['l2',56,138,10,44],['m2',70,138,282,44],['shift',8,184,44,44]);
for(let k=1;k<=5;k++)I.push(['k'+k,84+54*(k-1),46,50,44]);}
return{W:360,H:228,I,cols:[0,1,2,3,4].map(k=>[14+54*k,50])};
}
function oItemsLH(h){
const W_=637,I=[['hl',0,0,6,90],['hr',W_-6,0,6,90],['hA',W_-62,0,56,44],['hB',W_-62,46,56,44]];
if(h==='A'){I.push(['vol',10,0,44,44],['arp',58,0,44,44],['bank',108,0,52,44],['side',166,0,44,44],['e12',216,0,16,44],['disp',238,0,92,44],['write',336,0,44,44],['shift',384,0,44,44],
['okd',10,46,44,44],['oku',58,46,44,44],['prog',466,46,W_-62-6-466,44]);for(let k=1;k<=8;k++)I.push(['n'+k,108+44*(k-1),46,44,44]);}
else{I.push(['tim',10,0,52,44],['w1',70,0,52,44],['l1',124,0,10,44],['orig',140,0,10,44],['shift',14,46,44,44],['w2',70,46,52,44],['l2',124,46,10,44],['mA',154,46,W_-62-8-154,44]);
for(let k=1;k<=5;k++)I.push(['k'+k,156+62*(k-1),0,56,44]);}
return{W:W_,H:90,I,cols:[0,1,2,3,4].map(k=>[2+62*k,56]),one:1};
}
function oLayout(fw,fh,land){
if(fw>=720&&(!land||fh-OKB>=136)){const s=Math.min(land?1.1:1.13,fw/720,land?(fh-OKB)/136:fh/136);return Object.assign(oItemsL1(),{mode:'L1',s});}
if(land){const L=oItemsLH(OG.half);return Object.assign(L,{mode:'LH',s:Math.max(.6,Math.min(1.1,fw/L.W,(fh-OKB)/L.H))});}
const s1=Math.min(1.1,fw/360);if(fh>=280*s1-.5)return Object.assign(oItemsP1(),{mode:'P1',s:Math.min(s1,fh/280)});
const L=oItemsPH(OG.half);return Object.assign(L,{mode:'PH',s:Math.max(.6,Math.min(1.1,fw/360,fh/228))});
}
// Aufbau
const OLAB={vol:'VOLUME',arp:'ARP',okd:'OKT ▼',oku:'OKT ▲',bank:'BANK',side:'SEITE',write:'WRITE',shift:'SHIFT',tim:'TIMBRE',w1:'WAHL 1',w2:'WAHL 2',orig:'ORIG.',hA:'LINKS',hB:'RECHTS'};
function oKnobEl(id,lab){return'<span class="lg">'+esc(lab)+'</span><div class="cap"><i></i></div>';}
function oRotEl(lab,n,a0,a1){let tk='';for(let k=0;k<n;k++){const a=(a0+(a1-a0)*k/(n-1))*Math.PI/180,c=Math.sin(a),s=-Math.cos(a);
tk+=`<line x1="${(20+15.5*c).toFixed(2)}" y1="${(20+15.5*s).toFixed(2)}" x2="${(20+19*c).toFixed(2)}" y2="${(20+19*s).toFixed(2)}"/><circle class="dot" data-p="${k+1}" cx="${(20+19*c).toFixed(2)}" cy="${(20+19*s).toFixed(2)}" r="2.2"/>`;}
return'<span class="lg">'+esc(lab)+'</span><svg class="tk" viewBox="0 0 40 40" aria-hidden="true">'+tk+'</svg><div class="cap"><i></i></div>';}
function oKeyEl(lab,cls){return'<span class="lg">'+esc(lab)+'</span><b class="kb'+(cls?' '+cls:'')+'"><i class="led"></i><em class="sl"></em></b>';}
function oBuild(){
const U=P.el;if(!U||!U.fr)return;
oSync();
const land=P.land,L=oLayout(U.fw,U.fh,land),s=L.s;
const box=el('div','mkov'+(land?' q':''));U.fr.appendChild(box);
const body=el('div','mko'+(voc()?' voc':''));body.style.width=Math.round(L.W*s)+'px';body.style.height=Math.round(L.H*s)+'px';body.style.setProperty('--s',s.toFixed(4));
box.appendChild(body);
const left=Math.round((U.fw-L.W*s)/2),top=land?0:Math.max(0,Math.round((U.fh-L.H*s)/2));body.style.left=left+'px';body.style.top=top+'px';
if(L.sep!=null){const sp=el('i','osep');Object.assign(sp.style,{left:Math.round(4*s)+'px',top:Math.round(L.sep*s)+'px',width:Math.round(352*s)+'px',height:Math.round(8*s)+'px'});body.appendChild(sp);}
const ui=OG.ui={box,body,L,s,n:{},mode:L.mode,half:L.mode==='PH'||L.mode==='LH'?OG.half:'beide',top,left};
for(const[id,x,y,w,h]of L.I){
let cls='ox',html='';
if(id==='hl'||id==='hr')cls+=' owd';
else if(id==='vol'||/^k\d$/.test(id)){cls+=' okn';html=oKnobEl(id,id==='vol'?'VOLUME':OKL[+id.slice(1)-1]);}
else if(id==='bank')html=oRotEl('BANK',8,-140,140),cls+=' orot';
else if(id==='w1'||id==='w2')html=oRotEl(OLAB[id],11,-150,150),cls+=' orot';
else if(id==='l1'||id==='l2'){cls+=' oled1';html='<i class="led"></i><span class="lg">'+id.slice(1)+'</span>';}
else if(id==='orig'){cls+=' oled1 oorig';html='<i class="led"></i><span class="lg v">ORIG.</span>';}
else if(id==='e12'){cls+=' oein';html='<span class="lg">E1</span><i class="led"></i><span class="lg">E2</span><i class="led"></i>';}
else if(id==='disp'){cls+=' odsp';html=segSvg();}
else if(id==='prog'){cls+=' oprog';html='<span class="pb"></span><span class="pn"></span>';}
else if(id==='m1'||id==='m2'||id==='mA'){cls+=' omx';html='<span class="mh"><b class="ms"></b><em class="mz"></em></span>'+L.cols.map((c,k)=>`<span class="mc" style="left:${Math.round(c[0]*s)}px;width:${Math.round(c[1]*s)}px"></span>`).join('');}
else if(id==='hA'||id==='hB'){cls+=' otab';html='<b>'+OLAB[id]+'</b>';}
else if(/^n\d$/.test(id)){cls+=' oky onum';html='<span class="lg">'+id.slice(1)+'</span><b class="kb"><i class="led"></i><em class="sl"></em></b>';}
else if(id==='tim'){cls+=' oky otim';html='<span class="lg">TIMBRE</span><b class="kb"><i class="led"></i><i class="led l2"></i><em class="sl"></em></b>';}
else{cls+=' oky';html=oKeyEl(OLAB[id]||id,id==='arp'?'tl':'');if(id==='arp')html=html.replace('<em class="sl"></em>','<i class="led t"></i><em class="sl"></em>');}
const node=el('div',cls,html);node.dataset.k=id;
{const l=Math.round(x*s),t=Math.round(y*s);Object.assign(node.style,{left:l+'px',top:t+'px',width:(Math.round((x+w)*s)-l)+'px',height:(Math.round((y+h)*s)-t)+'px'});}
body.appendChild(node);ui.n[id]=node;
if(cls.includes('okn'))oKnobWire(node,id);
else if(cls.includes('orot'))oRotWire(node,id);
else if(cls.includes('oky')||cls.includes('otab'))oKeyWire(node,id);
else if(cls.includes('omx'))oKeyWire(node,id);
if(/okn|orot|oky|otab|omx/.test(cls)){node.setAttribute('role',cls.includes('okn')?'slider':'button');node.tabIndex=0;}
}
guardTouch(body);body.addEventListener('contextmenu',ev=>ev.preventDefault());
oFit();oPaint(true);
if(land)spielKb(U,body);
oHint('start','ORIGINAL','BANK, SEITE, 1–8 = Programm · WAHL 1/2 drehen oder antippen = Sektion · Regler 1–5 bearbeiten die Matrix-Zeile · SHIFT = Ebene 2/3');
}
function oFit1(t){if(!t||!t.isConnected)return;if(t.style.fontSize)t.style.fontSize='';if(!t.textContent)return;const cw=t.clientWidth,sw=t.scrollWidth;if(sw>cw+.5&&cw>0){const f=parseFloat(getComputedStyle(t).fontSize)||9;let x=Math.max(5.5,Math.floor(f*cw/sw*2)/2);t.style.fontSize=x+'px';for(let k=0;k<4&&t.scrollWidth>t.clientWidth+.5&&x>5.5;k++){x-=.5;t.style.fontSize=x+'px';}}}
function oFit(){const ui=OG.ui;if(!ui)return;for(const t of ui.body.querySelectorAll('.lg,.mc,.ms,.sl,.pb,.pn,.otab b'))oFit1(t);}
// Gesten
function oKnobDef(id){if(id==='vol')return KN.vol;const k=oKeys()[+id.slice(1)-1];return oD(k);}
function oKnobWire(node,id){
let g=null;
node.addEventListener('pointerdown',ev=>{
if(ev.button>0||g)return;ev.preventDefault();
const d=oKnobDef(id);try{node.setPointerCapture(ev.pointerId);}catch(_){}
if(P.splitArm&&!(d&&d.p==='split'))splitOff();
g={id:ev.pointerId,x0:ev.clientX,y0:ev.clientY,y:ev.clientY,t0:performance.now(),d,st:'down'};gestBegin(ev.pointerId,()=>{g=null;node.classList.remove('dn');});
node.classList.add('dn');
if(!d){lcdShow(id==='vol'?'VOLUME':'REGLER '+id.slice(1),OG.sel===0&&OG.shift?'SPIEL hat keine Ebene 2 – SHIFT noch einmal = aus':'hier am Original leer (–)');return;}
g.v=oGet(d);g.v0=g.v;g.before=oSnd(d)?soundSnapshot(P.i):null;g.path=d.p?tp(d.p):null;if(d.multi)g.base=oBase(d);
if(d.p==='voc.efs')P.efs0=g.v;
histCurveStart();oLcd(d);
});
node.addEventListener('pointermove',ev=>{
if(!g||ev.pointerId!==g.id||!g.d)return;const d=g.d;
if(g.st==='down'){if(Math.abs(ev.clientY-g.y0)<CTL_SLOP&&Math.abs(ev.clientX-g.x0)<CTL_SLOP)return;g.st='drag';g.y=ev.clientY;}
if(d.src||d.view&&!d.og)return;
const[lo,hi]=oRange(d),n=hi-lo,list=(!!d.L||!!d.stp||!!d.og)&&n<=12,px=list?n*clamp(PX_FULL/Math.max(1,n),18,40):d.px||PX_FULL;
const f=ctlPrecision(Math.abs(ev.clientX-g.x0));
if(d.log){const r=Math.log(hi/lo);g.v=clamp(lo*Math.exp(clamp(Math.log(Math.max(lo,g.v)/lo)+(g.y-ev.clientY)/px*r*f,0,r)),lo,hi);}
else g.v=clamp(g.v+(g.y-ev.clientY)/px*n*f,lo,hi);
g.y=ev.clientY;
const nv=list?Math.round(g.v):g.v,before=Math.round(oGet(d));
if(list&&nv===before)return;
if(P.rec&&!d.og&&!d.multi)recTouch(d,g);
oSet(d,nv,!list&&!d.og,g);
histCurve(oGet(d));
if(Math.round(oGet(d))!==before&&(list||(n>12&&d.L)||d.wv))haptic('tick');
OG.lastD=d;if(!d.og&&!d.multi)P.lastKnob=d;oDispVal(d);oKnobPaint(node,d);oLcdSoon(d);oOrigPaint();
});
const end=(ev,cancel)=>{
if(!g||ev.pointerId!==g.id)return;const G=g;g=null;node.classList.remove('dn');if(GEST.has(ev.pointerId))gestEnd(ev.pointerId);
const d=G.d;if(!d)return;
if(G.st==='drag'){
if(d.p==='voc.efs'){setv(d,Math.round(G.v),false);P.lastKnob=d;const v=get(d);
if(v>=127&&!mk().voc.hold){P.efsPrev=P.efs0;holdToggle(G.before);return;}
if(v<127&&mk().voc.hold)mkSetP(P.i,'voc.hold',null);commitSound(P.i,G.before,MK_LABEL+' E.F.SENSE');renderSoon();oLcd(d);return;}
if(d.og){}
else if(d.multi)oSet(d,Math.round(G.v),false,G);
else if(!d.L&&d.p!=='bpm'&&d.p!=='vol'&&d.p!=='mw'&&!/^trim/.test(d.p))oSet(d,d.step?Math.round(G.v/d.step)*d.step:Math.round(G.v),false,G);
else if(d.L&&d.nu)oSet(d,Math.round(G.v),false,G);
if(!d.og&&!d.multi&&recOwns(G)){recGestEnd(G);renderSoon();return;}
if(G.before!=null)commitSound(P.i,G.before,d.p==='vol'?'Lautstärke':MK_LABEL+' '+d.l);
OG.lastD=d;renderSoon();oLcd(d);oDispVal(d);return;
}
if(cancel)return;
oKnobTap(node,id,d);
};
node.addEventListener('pointerup',ev=>end(ev,false));node.addEventListener('pointercancel',ev=>end(ev,true));
}
function oKnobTap(node,id,d){
OG.lastD=d;if(!d.og&&!d.multi)P.lastKnob=d;oLcd(d);oDispVal(d);oOrigPaint();
if(d.view&&!d.og)return;
if(d.og){oListPop(node,d);return;}
if(d.src){srcPop(node,d);return;}
if(d.wv){wavePop(node,d);return;}
if(d.p==='split'&&mk().mode===2){splitArm();return;}
if(d.L&&!d.multi&&OG.sync&&dualOn()&&oTim(d)){oListPop(node,d);return;}
if(d.L){listPop(node,d);return;}
const t=performance.now(),L=OG.lastTap;
if(L&&L.id===id&&L.d===d&&t-L.t<DBL_MS+100){OG.lastTap=null;if(!d.multi&&!OG.sync){knobDefault(d);oDispVal(d);}return;}
OG.lastTap={id,d,t};
}
function oListPop(anchor,d){
const L=L_[d.L],cur=Math.round(oGet(d));
openPop(anchor,p=>{
p.classList.add('mkopop');
p.innerHTML='<h4>'+esc(oCurSec()+' · '+(d.lcd||d.l))+'</h4><div class="plist">'+L[0].map((x,k)=>`<button class="rb${k===cur?' on':''}" data-v="${k}">${esc(x)}</button>`).join('')+'</div>';
onTap(p,b=>{closePop();const v=+b.dataset.v;const f=()=>oSet(d,v,false,null);if(oSnd(d))soundEdit(P.i,MK_LABEL+' '+d.l,f);else f();OG.lastD=d;renderSoon();oLcd(d);oDispVal(d);},'button[data-v]');
});
}
let OLQ=null,OLR=0;
function oLcdSoon(d){OLQ=d;if(!OLR)OLR=requestAnimationFrame(()=>{OLR=0;const q=OLQ;OLQ=null;if(q)oLcd(q);});}
function oRotWire(node,id){
let g=null;const n=id==='bank'?8:11;
const cur=()=>(id==='bank'?OG.bank:OG.pos[+id.slice(1)]);
node.addEventListener('pointerdown',ev=>{if(ev.button>0||g)return;ev.preventDefault();try{node.setPointerCapture(ev.pointerId);}catch(_){}
g={id:ev.pointerId,y0:ev.clientY,x0:ev.clientX,p0:cur(),drag:false};gestBegin(ev.pointerId,()=>{g=null;node.classList.remove('dn');});node.classList.add('dn');});
node.addEventListener('pointermove',ev=>{if(!g||ev.pointerId!==g.id)return;const dy=g.y0-ev.clientY,dx=ev.clientX-g.x0;
if(!g.drag){if(Math.abs(dy)<8&&Math.abs(dx)<8)return;g.drag=true;}
const st=Math.round((Math.abs(dy)>=Math.abs(dx)?dy:dx)/22),p=clamp(g.p0+st,1,n);
if(p!==cur()){if(id==='bank')oBankSet(p);else oWahlSet(+id.slice(1),p);haptic('tick');}});
const end=(ev,cancel)=>{if(!g||ev.pointerId!==g.id)return;const G=g;g=null;node.classList.remove('dn');if(GEST.has(ev.pointerId))gestEnd(ev.pointerId);
if(cancel||G.drag)return;if(id==='bank')oBankPop(node);else oWahlPop(node,+id.slice(1));};
node.addEventListener('pointerup',ev=>end(ev,false));node.addEventListener('pointercancel',ev=>end(ev,true));
}
function oBankSet(b){if(oStepMode())OG.sel=0;OG.bank=clamp(b,1,8);oDispTxt('AB'[OG.side]+'.'+OG.bank+'-',1200);lcdShow('BANK '+OG.bank,OGB[OG.bank-1]+' · Seite '+'AB'[OG.side]+' · Nummerntaste 1–8 lädt');renderSoon();}
function oWahlSet(w,p){
OG.pos[w]=clamp(p,1,11);OG.sel=w;OG.shift=0;
const sc=oSec(w,p);oDispTxt(String(p).padStart(2,' ')+'.',900);
if(oDark(sc))lcdShow('EDIT-WAHL '+w+' · '+(sc.vn||'–'),'im Vocoder gibt es keinen Mod-Sequenzer');
else lcdShow('EDIT-WAHL '+w+' · '+oSecName(sc,1),oKeys().map(k=>{const d=oD(k);return d?lcdNm(d):'–';}).join(' · '));
renderSoon();
}
function oMxNames(sc,lv){return(oLv(sc)[lv-1]||[]).map(k=>{const d=oD(k);return d?lcdNm(d):'–';});}
function oWahlPop(anchor,w){
const vc=voc(),cur=OG.sel===w?OG.pos[w]:0,I0=UI.wia?SQMK.init():null;
openPop(anchor,p=>{
p.classList.add('mkopop','mkomx');
let h='<h4>EDIT-WAHL '+w+'</h4><div class="plist">';
if(w===1)h+=`<button class="rb orw${OG.sel===0?' on':''}" data-p="0"><b>SPIEL</b><span>${esc((vc?OSP.v:OSP.e).map(k=>lcdNm(oD(k))).join(' · '))}</span></button>`;
oSecs(w).forEach((sc,k)=>{const dk=oDark(sc),nm=oSecName(sc,1),dif=I0&&!dk&&oSecDif(sc,I0);
h+=`<button class="rb orw${k+1===cur?' on':''}${vc&&!dk?' gn':''}${dk?' dk':''}" data-p="${k+1}"${dk?' disabled':''}><b>${k+1} ${esc(nm)}${dif?' <i class="wd"></i>':''}</b><span>${esc(dk?'–':oMxNames(sc,1).join(' · '))}</span></button>`;});
p.innerHTML=h+'</div>';
const Lp=p.querySelector('.plist');if(Lp)Lp.addEventListener('touchstart',ev=>ev.stopPropagation(),{passive:true});
onTap(p,b=>{closePop();const v=+b.dataset.p;if(!v){OG.sel=0;OG.shift=0;lcdShow('SPIEL','die Regler haben wieder die Spiel-Belegung');renderSoon();return;}oWahlSet(w,v);},'button[data-p]');
});
}
function oSecDif(sc,I0){for(const L of oLv(sc))for(const k of L){const d=oD(k);if(!d)continue;const ps=d.multi?d.multi:d.p&&!VIEWP.test(d.p)&&d.p!=='bpm'&&d.p!=='vol'&&d.p!=='mw'&&!d.src&&!d.og?[d.p]:[];
for(const q of ps){const a=SQMK.mkPathGet(I0,q),b=SQMK.mkPathGet(mk(),tp(q));if(typeof a==='number'&&typeof b==='number'&&a!==b)return true;}}return false;}
function oBankPop(anchor){
openPop(anchor,p=>{p.classList.add('mkopop');
p.innerHTML='<h4>BANK · Seite '+'AB'[OG.side]+'</h4><div class="plist">'+OGB.map((x,k)=>`<button class="rb${k+1===OG.bank?' on':''}" data-b="${k+1}">${k+1} ${esc(x)}</button>`).join('')+'</div>';
onTap(p,b=>{closePop();oBankSet(+b.dataset.b);haptic('tick');},'button[data-b]');});
}
function oKeyWire(node,id){
onTap(node,()=>oPress(id));
node.addEventListener('pointerdown',()=>node.classList.add('dn'));
const up=()=>node.classList.remove('dn');node.addEventListener('pointerup',up);node.addEventListener('pointercancel',up);node.addEventListener('pointerleave',up);
}
const OSHT={e:['KOPIE ▸','TAUSCH','INIT','T-NEU','SEQ ▸','','',''],v:['PEG. 0','PAN 0','INIT','','','','','']};
function oShiftOff(){if(OG.shift){OG.shift=0;}}
function oPress(id){
const i=P.i;if(i<0||!sndOf(i)||!sndOf(i).p.mk)return;
if(P.splitArm&&id!=='hA'&&id!=='hB')splitOff();
const sh=OG.shift;
if(/^n\d$/.test(id)){oNum(+id.slice(1));renderSoon();return;}
switch(id){
case'hA':case'hB':{const h=id==='hA'?'A':'B';if(OG.half!==h){OG.half=h;oRebuild();}haptic('tick');return;}
case'shift':{if(!sh)OG.shift=2;else if(sh===2&&OG.sel&&oMaxLv(oSec(OG.sel,OG.pos[OG.sel]))>=3)OG.shift=3;else OG.shift=0;haptic('tick');
lcdShow('SHIFT',OG.shift===2?(OG.sel?'Ebene 2: '+oKeys().map(k=>{const d=oD(k);return d?lcdNm(d):'–';}).join(' · '):'Tasten-Funktionen: 1 '+(voc()?'Pegel 0 · 2 Pan 0':'Timbre kopieren · 2 tauschen')+' · 3 Init'+(voc()?'':' · 4 Timbre neu · 5 Sequenz')+' · SEITE = andere WAHL · OKT = Wert ±1'):OG.shift===3?'Ebene 3: '+oKeys().map(k=>{const d=oD(k);return d?lcdNm(d):'–';}).join(' · '):'aus');break;}
case'okd':case'oku':{const dir=id==='oku'?1:-1;
if(sh){OG.shift=0;const d=OG.lastD;if(!d){lcdShow('SHIFT + OKT','erst einen Regler bewegen – dann ändert OKT ▼ ▲ seinen Wert um 1');break;}
const[lo,hi]=oRange(d),st_=d.step||1,v=clamp(Math.round(oGet(d)/st_)*st_+dir*st_,lo,hi);const f=()=>oSet(d,v,false,null);
if(oSnd(d))soundEdit(i,MK_LABEL+' '+d.l,f);else f();haptic('tick');oLcd(d);oDispVal(d);break;}
const tr=S.tracks[i],o=clamp((tr.kbOct||4)+dir,1,7);if(o!==(tr.kbOct||4)){tr.kbOct=o;markDirty();UI.kbRelayout=true;UI.dirty.kb=true;}
haptic('tick');lcdShow('OKTAVE',(o-4>0?'+':'')+(o-4)+' · Tastatur ab C'+(o-1));oDispTxt((o-4>0?'':'')+(o-4),900);break;}
case'side':{if(sh){OG.shift=0;const w=OG.sel===1?2:1;OG.sel=w;lcdShow('EDIT-WAHL '+w,oSecName(oSec(w,OG.pos[w]),1)+' · '+oKeys().map(k=>{const d=oD(k);return d?lcdNm(d):'–';}).join(' · '));haptic('tick');break;}
if(oStepMode())OG.sel=0;OG.side^=1;haptic('tick');oDispTxt('AB'[OG.side]+'.'+OG.bank+'-',1200);lcdShow('SEITE '+'AB'[OG.side],OGB[OG.bank-1]+' · Nummerntaste 1–8 lädt '+'AB'[OG.side]+'.'+OG.bank+'1 … '+'AB'[OG.side]+'.'+OG.bank+'8');break;}
case'write':{OG.shift=0;const a=OG.ui&&OG.ui.n.write;if(window.MKF&&MKF.savePop)MKF.savePop(a,i);else openSavePop(a,i);break;}
case'arp':{if(sh){OG.shift=0;lcdShow('SHIFT + ARP','am Original eine Vorführung – gibt es hier nicht');break;}cycle(KN.arpOn);if(mk().arp.on)oHint('arp','ARPEGGIATOR','Akkord halten – die Töne kommen nacheinander im Song-Tempo · EDIT-WAHL 2 auf ARP A/B');break;}
case'tim':oTimbre(sh);break;
case'm1':case'm2':oMxTap(+id.slice(1));break;
case'mA':oMxTap(OG.sel===2?2:1);break;
}
renderSoon();
}
function oMxTap(w){
const sc=oSec(w,OG.pos[w]);
if(OG.sel!==w){OG.sel=w;OG.shift=0;lcdShow('EDIT-WAHL '+w+' · '+oSecName(sc,1),oKeys().map(k=>{const d=oD(k);return d?lcdNm(d):'–';}).join(' · '));haptic('tick');return;}
const x=oMxView(sc);if(!x)return;
if(x==='eigene'&&mk().scale!==9){lcdShow('EIGENE','erst STIMMUNG auf „Eigene“');return;}
if(x==='baender')P.bA=sc.vb||'chl';
viewOpen(x);
}
function oMxView(sc){if(!sc)return null;if(voc())return sc.vx||(sc.vdark?null:sc.x)||null;return sc.x||null;}
function oNum(n){
const i=P.i,sh=OG.shift;
if(sh){OG.shift=0;const vc=voc(),a=OG.ui&&OG.ui.n['n'+n];
if(vc){if(n===1)chReset('chl');else if(n===2)chReset('chp');else if(n===3){initSound(i);P.orig=null;}else lcdShow('SHIFT + '+n,'hier ohne Funktion');}
else{if(n===1)timCopyPop(a);else if(n===2)timSwap(i);else if(n===3){initSound(i);P.orig=null;}else if(n===4)timInit(i);else if(n===5)seqToolsPop(a);else lcdShow('SHIFT + '+n,'am Original Daten-Funktionen – hier ohne Funktion');}
return;}
if(oStepMode()){
const a=mk().arp,bit=1<<(n-1),on=!!(a.steps&bit);
if(n>a.last){lcdShow('ARP · SCHRITT '+n,'liegt hinter LÄNGE '+a.last+' · ARP B → LÄNGE erhöhen');return;}
soundEdit(i,MK_LABEL+' ARP Schritt '+n,()=>mkSetP(i,'arp.steps',on?a.steps&~bit:a.steps|bit,false));haptic('tick');
lcdShow('ARP · SCHRITT '+n,on?'Pause (LED aus)':'spielt (LED an)');oDispTxt('S'+n+(on?'-':'1'),900);return;}
if(oLit(n)){OG.sel=0;OG.shift=0;lcdShow('SPIEL','die Regler haben wieder die Spiel-Belegung');haptic('tick');return;}
if(!window.MKK){lcdShow('PROGRAMM','Sammlung nicht geladen');return;}
const s=OG.side*8+n,r=MKK.rec(OG.bank,s);if(!r)return;
UI.ab=null;soundEdit(i,'Programm '+r.name,()=>loadPreset(i,r.id));
toast('Programm '+'AB'[OG.side]+'.'+OG.bank+n+': '+r.name,{label:'Rückgängig',fn:()=>undo()});
P.orig=null;OG.sel=0;OG.shift=0;OG.sync=false;oSoloOff();haptic('tick');
if(R.editor==='synth'&&R.selT===i)safeRebuild(buildSynthEd);
}
function oTimbre(sh){
if(voc()){OG.shift=0;holdToggle();return;}
if(sh){OG.shift=0;if(!dualOn()){lcdShow('TIMBRE SOLO','Solo gibt es bei SCHICHT oder SPLIT');return;}const t=P.tim===2?2:1;oSoloSet(OG.solo===t?0:t);return;}
if(OG.solo){oSoloSet(0);return;}
if(!dualOn()){P.tim=1;OG.sync=false;lcdShow('TIMBRE','T2 gibt es bei SCHICHT oder SPLIT (WAHL 1 → STIMME → EINZELN/SCHICHT)');return;}
if(!OG.sync&&P.tim===1){P.tim=2;}else if(!OG.sync&&P.tim===2){P.tim=1;OG.sync=true;}else{OG.sync=false;P.tim=1;}
P.lastKnob=null;OG.lastD=null;haptic('tick');
lcdShow('TIMBRE',OG.sync?'beide: jeder Regler stellt T1 und T2 gleich (Anzeige zeigt T1)':'die Regler bearbeiten Timbre '+P.tim);
}
function oSoloSet(t){OG.solo=t;try{const E=AU.synth[P.i];if(E&&E.node)E.node.port.postMessage({mkSolo:t|0});}catch(e){logErr(e);}lcdShow('TIMBRE SOLO',t?'nur Timbre '+t+' klingt · TIMBRE = Solo aus':'aus · beide Timbres klingen');haptic('tick');renderSoon();}
function oSoloOff(){if(!OG.solo)return;OG.solo=0;try{const E=AU.synth[P.i];if(E&&E.node)E.node.port.postMessage({mkSolo:0});}catch(e){}}
function oNavFit(box,tabs,nav,again){
if(!box||!tabs||!nav)return;
const go=()=>{try{if(!box.isConnected)return;const br=box.getBoundingClientRect();if(!br.width){if(!again)requestAnimationFrame(()=>oNavFit(box,tabs,nav,1));return;}
const over=()=>[...tabs.querySelectorAll('.tab')].some(t=>t.scrollWidth>t.clientWidth+.5||t.getBoundingClientRect().right>br.right+.5);
if(!over())return;for(const a of nav.querySelectorAll('.mkar'))a.style.display='none';if(!over())return;for(const t of tabs.querySelectorAll('.tab'))t.style.fontSize='10px';if(over())nav.style.display='none';}catch(e){}};
if(again)go();else requestAnimationFrame(go);
}
function oRebuild(){if(P.pg&&P.pg.isConnected&&P.tab==='orig')build(P.pg,P.i);}
// Anzeige
function oDispTxt(t,ms){OG.disp=t;clearTimeout(OG.dispT);OG.dispT=setTimeout(()=>{OG.disp=null;renderSoon();},ms||1000);const n=OG.ui&&OG.ui.n.disp;if(n)segPaint(n,t);}
function oDispVal(d){if(!d)return;const v=oGet(d);let t=oFmt(d,v)[0];if(d.og)t=L_[d.L][1][clamp(Math.round(v),0,L_[d.L][1].length-1)];oDispTxt(t,1000);}
function origWheel(w,x){oDispTxt(w==='bend'?z3(Math.round(x*63)):String(Math.round(x*127)),1000);}
// Malen
function oKnobPaint(node,d){
const C=node._c||(node._c=node.querySelector('.cap'));let n=0,dk=!d;
if(d){const v=oGet(d),[lo,hi]=oRange(d);n=hi>lo?(d.log?Math.log(Math.max(lo,v)/lo)/Math.log(hi/lo):(v-lo)/(hi-lo)):0;}
const a=Math.round((-135+270*clamp(n,0,1))*10)/10,tr='rotate('+a+'deg)';
if(C._t!==tr){C._t=tr;C.style.transform=tr;}
if(node._dk!==dk){node._dk=dk;node.classList.toggle('dk',dk);}
const at=d?(d.lcd||d.l)+' '+oFmt(d,oGet(d))[1]:'leer';if(node._a!==at){node._a=at;node.setAttribute('aria-valuetext',at);}
}
function oLed(node,st){if(!node)return;const L=node._l||(node._l=node.querySelector('.led'));if(!L||L._s===st)return;L._s=st;L.className='led'+(st?' '+st:'');}
function oLedN(L,st){if(!L||L._s===st)return;L._s=st;L.className=L.className.replace(/ (on|bl|gn|red|amb)\b/g,'')+(st?' '+st:'');}
function oTxt(node,t){if(node&&node._t!==t){node._t=t;node.textContent=t;oFit1(node);}}
function oRot(node,p,n,a0,a1){const C=node&&(node._c||(node._c=node.querySelector('.cap')));if(!C)return;const a=a0+(a1-a0)*(clamp(p,1,n)-1)/(n-1),tr='rotate('+a+'deg)';if(C._t!==tr){C._t=tr;C.style.transform=tr;}}
function oOrigPaint(){
const ui=OG.ui;if(!ui||!ui.n.orig)return;let on=false;const d=OG.lastD;
if(OG.sel&&d&&P.orig&&!d.og){const ps=d.multi?d.multi:d.p?[d.p]:[];
on=ps.length>0&&ps.every(q=>{const o=SQMK.mkPathGet(P.orig,tp(q)),c=SQMK.mkPathGet(mk(),tp(q));return typeof o==='number'&&o===c;});
if(d.wv){const o=SQMK.mkPathGet(P.orig,tp(d.p));on=typeof o==='number'&&Math.floor(o/2)+1===get(d);}}
oLed(ui.n.orig,on?'on':'');
}
function oTempo(led){const ui=OG.ui;if(!ui||!ui.n.arp)return;const L=ui.n.arp._tl||(ui.n.arp._tl=ui.n.arp.querySelector('.led.t'));if(L&&L._on!==led){L._on=led;L.classList.toggle('on',led);}}
function oEin(m){const ui=OG.ui;if(!ui||!ui.n.e12||!ui.body.isConnected)return;const Ls=ui.n.e12._ls||(ui.n.e12._ls=ui.n.e12.querySelectorAll('.led'));
for(let k=0;k<2;k++){const a=m&&m.i?m.i[k]:0;oLedN(Ls[k],a>=.8913?'red':a>=.003162?'on':'');}}
function oPaint(force){
const ui=OG.ui;if(!ui||!ui.body.isConnected)return;
oSync();
const n=ui.n,vc=voc(),keys=oKeys(),sm=oStepMode(),a=mk().arp;
if(ui.vc!==vc){ui.vc=vc;ui.body.classList.toggle('voc',vc);}
for(let k=1;k<=5;k++)if(n['k'+k])oKnobPaint(n['k'+k],oD(keys[k-1]));
if(n.vol)oKnobPaint(n.vol,KN.vol);
if(n.bank)oRot(n.bank,OG.bank,8,-140,140);
for(const w of[1,2])if(n['w'+w])oRot(n['w'+w],OG.pos[w],11,-150,150);
const lc=vc?'gn':'on';
oLedN(n.l1&&n.l1.querySelector('.led'),OG.sel===0||OG.sel===1?lc:'');
oLedN(n.l2&&n.l2.querySelector('.led'),OG.sel===0||OG.sel===2?lc:'');
if(n.shift)oLed(n.shift,OG.shift===3?'on bl':OG.shift===2?'on':'');
if(n.side)oLed(n.side,OG.side?'on':'');
if(n.arp)oLed(n.arp,a.on?'on':'');
const o=((S.tracks[P.i]&&S.tracks[P.i].kbOct)||4)-4;
if(n.okd)oLed(n.okd,o<0?'on':'');if(n.oku)oLed(n.oku,o>0?'on':'');
if(n.tim){const Ls=n.tim._ls||(n.tim._ls=n.tim.querySelectorAll('.led'));const t2=P.tim===2&&dualOn();
const sy=OG.sync&&dualOn();oLedN(Ls[0],vc?(holdOn()?'gn':''):OG.solo===1?'on bl':sy||!t2?'on':'');oLedN(Ls[1],vc?'':OG.solo===2?'on bl':sy||t2?'on':'');}
for(let k=1;k<=8;k++){const b=n['n'+k];if(!b)continue;let st='';
if(sm){st=k>a.last?'':(a.steps>>(k-1))&1?'on':'amb';}else if(!OG.shift&&oLit(k))st='on';
oLed(b,st);
const sl=b._sl||(b._sl=b.querySelector('.sl'));oTxt(sl,OG.shift?OSHT[vc?'v':'e'][k-1]:sm?(k>a.last?'–':''):'');
b.classList.toggle('dk',!!OG.shift&&!OSHT[vc?'v':'e'][k-1]||sm&&k>a.last);}
for(const id of['side','okd','oku','tim']){const b=n[id];if(!b)continue;const sl=b._sl||(b._sl=b.querySelector('.sl'));
oTxt(sl,OG.shift?{side:'WAHL ⇄',okd:'WERT −1',oku:'WERT +1',tim:vc?'':'SOLO'}[id]:id==='tim'&&vc?'HALTEN':'');}
for(const mid of['m1','m2','mA']){const m=n[mid];if(!m)continue;const w=mid==='mA'?(OG.sel===2?2:1):+mid.slice(1),sc=oSec(w,OG.pos[w]),dk=oDark(sc),act=OG.sel===w,lv=act&&OG.shift?OG.shift:1;
const nm=(lv>1?'EB'+lv+' ':'')+(dk?'–':oSecName(sc,lv)),names=dk?['–','–','–','–','–']:oMxNames(sc,lv),x=oMxView(sc);
const ms=m._ms||(m._ms=m.querySelector('.ms')),mz=m._mz||(m._mz=m.querySelector('.mz')),mc=m._mc||(m._mc=m.querySelectorAll('.mc'));
oTxt(ms,(mid==='mA'?'WAHL '+w+' · ':'')+nm);oTxt(mz,act&&x?(x==='eigene'?'EIGENE ▸':x==='baender'?'16 BÄNDER ▸':'SCHRITTE ▸'):'');
mc.forEach((c,k)=>oTxt(c,names[k]&&names[k]!=='–'?(OSH[names[k]]||names[k]):'–'));
m.classList.toggle('act',act);m.classList.toggle('dim',!act);m.classList.toggle('gn',vc&&!dk);}
if(n.prog){const p=oProgPos(),s_=snd(),nm=String(s_.name||'').replace(MK_LABEL,'').trim()||'INIT',pb=n.prog._pb||(n.prog._pb=n.prog.querySelector('.pb')),pn=n.prog._pn||(n.prog._pn=n.prog.querySelector('.pn'));
oTxt(pb,OG.shift?'SHIFT · EBENE '+OG.shift+(OG.sel?'':' · TASTEN'):OGB[OG.bank-1]+' · '+'AB'[OG.side]+(p?' · '+oProgTxt():''));oTxt(pn,OG.shift?(OG.sel?oCurSec():'1–5 = Werkzeuge'):nm);}
if(n.disp)segPaint(n.disp,OG.disp!=null?OG.disp:oProgTxt());
for(const h of['hA','hB'])if(n[h])n[h].classList.toggle('on',OG.half===h.slice(1));
for(let k=1;k<=5;k++){const b=n['k'+k];if(!b)continue;b.classList.toggle('ed',OG.sel>0);}
oOrigPaint();oWia();
if(force)oFit();
}
function oWia(){
const ui=OG.ui;if(!ui)return;const on=!!UI.wia;if(!on&&!ui.wia)return;ui.wia=on;const I0=on?SQMK.init():null;
for(const w of[1,2]){const r=ui.n['w'+w];if(!r)continue;const ds=r._d||(r._d=r.querySelectorAll('.dot'));ds.forEach((c,k)=>c.classList.toggle('on',on&&!oDark(oSec(w,k+1))&&oSecDif(oSec(w,k+1),I0)));}
}
// Test-API und Zonen (M-SKIZZE)
function oZones(){
const ui=OG.ui;if(!ui)return[];const s=ui.s,R_={};
for(const[id,x,y,w,h]of ui.L.I)R_[id]=[x,y,w,h];
const U_=ids=>{const r=ids.map(k=>R_[k]).filter(Boolean);if(!r.length)return null;const x0=Math.min(...r.map(q=>q[0])),y0=Math.min(...r.map(q=>q[1])),x1=Math.max(...r.map(q=>q[0]+q[2])),y1=Math.max(...r.map(q=>q[1]+q[3]));return[x0,y0,x1-x0,y1-y0];};
const Z=[['HL',['hl']],['HR',['hr']],['Z1',['vol']],['Z2',['arp']],['Z3',['okd','oku']],['Z4',['bank']],['Z5',['side']],['Z6',['e12']],['Z7',['disp']],['Z8',['write','shift']],['Z9',['prog']],
['Z10',['n1','n2','n3','n4','n5','n6','n7','n8']],['Z11',['tim','w1','l1','w2','l2']],['Z12',['orig','k1','k2','k3','k4','k5']],['Z13',['m1','m2','mA']]];
const out=[];
for(const[z,ids]of Z){if(ui.mode==='PH'||ui.mode==='LH'){if(z==='Z8'&&ui.half==='B'){const r=U_(['shift']);if(r)out.push({id:'SHIFT',x:r[0]*s,y:r[1]*s,w:r[2]*s,h:r[3]*s});continue;}}
const r=U_(ids);if(r)out.push({id:z,x:+(r[0]*s).toFixed(2),y:+(r[1]*s).toFixed(2),w:+(r[2]*s).toFixed(2),h:+(r[3]*s).toFixed(2)});}
try{const wh=document.getElementById('mkWh'),br=ui.body.getBoundingClientRect();if(wh&&!wh.hidden){const r=wh.getBoundingClientRect();if(r.width>0)out.push({id:'RAD',x:+(r.left-br.left).toFixed(2),y:+(r.top-br.top).toFixed(2),w:+r.width.toFixed(2),h:+r.height.toFixed(2)});}}catch(e){}
return out;
}
function oInfo(){
const ui=OG.ui;if(!ui||!ui.body.isConnected)return null;const br=ui.body.getBoundingClientRect();
const els=Object.keys(ui.n).map(id=>{const e=ui.n[id],r=e.getBoundingClientRect(),L=e.querySelector('.led');return{id,x:r.left,y:r.top,w:r.width,h:r.height,led:L?L._s||'':undefined,dk:e.classList.contains('dk')||undefined};});
const lab=[...ui.body.querySelectorAll('.lg,.mc,.ms,.sl,.pb,.pn,.otab b')].filter(t=>t.offsetParent&&t.textContent).map(t=>({t:t.textContent,sw:t.scrollWidth,cw:t.clientWidth}));
return{mode:ui.mode,s:ui.s,half:ui.half,body:{x:br.left,y:br.top,w:br.width,h:br.height},els,labels:lab,keys:oKeys(),sec:oCurSec(),disp:(ui.n.disp&&ui.n.disp._t)||'',
mx:['m1','m2','mA'].map(w=>{const m=ui.n[w];return m?[...m.querySelectorAll('.ms,.mc')].map(x=>x.textContent):null;}),bank:OG.bank,side:'AB'[OG.side],prog:oProgTxt(),sync:OG.sync,solo:OG.solo};
}
function oApi(){
const ui=OG.ui;if(!ui||!ui.body.isConnected)return{};
return{fmt:window.innerWidth+'x'+window.innerHeight+(P.land?' quer':' hoch')+' '+ui.mode,half:ui.half==='beide'?'beide':ui.half,sel:{wahl:OG.sel,pos:OG.sel?OG.pos[OG.sel]:0},shift:OG.shift,
timbre:OG.sync&&dualOn()?'beide':(P.tim===2&&dualOn()?2:1),solo:OG.solo||undefined,zones:oZones(),orig:oInfo()};
}
function oSet_(o){
o=o||{};
if(o.half&&(o.half==='A'||o.half==='B')&&o.half!==OG.half){OG.half=o.half;oRebuild();}
if(o.wahl!=null){if(o.wahl===0){OG.sel=0;OG.shift=0;}else oWahlSet(o.wahl,o.pos||OG.pos[o.wahl]);}
if(o.shift!=null)OG.shift=o.shift;
if(o.bank!=null)OG.bank=clamp(o.bank,1,8);if(o.side!=null)OG.side=o.side==='B'||o.side===1?1:0;
renderSoon();return oApi();
}
/*}ORIG*/
