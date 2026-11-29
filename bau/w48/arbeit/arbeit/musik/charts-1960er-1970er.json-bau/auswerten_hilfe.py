import re
def alle_vorlagen(w, namen):
    out = []
    for m in re.finditer(r'\{\{\s*(?:' + '|'.join(namen) + r')\s*[|\n]', w or '', re.I):
        i = m.start(); tiefe = 0; j = i
        while j < len(w):
            if w.startswith('{{', j): tiefe += 1; j += 2; continue
            if w.startswith('}}', j):
                tiefe -= 1; j += 2
                if tiefe == 0: out.append(w[i:j]); break
                continue
            j += 1
    return out
