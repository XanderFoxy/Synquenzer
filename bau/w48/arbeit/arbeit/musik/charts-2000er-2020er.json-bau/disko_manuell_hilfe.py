import re,sys
sys.path.insert(0,'.')
import wtparse as W
def tn(s): return W.norm(re.sub(r'\s*\((?:[^)]*(?:Remix|Mix|Edit|Version)[^)]*)\)','',s))
def art_ok(e,interp):
    toks=[x for x in W.norm(interp).split() if len(x)>=2 and x not in ('feat','the','und','and')]
    hay=W.norm(e['seite']+' '+e['anm'])
    return any(t in hay for t in toks)
def sec_rank(s):
    s=s.lower()
    if any(x in s for x in ('kompil','sampler','album','alben','ep','mixtape','soundtrack')) and 'single' not in s: return 3
    if 'single' in s or 'leadmusik' in s or 'gastmusik' in s: return 0
    return 1
