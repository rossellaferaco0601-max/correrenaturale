#!/usr/bin/env python3
"""Scarica gli elementi veri della palla di neve (tutti gratuiti, Poly Haven CC0) in work/globo/assets, più il modello
di scontorno RVM in work/models/ai. Uso (da video-engine): python3 scripts/b3d/globo_fetch.py
Serve anche numpy nel Python di Blender (per importare l'abete):
  python3.12 -m pip install --break-system-packages --target /usr/local/lib/python3.12/dist-packages numpy"""
import json, os, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
A = os.path.join(ROOT, "work", "globo", "assets"); UA = {"User-Agent": "video-tools"}

def get(u):
    return json.loads(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read())

def dl(u, p):
    if os.path.exists(p) and os.path.getsize(p) > 0: return
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=600) as r: data = r.read()
    open(p, "wb").write(data); print(os.path.relpath(p, ROOT), len(data) // 1024, "KB")

f = get("https://api.polyhaven.com/files/christmas_photo_studio_04")          # luce e riflessi: interno natalizio
dl(f["hdri"]["2k"]["hdr"]["url"], os.path.join(A, "christmas_photo_studio_04_2k.hdr"))
f = get("https://api.polyhaven.com/files/dark_wood")                          # legno della mensola
for k, n in [("Diffuse", "diff"), ("Rough", "rough"), ("nor_gl", "nor")]:
    dl(f[k]["2k"]["jpg"]["url"], os.path.join(A, f"dark_wood_{n}.jpg"))
g = get("https://api.polyhaven.com/files/fir_sapling_medium")["gltf"]["1k"]["gltf"]   # abete vero
dl(g["url"], os.path.join(A, "fir_sapling_medium", "fir_sapling_medium.gltf"))
for rel, inc in g["include"].items(): dl(inc["url"], os.path.join(A, "fir_sapling_medium", rel))
dl("https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_mobilenetv3_fp32.onnx",
   os.path.join(ROOT, "work", "models", "ai", "rvm_mobilenetv3_fp32.onnx"))
