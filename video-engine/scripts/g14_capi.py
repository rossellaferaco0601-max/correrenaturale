#!/usr/bin/env python3
"""G14 «Come vestirsi al freddo»: foto dei capi (Ross 21/12: «metti dei capi veri, non queste illustrazioni brutte»).
Gli archivi gratuiti raggiungibili da qui non hanno foto pulite di questi capi (persone, marchi; Openverse e Wikimedia limitano le
richieste), tranne il cappello, che è una foto vera di Burst (Shopify, uso libero). Gli altri sono immagini fotografiche generate
QUI, gratis (SD-Turbo, sul processore, ~15 s a immagine), senza marchi veri e senza persone. Due modi, da GUARDARE e scegliere:
  · `foto` (quello usato): solo la descrizione, 4 semi per capo. Scelti il 21/12: base seme 2, gilet seme 3, giacca seme 3, guanti
    seme 4 (fascia e cappello così escono addosso a persone: scartati). Le scritte finte si tolgono in scripts/g14_ritagli.py;
  · `sagoma`: la sagoma del capo intero la disegna questo script e il modello la riempie di tessuto: inquadratura sicura, ma il
    risultato è piatto (sembra un disegno): non usato.
Provati e scartati: LCM Dreamshaper v7 e Dreamshaper 8 (mettono manichini e persone anche con le esclusioni).
Uso: work/venv_img/bin/python scripts/g14_capi.py foto|sagoma cartella_uscita [capo …]
(ambiente: python3 -m venv work/venv_img; pip install torch --index-url https://download.pytorch.org/whl/cpu; pip install diffusers transformers accelerate safetensors pillow opencv-python-headless)"""
import sys, time, torch
from PIL import Image, ImageDraw, ImageFilter
from diffusers import AutoPipelineForText2Image, AutoPipelineForImage2Image

S = 512
def canvas(): return Image.new("RGB", (S, S), (246, 246, 244))
def shirt(col, hood=False, sleeves=True, zip_=False, collar=False):
    im = canvas(); d = ImageDraw.Draw(im)
    body = [(176, 96), (336, 96), (352, 150), (348, 452), (164, 452), (160, 150)]
    if sleeves:
        d.polygon([(176, 96), (120, 128), (62, 400), (112, 414), (168, 190)], fill=col)
        d.polygon([(336, 96), (392, 128), (450, 400), (400, 414), (344, 190)], fill=col)
    else:
        body = [(190, 92), (322, 92), (350, 190), (346, 452), (166, 452), (162, 190)]
    d.polygon(body, fill=col)
    if hood: d.ellipse([196, 28, 316, 136], fill=col); d.ellipse([222, 62, 290, 128], fill=tuple(int(c * 0.6) for c in col))
    elif collar: d.rectangle([214, 62, 298, 104], fill=col)
    else: d.ellipse([220, 78, 292, 118], fill=(246, 246, 244))
    if zip_: d.line([(256, 100 if not hood else 128), (256, 452)], fill=tuple(int(c * 0.45) for c in col), width=5)
    return im
def gloves(col):
    im = canvas(); d = ImageDraw.Draw(im)
    for ox, flip in ((70, 1), (290, -1)):
        cx = ox + 76
        d.rounded_rectangle([cx - 58, 250, cx + 58, 470], radius=30, fill=col)      # palmo e polso
        for k, h in enumerate((96, 62, 54, 84)):                                    # quattro dita
            x = cx - 56 + k * 29
            d.rounded_rectangle([x, h, x + 25, 300], radius=12, fill=col)
        tx = cx + flip * 62
        d.polygon([(tx - 14, 300), (tx + flip * 44, 210), (tx + flip * 62, 226), (tx + 14, 372)], fill=col)   # pollice
    return im
def band(col):
    im = canvas(); d = ImageDraw.Draw(im)
    d.ellipse([96, 170, 416, 350], fill=col); d.ellipse([150, 178, 362, 262], fill=tuple(int(c * 0.55) for c in col))
    return im
def beanie(col):
    im = canvas(); d = ImageDraw.Draw(im)
    d.pieslice([126, 96, 386, 516], 180, 360, fill=col); d.rounded_rectangle([116, 300, 396, 392], radius=18, fill=tuple(int(c * 0.82) for c in col))
    return im

TAIL = ", product photograph on a seamless white background, flat lay seen from above, catalog packshot, realistic fabric with seams and soft folds, soft studio light, sharp, plain, no logo"
CAPI = {
    "base": (shirt((34, 36, 40)), "a black long sleeve thermal base layer running shirt, thin technical stretch fabric, round neck" + TAIL),
    "gilet": (shirt((52, 92, 58), sleeves=False, zip_=True, collar=True), "a dark green sleeveless lightweight windproof running vest with a front zipper and stand-up collar, thin nylon" + TAIL),
    "giacca": (shirt((120, 178, 214), hood=True, zip_=True), "a light blue lightweight windproof waterproof running jacket with hood and front zipper, thin ripstop nylon shell" + TAIL),
    "guanti": (gloves((30, 32, 36)), "a pair of black thin running gloves, technical stretch fleece fabric" + TAIL),
    "fascia": (band((30, 32, 36)), "a black fleece sports headband ear warmer, a simple loop of soft stretch fabric" + TAIL),
    "cappello": (beanie((40, 44, 50)), "a dark grey thin running beanie hat, technical stretch fabric" + TAIL),
}
FOTO = {
    "guanti": "pair of black running gloves isolated on white background, product photo, full view",
    "base": "black long sleeve compression running shirt isolated on white background, product photo, full view of the whole shirt",
    "gilet": "dark green running vest gilet with zipper isolated on white background, product photo, full view of the whole vest",
    "giacca": "light blue running windbreaker jacket with hood isolated on white background, product photo, full view of the whole jacket",
}
if __name__ == "__main__":
    mode, out, only = sys.argv[1], sys.argv[2], sys.argv[3:]
    torch.set_num_threads(4)
    t2i = AutoPipelineForText2Image.from_pretrained("stabilityai/sd-turbo", torch_dtype=torch.float32)
    if mode == "foto":
        for k in only or list(FOTO):
            for seed in (1, 2, 3, 4):
                img = t2i(prompt=FOTO[k], num_inference_steps=3, guidance_scale=0.0, width=S, height=S, generator=torch.Generator().manual_seed(seed)).images[0]
                img.save(f"{out}/{k}_t{seed}.png"); print(k, seed, flush=True)
        sys.exit(0)
    pipe = AutoPipelineForImage2Image.from_pipe(t2i)
    for k in only or list(CAPI):
        init, prompt = CAPI[k]
        init = init.filter(ImageFilter.GaussianBlur(2)); init.save(f"{out}/{k}_sagoma.png")
        for strength in (0.85, 0.92):
            for seed in (3, 11, 27):
                t = time.time()
                img = pipe(prompt=prompt, image=init, num_inference_steps=4, strength=strength, guidance_scale=0.0, generator=torch.Generator().manual_seed(seed)).images[0]
                img.save(f"{out}/{k}_{int(strength * 100)}_{seed}.png"); print(k, strength, seed, f"{time.time() - t:.0f}s", flush=True)
