# uso (da video-engine/): cutpts.py 36 a b [a b ...]  → per ogni tratto [a,b] del sorgente: parole ai bordi (tempi allineati), energia a passi di 20 ms, stacchi vicini
import json, sys, wave, numpy as np
N=sys.argv[1]; Y=f"ytcn{N}"
w=wave.open(f"work/{Y}/src16k.wav"); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
W=json.load(open(f"src/cn/words{N}.json")); sh=json.load(open(f"work/{Y}_shots.json")); B=[s["from"] for s in sh]
def db(t0,t1):
    out=[]
    t=t0
    while t<t1:
        i=int(t*16000); r=np.sqrt(np.mean(x[i:i+320]**2)+1e-10); out.append(f"{t:.2f}:{20*np.log10(r):.0f}"); t+=0.02
    return ' '.join(out)
a=[float(v) for v in sys.argv[2:]]
for s,e in zip(a[::2],a[1::2]):
    ws=[q for q in W if q["startMs"]/1000>=s-1.2 and q["endMs"]/1000<=s+1.0]; we=[q for q in W if q["startMs"]/1000>=e-1.0 and q["endMs"]/1000<=e+1.4]
    print(f"=== {s}-{e}")
    print(" inizio:", ' '.join(f"{q['text'].strip()}[{q['startMs']/1000:.2f}-{q['endMs']/1000:.2f}]" for q in ws))
    print("  dB:", db(s-0.5,s+0.16)); print("  stacchi:", [b for b in B if abs(b-s)<0.8])
    print(" fine:", ' '.join(f"{q['text'].strip()}[{q['startMs']/1000:.2f}-{q['endMs']/1000:.2f}]" for q in we))
    print("  dB:", db(e-0.2,e+0.7)); print("  stacchi:", [b for b in B if abs(b-e)<0.9])
