# Feinschliff Aufhebung: „hebe/hob … auf“ nur mit Versangabe dazwischen; „aufhebender Vers“, „die Aufhebung in 4:11“ zählen.
import sys
p = sys.argv[1]
t = open(p, encoding='utf-8').read()
if '# 1.3.1c-Netz' in t:
    print('schon gepatcht'); sys.exit(0)
alt = """NETZ_A = re.compile(r'\\baufgehoben\\b|abrogiert|\\bheb(?:t|e|en)\\b[^.;]{0,60}\\bauf(?=\\s*[.,;:)–—]|\\s*$)|'
                    r'\\bhob(?:en)?\\b[^.;]{0,60}\\bauf(?=\\s*[.,;:)–—]|\\s*$)|\\baufhob(?:en)?\\b|'
                    r'Aufhebung[^.;]{0,14}\\d+:\\d+[^.;]{0,24}\\bdurch\\b|nāsi[ḫch]|mansū[ḫch]', re.I)"""
neu = """NETZ_A = re.compile(r'\\baufgehoben\\b|abrogiert|'      # 1.3.1c-Netz
                    r'\\b(?:heb(?:t|e|en)|hob(?:en)?)\\b(?=[^.;]{0,60}\\d+:\\d+)[^.;]{0,90}\\bauf(?=\\s*[.,;:)–—]|\\s*$)|'
                    r'\\d+:\\d+[^.;]{0,6}\\b(?:hebt|hob)\\b[^.;]{0,60}\\bauf(?=\\s*[.,;:)–—]|\\s*$)|\\baufhob(?:en)?\\b|'
                    r'\\baufhebende[nrs]? Vers|\\bAufhebung (?:in|durch) (?:\\w+ )?\\d+:\\d+|'
                    r'Aufhebung[^.;]{0,14}\\d+:\\d+[^.;]{0,24}\\bdurch\\b|nāsi[ḫch]|mansū[ḫch]', re.I)"""
if t.count(alt) != 1: sys.exit('Stelle nicht gefunden')
t = t.replace(alt, neu)
open(p, 'w', encoding='utf-8').write(t); print('gepatcht')
