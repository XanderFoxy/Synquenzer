# Hauptfaden-Teil von MK11 (wird von apply.py mit exec ausgefuehrt; rep/part/t kommen von dort)

# --- immer geladener Teil (normMk): neue Felder je Timbre, neutral ---
rep("l2:{w:[0,3,2],ks:[0,2,0],sync:[0,1,0],f:[0,127,64],note:[0,14,6]}};",
    "l2:{w:[0,3,2],ks:[0,2,0],sync:[0,1,0],f:[0,127,64],note:[0,14,6]},\n"
    "f2:{type:[0,4,0],cut:[0,127,64],res:[0,127,0],eg:[-63,63,0],vel:[-63,63,0],kbd:[-63,63,0],egs:[1,3,1]},fr:[0,3,0],fbal:[0,127,64],drv:{typ:[0,3,0],amt:[0,127,0]}};")
rep("for(const k in TR){const R=TR[k];o[k]=Array.isArray(R)?I(t[k],R[0],R[1],R[2]):flat(R,t[k]);}",
    "for(const k in TR){const R=TR[k];o[k]=Array.isArray(R)?I(t[k],R[0],R[1],R[2]):flat(R,t[k]);}\no.f2.egs=o.f2.egs>=2?3:1;")
rep("d:I(x.d,0,7,d)", "d:I(x.d,0,9,d)")
rep("const SEQK=30;", "const SEQK=36;")
rep("const P={s:[0,7,0],d:[0,7,0],i:[-63,63,0]};", "const P={s:[0,7,0],d:[0,9,0],i:[-63,63,0]};")

# --- Klang-Pruefung (K1): Klassen der neuen Pfade ---
rep("'mix.o1':'b','mix.o2':'b','mix.n':'b','f.type':'s','f.cut':'b','f.res':'b','f.eg':'b','f.vel':'n','f.kbd':'b',",
    "'mix.o1':'b','mix.o2':'b','mix.n':'b','f.type':'s','f.cut':'b','f.res':'b','f.eg':'b','f.vel':'n','f.kbd':'b',\n"
    "'f2.type':'s','f2.cut':'b','f2.res':'b','f2.eg':'b','f2.vel':'n','f2.kbd':'b','f2.egs':'s',fr:'s',fbal:'b','drv.typ':'s','drv.amt':'b',")
# EN3-05: "MS 2000" nur als die eine Konstante
rep("exc('mk.'+b+'.'+k,'Effekte der MS-2000-Spur", "exc('mk.'+b+'.'+k,'Effekte der '+MK_LABEL+'-Spur")

rep("const VERSION = '4.94.0';", "const VERSION = '4.95.0';")

if os.path.exists(os.path.join(H, 'apply_ui.py')):
    exec(open(os.path.join(H, 'apply_ui.py'), encoding='utf-8').read())
