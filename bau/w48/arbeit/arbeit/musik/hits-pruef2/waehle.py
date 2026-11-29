import random, datetime, json
random.seed(20261129)
def zuf(a, b):
    a = datetime.date.fromisoformat(a); b = datetime.date.fromisoformat(b)
    return (a + datetime.timedelta(days=random.randrange((b - a).days + 1))).isoformat()
plan = [('1954-03-01','1959-12-31',4), ('1960-01-01','1969-12-31',5), ('1970-01-01','1979-12-31',5),
        ('1980-01-01','1989-12-31',5), ('1990-01-01','1999-12-31',5), ('2000-01-01','2009-12-31',4),
        ('2010-01-01','2019-12-31',4), ('2020-01-01','2026-11-27',3)]
d = []
for a, b, n in plan:
    d += sorted(zuf(a, b) for _ in range(n))
# gezielte Grenzfälle (Umstellungen, Jahreswechsel, Hinweis-Wochen)
d += ['1965-01-10', '1971-01-04', '2005-11-02', '2004-11-03', '1979-12-31']
json.dump(d, open('stichproben-daten.json', 'w'), indent=0)
print(len(d), d)
