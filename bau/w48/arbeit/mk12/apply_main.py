# Hauptfaden-Teil von MK12/MK13 (wird von apply.py mit exec ausgefuehrt; rep/part/t kommen von dort)

# --- immer geladener Teil (normMk): neue Felder neutral, neue Bereiche
rep("o1:{w:[0,7,0],c1:[0,127,0],c2:[0,127,0]},o2:{w:[0,2,0]", "o1:{w:[0,8,0],c1:[0,127,0],c2:[0,127,0]},o2:{w:[0,2,0]")
rep("e2:{a:[0,127,0],d:[0,127,64],s:[0,127,127],r:[0,127,8],rst:[0,1,1]},\nl1:{w:[0,3,2]",
    "e2:{a:[0,127,0],d:[0,127,64],s:[0,127,127],r:[0,127,8],rst:[0,1,1]},\ne3:{a:[0,127,0],d:[0,127,64],s:[0,127,0],r:[0,127,0],rst:[0,1,1]},\nl1:{w:[0,3,2]")
rep("return{s:I(x.s,0,7,s),d:I(x.d,0,9,d),", "return{s:I(x.s,0,8,s),d:I(x.d,0,9,d),")
rep("const SEQK=36;", "const SEQK=40;")
rep("const P={s:[0,7,0],d:[0,9,0],i:[-63,63,0]};", "const P={s:[0,8,0],d:[0,9,0],i:[-63,63,0]};")
rep("else if(ks[0]==='usc')R=/^([0-9]|1[01])$/.test(ks[1]||'')?[-100,100,0]:null;",
    "else if(ks[0]==='usc')R=/^([0-9]|1[01])$/.test(ks[1]||'')?[-100,100,0]:null;\nelse if(ks[0]==='vmax'&&ks.length===1)R=[4,8,4];")

# --- Klang-Pruefung (K1): EG 3, neue Quellen/Ziele/Seq-Ziele, Formant
rep("for(const k of['e1','e2'])for(const x of['a','d','s','r','rst'])MKC[k+'.'+x]='n';",
    "for(const k of['e1','e2','e3'])for(const x of['a','d','s','r','rst'])MKC[k+'.'+x]='n';")
rep("const K1_PSRC=['EG 1','EG 2','LFO 1','LFO 2','Anschlag','Keytrack','Bend','Mod-Rad'];",
    "const K1_PSRC=['EG 1','EG 2','LFO 1','LFO 2','Anschlag','Keytrack','Bend','Mod-Rad','EG 3'];")
rep("const K1_PDST=['Tonhöhe','Osz 2 Tonhöhe','Osz 1 Steuer 1','Rauschen','Cutoff','Amp','Pan','LFO 2 Freq'];",
    "const K1_PDST=['Tonhöhe','Osz 2 Tonhöhe','Osz 1 Steuer 1','Rauschen','Cutoff','Amp','Pan','LFO 2 Freq','Cutoff 2','Verzerrer'];")
rep("'LFO 1 Freq','LFO 2 Freq','Patch 1 Intens.','Patch 2 Intens.','Patch 3 Intens.','Patch 4 Intens.'];",
    "'LFO 1 Freq','LFO 2 Freq','Patch 1 Intens.','Patch 2 Intens.','Patch 3 Intens.','Patch 4 Intens.',\n"
    "'Filter 2 Cutoff','Filter 2 Resonanz','Filter 2 HK-Int','Filter 2 Keytrack','Drive','F-Balance','HK 3 Attack','HK 3 Decay','HK 3 Sustain','HK 3 Release'];")
rep("const K1_O1C=['Form','Pulsbreite','Form','X-Mod','Form','','','Balance'];", "const K1_O1C=['Form','Pulsbreite','Form','X-Mod','Form','','','Balance','Vokal'];")

# --- Werks-Programme: Kodierung als Abweichung von INIT in Blatt-Reihenfolge; die neuen Felder gehoeren nicht dazu
rep("if(/^t\\.\\d\\.(f2|fr|fbal|drv)(\\.|$)/.test(p))continue;", "if(/^t\\.\\d\\.(f2|fr|fbal|drv|e3)(\\.|$)/.test(p))continue;")

# --- Arp: Stimmenzahl je Timbre mit 8 Stimmen (2+6, 4+4, 6+2)
rep("let na,nb;if(a===0||b===0){na=a===0?1:a===1?3:2;nb=b===0?1:b===1?3:2;}else{na=[1,2,3][m.tv|0];nb=4-na;}",
    "const V=m.vmax===8?8:4;let na,nb;if(a===0||b===0){na=a===0?1:a===1?V-1:V/2;nb=b===0?1:b===1?V-1:V/2;}else{na=(V===8?[2,4,6]:[1,2,3])[m.tv|0];nb=V-na;}")

rep("const VERSION = '4.95.0';", "const VERSION = '4.96.0';")

if os.path.exists(os.path.join(H, 'apply_ui.py')):
    exec(open(os.path.join(H, 'apply_ui.py'), encoding='utf-8').read())
