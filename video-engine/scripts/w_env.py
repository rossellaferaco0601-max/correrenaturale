#!/usr/bin/env python3
"""Energia della voce (dB, passi di 20 ms) attorno a un tempo del sorgente: per decidere a mano un taglio «stretto».
Uso: python3 scripts/w_env.py 2584.6 2585.3 [...altre coppie]"""
import sys, wave, numpy as np
w = wave.open("work/web17/web17.wav"); SR = 16000
v = [float(a) for a in sys.argv[1:]]
for a, b in zip(v[::2], v[1::2]):
    w.setpos(int(a * SR)); x = np.frombuffer(w.readframes(int((b - a) * SR)), np.int16).astype(np.float32) / 32768
    print(" ".join(f"{a + i * 0.02:.2f}:{20 * np.log10(np.sqrt(np.mean(x[i * 320:(i + 1) * 320] ** 2) + 1e-10)):.0f}" for i in range(len(x) // 320)))
