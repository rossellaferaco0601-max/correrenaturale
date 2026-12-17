#!/usr/bin/env python3
"""Webinar (serie W): PUNTI DI TAGLIO nelle pause. Per ogni coppia «inizio della prima parola, fine dell'ultima» (secondi del sorgente, tempi
allineati di src/cn/wordsW.json) cerca il silenzio più vicino prima dell'inizio e dopo la fine (energia a passi di 20 ms, soglia -45 dB) e
stampa i pezzi pronti per `cut(...)`, la durata del reel (parlato + coda 0,7 + CTA 8) e i tagli «stretti» (senza silenzio: da ascoltare
con la ritrascrizione del master).
Uso: python3 scripts/w_cut.py 1550.9 1560.18 1562.08 1572.4 ..."""
import sys, wave, numpy as np
w = wave.open("work/web17/web17.wav"); SR = 16000; TH = -45.0
def env(t0, t1):
    w.setpos(max(0, int(t0 * SR))); x = np.frombuffer(w.readframes(int((t1 - t0) * SR)), np.int16).astype(np.float32) / 32768
    n = len(x) // 320; return [20 * np.log10(np.sqrt(np.mean(x[i * 320:(i + 1) * 320] ** 2) + 1e-10)) for i in range(n)]
v = [float(a) for a in sys.argv[1:]]; out = []; tot = 0.0; notes = []
for a, b in zip(v[::2], v[1::2]):
    # inizio: l'ultimo tratto di silenzio che finisce prima della parola (da 0,7 s prima a 0,12 s dopo l'inizio allineato)
    e = env(a - 0.7, a + 0.12); sil = [i for i, d in enumerate(e) if d < TH]
    if sil:
        j = sil[-1]; k = j
        while k - 1 in sil: k -= 1
        s = a - 0.7 + (max(k, j - 3)) * 0.02   # al più 4 passi (0,08 s) di silenzio prima della parola
    else: s = a - 0.03; notes.append(f"inizio {a:.2f} STRETTO (minimo {min(e):.0f} dB)")
    # fine: il primo silenzio dopo la fine allineata (da 0,1 s prima a 0,7 s dopo)
    e = env(b - 0.1, b + 0.7); sil = [i for i, d in enumerate(e) if d < TH]
    if sil:
        j = sil[0]; k = j
        while k + 1 in sil: k += 1
        t = b - 0.1 + (min(k, j + 3) + 1) * 0.02
    else: t = b + 0.04; notes.append(f"fine {b:.2f} STRETTA (minimo {min(e):.0f} dB)")
    n = round((t - s) * 30); out.append(f"[{s:.2f}, {t:.2f}]"); tot += n / 30
print("cut(" + ", ".join(out) + ")")
print(f"parlato {tot:.2f} s → reel {tot + 0.7 + 8:.2f} s" + ("   ✗ OLTRE 60" if tot + 8.7 > 59.6 else ""))
for x in notes: print("  ", x)
