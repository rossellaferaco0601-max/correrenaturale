#!/usr/bin/env python3
"""Foglio delle miniature del sorgente (work/web17/tl/full, una ogni 2 s) fra due tempi: python3 scripts/w_tl.py 2762 2870 8 out/chk/tl.jpg"""
import subprocess, sys
a, b, step, out = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
ts = list(range(a - a % 2, b, step)); ins = []
for t in ts: ins += ["-i", f"work/web17/tl/full/{t // 2 + 1:05d}.jpg"]
f = "".join(f"[{i}:v]scale=480:270,drawtext=text='{t}':x=6:y=6:fontsize=28:fontcolor=yellow:box=1:boxcolor=black[v{i}];" for i, t in enumerate(ts))
f += "".join(f"[v{i}]" for i in range(len(ts))) + f"xstack=inputs={len(ts)}:layout=" + "|".join(f"{(i % 4) * 480}_{(i // 4) * 270}" for i in range(len(ts)))
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *ins, "-filter_complex", f, "-frames:v", "1", out], check=True)
