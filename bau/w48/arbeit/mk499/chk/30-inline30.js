























(function(G){
'use strict';

const ANALOG_BASE=Object.freeze({
o1w:0,o1oct:0,o1semi:0,o1fine:0,o1pw:.5,o1lvl:1,o1uni:1,
o2w:0,o2oct:0,o2semi:0,o2fine:7,o2pw:.5,o2lvl:0,o2uni:1,o2sync:0,
o3w:1,o3oct:-1,o3semi:0,o3fine:0,o3pw:.5,o3lvl:0,o3uni:1,
uniDet:.25,uniMix:.6,uniWidth:.8,subLvl:0,subOct:1,subW:0,noise:0,analog:.15,reset:0,
ftype:0,cutoff:1200,res:.2,drive:.2,kt:.5,fenv:.35,fvel:.2,bass:.5,
aA:.005,aD:.3,aS:.8,aR:.25,aCurve:.5,ampVel:.6,
fA:.005,fD:.3,fS:.3,fR:.3,fCurve:.5,
mA:.001,mD:.5,mS:0,mR:.5,mCurve:.5,
l1shape:0,l1rate:4,l1sync:0,l1retrig:0,l1fade:0,
l2shape:1,l2rate:.3,l2sync:0,l2retrig:0,l2fade:0,
glide:0,mode:0,poly:8,spread:.2,level:.3,mw:0,lq:1,
});

const ENUMS={wave:['saw','pulse','tri','sine'],ftype:['LP24','LP12','BP24','BP12','HP24','HP12'],
lfo:['sine','tri','saw','square','S&H'],mode:['poly','mono','legato'],subW:['square','sine']};
const SRC_ID={lfo1:1,lfo2:2,fenv:3,menv:4,vel:5,key:6,mw:7,rnd:8,aenv:9};
const DST_ID={pitch:1,o2pitch:2,cutoff:3,res:4,drive:5,pw:6,o1lvl:7,o2lvl:8,o3lvl:9,noise:10,amp:11,pan:12,unidet:13,fenv:14,
fmbright:15,op1:16,op2:17,op3:18,op4:19,op5:20,op6:21};

const CATS=[['bass','Bass'],['lead','Lead'],['poly','Poly & Brass'],['flaeche','Fläche'],['pluck','Pluck & Keys'],
['sequenz','Sequenz'],['fm','FM'],['glocke','Glocken'],['effekt','Effekte'],['drums','Drums']];

const FX=(o)=>Object.assign({drive:0,chorus:{mode:'off',mix:1,rate:1,depth:1},rev:.15,dly:0,vol:.8,pan:0},o,
o&&o.chorus?{chorus:Object.assign({mode:'off',mix:1,rate:1,depth:1},o.chorus)}:{});
const M=(src,dst,amt)=>({src,dst,amt});
const A=(id,name,cat,demo,ref,tip,p,mods,fx,bus)=>({id:'f-'+id,name,cat,engine:'analog',ev:1,demo,ref,tip,p,mods:mods||[],fx:FX(fx),bus:bus||null});

const LV_TROPFEN=3.0,LV_PING=3.74,LV_N71=.64,LV_N72=.649,LV_N73=1.033,LV_N74=3.5,LV_N75=.275,LV_N76=1.83;


const ANALOG=[

A('moog-bass','Moog-Bass','bass','bass','Minimoog Model D',
'Drei Oszillatoren, Filter fast zu (380 Hz), kurze Filter-Hüllkurve = der „Plock“. Drive 50 % macht ihn fett, Reset lässt jeden Ton gleich hart starten.',
{o2fine:-5,o2lvl:.85,o3w:1,o3oct:-1,o3lvl:.35,cutoff:380,res:.3,drive:.5,bass:.7,kt:.35,fenv:.6,fvel:.45,
fA:.001,fD:.5,fS:.18,fR:.12,fCurve:.7,aA:.001,aD:.8,aS:.85,aR:.07,ampVel:.45,mode:1,poly:1,reset:1,analog:.12,spread:0,level:0.515},
[M('vel','cutoff',.04)],{rev:.04}),
A('sub-bass','Sub-Bass','bass','bass','Moog Taurus / moderner Pop-Sub',
'Sinus trägt den Druck, ein leiseres Dreieck zwei Oktaven drüber macht ihn auf Handy-Lautsprechern hörbar (die können 50 Hz nicht).',
{o1w:3,o2w:2,o2oct:2,o2fine:0,o2lvl:.45,cutoff:1200,res:0,drive:.25,kt:0,fenv:0,fvel:0,
aA:.004,aD:.1,aS:1,aR:.09,ampVel:.35,mode:2,poly:1,glide:.03,reset:1,analog:0,spread:0,level:0.487},
[],{rev:0}),
A('acid-303','Acid 303','bass','seq16','Roland TB-303',
'Leiser Oszillator (60 %), wenig Drive und Bass-Ausgleich IM Filter – sonst frisst die Sättigung die Resonanz. Der Dreck kommt danach (Track-Drive 25 %). Akzent = Anschlag: fest gespielt öffnet das Filter mehr. Slide = Töne überlappend spielen (Legato + Glide 55 ms). LFO 1 dreht über 4 Takte langsam am Cutoff wie eine Hand.',
{o1lvl:0.6,o2lvl:0,cutoff:300,res:.86,drive:0.2,bass:0.2,kt:.3,fenv:.55,fvel:.6,fA:.001,fD:.2,fS:0,fR:.1,fCurve:.75,
aA:.001,aD:2,aS:.75,aR:.04,ampVel:.5,mode:2,poly:1,glide:.055,reset:1,analog:.05,spread:0,l1shape:1,l1sync:16,level:1.702},
[M('lfo1','cutoff',.06),M('vel','fenv',.25),M('vel','res',.06)],{drive:.25,dly:.28,rev:.08},
{echo:{mode:'pp',divL:'1/8.',fb:.35,highcut:4000}}),
A('synthpop-bass','Synthpop-Bass','bass','bass','Sequential Pro-One / Roland SH-101 (Depeche Mode, Erasure)',
'Puls-Oktave obendrüber + Sub drunter = Breite ohne Matsch. Filter-Decay 170 ms klingt knackig auf Achteln.',
{o2w:1,o2pw:.35,o2oct:1,o2fine:0,o2lvl:.45,subLvl:.45,cutoff:380,res:.22,drive:.35,kt:.4,fenv:.42,fvel:.35,
fA:.001,fD:.17,fS:.12,fR:.08,aA:.001,aD:.35,aS:.7,aR:.05,ampVel:.5,mode:1,poly:1,reset:1,analog:.1,spread:0,level:0.924},
[],{rev:.05}),
A('gummi-bass','Gummi-Bass','bass','bass','Funk-Bass der 80er (Minimoog, Prophet)',
'12-dB-Filter mit 60 % Resonanz klingt „wow“ statt „plock“. Legato + Glide: überlappende Töne rutschen.',
{o1lvl:0.6,o1w:1,o2w:0,o2oct:-1,o2fine:3,o2lvl:0.3,ftype:1,cutoff:180,res:.6,drive:0.1,bass:0.3,kt:.5,fenv:.5,fvel:.5,
fA:.002,fD:.28,fS:.08,fR:.15,fCurve:.6,aA:.002,aD:.6,aS:.8,aR:.08,ampVel:.5,mode:2,poly:1,glide:.045,analog:.15,spread:0,level:0.627},
[],{drive:.15,rev:.06}),

A('mini-lead','Mini-Lead','lead','lead','Minimoog-Solo',
'Vibrato kommt verzögert (LFO 2 blendet in 0,7 s ein) – wie ein Spieler, der den Ton erst hält und dann bebt. Glide 70 ms nur bei Legato.',
{o2fine:6,o2lvl:.9,o3w:0,o3oct:1,o3fine:-3,o3lvl:.25,cutoff:1300,res:.38,drive:.4,kt:.66,fenv:.32,fvel:.3,
fA:.008,fD:.5,fS:.45,fR:.3,aA:.004,aD:.3,aS:.92,aR:.22,ampVel:.4,mode:2,poly:1,glide:.07,l2shape:0,l2rate:5.3,l2fade:.7,analog:.2,spread:0,level:0.52},
[M('lfo2','pitch',.0045)],{rev:.22,dly:.22}),
A('sync-lead','Sync-Lead','lead','lead','Prophet-5 Sync („Let’s Go“), 90er-Lead',
'Osz 2 ist an Osz 1 gekoppelt (Sync): seine Tonhöhe ändert nur die Klangfarbe. Hüllkurve 2 fegt die Osz-2-Tonhöhe herunter = das typische „Jauu“. Mod-Rad = von Hand fegen.',
{o1lvl:.35,o2sync:1,o2semi:7,o2fine:0,o2lvl:1,cutoff:2600,res:.18,drive:.3,kt:.5,fenv:.2,fA:.002,fD:.4,fS:.5,
aA:.003,aD:.2,aS:.9,aR:.2,ampVel:.4,mA:.001,mD:.5,mS:.15,mR:.3,mode:2,poly:1,glide:.04,l2shape:0,l2rate:5.5,l2fade:.6,analog:.12,spread:0,level:0.58},
[M('menv','o2pitch',.5),M('lfo2','pitch',.004),M('mw','o2pitch',.3)],{rev:.2,dly:.25}),
A('supersaw-hymne','Supersaw-Hymne','lead','chord','Roland JP-8000 Supersaw',
'Sieben verstimmte Sägezähne (Unisono) + fünf eine Oktave höher. Die Breite kommt vom Stereo-Fächer der Unisono-Stimmen, nicht vom Hall.',
{o1uni:7,uniDet:.42,uniMix:.75,uniWidth:1,o2oct:1,o2fine:0,o2lvl:.4,o2uni:5,ftype:1,cutoff:5200,res:.1,drive:.15,kt:.3,fenv:.12,
fD:.6,fS:.5,aA:.012,aD:.8,aS:.9,aR:.6,ampVel:.35,analog:.2,poly:6,level:0.189},
[M('vel','cutoff',.06)],{rev:.4,dly:.2}),
A('pulse-lead','Puls-Lead','lead','lead','Roland SH-101 / Pro-One',
'Pulsbreite 28 % klingt hohl-nasal; LFO 1 bewegt sie langsam (PWM) – lebendig ohne Chorus.',
{o1w:1,o1pw:.28,o2w:1,o2pw:.5,o2oct:-1,o2fine:4,o2lvl:.45,cutoff:1800,res:.32,drive:.3,kt:.6,fenv:.28,fD:.35,fS:.4,
aA:.003,aD:.25,aS:.9,aR:.18,ampVel:.4,mode:2,poly:1,glide:.05,l1shape:1,l1rate:.55,l2shape:0,l2rate:5.6,l2fade:.5,analog:.15,spread:0,level:0.417},
[M('lfo1','pw',.3),M('lfo2','pitch',.004)],{rev:.25,dly:.25}),
A('pfeif-lead','Pfeif-Lead','lead','lead','Selbstschwingendes Moog-Filter',
'Der Pfeifton ist das Filter selbst: Resonanz über 100 % schwingt als Sinus. Keytrack 100 % + Cutoff eine Oktave über C4 (525 Hz, 7 Cent über 523 – der Ladder zieht etwas nach unten) = er pfeift immer sauber (gemessen ±1 Cent von C3 bis C5). Das Dreieck bleibt leise (15 %): es liefert nur den Grundton darunter.',
{ftype:1,o1w:2,o1lvl:0.15,o2lvl:0,noise:0.08,cutoff:525.4,res:1.02,drive:.15,bass:0,kt:1,fenv:0,fvel:0,
aA:.06,aD:.3,aS:.9,aR:.35,ampVel:.3,mode:2,poly:1,glide:.09,l2shape:0,l2rate:5,l2fade:.8,analog:0.02,spread:0,level:1.265},
[M('lfo2','pitch',.003),M('lfo2','cutoff',.0006)],{rev:.35,dly:.2}),

A('ob-brass','OB-Brass','poly','stab','Oberheim OB-X/OB-Xa („Jump“, Quellen uneinig)',
'Brass-Geheimnis: Filter-Attack (60 ms) etwas langsamer als Lautstärke-Attack (25 ms) – der Ton wird erst laut, dann hell. Voice-Pan 55 % = jede Stimme woanders, wie die Pan-Regler im OB-X.',
{o2fine:9,o2lvl:.9,ftype:1,cutoff:520,res:.12,drive:.25,kt:.55,fenv:.5,fvel:.45,fA:.06,fD:.55,fS:.45,fR:.3,fCurve:.6,
aA:.025,aD:.4,aS:.95,aR:.25,ampVel:.4,mA:.001,mD:.1,mS:0,analog:.3,spread:.55,level:0.377},
[M('menv','pitch',-.006)],{rev:.28}),
A('prophet-poly','Prophet-Poly','poly','chord','Sequential Prophet-5',
'Säge + Puls leicht gegeneinander verstimmt, Drift 35 % = jede Stimme minimal anders, wie echte Analogtechnik. Anschlag öffnet das Filter.',
{o2w:1,o2pw:.42,o2fine:-6,o2lvl:.75,cutoff:900,res:.25,drive:.25,kt:.5,fenv:.35,fvel:.35,fA:.004,fD:.75,fS:.35,fR:.5,
aA:.004,aD:1.1,aS:.75,aR:.5,ampVel:.4,analog:.35,spread:.6,poly:6,level:0.261},
[M('vel','cutoff',.05)],{rev:.3,dly:.08}),
A('juno-streicher','Juno-Streicher','poly','pad','Roland Juno-60 Strings',
'Puls mit langsamer PWM (LFO 1 → Pulsbreite) + Chorus II = der Juno. Ohne Chorus klingt er nackt – der Chorus ist Teil des Klangs.',
{o1w:1,o2w:0,o2fine:5,o2lvl:.55,ftype:1,cutoff:3400,res:.05,drive:.1,kt:.5,fenv:.06,
aA:.38,aD:1,aS:.9,aR:1.3,ampVel:.3,l1shape:1,l1rate:.7,analog:.2,spread:.15,poly:6,level:0.158},
[M('lfo1','pw',.5)],{chorus:{mode:'II'},rev:.38}),
A('ensemble-streicher','Ensemble-Streicher','poly','pad','ARP Solina String Ensemble',
'Zwei Sägezähne (8′ + 4′), fast kein Filter – der Zauber ist der Ensemble-Chorus (3 Linien, langsame + schnelle Modulation).',
{o2oct:1,o2fine:3,o2lvl:.6,ftype:1,cutoff:4200,res:.04,drive:.05,kt:.4,fenv:0,
aA:.22,aD:.5,aS:1,aR:1.1,ampVel:.25,analog:.2,spread:.1,poly:6,level:0.214},
[],{chorus:{mode:'ENS'},rev:.35}),
A('poly-stab','Poly-Stab','poly','stab','House- und 80er-Akkord-Stab',
'Sustain 0 bei beiden Hüllkurven = der Stab endet von selbst, egal wie lange die Taste gedrückt ist. Ideal für Offbeat-Akkorde.',
{o1uni:3,uniDet:.3,uniMix:.7,o2w:1,o2pw:.4,o2oct:-1,o2fine:0,o2lvl:.35,cutoff:650,res:.28,drive:.3,kt:.5,fenv:.52,fvel:.4,
fA:.001,fD:.22,fS:0,fR:.2,aA:.002,aD:.45,aS:0,aR:.25,ampVel:.5,analog:.2,spread:.3,poly:6,level:0.529},
[M('vel','cutoff',.05)],{rev:.32,dly:.18}),

A('juno-pad','Juno-Pad','flaeche','pad','Roland Juno-60 Pad',
'Dunkler als die Juno-Streicher: 24-dB-Filter, Sub-Oszillator, langsame Hüllkurven, Chorus I (breiter, langsamer).',
{o1w:1,subLvl:.35,cutoff:1300,res:.18,drive:.1,kt:.4,fenv:.15,fA:.5,fD:1.6,fS:.6,fR:1.8,
aA:.55,aD:1.4,aS:.85,aR:1.9,ampVel:.25,l1shape:1,l1rate:.45,analog:.2,spread:.2,poly:6,level:0.189},
[M('lfo1','pw',.6)],{chorus:{mode:'I'},rev:.45}),
A('pwm-flaeche','PWM-Fläche','flaeche','pad','Oberheim-Doppel-PWM',
'Zwei Pulse mit verschiedener Grundbreite (50 % / 30 %) und eine langsame PWM: die Schwebung wandert. LFO 2 (0,13 Hz) lässt den Cutoff atmen.',
{o1w:1,o2w:1,o2pw:.3,o2fine:-8,o2lvl:.85,o3w:3,o3oct:-1,o3lvl:.3,cutoff:1700,res:.15,drive:.12,kt:.4,fenv:.12,
fA:.8,fD:2,fS:.7,fR:2,aA:.9,aD:1.5,aS:.9,aR:2.4,ampVel:.25,l1shape:1,l1rate:.31,l2shape:0,l2rate:.13,analog:.3,spread:.4,poly:6,level:0.158},
[M('lfo1','pw',.55),M('lfo2','cutoff',.03)],{chorus:{mode:'BREIT'},rev:.5}),
A('rom-flaeche','Rom-Fläche','flaeche','pad','One-Day-in-Rome-Sphäre (Supersaw + Oktave + Sub-Dreieck)',
'Drei Oszillatoren: 7-fach-Säge (Breite), Säge eine Oktave höher (Glanz), Dreieck eine Oktave tiefer (Wärme). Attack 1,8 s und Release 5,5 s – die Fläche schwebt ein und aus.',
{o1uni:7,uniDet:.35,uniMix:.65,uniWidth:.95,o2oct:1,o2fine:-4,o2lvl:.3,o2uni:3,o3w:2,o3oct:-1,o3lvl:.35,
cutoff:1500,res:.22,drive:.1,kt:.4,fenv:.18,fvel:.3,aA:1.8,aD:2.5,aS:.85,aR:5.5,aCurve:.6,ampVel:.25,fA:2.6,fD:3,fS:.45,fR:5,
analog:.35,l1shape:1,l1rate:.17,l2shape:0,l2rate:4.8,l2fade:1.6,poly:6,level:0.249},
[M('lfo1','cutoff',.05),M('lfo2','pitch',.003)],{chorus:{mode:'ENS',mix:.5},rev:.6,dly:.12},
{hall:{decay:7,size:1.2,mod:.6}}),
A('aether','Äther','flaeche','pad','Sphären-Fläche (Vangelis, Jarre)',
'Kaum Säge, dafür Dreieck + Sinus-Oktaven + Rauschen = Luft. Die Fläche entsteht im Hall: hoher Send, langer Hall (8 s), Modulation im Hall.',
{o1w:2,o2w:3,o2oct:1,o2fine:4,o2lvl:.5,o3w:3,o3oct:2,o3fine:-3,o3lvl:.18,noise:.22,cutoff:2400,res:.35,drive:0,kt:.3,fenv:.1,
fA:2,fD:3,fS:.8,fR:6,aA:2.5,aD:3,aS:.9,aR:7,aCurve:.7,ampVel:.2,l1shape:0,l1rate:.09,l2shape:1,l2rate:.21,analog:.25,spread:.6,poly:6,level:0.336},
[M('lfo1','cutoff',.07),M('lfo2','noise',.12),M('lfo2','pan',.3)],{chorus:{mode:'BREIT',mix:.6},rev:.75,dly:.2},
{hall:{decay:8,size:1.3,mod:.7,damp:6000}}),
A('weite-82','Weite 82','flaeche','pad','Yamaha CS-80 (Vangelis, „Blade Runner“)',
'Langsame Filter-Hüllkurve (1,1 s) = die Fläche bläst sich auf wie Blech. Anschlag öffnet zusätzlich: fest spielen = heller.',
{o2fine:-9,o2lvl:.9,o3w:3,o3oct:-1,o3lvl:.35,ftype:1,cutoff:480,res:.22,drive:.15,kt:.5,fenv:.42,fvel:.5,
fA:1.1,fD:2.4,fS:.55,fR:2.5,aA:.35,aD:2,aS:.9,aR:3.2,ampVel:.4,l2shape:0,l2rate:4.6,l2fade:1.4,analog:.35,spread:.5,poly:6,level:0.216},
[M('lfo2','pitch',.003),M('vel','cutoff',.06)],{rev:.55,dly:.1},{hall:{decay:6,size:1.1}}),
A('kristall-flaeche','Kristall-Fläche','flaeche','pad','Moderne Glanz-Fläche',
'Bandpass (sanft, 6 dB je Seite) statt Tiefpass: unten bleibt Platz für Bass und Stimme, oben glitzert es, ohne zu zischeln. LFO 1 (4 Takte, tempo-synchron) schiebt das Band hin und her.',
{o1uni:5,uniDet:.3,uniMix:.6,uniWidth:1,o2oct:1,o2fine:-6,o2lvl:.55,o2uni:3,ftype:3,cutoff:1500,res:.2,drive:0,kt:.2,fenv:.2,
fA:1.5,fD:3,fS:.3,aA:.9,aD:2,aS:.85,aR:3.5,ampVel:.25,l1shape:1,l1sync:16,analog:.2,spread:.3,poly:6,level:0.207},
[M('lfo1','cutoff',.1)],{chorus:{mode:'I'},rev:.55,dly:.25}),
A('samtpolster','Samtpolster','flaeche','pad','Warme Analog-Fläche',
'Tiefpass 24 dB bei ~500 Hz plus Sinus-Sub: warm und rund, nimmt der Stimme nichts weg. Zwei Sägezähne 12 Cent auseinander schweben langsam.',
{o2fine:-12,o2lvl:.8,subLvl:.3,subW:1,cutoff:520,res:.1,drive:.2,bass:.6,kt:.35,fenv:.22,fA:1.6,fD:3,fS:.6,fR:3,
aA:1,aD:2,aS:.9,aR:3,ampVel:.25,l1shape:0,l1rate:.11,analog:.3,spread:.35,poly:6,level:0.27},
[M('lfo1','cutoff',.025)],{chorus:{mode:'BREIT',mix:.5},rev:.45}),

A('glas-pluck','Glas-Pluck','pluck','arp','Analoger Glas-Pluck',
'Dreieck + Sinus-Oktave + leiser schmaler Puls zwei Oktaven höher = Glas. Amp-Sustain 0: jede Note klingt aus wie gezupft.',
{o1w:2,o2w:3,o2oct:1,o2fine:3,o2lvl:.6,o3w:1,o3oct:2,o3pw:.2,o3lvl:.15,cutoff:2200,res:.3,kt:.6,fenv:.45,
fA:.001,fD:.25,fS:0,fR:.3,aA:.001,aD:.7,aS:0,aR:.5,ampVel:.65,analog:.15,level:0.803},
[M('vel','cutoff',.08)],{rev:.35,dly:.35}),
A('pop-pluck','Pop-Pluck','pluck','arp','Future-Pop-Pluck',
'Filter-Decay 160 ms mit Kurve 0,7 (stark exponentiell) = „Tock“ statt „Waah“. Echo 1/8 punktiert füllt die Lücken zwischen den Noten.',
{o1uni:3,uniDet:.22,uniMix:.7,uniWidth:.9,o2w:1,o2oct:1,o2fine:0,o2lvl:.25,cutoff:500,res:.2,drive:.15,kt:.6,fenv:.58,fvel:.4,
fA:.001,fD:.16,fS:0,fR:.15,fCurve:.7,aA:.001,aD:.5,aS:0,aR:.35,ampVel:.6,analog:.1,spread:.3,poly:6,level:0.86},
[M('vel','cutoff',.06)],{rev:.3,dly:.35},{echo:{mode:'pp',divL:'1/8.',fb:.35}}),
A('analog-harfe','Analog-Harfe','pluck','arp','Weiche Arpeggio-Harfe',
'Dreieck mit wenig Säge-Oktave, 12-dB-Filter, langer Ausklang: rund für Arpeggien. Keytrack 75 % = hohe Töne bleiben hell.',
{o1w:2,o2oct:1,o2fine:2,o2lvl:.22,ftype:1,cutoff:1100,res:.22,kt:.75,fenv:.38,fA:.001,fD:.4,fS:.05,fR:.6,
aA:.002,aD:1.4,aS:0,aR:1,ampVel:.6,analog:.15,spread:.4,level:0.662},
[M('vel','cutoff',.07)],{rev:.45,dly:.15}),

A('moroder-puls','Moroder-Puls','sequenz','seq8','Moog-Modular-Sequenz („I Feel Love“)',
'Eine Achtel-Linie + Echo genau 1/16 später auf der anderen Seite = der galoppierende Puls. Wenig Feedback, sonst verschwimmt es.',
{o2fine:-4,o2lvl:1,cutoff:280,res:.35,drive:.5,bass:.6,kt:.45,fenv:.5,fvel:.4,fA:.001,fD:.13,fS:.04,fR:.06,
aA:.001,aD:.22,aS:.6,aR:.05,ampVel:.4,mode:1,poly:1,reset:1,analog:.25,spread:0,level:0.978},
[],{dly:.38,rev:.1,pan:-.25},{echo:{mode:'pp',divL:'1/16',fb:.2}}),
A('pfeif-sequenz','Pfeif-Sequenz','sequenz','seq16','Resonanz-Sequenz (Berliner Schule, Jarre)',
'Resonanz knapp unter der Selbstschwingung (97 %), Cutoff fest auf C6 (1047 Hz): Keytrack 0 und keine Filter-Hüllkurve, damit der Pfeifton stehen bleibt. Die Töne laufen darunter durch, jeder Anschlag lässt das Filter auf C6 klingeln – ein Pfeifton über der ganzen Sequenz, der in C, c-Moll, F, Es und As passt. Wichtig: Oszillatoren leise (25 %) – ein heißer Eingang übersteuert das Filter und die Resonanz verschwindet. Lautstärke kommt hinten über den Pegel.',
{o1lvl:0.25,o1w:1,o1pw:.3,o2oct:1,o2fine:0,o2lvl:0.08,ftype:1,cutoff:1046.5,res:.97,drive:0,bass:0.1,kt:0,fenv:0,fvel:0,
fA:.001,fD:.3,fS:0,fR:.2,aA:.002,aD:.35,aS:.35,aR:.2,ampVel:.5,analog:.05,spread:.25,poly:4,level:2.025},
[],{chorus:{mode:'I',mix:.5},dly:.35,rev:.32},{echo:{mode:'pp',divL:'1/8.',fb:.4,highcut:4500}}),
A('nass-quietsch','Nass & Quietsch','sequenz','seq16','S&H-Filter-Sequenz',
'Cutoff fest auf G6 (1568 Hz, Keytrack 0, keine Filter-Hüllkurve), Oszillatoren leise (20 %), damit die Resonanz singt. Sample & Hold (synchron 1/16) gibt jedem Schritt eine andere Resonanz (97 % ± 8 %): mal quietscht es nur, mal pfeift das Filter von selbst – die Sequenz „spricht“, der Pfeifton bleibt auf G. Den Dreck macht Drive erst nach dem Filter (FX). Nass wird sie durch Echo 1/8 punktiert mit 50 % Feedback und Höhenblende 3,5 kHz: die Wiederholungen werden dunkler und bleiben hinter dem Original.',
{o1lvl:0.2,o2w:1,o2fine:-7,o2lvl:0.1,cutoff:1568,res:.97,drive:0,bass:0.15,kt:0,fenv:0,fvel:0,fA:.001,fD:.18,fS:0,fR:.12,fCurve:.7,
aA:.001,aD:.3,aS:.5,aR:.08,ampVel:.5,poly:4,l1shape:4,l1sync:.25,analog:.1,spread:.3,level:3.247},
[M('lfo1','res',.08)],{drive:.15,chorus:{mode:'I',mix:.6},dly:.42,rev:.35},
{echo:{mode:'pp',divL:'1/8.',fb:.5,highcut:3500}}),
A('berlin-schule','Berlin-Schule','sequenz','seq16','Tangerine Dream / Klaus Schulze',
'Der Trick ist Zeit: LFO 1 öffnet und schließt das Filter über 8 Takte (±15 Halbtöne). Die Sequenz bleibt gleich, der Klang erzählt.',
{o1lvl:0.5,o2w:1,o2pw:.45,o2oct:-1,o2fine:3,o2lvl:0.4,cutoff:330,res:.6,drive:0.2,bass:0.2,kt:.6,fenv:.48,fvel:.3,fA:.001,fD:.12,fS:.02,fR:.1,
aA:.001,aD:.3,aS:.45,aR:.1,ampVel:.4,mode:1,poly:1,reset:1,l1shape:1,l1sync:32,analog:.3,spread:0,level:2.133},
[M('lfo1','cutoff',.13)],{drive:.1,dly:.4,rev:.4},{echo:{mode:'pp',divL:'1/8',fb:.45}}),


A('tropfen','Tropfen','sequenz','seq8','Wassertropfen (Jarre-artig; wie Jarre sie baute, ist unbelegt)',
'Sinus, Hüllkurve 2 zieht die Tonhöhe in 45 ms von 7 Halbtönen darunter hinauf auf die Note: jeder Ton „ploppt“ und folgt der Taste. Kurzer Ausklang (110 ms), dazu Echo punktiert und Hall = Wasser. Lieber ein fester Ton? Menge der Hüllkurve 2 auf 0.',
{o1w:3,o1lvl:1,o2lvl:0,ftype:1,cutoff:16000,res:0,drive:0,kt:0,fenv:0,fvel:0,aA:.001,aD:.11,aS:0,aR:.08,aCurve:.8,ampVel:.5,
mA:.001,mD:.045,mS:0,mR:.05,mCurve:.6,poly:6,analog:0,spread:.5,level:LV_TROPFEN},
[M('menv','pitch',-.3)],{rev:.4,dly:.45},{hall:{decay:3},echo:{mode:'pp',divL:'1/8.',fb:.35}}),
A('tropfen-ping','Tropfen-Ping','effekt','seq8','Filter-Ping (Jarre-artig)',
'Säge + 5 % Rauschen durch ein Bandpass mit 100 % Resonanz, das der Taste folgt (Keytrack 100 %, 2 Oktaven darüber). Die Filter-Hüllkurve zieht es in 60 ms von 7 Halbtönen darunter hinauf: ein heller Ping auf jeder Note.',
{o1w:0,o1lvl:.7,o2lvl:0,noise:.1,ftype:2,cutoff:1046.5,res:1,drive:.1,bass:0,kt:1,fenv:-.1,fvel:0,fA:.001,fD:.06,fS:0,fR:.05,fCurve:.7,
aA:.001,aD:.1,aS:0,aR:.06,aCurve:.8,ampVel:.5,poly:6,analog:0,spread:.5,level:LV_PING},
[],{rev:.3,dly:.3},{hall:{decay:3},echo:{mode:'pp',divL:'1/8.',fb:.35}}),

A('pfeif-rampe','Pfeif-Rampe','effekt','fx','Selbstschwingendes Filter',
'Keine Oszillatoren: nur 6 % Rauschen in ein Tiefpass mit 110 % Resonanz – das Filter pfeift von selbst. Keytrack 100 % = der Pfeifton folgt der Taste, Hüllkurve 2 (Anstieg 4 s) fährt ihn vier Oktaven hinauf.',
{o1lvl:0,o2lvl:0,noise:.06,ftype:1,cutoff:130.81,res:1.1,drive:.1,bass:0,kt:1,fenv:0,fvel:0,aA:.01,aD:.1,aS:1,aR:.5,
mA:4,mD:1,mS:1,mR:.5,mCurve:.1,mode:1,poly:1,analog:0,level:LV_N71},[M('menv','cutoff',.4)],{rev:.4,dly:.25},{hall:{decay:4},echo:{mode:'mono',divL:'1/4',fb:.35}}),
A('sturzflug','Sturzflug','effekt','fx','Selbstschwingendes Filter abwärts',
'Wie die Pfeif-Rampe, aber Hüllkurve 2 springt beim Anschlag hoch und fällt in 2 s zurück: der Pfeifton stürzt vier Oktaven hinab.',
{o1lvl:0,o2lvl:0,noise:.06,ftype:1,cutoff:130.81,res:1.1,drive:.1,bass:0,kt:1,fenv:0,fvel:0,aA:.01,aD:.1,aS:1,aR:.5,
mA:.001,mD:2,mS:0,mR:.5,mCurve:.5,mode:1,poly:1,analog:0,level:LV_N72},[M('menv','cutoff',.4)],{rev:.4},{hall:{decay:4}}),
A('aufsteiger','Aufsteiger','effekt','fx','Riser',
'80 % Rauschen + Säge mit 5 Stimmen durch ein Tiefpass bei 150 Hz. Hüllkurve 2 (4 s) öffnet den Filter um 60 Halbtöne und hebt die Tonhöhe um eine Oktave; die Lautstärke schwillt in 2,5 s an. Halten bis zum Drop.',
{o1w:0,o1uni:5,uniDet:.5,o1lvl:.5,noise:.8,ftype:0,cutoff:150,res:.45,drive:.2,kt:0,fenv:0,aA:2.5,aD:1,aS:1,aR:.3,aCurve:.2,
mA:4,mD:1,mS:1,mR:.3,mCurve:.15,mode:1,poly:1,analog:.1,level:LV_N73},[M('menv','cutoff',.5),M('menv','pitch',.5)],{rev:.4},{hall:{decay:5}}),
A('absteiger','Absteiger','effekt','fx','Downlifter',
'Reines Rauschen durch ein Tiefpass; Hüllkurve 2 öffnet beim Anschlag weit und schließt in 2 s – das Rauschen sinkt ab und verklingt in 2,5 s.',
{fenv:0,o2fine:0,o1lvl:0,noise:1,ftype:0,cutoff:300,res:.3,kt:0,mA:.001,mD:2,mS:0,aA:.005,aD:2.5,aS:0,aR:.5,mode:1,poly:1,level:LV_N74},
[M('menv','cutoff',.5)],{rev:.4},{hall:{decay:5}}),
A('wellen-sweep','Wellen-Sweep-Fläche','effekt','pad','Filter-Sweep-Fläche',
'Säge mit 5 Stimmen + zweite Säge 9 ct höher durch ein Tiefpass 600 Hz mit 55 % Resonanz. LFO 2 (Dreieck, 8 s, Neustart je Note) fährt den Filter ±30 Halbtöne: die Fläche rollt wie eine Welle.',
{o1w:0,o1uni:5,uniDet:.35,o2w:0,o2lvl:.6,o2fine:9,ftype:0,cutoff:600,res:.55,drive:.2,kt:.3,fenv:0,aA:.3,aD:1,aS:1,aR:1,
l2shape:1,l2rate:.125,l2retrig:1,poly:6,analog:.15,level:LV_N75},[M('lfo2','cutoff',.25)],{rev:.4},{hall:{decay:4}}),
A('kassetten-laden','Kassetten-Laden','effekt','fx','Heimcomputer-Ladegeräusch',
'Rechteck, dessen Tonhöhe LFO 1 (Rechteck, 30 Hz) um ±19 Halbtöne springen lässt, dazu 20 % Rauschen durch ein Hochpass bei 600 Hz – das Piepsen eines ladenden Bandes.',
{fenv:0,o2fine:0,o1w:1,o1pw:.5,noise:.2,ftype:5,cutoff:600,res:.1,l1shape:3,l1rate:30,aA:.001,aD:.25,aS:0,aR:.05,mode:1,poly:1,level:LV_N76},
[M('lfo1','pitch',.7917)],{}),
];




const OP=(coarse,ol,r,l,x)=>Object.assign({on:1,fixed:0,coarse,fine:0,det:0,ol,r,l,vs:0,rs:0},x||{});
const OFF=()=>OP(1,0,[99,99,99,99],[0,0,0,0]);

const KSL=ld=>({bp:19,ld,rd:0,lc:3,rc:0});
const GN_POP=-6.2,GN_SOLID=-2.6,GN_STAPEL=-8.7,GN_N63=-7,GN_N64=-7,GN_N65=-9,GN_N66=-10.7,GN_N67=-15.2,GN_N68=-9.8;
const F=(id,name,cat,demo,ref,tip,fm,common,fx)=>({id:'f-'+id,name,cat,engine:'fm6',ev:1,demo,ref,tip,
p:Object.assign({trans:0},fm),common:Object.assign({gain:0,glide:0,mode:0,poly:8,lfo:{wave:'sine',rate:5.5,delay:0,pitch:0,amp:0}},common||{}),fx:FX(fx)});
const FM6=[
F('dx-tines','DX-Tines E-Piano','fm','keys','FM-E-Piano der 80er (DX7-Ballade)',
'Drei Paare (Algorithmus 5): Paar 1 = Körper, Paar 2 = Zinke (Modulator 14:1, kurz, sehr anschlagdynamisch), Paar 3 = leicht verstimmte Kopie für Schwebung. Leise spielen = weich, fest = „Bark“.',
{alg:5,fb:5,ops:[
OP(1,99,[96,26,24,55],[99,78,0,0],{det:2,vs:2,rs:3}),
OP(1,80,[95,34,26,70],[99,70,0,0],{vs:6,rs:3}),
OP(1,92,[96,60,30,55],[99,50,0,0],{vs:3,rs:3}),
OP(14,60,[95,55,35,78],[99,50,0,0],{vs:7,rs:3,ks:{bp:50,ld:0,rd:30,lc:0,rc:0}}),
OP(1,90,[96,27,24,55],[99,76,0,0],{det:-4,vs:2,rs:3}),
OP(1,76,[95,30,24,70],[99,70,0,0],{det:5,vs:6,rs:3})]},
{gain:-13,lfo:{wave:'sine',rate:5,delay:.8,pitch:0,amp:.12}},{chorus:{mode:'I',mix:.6},rev:.3}),
F('glas-ep','Glas-EP','fm','keys','Balladen-EP mit mehr Glas',
'Wie das E-Piano, aber die Zinke heller und länger, der Körper weicher: für ruhige Akkorde. Chorus macht die Schwebung breiter.',
{alg:5,fb:4,ops:[
OP(1,99,[96,28,25,60],[99,78,0,0],{det:3,vs:2,rs:3}),
OP(14,66,[95,55,40,78],[99,70,0,0],{vs:7,rs:3}),
OP(1,99,[95,22,20,50],[99,95,0,0],{vs:2,rs:3}),
OP(1,84,[95,32,22,50],[99,90,0,0],{vs:6,rs:3}),
OP(2,92,[95,25,20,50],[99,90,0,0],{det:-6,vs:3,rs:3}),
OP(1,72,[95,40,25,50],[99,85,0,0],{det:6,vs:6,rs:3})]},
{gain:-15.7},{chorus:{mode:'II',mix:.7},rev:.3}),
F('pop-bass-dx','Pop-Bass DX','fm','bass','FM-Bass der 80er (Lately, Take On Me)',
'Holzig und knackig: drei Paare, jeder Modulator fällt nach dem Anschlag schnell auf 72 und hält dort – der Biss ist im Anschlag, der Körper bleibt (auch am Handy). Anschlag öffnet die Modulatoren (Velocity 5–6), Tastaturskalierung links hält die tiefen Töne hell.',


{alg:5,fb:5,trans:0,ops:[
OP(1,99,[99,45,30,70],[99,85,0,0],{vs:2,rs:2}),
OP(1,95,[99,72,40,70],[99,80,72,0],{vs:5,rs:3,ks:KSL(50)}),
OP(2,86,[99,60,30,70],[99,70,0,0],{det:2,vs:2,rs:2}),
OP(6,86,[99,72,50,70],[99,80,72,0],{vs:6,rs:3,ks:KSL(50)}),
OP(1,80,[99,50,30,70],[99,80,0,0],{det:-2,rs:2}),
OP(2,84,[99,72,35,70],[99,80,72,0],{vs:3,rs:2,ks:KSL(50)})]},
{gain:GN_POP,mode:1,poly:1},{rev:.05}),
F('solid-bass','Solid-Bass','fm','bass','Slap-artiger FM-Bass',
'Paar 1 = Sub (0,5 : 0,5) unter dem Körper, Paar 2 = Körper mit „Twang“ (1:1-Modulator fällt schnell auf 72 und hält), Paar 3 = Glanz (3:1 mit Feedback). Drei Bausteine, drei Aufgaben; Tastaturskalierung links hält E1 am Handy hörbar.',



{alg:5,fb:6,ops:[
OP(0,70,[99,40,30,72],[99,88,0,0],{vs:1,rs:2}),
OP(0,80,[99,72,40,72],[99,80,72,0],{vs:2,ks:KSL(70)}),
OP(1,99,[99,52,30,72],[99,70,0,0],{vs:2,rs:3}),
OP(1,95,[99,72,45,72],[99,80,72,0],{vs:5,rs:3,ks:KSL(70)}),
OP(1,80,[99,70,40,72],[99,40,0,0],{det:3,vs:3,rs:3}),
OP(3,72,[99,72,60,72],[99,80,72,0],{vs:6,rs:4,ks:KSL(70)})]},
{gain:GN_SOLID,mode:1,poly:1},{rev:.04}),
F('roehrenglocke','Röhrenglocke','glocke','bell','FM-Röhrenglocke',
'Glocke = unharmonisches Verhältnis: Modulator 3,5 : 1. Zwei Paare minimal gegeneinander verstimmt = Schwebung wie bei echtem Metall. Lange Abklingzeit, kein Sustain.',
{alg:5,fb:4,ops:[
OP(1,96,[95,33,70,30],[99,0,0,0],{det:2,rs:2}),
OP(3,76,[98,30,70,30],[99,0,0,0],{fine:17,det:3,vs:3,rs:2}),
OP(1,96,[95,33,70,30],[99,0,0,0],{det:-4,rs:2}),
OP(3,73,[98,30,70,30],[99,0,0,0],{fine:17,det:-2,vs:3,rs:2}),
OP(2,70,[95,60,70,40],[99,0,0,0],{vs:2,rs:2}),
OP(5,60,[98,70,0,40],[99,0,0,0],{vs:4,rs:2})]},
{gain:-10.2},{rev:.25}),
F('kristallglocke','Kristallglocke','glocke','bell','Glas-Glocke / Celesta-artig',
'Paar 2 ist ein hoher „Ping“ (Ausgang 4:1, Modulator 7,07:1, schnell weg), darunter klingt ein weicher 1:3,5-Glockenton lang aus.',
{alg:5,fb:3,ops:[
OP(1,97,[96,36,30,40],[99,40,0,0],{vs:2,rs:2}),
OP(3,70,[96,45,30,40],[99,30,0,0],{fine:17,vs:4,rs:2}),
OP(4,82,[99,62,40,50],[99,0,0,0],{vs:4,rs:3}),
OP(7,60,[99,70,40,50],[99,0,0,0],{fine:7,vs:5,rs:3}),
OP(1,80,[80,40,30,40],[99,70,0,0],{det:5,vs:1,rs:2}),
OP(1,55,[80,40,30,40],[99,60,0,0],{vs:1})]},
{gain:-5.8},{rev:.45,dly:.2}),
F('marimba-holz','Marimba-Holz','glocke','arp','FM-Marimba',
'Holz = harmonisch mit kurzem Anschlag: Modulator 3:1 nur ~0,15 s, der Ausgang klingt in ~1,5 s aus. Ein zweiter Ausgang auf 4:1 gibt den hölzernen Oberton. Wenig Hall, damit der Ton trocken bleibt.',
{alg:5,fb:0,ops:[
OP(1,99,[96,34,40,60],[99,0,0,0],{vs:2,rs:3}),
OP(3,82,[99,60,40,60],[99,0,0,0],{vs:4,rs:3}),
OP(4,84,[99,56,40,60],[99,0,0,0],{vs:3,rs:3,ks:{bp:54,ld:0,rd:40,lc:0,rc:0}}),
OP(1,50,[99,80,40,60],[99,0,0,0],{vs:2}),
OFF(),OFF()]},
{gain:-10.6},{rev:.1}),
F('kalimba','Kalimba','glocke','arp','FM-Kalimba / Daumenklavier',
'Metallischer Anschlag (Modulator 8:1, nach ~0,1 s verklungen) über einem runden Ton, der gut 1 s ausklingt. Ideal für Arpeggios mit Echo.',
{alg:5,fb:2,ops:[
OP(1,99,[96,36,35,55],[99,0,0,0],{vs:2,rs:2}),
OP(8,72,[99,62,40,55],[99,0,0,0],{vs:5,rs:3}),
OP(3,70,[99,70,40,55],[99,0,0,0],{vs:3,rs:3}),
OP(1,40,[99,70,40,55],[99,0,0,0]),
OP(1,80,[96,40,35,55],[99,0,0,0],{det:-3,vs:2,rs:2}),
OP(5,52,[99,85,40,55],[99,0,0,0],{vs:4})]},
{gain:-11.6},{rev:.2,dly:.25}),
F('fm-pluck','FM-Pluck','fm','arp','Kurzer glasiger FM-Pluck',
'Algorithmus 7 (zwei Modulatoren auf einen Ausgang): heller, kurzer Anschlag für Arps und Sequenzen.',
{alg:7,fb:2,ops:[
OP(1,99,[99,46,33,62],[99,72,0,0],{vs:2,rs:2}),
OP(4,78,[99,64,45,70],[99,40,0,0],{vs:6,rs:3}),
OP(2,88,[99,52,38,62],[99,62,0,0],{det:4,vs:2,rs:2}),
OP(1,74,[99,62,45,70],[99,35,0,0],{vs:5,rs:3}),
OP(7,60,[99,80,60,70],[99,0,0,0],{vs:7,rs:4}),
OP(1,50,[99,70,50,70],[99,30,0,0],{rs:3})]},
{gain:-10},{rev:.25,dly:.3}),
F('glocken-flaeche','Glocken-Fläche','glocke','pad','Glocke über weicher FM-Fläche',
'Oben ein Glockenanschlag (1:3,5), darunter zwei langsam einschwingende, verstimmte Paare = Fläche. Zwei Klänge in einem Preset.',
{alg:5,fb:3,ops:[
OP(1,92,[95,30,25,40],[99,60,0,0],{vs:3,rs:2}),
OP(3,76,[95,35,25,40],[99,40,0,0],{fine:17,vs:4,rs:2}),
OP(1,90,[42,30,25,38],[99,90,85,0],{det:-4}),
OP(1,66,[40,25,20,38],[90,80,72,0]),
OP(2,82,[40,30,25,36],[99,90,85,0],{det:5}),
OP(1,62,[38,25,20,36],[90,80,70,0])]},
{gain:-7,lfo:{wave:'tri',rate:4.5,delay:1.5,pitch:.06,amp:0}},{chorus:{mode:'ENS',mix:.5},rev:.55,dly:.15}),
F('fm-orgel','FM-Orgel','fm','keys','Zugriegel-Orgel mit Perkussion',
'Algorithmus 32 = sechs Ausgänge nebeneinander, wie Zugriegel: 16′ 8′ 4′ 2⅔′ 2′ + ein 8′ mit Feedback (rauer). Op 4 (2⅔′) klingt schnell aus = Perkussion.',
{alg:32,fb:4,ops:[
OP(0,84,[99,99,99,85],[99,99,99,0]),
OP(1,99,[99,99,99,85],[99,99,99,0]),
OP(2,88,[99,99,99,85],[99,99,99,0]),
OP(3,86,[99,62,99,85],[99,0,0,0],{vs:3}),
OP(4,76,[99,99,99,85],[99,99,99,0]),
OP(1,70,[99,99,99,85],[99,99,99,0],{det:2})]},
{gain:-15.7,lfo:{wave:'sine',rate:6.5,delay:0,pitch:.03,amp:.1}},{chorus:{mode:'I+II',mix:.5},rev:.25}),
F('dx-brass','DX-Brass','fm','chord','FM-Blech der 80er',
'Algorithmus 22: ein Modulator mit Feedback (sägezahnartig) speist drei Ausgänge. Der Modulator schwillt langsamer an als die Lautstärke = Blech wird erst laut, dann hell.',
{alg:22,fb:6,ops:[
OP(1,96,[60,50,60,60],[99,92,90,0],{det:2,vs:1}),
OP(1,80,[41,36,55,60],[90,82,80,0],{vs:3}),
OP(1,95,[60,50,60,60],[99,92,90,0],{det:-3,vs:1}),
OP(1,92,[60,50,60,60],[99,92,90,0],{det:5,vs:1}),
OP(0,80,[60,50,60,60],[99,92,90,0],{vs:1}),
OP(1,78,[38,36,55,60],[92,84,82,0],{vs:3})]},
{gain:-14.2,lfo:{wave:'sine',rate:5.2,delay:.9,pitch:.05,amp:0}},{rev:.3}),



F('stapel-bass','Stapel-Bass FM','fm','bass','FM-Bass aus zwei 1:1-Paaren',
'Algorithmus 1, zwei 1:1-Paare übereinander: die Modulatoren schnappen nach dem Anschlag auf 82/78 bzw. 76/70 und halten – der Biss kommt aus dem Fall, der Körper bleibt. Tastaturskalierung links hebt die Modulatoren unter C2 an, damit auch E1 am Handy klingt.',
{alg:1,fb:0,ops:[
OP(1,99,[99,45,30,62],[99,92,86,0],{rs:2}),
OP(1,94,[99,70,30,62],[99,82,78,0],{vs:3,rs:2,ks:KSL(35)}),
OP(1,86,[99,45,30,62],[99,92,86,0],{det:3,rs:2}),
OP(1,78,[99,70,30,62],[99,76,70,0],{det:-3,vs:3,rs:2,ks:KSL(35)}),
OFF(),OFF()]},
{gain:GN_STAPEL,mode:1,poly:1},{rev:.05}),
F('abgrund-bass','Abgrund-Bass FM','fm','bass','Tiefer FM-Bass aus drei Paaren',
'Drei Paare (Algorithmus 5): Sub ×1, Körper ×1 mit schnappendem Modulator (R2 75, hält bei 82), Klick ×2 ← ×5 mit Feedback 6. Anschlag öffnet die Modulatoren; Tastaturskalierung links hält die tiefen Töne hell genug fürs Handy.',
{alg:5,fb:6,ops:[
OP(1,85,[99,45,30,62],[99,92,86,0],{rs:2}),
OP(1,60,[99,45,30,62],[99,90,85,0],{vs:6,rs:2,ks:KSL(35)}),
OP(1,99,[99,45,30,62],[99,92,86,0],{rs:2}),
OP(1,92,[99,75,30,62],[99,85,82,0],{vs:6,rs:2,ks:KSL(35)}),
OP(2,82,[99,85,50,62],[99,0,0,0],{rs:2}),
OP(5,80,[99,85,30,62],[99,85,80,0],{vs:6,rs:2,ks:KSL(35)})]},
{gain:GN_N63,mode:1,poly:1},{rev:.05}),
F('knurr-bass','Knurr-Bass FM','fm','bass','FM-Bass mit Feedback-Säge',
'Algorithmus 2: Feedback 6 auf dem 1:1-Modulator macht eine Säge – der Bass knurrt. Das zweite Paar (×1 ← ×2) gibt einen kurzen Glanz obendrauf.',
{alg:2,fb:6,ops:[
OP(1,99,[99,45,30,62],[99,92,86,0],{rs:2}),
OP(1,90,[99,65,30,62],[99,80,76,0],{vs:3,rs:2}),
OP(1,88,[99,60,40,62],[99,70,0,0],{rs:2}),
OP(2,70,[99,60,30,62],[99,80,70,0],{vs:3,rs:2}),
OFF(),OFF()]},
{gain:GN_N64,mode:1,poly:1},{rev:.05}),
F('kristall-lead','Kristall-Lead FM','fm','lead','Gläserner FM-Lead',
'Algorithmus 1: ×1 ← ×2 als hohler Kern, dazu eine leicht verstimmte Kette ×1 ← ×1 ← ×3 mit Feedback 4 für Glanz. Vibrato setzt nach 0,5 s ein, Legato-Glide 30 ms.',
{alg:1,fb:4,ops:[
OP(1,99,[80,40,30,55],[99,92,88,0]),
OP(2,72,[80,40,30,55],[99,90,85,0],{vs:3}),
OP(1,92,[80,40,30,55],[99,92,88,0],{det:3}),
OP(1,75,[80,40,30,55],[99,90,85,0],{vs:2}),
OP(3,60,[80,40,30,55],[99,88,82,0]),
OP(1,60,[80,40,30,55],[99,88,82,0])]},
{gain:GN_N65,glide:.03,mode:2,poly:1,lfo:{wave:'sine',rate:5.5,delay:.5,pitch:.12,amp:0}},{rev:.25,dly:.2}),
F('funk-stich','Funk-Stich FM','fm','keys','Funkiger FM-Stich',
'Drei Paare: ×1 ← ×3 (schneller Biss), ×2 ← ×5 (Klick, kurz), ×1 ← ×1. Die Ausgänge klingen aus wie gezupft – für kurze, funkige Akkorde.',
{alg:5,fb:6,ops:[
OP(1,99,[99,55,30,60],[99,85,0,0]),
OP(3,80,[99,70,40,60],[99,75,0,0],{vs:4}),
OP(2,90,[99,55,30,60],[99,85,0,0]),
OP(5,65,[99,85,50,60],[99,0,0,0],{vs:4}),
OP(1,85,[99,55,30,60],[99,85,0,0]),
OP(1,60,[99,60,40,60],[99,80,0,0])]},
{gain:GN_N66},{rev:.15}),
F('atem-orgelflaeche','Atem-Orgelfläche FM','fm','pad','Additive Orgelfläche',
'Algorithmus 32 = sechs Sinus-Ausgänge auf ×1 … ×6 wie Zugriegel, langsamer Anstieg (R1 45) = die Fläche atmet ein. Chorus ENS und Hall machen sie breit.',
{alg:32,fb:2,ops:[
OP(1,99,[45,30,30,50],[99,95,95,0]),
OP(2,88,[45,30,30,50],[99,95,95,0]),
OP(3,82,[45,30,30,50],[99,95,95,0]),
OP(4,76,[45,30,30,50],[99,95,95,0]),
OP(5,70,[45,30,30,50],[99,95,95,0]),
OP(6,64,[45,30,30,50],[99,95,95,0])]},
{gain:GN_N67},{chorus:{mode:'ENS',mix:1},rev:.4}),
F('fm-fluegel','FM-Flügel','fm','keys','FM-Klavier (Annäherung)',
'Prinzip: Teiltongruppen getrennt bauen, wie Manny Fernandez’ FM-X-Klavier (SE); hier mit 6 Operatoren: Körper ×1 ← ×1, Obertöne ×1 (verstimmt) ← ×7 kurz, Hammer fest 1,8 kHz ← ×1,41 (15 ms). Rate-Skalierung 4: hohe Töne klingen kürzer.',
{alg:5,fb:0,ops:[
OP(1,99,[96,30,25,55],[99,80,0,0],{vs:3,rs:4}),
OP(1,62,[96,30,25,55],[99,75,0,0],{vs:5,rs:4}),
OP(1,85,[96,55,35,60],[99,60,0,0],{det:4,vs:3,rs:4}),
OP(7,55,[99,70,40,60],[99,0,0,0],{vs:5,rs:4}),
OP(3,70,[99,85,60,60],[99,0,0,0],{fixed:1,fine:26,vs:5,rs:4}),
OP(1,85,[99,90,60,60],[99,0,0,0],{fine:41,vs:5,rs:4})]},
{gain:GN_N68},{rev:.25}),
];



const tom=(frq,x)=>Object.assign({tLvl:1,wav:'sine',frq,pAmt:3,pDec:.15,tDec:.45,nLvl:.12,nCol:1,nTyp:'lowpass',nFrq:1200,nQ:.7,nDec:.09},x);
const hat=(dec,x)=>Object.assign({mLvl:1.1,mTun:1,mHi:1,mLo:0,mQ:1.5,mHp:7000,mDec:dec,dyn:.6},x);
const NEW_KITS={

'Disko 85':{
kick:{tLvl:1,frq:56,pAmt:18,pDec:.04,tHld:.01,tDec:.38,tCrv:.2,cLvl:.45,cTyp:3,cTon:.45,drv:.25,dyn:.35},
snare:{tLvl:.9,wav:'triangle',frq:185,pAmt:5,pDec:.025,o2:.5,o2r:1.6,tDec:.15,tSpk:.35,nLvl:1.1,nCol:1,nTyp:'bandpass',nFrq:4200,nQ:.55,nHp:1100,nDec:.22,nCrv:.25,sRoom:.25,drv:.15},
rim:{tLvl:1,wav:'triangle',frq:440,o2:.8,o2r:3.9,tDec:.028,drv:.4,lvl:.55,sRoom:.2},
clap:{nLvl:1.2,nTyp:'bandpass',nFrq:1350,nQ:1.1,nHp:700,nBur:4,nGap:.010,nDec:.3,sRoom:.3},
hatC:hat(.03,{mLvl:.55,mTun:1.35,mHp:8000,nLvl:.55,nTyp:'highpass',nFrq:8500,nDec:.03,pan:.2}),
hatO:hat(.26,{mLvl:.55,mTun:1.35,mHp:8000,nLvl:.55,nTyp:'highpass',nFrq:8500,nDec:.24,pan:.2}),
tomL:tom(100,{pAmt:6,pDec:.2,tDec:.45,nLvl:.2,nFrq:2500,nDec:.07,sRoom:.25,pan:-.3}),
tomM:tom(135,{pAmt:6,pDec:.2,tDec:.42,nLvl:.2,nFrq:2800,nDec:.07,sRoom:.25}),
tomH:tom(180,{pAmt:6,pDec:.2,tDec:.38,nLvl:.2,nFrq:3100,nDec:.07,sRoom:.25,pan:.3}),
cym:{mLvl:.9,mLo:.7,mTun:1.5,mHp:5500,mDec:1.8,nLvl:.3,nTyp:'highpass',nFrq:7500,nDec:1.4,sRoom:.15},
perc:{model:'cb',tLvl:1,wav:'square',frq:560,o2:1,o2w:'square',o2r:1.48,tDec:.25,tSpk:.5,tfTyp:'bandpass',tfFrq:2600,tfQ:1.5,lvl:.5,pan:-.2},
shaker:{model:'sh',nLvl:1,nTyp:'bandpass',nFrq:9000,nQ:1.2,nAtk:.004,nDec:.09,nCrv:.2,mLvl:.35,mTun:1.6,mHp:9000,mDec:.08,dyn:.7,lvl:.5,pan:-.3},
},

'Resonanz-Perc':{
kick:{tLvl:1,frq:46,pAmt:26,pDec:.07,tDec:.7,o2r:1,fmI:1.4,fmDec:.02,cLvl:.3,cTyp:1,drv:.35,dyn:.4},
snare:{tLvl:.9,frq:230,pAmt:3,pDec:.03,tDec:.12,nLvl:1.7,nTyp:'bandpass',nFrq:2800,nQ:4,nEnv:1,nEnvDec:.06,nHp:600,nDec:.2,sRoom:.2},
rim:{model:'fm',tLvl:1,frq:1180,o2r:1.41,fmI:2.2,fmDec:.015,tDec:.05,lvl:.8,pan:.25},
clap:{nLvl:1.2,nTyp:'bandpass',nFrq:1600,nQ:2.2,nHp:900,nBur:3,nGap:.013,nDec:.35,sRoom:.35},
hatC:{model:'ch',tLvl:.6,frq:1420,o2r:2.69,fmI:8,fmDec:.06,tDec:.04,tfTyp:'highpass',tfFrq:7000,nLvl:.35,nTyp:'highpass',nFrq:9000,nDec:.035,dyn:.6},
hatO:{model:'oh',tLvl:.6,frq:1420,o2r:2.69,fmI:8,fmDec:.3,tDec:.32,tfTyp:'highpass',tfFrq:7000,nLvl:.35,nTyp:'highpass',nFrq:9000,nDec:.28,dyn:.6},
tomL:tom(82,{wav:'triangle',pAmt:16,pDec:.5,tDec:.9,nLvl:.15,nFrq:1800,nDec:.06,sRoom:.3,pan:-.4}),
tomM:tom(123,{wav:'triangle',pAmt:16,pDec:.45,tDec:.8,nLvl:.15,nFrq:2200,nDec:.06,sRoom:.3}),
tomH:tom(164,{wav:'triangle',pAmt:16,pDec:.4,tDec:.7,nLvl:.15,nFrq:2600,nDec:.06,sRoom:.3,pan:.4}),
cym:{model:'cy',tLvl:.5,frq:520,o2r:1.53,fmI:12,fmDec:1.8,tDec:2.4,tfTyp:'highpass',tfFrq:2800,mLvl:.45,mHp:5000,mDec:1.6,sRoom:.2},
perc:{model:'fm',tLvl:.8,frq:784,o2r:3.5,fmI:2.6,fmDec:.25,tDec:.9,sRoom:.3,pan:.3},
shaker:{model:'sh',nLvl:.9,nTyp:'bandpass',nFrq:6500,nQ:2,nAtk:.02,nDec:.07,nCrv:.4,dyn:.7,lvl:.5,pan:-.25},
},
};




const KIT_FIX={
'909':{clap:{nGap:.0095}},
'Rom Pop':{kick:{drv:.44},tomM:{lvl:.92},clap:{nGap:.0095}},
'Gated 84':{hatO:{lvl:.75},tomM:{lvl:.92}},
'FM Labor':{hatO:{lvl:.74}},
'Disko 85':{hatO:{lvl:.75},tomM:{lvl:.92}},
'Resonanz-Perc':{hatO:{lvl:.72},tomM:{lvl:.92},clap:{nGap:.0115}},
};
const KITS=[
{id:'f-kit-808',name:'808',cat:'drums',engine:'drum',ev:1,base:'808',tip:'Langer Kick-Ausklang (1,1 s), Kuhglocke aus zwei Rechtecken – das Original-Rezept.',p:null},
{id:'f-kit-909',name:'909',cat:'drums',engine:'drum',ev:1,base:'909',tip:'Kick mit großem Pitch-Sweep (30 Halbtöne in 50 ms) + Klick = der Schlag der 909.',p:null},
{id:'f-kit-rom-pop',name:'Rom Pop',cat:'drums',engine:'drum',ev:1,base:'Rom Pop',tip:'Jede Stimme hat Energie zwischen 100 Hz und 8 kHz – klingt auch auf dem Handy. Toms und Snare mit kurzem Gate-Hall.',p:null},
{id:'f-kit-gated-84',name:'Gated 84',cat:'drums',engine:'drum',ev:1,base:'Gated 84',tip:'Alles durch den Gate-Hall: dichter Raum, der nach 340 ms hart abreißt (Phil-Collins-Trick).',p:null},
{id:'f-kit-fm-labor',name:'FM Labor',cat:'drums',engine:'drum',ev:1,base:'FM Labor',tip:'Hats und Becken aus FM (krumme Verhältnisse 2,73 / 1,47) statt Rauschen – metallisch und eigen.',p:null},
{id:'f-kit-disko-85',name:'Disko 85',cat:'drums',engine:'drum',ev:1,base:null,p:NEW_KITS['Disko 85'],
tip:'Synth-Pop 1985: runder Kick mit „Knock“-Klick, fette Snare mit Raum, Tamburin-Shaker. Shaker auf 1/16 mit Anschlag-Akzenten = Groove.'},
{id:'f-kit-resonanz-perc',name:'Resonanz-Perc',cat:'drums',engine:'drum',ev:1,base:null,p:NEW_KITS['Resonanz-Perc'],
tip:'Wie ein klassischer Drum-Synth: Toms mit langen Pitch-Bends (16 Halbtöne), Snare aus resonantem Rauschfilter (Q 4), FM-Glöckchen. Toms auf Grundton, Quinte, Oktave stimmen (82 / 123 / 164 Hz ≈ E2 H2 E3).'},
];


const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const PREVIEW={
bass:rep(16,i=>[i*.5,i%4===3? .25:.4,[36,36,48,36,39,36,43,46][i%8],i%2? .65:.95]),
seq16:rep(32,i=>[i*.25,(i%8===6)? .35:.18,[36,48,39,51,36,43,46,48][i%8],[1,.55,.7,.55][i%4]]),
seq8:rep(16,i=>[i*.5,.3,i%2?48:36,i%2? .7:.95]),
lead:[[0,1.1,60,.8],[1,.6,62,.7],[1.5,1.1,63,.8],[2.5,.6,67,.9],[3,1.6,65,.8],[4.5,.6,63,.7],[5,1.1,62,.7],[6,2,60,.85]],
chord:[[0,3.5,48,.8],[0,3.5,55,.75],[0,3.5,60,.75],[0,3.5,63,.75],[0,3.5,67,.7],[4,3.5,44,.8],[4,3.5,51,.75],[4,3.5,60,.75],[4,3.5,63,.7]],
pad:[[0,7,48,.7],[0,7,55,.7],[0,7,60,.7],[0,7,63,.7],[0,7,67,.65]],
stab:[].concat(...rep(4,i=>[48,55,60,63].map(n=>[i+.5,.25,n,i%2? .7:.9]))),
arp:rep(32,i=>[i*.25,.2,[60,63,67,70,72,70,67,63][i%8],i%4? .65:.9]),
keys:[[0,1.8,48,.7],[0,1.8,55,.65],[0,1.8,58,.65],[0,1.8,63,.7],[2,1.8,46,.7],[2,1.8,53,.65],[2,1.8,57,.65],[2,1.8,62,.7],[4,3,44,.7],[4,3,51,.65],[4,3,55,.65],[4,3,60,.7]],
bell:[[0,1,72,.8],[1,1,79,.7],[2,1,84,.8],[3,2,76,.7]],
fx:[[0,8,48,.8]],
};
const PREVIEW_SEC={bass:5,seq16:5.5,seq8:5,lead:6,chord:8,pad:12,stab:5,arp:5.5,keys:7,bell:8,fx:6};


function materialize(preset){
if(preset.engine!=='analog')return JSON.parse(JSON.stringify(preset.p));
return Object.assign({},ANALOG_BASE,preset.p);
}
function toEngineMods(mods){
const out=[];
for(const m of mods||[]){const s=SRC_ID[m.src],d=DST_ID[m.dst];if(s&&d&&isFinite(m.amt))out.push({src:s,dst:d,amt:Math.max(-1,Math.min(1,+m.amt))});}
return out.slice(0,8);
}
const ALL=[].concat(ANALOG,FM6,KITS);
const byId=id=>ALL.find(p=>p.id===id)||null;
const SQ_FACTORY={version:1,PREVIEW,PREVIEW_SEC,ANALOG_BASE,ENUMS,SRC_ID,DST_ID,CATS,ANALOG,FM6,KITS,NEW_KITS,KIT_FIX,ALL,byId,materialize,toEngineMods};
G.SQ_FACTORY=SQ_FACTORY;
})(typeof window!=='undefined'?window:globalThis);
