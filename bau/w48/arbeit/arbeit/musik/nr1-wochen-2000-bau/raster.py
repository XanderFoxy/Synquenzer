# Wochenraster 2000-2026: Montage bis 31.10.2005, danach Freitage (Umstellung laut en-Liste: 31.10.2005 Mo -> 04.11.2005 Fr)
import datetime
D=datetime.date.fromisoformat; T=datetime.timedelta
ENDE=D('2026-11-27')
def raster():
    out=[]; d=D('2000-01-03')
    while d<=D('2005-10-31'): out.append(d); d+=T(7)
    d=D('2005-11-04')
    while d<=ENDE: out.append(d); d+=T(7)
    return out
