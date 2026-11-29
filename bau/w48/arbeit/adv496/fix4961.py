#!/usr/bin/env python3
# Synquenzer 4.96.0 -> 4.96.1 (adversariale Prüfung): Song-Loop-Rücksprung bei Gesang mit Vorlauf-Fähnchen, Start mitten im Vorlauf.
# Aufruf: python3 fix4961.py <eingang index.html 4.96.0> <ausgang index.html>
import sys, hashlib
src, dst = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf-8').read()
assert hashlib.md5(s.encode('utf-8')).hexdigest() == '8ff1ac8bf60e94cc50feb442e8a2dd68', 'Eingang ist nicht 4.96.0'

def rep(old, new):
    global s
    n = s.count(old)
    assert n == 1, (n, old[:90])
    s = s.replace(old, new)

rep("const VERSION = '4.96.0';", "const VERSION = '4.96.1';")

# 1) vl2Continues: eine Runde am/hinter dem Loop-Ende kommt im Song-Loop nie (der Song springt vorher zurück)
rep("const sb=songBeatOf(C);if(sb==null)return false;\n",
    "const sb=songBeatOf(C);if(sb==null)return false;\n"
    "{const LE=typeof vrnLoopEnd==='function'?vrnLoopEnd():null;if(LE!=null&&sb>=LE-1e-6)return false;}\n")

# 2) g3SongTick: am Rücksprung Nachklang der letzten Runde und Vorlauf der ersten Runde (vorab)
rep("if(tr.stimme&&E===barBeat(song.bars)&&!(lp.on&&lp.b>=song.bars)){",
    "if(tr.stimme&&typeof vrnLoopEnd==='function'){const LE=vrnLoopEnd();if(LE!=null&&Math.abs(E-LE)<1e-6)vrnWrap(t,tr,song,lane,LE+off,b0,b1,off,ahead);}\n"
    "if(tr.stimme&&E===barBeat(song.bars)&&!(lp.on&&lp.b>=song.bars)){")

# 3) vrnSched: Start mitten im Vorlauf (Song ab Takt 3 o. Ä.) beginnt an der 1 wie die erste Runde
rep("function vrnSched(i,a,buf,from,to,cs,L,V,ownId){\nconst slot=R.slot[i],",
    "function vrnSched(i,a,buf,from,to,cs,L,V,ownId){\nconst g0=G3.run&&G3.run.id===R.runId?G3.run.b0:-Infinity,slot=R.slot[i],")
rep("if(!vl2Continues(i,C,slot,ownId))continue;\ntkPlace(i,buf,aR,A,B,key,false);",
    "if(!vl2Continues(i,C,slot,ownId))continue;\n"
    "/* 4.96.1: lag der Vorlauf vor dem Start der Wiedergabe (z. B. Song ab Takt 3), beginnt die Runde an der 1 – nicht mit einem Stück Vorlauf kurz davor */\n"
    "if(A<g0-1e-6){if(C<to-1e-9)tkPlace(i,buf,aB,C,B,key,false);continue;}\n"
    "tkPlace(i,buf,aR,A,B,key,false);")

# 4) neue Hilfen im VRN-Paket
rep("/* VRN-END */",
    "/* 4.96.1: Song-Loop – Loop-Ende in Song-Schlägen, wenn der Song dort zurückspringt (dieselbe Regel wie songTickInner), sonst null */\n"
    "function vrnLoopEnd(){\n"
    "const SP=R.songPlay,song=S.song;if(!SP||!song||!(song.bars>0))return null;\n"
    "const sr=R.songRec,lp=(R.loopX&&!sr?R.loopX:null)||song.loop;\n"
    "if(!lp||!lp.on||!(lp.b>lp.a)||(sr&&sr.over&&sr.mode==='insert'))return null;\n"
    "const E=barBeat(lp.b);return R.schedBeat-SP.off>E+1e-6?null:E;\n"
    "}\n"
    "/* 4.96.1: Rücksprung des Song-Loops (eb in Transport-Schlägen): ein Gesang-Clip mit Vorlauf-Fähnchen klingt wie in jeder Runde –\n"
    "   die letzte Runde klingt bis zum Ende-Fähnchen aus, die erste Runde nach dem Rücksprung beginnt schon davor am Vorlauf-Fähnchen.\n"
    "   Der Rücksprung steht im Takt-Raster erst kurz davor fest, darum wird der Vorlauf hier vorab angelegt (Schlüssel = die Runde). */\n"
    "function vrnWrap(t,tr,song,lane,eb,b0,b1,off,ahead){\n"
    "if(eb<b0-1e-9||eb-ahead>=b1)return;\n"
    "const lp=(R.loopX&&!R.songRec?R.loopX:null)||song.loop,cl=o=>o.slot>=0?(o.own&&song.own&&song.own[o.own])||tr.clips[o.slot]:null,vr=c=>!!(c&&c.audio&&vrnSpec(c,c.audio,null));\n"
    "if(eb<b1+.25){const pv=laneOriginAt(lane,lp.b-1);if(vr(cl(pv)))g3Exit(t,song,pv,lp.b,eb,off);}\n"
    "const o=laneOriginAt(lane,lp.a),c=cl(o);if(!vr(c)||!laneClipOk(song,t,o))return;\n"
    "const L=clipB(c),ph=((barBeat(lp.a)-o.cs)%L+L)%L;if(ph>1e-6&&L-ph>1e-6)return;\n"
    "g3Entry(t,o.slot,eb,o.own||null,b0,b1,true);\n"
    "}\n"
    "/* VRN-END */")

out = s.encode('utf-8')
open(dst, 'wb').write(out)
print('ok', len(out), hashlib.md5(out).hexdigest())
