# parole con i tempi del SORGENTE, una frase per riga: wsrc.py words.json DA A
import json,sys
w=json.load(open(sys.argv[1])); a,b=float(sys.argv[2]),float(sys.argv[3]); line=[]
for x in w:
    s,e,t=x["startMs"]/1000,x["endMs"]/1000,x["text"].strip()
    if s<a or s>b: continue
    line.append(f"{s:.2f} {t}")
    if t.endswith((".","?","!")): print(" | ".join(line),f"→{e:.2f}"); line=[]
if line: print(" | ".join(line))
