#!/usr/bin/env python3
"""Webinar (serie W): parole dei reel con il TESTO scritto a mano (punteggiatura, maiuscole, correzioni) e i TEMPI VERI del parlato.
Per ogni tratto di work/web17/testi.json ({"from", "to", "text"}, secondi del sorgente) accoppia il testo alle parole di Whisper (tempi
di massima), poi allinea parola per parola sull'audio di quel tratto (scripts/cn_align.py) e scrive tutto in src/cn/wordsW.json.
Uso: python3 scripts/w_text.py [work/web17/testi.json]   (stampa i tratti che non combaciano: da LEGGERE)"""
import difflib, json, os, re, subprocess, sys, tempfile
J = sys.argv[1] if len(sys.argv) > 1 else "work/web17/testi.json"
WAV, WH, OUT = "work/web17/web17.wav", "work/web17/web17_words.json", "src/cn/wordsW.json"
wh = json.load(open(WH)); norm = lambda t: re.sub(r"[^a-zàáèéìíòóùú0-9]", "", t.lower().replace("’", "'"))
cache_p = "work/web17/testi_cache.json"; cache = json.load(open(cache_p)) if os.path.exists(cache_p) else {}
res = []
for r in json.load(open(J)):
    key = f"{r['from']}|{r['to']}|{r['text']}"
    if key in cache: res += cache[key]; continue
    a, b = r["from"], r["to"]; tok = r["text"].split(); A = [norm(t) for t in tok]
    # i bordi del tratto sono di massima: si cercano le parole di Whisper fino a 1,5 s prima e dopo e si tiene solo la parte che combacia
    # con il testo (dalla prima all'ultima parola uguale), così una parola in più ai bordi non manda fuori strada l'allineamento
    al = [x for x in wh if a - 1.5 <= x["startMs"] / 1000 and x["endMs"] / 1000 <= b + 1.5]
    mb = [m for m in difflib.SequenceMatcher(None, A, [norm(x["text"]) for x in al], autojunk=False).get_matching_blocks() if m.size]
    j0 = max(0, mb[0].b - mb[0].a); j1 = min(len(al), mb[-1].b + mb[-1].size + len(A) - mb[-1].a - mb[-1].size); al = al[j0:j1]
    a, b = al[0]["startMs"] / 1000 - 0.05, al[-1]["endMs"] / 1000 + 0.05
    B = [norm(x["text"]) for x in al]; out = []
    def put(i1, i2, s, e):
        n = sum(max(1, len(A[i])) for i in range(i1, i2)); t = s
        for i in range(i1, i2):
            d = (e - s) * max(1, len(A[i])) / n; out.append({"text": " " + tok[i], "startMs": round(t), "endMs": round(t + d)}); t += d
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, A, B, autojunk=False).get_opcodes():
        if op == "equal":
            for k in range(i2 - i1): x = al[j1 + k]; out.append({"text": " " + tok[i1 + k], "startMs": x["startMs"], "endMs": x["endMs"]})
            continue
        print(f"  {op:8s} {al[min(j1, len(al) - 1)]['startMs'] / 1000:8.2f}  testo: {' '.join(tok[i1:i2])!r}  parlato: {' '.join(x['text'].strip() for x in al[j1:j2])!r}")
        if i1 == i2: continue
        if j1 == j2:
            s = al[j1 - 1]["endMs"] if j1 else a * 1000; e = al[j1]["startMs"] if j1 < len(al) else s + 100; put(i1, i2, s, max(e, s + 40))
        else: put(i1, i2, al[j1]["startMs"], al[j2 - 1]["endMs"])
    # allineamento vero sull'audio del tratto (un secondo di margine per parte)
    t0 = max(0, a - 1.0); d = tempfile.mkdtemp(); w = f"{d}/a.wav"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", f"{t0:.3f}", "-t", f"{b - t0 + 1.0:.3f}", "-i", WAV, w], check=True)
    g = [{**x, "startMs": x["startMs"] - round(t0 * 1000), "endMs": x["endMs"] - round(t0 * 1000)} for x in out]
    json.dump(g, open(f"{d}/g.json", "w"), ensure_ascii=False)
    subprocess.run([sys.executable, "scripts/cn_align.py", w, f"{d}/g.json", f"{d}/o.json", "2"], check=True, capture_output=True)
    o = json.load(open(f"{d}/o.json"))
    fin = [{"text": x["text"], "startMs": x["startMs"] + round(t0 * 1000), "endMs": x["endMs"] + round(t0 * 1000), "timestampMs": (x["startMs"] + x["endMs"]) // 2 + round(t0 * 1000), "confidence": 1} for x in o]
    cache[key] = fin; res += fin
    print(f"{a:8.2f}-{b:8.2f}  {len(fin)} parole  {fin[0]['startMs'] / 1000:.2f} … {fin[-1]['endMs'] / 1000:.2f}")
res.sort(key=lambda x: x["startMs"])
json.dump(cache, open(cache_p, "w"), ensure_ascii=False); json.dump(res, open(OUT, "w"), ensure_ascii=False)
print(len(res), "parole →", OUT)
